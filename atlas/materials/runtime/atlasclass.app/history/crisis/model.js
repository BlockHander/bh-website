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
  if (['Czechia', 'Slovakia', 'Hungary'].includes(c)) return 'austria';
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
  if (['United Kingdom', 'Ireland'].includes(c)) return 'britain';
  if (['Russia', 'Belarus', 'Lithuania', 'Latvia', 'Estonia', 'Moldova'].includes(c) || c === 'Ukraine') return 'russia';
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
  { y: D(1789, 7, 14), text: 'the Bastille falls; revolution in France' },
  { y: D(1792, 4, 20), text: 'France declares war on Austria' },
  { y: D(1792, 9, 21), text: 'the monarchy is abolished: France a republic' },
  { y: D(1795, 1, 19), text: 'the Batavian Republic, the first sister republic' },
  { y: D(1797, 10, 17), text: 'Treaty of Campo Formio: Austria cedes Belgium' },
  { y: D(1799, 11, 9), text: 'Brumaire: Napoleon seizes power as First Consul' },
  { y: D(1801, 7, 15), text: 'the Concordat with Pope Pius VII' },
  { y: D(1804, 3, 21), text: 'the Civil Code is issued' },
  { y: D(1804, 12, 2), text: 'Napoleon crowns himself emperor' },
  { y: D(1805, 10, 21), text: 'Trafalgar: Britain keeps command of the sea' },
  { y: D(1805, 12, 2), text: 'Austerlitz: Austria and Russia beaten' },
  { y: D(1806, 7, 12), text: 'the Confederation of the Rhine; the Holy Roman Empire ends (August)' },
  { y: D(1806, 11, 21), text: 'the Berlin Decree: the Continental System' },
  { y: D(1807, 7, 7), text: 'Treaties of Tilsit with Russia and Prussia' },
  { y: D(1808, 5, 2), text: 'Madrid rises; war in Spain' },
  { y: D(1809, 7, 6), text: 'Wagram: Austria beaten again' },
  { y: D(1810, 7, 9), text: 'Holland annexed: the empire near its height' },
  { y: D(1812, 6, 24), text: 'the Grande Armée crosses the Niemen into Russia' },
  { y: D(1812, 9, 14), text: 'Napoleon enters Moscow' },
  { y: D(1812, 10, 19), text: 'the retreat from Moscow begins' },
  { y: D(1812, 11, 26), text: 'the crossing of the Berezina' },
  { y: D(1813, 10, 16), text: 'Leipzig, the Battle of the Nations' },
  { y: D(1814, 4, 6), text: 'Napoleon abdicates; exile to Elba' },
  { y: D(1815, 3, 1), text: 'Napoleon returns: the Hundred Days' },
  { y: D(1815, 6, 18), text: 'Waterloo' },
];
export const empEvent = y => last(EMP_EVENTS, y);
// the battles, each pin rising in its year: red a French victory, blue a French defeat (or a rising against France)
export const BATTLES = [
  { key: 'marengo', name: 'Marengo', y: D(1800, 6, 14), lon: 8.75, lat: 44.9, win: 1, text: 'Austria beaten in Italy' },
  { key: 'trafalgar', name: 'Trafalgar', y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 0, text: 'Nelson destroys the French and Spanish fleets' },
  { key: 'austerlitz', name: 'Austerlitz', y: D(1805, 12, 2), lon: 16.76, lat: 49.13, win: 1, text: 'Austria and Russia beaten' },
  { key: 'jena', name: 'Jena', y: D(1806, 10, 14), lon: 11.59, lat: 50.93, win: 1, text: 'Prussia crushed' },
  { key: 'friedland', name: 'Friedland', y: D(1807, 6, 14), lon: 21.0, lat: 54.45, win: 1, text: 'Russia beaten; peace at Tilsit' },
  { key: 'madrid', name: 'Madrid', y: D(1808, 5, 2), lon: -3.7, lat: 40.42, win: 0, text: 'the Dos de Mayo rising; guerrilla war' },
  { key: 'wagram', name: 'Wagram', y: D(1809, 7, 6), lon: 16.56, lat: 48.3, win: 1, text: 'Austria beaten again' },
  { key: 'borodino', name: 'Borodino', y: D(1812, 9, 7), lon: 35.82, lat: 55.52, win: 1, text: 'a costly win on the road to Moscow' },
  { key: 'leipzig', name: 'Leipzig', y: D(1813, 10, 16), lon: 12.37, lat: 51.34, win: 0, text: 'the Battle of the Nations' },
  { key: 'waterloo', name: 'Waterloo', y: D(1815, 6, 18), lon: 4.41, lat: 50.68, win: 0, text: 'Wellington and Blücher end the Hundred Days' },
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
  { key: 'clergy', name: 'First Estate', who: 'the clergy', pop: 0.5, land: 10, deputies: 300, pal: 'blue' },
  { key: 'nobles', name: 'Second Estate', who: 'the nobility', pop: 1.5, land: 25, deputies: 300, pal: 'dark' },
  { key: 'third', name: 'Third Estate', who: 'everyone else: peasants, workers, the bourgeoisie', pop: 98, land: 65, deputies: 600, pal: 'red' },
];
export const EG = { opened: D(1789, 5, 5), doubled: D(1788, 12, 27), assembly: D(1789, 6, 17), oath: D(1789, 6, 20), perPawn: 50, peoplePawns: 200 };
// the estates' run: the people (0–.2), the land they own (.2–.35), their deputies seated (.35–.5), the vote by order
// (.5–.65), the Third Estate walking out to form the National Assembly (.65–.8); hold; then all back (.9–1)
export const ESTU = { people: [0.03, 0.2], land: [0.2, 0.35], seat: [0.35, 0.5], order: [0.5, 0.62], assembly: [0.65, 0.8] };
export const estPhase = c => { const u = frac(c / RUN); return u < ESTU.land[0] ? 'people' : u < ESTU.seat[0] ? 'land' : u < ESTU.order[0] ? 'seat' : u < ESTU.assembly[0] ? 'order' : u < 0.9 ? 'assembly' : 'back'; };
export const estBack = c => 1 - smooth(0.9, 0.99, frac(c / RUN));
export const CRISIS = { debtShare: 'about half', americanWar: 'over a billion livres', notables: 1787, breadPeak: D(1789, 7, 14) };

// ---------- 5.2 and 5.3: the world of the sea powers, 1650 → 1815 ----------
// kind: brit Britain (red), fr France (blue), dutch the Dutch Republic (dark). Each region's course: [year, kind]
export const OVERSEAS = [
  { key: 'thirteen', name: 'The thirteen colonies', where: t => ['NH', 'MA', 'ME', 'RI', 'CT', 'PA', 'DE', 'MD', 'VA', 'VT'].includes(t.state), steps: [[1650, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'newneth', name: 'New Netherland, then New York', where: t => ['NY', 'NJ'].includes(t.state), steps: [[1650, 'dutch'], [D(1664, 9, 8), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'carolina', name: 'The Carolinas and Georgia', where: t => ['NC', 'SC', 'GA'].includes(t.state), steps: [[1663, 'brit'], [D(1783, 9, 3), null]] },
  { key: 'ohio', name: 'The Ohio country and the Great Lakes', where: t => ['OH', 'IN', 'IL', 'MI', 'WI', 'KY', 'TN', 'WV', 'AL', 'MS'].includes(t.state), steps: [[1682, 'fr'], [D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'louisiana', name: 'Louisiana', where: t => ['LA', 'AR', 'MO', 'IA', 'MN', 'KS', 'NE', 'OK', 'SD', 'ND', 'MT', 'WY', 'CO'].includes(t.state), steps: [[1682, 'fr'], [D(1762, 11, 3), null], [D(1800, 10, 1), 'fr'], [D(1803, 4, 30), null]] },
  { key: 'florida', name: 'Florida', where: t => t.state === 'FL', steps: [[D(1763, 2, 10), 'brit'], [D(1783, 9, 3), null]] },
  { key: 'quebec', name: 'Canada (New France)', where: t => t.country === 'Canada' && t.lat < 52 && t.lon > -82 && t.lon < -62, steps: [[1650, 'fr'], [D(1763, 2, 10), 'brit']] },
  { key: 'acadia', name: 'Acadia (Nova Scotia)', where: t => t.country === 'Canada' && t.lon >= -67 && t.lon < -59 && t.lat < 47.5, steps: [[1650, 'fr'], [D(1713, 4, 11), 'brit']] },
  { key: 'newfoundland', name: 'Newfoundland', where: t => t.country === 'Canada' && t.lon >= -59.5 && t.lat > 46.5 && t.lat < 52, steps: [[1650, 'brit']] },
  { key: 'hudson', name: 'Rupert’s Land (the Hudson’s Bay Company)', where: t => t.country === 'Canada' && t.lat >= 52 && t.lat < 62 && t.lon > -105, steps: [[D(1670, 5, 2), 'brit']] },
  { key: 'guiana', name: 'French Guiana', where: t => t.country === 'France' && t.lat < 10, steps: [[1664, 'fr']] },
  { key: 'suriname', name: 'Suriname', where: t => t.country === 'Suriname', steps: [[1667, 'dutch']] },
  { key: 'senegal', name: 'Senegal (Saint-Louis)', where: t => t.country === 'Senegal', steps: [[1659, 'fr'], [D(1758, 5, 1), 'brit'], [D(1779, 1, 30), 'fr']] },
  { key: 'cape', name: 'The Cape Colony', where: t => t.country === 'South Africa' && t.lat < -30 && t.lon < 26, steps: [[D(1652, 4, 6), 'dutch'], [D(1806, 1, 18), 'brit']] },
  { key: 'bengal', name: 'Bengal', where: t => (t.country === 'India' && t.lat > 21 && t.lon > 84.5) || t.country === 'Bangladesh', steps: [[D(1757, 6, 23), 'brit']] },
  { key: 'south', name: 'South India (the Carnatic)', where: t => t.country === 'India' && t.lat < 15, steps: [[1749, 'fr'], [D(1761, 1, 15), null], [D(1799, 5, 4), 'brit']] },
  { key: 'india', name: 'The rest of British India by 1805', where: t => t.country === 'India' && t.lat >= 15 && !(t.lat > 21 && t.lon > 84.5) && !(t.lon < 75.5 && t.lat > 21) && t.lat < 30, steps: [[D(1803, 9, 11), 'brit']] },
  { key: 'ceylon', name: 'Ceylon', where: t => t.country === 'Sri Lanka', steps: [[D(1658, 6, 1), 'dutch'], [D(1796, 2, 15), 'brit']] },
  { key: 'indies', name: 'The Dutch East Indies', where: t => t.country === 'Indonesia', steps: [[1650, 'dutch']] },
  { key: 'australia', name: 'New South Wales', where: t => t.country === 'Australia' && t.lon > 141, steps: [[D(1788, 1, 26), 'brit']] },
];
export const overAt = (r, y) => { let k = null; for (const [a, v] of r.steps) if (a <= y) k = v; return k; };
export const GLOBE = { y0: 1650, y1: 1815 };
export const globeYear = c => GLOBE.y0 + (GLOBE.y1 - GLOBE.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// 5.2: the trade routes, each its own power's colour (kind as above)
export const ROUTES = [
  { key: 'tri_brit', kind: 'brit', name: 'Britain’s Atlantic triangle: manufactures to Africa, enslaved people to Jamaica, sugar home', short: 'British triangle', pts: [[-3, 53.4], [-10, 44], [-17, 21], [-8, 6], [2.5, 4.5], [-20, 6], [-45, 13], [-77, 17.5], [-74, 27], [-50, 41], [-20, 51], [-3, 53.4]] },
  { key: 'tri_fr', kind: 'fr', name: 'France’s Atlantic triangle: Nantes to Senegal and Ouidah, to Saint-Domingue, and home', short: 'French triangle', pts: [[-1.55, 47.2], [-14, 38], [-17.4, 14.7], [-6, 3], [2.1, 4.2], [-28, 8], [-60, 15], [-72.3, 19.8], [-58, 30], [-28, 43], [-1.55, 47.2]] },
  { key: 'voc', kind: 'dutch', name: 'The Dutch East India Company: Amsterdam, the Cape and Batavia', short: 'Dutch to Batavia', pts: [[4.9, 52.4], [-6, 47], [-17, 28], [-24, 2], [2, -30], [18.4, -35.5], [40, -39], [80, -36], [100, -20], [106.8, -6.1]] },
  { key: 'eic', kind: 'brit', name: 'The English East India Company: London to Bombay, Madras, Calcutta and Canton', short: 'British to India and China', pts: [[0, 51.5], [-8, 46], [-21, 26], [-29, 0], [-5, -28], [18.4, -37], [48, -24], [60, 3], [72.8, 18.9], [78, 5.5], [80.3, 13.1], [88.3, 21.5], [93, 13], [98, 5], [104, 1.5], [110, 10], [113.3, 23.1]] },
];
// 5.2: the ports of the trade (pins; the sugar islands are too small for the map's tiles)
export const PORTS = [
  { name: 'Liverpool', lon: -3, lat: 53.4, kind: 'brit' }, { name: 'Nantes', lon: -1.55, lat: 47.2, kind: 'fr' }, { name: 'Amsterdam', lon: 4.9, lat: 52.4, kind: 'dutch' },
  { name: 'Ouidah', lon: 2.1, lat: 6.35, kind: 'fr' }, { name: 'Jamaica', lon: -77.3, lat: 18.1, kind: 'brit' }, { name: 'Saint-Domingue', lon: -72.3, lat: 19.0, kind: 'fr' },
  { name: 'Batavia', lon: 106.8, lat: -6.1, kind: 'dutch' }, { name: 'Calcutta', lon: 88.3, lat: 22.6, kind: 'brit' }, { name: 'Canton', lon: 113.3, lat: 23.1, kind: 'brit' },
];
// 5.3: the battles of the rivalry, red a British victory, blue a French (or French-allied) one
export const RIVAL_PINS = [
  { key: 'plassey', name: 'Plassey', y: D(1757, 6, 23), lon: 88.25, lat: 23.8, win: 'brit', text: 'Robert Clive wins Bengal for the East India Company' },
  { key: 'louisbourg', name: 'Louisbourg', y: D(1758, 7, 26), lon: -60.0, lat: 45.9, win: 'brit', text: 'the fortress guarding the St. Lawrence falls' },
  { key: 'quebec', name: 'Quebec', y: D(1759, 9, 13), lon: -71.2, lat: 46.8, win: 'brit', text: 'Wolfe beats Montcalm on the Plains of Abraham' },
  { key: 'pondicherry', name: 'Pondicherry', y: D(1761, 1, 15), lon: 79.8, lat: 11.9, win: 'brit', text: 'France’s base in India surrenders' },
  { key: 'yorktown', name: 'Yorktown', y: D(1781, 10, 19), lon: -76.5, lat: 37.2, win: 'fr', text: 'Washington and Rochambeau, with a French fleet, force Cornwallis to surrender' },
  { key: 'nile', name: 'The Nile', y: D(1798, 8, 1), lon: 30.1, lat: 31.3, win: 'brit', text: 'Nelson sinks Napoleon’s fleet at Aboukir Bay' },
  { key: 'trafalgar', name: 'Trafalgar', y: D(1805, 10, 21), lon: -6.04, lat: 36.18, win: 'brit', text: 'Nelson destroys the French and Spanish fleets' },
];
// the wars of the "second Hundred Years' War" between Britain and France, and what each peace moved (Britannica)
export const WARS = [
  { a: 1688, b: 1697, name: 'Nine Years’ War (King William’s War)', peace: 'Ryswick, 1697', moved: 'little overseas; France recognizes William III' },
  { a: 1701, b: 1714, name: 'War of the Spanish Succession', peace: 'Utrecht, 1713', moved: 'Britain gains Gibraltar, Minorca, Nova Scotia, Newfoundland, Hudson Bay and the asiento' },
  { a: 1740, b: 1748, name: 'War of the Austrian Succession', peace: 'Aix-la-Chapelle, 1748', moved: 'conquests handed back: Madras to Britain, Louisbourg to France' },
  { a: 1756, b: 1763, name: 'Seven Years’ War', peace: 'Paris, 1763', moved: 'Britain gains Canada and all land east of the Mississippi; France keeps only trading posts in India' },
  { a: 1778, b: 1783, name: 'War of American Independence (France in from 1778)', peace: 'Paris and Versailles, 1783', moved: 'the United States independent; France gains little and its debt soars' },
  { a: 1793, b: 1815, name: 'Revolutionary and Napoleonic Wars (with Britain)', peace: 'Vienna and Paris, 1815', moved: 'Britain keeps the Cape, Ceylon, Malta and other bases' },
];
export const BRITAIN = { navAct: 1651, bank: 1694, union: 1707, union2: 1801, asientoYears: 30, hundredYears: [1689, 1815] };
// the Atlantic slave trade (the Slave Voyages database): about 12.5 million people embarked, 1501–1866
export const SLAVE_TRADE = { embarked: 12.5, from: 1501, to: 1866 };
export const rivalNow = y => last(RIVAL_PINS, y);
export const overNow = y => { let r = null, ry = -Infinity; for (const o of OVERSEAS) for (const [a] of o.steps) if (a <= y && a > ry && a > GLOBE.y0) { r = o; ry = a; } return r ? { o: r, y: ry, k: overAt(r, ry) } : null; };

// ---------- 5.4 the Revolution on one strip, 1789–1799, and the guillotine ----------
// phase: lib the liberal phase (blue), rad the radical republic and the Terror (red), dir Thermidor and the Directory (dark)
export const PHASES = [
  { key: 'lib', a: D(1789, 5, 5), b: D(1792, 8, 10), name: 'the liberal phase: a constitutional monarchy' },
  { key: 'rad', a: D(1792, 8, 10), b: D(1794, 7, 27), name: 'the radical republic and the Terror' },
  { key: 'dir', a: D(1794, 7, 27), b: D(1799, 11, 9), name: 'Thermidor and the Directory' },
];
export const phaseAt = y => PHASES.find(p => y >= p.a && y < p.b) || (y < PHASES[0].a ? null : PHASES[2]);
// up: acts of the assemblies and governments; down: the crowds, the women and the war
export const REV = [
  { y: D(1789, 5, 5), short: 'Estates-General', up: 1, text: 'the Estates-General opens at Versailles (5 May)' },
  { y: D(1789, 6, 20), short: 'Tennis Court Oath', up: 1, text: 'the National Assembly swears not to part until France has a constitution (20 June)' },
  { y: D(1789, 7, 14), short: 'Bastille', up: -1, text: 'Paris crowds storm the Bastille (14 July)' },
  { y: D(1789, 8, 4), short: '4 August', up: 1, text: 'the Assembly abolishes feudal privileges (night of 4 August)' },
  { y: D(1789, 8, 26), short: 'Rights of Man', up: 1, text: 'the Declaration of the Rights of Man and of the Citizen (26 August)' },
  { y: D(1789, 10, 5), short: 'March on Versailles', up: -1, text: 'the women of Paris march on Versailles and bring the king to Paris (5–6 October)' },
  { y: D(1790, 7, 12), short: 'Civil Constitution', up: 1, text: 'the Civil Constitution of the Clergy (12 July)' },
  { y: D(1791, 6, 20), short: 'Varennes', up: -1, text: 'the royal family flees and is caught at Varennes (20–21 June)' },
  { y: D(1791, 9, 3), short: 'Constitution', up: 1, text: 'the Constitution of 1791: a constitutional monarchy' },
  { y: D(1791, 9, 15), short: 'de Gouges', up: -1, text: 'Olympe de Gouges, Declaration of the Rights of Woman and the Female Citizen' },
  { y: D(1792, 4, 20), short: 'war', up: -1, text: 'France declares war on Austria (20 April)' },
  { y: D(1792, 9, 21), short: 'Republic', up: 1, text: 'the Convention abolishes the monarchy (21 September)' },
  { y: D(1793, 1, 21), short: 'Louis XVI', up: 1, text: 'Louis XVI is guillotined (21 January)', blade: 1 },
  { y: D(1793, 4, 6), short: 'Committee', up: 1, text: 'the Committee of Public Safety is created (6 April)' },
  { y: D(1793, 5, 10), short: 'Women’s society', up: -1, text: 'the Society of Revolutionary Republican Women is founded (10 May)' },
  { y: D(1793, 8, 23), short: 'levée en masse', up: -1, text: 'the levée en masse: every unmarried man of 18 to 25 is called up (23 August)' },
  { y: D(1793, 9, 17), short: 'Suspects', up: 1, text: 'the Law of Suspects (17 September); the General Maximum fixes prices and wages (29 September)' },
  { y: D(1793, 10, 16), short: 'Marie-Antoinette', up: 1, text: 'Marie-Antoinette is guillotined (16 October)', blade: 1 },
  { y: D(1793, 10, 30), short: 'clubs banned', up: -1, text: 'the Convention bans women’s political clubs (30 October)' },
  { y: D(1793, 11, 10), short: 'Reason', up: -1, text: 'the Festival of Reason in Notre-Dame: de-Christianization (10 November)' },
  { y: D(1794, 2, 4), short: 'slavery abolished', up: 1, text: 'the Convention abolishes slavery in the colonies (4 February)' },
  { y: D(1794, 4, 5), short: 'Danton', up: 1, text: 'Georges Danton is guillotined (5 April)', blade: 1 },
  { y: D(1794, 7, 28), short: 'Robespierre', up: 1, text: 'Thermidor: Robespierre falls (27 July) and is guillotined (28 July)', blade: 1 },
  { y: D(1795, 11, 2), short: 'Directory', up: 1, text: 'the Directory takes power under the Constitution of the Year III' },
  { y: D(1799, 11, 9), short: 'Brumaire', up: 1, text: '18 Brumaire: Napoleon’s coup' },
];
export const TERROR = { y0: 1789, y1: 1800 };
export const terrorYear = c => TERROR.y0 + (TERROR.y1 - TERROR.y0) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const revNow = y => last(REV, y);
// the blade falls in the half-year after each of the four executions marked, then is hauled back up
export const bladeDown = y => { let d = 0; for (const e of REV) if (e.blade) d = Math.max(d, smooth(e.y, e.y + 0.04, y) * (1 - smooth(e.y + 0.12, e.y + 0.3, y))); return d; };
// the Terror's death sentences carried out, by class (Donald Greer, The Incidence of the Terror, 1935, Table VI;
// summary executions and most of the Vendée's dead are not counted; the rest of the 100% are of unknown class)
export const GREER = { total: 16594, rows: [['working classes', 31.25], ['peasants', 28], ['upper middle class', 14], ['lower middle class', 10.5], ['nobility', 8.25], ['clergy', 6.5]] };
export const DEPARTMENTS = 83;
export const LEVEE = { ages: [18, 25] };

// ---------- 5.5 the debate: the Revolution's friends and critics in print; Haiti ----------
export const DEBATE = [
  { key: 'sieyes', who: 'Abbé Sieyès', title: 'What Is the Third Estate?', y: D(1789, 1, 15), side: 1, idea: 'the Third Estate is the nation' },
  { key: 'burke', who: 'Edmund Burke', title: 'Reflections on the Revolution in France', y: D(1790, 11, 1), side: 0, idea: 'tradition, not abstract rights, holds society together' },
  { key: 'wollmen', who: 'Mary Wollstonecraft', title: 'A Vindication of the Rights of Men', y: D(1790, 11, 29), side: 1, idea: 'an answer to Burke: rights rest on reason' },
  { key: 'paine', who: 'Thomas Paine', title: 'Rights of Man', y: D(1791, 3, 13), side: 1, idea: 'each generation may remake its government' },
  { key: 'gouges', who: 'Olympe de Gouges', title: 'Declaration of the Rights of Woman and the Female Citizen', y: D(1791, 9, 15), side: 1, idea: 'women are born free and equal in rights' },
  { key: 'wollwoman', who: 'Mary Wollstonecraft', title: 'A Vindication of the Rights of Woman', y: D(1792, 1, 15), side: 1, idea: 'education and equal rights for women' },
  { key: 'regicide', who: 'Edmund Burke', title: 'Letters on a Regicide Peace', y: D(1796, 10, 20), side: 0, idea: 'no peace with a regicide republic' },
  { key: 'maistre', who: 'Joseph de Maistre', title: 'Considerations on France', y: D(1796, 12, 1), side: 0, idea: 'the Revolution is a divine punishment; throne and altar must return' },
  { key: 'barruel', who: 'Augustin Barruel', title: 'Memoirs Illustrating the History of Jacobinism', y: D(1797, 6, 1), side: 0, idea: 'the Revolution was a conspiracy' },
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
  { key: 'russia', who: 'Russia', what: 'most of the Duchy of Warsaw, as a Kingdom of Poland under the tsar; Finland (taken 1809)', at: 0.08,
    where: t => t.country === 'Finland' || (t.country === 'Poland' && ['warsaw', 'wgalicia'].includes(region(t))) },
  { key: 'prussia', who: 'Prussia', what: 'the Rhineland and Westphalia, two-fifths of Saxony, Posen and Swedish Pomerania', at: 0.17,
    where: t => { const r = region(t); return r === 'posen' || r === 'swpom' || (r === 'leftbank' && (t.lat > 49.6 || t.lon < 7.3)) || (r === 'westphalia' && t.lat > 50.3 && t.lat < 52.4 && t.lon < 9.5) || (r === 'saxony' && t.lat > 51.15); } },
  { key: 'austria', who: 'Austria', what: 'Lombardy and Venetia, Illyria and Dalmatia, the Tyrol and Salzburg', at: 0.26,
    where: t => { const r = region(t); return r === 'venetia' || (r === 'cisalpine' && t.lat > 44.95 && t.lon > 8.7) || r === 'illyria' || r === 'dalmatia' || r === 'tyrol'; } },
  { key: 'netherlands', who: 'The Netherlands', what: 'the Austrian Netherlands (Belgium): one kingdom to bar France’s way north', at: 0.35, where: t => region(t) === 'belgium' },
  { key: 'sardinia', who: 'Piedmont-Sardinia', what: 'Genoa, and Savoy and Nice back: a barrier on France’s southeast', at: 0.44, where: t => ['liguria', 'savoy'].includes(region(t)) },
  { key: 'sweden', who: 'Sweden', what: 'Norway, from Denmark (Treaty of Kiel, 1814)', at: 0.53, where: t => t.country === 'Norway' },
];
// Britain took no land in Europe but bases at sea: pins (the Cape and Ceylon are off this map)
export const BRIT_BASES = [{ name: 'Malta', lon: 14.4, lat: 35.9 }, { name: 'Ionian Islands', lon: 19.9, lat: 39.6 }, { name: 'Heligoland', lon: 7.9, lat: 54.18 }];
export const BRIT_AT = 0.62;
// legitimacy: the dynasties restored, pins rising last
export const RESTORED = [
  { name: 'Paris', who: 'Louis XVIII', lon: 2.35, lat: 48.86 },
  { name: 'Madrid', who: 'Ferdinand VII', lon: -3.7, lat: 40.42 },
  { name: 'Naples', who: 'Ferdinand IV (I of the Two Sicilies)', lon: 14.27, lat: 40.85 },
  { name: 'Turin', who: 'Victor Emmanuel I', lon: 7.69, lat: 45.07 },
  { name: 'Rome', who: 'Pope Pius VII', lon: 12.5, lat: 41.9 },
];
export const REST_AT = 0.7;
// the great powers' own lands (dark): Britain, Russia, Austria, Prussia
export const powerOf = t => { const r = region(t); return r === 'britain' ? 'Britain' : r === 'russia' ? 'Russia' : ['austria', 'galicia'].includes(r) ? 'Austria' : r === 'prussia' ? 'Prussia' : null; };
export const vienU = (c, at) => { const u = frac(c / RUN); return smooth(at, at + 0.07, u) * (1 - smooth(0.9, 0.98, u)); };
export const VIENNA = { open: D(1814, 9, 1), finalAct: D(1815, 6, 9), paris1: D(1814, 5, 30), paris2: D(1815, 11, 20), holy: D(1815, 9, 26), quadruple: D(1815, 11, 20), indemnity: 700, occupationYears: 5, confed: 39, carlsbad: 1819, aixla: 1818 };
export const vienNow = c => { const u = frac(c / RUN); let g = null; for (const x of GAINS) if (u >= x.at + 0.03 && u < 0.9) g = x; if (u >= BRIT_AT + 0.03 && u < 0.9) g = { who: 'Britain', what: 'Malta, the Ionian Islands, Heligoland, the Cape and Ceylon' }; if (u >= REST_AT + 0.03 && u < 0.9) g = { who: 'Legitimacy', what: 'the old dynasties restored' }; return g; };

// ---------- 5.8 Romanticism and revival ----------
export const ROMANTIC = [
  { y: 1738, who: 'John Wesley', what: 'his conversion at Aldersgate (24 May); Methodism grows from it' },
  { y: 1761, who: 'Jean-Jacques Rousseau', what: 'Julie, or the New Heloise, a novel of feeling' },
  { y: 1762, who: 'Jean-Jacques Rousseau', what: 'Émile: educate the child through nature and feeling' },
  { y: 1774, who: 'Johann Wolfgang von Goethe', what: 'The Sorrows of Young Werther' },
  { y: 1798, who: 'William Wordsworth and Samuel Taylor Coleridge', what: 'Lyrical Ballads' },
  { y: 1802, who: 'François-René de Chateaubriand', what: 'The Genius of Christianity' },
  { y: 1804, who: 'Ludwig van Beethoven', what: 'the Eroica symphony (No. 3), first meant for Napoleon' },
  { y: 1814, who: 'Francisco Goya', what: 'The Third of May 1808: French troops shooting Madrid’s rebels' },
  { y: 1818, who: 'Caspar David Friedrich', what: 'Wanderer above the Sea of Fog (about 1818)' },
];
export const WESLEY = { born: 1703, aldersgate: 1738, fieldPreaching: 1739, died: 1791 };
export const ROMAN = { fog: RUN / 3, sway: RUN / 10 };   // the fog crosses three times a run; the crowd sways ten

// ---------- 5.9 the period on one strip, 1648–1815 ----------
export const LONG = { from: 1640, to: 1820 };
export const longYear = c => LONG.from + (LONG.to - LONG.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
// kind: war wars and revolutions (red, above), order treaties, settlements and reforms (blue, below)
export const LONG_EVENTS = [
  { y: 1648, kind: 'order', short: 'Westphalia', text: 'the Peace of Westphalia: sovereign states and the balance of power' },
  { y: 1651, kind: 'order', short: 'Navigation Act', text: 'England’s Navigation Act: colonial trade in English ships' },
  { y: 1652, kind: 'war', short: 'Anglo-Dutch War', text: 'the first Anglo-Dutch War (1652–1654)' },
  { y: 1688, kind: 'war', short: 'Glorious Revolution', text: 'the Glorious Revolution: Parliament over the crown' },
  { y: 1713, kind: 'order', short: 'Utrecht', text: 'the Peace of Utrecht' },
  { y: 1740, kind: 'war', short: 'Austrian Succession', text: 'Frederick II of Prussia seizes Silesia' },
  { y: 1756, kind: 'war', short: 'Seven Years’ War', text: 'the Seven Years’ War begins' },
  { y: 1763, kind: 'order', short: 'Paris', text: 'the Treaty of Paris: Britain gains Canada' },
  { y: 1772, kind: 'war', short: 'Poland partitioned', text: 'the first partition of Poland (1772; again 1793, 1795)' },
  { y: 1776, kind: 'war', short: 'American independence', text: 'the American Declaration of Independence' },
  { y: 1789, kind: 'war', short: 'French Revolution', text: 'the French Revolution' },
  { y: 1793, kind: 'war', short: 'Terror', text: 'Louis XVI executed; the Terror' },
  { y: 1801, kind: 'order', short: 'Concordat', text: 'Napoleon’s Concordat with the pope' },
  { y: 1804, kind: 'order', short: 'Civil Code', text: 'the Napoleonic Code' },
  { y: 1804, kind: 'war', short: 'Haiti', text: 'Haiti independent' },
  { y: 1812, kind: 'war', short: 'Russia', text: 'the invasion of Russia' },
  { y: 1815, kind: 'order', short: 'Vienna', text: 'the Congress of Vienna’s Final Act' },
];
export const longNow = y => last(LONG_EVENTS, y);
export const LONG_SPANS = [
  { a: 1701, b: 1714, name: 'War of the Spanish Succession', kind: 'war' }, { a: 1756, b: 1763, name: 'Seven Years’ War', kind: 'war' },
  { a: 1789, b: 1799, name: 'the French Revolution', kind: 'war' }, { a: 1799, b: 1815, name: 'Napoleon', kind: 'war' },
];
export const PRACTICE = {};   // the paid questions are in problems/crisis.mjs
