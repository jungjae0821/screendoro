# screendoro: mobile

Read for any screen that can be narrower than 640px. These rules apply below 640px; `SKILL.md` still applies.

## Rules
- Top bar: 56px high, page or product title centered. Left: the menu button (if any). Right: one action or an empty slot of the same width, so the title stays centered.
- Menu with 5 or more items: a 40px menu button (icon plus `aria-label`) at the left of the top bar opens a full-width panel under the bar; links one per row, 48px high. Close it on link click, Escape and the button.
- Menu with 4 items or fewer: a bottom bar floating over the content instead, icon above a 12px label, current item in `--primary`. It is translucent (glass, `SKILL.md` section 3) so content stays visible behind it, sits above the safe area, and the page gets bottom padding equal to its height so nothing ends up under it.
- Never hide menu items off-screen behind a sideways scroll.
- Form and dialog actions: full width, stacked, primary on top.
- Other button groups and filter chips stay on one line and scroll sideways; each button keeps its text on one line.
- Image beside text: if the text column would be narrower than 20 characters, put the image above the text.
- Side-by-side blocks (two columns, previous/next) stack into one column. Label and value pairs use a narrower label column.
- No sideways page scroll. Check at 375px wide.

## Web
Add this after the CSS in `web.md` (it uses the same tokens, `.glass` and `.icon-btn`):

```css
.topbar { display: grid; grid-template-columns: 40px 1fr 40px; align-items: center; height: 56px; padding: 0 8px; background: var(--surface); border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 10; }
.topbar-title { text-align: center; font-size: 20px; }
.menu-panel { position: fixed; top: 56px; left: 0; right: 0; background: var(--surface); border-bottom: 1px solid var(--border); box-shadow: var(--shadow-float); padding: 8px 0; z-index: 9; }
.menu-panel a { display: flex; align-items: center; height: 48px; padding: 0 16px; color: var(--text); text-decoration: none; }
.menu-panel a:hover { background: var(--hover); }
.menu-panel a[aria-current="page"] { color: var(--primary); background: var(--hover); font-weight: 600; }
.tabbar { position: fixed; left: 8px; right: 8px; bottom: calc(8px + env(safe-area-inset-bottom)); display: flex; justify-content: space-around; height: 64px; z-index: 10; } /* add class "glass" */
.tabbar a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; flex: 1; font-size: 12px; color: var(--text); text-decoration: none; }
.tabbar a[aria-current="page"] { color: var(--primary); font-weight: 600; }
body:has(.tabbar) { padding-bottom: calc(80px + env(safe-area-inset-bottom)); }
@media (max-width: 639px) { .actions { flex-direction: column-reverse; align-items: stretch; } }
```

- Menu: `.topbar` with `.icon-btn` (Lucide `menu` / `x`, `aria-expanded`, `aria-controls`) opening `.menu-panel`; or `.tabbar.glass` for 4 items or fewer. Show these only under 640px; desktop keeps its own menu.
- Button groups: `display: flex; overflow-x: auto; max-width: 100%`, children `flex: none; white-space: nowrap`.

Check at 375px wide: `document.documentElement.scrollWidth === innerWidth` must be true, the wrap check in `web.md` returns nothing, every menu item is reachable, and nothing is hidden under a bottom bar.

## Flutter
- `AppBar(centerTitle: true)`.
- 5 or more menu items: `leading` menu `IconButton` opening a `Drawer`.
- 4 or fewer: `NavigationBar` with `Scaffold(extendBody: true)`, its background `glass` (in `flutter.md`) so content shows through, and list bottom padding `MediaQuery.paddingOf(context).bottom + 80`.
- Form and dialog actions: a `Column` of full-width buttons (`minimumSize: Size.fromHeight(40)`), primary first.
- Filter chips in a horizontal `SingleChildScrollView`.

Check at 375 logical px wide (a phone emulator or `MediaQuery` override): no overflow warnings, every menu item is reachable, and nothing is hidden under the bottom bar.
