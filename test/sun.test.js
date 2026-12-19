import { test } from 'node:test';
import assert from 'node:assert/strict';
import { summarize, parsePower } from '../src/sun.js';
import { CITIES } from '../src/sun-hours.js';
import { sizeArray } from '../src/core.js';

test('Lagos: worst month is July at 3.82, matching the README example', () => {
  const lagos = CITIES.find((c) => c.city === 'Lagos');
  const s = summarize(lagos.months);
  assert.equal(s.worst, 3.82);
  assert.equal(s.worstMonth, 'July');
  assert.equal(s.darkWinter, false);
});

test('southern hemisphere: worst month falls in mid-year', () => {
  const s = summarize(CITIES.find((c) => c.city === 'Cape Town').months);
  assert.ok(['May', 'June', 'July'].includes(s.worstMonth));
});

test('dark winters are flagged so the page can size for the yearly average', () => {
  const s = summarize(CITIES.find((c) => c.city === 'London').months);
  assert.equal(s.darkWinter, true);
  assert.ok(s.annual > 2);
});

test('every built-in city has 12 valid months', () => {
  assert.ok(CITIES.length >= 40);
  for (const c of CITIES) assert.doesNotThrow(() => summarize(c.months), c.city);
});

test('parses a NASA POWER response, and rejects missing data', () => {
  const ok = { properties: { parameter: { ALLSKY_SFC_SW_DWN: { JAN: 0.0113, FEB: 0.2652, MAR: 1.297, APR: 3.0427, MAY: 4.3836, JUN: 4.7947, JUL: 4.3138, AUG: 3.095, SEP: 1.6332, OCT: 0.5302, NOV: 0.0463, DEC: 0, ANN: 1.9591 } } } };
  const months = parsePower(ok);
  assert.equal(months.length, 12);
  assert.equal(summarize(months).worstMonth, 'December');
  const missing = structuredClone(ok);
  missing.properties.parameter.ALLSKY_SFC_SW_DWN.MAR = -999;
  assert.throws(() => parsePower(missing));
});

test('zero sun does not divide by zero', () => {
  const a = sizeArray(1000, { sunHours: 0 });
  assert.ok(Number.isFinite(a.neededW));
  assert.ok(Number.isFinite(a.panels));
});
