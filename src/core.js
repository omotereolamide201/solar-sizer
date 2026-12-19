/**
 * solar-sizer core: sizes an inverter, battery bank, solar array and charge
 * controller from a list of appliances. No dependencies.
 *
 * EARLY PREVIEW. These are draft rules published for feedback. Results are
 * preliminary estimates; a qualified installer must check any design.
 * MIT License.
 */

/** Battery chemistry defaults. All can be overridden. */
export const CHEMISTRIES = {
  lifepo4: { label: 'Lithium (LiFePO4)', dod: 0.9, efficiency: 0.95 },
  leadacid: { label: 'Lead-acid / AGM / gel', dod: 0.5, efficiency: 0.85 },
};

/** Common inverter sizes in kVA. */
export const INVERTER_KVA = [1, 1.5, 2.5, 3.5, 5, 7.5, 10, 15];

/** Common MPPT charge controller ratings in amps. */
export const CONTROLLER_AMPS = [20, 30, 40, 60, 80, 100, 120, 150];

export const DEFAULTS = {
  mode: 'backup',          // 'backup' (grid part of the day) or 'offgrid'
  chemistry: 'lifepo4',
  sunHours: 3.82,          // worst-month peak sun hours (Lagos, July)
  autonomyDays: 1,         // off-grid only: days the battery must last without sun
  panelWatts: 550,
  margin: 1.25,            // safety margin on inverter and controller
  powerFactor: 0.8,        // kVA to W
  performanceRatio: 0.75,  // array losses: heat, dust, wiring, controller
  surgeCapacity: 2,        // inverter surge rating as a multiple of continuous
};

const round = (n, dp = 0) => Number(n.toFixed(dp));

/**
 * Energy and power from the appliance list.
 * Each appliance: { name, watts, qty, hours, surge } where hours are hours used
 * during the outage (backup) or per day (off-grid), and surge is the start-up
 * multiple for motors (1 = none, about 3 for fridges, freezers, pumps and
 * non-inverter air conditioners).
 */
export function sizeLoad(appliances) {
  const rows = appliances
    .map((a) => ({
      name: String(a.name ?? 'Appliance'),
      watts: clampNumber(a.watts, 0, 100000),
      qty: Math.round(clampNumber(a.qty, 0, 1000)),
      hours: clampNumber(a.hours, 0, 24),
      surge: clampNumber(a.surge ?? 1, 1, 10),
    }))
    .filter((a) => a.watts > 0 && a.qty > 0);

  const energyWh = rows.reduce((s, a) => s + a.watts * a.qty * a.hours, 0);
  const runningW = rows.reduce((s, a) => s + a.watts * a.qty, 0);

  // Worst case start-up: the biggest single motor starting while everything else runs.
  const motors = rows.filter((a) => a.surge > 1);
  const biggest = motors.reduce(
    (best, a) => (a.watts * (a.surge - 1) > best.extra ? { a, extra: a.watts * (a.surge - 1) } : best),
    { a: null, extra: 0 },
  );
  const surgeW = runningW + biggest.extra;

  return { rows, energyWh, runningW, surgeW, largestMotor: biggest.a?.name ?? null };
}

/** Inverter size: continuous and surge, rounded up to common kVA sizes. */
export function sizeInverter({ runningW, surgeW }, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const continuousW = runningW * o.margin;
  const fits = (kva) => {
    const w = kva * 1000 * o.powerFactor;
    return w >= continuousW && w * o.surgeCapacity >= surgeW;
  };
  const kva = INVERTER_KVA.find(fits) ?? null;
  const surgeLimited = kva !== null && INVERTER_KVA.find((k) => k * 1000 * o.powerFactor >= continuousW) !== kva;
  return {
    kva,
    watts: kva === null ? null : kva * 1000 * o.powerFactor,
    continuousNeededW: round(continuousW),
    surgeNeededW: round(surgeW),
    surgeLimited,
    tooLarge: kva === null,
  };
}

/** System voltage from the larger of inverter and array power. */
export function chooseVoltage(inverterW, arrayW) {
  const basis = Math.max(inverterW ?? 0, arrayW ?? 0);
  if (basis <= 1000) return 12;
  if (basis <= 3000) return 24;
  return 48;
}

/** Battery bank, and how to build it from common units. */
export function sizeBattery(energyWh, volts, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const chem = { ...CHEMISTRIES[o.chemistry], ...pick(opts, ['dod', 'efficiency']) };
  const days = o.mode === 'offgrid' ? Math.max(1, o.autonomyDays) : 1;
  const neededWh = (energyWh * days) / (chem.dod * chem.efficiency);
  const neededAh = neededWh / volts;

  let build;
  if (o.chemistry === 'lifepo4') {
    // LiFePO4 units at the system voltage: 12.8, 25.6 or 51.2 V, 100 or 200 Ah.
    const unitV = { 12: 12.8, 24: 25.6, 48: 51.2 }[volts];
    const options = [100, 200].map((ah) => {
      const count = Math.max(1, Math.ceil(neededWh / (unitV * ah)));
      return { count, unit: `${unitV} V ${ah} Ah`, kWh: round((count * unitV * ah) / 1000, 2) };
    });
    // Least spare capacity first, then fewest units.
    options.sort((a, b) => a.kWh - b.kWh || a.count - b.count);
    build = { ...options[0], series: 1, parallel: options[0].count };
  } else {
    // Lead-acid: 12 V 200 Ah units, in series to reach the system voltage.
    const series = volts / 12;
    const parallel = Math.max(1, Math.ceil(neededAh / 200));
    build = { count: series * parallel, unit: '12 V 200 Ah', series, parallel, kWh: round((series * parallel * 12 * 200) / 1000, 2) };
  }

  return { neededWh: round(neededWh), neededAh: round(neededAh), days, dod: chem.dod, efficiency: chem.efficiency, build };
}

/** Solar array: enough to refill the battery's daily energy in the worst month. */
export function sizeArray(energyWh, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  // Guard against near-zero sun (polar winters); the page warns and offers yearly-average sizing.
  const sun = Math.max(0.1, Number(o.sunHours) || 0);
  const neededW = energyWh / (sun * o.performanceRatio);
  const panels = Math.max(1, Math.ceil(neededW / o.panelWatts));
  return { neededW: round(neededW), panels, panelWatts: o.panelWatts, totalW: panels * o.panelWatts };
}

/** MPPT charge controller current. */
export function sizeController(arrayW, volts, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const neededA = (arrayW / volts) * o.margin;
  const amps = CONTROLLER_AMPS.find((a) => a >= neededA) ?? null;
  return { neededA: round(neededA), amps, multiple: amps === null };
}

/** Sizes the whole system and returns every assumption with the result. */
export function sizeSystem(appliances, opts = {}) {
  const o = { ...DEFAULTS, ...opts };
  const load = sizeLoad(appliances);
  const inverter = sizeInverter(load, o);
  const array = sizeArray(load.energyWh, o);
  const volts = chooseVoltage(inverter.watts ?? load.runningW * o.margin, array.totalW);
  const battery = sizeBattery(load.energyWh, volts, o);
  const controller = sizeController(array.totalW, volts, o);
  return {
    load,
    inverter: { ...inverter, volts },
    battery,
    array,
    controller,
    assumptions: {
      mode: o.mode,
      chemistry: o.chemistry,
      sunHours: o.sunHours,
      autonomyDays: o.mode === 'offgrid' ? o.autonomyDays : null,
      margin: o.margin,
      powerFactor: o.powerFactor,
      performanceRatio: o.performanceRatio,
      surgeCapacity: o.surgeCapacity,
      dod: battery.dod,
      efficiency: battery.efficiency,
    },
  };
}

function clampNumber(value, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.min(max, Math.max(min, n));
}

function pick(obj, keys) {
  const out = {};
  for (const k of keys) if (obj[k] !== undefined) out[k] = obj[k];
  return out;
}
