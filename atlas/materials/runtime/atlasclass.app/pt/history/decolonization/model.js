// Cold War and decolonization, c. 1900–present: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Dates are from
// Britannica and the UN unless noted; where historians disagree (death tolls, refugees, famine) the range is kept and
// the pages say "estimates vary". Countries are Natural Earth's names, as world/geo.js tags its tiles.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year: ymd(1947, 8, 15) → 1947.62; dateOf turns one back into a date for the readouts
const DAY = 864e5;
export const ymd = (y, m = 1, d = 1) => y + (Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 1)) / DAY / 365.25;
const MON = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const asDate = y => new Date(Date.UTC(Math.floor(y), 0, 1) + frac(y) * 365.25 * DAY);
export const monthOf = y => `${MON[asDate(y).getUTCMonth()]} ${Math.floor(y)}`;
export const dateOf = y => { const d = asDate(y); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${Math.floor(y)}`; };
export const RUN = 30;
const yearClock = (y0, y1, a, b, d) => c => y0 + (y1 - y0) * arc(frac(c / RUN), a, b, d);
// the latest of [[year, text], …] by y (or `none`)
export const latest = (list, y, none = '') => { let t = none; for (const [a, s] of list) if (a <= y + 1e-6) t = s; return t; };

export const UNIT = { from: 1900, share: '8–10%' };

// ---------- the cover and 8.5: independence, state by state ----------
// from: who ruled it in 1945; how: 'neg' won by negotiation (often after mass protest), 'arm' by armed struggle.
// state: the state it became (Sudan and South Sudan are one state until 2011; Somaliland joined Somalia five days
// after its own independence; East Pakistan became Bangladesh in 1971). part: a test on [lon, lat] where a country's
// tiles split (Malaya 1957, Sabah and Sarawak 1963; Aden and the south of Yemen 1967).
export const RULER = { uk: "Grã-Bretanha", fr: "França", nl: "os Países Baixos", pt: "Portugal", be: "Bélgica", it: "Itália (ex-colônia)", es: "Espanha", us: "os Estados Unidos", jp: "Japão (até 1945)", au: "Austrália", za: "África do Sul" };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, state: o.state || c, ...o });
export const INDEP = [
  I("Filipinas", 1946, 'us'), I("Jordânia", 1946, 'uk'), I("Síria", 1946, 'fr'), I("Líbano", 1943, 'fr'),
  I('India', 1947, 'uk'), I('Pakistan', 1947, 'uk'), I('Bangladesh', 1947, 'uk', 'neg', { state: 'Pakistan', note: "como Paquistão Oriental; Bangladesh a partir de 1971" }),
  I('Myanmar', 1948, 'uk'), I('Sri Lanka', 1948, 'uk'), I("Israel", 1948, 'uk'), I('North Korea', 1948, 'jp'), I('South Korea', 1948, 'jp'),
  I("Indonésia", 1949, 'nl', 'arm'), I("Líbia", 1951, 'it'), I('Cambodia', 1953, 'fr'), I('Laos', 1953, 'fr'), I('Vietnam', 1954, 'fr', 'arm'),
  I("Sudão", 1956, 'uk'), I("Sudão do Sul", 1956, 'uk', 'neg', { state: "Sudão", note: "parte do Sudão; Sudão do Sul desde 2011" }), I("Marrocos", 1956, 'fr'), I("Tunísia", 1956, 'fr'),
  I('Ghana', 1957, 'uk'), I("Malásia", 1957, 'uk', 'neg', { label: "Malaia", part: ([lo]) => lo < 106 }), I("Malásia", 1963, 'uk', 'neg', { label: "Sabah e Sarawak", part: ([lo]) => lo >= 106 }),
  I("Guiné", 1958, 'fr'),
  ...["Camarões", "Togo", "Madagascar", "Benin", "Níger", "Burkina Faso", "Costa do Marfim", "Chade", "Rep. Centro-Africana", "Congo", "Gabão", "Senegal", "Mali", "Mauritânia"].map(c => I(c, 1960, 'fr')),
  I("Rep. Dem. do Congo", 1960, 'be'), I("Somália", 1960, 'it'), I("Somalilândia", 1960, 'uk', 'neg', { state: "Somália", note: "uniu-se à Somália em 1.º de julho de 1960" }), I('Nigeria', 1960, 'uk'), I("Chipre", 1960, 'uk'),
  I("Serra Leoa", 1961, 'uk'), I("Tanzânia", 1961, 'uk', 'neg', { note: "como Tanganica; unida a Zanzibar em 1964" }), I("Kuwait", 1961, 'uk'),
  I("Argélia", 1962, 'fr', 'arm'), I("Uganda", 1962, 'uk'), I("Ruanda", 1962, 'be'), I("Burundi", 1962, 'be'),
  I("Quênia", 1963, 'uk'), I("Malaui", 1964, 'uk'), I("Zâmbia", 1964, 'uk'), I("Gâmbia", 1965, 'uk'),
  I("Botsuana", 1966, 'uk'), I("Lesoto", 1966, 'uk'), I("Guiana", 1966, 'uk'),
  I("Iêmen", 1967, 'uk', 'arm', { label: "Iêmen do Sul (Áden)", part: ([lo]) => lo >= 45.5 }),
  I("Guiné Eq.", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("Catar", 1971, 'uk'), I("Emirados Árabes Unidos", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("Angola", 1975, 'pt', 'arm'), I("Moçambique", 1975, 'pt', 'arm'), I("São Tomé e Príncipe", 1975, 'pt'),
  I("Papua-Nova Guiné", 1975, 'au'), I("Suriname", 1975, 'nl'), I("Djibuti", 1977, 'fr'), I("Ilhas Salomão", 1978, 'uk'),
  I("Zimbábue", 1980, 'uk', 'arm', { note: "a Rodésia, governada por uma minoria branca, declarou-se independente em 1965" }), I("Namíbia", 1990, 'za', 'arm'),
].filter(e => e.y >= 1945);
// still ruled from outside at the end of the run: Western Sahara (Spain left in 1976; Morocco holds most of it, its
// status disputed) and New Caledonia (France)
export const UNFREE = [{ c: 'W. Sahara', from: 'es', left: 1976 }, { c: "Nova Caledônia", from: 'fr', left: Infinity }];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
// states (not tiles) independent since 1945 by year y, among those in `list` (the world map leaves out the smallest)
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => e.state)).size;
export const COVER = { y0: 1945, y1: 1990 };
export const coverYear = yearClock(COVER.y0, COVER.y1, 0.04, 0.82, 0.9);
// the cover readout's notes, by year
export const MILESTONES = [
  [1945, "a ONU é fundada com 51 membros"], [1947, "Índia e Paquistão tornam-se independentes"], [1949, "a Indonésia conquista a independência dos holandeses"],
  [1954, "a França é derrotada em Dien Bien Phu"], [1957, "Gana, a primeira da África subsaariana"], [1960, "o “Ano da África”: 17 Estados africanos"],
  [1962, "a Argélia vence a guerra contra a França"], [1964, "Malaui e Zâmbia"], [1966, "Botsuana e Lesoto"], [1968, "Essuatíni, Guiné Equatorial"],
  [1971, "a Grã-Bretanha deixa o Golfo"], [1975, "fim do império português: Angola, Moçambique"], [1980, "Zimbábue"], [1990, "Namíbia, a última colônia da África"],
];

// ---------- 8.1 the empires in 1945, and their sea lanes ----------
export const EMPIRE = { run: RUN, laps: 2 };   // each ship sails its lane twice a run
// the lanes, [lon, lat] through the sea (London–Suez–Bombay–Singapore; Marseille–Algiers; Marseille–Dakar)
export const LANES = [
  { key: 'india', pal: 'red', name: "de Londres a Bombaim e Singapura, pelo Suez", pts: [[-1, 50.6], [-6, 48.5], [-10.5, 43.5], [-10, 38], [-6.5, 35.9], [0, 37], [8, 37.6], [14.5, 35.6], [24, 33.6], [32.3, 31.6], [33.2, 28], [36.5, 23], [40.5, 16.5], [43.5, 12.4], [48, 12.2], [56, 14], [65, 17], [72.6, 18.8], [74, 11], [77.5, 6.5], [81, 5.5], [92, 6], [97.5, 6.5], [100.5, 3.4], [103.8, 1.2]] },
  { key: 'algiers', pal: 'blue', name: "de Marselha a Argel", pts: [[5.4, 43.1], [5, 41], [4, 38.6], [3.1, 37]] },
  { key: 'dakar', pal: 'blue', name: "de Marselha a Dacar", pts: [[5.4, 43.1], [3, 40.5], [-1, 37.4], [-5.8, 35.9], [-10, 34.5], [-13.5, 28.8], [-17.5, 21.5], [-17.8, 14.7]] },
];
export const WW2 = { indianArmy: 2.5, ukLoan: 3.75, unFounding: 51, charter: 1945 };   // Indian Army: about 2.5 million (largest volunteer army); US loan to Britain, 1946: $3.75 billion

// ---------- 8.2 the blocs, year by year (the alliances; communist states; the Non-Aligned founders) ----------
// side: w the United States and its allies, e the Soviet Union, its allies and other communist states, n non-aligned.
// Each step applies from its year (a later step wins); part splits a country's tiles (East and West Germany, North
// and South Vietnam). The non-aligned founders are the 25 states at Belgrade, 1961 (Cuba, also a founder, is drawn
// with the communist side).
export const SOVIET = ['Russia', "Ucrânia", "Bielorrússia", "Cazaquistão", "Uzbequistão", "Turcomenistão", "Quirguistão", "Tajiquistão", "Geórgia", "Armênia", "Azerbaijão", "Estônia", "Letônia", "Lituânia"];
const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3, westG = ll => !eastG(ll), northV = ([, la]) => la >= 17, southV = ll => !northV(ll);
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "a União Soviética" }, { y: 1945, side: 'e', c: ['Mongolia'], why: "comunista desde 1924" },
  { y: 1946, side: 'e', c: ["Albânia", "Bulgária"], why: "governo comunista" }, { y: 1947, side: 'e', c: ["Polônia", "Romênia"], why: "governo comunista" },
  { y: 1948, side: 'e', c: ["Eslováquia"], why: "Tchecoslováquia: golpe comunista, fevereiro de 1948" }, { y: 1949, side: 'e', c: ["Hungria"], why: "governo comunista" },
  { y: 1949, side: 'e', c: ["Alemanha"], part: eastG, why: "Alemanha Oriental, outubro de 1949" },
  { y: 1948, side: 'e', c: ['North Korea'], why: 'North Korea' }, { y: 1949, side: 'e', c: ['China'], why: "a República Popular, 1.º de outubro de 1949" },
  { y: 1954, side: 'e', c: ['Vietnam'], part: northV, why: "Vietnã do Norte (Genebra, 1954)" }, { y: 1961, side: 'e', c: ["Cuba"], why: "Castro declara socialista a revolução" },
  { y: 1949, side: 'w', c: ['USA', "Canadá", 'United Kingdom', "França", "Bélgica", "Países Baixos", "Dinamarca", "Noruega", "Islândia", "Itália", "Portugal"], why: "OTAN, 1949" },
  { y: 1951, side: 'w', c: ["Austrália", "Nova Zelândia"], why: "ANZUS, 1951" }, { y: 1951, side: 'w', c: ["Japão", "Filipinas"], why: "tratados de segurança com os EUA, 1951" },
  { y: 1952, side: 'w', c: ["Grécia", "Turquia"], why: "OTAN, 1952" }, { y: 1953, side: 'w', c: ['South Korea'], why: "tratado de defesa com os EUA, 1953" },
  { y: 1954, side: 'w', c: ["Tailândia", 'Pakistan', 'Bangladesh'], why: "SEATO, 1954" }, { y: 1954, side: 'w', c: ['Taiwan'], why: "tratado de defesa com os EUA, 1954" },
  { y: 1955, side: 'w', c: ["Alemanha"], part: westG, why: "a Alemanha Ocidental entra na OTAN, 1955" }, { y: 1955, side: 'w', c: ['Iran', "Iraque"], why: "Pacto de Bagdá (CENTO), 1955" },
  { y: 1955, side: 'w', c: ['Vietnam'], part: southV, why: "Vietnã do Sul, apoiado pelos EUA" },
  { y: 1961, side: 'n', c: ["Afeganistão", "Argélia", 'Myanmar', 'Cambodia', 'Sri Lanka', "Rep. Dem. do Congo", "Etiópia", 'Ghana', "Guiné", 'India', "Indonésia", "Iraque", "Mali", "Marrocos", "Nepal", "Arábia Saudita", "Somália", "Somalilândia", "Sudão", "Sudão do Sul", "Tunísia", "Egito", "Iêmen", "Sérvia", "Croácia", "Bósnia e Herz.", "Montenegro"], why: "um dos fundadores do Movimento dos Não Alinhados, Belgrado, 1961" },
  { y: 1975, side: 'e', c: ['Vietnam', 'Laos', 'Cambodia'], why: "vitórias comunistas, 1975" }, { y: 1975, side: 'e', c: ["Angola", "Moçambique"], why: "governos marxistas, ajuda soviética e cubana" },
  { y: 1977, side: 'e', c: ["Etiópia"], why: "o Derg se volta para a União Soviética" }, { y: 1978, side: 'e', c: ["Afeganistão"], why: "golpe comunista, 1978; invasão soviética, 1979" },
  { y: 1979, side: 'n', c: ['Iran', 'Pakistan', 'Bangladesh'], why: "deixa o CENTO e se une aos Não Alinhados" }, { y: 1979, side: 'e', c: ["Nicarágua"], why: "os sandinistas assumem o poder" },
  { y: 1982, side: 'w', c: ["Espanha"], why: "OTAN, 1982" },
];
export const NAM = { founders: 25, today: 120, bandung: 1955, belgrade: 1961, bandungStates: 29 };
// proxy wars and crises, pinned from their start (Britannica). lon, lat: where the pin stands
export const PROXY = [
  { name: "Ponte Aérea de Berlim", a: 1948, b: 1949, lon: 13.4, lat: 52.5 }, { name: "Guerra da Coreia", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "Guerra do Vietnã", a: 1955, b: 1975, lon: 106.5, lat: 15.5 }, { name: "Crise do Congo", a: 1960, b: 1965, lon: 24, lat: -2 },
  { name: "crise dos mísseis de Cuba", a: 1962, b: 1962, lon: -79.5, lat: 22 }, { name: "guerra civil angolana", a: 1975, b: 2002, lon: 17.5, lat: -12.5 },
  { name: "guerra soviética no Afeganistão", a: 1979, b: 1989, lon: 67, lat: 34 }, { name: "guerra dos Contras, Nicarágua", a: 1981, b: 1990, lon: -85.5, lat: 12.8 },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "a aliança da época da guerra se desfaz");

// ---------- 8.3 the arms race: nuclear warheads, thousands (Kristensen and Norris, Bulletin of the Atomic
// Scientists, rounded; every figure is an estimate). The US stockpile peaked at about 31,000 in 1967; the Soviet one at
// about 40,000 in 1986. ----------
export const WARHEADS = {
  us: [[1945, 0.002], [1950, 0.3], [1955, 2.4], [1960, 18.6], [1965, 31.1], [1967, 31.3], [1970, 26.0], [1975, 27.5], [1980, 24.1], [1985, 23.4], [1990, 21.4]],
  su: [[1945, 0], [1949, 0.001], [1950, 0.005], [1955, 0.2], [1960, 1.6], [1965, 6.1], [1970, 11.6], [1975, 19.1], [1980, 30.1], [1985, 39.2], [1986, 40.2], [1990, 37.0]],
};
export const PEAK = { us: [1967, 31.3], su: [1986, 40.2] };
export const interp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, p] = t[i - 1], [b, q] = t[i]; return p + (q - p) * (y - a) / (b - a); } return t[t.length - 1][1]; };
// the arms-control treaties, marked on the graph
export const TREATIES = [[1963, "Tratado de Proibição Parcial de Testes", "Proibição de Testes"], [1968, 'Non-Proliferation', 'NPT'], [1972, "SALT I", "SALT I"], [1987, 'INF', 'INF'], [1991, "START I", "START I"]];   // [year, name, short label]
export const FIRSTS = [[1945, "bomba dos EUA (Hiroshima, Nagasaki)"], [1949, "primeira bomba soviética"], [1952, "primeira bomba de hidrogênio dos EUA"], [1957, "Sputnik"], [1962, "crise dos mísseis de Cuba"], [1969, "chegada à Lua"], [1983, "Iniciativa de Defesa Estratégica"]];
export const ARMS = { y0: 1945, y1: 1990, per: 2 };   // the stacks: one missile per 2,000 warheads
export const armsYear = yearClock(ARMS.y0, ARMS.y1, 0.04, 0.84, 0.92);

// ---------- 8.4 communism in Asia, 1934–1976: the Long March, the civil war, then Korea and Indochina ----------
// The regions and their dates are approximate: a schematic of control, not a survey. side r communist, b their
// opponents (the Nationalists; South Korea; South Vietnam), d Japan's empire. Each region's tiles change from its seed
// outward between d0 and d1.
export const CHINA = { y0: 1934, y1: 1976 };
export const chinaYear = yearClock(CHINA.y0, CHINA.y1, 0.03, 0.84, 0.92);
const inChina = t => t.country === 'China';
export const CIVIL = [   // the communist advance (first match wins)
  { name: "Tibete", d0: ymd(1950, 10), d1: ymd(1951, 10), seed: [97.2, 31.1], where: t => inChina(t) && t.lon < 98.6 && t.lat < 36 && t.lat > 27.5 },
  { name: "a base de Shaanxi (Yan’an)", d0: ymd(1935, 10), d1: ymd(1937, 1), seed: [108.6, 36.8], where: t => inChina(t) && Math.hypot(t.lon - 108.6, t.lat - 36.8) < 2.6 },
  { name: "Manchúria", d0: ymd(1946, 3), d1: ymd(1948, 11), seed: [126.6, 45.8], where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "norte da China", d0: ymd(1945, 9), d1: ymd(1949, 2), seed: [108.6, 36.8], where: t => inChina(t) && t.lat >= 33.6 && t.lon >= 105 },
  { name: "o vale do Yangtzé (Nanquim, Xangai)", d0: ymd(1949, 1), d1: ymd(1949, 8), seed: [117.5, 33.6], where: t => inChina(t) && t.lat >= 25.5 && t.lon >= 107 },
  { name: "o noroeste e Xinjiang", d0: ymd(1949, 8), d1: ymd(1949, 12), seed: [103.8, 36.1], where: t => inChina(t) && t.lat >= 33.6 },
  { name: "o sul (Cantão, Hainan)", d0: ymd(1949, 8), d1: ymd(1950, 5), seed: [114, 25.5], where: t => inChina(t) && t.lon >= 107 },
  { name: "o sudoeste (Chongqing, Chengdu)", d0: ymd(1949, 11), d1: ymd(1950, 3), seed: [106.5, 29.6], where: inChina },
];
export const ASIA_REDS = [   // the other communist states on the map
  { name: 'Mongolia', y: 1924, where: t => t.country === 'Mongolia' },
  { name: 'North Korea', y: ymd(1948, 9, 9), where: t => t.country === 'North Korea' },
  { name: "Vietnã do Norte", y: ymd(1954, 7, 21), where: t => t.country === 'Vietnam' && t.lat >= 17 },
  { name: 'Cambodia', y: ymd(1975, 4, 17), where: t => t.country === 'Cambodia' },
  { name: "Vietnã do Sul", y: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
  { name: 'Laos', y: ymd(1975, 12, 2), where: t => t.country === 'Laos' },
];
export const ASIA_BLUES = [   // anti-communist governments: [from, until]
  { name: "os nacionalistas em Taiwan", a: ymd(1945, 10, 25), b: Infinity, where: t => t.country === 'Taiwan' },
  { name: 'South Korea', a: ymd(1948, 8, 15), b: Infinity, where: t => t.country === 'South Korea' },
  { name: "Vietnã do Sul", a: ymd(1954, 7, 21), b: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
];
export const JAPAN = [   // Japan's empire: [from, until] (the surrender, 15 August 1945)
  { name: "Taiwan (a partir de 1895)", a: 1900, b: ymd(1945, 8, 15), where: t => t.country === 'Taiwan' },
  { name: "Coreia (a partir de 1910)", a: 1910, b: ymd(1945, 8, 15), where: t => t.country === 'North Korea' || t.country === 'South Korea' },
  { name: "Manchúria (Manchukuo, a partir de 1932)", a: 1932, b: ymd(1945, 8, 15), where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "leste da China (a partir de 1937)", a: ymd(1937, 7, 7), b: ymd(1945, 8, 15), seed: [116.4, 39.9], spread: 1.3, where: t => inChina(t) && t.lon >= 110.5 && t.lat > 22 && t.lat < 40.8 },
  { name: "Sudeste Asiático (1941–1942)", a: ymd(1941, 12, 8), b: ymd(1945, 8, 15), seed: [106, 15], spread: 0.45, where: t => ['Vietnam', 'Laos', 'Cambodia', "Malásia", "Singapura", "Indonésia", "Filipinas", 'Myanmar', "Brunei", 'Timor-Leste'].includes(t.country) },
];
// the Long March, October 1934 – October 1935 (Ruijin, the Xiang River, Zunyi, the Jinsha, Luding Bridge, the
// grasslands, Wuqi); about 86,000 set out and fewer than 10,000 arrived (estimates vary)
export const MARCH = { a: ymd(1934, 10, 16), b: ymd(1935, 10, 19), out: 86000, pts: [[116.0, 25.9], [114.3, 25.4], [111.6, 25.5], [110.9, 25.7], [109.3, 26.4], [107.6, 26.9], [106.9, 27.7], [105.8, 28.1], [104.2, 26.6], [102.6, 26.1], [102.2, 29.9], [102.7, 30.9], [102.4, 32.0], [102.6, 33.3], [103.9, 34.1], [106.0, 35.6], [108.2, 36.9]] };
export const marchU = y => smooth(MARCH.a, MARCH.b, y);
export const CHINA_PINS = [
  { name: "Yan’an", y: ymd(1937, 1), lon: 109.5, lat: 36.6 }, { name: "Pequim", y: ymd(1949, 10, 1), lon: 116.4, lat: 39.9 },
  { name: 'Taipei', y: ymd(1949, 12, 7), lon: 121.5, lat: 25.0 }, { name: "Pyongyang", y: ymd(1948, 9, 9), lon: 125.8, lat: 39.0 },
  { name: "Dien Bien Phu", y: ymd(1954, 5, 7), lon: 103.0, lat: 21.4 }, { name: 'Saigon', y: ymd(1975, 4, 30), lon: 106.7, lat: 10.8 },
];
export const CHINA_NOTES = [
  [CHINA.y0, "os comunistas são cercados em Jiangxi"], [MARCH.a, "começa a Longa Marcha"], [MARCH.b, "os marchadores chegam a Shaanxi"],
  [ymd(1937, 7, 7), "o Japão invade a China; trégua na guerra civil"], [ymd(1941, 12, 8), "o Japão toma o Sudeste Asiático"], [ymd(1945, 8, 15), "o Japão se rende; a guerra civil recomeça"],
  [ymd(1948, 11), "os comunistas tomam a Manchúria"], [ymd(1949, 10, 1), "Mao proclama a República Popular"], [ymd(1949, 12, 7), "os nacionalistas se mudam para Taiwan"],
  [ymd(1950, 6, 25), "a Guerra da Coreia (1950–1953)"], [ymd(1951, 10), "o Exército de Libertação Popular em Lhasa"], [ymd(1954, 5, 7), "Dien Bien Phu: a França deixa a Indochina"],
  [1958, "o Grande Salto Adiante (1958–1962)"], [1966, "a Revolução Cultural (1966–1976)"], [ymd(1975, 4, 30), "Saigon cai; Laos e Camboja tornam-se comunistas"],
];
export const LEAP = { deaths: [15, 45], from: 1958, to: 1962 };   // famine deaths, millions: estimates range from about 15 to 45

// ---------- 8.5 Africa's independence, and the UN's growth ----------
export const AFRICA = { y0: 1945, y1: 1992 };
export const afYear = yearClock(AFRICA.y0, AFRICA.y1, 0.03, 0.84, 0.92);
export const AF_OLD = ["Egito", "Etiópia", "Eritreia", "Libéria", "África do Sul"];   // independent before 1945 (Eritrea: federated with Ethiopia, 1952)
export const AF_ISLANDS = [["Maurício", 1968], ["Cabo Verde", 1975], ["Comores", 1975], ["Seicheles", 1976]];   // states the map's tiles are too coarse to draw
export const AF_LANDS = new Set(["Argélia", "Tunísia", "Marrocos", "Líbia", "Egito", 'W. Sahara', "Mauritânia", "Mali", "Níger", "Chade", "Sudão", "Sudão do Sul", "Eritreia", "Senegal", "Burkina Faso", "Etiópia", "Gâmbia", 'Nigeria', "Camarões", 'Guinea-Bissau', "Guiné", "Djibuti", "Benin", "Somália", 'Ghana', "Togo", "Somalilândia", "Costa do Marfim", "Rep. Centro-Africana", "Serra Leoa", "Libéria", "Quênia", "Rep. Dem. do Congo", "Uganda", "Congo", "Guiné Eq.", "Gabão", "São Tomé e Príncipe", "Ruanda", "Tanzânia", "Burundi", "Angola", "Zâmbia", "Malaui", "Moçambique", "Madagascar", "Zimbábue", "Namíbia", "Botsuana", "África do Sul", 'eSwatini', "Lesoto"]);
export const AF = INDEP.filter(e => AF_LANDS.has(e.c));
// African states independent by y: the four already independent in 1945 (Egypt, Ethiopia, Liberia, South Africa),
// the mainland and Madagascar, and the island states
export const afStates = y => 4 + new Set(AF.filter(e => e.y <= y + 1e-6).map(e => e.state)).size + AF_ISLANDS.filter(([, a]) => a <= y + 1e-6).length;
export const AF_TODAY = 54;   // with Eritrea (1993) and South Sudan (2011)
export const YEAR_OF_AFRICA = AF.filter(e => e.y === 1960 && e.state === e.c).length;   // 17
export const afNow = y => { const e = AF.filter(x => x.y <= y + 1e-6 && x.state === x.c); return e.length ? e[e.length - 1] : null; };
// UN member states (UN, “Growth in United Nations membership”), every five years
export const UN = [[1945, 51], [1950, 60], [1955, 76], [1960, 99], [1965, 117], [1970, 127], [1975, 144], [1980, 154], [1985, 159], [1990, 159]];
export const unAt = y => latest(UN, y, UN[0][1]);
export const ALGERIA = { from: 1954, to: 1962, deaths: "centenas de milhares (o governo da Argélia fala em 1.5 milhão)", pieds: "cerca de 900,000" };   // pieds-noirs who left for France, 1962 (estimates vary)

// ---------- 8.6 partition, 1947: two states and the refugees between them ----------
export const PART = { y0: ymd(1947, 3), y1: ymd(1948, 3), line: ymd(1947, 8, 17), pk: ymd(1947, 8, 14), in: ymd(1947, 8, 15), displaced: [10, 20], mid: 15, dead: [0.2, 2] };   // millions; the Radcliffe line published 17 August
export const partYear = yearClock(PART.y0, PART.y1, 0.04, 0.84, 0.92);
// the refugee streams: red Muslims going to Pakistan, blue Hindus and Sikhs going to India ([lon, lat], start → end)
export const STREAMS = [
  { key: 'w-pk', pal: 'red', name: "muçulmanos para o Paquistão Ocidental", pts: [[77.2, 28.6], [76.0, 30.3], [74.9, 31.6], [74.3, 31.5], [73.1, 31.4]] },
  { key: 'w-in', pal: 'blue', name: "hindus e siques para a Índia", pts: [[73.0, 33.6], [73.6, 32.4], [74.3, 31.6], [74.9, 31.6], [76.4, 30.4]] },
  { key: 'e-pk', pal: 'red', name: "muçulmanos para o Paquistão Oriental", pts: [[88.4, 22.6], [88.9, 23.2], [89.6, 23.6], [90.4, 23.8]] },
  { key: 'e-in', pal: 'blue', name: "hindus para Bengala Ocidental", pts: [[91.0, 24.6], [90.2, 24.4], [89.2, 23.6], [88.5, 22.9]] },
];
export const PART_NOTES = [
  [PART.y0, "Mountbatten chega como último vice-rei"], [ymd(1947, 6, 3), "o plano de partilha é anunciado"], [PART.pk, "Paquistão independente"],
  [PART.in, "Índia independente"], [PART.line, "a linha Radcliffe é publicada; começa a fuga"], [ymd(1947, 10, 22), "guerra pela Caxemira (até janeiro de 1949)"],
  [ymd(1948, 1, 30), "Gandhi é assassinado em Délhi"],
];
export const flowU = y => smooth(PART.line, PART.line + 0.12, y) * (1 - smooth(ymd(1947, 12), ymd(1948, 2), y));
export const NAKBA = { y: 1948, refugees: [700, 750] };   // thousands of Palestinians who fled or were expelled (estimates)

// ---------- 8.7 the Salt March, 12 March – 6 April 1930 (Sabarmati Ashram to Dandi, about 385 km, 78 marchers set
// out with Gandhi; tens of thousands joined along the way; more than 60,000 were jailed in the campaign that followed) ----------
export const SALT = { start: ymd(1930, 3, 12), arrive: ymd(1930, 4, 5), salt: ymd(1930, 4, 6), km: 385, marchers: 78, jailed: 60000,
  pts: [[72.58, 23.06], [72.78, 22.74], [72.95, 22.50], [72.82, 22.22], [72.75, 22.02], [72.97, 21.66], [72.80, 21.25], [72.92, 20.97], [72.80, 20.89]] };   // by Nadiad, Anand, Jambusar, Ankleshwar, Surat, Navsari
export const saltDay = c => SALT.start + (SALT.salt + 2 / 365 - SALT.start) * arc(frac(c / RUN), 0.04, 0.82, 0.92);
export const saltU = y => smooth(SALT.start, SALT.arrive, y);
export const RESIST = [
  { who: "Mohandas Gandhi", where: 'India', how: "satyagraha: desobediência civil não violenta", when: "Marcha do Sal, 1930; Deixem a Índia, 1942" },
  { who: "Martin Luther King Jr.", where: "os Estados Unidos", how: "boicotes, marchas e protestos de ocupação não violentos", when: "Montgomery, 1955–1956; Washington, 1963" },
  { who: "Nelson Mandela", where: "África do Sul", how: "desafio não violento, depois sabotagem (a partir de 1961)", when: "preso de 1962 a 1990; presidente em 1994" },
];
export const MANDELA = { jailed: 1962, freed: ymd(1990, 2, 11), years: 27, president: 1994, sharpeville: ymd(1960, 3, 21), killed: 69, apartheid: 1948 };

// ---------- 8.8 the end of the Cold War: communist rule ends, 1989–1991 ----------
export const END = { y0: 1985, y1: ymd(1992, 6), soviet: ymd(1991, 12, 26) };
export const endYear = yearClock(END.y0, END.y1, 0.04, 0.84, 0.92);
// when each left communist rule or the Soviet Union (the republics: independence declared after the August coup,
// except Lithuania, March 1990, and Georgia, April 1991; Albania: the Democratic Party's election win, March 1992)
export const LEFT = [
  { c: ["Polônia"], y: ymd(1989, 6, 4), what: "Polônia: o Solidariedade varre as cadeiras livres" }, { c: ["Hungria"], y: ymd(1989, 10, 23), what: "a Hungria declara a república" },
  { c: ["Alemanha"], part: eastG, y: ymd(1989, 11, 9), what: "Alemanha Oriental: abre-se o Muro de Berlim" }, { c: ["Bulgária"], y: ymd(1989, 11, 10), what: "Bulgária: Jivkov é deposto" },
  { c: ["Eslováquia"], y: ymd(1989, 11, 17), what: "Tchecoslováquia: a Revolução de Veludo" }, { c: ["Romênia"], y: ymd(1989, 12, 22), what: "Romênia: Ceaușescu é derrubado" },
  { c: ['Mongolia'], y: ymd(1990, 3, 9), what: "Mongólia: o Politburo renuncia" }, { c: ["Lituânia"], y: ymd(1990, 3, 11), what: "a Lituânia declara a independência" },
  { c: ["Geórgia"], y: ymd(1991, 4, 9), what: "a Geórgia declara a independência" }, { c: ["Estônia", "Letônia"], y: ymd(1991, 8, 20), what: "após o golpe fracassado: Estônia e Letônia" },
  { c: ["Ucrânia"], y: ymd(1991, 8, 24), what: "a Ucrânia declara a independência" }, { c: ["Bielorrússia"], y: ymd(1991, 8, 25), what: "a Bielorrússia declara a independência" },
  { c: ["Azerbaijão", "Uzbequistão", "Quirguistão"], y: ymd(1991, 8, 30), what: "Azerbaijão, Uzbequistão, Quirguistão" }, { c: ["Tajiquistão"], y: ymd(1991, 9, 9), what: "o Tajiquistão declara a independência" },
  { c: ["Armênia"], y: ymd(1991, 9, 21), what: "a Armênia declara a independência" }, { c: ["Turcomenistão"], y: ymd(1991, 10, 27), what: "o Turcomenistão declara a independência" },
  { c: ["Cazaquistão"], y: ymd(1991, 12, 16), what: "o Cazaquistão declara a independência" }, { c: ["Albânia"], y: ymd(1992, 3, 22), what: "Albânia: os comunistas perdem a eleição" },
];
export const STILL = ['China', 'North Korea', 'Vietnam', 'Laos', "Cuba"];   // communist rule went on
export const END_PINS = [
  { name: "Gdańsk: Solidariedade", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4 }, { name: "Cabul: as tropas soviéticas saem", y: ymd(1989, 2, 15), lon: 69.2, lat: 34.5 },
  { name: "Praça da Paz Celestial", y: ymd(1989, 6, 4), lon: 116.4, lat: 39.9, pal: 'blue' }, { name: "Abre-se o Muro de Berlim", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5 },
  { name: "Moscou: o golpe de agosto fracassa", y: ymd(1991, 8, 21), lon: 37.6, lat: 55.75 },
];
export const END_NOTES = [
  [END.y0, "Gorbachev torna-se líder soviético (março)"], [ymd(1986, 4, 26), "Chernobyl"], [ymd(1987, 12, 8), "o Tratado INF"], [ymd(1989, 2, 15), "as últimas tropas soviéticas deixam o Afeganistão"],
  ...LEFT.map(l => [l.y, l.what]).slice(0, 6), [ymd(1990, 10, 3), "Alemanha reunificada"], ...LEFT.map(l => [l.y, l.what]).slice(6),
  [END.soviet, "a União Soviética é dissolvida"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;

// ---------- 8.9 the unit on one strip: decolonization above, the Cold War below ----------
// k: dc decolonization and new states (red), rs resistance (dark), cw the Cold War and communism (blue)
export const TIME = { from: 1910, to: 2000, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "Revolução Russa", text: "os bolcheviques tomam o poder na Rússia" },
  { y: 1930, k: 'rs', short: "Marcha do Sal", text: "a Marcha do Sal de Gandhi" },
  { y: 1934, k: 'cw', short: "Longa Marcha", text: "a Longa Marcha (1934–1935)" },
  { y: 1947, k: 'dc', short: 'India', text: "Índia e Paquistão independentes; partilha" },
  { y: 1948, k: 'rs', short: "Apartheid", text: "o Partido Nacional da África do Sul inicia o apartheid" },
  { y: 1949, k: 'cw', short: "RPC, OTAN", text: "a República Popular da China; a OTAN" },
  { y: 1950, k: 'cw', short: "Coreia", text: "a Guerra da Coreia (1950–1953)" },
  { y: 1955, k: 'dc', short: "Bandung", text: "a Conferência de Bandung" },
  { y: 1957, k: 'dc', short: 'Ghana', text: "Gana independente" },
  { y: 1960, k: 'dc', short: "Ano da África", text: "17 Estados africanos independentes" },
  { y: 1962, k: 'cw', short: "Crise dos mísseis", text: "a crise dos mísseis de Cuba" },
  { y: 1962, k: 'dc', short: "Argélia", text: "Argélia independente" },
  { y: 1968, k: 'rs', short: "Protestos", text: "protestos de Paris a Praga e à Cidade do México" },
  { y: 1975, k: 'dc', short: "Angola", text: "fim do império português: Angola, Moçambique" },
  { y: 1975, k: 'cw', short: 'Saigon', text: "Saigon cai; o Vietnã é unificado sob governo comunista" },
  { y: 1979, k: 'cw', short: "Afeganistão", text: "a invasão soviética do Afeganistão" },
  { y: 1989, k: 'cw', short: "Parede", text: "o Muro de Berlim se abre" },
  { y: 1990, k: 'rs', short: "Mandela", text: "Mandela é libertado após 27 anos" },
  { y: 1991, k: 'cw', short: "Fim da URSS", text: "a União Soviética é dissolvida" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "Primeira Guerra Mundial" }, { a: 1939, b: 1945, k: 'ink', name: "Segunda Guerra Mundial" },
  { a: 1947, b: 1991, k: 'cw', name: "a Guerra Fria" }, { a: 1945, b: 1975, k: 'dc', name: "a grande onda de independências" },
];
