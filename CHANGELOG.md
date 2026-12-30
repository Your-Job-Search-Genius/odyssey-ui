# Changelog

Notable changes to the published packages. Versions are bumped by hand in each package's
`package.json`; the publish workflow releases any version not yet on GitHub Packages.

## odyssey-ui 4.1.0 · ds-registry 0.5.1 · ds-mcp 0.5.1 · eslint-plugin-ds 0.1.4

### Added

- **`Rating`: a star rating input** (`base/rating/rating`). For feedback and reviews; `RatingStars` stays the read-only display. It reports numbers, takes `label`, `hint`, `name`, `isRequired` and `isInvalid` like the other fields, and works in a `Form`. It's a group of native radios, the standard pattern for ratings, with each option named "3 stars" rather than a bare "3"; `getStarLabel` translates or extends those names.

### Fixes

- **The design-system checker points `<form>` to `Form`** (ds-mcp `validate_jsx`, and eslint-plugin-ds, which uses it). It said `<form>` had no library replacement, but `Form` has shipped all along. The auto-fix now renames the tag too, and `Form`, `HookForm` and `RatingStars` have descriptions in the registry.

## odyssey-ui 4.0.10

### Fixes

- **`DateRangePicker` won't apply a typed date outside `minValue` / `maxValue`.** The calendar greys out days outside the limits, but a date typed into the start or end field wasn't held to them: React Aria took it, only marked the range invalid (which showed nowhere in the popover), and Apply applied it. With `maxValue={today}`, typing a future end date and pressing Apply applied it. Now, while the range is invalid, the picker shows React Aria's error message above Cancel / Apply (for example "Value must be 12/22/2026 or earlier.", or "Start date must be before end date." for a reversed range), announced to screen readers (`role="alert"`), both date fields show the invalid state, and Apply is disabled until the range is fixed. Calendar picks and presets are unchanged, as are pickers without `minValue` / `maxValue`. It reads the picker state's realtime validation, so it works with either `validationBehavior`; pass `validationBehavior="aria"` to also mark the date segments `aria-invalid` as they're typed. A controlled `isInvalid` also disables Apply. Jira: ACMS-4794.

## odyssey-ui 4.0.9

### Fixes

- **`DateRangePicker` presets stay inside `minValue` / `maxValue`.** With `maxValue={today}` (e.g. "no future dates"), presets that end in the future (This week, This month, This year) set a range past the limit, so both date fields turned invalid and showed red error icons. This showed at 200% zoom and in other layouts that list every preset. Each preset is now clamped to the allowed range ("This month" becomes the 1st to today), and a preset wholly outside it is left out. Pickers without `minValue` / `maxValue` are unchanged. Jira: ACMS-4064.

## odyssey-ui 4.0.8

### Fixes

- **Clickable `Table` rows show the pointer cursor.** Rows with a row action (`onRowAction`) or selection got the hover fill but kept the arrow cursor, so nothing showed they could be clicked. They now show the pointer while hovered. Rows a click does nothing to (no action, no selection, or disabled) keep the default cursor, because React Aria only reports hover for clickable rows. Jira: ACMS-4858.

## odyssey-ui 4.0.7

### Fixes

- **Chart tooltips stay on screen for keyboard users.** When a chart mark has keyboard focus, its tooltip now scrolls into view (nearest edge, honouring the page's scroll padding), with the top of the focused mark below it. Before, the first Tab scrolled only the mark's full-height hit area into view and arrow keys didn't scroll at all, so at 300% zoom a bar's tooltip could sit under a fixed bottom navigation bar or off screen. Pointer hover never scrolls. Jira: ACMS-4789.
- **`HtmlPreview` with `autoHeight` keeps keyboard focus visible and inside the dialog.** Tab landed on the frame document, which shows no focus, so focus seemed to disappear. And key presses inside a frame never reach the page, so a dialog's focus trap couldn't see them: Tab past the frame's last link left the page for the browser toolbar (when nothing followed it in the dialog), and Escape didn't close the dialog. QA saw this in the admin job description modal. With `autoHeight` the preview's box is now the Tab stop (a group named by `title`, with the focus ring) and the frame is not. The frame is sized to its content, so the arrow keys, Page Down and End on the box scroll its scrolling parent (such as `ModalBody`), as before. Links inside the frame are no longer Tab stops: the sandbox blocks popups and top-level navigation, so they couldn't leave the frame anyway. Fixed-height frames scroll themselves, so the frame stays their Tab stop; the box now shows the focus ring for them too (WCAG 2.1.1, 2.4.3, 2.4.7). Jira: ACMS-4100.
- **`Select` and `Dropdown` work with NVDA's keys.** Checked against NVDA's source (`browseMode.py`):
    - **One Escape closes the list or menu.** React Aria renders their popovers as dialogs, and NVDA gives a web dialog its own browse mode. With focus on a Select option, or on a menu rather than an item, NVDA was in focus mode there and kept the first Escape to switch to browse mode, so closing took two presses. The list and the menu now sit in `role="application"`, where NVDA has no browse mode and sends every key to the page. Options and items still announce on focus.
    - **Arrow keys reach a closed `Select`.** NVDA treated the trigger (React Aria's "menu button") as a plain button and stayed in browse mode, so Left/Right/Up/Down moved NVDA's reading cursor instead of changing or opening the Select. The trigger is now `role="combobox"` (the ARIA select-only combobox pattern), which NVDA switches to focus mode for.
    - **Opening a `Dropdown` always focuses an item.** The first item (or the one React Aria marked) gets focus however the menu was opened. Before, a mouse open, and an NVDA open that reached React Aria as a pointer press, left focus on the menu with no item focused ("Download as PDF" didn't show as focused). This matches the ARIA menu button pattern; mouse users now see the first item highlighted on open.

    Jira: ACMS-3970, ACMS-4013, ACMS-4035, ACMS-4107, ACMS-4119, ACMS-4271, ACMS-4774, ACMS-4775, ACMS-4804.

## odyssey-ui 4.0.6

### Fixes

- **`DateRangePicker` presets no longer push the first month down.** When the presets show as a row (any two-month layout without the preset column: medium-width windows and the bottom sheet at 200% zoom), the row sat inside the first month's column. That pushed the first month's grid below the second month's, so the two months were misaligned. The row now spans both months, above them, and wraps to their width instead of widening the popover. One-month layouts (phones, 300% and 400% zoom) and the wide preset column are unchanged. Jira: ACMS-4064.

## odyssey-ui 4.0.5

### Fixes

- **The `ModalHeader` close button follows the theme.** On `default` and `light-inset` dialogs (`bg-primary`, which turns dark in dark mode) it was the fixed white square, so dark-mode dialogs kept a light-theme button. It now uses the new `CloseButton` theme `surface`: the same white square in light mode, and a `bg-tertiary` square with an `fg-primary` icon in dark mode. Its keyboard focus ring is the theme's focus ring instead of white, which couldn't be seen on a white dialog. `dark`, `dark-inset` and `translucent` dialogs keep the white square. Jira: ACMS-4802.

## odyssey-ui 4.0.4

### Fixes

- **An error hint directly in a dialog no longer crashes the page.** `HintText isInvalid` always asked React Aria for the `errorMessage` slot, which fields provide but `Dialog` doesn't, so it threw `Invalid slot "errorMessage"`. It now uses the slot only where the surrounding component offers it. `MultiSelect`, `InputTags` and `InputTagsOuter` crashed the same way with an invalid `hint` in a dialog, and are fixed too. Hints inside fields are still linked to their input for screen readers.

## odyssey-ui 4.0.3

### Fixes

- **Screen readers can open and use popovers.** The `Select`, `MultiSelect`, `ComboBox`, `Dropdown`, `ColorPicker`, `DatePicker`, `DateRangePicker` and nav account card popovers are now `transition-none`. Their enter/exit `duration-*` classes also set `transition-duration`, so React Aria's top/left positioning ran as CSS transitions that got cancelled partway. React Aria's `runAfterTransition` then never finished, and opening the list with a screen reader (a virtual click) didn't move focus into it. NVDA lost focus, and the arrow keys and Escape did nothing. The enter/exit keyframe animations still run, and mouse and keyboard use is unchanged. Jira: ACMS-3971, ACMS-4004, ACMS-4013, ACMS-4035, ACMS-4271, ACMS-4272.
- **A screen-reader open of a `Dropdown` focuses its first item.** React Aria marks the first item focused, but its own queued focus for the menu lands later and wins, so NVDA stayed on the menu and ArrowDown couldn't reach a menu with only one item. `Dropdown.Menu` now passes focus from the menu to the item React Aria marked. Keyboard opens already focused the item, and mouse opens mark no item, so both are unchanged. Jira: ACMS-3971.

## odyssey-ui 4.0.2

### Fixes

- **Sorting a `Table` column announces the column's name.** `Table.Head` renders its content with a render function, so React Aria had no text for the column and its live announcement after sorting was `sorted by column  in ascending order` (no name); NVDA users heard "column 1 sorted ...". `Table.Head` now passes `label` as the column's `textValue` (a `textValue` prop still wins). The header content is also wrapped in a plain `div` instead of an unlabelled React Aria `Group` (`role="group"`), which only added noise inside the column header. No visual change. Jira: ACMS-4279, ACMS-4280.
- **Charts work with NVDA and JAWS arrow keys.** The plot `<svg>` of every `<Chart>`-based chart is `role="application"` (named by the chart `label`, `aria-roledescription="chart"`), so screen readers switch to focus mode on a data point and the arrow keys move between points and bars instead of the virtual cursor. The chart's data table stays readable in browse mode. Jira: ACMS-4281, ACMS-4301, ACMS-4302.
- **Chart legend toggles say what changed.** Toggling a legend entry also announces "<series> hidden from the chart" / "<series> shown on the chart" through the chart's live region, not just "pressed / not pressed". Jira: ACMS-4301, ACMS-4302.
- **`DateRangePicker` keeps its presets when zoomed.** The preset column (Today … All time) only fits a wide popover (`lg` and up). Below that, in the bottom sheet and on phones, every preset is shown in the calendar's preset row instead of being hidden. Jira: ACMS-4300.
- **`DateRangePicker` stays usable after Ctrl+0.** The sheet/popover layout chosen at open is kept until the picker closes. Zooming back to 100% with the sheet open used to swap in a popover that was never positioned (invisible at 0,0) while the page stayed inert. Jira: ACMS-4300.

## odyssey-ui 4.0.1

### Fixes

- **Docs static export no longer crashes on the dropdown Figma preview.** `dropdown.story.tsx` is a client module (`"use client"`), like the demo files. Dropdown has no `*.demo.tsx`, so the docs site previews this story, and the static export was rendering it on the server. The Figma stories' compound `Dropdown.*` parts and icon props need that client boundary.

## odyssey-ui 4.0.0

Major: the restyle changes defaults that move layouts (button and input heights, toast position, mobile modals), as 3.0.0's bottom sheets did, so `^3` consumers don't pick it up unasked.

### BetterShot redesign

A visual restyle of the base and application components to the BetterShot Figma board, plus new variants, new components and a vendored Hugeicons set. No prop was removed. Items marked **Breaking (visual)** keep working but look or lay out differently, so check them in the consuming app.

#### Breaking (visual)

- **`Button` `size="md"` is 36px tall (was 40px)** and no longer has `min-w-30`. All sizes are now Figma's: xs 28, sm 32, md 36, lg 40, xl 48px; weight Medium (500) instead of Semibold; radii 8 / 8 / 9 / 10 / 12px; icon gap 4px. `noTextPadding` is a deprecated no-op (the text no longer has its own `px-0.5`; the sizes carry the full padding). Primary, secondary and tertiary icons now inherit the text color; `tertiary` text is `text-tertiary` (was `text-primary`).
- **`Input` (and `InputGroup`, `InputNumber`, `InputDate`, `InputTags`, `Textarea`, `Select`, `ComboBox`, `MultiSelect`, `TagSelect`) `size="md"` is 44px tall (was 40px) with a 10px radius.** Surrounding layouts that assumed 40px fields will shift.
- **`Toaster` default `position` is `top-center` (was `bottom-right`)** and toasts are dark. Pass `position="bottom-right"` to keep the old placement.
- **`Modal` docks as a bottom sheet on mobile (below `md`)** instead of a centered dialog. Phones (below `sm`) dock it at the bottom, inset 16px; `ModalOverlay` `mobileLayout="fullscreen"` fills the screen below `md` instead. There is no centered-on-mobile option.
- **Color token values changed**, so anything that relied on the old values moves: `text-primary` #101419 (was `rgb(16 36 79)`), `text-secondary` #414651, `border-secondary` #E9EAEB, and `brand-25` to `brand-500` are now the BetterShot Primary scale (`brand-600` and up unchanged).

#### Tokens

- New text token **`text-subtle`** (#6E7075, subtitles and descriptions; dark mode `neutral-400`). Figma's #A4A7AE is darkened to pass AA (4.5:1) on every light surface up to #F6F6F6.
- New inverse surface tokens for dark dialogs, popovers and panels that stay dark in both themes: `bg-inverse` (#444), `bg-inverse-subtle` (white 10%), `bg-popover` (#151515), `text-inverse-secondary`, `text-inverse-tertiary`, `text-popover`, `border-inverse` (white 12%).
- `text-secondary_on-brand`, `text-tertiary_on-brand` and `text-quaternary_on-brand` are pinned to the old tint (`rgb(211 214 250)`): the new brand-200/300 fall below AA on brand-600.
- AA adjustments to Figma values: sidebar footer text #717171, `GeneratingCard` caption #767676, Polish chip text #363636, `FAIL` status text #141414, cyan `Tag` #007A93, and the `ResumeToast` header and the guidance tip text are darkened.

#### Restyled defaults

- **Button**: weights, sizes and radii as above.
- **Inputs**: 44px tall, 10px radius (`Label` and hint spacing follow).
- **Radio buttons**: BetterShot geometry; `RadioGroup` gains `tone`.
- **Cards**: 20px radius.
- **Modal**: 28px radius, 16px padding, bottom sheet on mobile.
- **Toasts**: dark, top-center.
- **Sidebar** (`SidebarLayout`), **Tabs**, **Dropdown**, **Tooltip** and **Badges** restyled to the board (`Badge` `type="color"` `size="sm"` is Figma's value tag).

#### New variants and props

- `Button` `color`: `secondary-brand` (brand-colored text), `white` (solid white for `bg-inverse` surfaces), `outline-pill` (border-only info pill).
- `Badge` `type`: `shoot`, `option` (`size="lg"` is the Browse-all chip), `count`, `generating` (`color`: `gray | purple | sky`), `recommended`. New `StatusBadge` (`status`: `done | active | pending`, optional `statusLabel`).
- `Card` `variant="subtle"`; `Select` `variant="button"`; `RadioGroup` `tone` (`default | inverse`).
- `ColorSwatchPicker` `size` and per-item `label` / `fill`.
- `ModalOverlay` `backdrop` and `mobileLayout`; `Modal` `variant`; `ModalHeader` `actions`; new `ModalOptionList` / `ModalOption`.
- `Dropdown.Item` `count`; `DescriptionList` `variant="summary"`; `EmptyState.Caption`; `Carousel.Arrows`; `SidebarLayout` `account.avatar`; `FileUpload` `title`, `icon` and `badge`; `Tabs` restyled; `ResumeToast` (persistent frosted-glass prompt to resume an unfinished flow; not a live region).

#### New components

- `application/headshot`: `BackgroundTile`, `CaptureMethodCard`, `CropToolbar`, `FaceGuideRing`, `FavoritesBar`, `GeneratingCard`, `GlassPill`, `ModelCard`, `ModelChip`, `OptionTile`, `OutfitCard`, `PhoneQualityBanner`, `PhotoSlot`, `QRCard`, `ResultGroup`, `ResultTile`, `ReviewCard`, `SelectionTray`, `ShootCard`, `ShutterButton`, `ThumbStrip`.
- `Stepper`, `DashboardBanner`, `BottomBar`, `Lightbox`, `Popover` (dark, `bg-popover`) and `FractalGlass` (decorative hero art for the splash modal).
- `ModelSwitcher` / `ModelSwitcherOption` (`application/headshot`): a labelled one-tap radio strip of portraits for who wears the outfit previews, usually with a "Mix" option (`srcs`, up to three portraits) first; scrolls sideways when narrow.

#### Behaviour

- **`Lightbox`**: changing photo animates (the photo swings in on a 3D turn out of a blur, the glow and peeks crossfade) and the photo can be dragged sideways to change it (past 80px or a flick; springs back otherwise, firm at the ends). Arrow buttons and keys are unchanged; with `prefers-reduced-motion` photos only fade. A peek of the previous photo now sits left of the card (xl+). The stage clips with `overflow: clip`, so a dialog opened over it can no longer scroll the photo off-centre.
- **`QRCard`**: `value` is optional; without it the card shows a white spinner and `loadingLabel` in place of the code (same size, caption and close kept). **`LoadingIndicator`** gains `inverse` (white spinner and label for dark surfaces).
- **`ColorSwatchPicker`**: `lg` and tile labels wrap inside their column instead of running into the next swatch.
- **`BackgroundTile`**, **`OptionTile`**: the tile is positioned, so React Aria's hidden radio input stays inside it; in a long scrolling list a click no longer scrolls the dialog away.

#### Icons

- 55 vendored **Hugeicons** in `components/foundations/hugeicons` (`XxxIcon` exports, some multi-colour). The registry lists them as icons (import path `@your-job-search-genius/odyssey-ui/components/foundations/hugeicons`), so `search_icons` and `validate_jsx` know them.

## odyssey-ui 3.0.1

### Fixes

- **`ModalBody` no longer collapses into a tiny scroller on short viewports.** It shrinks (`min-h-0`) and scrolls on its own inside a `Dialog` that also scrolls, so when the header and footer took most of a short window (e.g. 200% zoom on a laptop, about 360px tall) the body shrank to a sliver and its fields were hidden behind a second, nested scrollbar. Below 32rem of viewport height the body now keeps its full height and the whole `Dialog` scrolls as one. Taller windows are unchanged: header and footer stay put and the body scrolls. Jira: ACMS-4110.

## odyssey-ui 3.0.0

Selects, comboboxes, dropdowns, menus, the account switcher, date pickers and the color picker open as a **bottom sheet on mobile** (below the `md` breakpoint) -- which also covers desktop browsers at high zoom (400% on a 1920px screen is a 480px viewport). Desktop is unchanged.

### Behaviour changes

- **Popovers become bottom sheets below `md`**: `Select`, `MultiSelect`, `ComboBox`, `Select.ComboBox`, `TagSelect`, every `Dropdown` (incl. table row actions, breadcrumbs overflow and sidebar footer menus), the header navigation account switcher, `DatePicker`, `DateRangePicker` and `ColorPicker`. The sheet is full width (capped and centered on small tablets), up to 85% of the viewport height, dims the page, and closes on backdrop tap, Escape or choosing an option. It is still React Aria's popover underneath, so focus trapping/restore, naming and keyboard behaviour are unchanged.
- **Comboboxes on mobile** open a sheet with its own search field at the top (focused on open); tapping the field no longer raises the keyboard on the trigger. Arrow Down moves from the search field into the list, the sheet stays open on zero matches with a "No results" state, and focus returns to the field when it closes.
- **Dropdown submenus on mobile** open as a second sheet stacked on top, with a **Back** row to return one level; hover no longer opens submenus below `md`. Use the new `Dropdown.SubmenuTrigger` (all built-in dropdown variants do).
- **`useBreakpoint`** returns `true` (desktop) on the server and the first client render, then the real value -- no more hydration mismatches -- and uses rem breakpoints like Tailwind.

### New

- `utils/sheet-popover.ts` (`SHEET_POPOVER`): append to any React Aria `Popover` className to get the same mobile bottom sheet.
- `Dropdown.SubmenuTrigger`, `ComboBoxSheetSearch`.

### Fixes

- **Escape on a chart inside a `Modal` closes the modal.** Every chart's marks handled Escape and then stopped it, so it never reached the enclosing dialog. The blur that Escape does sent focus to `<body>`, the dialog's focus trap put it straight back on the mark, and the tooltip reopened. Keyboard users could neither close the dialog nor dismiss the tooltip with Escape. `useChartFocus` still closes the tooltip and drops focus on Escape, then lets the key bubble, so a `Modal` around the chart (or any overlay that closes on Escape) closes with it. Outside an overlay nothing changes. Covers every chart (`LineChart`, `BarChart`, `PieChart` and the rest). Jira: ACMS-4095.
- **`BottomSheet` content stays reachable in short windows.** At 300-400% zoom or on a landscape phone the drag handle, header and footer took most of the panel's 85dvh height, so `BottomSheet.Content` (the only part that scrolled) shrank to a sliver and the footer was cut off. Below 30rem (480px) of window height the whole sheet now scrolls as one instead, so every field and the footer's buttons can be scrolled to (WCAG 1.4.10). Taller windows keep the pinned header and footer. This also covers sheets other components open, such as `DateRangePicker` below md.
- **`Tooltip` stays open when Tab scrolls its trigger into view.** React Aria closes a tooltip when a scrollable parent of its trigger scrolls. When Tab focuses a trigger outside the visible area (common at 200% zoom), the tooltip opens on focus and the browser then scrolls the trigger into view, so the tooltip closed straight away. `Tooltip` now ignores that one scroll: a scroll-caused close within 100ms of opening by keyboard focus. Escape, blur, pressing the trigger and later scrolling still close it (WCAG 1.4.13). This also covers `ButtonUtility` and anything else that renders `Tooltip`.
- **A focused toast gives focus back when it closes.** When a toast that held keyboard focus closed (Dismiss pressed, timed out, swiped or `toast.dismiss()`), its button left the page and focus fell to `<body>`, so keyboard and screen-reader users lost their place (WCAG 2.4.3). The toast now remembers where focus was before it entered the toast (the user tabbing in, or `autoFocus`) and moves focus back there as it starts to close. Toasts that never had focus are unaffected.
- **Screen readers announce a toast fired from a dialog.** An open `Modal` makes everything outside it inert, including the `Toaster` live region. A toast fired as a dialog closed (for example after a confirm) was added in the same update that brought the region back, so NVDA and other screen readers never announced it (WCAG 4.1.3). `Toaster` is now marked as a React Aria top layer (`data-react-aria-top-layer`), so it stays exposed while a modal is open. Focus trapping inside the modal is unchanged.
- **Underline `Tabs.List` border runs under every tab.** The grey bottom border of a horizontal `type="underline"` list was a pseudo-element as wide as the list's box, and the list was only as wide as its container. When the tabs didn't fit (a scrolling tab row at 400% zoom or in a narrow panel), the tabs past the first screenful had no border under them. The list now has `min-w-max`, so it is at least as wide as its tabs and the border spans all of them. Lists whose tabs fit are unchanged.
- **`FileUpload.DropZone` tells screen readers that files can be dragged in.** The visible "or drag and drop" text sat beside the "Click to upload" button, outside its name and description, so NVDA read "Click to upload, button" and the hint but never mentioned dropping. The button (and the hidden file input) now list that text in `aria-describedby` ahead of the hint, so focusing the button announces "Click to upload, button, or drag and drop, <hint>". Below `md` the text is visually hidden but stays in the description, because dropping still works there (e.g. at 400% zoom). No visual change.
- **`Badge` can wrap long text (new `wrap` prop).** `Badge` is `size-max whitespace-nowrap`, so a long label (a job title, a name) stays on one line and runs out of its container, over whatever sits next to it. `<Badge wrap>` caps the badge at its container's width (`max-w-full`) and wraps the text onto more lines, breaking long unbroken words too. Without `wrap`, nothing changes. Found on the admin app's User Analysis tab, where a long job title overlapped the next column (ACMS-4061).
- **`ModalHeader` close button comes before its children in Tab order.** The close button sits top-right, above anything passed into the header (e.g. `Tabs.List`), but it was rendered after `children` in the DOM. So Tab from the auto-focused close button skipped the header content and jumped into the body, and header tabs were only reachable with Shift+Tab. The close button is now rendered before `children`: Tab goes close button, header content, body (WCAG 2.4.3). No visual change.
- **A field's label help icon no longer takes over the field trigger's props.** `Select`, `ComboBox`, `InputNumber`, `InputDate` and other React Aria fields pass their trigger props to buttons through `ButtonContext`, and the `Label` `tooltip` help button picked them up too. It got the trigger's `id` (duplicate ids), `aria-labelledby` (so its own `aria-label` was ignored), `aria-haspopup` / `aria-expanded`, and the trigger's focus handlers. Focusing the help icon drew the field's focus ring, Tab then moved to the real trigger with no ring, and Enter on the help icon opened the field's list. `Label` now resets `ButtonContext` around its tooltip, so the help button is a plain tooltip trigger and the field shows its ring only when its own trigger is focused (WCAG 2.4.7, 4.1.2).
- **`Tooltip` no longer flashes when Tab leaves a table.** React Aria collections (`Table`, `GridList`, `ListBox`, ...) are one tab stop: on Tab they move focus to their last tabbable element and let the browser's Tab carry on from there. A tooltip trigger in the last row (e.g. a `ButtonUtility` copy icon) got that focus for an instant, so its tooltip opened and faded out as focus moved on. `Tooltip` now skips an open that happens while a Tab keydown is still being dispatched and hasn't had its default prevented. A normal Tab, arrow-key focus, hover and focus traps (dialogs, which prevent the default) still open tooltips.
- **`Select` list fits in the window at high zoom.** The list's height cap (`max-h-56!` / `max-h-64!` / `max-h-80!`) was an `!important` CSS rule, which beat the smaller max-height React Aria sets to fit the space left in the viewport. At 200% zoom the list stayed 256px tall and its bottom options ran off-screen, out of reach. The cap is now passed to React Aria as `maxHeight` (224 / 256 / 320px), so the list keeps the same cap when there is room and shrinks and scrolls when there isn't. Covers `Select`, `Select.ComboBox` and `TagSelect`, which share this popover.
- **`DateRangePicker` opens in a bottom sheet below `md` and in short windows.** The calendar popover (about 470px tall on desktop, 540px stacked below `md`) only gets the space between its trigger and the window edge. At 200% zoom that was 155 to 260px, so most of the calendar and the Cancel / Apply buttons were cut off inside a tiny scroll box. Below `md`, or when the window is under 36rem (576px) tall, the calendar now opens in `BottomSheet` (size `xl`): it gets up to 85% of the window height, the calendar scrolls and Cancel / Apply stay pinned at the bottom. Larger windows keep the popover unchanged.

## odyssey-ui 2.4.1

### Fixes

- **`Modal` scrollbar stays inside the panel.** `ModalBody` is now the scroll region, so the header and footer stay pinned and the scrollbar no longer runs along the panel's rounded outer edge. `Modal` clips with `overflow-hidden` instead of adding a second scroll container on phones.

## odyssey-ui 2.4.0 · ds-registry 0.5.0 · ds-mcp 0.5.0

Foundations, `Button`, `Modal`, `Accordion` and `Tooltip` now follow the YJSG client app's design. Behaviour changes are listed first.

### Behaviour changes

- **Font is Geist, not Inter.** `--font-body` / `--font-display` use `var(--font-geist, "Geist")`. Apps must load Geist (Google Fonts, or `next/font/google` `Geist` with variable `--font-geist`); without it the UI falls back to system fonts.
- **Light-mode text and border colors.** `text-primary` `#10244F`, `text-secondary` `#3F4E72`, `text-tertiary` `#535862`, `text-quaternary` / `text-placeholder` `#717680`, `border-secondary` `#EAEDEF`, `focus-ring` brand-600. Dark mode is unchanged.
- **`Button` sizes and look.** 12px radius; heights 24 / 32 / 40 / 48 / 64px for `xs`-`xl` (`md` 16px text with a 120px min width, `lg` 18px text, `xl` 150px min width); flat (no skeuomorphic shadow, inner border or press scale); focus outline 3px offset. `secondary` / `tertiary` use `text-primary` with a `bg-quaternary` hover. The default size is still `sm`.
- **`Modal`.** Centered on every viewport (no bottom-pinned panel on phones), 16px radius, `md` max width 456px (was 480px), lighter brand-tinted overlay with a 5px blur, `shadow-lg`, 24px horizontal padding on every viewport.
- **`Accordion` `className` sizes the whole accordion.** It now sits on the outer wrapper (which is `w-full`), so width utilities such as `max-w-md` hold whether items are open or closed.
- **`Tooltip`.** Medium-weight title, `shadow-md`, default `offset` 8px (was 6), sharp arrow, new `--color-tooltip-bg` token (`#101419` in light mode). `SidebarLayout`'s collapsed-nav tooltips show the arrow.
- **ds-registry rule set 4.2.0.** The font rule names Geist. Rule set 4.1.0 (also new in this release): after a build, agents list any UI issues they hit and ask permission before logging them to the consuming project's `docs/ui-issues.md`.

### New

- **`Accordion` variants** via `variant`: `card` (separate bordered cards), `filled` (rounded cards with a brand-tinted header bar), `badge` (rounded sections with an icon + uppercase label pill header), `issue` (tinted error cards with a +/- toggle) and `suggestion` (compact brand-tinted block). `Accordion.Trigger` takes `badgeColor` (`gray` | `brand` | `error`) for `badge`; `Accordion.Item` takes `isActive` (red border on `issue`). Default `divider` is unchanged.

### Fixes

- **Nested accordions track their own state.** A collapsed item inside an open one no longer shows the open chevron / minus icon, and its panel no longer stays fully opaque while collapsing.
- **No dark border flash when an `Accordion` item opens.** The header divider of `card` / `filled` items no longer animates in from the text color.

## odyssey-ui 2.3.2

### Fixes

- **`ModalFooter` buttons keep their natural width.** They are right-aligned on every viewport and wrap when they don't fit, instead of stretching to fill the row (and stacking full-width on phones).
- **`DatePicker` / `DateRangePicker` fit small screens.** The popover is capped to the viewport width and scrolls when React Aria limits its height (e.g. a trigger near the bottom of a short screen), instead of spilling off-screen. On phones the range start/end inputs stack, presets wrap, padding is tighter and day cells are 36px, so a month fits a 320px viewport. Placement is `bottom end` (RTL-aware). The two months of the desktop range calendar now line up.
- **Toast close button stays inside the toast.** The card was missing `relative`, so once the entry animation finished the dismiss button jumped to the corner of the whole toast stack.

## odyssey-ui 2.3.1 · ds-registry 0.4.1 · ds-mcp 0.4.1

### Fixes

- **Combobox chevrons are real buttons** (`ComboBox`, `Select.ComboBox`, `TagSelect`). Clicking the chevron opens the list; it is a keyboard tab stop named "Show suggestions" (plus the field label), and Enter / Space opens the list and moves focus to the input with the first option highlighted. React Aria keeps this button out of the tab order by default; it is now included.
- **Focus is no longer lost when a focused control becomes disabled.** `Button`, `ButtonUtility`, `Input` and pagination's fallback button move focus to the next focusable element (or the previous one if there is no next) instead of letting it fall to `<body>` -- e.g. pressing Previous on page 2 of `Pagination` now lands on page 1's button. Shared hook: `hooks/use-focus-next-when-disabled.ts`.
- **Pagination at high zoom / narrow widths (400%, 320px reflow).** `PaginationButtonGroup` page cells no longer render the selected check mark, which had no room in the fixed square cell (it was squeezed to 0px and pushed the number off-center); the current page is still shown by its selected styling and `aria-current`. The mobile row of `PaginationCardMinimal` gets a minimum gap, so the arrow buttons no longer touch "Page N of M".

## odyssey-ui 2.3.0 · ds-registry 0.4.0 · ds-mcp 0.4.0

The MCP server now drives agents through a guidelines workflow (plan, checklists, build, re-check, validate), every component was audited for the NVDA screen reader, and the docs site moved to the "Spatial Layers" design. Behaviour changes are listed first.

### Behaviour changes

- **`Drawer`, `SlideoutMenu` and `BottomSheet` no longer carry a fixed name** ("Drawer", "Slideout menu", "Bottom sheet"). They are named by their `Heading slot="title"`, or by the trigger; pass the new `aria-label` / `aria-labelledby` props when there is neither. Their `Content` no longer defaults to `role="main"`, and `Header` / `Footer` no longer create banner / contentinfo landmarks.
- **`PaginationButtonGroup` is no longer a radio group.** Pages are plain buttons with `aria-current="page"`; the ellipsis is text. Visuals are unchanged.
- **Loading `Button`s keep their label in the accessible name** (the text fades with `opacity-0` instead of `invisible`), and the spinner is a named progress bar.
- **`Slider`'s default value format** reads the same in the visible output and in `aria-valuetext` ("50%", not "5,000%"). Custom `formatOptions` are unchanged.
- **`Checkbox`, `Radio` and `Toggle` hints are descriptions**, no longer part of the accessible name.
- **Brand, payment, social and integration icons default to `aria-hidden="true"`.** Pass `aria-hidden={false}` with `role="img"` and `aria-label` for a meaningful icon.
- **ds-registry rule set 4.0.0:** the standing UX rules `FORM-*` and `STATE-*` are now `FIELD-*` and `ISTATE-*` (the UI agent guidelines own `FORM-*` / `STATE-*`). Rules that prescribed fixed pixel values, breakpoints or durations now give direction instead.

### Accessibility (NVDA audit)

76 findings across `base`, `application` and `foundations`; 69 fixed, 2 partly fixed, 2 deferred. Highlights: named icon-only controls (input help tooltips, table header help, social buttons, tag and badge remove buttons); linked labels, hints and errors (`InputTags`, `MultiSelect`, `ColorPicker`, file upload); announced async feedback (tag rejection, upload status, combobox loading, loading indicator, carousel slide changes); `aria-current` / `aria-pressed` state (header nav, pagination, account switcher, cards, calendar presets); avatars default to `alt=""`; rating stars read "N out of M stars". Details, deferrals and a manual NVDA script: `docs/superpowers/reports/2026-10-09-nvda-audit.md`. A real NVDA walkthrough is still outstanding.

### New

- **ds-mcp `plan_ui_task`**: call before writing UI. It routes the request to the guideline categories that apply (Color contrast and Screen readers (NVDA) always), lists candidate components, and returns a plan template, the rules, and a completion record to fill in.
- **Server `instructions`** state the mandatory workflow; `validate_jsx` returns `nextSteps` (re-check, compile, completion record); new resource `ds://guidelines`; the `build-ui` prompt follows the new sequence.
- **ds-registry `guidelines`**: the UI agent guidelines (`src/policy/ui-agent-guidelines.md`, including the new Screen readers (NVDA) category SR-01..SR-12) parsed into categories, the mandatory list and keyword routes.
- New optional props from the audit: `Slider` `label`, progress indicators `aria-label` / `aria-labelledby`, overlay `aria-label` / `aria-labelledby`.

### Docs site

- "Spatial Layers" design across home, docs, component pages, MCP / agent rules and playground; light/dark switch in the navbar, which every component viewer follows.
- Component viewers: Fullscreen, Open in new tab (a chrome-free `/preview/...` page), Copy, Preview/Code, and wide components scale to fit instead of scrolling.

## odyssey-ui 2.1.0 · ds-registry 0.3.0 · ds-mcp 0.3.0 · eslint-plugin-ds 0.1.3

Fixes the issues logged while migrating the CRM client onto odyssey-ui 2.0.0 (IDs refer to that
app's `YJSG_MCP_ISSUES.md`). Everything is additive except the behaviour changes listed first.

### Behaviour changes

- **Toasts no longer take focus by default** (V9). `toast()` defaults to `autoFocus: false`; pass `{ autoFocus: true }` for a toast the user should act on. Hovering or keyboard-focusing a toast still pauses it, but focus placed by `autoFocus` no longer stops it from timing out.
- **The ⌘K hint is off by default** on `ComboBox` and `Select.ComboBox` (V10). Nothing was bound to it; pass `shortcut` if your app wires the key itself.
- **Comboboxes open on click, typing or ↓ / Alt+↓, not on focus** (`ComboBox`, `Select.ComboBox`, `TagSelect`; V17). Tabbing through a form or auto-focusing a dialog's first field no longer pops a menu over the page. Pass `menuTrigger="focus"` for the old behaviour.
- **`DatePicker` / `DateRangePicker` Cancel restores the value from when the picker opened** (V11), firing `onChange` with it.
- **`ButtonGroup` selected items** use `bg-active text-primary` and show a leading check on text items (V19). Opt out with `showSelectedIndicator={false}`.
- **Dark-mode `Alert`** uses the subtle `bg-*-primary` surfaces (V29). Light mode is unchanged.
- Link-style `Button`s (`link-color`, `link-gray`, `link-destructive`) can wrap (V16).

### Fixes

- `MultiSelect`: Escape closes the popover without clearing the selection; the trigger shows the count in uncontrolled mode too (V12). Same Escape fix in `TagSelect`.
- `Dropdown.DotsButton` accepts a custom `aria-label` (V8).
- `NativeSelect` reserves room for its chevron (V14).
- `Toggle` hint wraps inside narrow containers (V28).
- `Alert` and toast `title`/`description` render in `div`s, so block content is valid (V20).
- `TableCard.Header` no longer squeezes the description; new `filters` row slot (V21).
- `FlowCanvas` fits the view again when nodes first arrive after mount, and refits when `fitViewKey` changes (V22); deleting a node that wasn't selected deletes that node; read-only nodes are selectable by click.
- The theme sets `color-scheme` (`light` / `dark`), so native controls follow dark mode (V26).
- `@types/d3-*` are dependencies of odyssey-ui, so strict consumers type-check without adding them (V27). Unused `React` imports removed and now caught by lint (V7).
- `EmptyState` lazy-loads illustrations, file-type icons and non-default background patterns (P1).

### New

- `CodeBlock` (M2), `DescriptionList` (M3), `HtmlPreview` (M1).
- `Modal` sizes `2xl` (960px) and `full` (M4).
- `FlowCanvas`: `FlowEdge.data` with a `TEdgeData` generic, per-node `width`/`height`, node `tooltip`, keyboard-focusable edges (Tab after nodes, Enter selects, Delete removes) (M5, M15, M16).
- `FlowCanvas` named ports: `inputs` / `outputs` on nodes and `sourcePort` / `targetPort` on edges and `onConnect` (M5). `allowSelfLoops` and `allowDuplicateEdges` (drawn as an arc and as fanned-out parallel edges), and `createEdgeId` / `createNodeId` for app-controlled ids (V23, V24).
- `Dropdown.Item variant="destructive"` (M6).
- `Avatar imageFit="contain"` (M7).
- `StatTile` `icon` and `description` (M8).
- `MultiSelect` `inputValue` / `defaultInputValue` / `onInputChange`, `filter` (`null` for server search), `isLoading` (M9).
- `TagSelect` reacts to new `items` and accepts controlled `selectedKeys` / `defaultSelectedKeys` / `onSelectionChange` (M10).
- `ComboBox` `onLoadMore` + `loadingState` (infinite scroll) (M11).
- `LineChart` treats `null` as a gap (M12). `BarChart colorBy="index"` (M13).
- `Table.Row isDetail` + `Table.Cell colSpan` for expandable rows; `Table.Body` documents `dependencies` (M14, V15).
- `SidebarMenuItem` `section` and `isSelected` for single-choice groups such as a theme picker (M17).
- `Badge type="modern"` accepts every color (V18).

### Docs site

The production build (`next build`) hung in local builds; three separate causes, all fixed:

- `ui-tree` imported `ICONS_IMPORT_PATH` from the `ds-registry` root, whose `loadRegistry` pulls `node:fs` into the client-side playground preview (Turbopack panic). It now imports from the fs-free `ds-registry/schema` entry. CI never hit this because the deploy job deletes the playground routes before building.
- Inter and Kalam are self-hosted with `next/font/local` (docs and Storybook) instead of `next/font/google`, so builds never wait on Google Fonts. Storybook's `<body>` now actually uses the loaded Inter (it previously named a literal "Inter" family that only resolved if installed locally).
- An unquoted `description:` containing `: ` in `select.mdx` frontmatter (from this release) failed webpack and silently stalled Turbopack. A new docs test parses every page's frontmatter so this fails fast in `pnpm run test`.

### MCP / validator (ds-registry, ds-mcp)

- `validate_jsx` accepts stacked variants (`md:hover:`, `max-md:`, `motion-safe:`, `group-hover:` ...) and the utilities the library itself uses: `sr-only`, `not-sr-only`, `line-clamp-*`, `wrap-*`, `border-dashed`, `align-*`, `font-mono`, `text-display-*`, `ring-<token>` / `outline-<token>`, `scrollbar-hide` (V3, V2, V25).
- `RouterProvider` and `I18nProvider` from `react-aria-components` are accepted as app setup providers (V1).
- `<pre>`/`<code>`, `<dl>`/`<dt>`/`<dd>` and `<iframe>` are still rejected, now with a pointer to `CodeBlock`, `DescriptionList` and `HtmlPreview`.
- Compound members of object-literal namespaces (`Dropdown.Item`, ...) are recognised.
- Rules 3.2.0: Vite per-importer `@/` alias (V5), loading Inter (D3), toggling `.dark-mode` before first paint (D2), `<Toaster />` / `RouterProvider` setup (V4, V1), library internals vs consumer rules (V6).
- Curated examples and notes for Modal, Table, Dropdown, Tabs, Alert/toast, EmptyState, ButtonGroup and Tags (D1, D4, V13, V15, V17).
