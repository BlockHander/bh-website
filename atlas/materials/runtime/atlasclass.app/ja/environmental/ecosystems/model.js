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
  { key: 'capemay', name: "ケープメイ・ウォーブラー", zone: [0.72, 0.95], out: 0.85, pal: 'red' },
  { key: 'baybreast', name: "ベイブレステッド・ウォーブラー", zone: [0.38, 0.62], out: 0.45, pal: 'blue' },
  { key: 'yellowrump', name: "イエローランプド・ウォーブラー", zone: [0.06, 0.32], out: 0.7, pal: 'ink' },
];
// bird k of a species at clock c: its angle around the trunk from the middle of the tree's open side (one bird on each
// cut face, so how far out it feeds shows) and its height
// fraction, both closing on the run
export const birdAt = (sp, k, c) => {
  const u = frac(c, SPRUCE.run), [lo, hi] = sp.zone;
  return { ang: (0.66 + 0.1 * Math.sin(TAU * (u + k * 0.37 + sp.out))) * (k % 2 ? -1 : 1), h: lo + (hi - lo) * (0.5 + 0.4 * Math.sin(TAU * (2 * u + k * 0.29))) };
};
export const INTERACTIONS = [
  ["競争", '−', '−', "同じ獲物を狙うライオンとブチハイエナ"],
  ["捕食", '+', '−', "エルクを襲うオオカミの群れ"],
  ["寄生", '+', '−', "シカの血を吸うダニ"],
  ["相利共生", '+', '+', "サンゴのポリプと、その組織に住む藻類"],
  ["片利共生", '+', '0', "熱帯雨林の木の枝に生えるラン"],
];

// ---------- 1.2 terrestrial biomes: climate sets the biome ----------
// Typical annual means for one place in each biome (approximate, read from climate diagrams; real ranges overlap, as
// in Whittaker's biome diagram, 1975). temp in °C, precip in cm per year.
export const BIOMES = [
  { key: 'tundra', name: "ツンドラ", temp: -10, precip: 25, note: "永久凍土；背の低い植物；寒さで分解が遅い" },
  { key: 'boreal', name: "北方林（タイガ）", temp: 0, precip: 50, note: "針葉樹；冷たく、酸性で、養分に乏しい土壌" },
  { key: 'grassland', name: "温帯草原", temp: 8, precip: 50, note: "深く肥沃な土壌の草；火災と干ばつが木を寄せつけない" },
  { key: 'seasonal', name: "温帯季節林", temp: 10, precip: 120, note: "葉を落とす広葉樹；肥沃な土壌" },
  { key: 'rainT', name: "温帯雨林", temp: 10, precip: 260, note: "巨大な針葉樹；湿潤で温和な沿岸" },
  { key: 'shrub', name: "低木林（チャパラル）", temp: 16, precip: 55, note: "暑く乾いた夏、温和で雨の多い冬；火に適応した低木" },
  { key: 'desert', name: "砂漠", temp: 22, precip: 15, note: "多肉植物とまばらな低木；薄い土壌" },
  { key: 'savanna', name: "サバンナ", temp: 26, precip: 110, note: "木がまばらにある草原；長い乾季" },
  { key: 'rainTrop', name: "熱帯雨林", temp: 26, precip: 280, note: "一年中暖かく湿っている；最も多様；薄く養分に乏しい土壌" },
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
export const RESERVOIRS = [["堆積岩（石灰岩）", "数千万"], ['ocean', '≈ 38,000'], ['soils', '≈ 1,700'], ['atmosphere', `≈ ${Math.round(410 * GTC_PER_PPM / 10) * 10}`], ["陸上植物", '≈ 450']];
// the year so far, 0 … 1, and the carbon added to the air since January
export const cYear = c => frac(c, CBUDGET.run);

// ---------- 1.5 the nitrogen cycle: one nitrogen atom through every step ----------
// stations: where the atom rests, the compound it is in, and the step that brings it to the next station
export const NSTOPS = [
  { key: 'n2', name: "大気中のN₂", step: "窒素固定", at: [0.4, 4.4] },
  { key: 'nh3', name: "根粒の中のNH₃（アンモニア）", step: "アンモニアは土壌中でH⁺を受け取る", at: [-3.9, -1.25] },
  { key: 'nh4a', name: "NH₄⁺（アンモニウム）", step: "植物による同化", at: [-2.35, -1.75] },
  { key: 'prot', name: "植物のタンパク質中の窒素", step: "死、そしてアンモニア化", at: [-3.3, 2.5] },
  { key: 'nh4b', name: "分解された物質に由来するNH₄⁺", step: 'nitrification', at: [-0.4, -0.95] },
  { key: 'no2', name: "NO₂⁻（亜硝酸）", step: 'nitrification', at: [1.45, -1.75] },
  { key: 'no3', name: "NO₃⁻（硝酸）", step: 'denitrification', at: [3.4, -1.15] },
];
export const N_RUN = NSTOPS.length * 2.4;                               // 2.4 s per station
export const nAt = c => tour(frac(c, N_RUN), NSTOPS.length, 0.5);
export const AIR_N2 = 78;                                               // % of dry air by volume

// ---------- 1.6 the phosphorus cycle: one phosphorus atom, no gas phase ----------
export const PSTOPS = [
  { key: 'rock', name: "リン鉱石", step: 'weathering', time: "岩石の中で数百万年", at: [-4.3, 1.5] },
  { key: 'soil', name: "土壌中のPO₄³⁻（リン酸）", step: "根による吸収", time: 'years', at: [-2.2, -0.45] },
  { key: 'plant', name: "植物中のリン（DNA、ATP）", step: "消費者に食べられる", time: 'months', at: [-1.7, 2.0] },
  { key: 'animal', name: "消費者中のリン", step: "排泄物と分解", time: "数か月から数年", at: [0.35, 1.05] },
  { key: 'dung', name: "土壌に戻るリン酸", step: 'runoff', time: 'years', at: [0.9, -0.45] },
  { key: 'water', name: "水に溶けたPO₄³⁻", step: 'sedimentation', time: "数千年", at: [3.3, -0.85] },
  { key: 'sed', name: "海洋堆積物中のリン酸", step: "埋没と岩石の形成", time: "数千年から数百万年", at: [3.6, -2.25] },
  { key: 'deep', name: "堆積岩", step: 'uplift', time: "数百万年", at: [0.2, -3.25] },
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
export const WSTORE = [['oceans', 96.5], ["氷冠、氷河、雪", 1.74], ['groundwater', 1.69], ['lakes', 0.013], ["土壌水分", 0.001], ['atmosphere', 0.001], ['rivers', 0.0002]];
export const FRESH = 2.5;                                                  // % of all water that is fresh
export const ICE_OF_FRESH = 68.7;                                          // % of fresh water locked in ice (USGS)

// ---------- 1.8 primary productivity ----------
// Mean net primary productivity, g of dry matter per m² per year (Whittaker 1975, Communities and Ecosystems, 2nd ed.,
// after Whittaker & Likens).
export const NPP = [
  ["藻場とサンゴ礁", 2500], ["熱帯雨林", 2200], ["沼沢地と湿地", 2000], ["河口域", 1500],
  ["温帯落葉樹林", 1200], ["北方林", 800], ["温帯草原", 600], ["ツンドラと高山", 140],
  ["外洋", 125], ["砂漠の低木地", 90],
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
  { key: 'producer', name: "生産者", eg: 'grass' },
  { key: 'primary', name: "一次消費者", eg: 'grasshoppers' },
  { key: 'secondary', name: "二次消費者", eg: 'shrews' },
  { key: 'tertiary', name: "三次消費者", eg: 'owls' },
];
export const pEnergy = i => SUN * SUN_CAPTURED / 100 * RULE ** i;           // 10,000, 1,000, 100, 10
export const PYR_RUN = 8;

// ---------- 1.11 food chains and a food web ----------
export const FOOD = [
  { key: 'grass', name: "草", at: [-3.2, 0], kind: 'producer' },
  { key: 'oak', name: "オーク", at: [1.6, 0], kind: 'producer' },
  { key: 'hopper', name: "バッタ", at: [-4.0, 2.2], kind: 'consumer' },
  { key: 'mouse', name: "ネズミ", at: [-1.4, 2.6], kind: 'consumer' },
  { key: 'deer', name: "シカ", at: [2.8, 2.4], kind: 'consumer' },
  { key: 'snake', name: "ヘビ", at: [-3.0, 4.6], kind: 'consumer' },
  { key: 'fox', name: "キツネ", at: [0.6, 4.6], kind: 'consumer' },
  { key: 'hawk', name: "タカ", at: [-1.2, 6.6], kind: 'consumer' },
  { key: 'decomp', name: "分解者と腐食者", at: [3.6, -1.5], kind: 'decomposer' },
  { key: 'soil', name: "土壌の栄養分", at: [-0.8, -2.4], kind: 'soil' },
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
