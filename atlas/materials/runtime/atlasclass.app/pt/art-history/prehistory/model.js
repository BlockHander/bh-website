// Global Prehistory, 30,000–500 BCE: every number the pages quote and the figure draws. Works, dates and media are the
// CED's (works.js); places are the find sites (lon, lat, rounded); sizes and the solstice bearing are the published ones
// cited beside each. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, strata: 16, ambum: 18, tlatilco: 18, sacrum: 16, tassili: 18, beaker: 12, stele: 18, cong: 12, lapita: 18, lascaux: 20, henge: 24 };
export const STILL = { map: 23, strata: 11, ambum: 4, tlatilco: 0.4, sacrum: 12, tassili: 13, beaker: 2, stele: 13, cong: 7.5, lapita: 16, lascaux: 12, henge: 12.2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the unit ----------
export const UNIT = { share: '~4%', works: 11, from: 1, to: 11 };
// find sites, [lon, lat], for the cover map
export const SITE = {
  1: [17.1, -27.7],     // Apollo 11 Cave, Huns Mountains, southern Namibia
  2: [1.17, 45.05],     // Lascaux, Montignac, Dordogne
  3: [-99.15, 19.9],    // Tequixquiac, State of Mexico
  4: [8.5, 25.5],       // Tassili n'Ajjer, southeastern Algeria
  5: [48.25, 32.19],    // Susa, Khuzestan
  6: [41.7, 27.5],      // Ha'il region, northern Saudi Arabia
  7: [120.0, 30.4],     // Liangzhu, near Hangzhou
  8: [-1.83, 51.18],    // Stonehenge, Wiltshire
  9: [143.6, -5.5],     // Ambum Valley, Enga Province
  10: [-99.22, 19.48],  // Tlatilco, now in Mexico City
  11: [166.1, -10.2],   // Reef Islands, Solomon Islands
};
// each work's earliest date (works.js y[0]), for the cover's clock: years before present on a log scale, so 25,500 BCE
// and 1000 BCE both get room. BP counts from 1950, the radiocarbon convention.
export const BP = y => 1950 - y;
export const MAP = { bp0: 30000, bp1: 2400 };
export const mapBP = u => MAP.bp0 * Math.pow(MAP.bp1 / MAP.bp0, smooth(0.04, 0.84, u));
export const mapYear = u => Math.round(1950 - mapBP(u));
export const fmtYear = y => y < 0 ? `${Math.abs(Math.round(y / 100) * 100).toLocaleString('en-US')} BCE` : `${y} CE`;

// ---------- 1.1 Apollo 11 Cave: digging down through the layers to the painted slabs ----------
// Wendt dug the cave from 1969; charcoal and ostrich eggshell from the slabs' layer gave radiocarbon dates of
// 27,500–25,500 years before present (Wendt 1976). The other layers are a schematic of the dig, labelled so in the text.
export const STRATA = [
  { name: "Solo superficial e fogueiras recentes", bp: "últimos 2,000 anos", h: 0.5 },
  { name: "Camadas da Idade da Pedra Tardia", bp: "de 2,000 a 19,000 anos atrás", h: 0.8 },
  { name: "Camada com as placas pintadas", bp: "de 27,500 a 25,500 anos atrás", h: 0.45, slabs: true },
  { name: "Camadas da Idade da Pedra Média", bp: "mais de 30,000 anos", h: 0.9 },
];
export const SLABS = 7;    // painted slabs found in the cave (7 in the original count)
export const digU = u => smooth(0.05, 0.55, u) * (1 - smooth(0.9, 1, u));   // how far down the trench has gone, 0..1

// ---------- 1.1 the Ambum stone, 1.1 Tlatilco, 1.2 sacrum, stele: objects on a turntable ----------
export const turn = (s, key) => 2 * Math.PI * U(s, key);
// the Ambum stone: about 20 cm tall (National Gallery of Australia)
export const AMBUM = { cm: 20 };

// ---------- 1.2 the Tassili painting: a green Sahara turning to desert ----------
// The 'African Humid Period' made the Sahara grassland from about 9000 to 3500 BCE (deMenocal et al. 2000); the
// painting is 6000–4000 BCE. The clock runs 7000 BCE → 2000 BCE.
export const SAHARA = { from: -7000, to: -2000, wet: [-9000, -3500], paint: [-6000, -4000] };
export const saharaYear = u => SAHARA.from + (SAHARA.to - SAHARA.from) * smooth(0.04, 0.9, u);
export const wetness = y => 1 - smooth(-3800, -3000, y);
// the figure's stride: one step per loop
export const strideU = (s) => U(s, 'tassili');

// ---------- 1.2 the beaker from Susa ----------
// Louvre Sb 3174: 28.9 cm tall, 16.4 cm across (Louvre collections). Registers, top to bottom: long-necked birds,
// running dogs, the ibex panel, then a plain band and base.
export const BEAKER = { h: 28.9, d: 16.4, turns: 2 };
export const REGISTERS = [
  { key: 'birds', name: "Aves pernaltas de pescoço longo", v: [0.86, 0.97] },
  { key: 'dogs', name: "Cães esticados", v: [0.74, 0.83] },
  { key: 'ibex', name: "Íbex, com os chifres formando um grande círculo", v: [0.22, 0.68] },
];

// ---------- 1.2 the jade cong ----------
// square outside, round inside; nephrite is about 6.5 on the Mohs scale, harder than iron (about 4.5), so it was worked
// by abrasion: cords and tools carrying wet sand, sawing and grinding, not by carving.
// tiers: as on the cong in the plate (seven, each with two raised bands)
export const CONG = { mohsJade: 6.5, mohsIron: 4.5, tiers: 7, saws: 6 };
export const sawX = s => Math.sin(2 * Math.PI * CONG.saws * U(s, 'cong'));

// ---------- 1.2 Lapita across the Pacific ----------
// first Lapita pottery at each place, years BCE (approximate; Kirch 2017, Sheppard 2011 for the Reef Islands)
export const LAPITA = [
  { key: 'bismarck', name: "Arquipélago de Bismarck", at: [151, -3.5], y: -1350 },
  { key: 'reef', name: "Ilhas Reef", at: [166.1, -10.2], y: -1000 },
  { key: 'vanuatu', name: "Vanuatu", at: [167.5, -15.5], y: -1000 },
  { key: 'caledonia', name: "Nova Caledônia (sítio Lapita)", at: [164.5, -21], y: -1050 },
  { key: 'fiji', name: "Fiji", at: [178, -17.8], y: -900 },
  { key: 'tonga', name: "Tonga", at: [184.8, -21.1], y: -850 },
  { key: 'samoa', name: "Samoa", at: [187.8, -13.8], y: -800 },
];
export const LAP = { from: -1450, to: -700 };
export const lapYear = u => LAP.from + (LAP.to - LAP.from) * smooth(0.05, 0.85, u);
export const lapKm = 4500;   // Bismarcks to Samoa, roughly, as the canoe sails

// ---------- 1.3 Lascaux ----------
// the largest aurochs in the Hall of the Bulls is about 5.2 m long; the cave was found in 1940, closed in 1963
// the Hall of the Bulls is about 19 m long and 5.5 m wide at its widest (Aujoulat, Lascaux, 2005); the figure draws it
// at half scale (1 unit = 2 m)
export const LASCAUX = { bull: 5.2, found: 1940, closed: 1963, depth: 20, len: 19, wide: 5.5 };
export const lampU = u => smooth(0.05, 0.75, u);

// ---------- 1.3 Stonehenge ----------
// sarsen circle about 33 m across, 30 uprights and 30 lintels as built; five trilithons in a horseshoe; bluestones from
// the Preseli Hills, about 225 km away; most sarsens from West Woods, about 25 km away (Nash et al. 2020).
// The axis points to midsummer sunrise, about 50° east of north (and the opposite way, to midwinter sunset).
export const HENGE = { d: 33, sarsens: 30, trilithons: 5, bluestoneKm: 225, sarsenKm: 25, axis: 50, ton: 25 };
// the plan in metres (English Heritage; Cleal, Walker and Montague 1995), drawn at 1 unit = 5 m: sarsen uprights about
// 4.1 m above ground, 2.1 m wide, 1.1 m thick, their lintels 0.8 m deep; the trilithons 6.0, 6.5 and 7.3 m (the Great
// Trilithon at the closed end); the bluestones about 2 m, a circle about 23 m across; the ditch and bank about 110 m
// across, the 56 Aubrey holes on a ring about 87 m across; the Heel Stone about 77 m out on the axis, 4.7 m tall;
// the Avenue's banks about 12 m apart
export const PLAN = { k: 0.2, sarsenR: 15.6, up: [4.1, 2.1, 1.1], lintel: 0.8, tri: [6.0, 6.5, 7.3], blueR: 11.5, blueH: 2, blues: 60,
  ditchR: 55, aubreyR: 43.5, aubrey: 56, heel: 77, heelH: 4.7, avenue: 12 };
// the sun's rising bearing over a year at 51.2° N: from about 130° (midwinter) to about 50° (midsummer) and back
export const sunBearing = u => 90 - 40 * Math.cos(2 * Math.PI * (u - 0.5));   // u = 0.5 at midsummer
export const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
// u = 0 at midwinter (December 21), 0.5 at midsummer (June 21)
export const monthOf = u => MONTHS[Math.floor(frac(u + 11.67 / 12) * 12)];
export const aligned = u => Math.abs(sunBearing(u) - HENGE.axis) < 1.5;
