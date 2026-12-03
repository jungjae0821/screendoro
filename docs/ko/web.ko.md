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
input:not([type=checkbox], [type=radio]), select, textarea { box-sizing: border-box; height: 40px; padding: 0 12px; border: 1px solid var(--border-strong); border-radius: 8px; background: var(--surface); color: var(--text); font: inherit; }
textarea { height: auto; padding: 8px 12px; }
input:not([type=checkbox], [type=radio]):focus, select:focus, textarea:focus { outline: none; border-color: var(--primary); }
[aria-invalid="true"] { border-color: var(--danger); }
.truncate { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
@media (prefers-reduced-motion: reduce) { *, ::before, ::after { transition: none !important; animation: none !important; } }

.glass {
  background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 12px; box-shadow: var(--shadow-float);
  backdrop-filter: saturate(150%) blur(20px); -webkit-backdrop-filter: saturate(150%) blur(20px);
}
@media (prefers-reduced-transparency: reduce) { .glass { background: var(--surface); backdrop-filter: none; -webkit-backdrop-filter: none; } }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) { .glass { background: var(--surface); } }

.btn { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 40px; padding: 0 16px; border: 1px solid transparent; border-radius: 8px; font: 600 14px/1 var(--font-body); white-space: nowrap; text-decoration: none; cursor: pointer; }
.btn svg, .icon-btn svg { width: 20px; height: 20px; flex: none; }
.btn-primary { background: var(--primary); color: var(--on-primary); }
.btn-secondary { background: var(--surface); border-color: var(--border-strong); color: var(--text); }
.btn-ghost { background: none; color: var(--text); }
.btn-danger { background: var(--danger); color: var(--on-danger); }
.icon-btn { box-sizing: border-box; display: inline-grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 0; border-radius: 8px; background: none; color: var(--text); cursor: pointer; }
.btn-primary:hover:not(:disabled, [aria-disabled="true"]) { background: var(--primary-hover); }
.btn-secondary:hover:not(:disabled, [aria-disabled="true"]), .btn-ghost:hover:not(:disabled, [aria-disabled="true"]), .icon-btn:hover:not(:disabled, [aria-disabled="true"]) { background: var(--hover); }
.btn-danger:hover:not(:disabled, [aria-disabled="true"]) { background: color-mix(in srgb, var(--danger) 88%, var(--text)); }
.btn-sm { height: 32px; padding: 0 12px; }
.icon-btn.btn-sm { width: 32px; height: 32px; padding: 0; }
.btn-sm svg { width: 16px; height: 16px; }
.spinner { width: 16px; height: 16px; flex: none; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
.actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; }
:is(p, td, dd) > a:not([class]) { color: var(--primary); text-decoration: none; }
:is(p, td, dd) > a:not([class]):hover { text-decoration: underline; }
.side-nav a { display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 12px; border-radius: 8px; color: var(--text); text-decoration: none; }
.side-nav a:hover { background: var(--hover); }
.side-nav a[aria-current="page"] { color: var(--primary); background: var(--hover); font-weight: 600; }
```

- `:root` 밖에서는 hex 색상 값을 직접 쓰지 않는다.
- 오류: 입력란에 `aria-invalid="true"`를 붙이고, 오류 문구는 `aria-describedby`로 연결한다.
- 아이콘: Lucide, `stroke-width: 1.75`.
- 한 줄 배치: `display: flex; align-items: center`. 동작이 붙은 제목 줄: `align-items: baseline`.
- 짧은 글자(4절): `.truncate`와 `title="전체 글자"`. 목록과 카드 제목: `.clamp-2`. 이것을 담은 flex·grid 자식에는 `min-width: 0`이 필요하다.
- 카드 격자: `grid-template-columns: repeat(auto-fill, minmax(<고정값>, 1fr))`, `align-items: stretch`.
- 버튼(`SKILL.md` 5절): `<button class="btn btn-primary">`, `.btn-secondary`, `.btn-ghost`, `.btn-danger`. 촘촘하게 쓸 때는 `.btn-sm`을 더한다. 아이콘만 있는 버튼: `.icon-btn`에 `aria-label`과 `title`. 버튼 줄은 `.actions`에 넣는다. 로딩: `disabled aria-busy="true"`를 붙이고 아이콘 자리에 `<span class="spinner" aria-hidden="true"></span>`.
- 대화상자(`SKILL.md` 7절): 네이티브 `<dialog>`를 `showModal()`로 연다. 포커스를 안에 가두고 Escape로 닫힌다. 첫 입력란이나 취소 버튼에 `autofocus`를 붙이고, `close` 때 포커스를 연 컨트롤로 되돌린다. 스타일은 `--surface`, 모서리 12, `--shadow-float`, 안쪽 여백 24, `::backdrop { background: rgb(0 0 0 / .4); }`.
- 사이드바 메뉴: `<nav class="side-nav" aria-label="...">` 안에 링크를 한 줄에 하나씩 둔다. 현재 링크에는 `aria-current="page"`를 붙인다. 현재 항목은 이 배경·글자색·굵기로만 표시하고, 한쪽에 막대나 테두리를 두지 않는다.
- 토스트: 아래 가운데에 고정한 `<div role="status" aria-live="polite">` 하나. `--surface` 위 `--text`, `--shadow-float`, 모서리 8.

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
아래 코드도 실행한다. 높이가 32나 40px이 아닌 버튼과, 주 버튼이 둘 이상인 폼·대화상자·도구 막대가 나오면 하나씩 고친다(`SKILL.md` 5절):
```js
[...document.querySelectorAll('button, .btn')]
  .filter(b => b.offsetParent && ![32, 40].includes(Math.round(b.getBoundingClientRect().height)))
  .map(b => b.textContent.trim() || b.getAttribute('aria-label'))
  .concat([...document.querySelectorAll('form, dialog, [role=toolbar]')]
    .filter(f => f.querySelectorAll('.btn-primary').length > 1).map(f => 'two primaries: ' + (f.id || f.tagName)))
```
그다음 글자 입력란을 눌러 본다. 바뀌는 것은 테두리가 `--primary`가 되는 것 하나뿐이어야 한다.
