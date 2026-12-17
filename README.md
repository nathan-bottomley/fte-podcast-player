# `<podcast-player>`

`<podcast-player>` is a lightweight, customisable and accessible audio player for use on podcast websites. It consists of a single JavaScript file with no dependencies.

> [!WARNING]
> `<podcast-player>` has not yet reached version 1.0, and so its API may change at any time. A stable version 1.0 will be released before the end of 2026.

## Install

Because `<podcast-player>` is a single file, you can simply download it and include it on your site. Alternatively, you can `npm install` the package in your project, and get your build process to copy `node_modules/fte-podcast-player/podcast-player.js` into your output folder.

```sh
npm install github:nathan-bottomley/fte-podcast-player#semver:^0.8.0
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

In its **full** layout, the player has a play/pause button, skip back and skip forward buttons, the current time and total duration, a seek slider that shows the current position in the audio and allows it to be changed, a mute button, a volume slider, and a playback speed button. Two other layouts exist that hide some of these controls.

> [!NOTE]
> The volume slider will not be visible in environments like iOS that don't allow the volume of a web player to be set.

If `podcast-player.js` doesn't execute for some reason, the browser will still render the contents of the `<podcast-player>` element, including the standard `<audio controls>` element.

The `<audio>` element must already be inside `<podcast-player>` when the player is added to the page. If you create a player in JavaScript, add its `<audio>` before you insert it. A player without one throws an error.

Only one player plays at a time. Starting a player pauses any other player on the page.

> [!IMPORTANT]
> Give the `<audio>` element a `preload` attribute of `none` or `metadata`. Without one, Safari on iPhone ignores a seek made before the audio starts playing: `currentTime` reports the new position, but playback starts from the beginning. This affects the player's seek slider and skip buttons, and any script of your own that sets `currentTime`, such as a transcript that jumps to a line. It's a bug in WebKit, and it happens with a plain `<audio controls>` element too. Use `none` on a page with many players, because `metadata` fetches part of each audio file when the page loads.

## Including metadata in the player

The player can also include episode metadata: the **title** of the episode, the name of the **artist** (usually the name of the podcast) and the podcast **artwork**. All of these are optional.

To show the title, artist and artwork in the player, add them as elements with the attributes `data-player-title`, `data-player-artist` and `data-player-artwork`, in any order:

```html
<podcast-player>
  <p data-player-title>Episode title</p>
  <p data-player-artist>Podcast name</p>
  <img data-player-artwork src="/img/podcast-logo.jpg" alt="" width="96" height="96">
  <audio controls preload="none"><source src="…" type="audio/mpeg"></audio>
</podcast-player>
```

> [!NOTE]
> You should give the `[data-player-artwork]` image an empty `alt` attribute if you specify the title or artist. The title or artist already says what the player is, so a screen reader can afford to skip the image.

## Including metadata on the lock screen or in the notification controls

Any metadata you include in the player will also be visible on the lock screen or in the notification controls. If you don't want to include the metadata in the player, you can supply it as attributes of the `<podcast-player>` itself.

```html
<podcast-player data-player-title="Episode title" data-player-artist="Podcast name" data-player-artwork="/img/podcast-logo.jpg">
  <audio controls preload="none"><source src="…" type="audio/mpeg"></audio>
</podcast-player>
```

## Attributes

The `<podcast-player>` element supports the following attributes:

| Attribute | Meaning |
| --- | --- |
| `duration` | Known duration in seconds, shown until the audio reports its own |
| `playback-rates` | A space-separated list of playback rates cycled through by pressing the speed button (default `0.7 1 1.2 1.5 1.7 2`). Rates below 0.25 or above 4 are ignored, because some browsers mute the audio outside that range |
| `skip-back` | Seconds skipped by the back button (default 10) |
| `skip-forward` | Seconds skipped by the forward button (default 30) |
| `data-player-title` | The title of the episode as shown on the lock screen and in the notification controls |
| `data-player-artist` | The name shown under the title on the lock screen and in the notification controls, usually the name of the podcast |
| `data-player-artwork` | The URL of the image shown on the lock screen and in the notification controls. A relative URL is resolved against the page's address |

All of these attributes are optional. The `data-player-*` attributes are read whenever they're needed, but all other attributes are read only once, when the player connects, and changing them has no effect.

The player also sets two attributes on `<podcast-player>`: `playing` while audio plays and `buffering` while it waits for data. So `podcast-player[playing]` selects a player when its audio is playing, and `podcast-player[buffering]` selects a player that's waiting for data. Setting these attributes has no effect.

## API

- `seekTo(seconds)` is a method that moves the playhead to `seconds`. The display updates straight away.
- `audio` is a read-only property that returns the `<audio>` element inside the player. Use it to call `play()` and `pause()`, to read `currentTime`, to listen for events with `addEventListener()`, and so on.

## Accessibility

The player is designed to be accessible. It uses native `<button>` and `<input type="range">` elements, so that keyboard navigation works, and its controls are labelled for people using screen readers.

- The player has the `group` role, unless you give it a `role` attribute of your own. You can set `aria-label` or `aria-labelledby` on the player yourself. If you don't, the group gets its name from the content of the `[data-player-title]` element or, if there's no such element, the player's `data-player-title` attribute. If neither of those exist, the player's `aria-label` will be `"Audio player"`.
- Buttons announce their state (Play/Pause, mute on/off) and have a default minimum 44px target size.
- The seek slider uses `aria-valuetext` to describe the current position in the audio and the audio's total duration (`"1:23 of 45:00"`).
- The volume slider uses `aria-valuetext` to describe the current volume level (`"75%"`).
- Changing the speed writes `"Speed 1.2×"` to a visually hidden `[data-player-status]` element, which is a live region so that screen readers will announce the change.
- If the audio fails to load, the player shows "Audio failed to load" in a `[data-player-error]` element with `role="alert"`, so that screen readers announce it.
- The skip buttons have labels that include the number of seconds (`"Skip forward 30 seconds"`).
- When a forced colours mode is active (such as a Windows contrast theme), the browser applies system colours, and the player redraws the seek and volume sliders so their tracks and thumbs remain visible.

## Internationalisation

The player's labels and messages, such as "Play", "Skip back 10 seconds" and "Audio failed to load", are in English, and there's currently no way to translate them. If you need the player in another language, please [open an issue](https://github.com/nathan-bottomley/fte-podcast-player/issues). I would be delighted to make the player available in other languages.

## Styling

### Elements

`podcast-player` doesn't use the shadow DOM, so you can style it using ordinary selectors.

Each part of the player has its own `data-player-…` attribute to select it. The first three parts — `[data-player-title]`, `[data-player-artist]` and `[data-player-artwork]` — are elements that you create; the other elements are all created by the player itself.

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
| `[data-player-volume]` | The volume slider, where the browser allows the volume to be set |
| `[data-player-speed]` | The playback speed button |
| `[data-player-status]` | The visually hidden live region that announces speed changes |
| `[data-player-error]` | The message "Audio failed to load", which is empty (and not displayed) unless the audio has failed |

The player's styles are in a cascade layer called `podcast-player`, which is declared after the layers you have on your page. Your unlayered CSS overrides it, so it can style the player using the selectors listed above. If you want your layered CSS to override the player's styles, you can add `podcast-player` to your layer order to specify where it goes.

```css
@layer reset, podcast-player, components;
```

### Width

The player fills the width of its container. In a container whose width is determined by its content, such as a float, an inline-block, a table cell or a `position: fixed` box without a width, the player is 20rem wide. You can change that by setting `inline-size` on `podcast-player`.

### Custom properties

Some aspects of the player `<podcast-player>` are controlled by custom properties. These  can be set on `podcast-player` or any ancestor.

#### Layout

Set `--player-layout` to `full`, `stacked` or `compact` to choose between the player's three available layouts, overriding the default behaviour.

```css
.sidebar podcast-player {
  --player-layout: compact;
}
```

```html
<podcast-player style="--player-layout: compact">
```

- **full:** every control on one row.
- **stacked:** the seek slider drops to its own row and the volume slider is hidden. When a **stacked** player is less than 380px wide, it also hides the total duration.
- **compact:** the play button, the time and the seek slider on one row. The skip, mute, volume and speed controls are hidden.

By default, the player chooses between **full** and **stacked** from its own width: **full** at 540px or wider and **stacked** when narrower. The player never chooses **compact** — you need to specify **compact** yourself.

| Property | Controls |
| --- | --- |
| `--player-layout` | `full`, `stacked` or `compact` (default: stacked below 540px, otherwise full) |

`--player-layout` needs a browser that supports container style queries (Chrome and Edge 111, Safari 18, Firefox 151). In an older browser it's ignored and the player follows the default rule specified above — **full** when it's 540px or wider and **stacked** when narrower.

#### Colour

Set `--player-text-color` and `--player-background-color`, and the rest follow. The accent, track, border and hover colours are all mixed from the text colour unless you set them. In this table, "the sliders" means both the seek slider and the volume slider, which share the same colours.

| Property | Controls |
| --- | --- |
| `--player-text-color` | text and icons |
| `--player-background-color` | background |
| `--player-accent-color` | focus ring, the sliders' thumbs, and the filled part of the sliders unless `--player-track-fill-color` is set (defaults to the text colour) |
| `--player-border-color` | border (default 30% of the text colour, so the player shows up on any background). Set it to `transparent` for no border |
| `--player-hover-background-color` | button hover background (default 10% of the text colour) |
| `--player-track-color` | the unfilled part of the sliders' tracks (default 25% of the text colour) |
| `--player-track-fill-color` | the filled part of the sliders' tracks (defaults to the accent) |
| `--player-track-border-color` | a 1px outline around the sliders' tracks (default transparent) |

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
| `--player-thumb-size` | seek and volume thumb diameter (default 0.625rem) |
| `--player-skip-number-scale` | multiplier for the numbers on the skip icons (default 1). Use it if your font's digits run large or small. Stay between about 0.8 and 1.2: any larger and the digits start to meet the arrow's tail |

#### Spacing

There are three spacing sizes. The first is the space between the edge of the player and its content, and the second is the space between things inside it. The third is the small space between the title and the artist.

| Property | Controls |
| --- | --- |
| `--player-padding` | the space between the edge of the player and its content, the same on every side: around the title and artist, the image, the error message, and beside the seek slider, so their left edges line up (default 0.5rem) |
| `--player-gap` | the space between things inside the player: between the image and the text, and on either side of the time and the seek and volume sliders (default 0.5rem) |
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

If you use a `[data-player-artwork]` image, give it `width` and `height` attributes too, so that the player doesn't grow when the image loads.

## Browser support

The player works in Chrome and Edge 111, Safari 17 and Firefox 121 or later. Choosing a layout with `--player-layout` needs a newer browser (see [Layout](#layout)).

In an older browser, the player may work with some styling missing or, if the script can't run at all, the browser shows its own `<audio controls>` player instead.

## Licence

`fte-podcast-player` is released under the [ISC licence](LICENSE), a short permissive licence much like MIT. You can use, copy, modify and distribute it, including in commercial projects, as long as the copyright notice and licence text stay with it.

The play, pause, volume and muted icon paths are from Font Awesome Free 7.3.1 (CC BY 4.0), used unmodified. The licence notice is kept in `podcast-player.js` and must survive minification.
