// Period 8 (1945–1980) model: every date, number and place the pages quote and the figure draws. Pure functions of the
// clock. Each scene runs a date clock that goes from its first year to its last and back (tour), so nothing jumps
// when the loop closes; in reduced motion each scene holds the year in STILL.
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;
// a run: hold the start, forward (most of the run), hold the end, back (quicker)
export const tour = f => f < 0.6 ? smooth(0.03, 0.57, f) : 1 - smooth(0.63, 0.97, f);
// piecewise-linear through [[x, y], …] (a series between its data years)
export const interp = (pts, x) => {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) return lerp(pts[i - 1][1], pts[i][1], (x - pts[i - 1][0]) / (pts[i][0] - pts[i - 1][0]));
  return pts[pts.length - 1][1];
};
// the latest data point [x, value] at or before x (for readouts that quote real data years, not interpolations)
export const point = (pts, x) => { let p = pts[0]; for (const q of pts) if (q[0] <= x) p = q; return p; };
// the latest of [[year, text], …] at or before y
export const latest = (list, y, none = '') => { let s = none; for (const e of list) if (y >= e[0]) s = e[1]; return s; };
const MON = ["ene", "feb", "mar", "abr", "mayo", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export const monthOf = y => `${MON[Math.min(11, Math.floor(frac(y) * 12))]} ${Math.floor(y)}`;
// a date as a decimal year: d(1950, 6, 25)
export const d = (y, m = 1, day = 1) => y + (m - 1) / 12 + (day - 1) / 365;

// each scene: its clock (seconds per loop), its years, and the year held in reduced motion
export const SCN = {
  world: { run: 44, y0: 1945, y1: 1980, still: 1962.8 },
  europe: { run: 48, y0: 1947, y1: 1955.5, still: d(1950, 9, 20), warp: [[0, 1947], [0.3, 1950.45], [0.4, 1950.68], [0.48, 1950.74], [0.84, 1951.55], [1, 1955.5]] },   // slow for Korea's war of movement, slowest at Inchon
  red: { run: 30, y0: 1947, y1: 1955, still: 1954.4 },
  sun: { run: 30, y0: 1946, y1: 1980, still: 1964 },
  levit: { run: 26, y0: 1947, y1: 1961, still: 1955 },
  rights: { run: 34, y0: 1946, y1: 1958, still: d(1957, 9, 26), warp: [[0, 1946], [0.25, 1954.3], [0.55, 1957.0], [0.7, 1957.66], [1, 1957.78]] },
  cuba: { run: 30, y0: d(1962, 10, 13), y1: d(1962, 10, 30), still: d(1962, 10, 26) },
  viet: { run: 40, y0: 1954, y1: 1975.6, still: d(1968, 2, 1), warp: [[0, 1954], [0.28, 1964.5], [0.42, 1967.9], [0.55, 1968.35], [0.76, 1973.2], [0.84, 1975.2], [0.96, 1975.34], [1, 1975.6]] },   // slowest at Tet and the last offensive
  great: { run: 30, y0: 1959, y1: 1980, still: 1966.5, warp: [[0, 1959], [0.18, 1963.9], [0.55, 1966], [0.7, 1968.5], [1, 1980]] },
  vote: { run: 34, y0: 1960, y1: 1968.3, still: 1967.5, warp: [[0, 1960], [0.1, 1961.33], [0.2, 1961.4], [0.45, 1965.215], [0.52, 1965.232], [0.65, 1965.6], [1, 1968.3]] },   // nearly still for the Freedom Ride and the Selma march
  expand: { run: 36, y0: 1960, y1: 1980, still: 1973.5 },
  youth: { run: 30, y0: 1965, y1: 1971.5, still: d(1970, 5, 4) },
  env: { run: 34, y0: 1960, y1: 1980, still: 1974 },
  era: { run: 30, y0: 1972, y1: 1980, still: 1979 },
  synth: { run: 44, y0: 1945, y1: 1980, still: 1968.3 },
};
// warp: [[u, year], …] spends more of the run where the scene's events crowd together
export const yearOf = (scene, s) => { const S = SCN[scene]; if (s.reduced) return S.still; const u = tour(frac(s.c / S.run)); return S.warp ? interp(S.warp, u) : lerp(S.y0, S.y1, u); };

// ---------- 8.1 the cover: the world splitting into blocs ----------
// Founding members of NATO, Apr 4 1949 (Iceland and Luxembourg have no tiles on the map); Greenland was Danish.
// Greece and Turkey joined Feb 1952, West Germany May 1955 (Spain only in 1982). office of the Historian, nato.int
export const NATO = { at: d(1949, 4, 4), members: ['USA', "Canadá", 'United Kingdom', "Francia", "Bélgica", "Países Bajos", "Noruega", "Dinamarca", "Groenlandia", "Italia", "Portugal"],
  later: [[d(1952, 2, 18), ["Grecia", "Turquía"]], [d(1955, 5, 9), ["Alemania Occidental"]]] };
// the USSR (its republics, by today's names), and the states where communists took power, by year (approximate for
// the East European takeovers, 1945–48): Britannica, Office of the Historian
export const USSR = ['Russia', "Ucrania", "Bielorrusia", "Estonia", "Letonia", "Lituania", "Moldavia", "Georgia", "Armenia", "Azerbaiyán", 'Kazakhstan', "Uzbekistán", "Turkmenistán", "Kirguistán", "Tayikistán"];
export const RED_STATES = [   // [year communist rule began, country]
  [1945, "Mongolia"], [1946, 'Albania'], [1946, "Bulgaria"], [1947, "Rumania"], [1947, "Polonia"], [1947.5, "Hungría"], [d(1948, 2, 25), "Chequia"], [d(1948, 2, 25), "Eslovaquia"],
  [d(1948, 9, 9), 'North Korea'], [d(1949, 10, 1), 'China'], [d(1949, 10, 7), 'East Germany'], [d(1954, 7, 21), "Vietnam del Norte"], [1961.3, 'Cuba'],
];
// Yugoslavia: communist but expelled from the Soviet bloc in June 1948; nonaligned after
export const YUGO = ["Eslovenia", "Croacia", "Bosnia y Herz.", "Serbia", "Montenegro", "Kosovo", "Macedonia"], YUGO_SPLIT = d(1948, 6, 28);
// the Belgrade conference of nonaligned states, September 1961 (with Yugoslavia: India, Egypt, Indonesia, Ghana among its leaders)
export const NONALIGNED = { at: d(1961, 9, 1), members: ["India", "Egipto", "Indonesia", "Ghana"] };
export const WARSAW = { at: d(1955, 5, 14), members: ["Polonia", "Chequia", "Eslovaquia", 'East Germany', "Hungría", "Rumania", "Bulgaria", 'Albania'], albaniaOut: 1968.7 };
// US treaty allies outside NATO (Rio Pact 1947 not drawn): ANZUS 1951, US–Philippines 1951, US–Japan 1951,
// US–South Korea 1953, SEATO 1954 (Thailand, Pakistan), US–Taiwan 1954
export const ALLIES = [[d(1951, 8, 30), "Filipinas"], [d(1951, 9, 1), "Australia"], [d(1951, 9, 1), "Nueva Zelanda"], [d(1951, 9, 8), "Japón"], [d(1953, 10, 1), 'South Korea'],
  [d(1954, 9, 8), "Tailandia"], [d(1954, 9, 8), "Pakistán"], [d(1954, 12, 2), "Taiwán"]];
// flash points: [year, place, lon, lat]
export const HOT = [
  [d(1948, 6, 24), "bloqueo de Berlín", 13.4, 52.5], [d(1950, 6, 25), "Guerra de Corea", 127.0, 37.5], [d(1953, 8, 19), "golpe en Irán", 51.4, 35.7],
  [d(1954, 6, 27), "golpe en Guatemala", -90.5, 14.6], [d(1956, 10, 29), "crisis de Suez", 32.3, 30.6], [d(1956, 11, 4), "Hungría aplastada", 19.0, 47.5],
  [d(1961, 8, 13), "Muro de Berlín", 13.4, 52.5], [d(1962, 10, 16), "crisis de los misiles en Cuba", -80.0, 22.0], [d(1965, 3, 8), "tropas de EE. UU. a Vietnam", 106.7, 16.0],
  [d(1968, 8, 20), "Primavera de Praga aplastada", 14.4, 50.1], [d(1973, 9, 11), "golpe en Chile", -70.7, -33.4], [d(1975, 11, 11), "guerra en Angola", 17.0, -12.0],
  [d(1979, 12, 24), "los soviéticos invaden Afganistán", 66.0, 34.0],
];
// détente (Nixon in Beijing Feb 1972, SALT I May 1972) to its end (Afghanistan, Dec 1979)
export const DETENTE = [1972.1, 1979.95];

// ---------- 8.2 containment in Europe and Korea ----------
// Truman Doctrine speech Mar 12 1947: $400 million for Greece and Turkey (National Archives). Kennan's Long Telegram, Feb 22 1946, about 5,300 words;
// "X" article, Foreign Affairs, July 1947. history.state.gov
export const TRUMAN = { at: d(1947, 3, 12), aid: 400, greece: 300, turkey: 100 };
// Marshall Plan: Harvard speech Jun 5 1947; Economic Cooperation Act signed Apr 3 1948; aid Apr 1948–Jun 1952,
// ECA/MSA aid by country, $ millions (total $13,326 million including $407 million regional; Belgium includes Luxembourg;
// Iceland, $29 million, has no tiles here)
export const MARSHALL = { speech: d(1947, 6, 5), act: d(1948, 4, 3), from: d(1948, 4, 3), to: d(1952, 6, 30),
  aid: { 'United Kingdom': 3190, France: 2714, 'West Germany': 1391, Italy: 1209, Netherlands: 1084, Greece: 707, Austria: 678, Belgium: 559, Denmark: 273,
    Norway: 255, Turkey: 225, Ireland: 148, Sweden: 107, Portugal: 51 } };
export const MARSHALL_TOTAL = 13326;   // $ millions
export const marshallSpent = y => smooth(MARSHALL.from, MARSHALL.to, y);   // ponytail: spending drawn as an even S-curve over the program, not by quarter
// Berlin: blockade Jun 24 1948 – May 12 1949; the airlift flew until Sep 30 1949: about 2.3 million tons in about
// 278,000 flights, along three corridors (Hamburg, Hannover, Frankfurt). Truman Library: 2,326,406 tons
export const BERLIN = { block: d(1948, 6, 24), lift: d(1948, 6, 26), open: d(1949, 5, 12), end: d(1949, 9, 30), tons: 2.3, flights: 278000,
  corridors: [[[10.0, 53.55], [13.3, 52.55]], [[9.7, 52.4], [13.3, 52.5]], [[8.6, 50.05], [13.4, 52.47]]], at: [13.4, 52.5] };
export const airTons = y => BERLIN.tons * smooth(BERLIN.lift, BERLIN.end, y);   // ponytail: an even rate (the real one rose through the winter)
// the inner German border (East Germany as a polygon, [lon, lat]): GDR founded Oct 7 1949, FRG May 23 1949
export const EAST_DE = [[10.9, 54.4], [14.3, 54.2], [14.6, 53.3], [14.2, 52.7], [14.7, 52.0], [15.1, 51.0], [14.3, 50.9], [12.5, 50.3], [12.1, 50.25], [11.0, 50.35], [10.1, 50.6], [10.0, 51.4], [10.6, 52.0], [11.0, 52.8], [10.75, 53.5]];
export const FRG = d(1949, 5, 23), GDR = d(1949, 10, 7);
// the Iron Curtain as the bloc's western border (Lübeck to the Austrian–Yugoslav corner); Churchill named it Mar 5 1946
export const CURTAIN = [[10.9, 54.0], [10.75, 53.5], [11.0, 52.8], [10.6, 52.0], [10.0, 51.4], [10.1, 50.6], [11.0, 50.35], [12.1, 50.25], [12.6, 49.6], [13.8, 48.8], [14.9, 48.95], [16.9, 48.6], [17.1, 48.0], [16.5, 47.4], [16.4, 46.85]];
export const FULTON = d(1946, 3, 5);
// Korea: the front, as the UN side's hold at dated moments (decimal years), and the dates the pages name
export const KOREA = {
  invade: d(1950, 6, 25), seoul1: d(1950, 6, 28), pusan: d(1950, 8, 4), inchon: d(1950, 9, 15), seoul2: d(1950, 9, 28), pyongyang: d(1950, 10, 19),
  china: d(1950, 10, 25), yalu: d(1950, 11, 24), seoul3: d(1951, 1, 4), seoul4: d(1951, 3, 15), macarthur: d(1951, 4, 11), talks: d(1951, 7, 10), armistice: d(1953, 7, 27),
  usDead: 36574, usBattle: 33739,   // US deaths in the theater; of them, battle deaths (VA, America's Wars)
};
// UN-held at each key moment: a test on (lon, lat). Between keys the front moves tile by tile outward from the
// advancing side (and, for the landing, from Inchon).
const PUSAN = (lo, la) => (la < 36.3 && lo > 128.25) || (la < 35.3 && lo > 127.9);
export const FRONT = [
  [KOREA.invade, (lo, la) => la < 38],
  [KOREA.seoul1, (lo, la) => la < 37.45],
  [KOREA.pusan, PUSAN],
  [KOREA.inchon, PUSAN, [126.6, 37.47]],                           // the landing: Inchon is held from here
  [KOREA.seoul2, (lo, la) => la < 37.9],
  [d(1950, 10, 7), (lo, la) => la < 38.3],                          // across the 38th parallel
  [KOREA.pyongyang, (lo, la) => la < 39.3],
  [KOREA.yalu, (lo, la) => la < 40.5 + (lo - 125) * 0.25],
  [d(1950, 12, 24), (lo, la) => la < 38],
  [KOREA.seoul3, (lo, la) => la < 37.1],
  [KOREA.seoul4, (lo, la) => la < 37.65],
  [d(1951, 6, 15), (lo, la) => la < 37.85 + (lo - 126.2) * 0.2],
  [KOREA.armistice, (lo, la) => la < 37.85 + (lo - 126.2) * 0.2],
];
export const KOREA_STEPS = [
  [1945.6, "Corea dividida en el paralelo 38"], [1948.6, "dos estados coreanos"], [KOREA.invade, "Corea del Norte invade"], [KOREA.seoul1, "cae Seúl"],
  [KOREA.pusan, "el perímetro de Pusan"], [KOREA.inchon, "desembarco en Inchon"], [KOREA.seoul2, "Seúl recuperada"], [d(1950, 10, 7), "las fuerzas de la ONU cruzan el paralelo 38"],
  [KOREA.pyongyang, "Pyongyang tomada"], [KOREA.china, "China entra"], [KOREA.yalu, "fuerzas de la ONU cerca del Yalu"], [d(1950, 12, 1), "ofensiva china: la ONU retrocede"],
  [KOREA.seoul3, "Seúl perdida otra vez"], [KOREA.seoul4, "Seúl recuperada"], [KOREA.macarthur, "MacArthur destituido"], [KOREA.talks, "punto muerto cerca del paralelo 38; negociaciones"],
  [KOREA.armistice, "armisticio en Panmunjom"],
];
export const EUROPE_STEPS = [
  [1947, "el Telón de Acero"], [TRUMAN.at, "la Doctrina Truman"], [MARSHALL.speech, "Marshall ofrece ayuda"], [MARSHALL.act, "comienza la ayuda del Plan Marshall"],
  [BERLIN.block, "Berlín bloqueado: el puente aéreo"], [NATO.at, "se funda la OTAN"], [BERLIN.open, "bloqueo levantado"], [GDR, "dos estados alemanes"],
  [MARSHALL.to, "termina el Plan Marshall"], [NATO.later[0][0], "Grecia y Turquía ingresan a la OTAN"], [NATO.later[1][0], "Alemania Occidental ingresa a la OTAN"], [WARSAW.at, "el Pacto de Varsovia"],
];
// NSC-68 (Apr 1950); National Security Act (Jul 26 1947): Defense Department, NSC, CIA. history.state.gov
export const NSC68 = d(1950, 4, 7);

// ---------- 8.3 the Red Scare ----------
export const RED = [
  [1938.4, "se crea el HUAC (mayo de 1938)"], [d(1947, 3, 21), "Orden Ejecutiva 9835: programa de lealtad"], [d(1947, 10, 20), "HUAC: las audiencias de Hollywood"],
  [d(1948, 8, 3), "Chambers acusa a Alger Hiss"], [d(1950, 1, 21), "Hiss condenado por perjurio"], [d(1950, 2, 9), "McCarthy en Wheeling: “una lista”"],
  [d(1950, 6, 1), "Margaret Chase Smith: “Declaración de Conciencia”"], [d(1950, 9, 23), "Ley de Seguridad Interna McCarran"], [d(1951, 6, 4), "Dennis v. United States"],
  [d(1953, 4, 27), "Orden Ejecutiva 10450: el Pánico Lavanda"], [d(1953, 6, 19), "los Rosenberg ejecutados"], [d(1954, 4, 22), "las audiencias Ejército–McCarthy, por televisión"],
  [d(1954, 12, 2), "el Senado censura a McCarthy"],
];
export const CENSURE = { at: d(1954, 12, 2), yes: 67, no: 22 };
export const HEARINGS = { from: d(1954, 4, 22), to: d(1954, 6, 17), days: 36 };   // televised, 36 days
export const HOLLYWOOD_TEN = 10;

// ---------- 8.4 the economy: births, the Sun Belt, the interstates ----------
// US live births, millions (NCHS, Vital Statistics of the United States)
export const BIRTHS = [[1940, 2.56], [1943, 3.10], [1945, 2.86], [1946, 3.41], [1947, 3.82], [1950, 3.63], [1952, 3.91], [1955, 4.10], [1957, 4.30], [1960, 4.26], [1962, 4.17], [1964, 4.03], [1965, 3.76], [1968, 3.50], [1970, 3.73], [1973, 3.14], [1975, 3.14], [1978, 3.33], [1980, 3.61]];
export const BOOM = { from: 1946, to: 1964, peak: 1957 };
export const births = y => interp(BIRTHS, y);
// resident population (millions), census of 1950 and 1980 (Census Bureau)
export const POP = {
  CA: [10.59, 23.67], AZ: [0.75, 2.72], NV: [0.16, 0.80], TX: [7.71, 14.23], FL: [2.77, 9.75], GA: [3.44, 5.46],
  NY: [14.83, 17.56], PA: [10.50, 11.86], OH: [7.95, 10.80], MI: [6.37, 9.26], IL: [8.71, 11.43],
};
export const SUNBELT = ['CA', 'AZ', 'NV', 'TX', 'FL', 'GA'], RUSTBELT = ['NY', 'PA', 'OH', 'MI', 'IL'];
export const growth = st => POP[st][1] / POP[st][0] - 1;
export const popAt = (st, y) => interp([[1950, POP[st][0]], [1980, POP[st][1]]], y);   // ponytail: straight between the two censuses
// Federal-Aid Highway Act, Jun 29 1956: about 41,000 miles, $25 billion authorized for FY1957–69, 90% federal. FHWA
export const HIGHWAY = { at: d(1956, 6, 29), miles: 41000, bn: 25, share: 90 };
// GI Bill (Servicemen's Readjustment Act, Jun 22 1944): by 1956 about 7.8 million veterans had used its education or
// training benefits. Levittown, NY: 17,447 houses, 1947–51. VA; Levittown Historical Society
export const GIBILL = { at: d(1944, 6, 22), users: 7.8 };
export const LEVITTOWN = { houses: 17447, from: 1947, to: 1951 };
// main interstates, roughly as built ([lon, lat] through their big cities)
export const INTERSTATES = {
  'I-95': [[-80.2, 25.8], [-81.7, 30.3], [-81.1, 32.1], [-78.0, 35.4], [-77.4, 37.5], [-77.0, 38.9], [-75.2, 40.0], [-74.0, 40.75], [-72.7, 41.3], [-71.1, 42.4], [-70.3, 43.7], [-67.8, 46.1]],
  'I-10': [[-118.5, 34.0], [-112.1, 33.4], [-111.0, 32.2], [-106.4, 31.8], [-102.1, 31.0], [-98.5, 29.4], [-95.4, 29.8], [-90.1, 30.0], [-88.0, 30.7], [-84.3, 30.4], [-81.7, 30.3]],
  'I-80': [[-122.4, 37.8], [-121.5, 38.6], [-119.8, 39.5], [-115.8, 40.8], [-111.9, 40.8], [-104.8, 41.1], [-96.0, 41.3], [-93.6, 41.6], [-87.6, 41.6], [-81.7, 41.3], [-77.0, 41.0], [-74.1, 40.8]],
  'I-90': [[-122.3, 47.6], [-117.4, 47.7], [-112.5, 46.0], [-108.5, 45.8], [-103.2, 44.1], [-96.7, 43.5], [-89.4, 43.1], [-87.6, 41.9], [-81.7, 41.5], [-78.9, 42.9], [-73.8, 42.7], [-71.1, 42.4]],
  'I-40': [[-117.0, 34.9], [-111.7, 35.2], [-106.6, 35.1], [-101.8, 35.2], [-97.5, 35.5], [-92.3, 34.7], [-90.0, 35.1], [-86.8, 36.2], [-83.9, 36.0], [-80.2, 36.1], [-78.6, 35.8], [-77.9, 34.2]],
  'I-5': [[-117.2, 32.7], [-118.2, 34.1], [-119.2, 35.4], [-121.5, 38.6], [-122.4, 40.6], [-123.0, 44.0], [-122.7, 45.5], [-122.3, 47.6], [-122.7, 49.0]],
  'I-35': [[-99.5, 27.5], [-98.5, 29.4], [-97.7, 30.3], [-96.8, 32.8], [-97.5, 35.5], [-97.3, 37.7], [-94.6, 39.1], [-93.6, 41.6], [-93.3, 45.0], [-92.1, 46.8]],
  'I-75': [[-80.3, 25.9], [-82.5, 28.0], [-84.4, 33.7], [-85.3, 35.0], [-83.9, 36.0], [-84.5, 38.0], [-84.5, 39.1], [-83.0, 42.3], [-84.3, 46.5]],
  'I-70': [[-112.6, 38.6], [-108.5, 39.1], [-105.0, 39.7], [-97.6, 38.8], [-94.6, 39.1], [-90.2, 38.6], [-86.2, 39.8], [-83.0, 40.0], [-80.0, 40.1], [-76.7, 39.3]],
};

// ---------- 8.5 mass culture: television in American homes ----------
// share of US households with a TV set (Television Bureau of Advertising, from Nielsen; January of each year)
export const TV = [[1946, 0.0], [1948, 0.4], [1949, 2.3], [1950, 9.0], [1951, 23.5], [1952, 34.2], [1953, 44.7], [1954, 55.7], [1955, 64.5], [1956, 71.8], [1957, 78.6], [1958, 83.2], [1959, 85.9], [1960, 87.1], [1961, 88.8]];
export const tvShare = y => interp(TV, y);
export const CULTURE = [
  [1947, "comienza Levittown, Nueva York"], [1950, "se funda la Sociedad Mattachine"], [1951, "I Love Lucy"], [1952, "tarjetas Diners Club; Peale, El poder del pensamiento positivo"],
  [1955, "Disneyland; franquicias de McDonald’s (Ray Kroc)"], [1956, "Elvis en The Ed Sullivan Show; Ginsberg, “Aullido”"], [1957, "Kerouac, En el camino; Leave It to Beaver"],
  [1958, "Galbraith, La sociedad opulenta"],
];

// ---------- 8.6 early civil rights: Montgomery and Little Rock ----------
export const RIGHTS = [
  [d(1946, 2, 12), "Isaac Woodard cegado por la policía"], [d(1947, 4, 15), "primer partido de Jackie Robinson"], [d(1947, 10, 29), "To Secure These Rights"],
  [d(1948, 7, 26), "Orden Ejecutiva 9981: se desegregan las fuerzas armadas"], [d(1954, 5, 17), "Brown v. Board of Education"], [d(1955, 5, 31), "Brown II: “con toda la celeridad deliberada”"],
  [d(1955, 8, 28), "asesinato de Emmett Till"], [d(1955, 12, 5), "el boicot de autobuses de Montgomery"], [d(1956, 3, 12), "el Manifiesto Sureño"],
  [d(1956, 11, 13), "se confirma Browder v. Gayle"], [d(1956, 12, 21), "se desegregan los autobuses de Montgomery"], [d(1957, 1, 10), "se funda la SCLC"],
  [d(1957, 9, 4), "Little Rock: la Guardia impide el paso a los Nueve"], [d(1957, 9, 9), "Ley de Derechos Civiles de 1957"], [d(1957, 9, 25), "la 101.ª Aerotransportada escolta a los Nueve"],
];
export const BOYCOTT = { from: d(1955, 12, 5), to: d(1956, 12, 21), days: 381, share: 75 };   // Black riders: about three-quarters of riders (est.)
export const LITTLEROCK = { barred: d(1957, 9, 4), guardOut: d(1957, 9, 20), eo: d(1957, 9, 24), escort: d(1957, 9, 25), nine: 9, troops: 1000 };   // EO 10730; about 1,000 paratroopers
export const MANIFESTO = { at: d(1956, 3, 12), signers: 101, senators: 19, reps: 82 };
export const CRA57 = d(1957, 9, 9);

// ---------- 8.7 America as a world power: the missiles in Cuba, the arsenals ----------
// Soviet missiles in Cuba. Kennedy, Oct 22 1962: medium-range missiles "capable of carrying a nuclear warhead for a distance of
// more than 1,000 nautical miles"; intermediate-range sites for missiles "capable of traveling more than twice as far". US
// estimates of 1962 (FRUS): SS-4 (R-12) 1,020 nmi, SS-5 (R-14) 2,200 nmi.
export const NMI = 1.852;
export const MISSILES = { site: [-83.0, 22.7], mrbmNmi: 1020, irbmNmi: 2200, mrbm: 1020 * NMI, irbm: 2200 * NMI };   // km
export const CRISIS = { u2: d(1962, 10, 14), found: d(1962, 10, 16), speech: d(1962, 10, 22), quarantine: d(1962, 10, 24), deal: d(1962, 10, 28), days: 13 };
// warhead stockpiles, US and USSR (Norris and Kristensen, Bulletin of the Atomic Scientists, 2010)
export const WARHEADS = {
  us: [[1945, 2], [1950, 299], [1955, 2422], [1960, 18638], [1965, 31139], [1967, 31255], [1970, 26008], [1975, 27519], [1980, 24104]],
  su: [[1945, 0], [1950, 5], [1955, 200], [1960, 1605], [1965, 6129], [1970, 11643], [1975, 19055], [1980, 30062]],
};
export const WORLD_POWER = [
  [d(1953, 8, 19), "Irán: el golpe respaldado por la CIA"], [d(1954, 6, 27), "Guatemala: derrocan a Árbenz"], [d(1956, 10, 29), "la crisis de Suez"], [d(1957, 3, 9), "la Doctrina Eisenhower"],
  [d(1957, 10, 4), "Sputnik"], [d(1958, 7, 15), "los marines desembarcan en Líbano"], [d(1961, 1, 17), "Eisenhower advierte sobre el “complejo militar-industrial”"], [d(1961, 3, 13), "la Alianza para el Progreso"],
  [d(1961, 4, 17), "Bahía de Cochinos"], [d(1962, 10, 16), "la crisis de los misiles en Cuba"], [d(1963, 8, 5), "el Tratado de Prohibición Parcial de Pruebas Nucleares"], [d(1972, 5, 26), "SALT I"],
  [d(1973, 9, 11), "Chile: derrocan a Allende"], [d(1978, 9, 17), "los Acuerdos de Camp David"],
];
export const BAY_OF_PIGS = { at: d(1961, 4, 17), exiles: 1400 };

// ---------- 8.8 Vietnam ----------
// US military personnel in Vietnam, Dec 31 of each year (Department of Defense); peak 543,400 in Apr 1969
export const TROOPS = [[1954, 0.3], [1959, 0.76], [1960, 0.9], [1961, 3.2], [1962, 11.3], [1963, 16.3], [1964, 23.3], [1965, 184.3], [1966, 385.3], [1967, 485.6], [1968, 536.1], [1969, 475.2], [1970, 334.6], [1971, 156.8], [1972, 24.2], [1973, 0.05], [1976, 0]];   // thousands
export const PEAK = { at: d(1969, 4, 30), troops: 543.4 };
const TROOPS_END = TROOPS.map(([a, b]) => [a + 1, b]);   // each value is at its year's end
export const troopsAt = y => interp(TROOPS_END, y);
export const VIET = {
  dienbienphu: d(1954, 5, 7), geneva: d(1954, 7, 21), diem: d(1963, 11, 2), tonkin: d(1964, 8, 7), rolling: d(1965, 3, 2), marines: d(1965, 3, 8),
  tet: d(1968, 1, 30), mylai: d(1968, 3, 16), lbj: d(1968, 3, 31), cambodia: d(1970, 4, 30), pentagon: d(1971, 6, 13), paris: d(1973, 1, 27), saigon: d(1975, 4, 30),
  rollingEnd: d(1968, 11, 1), dbp: [103.02, 21.39], usDead: 58220, tonkinHouse: [416, 0], tonkinSenate: [88, 2],
};
export const VIET_STEPS = [
  [VIET.dienbienphu, "cae Dien Bien Phu"], [VIET.geneva, "los Acuerdos de Ginebra: división en el paralelo 17"], [1955.8, "Vietnam del Sur de Diem"], [1960.95, "se forma el FLN (Viet Cong)"],
  [VIET.diem, "Diem muere en un golpe"], [VIET.tonkin, "la Resolución del Golfo de Tonkín"], [VIET.rolling, "Rolling Thunder; desembarcan los marines"], [VIET.tet, "la Ofensiva del Tet"],
  [VIET.lbj, "Johnson no se postulará"], [1969.5, "vietnamización"], [VIET.cambodia, "hacia Camboya"], [VIET.pentagon, "los Papeles del Pentágono"], [VIET.paris, "los Acuerdos de Paz de París"],
  [d(1975, 3, 10), "la ofensiva final del Norte"], [VIET.saigon, "cae Saigón"],
];
// the South falls, north to south, Mar 10 – Apr 30 1975: the date a place falls by latitude
export const fallDate = lat => lat > 16.3 ? d(1975, 3, 25) : lat > 12.5 ? d(1975, 3, 29) + (16.3 - lat) * 0.008 : d(1975, 4, 10) + (12.5 - lat) * 0.012;
// Tet: towns attacked Jan 30–31 1968 (a few of more than 100)
export const TET = [["Hue", 107.58, 16.46], ["Quang Tri", 107.19, 16.75], ["Da Nang", 108.2, 16.05], ["Khe Sanh", 106.73, 16.63], ["Kontum", 108.0, 14.35], ["Pleiku", 108.0, 13.98],
  ["Nha Trang", 109.19, 12.24], ["Ban Me Thuot", 108.05, 12.67], ["Saigón", 106.66, 10.78], ["My Tho", 106.36, 10.36], ["Can Tho", 105.78, 10.03], ["Ben Tre", 106.38, 10.24]];
export const TRAIL = [[105.7, 18.7], [105.9, 17.6], [106.3, 16.6], [106.6, 15.6], [106.9, 14.6], [107.0, 13.6], [106.8, 12.6], [106.6, 11.8], [106.4, 11.2]];

// ---------- 8.9 the Great Society ----------
export const LAWS = [
  [d(1964, 1, 23), "Enmienda 24", 0], [d(1964, 7, 2), "Ley de Derechos Civiles", 0], [d(1964, 8, 20), "Ley de Oportunidades Económicas", 1], [d(1964, 8, 31), "Ley de Cupones de Alimentos", 1], [d(1964, 9, 3), "Ley de Áreas Silvestres", 2],
  [d(1965, 4, 11), "Ley de Educación Primaria y Secundaria", 1], [d(1965, 7, 30), "Medicare y Medicaid", 1], [d(1965, 8, 6), "Ley de Derechos Electorales", 0], [d(1965, 9, 9), "Vivienda y Desarrollo Urbano", 1],
  [d(1965, 9, 29), "Artes y Humanidades (NEA, NEH)", 2], [d(1965, 10, 3), "Ley de Inmigración y Nacionalidad", 2], [d(1965, 10, 20), "Leyes de Calidad del Agua y de Contaminación del Aire por Vehículos", 2], [d(1965, 11, 8), "Ley de Educación Superior", 1],
  [d(1967, 11, 7), "Ley de Radiodifusión Pública", 2], [d(1968, 4, 11), "Ley de Derechos Civiles (Vivienda Justa)", 0],
];
export const lawsBy = y => LAWS.filter(l => l[0] <= y).length;
// official poverty rate, all persons and persons 65 and over (Census Bureau, historical poverty tables)
export const POVERTY = [[1959, 22.4], [1960, 22.2], [1964, 19.0], [1965, 17.3], [1966, 14.7], [1968, 12.8], [1969, 12.1], [1970, 12.6], [1973, 11.1], [1975, 12.3], [1978, 11.4], [1980, 13.0]];
export const POVERTY_OLD = [[1959, 35.2], [1970, 24.6], [1980, 15.7]];   // 65 and over: the years checked; drawn straight between them
export const povertyAt = y => interp(POVERTY, y), povertyOldAt = y => interp(POVERTY_OLD, y);
export const WAR_ON_POVERTY = d(1964, 1, 8);   // Johnson's State of the Union
export const ELECTION64 = { lbj: 486, goldwater: 52, pct: 61.1 };

// ---------- 8.10 the African American civil rights movement: voter registration in the South ----------
// nonwhite registration, % of voting-age nonwhite residents: before the Voting Rights Act (figures of 1962–64, compiled in
// March 1965) and after (Justice Department, Jul–Oct 1967; NC and VA, Voter Education Project, 1966). U.S. Commission on
// Civil Rights, Political Participation (1968), pp. 12–13
export const REG = { AL: [19.3, 51.6], GA: [27.4, 52.6], LA: [31.6, 58.9], MS: [6.7, 59.8], NC: [46.8, 51.3], SC: [37.3, 51.2], VA: [38.3, 55.6] };
export const VRA = { signed: d(1965, 8, 6), after: 1967.6 };
export const regAt = (st, y) => REG[st][0] + (REG[st][1] - REG[st][0]) * smooth(VRA.signed, VRA.after, y);
export const STRUGGLE = [
  [d(1960, 2, 1), "sentada de Greensboro"], [d(1960, 4, 15), "se funda el SNCC"], [d(1961, 5, 4), "los Viajes de la Libertad"], [d(1962, 9, 30), "James Meredith en Ole Miss"],
  [d(1963, 4, 3), "Birmingham"], [d(1963, 6, 12), "asesinato de Medgar Evers"], [d(1963, 8, 28), "la Marcha sobre Washington"], [d(1964, 6, 21), "el Verano de la Libertad"],
  [d(1964, 7, 2), "la Ley de Derechos Civiles"], [d(1965, 2, 21), "asesinato de Malcolm X"], [d(1965, 3, 7), "Selma: el Domingo Sangriento"], [d(1965, 3, 21), "de Selma a Montgomery"],
  [VRA.signed, "la Ley de Derechos Electorales"], [d(1965, 8, 11), "Watts"], [d(1966, 6, 16), "“Poder Negro”"], [d(1966, 10, 15), "el Partido Pantera Negra"],
  [d(1967, 7, 23), "Detroit"], [d(1968, 2, 29), "el Informe Kerner"], [d(1968, 4, 4), "asesinato de King"], [d(1968, 4, 11), "la Ley de Vivienda Justa"],
];
export const CRA64 = { signed: d(1964, 7, 2), house: [290, 130], senate: [73, 27], cloture: [71, 29] };
export const MARCH63 = { at: d(1963, 8, 28), crowd: 250000 };
// routes: the first Freedom Ride (Washington to its end in Birmingham, then Montgomery and Jackson by later riders)
export const RIDES = [[-77.0, 38.9], [-77.4, 37.5], [-78.9, 36.0], [-79.8, 36.07], [-80.9, 35.2], [-81.0, 34.0], [-84.4, 33.75], [-85.83, 33.66], [-86.8, 33.52], [-86.3, 32.37], [-90.18, 32.3]];
export const SELMA = [[-87.02, 32.41], [-86.66, 32.33], [-86.3, 32.37]];   // 54 miles, Mar 21–25 1965
// [name, lon, lat, the date the page names it for, what happened]
export const PLACES = [["Greensboro", -79.79, 36.07, d(1960, 2, 1), 'sit-in'], ["Jackson", -90.18, 32.3, d(1961, 5, 24), "Viajeros de la Libertad encarcelados"], ["Birmingham", -86.8, 33.52, d(1963, 4, 3), 'campaign'],
  ["Washington", -77.04, 38.89, d(1963, 8, 28), "la Marcha"], ["Selma", -87.02, 32.41, d(1965, 3, 7), "Domingo Sangriento"], ["Memphis", -90.05, 35.15, d(1968, 4, 4), "asesinato de King"]];
// the first Freedom Ride left Washington May 4 1961 and reached Birmingham May 14; riders reached Jackson May 24 (CORE; SNCC Digital)
export const RIDE = { from: d(1961, 5, 4), to: d(1961, 5, 24) };
export const SELMA_MARCH = { from: d(1965, 3, 21), to: d(1965, 3, 25) };

// ---------- 8.11 the movements expand: their lanes and milestones ----------
export const LANES = [
  { key: 'black', name: "La lucha afroamericana por la libertad", span: [1954, 1968], marks: [[1954.4, "Brown"], [1964.5, "Ley de Derechos Civiles"], [1965.6, "Ley de Derechos Electorales"]] },
  { key: 'women', name: "Movimiento de mujeres", span: [1963, 1980], marks: [[1963.2, "La mística de la feminidad"], [1963.45, "Ley de Igualdad Salarial"], [1966.8, "se funda NOW"], [1972.2, "la ERA pasa en el Congreso"], [1972.5, "Título IX"], [1973.06, "Roe v. Wade"]] },
  { key: 'latino', name: "Movimientos chicano y latino", span: [1965, 1980], marks: [[1965.7, "huelga de la uva en Delano"], [1966.2, 'UFW'], [1968.2, "protestas estudiantiles en el este de Los Ángeles"], [1970.5, "Moratoria Chicana; contratos de la uva"]] },
  { key: 'indian', name: "Movimiento Indígena Americano", span: [1961, 1980], marks: [[1961.5, 'NIYC'], [1968.3, "AIM; Ley de Derechos Civiles de los Indígenas"], [1969.9, "ocupación de Alcatraz"], [1972.85, "Sendero de los Tratados Rotos"], [1973.15, "Wounded Knee"], [1975.0, "Ley de Autodeterminación"]] },
  { key: 'asian', name: "Movimiento asiaticoamericano", span: [1968, 1980], marks: [[1968.4, "se acuña “asiaticoamericano”"], [1968.85, "huelga de SF State"], [1976.1, "se revoca la EO 9066"]] },
  { key: 'gay', name: "Derechos de gays y lesbianas", span: [1965, 1980], marks: [[1965.3, "los piquetes de Kameny"], [1969.49, "Stonewall"], [1973.95, "la APA elimina “enfermedad”"], [1977.9, "Harvey Milk elegido"]] },
];

// ---------- 8.12 youth and the war at home: opinion and protest ----------
// Gallup: "In view of developments since we entered the fighting in Vietnam, do you think the U.S. made a mistake sending
// troops to fight in Vietnam?" % yes, at the polls' dates (news.gallup.com/poll/2299)
export const MISTAKE = [[d(1965, 8, 29), 24], [d(1966, 3, 5), 25], [d(1966, 5, 7), 36], [d(1967, 1, 28), 32], [d(1967, 7, 15), 41], [d(1967, 10, 8), 46], [d(1968, 2, 24), 49],
  [d(1968, 8, 9), 53], [d(1969, 9, 19), 58], [d(1970, 5, 23), 56], [d(1971, 1, 9), 59], [d(1971, 5, 15), 61]];
export const mistakeAt = y => interp(MISTAKE, y);
export const YOUTH = [
  [d(1962, 6, 15), "SDS: la Declaración de Port Huron"], [d(1964, 10, 1), "Berkeley: el Movimiento por la Libertad de Expresión"], [d(1965, 3, 24), "la primera asamblea de debate (Míchigan)"], [d(1965, 4, 17), "marcha de SDS sobre Washington"],
  [d(1967, 1, 14), "el Human Be-In"], [d(1967, 4, 28), "Ali se niega al reclutamiento"], [d(1967, 10, 21), "la Marcha sobre el Pentágono"], [d(1968, 8, 26), "Chicago: la convención demócrata"],
  [d(1969, 8, 15), "Woodstock"], [d(1969, 10, 15), "la Moratoria"], [d(1970, 5, 4), "Kent State: 4 muertos"], [d(1970, 5, 15), "Jackson State: 2 muertos"], [d(1971, 7, 1), "la Enmienda 26"],
];
export const MARCH67 = d(1967, 10, 21);
export const KENT = { at: d(1970, 5, 4), killed: 4, wounded: 9 }, JACKSON = { at: d(1970, 5, 15), killed: 2 };

// ---------- 8.13 the environment and oil ----------
// crude oil price, $ a barrel, nominal: Energy Institute (formerly BP) Statistical Review, Arabian Light posted at Ras Tanura
export const OIL = [[1970, 1.80], [1971, 2.24], [1972, 2.48], [1973, 3.29], [1974, 11.58], [1975, 11.53], [1976, 12.80], [1977, 13.92], [1978, 14.02], [1979, 31.61], [1980, 36.83]];
const OIL_MID = OIL.map(([a, b]) => [a + 0.5, b]);   // each annual average drawn at mid-year
export const oilAt = y => interp(OIL_MID, y);
export const EMBARGO = { from: d(1973, 10, 17), to: d(1974, 3, 18) }, IRAN79 = { from: d(1979, 1, 16), to: d(1979, 12, 31) };
export const ENV = [
  [d(1962, 9, 27), "Rachel Carson, Primavera silenciosa"], [d(1963, 12, 17), "Ley de Aire Limpio"], [d(1964, 9, 3), "Ley de Áreas Silvestres"], [d(1969, 1, 28), "derrame de petróleo de Santa Bárbara"], [d(1969, 6, 22), "arde el río Cuyahoga"],
  [d(1970, 1, 1), "se firma la NEPA"], [d(1970, 4, 22), "el primer Día de la Tierra"], [d(1970, 12, 2), "abre la EPA"], [d(1970, 12, 31), "Ley de Aire Limpio de 1970"], [d(1972, 10, 18), "Ley de Agua Limpia"],
  [d(1972, 12, 31), "se prohíbe el DDT"], [d(1973, 10, 17), "el embargo petrolero árabe"], [d(1973, 12, 28), "Ley de Especies en Peligro"], [d(1977, 8, 4), "el Departamento de Energía"],
  [d(1978, 8, 2), "Love Canal: emergencia"], [d(1979, 3, 28), "Three Mile Island"], [d(1980, 12, 11), "Superfund"],
];
export const EARTHDAY = { at: d(1970, 4, 22), people: 20 };
export const CUYAHOGA = d(1969, 6, 22);   // millions
export const CLEANAIR = d(1970, 12, 31);

// ---------- 8.14 society in transition: the ERA and trust in government ----------
// the ERA: sent to the states Mar 22 1972; ratified by 35 of the 38 needed by the deadline (1979, extended to 1982)
export const ERA = { passed: d(1972, 3, 22), need: 38, deadline: 1979.22,
  ratified: { 1972: ['HI', 'NH', 'DE', 'IA', 'ID', 'KS', 'NE', 'TX', 'TN', 'AK', 'RI', 'NJ', 'CO', 'WV', 'WI', 'NY', 'MI', 'MD', 'MA', 'KY', 'PA', 'CA'],
    1973: ['WY', 'SD', 'OR', 'MN', 'NM', 'VT', 'CT', 'WA'], 1974: ['ME', 'MT', 'OH'], 1975: ['ND'], 1977: ['IN'] },
  rescind: { NE: 1973.2, TN: 1974.3, ID: 1977.1, KY: 1978.2, SD: 1979.15 } };
// each year's list is in ratification order: drawn spread through its year (ponytail: evenly, not by the real dates)
export const eraYear = st => { for (const [y, l] of Object.entries(ERA.ratified)) { const i = l.indexOf(st); if (i >= 0) return +y + (+y === 1972 ? 0.22 + 0.7 * (i + 0.5) / l.length : 0.1 + 0.8 * (i + 0.5) / l.length); } return null; };
export const eraCount = y => Object.values(ERA.ratified).flat().filter(st => eraYear(st) <= y).length;
// ANES: trust the government in Washington to do what is right "just about always" or "most of the time", %
export const TRUST = [[1958, 73], [1964, 77], [1966, 65], [1968, 62], [1970, 54], [1972, 53], [1974, 36], [1976, 33], [1978, 29], [1980, 25]];
export const trustAt = y => interp(TRUST, y);
export const SOCIETY = [
  [d(1972, 3, 22), "la ERA pasa a los estados"], [d(1972, 6, 17), "el allanamiento de Watergate"], [d(1973, 1, 22), "Roe v. Wade"], [d(1973, 10, 17), "el embargo petrolero: estanflación"],
  [d(1974, 8, 9), "Nixon renuncia"], [d(1974, 9, 8), "Ford perdona a Nixon"], [d(1977, 6, 7), "la campaña de Anita Bryant en Miami"], [d(1977, 11, 19), "Houston: la Conferencia Nacional de Mujeres"],
  [d(1978, 6, 6), "la Proposición 13 de California"], [d(1978, 6, 28), "Regents v. Bakke"], [d(1979, 6, 1), "la Mayoría Moral"], [d(1979, 7, 15), "el discurso de Carter sobre la “crisis de confianza”"],
  [d(1979, 11, 4), "Irán: estadounidenses tomados como rehenes"],
];
export const WATERGATE = { breakin: d(1972, 6, 17), resign: d(1974, 8, 9), pardon: d(1974, 9, 8) };
export const HOSTAGE = { from: d(1979, 11, 4), to: d(1981, 1, 20), days: 444, held: 52 };
// inflation (CPI, annual average %) and unemployment (annual average %): BLS
export const STAG = { infl: { 1974: 11.0, 1975: 9.1, 1979: 11.3, 1980: 13.5 }, unemp: { 1975: 8.5, 1980: 7.1 } };

// ---------- 8.15 the period on one strip ----------
export const PRESIDENTS = [[1945.28, 1953.05, "Truman"], [1953.05, 1961.05, "Eisenhower"], [1961.05, 1963.89, "Kennedy"], [1963.89, 1969.05, "Johnson"], [1969.05, 1974.61, "Nixon"], [1974.61, 1977.05, "Ford"], [1977.05, 1981.05, "Carter"]];
export const WARS = [[KOREA.invade, KOREA.armistice, "Corea"], [VIET.marines, VIET.paris, "Vietnam (combate de EE. UU.)"]];
export const SYNTH = [
  [1947.2, 'containment'], [1950.1, 'McCarthyism'], [1954.4, "Brown"], [1956.5, 'interstates'], [1957.8, "Sputnik"], [1962.8, 'Cuba'], [1964.5, "Ley de Derechos Civiles"],
  [1965.6, "Gran Sociedad; Ley de Derechos Electorales; Ley de Inmigración"], [1968.1, "Tet; 1968"], [1970.3, "Día de la Tierra; EPA"], [1972.4, "distensión; Watergate"], [1973.8, "crisis petrolera"], [1975.3, "cae Saigón"], [1979.85, "Irán; Afganistán"],
];
