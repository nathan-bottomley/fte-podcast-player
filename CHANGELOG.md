# Changelog

From version 1.0, `<podcast-player>` follows [semantic versioning](https://semver.org): breaking changes come only in a new major version. Before 1.0, any minor release could contain breaking changes.

## 1.0.0 (2026-12-28)

The first stable release. The player is unchanged from 0.9.0.

## 0.9.0 (2026-12-24)

### Changed

- The `duration` attribute now accepts the `MM:SS` and `H:MM:SS` forms used in podcast feeds (`itunes:duration`) as well as a number of seconds. Before, `duration="1:10:07"` was read as 1 second.

## 0.8.1 (2026-12-22)

### Fixed

- When a player takes its accessible name from its `data-player-title` attribute, changing that attribute now updates the name. It used to keep the name it had when it was added to the page.

## 0.8.0 (2026-12-12)

### Added

- Only one player plays at a time: starting a player pauses any other player on the page.

### Changed

- **Breaking:** a player without an `<audio>` element now throws an error when it's added to the page. It used to do nothing. If you create players in JavaScript, add the `<audio>` before you insert the player.
- **Breaking:** the player no longer zeroes the block margins of its parts with a rule outside its cascade layer, so all of its styles are now in the `podcast-player` layer. If your site has a page-wide spacing rule such as `* + * { margin-block-start: 1rem }`, reset the margins inside the player yourself, for example with `podcast-player * { margin-block-start: 0 }`.
- The player's `group` role is now a default, set through `ElementInternals`, so the player no longer has a `role` attribute. A `role` attribute of your own is now kept. It used to be overwritten.
- `playback-rates` ignores rates below 0.25 or above 4. Some browsers mute the audio outside that range, and some throw an error.

### Fixed

- In a container that takes its width from its content, such as a float, an inline-block, a table cell or a `position: fixed` box, the player is now 20rem wide. It used to shrink to nothing.

## 0.7.0 (2026-12-08)

### Added

- A `--player-layout` custom property chooses the player's layout: `full`, `stacked` or `compact`. Without it, the player is stacked below 540px and full above, as before. It needs a browser that supports container style queries for custom properties (Chrome and Edge 111, Safari 18, Firefox 151). In an older browser the player chooses its own layout.

### Changed

- **Breaking:** the `compact` attribute is replaced by `--player-layout: compact`. Set the property in CSS, or in HTML with `style="--player-layout: compact"`, in place of the attribute.

## 0.6.0 (2026-12-07)

### Added

- A `compact` attribute shows the play button, the time and the seek slider on one row, and hides the skip, mute, volume and speed controls. The duration stays visible at every width. It's for tight spaces such as a sidebar.

## 0.5.2 (2026-12-05)

### Fixed

- A page-wide spacing rule, such as `* + * { margin-block-start: 1rem }`, no longer adds space above the player's title, image and controls. The player now zeroes the block margins of its children, outside its cascade layer so that it beats your unlayered CSS. A more specific rule of your own still overrides it.

## 0.5.1 (2026-12-04)

### Fixed

- The player's width now includes its border, so it no longer overflows its container by 2px on a site without a `box-sizing: border-box` reset.
- The player's styles for buttons, icons and the focus ring now apply only to its controls. They no longer reach a button or an SVG inside your title or artist.
- In a right-to-left page, the controls stay left to right, because playback controls follow the direction of time, not of reading. The header with an image mirrors as it should.
- A title or artist wrapped in another element now moves into the header row beside the image. It was left below the header.

## 0.5.0 (2026-12-03)

### Changed

- **Breaking:** the `artist` and `artwork` attributes are replaced by `data-player-artist` and `data-player-artwork`, so that a piece of metadata has the same name whether it's an element inside the player (shown) or an attribute on the player (not shown). Rename them on your players. The element still wins if you supply both.
- **Breaking:** the `remember-speed` attribute is removed, and the player no longer saves the playback speed. Every player starts at normal speed. Delete the attribute from your players. The old `podcast-player-speed` entry is left in listeners' browsers and nothing reads it.
- The player's media session title and accessible name can now come from a `data-player-title` attribute on `<podcast-player>`, for when you don't want to show a title element. The `[data-player-title]` element still wins, and `aria-label` still overrides the name.

### Fixed

- In forced-colours modes, the fill of the seek and volume sliders now shows in Chrome. Chrome was flattening the track's gradient, so the fill looked the same as the rest of the track.

## 0.4.0 (2026-12-02)

### Changed

- **Breaking:** `--player-padding-inline` and `--player-padding-block` are replaced by two properties. `--player-padding` is the space between the edge of the player and its content, the same on every side. `--player-gap` is the space between things inside it. A third, `--player-text-gap`, is the space between the title and the artist, and no longer depends on the other two. Sites that set the old properties should set `--player-padding` to the old inline value.
- **Breaking:** the text is sized from the font size of `<podcast-player>` itself (default 0.875rem). `--player-title-font-size`, `--player-controls-font-size` and `--player-artist-font-size` are removed. To resize all the text, set `font-size` on `podcast-player`. To resize one part, style it directly.
- **Breaking:** `--player-artist-color`, `--player-artwork-size` and `--player-artwork-radius` are removed, because each changes one element that you can style directly with its hook. The image is 3.5rem square by default, and the player makes room for any size you give it.
- The README now says that you can style each part directly with its hook, and when to use a custom property instead.
- The default accent, track, border and hover colours are now mixed from the text colour, `--player-text-color`, instead of from the system colours. The accent is now the text colour, where it was the system accent colour. Setting the text and background colours alone gives a matching player.

### Fixed

- A site's `button { font: inherit }` reset no longer overrides the font size of the speed button. The buttons now inherit the player's font size, so sites no longer need their own `[data-player-speed]` rule.
- The image in the header now has the same space on every side. It had the block padding above and below it and the inline padding beside it, so it sat closer to the top than to the left.

## 0.3.0 (2026-11-29)

### Added

- A `[data-player-artwork]` image and a `[data-player-artist]` element. If you add them, the player shows the image at the left, beside the title, and the artist below the title in smaller, lighter text. The media session uses them too, ahead of the `artist` and `artwork` attributes, which still work for metadata that isn't shown in the player. When there's an image, the player wraps it and the title and artist in a `[data-player-header]` row, so the title and artist move in the DOM.
- The `--player-artist-font-size`, `--player-artist-color`, `--player-artwork-size` and `--player-artwork-radius` custom properties.

## 0.2.4 (2026-11-28)

### Fixed

- A player inserted into the page after it had loaded (with `innerHTML`, say) could show "Audio failed to load" while the browser was still choosing a source, and with `preload="none"` the message never cleared. The player now waits a moment before checking.
- Pressing play on audio that has failed to load, or that the browser's autoplay rules block, no longer leaves an unhandled promise rejection in the console.

## 0.2.3 (2026-11-28)

### Added

- The `artist` and `artwork` attributes. The media session shows them, with the title, in the lock-screen and notification controls. The artist is usually the name of the podcast.
- The `remember-speed` attribute. It saves the playback speed in `localStorage`, and applies it to every player on the site that has the attribute.
- A `[data-player-error]` element that shows "Audio failed to load" when every source fails. It has `role="alert"`, so screen readers announce it, and it's empty and not displayed otherwise.
- The `--player-track-border-color` custom property, a 1px outline around the seek and volume slider tracks (default transparent).

### Changed

- The media session title now falls back to the `aria-label` you set on the player when there's no `[data-player-title]` element.
- The player now builds if a classic (non-module) script loads it, instead of silently doing nothing.
- The README explains how to reserve space for the player so the page doesn't shift when the script runs.

## 0.2.2 (2026-11-26)

### Changed

- The narrow layout, where the seek slider drops to its own row and the volume slider is hidden, now depends on the width of the player, not the width of the window. It starts when the player is narrower than 540px (it was 500px of window width), so the seek slider is never squeezed to almost nothing. The player is now a query container (`container-type: inline-size`).
- In the narrow layout, the seek slider's side margins now line up its ends with the icons in the row above.
- The duration is hidden when the player is narrower than 380px, again measured on the player and not the window.

## 0.2.1 (2026-11-22)

### Changed

- The playback speed is now written with a multiplication sign (`1.2×`) instead of the letter x, in the speed button, its `aria-label` and the status announcement.

## 0.2.0 (2026-11-22)

### Breaking

- The `data-part` attributes were renamed to `data-player-…`. For example, `[data-part="seek"]` is now `[data-player-seek]`. All twelve parts changed, so update any CSS that selects them. See the Styling section of the README for the full list.

### Changed

- If you set `aria-label` or `aria-labelledby` on `<podcast-player>`, the player now leaves it alone. Before, a `[data-player-title]` element would override your `aria-label`.
- The README was rewritten and now documents the API, the accessibility features, the Media Session support and the `data-player-…` attributes.

## 0.1.0 (2026-11-22)

First release as a standalone package. The player was previously part of the 500 Year Diary website.
