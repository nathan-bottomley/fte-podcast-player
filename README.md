# `<podcast-player>`

`<podcast-player>` is a lightweight, customisable and accessible audio player for use on podcast websites. It consists of a single JavaScript file with no dependencies.

> [!WARNING]
> `<podcast-player>` has not yet reached version 1.0, and so its API may change at any time. A stable version 1.0 will be released before the end of 2026.

## Install

Because `<podcast-player>` is a single file, you can simply download it and include it on your site. Alternatively, you can `npm install` the package in your project, and get your build process to copy `node_modules/fte-podcast-player/podcast-player.js` into your output folder.

```sh
npm install github:nathan-bottomley/fte-podcast-player#semver:^0.7.0
```

You should make sure that `podcast-player.js` is loaded as an ES module.

```html
<script type="module" src="/js/podcast-player.js"></script>
```

## The `<podcast-player>` custom element

`<podcast-player>` is a custom element which wraps an `<audio controls>` element and creates a customisable UI that can be used to control the audio.

```html
<podcast-player>
  <audio controls preload="none"><source src="…" type="audio/mpeg"></audio>
</podcast-player>
```

Normally, the player has a play/pause button, skip back and skip forward buttons, a seek slider with the current time and duration, a mute button, a volume slider, and a playback speed button. (Two other layouts exist that hide some of these controls.)

> [!NOTE]
> The volume slider will not be visible in environments like  iOS that don't allow the volume of a web player to be set.

If `podcast-player.js` doesn't execute for some reason, the browser will still render the contents of the `<podcast-player>` element, including the standard `<audio controls>` element.

## Including metadata in the player

The player can also include episode metadata: the **title** of the episode, the name of the **artist** (usually the name of the podcast) and the podcast **artwork**. All of these are optional.

To show the title, artist and artwork in the player, add them as elements with the attributes `data-player-title`, `data-player-artist` and `data-player-artwork`, in any order:

```html
<podcast-player>
  <p data-player-title>Episode title</p>
  <p data-player-artist>Podcast name</p>
  <img data-player-artwork src="/img/podcast-logo.jpg" alt="" width="96" height="96">
  <audio controls><source src="…" type="audio/mpeg"></audio>
</podcast-player>
```

> [!NOTE]
> You should give the `[data-player-artwork]` image an empty `alt` attribute if you specify the title or artist. The title or artist already says what the player is, so a screen reader can afford to skip the image.

## Including metadata on the lock screen or in the notification controls

Any metadata you include in the player will also be visible on the lock screen or in the notification controls. If you don't want to include the metadata in the player, you can supply it as attributes of the `<podcast-player>` itself.

```html
<podcast-player data-player-title="Episode title" data-player-artist="Podcast name" data-player-artwork="/img/podcast-logo.jpg">
  <audio controls><source src="…" type="audio/mpeg"></audio>
</podcast-player>
```

## Attributes

The `<podcast-player>` element supports the following attributes:

| Attribute | Meaning |
| --- | --- |
| `duration` | Known duration in seconds, shown until the audio reports its own |
| `playback-rates` | A space-separated list of playback rates cycled through by pressing the speed button (default `0.7 1 1.2 1.5 1.7 2`) |
| `skip-back` | Seconds skipped by the back button (default 10) |
| `skip-forward` | Seconds skipped by the forward button (default 30) |
| `data-player-title` | The title of the episode as shown on the lock screen and in the notification controls |
| `data-player-artist` | The name shown under the title on the lock screen and in the notification controls, usually the name of the podcast |
| `data-player-artwork` | The URL of the image shown on the lock screen and in the notification controls. A relative URL is resolved against the page's address |

All of these attributes are optional. The `data-player-*` attributes are read whenever they're needed, but all other attributes are read only once, when the player connects, and changing them has no effect.

The player also sets two attributes on `<podcast-player>`: `playing` while audio plays and `buffering` while it waits for data. So `podcast-player[playing]` selects a player when its audio is playing, and `podcast-player[buffering]` selects a player that's waiting for data. Setting these attributes has no effect.

## API

- `seekTo(seconds)` is a method that moves the playhead to `seconds`, limited to the length of the audio. The display updates straight away.
- `audio` is a read-only property that returns the `<audio>` element inside the player. Use it to call `play()` and `pause()`, to read `currentTime`, to listen for events with `addEventListener()`, and so on.

## Accessibility

The player is designed to be accessible. It uses native `<button>` and `<input type="range">` elements, so that keyboard navigation works, and its controls are labelled for people using screen readers.

- The player has `role="group"`. You can set `aria-label` or `aria-labelledby` on the player yourself. If you don't, the group gets its name from the content of the `[data-player-title]` element or, if there's no such element, the player's `data-player-title` attribute. If neither of those exist, the player's `aria-label` will be `"Audio player"`.
- Buttons announce their state (Play/Pause, mute on/off) and have a default minimum 44px target size.
- The seek slider uses `aria-valuetext` to describe the current position in the audio and the audio's total duration (`"1:23 of 45:00"`).
- The volume slider uses `aria-valuetext` to describe the current volume level (`"75%"`).
- Changing the speed writes `"Speed 1.2×"` to a visually hidden `[data-player-status]` element, which is a live region so that screen readers will announce the change.
- If the audio fails to load, the player shows "Audio failed to load" in a `[data-player-error]` element with `role="alert"`, so that screen readers announce it.
- The skip buttons have labels that include the number of seconds (`"Skip forward 30 seconds"`).
- When a forced colours mode is active (such as a Windows contrast theme), the browser applies system colours, and the player redraws the seek and volume sliders so their tracks and thumbs remain visible.

## Styling

### Elements

`podcast-player` doesn't use the shadow DOM, so you can style it using ordinary selectors.

Each part of the player has its own `data-player-…` attribute to select it:

| Selector | Element |
| --- | --- |
| `[data-player-title]` | The episode title, if you've added one |
| `[data-player-artist]` | The artist, if you've added one |
| `[data-player-artwork]` | The image, if you've added one |
| `[data-player-header]` | The row that holds the image and the text, added only when there's an image |
| `[data-player-text]` | Wraps the title and artist in that row |
| `[data-player-controls]` | The row that holds all the controls |
| `[data-player-back]` | The skip back button |
| `[data-player-play]` | The play/pause button |
| `[data-player-forward]` | The skip forward button |
| `[data-player-time]` | Wraps the current time and the duration |
| `[data-player-current]` | The current time |
| `[data-player-duration]` | The duration, with its leading slash |
| `[data-player-seek]` | The seek slider |
| `[data-player-mute]` | The mute button |
| `[data-player-volume]` | The volume slider |
| `[data-player-speed]` | The playback speed button |
| `[data-player-status]` | The visually hidden live region that announces speed changes |
| `[data-player-error]` | The message "Audio failed to load", which is empty (and not displayed) unless the audio has failed |

The player injects a small stylesheet, once, as the last element in `<head>`, in its own cascade layer. The layer is therefore declared after the site's own layers, so it beats a site's resets (for `button` and `svg`, say) that are in a layer, but loses to any of the site's unlayered CSS, including an unlayered reset.

The one exception is a rule outside the layer, `podcast-player * { margin-block: 0 }`. It stops a page-wide spacing rule, such as `* + * { margin-block-start: 1rem }`, from pushing the player's parts around. Its specificity is low, so a more specific selector of your own overrides it.

You can also style any part directly, with the hooks above, for example `[data-player-speed] { … }`. Your own unlayered CSS beats the player's, so no `!important` is needed.

### Custom properties

`<podcast-player>` also uses some custom properties to help you style parts of the player that might be difficult to select. These custom properties can be set on `podcast-player` or any ancestor.

#### Layout

The player has three layouts:

- **full:** every control on one row.
- **stacked:** the seek slider drops to its own row and the volume slider is hidden.
- **compact:** the play button, the time and the seek slider on one row. The skip, mute, volume and speed controls are hidden.

By default, the player chooses between **full** and **stacked** from its own width: **full** at 540px or wider and **stacked** when narrower. The player never chooses **compact** — you need to specify **compact** yourself.

To choose a layout yourself, set `--player-layout` to `full`, `stacked` or `compact`:

```css
.sidebar podcast-player {
  --player-layout: compact;
}
```

```html
<podcast-player style="--player-layout: compact">
```

| Property | Controls |
| --- | --- |
| `--player-layout` | `full`, `stacked` or `compact` (default: stacked below 540px, otherwise full) |

`--player-layout` needs a browser that supports container style queries (Chrome and Edge 111, Safari 18, Firefox 151). In an older browser it's ignored and the player follows the default rule specified above — **full** when wider than 540px, **stacked** when narrower.

#### Colour

Set `--player-text-color` and `--player-background-color`, and the rest follow. The accent, track, border and hover colours are all mixed from the text colour unless you set them.

| Property | Controls |
| --- | --- |
| `--player-text-color` | text and icons |
| `--player-background-color` | background |
| `--player-accent-color` | focus ring, seek thumb, and the filled part of the seek slider unless `--player-track-fill-color` is set (defaults to the text colour) |
| `--player-border-color` | border (default 30% of the text colour, so the player shows up on any background). Set it to `transparent` for no border |
| `--player-hover-background-color` | button hover background (default 10% of the text colour) |
| `--player-track-color` | seek and volume slider grooves, the unfilled part (default 25% of the text colour) |
| `--player-track-fill-color` | filled part of the seek and volume sliders (defaults to the accent) |
| `--player-track-border-color` | a 1px outline around the seek and volume slider tracks (default transparent) |

#### Type

The size of the text is the font size of `<podcast-player>` itself (default 0.875rem). The title, the time and the speed button all use that size, and the artist is a little smaller. To change it, set `font-size` on `podcast-player`.

| Property | Controls |
| --- | --- |
| `--player-font-family` | font (default the page's font) |

#### Size and shape

| Property | Controls |
| --- | --- |
| `--player-radius` | corner radius of the player and the buttons, and half of it for the image (default 0.5rem) |
| `--player-icon-size` | icon size (default 1.25rem) |
| `--player-touch-size` | minimum button size (default 44px) |
| `--player-track-height` | seek and volume track thickness (default 0.25rem) |
| `--player-thumb-size` | seek thumb diameter (default 0.625rem) |
| `--player-skip-number-scale` | multiplier for the numbers on the skip icons (default 1). Use it if your font's digits run large or small. Stay between about 0.8 and 1.2: any larger and the digits start to meet the arrow's tail |

#### Spacing

There are three spacing sizes. The first is the space between the edge of the player and its content, and the second is the space between things inside it. The third is the small space between the title and the artist.

| Property | Controls |
| --- | --- |
| `--player-padding` | the space between the edge of the player and its content, the same on every side: around the title and artist, the image, the error message, and beside the seek slider, so their left edges line up (default 0.5rem) |
| `--player-gap` | the space between things inside the player: between the image and the text, and on either side of the time and the sliders (default 0.5rem) |
| `--player-text-gap` | the space between the title and the artist (default 0.35em, which is relative to the size of the artist text, so use `rem` or `px` for a fixed size) |

## Avoiding a layout shift

Until the script has run, the browser shows its own audio player, and the page below it can shift when the custom player replaces it. If you see that, reserve the space with a rule in your own CSS:

```css
podcast-player:not(:defined) {
  display: block;
  min-block-size: 5.2rem; /* the height of your built player */
}
```

With the default styling and only a title, the built player is about 5.2rem tall on a wide screen and about 7rem on a narrow one, where the seek slider moves to its own row. An image, an artist, or your own padding and font size change that. Measure your player in the browser's inspector, and use a media query if the two heights differ much.

If you use a `[data-player-artwork]` image, give it `width` and `height` attributes too, so the player doesn't grow when the image loads.

## Licence

`fte-podcast-player` is released under the [ISC licence](LICENSE), a short permissive licence much like MIT. You can use, copy, modify and distribute it, including in commercial projects, as long as the copyright notice and licence text stay with it.

The icons are Font Awesome Free (CC BY 4.0), used unmodified. The licence notice is kept in `podcast-player.js` and must survive minification.
