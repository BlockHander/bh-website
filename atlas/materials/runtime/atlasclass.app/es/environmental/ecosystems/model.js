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
  { key: 'capemay', name: "Chipe de Cape May", zone: [0.72, 0.95], out: 0.85, pal: 'red' },
  { key: 'baybreast', name: "Chipe castaño", zone: [0.38, 0.62], out: 0.45, pal: 'blue' },
  { key: 'yellowrump', name: "Chipe de rabadilla amarilla", zone: [0.06, 0.32], out: 0.7, pal: 'ink' },
];
// bird k of a species at clock c: its angle around the trunk from the middle of the tree's open side (one bird on each
// cut face, so how far out it feeds shows) and its height
// fraction, both closing on the run
export const birdAt = (sp, k, c) => {
  const u = frac(c, SPRUCE.run), [lo, hi] = sp.zone;
  return { ang: (0.66 + 0.1 * Math.sin(TAU * (u + k * 0.37 + sp.out))) * (k % 2 ? -1 : 1), h: lo + (hi - lo) * (0.5 + 0.4 * Math.sin(TAU * (2 * u + k * 0.29))) };
};
export const INTERACTIONS = [
  ["Competencia", '−', '−', "leones y hienas manchadas que cazan la misma presa"],
  ["Depredación", '+', '−', "una manada de lobos que mata a un alce"],
  ["Parasitismo", '+', '−', "una garrapata que se alimenta de la sangre de un venado"],
  ["Mutualismo", '+', '+', "pólipos de coral y las algas que viven en sus tejidos"],
  ["Comensalismo", '+', '0', "una orquídea que crece en la rama de un árbol de la selva"],
];

// ---------- 1.2 terrestrial biomes: climate sets the biome ----------
// Typical annual means for one place in each biome (approximate, read from climate diagrams; real ranges overlap, as
// in Whittaker's biome diagram, 1975). temp in °C, precip in cm per year.
export const BIOMES = [
  { key: 'tundra', name: "Tundra", temp: -10, precip: 25, note: "permafrost; plantas bajas; descomposición frenada por el frío" },
  { key: 'boreal', name: "Bosque boreal (taiga)", temp: 0, precip: 50, note: "coníferas; suelo frío, ácido y pobre en nutrientes" },
  { key: 'grassland', name: "Pastizal templado", temp: 8, precip: 50, note: "pastos sobre suelo profundo y fértil; el fuego y la sequía impiden que crezcan árboles" },
  { key: 'seasonal', name: "Bosque estacional templado", temp: 10, precip: 120, note: "árboles de hoja ancha que pierden sus hojas; suelo fértil" },
  { key: 'rainT', name: "Selva templada", temp: 10, precip: 260, note: "coníferas enormes; húmeda, templada y costera" },
  { key: 'shrub', name: "Matorral (chaparral)", temp: 16, precip: 55, note: "veranos cálidos y secos, inviernos templados y húmedos; arbustos adaptados al fuego" },
  { key: 'desert', name: "Desierto", temp: 22, precip: 15, note: "suculentas y arbustos dispersos; suelo delgado" },
  { key: 'savanna', name: "Sabana", temp: 26, precip: 110, note: "pastizal con árboles dispersos; larga estación seca" },
  { key: 'rainTrop', name: "Selva tropical", temp: 26, precip: 280, note: "cálida y húmeda todo el año; la más diversa; suelo delgado y pobre en nutrientes" },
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
export const RESERVOIRS = [["roca sedimentaria (caliza)", "decenas de millones"], ['ocean', '≈ 38,000'], ['soils', '≈ 1,700'], ['atmosphere', `≈ ${Math.round(410 * GTC_PER_PPM / 10) * 10}`], ["plantas terrestres", '≈ 450']];
// the year so far, 0 … 1, and the carbon added to the air since January
export const cYear = c => frac(c, CBUDGET.run);

// ---------- 1.5 the nitrogen cycle: one nitrogen atom through every step ----------
// stations: where the atom rests, the compound it is in, and the step that brings it to the next station
export const NSTOPS = [
  { key: 'n2', name: "N₂ en la atmósfera", step: "fijación de nitrógeno", at: [0.4, 4.4] },
  { key: 'nh3', name: "NH₃ (amoníaco) en un nódulo radicular", step: "el amoníaco capta H⁺ en el suelo", at: [-3.9, -1.25] },
  { key: 'nh4a', name: "NH₄⁺ (amonio)", step: "asimilación por la planta", at: [-2.35, -1.75] },
  { key: 'prot', name: "nitrógeno en la proteína de una planta", step: "muerte, luego amonificación", at: [-3.3, 2.5] },
  { key: 'nh4b', name: "NH₄⁺ de la materia descompuesta", step: 'nitrification', at: [-0.4, -0.95] },
  { key: 'no2', name: "NO₂⁻ (nitrito)", step: 'nitrification', at: [1.45, -1.75] },
  { key: 'no3', name: "NO₃⁻ (nitrato)", step: 'denitrification', at: [3.4, -1.15] },
];
export const N_RUN = NSTOPS.length * 2.4;                               // 2.4 s per station
export const nAt = c => tour(frac(c, N_RUN), NSTOPS.length, 0.5);
export const AIR_N2 = 78;                                               // % of dry air by volume

// ---------- 1.6 the phosphorus cycle: one phosphorus atom, no gas phase ----------
export const PSTOPS = [
  { key: 'rock', name: "roca fosfórica", step: 'weathering', time: "millones de años en la roca", at: [-4.3, 1.5] },
  { key: 'soil', name: "PO₄³⁻ (fosfato) en el suelo", step: "absorción por las raíces", time: 'years', at: [-2.2, -0.45] },
  { key: 'plant', name: "fósforo en una planta (ADN, ATP)", step: "comido por un consumidor", time: 'months', at: [-1.7, 2.0] },
  { key: 'animal', name: "fósforo en un consumidor", step: "desechos y descomposición", time: "meses a años", at: [0.35, 1.05] },
  { key: 'dung', name: "fosfato devuelto al suelo", step: 'runoff', time: 'years', at: [0.9, -0.45] },
  { key: 'water', name: "PO₄³⁻ disuelto en el agua", step: 'sedimentation', time: "miles de años", at: [3.3, -0.85] },
  { key: 'sed', name: "fosfato en el sedimento oceánico", step: "enterramiento y formación de roca", time: "miles a millones de años", at: [3.6, -2.25] },
  { key: 'deep', name: "roca sedimentaria", step: 'uplift', time: "millones de años", at: [0.2, -3.25] },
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
export const WSTORE = [['oceans', 96.5], ["casquetes polares, glaciares y nieve", 1.74], ['groundwater', 1.69], ['lakes', 0.013], ["humedad del suelo", 0.001], ['atmosphere', 0.001], ['rivers', 0.0002]];
export const FRESH = 2.5;                                                  // % of all water that is fresh
export const ICE_OF_FRESH = 68.7;                                          // % of fresh water locked in ice (USGS)

// ---------- 1.8 primary productivity ----------
// Mean net primary productivity, g of dry matter per m² per year (Whittaker 1975, Communities and Ecosystems, 2nd ed.,
// after Whittaker & Likens).
export const NPP = [
  ["Lechos de algas y arrecifes", 2500], ["Selva tropical", 2200], ["Pantano y marisma", 2000], ["Estuarios", 1500],
  ["Bosque caducifolio templado", 1200], ["Bosque boreal", 800], ["Pastizal templado", 600], ["Tundra y alpino", 140],
  ["Océano abierto", 125], ["Matorral desértico", 90],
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
  { key: 'producer', name: "Productores", eg: 'grass' },
  { key: 'primary', name: "Consumidores primarios", eg: 'grasshoppers' },
  { key: 'secondary', name: "Consumidores secundarios", eg: 'shrews' },
  { key: 'tertiary', name: "Consumidores terciarios", eg: 'owls' },
];
export const pEnergy = i => SUN * SUN_CAPTURED / 100 * RULE ** i;           // 10,000, 1,000, 100, 10
export const PYR_RUN = 8;

// ---------- 1.11 food chains and a food web ----------
export const FOOD = [
  { key: 'grass', name: "Pasto", at: [-3.2, 0], kind: 'producer' },
  { key: 'oak', name: "Roble", at: [1.6, 0], kind: 'producer' },
  { key: 'hopper', name: "Saltamontes", at: [-4.0, 2.2], kind: 'consumer' },
  { key: 'mouse', name: "Ratón", at: [-1.4, 2.6], kind: 'consumer' },
  { key: 'deer', name: "Venado", at: [2.8, 2.4], kind: 'consumer' },
  { key: 'snake', name: "Serpiente", at: [-3.0, 4.6], kind: 'consumer' },
  { key: 'fox', name: "Zorro", at: [0.6, 4.6], kind: 'consumer' },
  { key: 'hawk', name: "Halcón", at: [-1.2, 6.6], kind: 'consumer' },
  { key: 'decomp', name: "Descomponedores y detritívoros", at: [3.6, -1.5], kind: 'decomposer' },
  { key: 'soil', name: "Nutrientes del suelo", at: [-0.8, -2.4], kind: 'soil' },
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
