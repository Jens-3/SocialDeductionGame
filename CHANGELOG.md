# Changelog

This changelog records notable changes to Social Deduction Game for users and
developers.
New entries are collected under "Unreleased" in the "Added", "Changed", and
"Fixed" categories. On release, these entries move to a section with the
version number and release date (YYYY-MM-DD).
The latest version appears first; empty categories are omitted.

The format is based on [Keep a Changelog](https://keepachangelog.com)
and this project follows [Semantic Versioning](https://semver.org).

## [1.1.0] - 2026-11-28

### Added

- An installable progressive web app (PWA) for smartphone and desktop browsers.
  The app works offline after the initial download and caching. Games, templates
  and rule sets are stored locally in the browser and can be exported as JSON.
- An emoji picker in the role editor with live previews and support for German
  and English search terms. Its controls are localized, with English as a
  fallback. The picker follows the selected light or dark theme, and its emoji
  data is available offline.
- A German and English in-app tutorial accessible from the game menu.
- A GitHub Pages site with instructions for installing the PWA on iPhone, Android and desktop.
- Configurable target counts for status definitions, kills and resurrections.
  The scenario editor accepts whole numbers from 0 to 99, with a default of 1.
  The night list shows the corresponding number of target selectors and lets
  you apply an ability to up to that many different players. A count of 0
  disables execution. Results are shown for each selected player.
- Optional ambient day and night music, sounds for phase transitions and a soft,
  low-pitched click for buttons throughout the app. **Settings** has separate
  switches and volume controls for music and sound effects. Both are off by
  default, with volume set to 50%. The app synthesizes the sounds without
  bundled audio files and pauses playback in the background. Gentle harmonics
  help make the click audible on small speakers.
- A brief, silent fireworks effect celebrates reaching game day 365 without
  affecting gameplay or blocking controls. With reduced motion enabled, the app
  shows a static symbol. Loading a game saved on day 365 skips the celebration.
- The `pnpm run emoji:build` command regenerates the local emoji data and keeps
  the locale list formatted for Biome.
- The Android keyboard test script can record emulator audio during TalkBack
  tests in the native app and installed PWA. It saves one WAV clip per input and
  logs the expected announcement alongside the focused DOM element.
- Regression tests for GUI editing, saving, cancellation and navigation, as well
  as target counts and import/export defaults, bilingual emoji search, version
  consistency and emoji data license notices.

### Changed

- Importing rule sets, saved games, templates or library backups initializes
  missing target counts to 1. Explicit values, including 0, are preserved, and
  subsequent exports include the initialized counts. Imports and exports reject
  target counts outside the whole-number range from 0 to 99.
- Loading a saved game uses less memory. The app releases the cached JSON text
  after a successful load or when you leave the **Load Game** screen. The loaded
  game remains available.
- License views load when opened, reducing the initial JavaScript bundle size.
  They remain available offline.
- Regional interface translations are smaller because they store only wording
  that differs from the base language. The wording shown in the app stays the
  same. Localization checks reject redundant overrides, and applying emoji
  translations removes them automatically.
- The scenario library, game screen and application shell use smaller components
  and hooks and retain their existing behavior.

### Fixed

- Night list checkboxes can be toggled with Enter while they have keyboard
  focus. Holding Enter toggles them once.
- When you open **New Game**, **Load Game**, **Manage Scenarios** or
  **Settings** from the main menu, keyboard focus moves into the new view.
  When you continue a game, focus moves to the game screen. Returning to the
  main menu restores focus to the button you used. Focus also moves into game
  setup and game or scenario subviews, then returns to the control you used
  when you go back.
- The app generates game and player names in the interface language selected
  when you create the game. Those names stay the same if you change the
  interface language later. Games created from templates keep the names shown
  at creation, and the source templates keep their multilingual names.
- When you assign roles randomly by team, a warning appears next to any team
  that has selected players and no roles.
- Clearing the entire game log requires confirmation. **Cancel** and Android's
  **Back** button dismiss the prompt and keep the entries.
- Screen readers announce a short update when the game phase changes.
- Buttons let you rotate the seating circle and pan the zoomed view. The phase
  display and zoom controls sit above the circle to keep the seats clear at
  large text sizes.
- Screen readers announce changes to the seating circle's zoom level. They skip
  the zoom announcement when you return from the game menu at the same zoom
  level. The zoomed view follows keyboard focus, and seat buttons expose player
  names and status information. Selecting a seat triggers a short confirmation.
- A labeled button separate from the game phase display opens the player
  overview, which shows full names.
- The full-screen role reveal focuses each player's concealed card,
  announces the role when revealed, and restores focus when closed. The
  roles-to-show preview focuses its close button and announces the preview
  text and selected roles.
- Opening a night action moves focus to its first field. When the action
  completes, the form displays the result and screen readers announce it.
  The focused **Execute** button becomes **Back** and scrolls into view if needed.
  Leaving the form returns focus to the acting player's role button.
- The full-screen icon in game details fits inside its button.
- Improved translations across many languages, especially how team and role
  labels change with the count. This includes singular, plural and other forms
  specific to each language. Some wording is still under review.
- The scenario editor shows a localized label for the team order field.
- In scenario detail forms, checkboxes align vertically with their labels and
  action button labels wrap within the available width. The close icon stays
  centered across browser and Android fonts, and its button stays circular.
- On narrow screens, the scenario header shortens long names with an ellipsis
  to make room for localized export actions. When sharing is available, it
  appears below the export action. A browser tooltip shows the full name.
- Rename and duplicate forms put focus on the name field, and delete
  confirmations put focus on **Cancel**. Closing a form restores focus to the
  action that opened it. After a saved item is renamed, focus moves to that
  item. After deletion, focus moves to the list heading. Applying an object
  edit keeps focus on **Apply**, and closing the editor returns focus to the
  edited item.
- In **Settings**, the language selector arrow stays vertically centered across
  fonts. Selectors and volume sliders move below their labels when larger text
  or a narrow screen leaves too little room.
- Form fields have higher-contrast borders and a visible keyboard focus outline
  in both themes.
- After you save and exit a game, the app confirms the save in the main menu
  and moves focus to **Continue game** if focus is still at the menu entry. Loading
  a saved game moves focus to the game screen and makes the restored phase
  available to screen readers.
- The app confirms the download request when the browser handles saving a rule
  set, template, saved game or library backup.
- When an export or share dialog closes on Android, TalkBack resumes at the
  focused card action or at the action that was cancelled. After a successful
  rule set, template or saved-game export, TalkBack announces the **More actions**
  button and confirms the export when focus returns to the button. For a
  successful saved-game export, TalkBack also announces the game name.
- When importing a saved game or scenario or restoring a library backup,
  keyboard navigation skips hidden file fields. The visible buttons still open
  the file picker, and screen readers confirm successful imports and restores.
  Closing the restore dialog no longer triggers an unrelated volume announcement.
- Cancelling a save leaves the existing file intact. Exports, shares, imports,
  backup restores and interrupted saves return the same cancellation result.
  The app confirms only successful operations.
- Both privacy pages wrap long text on narrow screens, identify their main
  content, and specify the language of the link to the other version.
- The installation site's skip link moves focus to the instructions heading.
  The German installation page fits narrow screens even with increased text
  spacing.
- Updated and selectively overrode transitive development dependencies to
  address known vulnerabilities.

## [1.0.1] - 2026-10-01

### Changed
- Updated dependencies and development tooling.

### Fixed
- Improved F-Droid compatibility by disabling embedded dependency metadata in release builds.

## [1.0.0] - 2026-09-27

### Added

- Open-source licenses in Settings now offer an expandable HTML overview
  alongside the text view. Both views are available offline.

### Changed

- Localization updated.
- Layout updated.

### Fixed

- Rule set cards now display the current team and role counts immediately
  after saving.
- When saving a game as a template, the suggested name now uses the current
  interface language for the "Template" suffix. The game name is preserved.
- Unchanged detail fields no longer trigger another unsaved-changes warning
  after saving. Saving also includes pending edits in open detail fields.

## [0.9.0] - 2026-09-04

### Added

- Fully offline game-master assistance
- Rule sets and role and team assignment
- Seating circle, role display, and night list
- Localized and accessible interface

[1.1.0]: https://github.com/Jens-3/SocialDeductionGame/releases/tag/v1.1.0
[1.0.1]: https://github.com/Jens-3/SocialDeductionGame/releases/tag/v1.0.1
[1.0.0]: https://github.com/Jens-3/SocialDeductionGame/releases/tag/v1.0.0
[0.9.0]: https://github.com/Jens-3/SocialDeductionGame/releases/tag/v0.9.0
