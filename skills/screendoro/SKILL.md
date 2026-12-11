---
name: screendoro
description: >-
  Design rules for user-facing UI on the web (HTML/CSS pages, components, mockups)
  and in Flutter apps. Use whenever you create or restyle a screen.
  Gives concrete color, spacing, type, radius and state values, uses the Gyeonggi Cheonnyeon
  title font for headings only, and keeps the result free of generic AI-template looks.
---

# screendoro

Shared rules for every screen. Before writing code, also read each file that applies:

- Web page or component: `web.md`
- Flutter app: `flutter.md`
- Screen that can be narrower than 640px: `mobile.md`
- Table or form: `tables-forms.md`
- Small control floating over a photo, video or map: `glass.md` (no other use)

Existing design system (own tokens, theme or components): keep its values and components instead of section 2 and button sizes. Everything else applies.

## 1. Product first
One line on what the product and screen are for; give that the most space and contrast. No hero. The line also picks the colors.

## 2. Values
Everything here except the primary and accent is fixed. Do not invent other values. The colors are written only in this table; `colors.js` reads them from it, so change a color here and nowhere else.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F7F6F3` | `#15171A` | page |
| `--surface` | `#FFFFFF` | `#1E2125` | cards, panels, dialogs |
| `--border` | `#E2E0DA` | `#2E3238` | 1px lines |
| `--border-strong` | `#8F8D88` | `#6A6F77` | input borders |
| `--hover` | `#EFEDE8` | `#262A2F` | hover, selected bg |
| `--text` | `#000000` | `#FFFFFF` | body, headings, values |
| `--text-muted` | `#6B6A66` | `#9C9A95` | labels |
| `--primary` | chosen | chosen | buttons, links, focus |
| `--primary-hover` | chosen | chosen | primary hover |
| `--on-primary` | chosen | chosen | text on primary |
| `--accent` | chosen | chosen | optional, max one per screen |
| `--on-accent` | chosen | chosen | text on accent |
| `--danger` | `#B3261E` | `#F28B82` | errors, destructive |
| `--on-danger` | `#FFFFFF` | `#15171A` | text on danger |
| `--warning` | `#8A5A00` | `#E0B04A` | warnings (text, icons) |
| `--success` | `#1F6F50` | `#4FB58A` | success (text, icons) |

Colors:
- Primary: the brand color if one is given. Otherwise pick one hex from the section 1 line: what the product does, for whom, how it should feel (calm money app, warm food service, sharp developer tool, playful kids app, a team's own colors). There is no default; a generic blue-violet or the `--success` green is not a product choice. Write the hex and the reason under the section 1 line.
- Accent: only if one element per screen must stand out, at least 30° of hue from the primary.
- From this skill's folder run `node colors.js brand <#hex>` with `--css` (web) or `--dart` (Flutter), plus `--accent <#hex>` if there is one, and paste the color block it prints into the project. It fixes contrast, tints the neutrals toward the hue (`--plain` keeps them), and moves `--danger` or `--warning` lighter or darker when its hue is close to the primary. `--text`, `--on-danger` and `--success` never change.
- Without Node: write the block by hand from the table, in the form `web.md` or `flutter.md` shows; light primary ≥4.5:1 under white text, dark primary ≥4.5:1 under `#15171A` text; hover is it mixed 15% toward black (light) or white (dark).

- Spacing: `4 8 12 16 24 32 48`
- Type: `12 14 16 20 24 32` px. Body 16 (tables 14), h1 32, h2 24, h3 20, h4 16. Line height 1.5 body, 1.25 headings.
- Radius: 4 small, 8 buttons/inputs/cards, 12 dialogs. No pills.
- Shadow only on floating layers: `0 4px 16px rgb(0 0 0 / .12)` (dark `.4`).
- States: hover `--hover` (primary: `--primary-hover`); disabled opacity .4; selected `--primary` text on `--hover`.
- Focus: controls get a 2px `--primary` outline, offset 2. Text inputs, selects and textareas get no outline; their border turns `--primary` and 2px, padding 1px less so the text stays put.
- Icons: one outline set, 20px (16 in dense rows), current text color.
- Motion: 150ms ease-out, opacity/transform only. None under reduced motion.
- Layout: content max 1200px, text blocks max 72ch. Breakpoints 640 / 1024.

## 3. Rules
- Title font only for headings ≥20px, weight normal, no synthesis. Everything else system sans; small headings 600.
- No subtitle or note under a title, table, list, card or section (captions, footnotes, "click to…" hints); only form help and errors. Put context in the content:
  - Counts: on the filter or tab ("Live 4"), or at the right of the section heading in `--text-muted` 14px.
  - Meaning of a column or value: a tooltip on its header or label.
  - Failed or stale data: a muted line or icon on the affected card or row, not a banner. Only a screen-blocking error gets one inline message.
- No double borders, one-sided colored borders, inset shadows, gradients, centered hero with tag, identical icon-card rows or emoji icons.
- Contrast ≥4.5:1; input borders ≥3:1. Accent as text only ≥20px.
- Status never by color alone: add an icon or words. Accent never marks status.
- No background blur, except one small control over a photo, video or map (`glass.md`): it costs GPU on every frame.

## 4. Alignment and text flow
- One grid per page: title, toolbars, tables, cards and footer share left and right edges.
- Items on one row are centered on one line; a section heading and its action share the baseline.
- Repeated items share width, padding and gap. Cards in a row are equal height, last line or action at the bottom.
- Short text stays on one line (names, labels, dates, numbers, buttons, menu items, headers, tags). Text that does not fit gets an ellipsis and a tooltip with the full text; list and card titles get 2 lines first.
- Never ellipsize dates, times, periods, prices, counts or other numbers; make room (shorter label, own line, wider column, `12.01–01.07`). A period breaks only between start and end.
- No text column under 20 characters. Desktop side columns ≥320px; if text still forms a tall strip, widen it or move it below.
- Label/value pairs: a fixed-width label column, values on one left line.
- Check desktop at 1280px.

## 5. Buttons
- Four kinds only:
  - Primary: `--primary` fill, `--on-primary` text. One per form, dialog or toolbar.
  - Secondary: `--surface` fill, 1px `--border-strong`, `--text` text.
  - Ghost: no fill or border, `--text` text. Minor actions and icon-only buttons.
  - Danger: `--danger` fill, `--on-danger` text. Only the confirm step of a destructive action.
- Size: height 40, padding 0 16, radius 8, 14px 600, icon gap 8. Dense (tables, toolbars): 32, padding 0 12. Icon-only: square 40 (dense 32).
- Hover per section 2; danger: `--danger` mixed 12% toward `--text`. No pressed style, no hover when disabled.
- Text: verb or verb + noun ("Save", "Delete file"), sentence case, one line, no all caps. Icon before text. Icon-only needs an accessible name and a tooltip.
- Width fits the text. Buttons in a row share a height, 8 apart, primary last; form and dialog actions bottom right.
- Loading: disabled, 16px spinner in place of the icon (or before the text), same text and width.
- A card or row that opens something is a card, not a button: the whole card is the link or button, no button sizes.
- Going somewhere is a link, doing something a button. Text links `--primary`, underline on hover. No outline-only primary.

## 6. Empty and loading
- Empty: one sentence and one action, no illustration or emoji.
- Loading: skeleton in the content's shape; spinner only in a button.

## 7. Dialogs and feedback
- Dialog: focus starts on the first field, or on cancel when confirming something destructive, and stays inside. Escape and the close button close it and return focus to the opener. The title says what happens.
- Destructive action: a confirm dialog naming the object ("Delete 3 files?") with a Danger button, or act at once with Undo in a toast. Exactly one of the two.
- Toast: the result of the user's own action ("Saved", "File deleted · Undo"). One at a time, bottom, 4–6s, no close button. Blocking errors stay inline.

## 8. Check before finishing
Re-check this file and run the check in every other file you read. For any color set by hand: `node colors.js check --primary=<#light>/<#dark> [--<token>=<#light>/<#dark> ...]`.
