<!--
  web.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/web.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 web.md가 기준입니다.
-->

# screendoro: 웹 (한국어 번역본)

[English](../../skills/screendoro/web.md) | 한국어

```css
@font-face {
  font-family: 'GyeonggiTitleM';
  src: url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_one@1.0/GyeonggiTitleM.woff') format('woff');
  font-display: swap;
}
:root {
  --font-body: system-ui, -apple-system, 'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif;
  --font-title: 'GyeonggiTitleM', var(--font-body);
  --bg:#F7F6F3; --surface:#FFF; --border:#E2E0DA; --border-strong:#8F8D88; --hover:#EFEDE8;
  --text:#000; --text-muted:#6B6A66;
  --primary:#1F6F50; --primary-hover:#1A5E44; --on-primary:#FFF;
  --accent:#B04E1C; --on-accent:#FFF;
  --danger:#B3261E; --on-danger:#FFF; --warning:#8A5A00;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .12);
  --glass-bg: rgb(255 255 255 / .8); --glass-border: rgb(0 0 0 / .08);
}
@media (prefers-color-scheme: dark) { :root {
  --bg:#15171A; --surface:#1E2125; --border:#2E3238; --border-strong:#6A6F77; --hover:#262A2F;
  --text:#FFF; --text-muted:#9C9A95;
  --primary:#4FB58A; --primary-hover:#6BC49E; --on-primary:#15171A;
  --accent:#F08A50; --on-accent:#15171A;
  --danger:#F28B82; --on-danger:#15171A; --warning:#E0B04A;
  --shadow-float: 0 4px 16px rgb(0 0 0 / .4);
  --glass-bg: rgb(30 33 37 / .8); --glass-border: rgb(255 255 255 / .12);
} }
body { font: 16px/1.5 var(--font-body); background: var(--bg); color: var(--text); }
h1, h2, h3 { font-family: var(--font-title); font-weight: normal; font-synthesis: none; line-height: 1.25; }
h1 { font-size: 32px; } h2 { font-size: 24px; } h3 { font-size: 20px; }
h4 { font: 600 16px/1.25 var(--font-body); }
td.num { text-align: right; font-variant-numeric: tabular-nums; }
:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
:disabled, [aria-disabled="true"] { opacity: .4; cursor: not-allowed; }
input:not([type=checkbox], [type=radio]), select, textarea { height: 40px; padding: 0 12px; border: 1px solid var(--border-strong); border-radius: 8px; background: var(--surface); color: var(--text); font: inherit; }
textarea { height: auto; padding: 8px 12px; }
input:not([type=checkbox], [type=radio]):focus, select:focus, textarea:focus { outline: none; border-color: var(--primary); }
[aria-invalid="true"] { border-color: var(--danger); }
.truncate { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
/* 모바일 탑바와 메뉴 (SKILL.md 5절) */
.topbar { display: grid; grid-template-columns: 40px 1fr 40px; align-items: center; height: 56px; padding: 0 8px; background: var(--surface); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
.topbar-title { text-align: center; font-size: 20px; }
.icon-btn { width: 40px; height: 40px; display: grid; place-items: center; border: 0; border-radius: 8px; background: none; color: var(--text); cursor: pointer; }
.icon-btn:hover { background: var(--hover); }
.menu-panel { position: fixed; top: 56px; left: 0; right: 0; background: var(--surface); border-bottom: 1px solid var(--border); box-shadow: var(--shadow-float); padding: 8px 0; z-index: 9; }
.menu-panel a { display: flex; align-items: center; height: 48px; padding: 0 16px; color: var(--text); text-decoration: none; }
.menu-panel a:hover { background: var(--hover); }
.menu-panel a[aria-current="page"] { color: var(--primary); background: var(--hover); font-weight: 600; }
.tabbar { position: fixed; left: 8px; right: 8px; bottom: calc(8px + env(safe-area-inset-bottom)); display: flex; justify-content: space-around; height: 64px; z-index: 10; } /* "glass" 클래스를 함께 붙인다 */
.tabbar a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; flex: 1; font-size: 12px; color: var(--text); text-decoration: none; }
.tabbar a[aria-current="page"] { color: var(--primary); font-weight: 600; }
body:has(.tabbar) { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition: none !important; animation: none !important; } }

.glass {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 12px; box-shadow: var(--shadow-float);
  backdrop-filter: saturate(150%) blur(20px); -webkit-backdrop-filter: saturate(150%) blur(20px);
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; -webkit-backdrop-filter: none; } }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .glass { background: var(--surface); } }
```

- `:root` 밖에서는 hex 색상 값을 직접 쓰지 않는다.
- 오류: 입력란에 `aria-invalid="true"`를 붙이고, 오류 문구는 `aria-describedby`로 연결한다.
- 아이콘: Lucide, `stroke-width: 1.75`.
- 한 줄 배치: `display: flex; align-items: center`. 동작이 붙은 제목 줄: `align-items: baseline`.
- 짧은 글자(4절): `.truncate`와 `title="전체 글자"`. 목록과 카드 제목: `.clamp-2`. 이것을 담은 flex·grid 자식에는 `min-width: 0`이 필요하다.
- 카드 격자: `grid-template-columns: repeat(auto-fill, minmax(<고정값>, 1fr))`, `align-items: stretch`.
- 모바일 메뉴: `.topbar` 안의 `.icon-btn`(Lucide `menu` / `x`, `aria-expanded`, `aria-controls`)으로 `.menu-panel`을 연다. 항목이 5개 이하면 `.tabbar.glass`. 이것들은 640px 미만에서만 보이고, 데스크톱은 원래 메뉴를 쓴다.
- 모바일의 버튼 묶음: `display: flex; overflow-x: auto; max-width: 100%`, 자식은 `flex: none; white-space: nowrap`.

## 확인
스크린샷이 아니라 페이지를 열어 DOM/접근성 트리를 읽는다. 그다음 `:root` 밖에서 아래 검색에 걸리는 곳을 모두 고친다:
`rg -n "#[0-9a-fA-F]{3,8}\b|rgba?\(" --glob "*.{css,html}"`

1280px 너비에서 페이지에 아래 코드를 실행한다. 여러 줄로 꺾인 짧은 글자가 나오면 하나씩 고친다(4절):
```js
[...document.querySelectorAll('a,button,label,th,td,dt,dd,li,span,p,h1,h2,h3,h4')]
  .filter(e => {
    if (e.children.length || e.textContent.trim().length > 40) return false;
    const r = document.createRange(); r.selectNodeContents(e);
    return new Set([...r.getClientRects()].map(x => Math.round(x.top))).size > 1;
  })
  .map(e => e.textContent.trim())
```
그다음 글자 입력란을 눌러 본다. 바뀌는 것은 테두리가 `--primary`가 되는 것 하나뿐이어야 한다.

375px 너비에서: `document.documentElement.scrollWidth === innerWidth`가 참이어야 하고, 위 줄바꿈 검사 결과가 비어 있어야 하며, 모든 메뉴 항목에 닿을 수 있고, 아래쪽 막대에 가려지는 내용이 없어야 한다.
