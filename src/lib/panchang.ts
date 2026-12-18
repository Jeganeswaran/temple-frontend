/**
 * Drik-style panchang engine — pure, dependency-free and runs on the server or in the browser.
 *
 * Sun: Meeus ch. 25 (≈0.01°). Moon: Meeus ch. 47, main periodic terms (≈0.05°).
 * Sidereal positions use the Lahiri (Chitrapaksha) ayanamsa. Sunrise / sunset are the
 * apparent upper-limb events (−0.833° incl. refraction), as most printed panchangams use.
 * Elements that end close to a boundary can differ by a few minutes from other almanacs.
 */

const RAD = Math.PI / 180;
const DAY_MS = 86_400_000;
const MINUTE_MS = 60_000;
const J2000 = 2451545;

const sin = (deg: number) => Math.sin(deg * RAD);
const cos = (deg: number) => Math.cos(deg * RAD);
const norm360 = (deg: number) => ((deg % 360) + 360) % 360;
/** Signed angle in (−180, 180] */
const signed = (deg: number) => {
  const d = norm360(deg);
  return d > 180 ? d - 360 : d;
};

/** Terrestrial − Universal time (ΔT), ≈69 s for the 2020s — the series below run on TT */
const DELTA_T_MS = 69_000;

const julianDay = (ms: number) => (ms + DELTA_T_MS) / DAY_MS + 2440587.5;
const centuries = (ms: number) => (julianDay(ms) - J2000) / 36525;

/* ------------------------------------------------------------------ Sun */

interface SolarState {
  /** Apparent tropical longitude, degrees */
  longitude: number;
  /** Declination, degrees */
  declination: number;
  /** Equation of time, minutes */
  equationOfTime: number;
}

function sun(ms: number): SolarState {
  const T = centuries(ms);
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = 357.52911 + 35999.05029 * T - 0.0001537 * T * T;
  const e = 0.016708634 - 0.000042037 * T;
  const C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(M) + (0.019993 - 0.000101 * T) * sin(2 * M) + 0.000289 * sin(3 * M);
  const omega = 125.04 - 1934.136 * T;
  const longitude = norm360(L0 + C - 0.00569 - 0.00478 * sin(omega));
  const epsilon = 23.439291 - 0.0130042 * T + 0.00256 * cos(omega);
  const declination = Math.asin(sin(epsilon) * sin(longitude)) / RAD;
  const y = Math.tan((epsilon / 2) * RAD) ** 2;
  const eot =
    y * sin(2 * L0) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L0) - 0.5 * y * y * sin(4 * L0) - 1.25 * e * e * sin(2 * M);
  return { longitude, declination, equationOfTime: (4 * eot) / RAD };
}

/* ----------------------------------------------------------------- Moon */

// [D, M, M′, F, coefficient × 1e-6°] — Meeus table 47.A, terms above 0.002°
const MOON_TERMS: ReadonlyArray<readonly [number, number, number, number, number]> = [
  [0, 0, 1, 0, 6288774], [2, 0, -1, 0, 1274027], [2, 0, 0, 0, 658314], [0, 0, 2, 0, 213618],
  [0, 1, 0, 0, -185116], [0, 0, 0, 2, -114332], [2, 0, -2, 0, 58793], [2, -1, -1, 0, 57066],
  [2, 0, 1, 0, 53322], [2, -1, 0, 0, 45758], [0, 1, -1, 0, -40923], [1, 0, 0, 0, -34720],
  [0, 1, 1, 0, -30383], [2, 0, 0, -2, 15327], [0, 0, 1, 2, -12528], [0, 0, 1, -2, 10980],
  [4, 0, -1, 0, 10675], [0, 0, 3, 0, 10034], [4, 0, -2, 0, 8548], [2, 1, -1, 0, -7888],
  [2, 1, 0, 0, -6766], [1, 0, -1, 0, -5163], [1, 1, 0, 0, 4987], [2, -1, 1, 0, 4036],
  [2, 0, 2, 0, 3994], [4, 0, 0, 0, 3861], [2, 0, -3, 0, 3665], [0, 1, -2, 0, -2689],
  [2, 0, -1, 2, -2602], [2, -1, -2, 0, 2390], [1, 0, 1, 0, -2348], [2, -2, 0, 0, 2236],
  [0, 1, 2, 0, -2120], [0, 2, 0, 0, -2069], [2, -2, -1, 0, 2048], [2, 0, 1, -2, -1773],
  [2, 0, 0, 2, -1595], [4, -1, -1, 0, 1215], [0, 0, 2, 2, -1110], [3, 0, -1, 0, -892],
  [2, 1, 1, 0, -810], [4, -1, -2, 0, 759], [0, 2, -1, 0, -713], [2, 2, -1, 0, -700],
  [2, 1, -2, 0, 691], [2, -1, 0, -2, 596], [4, 0, 1, 0, 549], [0, 0, 4, 0, 537],
  [4, -1, 0, 0, 520], [1, 0, -2, 0, -487], [2, 1, 0, -2, -399], [0, 0, 2, -2, -381],
  [1, 1, 1, 0, 351], [3, 0, -2, 0, -340], [4, 0, -3, 0, 330], [2, -1, 2, 0, 327],
  [0, 2, 1, 0, -323], [1, 1, -1, 0, 299], [2, 0, 3, 0, 294],
];

/** Apparent tropical longitude of the Moon, degrees */
function moonLongitude(ms: number): number {
  const T = centuries(ms);
  const T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
  const F = 93.272095 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  const A1 = 119.75 + 131.849 * T;
  const A2 = 53.09 + 479264.29 * T;

  let sum = 3958 * sin(A1) + 1962 * sin(Lp - F) + 318 * sin(A2);
  for (const [d, m, mp, f, coef] of MOON_TERMS) {
    const eccentricity = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sum += coef * eccentricity * sin(d * D + m * M + mp * Mp + f * F);
  }
  const nutation = -0.00478 * sin(125.04452 - 1934.136261 * T);
  return norm360(Lp + sum / 1e6 + nutation);
}

/** Lahiri ayanamsa, degrees (true equinox) */
function ayanamsa(ms: number): number {
  const T = centuries(ms);
  return 23.85301 + 1.396971 * T + 0.000308 * T * T;
}

const siderealSun = (ms: number) => norm360(sun(ms).longitude - ayanamsa(ms));
const siderealMoon = (ms: number) => norm360(moonLongitude(ms) - ayanamsa(ms));
/** Moon − Sun elongation, 0–360° (0 = new moon, 180 = full moon) */
const elongation = (ms: number) => norm360(moonLongitude(ms) - sun(ms).longitude);

/* ------------------------------------------------------- Time zone helpers */

const tzFormatters = new Map<string, Intl.DateTimeFormat>();

/** UTC offset of `timeZone` at the given instant, minutes (IST → 330) */
export function timeZoneOffset(timeZone: string, ms: number): number {
  let fmt = tzFormatters.get(timeZone);
  if (!fmt) {
    fmt = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    });
    tzFormatters.set(timeZone, fmt);
  }
  const parts = fmt.formatToParts(new Date(ms));
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((x) => x.type === type)?.value ?? 0);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
  return Math.round((asUtc - Math.floor(ms / MINUTE_MS) * MINUTE_MS) / MINUTE_MS);
}

/** Calendar date ("YYYY-MM-DD") in `timeZone` at the given instant */
export function dateInZone(timeZone: string, ms: number = Date.now()): string {
  return new Date(ms + timeZoneOffset(timeZone, ms) * MINUTE_MS).toISOString().slice(0, 10);
}

/** Shift an ISO calendar date by whole days */
export function addDays(iso: string, days: number): string {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

/* ------------------------------------------------------- Sunrise / sunset */

const SUN_ALTITUDE = -0.833;

/** Sunrise (+1) or sunset (−1) instant for the local calendar date, or null in polar day/night */
function sunEvent(iso: string, lat: number, lng: number, kind: 1 | -1): number | null {
  const utcMidnight = Date.parse(`${iso}T00:00:00Z`);
  let event = utcMidnight + (720 - 4 * lng) * MINUTE_MS; // start at solar noon
  for (let i = 0; i < 3; i++) {
    const { declination, equationOfTime } = sun(event);
    const cosH = (sin(SUN_ALTITUDE) - sin(lat) * sin(declination)) / (cos(lat) * cos(declination));
    if (cosH < -1 || cosH > 1) return null;
    const hourAngle = Math.acos(cosH) / RAD;
    const minutes = 720 - 4 * lng - equationOfTime - kind * 4 * hourAngle;
    event = utcMidnight + minutes * MINUTE_MS;
  }
  return Math.round(event / MINUTE_MS) * MINUTE_MS;
}

/* --------------------------------------------------- Boundary root finding */

/**
 * Instant at which `angle` (monotonically increasing, wrapping at 360°) reaches `target`,
 * searching near `guess`. `rate` is the mean speed in degrees/day.
 */
function crossing(angle: (ms: number) => number, target: number, guess: number, rate: number): number {
  let t = guess;
  for (let i = 0; i < 8; i++) {
    const delta = signed(target - angle(t));
    t += (delta / rate) * DAY_MS;
    if (Math.abs(delta) < 1e-5) break;
  }
  return Math.round(t / MINUTE_MS) * MINUTE_MS;
}

interface Cycle {
  /** Angle that advances through the cycle */
  angle: (ms: number) => number;
  /** Width of one element, degrees */
  span: number;
  /** Mean angular speed, degrees/day */
  rate: number;
  count: number;
}

const TITHI: Cycle = { angle: elongation, span: 12, rate: 12.19, count: 30 };
const KARANA: Cycle = { angle: elongation, span: 6, rate: 12.19, count: 60 };
const NAKSHATRA: Cycle = { angle: siderealMoon, span: 360 / 27, rate: 13.18, count: 27 };
const MOON_SIGN: Cycle = { angle: siderealMoon, span: 30, rate: 13.18, count: 12 };
const YOGA: Cycle = { angle: (ms) => norm360(siderealMoon(ms) + siderealSun(ms)), span: 360 / 27, rate: 14.17, count: 27 };

export interface Period {
  /** 0-based index within its cycle */
  index: number;
  start: number;
  end: number;
}

function periodAt(cycle: Cycle, ms: number): Period {
  const a = cycle.angle(ms);
  const index = Math.floor(a / cycle.span) % cycle.count;
  const remaining = (index + 1) * cycle.span - a;
  const elapsed = a - index * cycle.span;
  return {
    index,
    start: crossing(cycle.angle, norm360(index * cycle.span), ms - (elapsed / cycle.rate) * DAY_MS, cycle.rate),
    end: crossing(cycle.angle, norm360((index + 1) * cycle.span), ms + (remaining / cycle.rate) * DAY_MS, cycle.rate),
  };
}

/** Every element of a cycle that is current at some point in [from, to) */
function periodsBetween(cycle: Cycle, from: number, to: number): Period[] {
  const list: Period[] = [];
  let p = periodAt(cycle, from);
  list.push(p);
  while (p.end < to && list.length < 4) {
    p = periodAt(cycle, p.end + MINUTE_MS);
    list.push(p);
  }
  return list;
}

/* -------------------------------------------------------------- Panchang */

export interface TimeRange {
  start: number;
  end: number;
}

export interface Location {
  lat: number;
  lng: number;
  timeZone: string;
}

export interface Panchang {
  date: string;
  /** 0 = Sunday */
  weekday: number;
  sunrise: number;
  sunset: number;
  nextSunrise: number;
  /** Elements current from sunrise to the next sunrise, first one prevailing at sunrise */
  tithis: Period[];
  nakshatras: Period[];
  yogas: Period[];
  karanas: Period[];
  /** Tithi prevailing at sunset (Pradosham / Shivaratri are observed by it) */
  tithiAtSunset: number;
  /** Sidereal sign of the Moon / Sun at sunrise, 0 = Mesha */
  moonRashi: number;
  /** Moon's signs from sunrise to the next sunrise (it changes sign every ~2¼ days) */
  moonRashis: Period[];
  sunRashi: number;
  /** Amanta lunar month, 0 = Chaitra */
  masa: number;
  adhikaMasa: boolean;
  /** 0 = Shukla, 1 = Krishna */
  paksha: 0 | 1;
  /** 0 = Uttarayana, 1 = Dakshinayana */
  ayana: 0 | 1;
  /** 0 = Vasanta … 5 = Shishira */
  ritu: number;
  /** Index in the 60-year cycle, 0 = Prabhava */
  samvatsara: number;
  shakaYear: number;
  /** Fraction of the Moon's disc lit at sunrise, 0–1, and whether it is waxing */
  moonIllumination: number;
  waxing: boolean;
  rahuKalam: TimeRange;
  yamagandam: TimeRange;
  gulikaKalam: TimeRange;
  abhijit: TimeRange;
  brahmaMuhurta: TimeRange;
}

// Which eighth of the daytime each kalam occupies (1-based), indexed by weekday from Sunday
const RAHU_PART = [8, 2, 7, 5, 6, 4, 3];
const YAMA_PART = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_PART = [7, 6, 5, 4, 3, 2, 1];

/** Instant of the new moon (Amavasya end) preceding `ms` */
function previousNewMoon(ms: number): number {
  return crossing(elongation, 0, ms - (elongation(ms) / TITHI.rate) * DAY_MS, TITHI.rate);
}

/** Local noon, used when the Sun never rises or sets (polar latitudes) */
const fallbackEvent = (iso: string, loc: Location, hour: number) =>
  Date.parse(`${iso}T00:00:00Z`) + (hour * 60 - timeZoneOffset(loc.timeZone, Date.parse(`${iso}T12:00:00Z`))) * MINUTE_MS;

export function computePanchang(iso: string, loc: Location): Panchang {
  const sunrise = sunEvent(iso, loc.lat, loc.lng, 1) ?? fallbackEvent(iso, loc, 6);
  const sunset = sunEvent(iso, loc.lat, loc.lng, -1) ?? fallbackEvent(iso, loc, 18);
  const nextSunrise = sunEvent(addDays(iso, 1), loc.lat, loc.lng, 1) ?? sunrise + DAY_MS;
  const weekday = new Date(`${iso}T00:00:00Z`).getUTCDay();

  const tithis = periodsBetween(TITHI, sunrise, nextSunrise);
  const tithi = tithis[0]!.index;

  // Lunar month: named after the solar sign in which its starting new moon falls (amanta)
  const startNewMoon = previousNewMoon(sunrise);
  const endNewMoon = crossing(elongation, 0, startNewMoon + 29.53 * DAY_MS, TITHI.rate);
  const signAtStart = Math.floor(siderealSun(startNewMoon) / 30);
  const signAtEnd = Math.floor(siderealSun(endNewMoon) / 30);
  const masa = (signAtStart + 1) % 12;

  const sunLong = siderealSun(sunrise);
  const year = Number(iso.slice(0, 4));
  const month = Number(iso.slice(5, 7));
  // Shaka year turns at Chaitra; Jan–Apr dates still in Magha/Phalguna/… belong to the previous year
  const shakaYear = year - 78 - (month <= 4 && masa >= 9 ? 1 : 0);

  const dayPart = (sunset - sunrise) / 8;
  const part = (n: number): TimeRange => ({ start: sunrise + (n - 1) * dayPart, end: sunrise + n * dayPart });
  const muhurta = (sunset - sunrise) / 15;
  const nightMuhurta = (nextSunrise - sunset) / 15;
  const midday = (sunrise + sunset) / 2;
  const elong = elongation(sunrise);

  return {
    date: iso,
    weekday,
    sunrise,
    sunset,
    nextSunrise,
    tithis,
    nakshatras: periodsBetween(NAKSHATRA, sunrise, nextSunrise),
    yogas: periodsBetween(YOGA, sunrise, nextSunrise),
    karanas: periodsBetween(KARANA, sunrise, nextSunrise),
    tithiAtSunset: Math.floor(elongation(sunset) / 12) % 30,
    moonRashi: Math.floor(siderealMoon(sunrise) / 30),
    moonRashis: periodsBetween(MOON_SIGN, sunrise, nextSunrise),
    sunRashi: Math.floor(sunLong / 30),
    masa,
    adhikaMasa: signAtStart === signAtEnd,
    paksha: tithi < 15 ? 0 : 1,
    ayana: sunLong >= 270 || sunLong < 90 ? 0 : 1,
    ritu: Math.floor(masa / 2),
    samvatsara: (((shakaYear + 11) % 60) + 60) % 60,
    shakaYear,
    moonIllumination: (1 - cos(elong)) / 2,
    waxing: elong < 180,
    rahuKalam: part(RAHU_PART[weekday]!),
    yamagandam: part(YAMA_PART[weekday]!),
    gulikaKalam: part(GULIKA_PART[weekday]!),
    abhijit: { start: midday - muhurta / 2, end: midday + muhurta / 2 },
    brahmaMuhurta: { start: sunrise - 2 * nightMuhurta, end: sunrise - nightMuhurta },
  };
}

/* ------------------------------------------------------------ Observances */

export type Observance = "ekadashi" | "purnima" | "amavasya" | "sankashti" | "vinayaka" | "pradosham" | "shivaratri";

/** Monthly vrat days, judged by the tithi at sunrise (or at sunset for Pradosham / Shivaratri) */
export function observancesOf(p: Panchang): Observance[] {
  const atSunrise = p.tithis[0]!.index;
  const list: Observance[] = [];
  if (atSunrise === 10 || atSunrise === 25) list.push("ekadashi");
  if (atSunrise === 14) list.push("purnima");
  if (atSunrise === 29) list.push("amavasya");
  if (atSunrise === 18) list.push("sankashti");
  if (atSunrise === 3) list.push("vinayaka");
  if (p.tithiAtSunset === 12 || p.tithiAtSunset === 27) list.push("pradosham");
  if (p.tithiAtSunset === 28) list.push("shivaratri");
  return list;
}

/**
 * Karana name index (0–10) for a karana number in the lunar month (0–59):
 * 0 Kimstughna, 1–7 the seven movable karanas (Bava … Vishti), 8 Shakuni, 9 Chatushpada, 10 Naga.
 */
export function karanaName(n: number): number {
  if (n === 0) return 0;
  if (n >= 57) return n - 49;
  return ((n - 1) % 7) + 1;
}
