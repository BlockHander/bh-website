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
const MON = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];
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
export const SOVIET = ['Russia', "Ukraine", "Belarus", "Estonia", "Latvia", "Lithuania", "Moldova", "Georgia", "Armenia", "Azerbaijan", "Kazakhstan"];
export const YUGO = ["Slovenia", "Croatia", 'Bosnia and Herz.', "Serbia", "Montenegro", "Kosovo", "Macedonia"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "Kesatuan Soviet" }, { y: 1945, side: 'n', c: ["Sweden", "Switzerland", "Ireland", 'Spain'], why: "berkecuali dalam perang: Sweden, Switzerland, Ireland, Sepanyol di bawah Franco" },
  { y: 1945, side: 'e', c: YUGO, why: "Yugoslavia komunis di bawah Tito" }, { y: 1946, side: 'e', c: ["Albania", "Bulgaria"], why: "Albania dan Bulgaria: pemerintahan komunis" },
  { y: 1947, side: 'e', c: ["Poland", "Romania"], why: "Poland dan Romania: pemerintahan komunis" }, { y: 1948, side: 'e', c: ["Czechia", "Slovakia"], why: "Czechoslovakia: rampasan kuasa komunis, Februari 1948" },
  { y: 1948, side: 'n', c: YUGO, why: "Tito berpisah dengan Stalin (Jun 1948)" }, { y: 1948, side: 'n', c: ["Finland"], why: "Perjanjian Finland dengan Moscow: berkecuali, bukan komunis" },
  { y: 1949, side: 'e', c: ["Hungary"], why: "Hungary: Republik Rakyat" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Jerman Timur, Oktober 1949" },
  { y: 1949, side: 'w', c: ['United Kingdom', "Perancis", "Belgium", "Belanda", "Denmark", "Norway", "Itali", "Portugal"], why: "NATO ditubuhkan, April 1949" },
  { y: 1952, side: 'w', c: ["Greece", "Turki"], why: "Greece dan Turki menyertai NATO" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "Jerman Barat menyertai NATO; Pakatan Warsaw membalas" },
  { y: 1955, side: 'n', c: ["Austria"], why: "Austria: pendudukan berakhir, berkecuali" }, { y: 1982, side: 'w', c: ['Spain'], why: "Sepanyol, kembali menjadi negara demokrasi, menyertai NATO" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "pakatan zaman perang berpecah");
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
  { s: 'r', name: "Sicily ke Rom", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "Itali") && t.lat < 41.9 },
  { s: 'r', name: "utara Itali", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "Itali") },
  { s: 'r', name: "Perancis", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "Perancis") },
  { s: 'r', name: "Belgium", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "Belgium") },
  { s: 'r', name: "Belanda", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "Belanda") },
  { s: 'b', name: "Jerman timur", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "Jerman barat", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "Austria barat", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "Austria") && t.lon < 14.3 },
  { s: 'b', name: "Austria timur (Vienna)", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "Austria") },
  { s: 'r', name: "Bohemia barat (Plzeň)", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "Czechia") && t.lon < 13.5 },
  { s: 'b', name: "Bohemia dan Moravia (Prague)", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "Czechia") },
  { s: 'r', name: "Denmark", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "Denmark") },
  { s: 'r', name: "Norway (penyerahan diri Jerman)", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "Norway") },
  { s: 'r', name: "Greece", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "Greece") },
  { s: 'b', name: "Ukraine", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "Ukraine") },
  { s: 'b', name: "Belarus (Operasi Bagration)", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "Belarus") },
  { s: 'b', name: "Moldova", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "Moldova") },
  { s: 'b', name: "Estonia", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "Estonia") },
  { s: 'b', name: "Latvia", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "Latvia") },
  { s: 'b', name: "Lithuania", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "Lithuania") },
  { s: 'b', name: "Poland", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "Poland") },
  { s: 'b', name: "Romania", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "Romania") },
  { s: 'b', name: "Bulgaria", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "Bulgaria") },
  { s: 'b', name: "Hungary (Budapest, Februari 1945)", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "Hungary") },
  { s: 'b', name: "Slovakia", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "Slovakia") },
  { s: 'd', name: "Yugoslavia (gerila Tito, dengan Tentera Merah di Belgrade)", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "Albania (gerilanya)", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "Albania") },
];
export const WAR_NOTES = [
  [WAR.y0, "Tentera Merah telah menang di Stalingrad dan Kursk"], [ymd(1943, 7, 10), "Pihak Berikat mendarat di Sicily"], [ymd(1944, 6, 4), "Rom ditawan"],
  [ymd(1944, 6, 6), "D-Day: pendaratan di Normandy"], [ymd(1944, 6, 22), "Operasi Bagration menghancurkan Kumpulan Tentera Tengah Jerman"], [ymd(1944, 8, 25), "Paris dibebaskan"],
  [ymd(1944, 8, 23), "Romania bertukar pihak"], [ymd(1944, 10, 20), "Belgrade ditawan"], [ymd(1945, 1, 17), "Tentera Merah menawan Warsaw"],
  [ymd(1945, 2, 4), "Yalta: Roosevelt, Churchill dan Stalin bertemu"], [ymd(1945, 4, 13), "Vienna jatuh ke tangan Tentera Merah"], [ymd(1945, 4, 25), "tentera bertemu di Torgau di sungai Elbe"],
  [ymd(1945, 5, 2), "Berlin menyerah diri"], [ymd(1945, 5, 8), "Jerman menyerah diri: Hari VE"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("Perancis", 1085, 691, 520), A("Jerman Barat", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("Itali", 594, 405, 205, { note: "dengan Trieste" }), A("Belanda", 471, 302, 355), A("Belgium", 195, 222, 360, { note: "dengan Luxembourg" }),
  A("Austria", 232, 166, 70), A("Denmark", 103, 87, 195), A("Greece", 175, 156, 45), A("Norway", 82, 90, 200), A("Sweden", 39, 48, 260),
  A("Turki", 28, 59, 50), A("Ireland", 88, 45, 0), A("Portugal", 0, 0, 70), A("Iceland", 6, 22, 15, { off: true }),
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
export const REFUSED = ["Poland", "Czechia", "Slovakia", "Hungary", "Romania", "Bulgaria", "Albania", "Finland", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan", "Mongolia"], why: "Kesatuan Soviet dan Mongolia" },
  { y: 1947, side: 'e', c: ["Poland", "Romania", "Bulgaria", "Albania"], why: "pemerintahan komunis di Eropah Timur" }, { y: 1948, side: 'e', c: ["Czechia", "Slovakia", "Korea Utara"], why: "Czechoslovakia; Korea Utara" },
  { y: 1949, side: 'e', c: ["Hungary", 'China'], why: "Republik Rakyat China" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Jerman Timur" },
  { y: 1949, side: 'w', c: ['USA', "Kanada", 'United Kingdom', "Perancis", "Belgium", "Belanda", "Denmark", "Norway", "Iceland", "Itali", "Portugal"], why: "NATO, April 1949" },
  { y: 1951, side: 'w', c: ["Australia", "New Zealand", "Jepun", "Filipina"], why: "ANZUS dan perjanjian AS–Jepun, 1951" }, { y: 1952, side: 'w', c: ["Greece", "Turki"], why: "Greece dan Turki menyertai NATO" },
  { y: 1953, side: 'w', c: ["Korea Selatan"], why: "gencatan senjata Korea; perjanjian AS dengan Korea Selatan" }, { y: 1954, side: 'e', c: ["Vietnam"], part: ([, la]) => la >= 17, why: "Vietnam Utara (Geneva, 1954)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "Jerman Barat dalam NATO; Pakatan Warsaw" },
  { y: 1961, side: 'n', c: ["India", "Indonesia", "Mesir", "Ghana", "Serbia", "Croatia", 'Bosnia and Herz.', "Montenegro", "Afghanistan", "Myanmar", "Sri Lanka", "Ethiopia", "Algeria", "Maghribi", "Tunisia", "Mali", "Guinea", "Sudan", "Arab Saudi", "Iraq", "Yaman", "Somalia", "Nepal", "Kemboja", "Rep. Dem. Congo"], why: "Gerakan Negara-Negara Berkecuali, Belgrade 1961" },
  { y: 1961, side: 'e', c: ["Cuba"], why: "Castro mengisytiharkan Cuba sosialis" }, { y: 1975, side: 'e', c: ["Vietnam", "Laos", "Angola", "Mozambique"], why: "kemenangan komunis di Indochina; Angola, Mozambique" },
  { y: 1978, side: 'e', c: ["Afghanistan"], why: "Afghanistan: rampasan kuasa komunis; pencerobohan Soviet, Disember 1979" }, { y: 1982, side: 'w', c: ['Spain'], why: "Sepanyol menyertai NATO" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "sekutu zaman perang berpecah");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "Sekatan Berlin", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "Perang Korea", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "Suez dan Hungary", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "krisis peluru berpandu Cuba", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "Perang Vietnam", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "Perang Yom Kippur", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "Perang saudara Angola", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "Perang Soviet di Afghanistan", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "dua negara Jerman: ribuan orang menyeberang ke Barat setiap minggu"], [ymd(1953, 6, 17), "pemberontakan Jerman Timur dihancurkan"], [ymd(1958, 11, 10), "Khrushchev menuntut Barat meninggalkan Berlin"],
  [WALL.up, "13 Ogos 1961: dawai, kemudian konkrit, mengelilingi Berlin Barat"], [ymd(1961, 10, 27), "kereta kebal AS dan Soviet berhadapan di Checkpoint Charlie"], [WALL.kennedy, "Kennedy di Berlin Barat: “Ich bin ein Berliner”"],
  [ymd(1972, 12, 21), "kedua-dua negara Jerman saling mengiktiraf (Perjanjian Asas)"], [WALL.reagan, "Reagan di Pintu Gerbang Brandenburg"], [ymd(1989, 9, 11), "Hungary membuka sempadannya ke Austria"],
  [WALL.open, "9 November 1989: Tembok dibuka"], [WALL.unity, "Jerman disatukan semula"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "Jerman Timur", when: "Jun 1953", what: "mogok dan pemberontakan kerana kuota kerja", end: "dihancurkan oleh kereta kebal Soviet" },
  { where: "Poland (Poznań)", when: "Jun–Oktober 1956", what: "pemberontakan pekerja; Gomułka kembali berkuasa", end: "pembaharuan dalam blok" },
  { where: "Hungary", when: "Oktober–November 1956", what: "Imre Nagy mengeluarkan Hungary daripada Pakatan Warsaw", end: "pencerobohan Soviet; Nagy dihukum mati pada 1958" },
  { where: "Czechoslovakia", when: "Januari–Ogos 1968", what: "“sosialisme berwajah manusiawi” Dubček", end: "pencerobohan Pakatan Warsaw, 20–21 Ogos" },
  { where: "Poland", when: '1980–1981', what: "Solidarity, kesatuan sekerja bebas", end: "undang-undang tentera, Disember 1981" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "Slovenia", y: ymd(1991, 6, 25), how: "perang sepuluh hari" }, { c: "Croatia", y: ymd(1991, 6, 25), how: "perang dengan pemberontak Serb dan tentera Yugoslavia, hingga 1995" },
  { c: "Macedonia", y: ymd(1991, 9, 8), how: "undian aman" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "perang, 1992–1995" },
  { c: "Montenegro", y: ymd(2006, 6, 3), how: "referendum" }, { c: "Kosovo", y: ymd(2008, 2, 17), how: "selepas perang (1998–1999) dan pemerintahan PBB", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "Vukovar", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "jatuh selepas pengepungan 87 hari" },
  { name: "Sarajevo", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "dikepung April 1992 – Februari 1996" },
  { name: "Srebrenica", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "kira-kira 8,000 lelaki dan budak lelaki Bosniak dibunuh" },
  { name: "Belgrade", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "NATO mengebom Yugoslavia, Mac–Jun 1999" },
  { name: "Prishtina", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "NATO dan PBB mengambil alih Kosovo" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "Liga Komunis berpecah; pilihan raya bebas di republik-republik"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "Bosnia dan Herzegovina" : e.c} mengisytiharkan kemerdekaan`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "Perjanjian Dayton menamatkan perang Bosnia"], [ymd(2001, 4, 1), "Milošević ditangkap; dihantar ke The Hague"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "Ireland Utara", who: "IRA dan pasukan separa tentera loyalis", when: '1968–1998', end: "Perjanjian Good Friday, 1998", dead: "kira-kira 3,500" },
  { where: "Tanah Basque", who: 'ETA', when: '1959–2018', end: "ETA menamatkan kempen bersenjatanya pada 2011, dibubarkan pada 2018", dead: "lebih daripada 800" },
  { where: "Chechnya", who: "pemisah Chechen menentang Rusia", when: '1994–1996, 1999–2009', end: "Grozny musnah; kawalan Rusia dipulihkan", dead: "puluhan ribu" },
  { where: "Belgium", who: "Parti Flemish dan Walloon", when: "dari 1960-an", end: "sebuah negara persekutuan (1993), secara aman", dead: '—' },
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
export const GROW_MARKS = [[1957, "Rom"], [1973, "kejutan minyak"], [1979, "Thatcher"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "Britain: Laporan Beveridge", when: 1942 }, { what: "Perancis: Sécurité sociale", when: 1945 }, { what: "Britain: Perkhidmatan Kesihatan Negara (NHS)", when: 1948 },
  { what: "Jerman Barat: “ekonomi pasaran sosial”", when: 1949 }, { what: "Sweden: “rumah rakyat” (folkhemmet)", when: "dari 1932" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["Poland"], y: ymd(1989, 6, 4), what: "Poland: Solidariti memenangi kerusi bebas dengan besar-besaran" }, { c: ["Hungary"], y: ymd(1989, 10, 23), what: "Hungary mengisytiharkan republik" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "Jerman Timur: Tembok Berlin dibuka" }, { c: ["Bulgaria"], y: ymd(1989, 11, 10), what: "Bulgaria: Zhivkov digulingkan" },
  { c: ["Czechia", "Slovakia"], y: ymd(1989, 11, 17), what: "Czechoslovakia: Revolusi Baldu" }, { c: ["Romania"], y: ymd(1989, 12, 22), what: "Romania: Ceaușescu digulingkan" },
  { c: ["Lithuania"], y: ymd(1990, 3, 11), what: "Lithuania mengisytiharkan kemerdekaan" }, { c: ["Georgia"], y: ymd(1991, 4, 9), what: "Georgia mengisytiharkan kemerdekaan" },
  { c: ["Estonia"], y: ymd(1991, 8, 20), what: "selepas rampasan kuasa yang gagal: Estonia" }, { c: ["Latvia"], y: ymd(1991, 8, 21), what: "Latvia" },
  { c: ["Ukraine"], y: ymd(1991, 8, 24), what: "Ukraine mengisytiharkan kemerdekaan" }, { c: ["Belarus"], y: ymd(1991, 8, 25), what: "Belarus mengisytiharkan kemerdekaan" },
  { c: ["Moldova"], y: ymd(1991, 8, 27), what: "Moldova mengisytiharkan kemerdekaan" }, { c: ["Azerbaijan"], y: ymd(1991, 8, 30), what: "Azerbaijan mengisytiharkan kemerdekaan" },
  { c: ["Armenia"], y: ymd(1991, 9, 21), what: "Armenia mengisytiharkan kemerdekaan" }, { c: ["Kazakhstan"], y: ymd(1991, 12, 16), what: "Kazakhstan mengisytiharkan kemerdekaan" },
  { c: ["Albania"], y: ymd(1992, 3, 22), what: "Albania: parti komunis kalah dalam pilihan raya" },
];
export const FALL_PINS = [
  { name: "Gdańsk", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "Solidarity, 1980" }, { name: "Berlin", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "Tembok dibuka" },
  { name: "Prague", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "Revolusi Baldu" }, { name: "Timișoara", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "pemberontakan Romania bermula" },
  { name: "Vilnius", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "tentera Soviet membunuh 14 orang" }, { name: "Moscow", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "rampasan kuasa Ogos gagal" },
];
export const FALL_NOTES = [
  [FALL.y0, "pembaharuan Gorbachev; mogok di Poland"], [ymd(1989, 2, 6), "rundingan Meja Bulat Poland"], [ymd(1989, 9, 11), "Hungary membuka sempadannya ke Austria"],
  [ymd(1989, 10, 9), "70,000 orang berarak di Leipzig"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "Jerman disatukan semula"], [FALL.soviet, "Kesatuan Soviet dibubarkan"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("Finland", 1906), V1("Norway", 1913), V1("Denmark", 1915), V1(['Russia', "Ukraine", "Belarus"], 1917), V1(["Estonia", "Latvia", "Lithuania"], 1918),
  V1("Poland", 1918), V1('Germany', 1918), V1("Austria", 1918), V1('United Kingdom', 1928, 1918), V1("Ireland", 1922, 1918),
  V1("Belanda", 1919), V1("Sweden", 1919), V1(["Czechia", "Slovakia"], 1920), V1('Spain', 1931), V1("Turki", 1934),
  V1("Perancis", 1944), V1("Itali", 1945), V1("Belgium", 1948), V1("Greece", 1952), V1("Switzerland", 1971), V1("Portugal", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " dan lain-lain" : ''}: hak mengundi sama rata`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}: undi pertama yang terhad`])].sort((a, b) => a[0] - b[0]), y, "tiada wanita Eropah mengundi dalam pilihan raya kebangsaan");
export const WOMEN = [
  { who: "Margaret Thatcher", what: "perdana menteri United Kingdom", when: '1979–1990' },
  { who: "Mary Robinson", what: "presiden Ireland", when: '1990–1997' },
  { who: "Édith Cresson", what: "perdana menteri Perancis", when: '1991–1992' },
  { who: "Angela Merkel", what: "canselor Jerman", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "Britain", fr: "Perancis", nl: "Belanda", be: "Belgium", pt: "Portugal", it: "Itali", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("Jordan", 1946, 'uk'), I("Syria", 1946, 'fr'), I("India", 1947, 'uk'), I("Pakistan", 1947, 'uk'), I("Bangladesh", 1947, 'uk', 'neg', { note: "sebagai Pakistan Timur" }),
  I("Myanmar", 1948, 'uk'), I("Sri Lanka", 1948, 'uk'), I("Indonesia", 1949, 'nl', 'arm'), I("Libya", 1951, 'it'), I("Kemboja", 1953, 'fr'), I("Laos", 1953, 'fr'),
  I("Vietnam", 1954, 'fr', 'arm'), I("Sudan", 1956, 'uk'), I("Sudan Selatan", 1956, 'uk'), I("Maghribi", 1956, 'fr'), I("Tunisia", 1956, 'fr'), I("Ghana", 1957, 'uk'),
  I("Malaysia", 1957, 'uk'), I("Guinea", 1958, 'fr'),
  ...["Cameroon", "Togo", "Madagascar", "Benin", "Niger", "Burkina Faso", "Côte d'Ivoire", "Chad", "Rep. Afrika Tengah", "Congo", "Gabon", "Senegal", "Mali", "Mauritania"].map(c => I(c, 1960, 'fr')),
  I("Rep. Dem. Congo", 1960, 'be'), I("Somalia", 1960, 'it'), I("Somaliland", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("Sierra Leone", 1961, 'uk'), I("Tanzania", 1961, 'uk'),
  I("Algeria", 1962, 'fr', 'arm'), I("Uganda", 1962, 'uk'), I("Burundi", 1962, 'be'), I("Kenya", 1963, 'uk'), I("Malawi", 1964, 'uk'), I("Zambia", 1964, 'uk'), I("Gambia", 1965, 'uk'),
  I("Botswana", 1966, 'uk'), I("Lesotho", 1966, 'uk'), I("Guyana", 1966, 'uk'), I("Yaman", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "Yaman Selatan (Aden)" }),
  I("Guinea Khatulistiwa", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("Qatar", 1971, 'uk'), I("Emiriah Arab Bersatu", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("Angola", 1975, 'pt', 'arm'), I("Mozambique", 1975, 'pt', 'arm'), I("Suriname", 1975, 'nl'), I("Djibouti", 1977, 'fr'), I("Kep. Solomon", 1978, 'uk'),
  I("Zimbabwe", 1980, 'uk', 'arm', { note: "selepas perang Rhodesia yang dikuasai minoriti kulit putih" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "Pakistan", 'S. Sudan': "Sudan", Somaliland: "Somalia" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "empayar pada tahap terluas, pemerintahnya keletihan akibat perang"], [1947, "India dan Pakistan merdeka"], [1949, "Indonesia memenangi perangnya menentang Belanda"],
  [1954, "Perancis kalah di Dien Bien Phu; perang Algeria bermula"], [1956, "Suez: Britain dan Perancis terpaksa berundur"], [1957, "Ghana, yang pertama di Afrika sub-Sahara"],
  [1960, "“Tahun Afrika”"], [1962, "Algeria memenangi perangnya menentang Perancis"], [1967, "Britain meninggalkan Aden"], [1971, "Britain meninggalkan Teluk"],
  [1975, "Empayar Portugal berakhir: Angola, Mozambique"], [1980, "Zimbabwe"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "kira-kira 800,000", settlers: "kira-kira sejuta" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["Perancis", 'Germany', "Itali", "Belgium", "Belanda"], off: ["Luxembourg"], part: { Germany: ll => !eastG(ll) }, what: "enam negara menubuhkan Komuniti Arang Batu dan Keluli" },
  { y: 1973, c: ['United Kingdom', "Ireland", "Denmark"], what: "UK, Ireland dan Denmark menyertai" }, { y: 1981, c: ["Greece"], what: "Greece menyertai" },
  { y: 1986, c: ['Spain', "Portugal"], what: "Sepanyol dan Portugal menyertai" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "Jerman Timur menyertai melalui penyatuan semula", noCount: true },
  { y: 1995, c: ["Austria", "Finland", "Sweden"], what: "Austria, Finland dan Sweden menyertai" },
  { y: ymd(2004, 5, 1), c: ["Poland", "Czechia", "Slovakia", "Hungary", "Slovenia", "Estonia", "Latvia", "Lithuania", "Cyprus"], off: ["Malta"], what: "sepuluh negara menyertai, lapan daripadanya bekas negara komunis" },
  { y: 2007, c: ["Romania", "Bulgaria"], what: "Romania dan Bulgaria menyertai" }, { y: ymd(2013, 7, 1), c: ["Croatia"], what: "Croatia menyertai" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "Perisytiharan Schuman, 9 Mei 1950"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "Perjanjian Rom: Pasaran Bersama"], [ymd(1993, 11, 1), "Perjanjian Maastricht: Kesatuan Eropah"],
  [1995, "kawasan Schengen membuka sempadannya"], [1999, "euro, untuk bank (syiling dan wang kertas 2002)"], [BREXIT.vote, `Britain mengundi untuk keluar, ${BREXIT.leave}%`], [BREXIT.left, "Britain keluar"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "Turki ke Jerman Barat (perjanjian 1961)", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "Algeria ke Perancis", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "Maghribi ke Perancis, Belgium dan Belanda", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "Portugal ke Perancis", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "Itali selatan ke Switzerland dan Jerman Barat", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "Caribbean ke Britain (dari 1948)", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "Syria ke Jerman melalui laluan Balkan, 2015", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["Itali", 1955], ['Spain', 1960], ["Greece", 1960], ["Turki", 1961], ["Maghribi", 1963], ["Portugal", 1964], ["Tunisia", 1965], ["Yugoslavia", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "Barisan Nasional (Perancis)", founded: 1972, mark: "Jean-Marie Le Pen mara ke pusingan akhir pilihan raya presiden, 2002" },
  { party: "Parti Kebebasan (Austria)", founded: 1956, mark: "menyertai kerajaan di bawah pengaruh Jörg Haider, 2000" },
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
  [1928, 'penicillin', "Alexander Fleming menemui penisilin (dikeluarkan secara besar-besaran dari 1940-an)"], [1948, 'NHS', "Perkhidmatan Kesihatan Negara Britain: rawatan percuma untuk semua"],
  [1961, "pil perancang", "pil perancang dijual di Jerman Barat dan Britain"], [1967, "undang-undang pengguguran", "Akta Pengguguran Britain; Perancis membenarkan kontraseptif"],
  [1978, 'IVF', "Louise Brown, bayi pertama yang dikandung melalui IVF, dilahirkan di England"], [1996, "Dolly", "Dolly si biri-biri, mamalia pertama yang diklon daripada sel dewasa"],
  [2003, 'genome', "genom manusia dijujukkan"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["United Kingdom (bukan Ireland Utara)", 1967], ["Perancis (undang-undang Veil)", 1975], ["Jerman Barat", 1976], ["Itali", 1978], ["Ireland (referendum)", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "radio BBC", text: "British Broadcasting Company mula bersiaran" },
  { y: 1936, k: 'tc', short: "televisyen BBC", text: "BBC memulakan siaran televisyen tetap" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "pengkritik Perancis mengecam “Coca-kolonisasi” apabila Coca-Cola berkembang" },
  { y: 1956, k: 'tc', short: "Eurovision", text: "Pertandingan Lagu Eurovision yang pertama, disiarkan ke seluruh Eropah Barat" },
  { y: 1962, k: 'tc', short: "Telstar", text: "siaran televisyen langsung pertama merentasi Atlantik, melalui satelit" },
  { y: 1972, k: 'gr', short: "Limits to Growth", text: "laporan Kelab Rom memberi amaran tentang kehabisan sumber planet" },
  { y: 1983, k: 'gr', short: "Parti Hijau", text: "Parti Hijau Jerman Barat memasuki Bundestag (5.6%, 27 kerusi)" },
  { y: 1989, k: 'tc', short: "Web", text: "Tim Berners-Lee mencadangkan World Wide Web di CERN" },
  { y: 1990, k: 'us', short: "McDonald’s Moscow", text: "McDonald’s dibuka di Moscow" },
  { y: 1991, k: 'tc', short: 'GSM', text: "panggilan telefon mudah alih GSM pertama, di Finland" },
  { y: 1992, k: 'us', short: "Euro Disney", text: "Euro Disney dibuka di luar Paris" },
  { y: 1995, k: 'tc', short: 'WTO', text: "Pertubuhan Perdagangan Dunia menggantikan GATT" },
  { y: 1997, k: 'gr', short: "Kyoto", text: "Protokol Kyoto mengenai gas rumah hijau" },
  { y: 1999, k: 'gr', short: "Millau", text: "petani Perancis merobohkan sebuah McDonald’s di Millau" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "telefon pintar: internet dalam setiap poket" },
  { y: 2015, k: 'gr', short: "Paris", text: "perjanjian iklim Paris" },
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
  { k: "seni visual", items: "Kubisme (Picasso, Braque, dari 1907), Futurisme (1909), Dada (Zurich, 1916), Surrealisme (1924), Ekspresionisme Abstrak, Seni Pop" },
  { k: 'architecture', items: "Bauhaus (Weimar, 1919), modenisme (Le Corbusier), pascamodenisme" },
  { k: 'music', items: "Rite of Spring karya Stravinsky (Paris, 1913), kaedah dua belas nada Schoenberg, Richard Strauss" },
  { k: 'writers', items: "Kafka, Joyce (Ulysses, 1922), Woolf, Remarque (All Quiet on the Western Front, 1929), Sartre" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "Revolusi", text: "Bolshevik merampas kuasa di Rusia" },
  { y: 1945, k: 'cw', short: "Yalta", text: "Yalta; Eropah dibahagikan di tempat tentera bertemu" },
  { y: 1948, k: 'eu', short: "Marshall", text: "Pelan Marshall bermula" },
  { y: 1949, k: 'cw', short: 'NATO', text: "NATO; dua negara Jerman" },
  { y: 1949, k: 'so', short: "Second Sex", text: "The Second Sex oleh Beauvoir" },
  { y: 1956, k: 'cw', short: "Hungary", text: "pemberontakan Hungary dihancurkan" },
  { y: 1957, k: 'eu', short: "Rom", text: "Perjanjian Rom" },
  { y: 1961, k: 'cw', short: "Dinding", text: "Tembok Berlin" },
  { y: 1962, k: 'so', short: "Vatican II", text: "Majlis Vatican Kedua dibuka" },
  { y: 1962, k: 'eu', short: "Algeria", text: "Algeria merdeka" },
  { y: 1968, k: 'so', short: '1968', text: "Mei 1968 di Paris; Musim Bunga Prague" },
  { y: 1973, k: 'eu', short: "kejutan minyak", text: "kejutan minyak menamatkan ledakan ekonomi" },
  { y: 1979, k: 'so', short: "Thatcher", text: "Thatcher, perdana menteri wanita pertama Britain" },
  { y: 1989, k: 'cw', short: '1989', text: "pemerintahan komunis berakhir di Eropah Timur" },
  { y: 1991, k: 'cw', short: "USSR berakhir", text: "Kesatuan Soviet dibubarkan; perang Yugoslavia" },
  { y: 1993, k: 'eu', short: "Maastricht", text: "Kesatuan Eropah" },
  { y: 2004, k: 'eu', short: "Pengembangan", text: "sepuluh ahli baharu, lapan daripadanya bekas negara komunis" },
  { y: 2015, k: 'so', short: "Suaka", text: "lebih sejuta pemohon suaka" },
  { y: 2020, k: 'eu', short: "Brexit", text: "Britain keluar dari EU" },
  { y: 2022, k: 'cw', short: "Ukraine", text: "Rusia menyerang Ukraine" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "Perang Dunia I" }, { a: 1939, b: 1945, k: 'ink', name: "Perang Dunia II" },
  { a: 1947, b: 1991, k: 'cw', name: "Perang Dingin" }, { a: 1950, b: 1973, k: 'so', name: "ledakan ekonomi" }, { a: 1993, b: 2025, k: 'eu', name: "Kesatuan Eropah" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
