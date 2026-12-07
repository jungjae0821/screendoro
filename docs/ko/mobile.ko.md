<!--
  mobile.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/mobile.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 mobile.md가 기준입니다.
-->

# screendoro: 모바일 (한국어 번역본)

[English](../../skills/screendoro/mobile.md) | 한국어

640px 아래에서 `SKILL.md`에 더해 적용한다.

## 규칙
- 터치: 버튼, 아이콘 버튼, 입력란, 선택 상자는 높이 44px(아이콘만은 44 정사각형), 빽빽한 것도 같다. 누를 수 있는 줄과 메뉴 항목은 48px 이상.
- 위 막대: 56px, 제목 가운데. 왼쪽은 메뉴 버튼(있으면), 오른쪽은 동작 하나나 같은 너비의 빈칸.
- 메뉴 5개 이상: 위 막대 왼쪽의 44px 메뉴 버튼이 그 아래에 전체 너비 패널을 연다. 링크는 한 줄에 하나, 48px. 링크를 누르거나 Escape, 버튼으로 닫힌다.
- 4개 이하: 대신 떠 있는 아래 막대. 12px 레이블 위에 아이콘, 현재 항목 `--primary`, `--surface` 92%(흐림 없음), 1px `--border`, 반경 12, `--shadow-float`, 안전 영역 위. 페이지 아래 여백을 막대 높이만큼 준다.
- 메뉴 항목을 옆으로 스크롤해야 보이게 숨기지 않는다.
- 폼·대화상자 동작: 전체 너비로 쌓고 주 버튼이 위. 다른 버튼 묶음은 한 줄로 두고 옆으로 스크롤.
- 목록 위 필터: 옆으로 스크롤하는 한 줄, 묶음 사이는 8px 간격과 1px `--border` 구분선. 선택지가 8개를 넘으면 활성 개수가 붙은 "필터" 버튼 하나("필터 2")가 전체 높이 시트를 연다. 목록은 화면 위 3분의 1 안에서 시작한다.
- 이미지 옆 글자: 글자 열이 20자보다 좁아지면 이미지를 위로.
- 나란한 블록은 한 열로 쌓고, 레이블 열은 좁힌다.
- 페이지 가로 스크롤 금지.

## 웹
`web.md`의 CSS 뒤에 붙인다:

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
@media (min-width: 640px) { .topbar, .menu-panel, .tabbar { display: none; } }
@media (max-width: 639px) {
  body:has(.tabbar) { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
  .actions { flex-direction: column-reverse; align-items: stretch; }
  .btn, .btn-sm, input:not([type=checkbox], [type=radio]), select { height: 44px; }
  .icon-btn, .icon-btn.btn-sm { width: 44px; height: 44px; }
}
```

- 메뉴: `.topbar`의 `.icon-btn`(Lucide `menu` / `x`, `aria-expanded`, `aria-controls`)이 `.menu-panel`(처음엔 `hidden`)을 연다. 또는 `.tabbar`. CSS가 640px부터 이들을 숨기고, 데스크톱은 자기 메뉴를 쓰되 640px 아래에서 숨긴다.
- 옆으로 스크롤하는 줄: `display: flex; overflow-x: auto; max-width: 100%`, 자식은 `flex: none; white-space: nowrap`.

## Flutter
- `AppBar(centerTitle: true)`.
- 5개 이상: `leading` 메뉴 `IconButton`이 `selectedIndex`를 정한 `NavigationDrawer`를 연다(모양은 `navigationDrawerTheme`).
- 4개 이하: `NavigationBar`, `Scaffold(extendBody: true)`, `backgroundColor: colorScheme.surface.withValues(alpha: .92)`, 목록 아래 여백 `MediaQuery.paddingOf(context).bottom + 80`.
- 터치: `minimumSize: Size(0, 44)`, `IconButton` `fixedSize: Size(44, 44)`, 입력란 `contentPadding` 세로 12. 기본 `tapTargetSize`는 그대로 둔다.
- 폼·대화상자 동작: `minimumSize: Size.fromHeight(44)` 버튼을 `Column`으로, 주 버튼이 먼저.
- 필터 칩은 가로 `SingleChildScrollView` 안에.

## 확인
375px(Flutter는 휴대폰 에뮬레이터나 `MediaQuery` 덮어쓰기)에서 모든 메뉴 항목에 닿을 수 있고 아래 막대에 가려지는 것이 없다. 웹: `document.documentElement.scrollWidth === innerWidth`이고 `web.md`의 줄바꿈 검사 결과가 비어 있다. Flutter: overflow 경고가 없다.
