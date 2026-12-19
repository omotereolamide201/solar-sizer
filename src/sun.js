/**
 * Sun data for any place on Earth.
 *
 * Peak sun hours come from the NASA POWER climatology API (monthly averages of
 * all-sky surface irradiance, kWh/m²/day, which equals peak sun hours).
 * Place search uses the Open-Meteo geocoding API (GeoNames data).
 * Both are free, need no key and allow calls from a browser.
 */

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const KEYS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

/** Below this many sun hours in the worst month, sizing for that month makes no sense. */
export const DARK_MONTH = 1.5;

/** Worst month, its index and the yearly average from 12 monthly values. */
export function summarize(months) {
  if (!Array.isArray(months) || months.length !== 12 || months.some((v) => !Number.isFinite(v) || v < 0)) {
    throw new Error('Expected 12 monthly sun-hour values');
  }
  let worstIndex = 0;
  months.forEach((v, i) => { if (v < months[worstIndex]) worstIndex = i; });
  const annual = months.reduce((s, v) => s + v, 0) / 12;
  return {
    months,
    worst: months[worstIndex],
    worstIndex,
    worstMonth: MONTHS[worstIndex],
    annual: Number(annual.toFixed(2)),
    // Very dark winters (far north or south): sizing for the worst month gives absurd arrays.
    darkWinter: months[worstIndex] < DARK_MONTH,
  };
}

/** Parses a NASA POWER climatology response into 12 monthly values. */
export function parsePower(json) {
  const p = json?.properties?.parameter?.ALLSKY_SFC_SW_DWN;
  if (!p) throw new Error('No sun data in the response');
  const months = KEYS.map((k) => Number(p[k]));
  // POWER marks missing data as -999.
  if (months.some((v) => !Number.isFinite(v) || v < 0)) throw new Error('Sun data is missing for this place');
  return months.map((v) => Number(v.toFixed(2)));
}

/** Fetches monthly peak sun hours for a latitude and longitude. */
export async function fetchSunHours(lat, lon, { signal } = {}) {
  const url = new URL('https://power.larc.nasa.gov/api/temporal/climatology/point');
  url.search = new URLSearchParams({
    parameters: 'ALLSKY_SFC_SW_DWN',
    community: 'RE',
    latitude: lat.toFixed(4),
    longitude: lon.toFixed(4),
    format: 'JSON',
  });
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`NASA POWER answered ${res.status}`);
  return parsePower(await res.json());
}

/** Searches for towns and cities by name. */
export async function searchPlaces(query, { signal, language = 'en' } = {}) {
  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.search = new URLSearchParams({ name: query, count: '8', language, format: 'json' });
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Place search answered ${res.status}`);
  const json = await res.json();
  return (json.results ?? []).map((r) => ({
    name: r.name,
    detail: [r.admin1, r.country].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i).join(', '),
    lat: r.latitude,
    lon: r.longitude,
  }));
}
