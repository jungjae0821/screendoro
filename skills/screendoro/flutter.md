# screendoro: Flutter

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

// (light, dark) from `node colors.js brand` (SKILL.md section 2). No accent: leave the second line.
const brandPrimary = (0xFF______, 0xFF______), brandPrimaryHover = (0xFF______, 0xFF______), brandOnPrimary = (0xFF______, 0xFF______);
const brandAccent = brandPrimary, brandOnAccent = brandOnPrimary;

Color successColor(BuildContext context) =>
    Theme.of(context).brightness == Brightness.dark ? const Color(0xFF4FB58A) : const Color(0xFF1F6F50);

ButtonStyle buttonStyle(Color bg, Color fg, Color hoverBg, {Color? border}) {
  Color off(Color x) => x.withValues(alpha: x.a * .4);
  return ButtonStyle(
    minimumSize: const WidgetStatePropertyAll(Size(0, 40)),
    padding: const WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: Space.lg)),
    shape: WidgetStatePropertyAll(RoundedRectangleBorder(borderRadius: BorderRadius.circular(Radii.md))),
    textStyle: const WidgetStatePropertyAll(TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
    iconSize: const WidgetStatePropertyAll(20),
    elevation: const WidgetStatePropertyAll(0),
    overlayColor: const WidgetStatePropertyAll(Colors.transparent),
    backgroundColor: WidgetStateProperty.resolveWith((st) =>
        st.contains(WidgetState.disabled) ? off(bg) : st.contains(WidgetState.hovered) ? hoverBg : bg),
    foregroundColor: WidgetStateProperty.resolveWith((st) => st.contains(WidgetState.disabled) ? off(fg) : fg),
    side: WidgetStateProperty.resolveWith((st) => border == null
        ? BorderSide.none
        : BorderSide(color: st.contains(WidgetState.disabled) ? off(border) : border)),
  );
}

const denseButton = ButtonStyle(
  minimumSize: WidgetStatePropertyAll(Size(0, 32)),
  padding: WidgetStatePropertyAll(EdgeInsets.symmetric(horizontal: Space.md)),
  iconSize: WidgetStatePropertyAll(16),
);

ThemeData buildTheme(Brightness b) {
  final d = b == Brightness.dark;
  Color c(int light, int dark) => Color(d ? dark : light);
  Color p((int, int) v) => c(v.$1, v.$2);
  final s = ColorScheme(
    brightness: b,
    primary: p(brandPrimary), onPrimary: p(brandOnPrimary),
    secondary: p(brandAccent), onSecondary: p(brandOnAccent),
    surface: c(0xFFFFFFFF, 0xFF1E2125), onSurface: c(0xFF000000, 0xFFFFFFFF),
    tertiary: c(0xFF8A5A00, 0xFFE0B04A), onTertiary: c(0xFFFFFFFF, 0xFF15171A),
    onSurfaceVariant: c(0xFF6B6A66, 0xFF9C9A95),
    outline: c(0xFF8F8D88, 0xFF6A6F77), outlineVariant: c(0xFFE2E0DA, 0xFF2E3238),
    error: c(0xFFB3261E, 0xFFF28B82), onError: c(0xFFFFFFFF, 0xFF15171A),
  );
  const title = TextStyle(fontFamily: 'GyeonggiTitleM', fontWeight: FontWeight.normal, height: 1.25);
  final r8 = RoundedRectangleBorder(borderRadius: BorderRadius.circular(Radii.md));
  final hover = c(0xFFEFEDE8, 0xFF262A2F);
  OutlineInputBorder line(Color x, [double w = 1]) =>
      OutlineInputBorder(borderRadius: BorderRadius.circular(Radii.md), borderSide: BorderSide(color: x, width: w));
  return ThemeData(
    colorScheme: s,
    scaffoldBackgroundColor: c(0xFFF7F6F3, 0xFF15171A),
    hoverColor: hover,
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
    cardTheme: CardThemeData(elevation: 0, shape: r8.copyWith(side: BorderSide(color: s.outlineVariant))),
    inputDecorationTheme: InputDecorationTheme(
      filled: true, fillColor: s.surface, isDense: true,
      contentPadding: const EdgeInsets.symmetric(horizontal: Space.md, vertical: Space.sm),
      border: line(s.outline), enabledBorder: line(s.outline), focusedBorder: line(s.primary, 2),
      errorStyle: TextStyle(fontSize: 14, color: s.error),
      floatingLabelBehavior: FloatingLabelBehavior.never,
    ),
    filledButtonTheme: FilledButtonThemeData(style: buttonStyle(s.primary, s.onPrimary, p(brandPrimaryHover))),
    outlinedButtonTheme: OutlinedButtonThemeData(style: buttonStyle(s.surface, s.onSurface, hover, border: s.outline)),
    textButtonTheme: TextButtonThemeData(style: buttonStyle(Colors.transparent, s.onSurface, hover)),
    iconButtonTheme: IconButtonThemeData(style: IconButton.styleFrom(
      fixedSize: const Size(40, 40), iconSize: 20, shape: r8, foregroundColor: s.onSurface, hoverColor: hover)),
    dividerTheme: DividerThemeData(color: s.outlineVariant, thickness: 1, space: 1),
    navigationDrawerTheme: NavigationDrawerThemeData(
      backgroundColor: s.surface, indicatorColor: hover, indicatorShape: r8,
      labelTextStyle: WidgetStateProperty.resolveWith((st) => st.contains(WidgetState.selected)
          ? TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: s.primary)
          : TextStyle(fontSize: 14, color: s.onSurface)),
      iconTheme: WidgetStateProperty.resolveWith((st) =>
          IconThemeData(size: 20, color: st.contains(WidgetState.selected) ? s.primary : s.onSurface))),
  );
}
```

- Body uses the platform font. Widgets use only `Space`, `Radii` and `colorScheme`; table numbers merge `tabularNums`. Icons: `Icons.*_outlined`.
- Status: danger `colorScheme.error`, warning `colorScheme.tertiary`, success `successColor(context)`. Lines `outlineVariant`, input borders `outline`.
- Labels: a `Text` above the field, not `labelText`. Errors via `errorText`.
- Alignment: rows `CrossAxisAlignment.center`; heading plus action `CrossAxisAlignment.baseline` with `TextBaseline.alphabetic`. Short text: `Text(maxLines: 1, overflow: TextOverflow.ellipsis)` in `Expanded`/`Flexible` plus a `Tooltip`; titles `maxLines: 2`. Equal card heights: `IntrinsicHeight` or a fixed height.
- Motion: 150ms, `Curves.easeOut`, none when `MediaQuery.disableAnimationsOf(context)`. Pages: `ConstrainedBox(constraints: BoxConstraints(maxWidth: 1200))`.
- Buttons: primary `FilledButton`, secondary `OutlinedButton`, ghost `TextButton`, icon-only `IconButton` with `tooltip`. Danger: `FilledButton(style: buttonStyle(s.error, s.onError, Color.lerp(s.error, s.onSurface, .12)!))`. Dense: `style: denseButton` (danger: `denseButton.merge(...)`); dense icon: `IconButton.styleFrom(fixedSize: const Size(32, 32), iconSize: 16)`. Rows: `Row(mainAxisAlignment: MainAxisAlignment.end, spacing: Space.sm)`, primary last. Loading: `onPressed: null`, `.icon` with `SizedBox.square(dimension: 16, child: CircularProgressIndicator(strokeWidth: 2, color: <text color>))`.
- Dialogs: `showDialog` (traps and returns focus), `autofocus: true` on the first field or cancel. Toasts: `showSnackBar(SnackBar(content: ..., action: SnackBarAction(label: 'Undo', ...), duration: const Duration(seconds: 5), behavior: SnackBarBehavior.floating))`.

## Check
Run `flutter analyze`, then fix every hit of:
`rg "Color\(0x|Colors\.|EdgeInsets\.\w+\([^)]*\b[1-9]|circular\([1-9]|SizedBox\([^)]*(width|height): *[1-9]" lib --glob "!**/theme.dart"`
