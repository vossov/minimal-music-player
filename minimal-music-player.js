/*
 * Minimal Music Player
 * A very compact Lovelace media card: artwork background, one text line,
 * a handful of controls and a thin progress bar. Built for Music Assistant
 * but works with any media_player entity.
 *
 * No build step, no dependencies -- drop the file in /config/www/ and add it
 * as a module resource.
 */

const CARD_VERSION = "1.6.0";

/* ------------------------------------------------------------------ icons */

const ICONS = {
  play: "M8,5.14V19.14L19,12.14L8,5.14Z",
  pause: "M14,19H18V5H14M6,19H10V5H6V19Z",
  next: "M16,18H18V6H16M6,18L14.5,12L6,6V18Z",
  prev: "M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",
  stop: "M18,18H6V6H18V18Z",
  power:
    "M16.56,5.44L15.11,6.89C16.84,7.94 18,9.83 18,12A6,6 0 0,1 12,18A6,6 0 0,1 6,12C6,9.83 7.16,7.94 8.88,6.88L7.44,5.44C5.36,6.88 4,9.28 4,12A8,8 0 0,0 12,20A8,8 0 0,0 20,12C20,9.28 18.64,6.88 16.56,5.44M13,3H11V13H13",
  heart:
    "M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z",
  heartOutline:
    "M12.1,18.55L12,18.65L11.89,18.55C7.14,14.24 4,11.39 4,8.5C4,6.5 5.5,5 7.5,5C9.04,5 10.54,6 11.07,7.36H12.93C13.46,6 14.96,5 16.5,5C18.5,5 20,6.5 20,8.5C20,11.39 16.86,14.24 12.1,18.55M16.5,3C14.76,3 13.09,3.81 12,5.08C10.91,3.81 9.24,3 7.5,3C4.42,3 2,5.41 2,8.5C2,12.27 5.4,15.36 10.55,20.03L12,21.35L13.45,20.03C18.6,15.36 22,12.27 22,8.5C22,5.41 19.58,3 16.5,3Z",
  shuffle:
    "M14.83,13.41L13.42,14.82L16.55,17.95L14.5,20H20V14.5L17.96,16.54L14.83,13.41M14.5,4L16.54,6.04L4,18.59L5.41,20L17.96,7.46L20,9.5V4M10.59,9.17L5.41,4L4,5.41L9.17,10.58L10.59,9.17Z",
  repeat:
    "M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z",
  repeatOne:
    "M13,15V9H12L10,10V11H11.5V15M17,17H7V14L3,18L7,22V19H19V13H17M7,7H17V10L21,6L17,2V5H5V11H7V7Z",
  volumeDown: "M3,9H7L12,4V20L7,15H3V9M14,11H22V13H14V11Z",
  volumeUp:
    "M3,9H7L12,4V20L7,15H3V9M14,11H17V8H19V11H22V13H19V16H17V13H14V11Z",
  volume:
    "M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z",
  speaker:
    "M12,3A3,3 0 0,0 9,6A3,3 0 0,0 12,9A3,3 0 0,0 15,6A3,3 0 0,0 12,3M12,11A5,5 0 0,0 7,16A5,5 0 0,0 12,21A5,5 0 0,0 17,16A5,5 0 0,0 12,11M12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13Z",
  menu: "M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z",
  browse:
    "M15,6H3V8H15V6M15,10H3V12H15V10M3,16H11V14H3V16M17,6V14.18C16.69,14.07 16.35,14 16,14A3,3 0 0,0 13,17A3,3 0 0,0 16,20A3,3 0 0,0 19,17V8H22V6H17Z",
  search:
    "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z",
  close:
    "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  radio:
    "M20,6A2,2 0 0,1 22,8V20A2,2 0 0,1 20,22H4A2,2 0 0,1 2,20V8C2,7.15 2.53,6.42 3.28,6.13L15.71,1L16.47,2.83L8.83,6H20M20,8H4V12H16V10H18V12H20V8M7,14A3,3 0 0,0 4,17A3,3 0 0,0 7,20A3,3 0 0,0 10,17A3,3 0 0,0 7,14Z",
  note: "M12,3V13.55C11.41,13.21 10.73,13 10,13A4,4 0 0,0 6,17A4,4 0 0,0 10,21A4,4 0 0,0 14,17V7H18V3H12Z",
};

/* ------------------------------------------------- media_player constants */

const SUPPORT = {
  PAUSE: 1,
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  VOLUME_STEP: 1024,
  PREVIOUS_TRACK: 16,
  NEXT_TRACK: 32,
  TURN_ON: 128,
  TURN_OFF: 256,
  STOP: 4096,
  PLAY: 16384,
  SHUFFLE_SET: 32768,
  REPEAT_SET: 262144,
};

const ACTIVE_STATES = ["playing", "paused", "buffering", "on"];

/* ---------------------------------------------------------------- helpers */

function fireEvent(node, type, detail = {}) {
  const event = new Event(type, {
    bubbles: true,
    cancelable: false,
    composed: true,
  });
  event.detail = detail;
  node.dispatchEvent(event);
  return event;
}

function normalizeEntity(item) {
  if (typeof item === "string") return { entity: item };
  if (!item || typeof item !== "object") return null;
  const entity = item.entity || item.entity_id;
  if (!entity) return null;
  return { ...item, entity };
}

/* Spelled out rather than using `?.`: the card ships unbundled and has to
 * parse on the older Android WebViews that Home Assistant companion apps
 * still run on, where optional chaining is a syntax error. */
function stateName(stateObj) {
  return stateObj ? stateObj.state : undefined;
}

function attrsOf(stateObj) {
  return (stateObj && stateObj.attributes) || {};
}

function supports(stateObj, feature) {
  return ((attrsOf(stateObj).supported_features || 0) & feature) !== 0;
}

/* A live stream has no "next track" and pausing it only builds up a delay
 * you then have to listen through. Music Assistant reports the same
 * supported_features for radio as for music and always says content type
 * "music", so the only reliable tell is the item URI it puts in
 * media_content_id: provider://radio/item_id. Other integrations that do
 * label their content are recognised by type. */
const LIVE_URI = /^[a-z0-9_-]+:\/\/radio\//i;
const LIVE_TYPES = ["radio", "channel"];

function isLive(stateObj) {
  const attrs = attrsOf(stateObj);
  const id = attrs.media_content_id;
  if (typeof id === "string" && LIVE_URI.test(id)) return true;
  const type = String(attrs.media_content_type || "").toLowerCase();
  return LIVE_TYPES.includes(type);
}

function formatTime(seconds) {
  if (seconds === null || seconds === undefined || isNaN(seconds)) return "";
  const total = Math.max(0, Math.round(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/* ---------------------------------------------------------------- browse
 * Picking something to play goes through Music Assistant's own actions:
 * music_assistant.search and get_library return their results as a service
 * response, play_media starts it. Both need the integration's config entry,
 * which the entity registry hands out without admin rights. */
const BROWSE_FILTERS = {
  all: { label: "All", types: ["playlist", "radio", "artist", "album", "track"] },
  music: { label: "Music", types: ["playlist", "artist", "album", "track"] },
  radio: { label: "Radio", types: ["radio"] },
};
const BROWSE_ORDER = ["all", "music", "radio"];
const RESULT_KEYS = {
  playlist: "playlists",
  radio: "radio",
  artist: "artists",
  album: "albums",
  track: "tracks",
};
const RECENT_KEY = "minimal-music-player-recent";
const RECENT_MAX = 12;

function loadRecent() {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    return Array.isArray(list) ? list.filter((i) => i && i.uri) : [];
  } catch (err) {
    return [];
  }
}

function saveRecent(item) {
  const entry = {
    uri: item.uri,
    media_type: item.media_type,
    name: item.name,
    image: item.image || null,
    artists: item.artists || [],
  };
  const list = [entry].concat(loadRecent().filter((i) => i.uri !== item.uri));
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, RECENT_MAX)));
  } catch (err) {
    // Private mode or a full quota: recents are a convenience, not a feature.
  }
}

function itemSubtitle(item) {
  const type = item.media_type || "";
  const label = type === "radio" ? "Radio" : type.charAt(0).toUpperCase() + type.slice(1);
  const artists = (item.artists || [])
    .map((a) => a && a.name)
    .filter(Boolean)
    .join(", ");
  return artists && type !== "artist" ? `${label} · ${artists}` : label;
}

function imageUrl(url) {
  if (!url || typeof url !== "string") return null;
  const abs = url.startsWith("/") ? `${location.origin}${url}` : url;
  return abs.replace(/["\\\n\r]/g, encodeURIComponent);
}

/* Home Assistant themes publish their colours as CSS custom properties on
 * the document, and custom properties cross shadow boundaries, so the card
 * can just point at them and follow whatever theme is active. */
const COLOR_KEYWORDS = {
  theme: "var(--primary-color, #ffffff)",
  accent: "var(--accent-color, #ffffff)",
  text: "var(--primary-text-color, #ffffff)",
  white: "#ffffff",
};

/* Values from the config are interpolated straight into the stylesheet, so
 * strip the characters that could end a declaration or a rule. A typo should
 * lose its own property, not the rest of the card. */
function cssSafe(value) {
  return String(value).replace(/[;{}]/g, "").trim();
}

function cssColor(value, fallback) {
  const raw = value == null ? "" : String(value).trim();
  const keyword = COLOR_KEYWORDS[raw.toLowerCase()];
  if (keyword) return keyword;
  return cssSafe(raw) || fallback;
}

/* Fill "{title} · {artist}" and drop separators around empty values. */
function renderTemplate(template, values) {
  const tokens = template.split(/(\{[a-z_]+\})/g);
  const parts = [];
  let pending = "";

  for (const token of tokens) {
    const match = /^\{([a-z_]+)\}$/.exec(token);
    if (!match) {
      pending += token;
      continue;
    }
    const value = values[match[1]];
    if (!value) {
      // Drop the literal that was waiting in front of a missing value.
      pending = "";
      continue;
    }
    if (parts.length) parts.push(pending);
    parts.push(value);
    pending = "";
  }
  return parts.join("").trim().replace(/^[\s·|,\-–—]+|[\s·|,\-–—]+$/g, "");
}

/* ----------------------------------------------------------- default conf */

const DEFAULTS = {
  entities: [],
  height: 132,
  theme: null, // a Home Assistant theme for this card only
  card_style: "auto", // auto | theme | bubble
  radius: null, // null: follow the theme (or Bubble Card's variables)
  artwork: null, // background | none; unset: background, or none in Bubble
  artwork_fit: "cover", // cover | contain
  artwork_position: "center center",
  blur: 0,
  dim: 0.35,
  show_cover: false,
  cover_size: 76,
  cover_position: "bottom right",
  cover_radius: 10,
  gradient: true,
  accent: "theme", // theme | accent | text | white | any CSS colour
  icon_color: "white",
  title_format: "{title} · {artist}",
  idle_format: "{name}",
  font_size: 15,
  marquee: true,
  show_chips: "auto", // auto | always | never
  chip_artwork: true,
  chip_labels: true,
  hide_inactive: false,
  controls: ["play", "next", "favorite", "stop"],
  control_size: 24,
  show_progress: true,
  show_timestamps: false,
  seek: true,
  show_volume: false,
  volume_step: 0.05,
  idle: "compact", // compact | dim | hide | show
  idle_height: 52,
  stop_behavior: "stop", // stop | turn_off
  live_controls: true, // radio: play becomes stop, prev/next/stop hidden
  bubble_buttons: "auto", // auto | inline | bottom
  browse: "auto", // auto (when idle) | always | never
  browse_height: 260,
  favorite_entity: null,
  favorite_action: null,
  tap_action: { action: "more-info" },
  hold_action: { action: "none" },
};

/* Distance from the thumbnail to the card edge. Shared by the CSS and by
 * the size clamp in setConfig, so they cannot drift apart. */
const COVER_INSET = 12;

const CONTROL_TYPES = [
  "prev",
  "play",
  "next",
  "favorite",
  "stop",
  "power",
  "shuffle",
  "repeat",
  "volume_down",
  "volume_up",
];

/* ------------------------------------------------------------------- card */

class MinimalMusicPlayer extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = null;
    this._hass = null;
    this._selected = null; // entity id picked by tapping a chip
    this._entities = [];
    this._tick = null;
    this._holdTimer = null;
    this._seeking = false;
    this._built = false;
    this._els = {};
    this._browsing = false;
    this._compact = false;
    this._browseFilter = "all";
    this._browseSeq = 0;
    this._browseTimer = null;
    this._entryIds = {}; // entity id -> Music Assistant config entry promise
  }

  static getStubConfig(hass) {
    const players = Object.keys((hass && hass.states) || {})
      .filter((id) => id.startsWith("media_player."))
      .slice(0, 3);
    return { entities: players };
  }

  static getConfigElement() {
    return document.createElement("minimal-music-player-editor");
  }

  setConfig(config) {
    const entities = (config.entities || [])
      .map(normalizeEntity)
      .filter(Boolean);

    if (!entities.length) {
      throw new Error("Define at least one media_player in `entities`.");
    }

    let controls = config.controls == null ? DEFAULTS.controls : config.controls;
    if (typeof controls === "string") controls = [controls];
    controls = controls.filter((c) => CONTROL_TYPES.includes(c));

    let showChips =
      config.show_chips == null ? DEFAULTS.show_chips : config.show_chips;
    if (showChips === true) showChips = "always";
    if (showChips === false) showChips = "never";

    this._raw = config;
    this._config = { ...DEFAULTS, ...config, controls, show_chips: showChips };

    // A sharp cover on top of a sharp background is mush, so soften the
    // background unless the user picked a value themselves -- including
    // `blur: 0`, which is honoured and leaves the artwork sharp.
    if (this._config.show_cover && config.blur === undefined) {
      this._config.blur = 10;
    }

    // Keep the thumbnail inside the card however tall the card is.
    const maxCover = Math.max(24, this._config.height - 2 * COVER_INSET);
    if (this._config.cover_size > maxCover) {
      this._config.cover_size = maxCover;
    }

    this._base = this._config;
    this._entities = entities;
    this._built = false;
    this._themeKey = null;
    this.shadowRoot.innerHTML = "";
    if (this._hass) this._build();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    this._applyTheme();
    // Switching to or from a Bubble theme changes the layout, not only colours.
    if (this._built && this._resolveStyle() !== this._style) this._built = false;
    if (!this._built) this._build();
    this._update();
  }

  /* ---------------------------------------------------------------- theme */

  _themeName() {
    const c = this._base;
    if (c.theme) return c.theme;
    const h = this._hass || {};
    const selected = h.selectedTheme && h.selectedTheme.theme;
    return selected || (h.themes && h.themes.theme) || "";
  }

  /* `auto` picks the Bubble layout when the theme in effect is made for
   * Bubble Card. That is read from the variables that actually reach the
   * card, so it works whether the theme is set on the card, the view, the
   * dashboard or the profile. --bubble-default-color is left out on
   * purpose: Bubble Card sets it on every page once it is installed. */
  _resolveStyle() {
    const style = this._base.card_style;
    if (style === "bubble" || style === "theme") return style;
    if (/bubble/i.test(this._themeName())) return "bubble";
    if (!this.isConnected) return this._style || "theme";
    const css = getComputedStyle(this);
    const bubbleVars = [
      "--bubble-main-background-color",
      "--bubble-accent-color",
      "--bubble-border-radius",
      "--bubble-secondary-background-color",
      "--bubble-media-player-main-background-color",
    ];
    return bubbleVars.some((v) => css.getPropertyValue(v).trim())
      ? "bubble"
      : "theme";
  }

  /* Like the `theme` option of Home Assistant's own cards: the theme's
   * variables are set on the card, so it looks the way that theme looks
   * whatever the dashboard uses. Themes with light and dark modes follow
   * the mode Home Assistant is in. */
  _applyTheme() {
    const name = this._base.theme;
    const themes = this._hass && this._hass.themes;
    const dark = !!(themes && themes.darkMode);
    const key = name ? `${name}|${dark}` : "";
    if (key === this._themeKey) return;
    this._themeKey = key;

    for (const prop of this._themeProps || []) this.style.removeProperty(prop);
    this._themeProps = [];
    const theme = name && themes && themes.themes && themes.themes[name];
    if (!theme) return;

    const vars = { ...theme };
    delete vars.modes;
    if (theme.modes) Object.assign(vars, theme.modes[dark ? "dark" : "light"] || {});
    for (const [k, v] of Object.entries(vars)) {
      if (v === null || typeof v === "object") continue;
      const prop = `--${k}`;
      this.style.setProperty(prop, String(v));
      this._themeProps.push(prop);
    }
  }

  /* The Bubble layout has defaults of its own -- one row, no artwork
   * behind it, no progress bar, Bubble's buttons -- but anything set in
   * the config still wins. */
  /* More than three buttons do not fit beside the title in a 56px row, so
   * they move to a row of their own at the bottom, full width, like Bubble
   * Card's main_buttons_position: bottom. */
  _bubbleBottom(c) {
    if (c.bubble_buttons === "bottom") return true;
    if (c.bubble_buttons === "inline") return false;
    return c.controls.length > 3;
  }

  /* What the Bubble layout needs: a 44px chip row when there are chips,
   * Bubble's 56px row (or a 44px title row over a 46px button row), and a
   * little more room for a thumbnail so it is more than an icon. */
  _bubbleHeight(c) {
    const chips =
      c.show_chips === "always" ||
      (c.show_chips === "auto" && this._entities.length > 1);
    let height = (chips ? 44 : 0) + (this._bubbleBottom(c) ? 90 : 56);
    if (!chips && c.show_cover) height = Math.max(height, 72);
    return height;
  }

  _effectiveConfig(style) {
    const base = this._base;
    if (style !== "bubble") return base;
    const raw = this._raw || {};
    const c = { ...base };
    const unset = (key) => raw[key] === undefined;
    if (unset("artwork")) c.artwork = "none";
    if (unset("show_progress")) c.show_progress = false;
    if (unset("controls")) c.controls = ["prev", "next", "play"];
    if (unset("icon_color")) c.icon_color = "text";
    if (unset("idle_height")) c.idle_height = 56;
    if (unset("blur")) c.blur = 50;
    // A height from the config is a minimum here: the rows have fixed
    // sizes, and a card cut shorter would lose its buttons.
    const needed = this._bubbleHeight(c);
    c.bubbleHeight = unset("height")
      ? needed
      : Math.max(needed, Number(c.height) || 0);
    c.bubbleBottom = this._bubbleBottom(c);
    // The thumbnail fills the card's height on the right, inset like the
    // round icon it replaces.
    if (c.show_cover) c.cover_size = Math.max(32, c.bubbleHeight - 16);
    return c;
  }

  getCardSize() {
    const height = (this._config && this._config.height) || 132;
    return Math.max(2, Math.ceil(height / 50));
  }

  connectedCallback() {
    this._startTicker();
    if (typeof ResizeObserver === "function") {
      if (!this._resizeObserver) {
        this._resizeObserver = new ResizeObserver(() => this._checkOverflow());
      }
      this._resizeObserver.observe(this);
    }
    if (this._built) {
      // The theme that reaches the card is only known once it is on the page.
      if (this._resolveStyle() !== this._style) {
        this._built = false;
        if (this._hass) {
          this._build();
          this._update();
        }
      } else {
        this._checkOverflow();
      }
    }
  }

  disconnectedCallback() {
    this._stopTicker();
    if (this._resizeObserver) this._resizeObserver.disconnect();
  }

  /* ------------------------------------------------------ entity plumbing */

  _stateOf(entityId) {
    return this._hass && this._hass.states
      ? this._hass.states[entityId]
      : undefined;
  }

  /* The chip the user picked wins, until that player stops. Otherwise the
   * first player that is actually playing something. */
  _activeEntity() {
    const ids = this._entities.map((e) => e.entity);
    const isActive = (id) =>
      ACTIVE_STATES.includes(stateName(this._stateOf(id)));

    if (this._selected && isActive(this._selected)) return this._selected;

    const playing = ids.find(
      (id) => stateName(this._stateOf(id)) === "playing",
    );
    if (playing) return playing;

    if (this._selected && ids.includes(this._selected)) return this._selected;
    return ids.find(isActive) || ids[0];
  }

  _entityConfig(entityId) {
    return this._entities.find((e) => e.entity === entityId) || {};
  }

  _friendlyName(entityId) {
    const conf = this._entityConfig(entityId);
    if (conf.name) return conf.name;
    const stateObj = this._stateOf(entityId);
    return attrsOf(stateObj).friendly_name || entityId;
  }

  _artworkUrl(stateObj) {
    if (!stateObj) return null;
    const pic =
      stateObj.attributes.entity_picture_local ||
      stateObj.attributes.entity_picture;
    if (!pic) return null;
    // HA serves artwork from a relative path; anything else (data:, http:) is
    // already usable as-is.
    return pic.startsWith("/") ? `${location.origin}${pic}` : pic;
  }

  /* Live playback position, extrapolated from the last state update. */
  _position(stateObj) {
    if (!stateObj) return null;
    const { media_position, media_position_updated_at, media_duration } =
      stateObj.attributes;
    if (media_position === undefined || !media_duration) return null;

    let position = media_position;
    if (stateObj.state === "playing" && media_position_updated_at) {
      const since =
        (Date.now() - new Date(media_position_updated_at).getTime()) / 1000;
      position += Math.max(0, since);
    }
    return {
      position: Math.min(position, media_duration),
      duration: media_duration,
    };
  }

  /* ------------------------------------------------------------- services */

  _call(domain, service, data) {
    this._hass.callService(domain, service, data);
  }

  _mediaCall(service, extra = {}) {
    const entityId = this._activeEntity();
    if (!entityId) return;
    this._call("media_player", service, { entity_id: entityId, ...extra });
  }

  _handleAction(actionConfig, entityId) {
    const config = actionConfig || { action: "none" };
    switch (config.action) {
      case "none":
        break;
      case "more-info":
        fireEvent(this, "hass-more-info", {
          entityId: config.entity || entityId || this._activeEntity(),
        });
        break;
      case "navigate":
        if (!config.navigation_path) break;
        history.pushState(null, "", config.navigation_path);
        fireEvent(window, "location-changed", { replace: false });
        break;
      case "url":
        if (config.url_path) window.open(config.url_path);
        break;
      case "toggle":
        if (config.entity) {
          this._call("homeassistant", "toggle", { entity_id: config.entity });
        }
        break;
      case "call-service":
      case "perform-action": {
        const target = config.service || config.perform_action;
        if (!target) break;
        const [domain, service] = target.split(".");
        if (!domain || !service) break;
        this._call(domain, service, {
          ...(config.data || config.service_data || {}),
          ...(config.target || {}),
        });
        break;
      }
      default:
        break;
    }
  }

  /* ---------------------------------------------------------------- build */

  _build() {
    this._style = this._resolveStyle();
    this._config = this._effectiveConfig(this._style);
    const c = this._config;
    const root = this.shadowRoot;
    root.innerHTML = "";

    const style = document.createElement("style");
    style.textContent = this._css();
    root.appendChild(style);

    const card = document.createElement("ha-card");
    card.className = this._style === "bubble" ? "card bubble" : "card";
    if (c.bubbleBottom) card.classList.add("bubble-bottom");
    card.innerHTML = `
      <div class="surface"></div>
      <div class="bg"></div>
      <div class="scrim"></div>
      <div class="cover"></div>
      <div class="content">
        <div class="chips"></div>
        <div class="spacer"></div>
        <div class="icon"></div>
        <div class="info"><div class="marquee"><span class="text"></span></div><div class="sub"></div></div>
        <div class="row">
          <div class="controls"></div>
          <div class="times"></div>
        </div>
        <div class="volume"><input type="range" min="0" max="100" step="1" /></div>
      </div>
      <div class="progress"><div class="fill"></div></div>
      <div class="browse">
        <div class="b-bar">
          <label class="b-field">
            <svg viewBox="0 0 24 24"><path d="${ICONS.search}"/></svg>
            <input type="search" autocomplete="off" spellcheck="false" />
          </label>
          <button type="button" class="b-filter"></button>
          <button type="button" class="b-close" aria-label="Close">
            <svg viewBox="0 0 24 24"><path d="${ICONS.close}"/></svg>
          </button>
        </div>
        <div class="b-list"></div>
      </div>
    `;
    root.appendChild(card);

    this._els = {
      card,
      bg: card.querySelector(".bg"),
      cover: card.querySelector(".cover"),
      chips: card.querySelector(".chips"),
      info: card.querySelector(".info"),
      marquee: card.querySelector(".marquee"),
      text: card.querySelector(".text"),
      sub: card.querySelector(".sub"),
      icon: card.querySelector(".icon"),
      controls: card.querySelector(".controls"),
      times: card.querySelector(".times"),
      volume: card.querySelector(".volume"),
      slider: card.querySelector(".volume input"),
      progress: card.querySelector(".progress"),
      fill: card.querySelector(".fill"),
      browse: card.querySelector(".browse"),
      search: card.querySelector(".browse input"),
      filter: card.querySelector(".b-filter"),
      list: card.querySelector(".b-list"),
      buttons: {},
    };

    if (c.show_cover) {
      const tokens = String(c.cover_position).toLowerCase().split(/\s+/);
      const vertical = tokens.includes("top") ? "top" : "bottom";
      const horizontal = tokens.includes("left") ? "left" : "right";
      card.classList.add("has-cover", `cover-${vertical}`, `cover-${horizontal}`);
      // A thumbnail taller than the room under the chip row reaches up into
      // it, so the chips have to stop short of it as well.
      const chipRow = 44;
      if (c.cover_size > c.height - COVER_INSET - chipRow) {
        card.classList.add("cover-tall");
      }
    }

    this._buildChips();
    this._buildControls();
    this._buildBrowse();

    this._els.icon.addEventListener("click", (ev) => {
      ev.stopPropagation();
      this._handleAction(c.tap_action);
    });

    // Card-level tap / hold on the artwork itself.
    const surface = card.querySelector(".scrim");
    surface.addEventListener("pointerdown", () => {
      this._holdTimer = window.setTimeout(() => {
        this._holdTimer = null;
        this._handleAction(c.hold_action);
      }, 500);
    });
    const cancelHold = () => {
      if (this._holdTimer) {
        clearTimeout(this._holdTimer);
        this._holdTimer = null;
        return true;
      }
      return false;
    };
    surface.addEventListener("pointerleave", cancelHold);
    surface.addEventListener("pointerup", () => {
      if (cancelHold()) this._handleAction(c.tap_action);
    });

    if (c.show_progress && c.seek) {
      this._els.progress.addEventListener("click", (ev) => this._seek(ev));
    }

    this._els.slider.addEventListener("change", (ev) => {
      this._mediaCall("volume_set", {
        volume_level: Number(ev.target.value) / 100,
      });
    });

    this._built = true;
    this._startTicker();
  }

  _buildChips() {
    const c = this._config;
    const container = this._els.chips;
    container.innerHTML = "";
    this._els.chipEls = {};

    for (const conf of this._entities) {
      const chip = document.createElement("button");
      chip.className = "chip";
      chip.type = "button";
      chip.innerHTML = `
        <span class="chip-art"></span>
        <span class="chip-name"></span>
        <span class="eq"><i></i><i></i><i></i></span>
      `;
      if (!c.chip_labels) chip.classList.add("no-label");
      if (!c.chip_artwork) chip.classList.add("no-art");

      chip.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._selected = conf.entity;
        this._update();
      });
      chip.addEventListener("contextmenu", (ev) => {
        ev.preventDefault();
        fireEvent(this, "hass-more-info", { entityId: conf.entity });
      });

      container.appendChild(chip);
      this._els.chipEls[conf.entity] = {
        root: chip,
        art: chip.querySelector(".chip-art"),
        name: chip.querySelector(".chip-name"),
      };
    }
  }

  _buildControls() {
    const c = this._config;
    const container = this._els.controls;
    container.innerHTML = "";
    this._els.buttons = {};

    for (const type of c.controls) {
      const button = document.createElement("button");
      button.className = `btn btn-${type}`;
      button.type = "button";
      button.innerHTML = `<svg viewBox="0 0 24 24"><path d=""/></svg>`;
      button.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._press(type);
      });
      container.appendChild(button);
      this._els.buttons[type] = {
        root: button,
        path: button.querySelector("path"),
      };
    }

    if (c.browse !== "never") {
      const button = document.createElement("button");
      button.className = "btn btn-browse";
      button.type = "button";
      button.setAttribute("aria-label", "Choose something to play");
      button.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICONS.browse}"/></svg>`;
      button.addEventListener("click", (ev) => {
        ev.stopPropagation();
        this._openBrowse();
      });
      container.appendChild(button);
      this._els.browseButton = button;
    }
  }

  /* --------------------------------------------------------------- update */

  _update() {
    if (!this._built || !this._hass) return;
    const c = this._config;
    const entityId = this._activeEntity();
    const stateObj = this._stateOf(entityId);
    const state = stateName(stateObj) || "unavailable";
    const idle = !ACTIVE_STATES.includes(state);

    if (idle && c.idle === "hide") {
      this.style.display = "none";
      return;
    }
    this.style.display = "";
    this._compact = idle && c.idle === "compact";
    this._els.card.classList.toggle("compact", this._compact);
    this._applyHeight();
    this._els.card.classList.toggle("idle", idle);
    this._els.card.classList.toggle("dim-idle", idle && c.idle === "dim");

    this._updateBackground(stateObj);
    this._updateText(entityId, stateObj, idle);
    this._updateChips(entityId);
    this._updateControls(stateObj, state);
    this._updateProgress(stateObj);
    this._updateVolume(stateObj);
    this._updateBrowseButton(entityId, idle);
  }

  _updateBackground(stateObj) {
    const url = this._artworkUrl(stateObj);
    const next = url ? `url("${url}")` : "none";

    if (this._config.artwork !== "none") {
      if (this._els.bg.style.backgroundImage !== next) {
        this._els.bg.style.backgroundImage = next;
      }
      this._els.card.classList.toggle("no-art", !url);
    }

    if (this._style === "bubble") {
      const icon = this._els.icon;
      if (icon.style.backgroundImage !== next) icon.style.backgroundImage = next;
      icon.classList.toggle("has-img", !!url);
      if (!url && !icon.innerHTML) {
        icon.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICONS.speaker}"/></svg>`;
      }
    }

    if (this._config.show_cover) {
      if (this._els.cover.style.backgroundImage !== next) {
        this._els.cover.style.backgroundImage = next;
      }
      this._els.cover.classList.toggle("hidden", !url);
    }
  }

  _updateText(entityId, stateObj, idle) {
    const c = this._config;
    const attrs = attrsOf(stateObj);
    const values = {
      title: attrs.media_title || "",
      artist: attrs.media_artist || attrs.media_album_artist || "",
      album: attrs.media_album_name || "",
      series: attrs.media_series_title || "",
      channel: attrs.media_channel || "",
      app: attrs.app_name || "",
      name: this._friendlyName(entityId),
      state: stateName(stateObj) || "",
    };

    let text;
    let sub = "";
    if (this._style === "bubble") {
      // Bubble's two lines: the title in bold, the artist under it.
      const playingSomething = !idle && values.title;
      text = playingSomething ? values.title : values.name;
      sub = playingSomething ? values.artist || values.album || values.name : "";
    } else {
      const template = idle || !values.title ? c.idle_format : c.title_format;
      text = renderTemplate(template, values) || values.name;
    }
    if (this._els.sub.textContent !== sub) this._els.sub.textContent = sub;

    if (this._els.text.textContent !== text) {
      this._els.text.textContent = text;
      this._applyMarquee();
    }
  }

  _applyMarquee() {
    const el = this._els.marquee;
    el.classList.remove("scroll");
    if (!this._config.marquee) return;

    requestAnimationFrame(() => {
      const overflow = this._els.text.scrollWidth - el.clientWidth;
      if (overflow <= 4) return;
      el.style.setProperty("--marquee-distance", `${overflow + 16}px`);
      el.style.setProperty(
        "--marquee-duration",
        `${Math.max(6, (overflow + 16) / 24)}s`,
      );
      el.classList.add("scroll");
    });
  }

  _chipsVisible() {
    const c = this._config;
    return (
      c.show_chips === "always" ||
      (c.show_chips === "auto" && this._entities.length > 1)
    );
  }

  _updateChips(activeId) {
    const c = this._config;
    const visible = this._chipsVisible();
    this._els.chips.style.display = visible ? "" : "none";
    this._els.card.classList.toggle("no-chips", !visible);
    if (!visible) return;

    for (const conf of this._entities) {
      const els = this._els.chipEls[conf.entity];
      if (!els) continue;
      const stateObj = this._stateOf(conf.entity);
      const state = stateName(stateObj) || "unavailable";

      const inactive = !ACTIVE_STATES.includes(state);
      els.root.classList.toggle("active", conf.entity === activeId);
      els.root.classList.toggle("playing", state === "playing");
      els.root.classList.toggle("off", inactive);
      // The player being controlled keeps its chip even when it goes quiet,
      // otherwise the controls would point at something you cannot see.
      els.root.classList.toggle(
        "gone",
        c.hide_inactive && inactive && conf.entity !== activeId,
      );

      const name = this._friendlyName(conf.entity);
      if (els.name.textContent !== name) els.name.textContent = name;
      els.root.title = name;

      if (c.chip_artwork) {
        const url = this._artworkUrl(stateObj);
        const next = url ? `url("${url}")` : "";
        if (els.art.style.backgroundImage !== next) {
          els.art.style.backgroundImage = next;
        }
        els.art.classList.toggle("fallback", !url);
        if (!url && !els.art.innerHTML) {
          els.art.innerHTML = `<svg viewBox="0 0 24 24"><path d="${ICONS.speaker}"/></svg>`;
        } else if (url) {
          els.art.innerHTML = "";
        }
      }
    }

    this._checkOverflow();
  }

  /* Whether the chips run past the edge can only be measured once the card
   * is on the page and laid out, and it changes with the card's width, so
   * measure after the frame and again whenever the card is resized. */
  _checkOverflow() {
    if (this._overflowFrame) return;
    this._overflowFrame = requestAnimationFrame(() => {
      this._overflowFrame = null;
      const chips = this._els.chips;
      if (!chips) return;
      chips.classList.toggle(
        "overflowing",
        chips.scrollWidth > chips.clientWidth + 2,
      );
    });
  }

  _updateControls(stateObj, state) {
    const c = this._config;
    const favorited =
      c.favorite_entity &&
      stateName(this._stateOf(c.favorite_entity)) === "on";

    const live = c.live_controls && isLive(stateObj);
    // On a live stream the play button already stops, so a separate stop
    // button would be a duplicate; prev/next have nothing to skip to.
    const playStops = live && c.controls.includes("play");

    for (const type of c.controls) {
      const els = this._els.buttons[type];
      if (!els) continue;
      let path = ICONS[type];
      let disabled = !stateObj;
      const hidden =
        (live && (type === "next" || type === "prev")) ||
        (playStops && type === "stop");

      switch (type) {
        case "play":
          if (live) {
            path =
              state === "playing" || state === "buffering"
                ? ICONS.stop
                : ICONS.play;
          } else {
            path = state === "playing" ? ICONS.pause : ICONS.play;
          }
          disabled = disabled || !supports(stateObj, SUPPORT.PLAY | SUPPORT.PAUSE);
          break;
        case "next":
          disabled = disabled || !supports(stateObj, SUPPORT.NEXT_TRACK);
          break;
        case "prev":
          disabled = disabled || !supports(stateObj, SUPPORT.PREVIOUS_TRACK);
          break;
        case "stop":
          disabled = disabled || !ACTIVE_STATES.includes(state);
          break;
        case "favorite":
          path = favorited ? ICONS.heart : ICONS.heartOutline;
          els.root.classList.toggle("on", !!favorited);
          disabled = false;
          break;
        case "volume_down":
        case "volume_up": {
          const up = type === "volume_up";
          path = up ? ICONS.volumeUp : ICONS.volumeDown;
          const canSet = supports(stateObj, SUPPORT.VOLUME_SET);
          const level = attrsOf(stateObj).volume_level;
          disabled =
            disabled || !(canSet || supports(stateObj, SUPPORT.VOLUME_STEP));
          // Dim the end of the range instead of letting it look live.
          if (!disabled && canSet && typeof level === "number") {
            disabled = up ? level >= 0.999 : level <= 0.001;
          }
          break;
        }
        case "shuffle":
          path = ICONS.shuffle;
          els.root.classList.toggle("on", !!attrsOf(stateObj).shuffle);
          disabled = disabled || !supports(stateObj, SUPPORT.SHUFFLE_SET);
          break;
        case "repeat": {
          const repeat = attrsOf(stateObj).repeat || "off";
          path = repeat === "one" ? ICONS.repeatOne : ICONS.repeat;
          els.root.classList.toggle("on", repeat !== "off");
          disabled = disabled || !supports(stateObj, SUPPORT.REPEAT_SET);
          break;
        }
        default:
          break;
      }

      if (els.path.getAttribute("d") !== path) els.path.setAttribute("d", path);
      els.root.classList.toggle("disabled", disabled);
      els.root.classList.toggle("hidden", hidden);
    }
  }

  _updateProgress(stateObj) {
    const c = this._config;
    if (!c.show_progress) {
      this._els.progress.style.display = "none";
      this._els.times.style.display = "none";
      return;
    }

    const progress = this._position(stateObj);
    this._els.progress.style.display = progress ? "" : "none";
    if (progress) {
      const ratio = progress.duration
        ? Math.min(1, progress.position / progress.duration)
        : 0;
      this._els.fill.style.transform = `scaleX(${ratio})`;
    }

    if (!c.show_timestamps || !progress) {
      this._els.times.style.display = "none";
      return;
    }
    this._els.times.style.display = "";
    const label = `${formatTime(progress.position)} / ${formatTime(progress.duration)}`;
    if (this._els.times.textContent !== label) {
      this._els.times.textContent = label;
    }
  }

  _updateVolume(stateObj) {
    const c = this._config;
    const canSet = c.show_volume && supports(stateObj, SUPPORT.VOLUME_SET);
    this._els.volume.style.display = canSet ? "" : "none";
    if (!canSet) return;
    const level = Math.round((stateObj.attributes.volume_level || 0) * 100);
    if (document.activeElement !== this._els.slider) {
      this._els.slider.value = String(level);
    }
  }

  /* ------------------------------------------------------------- actions */

  _press(type) {
    const c = this._config;
    const entityId = this._activeEntity();
    const stateObj = this._stateOf(entityId);

    switch (type) {
      case "play": {
        const s = stateName(stateObj);
        const running = s === "playing" || s === "buffering";
        // Stopping a live stream and starting it again rejoins it live;
        // pausing would resume minutes behind.
        if (running && c.live_controls && isLive(stateObj)) {
          this._mediaCall("media_stop");
        } else {
          this._mediaCall("media_play_pause");
        }
        break;
      }
      case "next":
        this._mediaCall("media_next_track");
        break;
      case "prev":
        this._mediaCall("media_previous_track");
        break;
      case "stop":
        if (c.stop_behavior === "turn_off") this._mediaCall("turn_off");
        else this._mediaCall("media_stop");
        break;
      case "power":
        this._mediaCall(
          ACTIVE_STATES.includes(stateName(stateObj)) ? "turn_off" : "turn_on",
        );
        break;
      case "shuffle":
        this._mediaCall("shuffle_set", {
          shuffle: !attrsOf(stateObj).shuffle,
        });
        break;
      case "repeat": {
        const order = ["off", "all", "one"];
        const current = attrsOf(stateObj).repeat || "off";
        const next = order[(order.indexOf(current) + 1) % order.length];
        this._mediaCall("repeat_set", { repeat: next });
        break;
      }
      case "volume_down":
        this._stepVolume(stateObj, -1);
        break;
      case "volume_up":
        this._stepVolume(stateObj, 1);
        break;
      case "favorite":
        this._favorite(entityId);
        break;
      default:
        break;
    }
  }

  /* Home Assistant's own volume_up/volume_down step by whatever the
   * integration decided, which is usually far too coarse. Set the level
   * outright where the player allows it, and fall back to the services only
   * for players that cannot take an absolute level. */
  _stepVolume(stateObj, direction) {
    const step = Number(this._config.volume_step) || 0.05;

    if (!supports(stateObj, SUPPORT.VOLUME_SET)) {
      this._mediaCall(direction > 0 ? "volume_up" : "volume_down");
      return;
    }

    const current = Number(attrsOf(stateObj).volume_level) || 0;
    const next = Math.min(1, Math.max(0, current + direction * step));
    if (Math.abs(next - current) < 0.0005) return;

    // Round to whole percent so repeated presses cannot drift.
    this._mediaCall("volume_set", { volume_level: Math.round(next * 100) / 100 });
  }

  _favorite(entityId) {
    const c = this._config;
    const favoriteButton = this._els.buttons.favorite;
    const button = favoriteButton && favoriteButton.root;
    if (button) {
      button.classList.remove("pulse");
      void button.offsetWidth; // restart the animation
      button.classList.add("pulse");
    }

    if (c.favorite_action) {
      this._handleAction(c.favorite_action, entityId);
      return;
    }
    if (c.favorite_entity) {
      this._call("homeassistant", "toggle", { entity_id: c.favorite_entity });
      return;
    }
    // Nothing wired up: tell the user instead of silently doing nothing.
    fireEvent(this, "hass-notification", {
      message:
        "Minimal Music Player: set `favorite_action` (or `favorite_entity`) to make the heart do something.",
    });
  }

  _seek(ev) {
    const stateObj = this._stateOf(this._activeEntity());
    if (!supports(stateObj, SUPPORT.SEEK)) return;
    const progress = this._position(stateObj);
    if (!progress) return;

    const rect = this._els.progress.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width));
    this._mediaCall("media_seek", {
      seek_position: Math.round(ratio * progress.duration),
    });
  }

  /* --------------------------------------------------------------- browse */

  _buildBrowse() {
    const els = this._els;
    els.browse.addEventListener("click", (ev) => ev.stopPropagation());
    els.browse.addEventListener("pointerdown", (ev) => ev.stopPropagation());
    els.card.querySelector(".b-close").addEventListener("click", () =>
      this._closeBrowse(),
    );
    els.filter.addEventListener("click", () => {
      const i = BROWSE_ORDER.indexOf(this._browseFilter);
      this._browseFilter = BROWSE_ORDER[(i + 1) % BROWSE_ORDER.length];
      this._refreshBrowse();
    });
    // Keys typed here belong to the field, not to Home Assistant's
    // dashboard shortcuts.
    els.search.addEventListener("keydown", (ev) => {
      ev.stopPropagation();
      if (ev.key === "Escape") this._closeBrowse();
      if (ev.key === "Enter") {
        const first = els.list.querySelector(".b-item");
        if (first) first.click();
      }
    });
    els.search.addEventListener("input", () => {
      clearTimeout(this._browseTimer);
      this._browseTimer = window.setTimeout(() => this._refreshBrowse(), 350);
    });
  }

  /* Music Assistant players are recognised from the entity registry entry
   * the frontend already holds. Null when that is not available (very old
   * Home Assistant), in which case the button is offered and the lookup on
   * open decides. */
  _isMusicAssistant(entityId) {
    const reg = this._hass && this._hass.entities;
    if (!reg) return null;
    const entry = reg[entityId];
    return !!entry && entry.platform === "music_assistant";
  }

  _updateBrowseButton(entityId, idle) {
    const button = this._els.browseButton;
    if (!button) return;
    const mode = this._config.browse;
    const show =
      this._isMusicAssistant(entityId) !== false &&
      (mode === "always" || idle);
    button.classList.toggle("hidden", !show);
    if (this._browsing && this._isMusicAssistant(entityId) === false) {
      this._closeBrowse();
    }
  }

  _configEntry(entityId) {
    if (!this._entryIds[entityId]) {
      this._entryIds[entityId] = this._hass
        .callWS({ type: "config/entity_registry/get", entity_id: entityId })
        .then((entry) => {
          if (!entry || entry.platform !== "music_assistant") {
            const err = new Error("not a Music Assistant player");
            err.notMusicAssistant = true;
            throw err;
          }
          return entry.config_entry_id;
        });
      // Do not cache a failure: the next open should try again.
      this._entryIds[entityId].catch(() => {
        delete this._entryIds[entityId];
      });
    }
    return this._entryIds[entityId];
  }

  _maResponse(service, data) {
    return this._configEntry(this._activeEntity()).then((entryId) =>
      this._hass
        .callWS({
          type: "call_service",
          domain: "music_assistant",
          service,
          service_data: { config_entry_id: entryId, ...data },
          return_response: true,
        })
        .then((result) => (result && result.response) || {}),
    );
  }

  /* One place decides the card's height: the picker wins, then the compact
   * idle row, otherwise the configured height from the stylesheet. */
  _applyHeight() {
    const c = this._config;
    let height = "";
    if (this._browsing) {
      height = `${Math.max(c.height, Number(c.browse_height) || 0)}px`;
    } else if (this._compact) {
      height = `${Number(c.idle_height) || 52}px`;
    } else if (c.bubbleHeight) {
      height = `${c.bubbleHeight}px`;
    }
    if (this._els.card.style.height !== height) {
      this._els.card.style.height = height;
    }
  }

  _openBrowse() {
    if (this._browsing) return;
    const els = this._els;
    this._browsing = true;
    els.card.classList.add("browsing");
    this._applyHeight();
    els.search.value = "";
    els.search.placeholder = `Search · ${this._friendlyName(this._activeEntity())}`;
    this._refreshBrowse();
    // On a phone the keyboard would cover the recents you opened this for.
    const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
    if (!coarse) els.search.focus();
  }

  _closeBrowse() {
    if (!this._browsing) return;
    this._browsing = false;
    this._browseSeq++;
    clearTimeout(this._browseTimer);
    const els = this._els;
    els.card.classList.remove("browsing");
    this._applyHeight();
    els.search.blur();
    els.list.innerHTML = "";
  }

  _refreshBrowse() {
    const els = this._els;
    const filter = BROWSE_FILTERS[this._browseFilter];
    els.filter.textContent = filter.label;
    const query = els.search.value.trim();
    const seq = ++this._browseSeq;
    const current = () => this._browsing && seq === this._browseSeq;

    if (query.length < 2) {
      // Recents: what was started from this card first, topped up with what
      // Music Assistant last played.
      const local = loadRecent().filter((i) => filter.types.includes(i.media_type));
      this._renderBrowse(local, local.length ? "" : "Loading…");
      const types = filter.types.filter((t) => t === "playlist" || t === "radio");
      Promise.all(
        types.map((media_type) =>
          this._maResponse("get_library", {
            media_type,
            order_by: "last_played_desc",
            limit: 8,
          }).then((r) => r.items || []),
        ),
      )
        .then((lists) => {
          if (!current()) return;
          const merged = local.slice();
          const longest = Math.max(0, ...lists.map((l) => l.length));
          for (let i = 0; i < longest; i++) {
            for (const list of lists) if (list[i]) merged.push(list[i]);
          }
          this._renderBrowse(this._dedupe(merged).slice(0, RECENT_MAX), "Nothing played yet");
        })
        .catch((err) => {
          if (current()) this._renderBrowse(local, this._browseError(err));
        });
      return;
    }

    this._renderBrowse([], "Searching…");
    this._maResponse("search", {
      name: query,
      media_type: filter.types,
      limit: 5,
    })
      .then((result) => {
        if (!current()) return;
        const items = [];
        for (const type of filter.types) {
          for (const item of result[RESULT_KEYS[type]] || []) items.push(item);
        }
        this._renderBrowse(this._dedupe(items), "No results");
      })
      .catch((err) => {
        if (current()) this._renderBrowse([], this._browseError(err));
      });
  }

  _browseError(err) {
    return err && err.notMusicAssistant
      ? "This speaker is not a Music Assistant player"
      : "Music Assistant did not answer";
  }

  _dedupe(items) {
    const seen = {};
    return items.filter((item) => {
      if (!item || !item.uri || seen[item.uri]) return false;
      seen[item.uri] = true;
      return true;
    });
  }

  _renderBrowse(items, emptyText) {
    const list = this._els.list;
    list.innerHTML = "";
    list.scrollTop = 0;
    if (!items.length) {
      const empty = document.createElement("div");
      empty.className = "b-empty";
      empty.textContent = emptyText;
      list.appendChild(empty);
      return;
    }
    for (const item of items) {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "b-item";
      row.innerHTML = `
        <span class="b-art"><svg viewBox="0 0 24 24"><path d=""/></svg></span>
        <span class="b-text"><span class="b-name"></span><span class="b-sub"></span></span>
      `;
      const art = row.querySelector(".b-art");
      const url = imageUrl(item.image);
      row.querySelector("path").setAttribute(
        "d",
        item.media_type === "radio" ? ICONS.radio : ICONS.note,
      );
      if (url) {
        art.style.backgroundImage = `url("${url}")`;
        art.classList.add("has-img");
      }
      row.querySelector(".b-name").textContent = item.name || item.uri;
      row.querySelector(".b-sub").textContent = itemSubtitle(item);
      row.addEventListener("click", () => this._playItem(item));
      list.appendChild(row);
    }
  }

  _playItem(item) {
    const entityId = this._activeEntity();
    this._selected = entityId;
    this._call("music_assistant", "play_media", {
      entity_id: entityId,
      media_id: item.uri,
      media_type: item.media_type,
      enqueue: "replace",
    });
    saveRecent(item);
    this._closeBrowse();
  }

  /* --------------------------------------------------------------- ticker */

  _startTicker() {
    if (this._tick || !this._built) return;
    this._tick = window.setInterval(() => {
      if (!this._hass) return;
      const stateObj = this._stateOf(this._activeEntity());
      if (stateName(stateObj) === "playing") this._updateProgress(stateObj);
    }, 500);
  }

  _stopTicker() {
    if (this._tick) {
      clearInterval(this._tick);
      this._tick = null;
    }
  }

  /* ------------------------------------------------------------------ css */

  /* A number from the config wins; otherwise the corners come from the
   * theme, the way every other card on the dashboard gets them. */
  _radius() {
    const r = this._config.radius;
    if (r !== null && r !== undefined && r !== "" && !isNaN(Number(r))) {
      return `${Number(r)}px`;
    }
    return this._style === "bubble"
      ? "var(--bubble-media-player-border-radius, var(--bubble-border-radius, 28px))"
      : "var(--ha-card-border-radius, 12px)";
  }

  _css() {
    const c = this._config;
    const fit = c.artwork_fit === "contain" ? "contain" : "cover";
    return `
      :host {
        --mmp-accent: ${cssColor(c.accent, "#ffffff")};
        --mmp-icon-color: ${cssColor(c.icon_color, "#ffffff")};
        --mmp-height: ${c.height}px;
        --mmp-radius: ${this._radius()};
        --mmp-icon: ${c.control_size}px;
        --mmp-font: ${c.font_size}px;
        --mmp-cover: ${c.cover_size}px;
        --mmp-cover-radius: ${c.cover_radius}px;
        --mmp-cover-inset: ${COVER_INSET}px;
        --mmp-cover-space: calc(var(--mmp-cover) + var(--mmp-cover-inset) + 10px);
        display: block;
      }
      .card {
        display: block;
        position: relative;
        height: var(--mmp-height);
        border-radius: var(--mmp-radius);
        overflow: hidden;
        color: #fff;
        background: var(--card-background-color, #1c1c1c);
      }
      /* Fade the content, not the card: an opaque card keeps its own
         background instead of bleeding the dashboard through. */
      .card.dim-idle .content { opacity: 0.62; }
      .content { transition: opacity 220ms ease; }

      .bg {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background-size: ${fit};
        background-position: ${cssSafe(c.artwork_position)};
        background-repeat: no-repeat;
        filter: blur(${c.blur}px);
        transform: scale(${c.blur > 0 ? 1 + c.blur / 40 : 1});
        transition: background-image 400ms ease;
      }
      .card.no-art .bg {
        background: linear-gradient(135deg, #2b2b31, #17171a);
      }

      .scrim {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        background:
          ${
            c.gradient
              ? "linear-gradient(to top, rgba(0,0,0,.85) 0%, rgba(0,0,0,.45) 45%, rgba(0,0,0,.15) 75%, rgba(0,0,0,.35) 100%),"
              : ""
          }
          rgba(0, 0, 0, ${c.dim});
        cursor: pointer;
      }

      /* --------------------------------------------------- cover thumbnail */
      .cover {
        position: absolute;
        z-index: 1;
        width: var(--mmp-cover);
        height: var(--mmp-cover);
        border-radius: var(--mmp-cover-radius);
        background-size: cover;
        background-position: center;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.5);
        pointer-events: none;
        display: none;
        transition: opacity 300ms ease;
      }
      .card.has-cover .cover { display: block; }
      .cover.hidden { opacity: 0; }
      .cover-bottom .cover { bottom: var(--mmp-cover-inset); }
      .cover-top .cover { top: var(--mmp-cover-inset); }
      .cover-right .cover { right: var(--mmp-cover-inset); }
      .cover-left .cover { left: var(--mmp-cover-inset); }

      /* Keep text and controls clear of the thumbnail. */
      .cover-bottom.cover-right .info,
      .cover-bottom.cover-right .row,
      .cover-bottom.cover-right .volume { padding-right: var(--mmp-cover-space); }
      .cover-bottom.cover-left .info,
      .cover-bottom.cover-left .row,
      .cover-bottom.cover-left .volume { padding-left: var(--mmp-cover-space); }
      /* The chip row scrolls, so it needs a smaller box -- padding would let
         chips slide underneath the thumbnail. */
      .cover-top.cover-right .chips,
      .cover-tall.cover-right .chips { margin-right: var(--mmp-cover-space); }
      .cover-top.cover-left .chips,
      .cover-tall.cover-left .chips { margin-left: var(--mmp-cover-space); }

      .content {
        position: relative;
        height: 100%;
        display: flex;
        flex-direction: column;
        padding: 10px 12px ${c.show_progress ? 10 : 8}px;
        box-sizing: border-box;
        pointer-events: none;
      }
      .content > * + * { margin-top: 4px; }
      /* Sit above the progress bar's enlarged hit area so taps on the
         controls and the volume slider are never swallowed by it. */
      .content > * { pointer-events: auto; position: relative; z-index: 2; }
      .spacer { flex: 1 1 auto; min-height: 0; pointer-events: none; }

      /* ------------------------------------------------------------ chips */
      .chips {
        display: flex;
        overflow-x: auto;
        scrollbar-width: none;
        margin: -2px -2px 0;
        padding: 2px;
      }
      .chips::-webkit-scrollbar { display: none; }
      .chip + .chip { margin-left: 6px; }
      /* Hint that there are more speakers to the right. */
      .chips.overflowing {
        -webkit-mask-image: linear-gradient(to right, #000 84%, transparent 100%);
        mask-image: linear-gradient(to right, #000 84%, transparent 100%);
      }

      .chip {
        display: inline-flex;
        align-items: center;
        flex: 0 0 auto;
        max-width: 62%;
        padding: 3px 10px 3px 3px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.28);
        -webkit-backdrop-filter: blur(8px);
        backdrop-filter: blur(8px);
        color: rgba(255, 255, 255, 0.82);
        font: inherit;
        font-size: 12px;
        line-height: 1;
        cursor: pointer;
        transition: background 160ms ease, color 160ms ease, border-color 160ms ease;
      }
      .chip > * + * { margin-left: 6px; }
      .chip.gone { display: none; }
      .chip.no-label { padding: 3px; }
      .chip.no-label .chip-name { display: none; }
      .chip.no-art { padding-left: 10px; }
      .chip.no-art .chip-art { display: none; }
      .chip.off { opacity: 0.55; }
      .chip.active {
        background: rgba(255, 255, 255, 0.92);
        border-color: transparent;
        color: #101014;
      }

      .chip-art {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        flex: 0 0 auto;
        background-size: cover;
        background-position: center;
        background-color: rgba(255, 255, 255, 0.16);
        display: grid;
        place-items: center;
      }
      .chip-art svg { width: 13px; height: 13px; fill: currentColor; opacity: 0.75; }

      .chip-name {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .eq { display: none; align-items: flex-end; height: 10px; }
      .eq i + i { margin-left: 2px; }
      .chip.playing .eq { display: inline-flex; }
      .eq i {
        width: 2px;
        background: currentColor;
        border-radius: 1px;
        animation: eq 900ms ease-in-out infinite;
      }
      .eq i:nth-child(1) { height: 5px; animation-delay: -200ms; }
      .eq i:nth-child(2) { height: 9px; animation-delay: -600ms; }
      .eq i:nth-child(3) { height: 6px; animation-delay: -400ms; }
      @keyframes eq {
        0%, 100% { transform: scaleY(0.4); }
        50% { transform: scaleY(1); }
      }

      /* ------------------------------------------------------------- info */
      .info { min-width: 0; }
      .marquee {
        overflow: hidden;
        white-space: nowrap;
        -webkit-mask-image: linear-gradient(to right, #000 88%, transparent 100%);
        mask-image: linear-gradient(to right, #000 88%, transparent 100%);
      }
      .marquee .text {
        display: inline-block;
        font-size: var(--mmp-font);
        font-weight: 500;
        letter-spacing: 0.1px;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.55);
      }
      .marquee.scroll .text {
        animation: marquee var(--marquee-duration, 10s) linear infinite alternate;
      }
      @keyframes marquee {
        0%, 12% { transform: translateX(0); }
        88%, 100% { transform: translateX(calc(-1 * var(--marquee-distance, 0px))); }
      }

      /* --------------------------------------------------------- controls */
      .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .controls {
        display: flex;
        align-items: center;
      }
      /* 12px, not 14px: each button carries 2px of padding and -2px of
         margin, so this lands on the same 14px gap between the glyphs. */
      .btn.hidden { display: none; }
      /* Spacing after any visible button, so a hidden first button does
       * not leave a gap in front of the next one. */
      .btn:not(.hidden) ~ .btn { margin-left: 12px; }
      .btn {
        border: 0;
        background: none;
        padding: 2px;
        margin: -2px;
        cursor: pointer;
        color: var(--mmp-icon-color);
        line-height: 0;
        border-radius: 50%;
        transition: transform 120ms ease, opacity 160ms ease;
      }
      .btn svg {
        width: var(--mmp-icon);
        height: var(--mmp-icon);
        fill: currentColor;
        filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.5));
      }
      .btn:hover { transform: scale(1.08); }
      .btn:active { transform: scale(0.94); }
      .btn.disabled { opacity: 0.3; pointer-events: none; }
      .btn.on { color: var(--mmp-accent); }
      .btn.pulse { animation: pulse 420ms ease; }
      @keyframes pulse {
        40% { transform: scale(1.3); }
        100% { transform: scale(1); }
      }

      .times {
        margin-left: 8px;
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        opacity: 0.75;
        white-space: nowrap;
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
      }

      /* ----------------------------------------------------------- volume */
      .volume { display: flex; align-items: center; padding-top: 2px; }
      .volume input {
        -webkit-appearance: none;
        appearance: none;
        width: 100%;
        height: 3px;
        border-radius: 2px;
        background: rgba(255, 255, 255, 0.3);
        cursor: pointer;
      }
      .volume input::-webkit-slider-thumb {
        -webkit-appearance: none;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--mmp-accent);
      }
      .volume input::-moz-range-thumb {
        width: 11px;
        height: 11px;
        border: 0;
        border-radius: 50%;
        background: var(--mmp-accent);
      }

      /* --------------------------------------------------------- progress */
      .progress {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 3px;
        background: rgba(255, 255, 255, 0.18);
        cursor: ${c.seek ? "pointer" : "default"};
      }
      .progress::before {
        content: "";
        position: absolute;
        top: -8px;
        right: 0;
        bottom: 0;
        left: 0;
      }
      .fill {
        height: 100%;
        width: 100%;
        transform-origin: left center;
        transform: scaleX(0);
        background: var(--mmp-accent);
        transition: transform 500ms linear;
      }

      /* ----------------------------------------------------------- browse */
      .card { transition: height 200ms ease; }
      .browse {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: 3;
        display: none;
        flex-direction: column;
        padding: 10px 12px 8px;
        box-sizing: border-box;
        background: rgba(12, 12, 16, 0.72);
      }
      /* Blur the artwork itself rather than using backdrop-filter, which
         smears the hidden layers into streaks in Chrome. */
      .card.browsing .bg { filter: blur(20px); }
      .card.browsing .browse { display: flex; }
      .card.browsing .content,
      .card.browsing .progress,
      .card.browsing .cover { visibility: hidden; }

      .b-bar { display: flex; align-items: center; flex: 0 0 auto; }
      .b-bar > * + * { margin-left: 6px; }
      .b-field {
        flex: 1 1 auto;
        min-width: 0;
        display: flex;
        align-items: center;
        height: 30px;
        padding: 0 10px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.12);
      }
      .b-field svg { width: 16px; height: 16px; fill: currentColor; opacity: 0.6; flex: 0 0 auto; }
      .b-field input {
        flex: 1 1 auto;
        min-width: 0;
        margin-left: 6px;
        border: 0;
        outline: 0;
        background: none;
        color: inherit;
        font: inherit;
        font-size: 14px;
        -webkit-appearance: none;
        appearance: none;
      }
      .b-field input::placeholder { color: rgba(255, 255, 255, 0.5); }
      .b-field input::-webkit-search-cancel-button { display: none; }
      .b-filter,
      .b-close {
        flex: 0 0 auto;
        height: 30px;
        border: 0;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.12);
        color: inherit;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .b-filter { padding: 0 11px; min-width: 52px; }
      .b-close { width: 30px; padding: 0; line-height: 0; }
      .b-close svg { width: 16px; height: 16px; fill: currentColor; }

      .b-list {
        flex: 1 1 auto;
        min-height: 0;
        margin: 8px -6px 0;
        overflow-y: auto;
        scrollbar-width: none;
        /* Hint that the list goes on below the edge. */
        -webkit-mask-image: linear-gradient(to bottom, #000 85%, transparent 100%);
        mask-image: linear-gradient(to bottom, #000 85%, transparent 100%);
      }
      .b-list::-webkit-scrollbar { display: none; }
      .b-empty { padding: 10px 6px; font-size: 13px; opacity: 0.6; }
      .b-item {
        display: flex;
        align-items: center;
        width: 100%;
        padding: 5px 6px;
        border: 0;
        border-radius: 10px;
        background: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .b-item:hover { background: rgba(255, 255, 255, 0.1); }
      /* Own rule: an unknown pseudo-class would drop :hover with it. */
      .b-item:focus-visible { background: rgba(255, 255, 255, 0.1); outline: 0; }
      .b-art {
        width: 34px;
        height: 34px;
        flex: 0 0 auto;
        border-radius: 6px;
        background-color: rgba(255, 255, 255, 0.12);
        background-size: cover;
        background-position: center;
        display: grid;
        place-items: center;
      }
      .b-art svg { width: 18px; height: 18px; fill: currentColor; opacity: 0.6; }
      .b-art.has-img svg { display: none; }
      .b-text { display: flex; flex-direction: column; min-width: 0; margin-left: 10px; }
      .b-name, .b-sub { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .b-name { font-size: 14px; }
      .b-sub { font-size: 11px; opacity: 0.6; margin-top: 2px; }

      /* ---------------------------------------------------- compact idle
         Nothing playing: one low row with the speakers and the button to
         pick something. No text line unless there are no chips to name
         the speaker, no transport buttons, no bar. */
      .card.compact .content {
        flex-direction: row;
        align-items: center;
        padding: 0 10px 0 12px;
      }
      .card.compact .content > * + * { margin-top: 0; margin-left: 8px; }
      .card.compact .chips { flex: 1 1 auto; min-width: 0; margin: 0; }
      .card.compact .spacer,
      .card.compact .volume,
      .card.compact .times,
      .card.compact .progress,
      .card.compact .cover { display: none; }
      .card.compact .info { display: none; flex: 1 1 auto; }
      .card.compact.no-chips .info { display: block; }
      .card.compact .row { flex: 0 0 auto; margin-left: auto; }
      .card.compact .controls .btn { display: none; }
      .card.compact .controls .btn.btn-browse { display: inline-flex; margin-left: 0; }
      .card.compact .controls .btn.btn-browse.hidden { display: none; }

      /* Only the Bubble layout uses these. */
      .icon, .sub, .surface { display: none; }

      /* ------------------------------------------------------ bubble style
         Bubble Card's media player: a 56px row in the theme's colours with
         a round cover, title and artist on two lines and round buttons, the
         play button filled with the accent. Every colour and radius reads
         Bubble Card's own variables first, so a Bubble dashboard styles it
         the same way it styles the rest. */
      .card.bubble {
        --mmp-bubble-accent: var(--bubble-accent-color, var(--bubble-default-color, rgb(5, 107, 184)));
        --mmp-bubble-sub: var(--bubble-sub-button-background-color, var(--bubble-secondary-background-color, var(--card-background-color, var(--ha-card-background, rgba(127, 127, 127, 0.2)))));
        background: var(--bubble-media-player-main-background-color, var(--bubble-main-background-color, var(--background-color-2, var(--secondary-background-color, #2b2b31))));
        color: var(--primary-text-color, #fff);
        box-shadow: var(--bubble-media-player-box-shadow, var(--bubble-box-shadow, none));
        border: var(--bubble-border, none);
      }
      /* Glass themes (Frosted Glass and the like) publish their blur and
         tint as variables and leave the card itself transparent; this layer
         paints them, so the card turns to glass without card-mod. Themes
         without them get nothing from it. */
      .card.bubble .surface {
        display: block;
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        border-radius: inherit;
        pointer-events: none;
        background: var(--ha-card-glass-tint, transparent);
        box-shadow: var(--ha-card-glass-inset-shadow, none);
        -webkit-backdrop-filter: var(--ha-card-backdrop-filter, none);
        backdrop-filter: var(--ha-card-backdrop-filter, none);
      }
      /* Bubble's cover_background: the artwork blurred and half faded. */
      .card.bubble .bg { opacity: 0.5; }
      .card.bubble.no-art .bg { background: none; }
      .card.bubble .scrim { background: none; }
      /* A grid, not a wrapping row: the chips get a line of their own and
         cover, text and buttons always share the next one. When room runs
         out the title gives way, never the buttons. */
      .card.bubble .content {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        grid-template-rows: auto minmax(56px, 1fr) auto;
        grid-template-areas:
          "chips chips chips"
          "icon info row"
          "volume volume volume";
        align-items: center;
        padding: 0;
      }
      .card.bubble .chips { grid-area: chips; }
      .card.bubble .icon { grid-area: icon; }
      .card.bubble .info { grid-area: info; }
      .card.bubble .row { grid-area: row; }
      .card.bubble .volume { grid-area: volume; }
      .card.bubble .content > * + * { margin-top: 0; }
      .card.bubble .spacer,
      .card.bubble .cover { display: none; }

      /* Thumbnail: the full height of the card on the right, in place of
         the round icon. */
      .card.bubble { --mmp-cover-inset: 8px; }
      .card.bubble.has-cover .cover {
        display: block;
        top: var(--mmp-cover-inset);
        bottom: auto;
        border-radius: var(--bubble-media-player-icon-border-radius, var(--bubble-icon-border-radius, var(--mmp-cover-radius)));
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
      }
      .card.bubble.has-cover .icon { display: none; }
      /* The standard layout keeps its text clear of the thumbnail with
         padding; here the whole content box already stops short of it. */
      .card.bubble .info,
      .card.bubble .row,
      .card.bubble .volume { padding-left: 0; padding-right: 0; }
      .card.bubble.has-cover .info { margin-left: 16px; }
      .card.bubble.has-cover.cover-right .content { padding-right: calc(var(--mmp-cover) + 2 * var(--mmp-cover-inset)); }
      .card.bubble.has-cover.cover-left .content { padding-left: calc(var(--mmp-cover) + 2 * var(--mmp-cover-inset)); }
      .card.bubble.has-cover .chips { margin: 0; }
      .card.bubble .chips {
        flex: 0 0 100%;
        box-sizing: border-box;
        margin: 0;
        padding: 8px 8px 0;
      }
      .card.bubble .volume { flex: 0 0 100%; box-sizing: border-box; padding: 0 12px 8px; }
      .card.bubble .icon {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 38px;
        width: 38px;
        height: 38px;
        margin: 9px 4px 9px 9px;
        border-radius: var(--bubble-media-player-icon-border-radius, var(--bubble-icon-border-radius, var(--bubble-border-radius, 50%)));
        background-color: var(--bubble-media-player-icon-background-color, var(--bubble-icon-background-color, var(--mmp-bubble-sub)));
        background-size: cover;
        background-position: center;
        overflow: hidden;
        cursor: pointer;
      }
      .card.bubble .icon svg { width: 22px; height: 22px; fill: currentColor; opacity: 0.6; }
      .card.bubble .icon.has-img svg { display: none; }
      .card.bubble .info { flex: 1 1 0; min-width: 0; margin: 0 16px 0 4px; }
      .card.bubble .marquee .text {
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0;
        text-shadow: none;
      }
      .card.bubble .sub {
        display: block;
        margin-top: 2px;
        font-size: 12px;
        opacity: 0.7;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .card.bubble .sub:empty { display: none; }
      /* The row is Bubble's 56px whatever sits above it, and a lone row is
         centred in a card made taller for the thumbnail. */
      .card.bubble .row { flex: 0 0 auto; margin-right: 10px; min-height: 56px; }

      /* Buttons on a row of their own, full width with a surface each. */
      .card.bubble.bubble-bottom .content {
        grid-template-columns: auto minmax(0, 1fr);
        grid-template-rows: auto minmax(44px, 1fr) auto auto;
        grid-template-areas:
          "chips chips"
          "icon info"
          "row row"
          "volume volume";
      }
      .card.bubble.bubble-bottom .icon { margin-top: 3px; margin-bottom: 3px; }
      .card.bubble.bubble-bottom .row { min-height: 0; margin: 0 8px 10px; }
      .card.bubble.bubble-bottom .controls { flex: 1 1 auto; }
      .card.bubble.bubble-bottom .btn {
        flex: 1 1 0;
        width: auto;
        background: var(--bubble-main-buttons-background-color, var(--mmp-bubble-sub));
      }
      .card.bubble.bubble-bottom .btn-play { background: var(--mmp-bubble-accent); }
      .card.bubble .times { text-shadow: none; }

      .card.bubble .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        padding: 0;
        margin: 0;
        border-radius: var(--bubble-media-player-buttons-border-radius, var(--bubble-border-radius, 18px));
        background: var(--bubble-media-player-button-background-color, transparent);
      }
      .card.bubble .btn.hidden { display: none; }
      .card.bubble .btn:not(.hidden) ~ .btn { margin-left: 8px; }
      .card.bubble .btn:hover { transform: none; }
      .card.bubble .btn svg { width: 20px; height: 20px; filter: none; }
      .card.bubble .btn.on { color: var(--mmp-bubble-accent); }
      .card.bubble .btn-play {
        background: var(--mmp-bubble-accent);
        color: var(--bubble-media-player-play-pause-icon-color, var(--bubble-button-active-icon-color, var(--primary-background-color, #fff)));
      }

      /* Speaker chips as Bubble sub-buttons. */
      .card.bubble .chip {
        height: 36px;
        padding: 0 10px 0 6px;
        border: 0;
        border-radius: var(--bubble-sub-button-border-radius, var(--bubble-border-radius, 18px));
        background: var(--mmp-bubble-sub);
        color: var(--primary-text-color, #fff);
        -webkit-backdrop-filter: none;
        backdrop-filter: none;
      }
      .card.bubble .chip + .chip { margin-left: 8px; }
      .card.bubble .chip.no-label { padding: 0 6px; }
      .card.bubble .chip.no-art { padding-left: 10px; }
      .card.bubble .chip-art { width: 24px; height: 24px; }
      .card.bubble .chip.active { background: var(--mmp-bubble-accent); color: #fff; }

      .card.bubble.compact .content { display: flex; flex-wrap: nowrap; padding: 0 10px 0 0; }
      .card.bubble.compact .content > * + * { margin-left: 0; }
      .card.bubble.compact .chips { flex: 1 1 auto; min-width: 0; padding: 0 8px 0 10px; }
      .card.bubble.compact .icon { display: none; }
      .card.bubble.compact.no-chips .icon { display: flex; }
      .card.bubble.compact .row { margin-right: 0; }
      .card.bubble.compact.has-cover.cover-right .content,
      .card.bubble.compact.has-cover.cover-left .content { padding: 0 10px 0 0; }
      .card.bubble.compact.has-cover .cover { display: none; }

      .card.bubble .browse { background: inherit; }
      .card.bubble .b-field,
      .card.bubble .b-filter,
      .card.bubble .b-close {
        height: 36px;
        background: var(--mmp-bubble-sub);
        border-radius: var(--bubble-sub-button-border-radius, var(--bubble-border-radius, 18px));
      }
      .card.bubble .b-close { width: 36px; }
      .card.bubble .b-field input::placeholder { color: var(--secondary-text-color, rgba(255, 255, 255, 0.5)); }
      .card.bubble .b-item { border-radius: var(--bubble-border-radius, 18px); }
      .card.bubble .b-item:hover { background: rgba(127, 127, 127, 0.15); }
      .card.bubble .b-item:focus-visible { background: rgba(127, 127, 127, 0.15); }
      .card.bubble .b-art {
        border-radius: var(--bubble-media-player-icon-border-radius, var(--bubble-icon-border-radius, var(--bubble-border-radius, 50%)));
        background-color: var(--mmp-bubble-sub);
      }

      @media (prefers-reduced-motion: reduce) {
        .card { transition: none; }
        .marquee.scroll .text,
        .eq i,
        .btn.pulse { animation: none; }
        .fill { transition: none; }
      }
    `;
  }
}

customElements.define("minimal-music-player", MinimalMusicPlayer);

/* ----------------------------------------------------------- gui editor */

/* The speakers are edited in a list of their own above the form, so they
 * can be put in order; the form's entity selector cannot reorder. */
const EDITOR_ADD_SCHEMA = [
  { name: "add", selector: { entity: { filter: { domain: "media_player" } } } },
];

const EDITOR_SCHEMA = [
  {
    type: "grid",
    name: "",
    schema: [
      { name: "theme", selector: { theme: {} } },
      {
        name: "card_style",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "auto", label: "Follow the theme" },
              { value: "theme", label: "Standard" },
              { value: "bubble", label: "Bubble Card" },
            ],
          },
        },
      },
    ],
  },
  { name: "title_format", selector: { text: {} } },
  {
    name: "controls",
    selector: {
      select: {
        multiple: true,
        mode: "list",
        options: CONTROL_TYPES.map((value) => ({ value, label: value })),
      },
    },
  },
  {
    type: "grid",
    name: "",
    schema: [
      { name: "height", selector: { number: { min: 80, max: 420, mode: "box" } } },
      { name: "radius", selector: { number: { min: 0, max: 48, mode: "box" } } },
      {
        name: "control_size",
        selector: { number: { min: 14, max: 48, mode: "box" } },
      },
      {
        name: "volume_step",
        selector: { number: { min: 0.01, max: 0.5, step: 0.01, mode: "box" } },
      },
      { name: "font_size", selector: { number: { min: 10, max: 30, mode: "box" } } },
      { name: "blur", selector: { number: { min: 0, max: 30, mode: "box" } } },
      {
        name: "dim",
        selector: { number: { min: 0, max: 1, step: 0.05, mode: "box" } },
      },
    ],
  },
  {
    type: "grid",
    name: "",
    schema: [
      { name: "show_progress", selector: { boolean: {} } },
      { name: "show_timestamps", selector: { boolean: {} } },
      { name: "seek", selector: { boolean: {} } },
      { name: "marquee", selector: { boolean: {} } },
      { name: "gradient", selector: { boolean: {} } },
      { name: "chip_artwork", selector: { boolean: {} } },
      { name: "chip_labels", selector: { boolean: {} } },
      { name: "hide_inactive", selector: { boolean: {} } },
      { name: "show_volume", selector: { boolean: {} } },
      { name: "live_controls", selector: { boolean: {} } },
      { name: "show_cover", selector: { boolean: {} } },
    ],
  },
  {
    type: "grid",
    name: "",
    schema: [
      {
        name: "cover_size",
        selector: { number: { min: 32, max: 160, mode: "box" } },
      },
      {
        name: "cover_radius",
        selector: { number: { min: 0, max: 80, mode: "box" } },
      },
      {
        name: "cover_position",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              "bottom right",
              "bottom left",
              "top right",
              "top left",
            ],
          },
        },
      },
    ],
  },
  {
    type: "grid",
    name: "",
    schema: [
      {
        name: "show_chips",
        selector: {
          select: {
            mode: "dropdown",
            options: ["auto", "always", "never"],
          },
        },
      },
      {
        name: "idle",
        selector: {
          select: { mode: "dropdown", options: ["compact", "dim", "hide", "show"] },
        },
      },
      {
        name: "stop_behavior",
        selector: {
          select: { mode: "dropdown", options: ["stop", "turn_off"] },
        },
      },
      {
        name: "bubble_buttons",
        selector: {
          select: { mode: "dropdown", options: ["auto", "inline", "bottom"] },
        },
      },
      {
        name: "browse",
        selector: {
          select: { mode: "dropdown", options: ["auto", "always", "never"] },
        },
      },
      {
        name: "browse_height",
        selector: { number: { min: 160, max: 600, mode: "box" } },
      },
      {
        name: "artwork",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "background", label: "Background" },
              { value: "none", label: "None" },
            ],
          },
        },
      },
      { name: "artwork_position", selector: { text: {} } },
      { name: "accent", selector: { text: {} } },
      { name: "icon_color", selector: { text: {} } },
      {
        name: "favorite_entity",
        selector: { entity: {} },
      },
    ],
  },
];

const EDITOR_LABELS = {
  entities: "Speakers",
  add: "Add speaker",
  theme: "Theme",
  card_style: "Layout",
  title_format: "Text line",
  controls: "Buttons",
  height: "Height (px)",
  radius: "Corner radius (empty: theme)",
  control_size: "Icon size",
  font_size: "Font size",
  blur: "Artwork blur",
  dim: "Artwork dim",
  show_progress: "Progress bar",
  show_timestamps: "Timestamps",
  seek: "Tap bar to seek",
  marquee: "Scroll long text",
  gradient: "Legibility gradient",
  chip_artwork: "Artwork on chips",
  chip_labels: "Names on chips",
  hide_inactive: "Hide idle speakers",
  show_volume: "Volume slider",
  live_controls: "Radio-aware buttons",
  volume_step: "Volume button step",
  show_cover: "Cover thumbnail",
  cover_size: "Cover size",
  cover_radius: "Cover radius",
  cover_position: "Cover corner",
  show_chips: "Speaker chips",
  idle: "When idle",
  stop_behavior: "Stop button",
  browse: "Pick music button",
  bubble_buttons: "Bubble: buttons",
  browse_height: "Picker height (px)",
  artwork: "Artwork behind the card",
  artwork_position: "Artwork position",
  accent: "Accent colour",
  icon_color: "Icon colour",
  favorite_entity: "Favourite state entity",
};

class MinimalMusicPlayerEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
    this._form = null;
  }

  setConfig(config) {
    this._config = config || {};
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    if (this._addForm) this._addForm.hass = hass;
    if (this._list) this._renderSpeakers();
  }

  _speakers() {
    return (this._config.entities || []).map(normalizeEntity).filter(Boolean);
  }

  _data() {
    return { ...DEFAULTS, ...this._config };
  }

  _render() {
    if (!this._form) {
      this.shadowRoot.innerHTML = `
        <style>
          .label {
            margin: 0 0 6px;
            font-size: 14px;
            color: var(--primary-text-color);
          }
          .speakers { margin-bottom: 8px; }
          .speaker {
            display: flex;
            align-items: center;
            min-height: 40px;
            padding: 0 4px 0 12px;
            border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
            border-radius: 10px;
          }
          .speaker + .speaker { margin-top: 6px; }
          .speaker .name {
            flex: 1 1 auto;
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            color: var(--primary-text-color);
          }
          .speaker .id {
            margin-left: 6px;
            font-size: 12px;
            color: var(--secondary-text-color);
          }
          .speaker button {
            flex: 0 0 auto;
            width: 34px;
            height: 34px;
            border: 0;
            border-radius: 50%;
            background: none;
            color: var(--secondary-text-color);
            cursor: pointer;
            line-height: 0;
          }
          .speaker button:hover { background: rgba(127, 127, 127, 0.15); }
          .speaker button[disabled] { opacity: 0.25; pointer-events: none; }
          .speaker svg { width: 20px; height: 20px; fill: currentColor; }
          .add { display: block; margin-bottom: 16px; }
          .hint {
            margin-top: 12px;
            font-size: 12px;
            line-height: 1.5;
            color: var(--secondary-text-color);
          }
          code { font-size: 11px; }
        </style>
        <div class="label">Speakers</div>
        <div class="speakers"></div>
      `;
      this._list = this.shadowRoot.querySelector(".speakers");

      this._addForm = document.createElement("ha-form");
      this._addForm.className = "add";
      this._addForm.schema = EDITOR_ADD_SCHEMA;
      this._addForm.data = {};
      this._addForm.computeLabel = (schema) =>
        EDITOR_LABELS[schema.name] || schema.name;
      this._addForm.addEventListener("value-changed", (ev) => {
        ev.stopPropagation();
        const id = ev.detail.value && ev.detail.value.add;
        this._addForm.data = {};
        if (!id) return;
        const speakers = this._speakers();
        if (speakers.some((e) => e.entity === id)) return;
        this._setSpeakers(speakers.concat({ entity: id }));
      });
      this.shadowRoot.appendChild(this._addForm);

      this._form = document.createElement("ha-form");
      this._form.schema = EDITOR_SCHEMA;
      this._form.computeLabel = (schema) =>
        EDITOR_LABELS[schema.name] || schema.name;
      this._form.addEventListener("value-changed", (ev) =>
        this._valueChanged(ev),
      );
      this.shadowRoot.appendChild(this._form);

      const hint = document.createElement("div");
      hint.className = "hint";
      hint.innerHTML =
        "The heart needs <code>favorite_action</code> (a service call, e.g. a Music Assistant script) " +
        "in YAML. <code>tap_action</code>, <code>hold_action</code> and per-speaker names are YAML-only too.";
      this.shadowRoot.appendChild(hint);
    }
    if (this._hass) {
      this._form.hass = this._hass;
      this._addForm.hass = this._hass;
    }
    this._form.data = this._data();
    this._renderSpeakers();
  }

  _renderSpeakers() {
    const list = this._list;
    const speakers = this._speakers();
    list.innerHTML = "";
    const states = (this._hass && this._hass.states) || {};

    speakers.forEach((conf, index) => {
      const row = document.createElement("div");
      row.className = "speaker";
      const stateObj = states[conf.entity];
      const name =
        conf.name || (stateObj && stateObj.attributes.friendly_name) || conf.entity;
      row.innerHTML = `
        <span class="name"></span>
        <button type="button" data-move="-1" title="Move up"><svg viewBox="0 0 24 24"><path d="M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z"/></svg></button>
        <button type="button" data-move="1" title="Move down"><svg viewBox="0 0 24 24"><path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z"/></svg></button>
        <button type="button" data-remove title="Remove"><svg viewBox="0 0 24 24"><path d="${ICONS.close}"/></svg></button>
      `;
      const label = row.querySelector(".name");
      label.textContent = name;
      if (name !== conf.entity) {
        const id = document.createElement("span");
        id.className = "id";
        id.textContent = conf.entity;
        label.appendChild(id);
      }
      const up = row.querySelector('[data-move="-1"]');
      const down = row.querySelector('[data-move="1"]');
      if (index === 0) up.disabled = true;
      if (index === speakers.length - 1) down.disabled = true;
      const move = (delta) => {
        const next = speakers.slice();
        const [item] = next.splice(index, 1);
        next.splice(index + delta, 0, item);
        this._setSpeakers(next);
      };
      up.addEventListener("click", () => move(-1));
      down.addEventListener("click", () => move(1));
      row.querySelector("[data-remove]").addEventListener("click", () => {
        this._setSpeakers(speakers.filter((_, i) => i !== index));
      });
      list.appendChild(row);
    });
  }

  /* Speakers without overrides go back to the YAML as plain ids. */
  _setSpeakers(speakers) {
    const entities = speakers.map((e) =>
      Object.keys(e).length > 1 ? e : e.entity,
    );
    this._emit({ ...this._config, entities });
  }

  _valueChanged(ev) {
    ev.stopPropagation();
    const value = { ...ev.detail.value };

    // Drop anything still equal to the default so the YAML stays short.
    const config = {};
    for (const [key, val] of Object.entries(value)) {
      if (key === "entities" || key === "type") continue;
      if (val === undefined || val === null || val === "") continue;
      if (JSON.stringify(val) === JSON.stringify(DEFAULTS[key])) continue;
      config[key] = val;
    }
    for (const key of ["tap_action", "hold_action", "favorite_action", "idle_format"]) {
      if (this._config[key] !== undefined) config[key] = this._config[key];
    }
    this._emit({ entities: this._config.entities || [], ...config });
  }

  _emit(rest) {
    const config = {
      type: this._config.type || "custom:minimal-music-player",
      ...rest,
    };
    this._config = config;
    this._renderSpeakers();
    fireEvent(this, "config-changed", { config });
  }
}

customElements.define("minimal-music-player-editor", MinimalMusicPlayerEditor);

/* ------------------------------------------------------------ card picker */

window.customCards = window.customCards || [];
window.customCards.push({
  type: "minimal-music-player",
  name: "Minimal Music Player",
  preview: true,
  description:
    "Compact media card: artwork background, one text line, a few controls and a thin progress bar.",
});

console.info(
  `%c MINIMAL-MUSIC-PLAYER %c ${CARD_VERSION} `,
  "background:#101014;color:#fff;border-radius:3px 0 0 3px;padding:1px 4px",
  "background:#6c5ce7;color:#fff;border-radius:0 3px 3px 0;padding:1px 4px",
);
