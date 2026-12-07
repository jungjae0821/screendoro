#!/usr/bin/env node
// Score screendoro eval pages with a headless Chrome or Edge. No npm dependencies (Node 22+).
//
//   node evals/score.mjs <run-dir>                      score every <run-dir>/<case>/index.html
//   node evals/score.mjs <run-dir> --compare <run-dir>  score both and print them side by side
//   node evals/score.mjs --self-test                    check the scorer against evals/fixtures
//
// Set SCREENDORO_BROWSER to a Chrome or Edge executable if it is not found.

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));

// Each view: width, height, color scheme, mobile.
const VIEWS = [
  { name: 'desktop-light', width: 1280, height: 800, scheme: 'light', mobile: false },
  { name: 'desktop-dark', width: 1280, height: 800, scheme: 'dark', mobile: false },
  { name: 'mobile-light', width: 375, height: 812, scheme: 'light', mobile: true },
];

// Rule checks. Each returns a list of hits (short strings) for one view.
const CHECKS = {
  'contrast': 'text below 4.5:1 (3:1 for large text)',
  'wrapped-short-text': 'short text broken over several lines',
  'button-height': 'buttons not 32 or 40px high, clickable cards excluded (desktop)',
  'touch-target': 'buttons, inputs and selects under 44px high (375px)',
  'two-strong-buttons': 'form or dialog with more than one filled colored button',
  'pill': 'pill-shaped controls',
  'gradient': 'gradient backgrounds',
  'side-stripe': 'one-sided colored border',
  'static-shadow': 'shadow on something that does not float',
  'input-focus-ring': 'outline or ring on a focused text input',
  'title-font': 'h1-h3 of 20px or more not in the title font',
  'emoji': 'emoji in the page',
  'page-overflow': 'sideways page scroll (mobile)',
};

// Runs inside the page. Must be self-contained.
function pageChecks(isMobile, screenWidth) {
  const out = {};
  const add = (k, v) => { (out[k] ||= []).push(v); };
  const label = e => (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  const visible = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };

  function parse(c) {
    let m = c.match(/^rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)$/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    m = c.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)$/);
    if (m) return [m[1] * 255, m[2] * 255, m[3] * 255, m[4] === undefined ? 1 : +m[4]];
    return null;
  }
  const over = (top, bottom) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + bottom[i] * (1 - a)).concat(1); };
  const lum = c => { const [r, g, b] = c.slice(0, 3).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  function background(e) {
    const layers = [];
    for (let n = e; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== 'none' || ['IMG', 'VIDEO', 'CANVAS'].includes(n.tagName)) return null;
      const c = parse(s.backgroundColor);
      if (c && c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
    }
    return layers.reduceRight((acc, c) => over(c, acc), [255, 255, 255, 1]);
  }
  const disabled = e => e.closest(':disabled, [aria-disabled="true"], [hidden]') ||
    (() => { for (let n = e; n; n = n.parentElement) if (+getComputedStyle(n).opacity < 1) return true; return false; })();

  const all = [...document.body.querySelectorAll('*')].filter(e => !['SCRIPT', 'STYLE', 'TEMPLATE', 'SVG'].includes(e.tagName.toUpperCase()) && !e.closest('svg'));

  for (const e of all) {
    if (!visible(e)) continue;
    const s = getComputedStyle(e);
    const ownText = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());

    if (ownText && !disabled(e)) {
      const bg = background(e), fg = parse(s.color);
      if (bg && fg) {
        const size = parseFloat(s.fontSize), bold = +s.fontWeight >= 700;
        const min = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5;
        const r = ratio(over(fg, bg), bg);
        if (r < min) add('contrast', `${label(e)} ${r.toFixed(2)}`);
      }
    }

    if (ownText && !e.children.length && e.textContent.trim().length <= 40 && s.whiteSpace !== 'pre' && s.webkitLineClamp !== '2') {
      const range = document.createRange(); range.selectNodeContents(e);
      if (new Set([...range.getClientRects()].map(x => Math.round(x.top))).size > 1) add('wrapped-short-text', label(e));
    }

    if (/gradient\(/.test(s.backgroundImage)) add('gradient', label(e) || e.tagName);

    const w = ['Top', 'Right', 'Bottom', 'Left'].map(side => parseFloat(s[`border${side}Width`]) * (s[`border${side}Style`] === 'none' ? 0 : 1));
    const thick = w.filter(x => x >= 2).length, none = w.filter(x => x === 0).length;
    if (thick === 1 && none === 3 && !['HR', 'TH', 'TD'].includes(e.tagName)) add('side-stripe', label(e));

    if (s.boxShadow !== 'none' && !['fixed', 'sticky', 'absolute'].includes(s.position) &&
        !e.matches('dialog, [role=dialog], [role=menu], [role=listbox], [popover]') && !/inset/.test(s.boxShadow) &&
        !e.matches(':focus')) add('static-shadow', label(e));
    if (/inset/.test(s.boxShadow)) add('side-stripe', `${label(e)} (inset shadow)`);

    const r = e.getBoundingClientRect();
    const radius = parseFloat(s.borderTopLeftRadius);
    const filled = (parse(s.backgroundColor) || [0, 0, 0, 0])[3] > 0 || w.some(x => x > 0);
    if (filled && !e.matches('input[type=checkbox], input[type=radio], [role=switch]') && r.height >= 16 && r.width > r.height * 1.5 && radius >= r.height / 2 - 1) add('pill', label(e));
  }

  const buttons = [...document.querySelectorAll('button, [role=button], a.btn, input[type=submit], input[type=button]')].filter(visible);
  // A whole clickable card (image, heading or paragraph inside, or taller than any button kind) is not a button; skip its height.
  const isCard = b => b.getBoundingClientRect().height >= 64 || b.querySelector('img, picture, video, h1, h2, h3, h4, h5, h6, p, ul, ol');
  for (const b of buttons) {
    const h = Math.round(b.getBoundingClientRect().height);
    if (!isMobile && !isCard(b) && ![32, 40].includes(h)) add('button-height', `${label(b)} ${h}px`);
  }
  if (isMobile) {
    const controls = [...buttons, ...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=range]), select')].filter(visible);
    for (const c of new Set(controls)) {
      const h = Math.round(c.getBoundingClientRect().height);
      if (h < 44) add('touch-target', `${label(c) || c.tagName.toLowerCase()} ${h}px`);
    }
  }
  const strong = b => {
    const c = parse(getComputedStyle(b).backgroundColor);
    return c && c[3] > 0.5 && Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) > 40;
  };
  for (const box of document.querySelectorAll('form, dialog, [role=dialog]')) {
    const n = [...box.querySelectorAll('button, a.btn, input[type=submit]')].filter(b => visible(b) && strong(b)).length;
    if (n > 1) add('two-strong-buttons', `${box.id || box.tagName.toLowerCase()} has ${n}`);
  }

  for (const h of document.querySelectorAll('h1, h2, h3')) {
    const hs = getComputedStyle(h);
    if (visible(h) && parseFloat(hs.fontSize) >= 20 && !/GyeonggiTitle/i.test(hs.fontFamily)) add('title-font', label(h));
  }

  const emoji = (document.body.innerText.match(/\p{Extended_Pictographic}/gu) || []).filter(c => !'©®™'.includes(c));
  if (emoji.length) add('emoji', [...new Set(emoji)].join(' '));

  const pageWidth = Math.max(document.documentElement.scrollWidth, innerWidth);
  if (isMobile && pageWidth > screenWidth) add('page-overflow', `${pageWidth}px wide`);

  const input = [...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]), select, textarea')].find(visible);
  if (input) {
    const before = getComputedStyle(input).boxShadow;
    input.focus();
    const s = getComputedStyle(input);
    if (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) add('input-focus-ring', `${input.tagName.toLowerCase()} outline`);
    if (s.boxShadow !== before && s.boxShadow !== 'none') add('input-focus-ring', `${input.tagName.toLowerCase()} box-shadow`);
    input.blur();
  }
  return out;
}

// ---- headless browser over the DevTools protocol ----

function findBrowser() {
  const env = process.env.SCREENDORO_BROWSER;
  const list = env ? [env] : [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
  ];
  const hit = list.find(p => fs.existsSync(p));
  if (!hit) throw new Error('No Chrome or Edge found. Set SCREENDORO_BROWSER to its executable.');
  return hit;
}

async function launch() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'screendoro-eval-'));
  const proc = spawn(findBrowser(), ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const port = await new Promise((resolve, reject) => {
    let buf = '';
    const t = setTimeout(() => reject(new Error('browser did not start')), 20000);
    proc.stderr.on('data', d => {
      buf += d;
      const m = buf.match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//);
      if (m) { clearTimeout(t); resolve(m[1]); }
    });
    proc.on('exit', () => reject(new Error('browser exited')));
  });
  const close = () => { proc.kill(); setTimeout(() => fs.rmSync(profile, { recursive: true, force: true }), 500); };
  return { port, close };
}

async function openPage(port) {
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map(), waiters = [];
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id); pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) {
      for (const w of waiters.filter(w => w.method === msg.method)) { waiters.splice(waiters.indexOf(w), 1); w.resolve(msg.params); }
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => { pending.set(++id, { resolve, reject }); ws.send(JSON.stringify({ id, method, params })); });
  const once = method => new Promise(resolve => waiters.push({ method, resolve }));
  await send('Page.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });
  return { send, once, close: () => ws.close() };
}

async function scoreFile(port, file) {
  const page = await openPage(port);
  const result = {};
  try {
    for (const v of VIEWS) {
      await page.send('Emulation.setDeviceMetricsOverride', { width: v.width, height: v.height, deviceScaleFactor: 1, mobile: v.mobile });
      await page.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: v.scheme }, { name: 'prefers-reduced-motion', value: 'reduce' }] });
      const loaded = page.once('Page.loadEventFired');
      await page.send('Page.navigate', { url: pathToFileURL(file).href });
      await Promise.race([loaded, new Promise(r => setTimeout(r, 15000))]);
      await page.send('Runtime.evaluate', { expression: 'document.fonts.ready.then(() => new Promise(r => setTimeout(r, 300)))', awaitPromise: true });
      const r = await page.send('Runtime.evaluate', { expression: `(${pageChecks.toString()})(${v.mobile}, ${v.width})`, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'page check failed');
      result[v.name] = r.result.value;
    }
  } finally { page.close(); }
  return result;
}

// Merge views: a hit counts once even if it shows in several views.
function summarize(result) {
  const sum = {};
  for (const k of Object.keys(CHECKS)) {
    const hits = new Set();
    for (const [view, checks] of Object.entries(result)) for (const h of checks[k] || []) hits.add(k === 'contrast' ? `${h} [${view.split('-')[1]}]` : h);
    sum[k] = [...hits];
  }
  return sum;
}

function cases(dir) {
  if (!fs.existsSync(dir)) throw new Error(`${dir} not found`);
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter(d => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'index.html')))
    .map(d => ({ name: d.name, file: path.resolve(dir, d.name, 'index.html') }));
}

async function scoreRun(port, dir) {
  const out = {};
  for (const c of cases(dir)) {
    process.stderr.write(`scoring ${path.basename(dir)}/${c.name}\n`);
    out[c.name] = summarize(await scoreFile(port, c.file));
  }
  return out;
}

const total = run => Object.values(run).reduce((n, s) => n + Object.values(s).reduce((m, h) => m + h.length, 0), 0);

function printRun(name, run) {
  console.log(`\n# ${name}  (total hits: ${total(run)})`);
  for (const [c, sum] of Object.entries(run)) {
    const bad = Object.entries(sum).filter(([, h]) => h.length);
    console.log(`\n## ${c}: ${bad.reduce((n, [, h]) => n + h.length, 0)} hit(s)`);
    for (const [k, h] of bad) console.log(`- ${k} (${h.length}): ${h.slice(0, 5).join(' | ')}${h.length > 5 ? ' | ...' : ''}`);
  }
}

function printCompare(aName, a, bName, b) {
  console.log(`\n# ${aName} vs ${bName}  (lower is better)\n`);
  console.log(`| case | check | ${aName} | ${bName} |\n|---|---|---|---|`);
  for (const c of [...new Set([...Object.keys(a), ...Object.keys(b)])]) {
    for (const k of Object.keys(CHECKS)) {
      const x = a[c]?.[k]?.length ?? '-', y = b[c]?.[k]?.length ?? '-';
      if (x || y) console.log(`| ${c} | ${k} | ${x} | ${y} |`);
    }
  }
  console.log(`| **total** | | **${total(a)}** | **${total(b)}** |`);
}

async function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes('-h') || args.includes('--help')) {
    console.log('Usage:\n  node evals/score.mjs <run-dir> [--compare <run-dir>] [--json <file>]\n  node evals/score.mjs --self-test\n\nChecks:');
    for (const [k, v] of Object.entries(CHECKS)) console.log(`  ${k.padEnd(20)} ${v}`);
    return 0;
  }
  const browser = await launch();
  try {
    if (args[0] === '--self-test') {
      // good = the skill's own web and mobile CSS around a small page; bad = a page that breaks every rule.
      const skill = path.join(HERE, '..', 'skills', 'screendoro');
      const raw = ['web.md', 'mobile.md'].map(f => fs.readFileSync(path.join(skill, f), 'utf8').match(/```css\r?\n([\s\S]*?)```/)[1]).join('\n');
      // The skill has no default primary or accent: fill BRAND with a test brand (light block, then dark block).
      const BRAND = [
        { '--primary': '#0A72A1', '--primary-hover': '#096189', '--on-primary': '#FFFFFF', '--accent': '#B04E1C', '--on-accent': '#FFFFFF' },
        { '--primary': '#0EA5E9', '--primary-hover': '#32B3EC', '--on-primary': '#15171A', '--accent': '#F08A50', '--on-accent': '#15171A' },
      ];
      const darkAt = raw.indexOf('prefers-color-scheme: dark');
      const css = raw.replace(/(--[\w-]+):BRAND/g, (m, k, at) => `${k}:${BRAND[at > darkAt ? 1 : 0][k]}`);
      if (css.includes(':BRAND')) throw new Error('BRAND left in the skill CSS after filling the test brand');
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'screendoro-fixtures-'));
      fs.mkdirSync(path.join(tmp, 'good')); fs.mkdirSync(path.join(tmp, 'bad'));
      fs.writeFileSync(path.join(tmp, 'good', 'index.html'), `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>${css}</style>` +
        fs.readFileSync(path.join(HERE, 'fixtures', 'good', 'body.html'), 'utf8'));
      fs.copyFileSync(path.join(HERE, 'fixtures', 'bad', 'index.html'), path.join(tmp, 'bad', 'index.html'));
      const run = await scoreRun(browser.port, tmp);
      fs.rmSync(tmp, { recursive: true, force: true });
      printRun('fixtures', run);
      const goodHits = Object.entries(run.good).filter(([, h]) => h.length).map(([k]) => k);
      const missed = Object.keys(CHECKS).filter(k => !run.bad[k].length);
      console.log(`\ngood: ${goodHits.length ? 'unexpected hits in ' + goodHits.join(', ') : 'no hits'}`);
      console.log(`bad:  ${missed.length ? 'checks that missed: ' + missed.join(', ') : 'every check fired'}`);
      return goodHits.length || missed.length ? 1 : 0;
    }
    const a = await scoreRun(browser.port, args[0]);
    const ci = args.indexOf('--compare');
    const ji = args.indexOf('--json');
    if (ci !== -1) {
      const b = await scoreRun(browser.port, args[ci + 1]);
      printCompare(path.basename(args[0]), a, path.basename(args[ci + 1]), b);
    } else printRun(path.basename(args[0]), a);
    if (ji !== -1) fs.writeFileSync(args[ji + 1], JSON.stringify(a, null, 2));
    return 0;
  } finally { browser.close(); }
}

main().then(code => process.exit(code), err => { console.error(err.message); process.exit(2); });
