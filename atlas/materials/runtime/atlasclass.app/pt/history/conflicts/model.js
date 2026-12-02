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
const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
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
const AH_LANDS = ["Áustria", "Hungria", 'Czechia', "Eslováquia", "Eslovênia", 'Croatia', "Bósnia e Herz."];
const RU_LANDS = ['Russia', "Finlândia", "Estônia", 'Latvia', 'Lithuania', 'Belarus', 'Ukraine', "Moldávia", "Geórgia", "Armênia", "Azerbaijão", "Cazaquistão"];
const YUGO = ["Eslovênia", 'Croatia', "Bósnia e Herz.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["Estônia", 'Latvia', 'Lithuania'];
const USSR = ['Russia', 'Ukraine', 'Belarus', "Cazaquistão", "Geórgia", "Armênia", "Azerbaijão"];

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
  if (["Síria", "Iraque", "Jordânia", "Líbano"].includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "Irlanda"].includes(c)) return 'uk';
  return { Belgium: 'be', Portugal: 'pt' }[c] || null;
}
// each state's course: [date, side, level] (red: the Central Powers' bloc; blue: the Entente's; 0.4 allied in peace,
// 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915; Russia leaves in 1918. The
// defeated stay red to the armistice, so the end of the run shows both blocs.
export const SIDES = {
  de: { name: 'Germany', cap: [13.4, 52.5], steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "Áustria-Hungria", cap: [16.4, 48.2], steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', cap: [12.5, 41.9], steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "Império Otomano", cap: [28.97, 41.0], steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', cap: [23.3, 42.7], steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', cap: [2.35, 48.86], steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', cap: [30.3, 59.9], steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]] },
  uk: { name: "Grã-Bretanha", cap: [-0.13, 51.5], steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', cap: [20.46, 44.8], steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', cap: [18.9, 42.4], steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "Bélgica", cap: [4.35, 50.85], steps: [[D(1914, 8, 4), 'blue', 1]] },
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
  { year: 1879, name: "Dupla Aliança", who: "Alemanha e Áustria-Hungria" },
  { year: 1882, name: "Tríplice Aliança", who: "A Itália se junta à Alemanha e à Áustria-Hungria" },
  { year: 1894, name: "Aliança Franco-Russa", who: "França e Rússia" },
  { year: 1904, name: "Entente Cordiale", who: "A Grã-Bretanha e a França resolvem disputas coloniais" },
  { year: 1907, name: "Entente Anglo-Russa", who: "completa a Tríplice Entente" },
];
export const FRONT_EVENTS = [
  { t: D(1914, 6, 28), text: "o arquiduque Francisco Ferdinando é assassinado em Sarajevo" },
  { t: D(1914, 7, 5), text: "A Alemanha promete apoio à Áustria-Hungria (o “cheque em branco”)" },
  { t: D(1914, 7, 23), text: "ultimato da Áustria-Hungria à Sérvia" },
  { t: D(1914, 7, 28), text: "a Áustria-Hungria declara guerra à Sérvia" },
  { t: D(1914, 7, 30), text: "a Rússia ordena a mobilização geral" },
  { t: D(1914, 8, 1), text: "a Alemanha declara guerra à Rússia" },
  { t: D(1914, 8, 3), text: "a Alemanha declara guerra à França; a Itália permanece neutra" },
  { t: D(1914, 8, 4), text: "a Alemanha invade a Bélgica; a Grã-Bretanha declara guerra à Alemanha" },
  { t: D(1914, 8, 26), text: "Tannenberg: a Alemanha destrói um exército russo na Prússia Oriental" },
  { t: D(1914, 9, 6), text: "a Primeira Batalha do Marne detém os alemães antes de Paris" },
  { t: D(1914, 10, 29), text: "o Império Otomano entra na guerra" },
  { t: D(1914, 11, 22), text: "as trincheiras vão do Canal da Mancha à Suíça" },
  { t: D(1915, 4, 22), text: "A Alemanha lança gás cloro em Ypres" },
  { t: D(1915, 4, 25), text: "desembarques aliados em Galípoli (até janeiro de 1916)" },
  { t: D(1915, 5, 23), text: "a Itália declara guerra à Áustria-Hungria" },
  { t: D(1915, 10, 14), text: "a Bulgária se une às Potências Centrais" },
  { t: D(1916, 2, 21), text: "Verdun (até dezembro de 1916)" },
  { t: D(1916, 4, 24), text: "a Revolta da Páscoa em Dublim" },
  { t: D(1916, 7, 1), text: "o Somme (até novembro de 1916)" },
  { t: D(1916, 8, 27), text: "a Romênia se une aos Aliados" },
  { t: D(1917, 3, 15), text: "Nicolau II abdica" },
  { t: D(1917, 4, 6), text: "os Estados Unidos declaram guerra à Alemanha" },
  { t: D(1917, 5, 1), text: "motins se espalham pelo exército francês" },
  { t: D(1917, 10, 24), text: "Caporetto: a frente italiana se rompe" },
  { t: D(1917, 11, 7), text: "os bolcheviques tomam o poder na Rússia" },
  { t: D(1918, 3, 3), text: "Tratado de Brest-Litovsk: a Rússia sai da guerra" },
  { t: D(1918, 3, 21), text: "Ofensiva de primavera da Alemanha: a frente volta a se mover" },
  { t: D(1918, 7, 15), text: "o Segundo Marne: o último ataque alemão fracassa" },
  { t: D(1918, 8, 8), text: "Amiens: começam os Cem Dias dos Aliados" },
  { t: D(1918, 9, 29), text: "A Bulgária assina um armistício" },
  { t: D(1918, 11, 3), text: "A Áustria-Hungria assina um armistício; marinheiros se amotinam em Kiel" },
  { t: D(1918, 11, 9), text: "Guilherme II abdica; é proclamada uma república alemã" },
  { t: D(1918, 11, 11), text: "o armistício" },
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
  { key: 'marne', name: "o Marne", t: D(1914, 9, 6), lon: 3.3, lat: 48.95 },
  { key: 'gallipoli', name: "Galípoli", t: D(1915, 4, 25), end: D(1916, 1, 9), lon: 26.3, lat: 40.2 },
  { key: 'verdun', name: "Verdun", t: D(1916, 2, 21), lon: 5.39, lat: 49.16 },
  { key: 'dublin', name: "Dublim", t: D(1916, 4, 24), lon: -6.26, lat: 53.35 },
  { key: 'somme', name: "o Somme", t: D(1916, 7, 1), lon: 2.7, lat: 50.0 },
  { key: 'caporetto', name: "Caporetto", t: D(1917, 10, 24), lon: 13.55, lat: 46.25 },
  { key: 'petrograd', name: "Petrogrado", t: D(1917, 3, 12), lon: 30.3, lat: 59.9 },
];
// the armed forces mobilized and killed, 1914–1918 (Britannica's table; later estimates differ, notably higher for the
// Ottoman Empire, and the civilian dead are not counted)
export const WW1_TABLE = [
  { name: 'Russia', mob: 12000000, killed: 1700000 },
  { name: 'Germany', mob: 11000000, killed: 1773700 },
  { name: 'France', mob: 8410000, killed: 1357800 },
  { name: "Império Britânico", mob: 8904467, killed: 908371 },
  { name: "Áustria-Hungria", mob: 7800000, killed: 1200000 },
  { name: 'Italy', mob: 5615000, killed: 650000 },
  { name: "Estados Unidos", mob: 4355000, killed: 116516 },
  { name: "Império Otomano", mob: 2850000, killed: 325000 },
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
  { key: 'mg', name: "metralhadora", text: "metralhadoras, arame e artilharia davam vantagem a quem defendia" },
  { key: 'gas', name: "gás venenoso", text: "gás cloro, lançado pela primeira vez pela Alemanha em Ypres, 22 de abril de 1915" },
  { key: 'tank', name: 'tank', text: "tanques, em batalha pela primeira vez em Flers-Courcelette (Somme), 15 de setembro de 1916" },
];
export const trenchPhase = c => { const u = frac(c / RUN); return u >= TRENCH.tank[0] + 0.04 && u < TRENCH.tank[1] ? WEAPONS[2] : u >= TRENCH.gas[0] && u < TRENCH.gas[1] ? WEAPONS[1] : WEAPONS[0]; };
// the battles the page's table gives (Britannica; casualties are killed, wounded, missing and captured, rounded)
export const BATTLES = [
  { name: "Verdun", when: "fevereiro–dezembro de 1916", cas: "cerca de 700,000 franceses e alemães" },
  { name: "o Somme", when: "julho–novembro de 1916", cas: "mais de 1 milhão nos dois lados" },
  { name: "o Somme, primeiro dia", when: "1 de julho de 1916", cas: "cerca de 57,000 britânicos (uns 19,000 mortos)" },
  { name: "Passchendaele (Terceiro Ypres)", when: "julho–novembro de 1917", cas: "cerca de 500,000 nos dois lados (as estimativas variam)" },
];

// ---------- 8.3 the Russian Revolution and civil war, 1917–1921 (the European map, east) ----------
export const RUSSIA = { y0: D(1917, 3, 1), y1: D(1921, 4, 1) };
export const russiaYear = c => RUSSIA.y0 + (RUSSIA.y1 - RUSSIA.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const R17 = { feb: D(1917, 3, 8), abdic: D(1917, 3, 15), oct: D(1917, 11, 7), brest: D(1918, 3, 3), armistice: D(1918, 11, 11), nep: D(1921, 3, 21), kronstadt: D(1921, 3, 1), riga: D(1921, 3, 18), ussr: D(1922, 12, 30), lenin: D(1924, 1, 21) };
// who held each region, step by step: red the Bolsheviks; blue the Whites and the Allied interventions; dark the
// Central Powers' occupation; base the Provisional Government (1917) and the new independent states. First match wins.
// Approximate: the civil war's fronts moved constantly; these are the main swings.
export const RU_REGIONS = [
  { key: 'finland', name: "Finlândia", where: isIn("Finlândia"), steps: [[1917, 'base'], [D(1917, 12, 6), 'base']] },
  { key: 'baltic-w', name: "Lituânia e Curlândia", where: t => t.country === 'Lithuania' || (t.country === 'Latvia' && t.lon < 24.3), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'baltic-e', name: "Livônia e Estônia", where: isIn('Latvia', "Estônia"), steps: [[1917, 'base'], [D(1918, 2, 25), 'dark'], [R17.armistice, 'base']] },
  { key: 'poland', name: 'Poland', where: t => t.country === 'Poland' && !(t.lon > 21.5 && t.lat > 51), steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'poland-e', name: "leste da Polônia", where: isIn('Poland'), steps: [[1917, 'dark'], [R17.armistice, 'base'], [D(1920, 7, 25), 'red'], [D(1920, 8, 25), 'base']] },
  { key: 'belarus-w', name: "oeste da Bielorrússia", where: t => t.country === 'Belarus' && t.lon < 28.6, steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red'], [D(1919, 8, 8), 'base'], [D(1920, 7, 11), 'red'], [D(1920, 10, 12), 'base']] },
  { key: 'belarus', name: "leste da Bielorrússia", where: isIn('Belarus'), steps: [[1917, 'base'], [R17.oct, 'red'], [R17.brest, 'dark'], [D(1918, 12, 15), 'red']] },
  { key: 'crimea', name: "Crimeia", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, steps: [[1917, 'base'], [R17.brest, 'dark'], [R17.armistice, 'blue'], [D(1920, 11, 16), 'red']] },
  { key: 'ukraine-se', name: "sul e leste da Ucrânia", where: t => t.country === 'Ukraine' && (t.lon > 33 || t.lat < 47.5), steps: [[1917, 'base'], [D(1918, 1, 20), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 6, 25), 'blue'], [D(1920, 1, 5), 'red']] },
  { key: 'ukraine-w', name: "oeste da Ucrânia", where: t => t.country === 'Ukraine' && t.lon < 26.4, steps: [[1917, 'dark'], [R17.armistice, 'base']] },
  { key: 'ukraine', name: 'Ukraine', where: isIn('Ukraine'), steps: [[1917, 'base'], [D(1918, 2, 8), 'red'], [R17.brest, 'dark'], [D(1919, 2, 5), 'red'], [D(1919, 8, 31), 'blue'], [D(1919, 12, 16), 'red'], [D(1920, 5, 7), 'base'], [D(1920, 6, 12), 'red']] },
  { key: 'north', name: "o Norte (Arcangel)", where: t => t.country === 'Russia' && t.lat > 61.5 && t.lon > 33, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1918, 8, 2), 'blue'], [D(1920, 2, 21), 'red']] },
  { key: 'yudenich', name: "as proximidades de Petrogrado", where: t => t.country === 'Russia' && t.lon < 30.8 && t.lat > 57.6 && t.lat < 59.8, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 10, 12), 'blue'], [D(1919, 11, 14), 'red']] },
  { key: 'moscow-drive', name: "o avanço de Denikin sobre Moscou", where: t => t.country === 'Russia' && t.lat >= 51.4 && t.lat < 53.2 && t.lon > 34 && t.lon < 41, steps: [[1917, 'base'], [R17.oct, 'red'], [D(1919, 9, 20), 'blue'], [D(1919, 11, 15), 'red']] },
  { key: 'south', name: "o Don e o Kuban", where: t => (t.country === 'Russia' && t.lat < 51.4 && t.lon > 36) || ["Geórgia", "Armênia", "Azerbaijão"].includes(t.country), steps: [[1917, 'base'], [D(1918, 1, 1), 'blue'], [D(1920, 3, 27), 'red']] },
  { key: 'russia', name: "Rússia Soviética", where: t => t.country === 'Russia' && !(t.lon < 23 && t.lat < 56), steps: [[1917, 'base'], [R17.oct, 'red']] },
];
export const RU_PINS = [
  { key: 'petrograd', name: "Petrogrado", t: R17.feb, lon: 30.3, lat: 59.9, pal: 'red', what: "as Revoluções de Fevereiro e de Outubro (1917)" },
  { key: 'brest', name: "Brest-Litovsk", t: R17.brest, lon: 23.7, lat: 52.1, pal: 'dark', what: "a paz da Rússia com as Potências Centrais (3 de março de 1918)" },
  { key: 'moscow', name: "Moscou", t: D(1918, 3, 12), lon: 37.6, lat: 55.75, pal: 'red', what: "a capital bolchevique desde março de 1918" },
  { key: 'archangel', name: "rumo a Arcangel", t: D(1918, 8, 2), lon: 40.5, lat: 63.4, pal: 'blue', what: "tropas britânicas, francesas e americanas desembarcam (agosto de 1918)" },
  { key: 'odessa', name: "Odessa", t: D(1918, 12, 18), lon: 30.7, lat: 46.5, pal: 'blue', what: "tropas francesas desembarcam (dezembro de 1918 – abril de 1919)" },
  { key: 'warsaw', name: "Varsóvia", t: D(1920, 8, 13), lon: 21.0, lat: 52.2, pal: 'ink', what: "A Polônia detém o Exército Vermelho (agosto de 1920)" },
  { key: 'kronstadt', name: "Kronstadt", t: R17.kronstadt, lon: 29.77, lat: 60.0, pal: 'ink', what: "a revolta dos marinheiros, esmagada (março de 1921)" },
];
export const RU_EVENTS = [
  { t: R17.feb, text: "Petrogrado: motins do pão, greves, amotinamento da guarnição" },
  { t: D(1917, 3, 12), text: "o Soviete de Petrogrado e o Governo Provisório reivindicam o poder" },
  { t: R17.abdic, text: "Nicolau II abdica" },
  { t: D(1917, 4, 16), text: "Lênin volta: as Teses de Abril" },
  { t: D(1917, 7, 1), text: "a ofensiva do Governo Provisório fracassa" },
  { t: D(1917, 9, 9), text: "tentativa de golpe de Kornilov; os bolcheviques armados" },
  { t: R17.oct, text: "os bolcheviques tomam o poder (a Revolução de Outubro)" },
  { t: D(1917, 12, 20), text: "é fundada a Tcheka, a polícia secreta" },
  { t: D(1918, 1, 19), text: "os bolcheviques fecham a Assembleia Constituinte eleita" },
  { t: R17.brest, text: "Tratado de Brest-Litovsk: a Rússia cede a Polônia, o Báltico e a Ucrânia" },
  { t: D(1918, 7, 17), text: "o czar e sua família são fuzilados em Ecaterimburgo" },
  { t: D(1918, 8, 2), text: "tropas aliadas desembarcam em Arcangel" },
  { t: R17.armistice, text: "Derrota da Alemanha: Brest-Litovsk é anulado; surgem novos Estados" },
  { t: D(1919, 2, 5), text: "o Exército Vermelho toma Kiev" },
  { t: D(1919, 7, 3), text: "Denikin ordena que seus Brancos marchem sobre Moscou" },
  { t: D(1919, 10, 14), text: "Os Brancos de Denikin tomam Oryol, a menos de 400 km de Moscou" },
  { t: D(1919, 10, 21), text: "Yudenich chega aos arredores de Petrogrado" },
  { t: D(1920, 5, 7), text: "o exército polonês toma Kiev" },
  { t: D(1920, 8, 13), text: "a Batalha de Varsóvia faz o Exército Vermelho recuar" },
  { t: D(1920, 11, 16), text: "os últimos Brancos de Wrangel evacuam a Crimeia" },
  { t: R17.kronstadt, text: "os marinheiros de Kronstadt se revoltam" },
  { t: R17.riga, text: "Paz de Riga com a Polônia; a Nova Política Econômica (21 de março)" },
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
  { key: 'versailles', name: "Versalhes", with: 'Germany', t: D(1919, 6, 28) },
  { key: 'stgermain', name: "Saint-Germain", with: "Áustria", t: D(1919, 9, 10) },
  { key: 'neuilly', name: "Neuilly", with: 'Bulgaria', t: D(1919, 11, 27) },
  { key: 'trianon', name: "Trianon", with: "Hungria", t: D(1920, 6, 4) },
  { key: 'sevres', name: "Sèvres", with: "o Império Otomano (nunca ratificado)", t: D(1920, 8, 10) },
  { key: 'lausanne', name: "Lausanne", with: "Turquia (substituindo Sèvres)", t: D(1923, 7, 24) },
];
const T = Object.fromEntries(TREATIES.map(x => [x.key, x.t]));
// each region's steps: blue a new (successor) state; red land taken from the defeated (by a neighbour, a plebiscite,
// the League, or as a mandate); dark the defeated states; first match wins (Britannica, by treaty)
export const PEACE_REGIONS = [
  { key: 'alsace', name: "Alsácia-Lorena, para a França", where: t => t.country === 'France' && t.lon > 5.9 && t.lat > 47.4 && t.lat < 49.6, steps: [[1918, null], [D(1918, 11, 22), 'red']] },
  { key: 'schleswig', name: "Schleswig do Norte, para a Dinamarca por plebiscito", where: t => t.country === 'Denmark' && t.lat < 55.5 && t.lon < 10, steps: [[1918, null], [D(1920, 2, 10), 'red']] },
  { key: 'silesia', name: "leste da Alta Silésia, para a Polônia", where: t => t.country === 'Poland' && t.lat < 50.8 && t.lon > 18 && t.lon < 19.2, steps: [[1918, null], [D(1922, 6, 20), 'red']] },
  { key: 'corridor', name: "Posen e Prússia Ocidental (o “Corredor Polonês”), para a Polônia", where: t => t.country === 'Poland' && polity1914(t) === 'de', steps: [[1918, null], [T.versailles, 'red']] },
  { key: 'memel', name: "Memel, sob a Liga, tomada pela Lituânia em 1923", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, steps: [[1918, null], [D(1920, 2, 15), 'red']] },
  { key: 'saar', name: "o Sarre, sob a Liga até 1935", where: t => t.country === 'Germany' && t.lon < 7.4 && t.lat < 49.65 && t.lat > 49.1, steps: [[1918, 'dark'], [D(1920, 1, 10), 'red']] },
  { key: 'rhineland', name: "a Renânia, desmilitarizada e ocupada", where: t => t.country === 'Germany' && t.lon < 7.9 && t.lat > 49.0 && t.lat < 51.8, steps: [[1918, 'dark'], [D(1918, 12, 1), 'base']] },
  { key: 'germany', name: "Alemanha (a República de Weimar)", where: isIn('Germany'), steps: [[1918, 'dark']] },
  { key: 'tyrol', name: "Tirol do Sul, Trieste e Ístria, para a Itália", where: t => t.country === 'Italy' && polity1914(t) === 'ah', steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'istria', name: "Ístria, para a Itália", where: t => t.country === 'Croatia' && t.lon < 14.3 && t.lat < 45.5, steps: [[1918, null], [T.stgermain, 'red']] },
  { key: 'transylvania', name: "Transilvânia, para a Romênia", where: t => t.country === 'Romania' && polity1914(t) === 'ah', steps: [[1918, null], [T.trianon, 'red']] },
  { key: 'bessarabia', name: "Bessarábia, para a Romênia", where: isIn("Moldávia"), steps: [[1918, null], [D(1918, 4, 9), 'red']] },
  { key: 'thrace', name: "Trácia Ocidental, para a Grécia", where: t => t.country === 'Greece' && t.lon > 24.6 && t.lat > 40.75 && t.lat < 41.8, steps: [[1918, 'dark'], [T.neuilly, 'red']] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), steps: [[1918, 'dark']] },
  { key: 'syria', name: "Síria e Líbano, mandatos franceses", where: isIn("Síria", "Líbano"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'iraq', name: "Iraque e Transjordânia, mandatos britânicos", where: isIn("Iraque", "Jordânia"), steps: [[1918, 'dark'], [D(1920, 4, 25), 'red']] },
  { key: 'turkey', name: "Turquia, suas fronteiras reconhecidas em Lausanne", where: isIn('Turkey'), steps: [[1918, 'dark'], [T.lausanne, 'blue']] },
  { key: 'czech', name: "Tchecoslováquia", where: isIn('Czechia', "Eslováquia"), steps: [[1918, null], [D(1918, 10, 28), 'blue']] },
  { key: 'austria', name: "Áustria", where: isIn("Áustria"), steps: [[1918, null], [D(1918, 11, 12), 'blue']] },
  { key: 'hungary', name: "Hungria", where: isIn("Hungria"), steps: [[1918, null], [D(1918, 11, 16), 'blue']] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'yugo', name: "Iugoslávia (o Reino dos Sérvios, Croatas e Eslovenos)", where: t => YUGO.includes(t.country), steps: [[1918, null], [D(1918, 12, 1), 'blue']] },
  { key: 'finland', name: "Finlândia", where: isIn("Finlândia"), steps: [[1918, 'blue']] },
  { key: 'estonia', name: "Estônia", where: isIn("Estônia"), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'latvia', name: 'Latvia', where: isIn('Latvia'), steps: [[1918, null], [D(1918, 11, 18), 'blue']] },
  { key: 'lithuania', name: 'Lithuania', where: isIn('Lithuania'), steps: [[1918, null], [D(1918, 11, 11), 'blue']] },
  { key: 'ireland', name: "o Estado Livre Irlandês", where: isIn("Irlanda"), steps: [[1918, null], [D(1922, 12, 6), 'blue']] },
];
export const PEACE_PINS = [
  { key: 'versailles', name: "Versalhes", t: T.versailles, lon: 2.13, lat: 48.8, what: "A Alemanha assina o tratado (28 de junho de 1919)" },
  { key: 'geneva', name: "Genebra", t: D(1920, 11, 15), lon: 6.14, lat: 46.2, what: "a primeira Assembleia da Liga das Nações (novembro de 1920)" },
  { key: 'fiume', name: "Fiume", t: D(1919, 9, 12), lon: 14.44, lat: 45.33, what: "D’Annunzio toma a cidade para a Itália (setembro de 1919)" },
  { key: 'ruhr', name: "o Ruhr", t: D(1923, 1, 11), lon: 7.1, lat: 51.45, what: "a França e a Bélgica o ocupam por causa das reparações não pagas (janeiro de 1923)" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 10, 28), text: "A Tchecoslováquia declara independência" },
  { t: D(1918, 11, 11), text: "o armistício; a Polônia renasce" },
  { t: D(1918, 12, 1), text: "é proclamado o Reino dos Sérvios, Croatas e Eslovenos" },
  { t: D(1919, 1, 18), text: "abre a Conferência de Paz de Paris" },
  { t: T.versailles, text: "o Tratado de Versalhes" },
  { t: T.stgermain, text: "Saint-Germain: a Áustria não pode se unir à Alemanha" },
  { t: D(1919, 11, 19), text: "o Senado dos EUA rejeita o tratado e a Liga" },
  { t: T.neuilly, text: "Neuilly: a Bulgária perde sua costa do Egeu" },
  { t: D(1920, 1, 10), text: "a Liga das Nações é criada" },
  { t: D(1920, 4, 25), text: "San Remo: Síria e Líbano para a França; Iraque e Palestina para a Grã-Bretanha" },
  { t: T.trianon, text: "Trianon: a Hungria perde quase três quartos de suas terras" },
  { t: D(1921, 5, 5), text: "o Cronograma de Londres: reparações de 132 bilhões de marcos-ouro" },
  { t: D(1922, 12, 6), text: "o Estado Livre Irlandês" },
  { t: D(1923, 1, 11), text: "a França e a Bélgica ocupam o Ruhr" },
  { t: T.lausanne, text: "Lausanne: as fronteiras da Turquia são reconhecidas" },
  { t: D(1923, 10, 29), text: "é proclamada a República da Turquia" },
  { t: D(1923, 11, 15), text: "A hiperinflação alemã atinge o pico: um dólar custa 4.2 trilhões de marcos" },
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
  { year: 1921, plan: "Cronograma de Pagamentos de Londres", what: "total fixado em 132 bilhões de marcos-ouro", total: 132 },
  { year: 1924, plan: "Plano Dawes", what: "pagamentos reescalonados, subindo de 1 a 2.5 bilhões por ano; empréstimos dos EUA à Alemanha", total: null },
  { year: 1929, plan: "Plano Young", what: "total reduzido para cerca de 112 bilhões, pagos em 59 anos", total: 112 },
  { year: 1931, plan: "Moratória Hoover", what: "uma pausa de um ano em todas as dívidas de guerra e reparações", total: null },
  { year: 1932, plan: "Conferência de Lausanne", what: "uma última parcela de 3 bilhões, nunca paga", total: 3 },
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
    { key: 'de', name: 'Germany', pal: 'red', v: [13.3, 22.7, 34.3, 43.8, 36.2], of: "filiados a sindicatos" },
    { key: 'uk', name: "Grã-Bretanha", pal: 'blue', v: [10.4, 16.1, 21.3, 22.1, 19.9], of: "trabalhadores segurados" },
    { key: 'us', name: "Estados Unidos", pal: 'dark', v: [3.2, 8.7, 15.9, 23.6, 24.9], of: "a força de trabalho" },
  ],
};
// Germany's registered unemployed, annual averages, millions (Statistisches Jahrbuch)
export const DE_REGISTERED = [1.9, 3.1, 4.5, 5.6, 4.8];
export const slumpYear = c => 1929 + 4.999 * arc(frac(c / RUN), 0.04, 0.8, 0.9);   // runs 1929 → the end of 1933
export const unempAt = (s, y) => { const i = UNEMP.years.indexOf(y); return s.v[i]; };
export const DEP = { crash: D(1929, 10, 24), creditAnstalt: D(1931, 5, 11), hoover: D(1931, 6, 20), ukGold: D(1931, 9, 21), nationalGov: D(1931, 8, 24), popFront: D(1936, 6, 4), keynes: 1936, smoot: D(1930, 6, 17) };
export const SLUMP_EVENTS = [
  { t: 1929, text: "a quebra de Nova York, outubro de 1929; os empréstimos dos EUA à Alemanha secam" },
  { t: 1930, text: "a tarifa Smoot–Hawley dos EUA (junho de 1930); outros países retaliam" },
  { t: 1931, text: "O Credit-Anstalt da Áustria quebra (maio de 1931); a Grã-Bretanha abandona o ouro (setembro)" },
  { t: 1932, text: "O desemprego alemão atinge o pico; os nazistas tornam-se o maior partido (julho de 1932)" },
  { t: 1933, text: "Hitler é chanceler (janeiro de 1933); o New Deal de Roosevelt" },
];

// ---------- 8.6 the retreat of democracy, 1919–1939 (the European map) ----------
export const DICT = { y0: D(1919, 1, 1), y1: D(1939, 4, 15) };
export const dictYear = c => DICT.y0 + (DICT.y1 - DICT.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// each state's turn from a parliamentary government (blue) to a dictatorship (red): who and when (Britannica). The
// Soviet Union (dark) was a one-party communist dictatorship throughout. Spain is red under Primo de Rivera, blue in the
// Second Republic, and red again as Franco's Nationalists spread from 1936.
export const DICTS = [
  { key: 'hungary', name: "Hungria", t: D(1920, 3, 1), who: "Almirante Horthy, regente", lon: 19.2, lat: 47.1 },
  { key: 'italy', name: 'Italy', t: D(1922, 10, 31), who: "Mussolini, depois da Marcha sobre Roma; Estado de partido único em 1926", lon: 13, lat: 42.6 },
  { key: 'albania', name: "Albânia", t: D(1925, 1, 31), who: "Ahmed Zogu (rei Zog a partir de 1928)", lon: 20.1, lat: 41.1 },
  { key: 'poland', name: 'Poland', t: D(1926, 5, 12), who: "golpe de Piłsudski", lon: 19.5, lat: 52.2 },
  { key: 'portugal', name: "Portugal", t: D(1926, 5, 28), who: "um golpe militar; o Estado Novo de Salazar a partir de 1933", lon: -8.2, lat: 39.6 },
  { key: 'lithuania', name: 'Lithuania', t: D(1926, 12, 17), who: "golpe de Smetona", lon: 23.9, lat: 55.3 },
  { key: 'yugo', name: "Iugoslávia", t: D(1929, 1, 6), who: "ditadura real do rei Alexandre", lon: 19.5, lat: 44.2 },
  { key: 'germany', name: 'Germany', t: D(1933, 1, 30), who: "Hitler, chanceler; a Lei de Plenos Poderes, março de 1933", lon: 10.3, lat: 51.2 },
  { key: 'austria', name: "Áustria", t: D(1933, 3, 4), who: "Dollfuss governa sem parlamento", lon: 14.2, lat: 47.4 },
  { key: 'estonia', name: "Estônia", t: D(1934, 3, 12), who: "Päts", lon: 25.8, lat: 58.7 },
  { key: 'latvia', name: 'Latvia', t: D(1934, 5, 15), who: "Ulmanis", lon: 25, lat: 56.9 },
  { key: 'bulgaria', name: 'Bulgaria', t: D(1934, 5, 19), who: "um golpe militar; depois o rei Boris III", lon: 25.2, lat: 42.6 },
  { key: 'greece', name: 'Greece', t: D(1936, 8, 4), who: "Metaxas", lon: 22.2, lat: 39.4 },
  { key: 'romania', name: 'Romania', t: D(1938, 2, 10), who: "ditadura real do rei Carol II", lon: 25, lat: 45.9 },
  { key: 'czech', name: "Tchecoslováquia", t: D(1939, 3, 15), who: "ocupada e repartida pela Alemanha", lon: 16.5, lat: 49.6 },
];
export const SPAIN = { primo: D(1923, 9, 13), republic: D(1931, 4, 14), war: D(1936, 7, 17), franco: D(1939, 4, 1), seed: [-3.7, 42.3] };
export const DICT_STATES = { hungary: ["Hungria"], italy: ['Italy'], albania: ["Albânia"], poland: ['Poland'], portugal: ["Portugal"], lithuania: ['Lithuania'], yugo: YUGO, germany: ['Germany'], austria: ["Áustria"], estonia: ["Estônia"], latvia: ['Latvia'], bulgaria: ['Bulgaria'], greece: ['Greece'], romania: ['Romania', "Moldávia"], czech: ['Czechia', "Eslováquia"] };
// the democracies that lasted to 1939
export const STAYED = ['United Kingdom', "Irlanda", 'France', "Bélgica", "Países Baixos", "Suíça", 'Denmark', "Noruega", "Suécia", "Finlândia"];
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
  { name: "Grã-Bretanha", where: isIn('United Kingdom'), steps: [[1936, 'blue']] },
  { name: "França não ocupada (Vichy)", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1936, 'blue']] },
  { name: "Norte da África Francês", where: isIn("Argélia", "Marrocos", "Tunísia"), steps: [[1936, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "leste da Polônia, soviético desde setembro de 1939", where: KRESY, steps: [[1936, null], [D(1939, 9, 17), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "a União Soviética", where: t => USSR.includes(t.country), steps: [[1936, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "os Estados bálticos, anexados pela União Soviética", where: t => BALTIC.includes(t.country), steps: [[1936, null], [D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "Bessarábia, anexada pela União Soviética", where: isIn("Moldávia"), steps: [[1936, null], [D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[1936, null], [D(1939, 9, 1), 'blue']] },
  { name: "Noruega e Dinamarca", where: isIn("Noruega", 'Denmark'), steps: [[1936, null], [D(1940, 4, 9), 'blue']] },
  { name: "os Países Baixos", where: isIn("Países Baixos", "Bélgica"), steps: [[1936, null], [D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[1936, null], [D(1940, 10, 28), 'blue']] },
  { name: "Iugoslávia", where: t => YUGO.includes(t.country), steps: [[1936, null], [D(1941, 4, 6), 'blue']] },
  { name: "Tchecoslováquia", where: isIn('Czechia', "Eslováquia"), steps: [[1936, null], [D(1945, 1, 1), 'blue']] },
  { name: "Itália, mudou de lado", where: isIn('Italy'), steps: [[1936, null], [D(1943, 10, 13), 'blue']] },
  { name: "Romênia, mudou de lado", where: isIn('Romania'), steps: [[1936, null], [D(1944, 8, 23), 'blue']] },
  { name: "Bulgária, mudou de lado", where: isIn('Bulgaria'), steps: [[1936, null], [D(1944, 9, 9), 'blue']] },
  { name: "Albânia", where: isIn("Albânia"), steps: [[1936, null], [D(1944, 11, 29), 'blue']] },
  { name: "Alemanha e Áustria, ocupadas", where: isIn('Germany', "Áustria"), steps: [[1936, null], [D(1945, 3, 25), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over `on` and lost over `off` (from `back`, or toward `seed` when
// `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1933, 1933], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "sul da Itália", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1936, 1936], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "centro da Itália", where: t => t.country === 'Italy' && t.lat < 44, on: [1936, 1936], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "norte da Itália", where: isIn('Italy'), on: [1936, 1936], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'austria', name: "Áustria", where: isIn("Áustria"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "os Sudetos", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "Boêmia, Morávia e Eslováquia", where: isIn('Czechia', "Eslováquia"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'memel', name: "Memel", where: t => t.country === 'Lithuania' && t.lon < 21.6 && t.lat > 55.3, on: [D(1939, 3, 23), D(1939, 3, 24)], seed: [21.1, 55.7], off: [D(1945, 1, 20), D(1945, 1, 28)], back: [22, 55.5] },
  { key: 'albania', name: "Albânia", where: isIn("Albânia"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: "Polônia ocidental e central", where: t => t.country === 'Poland' && !BIALYSTOK(t), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "leste da Polônia (soviético a partir de setembro de 1939)", where: KRESY, on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "Noruega", where: isIn("Noruega"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "os Países Baixos e a Bélgica", where: isIn("Países Baixos", "Bélgica"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
  { key: 'france', name: "França ocupada", where: t => t.country === 'France' && !inPoly(VICHY, t.lon, t.lat), on: [D(1940, 5, 13), D(1940, 6, 22)], seed: [4.95, 49.7], off: [D(1944, 6, 6), D(1944, 9, 15)], back: [-0.6, 49.3] },
  { key: 'vichy', name: "França de Vichy, ocupada", where: t => t.country === 'France', on: [D(1942, 11, 11), D(1942, 11, 12)], seed: [3, 46], off: [D(1944, 8, 15), D(1944, 9, 10)], back: [6.5, 43.2] },
  { key: 'tunisia', name: "Tunísia", where: isIn("Tunísia"), on: [D(1942, 11, 9), D(1942, 11, 25)], seed: [10.2, 36.8], off: [D(1943, 3, 20), D(1943, 5, 13)], back: [10, 33] },
  { key: 'hungary', name: "Hungria", where: isIn("Hungria"), on: [D(1940, 11, 20), D(1940, 11, 21)], seed: [19, 47.5], off: [D(1944, 10, 1), D(1945, 4, 4)], back: [22, 47] },
  { key: 'romania', name: 'Romania', where: isIn('Romania'), on: [D(1940, 11, 23), D(1940, 11, 24)], seed: [26.1, 44.4], off: [D(1944, 8, 20), D(1944, 9, 5)], back: [28, 47] },
  { key: 'bulgaria', name: 'Bulgaria', where: isIn('Bulgaria'), on: [D(1941, 3, 1), D(1941, 3, 2)], seed: [23.3, 42.7], off: [D(1944, 9, 5), D(1944, 9, 16)], back: [28, 43.5] },
  { key: 'yugo', name: "Iugoslávia", where: t => YUGO.includes(t.country), on: [D(1941, 4, 6), D(1941, 4, 17)], seed: [15, 46], off: [D(1944, 9, 20), D(1945, 5, 15)], back: [22.5, 44] },
  { key: 'greece', name: 'Greece', where: isIn('Greece'), on: [D(1941, 4, 6), D(1941, 6, 1)], seed: [22.5, 41.3], off: [D(1944, 9, 20), D(1944, 11, 4)], back: [23.7, 38] },
  { key: 'crimea', name: "Crimeia", where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4, on: [D(1941, 9, 26), D(1942, 7, 4)], seed: [33.5, 46.1], off: [D(1944, 4, 8), D(1944, 5, 12)], back: [34.5, 46.1] },
  { key: 'baltic', name: "os Estados bálticos", where: t => BALTIC.includes(t.country), on: [D(1941, 6, 22), D(1941, 8, 28)], seed: [21.5, 55.5], off: [D(1944, 7, 13), D(1944, 10, 15)], back: [28, 56] },
  { key: 'moldova', name: "Bessarábia", where: isIn("Moldávia"), on: [D(1941, 7, 2), D(1941, 7, 26)], seed: [27.5, 47.5], off: [D(1944, 4, 1), D(1944, 8, 24)], back: [30, 47] },
  { key: 'east41w', name: "Bielorrússia e oeste da Ucrânia", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat) && t.lon < 30.6, on: [D(1941, 6, 22), D(1941, 9, 19)], seed: [24, 52], off: [D(1943, 12, 24), D(1944, 7, 28)], back: [31, 51] },
  { key: 'east41e', name: "oeste da Rússia e leste da Ucrânia", where: t => ['Russia', 'Ukraine', 'Belarus'].includes(t.country) && inPoly(EAST41, t.lon, t.lat), on: [D(1941, 7, 10), D(1941, 12, 5)], seed: [30.5, 52], off: [D(1943, 2, 16), D(1943, 12, 1)], back: [39, 50] },
  { key: 'east42', name: "em direção a Stalingrado e ao Cáucaso", where: t => ['Russia', 'Ukraine'].includes(t.country) && inPoly(EAST42, t.lon, t.lat), on: [D(1942, 6, 28), D(1942, 9, 13)], seed: [38.5, 49.5], off: [D(1942, 11, 19), D(1943, 3, 1)], back: [45, 48] },
  { key: 'finland', name: "Finlândia (em guerra com a União Soviética)", where: isIn("Finlândia"), on: [D(1941, 6, 25), D(1941, 6, 26)], seed: [25, 61], off: [D(1944, 9, 19), D(1944, 9, 20)], back: [30, 62] },
];
// the Axis's greatest extent in Europe: November 1942 (the front at Stalingrad and in the Caucasus; Vichy occupied)
export const AXIS_PEAK = D(1942, 11, 19);   // the day the Soviet counteroffensive at Stalingrad began
export const AXIS_PINS = [
  { key: 'rhine', name: "a Renânia", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "Hitler remilitariza a Renânia" },
  { key: 'guernica', name: "Guernica", t: D(1937, 4, 26), lon: -2.68, lat: 43.31, pal: 'ink', what: "bombardeiros alemães e italianos destroem a cidade para Franco" },
  { key: 'munich', name: "Munique", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "o Acordo de Munique: os Sudetos para a Alemanha" },
  { key: 'pact', name: "Moscou", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "o Pacto Nazi-Soviético" },
  { key: 'dunkirk', name: "Dunquerque", t: D(1940, 5, 26), lon: 2.37, lat: 51.03, pal: 'blue', what: "cerca de 338,000 soldados aliados evacuados para a Grã-Bretanha" },
  { key: 'london', name: "Londres", t: D(1940, 9, 7), lon: -0.13, lat: 51.5, pal: 'blue', what: "a Blitz (setembro de 1940 – maio de 1941)" },
  { key: 'stalingrad', name: "Stalingrado", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "o Sexto Exército alemão se rende" },
  { key: 'kursk', name: "Kursk", t: D(1943, 7, 5), lon: 36.2, lat: 51.7, pal: 'blue', what: "a última ofensiva alemã no leste fracassa" },
  { key: 'normandy', name: "Normandia", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "Dia D: os Aliados desembarcam na França" },
  { key: 'berlin', name: "Berlim", t: D(1945, 4, 16), lon: 13.4, lat: 52.5, pal: 'blue', what: "o exército soviético toma Berlim; suicídio de Hitler (30 de abril)" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1935, 10, 3), text: "a Itália invade a Etiópia; as sanções da Liga fracassam" },
  { t: D(1936, 7, 17), text: "começa a Guerra Civil Espanhola; a Alemanha e a Itália apoiam Franco" },
  { t: D(1936, 10, 25), text: "o Eixo Roma–Berlim" },
  { t: D(1938, 3, 12), text: "a Alemanha anexa a Áustria (o Anschluss)" },
  { t: D(1939, 3, 15), text: "A Alemanha ocupa Praga: Munique é rompido" },
  { t: D(1939, 3, 31), text: "A Grã-Bretanha e a França garantem a Polônia" },
  { t: D(1939, 4, 7), text: "A Itália invade a Albânia" },
  { t: D(1939, 9, 1), text: "a Alemanha invade a Polônia; Grã-Bretanha e França declaram guerra (3 de setembro)" },
  { t: D(1939, 9, 17), text: "a União Soviética invade o leste da Polônia" },
  { t: D(1940, 4, 9), text: "a Alemanha invade a Dinamarca e a Noruega" },
  { t: D(1940, 5, 10), text: "A Alemanha ataca os Países Baixos, a Bélgica e a França; Churchill é primeiro-ministro" },
  { t: D(1940, 6, 22), text: "a França assina um armistício; Vichy governa o sul" },
  { t: D(1940, 7, 10), text: "começa a Batalha da Grã-Bretanha" },
  { t: D(1941, 4, 6), text: "a Alemanha invade a Iugoslávia e a Grécia" },
  { t: D(1941, 6, 22), text: "Operação Barbarossa: a Alemanha invade a União Soviética" },
  { t: D(1941, 12, 5), text: "a contraofensiva soviética diante de Moscou" },
  { t: D(1941, 12, 11), text: "A Alemanha declara guerra aos Estados Unidos" },
  { t: D(1942, 11, 8), text: "Desembarques aliados no norte da África; a Alemanha ocupa a França de Vichy" },
  { t: D(1943, 7, 10), text: "os Aliados desembarcam na Sicília" },
  { t: D(1943, 9, 8), text: "A Itália se rende; a Alemanha ocupa o norte" },
  { t: D(1944, 6, 22), text: "a Operação Bagration destrói o Grupo de Exércitos Centro alemão" },
  { t: D(1944, 8, 25), text: "Paris libertada" },
  { t: D(1945, 5, 8), text: "A Alemanha se rende incondicionalmente" },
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
  { key: 'chelmno', name: "Chełmno", t: D(1941, 12, 8), when: "dezembro de 1941", lon: 18.73, lat: 52.15, n: "pelo menos 152,000" },
  { key: 'belzec', name: "Bełżec", t: D(1942, 3, 17), when: "março de 1942", lon: 23.46, lat: 50.37, n: "cerca de 435,000" },
  { key: 'sobibor', name: "Sobibór", t: D(1942, 5, 1), when: "maio de 1942", lon: 23.59, lat: 51.45, n: "pelo menos 167,000" },
  { key: 'treblinka', name: "Treblinka", t: D(1942, 7, 23), when: "julho de 1942", lon: 22.05, lat: 52.63, n: "cerca de 925,000" },
  { key: 'auschwitz', name: "Auschwitz-Birkenau", t: D(1942, 3, 1), when: "início de 1942", lon: 19.18, lat: 50.03, n: "cerca de 1 milhão" },
];
export const CENTERS_TOTAL = 2.7;   // million (USHMM)
// the steps the page traces, and where they happened (USHMM; Britannica)
export const HOLO_PINS = [
  { key: 'nuremberg', name: "Nuremberg", t: D(1935, 9, 15), lon: 11.08, lat: 49.45, pal: 'ink', what: "as Leis de Nuremberg retiram a cidadania dos judeus" },
  { key: 'vienna', name: "Viena", t: D(1938, 11, 9), lon: 16.37, lat: 48.21, pal: 'ink', what: "Noite dos Cristais: sinagogas incendiadas em toda a Alemanha e a Áustria" },
  { key: 'lodz', name: "Łódź", t: D(1940, 4, 30), lon: 19.46, lat: 51.76, pal: 'ink', what: "o gueto de Łódź é isolado" },
  { key: 'warsaw', name: "Varsóvia", t: D(1940, 11, 15), lon: 21.0, lat: 52.23, pal: 'ink', what: "o gueto de Varsóvia é isolado; sua revolta, abril de 1943" },
  { key: 'babyn', name: "Babi Yar", t: D(1941, 9, 29), lon: 30.45, lat: 50.47, pal: 'ink', what: "unidades alemãs fuzilam 33,771 judeus de Kiev em dois dias" },
  { key: 'wannsee', name: "Wannsee", t: D(1942, 1, 20), lon: 13.17, lat: 52.43, pal: 'ink', what: "autoridades coordenam a “Solução Final”" },
  { key: 'copenhagen', name: "Copenhague", t: D(1943, 10, 1), lon: 12.57, lat: 55.68, pal: 'blue', what: "Os dinamarqueses levam cerca de 7,200 judeus em barcos para a segurança na Suécia" },
];
export const HOLO_EVENTS = [
  { t: D(1933, 1, 30), text: "Hitler torna-se chanceler" },
  { t: D(1933, 4, 1), text: "um boicote nacional às lojas judaicas; judeus expurgados do serviço público" },
  { t: D(1935, 9, 15), text: "as Leis de Nuremberg" },
  { t: D(1938, 11, 9), text: "Noite dos Cristais; cerca de 30,000 homens judeus enviados a campos de concentração" },
  { t: D(1939, 9, 1), text: "A Alemanha invade a Polônia: cerca de 2 milhões de judeus sob domínio alemão" },
  { t: D(1939, 10, 1), text: "“Aktion T4”: começa o assassinato de pessoas com deficiência" },
  { t: D(1940, 4, 30), text: "o gueto de Łódź é isolado" },
  { t: D(1940, 11, 15), text: "o gueto de Varsóvia é isolado" },
  { t: D(1941, 6, 22), text: "a invasão da União Soviética: os Einsatzgruppen fuzilam judeus atrás da frente" },
  { t: D(1941, 9, 29), text: "Babi Yar" },
  { t: D(1941, 12, 8), text: "começam as câmaras de gás em Chełmno" },
  { t: D(1942, 1, 20), text: "a Conferência de Wannsee" },
  { t: D(1942, 3, 17), text: "Operação Reinhard: Bełżec, depois Sobibór e Treblinka" },
  { t: D(1942, 7, 22), text: "começam as deportações do gueto de Varsóvia para Treblinka" },
  { t: D(1943, 4, 19), text: "a revolta do gueto de Varsóvia" },
  { t: D(1943, 10, 1), text: "o resgate dos judeus da Dinamarca" },
  { t: D(1944, 5, 15), text: "cerca de 437,000 judeus deportados da Hungria, a maioria para Auschwitz" },
  { t: D(1944, 7, 23), text: "Tropas soviéticas chegam a Majdanek" },
  { t: D(1945, 1, 27), text: "Tropas soviéticas libertam Auschwitz" },
  { t: D(1945, 4, 15), text: "Tropas britânicas entram em Bergen-Belsen" },
  { t: D(1945, 5, 8), text: "a Alemanha se rende" },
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
  { row: 0, y: 1900, name: "Planck: a energia vem em quanta" },
  { row: 0, y: 1905, name: "Einstein: relatividade restrita" },
  { row: 0, y: 1911, name: "Rutherford: o núcleo do átomo" },
  { row: 0, y: 1913, name: "O modelo atômico de Bohr" },
  { row: 0, y: 1915, name: "Einstein: relatividade geral" },
  { row: 0, y: 1926, name: "A equação de onda de Schrödinger" },
  { row: 0, y: 1927, name: "Heisenberg: o princípio da incerteza" },
  { row: 0, y: 1938, name: "Hahn e Strassmann dividem o núcleo do urânio" },
  { row: 0, y: 1942, name: "O reator de Fermi: a primeira reação em cadeia" },
  { row: 0, y: 1945, name: "a bomba atômica" },
  { row: 1, y: 1900, name: "Freud, A Interpretação dos Sonhos" },
  { row: 1, y: 1907, name: "Picasso, Les Demoiselles d’Avignon: cubismo" },
  { row: 1, y: 1916, name: "Dadá, no Cabaret Voltaire, Zurique" },
  { row: 1, y: 1919, name: "a Bauhaus, Weimar" },
  { row: 1, y: 1922, name: "Ulysses, de Joyce; A Terra Desolada, de Eliot" },
  { row: 1, y: 1924, name: "O Manifesto do Surrealismo, de Breton" },
  { row: 1, y: 1929, name: "Remarque, Nada de Novo no Front" },
  { row: 1, y: 1937, name: "Picasso, Guernica" },
  { row: 1, y: 1943, name: "Sartre, O Ser e o Nada" },
  { row: 2, y: 1906, name: "Finlândia: as mulheres votam, as primeiras na Europa" },
  { row: 2, y: 1913, name: "Noruega: as mulheres votam" },
  { row: 2, y: 1918, name: "Grã-Bretanha (mulheres com mais de 30 anos), Alemanha: as mulheres votam" },
  { row: 2, y: 1928, name: "Grã-Bretanha: voto feminino em igualdade de condições" },
  { row: 2, y: 1944, name: "França: as mulheres conquistam o voto" },
];
export const ROWS = ['science', "pensamento e artes", "mulheres e sociedade"];
export const cultureNow = (y, row) => { let e = null; for (const x of CULTURE) if (x.row === row && x.y <= y + 1e-6) e = x; return e; };
// women's work in the First World War (Britannica; Imperial War Museums): Britain's munitions workers
export const WOMEN = { munitions: "quase um milhão" };

// ---------- 8.11 one conflict causing the next: the chain, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "rivalidade imperial", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "sistema de alianças", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: "militarismo e planos de guerra", col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "Primeira Guerra Mundial", col: 1, row: 1.5, kind: 'war' },
  { key: 'russia', name: "Revolução Russa", col: 2, row: 0, kind: 'political' },
  { key: 'versailles', name: "acordo de Versalhes", col: 2, row: 1.5, kind: 'political' },
  { key: 'debts', name: "dívidas de guerra e reparações", col: 2, row: 3, kind: 'economic' },
  { key: 'appease', name: "apaziguamento", col: 3, row: 0, kind: 'political' },
  { key: 'fascism', name: "fascismo e nazismo", col: 3, row: 1.5, kind: 'political' },
  { key: 'depression', name: "Grande Depressão", col: 3, row: 3, kind: 'economic' },
  { key: 'ww2', name: "Segunda Guerra Mundial", col: 4, row: 1.5, kind: 'war' },
  { key: 'holocaust', name: "o Holocausto", col: 5, row: 0.5, kind: 'result' },
  { key: 'coldwar', name: "uma Europa dividida", col: 5, row: 2.5, kind: 'result' },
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
