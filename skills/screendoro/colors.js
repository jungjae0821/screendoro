#!/usr/bin/env node
// screendoro color tool. No dependencies.
//   node colors.js check [--<token>=<#light>/<#dark> ...]
//                                        check every token pair in SKILL.md, with any values you changed
//   node colors.js brand <#hex> [--accent <#hex>] [--plain]
//                                        derive --primary (and --accent) for light and dark from a brand color,
//                                        tint the neutrals (bg, surface, border, hover, muted text) toward its hue
//                                        unless --plain, then check every pair with those values
'use strict';

const fs = require('fs');
const path = require('path');

const WHITE = '#FFFFFF';
const NEAR_BLACK = '#15171A';

function readTokens() {
  const md = fs.readFileSync(path.join(__dirname, 'SKILL.md'), 'utf8');
  const light = {}, dark = {};
  for (const m of md.matchAll(/^\|\s*`(--[\w-]+)`\s*\|\s*`(#[0-9A-Fa-f]{6})`\s*\|\s*`(#[0-9A-Fa-f]{6})`\s*\|/gm)) {
    light[m[1]] = m[2].toUpperCase();
    dark[m[1]] = m[3].toUpperCase();
  }
  if (!light['--text']) throw new Error('token table not found in SKILL.md');
  return { light, dark };
}

const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = c => '#' + c.map(v => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('').toUpperCase();
const mix = (a, b, t) => hex(rgb(a).map((v, i) => v * (1 - t) + rgb(b)[i] * t));
function lum(h) {
  const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function toHsl(h) {
  const [r, g, b] = rgb(h).map(v => v / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const hue = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(hue * 60 + 360) % 360, s, l];
}
function fromHsl(hue, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((hue / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = hue < 60 ? [c, x, 0] : hue < 120 ? [x, c, 0] : hue < 180 ? [0, c, x] : hue < 240 ? [0, x, c] : hue < 300 ? [x, 0, c] : [c, 0, x];
  return hex([r, g, b].map(v => (v + m) * 255));
}
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

// [foreground, background, minimum, what it is]
const PAIRS = [
  ['--text', '--bg', 4.5, 'body text'], ['--text', '--surface', 4.5, 'body text'], ['--text', '--hover', 4.5, 'hovered text'],
  ['--text-muted', '--bg', 4.5, 'labels'], ['--text-muted', '--surface', 4.5, 'labels'], ['--text-muted', '--hover', 4.5, 'labels on hover'],
  ['--primary', '--bg', 4.5, 'links, focus'], ['--primary', '--surface', 4.5, 'links, focus'], ['--primary', '--hover', 4.5, 'selected text'],
  ['--on-primary', '--primary', 4.5, 'primary button'], ['--on-primary', '--primary-hover', 4.5, 'primary button hover'],
  ['--on-accent', '--accent', 4.5, 'accent fill'],
  ['--accent', '--bg', 3, 'accent text (20px+ only)'], ['--accent', '--surface', 3, 'accent text (20px+ only)'],
  ['--danger', '--bg', 4.5, 'error text'], ['--danger', '--surface', 4.5, 'error text'],
  ['--on-danger', '--danger', 4.5, 'danger button'], ['--on-danger', 'danger-hover', 4.5, 'danger button hover'],
  ['--warning', '--bg', 4.5, 'warning text'], ['--warning', '--surface', 4.5, 'warning text'],
  ['--border-strong', '--bg', 3, 'input border'], ['--border-strong', '--surface', 3, 'input border'],
];

function check(sets) {
  let failed = 0;
  for (const [mode, t] of Object.entries(sets)) {
    const val = k => (k === 'danger-hover' ? mix(t['--danger'], t['--text'], 0.12) : t[k]);
    for (const [fg, bg, min, what] of PAIRS) {
      const r = ratio(val(fg), val(bg));
      const ok = r >= min;
      if (!ok) failed++;
      console.log(`${ok ? 'ok  ' : 'FAIL'} ${mode.padEnd(5)} ${fg.padEnd(15)} on ${bg.padEnd(15)} ${r.toFixed(2).padStart(5)} (min ${min})  ${what}`);
    }
  }
  console.log(failed ? `\n${failed} pair(s) below the minimum.` : '\nAll pairs pass.');
  return failed;
}

// Move a color toward `toward` in small steps until every test passes.
function fit(start, toward, tests) {
  for (let t = 0; t <= 1.0001; t += 0.01) {
    const c = mix(start, toward, t);
    if (tests.every(f => f(c))) return c;
  }
  return null;
}

// Neutrals keep the saturation and lightness of the SKILL.md values and take the brand's hue,
// so the whole screen leans toward the brand while staying quiet. Muted text and input borders
// are then nudged until they pass again.
const NEUTRALS = ['--bg', '--surface', '--border', '--hover'];
function tint(brand, t, darkMode) {
  const [hue, sat] = toHsl(brand);
  if (sat < 0.1) return {}; // grey brand: keep the neutrals
  const out = {};
  for (const k of NEUTRALS) { const [, s, l] = toHsl(t[k]); out[k] = fromHsl(hue, s, l); }
  const bgs = { ...t, ...out };
  const toward = darkMode ? WHITE : '#000000';
  for (const [k, min] of [['--text-muted', 4.5], ['--border-strong', 3]]) {
    const [, s, l] = toHsl(t[k]);
    const tests = ['--bg', '--surface'].concat(k === '--text-muted' ? ['--hover'] : []).map(b => c => ratio(c, bgs[b]) >= min);
    out[k] = fit(fromHsl(hue, s, l), toward, tests);
    if (!out[k]) return null;
  }
  return out;
}

function derive(brand, t, darkMode, kind) {
  const isPrimary = kind === 'primary';
  const on = darkMode ? NEAR_BLACK : WHITE;
  const toward = darkMode ? WHITE : '#000000';
  const textMin = isPrimary ? 4.5 : 3; // accent is text only at 20px+
  const tests = [
    c => ratio(on, c) >= 4.5,
    c => ratio(c, t['--bg']) >= textMin,
    c => ratio(c, t['--surface']) >= textMin,
  ];
  if (isPrimary) tests.push(c => ratio(c, t['--hover']) >= 4.5);
  const base = fit(brand, toward, tests);
  if (!base) return null;
  const out = { [`--${kind}`]: base, [`--on-${kind}`]: on };
  if (isPrimary) out['--primary-hover'] = mix(base, toward, 0.15);
  return out;
}

function brand(args) {
  const isHex = v => /^#?[0-9A-Fa-f]{6}$/.test(v || '');
  const norm = v => ('#' + v.replace('#', '')).toUpperCase();
  const primary = args[0];
  const ai = args.indexOf('--accent');
  const accent = ai !== -1 ? args[ai + 1] : null;
  const plain = args.includes('--plain');
  if (!isHex(primary) || (ai !== -1 && !isHex(accent))) {
    console.error('Usage: node colors.js brand <#RRGGBB> [--accent <#RRGGBB>] [--plain]');
    return 2;
  }
  const { light, dark } = readTokens();
  const before = { light: { ...light }, dark: { ...dark } };
  for (const [mode, t] of [['light', light], ['dark', dark]]) {
    const n = plain ? {} : tint(norm(primary), t, mode === 'dark');
    if (!n) { console.error(`No passing ${mode} neutrals can be made from this color; try --plain.`); return 1; }
    Object.assign(t, n);
    const p = derive(norm(primary), t, mode === 'dark', 'primary');
    const a = accent ? derive(norm(accent), t, mode === 'dark', 'accent') : {};
    if (!p || !a) { console.error(`No passing ${mode} value can be made from this color.`); return 1; }
    Object.assign(t, p, a);
  }
  const keys = Object.keys(light).filter(k => light[k] !== before.light[k] || dark[k] !== before.dark[k]
    || k.includes('primary') || (accent && k.includes('accent')));
  console.log('Use these in place of the SKILL.md values (web :root and dark block, Flutter theme.dart).');
  console.log('Every token not listed keeps its SKILL.md value.\n');
  for (const k of keys) console.log(`${k.padEnd(16)} light ${light[k]}  dark ${dark[k]}`);
  console.log('');
  return check({ light, dark }) ? 1 : 0;
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'check') {
  const sets = readTokens();
  for (const a of rest) {
    const m = a.match(/^(--[\w-]+)=(#?[0-9A-Fa-f]{6})\/(#?[0-9A-Fa-f]{6})$/);
    if (!m || !(m[1] in sets.light)) { console.error(`Bad override: ${a} (use --token=#light/#dark)`); process.exit(2); }
    sets.light[m[1]] = ('#' + m[2].replace('#', '')).toUpperCase();
    sets.dark[m[1]] = ('#' + m[3].replace('#', '')).toUpperCase();
  }
  process.exit(check(sets) ? 1 : 0);
}
else if (cmd === 'brand') process.exit(brand(rest));
else {
  console.log('Usage:\n  node colors.js check [--<token>=<#light>/<#dark> ...]\n  node colors.js brand <#RRGGBB> [--accent <#RRGGBB>] [--plain]');
  process.exit(cmd ? 2 : 0);
}
