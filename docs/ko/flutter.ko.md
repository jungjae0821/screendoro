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
  final hover = c(0xFFEFEDE8, 0xFF262A2F);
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
      border: OutlineInputBorder(borderRadius: BorderRadius.circular(Radii.md), borderSide: BorderSide(color: s.outline)),
      enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(Radii.md), borderSide: BorderSide(color: s.outline)),
      focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(Radii.md), borderSide: BorderSide(color: s.primary)),
      errorStyle: TextStyle(fontSize: 14, color: s.error),
      floatingLabelBehavior: FloatingLabelBehavior.never,
    ),
    filledButtonTheme: FilledButtonThemeData(style: buttonStyle(s.primary, s.onPrimary, c(0xFF1A5E44, 0xFF6BC49E))),
    outlinedButtonTheme: OutlinedButtonThemeData(style: buttonStyle(s.surface, s.onSurface, hover, border: s.outline)),
    textButtonTheme: TextButtonThemeData(style: buttonStyle(Colors.transparent, s.onSurface, hover)),
    iconButtonTheme: IconButtonThemeData(style: IconButton.styleFrom(
      fixedSize: const Size(40, 40), iconSize: 20, shape: r8, foregroundColor: s.onSurface,
      hoverColor: hover)),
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

- 본문은 플랫폼 기본 글꼴을 쓴다.
- 위젯에는 `Space`, `Radii`, `colorScheme` 값만 쓴다. 표 안의 숫자에는 `tabularNums`를 merge한다.
- 아이콘: `Icons.*_outlined`.
- 상태: 위험은 `colorScheme.error`, 경고는 `colorScheme.tertiary`, 성공은 `colorScheme.primary`.
- 선은 `outlineVariant`, 입력란 테두리는 `outline`.
- 레이블은 `labelText`가 아니라 입력란 위의 `Text`에 둔다. 오류는 `errorText`로 보여 준다.
- 정렬(SKILL.md 4절): `Row(crossAxisAlignment: CrossAxisAlignment.center)`. 동작이 붙은 제목 줄은 `CrossAxisAlignment.baseline`과 `textBaseline: TextBaseline.alphabetic`. 짧은 글자: `Expanded`/`Flexible` 안에서 `Text(maxLines: 1, overflow: TextOverflow.ellipsis)`, 전체 글자는 `Tooltip`에. 목록과 카드 제목은 `maxLines: 2`. 한 줄에 놓인 카드: `IntrinsicHeight`나 고정 높이로 높이를 맞춘다.
- 모션: `Duration(milliseconds: 150)`, `Curves.easeOut`. `MediaQuery.disableAnimationsOf(context)`일 때는 모션 없음.
- 레이아웃: 페이지를 `ConstrainedBox(constraints: BoxConstraints(maxWidth: 1200))`로 감싼다.
- 버튼(SKILL.md 5절): 주 버튼 `FilledButton`, 보조 `OutlinedButton`, 고스트 `TextButton`, 아이콘만 있는 버튼은 `tooltip`을 준 `IconButton`. 위험: `FilledButton(style: buttonStyle(s.error, s.onError, Color.lerp(s.error, s.onSurface, .12)!))`. 촘촘하게: `style: denseButton` (위험 버튼이면 `denseButton.merge(buttonStyle(...))`). 촘촘한 아이콘 버튼: `IconButton(style: IconButton.styleFrom(fixedSize: const Size(32, 32), iconSize: 16))`. 버튼 줄: `Row(mainAxisAlignment: MainAxisAlignment.end, spacing: Space.sm)`, 주 버튼은 맨 끝. 로딩: `onPressed: null`로 두고 `.icon` 생성자에 `icon: SizedBox.square(dimension: 16, child: CircularProgressIndicator(strokeWidth: 2, color: <버튼 글자 색>))`.
- 대화상자와 토스트(SKILL.md 7절): `showDialog`(포커스를 가두고 되돌려 준다). 첫 입력란이나 취소 버튼에 `autofocus: true`. 토스트: `ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: ..., action: SnackBarAction(label: '되돌리기', ...), duration: const Duration(seconds: 5), behavior: SnackBarBehavior.floating))`.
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
