# screendoro: tables and forms

Values from `SKILL.md` section 2, code in `web.md` or `flutter.md`.

## Tables
- Header 12–14px, 600, `--text-muted`, sticky.
- Rows 40px (dense 32), 1px `--border` between rows only. No zebra, vertical lines or bordered wrapper.
- Numbers right-aligned with tabular figures, text left-aligned.
- Narrow screens: scroll sideways; rows never become cards.

## Forms
- Input: height 40 (dense 32), padding 0 12, `--surface`.
- Label above, 14px 600 `--text`; never the placeholder as label.
- Help or error text below, 14px. Error: `--danger` text and border plus an icon.
- Validate on blur or submit. Submit stays enabled; a failed submit shows every error, focuses the first and keeps the input.
- Enter in a single-line field submits.
- Right input type and `autocomplete` (`email`, `tel`, `name`, `current-password`, `new-password`; Flutter `keyboardType`, `autofillHints`). Never block paste.
- Ask before leaving with unsaved changes.
- Mark optional fields "(optional)"; no stars on required ones.
