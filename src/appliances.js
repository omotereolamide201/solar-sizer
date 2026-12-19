// Typical appliance power, grouped for the picker. Real figures vary: check the label on yours.
// surge: start-up multiple for motors (1 = none). hours: a starting guess for hours used.
export const APPLIANCE_GROUPS = [
  {
    group: 'Lights and fans',
    items: [
      { name: 'LED bulb', watts: 10, surge: 1, hours: 6 },
      { name: 'LED tube light', watts: 20, surge: 1, hours: 6 },
      { name: 'Outdoor security light', watts: 30, surge: 1, hours: 10 },
      { name: 'Ceiling fan', watts: 75, surge: 1, hours: 8 },
      { name: 'Standing or table fan', watts: 55, surge: 1, hours: 8 },
      { name: 'Evaporative air cooler', watts: 150, surge: 1.5, hours: 6 },
    ],
  },
  {
    group: 'TV, work and phones',
    items: [
      { name: 'TV, 32–43 inch', watts: 80, surge: 1, hours: 4 },
      { name: 'TV, 50–65 inch', watts: 150, surge: 1, hours: 4 },
      { name: 'Satellite or cable TV box', watts: 20, surge: 1, hours: 4 },
      { name: 'Wi-Fi router', watts: 10, surge: 1, hours: 12 },
      { name: 'Laptop', watts: 65, surge: 1, hours: 4 },
      { name: 'Desktop computer and monitor', watts: 200, surge: 1, hours: 4 },
      { name: 'Phone charger', watts: 10, surge: 1, hours: 2 },
      { name: 'Game console', watts: 150, surge: 1, hours: 2 },
      { name: 'Sound system', watts: 100, surge: 1, hours: 2 },
      { name: 'Printer', watts: 50, surge: 1, hours: 0.5 },
      { name: 'CCTV camera', watts: 10, surge: 1, hours: 12 },
      { name: 'CPAP machine', watts: 40, surge: 1, hours: 8 },
    ],
  },
  {
    group: 'Kitchen',
    items: [
      { name: 'Fridge, single door', watts: 100, surge: 3, hours: 8 },
      { name: 'Fridge, double door', watts: 150, surge: 3, hours: 8 },
      { name: 'Chest freezer', watts: 150, surge: 3, hours: 8 },
      { name: 'Inverter fridge', watts: 120, surge: 1.5, hours: 8 },
      { name: 'Microwave', watts: 1000, surge: 1, hours: 0.25 },
      { name: 'Electric kettle', watts: 2000, surge: 1, hours: 0.2 },
      { name: 'Blender', watts: 400, surge: 2, hours: 0.1 },
      { name: 'Rice cooker', watts: 700, surge: 1, hours: 0.5 },
      { name: 'Induction or electric hob, one ring', watts: 1500, surge: 1, hours: 1 },
    ],
  },
  {
    group: 'Cooling and heating',
    items: [
      { name: 'Air conditioner, 1 HP (9,000 BTU)', watts: 900, surge: 3, hours: 4 },
      { name: 'Air conditioner, 1.5 HP (12,000 BTU)', watts: 1300, surge: 3, hours: 4 },
      { name: 'Inverter air conditioner, 1.5 HP', watts: 1000, surge: 1.5, hours: 4 },
      { name: 'Electric space heater', watts: 1500, surge: 1, hours: 2 },
      { name: 'Electric blanket', watts: 60, surge: 1, hours: 4 },
    ],
  },
  {
    group: 'Water and laundry',
    items: [
      { name: 'Water or borehole pump, 0.75 HP', watts: 750, surge: 3, hours: 0.5 },
      { name: 'Water or borehole pump, 1 HP', watts: 1000, surge: 3, hours: 0.5 },
      { name: 'Washing machine', watts: 500, surge: 2, hours: 1 },
      { name: 'Clothes iron', watts: 1000, surge: 1, hours: 0.5 },
      { name: 'Hair dryer', watts: 1500, surge: 1, hours: 0.2 },
      { name: 'Electric water heater', watts: 2000, surge: 1, hours: 1 },
    ],
  },
];

export const APPLIANCES = APPLIANCE_GROUPS.flatMap((g) => g.items);

// The worked example from the README: a Lagos flat with a 12-hour night outage.
export const EXAMPLE = [
  { name: 'LED bulb', watts: 10, qty: 6, hours: 6, surge: 1 },
  { name: 'Ceiling fan', watts: 75, qty: 3, hours: 8, surge: 1 },
  { name: 'TV and TV box', watts: 120, qty: 1, hours: 4, surge: 1 },
  { name: 'Chest freezer', watts: 150, qty: 1, hours: 6, surge: 3 },
  { name: 'Wi-Fi router', watts: 10, qty: 1, hours: 12, surge: 1 },
  { name: 'Laptop', watts: 65, qty: 1, hours: 3, surge: 1 },
  { name: 'Phone charger', watts: 10, qty: 4, hours: 2, surge: 1 },
];
