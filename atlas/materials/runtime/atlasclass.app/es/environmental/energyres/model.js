// Energy resources model: every number the pages quote and the figure draws. Pure functions of the clock; each scene
// runs on its own loop (RUN, seconds) and every moving thing's period divides it, so nothing jumps when it wraps.
// Real data carry their source and year in a comment; teaching values made up for a figure say "hypothetical".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const RUN = { stock: 12, use: 12, coal: 12, trap: 12, frack: 12, nuke: 12, bio: 12, solar: 12, hydro: 6, geo: 9, cell: 6, wind: 16, save: 12 };
export const U = (c, key) => frac(c / RUN[key]);
// the reduced-motion still for each scene: a moment that shows the idea
// a scene's clock: the shared one, or under reduced motion the scene's still
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const STILL = { stock: 7, use: 6, coal: 8.5, trap: 9, frack: 7, nuke: 4, bio: 4, solar: 0.5, hydro: 2, geo: 3, cell: 2.5, wind: 6, save: 6 };
export const KWH_MJ = 3.6;                 // 1 kWh = 3.6 MJ (exact)

// ---------- 6.1 renewable and nonrenewable ----------
// a coal seam of 12 blocks mined out over one loop (it took millions of years to form); a woodlot cut no faster than
// it regrows; sunlight, which no use depletes. Hypothetical teaching quantities.
export const STOCK = { blocks: 12, mined: 9, trees: 6 };
export const blocksLeft = c => { const u = U(c, 'stock'); return STOCK.blocks - Math.floor(STOCK.mined * smooth(0.05, 0.85, u) + 1e-9); };
// tree i, one cycle per loop, each a sixth of a loop after the last: it is felled (fall 0 → 1), cleared, then regrows
// (size 0 → 1); so trees are cut at the rate they regrow and the woodlot holds steady
export const treePhase = (i, c) => frac(U(c, 'stock') - i / STOCK.trees);
export const treeFall = u => u < 0.1 ? smooth(0, 0.06, u) : 0;
export const treeSize = u => u < 0.1 ? 1 - smooth(0.06, 0.1, u) : smooth(0.1, 0.45, u);
export const treesStanding = c => Array.from({ length: STOCK.trees }, (_, i) => treePhase(i, c)).filter(u => treeFall(u) < 0.05 && treeSize(u) > 0.95).length;

// ---------- 6.2 global energy consumption ----------
// Primary energy per person, kWh. Our World in Data, "Energy use per person", from the Energy Institute Statistical
// Review of World Energy (2026 edition) and EIA; read Nov 2026.
export const PERCAP = [
  { name: 'United States', y0: 93272, y1: 75051, dev: true },
  { name: "Alemania", y0: 48327, y1: 33183, dev: true },
  { name: 'China', y0: 8954, y1: 31815, dev: false },
  { name: "India", y0: 3379, y1: 7419, dev: false },
];
export const YEARS = [2000, 2025];
export const GJ = kwh => kwh * KWH_MJ / 1000;
// world primary energy, 2023, EJ by source (Energy Institute Statistical Review of World Energy 2024; world average
// 77 GJ per person; total 620 EJ, a record)
export const MIX = [
  { key: 'oil', name: "Petróleo", ej: 196, fossil: true }, { key: 'coal', name: "Carbón", ej: 164, fossil: true },
  { key: 'gas', name: "Gas natural", ej: 144, fossil: true }, { key: 'hydro', name: "Hidroeléctrica", ej: 40 },
  { key: 'nuclear', name: "Nuclear", ej: 25 }, { key: 'renew', name: "Eólica, solar y otras renovables", ej: 51 },
];
export const MIX_TOTAL = MIX.reduce((s, m) => s + m.ej, 0);                                     // 620
export const FOSSIL_SHARE = MIX.filter(m => m.fossil).reduce((s, m) => s + m.ej, 0) / MIX_TOTAL;  // 0.81
export const WORLD_GJ = 77;
// 0 shows 2000, 1 shows 2025: each year held for most of a half loop, with a short change between
export const yearW = c => { const u = U(c, 'use'); return smooth(0.38, 0.5, u) * (1 - smooth(0.88, 1, u)); };
export const perCap = (p, w) => p.y0 + (p.y1 - p.y0) * w;

// ---------- 6.3 fuel types: from plant matter to anthracite ----------
// carbon content by mass of coal as mined: EIA, "Coal explained" (2023)
export const RANKS = [
  { key: 'plant', name: "Materia vegetal", c: null, note: "plantas muertas en un pantano" },
  { key: 'peat', name: "Turba", c: null, note: "parcialmente descompuesta, empapada" },
  { key: 'lignite', name: "Lignito", c: [25, 35], note: "carbón café blando" },
  { key: 'sub', name: "Subbituminoso", c: [35, 45], note: "carbón negro opaco" },
  { key: 'bit', name: "Bituminoso", c: [45, 86], note: "para electricidad y siderurgia" },
  { key: 'anth', name: "Antracita", c: [86, 97], note: "duro, brillante, raro" },
];
export const rankAt = c => Math.min(RANKS.length - 1, Math.floor(U(c, 'coal') * RANKS.length * 1.0));
export const midC = r => r.c ? (r.c[0] + r.c[1]) / 2 : 0;

// ---------- 6.4 distribution: an anticline trap ----------
// Proved reserves at the end of 2020, share of the world (BP Statistical Review of World Energy 2021, the last
// edition to publish reserves).
export const RESERVES = {
  oil: [["Venezuela", 17.5], ["Arabia Saudita", 17.2], ["Canadá", 9.7], ['Iran', 9.1], ["Irak", 8.4]],
  gas: [['Russia', 19.9], ['Iran', 17.1], ["Catar", 13.1], ["Turkmenistán", 7.2], ['United States', 6.7]],
  coal: [['United States', 23.2], ['Russia', 15.1], ["Australia", 14.0], ['China', 13.3], ["India", 10.3]],
};
export const MIDEAST_OIL = 48.3;      // % of world proved oil reserves in the Middle East, end of 2020 (same source)
export const TRAP = { drops: 18 };
// drop i: rising from the source rock to the trap's crest over its cycle (0 … 1)
export const dropU = (i, c) => frac(U(c, 'trap') * 2 + i / TRAP.drops);

// ---------- 6.5 fossil fuels: fracking and the power plant ----------
// methane burning: CH4 + 2 O2 → CO2 + 2 H2O, ΔH = −890 kJ per mol (standard enthalpy of combustion, NIST)
export const CH4_KJ = 890;
// fracturing fluid by volume, about 90% water, 9.5% sand, 0.5% chemicals (US DOE, "Shale Gas 101"); a median of about
// 1.5 million US gallons of water per well (EPA, Hydraulic Fracturing for Oil and Gas, final report, 2016)
export const FLUID = { water: 90, sand: 9.5, chem: 0.5, gallons: 1.5e6 };
// steam-plant efficiency: a heat rate of 10,000 Btu per kWh, roughly a coal plant's (EIA, 2023); 1 kWh = 3,412 Btu
export const HEAT_RATE = 10000, BTU_KWH = 3412;
export const PLANT_EFF = BTU_KWH / HEAT_RATE;        // 0.34
// the scene: frac fluid pumped down, fractures open, gas flows back up and is burned (hypothetical timing)
export const frackPhase = c => { const u = U(c, 'frack'); return { pump: smooth(0, 0.3, u) * (1 - smooth(0.85, 1, u)), crack: smooth(0.15, 0.45, u) * (1 - smooth(0.9, 1, u)), gas: smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)) }; };

// ---------- 6.6 nuclear power ----------
// half-lives: NNDC (Brookhaven), Chart of Nuclides
export const HALF = { cs137: 30.08, u235: 7.04e8, pu239: 24110, i131: 8.02 / 365.25 };
export const DECAY = { years: 150, run: RUN.nuke };
export const remaining = t => 0.5 ** (t / HALF.cs137);
export const decayT = c => DECAY.years * smooth(0.03, 0.9, U(c, 'nuke'));
// the chain reaction, staged: a neutron flies in, U-235 splits into two fragments and three neutrons, one of which
// splits the next nucleus while a control rod absorbs another
export const FISSION = { neutrons: 3, mev: 200 };   // about 200 MeV released per U-235 fission
export const fissionU = c => frac(U(c, 'nuke') * 2);
export const ACCIDENTS = [["Three Mile Island", "Pensilvania, EE. UU.", 1979], ["Chernóbil", "Ucrania (entonces URSS)", 1986], ["Fukushima Daiichi", "Japón", 2011]];
// US electricity 2023, % by source (EIA, "What is U.S. electricity generation by energy source?")
export const US_ELEC = { gas: 43.1, nuclear: 18.6, coal: 16.2, wind: 10.2, hydro: 5.7, solar: 3.9 };

// ---------- 6.7 biomass: corn ethanol ----------
// energy out per unit of fossil energy in for corn ethanol: 1.34 (USDA, Shapouri, Duffield and Wang, 2002)
export const EROI = 1.34;
export const BIO = { tokens: 10 };
export const bioU = (i, c) => frac(U(c, 'bio') + i / BIO.tokens);

// ---------- 6.8 solar ----------
export const LAT = 40, TILT = 23.44;                // a house at 40° N; Earth's axial tilt
export const NOON = { winter: 90 - LAT - TILT, summer: 90 - LAT + TILT };   // 26.6°, 73.4° above the horizon at noon
export const sunElev = c => sweep(c, NOON.winter, NOON.summer, RUN.solar);  // starts at the winter solstice
// the overhang: it reaches out OVER metres, its edge HIGH metres above the window's middle (hypothetical design)
export const HOUSE = { over: 0.9, high: 1.0 };
export const SHADE_ELEV = Math.atan2(HOUSE.high, HOUSE.over) * 180 / Math.PI;   // sun higher than this: shaded
export const PV = { eff: 0.21, sun: 1000 };          // a good module (about 21%) under full sun, 1,000 W per m²
export const pvU = (i, c) => frac(U(c, 'solar') * 3 + i / 8);

// ---------- 6.9 hydroelectric ----------
// a hypothetical dam: head 100 m, flow 500 m³/s, turbine and generator 90% efficient
export const DAM = { h: 100, Q: 500, eff: 0.9, rho: 1000, g: 9.81 };
export const J_PER_M3 = DAM.rho * DAM.g * DAM.h;                         // 981,000 J for each m³ falling 100 m
export const DAM_MW = DAM.eff * DAM.rho * DAM.g * DAM.Q * DAM.h / 1e6;   // 441 MW
export const THREE_GORGES_MW = 22500;    // installed capacity (China Three Gorges Corporation)
export const waterU = (i, c, n) => frac(U(c, 'hydro') + i / n);

// ---------- 6.10 geothermal ----------
// Iceland: about 30% of its electricity and about 90% of its home heating from geothermal (Orkustofnun, National Energy
// Authority of Iceland, 2020)
export const ICELAND = { elec: 30, heat: 90 };
export const geoU = (i, c, n) => frac(U(c, 'geo') + i / n);

// ---------- 6.11 the hydrogen fuel cell ----------
export const CELL = { volts: 0.7 };      // a working PEM cell gives about 0.6–0.8 V; stacks add cells in series
export const H2_KJ = 286;                // H2 + ½O2 → H2O(l), ΔH = −286 kJ per mol (NIST)
export const cellU = c => U(c, 'cell');
// US hydrogen production: about 95% from natural gas by steam-methane reforming (US DOE, Hydrogen Program, 2023)
export const H2_FROM_GAS = 95;

// ---------- 6.12 wind ----------
// a hypothetical 3 MW turbine: cut-in 3 m/s, rated at 12 m/s, cut-out 25 m/s (typical of utility turbines)
export const TURB = { cutIn: 3, rated: 12, cutOut: 25, P: 3, rpm: 14 };
export const windV = c => sweep(c, 2, 14, RUN.wind);
export const power = v => v < TURB.cutIn || v >= TURB.cutOut ? 0 : v >= TURB.rated ? TURB.P : TURB.P * (v ** 3 - TURB.cutIn ** 3) / (TURB.rated ** 3 - TURB.cutIn ** 3);
const omega = v => v < TURB.cutIn ? 0 : Math.min(v, TURB.rated) / TURB.rated;          // rotor speed, of its top speed
// the rotor's angle: the integral of its speed, scaled so one loop turns it a whole number of thirds of a turn
const NI = 600, CUM = [0];
for (let k = 0; k < NI; k++) CUM.push(CUM[k] + omega(windV((k + 0.5) / NI * RUN.wind)) / NI * RUN.wind);
const THIRDS = Math.max(1, Math.round(CUM[NI] * TURB.rpm / 60 * TAU / (TAU / 3))), SCALE = THIRDS * (TAU / 3) / CUM[NI];
export const rotor = c => { const u = U(c, 'wind') * NI, k = Math.floor(u); return SCALE * (CUM[k] + (CUM[Math.min(k + 1, NI)] - CUM[k]) * (u - k)); };
export const US_WIND = 10.2;      // % of US electricity, 2023 (EIA)

// ---------- 6.13 conservation ----------
// heat loss through the walls is proportional to the inside−outside difference; the thermostat sets back at night
export const HEAT = { out: 0, day: 21, night: 17, hours: 8 };              // °C; hypothetical winter house
export const thermo = c => { const u = U(c, 'save'); return HEAT.day - (HEAT.day - HEAT.night) * smooth(0.15, 0.3, u) * (1 - smooth(0.75, 0.9, u)); };
export const SAVE_FRAC = HEAT.hours * (HEAT.day - HEAT.night) / (24 * (HEAT.day - HEAT.out));   // 0.063 of heating
// bulbs giving the same light: incandescent 60 W, LED 9 W (US DOE: LEDs use at least 75% less energy), 3 h a day
export const BULB = { inc: 60, led: 9, hours: 3, days: 365, price: 0.16 };   // price: US residential average ¢16/kWh, 2023 (EIA)
export const kwhYear = W => W * BULB.hours * BULB.days / 1000;
export const INC_HEAT = 0.9;      // about 90% of an incandescent bulb's energy leaves as heat (US DOE)
