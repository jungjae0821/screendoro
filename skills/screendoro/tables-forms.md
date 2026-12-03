# screendoro: tables and forms

Read when the screen has a table or a form. Values come from `SKILL.md` section 2; the code is in `web.md` or `flutter.md`.

## Tables
- Header 12–14px, 600, `--text-muted`, sticky.
- Rows 40px (dense 32), 1px `--border` between rows only. No zebra, no vertical lines.
- Numbers right-aligned, tabular figures. Text left-aligned.
- No extra bordered wrapper.
- Narrow screens: scroll horizontally. Do not turn rows into cards.

## Forms
- Input: height 40 (dense 32), padding 0 12, 1px `--border-strong`, radius 8, bg `--surface`. Focused: border `--primary`, no outline or ring.
- Label above, 14px 600 `--text`. Never use the placeholder as the label.
- Help or error text below, 14px. Error: `--danger` text and border, plus an icon.
- Validate on blur or submit, not on every keystroke.
- Mark optional fields "(optional)"; do not star required ones.
- One primary button per form, at the end.
