// Shared weather helpers + device last-good cache, used by both the
// Melbourne page's Weather box (weather.tsx) and the widget
// (Widget.tsx). Split out so the widget bundle carries only these
// helpers, not the whole Weather box (slider, week squares), and the
// main view carries no widget code (main.tsx lazy-loads each view).

const TZ = "Australia/Melbourne";

/** Today as YYYY-MM-DD in Melbourne. */
export function melbourneTodayKey(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Current hour (0–23) in Melbourne. */
export function melbourneHour(now = new Date()): number {
  return (
    Number(
      new Intl.DateTimeFormat("en-AU", {
        timeZone: TZ,
        hour: "numeric",
        hourCycle: "h23",
      }).format(now),
    ) % 24
  );
}

/** 0–23 from a whole-hour label ("9am", "12pm"), else null. */
export function hourOfLabel(label: string): number | null {
  const m = /^(\d{1,2})(am|pm)$/.exec(label.trim().toLowerCase());
  if (!m || m[1] === undefined || m[2] === undefined) return null;
  const n = Number(m[1]) % 12;
  return m[2] === "pm" ? n + 12 : n;
}

/** "6 Dec" for a YYYY-MM-DD key. */
export function shortDateLabel(dateKey: string): string {
  const d = new Date(`${dateKey}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: TZ,
    day: "numeric",
    month: "short",
  }).format(d);
}


/**
 * Temperature colours from Sarah's Design System medium tones
 * (2026-12-14). The scale runs cold → hot through the medium
 * tones exactly as listed in the Design System: Purple #D3CEE8
 * (0°C), Blue #BBC8FC (8°C), Green #D5DA6D (15°C),
 * Yellow #FDD982 (20°C), Orange #FD9E65 (26°C), Pink
 * #F1A9C1 (31°C), Red #F28B8B (36°C), Beige #D8BFA0
 * (42°C; softer beige replacing Brown, Sarah 2026-12-17).
 *
 * Only the degree numbers and the hourly slider use these tones
 * (Sarah, 2026-12-14, clarifying in stages: not the Weather text,
 * and the other numbers — rain, humidity, wind, rain chance
 * — are grey). Degree numbers use the exact dark-tone hex
 * of the nearest colour row (the medium hexes proved too hard
 * to read on white); the slider's gradient track and thumb keep
 * the medium tones, interpolated between the exact hexes so the
 * track reads as a smooth weather gradient.
 */
/** Solid Design System Dark purple for the selected weather day
 *  square's ring (Sarah, 2026-12-14). The big current temperature
 *  is solid near-black #1C1F24 in both the Dashboard and widget;
 *  other degree numbers keep their dark tones. */
export const DESIGN_SYSTEM_DARK_PURPLE = "#BCB9E0";
export const CURRENT_TEMP_NEAR_BLACK = "#1C1F24";

const TEMP_STOPS: { tempC: number; medium: string; dark: string }[] = [
  { tempC: 0, medium: "#D3CEE8", dark: "#BCB9E0" }, // Purple
  { tempC: 8, medium: "#BBC8FC", dark: "#7E93E0" }, // Blue
  { tempC: 15, medium: "#D5DA6D", dark: "#A9B73C" }, // Green
  { tempC: 20, medium: "#FDD982", dark: "#F0C040" }, // Yellow
  { tempC: 26, medium: "#FD9E65", dark: "#E07B39" }, // Orange
  { tempC: 31, medium: "#F1A9C1", dark: "#D96A94" }, // Pink
  { tempC: 36, medium: "#F28B8B", dark: "#E06565" }, // Red (softened 2026-12-17)
  { tempC: 42, medium: "#D8BFA0", dark: "#B08D67" }, // Beige
];

function hexToRgb(hex: string): [number, number, number] {
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ];
}

function mixHex(a: string, b: string, t: number): string {
  const ca = hexToRgb(a);
  const cb = hexToRgb(b);
  const mixed = ca.map((v, i) => Math.round(v + ((cb[i] ?? v) - v) * t));
  return `#${mixed.map((v) => v.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

/** The scale colour at a temperature, interpolated between the
 *  exact medium hexes (slider track/thumb only). */
function tempScaleColor(tempC: number): string {
  const first = TEMP_STOPS[0];
  const last = TEMP_STOPS[TEMP_STOPS.length - 1];
  if (!first || !last) return "#1C1F24";
  if (tempC <= first.tempC) return first.medium;
  if (tempC >= last.tempC) return last.medium;
  for (let i = 0; i < TEMP_STOPS.length - 1; i++) {
    const lo = TEMP_STOPS[i];
    const hi = TEMP_STOPS[i + 1];
    if (!lo || !hi) continue;
    if (tempC >= lo.tempC && tempC <= hi.tempC) {
      return mixHex(lo.medium, hi.medium, (tempC - lo.tempC) / (hi.tempC - lo.tempC));
    }
  }
  return last.medium;
}

/** The exact Design System dark-tone hex for a degree number,
 *  shared by the Dashboard and its widget: the dark tone of the
 *  nearest colour row on the scale (e.g.
 *  21° is Dark yellow #F0C040). Sarah reversed the exact
 *  medium hexes on 2026-12-14 — too hard to read on white
 *  — in favour of each row's dark tone: Purple #BCB9E0,
 *  Blue #7E93E0, Green #A9B73C, Yellow #F0C040, Orange #E07B39,
 *  Pink #D96A94, Red #E06565, Beige #B08D67, read from the
 *  Design System palette. */
export function tempColor(tempC: number): string {
  let nearest = TEMP_STOPS[0];
  for (const stop of TEMP_STOPS) {
    if (!nearest || Math.abs(stop.tempC - tempC) < Math.abs(nearest.tempC - tempC)) {
      nearest = stop;
    }
  }
  return nearest?.dark ?? "#1C1F24";
}

/** Soft tint of the exact medium tone. Kept for compatibility; the
 *  week squares no longer use a tinted background (Sarah asked for plain
 *  squares), so nothing currently paints with this. */
export function tempTint(tempC: number): string {
  return `${tempScaleColor(tempC)}29`;
}

/** The medium tone at a temperature, interpolated between the
 *  exact hexes, for the hourly slider's gradient track and thumb
 *  fill: each hour's stop is coloured by that hour's temperature
 *  on the Purple → Blue → Green → Yellow →
 *  Orange → Pink → Red → Beige scale, so the track
 *  itself reads as a weather gradient in her palette. */
export function tempTrackColor(tempC: number): string {
  return tempScaleColor(tempC);
}

/** Emoji for an Open-Meteo WMO weather code. A missing or unrecognised
 *  code falls back to partly cloudy (⛅) — the old fallback was a
 *  thermometer (🌡️), which read as a wrong condition on the week
 *  squares (Wed 16 Dec 2026 showed one while every other day showed a
 *  cloud, because the lead feed gave that day no mappable summary).
 *  Callers that know the rain chance should prefer dayWeatherEmoji,
 *  which infers a rain emoji for a code-less wet day. */
export function weatherEmoji(code: number | null | undefined): string {
  if (code === null || code === undefined) return "⛅";
  if (code === 0) return "☀️";
  if (code === 1) return "🌤️";
  if (code === 2) return "⛅";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 57) return "🌦️";
  if (code === 61 || code === 80) return "🌦️";
  if (code === 63 || code === 65 || code === 66 || code === 67 || code === 81 || code === 82) return "🌧️";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "❄️";
  if (code >= 95) return "⛈️";
  return "⛅";
}

/** Emoji for one forecast day (or hour): the weather code wins when
 *  there is one; when the source left the code null but did report a
 *  rain chance, infer from that — a likely-wet day shows rain, a
 *  likely-dry day shows partly cloudy — so a code-less day never
 *  renders as a wrong or meaningless glyph. */
export function dayWeatherEmoji(
  code: number | null | undefined,
  rainPct: number | null | undefined,
): string {
  if (code !== null && code !== undefined) return weatherEmoji(code);
  if (rainPct !== null && rainPct !== undefined) {
    if (rainPct >= 50) return "🌧️";
    if (rainPct >= 25) return "🌦️";
  }
  return "⛅";
}

/** Plain-words category for a UV index value, as BOM/Open-Meteo band it:
 *  0–2 Low, 3–5 Moderate, 6–7 High, 8–10 Very high, 11+ Extreme. */
export function uvCategory(uvIndex: number): string {
  if (uvIndex <= 2) return "Low";
  if (uvIndex <= 5) return "Moderate";
  if (uvIndex <= 7) return "High";
  if (uvIndex <= 10) return "Very high";
  return "Extreme";
}

/**
 * Last-good response cache (localStorage). The dashboard's data lives
 * server-side in the snapshot, but a cold open still had to wait for
 * the first action round-trip before anything painted — and a slow
 * round-trip read as the page being "stuck". Keeping the last good
 * getDashboard / getWeather responses on the device lets the page
 * paint the saved dashboard instantly on open; the live queries then
 * refetch in the background and swap fresh data in when it lands.
 * Every access is guarded: storage can be unavailable (private mode,
 * webview limits), in which case the cache is simply skipped.
 */
export function readLocalCache<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

/**
 * The device-cached weather reading, but only when it was fetched
 * today (Melbourne). A reading saved last night carries last night's
 * rest-of-today hours, so seeding from it the next afternoon painted
 * the time slider starting at 8pm — "it's not 8pm yet" (Sarah,
 * 2026-12-17). A previous day's reading is not seeded at all: the
 * section shows its loading line briefly and the live fetch (or the
 * server's stale-marked cache) fills it in.
 */
export function readCurrentWeatherCache<
  T extends { ok: boolean; fetchedAt: string | null },
>(key: string): T | null {
  const cached = readLocalCache<T>(key);
  if (!cached?.ok || !cached.fetchedAt) return null;
  const fetched = new Date(cached.fetchedAt);
  if (Number.isNaN(fetched.getTime())) return null;
  if (melbourneTodayKey(fetched) !== melbourneTodayKey()) return null;
  return cached;
}

export function writeLocalCache(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or unavailable — the cache is best-effort only.
  }
}

// v3 (1 Jan 2027): bumped again after Melbourne showed blank on
// Sarah's phone — any reading cached by earlier builds is dropped
// outright and the next open fetches fresh (and whatever is cached
// from now on is shape-checked by sanitizeWeather before it paints).
export const WEATHER_CACHE_KEY = "melbourne:weather-last-good-v3";

/**
 * Weather payload validation (1 Jan 2027, Sarah: Melbourne "shows up
 * blank"). The server's current reading is well-formed, but the page
 * also paints from a device-cached copy written by earlier builds,
 * and nothing checked that copy's shape before rendering — one
 * malformed field (a missing hourly array, a string where a number
 * belongs) threw during render and, with no error boundary, blanked
 * the whole space. Every weather payload — cached or live — now goes
 * through sanitizeWeather first: unusable points/days are dropped,
 * non-finite numbers become null, and anything that isn't a usable
 * reading returns null so the Weather box shows its unavailable
 * state while the rest of Melbourne renders normally.
 */
export type WeatherHourPoint = {
  label: string;
  tempC: number;
  rainPct: number | null;
  weatherCode: number | null;
  windKmh: number | null;
  humidityPct: number | null;
  gustKmh: number | null;
  windDirDeg: number | null;
};

export type WeatherDayPoint = {
  dateKey: string;
  dayLabel: string;
  highC: number | null;
  lowC: number | null;
  rainPct: number | null;
  weatherCode: number | null;
  windKmh: number | null;
  uvIndex: number | null;
  sunrise: string | null;
  sunset: string | null;
  hourly: WeatherHourPoint[];
};

export type SanitizedWeather = {
  ok: boolean;
  stale: boolean;
  fetchedAt: string | null;
  source: string | null;
  conditionLabel: string | null;
  weatherCode: number | null;
  tempC: number | null;
  feelsLikeC: number | null;
  humidityPct: number | null;
  windKmh: number | null;
  highC: number | null;
  lowC: number | null;
  rainChancePct: number | null;
  hourly: WeatherHourPoint[];
  daily: WeatherDayPoint[];
};

function finiteOrNull(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}

function stringOrNull(v: unknown): string | null {
  return typeof v === "string" && v.length > 0 ? v : null;
}

function sanitizeHourly(raw: unknown): WeatherHourPoint[] {
  if (!Array.isArray(raw)) return [];
  const out: WeatherHourPoint[] = [];
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const p = item as Record<string, unknown>;
    const tempC = finiteOrNull(p.tempC);
    if (typeof p.label !== "string" || hourOfLabel(p.label) === null || tempC === null) {
      continue;
    }
    out.push({
      label: p.label,
      tempC,
      rainPct: finiteOrNull(p.rainPct),
      weatherCode: finiteOrNull(p.weatherCode),
      windKmh: finiteOrNull(p.windKmh),
      humidityPct: finiteOrNull(p.humidityPct),
      gustKmh: finiteOrNull(p.gustKmh),
      windDirDeg: finiteOrNull(p.windDirDeg),
    });
  }
  return out;
}

export function sanitizeWeather(raw: unknown): SanitizedWeather | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (r.ok !== true) return null;
  const daily: WeatherDayPoint[] = [];
  if (Array.isArray(r.daily)) {
    for (const item of r.daily) {
      if (!item || typeof item !== "object") continue;
      const d = item as Record<string, unknown>;
      if (
        typeof d.dateKey !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(d.dateKey) ||
        Number.isNaN(new Date(`${d.dateKey}T12:00:00Z`).getTime())
      ) {
        continue;
      }
      daily.push({
        dateKey: d.dateKey,
        dayLabel: stringOrNull(d.dayLabel) ?? "",
        highC: finiteOrNull(d.highC),
        lowC: finiteOrNull(d.lowC),
        rainPct: finiteOrNull(d.rainPct),
        weatherCode: finiteOrNull(d.weatherCode),
        windKmh: finiteOrNull(d.windKmh),
        uvIndex: finiteOrNull(d.uvIndex),
        sunrise: stringOrNull(d.sunrise),
        sunset: stringOrNull(d.sunset),
        hourly: sanitizeHourly(d.hourly),
      });
    }
  }
  return {
    ok: true,
    stale: r.stale === true,
    fetchedAt: stringOrNull(r.fetchedAt),
    source: stringOrNull(r.source),
    conditionLabel: stringOrNull(r.conditionLabel),
    weatherCode: finiteOrNull(r.weatherCode),
    tempC: finiteOrNull(r.tempC),
    feelsLikeC: finiteOrNull(r.feelsLikeC),
    humidityPct: finiteOrNull(r.humidityPct),
    windKmh: finiteOrNull(r.windKmh),
    highC: finiteOrNull(r.highC),
    lowC: finiteOrNull(r.lowC),
    rainChancePct: finiteOrNull(r.rainChancePct),
    hourly: sanitizeHourly(r.hourly),
    daily,
  };
}

/** Drop a device-cached reading (e.g. one that just failed to render). */
export function clearLocalCache(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage unavailable — nothing to clear.
  }
}
