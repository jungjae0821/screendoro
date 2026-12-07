<!--
  mobile.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/mobile.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 mobile.md가 기준입니다.
-->

# screendoro: 모바일 (한국어 번역본)

[English](../../skills/screendoro/mobile.md) | 한국어

640px보다 좁아질 수 있는 화면이면 읽는다. 이 규칙은 640px 미만에서 적용되며, `SKILL.md`도 그대로 적용된다.

## 규칙
- 터치 크기: 모든 버튼, 아이콘만 있는 버튼, 입력란, 선택 상자는 촘촘한 것까지 높이 44px(아이콘만 있는 버튼은 44 정사각형). 누를 수 있는 행과 메뉴 항목은 높이 48px 이상.
- 탑바: 높이 56px, 페이지나 제품 제목은 가운데 정렬. 왼쪽에는 메뉴 버튼(있을 때), 오른쪽에는 동작 하나나 같은 너비의 빈 칸을 두어 제목이 가운데에 오게 한다.
- 메뉴 항목이 5개 이상: 탑바 왼쪽 끝의 44px 메뉴 버튼(아이콘과 `aria-label`)을 누르면 탑바 아래에 화면 너비의 패널이 열린다. 링크는 한 줄에 하나, 높이 48px. 링크를 누르거나 Escape, 버튼을 누르면 닫힌다.
- 메뉴 항목이 4개 이하: 대신 콘텐츠 위에 떠 있는 아래쪽 메뉴 막대. 아이콘 아래 12px 레이블, 현재 항목은 `--primary`. 반투명(`--surface` 불투명도 92%, 블러 없음이라 GPU를 쓰지 않음)이라 뒤의 콘텐츠가 보이고, 1px `--border`, 모서리 12, `--shadow-float`를 두며, 안전 영역 위에 놓이며, 페이지 아래에 막대 높이만큼 여백을 두어 가려지는 내용이 없게 한다.
- 메뉴 항목을 옆으로 스크롤해야 보이는 화면 밖에 숨기지 않는다.
- 폼과 대화상자의 동작 버튼: 화면 너비로 늘려 위아래로 쌓고, 주 버튼이 맨 위.
- 그 밖의 버튼 묶음은 한 줄로 두고 옆으로 스크롤한다. 버튼마다 글자는 한 줄.
- 목록 위 필터는 묶음이 여럿이어도 최대 한 줄: 모든 묶음을 같은 가로 스크롤 줄에 넣고 간격 8, 묶음 사이에 1px `--border` 구분선을 둔다. 선택지가 모두 합쳐 8개를 넘으면 대신 "필터" 버튼 하나(적용 개수 표시, "필터 2")를 두고 전체 높이 시트로 연다. 목록은 화면 위쪽 3분의 1 안에서 시작해야 한다.
- 이미지 옆 글자: 글자 칸이 20자보다 좁아지면 이미지를 글자 위로 올린다.
- 나란히 놓인 블록(두 칸, 이전/다음)은 한 칸으로 쌓는다. 레이블과 값 쌍은 레이블 칸을 좁힌다.
- 페이지가 옆으로 스크롤되지 않는다.

## 웹
`web.md`의 CSS 뒤에 아래를 붙인다(같은 토큰과 `.icon-btn`을 쓴다):

```css
.topbar { display: grid; grid-template-columns: 44px 1fr 44px; align-items: center; height: 56px; padding: 0 8px; background: var(--surface); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
.topbar-title { text-align: center; font-size: 20px; }
.menu-panel { position: fixed; top: 56px; left: 0; right: 0; background: var(--surface); border-bottom: 1px solid var(--border); box-shadow: var(--shadow-float); padding: 8px 0; z-index: 9; }
.menu-panel a { display: flex; align-items: center; height: 48px; padding: 0 16px; color: var(--text); text-decoration: none; }
.menu-panel a:hover { background: var(--hover); }
.menu-panel a[aria-current="page"] { color: var(--primary); background: var(--hover); font-weight: 600; }
:root { --bar-bg: color-mix(in srgb, var(--surface) 92%, transparent); }
@media (prefers-reduced-transparency: reduce) { :root { --bar-bg: var(--surface); } }
.tabbar { position: fixed; left: 8px; right: 8px; bottom: calc(8px + env(safe-area-inset-bottom)); display: flex; justify-content: space-around; height: 64px; z-index: 10; background: var(--bar-bg); border: 1px solid var(--border); border-radius: 12px; box-shadow: var(--shadow-float); }
.tabbar a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; flex: 1; font-size: 12px; color: var(--text); text-decoration: none; }
.tabbar a[aria-current="page"] { color: var(--primary); font-weight: 600; }
body:has(.tabbar) { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
@media (max-width: 639px) {
  .actions { flex-direction: column-reverse; align-items: stretch; }
  .btn, .btn-sm, input:not([type=checkbox], [type=radio]), select { height: 44px; }
  .icon-btn, .icon-btn.btn-sm { width: 44px; height: 44px; }
}
```

- 메뉴: `.topbar` 안의 `.icon-btn`(Lucide `menu` / `x`, `aria-expanded`, `aria-controls`)으로 `.menu-panel`을 연다. 항목이 4개 이하면 `.tabbar`. 이것들은 640px 미만에서만 보이고, 데스크톱은 원래 메뉴를 쓴다.
- 버튼 묶음: `display: flex; overflow-x: auto; max-width: 100%`, 자식은 `flex: none; white-space: nowrap`.

## Flutter
- `AppBar(centerTitle: true)`.
- 메뉴 항목이 5개 이상: `leading`의 메뉴 `IconButton`으로 `NavigationDrawer`를 열고, `selectedIndex`를 현재 페이지로 맞춘다. 선택된 모양은 `flutter.md`의 `navigationDrawerTheme`에서 온다. 한쪽에 막대나 테두리를 두지 않는다.
- 4개 이하: `Scaffold(extendBody: true)`와 `NavigationBar`를 쓰고, `backgroundColor: colorScheme.surface.withValues(alpha: .92)`를 쓰며, 목록 아래 여백은 `MediaQuery.paddingOf(context).bottom + 80`.
- 터치 크기: 버튼, 아이콘 버튼, 입력란은 높이 44(`minimumSize: Size(0, 44)`, `IconButton` `fixedSize: Size(44, 44)`, 입력란 `contentPadding` 세로 12). `tapTargetSize: shrinkWrap`을 지정하지 않아 휴대폰에서 기본 48 터치 영역을 유지한다.
- 폼과 대화상자의 동작 버튼: 너비를 채운 버튼(`minimumSize: Size.fromHeight(44)`)을 `Column`에 쌓고, 주 버튼이 먼저.
- 필터 칩은 가로 `SingleChildScrollView`에 넣는다.

## 검사
375px 너비에서(Flutter는 휴대폰 에뮬레이터나 `MediaQuery` 재정의) 모든 메뉴 항목에 닿을 수 있고 아래쪽 막대에 가려지는 내용이 없어야 한다. 웹: `document.documentElement.scrollWidth === innerWidth`가 참이고 `web.md`의 줄바꿈 검사 결과가 비어 있어야 한다. Flutter: 넘침(overflow) 경고가 없어야 한다.
