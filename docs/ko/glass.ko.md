<!--
  glass.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/glass.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 glass.md가 기준입니다.
-->

# screendoro: 유리 (한국어 번역본)

[English](../../skills/screendoro/glass.md) | 한국어

사진·영상·지도 위에 뜨는 작은 컨트롤 층 하나에만 쓴다(지도 버튼, 재생 막대, 사진 위 설명 칩). 패널, 목록, 카드, 위 막대는 `--surface`를 쓴다. 유리 위 글자는 `--text`.

## 웹
`web.md`의 CSS 뒤에 붙인다:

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
`lib/theme.dart`에 넣는다:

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

## 확인
유리 요소는 하나이고 사진·영상·지도 위에 있으며, 글자가 아래 내용의 가장 밝은 곳과 가장 어두운 곳 모두와 4.5:1 이상이다. 아니면 배경 불투명도를 높인다.
