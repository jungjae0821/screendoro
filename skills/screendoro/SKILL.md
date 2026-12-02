---
name: screendoro
description: >-
  Design rules for user-facing UI on the web (HTML/CSS pages, components, mockups)
  and in Flutter apps. Use whenever you create or restyle a screen.
  Gives concrete color, spacing, type, radius and state values, uses the Gyeonggi Cheonnyeon
  title font for headings only, and keeps the result free of generic AI-template looks.
---

# screendoro

## 1. Product first
Write one line on what the product and screen are for. Give the most space and contrast to that. No hero.

## 2. Values (do not invent others)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F7F6F3` | `#15171A` | page |
| `--surface` | `#FFFFFF` | `#1E2125` | cards, panels, dialogs |
| `--border` | `#E2E0DA` | `#2E3238` | 1px lines |
| `--hover` | `#EFEDE8` | `#262A2F` | hover, selected bg |
| `--text` | `#1C1D1F` | `#ECEBE8` | body |
| `--text-muted` | `#6B6A66` | `#9C9A95` | labels |
| `--primary` | `#1F6F50` | `#4FB58A` | buttons, links, focus |
| `--primary-hover` | `#1A5E44` | `#6BC49E` | primary hover |
| `--on-primary` | `#FFFFFF` | `#15171A` | text on primary |
| `--accent` | `#B04E1C` | `#F08A50` | max one per screen |
| `--on-accent` | `#FFFFFF` | `#15171A` | text on accent |

- Spacing: `4 8 12 16 24 32 48`
- Type: `12 14 16 20 24 32` px. Body 16 (tables 14), h1 32, h2 24. Line height 1.5 body, 1.25 headings.
- Radius: 4 small, 8 buttons/inputs/cards, 12 dialogs. No pills.
- Shadow only on floating layers: `0 4px 16px rgb(0 0 0 / .12)` (dark `.4`).
- States: hover `--hover` (primary: `--primary-hover`); focus 2px `--primary` outline, offset 2; disabled opacity .4; selected `--primary` text on `--hover`.
- Icons: one outline set, 20px (16 in dense rows), `currentColor`. Web Lucide stroke 1.75, Flutter `Icons.*_outlined`.

## 3. Rules
- Title font only for headings ≥20px, weight normal, no synthesis. Everything else: system sans; small headings 600.
- No subtitle under a title.
- No double borders.
- No one-sided colored border or inset shadow.
- No gradients, centered hero with tag, identical icon-card rows, emoji icons.
- Contrast ≥4.5:1. Accent as text only ≥20px.
- Glass: max one per screen, only for controls floating over images or scrolling content. Text on glass uses `--text`.

## 4. Tables (if any)
- Header 12–14px, 600, `--text-muted`, sticky.
- Rows 40px (dense 32), 1px `--border` between rows only. No zebra, no vertical lines.
- Numbers right-aligned, tabular figures. Text left-aligned.
- No extra bordered wrapper.

## 5. Web
```css
@font-face {
  font-family: 'GyeonggiTitleM';
  src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_one@1.0/GyeonggiTitleM.woff') format('woff');
  font-display: swap;
}
:root {
  --font-body: system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  --font-title: 'GyeonggiTitleM', var(--font-body);
  --bg:#F7F6F3; --surface:#FFF; --border:#E2E0DA; --hover:#EFEDE8;
  --text:#1C1D1F; --text-muted:#6B6A66;
  --primary:#1F6F50; --primary-hover:#1A5E44; --on-primary:#FFF;
  --accent:#B04E1C; --on-accent:#FFF;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .12);
  --glass-bg: rgb(255 255 255 / .8); --glass-border: rgb(0 0 0 / .08);
}
@media (prefers-color-scheme: dark) { :root {
  --bg:#15171A; --surface:#1E2125; --border:#2E3238; --hover:#262A2F;
  --text:#ECEBE8; --text-muted:#9C9A95;
  --primary:#4FB58A; --primary-hover:#6BC49E; --on-primary:#15171A;
  --accent:#F08A50; --on-accent:#15171A;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .4);
  --glass-bg: rgb(30 33 37 / .8); --glass-border: rgb(255 255 255 / .12);
} }
body { font: 16px/1.5 var(--font-body); background: var(--bg); color: var(--text); }
h1, h2 { font-family: var(--font-title); font-weight: normal; font-synthesis: none; line-height: 1.25; }
h1 { font-size: 32px; } h2 { font-size: 24px; }
h3 { font: 600 16px/1.25 var(--font-body); }
td.num { text-align: right; font-variant-numeric: tabular-nums; }
:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
:disabled, [aria-disabled="true"] { opacity: .4; cursor: not-allowed; }

.glass {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 12px; box-shadow: var(--shadow-float);
  backdrop-filter: saturate(150%) blur(20px); -webkit-backdrop-filter: saturate(150%) blur(20px);
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; -webkit-backdrop-filter: none; } }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .glass { background: var(--surface); } }
```
No raw hex outside `:root`.

## 6. Flutter
Put the 경기천년제목 Medium TTF (official Gyeonggi-do site; woff won't work) at `assets/fonts/GyeonggiTitleM.ttf`.

```yaml
flutter:
  fonts:
    - family: GyeonggiTitleM
      fonts: [{ asset: assets/fonts/GyeonggiTitleM.ttf }]
```

`lib/theme.dart`:
```dart
import 'package:flutter/material.dart';

class Space { static const xs = 4.0, sm = 8.0, md = 12.0, lg = 16.0, xl = 24.0, xxl = 32.0, xxxl = 48.0; }
class Radii { static const sm = 4.0, md = 8.0, lg = 12.0; }
const tabularNums = TextStyle(fontFeatures: [FontFeature.tabularFigures()]);

ThemeData buildTheme(Brightness b) {
  final d = b == Brightness.dark;
  Color c(int light, int dark) => Color(d ? dark : light);
  final s = ColorScheme(
    brightness: b,
    primary: c(0xFF1F6F50, 0xFF4FB58A), onPrimary: c(0xFFFFFFFF, 0xFF15171A),
    secondary: c(0xFFB04E1C, 0xFFF08A50), onSecondary: c(0xFFFFFFFF, 0xFF15171A),
    surface: c(0xFFFFFFFF, 0xFF1E2125), onSurface: c(0xFF1C1D1F, 0xFFECEBE8),
    onSurfaceVariant: c(0xFF6B6A66, 0xFF9C9A95), outline: c(0xFFE2E0DA, 0xFF2E3238),
    error: const Color(0xFFC0392B), onError: Colors.white,
  );
  const title = TextStyle(fontFamily: 'GyeonggiTitleM', fontWeight: FontWeight.normal, height: 1.25);
  final r8 = RoundedRectangleBorder(borderRadius: BorderRadius.circular(Radii.md));
  return ThemeData(
    colorScheme: s,
    scaffoldBackgroundColor: c(0xFFF7F6F3, 0xFF15171A),
    hoverColor: c(0xFFEFEDE8, 0xFF262A2F),
    textTheme: TextTheme(
      headlineMedium: title.copyWith(fontSize: 32),
      headlineSmall: title.copyWith(fontSize: 24),
      titleLarge: title.copyWith(fontSize: 20),
      titleMedium: const TextStyle(fontSize: 16, fontWeight: FontWeight.w600, height: 1.25),
      bodyLarge: const TextStyle(fontSize: 16, height: 1.5),
      bodyMedium: const TextStyle(fontSize: 14, height: 1.5),
      labelSmall: const TextStyle(fontSize: 12),
    ),
    iconTheme: const IconThemeData(size: 20),
    cardTheme: CardThemeData(elevation: 0, shape: r8.copyWith(side: BorderSide(color: s.outline))),
    filledButtonTheme: FilledButtonThemeData(style: FilledButton.styleFrom(shape: r8)),
    dividerTheme: DividerThemeData(color: s.outline, thickness: 1, space: 1),
  );
}
```
Body uses the platform font. Only `Space`, `Radii`, `colorScheme` values in widgets. Glass: `ClipRRect`(12) + `BackdropFilter` over surface at .8.

## 7. Check before finishing
Re-check sections 2–4.
- Web: read the DOM/accessibility tree, not screenshots.
- Flutter: `flutter analyze`, then `rg "Color\(0x|Colors\.|EdgeInsets\.\w+\(\d|circular\(\d" lib --glob "!**/theme.dart"` and fix every hit.
