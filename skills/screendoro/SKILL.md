---
name: screendoro
description: >-
  Design rules for building web screens, pages, components, and HTML mockups.
  Use whenever you create or restyle any user-facing UI.
  Loads the Gyeonggi Cheonnyeon font from the web and keeps the result free of generic AI-template looks.
---

# screendoro

Follow every rule below on every screen.

- Use the Gyeonggi Cheonnyeon font (경기천년체), loaded from the web with the CSS below. Headings use `GyeonggiTitleM`, body text uses `GyeonggiBatang`.
- Buttons have rounded corners.
- No pill-shaped buttons.
- No subtitle or description text under a title.
- No double borders.
- Use liquid glass only on floating elements (navigation bars, toolbars, dialogs, menus, popovers), with the CSS below. Content panels stay opaque.
- Glass edges are one 1px line, with no inner highlight.
- Text on glass keeps a contrast of at least 4.5:1.
- No generic AI-template design: purple or blue gradients, centered hero with a small tag above the title, rows of identical icon cards, emoji as icons, the same large radius on everything.

```css
@font-face {
  font-family: 'GyeonggiTitleM';
  src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_one@1.0/GyeonggiTitleM.woff') format('woff');
  font-display: swap;
}
@font-face {
  font-family: 'GyeonggiBatang';
  src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_one@1.0/GyeonggiBatang.woff') format('woff');
  font-display: swap;
}
```

```css
.glass {
  background: rgb(22 26 36 / .72); /* light theme: rgb(255 255 255 / .72) */
  border: 1px solid rgb(255 255 255 / .14); /* light theme: rgb(255 255 255 / .75) */
  backdrop-filter: saturate(180%) blur(24px);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  box-shadow: 0 8px 30px rgb(0 0 0 / .25);
}
@media (prefers-reduced-transparency: reduce) {
  .glass { background: rgb(22 26 36); backdrop-filter: none; -webkit-backdrop-filter: none; }
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass { background: rgb(22 26 36); }
}
```
