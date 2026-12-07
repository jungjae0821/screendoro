<!--
  tables-forms.md의 한국어 번역본입니다. 사람이 읽기 위한 참고용이며, 스킬이 동작할 때는 skills/screendoro/tables-forms.md(영어)만 읽습니다.
  이 파일은 스킬 폴더 밖에 있어서 설치되지 않습니다.
  내용이 다르면 tables-forms.md가 기준입니다.
-->

# screendoro: 표와 폼 (한국어 번역본)

[English](../../skills/screendoro/tables-forms.md) | 한국어

값은 `SKILL.md` 2절, 코드는 `web.md`나 `flutter.md`에 있다.

## 표
- 머리글 12–14px, 600, `--text-muted`, 고정(sticky).
- 줄 높이 40px(빽빽하면 32), 줄 사이에만 1px `--border`. 줄무늬, 세로선, 테두리 감싸개 금지.
- 숫자는 오른쪽 정렬과 고정폭 숫자, 글자는 왼쪽 정렬.
- 좁은 화면: 옆으로 스크롤하고, 줄을 카드로 바꾸지 않는다.

## 폼
- 입력란: 높이 40(빽빽하면 32), 안쪽 여백 0 12, `--surface`.
- 레이블은 위에, 14px 600 `--text`. placeholder를 레이블로 쓰지 않는다.
- 도움말·오류 글자는 아래에 14px. 오류: `--danger` 글자와 테두리에 아이콘.
- 검사는 포커스를 벗어날 때나 제출할 때. 제출 버튼은 계속 활성, 제출이 실패하면 모든 오류를 보이고 첫 오류로 포커스를 옮기며 입력한 내용은 그대로 둔다.
- 한 줄 입력란에서 Enter는 제출.
- 알맞은 입력 종류와 `autocomplete`(`email`, `tel`, `name`, `current-password`, `new-password`. Flutter는 `keyboardType`, `autofillHints`). 붙여넣기를 막지 않는다.
- 저장하지 않은 변경이 있으면 떠나기 전에 묻는다.
- 선택 입력란은 "(optional)"로 표시하고, 필수 입력란에 별표를 달지 않는다.
