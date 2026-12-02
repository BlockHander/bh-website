// 20th-Century Global Conflicts, c. 1914–present: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates are
// fractional years (D). Borders are drawn on modern countries' tiles, so every map is a schematic of who held what, not
// a survey; where historians' estimates differ (death tolls above all) the range is kept and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year, and back
export const D = (y, m = 1, d = 1) => y + (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1));
const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const ymd = t => { const y = Math.floor(t), ms = Date.UTC(y, 0, 1) + (t - y) * (Date.UTC(y + 1, 0, 1) - Date.UTC(y, 0, 1)), d = new Date(ms); return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()]; };
export const dayText = t => { const [y, m, d] = ymd(t); return `${d} ${MONTHS[m]} ${y}`; };
export const monthText = t => { const [y, m] = ymd(t); return `${MONTHS[m]} ${y}`; };
export const RUN = 30;
// the moment a reader with reduced motion sees (and the still): 0.85 of every run, when every scene is fully drawn
export const STILL = 0.85 * RUN;
export const last = (list, t) => { let e = null; for (const v of list) if (v.t <= t + 1e-6) e = v; return e; };
// even–odd point in polygon on [lon, lat] pairs (maps.js has the same; this file must not load three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const isIn = (...names) => t => names.includes(t.country);
// a status (a palette name or null) from dated steps [[date, status], …], eased over w years: how much of `s` at t
export const status = (steps, s, t, w = 0.05) => { let v = 0, prev = 0; for (const [d, st] of steps) { const now = st === s ? 1 : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; } return v; };

export const UNIT = { share: '10–15%', from: 1914 };
const AH_LANDS = ["Austria", "Hungaria", 'Czechia', "Slovakia", "Slovenia", 'Croatia', "Bosnia-Herz."];
const RU_LANDS = ['Russia', "Finlandia", "Estonia", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "Moldova", "Georgia", "Armenia", "Azerbaijan", "Kazakhstan"];
const YUGO = ["Slovenia", 'Croatia', "Bosnia-Herz.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["Estonia", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "Kazakhstan", "Georgia", "Armenia", "Azerbaijan"];

// ---------- 8.1 Europe goes to war: the blocs, the July crisis, the Western Front, 1914–1918 ----------
// the clock: the first part of the arc runs Sarajevo to the front's setting (late November 1914), the rest the war
export const FRONTCLOCK = { a0: D(1914, 6, 28), a1: D(1914, 11, 22), b1: D(1918, 11, 11), split: 0.42 };
export const frontDate = c => { const k = arc(frac(c / RUN), 0.03, 0.8, 0.9), s = FRONTCLOCK.split; return k < s ? FRONTCLOCK.a0 + (FRONTCLOCK.a1 - FRONTCLOCK.a0) * k / s : FRONTCLOCK.a1 + (FRONTCLOCK.b1 - FRONTCLOCK.a1) * (k - s) / (1 - s); };
// which state held a tile in 1914 (modern countries split where 1914's borders ran; approximate)
export function polity1914(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'Germany' || (c === 'Russia' && lon < 23 && lat < 56)) return 'de';
  if (c === 'Poland') return (lat > 53.2 && lon < 22.8) || lon < 17.8 || (lat < 51.3 && lon < 19.2) ? 'de' : lat < 50.4 && lon >= 19.2 ? 'ah' : 'ru';
  if (c === 'Lithuania' && lon < 21.6 && lat > 55.3) return 'de';   // Memel
  if (AH_LANDS.includes(c)) return 'ah';
  if (c === 'Ukraine') return (lon < 26.4 && lat > 47.8) || (lon < 24.2 && lat < 48.8) ? 'ah' : 'ru';
  if (c === 'Romania') return (lat > 45.6 && lon < 26) || lon < 22.4 ? 'ah' : 'ro';
  if (c === 'Serbia') return lat > 44.85 ? 'ah' : 'rs';
  if (c === 'Kosovo' || c === 'Macedonia') return 'rs';
  if (c === 'Montenegro') return 'me';
  if (c === 'Italy') return (lat > 45.75 && lon > 10.5 && lon < 12.3) || (lon > 13.3 && lat > 45.5) ? 'ah' : 'it';
  if (c === 'France') return lon > 5.9 && lat > 47.4 && lat < 49.6 ? 'de' : 'fr';
  if (c === 'Denmark') return lat < 55.5 && lon < 10 ? 'de' : 'dk';
  if (c === 'Turkey') return lon > 41.6 && lat > 40.2 ? 'ru' : 'ot';
  if (["Suriah", "Irak", "Yordania", "Lebanon"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "Irlandia"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "Austria-Hongaria", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "Kekaisaran Utsmaniyah", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "Britania", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "Belgia", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "Portugal", cap: [-9.1, 38.7], steps: [[D(1916, 3, 9), 'blue', 1]] },
  ro: { name: 'Romania', cap: [26.1, 44.4], steps: [[D(1916, 8, 27), 'blue', 1], [D(1918, 5, 7), null, 0], [D(1918, 11, 10), 'blue', 1]] },
  gr: { name: 'Greece', cap: [23.7, 37.98], steps: [[D(1917, 6, 30), 'blue', 1]] },
};
// a side's level for a state at date t: each step eases in over w years from its date
export function sideLevel(steps, side, t, w = 0.012) {
  let v = 0, prev = 0;
  for (const [d, s, l] of steps) { const now = s === side ? l : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; }
  return v;
}
// the alliances behind the blocs (Britannica)
export const ALLIANCES = [
  { year: 1879, name: "Aliansi Ganda", who: "Jerman dan Austria-Hungaria" },
  { year: 1882, name: "Aliansi Tiga Serangkai", who: "Italia bergabung dengan Jerman dan Austria-Hungaria" },
  { year: 1894, name: "Aliansi Prancis-Rusia", who: "Prancis dan Rusia" },
  { year: 1904, name: "Entente Cordiale", who: "Britania dan Prancis menyelesaikan sengketa kolonial" },
  { year: 1907, name: "Entente Anglo-Rusia", who: "melengkapi Triple Entente" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "Adipati Agung Franz Ferdinand dibunuh di Sarajevo" },
  { t: D(1914, 7, 5), text: "Jerman menjanjikan dukungan kepada Austria-Hungaria (“cek kosong”)" },
  { t: D(1914, 7, 23), text: "ultimatum Austria-Hongaria kepada Serbia" },
  { t: D(1914, 7, 28), text: "Austria-Hongaria menyatakan perang terhadap Serbia" },
  { t: D(1914, 7, 30), text: "Rusia memerintahkan mobilisasi umum" },
  { t: D(1914, 8, 1), text: "Jerman menyatakan perang terhadap Rusia" },
  { t: D(1914, 8, 3), text: "Jerman menyatakan perang terhadap Prancis; Italia tetap netral" },
  { t: D(1914, 8, 4), text: "Jerman menyerbu Belgia; Inggris menyatakan perang terhadap Jerman" },
  { t: D(1914, 8, 26), text: "Tannenberg: Jerman menghancurkan satu pasukan Rusia di Prusia Timur" },
  { t: D(1914, 9, 6), text: "Pertempuran Marne Pertama menghentikan Jerman sebelum mencapai Paris" },
  { t: D(1914, 10, 29), text: "Kekaisaran Utsmaniyah memasuki perang" },
  { t: D(1914, 11, 22), text: "parit-parit terbentang dari Selat Inggris hingga Swiss" },
  { t: D(1915, 4, 22), text: "Jerman melepaskan gas klorin di Ypres" },
  { t: D(1915, 4, 25), text: "Pendaratan Sekutu di Gallipoli (hingga Januari 1916)" },
  { t: D(1915, 5, 23), text: "Italia menyatakan perang terhadap Austria-Hongaria" },
  { t: D(1915, 10, 14), text: "Bulgaria bergabung dengan Blok Sentral" },
  { t: D(1916, 2, 21), text: "Verdun (hingga Desember 1916)" },
  { t: D(1916, 4, 24), text: "Pemberontakan Paskah di Dublin" },
  { t: D(1916, 7, 1), text: "Somme (sampai November 1916)" },
  { t: D(1916, 8, 27), text: "Rumania bergabung dengan Sekutu" },
  { t: D(1917, 3, 15), text: "Nicholas II turun takhta" },
  { t: D(1917, 4, 6), text: "Amerika Serikat menyatakan perang terhadap Jerman" },
  { t: D(1917, 5, 1), text: "pemberontakan prajurit menyebar di tentara Prancis" },
  { t: D(1917, 10, 24), text: "Caporetto: front Italia jebol" },
  { t: D(1917, 11, 7), text: "kaum Bolshevik merebut kekuasaan di Rusia" },
  { t: D(1918, 3, 3), text: "Perjanjian Brest-Litovsk: Rusia keluar dari perang" },
  { t: D(1918, 3, 21), text: "Ofensif musim semi Jerman: front bergerak lagi" },
  { t: D(1918, 7, 15), text: "Marne Kedua: serangan Jerman yang terakhir gagal" },
  { t: D(1918, 8, 8), text: "Amiens: Seratus Hari Sekutu dimulai" },
  { t: D(1918, 9, 29), text: "Bulgaria menandatangani gencatan senjata" },
  { t: D(1918, 11, 3), text: "Austria-Hungaria menandatangani gencatan senjata; para pelaut memberontak di Kiel" },
  { t: D(1918, 11, 9), text: "Wilhelm II turun takhta; republik Jerman diproklamasikan" },
  { t: D(1918, 11, 11), text: "gencatan senjata" },
];
export const frontEvent = t => last(FRONT_EVENTS, t);
export const SARAJEVO = { lon: 18.41, lat: 43.86, t: D(1914, 6, 28) };
// Germany's sweep through Belgium (the Schlieffen Plan, as carried out), 4 August to 5 September 1914
export const SWEEP = { t0: D(1914, 8, 4), t1: D(1914, 9, 5), pts: [[6.9, 50.9], [5.6, 50.65], [4.4, 50.6], [3.4, 50.1], [2.9, 49.4], [2.6, 48.95]] };
// the Western Front, approximate: as it set in late 1914; at the Germans' deepest, mid-July 1918; at the armistice.
// The same nine points each, so the line can move from one to the next
export const FRONT = {
  set: [D(1914, 9, 15), D(1914, 11, 22)],
  spring: [D(1918, 3, 21), D(1918, 7, 15)],
  hundred: [D(1918, 8, 8), D(1918, 11, 11)],
  l1914: [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [2.95, 49.58], [4.03, 49.25], [5.38, 49.16], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  l1918: [[2.75, 51.13], [2.75, 50.68], [2.5, 49.85], [2.95, 49.45], [3.4, 49.05], [4.3, 49.12], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]],
  lArm: [[3.7, 51.2], [3.8, 50.8], [3.95, 50.45], [4.3, 50.1], [4.85, 49.75], [5.4, 49.5], [5.8, 48.95], [6.6, 48.4], [7.15, 47.55]],
};
// the front's points at date t (null before it starts to set), and how much of it is drawn
export function frontAt(t) {
  if (t < FRONT.set[0]) return null;
  const a = smooth(...FRONT.spring, t), b = smooth(...FRONT.hundred, t);
  const pts = FRONT.l1914.map((p, i) => { const q = FRONT.l1918[i], r = FRONT.lArm[i]; return [p[0] + (q[0] - p[0]) * a + (r[0] - q[0]) * b, p[1] + (q[1] - p[1]) * a + (r[1] - q[1]) * b]; });
  return { pts, grown: smooth(...FRONT.set, t) };
}
export const FRONT_PINS = [
  { key: 'tannenberg', name: "Tannenberg", t: D(1914, 8, 26), lon: 20.1, lat: 53.5 },
  { key: 'marne', name: "Marne", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "Gallipoli", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "Verdun", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
  { key: 'dublin', name: "Dublin", t: D(1916, 4, 24), lon: -6.26, lat: 53.35 },
  { key: 'somme', name: "Somme", t: D(1916, 7, 1), lon: 2.7, lat: 50.0 },
  { key: 'caporetto', name: "Caporetto", t: D(1917, 10, 24), lon: 13.55, lat: 46.25 },
  { key: 'petrograd', name: "Petrograd", t: D(1917, 3, 12), lon: 30.3, lat: 59.9 },
];
// the armed forces mobilized and killed, 1914–1918 (Britannica's table; later estimates differ, notably higher for the
// Ottoman Empire, and the civilian dead are not counted)
export const WW1_TABLE = [
  { name: 'Russia', mob: 12000000, killed: 1700000 },
  { name: 'Germany', mob: 11000000, killed: 1773700 },
  { name: 'France', mob: 8410000, killed: 1357800 },
  { name: "Kekaisaran Britania", mob: 8904467, killed: 908371 },
  { name: "Austria-Hongaria", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "Amerika Serikat", mob: 4355000, killed: 116516 },
  { name: "Kekaisaran Utsmaniyah", mob: 2850000, killed: 325000 },
];
export const WW1_DEAD = { military: 8.5, mobilized: 65 };   // millions, rounded (Britannica: 8,528,831 killed of 65,038,810 mobilized)

// ---------- 8.2 the trench, in cross-section: the defender's war and the weapons meant to break it ----------
// x along the section (m, west to east), y up; the ground's top, west to east: the Allied trench, craters in no man's
// land, the German trench. A schematic: real lines were hundreds of metres apart, with support and reserve trenches behind.
export const TRENCH = {
  top: [[-9, 0], [-6.5, 0], [-6.5, -1.5], [-5.9, -1.5], [-5.9, -0.9], [-5.6, -0.9], [-5.6, 0], [-2.8, 0], [-2.3, -0.35], [-1.6, -0.45], [-1.0, 0],
    [1.3, 0], [1.8, -0.4], [2.5, -0.35], [3.0, 0], [5.6, 0], [5.6, -0.9], [5.9, -0.9], [5.9, -1.5], [6.5, -1.5], [6.5, 0], [9, 0]],
  depth: 2.6, width: 3,
  gas: [0.08, 0.55],      // the cloud drifts west over the run's first half
  tank: [0.42, 0.96], tankX: [-8.4, 4.4],
  shell: 5, mg: 1.5, plane: 15,   // s: a shell every 5 s, a burst every 1.5 s, the aircraft circles twice a run
};
export const groundY = x => { const T = TRENCH.top; if (x <= T[0][0]) return 0; for (let i = 1; i < T.length; i++) { const [a, ya] = T[i - 1], [b, yb] = T[i]; if (x <= b) return b - a < 1e-9 ? Math.max(ya, yb) : ya + (yb - ya) * (x - a) / (b - a); } return 0; };
// what the readout says while each weapon is in play (dates: Britannica)
export const WEAPONS = [
  { key: 'mg', name: "senapan mesin", text: "senapan mesin, kawat, dan artileri memberi keunggulan kepada pihak yang bertahan" },
  { key: 'gas', name: "gas beracun", text: "gas klorin, pertama kali dilepaskan oleh Jerman di Ypres, 22 April 1915" },
  { key: 'tank', name: 'tank', text: "tank, pertama kali dipakai dalam pertempuran di Flers-Courcelette (Somme), 15 September 1916" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "Verdun", when: "Februari–Desember 1916", cas: "sekitar 700,000 orang Prancis dan Jerman" },
  { name: "Somme", when: "Juli–November 1916", cas: "lebih dari 1 juta di kedua pihak" },
  { name: "Somme, hari pertama", when: "1 Juli 1916", cas: "sekitar 57,000 orang Britania (sekitar 19,000 tewas)" },
  { name: "Passchendaele (Ypres Ketiga)", when: "Juli–November 1917", cas: "sekitar 500,000 di kedua pihak (perkiraan beragam)" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "Finlandia", where: isIn("Finlandia"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "Lituania dan Kurlandia", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "Livonia dan Estonia", where: isIn('Latvia', "Estonia"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "Polandia timur", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "Belarus barat", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "Belarus timur", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "Krimea", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "Ukraina selatan dan timur", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "Ukraina barat", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "Utara (Archangel)", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "jalan masuk ke Petrograd", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "gerakan Denikin menuju Moskow", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "Don dan Kuban", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["Georgia", "Armenia", "Azerbaijan"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "Rusia Soviet", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "Petrograd", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "Revolusi Februari dan Oktober (1917)" },
  { key: 'brest', name: "Brest-Litovsk", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "perdamaian Rusia dengan Blok Sentral (3 Maret 1918)" },
  { key: 'moscow', name: "Moskow", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "ibu kota Bolshevik sejak Maret 1918" },
  { key: 'archangel', name: "menuju Archangel", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "pasukan Britania, Prancis, dan Amerika mendarat (Agustus 1918)" },
  { key: 'odessa', name: "Odessa", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "pasukan Prancis mendarat (Desember 1918 – April 1919)" },
  { key: 'warsaw', name: "Warsawa", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "Polandia menghentikan Tentara Merah (Agustus 1920)" },
  { key: 'kronstadt', name: "Kronstadt", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "pemberontakan para pelaut, ditumpas (Maret 1921)" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "Petrograd: kerusuhan roti, pemogokan, garnisun memberontak" },
  { t: D(1917, 3, 12), text: "Soviet Petrograd dan Pemerintahan Sementara sama-sama mengklaim kekuasaan" },
  { t: R17.abdic, text: "Nicholas II turun takhta" },
  { t: D(1917, 4, 16), text: "Lenin kembali: Tesis April" },
  { t: D(1917, 7, 1), text: "ofensif Pemerintahan Sementara gagal" },
  { t: D(1917, 9, 9), text: "upaya kudeta Kornilov; kaum Bolshevik dipersenjatai" },
  { t: R17.oct, text: "kaum Bolshevik merebut kekuasaan (Revolusi Oktober)" },
  { t: D(1917, 12, 20), text: "Cheka, polisi rahasia, didirikan" },
  { t: D(1918, 1, 19), text: "kaum Bolshevik membubarkan Majelis Konstituante yang dipilih secara demokratis" },
  { t: R17.brest, text: "Perjanjian Brest-Litovsk: Rusia melepaskan Polandia, Baltik, Ukraina" },
  { t: D(1918, 7, 17), text: "tsar dan keluarganya ditembak mati di Yekaterinburg" },
  { t: D(1918, 8, 2), text: "pasukan Sekutu mendarat di Archangel" },
  { t: R17.armistice, text: "Kekalahan Jerman: Brest-Litovsk batal; negara-negara baru bermunculan" },
  { t: D(1919, 2, 5), text: "Tentara Merah merebut Kiev" },
  { t: D(1919, 7, 3), text: "Denikin memerintahkan pasukan Putihnya berbaris ke Moskow" },
  { t: D(1919, 10, 14), text: "Pasukan Putih Denikin merebut Oryol, kurang dari 400 km dari Moskow" },
  { t: D(1919, 10, 21), text: "Yudenich mencapai pinggiran Petrograd" },
  { t: D(1920, 5, 7), text: "tentara Polandia merebut Kiev" },
  { t: D(1920, 8, 13), text: "Pertempuran Warsawa memukul mundur Tentara Merah" },
  { t: D(1920, 11, 16), text: "Pasukan Putih terakhir Wrangel mengungsi dari Krimea" },
  { t: R17.kronstadt, text: "para pelaut Kronstadt memberontak" },
  { t: R17.riga, text: "Perdamaian Riga dengan Polandia; Kebijakan Ekonomi Baru (21 Maret)" },
].sort((a, b) => a.t - b.t);
export const russiaEvent = t => last(RU_EVENTS, t);
// what Brest-Litovsk cost the old empire (Britannica): shares of its population, farmland and coal mines, %
export const BREST = { pop: 34, farmland: 32, coal: 89 };
// the Constituent Assembly election, November 1917 (Britannica; percent of the vote, rounded)
export const ASSEMBLY = { sr: 40, bolshevik: 24, seats: 707, bolSeats: 175 };

// ---------- 8.4 the peace of Paris, 1919–1923 (the European map) ----------
export const PEACE = { y0: D(1918, 10, 1), y1: D(1923, 11, 15) };
export const peaceYear = c => PEACE.y0 + (PEACE.y1 - PEACE.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const TREATIES = [
  { key: 'versailles', name: "Versailles", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "Saint-Germain", with: "Austria", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "Neuilly", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "Trianon", with: "Hungaria", t: D(1920, 6, 4) },
  { key: 'sevres', name: "Sèvres", with: "Kekaisaran Ottoman (tidak pernah diratifikasi)", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "Lausanne", with: "Turki (menggantikan Sèvres)", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "Alsace-Lorraine, untuk Prancis", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "Schleswig Utara, untuk Denmark melalui plebisit", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "Silesia Atas bagian timur, untuk Polandia", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "Posen dan Prusia Barat (“Koridor Polandia”), untuk Polandia", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "Memel, di bawah Liga Bangsa-Bangsa, direbut Lituania 1923", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "Saar, di bawah Liga Bangsa-Bangsa sampai 1935", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "Rhineland, didemiliterisasi dan diduduki", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "Jerman (Republik Weimar)", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "Tirol Selatan, Trieste, dan Istria, untuk Italia", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "Istria, untuk Italia", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "Transilvania, untuk Rumania", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "Bessarabia, untuk Rumania", where: isIn("Moldova"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "Thrace Barat, untuk Yunani", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "Suriah dan Lebanon, mandat Prancis", where: isIn("Suriah", "Lebanon"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "Irak dan Transyordania, mandat Britania", where: isIn("Irak", "Yordania"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "Turki, perbatasannya diakui di Lausanne", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "Cekoslowakia", where: isIn('Czechia', "Slovakia"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "Austria", where: isIn("Austria"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "Hungaria", where: isIn("Hungaria"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "Yugoslavia (Kerajaan Serbia, Kroasia, dan Slovenia)", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "Finlandia", where: isIn("Finlandia"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "Estonia", where: isIn("Estonia"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "Negara Bebas Irlandia", where: isIn("Irlandia"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "Versailles", t: T.versailles, lon: 2.13, lat: 48.8, what: "Jerman menandatangani perjanjian (28 Juni 1919)" },
  { key: 'geneva', name: "Jenewa", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "Sidang Majelis pertama Liga Bangsa-Bangsa (November 1920)" },
  { key: 'fiume', name: "Fiume", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "D’Annunzio merebut kota itu untuk Italia (September 1919)" },
  { key: 'ruhr', name: "Ruhr", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "Prancis dan Belgia menduduki wilayah itu karena reparasi tak terbayar (Januari 1923)" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "Cekoslovakia menyatakan kemerdekaan" },
  { t: D(1918, 11, 11), text: "gencatan senjata; Polandia lahir kembali" },
  { t: D(1918, 12, 1), text: "Kerajaan Serbia, Kroasia, dan Slovenia diproklamasikan" },
  { t: D(1919, 1, 18), text: "Konferensi Perdamaian Paris dibuka" },
  { t: T.versailles, text: "Perjanjian Versailles" },
  { t: T.stgermain, text: "Saint-Germain: Austria tidak boleh bersatu dengan Jerman" },
  { t: D(1919, 11, 19), text: "Senat AS menolak perjanjian dan Liga Bangsa-Bangsa" },
  { t: T.neuilly, text: "Neuilly: Bulgaria kehilangan pesisir Aegea" },
  { t: D(1920, 1, 10), text: "Liga Bangsa-Bangsa terbentuk" },
  { t: D(1920, 4, 25), text: "San Remo: Suriah dan Lebanon untuk Prancis; Irak dan Palestina untuk Britania" },
  { t: T.trianon, text: "Trianon: Hungaria kehilangan hampir tiga perempat wilayahnya" },
  { t: D(1921, 5, 5), text: "Jadwal London: reparasi sebesar 132 miliar mark emas" },
  { t: D(1922, 12, 6), text: "Negara Bebas Irlandia" },
  { t: D(1923, 1, 11), text: "Prancis dan Belgia menduduki Ruhr" },
  { t: T.lausanne, text: "Lausanne: perbatasan Turki diakui" },
  { t: D(1923, 10, 29), text: "Republik Turki diproklamasikan" },
  { t: D(1923, 11, 15), text: "Hiperinflasi Jerman memuncak: satu dolar seharga 4.2 triliun mark" },
].sort((a, b) => a.t - b.t);
export const peaceEvent = t => last(PEACE_EVENTS, t);
// the Treaty of Versailles (Britannica): land and people lost, the army capped, Article 231
export const VERSAILLES = { signed: T.versailles, landLost: 13, popLost: 10, army: 100000, article: 231 };   // %, %, men
// Trianon: the share of the prewar kingdom (with Croatia) that Hungary lost, land and people (Britannica; figures vary
// with what is counted)
export const TRIANON = { land: 72, pop: 64 };   // % lost
// reparations, billions of gold marks (London Schedule 1921; Young Plan 1929, about 112 billion over 59 years;
// Lausanne 1932: a final 3 billion, never paid). Germany paid in all roughly 20 billion (estimates vary).
export const REPARATIONS = [
  { year: 1921, plan: "Jadwal Pembayaran London", what: "total ditetapkan sebesar 132 miliar mark emas", total: 132 },
  { year: 1924, plan: "Rencana Dawes", what: "pembayaran dijadwalkan ulang, naik dari 1 menjadi 2.5 miliar per tahun; pinjaman AS untuk Jerman", total: null },
  { year: 1929, plan: "Rencana Young", what: "total dipangkas menjadi sekitar 112 miliar, dibayar selama 59 tahun", total: 112 },
  { year: 1931, plan: "Moratorium Hoover", what: "jeda setahun untuk semua utang perang dan reparasi", total: null },
  { year: 1932, plan: "Konferensi Lausanne", what: "pembayaran akhir sebesar 3 miliar, tidak pernah dibayar", total: 3 },
];
export const PAID = 20;   // billion gold marks, roughly
export const HYPER = { t: D(1923, 11, 15), marks: 4.2e12, prewar: 4.2 };   // marks to the dollar: November 1923, and 1914

// ---------- 8.5 the slump: unemployment, 1929–1933 ----------
// Germany: trade-union members unemployed; Britain: insured workers unemployed; United States: the civilian labor force
// (Eichengreen and Hatton, Interwar Unemployment in International Perspective, 1988, table 1.1, from Galenson and
// Zellner; US: Lebergott). Measured differently, so compare each country's rise, not the levels across countries.
export const UNEMP = {
  years: [1929, 1930, 1931, 1932, 1933],
  series: [
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "anggota serikat buruh" },
    { key: 'uk', name: "Britania", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "pekerja yang diasuransikan" },
    { key: 'us', name: "Amerika Serikat", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "angkatan kerja" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "Kejatuhan bursa New York, Oktober 1929; pinjaman AS untuk Jerman mengering" },
  { t: 1930, text: "Tarif Smoot–Hawley AS (Juni 1930); negara lain membalas" },
  { t: 1931, text: "Credit-Anstalt Austria bangkrut (Mei 1931); Britania meninggalkan standar emas (September)" },
  { t: 1932, text: "Pengangguran Jerman memuncak; Nazi menjadi partai terbesar (Juli 1932)" },
  { t: 1933, text: "Hitler menjadi kanselir (Januari 1933); New Deal Roosevelt" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "Hungaria", t: D(1920, 3, 1), who: "Laksamana Horthy, bupati", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "Mussolini, setelah Pawai ke Roma; negara satu partai pada 1926", lon: 13, lat: 42.6 },
  { key: 'albania', name: "Albania", t: D(1925, 1, 31), who: "Ahmed Zogu (Raja Zog sejak 1928)", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "kudeta Piłsudski", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "Portugal", t: D(1926, 5, 28), who: "kudeta militer; Estado Novo Salazar sejak 1933", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "kudeta Smetona", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "Yugoslavia", t: D(1929, 1, 6), who: "kediktatoran kerajaan Raja Alexander", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "Hitler, kanselir; Undang-Undang Pemberdayaan, Maret 1933", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "Austria", t: D(1933, 3, 4), who: "Dollfuss memerintah tanpa parlemen", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "Estonia", t: D(1934, 3, 12), who: "Päts", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "Ulmanis", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "kudeta militer; kemudian Raja Boris III", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "Metaxas", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "kediktatoran kerajaan Raja Carol II", lon: 25, lat: 45.9 },
  { key: 'czech', name: "Cekoslowakia", t: D(1939, 3, 15), who: "diduduki dan dibagi oleh Jerman", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["Hungaria"], italy: ['Italy'], albania: ["Albania"], poland: ['Poland'], portugal: ["Portugal"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["Austria"], estonia: ["Estonia"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "Moldova"], czech: ['Czechia', "Slovakia"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "Irlandia", 'France', "Belgia", "Belanda", "Swiss", 'Denmark', "Norwegia", "Swedia", "Finlandia"];
export const SOVIET = USSR;
export const dictNow = y => last(DICTS.map(d => ({ ...d })), y);
// the Soviet state in numbers the page quotes (Britannica; estimates)
export const STALIN = { plan1: 1928, collectives: [D(1929, 12, 27), 1937], purge: [1936, 1938], purgeShot: 0.68, gulag1939: 1.3, holodomor: [3.5, 5] };   // millions: shot in 1937–1938 (NKVD records, about 680,000); gulag population about 1.3 million in 1939; Ukrainian famine dead, most estimates

// ---------- 8.7, 8.8 and the cover: the Axis rise and fall in Europe, 1936–1945 ----------
export const AXIS = { a0: D(1936, 3, 1), a1: D(1939, 10, 6), b0: D(1939, 8, 25), b1: D(1945, 5, 9) };
// the cover (peak) runs from the Rhineland to the height of conquest; 8.7 to the outbreak and the partition of Poland; 8.8 the war
export const axisWindow = look => look.pre > 0.5 ? [AXIS.a0, AXIS.a1] : look.war > 0.5 ? [AXIS.b0, AXIS.b1] : look.peak > 0.5 ? [AXIS.a0, AXIS_PEAK] : [AXIS.a0, AXIS.b1];
// the date the map last drew (set by world.js each frame), for the plates, which see only the clock
export const NOW = { axis: AXIS.a0 };
export const axisDate = (c, look = {}) => { const [a, b] = axisWindow(look); return a + (b - a) * arc(frac(c / RUN), 0.03, 0.82, 0.9); };
// unoccupied (Vichy) France, July 1940 to November 1942 (approximate demarcation line)
const VICHY = [[0.2, 47.1], [2.5, 46.9], [6.1, 46.4], [7.7, 43.8], [3.2, 42.4], [-0.2, 42.7], [-0.4, 44.6], [0.1, 46.4]];
// what the Axis held by December 1941 in the Soviet Union, and the 1942 drive to Stalingrad and the Caucasus
const EAST41 = [[20, 60], [30.6, 60.2], [33, 58], [35, 56.6], [36.4, 55.6], [36, 54], [36.2, 52.5], [37.6, 50.6], [39, 48.5], [39.8, 47.1], [38, 45], [33, 44], [28, 45], [20, 45]];
const EAST42 = [[37.6, 50.6], [39.3, 51.8], [41.5, 50], [44.6, 48.8], [46.5, 46], [46.6, 43.3], [44.5, 43], [40, 43.3], [37.5, 44.6], [38, 45], [39.8, 47.1], [39, 48.5]];
const BIALYSTOK = t => t.country === 'Poland' && t.lon > 22.3 && t.lat > 52.6;
const KRESY = t => BIALYSTOK(t) || (t.country === 'Belarus' && t.lon < 27.6) || (t.country === 'Ukraine' && t.lon < 26.4 && t.lat > 48.3);
// the Allied and neutral ground (blue the Allies and the liberated; dark the Soviet Union while it was Germany's partner,
// with what it annexed, and Vichy France): a status from each date, first match wins
export const AXIS_BASE = [
  { name: "Britania", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "Prancis yang tak diduduki (Vichy)", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "Afrika Utara Prancis", where: isIn("Aljazair", "Maroko", "Tunisia"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "Polandia timur, milik Soviet sejak September 1939", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "Uni Soviet", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "negara-negara Baltik, dianeksasi Uni Soviet", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "Besarabia, dianeksasi Uni Soviet", where: isIn("Moldova"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "Norwegia dan Denmark", where: isIn("Norwegia", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "Negara-Negara Rendah", where: isIn("Belanda", "Belgia"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "Yugoslavia", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "Cekoslowakia", where: isIn('Czechia', "Slovakia"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "Italia, berganti pihak", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "Rumania, berganti pihak", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "Bulgaria, berganti pihak", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "Albania", where: isIn("Albania"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "Jerman dan Austria, diduduki", where: isIn('Germany', "Austria"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "Italia selatan", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "Italia tengah", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "Italia utara", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "Austria", where: isIn("Austria"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "Sudetenland", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "Bohemia, Moravia, dan Slovakia", where: isIn('Czechia', "Slovakia"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "Memel", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "Albania", where: isIn("Albania"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "Polandia barat dan tengah", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "Polandia timur (milik Soviet sejak September 1939)", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "Norwegia", where: isIn("Norwegia"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "Belanda dan Belgia", where: isIn("Belanda", "Belgia"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "Prancis yang diduduki", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "Prancis Vichy, diduduki", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "Tunisia", where: isIn("Tunisia"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "Hungaria", where: isIn("Hungaria"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "Yugoslavia", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "Krimea", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "negara-negara Baltik", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "Besarabia", where: isIn("Moldova"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "Belarus dan Ukraina barat", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "Rusia barat dan Ukraina timur", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "menuju Stalingrad dan Kaukasus", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "Finlandia (berperang dengan Uni Soviet)", where: isIn("Finlandia"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "Rhineland", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "Hitler memiliterisasi kembali Rhineland" },
  { key: 'guernica', name: "Guernica", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "pesawat pengebom Jerman dan Italia menghancurkan kota itu demi Franco" },
  { key: 'munich', name: "München", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "Perjanjian Munich: Sudetenland untuk Jerman" },
  { key: 'pact', name: "Moskow", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "Pakta Nazi–Soviet" },
  { key: 'dunkirk', name: "Dunkirk", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "sekitar 338,000 tentara Sekutu dievakuasi ke Britania" },
  { key: 'london', name: "London", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "Blitz (September 1940 – Mei 1941)" },
  { key: 'stalingrad', name: "Stalingrad", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "Tentara Keenam Jerman menyerah" },
  { key: 'kursk', name: "Kursk", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "ofensif Jerman yang terakhir di timur gagal" },
  { key: 'normandy', name: "Normandia", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "D-Day: Sekutu mendarat di Prancis" },
  { key: 'berlin', name: "Berlin", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "tentara Soviet merebut Berlin; Hitler bunuh diri (30 April)" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "Italia menyerbu Etiopia; sanksi Liga gagal" },
  { t: D(1936, 7, 17), text: "Perang Saudara Spanyol dimulai; Jerman dan Italia mendukung Franco" },
  { t: D(1936, 10, 25), text: "Poros Roma–Berlin" },
  { t: D(1938, 3, 12), text: "Jerman menganeksasi Austria (Anschluss)" },
  { t: D(1939, 3, 15), text: "Jerman menduduki Praha: Munich dilanggar" },
  { t: D(1939, 3, 31), text: "Britania dan Prancis menjamin Polandia" },
  { t: D(1939, 4, 7), text: "Italia menyerbu Albania" },
  { t: D(1939, 9, 1), text: "Jerman menyerbu Polandia; Inggris dan Prancis menyatakan perang (3 September)" },
  { t: D(1939, 9, 17), text: "Uni Soviet menyerbu Polandia timur" },
  { t: D(1940, 4, 9), text: "Jerman menyerbu Denmark dan Norwegia" },
  { t: D(1940, 5, 10), text: "Jerman menyerang Negara-Negara Rendah dan Prancis; Churchill menjadi perdana menteri" },
  { t: D(1940, 6, 22), text: "Prancis menandatangani gencatan senjata; Vichy memerintah wilayah selatan" },
  { t: D(1940, 7, 10), text: "Pertempuran Britania dimulai" },
  { t: D(1941, 4, 6), text: "Jerman menyerbu Yugoslavia dan Yunani" },
  { t: D(1941, 6, 22), text: "Operasi Barbarossa: Jerman menyerbu Uni Soviet" },
  { t: D(1941, 12, 5), text: "serangan balik Soviet di depan Moskow" },
  { t: D(1941, 12, 11), text: "Jerman menyatakan perang terhadap Amerika Serikat" },
  { t: D(1942, 11, 8), text: "Pendaratan Sekutu di Afrika Utara; Jerman menduduki Prancis Vichy" },
  { t: D(1943, 7, 10), text: "Sekutu mendarat di Sisilia" },
  { t: D(1943, 9, 8), text: "Italia menyerah; Jerman menduduki wilayah utara" },
  { t: D(1944, 6, 22), text: "Operasi Bagration menghancurkan Grup Tentara Tengah Jerman" },
  { t: D(1944, 8, 25), text: "Paris dibebaskan" },
  { t: D(1945, 5, 8), text: "Jerman menyerah tanpa syarat" },
].sort((a, b) => a.t - b.t);
export const axisEvent = t => last(AXIS_EVENTS, t);
// the war's toll, rounded; every figure is an estimate and the ranges are wide (Britannica; USHMM; Our World in Data)
export const WW2 = { dead: [70, 85], ussr: [24, 27], germany: [6.6, 8.8], poland: [5.6, 5.8], yugo: [1.0, 1.7], uk: [0.45, 0.45], france: [0.55, 0.6], italy: [0.45, 0.5], dunkirk: 338000, blitz: 43000 };   // millions; Dunkirk men; Blitz dead (about 43,000 civilians)

// ---------- 8.9 the Holocaust, 1933–1945 (the European map, centre and east) ----------
export const HOLO = { y0: D(1933, 1, 1), y1: D(1945, 5, 9) };
export const holoYear = c => HOLO.y0 + (HOLO.y1 - HOLO.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// the five killing centers in occupied Poland, with the USHMM's estimates of the Jews murdered in each; when the
// killing began. (USHMM: about 2.7 million Jews were murdered at the killing centers.)
export const CENTERS = [
  { key: 'chelmno', name: "Chełmno", t: D(1941, 12, 8), when: "Desember 1941", lon: 18.73, lat: 52.15, n: "sedikitnya 152,000" },
  { key: 'belzec', name: "Bełżec", t: D(1942, 3, 17), when: "Maret 1942", lon: 23.46, lat: 50.37, n: "sekitar 435,000" },
  { key: 'sobibor', name: "Sobibór", t: D(1942, 5, 1), when: "Mei 1942", lon: 23.59, lat: 51.45, n: "sedikitnya 167,000" },
  { key: 'treblinka', name: "Treblinka", t: D(1942, 7, 23), when: "Juli 1942", lon: 22.05, lat: 52.63, n: "sekitar 925,000" },
  { key: 'auschwitz', name: "Auschwitz-Birkenau", t: D(1942, 3, 1), when: "awal 1942", lon: 19.18, lat: 50.03, n: "sekitar 1 juta" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "Nuremberg", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "Undang-Undang Nuremberg mencabut kewarganegaraan kaum Yahudi" },
  { key: 'vienna', name: "Wina", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "Kristallnacht: sinagoge dibakar di seluruh Jerman dan Austria" },
  { key: 'lodz', name: "Łódź", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "ghetto Łódź ditutup rapat" },
  { key: 'warsaw', name: "Warsawa", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "ghetto Warsawa ditutup rapat; pemberontakannya, April 1943" },
  { key: 'babyn', name: "Babyn Yar", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "Unit-unit Jerman menembak mati 33,771 orang Yahudi dari Kyiv dalam dua hari" },
  { key: 'wannsee', name: "Wannsee", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "para pejabat mengoordinasikan “Solusi Akhir”" },
  { key: 'copenhagen', name: "Kopenhagen", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "Orang Denmark menyeberangkan sekitar 7,200 orang Yahudi ke Swedia agar selamat" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "Hitler menjadi kanselir" },
  { t: D(1933, 4, 1), text: "boikot nasional terhadap toko-toko Yahudi; orang Yahudi disingkirkan dari dinas sipil" },
  { t: D(1935, 9, 15), text: "Undang-Undang Nuremberg" },
  { t: D(1938, 11, 9), text: "Kristallnacht; sekitar 30,000 pria Yahudi dikirim ke kamp konsentrasi" },
  { t: D(1939, 9, 1), text: "Jerman menyerbu Polandia: sekitar 2 juta orang Yahudi berada di bawah kekuasaan Jerman" },
  { t: D(1939, 10, 1), text: "“Aktion T4”: pembunuhan terhadap penyandang disabilitas dimulai" },
  { t: D(1940, 4, 30), text: "ghetto Łódź ditutup rapat" },
  { t: D(1940, 11, 15), text: "ghetto Warsawa ditutup rapat" },
  { t: D(1941, 6, 22), text: "invasi ke Uni Soviet: Einsatzgruppen menembak mati orang Yahudi di belakang garis depan" },
  { t: D(1941, 9, 29), text: "Babyn Yar" },
  { t: D(1941, 12, 8), text: "pembunuhan dengan gas dimulai di Chełmno" },
  { t: D(1942, 1, 20), text: "Konferensi Wannsee" },
  { t: D(1942, 3, 17), text: "Operasi Reinhard: Bełżec, lalu Sobibór dan Treblinka" },
  { t: D(1942, 7, 22), text: "deportasi dari ghetto Warsawa ke Treblinka dimulai" },
  { t: D(1943, 4, 19), text: "pemberontakan ghetto Warsawa" },
  { t: D(1943, 10, 1), text: "penyelamatan orang Yahudi Denmark" },
  { t: D(1944, 5, 15), text: "sekitar 437,000 orang Yahudi dideportasi dari Hungaria, sebagian besar ke Auschwitz" },
  { t: D(1944, 7, 23), text: "pasukan Soviet mencapai Majdanek" },
  { t: D(1945, 1, 27), text: "pasukan Soviet membebaskan Auschwitz" },
  { t: D(1945, 4, 15), text: "pasukan Britania memasuki Bergen-Belsen" },
  { t: D(1945, 5, 8), text: "Jerman menyerah" },
];
export const holoEvent = t => last(HOLO_EVENTS, t);
// the Holocaust's toll (USHMM): about 6 million Jews, about two of every three of the 9 million Jews of prewar Europe;
// the Nazis' other victims, estimates (millions)
export const HOLOCAUST = { jews: 6, prewar: 9, roma: [0.25, 0.5], disabled: 0.25, sovietPOW: 3, poles: 1.8, hungary: 437000, danes: 7200, babyn: 33771 };

// ---------- 8.10 the new physics, the arts, and women's lives, 1895–1950 (a timeline) ----------
export const TL = { from: 1895, to: 1950 };
export const tlYear = c => TL.from + (TL.to - TL.from) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
// row 0 science (red), 1 thought and the arts (blue), 2 society (dark) (Britannica)
export const CULTURE = [
  { row: 0, y: 1900, name: "Planck: energi datang dalam kuanta" },
  { row: 0, y: 1905, name: "Einstein: relativitas khusus" },
  { row: 0, y: 1911, name: "Rutherford: inti atom" },
  { row: 0, y: 1913, name: "Model atom Bohr" },
  { row: 0, y: 1915, name: "Einstein: relativitas umum" },
  { row: 0, y: 1926, name: "Persamaan gelombang Schrödinger" },
  { row: 0, y: 1927, name: "Heisenberg: prinsip ketidakpastian" },
  { row: 0, y: 1938, name: "Hahn dan Strassmann membelah inti uranium" },
  { row: 0, y: 1942, name: "Reaktor Fermi: reaksi berantai pertama" },
  { row: 0, y: 1945, name: "bom atom" },
  { row: 1, y: 1900, name: "Freud, The Interpretation of Dreams" },
  { row: 1, y: 1907, name: "Picasso, Les Demoiselles d’Avignon: kubisme" },
  { row: 1, y: 1916, name: "Dada, di Cabaret Voltaire, Zürich" },
  { row: 1, y: 1919, name: "Bauhaus, Weimar" },
  { row: 1, y: 1922, name: "Ulysses karya Joyce; The Waste Land karya Eliot" },
  { row: 1, y: 1924, name: "Manifesto Surealis karya Breton" },
  { row: 1, y: 1929, name: "Remarque, All Quiet on the Western Front" },
  { row: 1, y: 1937, name: "Picasso, Guernica" },
  { row: 1, y: 1943, name: "Sartre, Being and Nothingness" },
  { row: 2, y: 1906, name: "Finlandia: perempuan memilih, yang pertama di Eropa" },
  { row: 2, y: 1913, name: "Norwegia: perempuan memilih" },
  { row: 2, y: 1918, name: "Britania (perempuan di atas 30 tahun), Jerman: perempuan memilih" },
  { row: 2, y: 1928, name: "Britania: hak pilih perempuan dengan syarat yang setara" },
  { row: 2, y: 1944, name: "Prancis: perempuan memperoleh hak pilih" },
];
export const ROWS = ['science', "pemikiran dan seni", "perempuan dan masyarakat"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "hampir satu juta" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "persaingan imperial", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "sistem aliansi", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "militerisme dan rencana perang", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "Perang Dunia I", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "Revolusi Rusia", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "penyelesaian Versailles", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "utang perang dan reparasi", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "appeasement", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "fasisme dan Nazisme", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "Depresi Besar", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "Perang Dunia II", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "Holocaust", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "Eropa yang terbelah", col: 5, row: 2.5, kind: 'result' },
];
export const LINKS = [
  ['imperial', 'ww1'], ['alliances', 'ww1'], ['militarism', 'ww1'], ['nationalism', 'ww1'],
  ['ww1', 'russia'], ['ww1', 'versailles'], ['ww1', 'debts'],
  ['russia', 'appease'], ['versailles', 'appease'], ['russia', 'fascism'], ['versailles', 'fascism'], ['debts', 'depression'],
  ['depression', 'fascism'], ['fascism', 'ww2'], ['appease', 'ww2'], ['ww2', 'holocaust'], ['ww2', 'coldwar'],
];
const STEP = 0.045;   // each link grows in its own slot; the chain stands by 0.82, then sinks away (0.9–0.98)
export const linkU = (c, i) => { const u = frac(c / RUN), s = 0.04 + STEP * i; return smooth(s, s + 0.05, u) * (1 - smooth(0.9, 0.98, u)); };
// a box stands from the start (a first cause) or rises as the first arrow into it arrives
export const nodeU = (c, key) => { const i = LINKS.findIndex(l => l[1] === key), u = frac(c / RUN), s = i < 0 ? 0.01 : 0.04 + STEP * i + 0.045; return smooth(s, s + 0.03, u) * (1 - smooth(0.9, 0.98, u)); };
export const linkNow = c => { const u = frac(c / RUN); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.04 + STEP * i) k = i; }); return k; };
export const nodeOf = key => CHAIN.find(n => n.key === key);
