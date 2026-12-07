# screendoro: web

```css
@font-face {
  font-family: 'GyeonggiTitleM';
  src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_one@1.0/GyeonggiTitleM.woff') format('woff');
  font-display: swap;
}
:root {
  --font-body: system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  --font-title: 'GyeonggiTitleM', var(--font-body);
  --bg:#F7F6F3; --surface:#FFF; --border:#E2E0DA; --border-strong:#8F8D88; --hover:#EFEDE8;
  --text:#000; --text-muted:#6B6A66;
  /* BRAND: values from `node colors.js brand` (SKILL.md section 2). No accent: delete its line. */
  --primary:BRAND; --primary-hover:BRAND; --on-primary:BRAND;
  --accent:BRAND; --on-accent:BRAND;
  --danger:#B3261E; --on-danger:#FFF; --warning:#8A5A00; --success:#1F6F50;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .12);
}
@media (prefers-color-scheme: dark) { :root {
  --bg:#15171A; --surface:#1E2125; --border:#2E3238; --border-strong:#6A6F77; --hover:#262A2F;
  --text:#FFF; --text-muted:#9C9A95;
  --primary:BRAND; --primary-hover:BRAND; --on-primary:BRAND;
  --accent:BRAND; --on-accent:BRAND;
  --danger:#F28B82; --on-danger:#15171A; --warning:#E0B04A; --success:#4FB58A;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .4);
} }
body { font: 16px/1.5 var(--font-body); background: var(--bg); color: var(--text); }
h1, h2, h3 { font-family: var(--font-title); font-weight: normal; font-synthesis: none; line-height: 1.25; }
h1 { font-size: 32px; } h2 { font-size: 24px; } h3 { font-size: 20px; }
h4 { font: 600 16px/1.25 var(--font-body); }
td.num { text-align: right; font-variant-numeric: tabular-nums; }
:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
:disabled, [aria-disabled="true"] { opacity: .4; cursor: not-allowed; }
input:not([type=checkbox], [type=radio]), select, textarea { box-sizing: border-box; height: 40px; padding: 0 12px; border: 1px solid var(--border-strong); border-radius: 8px; background: var(--surface); color: var(--text); font: inherit; }
textarea { height: auto; padding: 8px 12px; }
input:not([type=checkbox], [type=radio]):focus, select:focus, textarea:focus { outline: none; border-width: 2px; border-color: var(--primary); padding-left: 11px; padding-right: 11px; }
textarea:focus { padding-top: 7px; padding-bottom: 7px; }
[aria-invalid="true"] { border-color: var(--danger); }
[hidden] { display: none !important; }
.truncate { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition: none !important; animation: none !important; } }

.btn { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 40px; padding: 0 16px; border: 1px solid transparent; border-radius: 8px; font: 600 14px/1 var(--font-body); white-space: nowrap; text-decoration: none; cursor: pointer; }
.btn svg, .icon-btn svg { width: 20px; height: 20px; flex: none; }
.btn-primary { background: var(--primary); color: var(--on-primary); }
.btn-secondary { background: var(--surface); border-color: var(--border-strong); color: var(--text); }
.btn-ghost { background: none; color: var(--text); }
.btn-danger { background: var(--danger); color: var(--on-danger); }
.icon-btn { box-sizing: border-box; display: inline-grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 0; border-radius: 8px; background: none; color: var(--text); cursor: pointer; }
.btn-primary:hover:not(:disabled, [aria-disabled="true"]) { background: var(--primary-hover); }
.btn-secondary:hover:not(:disabled, [aria-disabled="true"]), .btn-ghost:hover:not(:disabled, [aria-disabled="true"]), .icon-btn:hover:not(:disabled, [aria-disabled="true"]) { background: var(--hover); }
.btn-danger:hover:not(:disabled, [aria-disabled="true"]) { background: color-mix(in srgb, var(--danger) 88%, var(--text)); }
.btn-sm { height: 32px; padding: 0 12px; }
.icon-btn.btn-sm { width: 32px; height: 32px; padding: 0; }
.btn-sm svg { width: 16px; height: 16px; }
.spinner { width: 16px; height: 16px; flex: none; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; }
:is(p, td, dd) > a:not([class]) { color: var(--primary); text-decoration: none; }
:is(p, td, dd) > a:not([class]):hover { text-decoration: underline; }
.side-nav a { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; border-radius: 8px; color: var(--text); text-decoration: none; }
.side-nav a:hover { background: var(--hover); }
.side-nav a[aria-current="page"] { color: var(--primary); background: var(--hover); font-weight: 600; }
```

- No raw hex outside `:root`. Icons: Lucide, `stroke-width: 1.75`.
- Errors: `aria-invalid="true"` on the input, message linked with `aria-describedby`.
- Rows: `display: flex; align-items: center`; heading with an action: `align-items: baseline`.
- Short text: `.truncate` plus `title`; list and card titles `.clamp-2`. Their flex or grid parents need `min-width: 0`.
- Card grids: `grid-template-columns: repeat(auto-fill, minmax(<fixed>, 1fr))`, `align-items: stretch`.
- Buttons: `.btn` plus `.btn-primary`, `.btn-secondary`, `.btn-ghost` or `.btn-danger`; dense adds `.btn-sm`. Icon-only: `.icon-btn` with `aria-label` and `title`. Rows go in `.actions`. Loading: `disabled aria-busy="true"` and `<span class="spinner" aria-hidden="true"></span>` in place of the icon.
- Dialogs: `<dialog>` with `showModal()` (keeps focus inside, closes on Escape); `autofocus` on the first field or cancel; on `close`, focus the opener. `--surface`, radius 12, `--shadow-float`, padding 24, `::backdrop { background: rgb(0 0 0 / .4); }`.
- Sidebar: `<nav class="side-nav" aria-label="...">`, one link per row, current link `aria-current="page"`.
- Toast: one `<div role="status" aria-live="polite">` fixed bottom center, `--surface`, `--shadow-float`, radius 8.

## Check
No `BRAND` is left. Read the DOM/accessibility tree, not screenshots. Fix every hit outside `:root`:
`rg -n "#[0-9a-fA-F]{3,8}\b|rgba?\(" --glob "*.{css,html}"`

At 1280px, run these in the page and fix every hit. Short text broken into lines (section 4):
```js
[...document.querySelectorAll('a,button,label,th,td,dt,dd,li,span,p,h1,h2,h3,h4')]
  .filter(e => {
    if (e.children.length || e.textContent.trim().length > 40) return false;
    const r = document.createRange(); r.selectNodeContents(e);
    return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size > 1;
  })
  .map(e => e.textContent.trim())
```
Buttons not 32 or 40px high (clickable cards excluded), and forms, dialogs or toolbars with two primaries (section 5):
```js
[...document.querySelectorAll('button, .btn')]
  .filter(b => b.offsetParent && !b.querySelector('img, picture, h1, h2, h3, h4, p') && b.getBoundingClientRect().height < 64 && ![32, 40].includes(Math.round(b.getBoundingClientRect().height)))
  .map(b => b.textContent.trim() || b.getAttribute('aria-label'))
  .concat([...document.querySelectorAll('form, dialog, [role=toolbar]')]
    .filter(f => f.querySelectorAll('.btn-primary').length > 1).map(f => 'two primaries: ' + (f.id || f.tagName)))
```
Click a text input: only its border changes (`--primary`, 2px) and the text does not move.
