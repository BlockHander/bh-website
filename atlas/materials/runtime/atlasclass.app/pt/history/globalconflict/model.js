// Global conflict, c. 1900–present: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates are fractional years (D).
// Borders are drawn on modern countries' tiles, so every map is a schematic of who held what, not a survey; where
// historians' estimates differ (death tolls above all) the range is kept and the pages say so.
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
const last = (list, t) => { let e = null; for (const v of list) if (v.t <= t + 1e-6) e = v; return e; };

// even–odd point in polygon on [lon, lat] pairs (maps.js has the same; this file must not load three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
const isIn = (...names) => t => names.includes(t.country);

export const UNIT = { from: 1900, share: '8–10%' };

// ---------- 7.1 the old regimes fall (Britannica, by country). The world map, 1900–1924 ----------
export const FALL = { y0: 1900, y1: 1924 };
export const fallYear = c => FALL.y0 + (FALL.y1 - FALL.y0) * arc(frac(c / RUN));
const RU_LANDS = ['Russia', "Finlândia", "Estônia", "Letônia", "Lituânia", 'Belarus', 'Ukraine', "Moldávia", "Geórgia", "Armênia", "Azerbaijão", "Cazaquistão", "Uzbequistão", "Turcomenistão", "Quirguistão", "Tajiquistão"];
const AH_LANDS = ["Áustria", "Hungria", 'Czechia', "Eslováquia", "Eslovênia", "Croácia", "Bósnia e Herz."];
const OT_ARAB = ["Síria", "Iraque", "Jordânia", "Líbano", "Israel", "Palestina"];
// where each old regime stood, and when it fell: tiles turn red from `seed` between fell[0] and fell[1]
export const REGIMES = [
  { key: 'mexico', name: "O México de Porfirio Díaz", after: 'Mexico', fell: [D(1910, 11, 20), D(1911, 5, 25)], seed: [-106.1, 28.6], where: isIn('Mexico'),
    text: "Madero convoca à revolta (20 de novembro de 1910); Díaz renuncia (25 de maio de 1911)" },
  { key: 'qing', name: "China Qing", after: "República da China", fell: [D(1911, 10, 10), D(1912, 2, 12)], seed: [114.3, 30.6], where: isIn('China', "Mongólia"),
    text: "o levante de Wuchang (10 de outubro de 1911); o último imperador, Puyi, abdica (12 de fevereiro de 1912)" },
  { key: 'libya', name: "Líbia Otomana", after: "Líbia Italiana", fell: [D(1911, 9, 29), D(1912, 10, 18)], seed: [13.2, 32.9], where: isIn("Líbia"),
    text: "a Itália toma a Líbia dos otomanos (1911–1912)" },
  { key: 'russia', name: "o Império Russo", after: "Rússia Soviética", fell: [D(1917, 3, 8), D(1917, 11, 7)], seed: [30.3, 59.9],
    where: t => RU_LANDS.includes(t.country) || (t.country === 'Poland' && t.lon > 18.5 && t.lat > 50.3 && t.lat < 53.3),
    text: "a Revolução de Fevereiro: o czar Nicolau II abdica (março de 1917); os bolcheviques tomam o poder (7 de novembro de 1917)" },
  { key: 'arab', name: "as províncias árabes otomanas", after: "domínio britânico e francês", fell: [D(1917, 3, 11), D(1918, 10, 30)], seed: [47.8, 30.5],
    where: t => OT_ARAB.includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41) || t.country === 'Yemen',
    text: "forças britânicas e árabes tomam Bagdá (março de 1917), Jerusalém (dezembro de 1917) e Damasco (outubro de 1918)" },
  { key: 'austria', name: "Áustria-Hungria", after: "novos Estados nacionais", fell: [D(1918, 10, 28), D(1918, 11, 13)], seed: [16.4, 48.2],
    where: t => AH_LANDS.includes(t.country) || (t.country === 'Poland' && t.lat <= 50.3 && t.lon > 19) || (t.country === 'Ukraine' && t.lon < 26 && t.lat > 47.8) || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26),
    text: "a Tchecoslováquia declara a independência (28 de outubro de 1918); o último imperador Habsburgo se retira (11 de novembro de 1918)" },
  { key: 'germany', name: "o Império Alemão", after: "a República de Weimar", fell: [D(1918, 11, 3), D(1918, 11, 9)], seed: [10.1, 54.3],
    where: t => t.country === 'Germany' || (t.country === 'Poland' && (t.lon <= 18.5 || t.lat >= 53.3)),
    text: "marinheiros se amotinam em Kiel (3 de novembro de 1918); o kaiser Guilherme II abdica (9 de novembro de 1918)" },
  { key: 'turkey', name: "o sultanato otomano", after: "a República da Turquia", fell: [D(1922, 11, 1), D(1923, 10, 29)], seed: [32.9, 39.9], where: isIn('Turkey'),
    text: "o sultanato é abolido (1.º de novembro de 1922); Mustafa Kemal proclama a República da Turquia (29 de outubro de 1923)" },
];
export const regimeKeys = ['mexico', 'qing', 'russia', 'turkey'];   // the four the page follows; the others are context
// Japan's empire (blue): Taiwan from 1895; Korea a protectorate from November 1905, annexed 22 August 1910
export const JAPAN = { taiwan: 1895, korea: [D(1905, 11, 17), D(1910, 8, 22)], tsushima: D(1905, 5, 27), portsmouth: D(1905, 9, 5) };
// the empires that held on (dark): Western Europe's, with their colonies (Britannica, 1914 holdings)
export const HELD = {
  uk: ['United Kingdom', "Irlanda", "Canadá", "Austrália", "Nova Zelândia", "África do Sul", "Lesoto", 'eSwatini', "Botsuana", "Zimbábue", "Zâmbia", "Malaui", "Quênia", "Uganda", "Sudão", "Sudão do Sul", 'Egypt',
    'Nigeria', "Gana", "Serra Leoa", "Gâmbia", "Índia", "Paquistão", "Bangladesh", "Mianmar", "Sri Lanka", "Malásia", "Somalilândia", "Guiana", "Chipre", "Kuwait", "Catar", "Emirados Árabes Unidos"],
  fr: ['France', "Argélia", "Tunísia", 'Morocco', "Mauritânia", "Senegal", "Mali", "Guiné", "Costa do Marfim", "Burkina Faso", "Níger", "Benin", "Chade", "Rep. Centro-Africana", "Congo", "Gabão",
    "Madagascar", "Vietnã", "Laos", "Camboja", "Djibuti"],
  other: ["Países Baixos", "Indonésia", "Suriname", "Bélgica", "Rep. Dem. do Congo", "Portugal", "Angola", "Moçambique"],
};
// the places that rise as the year reaches them. pal: red revolution, blue Japan, ink foreign intervention
export const FALL_PINS = [
  { key: 'beijing', name: "Pequim", y: D(1900, 6, 20), lon: 116.4, lat: 39.9, pal: 'ink', what: "a Revolta dos Boxers; oito potências estrangeiras enviam tropas (1900)" },
  { key: 'tsushima', name: "Tsushima", y: JAPAN.tsushima, lon: 129.5, lat: 34.3, pal: 'blue', what: "o Japão afunda a frota russa (27–28 de maio de 1905)" },
  { key: 'mexico', name: 'Mexico', y: D(1910, 11, 20), lon: -102, lat: 23.5, pal: 'red', what: "começa a Revolução Mexicana (1910)" },
  { key: 'wuchang', name: "Wuchang", y: D(1911, 10, 10), lon: 114.3, lat: 30.6, pal: 'red', what: "começa a Revolução de 1911" },
  { key: 'petrograd', name: "Petrogrado", y: D(1917, 3, 8), lon: 30.3, lat: 59.9, pal: 'red', what: "as Revoluções Russas (1917)" },
  { key: 'ankara', name: "Ancara", y: D(1923, 10, 29), lon: 32.9, lat: 39.9, pal: 'red', what: "a República da Turquia (1923)" },
];
export const FALL_EVENTS = [
  { t: D(1900, 6, 20), text: "a Revolta dos Boxers cerca as legações estrangeiras em Pequim" },
  { t: D(1904, 2, 8), text: "começa a Guerra Russo-Japonesa" },
  { t: D(1905, 1, 22), text: "Domingo Sangrento: revolução na Rússia; o czar concede uma Duma" },
  { t: JAPAN.tsushima, text: "o Japão destrói a frota russa em Tsushima" },
  { t: D(1908, 7, 24), text: "os Jovens Turcos obrigam o sultão otomano a restaurar a constituição" },
  { t: JAPAN.korea[1], text: "o Japão anexa a Coreia" },
  ...REGIMES.map(r => ({ t: r.fell[0], text: r.text })),
  { t: D(1917, 2, 5), text: "nova constituição do México: reforma agrária, direitos trabalhistas, o subsolo da nação" },
  { t: D(1920, 5, 21), text: "os combates da Revolução Mexicana terminam em grande parte" },
  { t: D(1921, 7, 1), text: "o Partido Comunista Chinês é fundado em Xangai" },
  { t: D(1922, 12, 30), text: "é formada a União das Repúblicas Socialistas Soviéticas" },
].sort((a, b) => a.t - b.t);
export const fallEvent = y => last(FALL_EVENTS, y);
export const regimeFallen = (r, y) => y >= r.fell[1];

// ---------- 7.2 the July crisis and the war's spread, on the map of Europe ----------
// the clock: the first half of the arc runs the crisis day by day (Sarajevo to the Marne), the second the war's spread
export const JULY = { a0: D(1914, 6, 28), a1: D(1914, 9, 12), b1: D(1917, 7, 15), split: 0.55 };
export const julyDate = c => { const k = arc(frac(c / RUN), 0.03, 0.8, 0.9), s = JULY.split; return k < s ? JULY.a0 + (JULY.a1 - JULY.a0) * k / s : JULY.a1 + (JULY.b1 - JULY.a1) * (k - s) / (1 - s); };
// which state held a tile in 1914 (modern countries split where 1914's borders ran; approximate)
export function polity1914(t) {
  const c = t.country, { lon, lat } = t;
  if (c === 'Germany' || (c === 'Russia' && lon < 23 && lat < 56)) return 'de';
  if (c === 'Poland') return (lat > 53.2 && lon < 22.8) || lon < 17.8 || (lat < 51.3 && lon < 19.2) ? 'de' : lat < 50.4 && lon >= 19.2 ? 'ah' : 'ru';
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
  if (OT_ARAB.includes(c)) return 'ot';
  if (c === 'Greece') return lon > 24.6 && lat > 40.75 && lat < 41.8 ? 'bg' : 'gr';
  if (c === 'Bulgaria') return lat > 43.4 && lon > 26.8 ? 'ro' : 'bg';
  if (RU_LANDS.includes(c)) return 'ru';
  if (['United Kingdom', "Irlanda", "Chipre", "Chipre do Norte"].includes(c)) return 'uk';
  if (c === 'Morocco' && lat > 34.9 && lon < -2) return 'es';
  if (["Argélia", "Tunísia", 'Morocco'].includes(c)) return 'fr';
  return { Belgium: 'be', Netherlands: 'nl', Portugal: 'pt', Spain: 'es', Switzerland: 'ch', Norway: 'no', Sweden: 'se', Albania: 'al', Iran: 'ir' }[c] || null;
}
// each state's course: [date, side, level] from that date (side red: the Central Powers' bloc; blue: the Entente's;
// level 0.4 allied in peace, 1 at war). Italy, in the Triple Alliance, stays out in 1914 and joins the Allies in 1915.
export const SIDES = {
  de: { name: 'Germany', steps: [[1914, 'red', 0.4], [D(1914, 8, 1), 'red', 1]] },
  ah: { name: "Áustria-Hungria", steps: [[1914, 'red', 0.4], [D(1914, 7, 28), 'red', 1]] },
  it: { name: 'Italy', steps: [[1914, 'red', 0.4], [D(1914, 8, 3), null, 0], [D(1915, 5, 23), 'blue', 1]] },
  ot: { name: "Império Otomano", steps: [[D(1914, 8, 2), 'red', 0.4], [D(1914, 10, 29), 'red', 1]] },
  bg: { name: 'Bulgaria', steps: [[D(1915, 10, 14), 'red', 1]] },
  fr: { name: 'France', steps: [[1914, 'blue', 0.4], [D(1914, 8, 3), 'blue', 1]] },
  ru: { name: 'Russia', steps: [[1914, 'blue', 0.4], [D(1914, 8, 1), 'blue', 1]] },
  uk: { name: "Grã-Bretanha", steps: [[1914, 'blue', 0.4], [D(1914, 8, 4), 'blue', 1]] },
  rs: { name: 'Serbia', steps: [[D(1914, 7, 28), 'blue', 1]] },
  me: { name: 'Montenegro', steps: [[D(1914, 8, 6), 'blue', 1]] },
  be: { name: "Bélgica", steps: [[D(1914, 8, 4), 'blue', 1]] },
  pt: { name: "Portugal", steps: [[D(1916, 3, 9), 'blue', 1]] },
  ro: { name: 'Romania', steps: [[D(1916, 8, 27), 'blue', 1]] },
  gr: { name: 'Greece', steps: [[D(1917, 6, 30), 'blue', 1]] },
};
// a side's level for a state at date t: each step eases in over w years from its date
export function sideLevel(steps, side, t, w = 0.012) {
  let v = 0, prev = 0;
  for (const [d, s, l] of steps) { const now = s === side ? l : 0; v += (now - prev) * smooth(d, d + w, t); prev = now; }
  return v;
}
export const JULY_EVENTS = [
  { t: D(1914, 6, 28), text: "o arquiduque Francisco Ferdinando é assassinado em Sarajevo" },
  { t: D(1914, 7, 5), text: "a Alemanha promete apoio à Áustria-Hungria (o “cheque em branco”)" },
  { t: D(1914, 7, 23), text: "ultimato da Áustria-Hungria à Sérvia" },
  { t: D(1914, 7, 28), text: "a Áustria-Hungria declara guerra à Sérvia" },
  { t: D(1914, 7, 30), text: "a Rússia ordena a mobilização geral" },
  { t: D(1914, 8, 1), text: "a Alemanha declara guerra à Rússia" },
  { t: D(1914, 8, 3), text: "a Alemanha declara guerra à França; a Itália permanece neutra" },
  { t: D(1914, 8, 4), text: "a Alemanha invade a Bélgica; a Grã-Bretanha declara guerra à Alemanha" },
  { t: D(1914, 9, 6), text: "a Primeira Batalha do Marne detém os alemães antes de Paris" },
  { t: D(1914, 10, 29), text: "o Império Otomano entra na guerra" },
  { t: D(1915, 5, 23), text: "a Itália declara guerra à Áustria-Hungria" },
  { t: D(1915, 10, 14), text: "a Bulgária se une às Potências Centrais" },
  { t: D(1916, 3, 9), text: "a Alemanha declara guerra a Portugal" },
  { t: D(1916, 8, 27), text: "a Romênia se une aos Aliados" },
  { t: D(1917, 4, 6), text: "os Estados Unidos declaram guerra à Alemanha" },
  { t: D(1917, 6, 30), text: "a Grécia se une aos Aliados" },
];
export const julyEvent = t => last(JULY_EVENTS, t);
export const SARAJEVO = { lon: 18.41, lat: 43.86, t: D(1914, 6, 28) };
// Germany's sweep through Belgium toward Paris (the Schlieffen Plan, as carried out), 4 August to 5 September 1914
export const SWEEP = { t0: D(1914, 8, 4), t1: D(1914, 9, 5), pts: [[6.9, 50.9], [5.6, 50.65], [4.4, 50.6], [3.4, 50.1], [2.9, 49.4], [2.6, 48.95]] };
// the Western Front as it set in late 1914, from the Channel to Switzerland (trench line, approximate)
export const FRONT = { t0: D(1914, 9, 15), t1: D(1914, 11, 22), pts: [[2.75, 51.13], [2.88, 50.85], [2.78, 50.29], [2.95, 49.58], [4.03, 49.25], [5.38, 49.16], [5.6, 48.85], [6.6, 48.4], [7.15, 47.55]] };

// ---------- 7.3 the world at war, 1914–1918, and the men brought from the colonies ----------
export const WW1 = { t0: D(1914, 7, 28), t1: D(1918, 11, 11) };
export const ww1Date = c => WW1.t0 + (WW1.t1 - WW1.t0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// who was in the war where, by modern country (colonies with their rulers; Britannica). steps as in SIDES.
const CP = (...s) => ({ steps: s });
export const WORLD14 = [
  { key: 'de', name: 'Germany', where: t => t.country === 'Germany' || (t.country === 'Poland' && (t.lon <= 18.5 || t.lat >= 53.3)), ...CP([1914, 'red', 1]) },
  { key: 'ah', name: "Áustria-Hungria", where: t => AH_LANDS.includes(t.country) || (t.country === 'Poland' && t.lat <= 50.3 && t.lon > 19) || (t.country === 'Ukraine' && t.lon < 26 && t.lat > 47.8) || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26), ...CP([1914, 'red', 1]) },
  { key: 'ot', name: "Império Otomano", where: t => t.country === 'Turkey' || OT_ARAB.includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41) || t.country === 'Yemen', ...CP([D(1914, 10, 29), 'red', 1]) },
  { key: 'bg', name: 'Bulgaria', where: isIn('Bulgaria'), ...CP([D(1915, 10, 14), 'red', 1]) },
  // Germany's colonies: Central Powers' ground until taken
  { key: 'togo', name: "Togolândia", where: isIn("Togo"), ...CP([1914, 'red', 1], [D(1914, 8, 26), 'blue', 1]) },
  { key: 'newguinea', name: "Nova Guiné Alemã", where: t => t.country === 'Papua New Guinea' && t.lat > -6, ...CP([1914, 'red', 1], [D(1914, 9, 17), 'blue', 1]) },
  { key: 'swa', name: "Sudoeste Africano Alemão", where: isIn("Namíbia"), ...CP([1914, 'red', 1], [D(1915, 7, 9), 'blue', 1]) },
  { key: 'kamerun', name: "Kamerun", where: isIn("Camarões"), ...CP([1914, 'red', 1], [D(1916, 2, 18), 'blue', 1]) },
  { key: 'gea', name: "África Oriental Alemã", where: isIn("Tanzânia", "Ruanda", "Burundi"), ...CP([1914, 'red', 1]) },   // Lettow-Vorbeck surrendered on 25 November 1918, after the armistice
  { key: 'ru', name: 'Russia', where: t => RU_LANDS.includes(t.country) || (t.country === 'Poland' && t.lon > 18.5 && t.lat > 50.3 && t.lat < 53.3), ...CP([D(1914, 8, 1), 'blue', 1], [D(1918, 3, 3), null, 0]) },
  { key: 'rs', name: "Sérvia e Montenegro", where: isIn('Serbia', 'Montenegro', 'Kosovo', 'Macedonia'), ...CP([D(1914, 7, 28), 'blue', 1]) },
  { key: 'fr', name: "França e seu império", where: t => HELD.fr.includes(t.country), ...CP([D(1914, 8, 3), 'blue', 1]) },
  { key: 'uk', name: "Grã-Bretanha e seu império", where: t => HELD.uk.includes(t.country) || (t.country === 'Papua New Guinea' && t.lat <= -6), ...CP([D(1914, 8, 4), 'blue', 1]) },
  { key: 'be', name: "Bélgica e o Congo", where: isIn("Bélgica", "Rep. Dem. do Congo"), ...CP([D(1914, 8, 4), 'blue', 1]) },
  { key: 'jp', name: "Japão e seu império", where: isIn("Japão", 'North Korea', 'South Korea', "Taiwan"), ...CP([D(1914, 8, 23), 'blue', 1]) },
  { key: 'it', name: "Itália e suas colônias", where: isIn('Italy', "Líbia", "Eritreia", "Somália"), ...CP([D(1915, 5, 23), 'blue', 1]) },
  { key: 'pt', name: "Portugal e suas colônias", where: isIn("Portugal", "Angola", "Moçambique", 'Guinea-Bissau', 'Timor-Leste'), ...CP([D(1916, 3, 9), 'blue', 1]) },
  { key: 'ro', name: 'Romania', where: isIn('Romania', "Moldávia"), ...CP([D(1916, 8, 27), 'blue', 1], [D(1918, 5, 7), null, 0], [D(1918, 11, 10), 'blue', 1]) },
  { key: 'us', name: "os Estados Unidos", where: isIn('USA', "Filipinas", "Cuba", "Panamá"), ...CP([D(1917, 4, 6), 'blue', 1]) },
  { key: 'gr', name: 'Greece', where: isIn('Greece'), ...CP([D(1917, 6, 30), 'blue', 1]) },
  { key: 'th', name: "Sião", where: isIn("Tailândia"), ...CP([D(1917, 7, 22), 'blue', 1]) },
  { key: 'lr', name: "Libéria", where: isIn("Libéria"), ...CP([D(1917, 8, 4), 'blue', 1]) },
  { key: 'cn', name: 'China', where: isIn('China'), ...CP([D(1917, 8, 14), 'blue', 1]) },
  { key: 'br', name: "Brasil", where: isIn("Brasil"), ...CP([D(1917, 10, 26), 'blue', 1]) },
];
// the men brought to the war by sea: a route each, a ship sailing it from the year it began. Numbers are rounded and
// approximate (Britannica; Commonwealth War Graves Commission; estimates vary).
const SUEZ = [[51, 12.3], [43.5, 12.6], [38.5, 20], [34, 27.5], [32.5, 31.2]];
export const ROUTES = [
  { key: 'india', name: "Índia", from: D(1914, 8, 24), who: "Soldados e trabalhadores indianos", n: "mais de 1 milhão serviram no exterior", pts: [[72.8, 18.9], [62, 14], ...SUEZ, [25, 33.8], [15, 36.6], [8.5, 40.5], [5.4, 43.3]] },
  { key: 'wafrica', name: "África Ocidental", from: D(1914, 9, 1), who: "tirailleurs sénégalais, da África Ocidental Francesa", n: "cerca de 200,000 recrutados", pts: [[-17.4, 14.7], [-19, 22], [-12, 31], [-7.5, 35.6], [-2, 36.3], [3, 39], [5.4, 43.3]] },
  { key: 'anzac', name: "Austrália e Nova Zelândia", from: D(1914, 11, 1), who: "tropas australianas e neozelandesas (ANZAC)", n: "Galípoli, 1915; depois a Frente Ocidental", pts: [[117.9, -35.0], [100, -22], [80, -6], [62, 9], ...SUEZ, [28, 35.5], [26.3, 40.1]] },
  { key: 'canada', name: "Canadá", from: D(1914, 10, 3), who: "tropas canadenses", n: "cerca de 620,000 alistados", pts: [[-63.6, 44.6], [-48, 47.5], [-28, 50.6], [-10, 50.4], [-1.4, 50.6]] },
  { key: 'china', name: 'China', from: D(1917, 1, 1), who: "o Corpo de Trabalhadores Chineses", n: "cerca de 140,000 trabalhadores na França", pts: [[122.1, 37.5], [124, 30], [117.5, 20], [109, 10], [103.8, 1.6], [95, 5.6], [80, 5.8], [62, 12], ...SUEZ, [20, 34.3], [9, 38.6], [5.4, 43.3]] },
  { key: 'usa', name: "os Estados Unidos", from: D(1917, 6, 1), who: "as Forças Expedicionárias Americanas", n: "cerca de 2 milhões chegaram à França", pts: [[-74, 40.5], [-52, 42.5], [-26, 46.5], [-4.5, 48.4]] },
];
export const ROUTE_TRIP = 7.5;   // s per crossing: four a run
export const WW1_EVENTS = [
  { t: WW1.t0, text: "a Áustria-Hungria declara guerra à Sérvia" },
  { t: D(1914, 8, 23), text: "o Japão declara guerra à Alemanha" },
  { t: D(1914, 9, 6), text: "o Marne: o avanço alemão é detido; começa a guerra de trincheiras" },
  { t: D(1914, 10, 29), text: "o Império Otomano entra na guerra" },
  { t: D(1915, 4, 22), text: "a Alemanha lança gás venenoso (cloro) em Ypres" },
  { t: D(1915, 4, 25), text: "desembarques aliados em Galípoli (até janeiro de 1916)" },
  { t: D(1915, 5, 7), text: "um submarino alemão afunda o Lusitânia" },
  { t: D(1916, 2, 21), text: "Verdun (até dezembro de 1916)" },
  { t: D(1916, 7, 1), text: "o Somme (até novembro de 1916); tanques usados pela primeira vez em setembro" },
  { t: D(1917, 4, 6), text: "os Estados Unidos declaram guerra à Alemanha" },
  { t: D(1917, 11, 7), text: "os bolcheviques tomam o poder na Rússia" },
  { t: D(1918, 3, 3), text: "Tratado de Brest-Litovsk: a Rússia sai da guerra" },
  { t: D(1918, 3, 21), text: "a ofensiva de primavera da Alemanha, a última" },
  { t: D(1918, 11, 11), text: "o armistício" },
];
export const ww1Event = t => last(WW1_EVENTS, t);
export const WW1_PINS = [
  { name: "Frente Ocidental", lon: 3.5, lat: 49.8, t: D(1914, 9, 15) },
  { name: 'Gallipoli', lon: 26.3, lat: 40.2, t: D(1915, 4, 25), end: D(1916, 1, 9) },
];
// the war's toll, rounded (Britannica: about 8.5 million military dead; civilian estimates vary widely)
export const WW1_DEAD = { military: 8.5, mobilized: 65 };   // millions

// ---------- 7.4 the contracting spiral of world trade (Kindleberger, The World in Depression, 1973, from the League
// of Nations): total imports of 75 countries in January of each year, millions of US gold dollars a month ----------
export const SPIRAL = [[1929, 2997.7], [1930, 2738.9], [1931, 1838.9], [1932, 1206.0], [1933, 992.4]];
export const TRADE_FALL = 1 - SPIRAL[4][1] / SPIRAL[0][1];
// between the Januaries the curve is joined log-linearly (the months in between are not drawn from data)
export const tradeAt = y => {
  if (y <= SPIRAL[0][0]) return SPIRAL[0][1];
  for (let i = 1; i < SPIRAL.length; i++) if (y <= SPIRAL[i][0]) { const [a, pa] = SPIRAL[i - 1], [b, pb] = SPIRAL[i]; return pa * (pb / pa) ** ((y - a) / (b - a)); }
  return SPIRAL[SPIRAL.length - 1][1];
};
export const spiralYear = c => SPIRAL[0][0] + (SPIRAL[4][0] - SPIRAL[0][0]) * arc(frac(c / RUN), 0.05, 0.8, 0.9);
// the depression in numbers the page quotes (US: BLS/Lebergott; Germany: registered unemployed; Dow Jones)
export const DEP = { usUnemp1933: 24.9, germanyUnemp1932: 6, dowPeak: 381.17, dowLow: 41.22, smoot: D(1930, 6, 17), creditAnstalt: D(1931, 5, 11), ukGold: D(1931, 9, 21) };
export const DOW_FALL = 1 - DEP.dowLow / DEP.dowPeak;
// what governments did: the page's table and the figure's ring of responses
export const RESPONSES = [
  { key: 'newdeal', who: "Estados Unidos", what: "o New Deal (a partir de 1933): empregos de assistência, regulação de bancos e bolsa, Seguridade Social" },
  { key: 'soviet', who: "União Soviética", what: "Planos Quinquenais (a partir de 1928) e coletivização forçada das fazendas" },
  { key: 'fascist', who: "Itália, Alemanha", what: "economias corporativistas dirigidas pelo Estado, obras públicas e rearmamento" },
  { key: 'latin', who: "Brasil, México", what: "o Estado Novo de Vargas (1937); Cárdenas nacionaliza o petróleo mexicano (1938)" },
  { key: 'japan', who: "Japão", what: "gasto deficitário, iene mais barato, gastos militares e expansão" },
];

// ---------- 7.5 the peace settlement and what it left unresolved, 1918–1932 (the Afro-Eurasian map) ----------
export const PEACE = { y0: D(1917, 11, 1), y1: D(1932, 12, 1) };
export const peaceYear = c => PEACE.y0 + (PEACE.y1 - PEACE.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
// new nation-states (blue), each from its declaration (Britannica)
export const NEWSTATES = [
  { name: "Finlândia", y: D(1917, 12, 6), seed: [24.9, 60.2], where: isIn("Finlândia") },
  { name: "Lituânia", y: D(1918, 2, 16), seed: [25.3, 54.7], where: isIn("Lituânia") },
  { name: "Estônia", y: D(1918, 2, 24), seed: [24.7, 59.4], where: isIn("Estônia") },
  { name: "Tchecoslováquia", y: D(1918, 10, 28), seed: [14.4, 50.1], where: isIn('Czechia', "Eslováquia") },
  { name: 'Poland', y: D(1918, 11, 11), seed: [21.0, 52.2], where: isIn('Poland') },
  { name: "Áustria", y: D(1918, 11, 12), seed: [16.4, 48.2], where: isIn("Áustria") },
  { name: "Hungria", y: D(1918, 11, 16), seed: [19.0, 47.5], where: isIn("Hungria") },
  { name: "Letônia", y: D(1918, 11, 18), seed: [24.1, 56.9], where: isIn("Letônia") },
  { name: "Iugoslávia (o Reino dos Sérvios, Croatas e Eslovenos)", short: "Iugoslávia", y: D(1918, 12, 1), seed: [20.5, 44.8], where: isIn("Eslovênia", "Croácia", "Bósnia e Herz.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia') },
  { name: "Afeganistão (independência plena)", short: "Afeganistão", y: D(1919, 8, 8), seed: [69.2, 34.5], where: isIn("Afeganistão") },
  { name: "Egito (independência nominal)", short: 'Egypt', y: D(1922, 2, 28), seed: [31.2, 30.0], where: isIn('Egypt'), level: 0.5 },
  { name: "o Estado Livre Irlandês", short: "Estado Livre Irlandês", y: D(1922, 12, 6), seed: [-6.3, 53.3], where: isIn("Irlanda") },
  { name: 'Turkey', y: D(1923, 10, 29), seed: [32.9, 39.9], where: isIn('Turkey') },
  { name: "Iraque (o mandato termina)", short: "Iraque", y: D(1932, 10, 3), seed: [44.4, 33.3], where: isIn("Iraque") },
];
// League of Nations mandates (red): territory taken from Germany and the Ottoman Empire, governed by the victors
// "until such time as they are able to stand alone". Middle East: San Remo, April 1920; Africa: allotted May 1919
export const MANDATES = [
  { key: 'syria', name: "Síria e Líbano", power: 'France', y: D(1920, 4, 25), seed: [36.3, 33.5], where: isIn("Síria", "Líbano") },
  { key: 'iraq', name: "Iraque", power: "Grã-Bretanha", y: D(1920, 4, 25), end: D(1932, 10, 3), seed: [44.4, 33.3], where: isIn("Iraque") },
  { key: 'palestine', name: "Palestina e Transjordânia", power: "Grã-Bretanha", y: D(1920, 4, 25), seed: [35.2, 31.8], where: isIn("Israel", "Palestina", "Jordânia") },
  { key: 'tanganyika', name: "Tanganica", power: "Grã-Bretanha", y: D(1919, 6, 28), seed: [39.3, -6.8], where: isIn("Tanzânia") },
  { key: 'rwanda', name: "Ruanda-Urundi", power: "Bélgica", y: D(1919, 6, 28), seed: [29.9, -2.0], where: isIn("Ruanda", "Burundi") },
  { key: 'cameroon', name: "Camarões e Togolândia", power: "França e Grã-Bretanha", y: D(1919, 6, 28), seed: [11.5, 3.9], where: isIn("Camarões", "Togo") },
  { key: 'swa', name: "Sudoeste Africano", power: "África do Sul", y: D(1919, 6, 28), seed: [17.1, -22.6], where: isIn("Namíbia") },
  { key: 'newguinea', name: "Nova Guiné", power: "Austrália", y: D(1919, 6, 28), seed: [145.8, -5.2], where: t => t.country === 'Papua New Guinea' && t.lat > -6 },
];
// Japan's empire (dark): Korea and Taiwan; Germany's rights in Shandong, given to Japan at Versailles and handed back
// under the Shandong treaty (4 February 1922); Manchuria, seized from September 1931 (Manchukuo, 18 February 1932)
export const JAPAN_EMPIRE = [
  { name: "Japão, Coreia e Taiwan", y: 1900, where: isIn("Japão", 'North Korea', 'South Korea', "Taiwan"), seed: [139.7, 35.7] },
  { name: "Shandong (antigos direitos da Alemanha)", y: D(1919, 6, 28), end: D(1922, 2, 4), seed: [120.3, 36.1], near: 2.4 },
  { name: "Manchúria (Manchukuo)", y: D(1931, 9, 18), y1: D(1932, 2, 18), seed: [123.4, 41.8], where: t => t.country === 'China' && t.lon >= 119.5 && t.lat >= 41 },
];
// where people rose against empire, each in the year it happened (Britannica)
export const PROTESTS = [
  { key: 'cairo', name: "Cairo", y: D(1919, 3, 9), lon: 31.24, lat: 30.04, what: "a revolução de 1919 do Egito contra o domínio britânico" },
  { key: 'seoul', name: "Seul", y: D(1919, 3, 1), lon: 126.98, lat: 37.57, what: "o Movimento 1.º de Março pela independência da Coreia" },
  { key: 'amritsar', name: "Amritsar", y: D(1919, 4, 13), lon: 74.87, lat: 31.63, what: "tropas britânicas atiram contra uma multidão em Amritsar: centenas de mortos" },
  { key: 'beijing', name: "Pequim", y: D(1919, 5, 4), lon: 116.4, lat: 39.9, what: "o Movimento 4 de Maio contra a decisão sobre Shandong" },
  { key: 'versailles', name: 'Versailles', y: D(1919, 6, 28), lon: 2.13, lat: 48.8, what: "a Alemanha assina o Tratado de Versalhes", pal: 'dark' },
  { key: 'dandi', name: "Dandi", y: D(1930, 4, 6), lon: 72.8, lat: 20.9, what: "A Marcha do Sal de Gandhi chega ao mar" },
];
export const PEACE_EVENTS = [
  { t: D(1918, 1, 8), text: "Os Quatorze Pontos de Wilson: diplomacia aberta, autodeterminação, uma liga das nações" },
  { t: D(1918, 11, 11), text: "o armistício; novos Estados surgem dos impérios caídos" },
  ...PROTESTS.map(p => ({ t: p.y, text: p.what })),
  { t: D(1920, 1, 10), text: "a Liga das Nações é criada" },
  { t: D(1920, 4, 25), text: "San Remo: as terras árabes otomanas tornam-se mandatos britânicos e franceses" },
  { t: D(1922, 2, 4), text: "o Japão concorda em devolver Shandong à China" },
  { t: D(1922, 10, 30), text: "Mussolini torna-se primeiro-ministro da Itália após a Marcha sobre Roma" },
  { t: D(1923, 7, 24), text: "Tratado de Lausanne: as fronteiras da Turquia são reconhecidas" },
  { t: D(1931, 9, 18), text: "o Incidente de Mukden: o Japão toma a Manchúria" },
  { t: D(1932, 10, 3), text: "o Iraque, o primeiro mandato a se tornar independente, entra na Liga" },
].sort((a, b) => a.t - b.t);
export const peaceEvent = t => last(PEACE_EVENTS, t);
// the Treaty of Versailles, 28 June 1919 (Britannica): land and people lost, the army capped, reparations set in 1921
export const VERSAILLES = { signed: D(1919, 6, 28), landLost: 13, popLost: 10, army: 100000, reparations: 132, article: 231 };   // %, %, men, billion gold marks (London Schedule, May 1921)

// ---------- 7.6, 7.7 the Axis rise and fall, 1931–1945 (the Afro-Eurasian map, east to Japan) ----------
// a page picks its window of the clock by look: 7.6 to the outbreak, 7.7 the war, the cover the whole
export const AXIS = { a0: D(1931, 9, 1), a1: D(1939, 10, 1), b0: D(1939, 8, 25), b1: D(1945, 9, 2) };
export const axisWindow = look => look.pre > 0.5 ? [AXIS.a0, AXIS.a1] : look.war > 0.5 ? [AXIS.b0, AXIS.b1] : [AXIS.a0, AXIS.b1];
// the date the map last drew (set by world.js each frame), for the plates, which see only the clock
export const NOW = { axis: AXIS.a0 };
export const axisDate = (c, look = {}) => { const [a, b] = axisWindow(look); return a + (b - a) * arc(frac(c / RUN), 0.03, 0.82, 0.9); };
const USSR = ['Russia', 'Ukraine', 'Belarus', "Cazaquistão", "Geórgia", "Armênia", "Azerbaijão", "Uzbequistão", "Turcomenistão", "Quirguistão", "Tajiquistão"];
const YUGO = ["Eslovênia", "Croácia", "Bósnia e Herz.", 'Serbia', 'Montenegro', 'Kosovo', 'Macedonia'];
const BALTIC = ["Estônia", "Letônia", "Lituânia"];
// unoccupied (Vichy) France, July 1940 to November 1942 (approximate demarcation line)
const VICHY = [[0.2, 47.1], [2.5, 46.9], [6.1, 46.4], [7.7, 43.8], [3.2, 42.4], [-0.2, 42.7], [-0.4, 44.6], [0.1, 46.4]];
// what the Axis held by December 1941 in the Soviet Union, and the 1942 drive to Stalingrad and the Caucasus
const EAST41 = [[20, 60], [30.6, 60.2], [33, 58], [35, 56.6], [36.4, 55.6], [36, 54], [36.2, 52.5], [37.6, 50.6], [39, 48.5], [39.8, 47.1], [38, 45], [33, 44], [28, 45], [20, 45]];
const EAST42 = [[37.6, 50.6], [39.3, 51.8], [41.5, 50], [44.6, 48.8], [46.5, 46], [46.6, 43.3], [44.5, 43], [40, 43.3], [37.5, 44.6], [38, 45], [39.8, 47.1], [39, 48.5]];
// Japan's China: the northeast and the coast and rivers, taken 1937–1938; Canton (October 1938)
const CHINA38 = [[110, 42.5], [118, 42.5], [119.5, 41], [125, 39], [123, 36], [122.5, 30], [121.5, 28.8], [118, 29], [116, 29.2], [114, 29.6], [113, 30.8], [112.6, 32], [113.6, 34.6], [111.8, 35.2], [110.8, 37.2], [110.2, 39.5]];
const CANTON = [[112.3, 21.5], [115.5, 21.5], [115, 23.8], [112.8, 24], [112.3, 23]];
// the Allied and neutral ground (blue the Allies and their Asian empires, dark the Soviet Union while it was Germany's
// partner and Vichy France): a status from each date, first match wins
export const AXIS_BASE = [
  { name: "Grã-Bretanha", where: isIn('United Kingdom'), steps: [[1931, 'blue']] },
  { name: "o império britânico na Ásia, e o Egito", where: isIn("Índia", "Paquistão", "Bangladesh", "Mianmar", "Sri Lanka", "Malásia", 'Egypt'), steps: [[1931, 'blue']] },
  { name: "França não ocupada (Vichy)", where: t => t.country === 'France' && inPoly(VICHY, t.lon, t.lat), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark'], [D(1944, 8, 20), 'blue']] },
  { name: 'France', where: isIn('France'), steps: [[1931, 'blue']] },
  { name: "Norte da África Francês", where: isIn("Argélia", 'Morocco', "Tunísia"), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark'], [D(1942, 11, 8), 'blue']] },
  { name: "Indochina Francesa", where: isIn("Vietnã", "Laos", "Camboja"), steps: [[1931, 'blue'], [D(1940, 6, 22), 'dark']] },
  { name: "a União Soviética", where: t => USSR.includes(t.country), steps: [[1931, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "Mongólia", where: isIn("Mongólia"), steps: [[1931, 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "os Estados bálticos, anexados pela União Soviética", where: t => BALTIC.includes(t.country), steps: [[D(1940, 6, 15), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: "Bessarábia, anexada pela União Soviética", where: isIn("Moldávia"), steps: [[D(1940, 6, 28), 'dark'], [D(1941, 6, 22), 'blue']] },
  { name: 'China', where: isIn('China', "Taiwan"), steps: [[1931, 'blue']] },
  { name: 'Poland', where: isIn('Poland'), steps: [[D(1939, 9, 1), 'blue']] },
  { name: "Noruega e Dinamarca", where: isIn("Noruega", 'Denmark'), steps: [[D(1940, 4, 9), 'blue']] },
  { name: "os Países Baixos", where: isIn("Países Baixos", "Bélgica", "Luxemburgo"), steps: [[D(1940, 5, 10), 'blue']] },
  { name: 'Greece', where: isIn('Greece'), steps: [[D(1940, 10, 28), 'blue']] },
  { name: "Iugoslávia", where: t => YUGO.includes(t.country), steps: [[D(1941, 4, 6), 'blue']] },
  { name: "Etiópia", where: isIn("Etiópia"), steps: [[D(1935, 10, 3), 'blue']] },
  { name: "Tchecoslováquia", where: isIn('Czechia', "Eslováquia"), steps: [[1931, null], [D(1945, 5, 8), 'blue']] },
  { name: "as Índias Orientais Holandesas", where: isIn("Indonésia", 'Timor-Leste'), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "as Filipinas", where: isIn("Filipinas"), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "Papua e Nova Guiné", where: isIn('Papua New Guinea'), steps: [[D(1941, 12, 8), 'blue']] },
  { name: "Alemanha, ocupada", where: isIn('Germany', "Áustria"), steps: [[D(1945, 5, 8), 'blue']] },
  { name: "Japão, ocupado", where: isIn("Japão"), steps: [[D(1945, 8, 28), 'blue']] },
];
// Axis rule (red): each region taken from `seed` over [on0, on1] and lost over [off0, off1] (from `back`, or toward
// `seed` when `inward`). The aggressors' homelands are red from the start. Dates: Britannica, by campaign.
export const AXIS_RULE = [
  { key: 'germany', name: 'Germany', where: isIn('Germany'), on: [1931, 1931], off: [D(1945, 1, 12), D(1945, 5, 8)], seed: [13.4, 52.5], inward: true },
  { key: 'italy-s', name: "sul da Itália", where: t => t.country === 'Italy' && t.lat < 41.5, on: [1931, 1931], off: [D(1943, 7, 10), D(1943, 10, 1)], back: [14.5, 37.3] },
  { key: 'italy-c', name: "centro da Itália", where: t => t.country === 'Italy' && t.lat < 44, on: [1931, 1931], off: [D(1944, 6, 4), D(1944, 9, 1)], back: [12.5, 41.9] },
  { key: 'italy-n', name: "norte da Itália", where: isIn('Italy'), on: [1931, 1931], off: [D(1945, 4, 9), D(1945, 5, 2)], back: [11, 44] },
  { key: 'libya', name: "Líbia Italiana", where: isIn("Líbia"), on: [1931, 1931], off: [D(1942, 11, 4), D(1943, 1, 23)], back: [25, 31.5] },
  { key: 'ieast', name: "África Oriental Italiana", where: isIn("Eritreia", "Somália"), on: [1931, 1931], off: [D(1941, 1, 19), D(1941, 5, 19)], back: [38, 16] },
  { key: 'japan', name: "Japão", where: isIn("Japão"), on: [1931, 1931], off: [D(1945, 8, 15), D(1945, 8, 28)], seed: [139.7, 35.7] },
  { key: 'korea', name: "Coreia e Taiwan", where: isIn('North Korea', 'South Korea', "Taiwan"), on: [1931, 1931], off: [D(1945, 8, 9), D(1945, 9, 2)], back: [129, 42.5] },
  { key: 'manchuria', name: "Manchúria (Manchukuo)", where: t => t.country === 'China' && t.lon >= 119.5 && t.lat >= 41, on: [D(1931, 9, 18), D(1932, 2, 18)], seed: [123.4, 41.8], off: [D(1945, 8, 9), D(1945, 8, 20)], back: [131, 46] },
  { key: 'jehol', name: "Jehol", where: t => t.country === 'China' && t.lon >= 116.5 && t.lat >= 40.4 && !inPoly(CHINA38, t.lon, t.lat), on: [D(1933, 2, 23), D(1933, 3, 10)], seed: [119.5, 41.5], off: [D(1945, 8, 9), D(1945, 8, 20)], back: [131, 46] },
  { key: 'ethiopia', name: "Etiópia", where: isIn("Etiópia"), on: [D(1935, 10, 3), D(1936, 5, 5)], seed: [39.5, 14.4], off: [D(1941, 1, 19), D(1941, 5, 5)], back: [36, 13] },
  { key: 'china', name: "China ocupada", where: t => t.country === 'China' && (inPoly(CHINA38, t.lon, t.lat) || inPoly(CANTON, t.lon, t.lat)), on: [D(1937, 7, 7), D(1938, 10, 27)], seed: [116.2, 39.85], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.5, 29.6] },
  { key: 'austria', name: "Áustria", where: isIn("Áustria"), on: [D(1938, 3, 12), D(1938, 3, 13)], seed: [13, 48], off: [D(1945, 3, 29), D(1945, 5, 8)], back: [17, 48] },
  { key: 'sudeten', name: "os Sudetos", where: t => t.country === 'Czechia' && (t.lat > 50.3 || t.lon < 13.7 || (t.lat < 49 && t.lon < 15)), on: [D(1938, 10, 1), D(1938, 10, 10)], seed: [14, 50.6], off: [D(1945, 4, 15), D(1945, 5, 9)], back: [17, 49.5] },
  { key: 'czech', name: "Boêmia, Morávia e Eslováquia", where: isIn('Czechia', "Eslováquia"), on: [D(1939, 3, 15), D(1939, 3, 16)], seed: [14.4, 50.1], off: [D(1944, 12, 1), D(1945, 5, 9)], back: [21, 48.7] },
  { key: 'albania', name: "Albânia", where: isIn("Albânia"), on: [D(1939, 4, 7), D(1939, 4, 12)], seed: [19.4, 41.3], off: [D(1944, 10, 1), D(1944, 11, 29)], back: [20, 40] },
  { key: 'poland', name: 'Poland', where: isIn('Poland'), on: [D(1939, 9, 1), D(1939, 10, 6)], seed: [15.5, 52.5], off: [D(1944, 7, 20), D(1945, 2, 1)], back: [24, 51.5] },
  { key: 'kresy', name: "leste da Polônia (soviético a partir de setembro de 1939)", where: t => (t.country === 'Belarus' && t.lon < 27.6) || (t.country === 'Ukraine' && t.lon < 26.4 && t.lat > 48.3), on: [D(1941, 6, 22), D(1941, 7, 10)], seed: [23.5, 52], off: [D(1944, 3, 20), D(1944, 7, 28)], back: [28, 50] },
  { key: 'denmark', name: 'Denmark', where: isIn('Denmark'), on: [D(1940, 4, 9), D(1940, 4, 10)], seed: [9.5, 55], off: [D(1945, 5, 4), D(1945, 5, 6)], back: [12, 56] },
  { key: 'norway', name: "Noruega", where: isIn("Noruega"), on: [D(1940, 4, 9), D(1940, 6, 10)], seed: [10.7, 59.9], off: [D(1945, 5, 7), D(1945, 5, 9)], back: [10.7, 59.9] },
  { key: 'lowc', name: "Países Baixos, Bélgica e Luxemburgo", where: isIn("Países Baixos", "Bélgica", "Luxemburgo"), on: [D(1940, 5, 10), D(1940, 5, 28)], seed: [6.2, 50.8], off: [D(1944, 9, 3), D(1945, 5, 5)], back: [3.2, 50.6] },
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
  { key: 'egypt', name: "oeste do Egito", where: t => t.country === 'Egypt' && t.lon < 29.2, on: [D(1942, 6, 21), D(1942, 7, 1)], seed: [25, 31.5], off: [D(1942, 10, 23), D(1942, 11, 11)], back: [29, 30.8] },
  { key: 'indochina-n', name: "norte da Indochina", where: t => ["Vietnã", "Laos"].includes(t.country) && t.lat > 19, on: [D(1940, 9, 22), D(1940, 9, 26)], seed: [106, 22], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106, 21] },
  { key: 'indochina', name: "sul da Indochina", where: isIn("Vietnã", "Laos", "Camboja"), on: [D(1941, 7, 28), D(1941, 7, 31)], seed: [106.7, 10.8], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.7, 10.8] },
  { key: 'thailand', name: "Tailândia (aliada do Japão)", where: isIn("Tailândia"), on: [D(1941, 12, 8), D(1941, 12, 21)], seed: [100.5, 13.75], off: [D(1945, 8, 15), D(1945, 8, 20)], back: [100.5, 13.75] },
  { key: 'malaya', name: "Malaia e Singapura", where: isIn("Malásia"), on: [D(1941, 12, 8), D(1942, 2, 15)], seed: [102.2, 6.1], off: [D(1945, 8, 15), D(1945, 9, 12)], back: [103.8, 1.35] },
  { key: 'philippines', name: "as Filipinas", where: isIn("Filipinas"), on: [D(1941, 12, 8), D(1942, 5, 6)], seed: [120.6, 16.4], off: [D(1944, 10, 20), D(1945, 7, 5)], back: [125, 11] },
  { key: 'indies', name: "as Índias Orientais Holandesas", where: isIn("Indonésia", 'Timor-Leste'), on: [D(1942, 1, 11), D(1942, 3, 9)], seed: [117.6, 3.3], off: [D(1945, 8, 15), D(1945, 9, 2)], back: [106.8, -6.2] },
  { key: 'burma', name: "Birmânia", where: isIn("Mianmar"), on: [D(1942, 1, 15), D(1942, 5, 20)], seed: [98.6, 12.5], off: [D(1944, 12, 1), D(1945, 5, 3)], back: [96, 25] },
  { key: 'guinea', name: "norte da Nova Guiné", where: t => t.country === 'Papua New Guinea' && t.lat > -7, on: [D(1942, 1, 23), D(1942, 7, 21)], seed: [152, -4.2], off: [D(1943, 1, 22), D(1944, 9, 1)], back: [147.2, -9.4] },
];
// the turning points the map pins, each rising at its date. pal: red Axis, blue Allied, ink the rest
export const AXIS_PINS = [
  { key: 'mukden', name: "Mukden", t: D(1931, 9, 18), lon: 123.4, lat: 41.8, pal: 'red', what: "o Japão toma a Manchúria" },
  { key: 'addis', name: "Adis Abeba", t: D(1936, 5, 5), lon: 38.7, lat: 9.0, pal: 'red', what: "a Itália toma a capital da Etiópia" },
  { key: 'rhine', name: "a Renânia", t: D(1936, 3, 7), lon: 7.0, lat: 50.6, pal: 'red', what: "Hitler remilitariza a Renânia" },
  { key: 'madrid', name: "Espanha", t: D(1936, 7, 17), lon: -3.7, lat: 40.4, pal: 'ink', what: "a Guerra Civil Espanhola; Alemanha e Itália apoiam Franco (1936–1939)" },
  { key: 'nanjing', name: "Nanquim", t: D(1937, 12, 13), lon: 118.8, lat: 32.06, pal: 'red', what: "o Japão toma Nanquim; o massacre que se segue" },
  { key: 'munich', name: "Munique", t: D(1938, 9, 30), lon: 11.6, lat: 48.1, pal: 'ink', what: "o Acordo de Munique: Grã-Bretanha e França cedem os Sudetos" },
  { key: 'pact', name: "Moscou (o pacto)", t: D(1939, 8, 23), lon: 37.6, lat: 55.75, pal: 'dark', what: "o Pacto Nazi-Soviético" },
  { key: 'alamein', name: "El Alamein", t: D(1942, 11, 4), lon: 28.95, lat: 30.83, pal: 'blue', what: "os britânicos repelem o Eixo no Egito" },
  { key: 'stalingrad', name: "Stalingrado", t: D(1943, 2, 2), lon: 44.5, lat: 48.7, pal: 'blue', what: "o Sexto Exército alemão se rende" },
  { key: 'normandy', name: "Normandia", t: D(1944, 6, 6), lon: -0.6, lat: 49.3, pal: 'blue', what: "Dia D: os Aliados desembarcam na França" },
  { key: 'hiroshima', name: "Hiroshima", t: D(1945, 8, 6), lon: 132.45, lat: 34.39, pal: 'ink', what: "os Estados Unidos lançam bombas atômicas sobre Hiroshima (6 de agosto) e Nagasaki (9 de agosto)" },
];
export const AXIS_EVENTS = [
  ...AXIS_PINS.map(p => ({ t: p.t, text: p.what })),
  { t: D(1933, 1, 30), text: "Hitler torna-se chanceler da Alemanha" },
  { t: D(1933, 3, 27), text: "o Japão deixa a Liga das Nações" },
  { t: D(1935, 10, 3), text: "a Itália invade a Etiópia; as sanções da Liga fracassam" },
  { t: D(1937, 7, 7), text: "a Ponte Marco Polo: guerra total entre o Japão e a China" },
  { t: D(1938, 3, 12), text: "a Alemanha anexa a Áustria (o Anschluss)" },
  { t: D(1939, 3, 15), text: "a Alemanha ocupa o resto da Tchecoslováquia" },
  { t: D(1939, 9, 1), text: "a Alemanha invade a Polônia; Grã-Bretanha e França declaram guerra (3 de setembro)" },
  { t: D(1939, 9, 17), text: "a União Soviética invade o leste da Polônia" },
  { t: D(1940, 4, 9), text: "a Alemanha invade a Dinamarca e a Noruega" },
  { t: D(1940, 5, 10), text: "a Alemanha invade os Países Baixos e a França" },
  { t: D(1940, 6, 22), text: "a França assina um armistício; Vichy governa o sul" },
  { t: D(1940, 9, 27), text: "o Pacto Tripartite: Alemanha, Itália e Japão" },
  { t: D(1941, 4, 6), text: "a Alemanha invade a Iugoslávia e a Grécia" },
  { t: D(1941, 6, 22), text: "Operação Barbarossa: a Alemanha invade a União Soviética" },
  { t: D(1941, 12, 7), text: "o Japão ataca Pearl Harbor, a Malaia e as Filipinas" },
  { t: D(1942, 2, 15), text: "Singapura se rende ao Japão" },
  { t: D(1942, 6, 4), text: "Midway: a Marinha dos EUA afunda quatro porta-aviões japoneses" },
  { t: D(1943, 7, 10), text: "os Aliados desembarcam na Sicília; Kursk, a última ofensiva alemã no leste" },
  { t: D(1944, 6, 22), text: "a Operação Bagration destrói o Grupo de Exércitos Centro alemão" },
  { t: D(1945, 5, 8), text: "a Alemanha se rende" },
  { t: D(1945, 9, 2), text: "O Japão assina a rendição" },
].sort((a, b) => a.t - b.t);
export const axisEvent = t => last(AXIS_EVENTS, t);
// the war's toll, rounded; every figure is an estimate and the ranges are wide (Britannica; USHMM; Our World in Data)
export const WW2 = { dead: [70, 85], ussr: [24, 27], china: [15, 20], germany: [6.6, 8.8], japan: [2.5, 3.1], poland: [5.6, 5.8], indiaVolunteers: 2.5, hiroshima: [70, 140], nagasaki: [40, 74], tokyoRaid: 100 };   // millions, except the cities: thousands

// ---------- 7.8 mass atrocities: estimates of the dead, millions, with the range historians give ----------
// Armenian genocide: 600,000 to 1.5 million (Britannica; Armenian sources the higher); Holodomor: most estimates 3.5–5
// million, a 2015 demographic study 3.9 million; the Holocaust: about 6 million Jews (USHMM; Hilberg 5.1 million);
// Cambodia: 1.5–2 million (Yale Cambodian Genocide Program, about 1.7 million); Rwanda: 500,000–1,000,000 (UN about
// 800,000) in about 100 days.
export const ATROCITIES = [
  { key: 'armenian', name: "Genocídio armênio", short: "Genocídio armênio", who: "armênios otomanos", by: "o governo otomano (dos Jovens Turcos)", a: 1915.3, b: 1916.95, mid: 1.0, lo: 0.6, hi: 1.5 },
  { key: 'holodomor', name: "Holodomor", short: "Holodomor", who: "ucranianos", by: "o governo soviético de Stálin", a: 1932.4, b: 1933.95, mid: 3.9, lo: 3.5, hi: 5.0 },
  { key: 'holocaust', name: "Holocausto", short: "Holocausto", who: "judeus europeus", by: "a Alemanha nazista e seus colaboradores", a: 1941.5, b: 1945.35, mid: 6.0, lo: 5.1, hi: 6.0 },
  { key: 'cambodia', name: "Genocídio cambojano", short: "Camboja", who: "cambojanos", by: "o Khmer Vermelho", a: 1975.3, b: 1979.02, mid: 1.7, lo: 1.5, hi: 2.0 },
  { key: 'rwanda', name: "Genocídio de Ruanda", short: "Ruanda", who: "tutsis, e hutus que se opuseram ao massacre", by: "extremistas hutus no governo e nas milícias de Ruanda", a: 1994.26, b: 1994.54, mid: 0.8, lo: 0.5, hi: 1.0 },
];
export const yearsOf = a => Math.floor(a.b) > Math.floor(a.a) ? `${Math.floor(a.a)}–${Math.floor(a.b)}` : `${Math.floor(a.a)}`;
export const ATRO = { y0: 1900, y1: 2000 };
export const atroYear = c => ATRO.y0 + (ATRO.y1 - ATRO.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
export const atroNow = y => { let a = null; for (const x of ATROCITIES) if (x.a <= y + 1e-6) a = x; return a; };
// the Holocaust's other victims, and shares (USHMM): two of every three of Europe's Jews
export const HOLOCAUST = { jewsShare: 2 / 3, roma: [0.25, 0.5], disabled: 0.25, sovietPOW: 3, polish: 1.8, wannsee: D(1942, 1, 20), kristallnacht: D(1938, 11, 9), nuremberg: 1935 };
export const RWANDA = { start: D(1994, 4, 7), days: 100 };
export const CAMBODIA = { from: D(1975, 4, 17), to: D(1979, 1, 7), share: [0.2, 0.25] };

// ---------- 7.9 causation: the chain of causes, built a link at a time ----------
// col: column left to right; kind: war (red), economic (blue), political (dark), result (paper)
export const CHAIN = [
  { key: 'imperial', name: "rivalidade imperial", col: 0, row: 0, kind: 'political' },
  { key: 'alliances', name: "sistema de alianças", col: 0, row: 1, kind: 'political' },
  { key: 'militarism', name: 'militarism', col: 0, row: 2, kind: 'political' },
  { key: 'nationalism', name: 'nationalism', col: 0, row: 3, kind: 'political' },
  { key: 'ww1', name: "Primeira Guerra Mundial", col: 1, row: 1.5, kind: 'war' },
  { key: 'collapse', name: "colapso dos impérios", col: 2, row: 0, kind: 'result' },
  { key: 'versailles', name: "Versalhes e os mandatos", col: 2, row: 1.5, kind: 'political' },
  { key: 'depression', name: "Grande Depressão", col: 2, row: 3, kind: 'economic' },
  { key: 'fascism', name: "fascismo e militarismo", col: 3, row: 1.5, kind: 'political' },
  { key: 'ww2', name: "Segunda Guerra Mundial", col: 4, row: 1.5, kind: 'war' },
  { key: 'coldwar', name: "Guerra Fria", col: 5, row: 0.75, kind: 'result' },
  { key: 'decol', name: "descolonização", col: 5, row: 2.25, kind: 'result' },
];
export const LINKS = [
  ['imperial', 'ww1'], ['alliances', 'ww1'], ['militarism', 'ww1'], ['nationalism', 'ww1'],
  ['ww1', 'collapse'], ['ww1', 'versailles'], ['ww1', 'depression'],
  ['versailles', 'fascism'], ['depression', 'fascism'], ['collapse', 'fascism'],
  ['fascism', 'ww2'], ['depression', 'ww2'], ['ww2', 'coldwar'], ['ww2', 'decol'],
];
// each link grows in its own slot; the chain stands by 0.8, then sinks away (0.9–0.98)
export const linkU = (c, i) => { const u = frac(c / RUN), s = 0.04 + 0.052 * i; return smooth(s, s + 0.06, u) * (1 - smooth(0.9, 0.98, u)); };
// a box stands from the start (a first cause) or rises as the first arrow into it arrives
export const nodeU = (c, key) => { const i = LINKS.findIndex(l => l[1] === key), u = frac(c / RUN), s = i < 0 ? 0.01 : 0.04 + 0.052 * i + 0.05; return smooth(s, s + 0.03, u) * (1 - smooth(0.9, 0.98, u)); };
export const linkNow = c => { const u = frac(c / RUN); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.04 + 0.052 * i) k = i; }); return k; };
export const nodeOf = key => CHAIN.find(n => n.key === key);
