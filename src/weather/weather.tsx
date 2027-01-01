// Melbourne weather — Kobra weather component style (Sarah,
// 31 Dec 2026, https://kobra.systems/components/weather), copied as
// closely as observation allows: the component is Pro, its code is
// gated, so this is a close match from studying the live demo on
// desktop, not the original code. Layout copied element by element:
// condition icon, big temperature with °C, Precipitation / Humidity /
// Wind stat lines, city + day/time + condition at the right;
// Temperature / Precipitation / Wind tabs with a 2px underline;
// smooth filled curve with value labels above every third hour and
// hour labels below; Wind with a gust curve, a direction-arrow row
// and a right-hand axis (Sarah later asked for one consistent solid
// line, same thickness, across all three graphs — so Wind's line is
// solid like Temperature and Precipitation, not dashed as in the
// reference); the week as eight day cells under a divider, the
// open-dropdown day on a light rounded pill.
// Per-day graph (Sarah, 1 Jan 2027): tapping a week day square
// moves the graph AND header to that day's own hourly data and
// opens her Rain/Wind/UV/Sun dropdown for that day. The graph
// window is 7am to 12am (Sarah, 1 Jan 2027: "graph hours 7am to
// 12am", after asking why it started from 3am) — the midnight
// end point is the next day's 12am hour. Every day is
// drawn on ONE consistent scale computed across the whole week, so
// a hotter day visibly sits higher. Sliding scrubs only the
// selected day's hours and never reverts to today, and the
// scrubbed hour shows under the date at the right in clean
// format ("3pm"), updating as she slides (Sarah, 1 Jan 2027). Colours are her
// Design System colour-coding instead of the reference's amber/blue/
// teal: temperature curve gradient in the temperature tones,
// precipitation blue, wind purple. °C and km/h only. Real Melbourne
// data from getWeather, saved reading painted first as before.

import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { api, type ApiResponse } from "./api";
import {
  WEATHER_CACHE_KEY,
  dayWeatherEmoji,
  hourOfLabel,
  melbourneHour,
  melbourneTodayKey,
  clearLocalCache,
  readCurrentWeatherCache,
  sanitizeWeather,
  shortDateLabel,
  tempColor,
  tempTrackColor,
  uvCategory, writeLocalCache
} from "./weather-shared";
export {
  WEATHER_CACHE_KEY,
  dayWeatherEmoji,
  hourOfLabel,
  melbourneHour,
  melbourneTodayKey,
  readCurrentWeatherCache,
  weatherEmoji,
  writeLocalCache,
} from "./weather-shared";

type WeatherData = ApiResponse<typeof api, "getWeather">;
type HourPoint = WeatherData["hourly"][number];
type DayPoint = WeatherData["daily"][number];
type Metric = "temperature" | "precipitation" | "wind";

/** One hour on the continuous week timeline. */
type TimelinePoint = {
  dayIndex: number;
  hour: number;
  /** Hours from the first point — the chart's x position. */
  offset: number;
  point: HourPoint;
};

const METRICS: { id: Metric; label: string; colour: string; fill: string }[] = [
  { id: "temperature", label: "Temperature", colour: "#F0C040", fill: "#FDD982" },
  { id: "precipitation", label: "Precipitation", colour: "#7E93E0", fill: "#BBC8FC" },
  { id: "wind", label: "Wind", colour: "#8F83D8", fill: "#BCB9E0" },
];

/** Plain-words condition for a WMO code — the header line when an
 *  hour or day is picked (the feed's own label covers "now"). */
const WMO_LABELS: Record<number, string> = {
  0: "Clear sky", 1: "Mostly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Foggy", 48: "Foggy", 51: "Light drizzle", 53: "Drizzle",
  55: "Drizzle", 56: "Freezing drizzle", 57: "Freezing drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain", 66: "Freezing rain",
  67: "Freezing rain", 71: "Light snow", 73: "Snow", 75: "Heavy snow",
  77: "Snow", 80: "Light showers", 81: "Showers", 82: "Heavy showers",
  85: "Snow showers", 86: "Snow showers", 95: "Thunderstorm",
  96: "Thunderstorm with hail", 99: "Thunderstorm with hail",
};

/** Graph window (Sarah, 1 Jan 2027): 7am to 12am. Offsets run
 *  0 (7am) to 17 (midnight, the next day's 12am hour). Labels
 *  every three hours from the start, plus the midnight end. */
const GRAPH_START_HOUR = 7;
const GRAPH_END_OFFSET = 17;
const GRAPH_TICKS: { offset: number; hour: number }[] = [
  { offset: 0, hour: 7 },
  { offset: 3, hour: 10 },
  { offset: 6, hour: 13 },
  { offset: 9, hour: 16 },
  { offset: 12, hour: 19 },
  { offset: 15, hour: 22 },
  { offset: 17, hour: 0 },
];
const isGraphTick = (offset: number) =>
  GRAPH_TICKS.some((tick) => tick.offset === offset);

/** The selected day's 7am–12am timeline: that day's hours from
 *  7am on, plus the next day's 12am as the midnight end point
 *  (absent only on the last forecast day, where the curve ends
 *  at 11pm and the axis still runs to 12am). */
function buildDayTimeline(
  days: DayPoint[],
  dayIndex: number,
  fallbackHourly: HourPoint[],
): TimelinePoint[] {
  const selected = days[dayIndex] ?? days[0];
  const hours =
    selected && selected.hourly.length > 0
      ? selected.hourly
      : dayIndex === 0
        ? fallbackHourly
        : [];
  const out: TimelinePoint[] = [];
  const seen = new Set<number>();
  for (const point of hours) {
    const hour = hourOfLabel(point.label);
    if (hour === null || hour < GRAPH_START_HOUR || seen.has(hour)) continue;
    seen.add(hour);
    out.push({ dayIndex, hour, offset: hour - GRAPH_START_HOUR, point });
  }
  const midnight = (days[dayIndex + 1]?.hourly ?? []).find(
    (point) => hourOfLabel(point.label) === 0,
  );
  if (midnight) {
    out.push({ dayIndex, hour: 0, offset: GRAPH_END_OFFSET, point: midnight });
  }
  return out.sort((a, b) => a.offset - b.offset);
}

/** "2 AM" — the reference's hour label format. */
function hourAmPm(hour: number): string {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12} ${hour < 12 ? "AM" : "PM"}`;
}

function metricValue(point: HourPoint, metric: Metric): number | null {
  if (metric === "temperature") return point.tempC;
  if (metric === "precipitation") return point.rainPct ?? null;
  return point.windKmh ?? null;
}

function metricLabel(value: number, metric: Metric): string {
  if (metric === "precipitation") return `${Math.round(value)}%`;
  return `${Math.round(value)}`;
}

/** One consistent scale for the whole week: temperature gets 2° of
 *  headroom beyond the week's coldest/warmest hours (at least a 14°
 *  span), precipitation is always 0–100%, wind runs 0 to the week's
 *  gust peak rounded up to the next 10. The scale never changes
 *  when a different day is tapped, so days are directly comparable. */
function metricScale(
  values: number[],
  gustValues: number[],
  metric: Metric,
): { min: number; max: number } {
  if (metric === "precipitation") return { min: 0, max: 100 };
  if (metric === "wind") {
    const peak = Math.max(20, ...values, ...gustValues);
    return { min: 0, max: Math.ceil(peak / 10) * 10 };
  }
  if (values.length === 0) return { min: 0, max: 10 };
  let min = Math.min(...values) - 2;
  let max = Math.max(...values) + 2;
  // Minimum 14° span so a uniformly mild week still shows shape.
  if (max - min < 14) {
    const mid = (min + max) / 2;
    min = mid - 7;
    max = mid + 7;
  }
  return { min, max };
}

/** Smooth curve through the points (Catmull-Rom → cubic Bézier), the
 *  reference's spline look; optionally closed down to the baseline
 *  for the filled area under it. */
function smoothPath(
  pts: { x: number; y: number }[],
  baselineY: number | null,
): string {
  const first = pts[0];
  if (!first) return "";
  if (pts.length === 1) {
    return baselineY === null
      ? `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`
      : `M ${first.x.toFixed(1)} ${first.y.toFixed(1)} L ${first.x.toFixed(1)} ${baselineY} Z`;
  }
  let d = `M ${first.x.toFixed(1)} ${first.y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)] ?? first;
    const p1 = pts[i] ?? first;
    const p2 = pts[i + 1] ?? p1;
    const p3 = pts[Math.min(pts.length - 1, i + 2)] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  if (baselineY !== null) {
    const last = pts[pts.length - 1] ?? first;
    d += ` L ${last.x.toFixed(1)} ${baselineY} L ${first.x.toFixed(1)} ${baselineY} Z`;
  }
  return d;
}

/** Pad the week to eight days (today through next Sunday) with plain
 *  placeholder days when the source returned fewer — never invented
 *  weather, so the picker row never shrinks. */
function padWeek(daily: DayPoint[]): DayPoint[] {
  const padded: DayPoint[] = [...daily]
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
    .slice(0, 8);
  if (padded.length > 0 && padded.length < 8) {
    let lastKey = padded[padded.length - 1]?.dateKey ?? melbourneTodayKey();
    while (padded.length < 8) {
      const next = new Date(`${lastKey}T12:00:00Z`);
      next.setUTCDate(next.getUTCDate() + 1);
      lastKey = next.toISOString().slice(0, 10);
      const dayLabel = new Intl.DateTimeFormat("en-AU", {
        timeZone: "Australia/Melbourne",
        weekday: "short",
      }).format(new Date(`${lastKey}T12:00:00Z`));
      padded.push({
        dateKey: lastKey,
        dayLabel,
        highC: null,
        lowC: null,
        rainPct: null,
        weatherCode: null,
        windKmh: null,
        uvIndex: null,
        sunrise: null,
        sunset: null,
        hourly: [],
      });
    }
  }
  return padded;
}

function KobraWeather({ w }: { w: WeatherData }) {
  const days = useMemo(() => padWeek(w.daily), [w.daily]);
  const [metric, setMetric] = useState<Metric>("temperature");
  // The selected day (Sarah, 1 Jan 2027): tapping a week day square
  // moves the graph, header and Rain/Wind/UV/Sun dropdown to that
  // day. Starts on today (index 0).
  const [dropdownDay, setDropdownDay] = useState(0);
  // Index into the timeline of the hour the header shows; null = now
  // (the current conditions the feed reported).
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  // Finger scrub position on the timeline, fractional hours — the
  // big temperature glides between hours like Sarah's slider did,
  // then snaps onto the nearest hour when the finger lifts.
  // The circle starts at the current hour on today's 7am–12am
  // graph (the header still shows current conditions).
  const [scrubOffset, setScrubOffset] = useState<number | null>(() => {
    // Circle starts at the current hour inside the 7am–12am
    // window (before 7am it sits at the 7am start).
    const todayHours =
      days[0] && days[0].hourly.length > 0 ? days[0].hourly : w.hourly;
    if (todayHours.length === 0) return null;
    return Math.min(
      Math.max(melbourneHour() - GRAPH_START_HOUR, 0),
      GRAPH_END_OFFSET,
    );
  });
  const scrubbing = useRef<{ pointerId: number; clientX: number } | null>(null);
  const scrubTarget = useRef<number | null>(null);
  const scrubShown = useRef<number | null>(null);
  const scrubRaf = useRef<number | null>(null);
  const chartRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const [boxWidth, setBoxWidth] = useState(0);

  // The SELECTED day's timeline, in full. Tapping a day square
  // rebuilds this from that day's own hourly array, so the curve,
  // value labels and header all change to that day. The circle
  // starts at the current hour on today; sliding stays inside the
  // selected day (clampToDay below).
  const timeline = useMemo<TimelinePoint[]>(
    () => buildDayTimeline(days, dropdownDay, w.hourly),
    [days, dropdownDay, w.hourly],
  );

  useEffect(() => {
    const el = chartRef.current;
    if (!el) return;
    const measure = () => setBoxWidth(el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (scrubRaf.current !== null) cancelAnimationFrame(scrubRaf.current);
    },
    [],
  );

  // The days carousel keeps the day you're on in view. Scroll the carousel row itself, never
  // scrollIntoView: that can also scroll the page, which made the
  // whole graph jump up and down while sliding through the days
  // (Sarah, 31 Dec 2026).
  useEffect(() => {
    const carousel = carouselRef.current;
    const cell = carousel?.querySelector<HTMLElement>(
      `[data-day-index="${dropdownDay}"]`,
    );
    if (!carousel || !cell) return;
    carousel.scrollTo({
      left: cell.offsetLeft - (carousel.clientWidth - cell.clientWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [dropdownDay]);

  const selectedPoint =
    selectedIdx !== null ? (timeline[selectedIdx] ?? null) : null;
  const shownDay = days[dropdownDay] ?? days[0];

  // Chart geometry. The 7am–12am window fills the chart width on
  // phone and desktop alike, 7am at the left edge and 12am at the
  // right, with room either side for the end labels.
  const padX = 20;
  const hourPx =
    boxWidth > 0 ? (boxWidth - padX * 2) / GRAPH_END_OFFSET : 18;
  const chartH = 168;
  const topPad = metric === "wind" ? 34 : 24; // arrow row / value labels
  const baseY = chartH - 30; // hour labels sit below
  const lastOffset = timeline[timeline.length - 1]?.offset ?? GRAPH_END_OFFSET;
  const chartW = boxWidth > 0 ? boxWidth : padX * 2 + GRAPH_END_OFFSET * hourPx;
  const xFor = (offset: number) => padX + offset * hourPx;

  const dayTimeline = timeline;
  // ONE consistent scale across the whole week (Sarah, 31 Dec 2026 /
  // 1 Jan 2027): computed from every day's hours, never from the
  // selected day alone, so tapping a hotter day visibly lifts the
  // curve instead of rescaling it back to the same shape.
  // Scale from the hours the graph actually shows (7am–12am each
  // day), still one consistent scale across the whole week.
  const weekPoints = days.flatMap((_, dayIndex) =>
    buildDayTimeline(days, dayIndex, w.hourly).map((t) => t.point),
  );
  const values = weekPoints
    .map((point) => metricValue(point, metric))
    .filter((v): v is number => v !== null);
  const gustValues =
    metric === "wind"
      ? weekPoints
          .map((point) => point.gustKmh ?? null)
          .filter((v): v is number => v !== null)
      : [];
  const target = metricScale(values, gustValues, metric);
  // Ease the shown scale toward the target when a data refresh
  // changes it (day changes never do — one consistent scale); snap
  // on a metric switch, where the
  // units change. Reduced motion snaps too. The rAF loop runs only
  // during the ~half-second morph, never at idle.
  const [shownScale, setShownScaleState] = useState(target);
  const shownScaleRef = useRef(target);
  const scaleMetricRef = useRef(metric);
  useEffect(() => {
    const setShownScale = (s: { min: number; max: number }) => {
      shownScaleRef.current = s;
      setShownScaleState(s);
    };
    if (
      scaleMetricRef.current !== metric ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      scaleMetricRef.current = metric;
      setShownScale(target);
      return;
    }
    let raf = 0;
    const step = () => {
      const cur = shownScaleRef.current;
      const next = {
        min: cur.min + (target.min - cur.min) * 0.16,
        max: cur.max + (target.max - cur.max) * 0.16,
      };
      if (
        Math.abs(target.min - next.min) < 0.02 &&
        Math.abs(target.max - next.max) < 0.02
      ) {
        setShownScale(target);
        return;
      }
      setShownScale(next);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // target is a fresh object every render; its bounds are the deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target.min, target.max, metric]);
  const minV = shownScale.min;
  const maxV = shownScale.max;
  const yFor = (v: number) =>
    baseY - ((v - minV) / Math.max(1, maxV - minV)) * (baseY - topPad);

  // Points clamp to the plot edge so nothing paints outside the
  // week's consistent scale.
  const yPlot = (v: number) => Math.min(baseY, Math.max(6, yFor(v)));
  const curvePts = timeline.flatMap((t, i) => {
    const v = metricValue(t.point, metric);
    return v === null ? [] : [{ x: xFor(t.offset), y: yPlot(v), i, t, v }];
  });
  const gustPts =
    metric === "wind"
      ? timeline.flatMap((t) => {
          const v = t.point.gustKmh ?? null;
          return v === null ? [] : [{ x: xFor(t.offset), y: yPlot(v) }];
        })
      : [];
  const metricMeta = METRICS.find((m) => m.id === metric) ?? METRICS[0];
  const hasCurve = curvePts.length >= 2;

  // Tapping a week day square moves the graph and header to that
  // day and opens its dropdown; tapping the selected day again
  // only closes the dropdown, the graph stays on that day. The
  // scrub hour is kept (clamped into the new day) so the header
  // shows the same hour on the newly selected day.
  const pickDay = (dayIndex: number) => {
    if (dayIndex === dropdownDay && dropdownOpen) {
      setDropdownOpen(false);
      return;
    }
    setDropdownDay(dayIndex);
    setDropdownOpen(true);
    const dayTimeline = buildDayTimeline(days, dayIndex, w.hourly);
    if (dayTimeline.length > 0) {
      const firstOffset = dayTimeline[0]?.offset ?? 0;
      const lastDayOffset =
        dayTimeline[dayTimeline.length - 1]?.offset ?? firstOffset;
      const keepOffset = Math.min(
        Math.max(scrubOffset ?? firstOffset, firstOffset),
        lastDayOffset,
      );
      let bestIdx = 0;
      let bestDiff = Infinity;
      dayTimeline.forEach((t, i) => {
        const diff = Math.abs(t.offset - keepOffset);
        if (diff < bestDiff) {
          bestDiff = diff;
          bestIdx = i;
        }
      });
      setSelectedIdx(bestIdx);
      setScrubOffset(keepOffset);
      scrubShown.current = keepOffset;
      scrubTarget.current = keepOffset;
    } else {
      setSelectedIdx(null);
    }
  };

  // The selected day's window on the timeline (the whole timeline).
  const dayStartOffset = dayTimeline[0]?.offset ?? 0;
  const dayEndOffset = dayTimeline[dayTimeline.length - 1]?.offset ?? lastOffset;
  const clampToDay = (offset: number) =>
    Math.min(Math.max(offset, dayStartOffset), dayEndOffset);
  // No hours for this metric on the selected day shows the unavailable note.
  const hasDayCurve =
    dayTimeline.filter((t) => metricValue(t.point, metric) !== null).length >= 2;

  const offsetFromClientX = (clientX: number): number | null => {
    const el = chartRef.current;
    if (!el || timeline.length === 0) return null;
    const rect = el.getBoundingClientRect();
    return dayStartOffset + (clientX - rect.left - padX) / hourPx;
  };

  // Sliding scrubs the selected day's hours; the target is clamped
  // inside that day and scrubbing never changes the day.
  /** Scrub to a fractional timeline offset: the nearest hour drives
   *  the header stats and dropdown, the fractional position drives
   *  the gliding big figure and dot. */
  const scrubTo = (offset: number) => {
    const clamped = clampToDay(offset);
    setScrubOffset(clamped);
    let bestIdx = 0;
    let bestDiff = Infinity;
    timeline.forEach((t, i) => {
      const diff = Math.abs(t.offset - clamped);
      if (diff < bestDiff) {
        bestDiff = diff;
        bestIdx = i;
      }
    });
    const picked = timeline[bestIdx];
    if (!picked) return;
    setSelectedIdx(bestIdx);
    // Sliding stays on the selected day (see clampToDay above).
  };

  const stopScrubLoop = () => {
    if (scrubRaf.current !== null) {
      cancelAnimationFrame(scrubRaf.current);
      scrubRaf.current = null;
    }
  };

  // The circle glides: the finger sets a target, and each frame the
  // shown position eases toward it, so the thumb and big figure move
  // continuously through the hours instead of stopping at each
  // pointer event. On release the target becomes the nearest hour
  // and the circle settles onto it.
  const scrubLoop = () => {
    // The chart never travels into a neighbouring day under the finger.
    void scrubbing.current;
    const target = scrubTarget.current;
    if (target === null) {
      scrubRaf.current = null;
      return;
    }
    const shown = scrubShown.current ?? target;
    const next = shown + (target - shown) * 0.38;
    const settled = Math.abs(target - next) < 0.004;
    scrubShown.current = settled ? target : next;
    scrubTo(scrubShown.current);
    if (!settled || scrubbing.current) {
      scrubRaf.current = requestAnimationFrame(scrubLoop);
    } else {
      scrubRaf.current = null;
    }
  };

  const startScrubLoop = () => {
    if (scrubRaf.current === null) {
      scrubRaf.current = requestAnimationFrame(scrubLoop);
    }
  };

  const onScrubDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const offset = offsetFromClientX(e.clientX);
    if (offset === null) return;
    scrubbing.current = { pointerId: e.pointerId, clientX: e.clientX };
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubTarget.current = clampToDay(offset);
    if (scrubShown.current === null) scrubShown.current = scrubTarget.current;
    startScrubLoop();
  };
  const onScrubMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbing.current || scrubbing.current.pointerId !== e.pointerId) return;
    scrubbing.current.clientX = e.clientX;
    const offset = offsetFromClientX(e.clientX);
    if (offset !== null) {
      scrubTarget.current = clampToDay(offset);
    }
    startScrubLoop();
  };
  const onScrubUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbing.current || scrubbing.current.pointerId !== e.pointerId) return;
    scrubbing.current = null;
    // Settle onto the nearest hour; the glide loop eases it there.
    const target = scrubTarget.current;
    if (target !== null) {
      let best = timeline[0]?.offset ?? target;
      for (const t of timeline) {
        if (Math.abs(t.offset - target) < Math.abs(best - target)) best = t.offset;
      }
      scrubTarget.current = best;
    }
    startScrubLoop();
  };

  // Header figures: the picked hour's, or current conditions.
  // Gliding figures while scrubbing: interpolated between the two
  // neighbouring hours, exactly like the slider's readout.
  const interpolated = (pick: (p: HourPoint) => number | null): number | null => {
    if (scrubOffset === null) return null;
    let lo: TimelinePoint | null = null;
    let hi: TimelinePoint | null = null;
    for (const t of timeline) {
      if (t.offset <= scrubOffset) lo = t;
      if (t.offset >= scrubOffset && hi === null) hi = t;
    }
    const loV = lo ? pick(lo.point) : null;
    const hiV = hi ? pick(hi.point) : null;
    if (loV === null) return hiV;
    if (hiV === null || !lo || !hi || hi.offset === lo.offset) return loV;
    const frac = (scrubOffset - lo.offset) / (hi.offset - lo.offset);
    return loV + (hiV - loV) * frac;
  };
  // A selected future day with no hourly series still heads with
  // that day's own high/condition/rain — never today's current
  // figures under another day's date.
  const daySummary = !selectedPoint && dropdownDay > 0 ? shownDay : null;
  const headerTempRaw = selectedPoint
    ? (interpolated((p) => p.tempC) ?? selectedPoint.point.tempC)
    : daySummary
      ? daySummary.highC
      : w.tempC;
  const headerTemp = headerTempRaw !== null && headerTempRaw !== undefined
    ? Math.round(headerTempRaw)
    : headerTempRaw;
  const headerWindRaw = selectedPoint
    ? (interpolated((p) => p.windKmh ?? null) ?? selectedPoint.point.windKmh ?? null)
    : daySummary
      ? daySummary.windKmh
      : w.windKmh;
  const headerWind = headerWindRaw !== null && headerWindRaw !== undefined
    ? Math.round(headerWindRaw)
    : headerWindRaw;
  const headerPrecip = selectedPoint
    ? (selectedPoint.point.rainPct ?? null)
    : daySummary
      ? daySummary.rainPct
      : w.rainChancePct;
  const headerHumidity = selectedPoint
    ? (selectedPoint.point.humidityPct ?? null)
    : daySummary
      ? null
      : w.humidityPct;
  const headerCode = selectedPoint
    ? selectedPoint.point.weatherCode
    : daySummary
      ? daySummary.weatherCode
      : w.weatherCode;
  const headerCondition = selectedPoint || daySummary
    ? (headerCode !== null && headerCode !== undefined
        ? (WMO_LABELS[headerCode] ?? "—")
        : "—")
    : (w.conditionLabel ?? "—");
  const headerDateKey = days[dropdownDay]?.dateKey ?? melbourneTodayKey();
  const headerWhen = `${shortDateLabel(headerDateKey)} ${new Intl.DateTimeFormat(
    "en-AU",
    { timeZone: "Australia/Melbourne", weekday: "short" },
  ).format(new Date(`${headerDateKey}T12:00:00Z`))}`;
  // The scrubbed hour under the date at the right (Sarah,
  // 1 Jan 2027 — her chosen spot for it), updating as she slides
  // through the graph: the nearest hour to the circle, in her
  // clean format ("3pm", no space, lowercase). Starts at the
  // current hour, where the circle starts; tapping another day
  // keeps the same hour on that day.
  const scrubHour =
    scrubOffset !== null
      ? (GRAPH_START_HOUR + Math.round(scrubOffset)) % 24
      : (selectedPoint?.hour ?? null);
  const headerTime =
    scrubHour !== null
      ? `${scrubHour % 12 === 0 ? 12 : scrubHour % 12}${scrubHour < 12 ? "am" : "pm"}`
      : null;

  // Axis figures at the chart's right name the week's scale: five
  // steps for wind as in the reference, top and bottom only for
  // temperature and precipitation.
  const axisSteps =
    metric === "wind"
      ? [0, maxV / 4, maxV / 2, (maxV * 3) / 4, maxV]
      : [minV, maxV];
  const axisLabel = (v: number) =>
    metric === "temperature"
      ? `${Math.round(v)}°`
      : metric === "precipitation"
        ? `${Math.round(v)}%`
        : `${Math.round(v)}`;

  return (
    <div>
      {/* Header neatened (Sarah, 31 Dec 2026): big temperature
          left, details in two neat rows — city and time on the
          first row at the right, Precipitation / Humidity / Wind
          and the condition on the second. */}
      <div className="flex items-start gap-2 sm:gap-3">
        <span className="mt-1 flex-none text-[28px] leading-none sm:text-4xl" aria-hidden="true">
          {dayWeatherEmoji(headerCode, headerPrecip)}
        </span>
        <div className="flex-none">
          <p
            className="font-display text-[38px] leading-none font-medium whitespace-nowrap sm:text-[46px]"
            style={{ color: "var(--subheading)" }}
          >
            {metric === "wind" ? (headerWind ?? "—") : (headerTemp ?? "—")}
            {metric === "wind" && (
              <span className="align-top text-base font-medium" style={{ color: "var(--dim)" }}>
                {" "}
                KMPH
              </span>
            )}
          </p>
          <p className="mt-1 text-[13px] whitespace-nowrap" style={{ color: "var(--dim)" }}>
            {headerCondition}
          </p>
          {/* Always rendered (blank when unknown) so the header
              height never changes while sliding — a line appearing
              or vanishing shifted the graph up and down. */}
          <p
            className="text-[13px] whitespace-nowrap"
            style={{ color: "var(--dim)" }}
            aria-hidden={headerPrecip === null || headerPrecip === undefined}
          >
            {headerPrecip !== null && headerPrecip !== undefined
              ? `${headerPrecip}% chance of rain`
              : " "}
          </p>
        </div>
        <div className="ml-auto min-w-0 text-right">
          <p className="mini-heading text-sm font-semibold whitespace-nowrap sm:text-base">
            {headerWhen}
          </p>
          {/* Scrubbed hour under the date (Sarah, 1 Jan 2027),
              updating as she slides. Always rendered (blank when
              unknown) so the header height never changes. */}
          <p
            data-testid="weather-scrub-time"
            className="mini-heading mt-0.5 text-sm font-semibold whitespace-nowrap sm:text-base"
            aria-hidden={headerTime === null}
          >
            {headerTime ?? " "}
          </p>
          {/* No source label in the box (Sarah, 31 Dec 2026). */}
        </div>
      </div>

      {/* Tabs with the reference's 2px underline, in each metric's
          Design System colour. */}
      <div className="mt-4 flex gap-7" role="tablist" aria-label="Hourly chart">
        {METRICS.map((m) => {
          const active = m.id === metric;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMetric(m.id)}
              className="pb-1.5 text-sm"
              style={{
                color: active ? "var(--subheading)" : "var(--dim)",
                fontWeight: active ? 600 : 400,
                borderBottom: `2px solid ${active ? m.colour : "transparent"}`,
                minHeight: "2rem",
              }}
            >
              {m.label}
            </button>
          );
        })}
      </div>

      {/* The smooth curve: the selected day, filling the width. */}
      <div className="relative mt-1">
        <div
          ref={chartRef}
          data-no-swipe
          data-testid="weather-chart"
          data-selected-day-index={dropdownDay}
          data-selected-date={days[dropdownDay]?.dateKey ?? ""}
          tabIndex={0}
          role="img"
          aria-label={`${metricMeta?.label ?? "Hourly"} chart for ${headerWhen}, 7am to 12am — drag your finger across to scrub through its hours`}
          onPointerDown={onScrubDown}
          onPointerMove={onScrubMove}
          onPointerUp={onScrubUp}
          onPointerCancel={onScrubUp}
          style={{ touchAction: "pan-y" }}
          onKeyDown={(e) => {
            if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
            e.preventDefault();
            const dir = e.key === "ArrowRight" ? 1 : -1;
            const dayIdxs = timeline.map((_, i) => i);
            const firstIdx = dayIdxs[0] ?? 0;
            const lastIdx = dayIdxs[dayIdxs.length - 1] ?? timeline.length - 1;
            const current = selectedIdx ?? firstIdx;
            const next = Math.min(lastIdx, Math.max(firstIdx, current + dir));
            const picked = timeline[next];
            if (!picked) return;
            setSelectedIdx(next);
            setScrubOffset(picked.offset);
            scrubShown.current = picked.offset;
            scrubTarget.current = picked.offset;
            // The selected day fills the width; sliding stays on it.
          }}
          className="weather-chart-viewport overflow-hidden"
        >
          {hasCurve && hasDayCurve ? (
            <svg
              key={`${metric}-${dropdownDay}`}
              className="weather-chart-fade block"
              width={chartW}
              height={chartH}
              aria-hidden="true"
            >
              <defs>
                {/* Sarah's slider gradient exactly: each hour's
                    Design System medium tone (tempTrackColor), the
                    same stops her hourly slider track carried. */}
                <linearGradient id="weather-temp-stroke" x1="0" x2="1" y1="0" y2="0">
                  {timeline
                    .filter((_, i) => i % 3 === 0 || i === timeline.length - 1)
                    .map((t) => (
                      <stop
                        key={t.offset}
                        offset={`${lastOffset > 0 ? (t.offset / lastOffset) * 100 : 0}%`}
                        stopColor={tempTrackColor(t.point.tempC)}
                      />
                    ))}
                </linearGradient>
                <linearGradient id="weather-temp-fill" x1="0" x2="1" y1="0" y2="0">
                  {timeline
                    .filter((_, i) => i % 3 === 0 || i === timeline.length - 1)
                    .map((t) => (
                      <stop
                        key={t.offset}
                        offset={`${lastOffset > 0 ? (t.offset / lastOffset) * 100 : 0}%`}
                        stopColor={tempTrackColor(t.point.tempC)}
                      />
                    ))}
                </linearGradient>
                {/* Curve and fill stay inside the plot area: hours
                    outside the current scale (the neighbouring day
                    clip at the baseline/top instead
                    of painting over the hour labels. */}
                <clipPath id="weather-plot-clip">
                  <rect x={0} y={0} width={chartW} height={baseY} />
                </clipPath>
              </defs>

              {/* Wind axis gridlines */}
              {metric === "wind" &&
                axisSteps.map((v, i) => (
                <line
                  key={i}
                  x1={0}
                  x2={chartW}
                  y1={yFor(v)}
                  y2={yFor(v)}
                  stroke="var(--border)"
                  strokeWidth={1}
                />
              ))}

              <g clipPath="url(#weather-plot-clip)">
                <path
                  d={smoothPath(curvePts, baseY)}
                  fill={metric === "temperature" ? "url(#weather-temp-fill)" : metricMeta?.fill}
                  opacity={metric === "temperature" ? 0.65 : 0.5}
                />
                {gustPts.length >= 2 && (
                  <path
                    d={smoothPath(gustPts, null)}
                    fill="none"
                    stroke="#BCB9E0"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                )}
              {/* One consistent line across all three graphs (Sarah,
                  31 Dec 2026): solid, same 4.5 thickness, round caps —
                  only the colour changes per metric. The gust curve
                  above stays thinner and lighter so sustained wind
                  still reads as the main line. */}
              <path
                d={smoothPath(curvePts, null)}
                fill="none"
                stroke={
                  metric === "temperature"
                    ? "url(#weather-temp-stroke)"
                    : metricMeta?.colour
                }
                strokeWidth={4.5}
                strokeLinecap="round"
              />
              </g>

              {/* Wind direction arrows above the curve */}
              {metric === "wind" &&
                timeline.map((t, i) => {
                  if (!isGraphTick(t.offset) || t.point.windDirDeg == null) return null;
                  const isSelected = i === selectedIdx;
                  return (
                    <text
                      key={i}
                      x={xFor(t.offset)}
                      y={16}
                      textAnchor="middle"
                      fontSize={13}
                      fontWeight={isSelected ? 700 : 400}
                      fill={isSelected ? "var(--subheading)" : "var(--dim)"}
                      transform={`rotate(${(t.point.windDirDeg + 180) % 360} ${xFor(t.offset)} 12)`}
                    >
                      ↑
                    </text>
                  );
                })}

              {/* Value labels above every third hour (the reference's
                  the 7am–12am ticks); the picked hour is bold when it
                  lands on one. No extra label pops in for other
                  picked hours — labels appearing and vanishing while
                  sliding read as the graph jumping around. */}
              {metric !== "wind" &&
                curvePts.map(({ x, y, i, t, v }) => {
                  const isSelected = i === selectedIdx;
                  if (!isGraphTick(t.offset)) return null;
                  return (
                    <text
                      key={i}
                      data-weather-value={metricLabel(v, metric)}
                      data-day-index={t.dayIndex}
                      data-hour={t.hour}
                      x={x}
                      y={Math.min(baseY - 6, Math.max(12, y - 8))}
                      textAnchor="middle"
                      fontSize={12}
                      fontWeight={700}
                      fill={
                        metric === "temperature"
                          ? tempColor(v)
                          : metric === "precipitation"
                            ? "#7E93E0"
                            : "#8F83D8"
                      }
                    >
                      {metricLabel(v, metric)}
                    </text>
                  );
                })}

              {/* Picked hour dot */}
              {(() => {
                // The circle slider thumb Sarah drags along the line,
                // filled with her slider gradient colour at that
                // hour's temperature.
                const offset = scrubOffset ?? 0;
                const v =
                  scrubOffset !== null
                    ? interpolated((p) => metricValue(p, metric))
                    : (() => {
                        const first = timeline[0];
                        return first ? metricValue(first.point, metric) : null;
                      })();
                if (v === null) return null;
                const thumbColour =
                  metric === "temperature"
                    ? tempTrackColor(v)
                    : metricMeta?.colour;
                const thumbY = Math.min(baseY, Math.max(topPad, yFor(v)));
                return (
                  <g>
                    <circle
                      cx={xFor(offset)}
                      cy={thumbY}
                      r={7}
                      fill="var(--surface)"
                      stroke={thumbColour}
                      strokeWidth={3}
                    />
                    <circle
                      cx={xFor(offset)}
                      cy={thumbY}
                      r={3}
                      fill={thumbColour}
                    />
                  </g>
                );
              })()}

              {/* Hour labels below: 7 AM to 12 AM (Sarah, 1 Jan
                  2027), drawn from the fixed window ticks so the
                  ends read 7 AM / 12 AM even on the last forecast
                  day, whose curve stops at 11pm. */}
              {GRAPH_TICKS.map((tick) => (
                <text
                  key={tick.offset}
                  data-weather-hour-label={hourAmPm(tick.hour)}
                  // 10 PM and 12 AM sit only two hours apart, so
                  // nudge them outward or they run together on a
                  // phone ("10 PM12 AM").
                  x={
                    tick.offset === GRAPH_END_OFFSET
                      ? xFor(tick.offset) + 18
                      : tick.offset === 15
                        ? xFor(tick.offset) - 5
                        : xFor(tick.offset)
                  }
                  y={chartH - 8}
                  textAnchor={tick.offset === GRAPH_END_OFFSET ? "end" : "middle"}
                  fontSize={11}
                  fontWeight={400}
                  fill="var(--dim)"
                >
                  {hourAmPm(tick.hour)}
                </text>
              ))}
            </svg>
          ) : (
            <p className="py-10 text-center text-sm" style={{ color: "var(--dim)" }}>
              {metricMeta?.label} by the hour isn’t available right now.
            </p>
          )}
        </div>

        {/* Axis figures, fixed at the right like the reference's
            wind axis — now on all three graphs, naming the one
            consistent week scale. */}
        {hasCurve && hasDayCurve && (
          <div
            className="pointer-events-none absolute top-0 right-0 text-[12px] font-bold"
            style={{ color: "var(--subheading)", height: chartH }}
            aria-hidden="true"
          >
            {axisSteps.map((v, i) => (
              <span
                key={i}
                className="absolute right-0 -translate-y-1/2 rounded px-0.5"
                style={{
                  top: yFor(v),
                  background:
                    "color-mix(in srgb, var(--surface) 72%, transparent)",
                }}
              >
                {axisLabel(v)}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Week days under the divider, reference style: weekday,
          icon, high/low; the selected day sits on a light pill.
          Tapping a day moves the graph and header to that day and
          opens Sarah's dropdown for it. */}
      <div
        ref={carouselRef}
        data-no-swipe
        className="weather-days-carousel mt-2 flex gap-1 overflow-x-auto border-t pt-3"
        style={{ borderColor: "var(--border)" }}
        role="group"
        aria-label="Week forecast — tap a day to show its graph and details."
      >
        {days.map((d, dayIndex) => {
          const isSelected = dayIndex === dropdownDay;
          return (
            <button
              key={d.dateKey}
              type="button"
              aria-pressed={isSelected}
              aria-expanded={isSelected && dropdownOpen}
              aria-controls="day-detail-panel"
              aria-label={`${d.dayLabel} ${shortDateLabel(d.dateKey)} — show its graph and details`}
              onClick={() => pickDay(dayIndex)}
              data-day-index={dayIndex}
              className="w-[72px] flex-none rounded-xl px-1 py-2 text-center sm:flex-1"
              style={{
                background: isSelected ? "var(--tile)" : "transparent",
                color: "var(--text)",
                transition: "background 200ms ease",
              }}
            >
              {/* Date on the first line, just the day ("Thu") on the
                  second — on one line it was all squished (Sarah,
                  31 Dec 2026). */}
              <span className="mini-heading block text-[12px] font-semibold whitespace-nowrap">
                {shortDateLabel(d.dateKey)}
              </span>
              <span className="mini-heading block text-[12px] font-semibold whitespace-nowrap">
                {new Intl.DateTimeFormat("en-AU", {
                  timeZone: "Australia/Melbourne",
                  weekday: "short",
                }).format(new Date(`${d.dateKey}T12:00:00Z`))}
              </span>
              <span className="my-1 block text-[22px] leading-tight" aria-hidden="true">
                {dayWeatherEmoji(d.weatherCode, d.rainPct)}
              </span>
              <span className="font-display block text-[12px] leading-none whitespace-nowrap">
                <span style={{ color: d.highC !== null ? tempColor(d.highC) : undefined }}>
                  {d.highC ?? "—"}°
                </span>{" "}
                <span
                  className="font-medium"
                  style={{ color: d.lowC !== null ? tempColor(d.lowC) : "var(--dim)" }}
                >
                  {d.lowC ?? "—"}°
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Sarah's dropdown, kept as it was — Rain/Wind/UV/Sun for the
          day picked. */}
      <div
        className={`day-detail ${dropdownOpen && shownDay ? "day-detail-open" : ""}`}
        aria-hidden={!(dropdownOpen && shownDay)}
      >
        <div className="day-detail-clip">
          {shownDay && (
            <div id="day-detail-panel" className="mt-2 rounded-2xl bg-[var(--tile)] px-4 py-3">
              <p className="h3-heading">
                <span aria-hidden="true">
                  {dayWeatherEmoji(shownDay.weatherCode, shownDay.rainPct)}{" "}
                </span>
                {shortDateLabel(shownDay.dateKey)}{" "}
                {new Intl.DateTimeFormat("en-AU", {
                  timeZone: "Australia/Melbourne",
                  weekday: "short",
                }).format(new Date(`${shownDay.dateKey}T12:00:00Z`))}
                {shownDay.highC !== null && shownDay.lowC !== null && (
                  <span className="font-normal" style={{ color: "var(--dim)" }}>
                    {" "}
                    · <span style={{ color: tempColor(shownDay.highC) }}>{shownDay.highC}°</span> /{" "}
                    <span style={{ color: tempColor(shownDay.lowC) }}>{shownDay.lowC}°</span>
                  </span>
                )}
              </p>
              <dl className="dropdown-panel">
                <div className="dropdown-row dropdown-row--short">
                  <dt className="dropdown-label" style={{ fontWeight: 700 }}>Precipitation</dt>
                  <dd className="dropdown-value" style={{ color: "var(--dim)" }}>
                    {shownDay.rainPct !== null ? `Up to ${shownDay.rainPct}% chance of rain` : "—"}
                  </dd>
                </div>
                <div className="dropdown-row dropdown-row--short">
                  <dt className="dropdown-label" style={{ fontWeight: 700 }}>Humidity</dt>
                  <dd className="dropdown-value" style={{ color: "var(--dim)" }}>
                    {headerHumidity !== null &&
                    headerHumidity !== undefined
                      ? `${headerHumidity}%`
                      : "—"}
                  </dd>
                </div>
                <div className="dropdown-row dropdown-row--short">
                  <dt className="dropdown-label" style={{ fontWeight: 700 }}>Wind</dt>
                  <dd className="dropdown-value" style={{ color: "var(--dim)" }}>
                    {shownDay.windKmh !== null ? `Up to ${shownDay.windKmh} km/h` : "—"}
                  </dd>
                </div>
                <div className="dropdown-row dropdown-row--short">
                  <dt className="dropdown-label">UV</dt>
                  <dd className="dropdown-value" style={{ color: "var(--dim)" }}>
                    {shownDay.uvIndex != null
                      ? `${shownDay.uvIndex} (${uvCategory(shownDay.uvIndex)})`
                      : "—"}
                  </dd>
                </div>
                <div className="dropdown-row dropdown-row--short">
                  <dt className="dropdown-label">Sun</dt>
                  <dd className="dropdown-value" style={{ color: "var(--dim)" }}>
                    {shownDay.sunrise && shownDay.sunset
                      ? `${shownDay.sunrise} – ${shownDay.sunset}`
                      : shownDay.sunrise
                        ? `Up at ${shownDay.sunrise}`
                        : shownDay.sunset
                          ? `Down at ${shownDay.sunset}`
                          : "—"}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


/**
 * Weather-only error boundary (1 Jan 2027): if anything in the
 * weather rendering throws — malformed data, an unexpected shape —
 * only this box falls back to "isn't available"; the rest of
 * Melbourne (events, Explore, trips, Saved) renders normally
 * instead of the whole space showing blank. The device cache is
 * dropped so a poisoned cached reading can't crash the next open.
 */
class WeatherErrorBoundary extends Component<
  { onRetry: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(): void {
    clearLocalCache(WEATHER_CACHE_KEY);
  }

  render(): ReactNode {
    if (!this.state.failed) return this.props.children;
    return (
      <>
        <p className="mt-2 text-sm" style={{ color: "var(--dim)" }}>
          Weather isn’t available right now.
        </p>
        <button
          type="button"
          className="btn-purple mt-3"
          onClick={() => {
            this.setState({ failed: false });
            this.props.onRetry();
          }}
        >
          Try again
        </button>
      </>
    );
  }
}

export function WeatherSection() {
  // Seed from the last good reading kept on the device so the section
  // paints instantly on open; the query still refetches live in the
  // background and the fresh reading swaps in when it lands. The seed
  // is only used when it was fetched today in Melbourne, and
  // initialDataUpdatedAt carries its real fetch time so a seed older
  // than the stale window refetches behind the instant paint.
  // Shape-checked before it can paint: a malformed cached reading
  // is dropped, never rendered (see sanitizeWeather).
  const [cachedWeather] = useState(() =>
    sanitizeWeather(readCurrentWeatherCache<WeatherData>(WEATHER_CACHE_KEY)),
  );
  const cachedFetchedAt = cachedWeather?.fetchedAt
    ? Date.parse(cachedWeather.fetchedAt)
    : NaN;
  const weather = useQuery({
    queryKey: ["weather"],
    queryFn: () => api.getWeather({}),
    staleTime: 60_000,
    retry: 1,
    initialData: cachedWeather ?? undefined,
    initialDataUpdatedAt: Number.isFinite(cachedFetchedAt) ? cachedFetchedAt : 0,
  });
  // Live data is shape-checked too: missing/malformed weather shows
  // the unavailable state below, never a blank page.
  const w = sanitizeWeather(weather.data);
  useEffect(() => {
    if (w) writeLocalCache(WEATHER_CACHE_KEY, w);
  }, [w]);
  return (
    <section
      aria-label="Today's weather in Melbourne"
      className="weather-box glass-panel frame-blue rounded-[var(--radius)] p-5 lg:p-7"
    >
      <h2 className="section-heading">
        <span aria-hidden="true">🌤️ </span>
        <a
          href="https://www.google.com/search?q=Melbourne+weather"
          target="_blank"
          rel="noreferrer"
          className="no-underline"
        >
          Weather
        </a>
      </h2>
      {w?.ok ? (
        <>
          {w.stale && (
            <p className="mt-2 flex flex-wrap items-center gap-2 text-xs" style={{ color: "var(--dim)" }}>
              <span>
                Couldn’t refresh just now — showing the last reading
                {w.fetchedAt
                  ? ` from ${new Intl.DateTimeFormat("en-AU", {
                      hour: "numeric",
                      minute: "2-digit",
                      hour12: true,
                    })
                      .format(new Date(w.fetchedAt))
                      .toLowerCase()}`
                  : ""}
                .
              </span>
              <button
                type="button"
                onClick={() => void weather.refetch()}
                disabled={weather.isFetching}
                className="link-text disabled:opacity-60"
              >
                {weather.isFetching ? "Trying again…" : "Try again"}
              </button>
            </p>
          )}
          <div className="mt-3">
            <WeatherErrorBoundary onRetry={() => void weather.refetch()}>
              <KobraWeather w={w} />
            </WeatherErrorBoundary>
          </div>
        </>
      ) : (
        <>
          <p className="mt-2 text-sm" style={{ color: "var(--dim)" }}>
            {weather.isPending
              ? "Getting the weather…"
              : "Weather isn’t available right now."}
          </p>
          {!weather.isPending && (
            <button
              type="button"
              onClick={() => void weather.refetch()}
              disabled={weather.isFetching}
              className="btn-purple mt-3"
            >
              {weather.isFetching ? "Trying again…" : "Try again"}
            </button>
          )}
        </>
      )}
    </section>
  );
}
