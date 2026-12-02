// Industrial and economic development (AP Human Geography, Unit 7): every number the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run. Sources are noted
// series by series: the UNDP's Human Development Report 2025 (data for 2023), the ILO's modelled estimates via the World
// Bank's World Development Indicators (via Our World in Data, 2026 vintage), the World Bank's Poverty and Inequality
// Platform, Bairoch (1982) and Rostow (1960). Anything made up for a model (the Weber triangle, Ricardo's hours) is
// labelled hypothetical or textbook.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a series [[year, value], …] read at any year, straight between its points and held at its ends
export const at = (S, y) => {
  if (y <= S[0][0]) return S[0][1];
  for (let i = 1; i < S.length; i++) if (y <= S[i][0]) { const [a, va] = S[i - 1], [b, vb] = S[i]; return va + (vb - va) * (y - a) / (b - a); }
  return S[S.length - 1][1];
};
export const val = (S, y) => S.find(r => r[0] === y)[1];
export const RUN = 30;   // every scene's run, seconds
export const runU = c => frac(c / RUN);
// every year-driven scene: from → to over 0.04–0.8 of its run, held, and back over the run's last tenth
export const yearOf = (c, from, to) => from + (to - from) * arc(frac(c / RUN));
const f3 = x => x.toFixed(3);

// ---------- cover: the Human Development Index, country by country, 1990–2023 ----------
// UNDP, Human Development Report 2025, composite indices time series (HDR25_Composite_indices_complete_time_series.csv).
// HDIS (below): each country on the map (Natural Earth names) at HDI_YEARS, null where the UNDP has no estimate.
// Somaliland takes Somalia's values; Greenland, Taiwan, Western Sahara, New Caledonia and North Korea have no HDI.
export const HDI_YEARS = [1990, 2000, 2010, 2023];
export const WORLD_HDI = [[1990, 0.608], [2000, 0.651], [2010, 0.707], [2023, 0.756]];
// the UNDP's four groups (cut-offs on the HDI)
export const TIERS = [{ key: 'vhigh', name: "muy altas", lo: 0.8 }, { key: 'high', name: 'high', lo: 0.7 }, { key: 'medium', name: 'medium', lo: 0.55 }, { key: 'low', name: 'low', lo: 0 }];
export const tierOf = h => TIERS.find(t => h >= t.lo - 1e-9).key;
export const hdiAt = (name, y) => { const S = HDI_YEARS.map((yy, i) => [yy, HDIS[name][i]]).filter(r => r[1] != null); return S.length ? at(S, y) : null; };
export const COVER = { from: 1990, to: 2023 };
export const coverYear = c => yearOf(c, COVER.from, COVER.to);
export const tierCount = (y, key) => Object.keys(HDIS).filter(n => n !== 'Somaliland' && hdiAt(n, y) != null && tierOf(hdiAt(n, y)) === key).length;

// ---------- 7.1 the Industrial Revolution spreads from Britain ----------
// Rostow, The Stages of Economic Growth (1960), table of "tentative, approximate take-off dates": [country, from, to]
export const TAKEOFF = [
  { country: 'United Kingdom', name: 'Great Britain', a: 1783, b: 1802 }, { country: 'France', name: 'France', a: 1830, b: 1860 },
  { country: 'Belgium', name: 'Belgium', a: 1833, b: 1860 }, { country: 'USA', name: 'United States', a: 1843, b: 1860 },
  { country: 'Germany', name: 'Germany', a: 1850, b: 1873 }, { country: 'Sweden', name: 'Sweden', a: 1868, b: 1890 },
  { country: 'Japan', name: 'Japan', a: 1878, b: 1900 }, { country: 'Russia', name: 'Russia', a: 1890, b: 1914 },
  { country: 'Canada', name: 'Canada', a: 1896, b: 1914 }, { country: 'Argentina', name: 'Argentina', a: 1935 },
  { country: 'Turkey', name: 'Turkey', a: 1937 }, { country: 'India', name: 'India', a: 1952 }, { country: 'China', name: 'China', a: 1952 },
];
export const takeoff = k => TAKEOFF.find(t => t.country === k || t.name === k);
// share of world manufacturing output, %: Bairoch (1982), "International industrialization levels from 1750 to 1980",
// as tabulated in Kennedy, The Rise and Fall of the Great Powers (1987), table 6. India includes today's Pakistan.
export const MFG = {
  uk: [[1750, 1.9], [1800, 4.3], [1830, 9.5], [1860, 19.9], [1880, 22.9], [1900, 18.5]],
  india: [[1750, 24.5], [1800, 19.7], [1830, 17.6], [1860, 8.6], [1880, 2.8], [1900, 1.7]],
  china: [[1750, 32.8], [1800, 33.3], [1830, 29.8], [1860, 19.7], [1880, 12.5], [1900, 6.2]],
  us: [[1750, 0.1], [1800, 0.8], [1830, 2.4], [1860, 7.2], [1880, 14.7], [1900, 23.6]],
};
// the inventions the page names (Britannica)
export const INVENT = { jenny: 1764, frame: 1769, watt: 1769, gin: 1793, rail: 1830, suez: 1869, meiji: 1868 };
// raw materials shipped to the industrial core, each drawn from the year it began (approximate; pts [lon, lat])
export const RAW = [
  { key: 'cotton', y: 1793, name: "Algodón estadounidense", who: "algodón cultivado por esclavos, de Nueva Orleans a Liverpool, que se disparó tras la desmotadora de algodón", pts: [[-90.1, 29.9], [-82, 25], [-70, 32], [-45, 42], [-20, 50], [-3.0, 53.4]] },
  { key: 'india', y: 1869, name: "Algodón y yute de la India", who: "de Bombay a Liverpool por el Canal de Suez", pts: [[72.8, 19.0], [58, 15], [44, 12.5], [38, 20], [32.5, 30], [22, 34], [5, 38], [-6, 36], [-10, 44], [-3.0, 53.4]] },
  { key: 'rubber', y: 1885, name: "Caucho del Congo", who: "el Estado Libre del Congo a Amberes, con trabajo forzado", pts: [[12.4, -5.9], [5, 3], [-15, 15], [-18, 30], [-10, 44], [4.4, 51.2]] },
];
export const MANCHESTER = [-2.24, 53.48];
export const IR = { from: 1760, to: 1960 };
export const irYear = c => yearOf(c, IR.from, IR.to);

// ---------- 7.2 economic sectors; Weber's least cost theory ----------
// share of employment by sector, 2023, %: ILO modelled estimates via the World Bank (SL.AGR.EMPL.ZS, SL.IND.EMPL.ZS;
// services is the rest), via Our World in Data. Agriculture is the primary sector's bulk; industry includes mining,
// manufacturing, construction and utilities.
export const SECTORS = [
  { name: 'Niger', p: 74.2, s: 9.2 }, { name: 'Ethiopia', p: 62.2, s: 6.4 }, { name: 'India', p: 43.5, s: 25.0 }, { name: 'China', p: 22.8, s: 31.4 },
  { name: 'Brazil', p: 8.2, s: 20.2 }, { name: 'Germany', p: 1.2, s: 26.4 }, { name: 'United States', p: 1.6, s: 19.3 },
].map(r => ({ ...r, t: +(100 - r.p - r.s).toFixed(1) }));
export const SECTOR_YEAR = 2023;
export const sectorU = c => runU(c);
// Weber's triangle, hypothetical: two inputs and a market, km apart; the cost to move one tonne one km is RATE dollars.
// INDUSTRY: the tonnes of each input per tonne of product, and the tonne of product carried to market.
export const WEBER = { A: [0, 0], B: [480, 0], C: [240, 380], RATE: 0.1 };
export const INDUSTRY = {
  copper: { name: "fundición de cobre", kind: 'bulk-reducing', A: "mina de mineral de cobre", B: "mina de carbón", wA: 4, wB: 1.5, wC: 1 },
  drinks: { name: "embotellado de refrescos", kind: 'bulk-gaining', A: "planta de jarabe", B: "fábrica de latas", wA: 0.15, wB: 0.25, wC: 1 },
};
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
// the least-cost point for weights w at the corners: if one weight is at least the sum of the other two the corner
// itself (Varignon's frame "pulls" it there); otherwise Weiszfeld's iteration, which converges to the weighted median
export function weberPoint(wA, wB, wC) {
  const P = [WEBER.A, WEBER.B, WEBER.C], w = [wA, wB, wC], S = wA + wB + wC;
  for (let i = 0; i < 3; i++) if (w[i] >= S - w[i]) return P[i].slice();
  let x = (wA * P[0][0] + wB * P[1][0] + wC * P[2][0]) / S, y = (wA * P[0][1] + wB * P[1][1] + wC * P[2][1]) / S;
  for (let k = 0; k < 400; k++) {
    let nx = 0, ny = 0, d = 0;
    for (let i = 0; i < 3; i++) { const r = Math.max(dist([x, y], P[i]), 1e-9); nx += w[i] * P[i][0] / r; ny += w[i] * P[i][1] / r; d += w[i] / r; }
    x = nx / d; y = ny / d;
  }
  return [x, y];
}
export const weberCost = (p, wA, wB, wC) => WEBER.RATE * (wA * dist(p, WEBER.A) + wB * dist(p, WEBER.B) + wC * dist(p, WEBER.C));
// the run: copper over 0–0.35, the weights morph to bottling over 0.35–0.5, bottling over 0.5–0.85, and back
export const weberMix = c => { const u = runU(c); return smooth(0.35, 0.5, u) * (1 - smooth(0.85, 1, u)); };
export const weberAt = c => {
  const m = weberMix(c), a = INDUSTRY.copper, b = INDUSTRY.drinks, L = (p, q) => p + (q - p) * m;
  const wA = L(a.wA, b.wA), wB = L(a.wB, b.wB), wC = L(a.wC, b.wC), p = weberPoint(wA, wB, wC);
  return { m, wA, wB, wC, p, cost: weberCost(p, wA, wB, wC), ind: m < 0.5 ? a : b };
};
export const dKm = dist;

// ---------- 7.3 measures of development: the HDI and its parts ----------
// UNDP HDR 2025, data for 2023: life expectancy (years), expected and mean years of schooling, GNI per person (2021 PPP
// $), HDI, inequality-adjusted HDI, and rank of 193.
export const HDI8 = [
  { name: 'Iceland', le: 82.691, eys: 18.851, mys: 13.909, gni: 69117, hdi: 0.972, ihdi: 0.923, rank: 1 },
  { name: 'United States', le: 79.304, eys: 15.923, mys: 13.910, gni: 73650, hdi: 0.938, ihdi: 0.832, rank: 17 },
  { name: 'China', le: 77.953, eys: 15.479, mys: 8.036, gni: 22029, hdi: 0.797, ihdi: 0.670, rank: 78 },
  { name: 'Brazil', le: 75.848, eys: 15.793, mys: 8.425, gni: 18011, hdi: 0.786, ihdi: 0.594, rank: 84 },
  { name: 'India', le: 72.003, eys: 12.955, mys: 6.880, gni: 9047, hdi: 0.685, ihdi: 0.475, rank: 130 },
  { name: 'Nigeria', le: 54.462, eys: 10.514, mys: 7.586, gni: 5569, hdi: 0.560, ihdi: 0.379, rank: 164 },
  { name: 'Ethiopia', le: 67.315, eys: 9.218, mys: 2.403, gni: 2796, hdi: 0.497, ihdi: 0.326, rank: 180 },
  { name: "Sudán del Sur", le: 57.617, eys: 5.635, mys: 5.730, gni: 688, hdi: 0.388, ihdi: 0.226, rank: 193 },
];
// the UNDP's goalposts (HDR technical notes): life 20–85 years; schooling 0–18 expected, 0–15 mean; income $100–75,000
export const GOAL = { le: [20, 85], eys: 18, mys: 15, gni: [100, 75000] };
export const healthIx = le => clamp01((le - GOAL.le[0]) / (GOAL.le[1] - GOAL.le[0]));
export const eduIx = (eys, mys) => (Math.min(eys / GOAL.eys, 1) + Math.min(mys / GOAL.mys, 1)) / 2;
export const incomeIx = gni => clamp01((Math.log(gni) - Math.log(GOAL.gni[0])) / (Math.log(GOAL.gni[1]) - Math.log(GOAL.gni[0])));
export const hdiOf = r => Math.cbrt(healthIx(r.le) * eduIx(r.eys, r.mys) * incomeIx(r.gni));
export const parts = r => [healthIx(r.le), eduIx(r.eys, r.mys), incomeIx(r.gni)];
// Gini coefficients, latest survey (World Bank PIP, via Our World in Data, 2026): [country, year, Gini]
export const GINI = [['South Africa', 2022, 0.541], ['Brazil', 2024, 0.503], ['United States', 2024, 0.418], ['China', 2022, 0.36], ['Germany', 2022, 0.337], ['Norway', 2023, 0.265]];
export const measureU = c => runU(c);

// ---------- 7.4 women and economic development ----------
// UNDP HDR 2025, data for 2023: labor force participation (% of people 15 and older), women and men; Gender Inequality
// Index (0 equal to 1 unequal) and its rank of 172; maternal deaths per 100,000 live births; births per 1,000 women aged
// 15–19; share of parliamentary seats held by women (%)
export const WOMEN = [
  { name: 'Iceland', f: 70.46, m: 79.31, gii: 0.024, rank: 7, mmr: 3, abr: 3.4, seats: 47.6 },
  { name: 'United States', f: 57.33, m: 68.12, gii: 0.169, rank: 45, mmr: 21, abr: 13.1, seats: 28.2 },
  { name: 'China', f: 54.6, m: 75.57, gii: 0.132, rank: 41, mmr: 23, abr: 5.2, seats: 26.5 },
  { name: 'Nigeria', f: 80.74, m: 84.45, gii: 0.677, rank: 171, mmr: 1047, abr: 86.4, seats: 3.6 },
  { name: 'India', f: 35.08, m: 76.41, gii: 0.403, rank: 102, mmr: 103, abr: 14.1, seats: 14.8 },
  { name: 'Egypt', f: 15.0, m: 69.2, gii: 0.398, rank: 101, mmr: 17, abr: 41.8, seats: 22.9 },
  { name: 'Yemen', f: 5.91, m: 65.7, gii: 0.838, rank: 172, mmr: 183, abr: 75.3, seats: 0.3 },
];
export const GII_BEST = { name: 'Denmark', gii: 0.003 };
// microlending: the Grameen Bank (Muhammad Yunus; a project from 1976, a bank from 1983; Nobel Peace Prize 2006)
export const GRAMEEN = { project: 1976, bank: 1983, nobel: 2006, at: [91.8, 22.4] };
export const LOANS = { n: 6, run: RUN, rounds: 3 };   // six borrowers; a loan goes out and is repaid three times a run
export const womenU = c => runU(c);

// ---------- 7.5 theories of development ----------
// Rostow's five stages (1960)
export const STAGES = [
  { key: 'trad', name: "Sociedad tradicional", what: "agricultura de subsistencia, poca tecnología, comercio limitado" },
  { key: 'pre', name: "Condiciones previas al despegue", what: "inversión en infraestructura, educación y banca; una élite que invierte" },
  { key: 'take', name: "Despegue", what: "unas pocas industrias crecen rápido; la inversión supera cerca del 10% del ingreso nacional" },
  { key: 'drive', name: "Marcha hacia la madurez", what: "la tecnología se extiende por la economía; la industria se diversifica" },
  { key: 'mass', name: "Era del alto consumo masivo", what: "bienes de consumo duraderos y servicios; el Estado de bienestar" },
];
export const climbStep = c => Math.min(Math.floor(arc(runU(c), 0.04, 0.82, 0.9) * STAGES.length), STAGES.length - 1);
export const climbAt = c => arc(runU(c), 0.04, 0.82, 0.9) * (STAGES.length - 1);
// Wallerstein's world-system: one common classification of today's states, for illustration (the theory names no
// official list, and scholars place several states differently)
export const CORE = ['USA', 'Canada', 'United Kingdom', 'Ireland', 'France', 'Germany', 'Netherlands', 'Belgium', 'Switzerland', 'Austria', 'Italy', 'Spain',
  'Portugal', 'Greece', 'Denmark', 'Norway', 'Sweden', 'Finland', 'Iceland', 'Japan', 'South Korea', 'Australia', 'New Zealand'];
export const SEMI = ['China', 'India', 'Brazil', 'Mexico', 'Russia', 'South Africa', 'Argentina', 'Chile', 'Turkey', 'Saudi Arabia', 'Iran', 'Indonesia',
  'Malaysia', 'Thailand', 'Poland', 'Hungary', 'Romania', 'Slovakia', 'Kazakhstan', 'Egypt', 'United Arab Emirates', 'Qatar', 'Taiwan'];
// flows between them (pts [lon, lat]): raw goods to the core, finished goods and capital back
export const FLOWS = [
  { key: 'cocoa', name: "granos de cacao", from: "Costa de Marfil", to: "los Países Bajos (Ámsterdam, el mayor puerto de cacao)", pts: [[-4.0, 5.3], [-18, 15], [-18, 35], [-8, 46], [4.9, 52.4]] },
  { key: 'coffee', name: 'coffee', from: 'Ethiopia', to: "Alemania (Hamburgo)", pts: [[38.7, 9.0], [43, 12.5], [38, 20], [32.5, 30], [20, 34], [5, 38], [-6, 36], [-10, 44], [-3, 50], [10.0, 53.6]] },
  { key: 'copper', name: 'copper', from: 'Zambia', to: "China, el mayor comprador (una semiperiferia que compra a la periferia)", pts: [[28.3, -15.4], [39.3, -6.8], [60, -2], [80, 4], [100, 4], [112, 14], [121.5, 31.2]] },
];
export const WALLERSTEIN = 1974;
export const theoryU = c => runU(c);

// ---------- 7.6 trade and the world economy ----------
// the blocs, cartel and institutions the page names (their own member lists, as of 2025; names as on the map)
export const BLOCS = [
  { key: 'eu', name: "Unión Europea", y: 1993, note: "27 miembros; mercado único desde 1993", members: ['Austria', 'Belgium', 'Bulgaria', 'Croatia', 'Cyprus', 'Czechia', 'Denmark', 'Estonia', 'Finland', 'France', 'Germany', 'Greece', 'Hungary', 'Ireland', 'Italy', 'Latvia', 'Lithuania', 'Luxembourg', "Malta", 'Netherlands', 'Poland', 'Portugal', 'Romania', 'Slovakia', 'Slovenia', 'Spain', 'Sweden'], at: [12, 50] },
  { key: 'usmca', name: "T-MEC (USMCA)", y: 2020, note: "Estados Unidos, México y Canadá; reemplazó al TLCAN (NAFTA, 1994) en 2020", members: ['USA', 'Mexico', 'Canada'], at: [-100, 42] },
  { key: 'mercosur', name: "Mercosur", y: 1991, note: "Argentina, Brasil, Paraguay, Uruguay y Bolivia desde 2024; Venezuela suspendida desde 2016", members: ['Argentina', 'Brazil', 'Paraguay', 'Uruguay', 'Bolivia'], at: [-58, -18] },
  { key: 'asean', name: "ASEAN", y: 1967, note: "11 miembros con Timor Oriental (2025)", members: ['Indonesia', 'Malaysia', 'Philippines', 'Thailand', 'Vietnam', 'Laos', 'Cambodia', 'Myanmar', 'Brunei', "Singapur", 'Timor-Leste'], at: [105, 12] },
  { key: 'opec', name: "OPEP (OPEC)", y: 1960, note: "un cártel de países exportadores de petróleo, no un bloque comercial; 12 miembros (Angola salió en 2024)", members: ['Algeria', 'Congo', "Guinea Ecuatorial", 'Gabon', 'Iran', 'Iraq', "Kuwait", 'Libya', 'Nigeria', 'Saudi Arabia', 'United Arab Emirates', 'Venezuela'], at: [45, 26] },
];
export const blocShown = c => Math.floor(runU(c) * BLOCS.length) % BLOCS.length;
export const blocU = c => frac(runU(c) * BLOCS.length);
export const INSTITUTIONS = [
  { key: 'imf', name: "FMI y Banco Mundial", y: 1944, where: "Washington, D. C.", at: [-77.0, 38.9], what: "planeado en Bretton Woods en 1944: préstamos para estabilizar las monedas y para construir" },
  { key: 'wto', name: "OMC", y: 1995, where: "Ginebra", at: [6.14, 46.2], what: "reemplazó al GATT (1947) en 1995: reglas para el comercio y un tribunal para las disputas" },
];
// comparative advantage: Ricardo's own example (On the Principles of Political Economy and Taxation, 1817): the hours
// of labor a year to make a given quantity of cloth and of wine
export const RICARDO = { england: { cloth: 100, wine: 120 }, portugal: { cloth: 90, wine: 80 } };
export const opp = (c, good) => { const r = RICARDO[c]; return good === 'cloth' ? r.cloth / r.wine : r.wine / r.cloth; };   // units of the other good given up

// ---------- 7.7 changes as a result of the world economy ----------
// share of employment in industry, %: ILO modelled estimates via the World Bank (SL.IND.EMPL.ZS), via Our World in
// Data. INDS (below): each country on the map at IND_YEARS. The two drawn on graph paper:
export const IND_YEARS = [1991, 2000, 2010, 2023];
export const indAt = (r, y) => at(IND_YEARS.map((yy, i) => [yy, r[i]]), y);
export const UKIND = [[1991, 30.8], [1995, 27.5], [2000, 25.3], [2005, 22.2], [2008, 21.4], [2009, 19.6], [2010, 19.2], [2015, 18.6], [2019, 18.2], [2020, 17.2], [2023, 15.9]];
export const CNIND = [[1991, 21.4], [1995, 23.0], [2000, 24.6], [2002, 21.4], [2005, 23.8], [2008, 27.2], [2010, 28.7], [2012, 30.3], [2015, 29.3], [2020, 31.1], [2023, 31.4]];
export const CHANGE = { from: 1991, to: 2023 };
export const changeYear = c => yearOf(c, CHANGE.from, CHANGE.to);
// export processing zones and outsourcing hubs (pts [lon, lat]; dates from their governments' and Britannica's histories;
// Bengaluru's and Manila's are the approximate start of the boom, not a founding date)
export const ZONES = [
  { key: 'juarez', name: "Ciudad Juárez", kind: 'maquiladoras', y: 1965, at: [-106.5, 31.7], what: "el Programa de Industrialización Fronteriza de México (1965): las fábricas arman piezas importadas para exportar, libres de aranceles" },
  { key: 'shenzhen', name: "Shenzhen", kind: 'special economic zone', y: 1980, at: [114.1, 22.5], what: "la primera zona económica especial de China (1980), un pueblo pesquero convertido en una ciudad de millones" },
  { key: 'chittagong', name: "Chittagong", kind: 'export processing zone', y: 1983, at: [91.8, 22.3], what: "la primera zona de procesamiento de exportaciones de Bangladés (1983); las prendas de vestir son la mayor parte de sus exportaciones" },
  { key: 'bengaluru', name: "Bangalore", kind: 'outsourced services', y: 1991, at: [77.6, 13.0], what: "software y trabajo administrativo para empresas del extranjero, tras las reformas de 1991 en la India" },
  { key: 'manila', name: "Manila", kind: 'call centers', y: 2000, at: [121.0, 14.6], what: "subcontratación de procesos de negocio: centros de llamadas que atienden en nombre de empresas estadounidenses" },
];
export const RANA = { y: 2013, dead: 1134 };   // the Rana Plaza garment factory collapse near Dhaka, 24 April 2013

// ---------- 7.8 sustainable development ----------
// the UN's Sustainable Development Goals, adopted 25 September 2015 for 2030
export const SDGS = ["Fin de la pobreza", "Hambre cero", "Salud y bienestar", "Educación de calidad", "Igualdad de género", "Agua limpia y saneamiento",
  "Energía asequible y no contaminante", "Trabajo decente y crecimiento económico", "Industria, innovación e infraestructura", "Reducción de las desigualdades",
  "Ciudades y comunidades sostenibles", "Producción y consumo responsables", "Acción por el clima", "Vida submarina", "Vida de ecosistemas terrestres",
  "Paz, justicia e instituciones sólidas", "Alianzas para lograr los objetivos"];
export const SDG = { adopted: 2015, target: 2030, mdg: 2000 };
// share of the world's people in extreme poverty (below $3 a day, 2021 prices): World Bank PIP, via Our World in Data
export const POVERTY = [[1990, 43.4], [1995, 39.4], [2000, 36.2], [2005, 28.3], [2010, 21.0], [2015, 13.4], [2019, 10.8], [2020, 11.4], [2022, 10.9], [2024, 10.1]];
export const POV_GOAL = 3;   // the World Bank's goal for 2030: below 3% of the world
export const sdgYear = c => yearOf(c, 1990, 2024);
export const sdgLit = c => Math.floor(runU(c) * SDGS.length) % SDGS.length;

export { f3 };

// UNDP HDR 2025: HDI at HDI_YEARS (1990, 2000, 2010, 2023), by Natural Earth name
export const HDIS = {"Canada":[0.865,0.894,0.918,0.939],"Norway":[0.856,0.924,0.947,0.97],"Russia":[0.762,0.75,0.808,0.832],"USA":[0.878,0.895,0.919,0.938],"Finland":[0.823,0.898,0.92,0.948],"Sweden":[0.818,0.912,0.918,0.959],"Iceland":[0.841,0.902,0.935,0.972],"Estonia":[0.738,0.793,0.868,0.905],"United Kingdom":[0.812,0.87,0.921,0.946],"Denmark":[0.844,0.896,0.92,0.962],"Latvia":[0.736,0.764,0.833,0.889],"Lithuania":[0.745,0.778,0.854,0.895],"Belarus":[null,0.724,0.803,0.824],"Kazakhstan":[0.689,0.692,0.781,0.837],"Ireland":[0.776,0.869,0.915,0.949],"Netherlands":[0.855,0.9,0.925,0.955],"Germany":[0.834,0.897,0.936,0.959],"Poland":[0.722,0.801,0.852,0.906],"China":[0.491,0.598,0.71,0.797],"Belgium":[0.824,0.894,0.921,0.951],"Ukraine":[0.75,0.716,0.782,0.779],"Mongolia":[0.593,0.611,0.714,0.747],"France":[0.798,0.852,0.888,0.92],"Austria":[0.832,0.879,0.912,0.93],"Slovakia":[0.698,0.774,0.851,0.88],"Switzerland":[0.858,0.892,0.945,0.97],"Italy":[0.787,0.849,0.887,0.915],"Hungary":[0.73,0.781,0.838,0.87],"Romania":[0.719,0.73,0.822,0.845],"Croatia":[null,0.769,0.831,0.889],"Bosnia and Herz.":[null,0.674,0.725,0.804],"Serbia":[null,0.701,0.775,0.833],"Uzbekistan":[null,0.603,0.681,0.74],"Japan":[0.853,0.889,0.907,0.925],"Spain":[0.766,0.833,0.875,0.918],"Montenegro":[null,null,0.815,0.862],"Bulgaria":[0.706,0.733,0.799,0.845],"Georgia":[null,0.705,0.77,0.844],"Kyrgyzstan":[0.649,0.627,0.668,0.72],"Portugal":[0.707,0.797,0.836,0.89],"Albania":[0.654,0.682,0.769,0.81],"Greece":[0.77,0.828,0.876,0.908],"Turkey":[0.598,0.669,0.75,0.853],"Armenia":[0.663,0.667,0.747,0.811],"Azerbaijan":[null,0.652,0.744,0.789],"Turkmenistan":[null,null,0.7,0.764],"Iran":[0.626,0.71,0.778,0.799],"Tajikistan":[null,0.554,0.639,0.691],"Algeria":[0.595,0.651,0.718,0.763],"Tunisia":[0.569,0.654,0.717,0.746],"Syria":[0.572,0.594,0.669,0.564],"Iraq":[0.531,0.592,0.65,0.695],"Afghanistan":[0.285,0.351,0.465,0.496],"Pakistan":[0.396,0.436,0.5,0.544],"South Korea":[0.738,0.83,0.894,0.937],"Morocco":[0.451,0.528,0.607,0.71],"India":[0.446,0.501,0.59,0.685],"Mexico":[0.668,0.712,0.751,0.789],"Libya":[0.69,0.727,0.755,0.721],"Jordan":[0.619,0.672,0.732,0.754],"Egypt":[0.572,0.639,0.677,0.754],"Saudi Arabia":[0.67,0.737,0.801,0.9],"Nepal":[0.404,0.471,0.551,0.622],"Myanmar":[0.347,0.415,0.515,0.609],"Mauritania":[0.396,0.468,0.525,0.563],"Qatar":[0.767,0.795,0.834,0.886],"Bangladesh":[0.397,0.477,0.561,0.685],"Mali":[0.24,0.32,0.41,0.419],"United Arab Emirates":[0.713,0.79,0.835,0.94],"Cuba":[0.687,0.697,0.783,0.762],"Niger":[0.215,0.266,0.339,0.419],"Chad":[null,0.303,0.375,0.416],"Sudan":[null,null,0.479,0.511],"Oman":[null,0.707,0.804,0.858],"Vietnam":[0.499,0.604,0.686,0.766],"Thailand":[0.584,0.657,0.742,0.798],"Laos":[0.409,0.473,0.556,0.617],"Guatemala":[0.499,0.563,0.623,0.662],"Yemen":[0.359,0.439,0.502,0.47],"Honduras":[0.516,0.558,0.596,0.645],"Senegal":[0.377,0.398,0.477,0.53],"Eritrea":[null,null,0.465,0.503],"Philippines":[0.593,0.632,0.669,0.72],"El Salvador":[0.523,0.607,0.66,0.678],"Nicaragua":[0.515,0.593,0.651,0.706],"Gambia":[0.331,0.403,0.463,0.524],"Burkina Faso":[null,null,0.377,0.459],"Nigeria":[0.379,0.435,0.502,0.56],"Ethiopia":[null,0.293,0.415,0.497],"Cambodia":[0.387,0.438,0.543,0.606],"Venezuela":[0.658,0.703,0.764,0.709],"Guinea":[0.282,0.359,0.43,0.5],"Benin":[0.351,0.415,0.485,0.515],"Djibouti":[null,0.337,0.421,0.513],"Costa Rica":[0.677,0.72,0.776,0.833],"Panama":[0.672,0.718,0.775,0.839],"Colombia":[0.623,0.679,0.741,0.788],"Sierra Leone":[0.313,0.318,0.41,0.467],"Côte d'Ivoire":[0.389,0.419,0.465,0.582],"Ghana":[0.432,0.487,0.558,0.628],"Togo":[0.412,0.448,0.483,0.571],"Cameroon":[0.448,0.439,0.529,0.588],"Central African Rep.":[0.342,0.333,0.358,0.414],"S. Sudan":[null,null,0.42,0.388],"Somaliland":[null,null,null,0.404],"Sri Lanka":[0.638,0.702,0.748,0.776],"Guyana":[0.494,0.567,0.647,0.776],"Liberia":[null,0.443,0.467,0.51],"Suriname":[null,null,0.707,0.722],"Kenya":[0.485,0.5,0.552,0.628],"Somalia":[null,null,null,0.404],"Indonesia":[0.531,0.6,0.67,0.728],"Malaysia":[0.653,0.733,0.779,0.819],"Brazil":[0.641,0.69,0.748,0.786],"Congo":[0.573,0.545,0.609,0.649],"Dem. Rep. Congo":[0.388,0.391,0.44,0.522],"Uganda":[0.342,0.407,0.514,0.582],"Ecuador":[0.646,0.683,0.737,0.777],"Gabon":[0.621,0.652,0.684,0.733],"Peru":[0.625,0.682,0.731,0.794],"Burundi":[0.294,0.308,0.416,0.439],"Tanzania":[0.381,0.414,0.513,0.555],"Papua New Guinea":[0.403,0.456,0.503,0.576],"Angola":[null,0.391,0.528,0.616],"Solomon Is.":[null,0.547,0.564,0.584],"Zambia":[0.422,0.429,0.533,0.595],"Bolivia":[0.552,0.63,0.677,0.733],"Mozambique":[0.246,0.311,0.419,0.493],"Australia":[0.867,0.897,0.929,0.958],"Malawi":[0.306,0.394,0.475,0.517],"Madagascar":[null,0.443,0.493,0.487],"Namibia":[0.597,0.561,0.591,0.665],"Zimbabwe":[0.5,0.458,0.512,0.598],"Paraguay":[0.607,0.664,0.709,0.756],"Botswana":[0.59,0.594,0.652,0.731],"Chile":[0.718,0.771,0.823,0.878],"Argentina":[0.733,0.789,0.844,0.865],"South Africa":[0.633,0.618,0.669,0.741],"eSwatini":[0.57,0.493,0.534,0.695],"Lesotho":[0.483,0.462,0.478,0.55],"Uruguay":[0.713,0.764,0.796,0.862],"New Zealand":[0.811,0.896,0.926,0.938]};
// ILO modelled estimates via the World Bank: industry, % of employment, at IND_YEARS (1991, 2000, 2010, 2023)
export const INDS = {"Canada":[23.8,23.3,20.3,19.2],"Norway":[23.5,21.8,20.2,18.7],"Russia":[40.1,29.3,27.5,25.9],"USA":[24.4,22.7,19.5,19.3],"Finland":[28.8,28.0,24.0,21.4],"Sweden":[27.3,24.4,19.9,17.3],"Iceland":[25.9,22.1,18.4,18.2],"Estonia":[36.2,35.0,30.3,27.4],"United Kingdom":[30.8,25.3,19.2,15.9],"Denmark":[26.8,25.3,19.9,19.3],"Latvia":[30.6,26.8,23.1,23.3],"Lithuania":[31.4,26.8,24.6,25.8],"Belarus":[38.8,34.4,33.9,31.0],"Kazakhstan":[18.3,16.1,18.7,19.8],"Ireland":[27.5,28.5,18.1,17.3],"Netherlands":[24.8,21.6,17.7,14.3],"Germany":[38.4,33.5,28.8,26.4],"Poland":[32.6,30.7,30.2,29.5],"China":[21.4,24.6,28.7,31.4],"Belgium":[30.3,25.8,23.4,20.1],"Mongolia":[17.1,13.7,15.6,22.6],"France":[28.4,26.4,22.3,19.2],"Austria":[33.4,29.2,24.7,25.7],"Slovakia":[42.3,37.6,37.1,34.7],"Switzerland":[27.5,24.7,22.1,19.9],"Italy":[34.8,31.8,28.6,26.6],"Hungary":[36.1,34.0,30.7,31.0],"Romania":[39.1,30.9,32.3,33.2],"Croatia":[30.4,29.2,27.5,27.4],"Bosnia and Herz.":[30.2,30.5,30.9,30.6],"Serbia":[22.0,21.4,23.9,27.6],"Uzbekistan":[19.4,18.8,22.8,24.1],"Japan":[33.3,30.4,25.5,23.7],"Spain":[32.0,30.8,23.2,20.0],"Montenegro":[24.3,24.1,18.5,18.4],"Bulgaria":[45.1,32.8,33.4,29.6],"Georgia":[12.3,10.2,10.1,16.1],"Kyrgyzstan":[33.3,14.8,24.6,26.0],"Portugal":[34.6,35.7,27.9,25.5],"Albania":[18.2,16.2,19.1,21.6],"Greece":[26.0,23.3,19.7,16.0],"Turkey":[22.8,26.3,28.7,27.6],"Armenia":[16.3,14.7,16.7,20.5],"Azerbaijan":[16.8,10.9,13.7,15.4],"Turkmenistan":[27.1,25.1,27.1,29.1],"North Korea":[30.9,26.2,25.3,22.7],"Iran":[37.5,36.9,36.6,35.0],"Tajikistan":[22.3,15.8,15.7,16.8],"Algeria":[23.5,24.7,30.4,32.0],"Tunisia":[30.3,31.6,33.3,33.3],"Syria":[25.0,26.1,32.5,25.8],"Iraq":[23.5,26.1,24.3,26.6],"Afghanistan":[12.6,12.9,17.0,19.2],"Pakistan":[24.0,21.9,22.6,25.2],"South Korea":[37.2,29.1,25.8,24.0],"Morocco":[20.8,20.6,21.6,23.3],"India":[14.6,16.3,22.4,25.0],"Mexico":[22.1,25.3,22.8,25.0],"Libya":[24.5,22.4,22.3,18.3],"Jordan":[21.6,20.9,24.0,16.4],"Egypt":[21.9,21.9,25.7,29.2],"Saudi Arabia":[25.5,25.4,25.9,23.1],"Nepal":[24.9,26.0,27.9,30.8],"Myanmar":[8.0,13.6,19.2,18.7],"Mauritania":[13.9,12.5,13.4,14.8],"Qatar":[30.5,36.9,56.4,39.0],"Bangladesh":[17.2,13.1,19.7,17.6],"Mali":[19.6,18.6,8.1,8.6],"United Arab Emirates":[43.0,42.8,31.8,30.8],"Cuba":[23.9,20.4,17.1,17.1],"Niger":[7.9,7.4,7.1,9.2],"Chad":[2.1,3.0,6.0,8.6],"Oman":[7.4,11.2,36.9,39.7],"Vietnam":[7.3,12.1,21.7,33.5],"Thailand":[15.1,18.5,20.6,21.9],"Laos":[1.9,3.0,5.4,7.2],"Guatemala":[22.2,21.0,22.4,22.5],"Yemen":[9.6,10.1,16.0,11.6],"Honduras":[24.4,25.6,21.3,21.8],"Senegal":[13.1,13.1,15.8,22.3],"Eritrea":[12.7,12.8,13.0,12.6],"Philippines":[16.6,16.9,16.4,18.9],"El Salvador":[24.8,25.1,21.3,23.3],"Nicaragua":[17.6,17.1,17.3,16.9],"Gambia":[16.2,16.1,16.0,18.6],"Burkina Faso":[6.2,7.8,12.1,16.6],"Nigeria":[10.1,9.4,11.7,16.8],"Ethiopia":[6.7,6.6,7.9,6.4],"Cambodia":[7.4,8.5,16.0,27.6],"Venezuela":[26.3,23.0,22.0,17.3],"Guinea":[5.2,5.3,10.1,14.0],"Benin":[20.9,20.4,18.8,18.3],"Djibouti":[5.5,4.3,4.7,6.3],"Costa Rica":[26.6,22.2,18.7,20.2],"Panama":[13.8,16.4,17.5,17.5],"Colombia":[24.0,19.7,20.3,20.0],"Sierra Leone":[8.1,6.8,5.1,11.2],"Côte d'Ivoire":[14.0,13.5,12.2,13.8],"Ghana":[9.0,13.2,15.2,17.6],"Togo":[7.4,8.3,18.0,18.2],"Cameroon":[14.5,13.2,12.1,14.6],"Central African Rep.":[17.7,16.5,15.5,13.5],"S. Sudan":[1.7,1.9,2.1,1.7],"Somaliland":[19.3,18.9,18.0,17.7],"Sri Lanka":[22.6,19.7,24.2,26.3],"Guyana":[19.5,23.0,25.1,28.3],"Liberia":[7.9,7.6,8.3,8.2],"Suriname":[19.0,16.3,25.1,26.1],"Kenya":[10.9,9.6,9.6,12.2],"Somalia":[19.3,18.9,18.0,17.7],"Indonesia":[14.4,16.3,18.3,22.0],"Malaysia":[32.8,33.4,27.6,26.0],"Brazil":[25.0,23.5,24.2,20.2],"Congo":[25.6,24.1,24.1,19.6],"Dem. Rep. Congo":[9.1,8.3,8.3,8.0],"Uganda":[19.3,18.5,12.8,7.2],"Ecuador":[20.8,19.1,16.6,17.5],"Gabon":[9.5,10.7,12.8,18.3],"Peru":[16.2,16.0,17.0,16.4],"Burundi":[2.3,2.3,3.0,3.1],"Tanzania":[7.7,7.4,7.5,8.0],"Papua New Guinea":[8.4,7.9,7.5,7.5],"Angola":[7.5,8.2,7.0,7.1],"Solomon Is.":[19.6,15.3,10.7,7.8],"Zambia":[7.3,4.9,7.4,9.9],"Bolivia":[23.6,22.0,21.8,20.1],"Mozambique":[2.8,3.1,5.2,6.4],"Australia":[23.9,22.1,21.7,19.7],"Malawi":[7.9,7.5,7.4,7.3],"Madagascar":[9.0,8.1,6.0,9.8],"Namibia":[16.2,13.1,13.6,16.4],"Zimbabwe":[14.2,13.6,13.1,11.4],"Paraguay":[19.3,16.0,19.2,18.0],"Botswana":[21.3,18.6,15.8,15.8],"Chile":[26.8,23.2,22.7,22.1],"Argentina":[27.4,20.9,21.6,21.4],"South Africa":[24.6,24.5,24.8,20.6],"eSwatini":[25.8,25.5,25.5,26.1],"Lesotho":[13.8,18.4,27.8,33.0],"Uruguay":[24.7,22.1,19.7,18.8],"New Zealand":[23.8,23.3,21.0,20.5]};
