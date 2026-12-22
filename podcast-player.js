/* global HTMLElement, customElements, Audio, MediaMetadata */

/*!
 * The play, pause, volume and muted icon paths used here are from
 * Font Awesome Free 7.3.1 - https://fontawesome.com
 * License - https://fontawesome.com/license/free (Icons: CC BY 4.0)
 * Copyright 2026 Fonticons, Inc. Used unmodified.
*/

/* Icons */

const icons = {
  play: { width: 448, path: 'M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z' },
  pause: { width: 384, path: 'M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z' },
  volume: { width: 640, path: 'M533.6 32.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C557.5 113.8 592 180.8 592 256s-34.5 142.2-88.7 186.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C598.5 426.7 640 346.2 640 256S598.5 85.2 533.6 32.5zM473.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C475.3 170.7 496 210.9 496 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C393.1 227.6 400 241 400 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C434.1 312.9 448 286.1 448 256s-13.9-56.9-35.4-74.5zM80 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L128 160 80 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48z' },
  muted: { width: 576, path: 'M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z' }
}

// The arrow is drawn pointing back; the forward icon mirrors it
const skipArrow = '<g transform="translate(20 -4)"><path d="M256 147A145 145 0 0 1 339 411" fill="none" stroke="currentColor" stroke-width="40"/><path d="M256 87L166 147L256 207z" stroke="currentColor" stroke-width="16" stroke-linejoin="round"/></g>'
const skipIcons = {
  back: { arrow: skipArrow, numberAt: [72, 436], numberAnchor: 'start' },
  forward: { arrow: `<g transform="matrix(-1 0 0 1 512 0)">${skipArrow}</g>`, numberAt: [440, 436], numberAnchor: 'end' }
}

function wrapInSvg (width, content) {
  return `<svg viewBox="0 0 ${width} 512" aria-hidden="true" focusable="false" fill="currentColor">${content}</svg>`
}

function renderIcon (name) {
  const { width, path } = icons[name]
  return wrapInSvg(width, `<path d="${path}"/>`)
}

function renderSkipIcon (direction, seconds) {
  const { arrow, numberAt, numberAnchor } = skipIcons[direction]
  const [x, y] = numberAt
  const fontSize = String(seconds).length > 2 ? 150 : 220 // three digits need to be smaller to fit
  const number = `<text x="${x}" y="${y}" text-anchor="${numberAnchor}" font-weight="700" style="font-size: calc(${fontSize}px * var(--_skip-number-scale))">${seconds}</text>`
  return wrapInSvg(512, arrow + number)
}

/* Helpers */

function formatDuration (seconds) {
  const wholeSeconds = Math.floor(Number.isFinite(seconds) ? Math.max(0, seconds) : 0)
  const hours = Math.floor(wholeSeconds / 3600)
  const minutes = Math.floor((wholeSeconds % 3600) / 60)
  const remainingSeconds = String(wholeSeconds % 60).padStart(2, '0')
  if (hours) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${remainingSeconds}`
  }
  return `${minutes}:${remainingSeconds}`
}

function parseSeconds (value, fallback) {
  const seconds = parseFloat(value)
  return seconds > 0 ? seconds : fallback
}

function parsePlaybackRates (value, fallback) {
  const playbackRates = (value ?? '')
    .split(/\s+/)
    .map(Number)
    .filter(rate => rate >= 0.25 && rate <= 4) // Firefox mutes the audio outside this range
    .sort((a, b) => a - b)

  return playbackRates.length > 0 ? playbackRates : fallback
}

const volumeProbe = new Audio()
volumeProbe.volume = 0.5
const volumeIsSettable = volumeProbe.volume === 0.5

/* Custom element */

class PodcastPlayer extends HTMLElement {
  static #generatedIdCount = 0
  static #currentPlayer // the player that last started playing
  static observedAttributes = ['data-player-title']

  #internals = this.attachInternals()
  #built = false
  #audio
  #parts = {} // the controls, keyed by name
  #scrubbing = false // the user is dragging the seek slider
  #skipBack = 10 // "what did they just say?"
  #skipForward = 30 // "skip this ad"
  #authorLabel // the aria-label the author supplied, if any
  #labelledFromAttribute = false // the player set aria-label from data-player-title
  #playbackRates = [0.7, 1, 1.2, 1.5, 1.7, 2]

  // The audio's own duration once it knows it, and the duration attribute until then
  get #duration () {
    const fromAudio = this.#audio.duration
    return Number.isFinite(fromAudio) ? fromAudio : parseSeconds(this.getAttribute('duration'), 0)
  }

  /* Setting up */

  connectedCallback () {
    if (this.#built) return

    // A classic script can run before this element's children have been parsed
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.connectedCallback(), { once: true })
      return
    }

    this.#audio = this.querySelector('audio')
    if (!this.#audio) throw new Error('<podcast-player> needs an <audio> element inside it')

    this.#audio.controls = false
    this.#skipBack = parseSeconds(this.getAttribute('skip-back'), this.#skipBack)
    this.#skipForward = parseSeconds(this.getAttribute('skip-forward'), this.#skipForward)
    this.#playbackRates = parsePlaybackRates(this.getAttribute('playback-rates'), this.#playbackRates)

    this.#authorLabel = this.getAttribute('aria-label')
    this.#internals.role = 'group' // a default: a role attribute of the author's own wins
    this.#buildHeader()
    this.#labelGroup()
    this.#renderControls()
    this.#setUpPlayback()
    this.#setUpErrorMessage()
    this.#setUpPosition()
    this.#setUpVolume()
    this.#setUpSpeed()
    this.#setUpMediaSession()
    this.#built = true
  }

  // Keep a label the player made from data-player-title up to date
  attributeChangedCallback (name, oldValue, newValue) {
    if (this.#labelledFromAttribute) this.setAttribute('aria-label', newValue || 'Audio player')
  }

  // With an image, put it and the title and artist in a row, whatever order they were written in
  #buildHeader () {
    const artwork = this.querySelector('[data-player-artwork]')
    if (!artwork) return

    // Each part may sit inside a wrapper of the site's making, such as a <picture>,
    // so move the player's child that contains it
    const childContaining = element => [...this.children].find(child => child.contains(element))
    const image = childContaining(artwork)
    const textParts = ['[data-player-title]', '[data-player-artist]']
      .map(selector => this.querySelector(selector))
      .filter(Boolean)
      .map(childContaining)
      .filter(child => child !== image)

    const header = document.createElement('div')
    header.dataset.playerHeader = ''
    const text = document.createElement('div')
    text.dataset.playerText = ''
    text.append(...new Set(textParts)) // a wrapper holding both is moved once

    image.before(header)
    header.append(image, text)
  }

  #labelGroup () {
    if (this.hasAttribute('aria-label') || this.hasAttribute('aria-labelledby')) return

    const title = this.querySelector('[data-player-title]')
    if (title?.id) {
      this.setAttribute('aria-labelledby', title.id)
    } else if (title) {
      title.id = `podcast-player-title-${++PodcastPlayer.#generatedIdCount}`
      this.setAttribute('aria-labelledby', title.id)
    } else {
      this.setAttribute('aria-label', this.dataset.playerTitle || 'Audio player') // a group needs a name
      this.#labelledFromAttribute = true
    }
  }

  #renderControls () {
    const controls = document.createElement('div')
    controls.dataset.playerControls = ''
    controls.innerHTML = `
      <button type="button" data-player-back aria-label="Skip back ${this.#skipBack} seconds">${renderSkipIcon('back', this.#skipBack)}</button>
      <button type="button" data-player-play aria-label="Play">${renderIcon('play')}</button>
      <button type="button" data-player-forward aria-label="Skip forward ${this.#skipForward} seconds">${renderSkipIcon('forward', this.#skipForward)}</button>
      <span data-player-time><span data-player-current>0:00</span><span data-player-duration></span></span>
      <input type="range" data-player-seek aria-label="Seek" min="0" step="1" value="0">
      <button type="button" data-player-mute aria-label="Mute" aria-pressed="false">${renderIcon('volume')}</button>
      ${volumeIsSettable ? '<input type="range" data-player-volume aria-label="Volume" min="0" max="1" step="0.05" value="1">' : ''}
      <button type="button" data-player-speed></button>
      <span data-player-status role="status"></span>`
    this.append(controls)

    const partNames = ['back', 'play', 'forward', 'time', 'current', 'duration', 'seek', 'mute', 'volume', 'speed', 'status']
    for (const name of partNames) this.#parts[name] = controls.querySelector(`[data-player-${name}]`)
  }

  #setUpPlayback () {
    this.#showPlayState()
    for (const type of ['play', 'pause', 'ended']) {
      this.#audio.addEventListener(type, () => this.#showPlayState())
    }

    this.#parts.play.addEventListener('click', () => this.#togglePlay())

    // Only one player plays at a time, so starting this one pauses the last one.
    // This listener is added before the media session's, which relies on #currentPlayer.
    this.#audio.addEventListener('play', () => {
      if (PodcastPlayer.#currentPlayer !== this) PodcastPlayer.#currentPlayer?.audio.pause()
      PodcastPlayer.#currentPlayer = this
    })

    this.#audio.addEventListener('waiting', () => this.toggleAttribute('buffering', true))
    for (const type of ['playing', 'canplay', 'pause', 'emptied']) {
      this.#audio.addEventListener(type, () => this.toggleAttribute('buffering', false))
    }
  }

  #setUpErrorMessage () {
    const audio = this.#audio

    const error = document.createElement('p')
    error.dataset.playerError = ''
    error.setAttribute('role', 'alert')
    this.append(error)
    this.#parts.error = error

    // The audio may have failed before the player was built. Wait a task before looking:
    // a player inserted dynamically briefly reports NETWORK_NO_SOURCE while it chooses a source.
    setTimeout(() => {
      if (audio.error || audio.networkState === audio.NETWORK_NO_SOURCE) this.#showError()
    })

    // A failed <source> fires its error event on itself, and error events don't bubble,
    // so listen during the capture phase. Only the last <source> failing means that none are left to try.
    audio.addEventListener('error', event => {
      const sources = audio.querySelectorAll('source')
      if (event.target === audio || event.target === sources[sources.length - 1]) this.#showError()
    }, true)

    audio.addEventListener('loadedmetadata', () => this.#clearError())
  }

  #setUpPosition () {
    const { seek, back, forward } = this.#parts

    this.#showPositionUnlessSeeking()
    for (const type of ['timeupdate', 'seeked', 'durationchange', 'loadedmetadata']) {
      this.#audio.addEventListener(type, () => this.#showPositionUnlessSeeking())
    }

    seek.addEventListener('input', () => {
      this.#scrubbing = true
      this.#showPosition(seek.valueAsNumber)
    })
    seek.addEventListener('change', () => {
      this.#scrubbing = false
      this.seekTo(seek.valueAsNumber)
    })

    back.addEventListener('click', () => this.seekTo(this.#audio.currentTime - this.#skipBack))
    forward.addEventListener('click', () => this.seekTo(this.#audio.currentTime + this.#skipForward))
  }

  #setUpVolume () {
    const { mute, volume } = this.#parts

    this.#showVolume()
    this.#audio.addEventListener('volumechange', () => this.#showVolume())

    mute.addEventListener('click', () => this.#toggleMute())
    volume?.addEventListener('input', () => this.#changeVolume())
  }

  #setUpSpeed () {
    this.#showSpeed()
    this.#audio.addEventListener('ratechange', () => this.#showSpeed())

    this.#parts.speed.addEventListener('click', () => this.#cycleSpeed())
  }

  #setUpMediaSession () {
    if (!('mediaSession' in navigator)) return

    const audio = this.#audio

    audio.addEventListener('play', () => this.#claimMediaSession())

    for (const type of ['durationchange', 'ratechange', 'seeked']) {
      audio.addEventListener(type, () => this.#updateMediaSessionPosition())
    }
    // timeupdate keeps the lock-screen scrubber honest, but only matters while playing.
    audio.addEventListener('timeupdate', () => { if (!audio.paused) this.#updateMediaSessionPosition() })
  }

  /* Displaying */

  #showPlayState () {
    const { play } = this.#parts
    const paused = this.#audio.paused

    play.setAttribute('aria-label', paused ? 'Play' : 'Pause')
    play.innerHTML = renderIcon(paused ? 'play' : 'pause')
    this.toggleAttribute('playing', !paused)
  }

  #showError () {
    this.#parts.error.textContent = 'Audio failed to load'
  }

  #clearError () {
    this.#parts.error.textContent = ''
  }

  #showPositionUnlessSeeking () {
    if (!this.#scrubbing && !this.#audio.seeking) this.#showPosition(this.#audio.currentTime)
  }

  #showPosition (time) {
    const { seek, current: currentText, duration: durationText } = this.#parts
    const duration = this.#duration

    seek.max = duration
    seek.value = time
    seek.style.setProperty('--_filled', duration ? `${(time / duration) * 100}%` : '0%')
    seek.setAttribute('aria-valuetext', `${formatDuration(time)} of ${formatDuration(duration)}`)
    currentText.textContent = formatDuration(time)
    durationText.textContent = ` / ${formatDuration(duration)}`
  }

  #showVolume () {
    const { mute, volume } = this.#parts
    const audio = this.#audio
    const silent = audio.muted || audio.volume === 0

    mute.innerHTML = renderIcon(silent ? 'muted' : 'volume')
    mute.setAttribute('aria-pressed', String(silent))
    if (volume) {
      const level = audio.muted ? 0 : audio.volume
      volume.value = level
      volume.setAttribute('aria-valuetext', `${Math.round(level * 100)}%`)
      volume.style.setProperty('--_filled', `${level * 100}%`)
    }
  }

  #showSpeed () {
    const { speed } = this.#parts
    const rate = this.#audio.playbackRate

    speed.textContent = `${rate}×`
    speed.setAttribute('aria-label', `Playback speed: ${rate}×`)
  }

  /* Actions */

  #play () {
    return this.#audio.play().catch(error => {
      // Paused before playback began, blocked by autoplay rules, or no usable source (the error message covers that)
      const expected = ['AbortError', 'NotAllowedError', 'NotSupportedError']
      if (!expected.includes(error.name)) throw error
    })
  }

  #togglePlay () {
    if (this.#audio.paused) {
      this.#play()
    } else {
      this.#audio.pause()
    }
  }

  #toggleMute () {
    const audio = this.#audio

    if (audio.volume === 0) {
      // Silent because the slider is at zero, not because of mute: turn it back up.
      audio.volume = 1
      audio.muted = false
    } else {
      audio.muted = !audio.muted
    }
  }

  #changeVolume () {
    this.#audio.muted = false
    this.#audio.volume = this.#parts.volume.valueAsNumber
  }

  #cycleSpeed () {
    const audio = this.#audio

    audio.playbackRate = this.#playbackRates.find(rate => rate > audio.playbackRate) ?? this.#playbackRates[0]
    // A changed label on a focused button isn't reliably announced.
    this.#parts.status.textContent = `Speed ${audio.playbackRate}×`
  }

  /* Media session */

  #claimMediaSession () {
    const mediaSession = navigator.mediaSession
    const audio = this.#audio
    // Each piece of metadata comes from its element if there is one, otherwise from the attribute
    const titleElement = this.querySelector('[data-player-title]')
    const artistElement = this.querySelector('[data-player-artist]')
    const artworkImage = this.querySelector('[data-player-artwork]')
    const title = titleElement?.textContent.trim() || this.dataset.playerTitle || this.#authorLabel || ''
    const artist = artistElement?.textContent.trim() || this.dataset.playerArtist || ''
    const artwork = artworkImage?.currentSrc || artworkImage?.src || this.dataset.playerArtwork

    mediaSession.metadata = new MediaMetadata({
      title,
      artist,
      artwork: artwork ? [{ src: artwork }] : []
    })

    const handlers = {
      play: () => this.#play(),
      pause: () => audio.pause(),
      seekbackward: details => this.seekTo(audio.currentTime - (details.seekOffset || this.#skipBack)),
      seekforward: details => this.seekTo(audio.currentTime + (details.seekOffset || this.#skipForward)),
      seekto: details => this.seekTo(details.seekTime)
    }
    for (const [action, handler] of Object.entries(handlers)) {
      try { mediaSession.setActionHandler(action, handler) } catch {} // unsupported action
    }
    this.#updateMediaSessionPosition()
  }

  #updateMediaSessionPosition () {
    if (PodcastPlayer.#currentPlayer !== this) return

    const duration = this.#duration
    if (!duration) return

    try {
      navigator.mediaSession.setPositionState({
        duration,
        playbackRate: this.#audio.playbackRate,
        position: Math.min(this.#audio.currentTime, duration)
      })
    } catch {} // some browsers reject out-of-range values
  }

  /* Public API */

  get audio () {
    return this.#audio
  }

  seekTo (seconds) {
    const end = this.#duration || Infinity
    const target = Math.min(Math.max(0, seconds), end)
    this.#audio.currentTime = target
    // The browser doesn't fire timeupdate events until data has loaded, so update the display ourselves
    this.#showPosition(target)
  }
}

/* Styles */

// The stacked layout: the seek slider drops to its own row, and the volume slider goes.
// Below 380px the duration goes too.
const stackedRules = /* css */ `
      podcast-player [data-player-controls] {
        flex-wrap: wrap;
      }

      podcast-player [data-player-time] {
        margin-inline-end: auto;
      }

      podcast-player [data-player-seek] {
        order: 1;
        flex-basis: 100%;
      }

      /* On its own row the slider needn't be a full touch-size tall; that only leaves a chin.
         Its ends are inset roughly as far as the icons in the buttons above, and never less than
         the player's padding. The attribute selectors outrank the generic range-input rule. */
      podcast-player input[type="range"][data-player-seek] {
        block-size: calc(var(--_touch) * 0.65);
        margin-inline: max(var(--_padding), calc((var(--_touch) - var(--_icon)) / 2));
      }

      podcast-player [data-player-volume] {
        display: none;
      }

      @container (width < 380px) {
        podcast-player [data-player-duration] {
          display: none;
        }
      }
`

// The full layout, which undoes the stacked one
const fullRules = /* css */ `
      podcast-player [data-player-controls] {
        flex-wrap: nowrap;
      }

      podcast-player [data-player-time] {
        margin-inline-end: 0;
      }

      podcast-player [data-player-duration],
      podcast-player [data-player-volume] {
        display: revert;
      }

      podcast-player [data-player-seek] {
        order: 0;
        flex: 1 1 6rem;
      }

      podcast-player input[type="range"][data-player-seek] {
        block-size: var(--_touch);
        margin-inline: var(--_gap);
      }
`

const componentStyles = /* css */ `
  @layer podcast-player {
    /* The player and its tokens */

    /* Each public --player-* property is resolved to its default once, here,
       and the rules below use these --_ versions. The exception is
       --player-font-family, whose default is inherit, so this rule uses it directly. */
    podcast-player {
      /* Colour */
      --_text: var(--player-text-color, CanvasText);
      --_background: var(--player-background-color, Canvas);
      --_accent: var(--player-accent-color, var(--_text));
      --_border: var(--player-border-color, color-mix(in srgb, var(--_text) 30%, transparent));
      --_hover: var(--player-hover-background-color, color-mix(in srgb, var(--_text) 10%, transparent));
      --_track: var(--player-track-color, color-mix(in srgb, var(--_text) 25%, transparent));
      --_track-fill: var(--player-track-fill-color, var(--_accent));
      --_track-border: var(--player-track-border-color, transparent);

      /* Size and shape */
      --_radius: var(--player-radius, 0.5rem);
      --_icon: var(--player-icon-size, 1.25rem);
      --_touch: var(--player-touch-size, 44px);
      --_track-height: var(--player-track-height, 0.25rem);
      --_thumb: var(--player-thumb-size, 0.625rem);
      --_skip-number-scale: var(--player-skip-number-scale, 1);

      /* Spacing */
      --_padding: var(--player-padding, 0.5rem);
      --_gap: var(--player-gap, 0.5rem);
      --_text-gap: var(--player-text-gap, 0.35em);

      display: block;
      box-sizing: border-box;
      inline-size: 100%;
      container-type: inline-size;
      /* A size container doesn't size itself from its content, so in a float, an inline-block,
         a table cell or a fixed-position box it would shrink to nothing. Give it a width to report. */
      contain-intrinsic-inline-size: 20rem;
      color: var(--_text);
      background: var(--_background);
      border: 1px solid var(--_border);
      border-radius: var(--_radius);
      font-family: var(--player-font-family, inherit);
      font-size: 0.875rem; /* the base size: the text inside is sized relative to it */
    }

    /* Title, artist and image */

    /* The site's own title and artist elements. Their padding depends on the layout, below. */
    podcast-player [data-player-title] {
      margin: 0;
    }

    /* The artist is smaller and lighter than the title */
    podcast-player [data-player-artist] {
      margin: 0;
      color: color-mix(in srgb, var(--_text) 70%, transparent);
      font-size: 0.85em;
    }

    /* Without an image, the title and artist carry the player's padding, so everything lines up.
       When an artist follows the title, the text gap replaces the title's bottom padding. */
    podcast-player:not(:has([data-player-header])) [data-player-title] {
      padding: var(--_padding);
    }

    podcast-player:not(:has([data-player-header])) [data-player-title]:has(+ [data-player-artist]) {
      padding-block-end: 0;
    }

    podcast-player:not(:has([data-player-header])) [data-player-artist] {
      padding: var(--_text-gap) var(--_padding) var(--_padding);
    }

    /* With an image, the player wraps it and the text in a header row */
    podcast-player [data-player-header] {
      display: flex;
      align-items: center;
      padding: var(--_padding);
      padding-inline-end: 0;
    }

    podcast-player [data-player-artwork] {
      flex: none;
      inline-size: 3.5rem;
      block-size: auto; /* so that aspect-ratio wins over a height attribute */
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: calc(var(--_radius) / 2);
    }

    podcast-player [data-player-text] {
      flex: 1;
      min-inline-size: 0;
    }

    /* Beside the image, the header's padding gives the block spacing, so the text centres on the image.
       The gap separates the text from the image. */
    podcast-player [data-player-text] :is([data-player-title], [data-player-artist]) {
      padding-inline: var(--_gap) var(--_padding);
    }

    podcast-player [data-player-text] [data-player-artist] {
      padding-block-start: var(--_text-gap);
    }

    /* Controls */

    /* By the usual media-player convention, playback controls aren't mirrored
       in a right-to-left page. Tabular numerals stop the time and the speed
       shifting as their digits change. */
    podcast-player [data-player-controls] {
      direction: ltr;
      display: flex;
      align-items: center;
      padding-block: 0.125rem;
      font-variant-numeric: tabular-nums;
    }

    /* A button takes the player's type, which is also what a site's own button reset
       does, so the size and the numerals can't be overridden by it */
    podcast-player [data-player-controls] button {
      display: grid;
      flex: none;
      place-items: center;
      min-inline-size: var(--_touch);
      block-size: var(--_touch);
      padding: 0;
      color: inherit;
      font: inherit;
      background: none;
      border: 0;
      border-radius: var(--_radius);
      cursor: pointer;
    }

    podcast-player [data-player-controls] button:hover {
      background: var(--_hover);
    }

    /* The ring sits inside the control, so it can't overlap its neighbours or the player's edge */
    podcast-player [data-player-controls] :is(button, input):focus-visible {
      outline: 2px solid var(--_accent);
      outline-offset: -4px;
    }

    podcast-player [data-player-controls] svg {
      inline-size: var(--_icon);
      block-size: var(--_icon);
    }

    /* The skip arcs are wide and shallow, and carry a number, so they get more room */
    podcast-player [data-player-controls] :is([data-player-back], [data-player-forward]) svg {
      inline-size: calc(var(--_icon) * 1.5);
      block-size: calc(var(--_icon) * 1.5);
    }

    podcast-player [data-player-time] {
      padding-inline: var(--_gap);
      white-space: nowrap;
    }

    /* Sliders */

    /* Range inputs: the seek and volume sliders */
    podcast-player input[type="range"] {
      appearance: none;
      min-inline-size: 0;
      block-size: var(--_touch);
      margin: 0 var(--_gap);
      background: none;
      cursor: pointer;
    }

    podcast-player [data-player-seek] {
      flex: 1 1 6rem;
    }

    podcast-player [data-player-volume] {
      flex: 0 1 4rem;
    }

    /* --_filled (how far the fill reaches) is set by the script on each slider.
       The WebKit and Firefox rules can't share one selector list: a list that
       contains an unknown vendor pseudo-element is dropped whole.
       The tracks use an outline, not a border, which would nudge the thumb off-centre. */
    podcast-player input[type="range"]::-webkit-slider-runnable-track {
      block-size: var(--_track-height);
      border-radius: var(--_track-height);
      outline: 1px solid var(--_track-border);
      background: linear-gradient(to right, var(--_track-fill) var(--_filled, 0%), var(--_track) var(--_filled, 0%));
    }

    podcast-player input[type="range"]::-moz-range-track {
      block-size: var(--_track-height);
      border-radius: var(--_track-height);
      outline: 1px solid var(--_track-border);
      background: linear-gradient(to right, var(--_track-fill) var(--_filled, 0%), var(--_track) var(--_filled, 0%));
    }

    podcast-player input[type="range"]::-webkit-slider-thumb {
      appearance: none;
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      margin-block-start: calc((var(--_track-height) - var(--_thumb)) / 2);
      background: var(--_accent);
      border: 0;
      border-radius: 50%;
    }

    podcast-player input[type="range"]::-moz-range-thumb {
      inline-size: var(--_thumb);
      block-size: var(--_thumb);
      background: var(--_accent);
      border: 0;
      border-radius: 50%;
    }

    /* Forced colours (Windows High Contrast) swaps author colours for system ones.
       Redraw the groove, fill and thumb from system colours so they stay visible.
       The tracks opt out of the swap, or the browser flattens their gradient. */
    @media (forced-colors: active) {
      podcast-player input[type="range"]::-webkit-slider-runnable-track {
        forced-color-adjust: none;
        outline: 1px solid CanvasText;
        background: linear-gradient(to right, Highlight var(--_filled, 0%), Canvas var(--_filled, 0%));
      }

      podcast-player input[type="range"]::-moz-range-track {
        forced-color-adjust: none;
        outline: 1px solid CanvasText;
        background: linear-gradient(to right, Highlight var(--_filled, 0%), Canvas var(--_filled, 0%));
      }

      podcast-player input[type="range"]::-webkit-slider-thumb {
        background: CanvasText;
      }

      podcast-player input[type="range"]::-moz-range-thumb {
        background: CanvasText;
      }
    }

    /* Messages */

    /* Shown only when the audio has failed to load */
    podcast-player [data-player-error] {
      margin: 0;
      padding: 0 var(--_padding) var(--_padding);
    }

    podcast-player [data-player-error]:empty {
      display: none;
    }

    /* Screen-reader announcements only */
    podcast-player [data-player-status] {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    /* States */

    /* The seek slider dims while the audio waits for data */
    podcast-player[buffering] [data-player-seek] {
      opacity: 0.7;
    }

    /* Layouts */

    /* Unless --player-layout says otherwise, the player is stacked below 540px */
    @container (width < 540px) {
      ${stackedRules}
    }

    /* --player-layout overrides that. These rules follow the narrow ones, so they win at any width. */
    @container style(--player-layout: stacked) {
      ${stackedRules}
    }

    @container style(--player-layout: full) {
      ${fullRules}
    }

    /* Compact is the full row without the skip, mute, volume and speed controls */
    @container style(--player-layout: compact) {
      ${fullRules}

      podcast-player [data-player-controls] :is([data-player-back], [data-player-forward], [data-player-mute], [data-player-volume], [data-player-speed]) {
        display: none;
      }
    }
  }
`

if (!document.querySelector('style[data-podcast-player]')) {
  const style = document.createElement('style')
  style.dataset.podcastPlayer = ''
  style.textContent = componentStyles
  document.head.append(style)
}

customElements.define('podcast-player', PodcastPlayer)
