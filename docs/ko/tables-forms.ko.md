<!--
  tables-forms.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/tables-forms.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 tables-forms.md가 기준입니다.
-->

# screendoro: 표와 폼 (한국어 번역본)

[English](../../skills/screendoro/tables-forms.md) | 한국어

화면에 표나 폼이 있을 때 읽는다. 값은 `SKILL.md` 2절에서, 코드는 `web.md`나 `flutter.md`에서 가져온다.

## 표
- 머리글 12–14px, 600, `--text-muted`, 고정(sticky).
- 행 높이 40px (촘촘하게는 32), 행 사이에만 1px `--border`. 줄무늬 배경 금지, 세로선 금지.
- 숫자는 오른쪽 정렬, 고정폭 숫자(tabular figures). 글자는 왼쪽 정렬.
- 표를 감싸는 별도 테두리 상자 금지.
- 좁은 화면: 가로 스크롤. 행을 카드로 바꾸지 않는다.

## 폼
- 입력란: 높이 40 (촘촘하게는 32), 안쪽 여백 0 12, 1px `--border-strong`, 반경 8, 배경 `--surface`. 포커스되면 테두리만 `--primary`, 바깥 외곽선이나 링은 없음.
- 레이블은 위에, 14px 600 `--text`. 플레이스홀더를 레이블 대신 쓰지 않는다.
- 도움말이나 오류 문구는 아래에, 14px. 오류: `--danger` 글자와 테두리, 그리고 아이콘.
- 검증은 포커스를 벗어날 때나 제출할 때 한다. 키를 누를 때마다 하지 않는다. 제출 버튼은 활성 상태로 두고, 제출에 실패하면 모든 오류를 보여 주고 첫 번째 잘못된 입력란으로 포커스를 옮긴다. 사용자가 입력한 내용은 유지한다.
- 한 줄 입력란에서 Enter를 누르면 폼이 제출된다.
- 알맞은 입력 종류와 `autocomplete`를 쓴다(`email`, `tel`, `name`, `current-password`, `new-password`. Flutter는 `keyboardType`과 `autofillHints`). 붙여넣기를 막지 않는다.
- 떠나면 저장하지 않은 변경이 사라질 때는 먼저 묻는다.
- 선택 입력란은 "(optional)"로 표시하고, 필수 입력란에 별표를 붙이지 않는다.
- 폼마다 주 버튼은 하나, 맨 끝에.
