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
const MON = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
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
export const SOVIET = ['Russia', "Ucrania", "Bielorrusia", "Estonia", "Letonia", "Lituania", "Moldavia", "Georgia", "Armenia", "Azerbaiyán", "Kazajistán"];
export const YUGO = ["Eslovenia", "Croacia", 'Bosnia and Herz.', "Serbia", "Montenegro", "Kosovo", "Macedonia"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "la Unión Soviética" }, { y: 1945, side: 'n', c: ["Suecia", "Suiza", "Irlanda", 'Spain'], why: "neutrales en la guerra: Suecia, Suiza, Irlanda, la España de Franco" },
  { y: 1945, side: 'e', c: YUGO, why: "la Yugoslavia comunista de Tito" }, { y: 1946, side: 'e', c: ["Albania", "Bulgaria"], why: "Albania y Bulgaria: régimen comunista" },
  { y: 1947, side: 'e', c: ["Polonia", "Rumania"], why: "Polonia y Rumania: régimen comunista" }, { y: 1948, side: 'e', c: ["Chequia", "Eslovaquia"], why: "Checoslovaquia: el golpe comunista, febrero de 1948" },
  { y: 1948, side: 'n', c: YUGO, why: "Tito rompe con Stalin (junio de 1948)" }, { y: 1948, side: 'n', c: ["Finlandia"], why: "El tratado de Finlandia con Moscú: neutral, no comunista" },
  { y: 1949, side: 'e', c: ["Hungría"], why: "Hungría: la República Popular" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Alemania Oriental, octubre de 1949" },
  { y: 1949, side: 'w', c: ['United Kingdom', "Francia", "Bélgica", "Países Bajos", "Dinamarca", "Noruega", "Italia", "Portugal"], why: "Se funda la OTAN, abril de 1949" },
  { y: 1952, side: 'w', c: ["Grecia", "Turquía"], why: "Grecia y Turquía ingresan a la OTAN" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "Alemania Occidental ingresa en la OTAN; el Pacto de Varsovia responde" },
  { y: 1955, side: 'n', c: ["Austria"], why: "Austria: termina la ocupación, neutral" }, { y: 1982, side: 'w', c: ['Spain'], why: "España, de nuevo una democracia, ingresa en la OTAN" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "la alianza de la guerra se rompe");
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
  { s: 'r', name: "Sicilia hasta Roma", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "Italia") && t.lat < 41.9 },
  { s: 'r', name: "el norte de Italia", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "Italia") },
  { s: 'r', name: "Francia", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "Francia") },
  { s: 'r', name: "Bélgica", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "Bélgica") },
  { s: 'r', name: "los Países Bajos", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "Países Bajos") },
  { s: 'b', name: "Alemania oriental", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "Alemania occidental", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "Austria occidental", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "Austria") && t.lon < 14.3 },
  { s: 'b', name: "Austria oriental (Viena)", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "Austria") },
  { s: 'r', name: "Bohemia occidental (Pilsen)", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "Chequia") && t.lon < 13.5 },
  { s: 'b', name: "Bohemia y Moravia (Praga)", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "Chequia") },
  { s: 'r', name: "Dinamarca", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "Dinamarca") },
  { s: 'r', name: "Noruega (la rendición alemana)", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "Noruega") },
  { s: 'r', name: "Grecia", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "Grecia") },
  { s: 'b', name: "Ucrania", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "Ucrania") },
  { s: 'b', name: "Bielorrusia (Operación Bagration)", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "Bielorrusia") },
  { s: 'b', name: "Moldavia", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "Moldavia") },
  { s: 'b', name: "Estonia", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "Estonia") },
  { s: 'b', name: "Letonia", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "Letonia") },
  { s: 'b', name: "Lituania", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "Lituania") },
  { s: 'b', name: "Polonia", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "Polonia") },
  { s: 'b', name: "Rumania", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "Rumania") },
  { s: 'b', name: "Bulgaria", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "Bulgaria") },
  { s: 'b', name: "Hungría (Budapest, febrero de 1945)", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "Hungría") },
  { s: 'b', name: "Eslovaquia", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "Eslovaquia") },
  { s: 'd', name: "Yugoslavia (los partisanos de Tito, con el Ejército Rojo en Belgrado)", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "Albania (sus partisanos)", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "Albania") },
];
export const WAR_NOTES = [
  [WAR.y0, "el Ejército Rojo ha vencido en Estalingrado y Kursk"], [ymd(1943, 7, 10), "los Aliados desembarcan en Sicilia"], [ymd(1944, 6, 4), "Roma es tomada"],
  [ymd(1944, 6, 6), "Día D: los desembarcos en Normandía"], [ymd(1944, 6, 22), "La Operación Bagration destroza al Grupo de Ejércitos Centro alemán"], [ymd(1944, 8, 25), "París es liberada"],
  [ymd(1944, 8, 23), "Rumania cambia de bando"], [ymd(1944, 10, 20), "Belgrado es tomada"], [ymd(1945, 1, 17), "el Ejército Rojo toma Varsovia"],
  [ymd(1945, 2, 4), "Yalta: se reúnen Roosevelt, Churchill y Stalin"], [ymd(1945, 4, 13), "Viena cae ante el Ejército Rojo"], [ymd(1945, 4, 25), "los ejércitos se encuentran en Torgau, sobre el Elba"],
  [ymd(1945, 5, 2), "Berlín se rinde"], [ymd(1945, 5, 8), "Alemania se rinde: Día de la Victoria en Europa"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("Francia", 1085, 691, 520), A("Alemania Occidental", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("Italia", 594, 405, 205, { note: "con Trieste" }), A("Países Bajos", 471, 302, 355), A("Bélgica", 195, 222, 360, { note: "con Luxemburgo" }),
  A("Austria", 232, 166, 70), A("Dinamarca", 103, 87, 195), A("Grecia", 175, 156, 45), A("Noruega", 82, 90, 200), A("Suecia", 39, 48, 260),
  A("Turquía", 28, 59, 50), A("Irlanda", 88, 45, 0), A("Portugal", 0, 0, 70), A("Islandia", 6, 22, 15, { off: true }),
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
export const REFUSED = ["Polonia", "Chequia", "Eslovaquia", "Hungría", "Rumania", "Bulgaria", "Albania", "Finlandia", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "Uzbekistán", "Turkmenistán", "Kirguistán", "Tayikistán", "Mongolia"], why: "la Unión Soviética y Mongolia" },
  { y: 1947, side: 'e', c: ["Polonia", "Rumania", "Bulgaria", "Albania"], why: "régimen comunista en Europa del Este" }, { y: 1948, side: 'e', c: ["Chequia", "Eslovaquia", "Corea del Norte"], why: "Checoslovaquia; Corea del Norte" },
  { y: 1949, side: 'e', c: ["Hungría", 'China'], why: "la República Popular China" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Alemania Oriental" },
  { y: 1949, side: 'w', c: ['USA', "Canadá", 'United Kingdom', "Francia", "Bélgica", "Países Bajos", "Dinamarca", "Noruega", "Islandia", "Italia", "Portugal"], why: "OTAN, abril de 1949" },
  { y: 1951, side: 'w', c: ["Australia", "Nueva Zelanda", "Japón", "Filipinas"], why: "ANZUS y el tratado entre EE. UU. y Japón, 1951" }, { y: 1952, side: 'w', c: ["Grecia", "Turquía"], why: "Grecia y Turquía ingresan a la OTAN" },
  { y: 1953, side: 'w', c: ["Corea del Sur"], why: "el armisticio de Corea; un tratado de EE. UU. con el Sur" }, { y: 1954, side: 'e', c: ["Vietnam"], part: ([, la]) => la >= 17, why: "Vietnam del Norte (Ginebra, 1954)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "Alemania Occidental en la OTAN; el Pacto de Varsovia" },
  { y: 1961, side: 'n', c: ["India", "Indonesia", "Egipto", "Ghana", "Serbia", "Croacia", 'Bosnia and Herz.', "Montenegro", "Afganistán", "Myanmar", "Sri Lanka", "Etiopía", "Argelia", "Marruecos", "Túnez", "Malí", "Guinea", "Sudán", "Arabia Saudita", "Irak", "Yemen", "Somalia", "Nepal", "Camboya", "Rep. Dem. del Congo"], why: "el Movimiento de Países No Alineados, Belgrado 1961" },
  { y: 1961, side: 'e', c: ["Cuba"], why: "Castro declara socialista a Cuba" }, { y: 1975, side: 'e', c: ["Vietnam", "Laos", "Angola", "Mozambique"], why: "victorias comunistas en Indochina; Angola, Mozambique" },
  { y: 1978, side: 'e', c: ["Afganistán"], why: "Afganistán: el golpe comunista; invasión soviética, diciembre de 1979" }, { y: 1982, side: 'w', c: ['Spain'], why: "España ingresa en la OTAN" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "los aliados de la guerra se enemistan");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "bloqueo de Berlín", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "Guerra de Corea", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "Suez y Hungría", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "crisis de los misiles en Cuba", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "Guerra de Vietnam", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "Guerra de Yom Kipur", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "Guerra civil angoleña", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "Guerra soviética en Afganistán", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "dos Estados alemanes: miles cruzan hacia el Oeste cada semana"], [ymd(1953, 6, 17), "el levantamiento de Alemania Oriental es aplastado"], [ymd(1958, 11, 10), "Jruschov exige que Occidente deje Berlín"],
  [WALL.up, "13 de agosto de 1961: alambre, luego concreto, alrededor de Berlín Occidental"], [ymd(1961, 10, 27), "tanques estadounidenses y soviéticos se enfrentan en el Checkpoint Charlie"], [WALL.kennedy, "Kennedy en Berlín Occidental: “Ich bin ein Berliner”"],
  [ymd(1972, 12, 21), "las dos Alemanias se reconocen mutuamente (el Tratado Fundamental)"], [WALL.reagan, "Reagan ante la Puerta de Brandeburgo"], [ymd(1989, 9, 11), "Hungría abre su frontera con Austria"],
  [WALL.open, "9 de noviembre de 1989: se abre el Muro"], [WALL.unity, "Alemania reunificada"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "Alemania Oriental", when: "junio de 1953", what: "huelgas y un levantamiento por las cuotas de trabajo", end: "aplastado por tanques soviéticos" },
  { where: "Polonia (Poznań)", when: "junio–octubre de 1956", what: "una revuelta obrera; Gomułka regresa", end: "reforma dentro del bloque" },
  { where: "Hungría", when: "octubre–noviembre de 1956", what: "Imre Nagy saca a Hungría del Pacto de Varsovia", end: "invasión soviética; Nagy ejecutado en 1958" },
  { where: "Checoslovaquia", when: "enero–agosto de 1968", what: "el “socialismo con rostro humano” de Dubček", end: "invasión del Pacto de Varsovia, 20–21 de agosto" },
  { where: "Polonia", when: '1980–1981', what: "Solidaridad, un sindicato libre", end: "ley marcial, diciembre de 1981" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "Eslovenia", y: ymd(1991, 6, 25), how: "una guerra de diez días" }, { c: "Croacia", y: ymd(1991, 6, 25), how: "guerra con los rebeldes serbios y el ejército yugoslavo, hasta 1995" },
  { c: "Macedonia", y: ymd(1991, 9, 8), how: "una votación pacífica" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "guerra, 1992–1995" },
  { c: "Montenegro", y: ymd(2006, 6, 3), how: "un referéndum" }, { c: "Kosovo", y: ymd(2008, 2, 17), how: "tras la guerra (1998–1999) y la administración de la ONU", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "Vukovar", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "cae tras un sitio de 87 días" },
  { name: "Sarajevo", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "sitiada de abril de 1992 a febrero de 1996" },
  { name: "Srebrenica", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "unos 8,000 hombres y niños bosnios musulmanes asesinados" },
  { name: "Belgrado", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "la OTAN bombardea Yugoslavia, marzo–junio de 1999" },
  { name: "Pristina", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "la OTAN y la ONU asumen el control de Kosovo" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "la Liga de los Comunistas se disuelve; elecciones libres en las repúblicas"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "Bosnia y Herzegovina" : e.c} declara su independencia`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "los Acuerdos de Dayton ponen fin a la guerra de Bosnia"], [ymd(2001, 4, 1), "Milošević es arrestado; enviado a La Haya"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "Irlanda del Norte", who: "el IRA y los paramilitares unionistas", when: '1968–1998', end: "el Acuerdo de Viernes Santo, 1998", dead: "unos 3,500" },
  { where: "el País Vasco", who: 'ETA', when: '1959–2018', end: "ETA pone fin a su campaña armada en 2011 y se disuelve en 2018", dead: "más de 800" },
  { where: "Chechenia", who: "separatistas chechenos contra Rusia", when: '1994–1996, 1999–2009', end: "Grozni destruida; se restablece el control ruso", dead: "decenas de miles" },
  { where: "Bélgica", who: "partidos flamencos y valones", when: "desde la década de 1960", end: "un Estado federal (1993), de forma pacífica", dead: '—' },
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
export const GROW_MARKS = [[1957, "Roma"], [1973, "crisis petrolera"], [1979, "Thatcher"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "Gran Bretaña: el Informe Beveridge", when: 1942 }, { what: "Francia: la Seguridad Social", when: 1945 }, { what: "Gran Bretaña: el Servicio Nacional de Salud", when: 1948 },
  { what: "Alemania Occidental: la “economía social de mercado”", when: 1949 }, { what: "Suecia: el “hogar del pueblo” (folkhemmet)", when: "desde 1932" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["Polonia"], y: ymd(1989, 6, 4), what: "Polonia: Solidaridad arrasa en los escaños libres" }, { c: ["Hungría"], y: ymd(1989, 10, 23), what: "Hungría se declara república" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "Alemania Oriental: se abre el Muro de Berlín" }, { c: ["Bulgaria"], y: ymd(1989, 11, 10), what: "Bulgaria: Zhivkov es destituido" },
  { c: ["Chequia", "Eslovaquia"], y: ymd(1989, 11, 17), what: "Checoslovaquia: la Revolución de Terciopelo" }, { c: ["Rumania"], y: ymd(1989, 12, 22), what: "Rumania: Ceaușescu es derrocado" },
  { c: ["Lituania"], y: ymd(1990, 3, 11), what: "Lituania declara su independencia" }, { c: ["Georgia"], y: ymd(1991, 4, 9), what: "Georgia declara su independencia" },
  { c: ["Estonia"], y: ymd(1991, 8, 20), what: "tras el golpe fallido: Estonia" }, { c: ["Letonia"], y: ymd(1991, 8, 21), what: "Letonia" },
  { c: ["Ucrania"], y: ymd(1991, 8, 24), what: "Ucrania declara su independencia" }, { c: ["Bielorrusia"], y: ymd(1991, 8, 25), what: "Bielorrusia declara su independencia" },
  { c: ["Moldavia"], y: ymd(1991, 8, 27), what: "Moldavia declara su independencia" }, { c: ["Azerbaiyán"], y: ymd(1991, 8, 30), what: "Azerbaiyán declara su independencia" },
  { c: ["Armenia"], y: ymd(1991, 9, 21), what: "Armenia declara su independencia" }, { c: ["Kazajistán"], y: ymd(1991, 12, 16), what: "Kazajistán declara su independencia" },
  { c: ["Albania"], y: ymd(1992, 3, 22), what: "Albania: los comunistas pierden las elecciones" },
];
export const FALL_PINS = [
  { name: "Gdansk", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "Solidaridad, 1980" }, { name: "Berlín", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "se abre el Muro" },
  { name: "Praga", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "la Revolución de Terciopelo" }, { name: "Timișoara", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "comienza la revuelta rumana" },
  { name: "Vilna", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "las tropas soviéticas matan a 14" }, { name: "Moscú", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "fracasa el golpe de agosto" },
];
export const FALL_NOTES = [
  [FALL.y0, "las reformas de Gorbachov; huelgas en Polonia"], [ymd(1989, 2, 6), "las conversaciones de la Mesa Redonda polaca"], [ymd(1989, 9, 11), "Hungría abre su frontera con Austria"],
  [ymd(1989, 10, 9), "70,000 marchan en Leipzig"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "Alemania reunificada"], [FALL.soviet, "se disuelve la Unión Soviética"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("Finlandia", 1906), V1("Noruega", 1913), V1("Dinamarca", 1915), V1(['Russia', "Ucrania", "Bielorrusia"], 1917), V1(["Estonia", "Letonia", "Lituania"], 1918),
  V1("Polonia", 1918), V1('Germany', 1918), V1("Austria", 1918), V1('United Kingdom', 1928, 1918), V1("Irlanda", 1922, 1918),
  V1("Países Bajos", 1919), V1("Suecia", 1919), V1(["Chequia", "Eslovaquia"], 1920), V1('Spain', 1931), V1("Turquía", 1934),
  V1("Francia", 1944), V1("Italia", 1945), V1("Bélgica", 1948), V1("Grecia", 1952), V1("Suiza", 1971), V1("Portugal", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " y otros" : ''}: el voto igualitario`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}: un primer voto, limitado`])].sort((a, b) => a[0] - b[0]), y, "ninguna mujer europea vota en elecciones nacionales");
export const WOMEN = [
  { who: "Margaret Thatcher", what: "primera ministra del Reino Unido", when: '1979–1990' },
  { who: "Mary Robinson", what: "presidenta de Irlanda", when: '1990–1997' },
  { who: "Édith Cresson", what: "primera ministra de Francia", when: '1991–1992' },
  { who: "Angela Merkel", what: "canciller de Alemania", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "Gran Bretaña", fr: "Francia", nl: "los Países Bajos", be: "Bélgica", pt: "Portugal", it: "Italia", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("Jordania", 1946, 'uk'), I("Siria", 1946, 'fr'), I("India", 1947, 'uk'), I("Pakistán", 1947, 'uk'), I("Bangladesh", 1947, 'uk', 'neg', { note: "como Pakistán Oriental" }),
  I("Myanmar", 1948, 'uk'), I("Sri Lanka", 1948, 'uk'), I("Indonesia", 1949, 'nl', 'arm'), I("Libia", 1951, 'it'), I("Camboya", 1953, 'fr'), I("Laos", 1953, 'fr'),
  I("Vietnam", 1954, 'fr', 'arm'), I("Sudán", 1956, 'uk'), I("Sudán del Sur", 1956, 'uk'), I("Marruecos", 1956, 'fr'), I("Túnez", 1956, 'fr'), I("Ghana", 1957, 'uk'),
  I("Malasia", 1957, 'uk'), I("Guinea", 1958, 'fr'),
  ...["Camerún", "Togo", "Madagascar", "Benín", "Níger", "Burkina Faso", "Costa de Marfil", "Chad", "Rep. Centroafricana", "Congo", "Gabón", "Senegal", "Malí", "Mauritania"].map(c => I(c, 1960, 'fr')),
  I("Rep. Dem. del Congo", 1960, 'be'), I("Somalia", 1960, 'it'), I("Somalilandia", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("Sierra Leona", 1961, 'uk'), I("Tanzania", 1961, 'uk'),
  I("Argelia", 1962, 'fr', 'arm'), I("Uganda", 1962, 'uk'), I("Burundi", 1962, 'be'), I("Kenia", 1963, 'uk'), I("Malaui", 1964, 'uk'), I("Zambia", 1964, 'uk'), I("Gambia", 1965, 'uk'),
  I("Botsuana", 1966, 'uk'), I("Lesoto", 1966, 'uk'), I("Guyana", 1966, 'uk'), I("Yemen", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "Yemen del Sur (Adén)" }),
  I("Guinea Ec.", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("Catar", 1971, 'uk'), I("Emiratos Árabes Unidos", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("Angola", 1975, 'pt', 'arm'), I("Mozambique", 1975, 'pt', 'arm'), I("Surinam", 1975, 'nl'), I("Yibuti", 1977, 'fr'), I("Is. Salomón", 1978, 'uk'),
  I("Zimbabue", 1980, 'uk', 'arm', { note: "tras la guerra de la Rodesia de minoría blanca" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "Pakistán", 'S. Sudan': "Sudán", Somaliland: "Somalia" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "los imperios en su mayor extensión, con sus gobernantes agotados por la guerra"], [1947, "India y Pakistán se independizan"], [1949, "Indonesia gana su guerra contra los holandeses"],
  [1954, "Francia derrotada en Dien Bien Phu; comienza la guerra de Argelia"], [1956, "Suez: Gran Bretaña y Francia obligadas a retirarse"], [1957, "Ghana, la primera del África subsahariana"],
  [1960, "el “Año de África”"], [1962, "Argelia gana su guerra contra Francia"], [1967, "Gran Bretaña abandona Adén"], [1971, "Gran Bretaña abandona el Golfo"],
  [1975, "Termina el imperio de Portugal: Angola, Mozambique"], [1980, "Zimbabue"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "unos 800,000", settlers: "cerca de un millón" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["Francia", 'Germany', "Italia", "Bélgica", "Países Bajos"], off: ["Luxemburgo"], part: { Germany: ll => !eastG(ll) }, what: "los seis fundan la Comunidad del Carbón y del Acero" },
  { y: 1973, c: ['United Kingdom', "Irlanda", "Dinamarca"], what: "ingresan el Reino Unido, Irlanda y Dinamarca" }, { y: 1981, c: ["Grecia"], what: "ingresa Grecia" },
  { y: 1986, c: ['Spain', "Portugal"], what: "ingresan España y Portugal" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "Alemania Oriental ingresa mediante la reunificación", noCount: true },
  { y: 1995, c: ["Austria", "Finlandia", "Suecia"], what: "ingresan Austria, Finlandia y Suecia" },
  { y: ymd(2004, 5, 1), c: ["Polonia", "Chequia", "Eslovaquia", "Hungría", "Eslovenia", "Estonia", "Letonia", "Lituania", "Chipre"], off: ["Malta"], what: "ingresan diez, ocho de ellos antes comunistas" },
  { y: 2007, c: ["Rumania", "Bulgaria"], what: "ingresan Rumania y Bulgaria" }, { y: ymd(2013, 7, 1), c: ["Croacia"], what: "ingresa Croacia" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "la Declaración Schuman, 9 de mayo de 1950"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "el Tratado de Roma: el Mercado Común"], [ymd(1993, 11, 1), "el Tratado de Maastricht: la Unión Europea"],
  [1995, "el espacio Schengen abre sus fronteras"], [1999, "el euro, para los bancos (monedas y billetes en 2002)"], [BREXIT.vote, `Gran Bretaña vota por salir, ${BREXIT.leave}%`], [BREXIT.left, "Gran Bretaña sale"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "de Turquía a Alemania Occidental (el acuerdo de 1961)", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "de Argelia a Francia", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "de Marruecos a Francia, Bélgica y los Países Bajos", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "de Portugal a Francia", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "del sur de Italia a Suiza y Alemania Occidental", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "del Caribe a Gran Bretaña (desde 1948)", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "de Siria a Alemania por la ruta de los Balcanes, 2015", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["Italia", 1955], ['Spain', 1960], ["Grecia", 1960], ["Turquía", 1961], ["Marruecos", 1963], ["Portugal", 1964], ["Túnez", 1965], ["Yugoslavia", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "Frente Nacional (Francia)", founded: 1972, mark: "Jean-Marie Le Pen llega a la segunda vuelta presidencial, 2002" },
  { party: "Partido de la Libertad (Austria)", founded: 1956, mark: "entra al gobierno bajo la influencia de Jörg Haider, 2000" },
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
  [1928, 'penicillin', "Alexander Fleming descubre la penicilina (producida en masa desde la década de 1940)"], [1948, 'NHS', "el Servicio Nacional de Salud de Gran Bretaña: atención gratuita para todos"],
  [1961, "la píldora", "la píldora anticonceptiva sale a la venta en Alemania Occidental y Gran Bretaña"], [1967, "ley del aborto", "la Ley del Aborto de Gran Bretaña; Francia permite los anticonceptivos"],
  [1978, 'IVF', "Louise Brown, el primer bebé concebido por fecundación in vitro, nace en Inglaterra"], [1996, "Dolly", "la oveja Dolly, el primer mamífero clonado a partir de una célula adulta"],
  [2003, 'genome', "se secuencia el genoma humano"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["Reino Unido (sin Irlanda del Norte)", 1967], ["Francia (la ley Veil)", 1975], ["Alemania Occidental", 1976], ["Italia", 1978], ["Irlanda (referéndum)", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "radio de la BBC", text: "la British Broadcasting Company sale al aire" },
  { y: 1936, k: 'tc', short: "televisión de la BBC", text: "la BBC inicia la televisión regular" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "críticos franceses atacan la “cocacolonización” a medida que se expande la Coca-Cola" },
  { y: 1956, k: 'tc', short: "Eurovisión", text: "el primer Festival de la Canción de Eurovisión, transmitido por Europa Occidental" },
  { y: 1962, k: 'tc', short: "Telstar", text: "la primera televisión en vivo a través del Atlántico, por satélite" },
  { y: 1972, k: 'gr', short: "Los límites del crecimiento", text: "el informe del Club de Roma advierte del agotamiento del planeta" },
  { y: 1983, k: 'gr', short: "Verdes", text: "Los Verdes de Alemania Occidental entran al Bundestag (5.6%, 27 escaños)" },
  { y: 1989, k: 'tc', short: "Web", text: "Tim Berners-Lee propone la World Wide Web en el CERN" },
  { y: 1990, k: 'us', short: "McDonald’s en Moscú", text: "McDonald’s abre en Moscú" },
  { y: 1991, k: 'tc', short: 'GSM', text: "la primera llamada móvil GSM, en Finlandia" },
  { y: 1992, k: 'us', short: "Euro Disney", text: "Euro Disney abre a las afueras de París" },
  { y: 1995, k: 'tc', short: 'WTO', text: "la Organización Mundial del Comercio sustituye al GATT" },
  { y: 1997, k: 'gr', short: "Kioto", text: "el Protocolo de Kioto sobre gases de efecto invernadero" },
  { y: 1999, k: 'gr', short: "Millau", text: "agricultores franceses desmantelan un McDonald’s en Millau" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "el teléfono inteligente: internet en cada bolsillo" },
  { y: 2015, k: 'gr', short: "París", text: "el acuerdo climático de París" },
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
  { k: "artes visuales", items: "Cubismo (Picasso, Braque, desde 1907), Futurismo (1909), Dadaísmo (Zúrich, 1916), Surrealismo (1924), Expresionismo abstracto, Arte pop" },
  { k: 'architecture', items: "la Bauhaus (Weimar, 1919), modernismo (Le Corbusier), posmodernismo" },
  { k: 'music', items: "La consagración de la primavera de Stravinski (París, 1913), el método dodecafónico de Schönberg, Richard Strauss" },
  { k: 'writers', items: "Kafka, Joyce (Ulises, 1922), Woolf, Remarque (Sin novedad en el frente, 1929), Sartre" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "Revolución", text: "los bolcheviques toman el poder en Rusia" },
  { y: 1945, k: 'cw', short: "Yalta", text: "Yalta; Europa dividida donde se detuvieron los ejércitos" },
  { y: 1948, k: 'eu', short: "Marshall", text: "comienza el Plan Marshall" },
  { y: 1949, k: 'cw', short: 'NATO', text: "OTAN; dos Estados alemanes" },
  { y: 1949, k: 'so', short: "El segundo sexo", text: "El segundo sexo, de Beauvoir" },
  { y: 1956, k: 'cw', short: "Hungría", text: "la revuelta húngara aplastada" },
  { y: 1957, k: 'eu', short: "Roma", text: "el Tratado de Roma" },
  { y: 1961, k: 'cw', short: "Pared", text: "el Muro de Berlín" },
  { y: 1962, k: 'so', short: "Vaticano II", text: "se inaugura el Concilio Vaticano II" },
  { y: 1962, k: 'eu', short: "Argelia", text: "Argelia independiente" },
  { y: 1968, k: 'so', short: '1968', text: "Mayo de 1968 en París; la Primavera de Praga" },
  { y: 1973, k: 'eu', short: "crisis petrolera", text: "la crisis del petróleo termina el auge" },
  { y: 1979, k: 'so', short: "Thatcher", text: "Thatcher, la primera mujer primera ministra de Gran Bretaña" },
  { y: 1989, k: 'cw', short: '1989', text: "termina el régimen comunista en Europa del Este" },
  { y: 1991, k: 'cw', short: "Fin de la URSS", text: "se disuelve la Unión Soviética; las guerras de Yugoslavia" },
  { y: 1993, k: 'eu', short: "Maastricht", text: "la Unión Europea" },
  { y: 2004, k: 'eu', short: "Ampliación", text: "diez nuevos miembros, ocho antes comunistas" },
  { y: 2015, k: 'so', short: "Asilo", text: "más de un millón de solicitantes de asilo" },
  { y: 2020, k: 'eu', short: "Brexit", text: "Gran Bretaña sale de la UE" },
  { y: 2022, k: 'cw', short: "Ucrania", text: "Rusia invade Ucrania" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "Primera Guerra Mundial" }, { a: 1939, b: 1945, k: 'ink', name: "Segunda Guerra Mundial" },
  { a: 1947, b: 1991, k: 'cw', name: "la Guerra Fría" }, { a: 1950, b: 1973, k: 'so', name: "el auge" }, { a: 1993, b: 2025, k: 'eu', name: "la Unión Europea" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
