import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sizeLoad, sizeInverter, sizeSystem, chooseVoltage, sizeBattery } from '../src/core.js';

// The worked example from the README: a Lagos flat with a 12-hour night outage.
const lagosFlat = [
  { name: 'LED bulbs', watts: 10, qty: 6, hours: 6 },
  { name: 'Ceiling fans', watts: 75, qty: 3, hours: 8 },
  { name: 'TV + decoder', watts: 120, qty: 1, hours: 4 },
  { name: 'Chest freezer', watts: 150, qty: 1, hours: 6, surge: 3 },
  { name: 'Wi-Fi router', watts: 10, qty: 1, hours: 12 },
  { name: 'Laptop', watts: 65, qty: 1, hours: 3 },
  { name: 'Phone chargers', watts: 10, qty: 4, hours: 2 },
];

test('README example: load', () => {
  const load = sizeLoad(lagosFlat);
  assert.equal(load.energyWh, 3935);
  assert.equal(load.runningW, 670);
  assert.equal(load.surgeW, 970);
  assert.equal(load.largestMotor, 'Chest freezer');
});

test('README example: full system matches the published result card', () => {
  const r = sizeSystem(lagosFlat, { sunHours: 3.82, chemistry: 'lifepo4' });
  assert.equal(r.inverter.kva, 1.5);
  assert.equal(r.inverter.volts, 24);
  assert.equal(r.inverter.continuousNeededW, 838);
  assert.equal(r.battery.neededWh, 4602);
  assert.deepEqual(
    { count: r.battery.build.count, unit: r.battery.build.unit, kWh: r.battery.build.kWh },
    { count: 1, unit: '25.6 V 200 Ah', kWh: 5.12 },
  );
  assert.equal(r.array.neededW, 1373);
  assert.equal(r.array.panels, 3);
  assert.equal(r.array.totalW, 1650);
  assert.equal(r.controller.neededA, 86);
  assert.equal(r.controller.amps, 100);
});

test('a big motor start can push the inverter up a size', () => {
  // 900 W pump, 3x start: running 900 W, surge 2,700 W.
  // 1.5 kVA = 1,200 W continuous, 2,400 W surge: too small. 2.5 kVA fits.
  const inv = sizeInverter(sizeLoad([{ name: 'Borehole pump', watts: 900, qty: 1, hours: 1, surge: 3 }]));
  assert.equal(inv.kva, 2.5);
  assert.equal(inv.surgeLimited, true);
});

test('system voltage follows the larger of inverter and array power', () => {
  assert.equal(chooseVoltage(800, 900), 12);
  assert.equal(chooseVoltage(1200, 900), 24);
  assert.equal(chooseVoltage(1200, 3300), 48);
  assert.equal(chooseVoltage(4000, 1000), 48);
});

test('lead-acid needs about twice the capacity of lithium, built from 12 V units', () => {
  const lead = sizeBattery(3935, 24, { chemistry: 'leadacid' });
  assert.equal(lead.neededWh, 9259);        // 3935 / (0.5 x 0.85)
  assert.equal(lead.build.series, 2);        // 2 x 12 V = 24 V
  assert.equal(lead.build.parallel, 2);      // 386 Ah needed, 200 Ah units
  assert.equal(lead.build.count, 4);
});

test('off-grid mode multiplies battery storage by days of autonomy', () => {
  const one = sizeBattery(3000, 24, { mode: 'offgrid', autonomyDays: 1 });
  const three = sizeBattery(3000, 24, { mode: 'offgrid', autonomyDays: 3 });
  assert.ok(Math.abs(three.neededWh - one.neededWh * 3) <= 1); // allow for rounding
  assert.equal(three.days, 3);
});

test('battery bank is the smallest that covers the need, not the fewest units', () => {
  // 10,684 Wh needed at 48 V: 3 x 5.12 kWh (15.36) beats 2 x 10.24 kWh (20.48).
  const b = sizeBattery(9135, 48, { chemistry: 'lifepo4' });
  assert.equal(b.build.kWh, 15.36);
  assert.equal(b.build.count, 3);
  assert.ok(b.build.kWh * 1000 >= b.neededWh);
});

test('bad input is ignored rather than producing nonsense', () => {
  const load = sizeLoad([
    { name: 'Blank', watts: '', qty: 1, hours: 5 },
    { name: 'Negative', watts: -50, qty: 2, hours: 5 },
    { name: 'Too many hours', watts: 100, qty: 1, hours: 40 },
  ]);
  assert.equal(load.rows.length, 1);
  assert.equal(load.energyWh, 2400); // hours capped at 24
});

test('loads beyond the largest common inverter are flagged', () => {
  const inv = sizeInverter(sizeLoad([{ name: 'Factory', watts: 20000, qty: 1, hours: 1 }]));
  assert.equal(inv.tooLarge, true);
  assert.equal(inv.kva, null);
});
