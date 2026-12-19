# solar-sizer

**Work out what solar panels, inverter and batteries you need, from the appliances you actually use. Works for any town on Earth.**

**[Try the early preview](https://omotereolamide201.github.io/solar-sizer/)**

> **Status: early preview.** The calculator works, but the rules below are drafts. I'm asking installers and solar users to tell me what's wrong or missing before building the full tool. Please [open an issue](../../issues) or reply where you found this link.

## The problem

Ask "what inverter and battery do I need?" on a forum and you usually get a rule of thumb or a parts list, not a calculation. Vendor calculators exist, but most are built to collect leads, assume a home with steady grid power, and size systems for off-grid cabins rather than for a home that gets a few hours of grid a day.

solar-sizer is a free, open-source calculator that starts from your appliance list and shows every step of the working.

## What it does

You search for your town (anywhere in the world) or use your location, then list your appliances, how many of each, and how long each runs while the grid is off. You can also change the battery type, panel size and the sun figure it sizes for, and each choice shows what it would do to the system before you pick it. It tells you, in the sizes shops sell:

- **Inverter**: size in kVA and system voltage (12, 24 or 48 V), checked against the start-up surge of fridges, freezers, pumps and air conditioners
- **Battery bank**: total kWh and Ah, and how to make it from common units (for example 1 × 25.6 V 200 Ah)
- **Solar panels**: total watts and number of panels
- **Charge controller**: amps, for a separate MPPT controller or the one built into a hybrid inverter

It works in two modes:

- **Backup**: the grid is on for part of the day and the battery covers the outages. This is the common case in much of Africa, South Asia, the Caribbean and elsewhere, and a useful backup plan anywhere.
- **Off-grid**: no grid at all; the battery covers one or more days without sun.

## Example: a Lagos flat with a 12-hour night outage

| Appliance | Watts | Qty | Hours during outage | Energy |
| --- | ---: | ---: | ---: | ---: |
| LED bulbs | 10 | 6 | 6 | 360 Wh |
| Ceiling fans | 75 | 3 | 8 | 1,800 Wh |
| TV + decoder | 120 | 1 | 4 | 480 Wh |
| Chest freezer (motor) | 150 | 1 | 6 | 900 Wh |
| Wi-Fi router | 10 | 1 | 12 | 120 Wh |
| Laptop | 65 | 1 | 3 | 195 Wh |
| Phone chargers | 10 | 4 | 2 | 80 Wh |
| **Total** | **670 W if all on** | | | **3,935 Wh** |

Battery: LiFePO4. Sun: 3.82 peak sun hours, Lagos's worst month (July).

**Result**

| Part | Size | Working |
| --- | --- | --- |
| Inverter | **1.5 kVA, 24 V** | 670 W × 1.25 margin = 838 W; 1.5 kVA × 0.8 power factor = 1,200 W. Surge: freezer start 450 W + other loads 520 W = 970 W |
| Battery | **5.12 kWh: 1 × 25.6 V 200 Ah LiFePO4** | 3,935 Wh ÷ (0.9 depth of discharge × 0.95 efficiency) = 4,602 Wh needed |
| Panels | **1,650 W: 3 × 550 W** | 3,935 Wh ÷ (3.82 sun hours × 0.75 performance ratio) = 1,373 W needed |
| Charge controller | **100 A MPPT** | 1,650 W ÷ 24 V × 1.25 = 86 A |

In backup mode the grid also charges the battery, so the panels here are sized to refill it from the sun alone, even in July.

## How it calculates (draft rules: please check these)

1. **Energy**: watts × quantity × hours used during the outage (backup) or per day (off-grid).
2. **Inverter**: continuous rating at least 1.25 × everything that can run at once. Converted to kVA at a 0.8 power factor and rounded up to common sizes (1, 1.5, 2.5, 3.5, 5, 7.5, 10, 15 kVA). Surge check: the largest motor's start-up power (about 3 × running for fridges, freezers, pumps and non-inverter ACs) plus everything else running must fit within 2 × the inverter's rating, a typical short surge capacity.
3. **System voltage**: chosen from the larger of the inverter and panel power: up to 1,000 W → 12 V, up to 3,000 W → 24 V, above that → 48 V.
4. **Battery**: energy ÷ (usable depth of discharge × efficiency). Defaults: LiFePO4 90% and 95%; lead-acid or AGM 50% and 85%. Off-grid mode multiplies by days of autonomy. The bank is built from common units (LiFePO4 at 12.8, 25.6 or 51.2 V in 100 or 200 Ah; lead-acid as 12 V 200 Ah in series), choosing the smallest bank that covers the need.
5. **Panels**: energy ÷ (peak sun hours × 0.75), rounded up to whole panels. By default the sun hours are those of the darkest month, so solar alone refills the battery all year. Where the darkest month has under 1.5 sun hours (most of Europe, Canada and the far south), sizing for it gives absurd arrays, so the page switches to the yearly average and says to plan on the grid or a generator in winter. You can choose either, or type your own figure.
6. **Charge controller**: panel watts ÷ system voltage × 1.25.

The method follows the standard stand-alone PV sizing procedure (Sandia's *Stand-Alone Photovoltaic Systems* handbook and IEEE 1562), with a backup mode added.

## How it is packaged

- **Now:** the [early preview](https://omotereolamide201.github.io/solar-sizer/), a free web page with a shareable link to your result. Your inputs stay in the link and are never stored on a server.
- **Now:** [`src/core.js`](src/core.js), the sizing rules as a small JavaScript module with no dependencies, with tests.
- **Planned:** a `<solar-sizer>` element that installers can drop into any web page, and offline use on a phone.

## Not in the first version

Cable and breaker sizing, payback and tariff maths, product recommendations, and hour-by-hour simulation.

## Sun data

Peak sun hours come from [NASA POWER](https://power.larc.nasa.gov/) monthly climatology (2001–2025), which is free, needs no account and covers every point on Earth. When you pick a place, the page fetches its 12 monthly values live ([`src/sun.js`](src/sun.js)) and shows them as a chart. Town search uses the free [Open-Meteo geocoding API](https://open-meteo.com/en/docs/geocoding-api), based on [GeoNames](https://www.geonames.org/) data.

46 cities across every continent are built in ([`src/sun-hours.js`](src/sun-hours.js)), so they load instantly and work offline. Anywhere else needs a connection once; after that the sun data travels inside your share link. You can also type your own figure.

Only the town you search for and its coordinates are sent to those two services. Your appliance list never leaves your browser.

## Run it yourself

The page has no build step. Serve the folder with any static server and open `index.html`, for example `npx serve .`. Run the tests with `npm test` (Node 18 or newer).

## Important

Results are a **preliminary estimate**. Have a qualified installer check the design before you buy equipment. An undersized system can overheat cables and damage batteries.

## Feedback wanted

I especially want to hear from installers and people who have bought a system:

- Do the example results match what you would install for that home?
- Are any of the draft rules or defaults wrong for your market?
- Which appliances and battery products should be built in?
- Would you use this on your website, or share results with customers over WhatsApp?

## License

[MIT](LICENSE) © Omotere Olamide
