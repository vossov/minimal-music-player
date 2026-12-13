# Minimal Music Player

A very compact Lovelace media card for Home Assistant. Album art as the
background, the track on a single line, only the buttons you actually press,
and a thin progress bar along the bottom edge. Built with Music Assistant in
mind, but it works with any `media_player` entity.

![preview](preview.png)

- Speaker chips, so you pick which player you are controlling.
- Title and artist on **one** line (`{title} · {artist}`), scrolling when too long.
- Only the controls you list — by default play/pause, next, favourite and stop.
- No dead space: the card is 132 px high out of the box.
- Artwork fills the whole card, with an optional blur and dim.
- Or: a sharp cover thumbnail in a corner over a blurred background.
- Thin progress bar at the very bottom, tap it to seek.
- Everything above is configurable, from the GUI editor or in YAML.

## Installation

### Manual

1. Copy `minimal-music-player.js` to `/config/www/`.
2. Settings → Dashboards → ⋮ → Resources → **Add resource**
   - URL: `/local/minimal-music-player.js`
   - Type: **JavaScript module**
3. Reload the page (hard refresh if the card does not show up).

### HACS (custom repository)

HACS → ⋮ → Custom repositories → add this repository with category
**Dashboard**, then install it and add the resource as above.

## Quick start

```yaml
type: custom:minimal-music-player
entities:
  - media_player.soundbar_tv
  - media_player.speaker_keuken_2
  - media_player.speaker_slaapkamer
```

Everything else has a sensible default. The card shows up in the card picker
as *Minimal Music Player* and has a GUI editor for the common options.

## Options

### Entities

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `entities` | list | *(required)* | Media players. A plain entity id, or `{entity: ..., name: ...}` / `{entity_id: ...}` to override the label. |

```yaml
entities:
  - media_player.soundbar_tv
  - entity: media_player.speaker_keuken_2
    name: Keuken
```

The order of the list is the order of the chips. In the GUI editor the
speakers have their own list with up/down arrows to reorder them, a cross to
remove one and a picker below to add one.

The card follows whichever player is playing. Tap a chip to control a specific
one; that choice sticks until that player stops. Long-press (right click) a
chip for the more-info dialog.

### Theme and layout

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `theme` | string | – | A Home Assistant theme for this card only, like the `theme` option of the built-in cards. |
| `card_style` | `auto` \| `theme` \| `bubble` | `auto` | The layout. `auto` picks it from the theme in effect. |

Nothing needs setting: the card follows whatever theme reaches it — from the
profile, the dashboard, the view or the `theme` option. `theme` is only for
giving this one card a different theme than its dashboard; it puts that
theme's variables on the card, in its light or dark mode as Home Assistant is
set.

`auto` switches to the Bubble layout when the theme in effect is made for
Bubble Card: when it sets Bubble Card's variables (`--bubble-main-background-color`,
`--bubble-accent-color`, `--bubble-border-radius`, …), as
[Frosted Glass](https://github.com/wessamlauf/homeassistant-frosted-glass-themes)
does, or when its name contains *Bubble*, as
[Clooos' Bubble theme](https://github.com/Clooos/Bubble) does (it sets none of
them). Otherwise the standard layout. Set `card_style` to override it.

**Glass themes.** Themes like Frosted Glass make cards transparent and publish
their frost as variables: `--ha-card-backdrop-filter`, `--ha-card-glass-tint`
and `--ha-card-glass-inset-shadow`. In the Bubble layout the card paints that
layer itself, so it turns to glass like the cards around it, without
card-mod. Themes that do not set them are unaffected.

**Standard** is the artwork card described above: the cover fills the
background, white text and icons on top of it.

**Bubble** follows the media player of
[Bubble Card](https://github.com/Clooos/Bubble-Card): a 56 px pill in the
theme's colours, a round cover, the title in bold with the artist under it,
round 36 px buttons with the play button filled in the accent colour, and the
speaker chips as Bubble sub-buttons on a row above. With the
[Bubble theme](https://github.com/Clooos/Bubble) selected, `auto` switches to
it by itself. Colours and corners read Bubble Card's variables first
(`--bubble-accent-color`, `--bubble-media-player-main-background-color`,
`--bubble-border-radius`, `--bubble-sub-button-background-color`, …), so a
Bubble dashboard styles the card like the rest; Bubble Card itself does not
need to be installed.

The Bubble layout brings its own defaults, as Bubble Card has them: no artwork
behind the card, no progress bar, buttons `[prev, next, play]`, and a height
of 56 px (104 px with chips). Set any of `artwork: background`,
`show_progress`, `controls` or `height` and yours wins; with
`artwork: background` the cover sits blurred and half faded behind it, like
Bubble's `cover_background`. `show_cover: true` puts a sharp thumbnail on the
right, as tall as the card, in place of the round cover on the left (the card
grows to 72 px without chips). Both are in the GUI editor too.
With more than three buttons there is no room left for the title, so the
buttons move to a row of their own at the bottom, full width, as Bubble
Card's `main_buttons_position: bottom` does. `bubble_buttons: inline` or
`bottom` forces either. In this layout `height` is a minimum: the rows have
fixed sizes, and the card grows rather than cut off its buttons.

`title_format` does not apply: the two lines are
always title and artist.

### Layout

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `height` | number | `132` | Card height in pixels. |
| `radius` | number | *theme* | Corner radius in pixels. Leave it out to follow the theme (or Bubble's variables). |
| `font_size` | number | `15` | Size of the text line. |
| `control_size` | number | `24` | Icon size. |

### Artwork

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `artwork` | `background` \| `none` | `background` | Use the cover as the card background. |
| `artwork_fit` | `cover` \| `contain` | `cover` | How the artwork fills the card. |
| `artwork_position` | string | `center center` | Any CSS `background-position`, e.g. `center 30%`. |
| `blur` | number | `0` | Blur radius in pixels. |
| `dim` | number | `0.35` | Black overlay, `0`–`1`. |
| `gradient` | boolean | `true` | Extra gradient behind the text for legibility. |
| `accent` | string | `theme` | Progress bar, volume slider and active icons (favourite, shuffle, repeat). |
| `icon_color` | string | `white` | The control icons themselves. |

Both take a keyword or any CSS colour:

| Keyword | Resolves to |
| --- | --- |
| `theme` | `var(--primary-color)` — follows the active Home Assistant theme |
| `accent` | `var(--accent-color)` |
| `text` | `var(--primary-text-color)` |
| `white` | `#ffffff` |

Anything else is passed through, so `"#8b7cff"`, `"rgb(139 124 255)"` and
`"var(--my-theme-variable, #fff)"` all work. Themes publish their colours as
CSS custom properties on the document and those cross into the card, so
`theme` needs no wiring — recolour your theme and the bar follows.

The icons default to white rather than to the theme on purpose: they sit on
top of album art, and white stays readable over any photo. `icon_color: theme`
is there if you want them coloured anyway, but check it against a few dark
covers first.

### Cover thumbnail

Fills the empty corner with a sharp copy of the cover while the background
stays blurred behind it.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `show_cover` | boolean | `false` | Show the thumbnail. |
| `cover_size` | number | `76` | Size in pixels. Clamped so it always fits the card height. |
| `cover_position` | string | `bottom right` | `bottom right`, `bottom left`, `top right` or `top left`. |
| `cover_radius` | number | `10` | Corner radius; set it to half the size for a circle. |

```yaml
show_cover: true
```

That is all you need — switching the thumbnail on sets `blur: 10` for you,
because a sharp cover on top of a sharp background reads as mush. It is only a
starting point: set `blur` yourself and that wins, at any value including
`blur: 0` for a background that stays sharp. Around `4` the artwork is still
legible behind the card, `10` softens it to a wash of its colours, and past
`16` it is a featureless gradient.

The text and the buttons keep clear of the thumbnail automatically, so the
timestamps land next to it rather than under it.

### Text

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `title_format` | string | `{title} · {artist}` | The single text line. |
| `idle_format` | string | `{name}` | Shown when nothing is playing. |
| `marquee` | boolean | `true` | Scroll the line when it does not fit. |

Placeholders: `{title}`, `{artist}`, `{album}`, `{series}`, `{channel}`,
`{app}`, `{name}` (the speaker), `{state}`. A missing value drops the
separator in front of it, so `{title} · {artist}` never leaves a dangling `·`.

### Chips

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `show_chips` | `auto` \| `always` \| `never` | `auto` | `auto` hides them when there is only one speaker. |
| `chip_artwork` | boolean | `true` | Show the cover as the chip avatar. |
| `chip_labels` | boolean | `true` | Set to `false` for avatar-only chips. |
| `hide_inactive` | boolean | `false` | Drop speakers that are idle, off or unavailable. |

`hide_inactive` keeps the row down to whatever is actually running, which is
usually the difference between chips that fit and chips that scroll. The
trade-off is that a hidden speaker cannot be tapped, so the row stops being a
way to switch players and becomes a display of what is on. The speaker being
controlled always keeps its chip, even once it goes quiet — otherwise the
buttons would point at something you cannot see.

### Controls

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `controls` | list | `[play, next, favorite, stop]` | Which buttons, in this order. |
| `stop_behavior` | `stop` \| `turn_off` | `stop` | What the stop button does. |
| `live_controls` | boolean | `true` | On radio, play/pause becomes play/stop; prev, next and a separate stop are hidden. |

Available buttons: `prev`, `play`, `next`, `favorite`, `stop`, `power`,
`shuffle`, `repeat`, `volume_down`, `volume_up`. Buttons the player does not
support are dimmed.

```yaml
controls: [play, next, favorite, stop, volume_down, volume_up]
```

Radio is recognised from the `media_content_id` Music Assistant reports
(`provider://radio/…`), or from a `media_content_type` of `radio` or
`channel` for other integrations. Music Assistant advertises next and pause
for radio as well, but there is no next track on a live stream and pausing
only leaves you listening behind. So while radio plays, the play button
stops the stream instead of pausing it, and pressing play again rejoins it
live. Prev and next are hidden, and so is the stop button, which would only
duplicate play. Set `live_controls: false` to keep the plain behaviour.

The volume buttons move by `volume_step` (default `0.05`) and set the level
outright rather than calling Home Assistant's `volume_up` / `volume_down`,
which step by whatever the integration decided and are usually far too coarse.
Each press lands on a whole percent, so holding a small step does not drift.
They dim at 0% and 100%. Players that cannot take an absolute level fall back
to the stepping services.

### Picking something to play

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `browse` | `auto` \| `always` \| `never` | `auto` | The pick-music button. `auto` shows it only while nothing is playing. |
| `browse_height` | number | `260` | Height of the card while the picker is open. |

When the speaker is idle a small playlist button appears after the controls.
It opens a search field over the card with your recent playlists and radio
stations underneath; type to search, tap a result and it plays on the speaker
you have selected (the placeholder says which one). The pill next to the
field cycles between **All**, **Music** (playlists, artists, albums, tracks)
and **Radio**.

This needs a **Music Assistant** player: the card uses Music Assistant's own
`search`, `get_library` and `play_media` actions, so it searches every
provider you have set up there — Spotify, TuneIn, Radio Browser, your local
library. For other `media_player` entities the button does not appear.
*Music* is a filter on media type, not on provider: if you have more music
providers than Spotify, their results show up too.

Recents are what you last started from this card (kept in the browser),
topped up with what Music Assistant last played.

### Progress and volume

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `show_progress` | boolean | `true` | The bar at the bottom edge. |
| `show_timestamps` | boolean | `false` | `1:16 / 4:10` next to the buttons. |
| `seek` | boolean | `true` | Tap the bar to seek (if the player supports it). |
| `show_volume` | boolean | `false` | Slim volume slider above the progress bar. |
| `volume_step` | number | `0.05` | How far one press of `volume_down` / `volume_up` moves, `0`–`1`. |

### Behaviour

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `idle` | `compact` \| `dim` \| `hide` \| `show` | `compact` | What to do when nothing is playing. |
| `idle_height` | number | `52` | Card height in the `compact` idle state. |
| `tap_action` | action | `more-info` | Tapping the artwork. |
| `hold_action` | action | `none` | Holding the artwork. |
| `favorite_action` | action | – | What the heart does. |
| `favorite_entity` | entity | – | Entity that reflects "is favourite" (`on` = filled heart). |

`tap_action`, `hold_action` and `favorite_action` take the standard Home
Assistant action config (`more-info`, `navigate`, `url`, `toggle`,
`call-service`, `none`).

`compact` shrinks the card to a single low row while nothing plays: the
speaker chips (or the speaker's name when there is only one) and the button
to pick something to play. No transport buttons and no progress bar — there
is nothing for them to act on. Once something starts, the card grows back to
its full height. `dim` keeps the full card with faded content, which is how
it behaved before 1.6.

## The heart button

Home Assistant has no generic "favourite" service, so the heart is wired up by
you. Point it at whatever your setup uses — a Music Assistant script, a shell
command, a REST command:

```yaml
favorite_action:
  action: call-service
  service: script.favorite_current_track
  data:
    entity_id: media_player.speaker_keuken_2
```

To make the heart fill in when a track *is* a favourite, give it a state to
read — for example a template sensor or an `input_boolean`:

```yaml
favorite_entity: input_boolean.current_track_favorite
```

Without `favorite_action` the heart still animates, but it only tells you it is
not configured yet. Drop `favorite` from `controls` if you do not want it.

## Recipes

Replacing a `yet-another-media-player` setup:

```yaml
type: custom:minimal-music-player
entities:
  - media_player.soundbar_tv
  - media_player.speaker_keuken_2
  - media_player.speaker_slaapkamer
height: 140
show_timestamps: true
visibility:
  - condition: or
    conditions:
      - condition: state
        entity: media_player.soundbar_tv_3
        state: playing
      - condition: state
        entity: media_player.speaker_keuken
        state: playing
      - condition: state
        entity: media_player.speaker_slaapkamer
        state: playing
  - condition: state
    entity: input_boolean.media_dashboard
    state: "on"
```

As bare as it gets — one speaker, no chips, three buttons:

```yaml
type: custom:minimal-music-player
entities:
  - media_player.speaker_keuken_2
height: 100
controls: [play, next, favorite]
control_size: 22
font_size: 14
```

Cover in the corner, timestamps beside it:

```yaml
type: custom:minimal-music-player
entities:
  - media_player.speaker_keuken_2
  - media_player.speaker_slaapkamer
show_cover: true
cover_size: 88
height: 160
show_timestamps: true
```

Frosted look, avatar-only chips:

```yaml
type: custom:minimal-music-player
entities:
  - media_player.speaker_keuken_2
  - media_player.speaker_slaapkamer
blur: 16
dim: 0.45
chip_labels: false
accent: "#8b7cff"
```

## Browser support

The card is loaded as an ES module and is not bundled or transpiled, so the
source is what the browser parses. It targets **Chrome 61 and up**, which is
where ES modules land, to stay usable in the older Android WebViews that the
Home Assistant companion app runs on.

That rules out a few things that are otherwise ordinary: optional chaining and
`??` (Chrome 80) are a *parse* error, which kills the whole module and stops
the custom element from ever registering; flexbox `gap` (Chrome 84) and the
`inset` shorthand (Chrome 87) are silently dropped and wreck the layout. CI
parses the file at ES2018 and greps for those properties on every push,
because a rendering test in a current headless Chrome cannot catch any of it.

`backdrop-filter` and `mask-image` are used, but only for the frosted chips and
the fade at the end of a long line. Where they are unsupported you lose the
effect and nothing else.

## Notes

- The card collapses itself with `idle: hide`, which pairs well with a
  `visibility:` block if you want the row to disappear entirely.
- Playback position is extrapolated between state updates, so the bar moves
  smoothly instead of jumping once a minute.
- Animations are disabled when the system asks for reduced motion.

## License

MIT — see [LICENSE](LICENSE). Use, modify and redistribute it, commercially
too; the licence text travels along and there is no warranty.
