# screendoro

English | [한국어](README.ko.md)

An agent skill that sets design rules for building screens on the web and in Flutter. It follows the open `SKILL.md` format. Shared rules live in `SKILL.md`; platform code lives in `web.md` and `flutter.md`, mobile rules in `mobile.md`, and table and form rules in `tables-forms.md`.

## Install

As a Claude Code plugin (updates through `/plugin`):

```
/plugin marketplace add jungjae0821/screendoro
/plugin install screendoro@screendoro
```

With the open skills CLI (Claude Code, Cursor, Codex and other agents):

```bash
npx skills add jungjae0821/screendoro
```

Or copy the skill folder yourself. Install for your user (`~/.claude/skills/screendoro`):

```bash
npx github:jungjae0821/screendoro
```

Install into the current project (`./.claude/skills/screendoro`):

```bash
npx github:jungjae0821/screendoro --project
```

Install into another folder (`<path>/screendoro`):

```bash
npx github:jungjae0821/screendoro --dir <path>
```

Running the command again updates the skill. Node 16.7 or later is required.

## Files

The agent reads `SKILL.md` first, then only the other files the screen needs.

| File | Contents | When it is read |
|---|---|---|
| `SKILL.md` | Values (color, spacing, type, radius, motion, layout), shared rules, alignment, buttons, empty and loading states, dialogs, toasts and destructive actions, final check | Always |
| `web.md` | CSS tokens and base styles, buttons, web checks | Web screens |
| `flutter.md` | `ThemeData`, font setup, Flutter checks | Flutter apps |
| `mobile.md` | 44px touch sizes, top bar, menu button or bottom bar, sideways scrolling, web CSS and Flutter setup for these, 375px check | Screens that can be narrower than 640px |
| `tables-forms.md` | Table and form rules | Screens with a table or a form |
| `glass.md` | Background-blur CSS and Flutter widget, with fallbacks | Only for a small control over a photo, video or map |
| `colors.js` | Checks every color pair's contrast and turns the primary color into passing light and dark values with matching neutrals (Node, no dependencies) | When colors are picked or changed |

Korean translations of each file are in `docs/ko/`. They are for people and are not installed.

## Rules

- Start each screen with one line about what the product is.
- If the project already has a design system, its values and components stay; only the layout, alignment, button-order, state and anti-template rules apply.
- Colors fit the product: there is no default primary or accent. The agent picks a primary (and optional accent) from the one-line product description, or uses the brand color if one is given. `node colors.js brand <#hex>` adjusts it until every pair passes (text 4.5:1, input borders 3:1) and tints the neutrals toward its hue; `--css` or `--dart` prints the result as a block to paste. Text and success colors stay fixed. When the brand's hue is close to danger or warning (a red, orange or yellow brand), the command moves them lighter or darker, so a red brand never makes errors and buttons look alike. An accent must be at least 30° of hue away from the primary.
- Fixed values for spacing (4px base), type scale, radius (4 / 8 / 12px), motion (150ms), and layout (1200px max, breakpoints 640 / 1024).
- Text is black in light mode and white in dark mode.
- Fixed hover, focus, disabled, and selected states, and one outline icon set. Focused text inputs get no outer ring; only their own border turns the primary color and 2px wide.
- Alignment rules: shared left and right edges, items on a row centered on one line, short text kept on one line with an ellipsis (never dates, periods or numbers), list titles at most 2 lines.
- Table rules when a screen has a table: sticky header, row lines only, right-aligned tabular numbers.
- Form rules when a screen has a form: label above the input, error text and border in the danger color with an icon, "(optional)" instead of required stars, Enter submits, focus moves to the first error, correct input types and `autocomplete`, a warning before losing unsaved changes.
- Dialogs keep focus inside, close on Escape and return focus. A destructive action gets either a confirm dialog naming the object or an Undo toast. Toasts only report an action just taken.
- Empty screens get one sentence and one action; loading uses skeletons, spinners only inside buttons.
- The Gyeonggi Cheonnyeon title font (경기천년제목) is only for headings 20px and larger; everything else uses the system sans font.
- Four button kinds (primary, secondary, ghost, danger) with fixed sizes (40px, dense 32px, 44px on touch screens), hover, disabled and loading states; one primary per form, dialog or toolbar, placed last. No pill-shaped, shadowed or all-caps buttons.
- No subtitle or description text under a title, and no extra notes under tables, lists or sections. Counts go on filters or the heading row, and load problems on the affected items.
- Mobile rules: buttons and inputs 44px high; centered top bar title; a menu button at the top left for 5 or more items, or a translucent bottom bar (no blur) for 4 or fewer that never hides content; button groups scroll sideways on one line; filters above a list take one row (or one Filter button); no sideways page scroll at 375px.
- No double borders.
- No colored side stripe to mark selection or emphasis.
- No glass or blur effects, because blur costs GPU; the only exception is one small control over a photo, video or map.
- No generic AI-template design.
- Check the result through the DOM or widget tree before finishing.

## Checking the skill

- `node skills/screendoro/colors.js check --primary=<#light>/<#dark>` checks the contrast of every color pair in `SKILL.md` with a chosen primary.
- `evals/` has four fixed screen prompts and a scorer that opens the results in headless Chrome or Edge and counts problems any screen can have (broken or hard-to-use parts, inconsistency, AI-template habits, buried main content) without knowing the skill's own rules, so runs with and without the skill compare fairly. See [evals/README.md](evals/README.md) (Korean).

## Upgrading from 2.x

Version 3 replaces the `doro-draft`, `doro-design`, `doro-build`, `doro-check`, and `doro-report` skills with the single `screendoro` skill. Delete those folders from your skills directory before or after installing.
