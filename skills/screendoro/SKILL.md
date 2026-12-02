---
name: screendoro
description: >-
  Design rules for user-facing UI on the web (HTML/CSS pages, components, mockups)
  and in Flutter apps. Use whenever you create or restyle a screen.
  Gives concrete color, spacing, type and radius values, uses the Gyeonggi Cheonnyeon
  title font for headings only, and keeps the result free of generic AI-template looks.
---

# screendoro

## 1. Start with the product

Before writing any UI, write one line that says what the product is and what the screen is for, e.g.
"A baseball stats app: tables and numbers are the main thing."
Let that line decide what gets the most space and contrast. Data screens put the table first, not a hero.

## 2. Values (use these, do not invent new ones)

**Color** — one primary, one accent, neutrals. No purple or blue gradients.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F7F6F3` | `#15171A` | page background |
| `--surface` | `#FFFFFF` | `#1E2125` | cards, panels, dialogs |
| `--border` | `#E2E0DA` | `#2E3238` | the one border line |
| `--text` | `#1C1D1F` | `#ECEBE8` | body text |
| `--text-muted` | `#6B6A66` | `#9C9A95` | labels, captions |
| `--primary` | `#1F6F50` | `#4FB58A` | main buttons, links, selection |
| `--accent` | `#D9662B` | `#F08A50` | one highlight per screen at most |

**Spacing** — 4px base. Only `4, 8, 12, 16, 24, 32, 48`.

**Type scale** — `12, 14, 16, 20, 24, 32` px. Body text 16px (14px in dense tables). Line height 1.5 for body, 1.25 for headings. Numbers in tables use `font-variant-numeric: tabular-nums` and are right-aligned.

**Radius** — `4px` small (tags, checkboxes), `8px` buttons, inputs, cards, `12px` dialogs. Nothing larger. No pill shapes.

**Elevation** — content sits flat on `--surface` with a 1px `--border`. Only floating layers (menus, dialogs, popovers) get a shadow: `0 4px 16px rgb(0 0 0 / .12)` (dark: `.4`). No blur or glass effects.

## 3. Rules

- Headings (h1–h3) use `GyeonggiTitleM`. Everything else uses the system sans stack. Never use the title font for body or small UI text.
- `GyeonggiTitleM` has one weight. Do not set it bold; keep `font-weight: normal` and `font-synthesis: none`.
- No subtitle or description text under a title.
- No double borders (e.g. a bordered card inside a bordered panel).
- No generic AI-template design: centered hero with a small tag above the title, rows of identical icon cards, emoji as icons, the same radius on everything.
- Text contrast at least 4.5:1 in both themes.

## 4. Web

```css
@font-face {
  font-family: 'GyeonggiTitleM';
  src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_one@1.0/GyeonggiTitleM.woff') format('woff');
  font-weight: normal;
  font-display: swap;
}

:root {
  --font-title: 'GyeonggiTitleM', system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  --font-body: system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif;

  --bg: #F7F6F3; --surface: #FFFFFF; --border: #E2E0DA;
  --text: #1C1D1F; --text-muted: #6B6A66;
  --primary: #1F6F50; --accent: #D9662B;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .12);
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #15171A; --surface: #1E2125; --border: #2E3238;
    --text: #ECEBE8; --text-muted: #9C9A95;
    --primary: #4FB58A; --accent: #F08A50;
    --shadow-float: 0 4px 16px rgb(0 0 0 / .4);
  }
}

body { font-family: var(--font-body); font-size: 16px; line-height: 1.5; background: var(--bg); color: var(--text); }
h1, h2, h3 { font-family: var(--font-title); font-weight: normal; font-synthesis: none; line-height: 1.25; }
```

Use the tokens everywhere; no raw hex values outside `:root`.

## 5. Flutter

1. Get the TTF of 경기천년제목 Medium from the official Gyeonggi-do font page (the CDN above only has woff, which Flutter can't use). Put it at `assets/fonts/GyeonggiTitleM.ttf`.
2. Register it in `pubspec.yaml`:

```yaml
flutter:
  fonts:
    - family: GyeonggiTitleM
      fonts:
        - asset: assets/fonts/GyeonggiTitleM.ttf
```

3. Put the values in one theme file:

```dart
class Space { static const xs = 4.0, sm = 8.0, md = 12.0, lg = 16.0, xl = 24.0, xxl = 32.0, xxxl = 48.0; }
class Radii { static const sm = 4.0, md = 8.0, lg = 12.0; }

ThemeData buildTheme(Brightness b) {
  final dark = b == Brightness.dark;
  final scheme = ColorScheme(
    brightness: b,
    primary: dark ? const Color(0xFF4FB58A) : const Color(0xFF1F6F50),
    onPrimary: dark ? const Color(0xFF15171A) : Colors.white,
    secondary: dark ? const Color(0xFFF08A50) : const Color(0xFFD9662B),
    onSecondary: Colors.white,
    surface: dark ? const Color(0xFF1E2125) : Colors.white,
    onSurface: dark ? const Color(0xFFECEBE8) : const Color(0xFF1C1D1F),
    outline: dark ? const Color(0xFF2E3238) : const Color(0xFFE2E0DA),
    error: const Color(0xFFC0392B),
    onError: Colors.white,
  );
  const title = TextStyle(fontFamily: 'GyeonggiTitleM', fontWeight: FontWeight.normal, height: 1.25);
  return ThemeData(
    colorScheme: scheme,
    scaffoldBackgroundColor: dark ? const Color(0xFF15171A) : const Color(0xFFF7F6F3),
    textTheme: TextTheme(
      headlineMedium: title.copyWith(fontSize: 32),
      headlineSmall: title.copyWith(fontSize: 24),
      titleLarge: title.copyWith(fontSize: 20),
      bodyLarge: const TextStyle(fontSize: 16, height: 1.5),
      bodyMedium: const TextStyle(fontSize: 14, height: 1.5),
      labelSmall: const TextStyle(fontSize: 12),
    ),
    cardTheme: CardThemeData(
      elevation: 0,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(Radii.md),
        side: BorderSide(color: scheme.outline),
      ),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(Radii.md)),
      ),
    ),
  );
}
```

Body text uses the platform default font (no `fontFamily`). Do not use `BackdropFilter`. Use `Space.*` for every padding and gap.

## 6. Check before finishing

Open the result and go through section 2 and 3 one by one.
- Web: open the page in the browser and read the DOM / accessibility tree (e.g. `read_page`) instead of taking screenshots. Check that headings use the title font, colors come from tokens, and radii and spacing are on the scale.
- Flutter: run `flutter analyze`, then run the app and check the widget tree (`debugDumpApp()` or the inspector) instead of screenshots.
