<!--
  flutter.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/flutter.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 flutter.md가 기준입니다.
-->

# screendoro: Flutter (한국어 번역본)

[English](../../skills/screendoro/flutter.md) | 한국어

경기천년제목 Medium TTF 파일(경기도 공식 사이트에서 받는다. woff는 안 된다)을 `assets/fonts/GyeonggiTitleM.ttf`에 둔다.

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
    surface: c(0xFFFFFFFF, 0xFF1E2125), onSurface: c(0xFF000000, 0xFFFFFFFF),
    tertiary: c(0xFF8A5A00, 0xFFE0B04A), onTertiary: c(0xFFFFFFFF, 0xFF15171A),
    onSurfaceVariant: c(0xFF6B6A66, 0xFF9C9A95),
    outline: c(0xFF8F8D88, 0xFF6A6F77), outlineVariant: c(0xFFE2E0DA, 0xFF2E3238),
    error: c(0xFFB3261E, 0xFFF28B82), onError: c(0xFFFFFFFF, 0xFF15171A),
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
    cardTheme: CardThemeData(elevation: 0, shape: r8.copyWith(side: BorderSide(color: s.outlineVariant))),
    inputDecorationTheme: InputDecorationTheme(
      filled: true, fillColor: s.surface, isDense: true,
      contentPadding: const EdgeInsets.symmetric(horizontal: Space.md, vertical: Space.sm),
      border: OutlineInputBorder(borderRadius: BorderRadius.circular(Radii.md), borderSide: BorderSide(color: s.outline)),
      enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(Radii.md), borderSide: BorderSide(color: s.outline)),
      focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(Radii.md), borderSide: BorderSide(color: s.primary)),
      errorStyle: TextStyle(fontSize: 14, color: s.error),
      floatingLabelBehavior: FloatingLabelBehavior.never,
    ),
    filledButtonTheme: FilledButtonThemeData(style: FilledButton.styleFrom(shape: r8)),
    dividerTheme: DividerThemeData(color: s.outlineVariant, thickness: 1, space: 1),
  );
}
```

- 본문은 플랫폼 기본 글꼴을 쓴다.
- 위젯에는 `Space`, `Radii`, `colorScheme` 값만 쓴다. 표 안의 숫자에는 `tabularNums`를 merge한다.
- 아이콘: `Icons.*_outlined`.
- 상태: 위험은 `colorScheme.error`, 경고는 `colorScheme.tertiary`, 성공은 `colorScheme.primary`.
- 선은 `outlineVariant`, 입력란 테두리는 `outline`.
- 레이블은 `labelText`가 아니라 입력란 위의 `Text`에 둔다. 오류는 `errorText`로 보여 준다. 포커스된 입력란은 테두리 색만 바뀐다(1px `primary`). 더 두꺼운 링은 없다.
- 정렬(SKILL.md 4절): `Row(crossAxisAlignment: CrossAxisAlignment.center)`. 동작이 붙은 제목 줄은 `CrossAxisAlignment.baseline`과 `textBaseline: TextBaseline.alphabetic`. 짧은 글자: `Expanded`/`Flexible` 안에서 `Text(maxLines: 1, overflow: TextOverflow.ellipsis)`, 전체 글자는 `Tooltip`에. 목록과 카드 제목은 `maxLines: 2`. 한 줄에 놓인 카드: `IntrinsicHeight`나 고정 높이로 높이를 맞춘다.
- 모션: `Duration(milliseconds: 150)`, `Curves.easeOut`. `MediaQuery.disableAnimationsOf(context)`일 때는 모션 없음.
- 레이아웃: 페이지를 `ConstrainedBox(constraints: BoxConstraints(maxWidth: 1200))`로 감싼다.
- 모바일(SKILL.md 5절): `AppBar(centerTitle: true)`. 메뉴 항목이 6개 이상이면 `leading`의 메뉴 `IconButton`으로 `Drawer`를 연다. 5개 이하면 `Scaffold(extendBody: true)`와 `NavigationBar`를 쓰고, 배경은 아래 `glass`로 해서 콘텐츠가 비쳐 보이게 하며, 목록 아래 여백은 `MediaQuery.paddingOf(context).bottom + 80`. 필터 칩은 가로 `SingleChildScrollView`에 넣는다.
- 유리(글래스, `lib/theme.dart`에 둔다): 불투명도 .8 surface 위에 블러, 고대비 설정에서는 블러 없는 일반 surface.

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
`flutter analyze`를 실행한 뒤, 아래 검색에 걸리는 곳을 모두 고친다:
`rg "Color\(0x|Colors\.|EdgeInsets\.\w+\([^)]*\b[1-9]|circular\([1-9]|SizedBox\([^)]*(width|height): *[1-9]" lib --glob "!**/theme.dart"`
