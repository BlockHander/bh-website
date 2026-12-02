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
  { key: 'capemay', name: "케이프메이솔새", zone: [0.72, 0.95], out: 0.85, pal: 'red' },
  { key: 'baybreast', name: "밤가슴솔새", zone: [0.38, 0.62], out: 0.45, pal: 'blue' },
  { key: 'yellowrump', name: "노랑엉덩이솔새", zone: [0.06, 0.32], out: 0.7, pal: 'ink' },
];
// bird k of a species at clock c: its angle around the trunk from the middle of the tree's open side (one bird on each
// cut face, so how far out it feeds shows) and its height
// fraction, both closing on the run
export const birdAt = (sp, k, c) => {
  const u = frac(c, SPRUCE.run), [lo, hi] = sp.zone;
  return { ang: (0.66 + 0.1 * Math.sin(TAU * (u + k * 0.37 + sp.out))) * (k % 2 ? -1 : 1), h: lo + (hi - lo) * (0.5 + 0.4 * Math.sin(TAU * (2 * u + k * 0.29))) };
};
export const INTERACTIONS = [
  ["경쟁", '−', '−', "같은 먹이를 잡는 사자와 점박이하이에나"],
  ["포식", '+', '−', "엘크를 사냥하는 늑대 무리"],
  ["기생", '+', '−', "사슴의 피를 빠는 진드기"],
  ["상리공생", '+', '+', "산호 폴립과 그 조직 속에 사는 조류"],
  ["편리공생", '+', '0', "열대 우림 나무의 가지에서 자라는 난초"],
];

// ---------- 1.2 terrestrial biomes: climate sets the biome ----------
// Typical annual means for one place in each biome (approximate, read from climate diagrams; real ranges overlap, as
// in Whittaker's biome diagram, 1975). temp in °C, precip in cm per year.
export const BIOMES = [
  { key: 'tundra', name: "툰드라", temp: -10, precip: 25, note: "영구 동토층, 낮은 식물, 추위로 느려진 분해" },
  { key: 'boreal', name: "북방림(타이가)", temp: 0, precip: 50, note: "침엽수, 차갑고 산성이며 영양분이 부족한 토양" },
  { key: 'grassland', name: "온대 초원", temp: 8, precip: 50, note: "깊고 비옥한 토양 위의 풀, 화재와 가뭄이 나무를 막는다" },
  { key: 'seasonal', name: "온대 낙엽수림", temp: 10, precip: 120, note: "잎을 떨구는 활엽수, 비옥한 토양" },
  { key: 'rainT', name: "온대 우림", temp: 10, precip: 260, note: "거대한 침엽수, 습하고 온화한 해안" },
  { key: 'shrub', name: "관목지(차파랄)", temp: 16, precip: 55, note: "덥고 건조한 여름, 온화하고 습한 겨울, 불에 적응한 관목" },
  { key: 'desert', name: "사막", temp: 22, precip: 15, note: "다육 식물과 드문 관목, 얕은 토양" },
  { key: 'savanna', name: "사바나", temp: 26, precip: 110, note: "나무가 드문드문 있는 초원, 긴 건기" },
  { key: 'rainTrop', name: "열대 우림", temp: 26, precip: 280, note: "일 년 내내 따뜻하고 습함, 가장 다양함, 얕고 영양분이 부족한 토양" },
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
export const RESERVOIRS = [["퇴적암(석회암)", "수천만"], ['ocean', '≈ 38,000'], ['soils', '≈ 1,700'], ['atmosphere', `≈ ${Math.round(410 * GTC_PER_PPM / 10) * 10}`], ["육상 식물", '≈ 450']];
// the year so far, 0 … 1, and the carbon added to the air since January
export const cYear = c => frac(c, CBUDGET.run);

// ---------- 1.5 the nitrogen cycle: one nitrogen atom through every step ----------
// stations: where the atom rests, the compound it is in, and the step that brings it to the next station
export const NSTOPS = [
  { key: 'n2', name: "대기 중의 N₂", step: "질소 고정", at: [0.4, 4.4] },
  { key: 'nh3', name: "뿌리혹 속의 NH₃ (암모니아)", step: "암모니아가 토양에서 H⁺를 얻음", at: [-3.9, -1.25] },
  { key: 'nh4a', name: "NH₄⁺ (암모늄)", step: "식물의 동화 작용", at: [-2.35, -1.75] },
  { key: 'prot', name: "식물 단백질 속의 질소", step: "죽음, 그다음 암모니아화", at: [-3.3, 2.5] },
  { key: 'nh4b', name: "분해된 유기물에서 나온 NH₄⁺", step: 'nitrification', at: [-0.4, -0.95] },
  { key: 'no2', name: "NO₂⁻ (아질산 이온)", step: 'nitrification', at: [1.45, -1.75] },
  { key: 'no3', name: "NO₃⁻ (질산 이온)", step: 'denitrification', at: [3.4, -1.15] },
];
export const N_RUN = NSTOPS.length * 2.4;                               // 2.4 s per station
export const nAt = c => tour(frac(c, N_RUN), NSTOPS.length, 0.5);
export const AIR_N2 = 78;                                               // % of dry air by volume

// ---------- 1.6 the phosphorus cycle: one phosphorus atom, no gas phase ----------
export const PSTOPS = [
  { key: 'rock', name: "인산염암", step: 'weathering', time: "암석 속에서 수백만 년", at: [-4.3, 1.5] },
  { key: 'soil', name: "토양 속의 PO₄³⁻ (인산 이온)", step: "뿌리의 흡수", time: 'years', at: [-2.2, -0.45] },
  { key: 'plant', name: "식물 속의 인 (DNA, ATP)", step: "소비자에게 먹힘", time: 'months', at: [-1.7, 2.0] },
  { key: 'animal', name: "소비자 속의 인", step: "배설물과 분해", time: "몇 달에서 몇 년", at: [0.35, 1.05] },
  { key: 'dung', name: "토양으로 되돌아간 인산염", step: 'runoff', time: 'years', at: [0.9, -0.45] },
  { key: 'water', name: "물에 녹아 있는 PO₄³⁻", step: 'sedimentation', time: "수천 년", at: [3.3, -0.85] },
  { key: 'sed', name: "바다 퇴적물 속의 인산염", step: "매몰과 암석 형성", time: "수천 년에서 수백만 년", at: [3.6, -2.25] },
  { key: 'deep', name: "퇴적암", step: 'uplift', time: "수백만 년", at: [0.2, -3.25] },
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
export const WSTORE = [['oceans', 96.5], ["극관, 빙하, 눈", 1.74], ['groundwater', 1.69], ['lakes', 0.013], ["토양 수분", 0.001], ['atmosphere', 0.001], ['rivers', 0.0002]];
export const FRESH = 2.5;                                                  // % of all water that is fresh
export const ICE_OF_FRESH = 68.7;                                          // % of fresh water locked in ice (USGS)

// ---------- 1.8 primary productivity ----------
// Mean net primary productivity, g of dry matter per m² per year (Whittaker 1975, Communities and Ecosystems, 2nd ed.,
// after Whittaker & Likens).
export const NPP = [
  ["조류 군락과 암초", 2500], ["열대 우림", 2200], ["늪과 습지", 2000], ["하구", 1500],
  ["온대 낙엽수림", 1200], ["북방림", 800], ["온대 초원", 600], ["툰드라와 고산대", 140],
  ["외양", 125], ["사막 관목지", 90],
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
  { key: 'producer', name: "생산자", eg: 'grass' },
  { key: 'primary', name: "1차 소비자", eg: 'grasshoppers' },
  { key: 'secondary', name: "2차 소비자", eg: 'shrews' },
  { key: 'tertiary', name: "3차 소비자", eg: 'owls' },
];
export const pEnergy = i => SUN * SUN_CAPTURED / 100 * RULE ** i;           // 10,000, 1,000, 100, 10
export const PYR_RUN = 8;

// ---------- 1.11 food chains and a food web ----------
export const FOOD = [
  { key: 'grass', name: "풀", at: [-3.2, 0], kind: 'producer' },
  { key: 'oak', name: "참나무", at: [1.6, 0], kind: 'producer' },
  { key: 'hopper', name: "메뚜기", at: [-4.0, 2.2], kind: 'consumer' },
  { key: 'mouse', name: "생쥐", at: [-1.4, 2.6], kind: 'consumer' },
  { key: 'deer', name: "사슴", at: [2.8, 2.4], kind: 'consumer' },
  { key: 'snake', name: "뱀", at: [-3.0, 4.6], kind: 'consumer' },
  { key: 'fox', name: "여우", at: [0.6, 4.6], kind: 'consumer' },
  { key: 'hawk', name: "매", at: [-1.2, 6.6], kind: 'consumer' },
  { key: 'decomp', name: "분해자와 소비 분해자(부식 섭식자)", at: [3.6, -1.5], kind: 'decomposer' },
  { key: 'soil', name: "토양 영양분", at: [-0.8, -2.4], kind: 'soil' },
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
