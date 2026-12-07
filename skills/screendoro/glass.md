# screendoro: glass

Read only when a small control layer floats over a photo, video or map (map buttons, a player bar, a caption chip on a photo). Not for panels, lists, cards, top bars or repeated items: those use `--surface`. One glass layer per screen. Text on glass uses `--text`.

## Web
Add this after the CSS in `web.md`. It follows the tokens, so brand colors and dark mode carry over.

```css
:root {
  --glass-bg: color-mix(in srgb, var(--surface) 80%, transparent);
  --glass-border: color-mix(in srgb, var(--text) 10%, transparent);
}
.glass {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 12px; box-shadow: var(--shadow-float);
  backdrop-filter: saturate(150%) blur(20px); -webkit-backdrop-filter: saturate(150%) blur(20px);
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; -webkit-backdrop-filter: none; } }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .glass { background: var(--surface); } }
```

## Flutter
Put this in `lib/theme.dart`. Blur over surface at .8, plain surface under high contrast.

```dart
import 'dart:ui' show ImageFilter;

Widget glass(BuildContext context, Widget child) {
  final s = Theme.of(context).colorScheme;
  final dark = Theme.of(context).brightness == Brightness.dark;
  final plain = MediaQuery.highContrastOf(context);
  final box = BoxDecoration(
    color: plain ? s.surface : s.surface.withValues(alpha: .8),
    borderRadius: BorderRadius.circular(Radii.lg),
    border: Border.all(color: s.outlineVariant),
    boxShadow: [BoxShadow(color: Color(dark ? 0x66000000 : 0x1F000000), blurRadius: 16, offset: const Offset(0, 4))],
  );
  final panel = DecoratedBox(decoration: box, child: child);
  if (plain) return panel;
  return ClipRRect(
    borderRadius: BorderRadius.circular(Radii.lg),
    child: BackdropFilter(filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20), child: panel),
  );
}
```

## Check
Only one element uses glass, it sits over a photo, video or map, and its text passes 4.5:1 against the lightest and darkest part of what is under it; if not, raise the background opacity.
