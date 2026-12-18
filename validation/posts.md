# Demand check: posts, installer questions and tracker

Run this for two weeks (until about 1 January) before building. Attach `result-card.png` to every post. Posts link to the spec at https://github.com/omotereolamide201/solar-sizer.

Each forum has its own rules on self-promotion. These posts ask for feedback on a free tool and sell nothing, which most solar forums allow, but read each forum's rules before posting.

---

## 1. Nairaland (Science/Technology, or the solar/inverter threads)

**Title:** What inverter and battery does this house need? Checking a free sizing calculator

Good day all,

I'm building a free, open-source calculator that works out inverter, battery, panel and charge-controller sizes from the appliances you actually run during NEPA outages, not rules of thumb.

Before I write the code, I want installers and people who have bought systems to check my maths. The picture shows what it would recommend for a Lagos flat with a 12-hour night outage:

- 6 LED bulbs, 3 ceiling fans, TV + decoder, chest freezer, router, laptop, 4 phones
- 3,935 Wh used during the outage
- **Result:** 1.5 kVA 24 V inverter, 5.12 kWh lithium battery (1 × 25.6 V 200 Ah), 3 × 550 W panels, 100 A MPPT

My questions:

1. Is that what you would install for this house? If not, what would you change?
2. What appliances should be built in (pressing iron, borehole pump, 1 HP AC...)?
3. Installers: would you use a tool like this with customers, or share results on WhatsApp?

It will be free and open source. Full working: https://github.com/omotereolamide201/solar-sizer

---

## 2. r/SolarDIY and r/OffGrid

**Title:** Sanity-check my backup sizing rules before I build a free calculator

I'm building a free, open-source (MIT) sizing calculator for homes with **unreliable grid power**: the grid is on part of the day and a battery covers the outages, which is the normal case in Nigeria, Pakistan and similar places. Most calculators I found assume either steady grid power or a fully off-grid cabin.

Draft rules (example in the image):

- Inverter continuous ≥ 1.25 × simultaneous load; kVA at PF 0.8, rounded up to market sizes. Surge check = largest motor start (~3× running) + other running loads
- System voltage from the larger of inverter and array power: ≤1 kW 12 V, ≤3 kW 24 V, otherwise 48 V
- Battery Wh = outage Wh ÷ (DoD × efficiency); LiFePO4 defaults 90% / 95%, lead-acid 50% / 85%
- Array W = energy ÷ (worst-month peak sun hours × 0.75), sun hours from NASA POWER
- Controller A = array W ÷ system V × 1.25

What would you change? Anything that would get someone into trouble if they trusted these numbers?

Full spec: https://github.com/omotereolamide201/solar-sizer

---

## 3. Message to installers (WhatsApp, Facebook, or in person)

Hello [name], I'm a developer building a free tool that sizes solar, inverter and battery systems from a customer's appliance list. Before I build it, I'm asking a few installers to check the numbers. Could I ask you 5 quick questions? Here's an example result (picture attached).

1. For this house, what would you have installed? Same, bigger or smaller, and why?
2. How do you size systems for customers today: a spreadsheet, an app, or experience?
3. What do customers get wrong when they come to you with their own plan?
4. Would you use a tool like this with customers? On your website, on your phone, or by sending a link on WhatsApp?
5. Which appliances and battery brands do your customers ask about most?

Thank you. I'll share the tool with you first when it's ready.

---

## 4. Tracker

Fill this in as replies come in.

| Date | Where | Who (installer / buyer / other) | Did they check the numbers? | Would they use it? How? | Corrections or requests |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

## 5. Decide on about 1 January

**Build it if** you have at least 5 substantive replies (people who engaged with the numbers, not just "nice"), and at least 1–2 installers say they would use it or ask for the link.

**Switch to the runner-up (`<page-progress>`) if** two weeks bring fewer than a handful of substantive replies and no installer interest.

**Change the plan if** installers mostly sell over WhatsApp and have no websites: make the shareable result image and link the main feature, ahead of the embeddable `<solar-sizer>` element.

Corrections to the draft rules go straight into the spec and become test cases.
