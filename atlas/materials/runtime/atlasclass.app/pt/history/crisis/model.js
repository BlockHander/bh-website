// Conflict, crisis and reaction, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout; where historians' estimates differ (the estates' shares, the Terror's victims, the Grande Armée) the pages
// say "about" and name the estimate. Historical states are drawn on today's countries (europe/world hex maps), split
// by [lon, lat] rules: a schematic of who held what when, not a survey of borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const lerpTable = (xs, ys, x) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };
// a date as a decimal year (1 January = .0)
export const D = (y, m = 1, d = 1) => y + (m - 1) / 12 + (d - 1) / 365;
const last = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the map rules: which old state a tile of today's Europe belonged to ----------
// the Rhine's longitude by latitude, Basel to the Dutch border: west of it is the "left bank"
export const rhine = lat => lerpTable([47.6, 49.0, 49.5, 50.0, 50.36, 50.94, 51.23, 51.85], [7.6, 8.2, 8.45, 8.27, 7.6, 6.96, 6.77, 6.1], lat);
export function region(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'France') return (lon > 5.8 && lat > 45.05 && lat < 46.5) || (lon > 6.85 && lat < 44.4) ? 'savoy' : 'france';
  if (c === 'Belgium') return 'belgium';
  if (c === 'Netherlands') return 'holland';
  if (c === 'Switzerland') return 'swiss';
  if (c === 'Germany') {
    if (lat > 49.0 && lon < rhine(lat)) return 'leftbank';
    if (lat > 53.75 && lon < 11.2) return 'holstein';
    if (lat > 53.9 && lon > 12.4 && lon < 14.5) return 'swpom';
    if (lat > 52.6 && lon < 11.0) return 'hanse';
    if (lon > 11.6 && lat > 51.6) return 'prussia';
    if (lat > 50.15 && lat < 51.6 && lon > 11.8) return 'saxony';
    if (lat < 50.4) return 'south';
    return 'westphalia';
  }
  if (c === 'Poland') {
    if (lat > 53.25 || (lon < 18.6 && lat < 51.35)) return 'prussia';
    if (lat < 50.3 && lon > 19.0) return 'galicia';
    if (lat < 51.3 && lon > 19.3) return 'wgalicia';
    return lon < 18.6 ? 'posen' : 'warsaw';
  }
  if (c === 'Russia' && lon < 23 && lat < 56) return 'prussia';
  if (c === 'Austria') return lon < 12.9 ? 'tyrol' : lat < 47.0 ? 'illyria' : 'austria';
  if (c === 'Slovenia') return 'illyria';
  if (c === 'Croatia') return lat < 44.6 ? 'dalmatia' : lon < 15.8 ? 'illyria' : 'austria';
  if (["Tchéquia", "Eslováquia", "Hungria"].includes(c)) return 'austria';
  if (c === 'Ukraine' && lon < 26.4 && lat > 47.8) return 'austria';
  if (c === 'Romania' && lat > 45.6 && lon < 26) return 'austria';
  if (c === 'Serbia' && lat > 44.85) return 'austria';
  if (c === 'Italy') {
    if (lat < 38.35 && lon > 12) return 'sicily';
    if (lon < 9.9 && lat < 41.4) return 'sardinia';
    if (lat < 44.45 && lat > 43.7 && lon > 7.5 && lon < 10.0) return 'liguria';
    if (lon < 8.7 && lat >= 44.0) return 'piedmont';
    if (lat > 44.75 && lon > 10.9) return 'venetia';
    if (lat > 44.45 || (lat > 43.9 && lon > 11.3)) return 'cisalpine';
    if (lat > 42.3 && lon < 11.9) return 'tuscany';
    if (lat > 42.75 && lon > 12.6) return 'marches';
    if (lat > 41.25 && lon < 13.5) return 'rome';
    return 'naples';
  }
  if (c === 'Spain') return lon > 0.3 && lat > 40.6 ? 'catalonia' : 'spain';
  if (c === 'Portugal') return 'portugal';
  if (c === 'Denmark' || c === 'Norway') return c === 'Norway' ? 'norway' : 'denmark';
  if (['United Kingdom', "Irlanda"].includes(c)) return 'britain';
  if (['Russia', "Bielorrússia", "Lituânia", "Letônia", "Estônia", "Moldávia"].includes(c) || c === 'Ukraine') return 'russia';
  if (c === 'Finland') return 'finland';
  if (c === 'Sweden') return 'sweden';
  return null;
}

// ---------- the cover and 5.6: France's Europe, 1789 → 1815, year by year ----------
// kind: emp France and the lands annexed to it (ruled from Paris), sat the dependent states (sister republics, kingdoms
// under Napoleon's family, the Confederation of the Rhine, the Duchy of Warsaw), ally states bound to France by defeat
// or treaty. Each region's course: [year from, kind] (null: not under France)
export const HOLD = {
  france: [[1789, 'emp']],
  savoy: [[D(1792, 11, 27), 'emp'], [D(1814, 5, 30), null]],
  belgium: [[D(1795, 10, 1), 'emp'], [D(1814, 2, 1), null]],
  leftbank: [[D(1797, 10, 17), 'emp'], [D(1814, 1, 15), null]],
  holland: [[D(1795, 1, 19), 'sat'], [D(1810, 7, 9), 'emp'], [D(1813, 11, 20), null]],
  swiss: [[D(1798, 4, 12), 'sat'], [D(1813, 12, 20), null]],
  piedmont: [[D(1798, 12, 9), 'sat'], [D(1799, 5, 26), null], [D(1800, 6, 14), 'sat'], [D(1802, 9, 11), 'emp'], [D(1814, 4, 20), null]],
  liguria: [[D(1797, 6, 14), 'sat'], [D(1805, 6, 4), 'emp'], [D(1814, 4, 20), null]],
  cisalpine: [[D(1797, 6, 29), 'sat'], [D(1799, 4, 28), null], [D(1800, 6, 14), 'sat'], [D(1814, 4, 20), null]],
  venetia: [[D(1805, 12, 26), 'sat'], [D(1814, 4, 20), null]],
  tuscany: [[D(1801, 3, 21), 'sat'], [D(1807, 12, 10), 'emp'], [D(1814, 4, 20), null]],
  marches: [[D(1808, 4, 2), 'sat'], [D(1814, 4, 20), null]],
  rome: [[D(1798, 2, 15), 'sat'], [D(1799, 9, 30), null], [D(1809, 5, 17), 'emp'], [D(1814, 4, 20), null]],
  naples: [[D(1799, 1, 23), 'sat'], [D(1799, 6, 13), null], [D(1806, 2, 15), 'sat'], [D(1815, 5, 20), null]],
  spain: [[D(1808, 6, 6), 'sat'], [D(1813, 6, 21), null]],
  catalonia: [[D(1808, 6, 6), 'sat'], [D(1812, 1, 26), 'emp'], [D(1814, 4, 20), null]],
  portugal: [[D(1807, 11, 30), 'sat'], [D(1808, 8, 30), null]],
  south: [[D(1805, 10, 1), 'ally'], [D(1806, 7, 12), 'sat'], [D(1813, 10, 19), null]],
  tyrol: [[D(1805, 12, 26), 'sat'], [D(1813, 10, 19), null]],
  westphalia: [[D(1806, 10, 27), 'sat'], [D(1813, 10, 19), null]],
  hanse: [[D(1806, 11, 19), 'sat'], [D(1810, 12, 13), 'emp'], [D(1814, 5, 30), null]],
  saxony: [[D(1806, 12, 11), 'sat'], [D(1813, 10, 19), null]],
  prussia: [[D(1807, 7, 9), 'ally'], [D(1813, 2, 28), null]],
  posen: [[D(1807, 7, 9), 'sat'], [D(1813, 2, 1), null]],
  warsaw: [[D(1807, 7, 9), 'sat'], [D(1813, 2, 1), null]],
  wgalicia: [[D(1809, 10, 14), 'sat'], [D(1813, 2, 1), null]],
  austria: [[D(1810, 3, 11), 'ally'], [D(1813, 8, 12), null]],
  illyria: [[D(1809, 10, 14), 'emp'], [D(1813, 10, 1), null]],
  dalmatia: [[D(1805, 12, 26), 'sat'], [D(1809, 10, 14), 'emp'], [D(1813, 12, 1), null]],
  denmark: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
  norway: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
  holstein: [[D(1807, 10, 31), 'ally'], [D(1814, 1, 14), null]],
};
export const holdAt = (key, y) => { const s = HOLD[key]; if (!s) return null; let k = null; for (const [a, v] of s) if (a <= y) k = v; return k; };
// the empire's clock: the years run fast to 1811, slow through 1812 (the march on Moscow), then on to Waterloo
const EMP_U = [0.04, 0.3, 0.42, 0.62, 0.8], EMP_Y = [1789, 1806, D(1812, 6, 1), D(1813, 1, 1), D(1815, 7, 1)];
export const EMP = { y0: 1789, y1: EMP_Y[4] };
export const empYear = c => { const u = frac(c / RUN); return u < 0.9 ? lerpTable(EMP_U, EMP_Y, u) : EMP.y1 + (EMP.y0 - EMP.y1) * smooth(0.9, 1, u); };
export const EMP_EVENTS = [
  { y: D(1789, 7, 14), text: "A Bastilha cai; revolução na França" },
  { y: D(1792, 4, 20), text: "A França declara guerra à Áustria" },
  { y: D(1792, 9, 21), text: "a monarquia é abolida: a França se torna república" },
  { y: D(1795, 1, 19), text: "a República Batava, a primeira república-irmã" },
  { y: D(1797, 10, 17), text: "Tratado de Campoformio: a Áustria cede a Bélgica" },
  { y: D(1799, 11, 9), text: "Brumário: Napoleão toma o poder como Primeiro Cônsul" },
  { y: D(1801, 7, 15), text: "a Concordata com o papa Pio VII" },
  { y: D(1804, 3, 21), text: "o Código Civil é promulgado" },
  { y: D(1804, 12, 2), text: "Napoleão se coroa imperador" },
  { y: D(1805, 10, 21), text: "Trafalgar: a Grã-Bretanha mantém o domínio do mar" },
  { y: D(1805, 12, 2), text: "Austerlitz: Áustria e Rússia derrotadas" },
  { y: D(1806, 7, 12), text: "a Confederação do Reno; o Sacro Império Romano termina (agosto)" },
  { y: D(1806, 11, 21), text: "o Decreto de Berlim: o Bloqueio Continental" },
  { y: D(1807, 7, 7), text: "Tratados de Tilsit com a Rússia e a Prússia" },
  { y: D(1808, 5, 2), text: "Madri se levanta; guerra na Espanha" },
  { y: D(1809, 7, 6), text: "Wagram: a Áustria é derrotada de novo" },
  { y: D(1810, 7, 9), text: "A Holanda é anexada: o império perto de seu apogeu" },
  { y: D(1812, 6, 24), text: "a Grande Armée atravessa o Niemen e entra na Rússia" },
  { y: D(1812, 9, 14), text: "Napoleão entra em Moscou" },
  { y: D(1812, 10, 19), text: "começa a retirada de Moscou" },
  { y: D(1812, 11, 26), text: "a travessia do Berezina" },
  { y: D(1813, 10, 16), text: "Leipzig, a Batalha das Nações" },
  { y: D(1814, 4, 6), text: "Napoleão abdica; exílio em Elba" },
  { y: D(1815, 3, 1), text: "Napoleão volta: os Cem Dias" },
  { y: D(1815, 6, 18), text: "Waterloo" },
];
export const empEvent = y => last(EMP_EVENTS, y);
// the battles, each pin rising in its year: red a French victory, blue a French defeat (or a rising against France)
export const BATTLES = [
  { key: 'marengo', name: "Marengo", y: D(1800, 6, 14), lon: 8.75, lat: 44.9, win: 1, text: "A Áustria é derrotada na Itália" },
  { key: 'trafalgar', name: "Trafalgar", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 0, text: "Nelson destrói as frotas francesa e espanhola" },
  { key: 'austerlitz', name: "Austerlitz", y: D(1805, 12, 2), lon: 16.76, lat: 49.13, win: 1, text: "Áustria e Rússia derrotadas" },
  { key: 'jena', name: "Jena", y: D(1806, 10, 14), lon: 11.59, lat: 50.93, win: 1, text: "A Prússia é esmagada" },
  { key: 'friedland', name: "Friedland", y: D(1807, 6, 14), lon: 21.0, lat: 54.45, win: 1, text: "A Rússia é derrotada; paz em Tilsit" },
  { key: 'madrid', name: "Madri", y: D(1808, 5, 2), lon: -3.7, lat: 40.42, win: 0, text: "a revolta do Dois de Maio; guerra de guerrilha" },
  { key: 'wagram', name: "Wagram", y: D(1809, 7, 6), lon: 16.56, lat: 48.3, win: 1, text: "A Áustria é derrotada de novo" },
  { key: 'borodino', name: "Borodino", y: D(1812, 9, 7), lon: 35.82, lat: 55.52, win: 1, text: "uma vitória custosa no caminho de Moscou" },
  { key: 'leipzig', name: "Leipzig", y: D(1813, 10, 16), lon: 12.37, lat: 51.34, win: 0, text: "a Batalha das Nações" },
  { key: 'waterloo', name: "Waterloo", y: D(1815, 6, 18), lon: 4.41, lat: 50.68, win: 0, text: "Wellington e Blücher encerram os Cem Dias" },
];
// the march on Moscow and back, 1812, with the Grande Armée's strength as Charles Minard drew it (1869): about 422,000
// crossed the Niemen, about 100,000 reached Moscow, about 10,000 recrossed it
export const MARCH = { pts: [[23.9, 54.9], [25.3, 54.7], [28.0, 55.0], [30.2, 55.2], [32.05, 54.78], [35.8, 55.5], [37.6, 55.75]],
  go: [D(1812, 6, 24), D(1812, 9, 14)], back: [D(1812, 10, 19), D(1812, 12, 14)], out: 422000, moscow: 100000, home: 10000 };
// how far along the road the army is (0 the Niemen, 1 Moscow), and how many are left
export const marchU = y => y < MARCH.back[0] ? smooth(MARCH.go[0], MARCH.go[1], y) : 1 - smooth(MARCH.back[0], MARCH.back[1], y);
export const marchMen = y => y < MARCH.go[0] ? MARCH.out : y < MARCH.back[0] ? MARCH.out + (MARCH.moscow - MARCH.out) * smooth(MARCH.go[0], MARCH.go[1], y) : MARCH.moscow + (MARCH.home - MARCH.moscow) * smooth(MARCH.back[0], MARCH.back[1], y);
export const marchOn = y => y >= MARCH.go[0] - 0.02 && y <= MARCH.back[1] + 0.04;
export const CAPITALS = { paris: [2.35, 48.86], moscow: [37.6, 55.75], elba: [10.3, 42.78] };

// ---------- 5.1 the society of orders: France's three estates on the eve of 1789 (estimates; historians' figures vary) ----------
export const FRANCE_POP = 28;   // million, about, 1789
export const ESTATES = [
  { key: 'clergy', name: "Primeiro Estado", who: "o clero", pop: 0.5, land: 10, deputies: 300, pal: 'blue' },
  { key: 'nobles', name: "Segundo Estado", who: "a nobreza", pop: 1.5, land: 25, deputies: 300, pal: 'dark' },
  { key: 'third', name: "Terceiro Estado", who: "todos os demais: camponeses, trabalhadores, a burguesia", pop: 98, land: 65, deputies: 600, pal: 'red' },
];
export const EG = { opened: D(1789, 5, 5), doubled: D(1788, 12, 27), assembly: D(1789, 6, 17), oath: D(1789, 6, 20), perPawn: 50, peoplePawns: 200 };
// the estates' run: the people (0–.2), the land they own (.2–.35), their deputies seated (.35–.5), the vote by order
// (.5–.65), the Third Estate walking out to form the National Assembly (.65–.8); hold; then all back (.9–1)
export const ESTU = { people: [0.03, 0.2], land: [0.2, 0.35], seat: [0.35, 0.5], order: [0.5, 0.62], assembly: [0.65, 0.8] };
export const estPhase = c => { const u = frac(c / RUN); return u < ESTU.land[0] ? 'people' : u < ESTU.seat[0] ? 'land' : u < ESTU.order[0] ? 'seat' : u < ESTU.assembly[0] ? 'order' : u < 0.9 ? 'assembly' : 'back'; };
export const estBack = c => 1 - smooth(0.9, 0.99, frac(c / RUN));
export const CRISIS = { debtShare: "cerca de metade", americanWar: "mais de um bilhão de libras", notables: 1787, breadPeak: D(1789, 7, 14) };

// ---------- 5.2 and 5.3: the world of the sea powers, 1650 → 1815 ----------
// kind: brit Britain (red), fr France (blue), dutch the Dutch Republic (dark). Each region's course: [year, kind]
export const OVERSEAS = [
  { key: 'thirteen', name: "As treze colônias", where: t => ['NH', 'MA', 'ME', 'RI', 'CT', 'PA', 'DE', 'MD', 'VA', 'VT'].includes(t.state), steps: [[1650, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'newneth', name: "Nova Holanda, depois Nova York", where: t => ['NY', 'NJ'].includes(t.state), steps: [[1650, 'dutch'], [D(1664, 9, 8), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'carolina', name: "As Carolinas e a Geórgia", where: t => ['NC', 'SC', 'GA'].includes(t.state), steps: [[1663, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'ohio', name: "A região de Ohio e os Grandes Lagos", where: t => ['OH', 'IN', 'IL', 'MI', 'WI', 'KY', 'TN', 'WV', 'AL', 'MS'].includes(t.state), steps: [[1682, 'fr'], [D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'louisiana', name: "Louisiana", where: t => ['LA', 'AR', 'MO', 'IA', 'MN', 'KS', 'NE', 'OK', 'SD', 'ND', 'MT', 'WY', 'CO'].includes(t.state), steps: [[1682, 'fr'], [D(1762, 11, 3), null], [D(1800, 10, 1), 'fr'], [D(1803, 4, 30), null]] },
  { key: 'florida', name: "Flórida", where: t => t.state === 'FL', steps: [[D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'quebec', name: "Canadá (Nova França)", where: t => t.country === 'Canada' && t.lat < 52 && t.lon > -82 && t.lon < -62, steps: [[1650, 'fr'], [D(1763, 2, 10), 'brit']] },
  { key: 'acadia', name: "Acádia (Nova Escócia)", where: t => t.country === 'Canada' && t.lon >= -67 && t.lon < -59 && t.lat < 47.5, steps: [[1650, 'fr'], [D(1713, 4, 11), 'brit']] },
  { key: 'newfoundland', name: "Terra Nova", where: t => t.country === 'Canada' && t.lon >= -59.5 && t.lat > 46.5 && t.lat < 52, steps: [[1650, 'brit']] },
  { key: 'hudson', name: "Terra de Rupert (a Companhia da Baía de Hudson)", where: t => t.country === 'Canada' && t.lat >= 52 && t.lat < 62 && t.lon > -105, steps: [[D(1670, 5, 2), 'brit']] },
  { key: 'guiana', name: "Guiana Francesa", where: t => t.country === 'France' && t.lat < 10, steps: [[1664, 'fr']] },
  { key: 'suriname', name: 'Suriname', where: t => t.country === 'Suriname', steps: [[1667, 'dutch']] },
  { key: 'senegal', name: "Senegal (Saint-Louis)", where: t => t.country === 'Senegal', steps: [[1659, 'fr'], [D(1758, 5, 1), 'brit'], [D(1779, 1, 30), 'fr']] },
  { key: 'cape', name: "A Colônia do Cabo", where: t => t.country === 'South Africa' && t.lat < -30 && t.lon < 26, steps: [[D(1652, 4, 6), 'dutch'], [D(1806, 1, 18), 'brit']] },
  { key: 'bengal', name: "Bengala", where: t => (t.country === 'India' && t.lat > 21 && t.lon > 84.5) || t.country === 'Bangladesh', steps: [[D(1757, 6, 23), 'brit']] },
  { key: 'south', name: "Sul da Índia (o Carnático)", where: t => t.country === 'India' && t.lat < 15, steps: [[1749, 'fr'], [D(1761, 1, 15), null], [D(1799, 5, 4), 'brit']] },
  { key: 'india', name: "O restante da Índia britânica até 1805", where: t => t.country === 'India' && t.lat >= 15 && !(t.lat > 21 && t.lon > 84.5) && !(t.lon < 75.5 && t.lat > 21) && t.lat < 30, steps: [[D(1803, 9, 11), 'brit']] },
  { key: 'ceylon', name: "Ceilão", where: t => t.country === 'Sri Lanka', steps: [[D(1658, 6, 1), 'dutch'], [D(1796, 2, 15), 'brit']] },
  { key: 'indies', name: "As Índias Orientais Holandesas", where: t => t.country === 'Indonesia', steps: [[1650, 'dutch']] },
  { key: 'australia', name: "Nova Gales do Sul", where: t => t.country === 'Australia' && t.lon > 141, steps: [[D(1788, 1, 26), 'brit']] },
];
export const overAt = (r, y) => { let k = null; for (const [a, v] of r.steps) if (a <= y) k = v; return k; };
export const GLOBE = { y0: 1650, y1: 1815 };
export const globeYear = c => GLOBE.y0 + (GLOBE.y1 - GLOBE.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// 5.2: the trade routes, each its own power's colour (kind as above)
export const ROUTES = [
  { key: 'tri_brit', kind: 'brit', name: "O triângulo atlântico da Grã-Bretanha: manufaturas para a África, escravizados para a Jamaica, açúcar para casa", short: "triângulo britânico", pts: [[-3, 53.4], [-10, 44], [-17, 21], [-8, 6], [2.5, 4.5], [-20, 6], [-45, 13], [-77, 17.5], [-74, 27], [-50, 41], [-20, 51], [-3, 53.4]] },
  { key: 'tri_fr', kind: 'fr', name: "O triângulo atlântico da França: de Nantes para o Senegal e Ouidah, para Saint-Domingue, e de volta", short: "triângulo francês", pts: [[-1.55, 47.2], [-14, 38], [-17.4, 14.7], [-6, 3], [2.1, 4.2], [-28, 8], [-60, 15], [-72.3, 19.8], [-58, 30], [-28, 43], [-1.55, 47.2]] },
  { key: 'voc', kind: 'dutch', name: "A Companhia Holandesa das Índias Orientais: Amsterdã, o Cabo e Batávia", short: "holandeses para Batávia", pts: [[4.9, 52.4], [-6, 47], [-17, 28], [-24, 2], [2, -30], [18.4, -35.5], [40, -39], [80, -36], [100, -20], [106.8, -6.1]] },
  { key: 'eic', kind: 'brit', name: "A Companhia Inglesa das Índias Orientais: de Londres para Bombaim, Madras, Calcutá e Cantão", short: "britânicos para a Índia e a China", pts: [[0, 51.5], [-8, 46], [-21, 26], [-29, 0], [-5, -28], [18.4, -37], [48, -24], [60, 3], [72.8, 18.9], [78, 5.5], [80.3, 13.1], [88.3, 21.5], [93, 13], [98, 5], [104, 1.5], [110, 10], [113.3, 23.1]] },
];
// 5.2: the ports of the trade (pins; the sugar islands are too small for the map's tiles)
export const PORTS = [
  { name: "Liverpool", lon: -3, lat: 53.4, kind: 'brit' }, { name: "Nantes", lon: -1.55, lat: 47.2, kind: 'fr' }, { name: "Amsterdã", lon: 4.9, lat: 52.4, kind: 'dutch' },
  { name: "Ouidah", lon: 2.1, lat: 6.35, kind: 'fr' }, { name: "Jamaica", lon: -77.3, lat: 18.1, kind: 'brit' }, { name: "Saint-Domingue", lon: -72.3, lat: 19.0, kind: 'fr' },
  { name: "Batávia", lon: 106.8, lat: -6.1, kind: 'dutch' }, { name: "Calcutá", lon: 88.3, lat: 22.6, kind: 'brit' }, { name: "Cantão", lon: 113.3, lat: 23.1, kind: 'brit' },
];
// 5.3: the battles of the rivalry, red a British victory, blue a French (or French-allied) one
export const RIVAL_PINS = [
  { key: 'plassey', name: "Plassey", y: D(1757, 6, 23), lon: 88.25, lat: 23.8, win: 'brit', text: "Robert Clive conquista Bengala para a Companhia das Índias Orientais" },
  { key: 'louisbourg', name: "Louisbourg", y: D(1758, 7, 26), lon: -60.0, lat: 45.9, win: 'brit', text: "cai a fortaleza que guardava o São Lourenço" },
  { key: 'quebec', name: "Quebec", y: D(1759, 9, 13), lon: -71.2, lat: 46.8, win: 'brit', text: "Wolfe vence Montcalm nas Planícies de Abraão" },
  { key: 'pondicherry', name: "Pondicherry", y: D(1761, 1, 15), lon: 79.8, lat: 11.9, win: 'brit', text: "A base francesa na Índia se rende" },
  { key: 'yorktown', name: "Yorktown", y: D(1781, 10, 19), lon: -76.5, lat: 37.2, win: 'fr', text: "Washington e Rochambeau, com uma frota francesa, forçam Cornwallis a se render" },
  { key: 'nile', name: "O Nilo", y: D(1798, 8, 1), lon: 30.1, lat: 31.3, win: 'brit', text: "Nelson afunda a frota de Napoleão na baía de Abukir" },
  { key: 'trafalgar', name: "Trafalgar", y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 'brit', text: "Nelson destrói as frotas francesa e espanhola" },
];
// the wars of the "second Hundred Years' War" between Britain and France, and what each peace moved (Britannica)
export const WARS = [
  { a: 1688, b: 1697, name: "Guerra dos Nove Anos (Guerra do Rei Guilherme)", peace: "Ryswick, 1697", moved: "pouco além-mar; a França reconhece Guilherme III" },
  { a: 1701, b: 1714, name: "Guerra de Sucessão Espanhola", peace: "Utrecht, 1713", moved: "A Grã-Bretanha ganha Gibraltar, Minorca, a Nova Escócia, a Terra Nova, a Baía de Hudson e o asiento" },
  { a: 1740, b: 1748, name: "Guerra de Sucessão Austríaca", peace: "Aix-la-Chapelle, 1748", moved: "conquistas devolvidas: Madras à Grã-Bretanha, Louisbourg à França" },
  { a: 1756, b: 1763, name: "Guerra dos Sete Anos", peace: "Paris, 1763", moved: "A Grã-Bretanha ganha o Canadá e todas as terras a leste do Mississippi; a França mantém apenas entrepostos comerciais na Índia" },
  { a: 1778, b: 1783, name: "Guerra de Independência dos Estados Unidos (a França entra a partir de 1778)", peace: "Paris e Versalhes, 1783", moved: "os Estados Unidos independentes; a França ganha pouco e sua dívida dispara" },
  { a: 1793, b: 1815, name: "Guerras Revolucionárias e Napoleônicas (com a Grã-Bretanha)", peace: "Viena e Paris, 1815", moved: "A Grã-Bretanha fica com o Cabo, o Ceilão, Malta e outras bases" },
];
export const BRITAIN = { navAct: 1651, bank: 1694, union: 1707, union2: 1801, asientoYears: 30, hundredYears: [1689, 1815] };
// the Atlantic slave trade (the Slave Voyages database): about 12.5 million people embarked, 1501–1866
export const SLAVE_TRADE = { embarked: 12.5, from: 1501, to: 1866 };
export const rivalNow = y => last(RIVAL_PINS, y);
export const overNow = y => { let r = null, ry = -Infinity; for (const o of OVERSEAS) for (const [a] of o.steps) if (a <= y && a > ry && a > GLOBE.y0) { r = o; ry = a; } return r ? { o: r, y: ry, k: overAt(r, ry) } : null; };

// ---------- 5.4 the Revolution on one strip, 1789–1799, and the guillotine ----------
// phase: lib the liberal phase (blue), rad the radical republic and the Terror (red), dir Thermidor and the Directory (dark)
export const PHASES = [
  { key: 'lib', a: D(1789, 5, 5), b: D(1792, 8, 10), name: "a fase liberal: uma monarquia constitucional" },
  { key: 'rad', a: D(1792, 8, 10), b: D(1794, 7, 27), name: "a república radical e o Terror" },
  { key: 'dir', a: D(1794, 7, 27), b: D(1799, 11, 9), name: "Termidor e o Diretório" },
];
export const phaseAt = y => PHASES.find(p => y >= p.a && y < p.b) || (y < PHASES[0].a ? null : PHASES[2]);
// up: acts of the assemblies and governments; down: the crowds, the women and the war
export const REV = [
  { y: D(1789, 5, 5), short: 'Estates-General', up: 1, text: "os Estados Gerais se abrem em Versalhes (5 de maio)" },
  { y: D(1789, 6, 20), short: "Juramento da Quadra de Tênis", up: 1, text: "a Assembleia Nacional jura não se separar até que a França tenha uma constituição (20 de junho)" },
  { y: D(1789, 7, 14), short: "Bastilha", up: -1, text: "As multidões de Paris tomam a Bastilha (14 de julho)" },
  { y: D(1789, 8, 4), short: "4 de agosto", up: 1, text: "a Assembleia abole os privilégios feudais (noite de 4 de agosto)" },
  { y: D(1789, 8, 26), short: "Direitos do Homem", up: 1, text: "a Declaração dos Direitos do Homem e do Cidadão (26 de agosto)" },
  { y: D(1789, 10, 5), short: "Marcha sobre Versalhes", up: -1, text: "as mulheres de Paris marcham sobre Versalhes e levam o rei para Paris (5–6 de outubro)" },
  { y: D(1790, 7, 12), short: "Constituição Civil", up: 1, text: "a Constituição Civil do Clero (12 de julho)" },
  { y: D(1791, 6, 20), short: "Varennes", up: -1, text: "a família real foge e é capturada em Varennes (20–21 de junho)" },
  { y: D(1791, 9, 3), short: "Constituição", up: 1, text: "a Constituição de 1791: uma monarquia constitucional" },
  { y: D(1791, 9, 15), short: "de Gouges", up: -1, text: "Olympe de Gouges, Declaração dos Direitos da Mulher e da Cidadã" },
  { y: D(1792, 4, 20), short: 'war', up: -1, text: "A França declara guerra à Áustria (20 de abril)" },
  { y: D(1792, 9, 21), short: "República", up: 1, text: "a Convenção abole a monarquia (21 de setembro)" },
  { y: D(1793, 1, 21), short: "Luís XVI", up: 1, text: "Luís XVI é guilhotinado (21 de janeiro)", blade: 1 },
  { y: D(1793, 4, 6), short: "Comissão", up: 1, text: "o Comitê de Salvação Pública é criado (6 de abril)" },
  { y: D(1793, 5, 10), short: "Sociedade das mulheres", up: -1, text: "a Sociedade das Republicanas Revolucionárias é fundada (10 de maio)" },
  { y: D(1793, 8, 23), short: "levée en masse", up: -1, text: "a levée en masse: todo homem solteiro de 18 a 25 anos é convocado (23 de agosto)" },
  { y: D(1793, 9, 17), short: "Suspeitos", up: 1, text: "a Lei dos Suspeitos (17 de setembro); o Máximo Geral fixa preços e salários (29 de setembro)" },
  { y: D(1793, 10, 16), short: 'Marie-Antoinette', up: 1, text: "Maria Antonieta é guilhotinada (16 de outubro)", blade: 1 },
  { y: D(1793, 10, 30), short: "clubes proibidos", up: -1, text: "a Convenção proíbe os clubes políticos de mulheres (30 de outubro)" },
  { y: D(1793, 11, 10), short: "Razão", up: -1, text: "a Festa da Razão em Notre-Dame: descristianização (10 de novembro)" },
  { y: D(1794, 2, 4), short: "escravidão abolida", up: 1, text: "a Convenção abole a escravidão nas colônias (4 de fevereiro)" },
  { y: D(1794, 4, 5), short: "Danton", up: 1, text: "Georges Danton é guilhotinado (5 de abril)", blade: 1 },
  { y: D(1794, 7, 28), short: "Robespierre", up: 1, text: "Termidor: Robespierre cai (27 de julho) e é guilhotinado (28 de julho)", blade: 1 },
  { y: D(1795, 11, 2), short: "Diretório", up: 1, text: "o Diretório assume o poder sob a Constituição do Ano III" },
  { y: D(1799, 11, 9), short: "Brumário", up: 1, text: "18 Brumário: o golpe de Napoleão" },
];
export const TERROR = { y0: 1789, y1: 1800 };
export const terrorYear = c => TERROR.y0 + (TERROR.y1 - TERROR.y0) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const revNow = y => last(REV, y);
// the blade falls in the half-year after each of the four executions marked, then is hauled back up
export const bladeDown = y => { let d = 0; for (const e of REV) if (e.blade) d = Math.max(d, smooth(e.y, e.y + 0.04, y) * (1 - smooth(e.y + 0.12, e.y + 0.3, y))); return d; };
// the Terror's death sentences carried out, by class (Donald Greer, The Incidence of the Terror, 1935, Table VI;
// summary executions and most of the Vendée's dead are not counted; the rest of the 100% are of unknown class)
export const GREER = { total: 16594, rows: [["classes trabalhadoras", 31.25], ['peasants', 28], ["alta burguesia", 14], ["pequena burguesia", 10.5], ['nobility', 8.25], ['clergy', 6.5]] };
export const DEPARTMENTS = 83;
export const LEVEE = { ages: [18, 25] };

// ---------- 5.5 the debate: the Revolution's friends and critics in print; Haiti ----------
export const DEBATE = [
  { key: 'sieyes', who: "Abade Sieyès", title: "O que é o Terceiro Estado?", y: D(1789, 1, 15), side: 1, idea: "o Terceiro Estado é a nação" },
  { key: 'burke', who: "Edmund Burke", title: "Reflexões sobre a Revolução na França", y: D(1790, 11, 1), side: 0, idea: "a tradição, e não direitos abstratos, mantém a sociedade unida" },
  { key: 'wollmen', who: "Mary Wollstonecraft", title: "Reivindicação dos Direitos dos Homens", y: D(1790, 11, 29), side: 1, idea: "uma resposta a Burke: os direitos se fundam na razão" },
  { key: 'paine', who: "Thomas Paine", title: "Direitos do Homem", y: D(1791, 3, 13), side: 1, idea: "cada geração pode refazer seu governo" },
  { key: 'gouges', who: "Olympe de Gouges", title: "Declaração dos Direitos da Mulher e da Cidadã", y: D(1791, 9, 15), side: 1, idea: "as mulheres nascem livres e iguais em direitos" },
  { key: 'wollwoman', who: "Mary Wollstonecraft", title: "Reivindicação dos Direitos da Mulher", y: D(1792, 1, 15), side: 1, idea: "educação e direitos iguais para as mulheres" },
  { key: 'regicide', who: "Edmund Burke", title: "Cartas sobre uma Paz Regicida", y: D(1796, 10, 20), side: 0, idea: "nenhuma paz com uma república regicida" },
  { key: 'maistre', who: "Joseph de Maistre", title: "Considerações sobre a França", y: D(1796, 12, 1), side: 0, idea: "a Revolução é um castigo divino; o trono e o altar devem voltar" },
  { key: 'barruel', who: "Augustin Barruel", title: "Memórias para servir à História do Jacobinismo", y: D(1797, 6, 1), side: 0, idea: "a Revolução foi uma conspiração" },
];
export const DEB = { y0: 1788.5, y1: 1805 };
export const debYear = c => DEB.y0 + (DEB.y1 - DEB.y0) * arc(frac(c / RUN), 0.03, 0.82, 0.9);
export const debNow = y => last(DEBATE, y);
// Saint-Domingue in 1789 (Britannica; estimates vary), and the revolution there
export const SAINT_DOMINGUE = { enslaved: 500000, white: 30000, free: 28000 };
export const HAITI = { revolt: D(1791, 8, 22), abolition: D(1794, 2, 4), leclerc: D(1802, 2, 1), toussaintDied: D(1803, 4, 7), flag: D(1803, 5, 18), independence: D(1804, 1, 1) };

// ---------- 5.6 Napoleon's France ----------
export const NAPOLEON = { born: 1769, brumaire: D(1799, 11, 9), concordat: D(1801, 7, 15), code: D(1804, 3, 21), emperor: D(1804, 12, 2), berlin: D(1806, 11, 21), hre: D(1806, 8, 6), tilsit: D(1807, 7, 7), abdicate: D(1814, 4, 6), waterloo: D(1815, 6, 18), died: 1821, plebiscite: 1802 };

// ---------- 5.7 the Congress of Vienna: the 1815 map, gain by gain (Britannica) ----------
// who: the power that gained, what: the lands, where(t): its tiles; at: when its tiles rise in the run (fraction)
export const GAINS = [
  { key: 'russia', who: 'Russia', what: "a maior parte do Ducado de Varsóvia, como um Reino da Polônia sob o czar; a Finlândia (tomada em 1809)", at: 0.08,
    where: t => t.country === 'Finland' || (t.country === 'Poland' && ['warsaw', 'wgalicia'].includes(region(t))) },
  { key: 'prussia', who: "Prússia", what: "a Renânia e a Vestfália, dois quintos da Saxônia, Posen e a Pomerânia Sueca", at: 0.17,
    where: t => { const r = region(t); return r === 'posen' || r === 'swpom' || (r === 'leftbank' && (t.lat > 49.6 || t.lon < 7.3)) || (r === 'westphalia' && t.lat > 50.3 && t.lat < 52.4 && t.lon < 9.5) || (r === 'saxony' && t.lat > 51.15); } },
  { key: 'austria', who: 'Austria', what: "Lombardia e Vêneto, Ilíria e Dalmácia, o Tirol e Salzburgo", at: 0.26,
    where: t => { const r = region(t); return r === 'venetia' || (r === 'cisalpine' && t.lat > 44.95 && t.lon > 8.7) || r === 'illyria' || r === 'dalmatia' || r === 'tyrol'; } },
  { key: 'netherlands', who: "Países Baixos", what: "os Países Baixos Austríacos (Bélgica): um reino para barrar o caminho da França ao norte", at: 0.35, where: t => region(t) === 'belgium' },
  { key: 'sardinia', who: 'Piedmont-Sardinia', what: "Gênova, e Saboia e Nice de volta: uma barreira no sudeste da França", at: 0.44, where: t => ['liguria', 'savoy'].includes(region(t)) },
  { key: 'sweden', who: 'Sweden', what: "Noruega, tirada da Dinamarca (Tratado de Kiel, 1814)", at: 0.53, where: t => t.country === 'Norway' },
];
// Britain took no land in Europe but bases at sea: pins (the Cape and Ceylon are off this map)
export const BRIT_BASES = [{ name: "Malta", lon: 14.4, lat: 35.9 }, { name: "Ilhas Jônicas", lon: 19.9, lat: 39.6 }, { name: "Heligolândia", lon: 7.9, lat: 54.18 }];
export const BRIT_AT = 0.62;
// legitimacy: the dynasties restored, pins rising last
export const RESTORED = [
  { name: "Paris", who: "Luís XVIII", lon: 2.35, lat: 48.86 },
  { name: "Madri", who: "Fernando VII", lon: -3.7, lat: 40.42 },
  { name: 'Naples', who: "Fernando IV (I das Duas Sicílias)", lon: 14.27, lat: 40.85 },
  { name: "Turim", who: "Vítor Emanuel I", lon: 7.69, lat: 45.07 },
  { name: 'Rome', who: "Papa Pio VII", lon: 12.5, lat: 41.9 },
];
export const REST_AT = 0.7;
// the great powers' own lands (dark): Britain, Russia, Austria, Prussia
export const powerOf = t => { const r = region(t); return r === 'britain' ? "Grã-Bretanha" : r === 'russia' ? 'Russia' : ['austria', 'galicia'].includes(r) ? 'Austria' : r === 'prussia' ? "Prússia" : null; };
export const vienU = (c, at) => { const u = frac(c / RUN); return smooth(at, at + 0.07, u) * (1 - smooth(0.9, 0.98, u)); };
export const VIENNA = { open: D(1814, 9, 1), finalAct: D(1815, 6, 9), paris1: D(1814, 5, 30), paris2: D(1815, 11, 20), holy: D(1815, 9, 26), quadruple: D(1815, 11, 20), indemnity: 700, occupationYears: 5, confed: 39, carlsbad: 1819, aixla: 1818 };
export const vienNow = c => { const u = frac(c / RUN); let g = null; for (const x of GAINS) if (u >= x.at + 0.03 && u < 0.9) g = x; if (u >= BRIT_AT + 0.03 && u < 0.9) g = { who: "Grã-Bretanha", what: "Malta, as Ilhas Jônicas, Heligolândia, o Cabo e o Ceilão" }; if (u >= REST_AT + 0.03 && u < 0.9) g = { who: "Legitimidade", what: "as antigas dinastias restauradas" }; return g; };

// ---------- 5.8 Romanticism and revival ----------
export const ROMANTIC = [
  { y: 1738, who: "John Wesley", what: "sua conversão em Aldersgate (24 de maio); o metodismo nasce dela" },
  { y: 1761, who: "Jean-Jacques Rousseau", what: "Júlia, ou A Nova Heloísa, um romance do sentimento" },
  { y: 1762, who: "Jean-Jacques Rousseau", what: "Emílio: educar a criança pela natureza e pelo sentimento" },
  { y: 1774, who: "Johann Wolfgang von Goethe", what: "Os Sofrimentos do Jovem Werther" },
  { y: 1798, who: "William Wordsworth e Samuel Taylor Coleridge", what: "Baladas Líricas" },
  { y: 1802, who: "François-René de Chateaubriand", what: "O Gênio do Cristianismo" },
  { y: 1804, who: "Ludwig van Beethoven", what: "a sinfonia Heroica (n.º 3), a princípio dedicada a Napoleão" },
  { y: 1814, who: "Francisco Goya", what: "Os Fuzilamentos de 3 de Maio de 1808: tropas francesas fuzilando os rebeldes de Madri" },
  { y: 1818, who: "Caspar David Friedrich", what: "O Caminhante sobre o Mar de Névoa (por volta de 1818)" },
];
export const WESLEY = { born: 1703, aldersgate: 1738, fieldPreaching: 1739, died: 1791 };
export const ROMAN = { fog: RUN / 3, sway: RUN / 10 };   // the fog crosses three times a run; the crowd sways ten

// ---------- 5.9 the period on one strip, 1648–1815 ----------
export const LONG = { from: 1640, to: 1820 };
export const longYear = c => LONG.from + (LONG.to - LONG.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
// kind: war wars and revolutions (red, above), order treaties, settlements and reforms (blue, below)
export const LONG_EVENTS = [
  { y: 1648, kind: 'order', short: "Vestfália", text: "a Paz de Vestfália: Estados soberanos e o equilíbrio de poder" },
  { y: 1651, kind: 'order', short: "Ato de Navegação", text: "O Ato de Navegação inglês: comércio colonial em navios ingleses" },
  { y: 1652, kind: 'war', short: "Guerra Anglo-Holandesa", text: "a primeira Guerra Anglo-Holandesa (1652–1654)" },
  { y: 1688, kind: 'war', short: "Revolução Gloriosa", text: "a Revolução Gloriosa: o Parlamento acima da coroa" },
  { y: 1713, kind: 'order', short: "Utrecht", text: "a Paz de Utrecht" },
  { y: 1740, kind: 'war', short: "Sucessão Austríaca", text: "Frederico II da Prússia toma a Silésia" },
  { y: 1756, kind: 'war', short: "Guerra dos Sete Anos", text: "começa a Guerra dos Sete Anos" },
  { y: 1763, kind: 'order', short: "Paris", text: "o Tratado de Paris: a Grã-Bretanha ganha o Canadá" },
  { y: 1772, kind: 'war', short: "Partilha da Polônia", text: "a primeira partilha da Polônia (1772; de novo em 1793 e 1795)" },
  { y: 1776, kind: 'war', short: "independência americana", text: "a Declaração de Independência dos Estados Unidos" },
  { y: 1789, kind: 'war', short: "Revolução Francesa", text: "a Revolução Francesa" },
  { y: 1793, kind: 'war', short: "Terror", text: "Luís XVI é executado; o Terror" },
  { y: 1801, kind: 'order', short: "Concordata", text: "a Concordata de Napoleão com o papa" },
  { y: 1804, kind: 'order', short: "Código Civil", text: "o Código Napoleônico" },
  { y: 1804, kind: 'war', short: "Haiti", text: "Haiti independente" },
  { y: 1812, kind: 'war', short: 'Russia', text: "a invasão da Rússia" },
  { y: 1815, kind: 'order', short: "Viena", text: "a Ata Final do Congresso de Viena" },
];
export const longNow = y => last(LONG_EVENTS, y);
export const LONG_SPANS = [
  { a: 1701, b: 1714, name: "Guerra de Sucessão Espanhola", kind: 'war' }, { a: 1756, b: 1763, name: "Guerra dos Sete Anos", kind: 'war' },
  { a: 1789, b: 1799, name: "a Revolução Francesa", kind: 'war' }, { a: 1799, b: 1815, name: "Napoleão", kind: 'war' },
];
export const PRACTICE = {};   // the paid questions are in problems/crisis.mjs
