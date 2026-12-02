// Cold War and contemporary Europe, c. 1914–present: every date, number and name the pages, plates, readouts and
// questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Dates
// are from Britannica unless noted; data series are cited where they are set. Where historians disagree (deaths,
// refugees) the range is kept and the pages say "estimates vary". Countries are Natural Earth's names, as
// european/geo.js tags its tiles; historical states are rules on a country and a [lon, lat] test.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
// a date as a fractional year: ymd(1989, 11, 9) → 1989.86; dateOf turns one back into a date for the readouts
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
export const interp = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, p] = t[i - 1], [b, q] = t[i]; return p + (q - p) * (y - a) / (b - a); } return t[t.length - 1][1]; };

export const UNIT = { share: '10–15%', topics: 15 };
// Germany split along the inner-German border (roughly: east of 11.2° E and south of the Baltic coast's 50.3° N line
// is the Soviet zone, later East Germany), the same test on every map of the chapter
export const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3;
export const SOVIET = ['Russia', "Ucrânia", "Bielorrússia", "Estônia", "Letônia", "Lituânia", "Moldávia", "Geórgia", "Armênia", "Azerbaijão", "Cazaquistão"];
export const YUGO = ["Eslovênia", "Croácia", 'Bosnia and Herz.', "Sérvia", "Montenegro", "Kosovo", "Macedônia"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "a União Soviética" }, { y: 1945, side: 'n', c: ["Suécia", "Suíça", "Irlanda", 'Spain'], why: "neutros na guerra: Suécia, Suíça, Irlanda, a Espanha de Franco" },
  { y: 1945, side: 'e', c: YUGO, why: "a Iugoslávia comunista de Tito" }, { y: 1946, side: 'e', c: ["Albânia", "Bulgária"], why: "Albânia e Bulgária: regime comunista" },
  { y: 1947, side: 'e', c: ["Polônia", "Romênia"], why: "Polônia e Romênia: regime comunista" }, { y: 1948, side: 'e', c: ["Tchéquia", "Eslováquia"], why: "Tchecoslováquia: o golpe comunista, fevereiro de 1948" },
  { y: 1948, side: 'n', c: YUGO, why: "Tito rompe com Stalin (junho de 1948)" }, { y: 1948, side: 'n', c: ["Finlândia"], why: "O tratado da Finlândia com Moscou: neutra, não comunista" },
  { y: 1949, side: 'e', c: ["Hungria"], why: "Hungria: a República Popular" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Alemanha Oriental, outubro de 1949" },
  { y: 1949, side: 'w', c: ['United Kingdom', "França", "Bélgica", "Países Baixos", "Dinamarca", "Noruega", "Itália", "Portugal"], why: "A OTAN é fundada, abril de 1949" },
  { y: 1952, side: 'w', c: ["Grécia", "Turquia"], why: "Grécia e Turquia entram na OTAN" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "A Alemanha Ocidental entra na OTAN; o Pacto de Varsóvia responde" },
  { y: 1955, side: 'n', c: ["Áustria"], why: "Áustria: a ocupação termina, neutra" }, { y: 1982, side: 'w', c: ['Spain'], why: "A Espanha, de novo uma democracia, entra na OTAN" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "a aliança da época da guerra se desfaz");
// the Iron Curtain: the inner-German border from the Baltic, Bavaria's border with Czechoslovakia, Austria's with
// Czechoslovakia and Hungary ([lon, lat]); drawn from Churchill's speech (March 1946) to 1949
export const CURTAIN = { a: ymd(1946, 3, 5), b: 1950, pts: [[10.9, 54.0], [10.8, 53.1], [11.2, 52.4], [10.7, 51.8], [10.1, 51.0], [10.4, 50.4], [11.9, 50.4], [12.5, 50.2], [12.9, 49.6], [13.8, 48.8], [15.0, 48.9], [16.9, 48.6], [17.1, 48.0], [16.6, 47.4], [16.2, 46.9]] };
export const NATO = { founded: ymd(1949, 4, 4), founders: 12, pact: ymd(1955, 5, 14), pactMembers: 8, comecon: 1949 };

// ---------- 9.1 the armies of 1945: where each side stood when the war ended ----------
// Each region's tiles change from its seed outward between d0 and d1 (first match wins). s: r the Western Allies, b the
// Red Army, d Yugoslavia's and Albania's partisans, who liberated most of their own countries. A schematic: dates are
// those of the first and last big towns taken, not a front line.
const inC = (t, ...c) => c.includes(t.country);
export const WAR = { y0: ymd(1943, 7, 1), y1: ymd(1945, 6, 1) };
export const warYear = yearClock(WAR.y0, WAR.y1, 0.03, 0.82, 0.92);
export const FRONTS = [
  { s: 'r', name: "da Sicília a Roma", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "Itália") && t.lat < 41.9 },
  { s: 'r', name: "norte da Itália", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "Itália") },
  { s: 'r', name: "França", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "França") },
  { s: 'r', name: "Bélgica", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "Bélgica") },
  { s: 'r', name: "os Países Baixos", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "Países Baixos") },
  { s: 'b', name: "Alemanha oriental", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "Alemanha ocidental", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "Áustria ocidental", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "Áustria") && t.lon < 14.3 },
  { s: 'b', name: "Áustria oriental (Viena)", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "Áustria") },
  { s: 'r', name: "Boêmia ocidental (Plzeň)", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "Tchéquia") && t.lon < 13.5 },
  { s: 'b', name: "Boêmia e Morávia (Praga)", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "Tchéquia") },
  { s: 'r', name: "Dinamarca", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "Dinamarca") },
  { s: 'r', name: "Noruega (a rendição alemã)", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "Noruega") },
  { s: 'r', name: "Grécia", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "Grécia") },
  { s: 'b', name: "Ucrânia", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "Ucrânia") },
  { s: 'b', name: "Bielorrússia (Operação Bagration)", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "Bielorrússia") },
  { s: 'b', name: "Moldávia", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "Moldávia") },
  { s: 'b', name: "Estônia", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "Estônia") },
  { s: 'b', name: "Letônia", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "Letônia") },
  { s: 'b', name: "Lituânia", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "Lituânia") },
  { s: 'b', name: "Polônia", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "Polônia") },
  { s: 'b', name: "Romênia", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "Romênia") },
  { s: 'b', name: "Bulgária", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "Bulgária") },
  { s: 'b', name: "Hungria (Budapeste, fevereiro de 1945)", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "Hungria") },
  { s: 'b', name: "Eslováquia", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "Eslováquia") },
  { s: 'd', name: "Iugoslávia (os guerrilheiros de Tito, com o Exército Vermelho em Belgrado)", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "Albânia (seus guerrilheiros)", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "Albânia") },
];
export const WAR_NOTES = [
  [WAR.y0, "o Exército Vermelho venceu em Stalingrado e Kursk"], [ymd(1943, 7, 10), "os Aliados desembarcam na Sicília"], [ymd(1944, 6, 4), "Roma é tomada"],
  [ymd(1944, 6, 6), "Dia D: os desembarques na Normandia"], [ymd(1944, 6, 22), "A Operação Bagration esmaga o Grupo de Exércitos Centro alemão"], [ymd(1944, 8, 25), "Paris é libertada"],
  [ymd(1944, 8, 23), "A Romênia muda de lado"], [ymd(1944, 10, 20), "Belgrado é tomada"], [ymd(1945, 1, 17), "o Exército Vermelho toma Varsóvia"],
  [ymd(1945, 2, 4), "Ialta: Roosevelt, Churchill e Stalin se reúnem"], [ymd(1945, 4, 13), "Viena cai nas mãos do Exército Vermelho"], [ymd(1945, 4, 25), "os exércitos se encontram em Torgau, no Elba"],
  [ymd(1945, 5, 2), "Berlim se rende"], [ymd(1945, 5, 8), "A Alemanha se rende: Dia da Vitória na Europa"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("França", 1085, 691, 520), A("Alemanha Ocidental", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("Itália", 594, 405, 205, { note: "com Trieste" }), A("Países Baixos", 471, 302, 355), A("Bélgica", 195, 222, 360, { note: "com Luxemburgo" }),
  A("Áustria", 232, 166, 70), A("Dinamarca", 103, 87, 195), A("Grécia", 175, 156, 45), A("Noruega", 82, 90, 200), A("Suécia", 39, 48, 260),
  A("Turquia", 28, 59, 50), A("Irlanda", 88, 45, 0), A("Portugal", 0, 0, 70), A("Islândia", 6, 22, 15, { off: true }),
];
// the rows add up to 12,481 (the table's printed column total, 12,731, does not match its own 1950/51 rows), so
// the chapter uses the sum of the rows
export const aidSum = () => AID.reduce((a, r) => a + r.total, 0);
export const AID_TOTAL = aidSum();
// cumulative aid by date: nothing at the plan's start (April 1948), each fiscal year's aid by its end (30 June)
export const PLAN = { a: ymd(1948, 4, 3), ends: [ymd(1949, 6, 30), ymd(1950, 6, 30), ymd(1951, 6, 30)], speech: ymd(1947, 6, 5) };
export const aidAt = (r, y) => { const t = [[PLAN.a, 0]]; let s = 0; r.by.forEach((v, i) => { s += v; t.push([PLAN.ends[i], s]); }); return interp(t, y); };
export const aidAll = y => AID.reduce((a, r) => a + aidAt(r, y), 0);
export const aidYear = yearClock(ymd(1948, 1, 1), ymd(1951, 9, 1), 0.04, 0.8, 0.9);
// refused under Soviet pressure (July 1947: Poland and Czechoslovakia had first accepted) or kept out (Franco's Spain)
export const REFUSED = ["Polônia", "Tchéquia", "Eslováquia", "Hungria", "Romênia", "Bulgária", "Albânia", "Finlândia", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "Uzbequistão", "Turcomenistão", "Quirguistão", "Tajiquistão", "Mongólia"], why: "a União Soviética e a Mongólia" },
  { y: 1947, side: 'e', c: ["Polônia", "Romênia", "Bulgária", "Albânia"], why: "regime comunista na Europa Oriental" }, { y: 1948, side: 'e', c: ["Tchéquia", "Eslováquia", "Coreia do Norte"], why: "Tchecoslováquia; Coreia do Norte" },
  { y: 1949, side: 'e', c: ["Hungria", 'China'], why: "a República Popular da China" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Alemanha Oriental" },
  { y: 1949, side: 'w', c: ['USA', "Canadá", 'United Kingdom', "França", "Bélgica", "Países Baixos", "Dinamarca", "Noruega", "Islândia", "Itália", "Portugal"], why: "OTAN, abril de 1949" },
  { y: 1951, side: 'w', c: ["Austrália", "Nova Zelândia", "Japão", "Filipinas"], why: "ANZUS e o tratado EUA–Japão, 1951" }, { y: 1952, side: 'w', c: ["Grécia", "Turquia"], why: "Grécia e Turquia entram na OTAN" },
  { y: 1953, side: 'w', c: ["Coreia do Sul"], why: "o armistício da Coreia; um tratado dos EUA com o Sul" }, { y: 1954, side: 'e', c: ["Vietnã"], part: ([, la]) => la >= 17, why: "Vietnã do Norte (Genebra, 1954)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "Alemanha Ocidental na OTAN; o Pacto de Varsóvia" },
  { y: 1961, side: 'n', c: ["Índia", "Indonésia", "Egito", "Gana", "Sérvia", "Croácia", 'Bosnia and Herz.', "Montenegro", "Afeganistão", "Mianmar", "Sri Lanka", "Etiópia", "Argélia", "Marrocos", "Tunísia", "Mali", "Guiné", "Sudão", "Arábia Saudita", "Iraque", "Iêmen", "Somália", "Nepal", "Camboja", "Rep. Dem. do Congo"], why: "o Movimento dos Não Alinhados, Belgrado 1961" },
  { y: 1961, side: 'e', c: ["Cuba"], why: "Castro declara Cuba socialista" }, { y: 1975, side: 'e', c: ["Vietnã", "Laos", "Angola", "Moçambique"], why: "vitórias comunistas na Indochina; Angola, Moçambique" },
  { y: 1978, side: 'e', c: ["Afeganistão"], why: "Afeganistão: o golpe comunista; invasão soviética, dezembro de 1979" }, { y: 1982, side: 'w', c: ['Spain'], why: "A Espanha entra na OTAN" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "os aliados da guerra se desentendem");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "bloqueio de Berlim", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "Guerra da Coreia", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "Suez e Hungria", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "crise dos mísseis de Cuba", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "Guerra do Vietnã", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "Guerra do Yom Kippur", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "guerra civil angolana", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "guerra soviética no Afeganistão", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "dois Estados alemães: milhares cruzam para o Ocidente a cada semana"], [ymd(1953, 6, 17), "a revolta da Alemanha Oriental é esmagada"], [ymd(1958, 11, 10), "Khrushchev exige que o Ocidente deixe Berlim"],
  [WALL.up, "13 de agosto de 1961: arame, depois concreto, em torno de Berlim Ocidental"], [ymd(1961, 10, 27), "Tanques americanos e soviéticos se enfrentam no Checkpoint Charlie"], [WALL.kennedy, "Kennedy em Berlim Ocidental: \"Ich bin ein Berliner\""],
  [ymd(1972, 12, 21), "as duas Alemanhas se reconhecem (o Tratado Fundamental)"], [WALL.reagan, "Reagan diante do Portão de Brandemburgo"], [ymd(1989, 9, 11), "A Hungria abre sua fronteira com a Áustria"],
  [WALL.open, "9 de novembro de 1989: o Muro se abre"], [WALL.unity, "Alemanha reunificada"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "Alemanha Oriental", when: "junho de 1953", what: "greves e uma revolta por causa das metas de trabalho", end: "esmagada por tanques soviéticos" },
  { where: "Polônia (Poznań)", when: "junho–outubro de 1956", what: "uma revolta operária; Gomułka volta ao poder", end: "reforma dentro do bloco" },
  { where: "Hungria", when: "outubro–novembro de 1956", what: "Imre Nagy retira a Hungria do Pacto de Varsóvia", end: "invasão soviética; Nagy executado em 1958" },
  { where: "Tchecoslováquia", when: "janeiro–agosto de 1968", what: "o \"socialismo com rosto humano\" de Dubček", end: "invasão do Pacto de Varsóvia, 20–21 de agosto" },
  { where: "Polônia", when: '1980–1981', what: "Solidariedade, um sindicato livre", end: "lei marcial, dezembro de 1981" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "Eslovênia", y: ymd(1991, 6, 25), how: "uma guerra de dez dias" }, { c: "Croácia", y: ymd(1991, 6, 25), how: "guerra com rebeldes sérvios e o exército iugoslavo, até 1995" },
  { c: "Macedônia", y: ymd(1991, 9, 8), how: "uma votação pacífica" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "guerra, 1992–1995" },
  { c: "Montenegro", y: ymd(2006, 6, 3), how: "um referendo" }, { c: "Kosovo", y: ymd(2008, 2, 17), how: "depois da guerra (1998–1999) e da administração da ONU", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "Vukovar", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "cai após um cerco de 87 dias" },
  { name: "Sarajevo", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "sitiada de abril de 1992 a fevereiro de 1996" },
  { name: "Srebrenica", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "cerca de 8,000 homens e meninos bósnios muçulmanos mortos" },
  { name: "Belgrado", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "A OTAN bombardeia a Iugoslávia, março–junho de 1999" },
  { name: "Pristina", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "A OTAN e a ONU assumem o Kosovo" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "a Liga dos Comunistas se desfaz; eleições livres nas repúblicas"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "Bósnia e Herzegovina" : e.c} declara independência`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "Os Acordos de Dayton encerram a guerra da Bósnia"], [ymd(2001, 4, 1), "Milošević é preso; enviado a Haia"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "Irlanda do Norte", who: "o IRA e as forças paramilitares legalistas", when: '1968–1998', end: "o Acordo da Sexta-Feira Santa, 1998", dead: "cerca de 3,500" },
  { where: "o País Basco", who: 'ETA', when: '1959–2018', end: "A ETA encerra sua campanha armada em 2011 e se dissolve em 2018", dead: "mais de 800" },
  { where: "Chechênia", who: "separatistas chechenos contra a Rússia", when: '1994–1996, 1999–2009', end: "Grozny destruída; o controle russo é restabelecido", dead: "dezenas de milhares" },
  { where: "Bélgica", who: "partidos flamengos e valões", when: "a partir dos anos 1960", end: "um Estado federal (1993), de forma pacífica", dead: '—' },
];

// ---------- 9.6 western democracies: the boom and its end (graph paper) ----------
// GDP per person, 2011 dollars: Maddison Project Database 2023 (Bolt and van Zanden), via Our World in Data; its
// "Western Europe" and "Eastern Europe" (the Soviet bloc without the USSR) regional series, every ten years.
export const GDP = {
  west: [[1950, 7240], [1960, 10929], [1970, 16097], [1980, 20870], [1990, 25367], [2000, 32593], [2010, 37420], [2020, 38163]],
  east: [[1950, 4133], [1960, 5866], [1970, 8330], [1980, 9784], [1990, 10091], [2000, 8834], [2010, 16320], [2020, 19579]],
};
export const gdpAt = (k, y) => interp(GDP[k], y);
// average yearly growth between two decades, %
export const growth = (k, a, b) => 100 * (Math.pow(gdpAt(k, b) / gdpAt(k, a), 1 / (b - a)) - 1);
export const GROW = { y0: 1950, y1: 2020 };
export const growYear = yearClock(GROW.y0, GROW.y1, 0.03, 0.84, 0.92);
export const GROW_MARKS = [[1957, "Roma"], [1973, "choque do petróleo"], [1979, "Thatcher"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "Grã-Bretanha: o Relatório Beveridge", when: 1942 }, { what: "França: a Sécurité sociale", when: 1945 }, { what: "Grã-Bretanha: o Serviço Nacional de Saúde", when: 1948 },
  { what: "Alemanha Ocidental: a \"economia social de mercado\"", when: 1949 }, { what: "Suécia: o \"lar do povo\" (folkhemmet)", when: "a partir de 1932" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["Polônia"], y: ymd(1989, 6, 4), what: "Polônia: o Solidariedade varre as cadeiras livres" }, { c: ["Hungria"], y: ymd(1989, 10, 23), what: "a Hungria declara a república" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "Alemanha Oriental: abre-se o Muro de Berlim" }, { c: ["Bulgária"], y: ymd(1989, 11, 10), what: "Bulgária: Jivkov é deposto" },
  { c: ["Tchéquia", "Eslováquia"], y: ymd(1989, 11, 17), what: "Tchecoslováquia: a Revolução de Veludo" }, { c: ["Romênia"], y: ymd(1989, 12, 22), what: "Romênia: Ceaușescu é derrubado" },
  { c: ["Lituânia"], y: ymd(1990, 3, 11), what: "a Lituânia declara a independência" }, { c: ["Geórgia"], y: ymd(1991, 4, 9), what: "a Geórgia declara a independência" },
  { c: ["Estônia"], y: ymd(1991, 8, 20), what: "depois do golpe fracassado: Estônia" }, { c: ["Letônia"], y: ymd(1991, 8, 21), what: "Letônia" },
  { c: ["Ucrânia"], y: ymd(1991, 8, 24), what: "a Ucrânia declara a independência" }, { c: ["Bielorrússia"], y: ymd(1991, 8, 25), what: "a Bielorrússia declara a independência" },
  { c: ["Moldávia"], y: ymd(1991, 8, 27), what: "A Moldávia declara independência" }, { c: ["Azerbaijão"], y: ymd(1991, 8, 30), what: "O Azerbaijão declara independência" },
  { c: ["Armênia"], y: ymd(1991, 9, 21), what: "a Armênia declara a independência" }, { c: ["Cazaquistão"], y: ymd(1991, 12, 16), what: "o Cazaquistão declara a independência" },
  { c: ["Albânia"], y: ymd(1992, 3, 22), what: "Albânia: os comunistas perdem a eleição" },
];
export const FALL_PINS = [
  { name: "Gdańsk", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "Solidariedade, 1980" }, { name: "Berlim", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "o Muro se abre" },
  { name: "Praga", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "a Revolução de Veludo" }, { name: "Timișoara", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "começa a revolta romena" },
  { name: "Vilnius", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "Tropas soviéticas matam 14" }, { name: "Moscou", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "o golpe de agosto fracassa" },
];
export const FALL_NOTES = [
  [FALL.y0, "As reformas de Gorbatchov; greves na Polônia"], [ymd(1989, 2, 6), "As negociações da Mesa Redonda polonesa"], [ymd(1989, 9, 11), "A Hungria abre sua fronteira com a Áustria"],
  [ymd(1989, 10, 9), "70,000 marcham em Leipzig"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "Alemanha reunificada"], [FALL.soviet, "a União Soviética é dissolvida"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("Finlândia", 1906), V1("Noruega", 1913), V1("Dinamarca", 1915), V1(['Russia', "Ucrânia", "Bielorrússia"], 1917), V1(["Estônia", "Letônia", "Lituânia"], 1918),
  V1("Polônia", 1918), V1('Germany', 1918), V1("Áustria", 1918), V1('United Kingdom', 1928, 1918), V1("Irlanda", 1922, 1918),
  V1("Países Baixos", 1919), V1("Suécia", 1919), V1(["Tchéquia", "Eslováquia"], 1920), V1('Spain', 1931), V1("Turquia", 1934),
  V1("França", 1944), V1("Itália", 1945), V1("Bélgica", 1948), V1("Grécia", 1952), V1("Suíça", 1971), V1("Portugal", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " e outros" : ''}: o voto igual`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}: um primeiro voto, limitado`])].sort((a, b) => a[0] - b[0]), y, "nenhuma mulher europeia vota em eleições nacionais");
export const WOMEN = [
  { who: "Margaret Thatcher", what: "primeira-ministra do Reino Unido", when: '1979–1990' },
  { who: "Mary Robinson", what: "presidente da Irlanda", when: '1990–1997' },
  { who: "Édith Cresson", what: "primeira-ministra da França", when: '1991–1992' },
  { who: "Angela Merkel", what: "chanceler da Alemanha", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "Grã-Bretanha", fr: "França", nl: "os Países Baixos", be: "Bélgica", pt: "Portugal", it: "Itália", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("Jordânia", 1946, 'uk'), I("Síria", 1946, 'fr'), I("Índia", 1947, 'uk'), I("Paquistão", 1947, 'uk'), I("Bangladesh", 1947, 'uk', 'neg', { note: "como Paquistão Oriental" }),
  I("Mianmar", 1948, 'uk'), I("Sri Lanka", 1948, 'uk'), I("Indonésia", 1949, 'nl', 'arm'), I("Líbia", 1951, 'it'), I("Camboja", 1953, 'fr'), I("Laos", 1953, 'fr'),
  I("Vietnã", 1954, 'fr', 'arm'), I("Sudão", 1956, 'uk'), I("Sudão do Sul", 1956, 'uk'), I("Marrocos", 1956, 'fr'), I("Tunísia", 1956, 'fr'), I("Gana", 1957, 'uk'),
  I("Malásia", 1957, 'uk'), I("Guiné", 1958, 'fr'),
  ...["Camarões", "Togo", "Madagascar", "Benin", "Níger", "Burkina Faso", "Costa do Marfim", "Chade", "Rep. Centro-Africana", "Congo", "Gabão", "Senegal", "Mali", "Mauritânia"].map(c => I(c, 1960, 'fr')),
  I("Rep. Dem. do Congo", 1960, 'be'), I("Somália", 1960, 'it'), I("Somalilândia", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("Serra Leoa", 1961, 'uk'), I("Tanzânia", 1961, 'uk'),
  I("Argélia", 1962, 'fr', 'arm'), I("Uganda", 1962, 'uk'), I("Burundi", 1962, 'be'), I("Quênia", 1963, 'uk'), I("Malaui", 1964, 'uk'), I("Zâmbia", 1964, 'uk'), I("Gâmbia", 1965, 'uk'),
  I("Botsuana", 1966, 'uk'), I("Lesoto", 1966, 'uk'), I("Guiana", 1966, 'uk'), I("Iêmen", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "Iêmen do Sul (Áden)" }),
  I("Guiné Eq.", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("Catar", 1971, 'uk'), I("Emirados Árabes Unidos", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("Angola", 1975, 'pt', 'arm'), I("Moçambique", 1975, 'pt', 'arm'), I("Suriname", 1975, 'nl'), I("Djibuti", 1977, 'fr'), I("Ilhas Salomão", 1978, 'uk'),
  I("Zimbábue", 1980, 'uk', 'arm', { note: "depois da guerra da Rodésia, governada por uma minoria branca" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "Paquistão", 'S. Sudan': "Sudão", Somaliland: "Somália" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "os impérios em sua maior extensão, seus governantes esgotados pela guerra"], [1947, "Índia e Paquistão tornam-se independentes"], [1949, "A Indonésia vence sua guerra contra os holandeses"],
  [1954, "A França é derrotada em Dien Bien Phu; começa a guerra da Argélia"], [1956, "Suez: Grã-Bretanha e França são forçadas a recuar"], [1957, "Gana, a primeira da África subsaariana"],
  [1960, "o \"Ano da África\""], [1962, "a Argélia vence a guerra contra a França"], [1967, "A Grã-Bretanha deixa Áden"], [1971, "a Grã-Bretanha deixa o Golfo"],
  [1975, "fim do império português: Angola, Moçambique"], [1980, "Zimbábue"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "cerca de 800,000", settlers: "cerca de um milhão" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["França", 'Germany', "Itália", "Bélgica", "Países Baixos"], off: ["Luxemburgo"], part: { Germany: ll => !eastG(ll) }, what: "os seis fundam a Comunidade do Carvão e do Aço" },
  { y: 1973, c: ['United Kingdom', "Irlanda", "Dinamarca"], what: "O Reino Unido, a Irlanda e a Dinamarca entram" }, { y: 1981, c: ["Grécia"], what: "A Grécia entra" },
  { y: 1986, c: ['Spain', "Portugal"], what: "Espanha e Portugal entram" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "A Alemanha Oriental entra por meio da reunificação", noCount: true },
  { y: 1995, c: ["Áustria", "Finlândia", "Suécia"], what: "Áustria, Finlândia e Suécia entram" },
  { y: ymd(2004, 5, 1), c: ["Polônia", "Tchéquia", "Eslováquia", "Hungria", "Eslovênia", "Estônia", "Letônia", "Lituânia", "Chipre"], off: ["Malta"], what: "dez entram, oito deles antes comunistas" },
  { y: 2007, c: ["Romênia", "Bulgária"], what: "Romênia e Bulgária entram" }, { y: ymd(2013, 7, 1), c: ["Croácia"], what: "A Croácia entra" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "a Declaração Schuman, 9 de maio de 1950"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "o Tratado de Roma: o Mercado Comum"], [ymd(1993, 11, 1), "o Tratado de Maastricht: a União Europeia"],
  [1995, "o espaço Schengen abre suas fronteiras"], [1999, "o euro, para os bancos (moedas e notas em 2002)"], [BREXIT.vote, `A Grã-Bretanha vota por sair, ${BREXIT.leave}%`], [BREXIT.left, "A Grã-Bretanha sai"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "Turquia para a Alemanha Ocidental (o acordo de 1961)", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "Argélia para a França", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "Marrocos para a França, a Bélgica e os Países Baixos", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "Portugal para a França", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "sul da Itália para a Suíça e a Alemanha Ocidental", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "o Caribe para a Grã-Bretanha (a partir de 1948)", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "Síria para a Alemanha pela rota dos Bálcãs, 2015", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["Itália", 1955], ['Spain', 1960], ["Grécia", 1960], ["Turquia", 1961], ["Marrocos", 1963], ["Portugal", 1964], ["Tunísia", 1965], ["Iugoslávia", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "Frente Nacional (França)", founded: 1972, mark: "Jean-Marie Le Pen chega ao segundo turno da eleição presidencial, 2002" },
  { party: "Partido da Liberdade (Áustria)", founded: 1956, mark: "entra no governo sob a influência de Jörg Haider, 2000" },
];

// ---------- 9.12 medicine: life expectancy at birth, France and Russia (graph paper) ----------
// years (Riley 2005 to 1950, then the UN World Population Prospects 2024; via Our World in Data). Russia's dip after
// 1990 is the collapse of the Soviet economy and health care.
export const LIFE = {
  fr: [[1900, 45.1], [1913, 51.4], [1920, 51.8], [1938, 58.9], [1950, 66.4], [1960, 70.4], [1970, 72.1], [1980, 74.2], [1990, 76.8], [2000, 79.0], [2010, 81.4], [2019, 82.7], [2023, 83.3]],
  ru: [[1900, 30.5], [1920, 20.5], [1938, 41.4], [1950, 55.5], [1960, 68.3], [1970, 68.7], [1980, 67.5], [1990, 69.3], [2000, 65.0], [2010, 68.2], [2019, 73.1], [2023, 73.2]],
};
export const lifeAt = (k, y) => interp(LIFE[k], y);
export const LIFEC = { y0: 1900, y1: 2023 };
export const lifeYear = yearClock(LIFEC.y0, LIFEC.y1, 0.03, 0.84, 0.92);
export const MED = [
  [1928, 'penicillin', "Alexander Fleming descobre a penicilina (produzida em massa a partir dos anos 1940)"], [1948, 'NHS', "O Serviço Nacional de Saúde britânico: atendimento gratuito para todos"],
  [1961, "a pílula", "a pílula anticoncepcional à venda na Alemanha Ocidental e na Grã-Bretanha"], [1967, "lei do aborto", "A Lei do Aborto britânica; a França permite a contracepção"],
  [1978, 'IVF', "Louise Brown, o primeiro bebê concebido por fertilização in vitro, nasce na Inglaterra"], [1996, "Dolly", "A ovelha Dolly, o primeiro mamífero clonado a partir de uma célula adulta"],
  [2003, 'genome', "o genoma humano sequenciado"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["Reino Unido (exceto a Irlanda do Norte)", 1967], ["França (a lei Veil)", 1975], ["Alemanha Ocidental", 1976], ["Itália", 1978], ["Irlanda (referendo)", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "rádio da BBC", text: "a British Broadcasting Company vai ao ar" },
  { y: 1936, k: 'tc', short: "televisão da BBC", text: "a BBC inicia a televisão regular" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "Críticos franceses atacam a \"coca-colonização\" com a expansão da Coca-Cola" },
  { y: 1956, k: 'tc', short: "Eurovisão", text: "o primeiro Festival Eurovisão da Canção, transmitido por toda a Europa Ocidental" },
  { y: 1962, k: 'tc', short: "Telstar", text: "a primeira transmissão de televisão ao vivo através do Atlântico, por satélite" },
  { y: 1972, k: 'gr', short: "Os Limites do Crescimento", text: "o relatório do Clube de Roma alerta para o esgotamento do planeta" },
  { y: 1983, k: 'gr', short: "Verdes", text: "Os Verdes da Alemanha Ocidental entram no Bundestag (5.6%, 27 cadeiras)" },
  { y: 1989, k: 'tc', short: "Web", text: "Tim Berners-Lee propõe a World Wide Web no CERN" },
  { y: 1990, k: 'us', short: "McDonald's em Moscou", text: "O McDonald's abre em Moscou" },
  { y: 1991, k: 'tc', short: 'GSM', text: "a primeira chamada de celular GSM, na Finlândia" },
  { y: 1992, k: 'us', short: "Euro Disney", text: "A Euro Disney abre nos arredores de Paris" },
  { y: 1995, k: 'tc', short: 'WTO', text: "A Organização Mundial do Comércio substitui o GATT" },
  { y: 1997, k: 'gr', short: "Quioto", text: "o Protocolo de Kyoto sobre os gases do efeito estufa" },
  { y: 1999, k: 'gr', short: "Millau", text: "Agricultores franceses desmontam um McDonald's em Millau" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "o smartphone: a internet em cada bolso" },
  { y: 2015, k: 'gr', short: "Paris", text: "o Acordo de Paris sobre o clima" },
];
export const techAt = y => { let e = null; for (const v of TECH_EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const GREENS = { y: 1983, share: 5.6, seats: 27, government: 1998 };

// ---------- 9.14 births: the baby boom and after (total fertility rate, children per woman) ----------
// UN World Population Prospects 2024, via Our World in Data (rounded to two places). Replacement is about 2.1.
export const TFR = {
  fr: [[1950, 2.97], [1955, 2.70], [1960, 2.74], [1964, 2.88], [1970, 2.48], [1975, 1.94], [1980, 1.95], [1985, 1.82], [1990, 1.78], [1995, 1.72], [2000, 1.88], [2005, 1.92], [2010, 2.02], [2015, 1.93], [2020, 1.79], [2023, 1.64]],
  it: [[1950, 2.52], [1955, 2.34], [1960, 2.38], [1964, 2.66], [1970, 2.40], [1975, 2.18], [1980, 1.65], [1985, 1.42], [1990, 1.33], [1995, 1.19], [2000, 1.25], [2005, 1.33], [2010, 1.44], [2015, 1.34], [2020, 1.24], [2023, 1.20]],
  de: [[1950, 2.19], [1955, 2.16], [1960, 2.38], [1964, 2.53], [1970, 2.02], [1975, 1.48], [1980, 1.56], [1985, 1.38], [1990, 1.46], [1995, 1.26], [2000, 1.39], [2005, 1.34], [2010, 1.40], [2015, 1.50], [2020, 1.53], [2023, 1.44]],
};
export const tfrAt = (k, y) => interp(TFR[k], y);
export const REPLACE = 2.1;
export const ROMANIA = { y0: 1966, tfr0: 1.87, tfr1: 3.59, decree: ymd(1966, 10, 1) };   // Decree 770 bans abortion; the rate nearly doubles in 1967
export const BIRTHS = { y0: 1950, y1: 2023 };
export const birthYear = yearClock(BIRTHS.y0, BIRTHS.y1, 0.03, 0.84, 0.92);
export const ARTS = [
  { k: "artes visuais", items: "Cubismo (Picasso, Braque, a partir de 1907), Futurismo (1909), Dadaísmo (Zurique, 1916), Surrealismo (1924), Expressionismo Abstrato, Pop Art" },
  { k: 'architecture', items: "a Bauhaus (Weimar, 1919), o modernismo (Le Corbusier), o pós-modernismo" },
  { k: 'music', items: "A Sagração da Primavera, de Stravinsky (Paris, 1913), o método dodecafônico de Schoenberg, Richard Strauss" },
  { k: 'writers', items: "Kafka, Joyce (Ulysses, 1922), Woolf, Remarque (Nada de novo no front, 1929), Sartre" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "Revolução", text: "os bolcheviques tomam o poder na Rússia" },
  { y: 1945, k: 'cw', short: "Yalta", text: "Ialta; a Europa dividida onde os exércitos se encontraram" },
  { y: 1948, k: 'eu', short: "Marshall", text: "O Plano Marshall começa" },
  { y: 1949, k: 'cw', short: 'NATO', text: "OTAN; dois Estados alemães" },
  { y: 1949, k: 'so', short: "O Segundo Sexo", text: "O Segundo Sexo, de Beauvoir" },
  { y: 1956, k: 'cw', short: "Hungria", text: "a revolta húngara esmagada" },
  { y: 1957, k: 'eu', short: "Roma", text: "o Tratado de Roma" },
  { y: 1961, k: 'cw', short: "Parede", text: "o Muro de Berlim" },
  { y: 1962, k: 'so', short: "Vaticano II", text: "o Concílio Vaticano II é aberto" },
  { y: 1962, k: 'eu', short: "Argélia", text: "Argélia independente" },
  { y: 1968, k: 'so', short: '1968', text: "Maio de 1968 em Paris; a Primavera de Praga" },
  { y: 1973, k: 'eu', short: "choque do petróleo", text: "o choque do petróleo encerra o boom" },
  { y: 1979, k: 'so', short: "Thatcher", text: "Thatcher, a primeira mulher primeira-ministra da Grã-Bretanha" },
  { y: 1989, k: 'cw', short: '1989', text: "o regime comunista termina na Europa Oriental" },
  { y: 1991, k: 'cw', short: "Fim da URSS", text: "a União Soviética é dissolvida; as guerras da Iugoslávia" },
  { y: 1993, k: 'eu', short: "Maastricht", text: "a União Europeia" },
  { y: 2004, k: 'eu', short: "Alargamento", text: "dez novos membros, oito deles antes comunistas" },
  { y: 2015, k: 'so', short: "Asilo", text: "mais de um milhão de requerentes de asilo" },
  { y: 2020, k: 'eu', short: "Brexit", text: "A Grã-Bretanha deixa a UE" },
  { y: 2022, k: 'cw', short: "Ucrânia", text: "A Rússia invade a Ucrânia" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "Primeira Guerra Mundial" }, { a: 1939, b: 1945, k: 'ink', name: "Segunda Guerra Mundial" },
  { a: 1947, b: 1991, k: 'cw', name: "a Guerra Fria" }, { a: 1950, b: 1973, k: 'so', name: "o boom" }, { a: 1993, b: 2025, k: 'eu', name: "a União Europeia" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
