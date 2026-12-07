<!--
  flutter.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/flutter.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 flutter.md가 기준입니다.
-->

# screendoro: Flutter (한국어 번역본)

[English](../../skills/screendoro/flutter.md) | 한국어

경기천년제목 Medium TTF(경기도 공식 사이트, woff는 동작하지 않음)를 `assets/fonts/GyeonggiTitleM.ttf`에 둔다.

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

// (라이트, 다크)는 `node colors.js brand`가 출력한 값(SKILL.md 2절). 강조색이 없으면 둘째 줄은 그대로 둔다.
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

- 본문은 플랫폼 글꼴. 위젯은 `Space`, `Radii`, `colorScheme` 값만 쓰고, 표의 숫자는 `tabularNums`를 합친다. 아이콘: `Icons.*_outlined`.
- 상태: 위험 `colorScheme.error`, 경고 `colorScheme.tertiary`, 성공 `successColor(context)`. 선은 `outlineVariant`, 입력란 테두리는 `outline`.
- 레이블: `labelText`가 아니라 입력란 위의 `Text`. 오류는 `errorText`.
- 정렬: 한 줄은 `CrossAxisAlignment.center`, 제목과 동작은 `CrossAxisAlignment.baseline`과 `TextBaseline.alphabetic`. 짧은 글자: `Expanded`/`Flexible` 안의 `Text(maxLines: 1, overflow: TextOverflow.ellipsis)`와 `Tooltip`. 제목은 `maxLines: 2`. 카드 높이 맞추기: `IntrinsicHeight`나 고정 높이.
- 모션: 150ms, `Curves.easeOut`, `MediaQuery.disableAnimationsOf(context)`이면 없음. 페이지: `ConstrainedBox(constraints: BoxConstraints(maxWidth: 1200))`.
- 버튼: 주 `FilledButton`, 보조 `OutlinedButton`, 고스트 `TextButton`, 아이콘만 `IconButton`과 `tooltip`. 위험: `FilledButton(style: buttonStyle(s.error, s.onError, Color.lerp(s.error, s.onSurface, .12)!))`. 빽빽하면 `style: denseButton`(위험은 `denseButton.merge(...)`), 빽빽한 아이콘: `IconButton.styleFrom(fixedSize: const Size(32, 32), iconSize: 16)`. 줄: `Row(mainAxisAlignment: MainAxisAlignment.end, spacing: Space.sm)`, 주 버튼은 마지막. 불러오는 중: `onPressed: null`, `.icon`에 `SizedBox.square(dimension: 16, child: CircularProgressIndicator(strokeWidth: 2, color: <글자색>))`.
- 대화상자: `showDialog`(포커스를 가두고 돌려준다), 첫 입력란이나 취소 버튼에 `autofocus: true`. 토스트: `showSnackBar(SnackBar(content: ..., action: SnackBarAction(label: 'Undo', ...), duration: const Duration(seconds: 5), behavior: SnackBarBehavior.floating))`.

## 확인
`flutter analyze`를 실행한 뒤 아래에 걸리는 곳을 모두 고친다:
`rg "Color\(0x|Colors\.|EdgeInsets\.\w+\([^)]*\b[1-9]|circular\([1-9]|SizedBox\([^)]*(width|height): *[1-9]" lib --glob "!**/theme.dart"`
