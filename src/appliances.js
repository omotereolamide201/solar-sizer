// Typical appliance power. Real figures vary: check the label on your appliance.
// surge: start-up multiple for motors (1 = none). hours: a starting guess for hours used.
export const APPLIANCES = [
  { name: 'LED bulb', watts: 10, surge: 1, hours: 6 },
  { name: 'Ceiling fan', watts: 75, surge: 1, hours: 8 },
  { name: 'Standing fan', watts: 55, surge: 1, hours: 8 },
  { name: 'TV (32–43 inch LED)', watts: 80, surge: 1, hours: 4 },
  { name: 'TV (50–65 inch LED)', watts: 150, surge: 1, hours: 4 },
  { name: 'Decoder (DStv, GOtv)', watts: 20, surge: 1, hours: 4 },
  { name: 'Wi-Fi router', watts: 10, surge: 1, hours: 12 },
  { name: 'Laptop', watts: 65, surge: 1, hours: 3 },
  { name: 'Desktop computer + monitor', watts: 200, surge: 1, hours: 4 },
  { name: 'Phone charger', watts: 10, surge: 1, hours: 2 },
  { name: 'Fridge (single door)', watts: 100, surge: 3, hours: 6 },
  { name: 'Fridge (double door)', watts: 150, surge: 3, hours: 6 },
  { name: 'Chest freezer', watts: 150, surge: 3, hours: 6 },
  { name: 'Inverter fridge', watts: 120, surge: 1.5, hours: 6 },
  { name: 'Air conditioner 1 HP', watts: 900, surge: 3, hours: 4 },
  { name: 'Air conditioner 1.5 HP', watts: 1300, surge: 3, hours: 4 },
  { name: 'Inverter air conditioner 1.5 HP', watts: 1000, surge: 1.5, hours: 4 },
  { name: 'Pressing iron', watts: 1000, surge: 1, hours: 0.5 },
  { name: 'Microwave', watts: 1000, surge: 1, hours: 0.25 },
  { name: 'Blender', watts: 400, surge: 2, hours: 0.1 },
  { name: 'Washing machine', watts: 500, surge: 2, hours: 1 },
  { name: 'Water pump 0.75 HP', watts: 750, surge: 3, hours: 0.5 },
  { name: 'Water pump 1 HP', watts: 1000, surge: 3, hours: 0.5 },
  { name: 'CCTV camera', watts: 10, surge: 1, hours: 12 },
  { name: 'Security light (LED)', watts: 30, surge: 1, hours: 10 },
  { name: 'Sound system', watts: 100, surge: 1, hours: 2 },
  { name: 'Printer', watts: 50, surge: 1, hours: 0.5 },
];

// The worked example from the README: a Lagos flat with a 12-hour night outage.
export const EXAMPLE = [
  { name: 'LED bulb', watts: 10, qty: 6, hours: 6, surge: 1 },
  { name: 'Ceiling fan', watts: 75, qty: 3, hours: 8, surge: 1 },
  { name: 'TV + decoder', watts: 120, qty: 1, hours: 4, surge: 1 },
  { name: 'Chest freezer', watts: 150, qty: 1, hours: 6, surge: 3 },
  { name: 'Wi-Fi router', watts: 10, qty: 1, hours: 12, surge: 1 },
  { name: 'Laptop', watts: 65, qty: 1, hours: 3, surge: 1 },
  { name: 'Phone charger', watts: 10, qty: 4, hours: 2, surge: 1 },
];
