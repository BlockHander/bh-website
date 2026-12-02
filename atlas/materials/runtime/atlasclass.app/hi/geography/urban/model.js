// Cities and urban land use (AP Human Geography, Unit 6): every number the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run. Real data is cited series by series;
// the made-up numbers (the bid-rent lines, the households of the sprawl board, the neighborhood's rents) are labelled
// hypothetical here and on the pages.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.75, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[x, value], …] read anywhere, straight between its points and held at its ends
export const at = (S, x) => {
  if (x <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (x - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, x) => S.find(r => r[0] === x)[1];
export const RUN = 30;                       // every scene's run, s, except the city models (one slot per model)
export const runU = c => frac(c / RUN);

// ---------- the cover and 6.2: the world's urban share (UN DESA, World Urbanization Prospects 2018) ----------
// 30% urban in 1950, 55% in 2018, 68% projected for 2050; 751 million city dwellers in 1950, 4.2 billion in 2018
export const WORLD = [[1950, 30], [2018, 55], [2050, 68]];
export const URBAN_POP = { 1950: 0.751, 2018: 4.2 };              // billions
export const COVER = { from: 1950, to: 2050 };
export const coverYear = c => COVER.from + (COVER.to - COVER.from) * arc(runU(c));
// the cover's city (hypothetical): a 13 × 13 grid of blocks; built out to a radius that grows with the world's urban
// share, tallest at the centre (the density gradient), the CBD the blocks within CBD_R
export const CITY = { n: 13, step: 1.0, cbd: 2.3, h0: 4.6, fall: 1.6 };
export const builtR = share => 1.2 + 6.8 * (share - 25) / (70 - 25);
export const blockH = d => 0.15 + CITY.h0 * Math.exp(-d / CITY.fall);
export const TRAINS = 2;                    // trains each way on the cover's lines, a run

// urban share by region, 2018 (WUP 2018). Asia "nearly 50%", given as 50.
export const REGIONS = [
  { key: 'na', name: "उत्तरी अमेरिका", u: 82 }, { key: 'la', name: "लैटिन अमेरिका और कैरिबियन", u: 81 },
  { key: 'eu', name: "यूरोप", u: 74 }, { key: 'oc', name: "ओशिनिया", u: 68 }, { key: 'as', name: "एशिया", u: 50 }, { key: 'af', name: "अफ़्रीका", u: 43 },
];
const R_NA = ['USA', 'Canada', 'Greenland'];
const R_LA = ['Mexico', 'Guatemala', 'Honduras', 'El Salvador', 'Nicaragua', 'Costa Rica', 'Panama', 'Cuba', 'Colombia', 'Venezuela', 'Guyana', 'Suriname', 'Ecuador', 'Peru', 'Brazil', 'Bolivia', 'Paraguay', 'Chile', 'Argentina', 'Uruguay'];
const R_EU = ['Norway', 'Russia', 'Finland', 'Sweden', 'Iceland', 'Estonia', 'United Kingdom', 'Denmark', 'Latvia', 'Lithuania', 'Belarus', 'Ireland', 'Netherlands', 'Germany', 'Poland', 'Belgium', 'Ukraine', 'France', 'Austria', 'Slovakia', 'Switzerland', 'Italy', 'Hungary', 'Romania', 'Croatia', 'Bosnia and Herz.', 'Serbia', 'Spain', 'Montenegro', 'Bulgaria', 'Portugal', 'Albania', 'Greece'];
const R_OC = ['Australia', 'New Zealand', 'Papua New Guinea', 'Solomon Is.', 'New Caledonia'];
const R_AF = ['Algeria', 'Tunisia', 'Morocco', 'Libya', 'Egypt', 'W. Sahara', 'Mauritania', 'Mali', 'Niger', 'Chad', 'Sudan', 'Senegal', 'Eritrea', 'Gambia', 'Burkina Faso', 'Nigeria', 'Ethiopia', 'Guinea', 'Benin', 'Djibouti', 'Sierra Leone', "Côte d'Ivoire", 'Ghana', 'Togo', 'Cameroon', 'Central African Rep.', 'S. Sudan', 'Somaliland', 'Liberia', 'Kenya', 'Somalia', 'Congo', 'Dem. Rep. Congo', 'Uganda', 'Gabon', 'Burundi', 'Tanzania', 'Angola', 'Zambia', 'Mozambique', 'Malawi', 'Madagascar', 'Namibia', 'Zimbabwe', 'Botswana', 'South Africa', 'eSwatini', 'Lesotho'];
// a country (Natural Earth name on the map) → its region's key; every other country on the map is Asia
export const regionOf = c => R_NA.includes(c) ? 'na' : R_LA.includes(c) ? 'la' : R_EU.includes(c) ? 'eu' : R_OC.includes(c) ? 'oc' : R_AF.includes(c) ? 'af' : 'as';
export const regionU = k => REGIONS.find(r => r.key === k).u;
// the largest urban agglomerations, millions, 2018 and projected 2030 (WUP 2018, "The World's Cities in 2018")
export const MEGA = [
  { name: "टोक्यो", lon: 139.7, lat: 35.7, p18: 37.47, p30: 36.57 }, { name: "दिल्ली", lon: 77.2, lat: 28.6, p18: 28.51, p30: 38.94 },
  { name: "शंघाई", lon: 121.5, lat: 31.2, p18: 25.58, p30: 32.87 }, { name: "साओ पाउलो", lon: -46.6, lat: -23.5, p18: 21.65, p30: 23.82 },
  { name: "मेक्सिको सिटी", lon: -99.1, lat: 19.4, p18: 21.58, p30: 24.11 }, { name: "काहिरा", lon: 31.2, lat: 30.0, p18: 20.08, p30: 25.52 },
  { name: "मुंबई", lon: 72.9, lat: 19.1, p18: 19.98, p30: 24.57 }, { name: "बीजिंग", lon: 116.4, lat: 39.9, p18: 19.62, p30: 24.28 },
  { name: "ढाका", lon: 90.4, lat: 23.8, p18: 19.58, p30: 28.08 }, { name: "न्यूयॉर्क", lon: -74.0, lat: 40.7, p18: 18.82, p30: 19.96 },
];
export const MEGACITIES = { 2018: 33, 2030: 43, min: 10 };   // cities of 10 million or more (WUP 2018)
export const UNDER500K = "लगभग आधा";                     // of urban dwellers live in settlements under 500,000 (WUP 2018)
export const urbanYear = c => 2018 + 12 * smooth(0.45, 0.8, runU(c)) * (1 - smooth(0.9, 1, runU(c)));
export const megaAt = (m, y) => m.p18 + (m.p30 - m.p18) * (y - 2018) / 12;
export const urbanRise = c => smooth(0.04, 0.4, runU(c)) * (1 - smooth(0.9, 1, runU(c)));
// the projected growth in urban dwellers, 2018–2050, millions (WUP 2018 press release)
export const GROWTH = { india: 416, china: 255, nigeria: 189, share: 35 };

// ---------- 6.1 the first urban hearths: dates are approximate (BCE as negative years) ----------
// Uruk: Britannica (a city by about 3500 BCE); Memphis: Egypt's first capital, about 3100 BCE; Mohenjo-daro: the
// Harappan urban phase, about 2600 BCE; Caral (Norte Chico, Peru): radiocarbon dates near 2600 BCE (Shady, 2001);
// Erlitou (Huang He): about 1900 BCE; San Lorenzo (Olmec, Mesoamerica): about 1200 BCE
export const HEARTHS = [
  { key: 'meso', name: "मेसोपोटामिया", city: "उरुक", y: -3500, lon: 45.6, lat: 31.3, river: "दजला और फ़रात" },
  { key: 'nile', name: "नील नदी घाटी", city: "मेम्फ़िस", y: -3100, lon: 31.25, lat: 29.85, river: "नील" },
  { key: 'indus', name: "सिंधु नदी घाटी", city: 'Mohenjo-daro', y: -2600, lon: 68.1, lat: 27.3, river: "सिंधु" },
  { key: 'peru', name: "पेरू (नोर्ते चिको)", city: "कारल", y: -2600, lon: -77.5, lat: -10.9, river: "सुपे" },
  { key: 'huang', name: "ह्वांग हो (पीली नदी)", city: "एरलितोउ", y: -1900, lon: 112.7, lat: 34.7, river: "ह्वांग हो" },
  { key: 'olmec', name: "मेसोअमेरिका", city: "सान लोरेंज़ो (ओल्मेक)", y: -1200, lon: -94.7, lat: 17.8, river: "कोआत्ज़ाकोआल्कोस" },
];
// the rivers drawn in blue, [lon, lat] (traced from the map, roughly)
export const RIVERS = [
  { name: "दजला", pts: [[42.7, 37.1], [43.1, 36.3], [44.4, 33.3], [46.4, 32.5], [47.4, 31.0]] },
  { name: "फ़रात", pts: [[38.5, 37.0], [40.1, 35.3], [42.5, 34.4], [44.3, 32.5], [46.3, 31.0], [47.5, 30.5]] },
  { name: "नील", pts: [[32.5, 15.6], [33.6, 19.0], [31.3, 21.8], [32.9, 24.1], [32.8, 26.0], [31.2, 29.9], [31.0, 31.4]] },
  { name: "सिंधु", pts: [[74.0, 35.5], [72.3, 33.9], [71.1, 31.0], [69.3, 28.5], [68.3, 25.5], [67.5, 24.0]] },
  { name: "ह्वांग हो", pts: [[103.8, 36.1], [106.8, 39.5], [110.5, 40.6], [110.6, 35.6], [113.6, 34.9], [117.0, 36.6], [118.9, 37.7]] },
];
export const HEARTH = { from: -4000, to: -1000 };
export const hearthYear = c => HEARTH.from + (HEARTH.to - HEARTH.from) * arc(runU(c));
export const bce = y => `${Math.round(-y)} BCE`;

// ---------- 6.3 world cities: GaWC 2020 (Globalization and World Cities Research Network, Loughborough), 707 cities ranked
// by the offices of advanced producer services (finance, law, accounting, advertising, consulting) ----------
export const GAWC = { year: 2020, cities: 707 };
export const WORLD_CITIES = [
  { name: "लंदन", tier: 'Alpha++', lon: -0.1, lat: 51.5 }, { name: "न्यूयॉर्क", tier: 'Alpha++', lon: -74.0, lat: 40.7 },
  { name: 'Hong Kong', tier: 'Alpha+', lon: 114.2, lat: 22.3 }, { name: "सिंगापुर", tier: 'Alpha+', lon: 103.8, lat: 1.35 },
  { name: "शंघाई", tier: 'Alpha+', lon: 121.5, lat: 31.2 }, { name: "बीजिंग", tier: 'Alpha+', lon: 116.4, lat: 39.9 },
  { name: "दुबई", tier: 'Alpha+', lon: 55.3, lat: 25.2 }, { name: "पेरिस", tier: 'Alpha+', lon: 2.35, lat: 48.86 },
  { name: "टोक्यो", tier: 'Alpha+', lon: 139.7, lat: 35.7 },
  { name: "सिडनी", tier: 'Alpha', lon: 151.2, lat: -33.9 }, { name: "लॉस एंजिल्स", tier: 'Alpha', lon: -118.2, lat: 34.1 },
  { name: "टोरंटो", tier: 'Alpha', lon: -79.4, lat: 43.7 }, { name: "मुंबई", tier: 'Alpha', lon: 72.9, lat: 19.1 },
  { name: "एम्स्टर्डम", tier: 'Alpha', lon: 4.9, lat: 52.4 }, { name: "मिलान", tier: 'Alpha', lon: 9.2, lat: 45.5 },
  { name: "फ़्रैंकफ़र्ट", tier: 'Alpha', lon: 8.7, lat: 50.1 }, { name: "मेक्सिको सिटी", tier: 'Alpha', lon: -99.1, lat: 19.4 },
  { name: "साओ पाउलो", tier: 'Alpha', lon: -46.6, lat: -23.5 }, { name: "शिकागो", tier: 'Alpha', lon: -87.6, lat: 41.9 },
  { name: "कुआलालंपुर", tier: 'Alpha', lon: 101.7, lat: 3.1 }, { name: "मैड्रिड", tier: 'Alpha', lon: -3.7, lat: 40.4 },
  { name: "मॉस्को", tier: 'Alpha', lon: 37.6, lat: 55.8 }, { name: "जकार्ता", tier: 'Alpha', lon: 106.8, lat: -6.2 },
  { name: "ब्रसेल्स", tier: 'Alpha', lon: 4.35, lat: 50.85 },
];
export const TIERS = ['Alpha++', 'Alpha+', 'Alpha'];
export const TIER_H = { 'Alpha++': 3.0, 'Alpha+': 1.9, 'Alpha': 1.0 };
export const tierOf = t => WORLD_CITIES.filter(c => c.tier === t).map(c => c.name);
// the flows drawn between the top cities (blue): each pair a lane of money, people and information
export const FLOWS = [["लंदन", "न्यूयॉर्क"], ["लंदन", "टोक्यो"], ["न्यूयॉर्क", "लॉस एंजिल्स"], ['Hong Kong', "टोक्यो"], ["लंदन", 'Hong Kong'], ["लंदन", "दुबई"],
  ["लंदन", "सिंगापुर"], ["न्यूयॉर्क", "साओ पाउलो"], ['Hong Kong', "शंघाई"], ["पेरिस", "न्यूयॉर्क"], ["दुबई", "मुंबई"], ["सिंगापुर", "सिडनी"]];
export const PULSES = 2;   // packets on each lane at once; each crosses PULSE_N times a run
export const PULSE_N = 3;

// ---------- 6.4 size and distribution ----------
// the ten largest US metropolitan statistical areas, 2020 Census (millions)
export const MSA = [
  ["न्यूयॉर्क", 20.14], ["लॉस एंजिल्स", 13.20], ["शिकागो", 9.62], ["डैलस–फ़ोर्ट वर्थ", 7.64], ["ह्यूस्टन", 7.12],
  ["वॉशिंगटन", 6.39], ["फ़िलाडेल्फ़िया", 6.25], ["मियामी", 6.14], ["अटलांटा", 6.09], ["Boston", 4.94],
];
// the rank-size rule: the nth city has 1/n of the largest's population
export const rankSize = n => MSA[0][1] / n;
// a primate city: the largest built-up areas of England and Wales, 2011 Census (ONS), millions
export const PRIMATE = [["ग्रेटर लंदन", 9.79], ["ग्रेटर मैनचेस्टर", 2.55], ["वेस्ट मिडलैंड्स", 2.44]];
export const primacy = PRIMATE[0][1] / PRIMATE[1][1];
// the gravity model: interaction ∝ P1·P2 / d² (hypothetical towns on the page)
export const gravity = (p1, p2, d) => p1 * p2 / (d * d);
export const GRAV = { a: { name: 'A', p: 400000 }, b: { name: 'B', p: 100000 }, c: { name: 'C', p: 200000 }, dAB: 50, dAC: 100 };
// Christaller: a k = 3 lattice (hypothetical), market areas of a city, its towns and their villages
export const CHRIST = { hexR: 3.3, townR: 1.9, ranges: 3 };   // ranges: rings sent out each run
export const rangeU = c => frac(CHRIST.ranges * c / RUN);
export const rankYear = c => arc(runU(c), 0.04, 0.6);       // 0..1, bars rising rank by rank

// ---------- 6.5 the internal structure of cities: seven models, each held in turn ----------
// zones: ring [r0, r1], sector [r0, r1, a0, a1] (degrees, 0 = east, counterclockwise as seen from above), disc [cx, cz, r]
// (cz positive is south, toward the reader). pal: red the core of commerce, blue the wealthiest housing, dark industry,
// disamenity and squatter land, paper and base the rest. h: the zone's height (taller nearer the centre of activity).
export const MODELS = [
  { key: 'burgess', name: "संकेंद्रित मंडल मॉडल", who: "अर्नेस्ट बर्गेस, 1925 (शिकागो)", zones: [
    { name: "केंद्रीय व्यावसायिक ज़िला", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 1] },
    { name: "संक्रमण मंडल: कारखाने, किराये के कमरों वाले मकान, हाल के प्रवासी", short: "संक्रमण मंडल", pal: 'dark', h: 0.55, ring: [1, 2] },
    { name: "श्रमिक वर्ग के घरों का मंडल", short: "श्रमिक वर्ग के घर", pal: 'paper', h: 0.42, ring: [2, 3] },
    { name: "बेहतर आवासों का मंडल (मध्य वर्ग)", short: "बेहतर आवास", pal: 'base', h: 0.32, ring: [3, 4] },
    { name: "आवागमन मंडल: उपनगर और उपग्रह कस्बे", short: "आवागमन मंडल", pal: 'blue', h: 0.22, ring: [4, 5] },
  ] },
  { key: 'hoyt', name: "खंड मॉडल", who: "होमर हॉयट, 1939", zones: [
    { name: "केंद्रीय व्यावसायिक ज़िला", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 1] },
    { name: "थोक व्यापार और हल्का विनिर्माण (रेल लाइन के किनारे)", short: "हल्का विनिर्माण", pal: 'dark', h: 0.55, sector: [1, 5, -20, 25] },
    { name: "निम्न वर्ग का आवासीय क्षेत्र", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 25, 80] },
    { name: "मध्य वर्ग का आवासीय क्षेत्र", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 80, 115] },
    { name: "उच्च वर्ग का आवासीय क्षेत्र (सबसे अच्छी भूमि और सड़कों के किनारे)", short: 'high-class', pal: 'blue', h: 0.3, sector: [1, 5, 115, 160] },
    { name: "मध्य वर्ग का आवासीय क्षेत्र", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 160, 205] },
    { name: "निम्न वर्ग का आवासीय क्षेत्र", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 205, 260] },
    { name: "मध्य वर्ग का आवासीय क्षेत्र", short: 'middle-class', pal: 'base', h: 0.32, sector: [1, 5, 260, 300] },
    { name: "निम्न वर्ग का आवासीय क्षेत्र", short: 'low-class', pal: 'paper', h: 0.4, sector: [1, 5, 300, 340] },
  ] },
  { key: 'nuclei', name: "बहु-नाभिक मॉडल", who: "चाउंसी हैरिस और एडवर्ड उलमैन, 1945", zones: [
    { name: "मध्य वर्ग का आवासीय क्षेत्र", short: 'middle-class', pal: 'base', h: 0.24, ring: [0, 5] },
    { name: "निम्न वर्ग का आवासीय क्षेत्र", short: 'low-class', pal: 'paper', h: 0.34, disc: [0.9, -0.3, 1.9] },
    { name: "थोक व्यापार और हल्का विनिर्माण", short: "हल्का विनिर्माण", pal: 'dark', h: 0.5, disc: [1.6, -1.6, 0.85] },
    { name: "केंद्रीय व्यावसायिक ज़िला", short: 'CBD', pal: 'red', h: 1.0, disc: [0, 0, 0.8] },
    { name: "उच्च वर्ग का आवासीय क्षेत्र", short: 'high-class', pal: 'blue', h: 0.32, disc: [-2.3, 1.6, 1.3] },
    { name: "भारी विनिर्माण", short: "भारी विनिर्माण", pal: 'dark', h: 0.6, disc: [3.0, 1.9, 0.95] },
    { name: "बाहरी व्यावसायिक ज़िला", short: "बाहरी व्यवसाय", pal: 'red', h: 0.7, disc: [-2.6, -1.7, 0.6] },
    { name: "आवासीय उपनगर", short: "आवासीय उपनगर", pal: 'blue', h: 0.3, disc: [-0.6, 3.7, 0.75] },
    { name: "औद्योगिक उपनगर", short: "औद्योगिक उपनगर", pal: 'dark', h: 0.5, disc: [3.4, -2.8, 0.7] },
  ] },
  { key: 'galactic', name: "गैलेक्टिक नगर (परिधीय) मॉडल", who: "चाउंसी हैरिस, 1997 (पीयर्स लुईस के बाद, 1983)", zones: [
    { name: "उपनगरीय आवासीय क्षेत्र", short: "उपनगरीय आवासीय", pal: 'base', h: 0.2, ring: [0, 5] },
    { name: "केंद्रीय नगर", short: "केंद्रीय नगर", pal: 'paper', h: 0.42, ring: [0, 1.7] },
    { name: "पुराने केंद्र का केंद्रीय व्यावसायिक ज़िला", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 0.6] },
    { name: "बेल्टवे (वलय मार्ग)", short: 'beltway', pal: 'ink', h: 0.3, ring: [3.0, 3.2] },
    { name: "एज सिटी: बेल्टवे के चौराहे पर दफ़्तर और मॉल", short: "एज सिटी", pal: 'red', h: 0.8, disc: [3.1, 0, 0.55] },
    { name: "एज सिटी: बेल्टवे के चौराहे पर दफ़्तर और मॉल", short: "एज सिटी", pal: 'red', h: 0.8, disc: [-1.55, -2.68, 0.55] },
    { name: "एज सिटी: बेल्टवे के चौराहे पर दफ़्तर और मॉल", short: "एज सिटी", pal: 'red', h: 0.8, disc: [-1.55, 2.68, 0.55] },
    { name: "हवाई अड्डा परिसर", short: 'airport', pal: 'dark', h: 0.36, disc: [2.2, -2.2, 0.6] },
    { name: "दफ़्तर और औद्योगिक पार्क", short: "ऑफ़िस पार्क", pal: 'dark', h: 0.4, disc: [2.2, 2.2, 0.5] },
    { name: "उच्च आय वाला उपनगर", short: "उच्च आय वाला उपनगर", pal: 'blue', h: 0.3, disc: [-3.6, 0, 0.8] },
  ] },
  { key: 'latin', name: "लैटिन अमेरिकी नगर मॉडल", who: "अर्न्स्ट ग्रिफ़िन और लैरी फ़ोर्ड, 1980 (फ़ोर्ड द्वारा संशोधित, 1996)", zones: [
    { name: "परिपक्वता मंडल: पुराने, अच्छी तरह बने घर", short: "परिपक्वता मंडल", pal: 'base', h: 0.42, ring: [0.8, 2] },
    { name: "यथास्थान संवर्धन मंडल: बनते हुए घर", short: "यथास्थान संवर्धन", pal: 'paper', h: 0.32, ring: [2, 3.3] },
    { name: "बाहरी अनधिकृत बस्तियों का मंडल", short: "अनधिकृत बस्तियाँ", pal: 'dark', h: 0.16, ring: [3.3, 5] },
    { name: "अभिजात आवासीय खंड", short: "अभिजात आवासीय", pal: 'blue', h: 0.48, sector: [0.8, 5, -28, 28] },
    { name: "व्यावसायिक रीढ़ (स्पाइन)", short: 'spine', pal: 'red', h: 0.7, sector: [0.8, 5, -7, 7] },
    { name: "असुविधा खंड: सबसे गरीब भूमि, नाले या रेल लाइन के किनारे", short: "असुविधा खंड", pal: 'dark', h: 0.12, sector: [0.8, 5, 155, 178] },
    { name: "CBD और बाज़ार", short: 'CBD', pal: 'red', h: 1.0, ring: [0, 0.8] },
    { name: "पेरिफ़ेरिको (वलय मार्ग)", short: 'periférico', pal: 'ink', h: 0.36, ring: [3.25, 3.4] },
    { name: "औद्योगिक पार्क", short: "औद्योगिक पार्क", pal: 'dark', h: 0.44, disc: [2.4, -1.7, 0.5] },
  ] },
  { key: 'african', name: "अफ़्रीकी नगर मॉडल", who: "हार्म दे ब्लाय, 1977", zones: [
    { name: "मिश्रित जातीय मोहल्ले", short: "मिश्रित जातीय", pal: 'base', h: 0.3, ring: [1.3, 3.6] },
    { name: "किनारे पर अनौपचारिक बस्तियाँ", short: "अनौपचारिक बस्तियाँ", pal: 'dark', h: 0.14, ring: [3.6, 5] },
    { name: "जातीय मोहल्ला", short: "जातीय मोहल्ला", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 30, 80] },
    { name: "जातीय मोहल्ला", short: "जातीय मोहल्ला", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 120, 170] },
    { name: "जातीय मोहल्ला", short: "जातीय मोहल्ला", pal: 'paper', h: 0.36, sector: [1.3, 3.6, 220, 260] },
    { name: "खनन और विनिर्माण मंडल", short: "खनन और विनिर्माण", pal: 'dark', h: 0.55, sector: [1.3, 5, -40, 0] },
    { name: "औपनिवेशिक CBD: ऊँची इमारतें, बैंक, सरकार", short: "औपनिवेशिक CBD", pal: 'red', h: 1.0, disc: [0.42, -0.35, 0.55] },
    { name: "पारंपरिक CBD: नीची इमारतें, पुराना व्यापार", short: "पारंपरिक CBD", pal: 'red', h: 0.55, disc: [-0.5, -0.3, 0.5] },
    { name: "बाज़ार मंडल: खुले में और अनौपचारिक व्यापार", short: "बाज़ार मंडल", pal: 'red', h: 0.35, disc: [0, 0.55, 0.5] },
    { name: "उपग्रह टाउनशिप", short: "उपग्रह टाउनशिप", pal: 'dark', h: 0.26, disc: [-3.0, 3.3, 0.6] },
  ] },
  { key: 'seasian', name: "दक्षिण-पूर्व एशियाई नगर मॉडल", who: "टेरेंस मैकगी, 1967", zones: [
    { name: "किनारे पर सब्ज़ी-बागवानी", short: "सब्ज़ी-बागवानी", pal: 'paper', h: 0.12, ring: [3.8, 5] },
    { name: "मिश्रित भूमि उपयोग मंडल", short: "मिश्रित भूमि उपयोग", pal: 'base', h: 0.3, ring: [1.8, 3.8] },
    { name: "बंदरगाह मंडल", short: "बंदरगाह मंडल", pal: 'red', h: 1.0, ring: [0, 0.7] },
    { name: "पश्चिमी व्यावसायिक मंडल", short: "पश्चिमी व्यावसायिक", pal: 'red', h: 0.7, sector: [0.7, 1.8, 0, 120] },
    { name: "विदेशी व्यावसायिक मंडल (चीनी व्यापारी)", short: "विदेशी व्यावसायिक", pal: 'paper', h: 0.6, sector: [0.7, 1.8, 120, 240] },
    { name: "सरकारी मंडल", short: 'government', pal: 'base', h: 0.55, sector: [0.7, 1.8, 240, 360] },
    { name: "उच्च वर्ग का आवासीय क्षेत्र", short: 'high-class', pal: 'blue', h: 0.36, sector: [1.8, 3.8, 40, 85] },
    { name: "नए उपनगर", short: "नया उपनगर", pal: 'blue', h: 0.24, disc: [-3.2, -2.6, 0.7] },
    { name: "अनधिकृत क्षेत्र", short: "अनधिकृत क्षेत्र", pal: 'dark', h: 0.14, disc: [-2.9, 1.6, 0.6] },
    { name: "अनधिकृत क्षेत्र", short: "अनधिकृत क्षेत्र", pal: 'dark', h: 0.14, disc: [2.6, 2.4, 0.55] },
    { name: "औद्योगिक एस्टेट", short: "औद्योगिक एस्टेट", pal: 'dark', h: 0.42, disc: [3.6, -2.2, 0.6] },
  ] },
];
export const SLOT = 8;                                   // seconds each model is held
export const MODEL_RUN = SLOT * MODELS.length;
export const modelAt = c => { const t = frac(c / MODEL_RUN) * MODELS.length, k = Math.floor(t); return { k, u: t - k }; };
export const modelOf = key => MODELS.find(m => m.key === key);

// ---------- 6.6 density and land use: bid rent along a transect from the CBD (hypothetical) ----------
// rent each user will pay per square meter (hypothetical), falling with distance d (km) from the center
export const BID = [
  { key: 'com', name: "व्यावसायिक (दफ़्तर, दुकानें)", a: 100, b: 40 },
  { key: 'res', name: "आवासीय", a: 40, b: 6 },
  { key: 'ag', name: "कृषि", a: 10, b: 0.5 },
];
export const bid = (k, d) => { const r = BID.find(x => x.key === k); return Math.max(r.a - r.b * d, 0); };
export const cross = (k1, k2) => { const a = BID.find(x => x.key === k1), b = BID.find(x => x.key === k2); return (a.a - b.a) / (a.b - b.b); };
export const D_CR = cross('com', 'res'), D_RA = cross('res', 'ag');
export const TRANSECT = 9;                               // km drawn
export const useAt = d => d < D_CR ? 'com' : d < D_RA ? 'res' : 'ag';
export const topBid = d => Math.max(...BID.map(r => bid(r.key, d)));
// residential density along the transect: high near the center, medium, then low (housing units per hectare,
// typical ranges: high 50+, medium 15–50, low under 15)
export const DENS = [
  { key: 'high', name: "उच्च घनत्व: अपार्टमेंट टावर", level: "उच्च घनत्व", type: 'apartment towers', from: D_CR, to: 2.8, du: 120 },
  { key: 'med', name: "मध्यम घनत्व: पंक्ति मकान और डुप्लेक्स", level: "मध्यम घनत्व", type: 'row houses and duplexes', from: 2.8, to: 4.1, du: 30 },
  { key: 'low', name: "निम्न घनत्व: भूखंडों पर अलग-अलग मकान", level: "निम्न घनत्व", type: 'detached houses on lots', from: 4.1, to: D_RA, du: 8 },
];
export const probeD = c => sweep(c, 0.2, TRANSECT - 0.2, RUN);

// ---------- 6.7 infrastructure (a hypothetical city) ----------
export const INFRA = { stations: 5, trains: 2, flows: 14 };
export const trainU = (c, j) => sweep(c + j * RUN / 2, 0, 1, RUN / 2);

// ---------- 6.8 sustainability: the same 48 households, sprawled and compact (hypothetical) ----------
export const HH = 48;
export const LOT = { sprawl: 0.25, compact: 0.03 };       // hectares of land per household, roads included
export const land = k => HH * LOT[k];
export const builtU = c => arc(runU(c), 0.04, 0.6);

// ---------- 6.9 urban data: city populations at each census (US Census Bureau, decennial counts) ----------
export const DETROIT = [[1950, 1849568], [1960, 1670144], [1970, 1511482], [1980, 1203339], [1990, 1027974], [2000, 951270], [2010, 713777], [2020, 639111]];
export const HOUSTON = [[1950, 596163], [1960, 938219], [1970, 1232802], [1980, 1595138], [1990, 1630553], [2000, 1953631], [2010, 2099451], [2020, 2304580]];
export const dataYear = c => 1950 + 70 * arc(runU(c));
export const change = (S, a, b) => (val(S, b) - val(S, a)) / val(S, a) * 100;

// ---------- 6.10 challenges of urban change: one neighborhood over ninety years (hypothetical) ----------
// grades as the Home Owners' Loan Corporation drew them in the 1930s: A "best", B "still desirable", C "declining",
// D "hazardous" (outlined in red: redlined). The phases of the run, with the neighborhood's rent index (1930 = 100).
export const GRADES = ['A', 'B', 'C', 'D'];
export const PHASES = [
  { key: 'redline', a: 0.0, name: "1930 का दशक: D श्रेणी, रेडलाइन किया गया", y: 1937 },
  { key: 'filter', a: 0.25, name: "1950 से 1970 का दशक: निवेश की कमी और छनना", y: 1965 },
  { key: 'gentrify', a: 0.55, name: "2000 का दशक: संभ्रांतीकरण", y: 2010 },
  { key: 'now', a: 0.85, name: "आज: किराये बढ़े, पुराने निवासी विस्थापित", y: 2024 },
];
export const RENT = [[1937, 100], [1965, 80], [1990, 75], [2010, 160], [2024, 230]];
export const phaseAt = c => { const u = runU(c); let p = PHASES[0]; for (const q of PHASES) if (u >= q.a) p = q; return p; };
export const changeYear = c => 1937 + (2024 - 1937) * smooth(0.04, 0.88, runU(c));
export const HOOD = { cols: 8, rows: 6 };                 // lots; the D zone is the right-hand three columns

// ---------- 6.11 challenges of sustainability: a brownfield cleaned and rebuilt (hypothetical) ----------
export const BROWN = [
  { key: 'factory', a: 0.0, name: "एक बंद कारखाना: उसके नीचे की मिट्टी दूषित" },
  { key: 'clean', a: 0.3, name: "उपचार: दूषित मिट्टी खोदकर निकाली गई और स्थल ढक दिया गया" },
  { key: 'build', a: 0.55, name: "पुनर्विकास: आवास, दुकानें और एक पार्क" },
];
export const brownAt = c => { const u = runU(c); let p = BROWN[0]; for (const q of BROWN) if (u >= q.a) p = q; return p; };
// the US Environmental Protection Agency's estimate of US brownfields
export const EPA = { brownfields: 450000 };
