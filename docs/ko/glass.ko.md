<!--
  glass.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/glass.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 glass.md가 기준입니다.
-->

# screendoro: 유리 (한국어 번역본)

[English](../../skills/screendoro/glass.md) | 한국어

사진, 영상, 지도 위에 작은 컨트롤 레이어를 띄울 때(지도 버튼, 재생 막대, 사진 위 설명 칩)만 읽는다. 패널, 목록, 카드, 탑바, 반복되는 항목에는 쓰지 않는다. 이것들은 `--surface`를 쓴다. 유리 레이어는 화면마다 하나. 유리 위 글자는 `--text`.

## 웹
`web.md`의 CSS 뒤에 붙인다. 토큰을 따르므로 브랜드 색과 다크 모드가 그대로 이어진다.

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
`lib/theme.dart`에 둔다. 불투명도 .8 surface 위에 블러, 고대비 설정에서는 블러 없는 일반 surface.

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

## 검사
유리를 쓴 요소는 하나이고, 사진·영상·지도 위에 있으며, 그 글자가 아래 내용의 가장 밝은 곳과 가장 어두운 곳 모두에서 4.5:1 이상이어야 한다. 아니면 배경 불투명도를 높인다.
