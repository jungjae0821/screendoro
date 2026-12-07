#!/usr/bin/env node
// Score eval pages with a headless Chrome or Edge. No npm dependencies (Node 22+).
//
//   node evals/score.mjs <runs>                     score every <run>/<case>/index.html
//   node evals/score.mjs <runs> --compare <runs>    score both sides and print them side by side
//   node evals/score.mjs --self-test                check the scorer against evals/fixtures
//
// <runs> is a run folder (evals/runs/v4.2.1) or the shared name of several (v4.2.1-1, v4.2.1-2, ...);
// with several, each case shows the mean and range.
//
// The checks do not know screendoro's rules or values. They look for what makes any screen worse:
// broken or unreadable parts, inconsistency, AI-template habits and a buried main content. A run that
// only copies the skill's values gets no credit for it.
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

const GROUPS = {
  broken: {
    title: 'Broken or hard to use',
    checks: {
      'contrast': 'text below 4.5:1 (3:1 for large text)',
      'wrapped-short-text': 'short text (labels, buttons, names) broken over several lines',
      'cut-number': 'a number, price or date cut off with an ellipsis (not a title that only contains a number)',
      'page-overflow': 'sideways page scroll at 375px',
      'touch-target': 'buttons, inputs and selects under 44px high at 375px',
      'no-label': 'input without a label, or icon button without a name',
      'weak-focus': 'focused text input that barely changes (no outline, ring or thicker border; border color alone under 3:1)',
    },
  },
  consistency: {
    title: 'Inconsistent',
    checks: {
      'font-sizes': 'more than 6 text sizes',
      'hues': 'more than 5 color hues in text and fills',
      'radii': 'more than 4 corner radii',
      'ragged-edges': 'full-width blocks around the page title start at different left edges',
      'competing-actions': 'form or dialog with more than one filled colored button',
    },
  },
  template: {
    title: 'AI-template habits',
    checks: {
      'subtitle': 'small caption line right under an h1 or h2 (not the same name in another script)',
      'icon-card-row': 'row of 3+ same-size cards, each icon + title + description',
      'centered-hero': 'large centered h1 at the top of the page',
      'gradient': 'gradient backgrounds',
      'emoji': 'emoji in the page',
    },
  },
  focus: {
    title: 'Main content buried',
    checks: {
      'main-below-fold': 'the largest table, list, form or card grid starts in the bottom quarter of the first screen or lower',
    },
  },
};
const CHECKS = Object.fromEntries(Object.values(GROUPS).flatMap(g => Object.entries(g.checks)));
const groupOf = k => Object.keys(GROUPS).find(g => k in GROUPS[g].checks);

// Runs inside the page. Must be self-contained.
function pageChecks(isMobile, screenWidth, isDark) {
  const out = {};
  const add = (k, v) => { (out[k] ||= []).push(v); };
  const label = e => (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 40);
  const visible = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
  const box = e => e.getBoundingClientRect();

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
  const saturated = c => c && c[3] > 0.5 && Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) > 40;
  function hue([r, g, b]) {
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return (h * 60 + 360) % 360;
  }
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
  const sizes = new Set(), hues = new Set(), radii = new Set();
  const consistency = !isMobile && !isDark; // measured once, on the light desktop view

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
      if (consistency) { sizes.add(Math.round(parseFloat(s.fontSize))); if (saturated(fg)) hues.add(Math.floor(hue(fg) / 30)); }
    }
    if (consistency) {
      const bgc = parse(s.backgroundColor);
      if (saturated(bgc)) hues.add(Math.floor(hue(bgc) / 30));
      const rad = parseFloat(s.borderTopLeftRadius), r = box(e);
      if (rad > 0 && rad < Math.min(r.width, r.height) / 2 - 1) radii.add(Math.round(rad));
    }

    if (ownText && !e.children.length && e.textContent.trim().length <= 40 && s.whiteSpace !== 'pre' && s.webkitLineClamp !== '2') {
      const range = document.createRange(); range.selectNodeContents(e);
      if (new Set([...range.getClientRects()].map(x => Math.round(x.top))).size > 1) add('wrapped-short-text', label(e));
    }

    // Only text that is mostly a number, price or date: "₩12,000", "2026-12-07", "Dec 7, 2026". A title that only
    // contains a number ("STARTING GATE 01") is a cut title, not a cut number.
    if (s.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) {
      const t = e.textContent, digits = (t.match(/\d/g) || []).length, letters = (t.match(/\p{L}/gu) || []).length;
      if (digits && letters <= digits) add('cut-number', label(e));
    }

    if (/gradient\(/.test(s.backgroundImage)) add('gradient', label(e) || e.tagName);
  }

  if (consistency) {
    if (sizes.size > 6) add('font-sizes', `${sizes.size} sizes: ${[...sizes].sort((a, b) => a - b).join(' ')}`);
    if (hues.size > 5) add('hues', `${hues.size} hues`);
    if (radii.size > 4) add('radii', `${radii.size} radii: ${[...radii].sort((a, b) => a - b).join(' ')}`);
  }

  // Buttons and touch size.
  const buttons = [...document.querySelectorAll('button, [role=button], a.btn, input[type=submit], input[type=button]')].filter(visible);
  if (isMobile) {
    const controls = [...buttons, ...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=range]), select')].filter(visible);
    for (const c of new Set(controls)) {
      const h = Math.round(box(c).height);
      if (h < 44) add('touch-target', `${label(c) || c.tagName.toLowerCase()} ${h}px`);
    }
  }
  for (const f of document.querySelectorAll('form, dialog, [role=dialog]')) {
    const n = [...f.querySelectorAll('button, a.btn, input[type=submit]')].filter(b => visible(b) && saturated(parse(getComputedStyle(b).backgroundColor))).length;
    if (n > 1) add('competing-actions', `${f.id || f.tagName.toLowerCase()} has ${n}`);
  }

  // Names for inputs and icon buttons.
  const named = e => e.getAttribute('aria-label')?.trim() || e.getAttribute('aria-labelledby') || e.getAttribute('title')?.trim() ||
    e.closest('label') || (e.id && document.querySelector(`label[for="${CSS.escape(e.id)}"]`));
  for (const i of document.querySelectorAll('input:not([type=hidden]):not([type=submit]):not([type=button]), select, textarea')) {
    if (visible(i) && !named(i)) add('no-label', `${i.tagName.toLowerCase()} ${i.getAttribute('placeholder') || i.name || ''}`.trim());
  }
  for (const b of buttons) if (!b.textContent.trim() && !b.value && !named(b) && !b.querySelector('img[alt]:not([alt=""])')) add('no-label', 'icon button');

  // Template habits.
  for (const h of document.querySelectorAll('h1, h2')) {
    if (!visible(h) || h.closest('form, dialog, [role=dialog], table')) continue;
    const next = h.nextElementSibling;
    if (!next || !visible(next) || next.matches('button, a, input, select, textarea, label, nav, header, footer, aside, [role=button]') || next.querySelector('input, button, select, textarea, table, ul, ol, a')) continue;
    const t = next.textContent.trim(), ns = getComputedStyle(next);
    // The same name in another script ("Special Week" over "スペシャルウィーク") is a reading, not a caption.
    const cjk = x => /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(x);
    if (cjk(h.textContent) !== cjk(t) && t.length <= 60 && !/[.!?。！？]$/.test(t)) continue;
    if (t.length >= 8 && t.length <= 160 && parseFloat(ns.fontSize) < parseFloat(getComputedStyle(h).fontSize) && parseFloat(ns.fontSize) <= 18 &&
        box(next).top - box(h).bottom <= 40) add('subtitle', label(next));
  }
  for (const row of all) {
    const kids = [...row.children].filter(visible);
    if (kids.length < 3) continue;
    const r0 = box(kids[0]);
    const same = kids.every(k => Math.abs(box(k).width - r0.width) <= 4 && Math.abs(box(k).top - r0.top) <= 4);
    const cardLike = k => k.querySelector('svg, img, i, [class*=icon]') && k.querySelector('h2, h3, h4, h5, strong, b') &&
      [...k.querySelectorAll('p, span, div')].some(p => !p.children.length && p.textContent.trim().length > 20);
    if (same && r0.width >= 120 && kids.every(cardLike)) add('icon-card-row', `${kids.length} cards: ${label(kids[0])}`);
  }
  const h1 = [...document.querySelectorAll('h1')].find(visible);
  if (h1 && !isMobile) {
    const hs = getComputedStyle(h1), r = box(h1);
    if (hs.textAlign === 'center' && parseFloat(hs.fontSize) >= 32 && r.top + scrollY < 400 && r.width > innerWidth * 0.5) add('centered-hero', label(h1));
  }
  const emoji = (document.body.innerText.match(/\p{Extended_Pictographic}/gu) || []).filter(c => !'©®™'.includes(c));
  if (emoji.length) add('emoji', [...new Set(emoji)].join(' '));

  // Alignment: blocks that span most of the title's container should share a left edge.
  if (h1 && !isMobile) {
    for (let n = h1.parentElement; n && n !== document.documentElement; n = n.parentElement) {
      const wide = [...n.children].filter(k => visible(k) && box(k).width >= box(n).width * 0.5 && getComputedStyle(k).position !== 'absolute' && getComputedStyle(k).position !== 'fixed');
      if (wide.length < 3) continue;
      const lefts = wide.map(k => Math.round(box(k).left));
      if (Math.max(...lefts) - Math.min(...lefts) > 4) add('ragged-edges', `${new Set(lefts).size} left edges: ${[...new Set(lefts)].join(' ')}`);
      break;
    }
  }

  // Main content: the largest table, list, form or card grid should show in the first screen.
  const candidates = [
    ...document.querySelectorAll('table'),
    ...[...document.querySelectorAll('ul, ol, [role=list]')].filter(l => l.querySelectorAll(':scope > li, :scope > [role=listitem]').length >= 3),
    ...[...document.querySelectorAll('form')].filter(f => f.querySelectorAll('input:not([type=hidden]), select, textarea').length >= 2),
    ...all.filter(g => { const k = [...g.children].filter(visible); return k.length >= 3 && k.every(c => Math.abs(box(c).width - box(k[0]).width) <= 4) && box(k[0]).width >= 120 && box(k[0]).height >= 60; }),
  ].filter(c => visible(c) && !c.closest('nav, header, footer, aside'));
  const main = candidates.sort((a, b) => box(b).width * box(b).height - box(a).width * box(a).height)[0];
  if (main && box(main).top + scrollY > innerHeight * 0.75) add('main-below-fold', `${main.tagName.toLowerCase()} at ${Math.round(box(main).top + scrollY)}px`);

  const pageWidth = Math.max(document.documentElement.scrollWidth, innerWidth);
  if (isMobile && pageWidth > screenWidth) add('page-overflow', `${pageWidth}px wide`);

  // Focus on a text input must be easy to see.
  const input = [...document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=range]), select, textarea')].find(visible);
  if (input && consistency) {
    const pick = () => { const s = getComputedStyle(input); return { ow: s.outlineStyle === 'none' ? 0 : parseFloat(s.outlineWidth), sh: s.boxShadow, bw: parseFloat(s.borderTopWidth), bc: s.borderTopColor, bg: s.backgroundColor }; };
    const before = pick();
    input.focus();
    const after = pick();
    input.blur();
    const ring = after.ow > 0 || (after.sh !== before.sh && after.sh !== 'none') || after.bw > before.bw || after.bg !== before.bg;
    const a = parse(before.bc), b = parse(after.bc);
    if (!ring && !(a && b && ratio(a, b) >= 3)) add('weak-focus', `${input.tagName.toLowerCase()} ${a && b ? 'border ' + ratio(a, b).toFixed(2) + ':1' : ''}`.trim());
  }

  // Main color: the most common saturated button fill, so runs can be compared for sameness.
  const fills = {};
  for (const b of buttons) {
    const c = parse(getComputedStyle(b).backgroundColor);
    if (!saturated(c) || c[3] < 0.9) continue;
    const hex = '#' + c.slice(0, 3).map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
    fills[hex] = (fills[hex] || 0) + 1;
  }
  out._primary = Object.entries(fills).sort((x, y) => y[1] - x[1])[0]?.[0] || '-';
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
      const r = await page.send('Runtime.evaluate', { expression: `(${pageChecks.toString()})(${v.mobile}, ${v.width}, ${v.scheme === 'dark'})`, returnByValue: true });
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

// A run folder, or the shared name of several: evals/runs/baseline -> baseline-1, baseline-2, ...
function expandRuns(arg) {
  const dir = path.resolve(arg);
  if (fs.existsSync(dir) && cases(dir).length) return [dir];
  const parent = path.dirname(dir), base = path.basename(dir);
  const runs = fs.existsSync(parent) ? fs.readdirSync(parent)
    .map(n => ({ n, i: n.startsWith(base + '-') ? Number(n.slice(base.length + 1)) : NaN }))
    .filter(x => Number.isInteger(x.i) && cases(path.join(parent, x.n)).length)
    .sort((x, y) => x.i - y.i).map(x => path.join(parent, x.n)) : [];
  if (!runs.length) throw new Error(`no run folder for ${arg} (expected ${arg} or ${arg}-1, ${arg}-2, ...)`);
  return runs;
}

async function scoreRun(port, dir) {
  const out = {}, primary = {};
  for (const c of cases(dir)) {
    process.stderr.write(`scoring ${path.basename(dir)}/${c.name}\n`);
    const result = await scoreFile(port, c.file);
    out[c.name] = summarize(result);
    primary[c.name] = result['desktop-light']._primary;
  }
  Object.defineProperty(out, 'primary', { value: primary }); // not enumerable: totals skip it
  return out;
}

// How many cases share the run's most common main color: high = every product got the same face.
function sameFace(run) {
  const colors = Object.values(run.primary || {}).filter(c => c !== '-');
  const top = Math.max(0, ...Object.values(colors.reduce((m, c) => ({ ...m, [c]: (m[c] || 0) + 1 }), {})));
  return `${top}/${colors.length}`;
}
const count = (sum, group) => Object.entries(sum).filter(([k]) => !group || groupOf(k) === group).reduce((n, [, h]) => n + h.length, 0);
const total = (run, group) => Object.values(run).reduce((n, s) => n + count(s, group), 0);

function printRun(name, run) {
  console.log(`\n# ${name}  (total hits: ${total(run)}, cases sharing one main color: ${sameFace(run)})`);
  for (const [c, sum] of Object.entries(run)) {
    console.log(`\n## ${c}: ${count(sum)} hit(s), main color ${run.primary?.[c] || '-'}`);
    for (const [g, { title }] of Object.entries(GROUPS)) {
      const bad = Object.entries(sum).filter(([k, h]) => groupOf(k) === g && h.length);
      if (!bad.length) continue;
      console.log(`- ${title}`);
      for (const [k, h] of bad) console.log(`  - ${k} (${h.length}): ${h.slice(0, 5).join(' | ')}${h.length > 5 ? ' | ...' : ''}`);
    }
  }
}

// Mean and range per case and group, so one lucky run does not decide.
function printSets(sets) {
  const names = Object.keys(sets);
  const caseNames = [...new Set(Object.values(sets).flatMap(runs => runs.flatMap(r => Object.keys(r))))].sort();
  const stat = xs => {
    if (!xs.length) return '-';
    const mean = xs.reduce((a, b) => a + b, 0) / xs.length;
    return xs.length === 1 ? `${xs[0]}` : `${mean.toFixed(1)} (${Math.min(...xs)}–${Math.max(...xs)})`;
  };
  const head = `| case | ${names.join(' | ')} |\n|---|${names.map(() => '---|').join('')}`;
  console.log(`\n# ${names.map(n => `${n} (${sets[n].length} run${sets[n].length > 1 ? 's' : ''})`).join(' vs ')}  (hits, lower is better)`);
  for (const [g, { title, checks }] of Object.entries(GROUPS)) {
    console.log(`\n## ${title}: ${Object.keys(checks).join(', ')}\n\n${head}`);
    for (const c of caseNames) console.log(`| ${c} | ${names.map(n => stat(sets[n].filter(r => r[c]).map(r => count(r[c], g)))).join(' | ')} |`);
    console.log(`| **total** | ${names.map(n => `**${stat(sets[n].map(r => total(r, g)))}**`).join(' | ')} |`);
  }
  console.log(`\n## All groups\n\n${head}`);
  console.log(`| **total** | ${names.map(n => `**${stat(sets[n].map(r => total(r)))}**`).join(' | ')} |`);
  console.log(`\n## Main button color per run (the same color across cases and runs = every screen has the same face)\n\n${head}`);
  for (const c of caseNames) console.log(`| ${c} | ${names.map(n => sets[n].map(r => r.primary[c] || '-').join(' ')).join(' | ')} |`);
  console.log(`| **cases sharing one color, per run** | ${names.map(n => sets[n].map(sameFace).join(' ')).join(' | ')} |`);
}

async function main() {
  const args = process.argv.slice(2);
  if (!args.length || args.includes('-h') || args.includes('--help')) {
    console.log('Usage:\n  node evals/score.mjs <runs> [--compare <runs>] [--json <file>]\n  node evals/score.mjs --self-test');
    for (const { title, checks } of Object.values(GROUPS)) {
      console.log(`\n${title}:`);
      for (const [k, v] of Object.entries(checks)) console.log(`  ${k.padEnd(20)} ${v}`);
    }
    return 0;
  }
  const browser = await launch();
  try {
    if (args[0] === '--self-test') {
      // good = the skill's own web and mobile CSS around a small page; bad = a page that trips every check.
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
    const ci = args.indexOf('--compare');
    const ji = args.indexOf('--json');
    const sets = {};
    for (const t of [args[0]].concat(ci !== -1 ? [args[ci + 1]] : [])) {
      const runs = [];
      for (const dir of expandRuns(t)) runs.push(await scoreRun(browser.port, dir));
      sets[path.basename(path.resolve(t))] = runs;
    }
    const all = Object.values(sets);
    if (all.length === 1 && all[0].length === 1) printRun(path.basename(args[0]), all[0][0]);
    else printSets(sets);
    if (ji !== -1) fs.writeFileSync(args[ji + 1], JSON.stringify(sets, null, 2));
    return 0;
  } finally { browser.close(); }
}

main().then(code => process.exit(code), err => { console.error(err.message); process.exit(2); });
