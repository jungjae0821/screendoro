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
  --text:#1C1D1F; --text-muted:#6B6A66;
  --primary:#1F6F50; --primary-hover:#1A5E44; --on-primary:#FFF;
  --accent:#B04E1C; --on-accent:#FFF;
  --danger:#B3261E; --on-danger:#FFF; --warning:#8A5A00;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .12);
  --glass-bg: rgb(255 255 255 / .8); --glass-border: rgb(0 0 0 / .08);
}
@media (prefers-color-scheme: dark) { :root {
  --bg:#15171A; --surface:#1E2125; --border:#2E3238; --border-strong:#6A6F77; --hover:#262A2F;
  --text:#ECEBE8; --text-muted:#9C9A95;
  --primary:#4FB58A; --primary-hover:#6BC49E; --on-primary:#15171A;
  --accent:#F08A50; --on-accent:#15171A;
  --danger:#F28B82; --on-danger:#15171A; --warning:#E0B04A;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .4);
  --glass-bg: rgb(30 33 37 / .8); --glass-border: rgb(255 255 255 / .12);
} }
body { font: 16px/1.5 var(--font-body); background: var(--bg); color: var(--text); }
h1, h2, h3 { font-family: var(--font-title); font-weight: normal; font-synthesis: none; line-height: 1.25; }
h1 { font-size: 32px; } h2 { font-size: 24px; } h3 { font-size: 20px; }
h4 { font: 600 16px/1.25 var(--font-body); }
td.num { text-align: right; font-variant-numeric: tabular-nums; }
:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
:disabled, [aria-disabled="true"] { opacity: .4; cursor: not-allowed; }
input:not([type=checkbox], [type=radio]), select, textarea { height: 40px; padding: 0 12px; border: 1px solid var(--border-strong); border-radius: 8px; background: var(--surface); color: var(--text); font: inherit; }
textarea { height: auto; padding: 8px 12px; }
[aria-invalid="true"] { border-color: var(--danger); }
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition: none !important; animation: none !important; } }

.glass {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 12px; box-shadow: var(--shadow-float);
  backdrop-filter: saturate(150%) blur(20px); -webkit-backdrop-filter: saturate(150%) blur(20px);
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; -webkit-backdrop-filter: none; } }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .glass { background: var(--surface); } }
```

- No raw hex outside `:root`.
- Errors: `aria-invalid="true"` on the input, message linked with `aria-describedby`.
- Icons: Lucide, `stroke-width: 1.75`.

## Check
Open the page and read the DOM/accessibility tree, not screenshots. Then fix every hit outside `:root`:
`rg -n "#[0-9a-fA-F]{3,8}\b|rgba?\(" --glob "*.{css,html}"`
