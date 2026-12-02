// Ecosystems model: every number the pages quote and the figure draws. Pure functions; each scene of the figure reads
// one clock (seconds) through the loop helpers below, and every motion's period divides its scene's run.
const TAU = 2 * Math.PI;

export const frac = (c, run) => ((c % run) + run) % run / run;
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
export const smooth = (a, b, u) => { const t = Math.min(1, Math.max(0, (u - a) / (b - a))); return t * t * (3 - 2 * t); };
// a tour of n stops over one run: each stop holds `hold` of its share, then eases to the next. → { i, j, t } (t: 0 … 1 of the move)
export const tour = (u, n, hold = 0.5) => { const x = u * n, i = Math.floor(x) % n, f = x - Math.floor(x); return { i, j: (i + 1) % n, t: smooth(hold, 1, f) }; };

// ---------- 1.1 resource partitioning: warblers feeding in different parts of one spruce ----------
// After MacArthur (1958), simplified to three of his five species: each feeds mostly in its own zone of the tree.
// zone: [low, high] as a fraction of the tree's height; out: how far out on the branches (0 trunk … 1 tips)
export const SPRUCE = { h: 7, r: 2.4, run: 12, face: 18 * Math.PI / 180 };   // face: the side cut open, toward the page's camera
export const WARBLERS = [
  { key: 'capemay', name: "केप मे वार्बलर", zone: [0.72, 0.95], out: 0.85, pal: 'red' },
  { key: 'baybreast', name: "बे-ब्रेस्टेड वार्बलर", zone: [0.38, 0.62], out: 0.45, pal: 'blue' },
  { key: 'yellowrump', name: "येलो-रम्प्ड वार्बलर", zone: [0.06, 0.32], out: 0.7, pal: 'ink' },
];
// bird k of a species at clock c: its angle around the trunk from the middle of the tree's open side (one bird on each
// cut face, so how far out it feeds shows) and its height
// fraction, both closing on the run
export const birdAt = (sp, k, c) => {
  const u = frac(c, SPRUCE.run), [lo, hi] = sp.zone;
  return { ang: (0.66 + 0.1 * Math.sin(TAU * (u + k * 0.37 + sp.out))) * (k % 2 ? -1 : 1), h: lo + (hi - lo) * (0.5 + 0.4 * Math.sin(TAU * (2 * u + k * 0.29))) };
};
export const INTERACTIONS = [
  ["प्रतिस्पर्धा", '−', '−', "समान शिकार करते शेर और चित्तीदार लकड़बग्घे"],
  ["परभक्षण", '+', '−', "हिरण को मारता भेड़ियों का झुंड"],
  ["परजीविता", '+', '−', "हिरण का रक्त चूसता एक चींटा (किलनी)"],
  ["सहोपकारिता", '+', '+', "प्रवाल पॉलिप और उनके ऊतकों में रहने वाली शैवाल"],
  ["सहभोजिता", '+', '0', "वर्षावन के वृक्ष की शाखा पर उगता ऑर्किड"],
];

// ---------- 1.2 terrestrial biomes: climate sets the biome ----------
// Typical annual means for one place in each biome (approximate, read from climate diagrams; real ranges overlap, as
// in Whittaker's biome diagram, 1975). temp in °C, precip in cm per year.
export const BIOMES = [
  { key: 'tundra', name: "टुंड्रा", temp: -10, precip: 25, note: "पर्माफ़्रॉस्ट; नीचे पौधे; ठंड से अपघटन धीमा" },
  { key: 'boreal', name: "बोरियल वन (टैगा)", temp: 0, precip: 50, note: "शंकुधारी वृक्ष; ठंडी, अम्लीय, पोषक तत्वों की कमी वाली मृदा" },
  { key: 'grassland', name: "शीतोष्ण घास का मैदान", temp: 8, precip: 50, note: "गहरी, उपजाऊ मृदा पर घासें; आग और सूखा वृक्षों को उगने नहीं देते" },
  { key: 'seasonal', name: "शीतोष्ण मौसमी वन", temp: 10, precip: 120, note: "चौड़ी पत्तियों वाले वृक्ष जो पत्तियाँ गिरा देते हैं; उपजाऊ मृदा" },
  { key: 'rainT', name: "शीतोष्ण वर्षावन", temp: 10, precip: 260, note: "विशाल शंकुधारी वृक्ष; नम, सौम्य, तटीय" },
  { key: 'shrub', name: "झाड़ीभूमि (चैपरल)", temp: 16, precip: 55, note: "गर्म शुष्क ग्रीष्म, सौम्य नम शीत; आग के अनुकूल झाड़ियाँ" },
  { key: 'desert', name: "मरुस्थल", temp: 22, precip: 15, note: "गूदेदार पौधे और विरल झाड़ियाँ; पतली मृदा" },
  { key: 'savanna', name: "सवाना", temp: 26, precip: 110, note: "बिखरे वृक्षों वाला घास का मैदान; लंबी शुष्क ऋतु" },
  { key: 'rainTrop', name: "उष्णकटिबंधीय वर्षावन", temp: 26, precip: 280, note: "पूरे वर्ष गर्म और नम; सबसे विविध; पतली, पोषक तत्वों की कमी वाली मृदा" },
];
export const BIOME_RUN = 27;          // 3 s at each biome
export const biomeTour = c => { const { i, j, t } = tour(frac(c, BIOME_RUN), BIOMES.length, 0.55); const a = BIOMES[i], b = BIOMES[j]; return { i, t, temp: a.temp + (b.temp - a.temp) * t, precip: a.precip + (b.precip - a.precip) * t, at: t < 0.5 ? i : j }; };

// ---------- 1.3 aquatic biomes: a lake, and light fading with depth ----------
// A hypothetical clear lake: light falls by the same fraction with each metre, I = I₀e^(−kz). k is chosen so that 1%
// of the surface light is left at 10 m, the bottom of the photic zone.
export const LAKE = { depth: 20, photic: 10, run: 12 };
export const KLIGHT = Math.log(100) / LAKE.photic;                      // 0.46 per metre
export const light = z => 100 * Math.exp(-KLIGHT * z);                  // % of surface light at depth z (m)
export const probeZ = c => sweep(c, 0, LAKE.depth, LAKE.run);          // a light meter lowered and raised
export const HALF_DEPTH = Math.log(2) / KLIGHT;                         // 1.5 m: each 1.5 m halves the light

// ---------- 1.4 the carbon cycle: the atmosphere's yearly budget ----------
// Global Carbon Budget 2020 (Friedlingstein et al., Earth Syst. Sci. Data 12, 3269), averages for 2010–2019, GtC per year.
export const CBUDGET = { fossil: 9.4, landUse: 1.6, ocean: 2.5, land: 3.4, run: 10 };
export const C_SOURCES = CBUDGET.fossil + CBUDGET.landUse;              // 11.0
export const C_SINKS = CBUDGET.ocean + CBUDGET.land;                    // 5.9
export const C_GROWTH = C_SOURCES - C_SINKS;                            // 5.1 stays in the air
export const GTC_PER_PPM = 2.124;                                       // 1 ppm of atmospheric CO₂ (GCB 2020)
export const PPM_PER_YR = C_GROWTH / GTC_PER_PPM;                       // 2.4
export const C_TOKEN = 0.5;                                             // GtC per carbon token in the figure
// reservoirs, GtC: rock from Falkowski et al. 2000 (Science 290, 291); the rest IPCC AR6 WG1 fig. 5.12, rounded; the
// atmosphere from 410 ppm (2019) × 2.124
export const RESERVOIRS = [["अवसादी चट्टान (चूना पत्थर)", "करोड़ों"], ['ocean', '≈ 38,000'], ['soils', '≈ 1,700'], ['atmosphere', `≈ ${Math.round(410 * GTC_PER_PPM / 10) * 10}`], ["स्थलीय पौधे", '≈ 450']];
// the year so far, 0 … 1, and the carbon added to the air since January
export const cYear = c => frac(c, CBUDGET.run);

// ---------- 1.5 the nitrogen cycle: one nitrogen atom through every step ----------
// stations: where the atom rests, the compound it is in, and the step that brings it to the next station
export const NSTOPS = [
  { key: 'n2', name: "वायुमंडल में N₂", step: "नाइट्रोजन स्थिरीकरण", at: [0.4, 4.4] },
  { key: 'nh3', name: "मूल ग्रंथिका में NH₃ (अमोनिया)", step: "अमोनिया मृदा में H⁺ ग्रहण करती है", at: [-3.9, -1.25] },
  { key: 'nh4a', name: "NH₄⁺ (अमोनियम)", step: "पौधे द्वारा स्वांगीकरण", at: [-2.35, -1.75] },
  { key: 'prot', name: "पौधे के प्रोटीन में नाइट्रोजन", step: "मृत्यु, फिर अमोनीकरण", at: [-3.3, 2.5] },
  { key: 'nh4b', name: "अपघटित पदार्थ से NH₄⁺", step: 'nitrification', at: [-0.4, -0.95] },
  { key: 'no2', name: "NO₂⁻ (नाइट्राइट)", step: 'nitrification', at: [1.45, -1.75] },
  { key: 'no3', name: "NO₃⁻ (नाइट्रेट)", step: 'denitrification', at: [3.4, -1.15] },
];
export const N_RUN = NSTOPS.length * 2.4;                               // 2.4 s per station
export const nAt = c => tour(frac(c, N_RUN), NSTOPS.length, 0.5);
export const AIR_N2 = 78;                                               // % of dry air by volume

// ---------- 1.6 the phosphorus cycle: one phosphorus atom, no gas phase ----------
export const PSTOPS = [
  { key: 'rock', name: "फ़ॉस्फ़ेट चट्टान", step: 'weathering', time: "चट्टान में लाखों वर्ष", at: [-4.3, 1.5] },
  { key: 'soil', name: "मृदा में PO₄³⁻ (फ़ॉस्फ़ेट)", step: "जड़ों द्वारा अवशोषण", time: 'years', at: [-2.2, -0.45] },
  { key: 'plant', name: "पौधे में फ़ॉस्फ़ोरस (DNA, ATP)", step: "उपभोक्ता द्वारा खाया गया", time: 'months', at: [-1.7, 2.0] },
  { key: 'animal', name: "उपभोक्ता में फ़ॉस्फ़ोरस", step: "अपशिष्ट और अपघटन", time: "महीनों से वर्षों तक", at: [0.35, 1.05] },
  { key: 'dung', name: "मृदा में लौटा फ़ॉस्फ़ेट", step: 'runoff', time: 'years', at: [0.9, -0.45] },
  { key: 'water', name: "जल में घुला PO₄³⁻", step: 'sedimentation', time: "हज़ारों वर्ष", at: [3.3, -0.85] },
  { key: 'sed', name: "समुद्री अवसाद में फ़ॉस्फ़ेट", step: "निक्षेपण और चट्टान निर्माण", time: "हज़ारों से लाखों वर्ष", at: [3.6, -2.25] },
  { key: 'deep', name: "अवसादी चट्टान", step: 'uplift', time: "लाखों वर्ष", at: [0.2, -3.25] },
];
export const P_RUN = PSTOPS.length * 2.4;
export const pAt = c => tour(frac(c, P_RUN), PSTOPS.length, 0.5);

// ---------- 1.7 the water cycle ----------
// Global water fluxes, thousands of km³ per year (Trenberth et al. 2007, J. Hydrometeorology 8, 758).
export const WFLUX = { oceanEvap: 413, oceanPrecip: 373, landPrecip: 113, et: 73, run: 8 };
export const W_TRANSPORT = WFLUX.oceanEvap - WFLUX.oceanPrecip;           // 40 carried over land as vapour
export const W_RUNOFF = WFLUX.landPrecip - WFLUX.et;                       // 40 back to the sea as runoff and groundwater
export const W_TOKEN = 20;                                                 // thousand km³ per drop in the figure
// where Earth's water is, % (Shiklomanov 1993, as tabulated by the USGS Water Science School)
export const WSTORE = [['oceans', 96.5], ["हिम टोपियाँ, हिमनद और हिम", 1.74], ['groundwater', 1.69], ['lakes', 0.013], ["मृदा की नमी", 0.001], ['atmosphere', 0.001], ['rivers', 0.0002]];
export const FRESH = 2.5;                                                  // % of all water that is fresh
export const ICE_OF_FRESH = 68.7;                                          // % of fresh water locked in ice (USGS)

// ---------- 1.8 primary productivity ----------
// Mean net primary productivity, g of dry matter per m² per year (Whittaker 1975, Communities and Ecosystems, 2nd ed.,
// after Whittaker & Likens).
export const NPP = [
  ["शैवाल क्यारियाँ और प्रवाल भित्तियाँ", 2500], ["उष्णकटिबंधीय वर्षावन", 2200], ["दलदल और कच्छ", 2000], ["ज्वारनदमुख", 1500],
  ["शीतोष्ण पर्णपाती वन", 1200], ["बोरियल वन", 800], ["शीतोष्ण घास का मैदान", 600], ["टुंड्रा और अल्पाइन", 140],
  ["खुला महासागर", 125], ["मरुस्थलीय झाड़ी", 90],
];
export const NPP_RUN = NPP.length * 2;
export const nppAt = c => Math.floor(frac(c, NPP_RUN) * NPP.length);
// a hypothetical forest's year, g/m²: what photosynthesis fixes (GPP) and what the plants respire (R)
export const FOREST = { gpp: 2500, r: 1300 };
export const FOREST_NPP = FOREST.gpp - FOREST.r;                            // 1,200
export const SUN_CAPTURED = 1;                                              // % of incoming sunlight fixed by producers, roughly

// ---------- 1.9 trophic levels: one grasshopper's energy budget (hypothetical) ----------
export const HOPPER = { eaten: 400, waste: 180, resp: 160, run: 8 };        // J over a day
export const HOPPER_GROWTH = HOPPER.eaten - HOPPER.waste - HOPPER.resp;     // 60 J becomes grasshopper
export const ASSIMILATED = HOPPER.eaten - HOPPER.waste;                     // 220 J absorbed
export const E_TOKEN = 20;                                                  // J per energy token

// ---------- 1.10 the 10% rule: an energy pyramid from sunlight up ----------
export const SUN = 1000000;                                                 // kcal of sunlight per m² per year (hypothetical)
export const RULE = 0.10;
export const PLEVELS = [
  { key: 'producer', name: "उत्पादक", eg: 'grass' },
  { key: 'primary', name: "प्राथमिक उपभोक्ता", eg: 'grasshoppers' },
  { key: 'secondary', name: "द्वितीयक उपभोक्ता", eg: 'shrews' },
  { key: 'tertiary', name: "तृतीयक उपभोक्ता", eg: 'owls' },
];
export const pEnergy = i => SUN * SUN_CAPTURED / 100 * RULE ** i;           // 10,000, 1,000, 100, 10
export const PYR_RUN = 8;

// ---------- 1.11 food chains and a food web ----------
export const FOOD = [
  { key: 'grass', name: "घास", at: [-3.2, 0], kind: 'producer' },
  { key: 'oak', name: "बलूत", at: [1.6, 0], kind: 'producer' },
  { key: 'hopper', name: "टिड्डा", at: [-4.0, 2.2], kind: 'consumer' },
  { key: 'mouse', name: "चूहा", at: [-1.4, 2.6], kind: 'consumer' },
  { key: 'deer', name: "हिरण", at: [2.8, 2.4], kind: 'consumer' },
  { key: 'snake', name: "साँप", at: [-3.0, 4.6], kind: 'consumer' },
  { key: 'fox', name: "लोमड़ी", at: [0.6, 4.6], kind: 'consumer' },
  { key: 'hawk', name: "बाज़", at: [-1.2, 6.6], kind: 'consumer' },
  { key: 'decomp', name: "अपघटक और अपरदभक्षी", at: [3.6, -1.5], kind: 'decomposer' },
  { key: 'soil', name: "मृदा पोषक तत्व", at: [-0.8, -2.4], kind: 'soil' },
];
export const EATS = [['grass', 'hopper'], ['grass', 'mouse'], ['oak', 'mouse'], ['grass', 'deer'], ['oak', 'deer'], ['hopper', 'mouse'], ['hopper', 'snake'],
  ['mouse', 'snake'], ['mouse', 'fox'], ['mouse', 'hawk'], ['snake', 'hawk'], ['hopper', 'fox']];
export const CHAINS = [['grass', 'hopper', 'mouse', 'snake', 'hawk'], ['oak', 'deer'], ['grass', 'mouse', 'fox'], ['oak', 'mouse', 'hawk']];
export const WEB_RUN = CHAINS.length * 3;
export const chainAt = c => Math.floor(frac(c, WEB_RUN) * CHAINS.length);
// every food chain that can be traced from a producer to a top consumer (one nothing here eats)
export const allChains = () => {
  const eaters = k => EATS.filter(([a]) => a === k).map(([, b]) => b), out = [];
  const walk = path => { const n = eaters(path.at(-1)); if (!n.length) out.push(path); n.forEach(b => walk([...path, b])); };
  FOOD.filter(n => n.kind === 'producer').forEach(n => walk([n.key]));
  return out;
};
