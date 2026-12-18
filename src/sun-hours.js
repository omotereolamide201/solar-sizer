// Peak sun hours (kWh/m²/day of all-sky surface irradiance) per city: the worst month and the
// yearly average. Source: NASA Langley Research Center (LaRC) POWER Project, funded through the
// NASA Earth Science/Applied Science Program, monthly climatology 2001–2025 (community RE,
// parameter ALLSKY_SFC_SW_DWN), retrieved 2026-12-18.
// https://power.larc.nasa.gov/
export const CITIES = [
  {
    city: "Lagos",
    country: "Nigeria",
    worst: 3.82,
    worstMonth: "July",
    annual: 4.59
  },
  {
    city: "Abuja",
    country: "Nigeria",
    worst: 4.08,
    worstMonth: "August",
    annual: 5.29
  },
  {
    city: "Kano",
    country: "Nigeria",
    worst: 5.5,
    worstMonth: "December",
    annual: 6
  },
  {
    city: "Ibadan",
    country: "Nigeria",
    worst: 3.58,
    worstMonth: "August",
    annual: 4.63
  },
  {
    city: "Port Harcourt",
    country: "Nigeria",
    worst: 3.2,
    worstMonth: "July",
    annual: 4.12
  },
  {
    city: "Enugu",
    country: "Nigeria",
    worst: 3.91,
    worstMonth: "August",
    annual: 4.72
  },
  {
    city: "Kaduna",
    country: "Nigeria",
    worst: 4.56,
    worstMonth: "August",
    annual: 5.63
  },
  {
    city: "Benin City",
    country: "Nigeria",
    worst: 3.69,
    worstMonth: "August",
    annual: 4.45
  },
  {
    city: "Accra",
    country: "Ghana",
    worst: 4.24,
    worstMonth: "June",
    annual: 4.9
  },
  {
    city: "Nairobi",
    country: "Kenya",
    worst: 4.74,
    worstMonth: "June",
    annual: 5.82
  },
  {
    city: "Johannesburg",
    country: "South Africa",
    worst: 3.95,
    worstMonth: "June",
    annual: 5.58
  },
  {
    city: "Cape Town",
    country: "South Africa",
    worst: 2.63,
    worstMonth: "June",
    annual: 5.56
  },
  {
    city: "Karachi",
    country: "Pakistan",
    worst: 4.13,
    worstMonth: "December",
    annual: 5.61
  },
  {
    city: "Lahore",
    country: "Pakistan",
    worst: 2.9,
    worstMonth: "December",
    annual: 4.93
  }
];
