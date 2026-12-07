---
name: screendoro
description: >-
  Design rules for user-facing UI on the web (HTML/CSS pages, components, mockups)
  and in Flutter apps. Use whenever you create or restyle a screen.
  Gives concrete color, spacing, type, radius and state values, uses the Gyeonggi Cheonnyeon
  title font for headings only, and keeps the result free of generic AI-template looks.
---

# screendoro

This file holds the shared rules. Also read:
- Web: `web.md`. Flutter: `flutter.md`.
- Any screen that can be narrower than 640px (most web pages, every phone app): `mobile.md`.
- A screen with a table or a form: `tables-forms.md`.
- A small control floating over a photo, video or map: `glass.md`. Skip it otherwise.

Existing design system: if the project already has its own tokens, theme file or component library, keep its values and components and do not mix in section 2. Still apply sections 1, 3 (except values), 4, 5 (kinds, order, text and states; sizes come from the project), 6, 7 and 8.

## 1. Product first
Write one line on what the product and screen are for. Give the most space and contrast to that. No hero. This line also picks the colors (section 2).

## 2. Values
Spacing, type, radius, shadow, states, focus, icons, motion and layout below are fixed: do not invent others. Colors come from the product (see "Choosing colors"); the table holds the defaults and the fixed tokens.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F7F6F3` | `#15171A` | page |
| `--surface` | `#FFFFFF` | `#1E2125` | cards, panels, dialogs |
| `--border` | `#E2E0DA` | `#2E3238` | 1px lines |
| `--border-strong` | `#8F8D88` | `#6A6F77` | input borders |
| `--hover` | `#EFEDE8` | `#262A2F` | hover, selected bg |
| `--text` | `#000000` | `#FFFFFF` | body, headings, values |
| `--text-muted` | `#6B6A66` | `#9C9A95` | labels |
| `--primary` | `#1F6F50` | `#4FB58A` | buttons, links, focus |
| `--primary-hover` | `#1A5E44` | `#6BC49E` | primary hover |
| `--on-primary` | `#FFFFFF` | `#15171A` | text on primary |
| `--accent` | `#B04E1C` | `#F08A50` | max one per screen |
| `--on-accent` | `#FFFFFF` | `#15171A` | text on accent |
| `--danger` | `#B3261E` | `#F28B82` | errors, destructive |
| `--on-danger` | `#FFFFFF` | `#15171A` | text on danger |
| `--warning` | `#8A5A00` | `#E0B04A` | warnings (text, icons) |

Success uses `--primary`.

Choosing colors:
- Use the brand color if the user or the project gives one. Otherwise pick one primary hex from the section 1 line: what the product does and how it should feel (calm money app, warm food service, sharp developer tool, playful kids app). Do not fall back to the default green or a generic blue-violet out of habit. Add an accent hex only if one element per screen needs to stand out.
- Write the hex and the reason in one line under the section 1 line.
- From this skill's folder run `node colors.js brand <#hex>` (add `--accent <#hex>` for the accent). It darkens or lightens the color until every pair passes and tints `--bg`, `--surface`, `--border`, `--border-strong`, `--hover` and `--text-muted` toward its hue. Use every printed light and dark value in place of the ones above. Add `--plain` to keep the neutrals as they are.
- Always fixed: `--text`, `--danger`, `--on-danger`, `--warning`. Without Node, keep the table values.

- Spacing: `4 8 12 16 24 32 48`
- Type: `12 14 16 20 24 32` px. Body 16 (tables 14), h1 32, h2 24, h3 20, h4 16. Line height 1.5 body, 1.25 headings.
- Radius: 4 small, 8 buttons/inputs/cards, 12 dialogs. No pills.
- Shadow only on floating layers: `0 4px 16px rgb(0 0 0 / .12)` (dark `.4`).
- States: hover `--hover` (primary: `--primary-hover`); disabled opacity .4; selected `--primary` text on `--hover`.
- Focus: buttons, links and other controls get a 2px `--primary` outline, offset 2. Text inputs, selects and textareas get no outline or ring; only their own border turns `--primary` and 2px wide, with padding 1px smaller so the text does not move.
- Icons: one outline set, 20px (16 in dense rows), current text color.
- Motion: 150ms ease-out, opacity/transform only. None under reduced motion.
- Layout: content max 1200px, text blocks max 72ch. Breakpoints 640 / 1024.

## 3. Rules
- Title font only for headings ≥20px, weight normal, no synthesis. Everything else: system sans; small headings 600.
- No subtitle under a title, and no extra note under a title, table, list, card or section (captions, footnotes, "click to…" hints). Form help and error text are the only exception. Useful context goes into the content instead:
  - Counts: on the matching filter or tab ("Live 4"), or in the section heading row, right side, `--text-muted` 14px, one line.
  - What a column or value means: a tooltip on its header or label.
  - Data that failed to load or is stale: on the affected items themselves (a muted line or icon in that card or row), never as a box or banner above the list. Only an error that blocks the whole screen gets one inline message there.
- No double borders.
- No one-sided colored border or inset shadow.
- No gradients, centered hero with tag, identical icon-card rows, emoji icons.
- Contrast ≥4.5:1; input borders ≥3:1. Accent as text only ≥20px.
- Status: never by color alone; add an icon or words. Accent never marks status.
- Glass (background blur): off by default, because blur costs GPU on every frame that scrolls under it. Use it only for one small control layer floating over a photo, video or map (code in `glass.md`), never on large panels, lists or repeated items.

## 4. Alignment and text flow
- One grid per page. Page title, toolbars, tables, cards and footer share the same left and right edges. Nothing sticks out or is indented without a reason.
- Items on one row (icon, text, button, input) are centered on the same line. A section heading and its action (link or button) share the text baseline.
- Repeated items (cards, list rows, fields) use the same width, padding and gap. Cards in a row are the same height; their last line or action sits at the bottom.
- Short text stays on one line: names, labels, dates, numbers, buttons, menu items, table headers, tags. If it does not fit, cut it with an ellipsis and keep the full text in a tooltip. Titles in lists and cards: max 2 lines, then ellipsis.
- Never cut dates, times, periods, prices, counts or other numbers with an ellipsis: the cut part is the information. Make room instead (shorter label, its own line, a wider column, a shorter date format such as `12.01–01.07`). A period may break into two lines only between its start and end.
- No text column narrower than 20 characters. A side column on desktop is at least 320px; if its text still breaks into a tall strip, widen it or move the content below.
- Label and value pairs: one fixed-width label column, values start on the same left line.
- Desktop: check at 1280px wide.

## 5. Buttons
- Four kinds, no others:
  - Primary: `--primary` fill, `--on-primary` text. One per form, dialog or toolbar; it is the main action there.
  - Secondary: `--surface` fill, 1px `--border-strong`, `--text` text.
  - Ghost: no fill or border, `--text` text. For minor actions and icon-only buttons.
  - Danger: `--danger` fill, `--on-danger` text. Only for the final step of a destructive action (the confirm button in its dialog).
- Size: height 40, padding 0 16, radius 8, text 14px 600, gap 8 between icon and text. Dense (tables, toolbars): height 32, padding 0 12. Icon-only: square 40 (dense 32).
- Hover: danger `--danger` mixed 12% toward `--text`; the others follow section 2. Pressed adds nothing. Disabled buttons get no hover.
- Text: a verb or verb plus noun ("Save", "Delete file"), sentence case, one line, never all caps. Icon before text. Icon-only buttons need an accessible name and a tooltip.
- Width fits the text. Buttons in one row share a height and sit 8 apart.
- Groups: the primary is last (right end), cancel or secondary before it. Form and dialog actions sit at the bottom right.
- Loading: the button is disabled, a 16px spinner replaces its icon (or comes before the text), the text and width stay.
- A whole card or row that opens something is not one of the four kinds: style it as a card (section 4), make the entire card the link or button, and do not apply button sizes to it.
- Going somewhere is a link, doing something is a button. Links in text: `--primary`, underline on hover.
- No outline-only primary.

## 6. Empty and loading
- Empty: one sentence and one action. No illustrations or emoji.
- Loading: skeleton in the content's shape; spinner only inside a button.

## 7. Dialogs and feedback
- Dialog: opens with focus on its first field, or on the safe button (cancel) when it confirms something destructive. Focus stays inside while it is open. Escape and the close button close it, then focus returns to the control that opened it. Title says what happens.
- Destructive action: either a confirm dialog that names the object ("Delete 3 files?") with a Danger button, or do it at once and offer Undo in a toast. Never both, never neither.
- Toast: for results of an action the user just took ("Saved", "File deleted · Undo"). One at a time, bottom of the screen, 4–6s, no close needed. Errors that block the user stay inline on the screen instead.

## 8. Check before finishing
Re-check this file and every other file you read with the check in `web.md` or `flutter.md`, plus the ones in `mobile.md` and `glass.md` if you read them. If you changed any color value by hand, run `node colors.js check --<token>=<#light>/<#dark>` with each value you changed (the brand command already does this).
