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
const MON = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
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
export const SOVIET = ['Russia', "Ukraine", "Belarus", "Estonia", "Latvia", "Litva", "Moldova", "Georgia", "Armenia", "Azerbaijan", "Kazakhstan"];
export const YUGO = ["Slovenia", "Croatia", 'Bosnia and Herz.', "Serbia", "Montenegro", "Kosovo", "Macedonia"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "Liên Xô" }, { y: 1945, side: 'n', c: ["Thụy Điển", "Thụy Sĩ", "Ireland", 'Spain'], why: "trung lập trong chiến tranh: Thụy Điển, Thụy Sĩ, Ireland, Tây Ban Nha của Franco" },
  { y: 1945, side: 'e', c: YUGO, why: "Nam Tư cộng sản của Tito" }, { y: 1946, side: 'e', c: ["Albania", "Bulgaria"], why: "Albania và Bulgaria: chế độ cộng sản" },
  { y: 1947, side: 'e', c: ["Ba Lan", "Romania"], why: "Ba Lan và Romania: chế độ cộng sản" }, { y: 1948, side: 'e', c: ["Séc", "Slovakia"], why: "Tiệp Khắc: cuộc đảo chính cộng sản, tháng 2 năm 1948" },
  { y: 1948, side: 'n', c: YUGO, why: "Tito đoạn tuyệt với Stalin (tháng 6 năm 1948)" }, { y: 1948, side: 'n', c: ["Phần Lan"], why: "Hiệp ước của Phần Lan với Moskva: trung lập, không cộng sản" },
  { y: 1949, side: 'e', c: ["Hungary"], why: "Hungary: Cộng hòa Nhân dân" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Đông Đức, tháng 10 năm 1949" },
  { y: 1949, side: 'w', c: ['United Kingdom', "Pháp", "Bỉ", "Hà Lan", "Đan Mạch", "Na Uy", "Ý", "Bồ Đào Nha"], why: "NATO được thành lập, tháng 4 năm 1949" },
  { y: 1952, side: 'w', c: ["Hy Lạp", "Thổ Nhĩ Kỳ"], why: "Hy Lạp và Thổ Nhĩ Kỳ gia nhập NATO" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "Tây Đức gia nhập NATO; Khối Warszawa đáp lại" },
  { y: 1955, side: 'n', c: ["Áo"], why: "Áo: chấm dứt chiếm đóng, trung lập" }, { y: 1982, side: 'w', c: ['Spain'], why: "Tây Ban Nha, một lần nữa là nền dân chủ, gia nhập NATO" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "liên minh thời chiến tan vỡ");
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
  { s: 'r', name: "từ Sicilia đến Roma", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "Ý") && t.lat < 41.9 },
  { s: 'r', name: "miền bắc nước Ý", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "Ý") },
  { s: 'r', name: "Pháp", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "Pháp") },
  { s: 'r', name: "Bỉ", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "Bỉ") },
  { s: 'r', name: "Hà Lan", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "Hà Lan") },
  { s: 'b', name: "miền đông nước Đức", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "miền tây nước Đức", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "miền tây nước Áo", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "Áo") && t.lon < 14.3 },
  { s: 'b', name: "miền đông nước Áo (Wien)", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "Áo") },
  { s: 'r', name: "miền tây Bohemia (Plzeň)", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "Séc") && t.lon < 13.5 },
  { s: 'b', name: "Bohemia và Moravia (Praha)", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "Séc") },
  { s: 'r', name: "Đan Mạch", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "Đan Mạch") },
  { s: 'r', name: "Na Uy (quân Đức đầu hàng)", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "Na Uy") },
  { s: 'r', name: "Hy Lạp", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "Hy Lạp") },
  { s: 'b', name: "Ukraine", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "Ukraine") },
  { s: 'b', name: "Belarus (Chiến dịch Bagration)", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "Belarus") },
  { s: 'b', name: "Moldova", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "Moldova") },
  { s: 'b', name: "Estonia", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "Estonia") },
  { s: 'b', name: "Latvia", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "Latvia") },
  { s: 'b', name: "Litva", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "Litva") },
  { s: 'b', name: "Ba Lan", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "Ba Lan") },
  { s: 'b', name: "Romania", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "Romania") },
  { s: 'b', name: "Bulgaria", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "Bulgaria") },
  { s: 'b', name: "Hungary (Budapest, tháng 2 năm 1945)", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "Hungary") },
  { s: 'b', name: "Slovakia", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "Slovakia") },
  { s: 'd', name: "Nam Tư (quân du kích của Tito, cùng Hồng quân ở Beograd)", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "Albania (quân du kích của nước này)", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "Albania") },
];
export const WAR_NOTES = [
  [WAR.y0, "Hồng quân đã thắng ở Stalingrad và Kursk"], [ymd(1943, 7, 10), "quân Đồng minh đổ bộ Sicilia"], [ymd(1944, 6, 4), "Roma bị chiếm"],
  [ymd(1944, 6, 6), "Ngày D: cuộc đổ bộ lên Normandie"], [ymd(1944, 6, 22), "Chiến dịch Bagration đập tan Cụm tập đoàn quân Trung tâm của Đức"], [ymd(1944, 8, 25), "Paris được giải phóng"],
  [ymd(1944, 8, 23), "Romania đổi phe"], [ymd(1944, 10, 20), "Beograd bị chiếm"], [ymd(1945, 1, 17), "Hồng quân chiếm Warszawa"],
  [ymd(1945, 2, 4), "Yalta: Roosevelt, Churchill và Stalin gặp nhau"], [ymd(1945, 4, 13), "Wien thất thủ trước Hồng quân"], [ymd(1945, 4, 25), "các đạo quân gặp nhau ở Torgau trên sông Elbe"],
  [ymd(1945, 5, 2), "Berlin đầu hàng"], [ymd(1945, 5, 8), "Đức đầu hàng: Ngày chiến thắng ở châu Âu (VE Day)"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("Pháp", 1085, 691, 520), A("Tây Đức", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("Ý", 594, 405, 205, { note: "cùng với Trieste" }), A("Hà Lan", 471, 302, 355), A("Bỉ", 195, 222, 360, { note: "cùng với Luxembourg" }),
  A("Áo", 232, 166, 70), A("Đan Mạch", 103, 87, 195), A("Hy Lạp", 175, 156, 45), A("Na Uy", 82, 90, 200), A("Thụy Điển", 39, 48, 260),
  A("Thổ Nhĩ Kỳ", 28, 59, 50), A("Ireland", 88, 45, 0), A("Bồ Đào Nha", 0, 0, 70), A("Iceland", 6, 22, 15, { off: true }),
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
export const REFUSED = ["Ba Lan", "Séc", "Slovakia", "Hungary", "Romania", "Bulgaria", "Albania", "Phần Lan", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan", "Mông Cổ"], why: "Liên Xô và Mông Cổ" },
  { y: 1947, side: 'e', c: ["Ba Lan", "Romania", "Bulgaria", "Albania"], why: "chế độ cộng sản ở Đông Âu" }, { y: 1948, side: 'e', c: ["Séc", "Slovakia", "Triều Tiên"], why: "Tiệp Khắc; Triều Tiên (miền Bắc)" },
  { y: 1949, side: 'e', c: ["Hungary", 'China'], why: "nước Cộng hòa Nhân dân Trung Hoa" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "Đông Đức" },
  { y: 1949, side: 'w', c: ['USA', "Canada", 'United Kingdom', "Pháp", "Bỉ", "Hà Lan", "Đan Mạch", "Na Uy", "Iceland", "Ý", "Bồ Đào Nha"], why: "NATO, tháng 4 năm 1949" },
  { y: 1951, side: 'w', c: ["Úc", "New Zealand", "Nhật Bản", "Philippines"], why: "ANZUS và hiệp ước Mỹ–Nhật, 1951" }, { y: 1952, side: 'w', c: ["Hy Lạp", "Thổ Nhĩ Kỳ"], why: "Hy Lạp và Thổ Nhĩ Kỳ gia nhập NATO" },
  { y: 1953, side: 'w', c: ["Hàn Quốc"], why: "hiệp định đình chiến Triều Tiên; một hiệp ước của Mỹ với miền Nam" }, { y: 1954, side: 'e', c: ["Việt Nam"], part: ([, la]) => la >= 17, why: "Bắc Việt Nam (Geneva, 1954)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "Tây Đức trong NATO; Khối Warszawa" },
  { y: 1961, side: 'n', c: ["Ấn Độ", "Indonesia", "Ai Cập", "Ghana", "Serbia", "Croatia", 'Bosnia and Herz.', "Montenegro", "Afghanistan", "Myanmar", "Sri Lanka", "Ethiopia", "Algeria", "Morocco", "Tunisia", "Mali", "Guinea", "Sudan", "Ả Rập Xê Út", "Iraq", "Yemen", "Somalia", "Nepal", "Campuchia", "CHDC Congo"], why: "Phong trào Không liên kết, Beograd 1961" },
  { y: 1961, side: 'e', c: ["Cuba"], why: "Castro tuyên bố Cuba theo chủ nghĩa xã hội" }, { y: 1975, side: 'e', c: ["Việt Nam", "Lào", "Angola", "Mozambique"], why: "chiến thắng của cộng sản ở Đông Dương; Angola, Mozambique" },
  { y: 1978, side: 'e', c: ["Afghanistan"], why: "Afghanistan: cuộc đảo chính cộng sản; Liên Xô xâm lược, tháng 12 năm 1979" }, { y: 1982, side: 'w', c: ['Spain'], why: "Tây Ban Nha gia nhập NATO" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "các đồng minh thời chiến trở mặt với nhau");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "Phong tỏa Berlin", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "Chiến tranh Triều Tiên", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "Suez và Hungary", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "khủng hoảng tên lửa Cuba", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "Chiến tranh Việt Nam", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "Chiến tranh Yom Kippur", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "Nội chiến Angola", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "Chiến tranh của Liên Xô ở Afghanistan", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "hai nhà nước Đức: mỗi tuần hàng nghìn người sang phía Tây"], [ymd(1953, 6, 17), "cuộc nổi dậy ở Đông Đức bị đàn áp"], [ymd(1958, 11, 10), "Khrushchev đòi phương Tây rời khỏi Berlin"],
  [WALL.up, "ngày 13 tháng 8 năm 1961: dây thép gai, rồi bê tông, bao quanh Tây Berlin"], [ymd(1961, 10, 27), "xe tăng Mỹ và Liên Xô đối mặt nhau tại Checkpoint Charlie"], [WALL.kennedy, "Kennedy ở Tây Berlin: “Ich bin ein Berliner”"],
  [ymd(1972, 12, 21), "hai nước Đức công nhận lẫn nhau (Hiệp ước Cơ bản)"], [WALL.reagan, "Reagan tại Cổng Brandenburg"], [ymd(1989, 9, 11), "Hungary mở biên giới với Áo"],
  [WALL.open, "9 tháng 11 năm 1989: Bức tường mở cửa"], [WALL.unity, "Nước Đức thống nhất"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "Đông Đức", when: "tháng 6 năm 1953", what: "bãi công và một cuộc nổi dậy về định mức lao động", end: "bị xe tăng Liên Xô đàn áp" },
  { where: "Ba Lan (Poznań)", when: "tháng 6–tháng 10 năm 1956", what: "một cuộc nổi dậy của công nhân; Gomułka trở lại", end: "cải cách trong nội bộ khối" },
  { where: "Hungary", when: "tháng 10–tháng 11 năm 1956", what: "Imre Nagy rút khỏi Khối Warszawa", end: "Liên Xô xâm lược; Nagy bị xử tử năm 1958" },
  { where: "Tiệp Khắc", when: "tháng 1–tháng 8 năm 1968", what: "“chủ nghĩa xã hội mang bộ mặt con người” của Dubček", end: "Khối Warszawa xâm lược, ngày 20–21 tháng 8" },
  { where: "Ba Lan", when: '1980–1981', what: "Công đoàn Đoàn kết, một công đoàn tự do", end: "thiết quân luật, tháng 12 năm 1981" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "Slovenia", y: ymd(1991, 6, 25), how: "một cuộc chiến mười ngày" }, { c: "Croatia", y: ymd(1991, 6, 25), how: "chiến tranh với phiến quân người Serbia và quân đội Nam Tư, đến năm 1995" },
  { c: "Macedonia", y: ymd(1991, 9, 8), how: "một cuộc bỏ phiếu hòa bình" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "chiến tranh, 1992–1995" },
  { c: "Montenegro", y: ymd(2006, 6, 3), how: "một cuộc trưng cầu dân ý" }, { c: "Kosovo", y: ymd(2008, 2, 17), how: "sau chiến tranh (1998–1999) và sự cai quản của Liên Hợp Quốc", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "Vukovar", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "thất thủ sau cuộc vây hãm kéo dài 87 ngày" },
  { name: "Sarajevo", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "bị vây hãm từ tháng 4 năm 1992 đến tháng 2 năm 1996" },
  { name: "Srebrenica", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "khoảng 8,000 đàn ông và bé trai người Bosniak bị giết" },
  { name: "Belgrade", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "NATO ném bom Nam Tư, tháng 3–tháng 6 năm 1999" },
  { name: "Pristina", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "NATO và Liên Hợp Quốc tiếp quản Kosovo" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "Liên đoàn Cộng sản tan rã; bầu cử tự do ở các nước cộng hòa"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "Bosnia và Herzegovina" : e.c} tuyên bố độc lập`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "Hiệp định Dayton chấm dứt chiến tranh Bosnia"], [ymd(2001, 4, 1), "Milošević bị bắt; bị đưa đến The Hague"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "Bắc Ireland", who: "IRA và các lực lượng bán quân sự trung thành với Anh", when: '1968–1998', end: "Hiệp định Thứ Sáu Tuần Thánh, 1998", dead: "khoảng 3,500" },
  { where: "Xứ Basque", who: 'ETA', when: '1959–2018', end: "ETA chấm dứt chiến dịch vũ trang năm 2011, giải thể năm 2018", dead: "hơn 800" },
  { where: "Chechnya", who: "phe ly khai Chechnya chống lại Nga", when: '1994–1996, 1999–2009', end: "Grozny bị phá hủy; Nga khôi phục quyền kiểm soát", dead: "hàng chục nghìn" },
  { where: "Bỉ", who: "các đảng của người Flemish và người Walloon", when: "từ thập niên 1960", end: "một nhà nước liên bang (1993), một cách hòa bình", dead: '—' },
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
export const GROW_MARKS = [[1957, "Roma"], [1973, "cú sốc dầu mỏ"], [1979, "Thatcher"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "Anh: Báo cáo Beveridge", when: 1942 }, { what: "Pháp: Sécurité sociale (An sinh xã hội)", when: 1945 }, { what: "Anh: Dịch vụ Y tế Quốc gia (NHS)", when: 1948 },
  { what: "Tây Đức: “nền kinh tế thị trường xã hội”", when: 1949 }, { what: "Thụy Điển: “ngôi nhà của nhân dân” (folkhemmet)", when: "từ 1932" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["Ba Lan"], y: ymd(1989, 6, 4), what: "Ba Lan: Công đoàn Đoàn kết thắng áp đảo các ghế được bầu tự do" }, { c: ["Hungary"], y: ymd(1989, 10, 23), what: "Hungary tuyên bố thành lập nước cộng hòa" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "Đông Đức: Bức tường Berlin mở cửa" }, { c: ["Bulgaria"], y: ymd(1989, 11, 10), what: "Bulgaria: Zhivkov bị lật đổ" },
  { c: ["Séc", "Slovakia"], y: ymd(1989, 11, 17), what: "Tiệp Khắc: Cách mạng Nhung" }, { c: ["Romania"], y: ymd(1989, 12, 22), what: "Romania: Ceaușescu bị lật đổ" },
  { c: ["Litva"], y: ymd(1990, 3, 11), what: "Lithuania tuyên bố độc lập" }, { c: ["Georgia"], y: ymd(1991, 4, 9), what: "Gruzia tuyên bố độc lập" },
  { c: ["Estonia"], y: ymd(1991, 8, 20), what: "sau cuộc đảo chính thất bại: Estonia" }, { c: ["Latvia"], y: ymd(1991, 8, 21), what: "Latvia" },
  { c: ["Ukraine"], y: ymd(1991, 8, 24), what: "Ukraine tuyên bố độc lập" }, { c: ["Belarus"], y: ymd(1991, 8, 25), what: "Belarus tuyên bố độc lập" },
  { c: ["Moldova"], y: ymd(1991, 8, 27), what: "Moldova tuyên bố độc lập" }, { c: ["Azerbaijan"], y: ymd(1991, 8, 30), what: "Azerbaijan tuyên bố độc lập" },
  { c: ["Armenia"], y: ymd(1991, 9, 21), what: "Armenia tuyên bố độc lập" }, { c: ["Kazakhstan"], y: ymd(1991, 12, 16), what: "Kazakhstan tuyên bố độc lập" },
  { c: ["Albania"], y: ymd(1992, 3, 22), what: "Albania: những người cộng sản thua trong cuộc bầu cử" },
];
export const FALL_PINS = [
  { name: "Gdańsk", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "Công đoàn Đoàn kết, 1980" }, { name: "Berlin", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "Bức tường mở" },
  { name: "Praha", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "Cách mạng Nhung" }, { name: "Timișoara", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "cuộc nổi dậy ở Romania bắt đầu" },
  { name: "Vilnius", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "quân Liên Xô giết 14 người" }, { name: "Moscow", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "cuộc đảo chính tháng 8 thất bại" },
];
export const FALL_NOTES = [
  [FALL.y0, "các cải cách của Gorbachev; bãi công ở Ba Lan"], [ymd(1989, 2, 6), "các cuộc đàm phán Bàn tròn ở Ba Lan"], [ymd(1989, 9, 11), "Hungary mở biên giới với Áo"],
  [ymd(1989, 10, 9), "70,000 người tuần hành ở Leipzig"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "Nước Đức thống nhất"], [FALL.soviet, "Liên Xô bị giải thể"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("Phần Lan", 1906), V1("Na Uy", 1913), V1("Đan Mạch", 1915), V1(['Russia', "Ukraine", "Belarus"], 1917), V1(["Estonia", "Latvia", "Litva"], 1918),
  V1("Ba Lan", 1918), V1('Germany', 1918), V1("Áo", 1918), V1('United Kingdom', 1928, 1918), V1("Ireland", 1922, 1918),
  V1("Hà Lan", 1919), V1("Thụy Điển", 1919), V1(["Séc", "Slovakia"], 1920), V1('Spain', 1931), V1("Thổ Nhĩ Kỳ", 1934),
  V1("Pháp", 1944), V1("Ý", 1945), V1("Bỉ", 1948), V1("Hy Lạp", 1952), V1("Thụy Sĩ", 1971), V1("Bồ Đào Nha", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " và các nước khác" : ''}: quyền bầu cử bình đẳng`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}: cuộc bỏ phiếu đầu tiên, có giới hạn`])].sort((a, b) => a[0] - b[0]), y, "không có phụ nữ châu Âu nào bỏ phiếu trong các cuộc bầu cử quốc gia");
export const WOMEN = [
  { who: "Margaret Thatcher", what: "thủ tướng Vương quốc Anh", when: '1979–1990' },
  { who: "Mary Robinson", what: "tổng thống Ireland", when: '1990–1997' },
  { who: "Édith Cresson", what: "thủ tướng Pháp", when: '1991–1992' },
  { who: "Angela Merkel", what: "thủ tướng Đức", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "Anh", fr: "Pháp", nl: "Hà Lan", be: "Bỉ", pt: "Bồ Đào Nha", it: "Ý", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("Jordan", 1946, 'uk'), I("Syria", 1946, 'fr'), I("Ấn Độ", 1947, 'uk'), I("Pakistan", 1947, 'uk'), I("Bangladesh", 1947, 'uk', 'neg', { note: "với tên Đông Pakistan" }),
  I("Myanmar", 1948, 'uk'), I("Sri Lanka", 1948, 'uk'), I("Indonesia", 1949, 'nl', 'arm'), I("Libya", 1951, 'it'), I("Campuchia", 1953, 'fr'), I("Lào", 1953, 'fr'),
  I("Việt Nam", 1954, 'fr', 'arm'), I("Sudan", 1956, 'uk'), I("Nam Sudan", 1956, 'uk'), I("Morocco", 1956, 'fr'), I("Tunisia", 1956, 'fr'), I("Ghana", 1957, 'uk'),
  I("Malaysia", 1957, 'uk'), I("Guinea", 1958, 'fr'),
  ...["Cameroon", "Togo", "Madagascar", "Benin", "Niger", "Burkina Faso", "Côte d'Ivoire", "Chad", "Cộng hòa Trung Phi", "Congo", "Gabon", "Senegal", "Mali", "Mauritania"].map(c => I(c, 1960, 'fr')),
  I("CHDC Congo", 1960, 'be'), I("Somalia", 1960, 'it'), I("Somaliland", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("Sierra Leone", 1961, 'uk'), I("Tanzania", 1961, 'uk'),
  I("Algeria", 1962, 'fr', 'arm'), I("Uganda", 1962, 'uk'), I("Burundi", 1962, 'be'), I("Kenya", 1963, 'uk'), I("Malawi", 1964, 'uk'), I("Zambia", 1964, 'uk'), I("Gambia", 1965, 'uk'),
  I("Botswana", 1966, 'uk'), I("Lesotho", 1966, 'uk'), I("Guyana", 1966, 'uk'), I("Yemen", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "Nam Yemen (Aden)" }),
  I("Guinea Xích đạo", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("Qatar", 1971, 'uk'), I("Các Tiểu vương quốc Ả Rập Thống nhất", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("Angola", 1975, 'pt', 'arm'), I("Mozambique", 1975, 'pt', 'arm'), I("Suriname", 1975, 'nl'), I("Djibouti", 1977, 'fr'), I("Quần đảo Solomon", 1978, 'uk'),
  I("Zimbabwe", 1980, 'uk', 'arm', { note: "sau cuộc chiến của Rhodesia do thiểu số da trắng cai trị" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "Pakistan", 'S. Sudan': "Sudan", Somaliland: "Somalia" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "các đế quốc ở mức rộng lớn nhất, giới cầm quyền kiệt quệ vì chiến tranh"], [1947, "Ấn Độ và Pakistan độc lập"], [1949, "Indonesia thắng trong cuộc chiến chống người Hà Lan"],
  [1954, "Pháp thất bại ở Điện Biên Phủ; chiến tranh Algérie bắt đầu"], [1956, "Suez: Anh và Pháp buộc phải rút lui"], [1957, "Ghana, nước đầu tiên ở châu Phi hạ Sahara"],
  [1960, "“Năm châu Phi”"], [1962, "Algeria thắng cuộc chiến chống Pháp"], [1967, "Anh rời Aden"], [1971, "Anh rút khỏi vùng Vịnh"],
  [1975, "Đế quốc Bồ Đào Nha chấm dứt: Angola, Mozambique"], [1980, "Zimbabwe"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "khoảng 800,000", settlers: "khoảng một triệu" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["Pháp", 'Germany', "Ý", "Bỉ", "Hà Lan"], off: ["Luxembourg"], part: { Germany: ll => !eastG(ll) }, what: "sáu nước lập Cộng đồng Than và Thép" },
  { y: 1973, c: ['United Kingdom', "Ireland", "Đan Mạch"], what: "Anh, Ireland và Đan Mạch gia nhập" }, { y: 1981, c: ["Hy Lạp"], what: "Hy Lạp gia nhập" },
  { y: 1986, c: ['Spain', "Bồ Đào Nha"], what: "Tây Ban Nha và Bồ Đào Nha gia nhập" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "Đông Đức gia nhập qua thống nhất nước Đức", noCount: true },
  { y: 1995, c: ["Áo", "Phần Lan", "Thụy Điển"], what: "Áo, Phần Lan và Thụy Điển gia nhập" },
  { y: ymd(2004, 5, 1), c: ["Ba Lan", "Séc", "Slovakia", "Hungary", "Slovenia", "Estonia", "Latvia", "Litva", "Síp"], off: ["Malta"], what: "mười nước gia nhập, tám nước trong số đó từng theo chế độ cộng sản" },
  { y: 2007, c: ["Romania", "Bulgaria"], what: "Romania và Bulgaria gia nhập" }, { y: ymd(2013, 7, 1), c: ["Croatia"], what: "Croatia gia nhập" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "Tuyên bố Schuman, ngày 9 tháng 5 năm 1950"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "Hiệp ước Roma: Thị trường chung"], [ymd(1993, 11, 1), "Hiệp ước Maastricht: Liên minh châu Âu"],
  [1995, "khu vực Schengen mở cửa biên giới"], [1999, "đồng euro, dùng cho các ngân hàng (tiền xu và tiền giấy năm 2002)"], [BREXIT.vote, `Anh bỏ phiếu rời đi, ${BREXIT.leave}%`], [BREXIT.left, "Anh rời đi"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "Thổ Nhĩ Kỳ sang Tây Đức (thỏa thuận năm 1961)", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "Algérie sang Pháp", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "Maroc sang Pháp, Bỉ và Hà Lan", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "Bồ Đào Nha sang Pháp", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "miền nam nước Ý sang Thụy Sĩ và Tây Đức", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "vùng Caribe sang Anh (từ 1948)", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "Syria sang Đức theo tuyến đường Balkan, 2015", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["Ý", 1955], ['Spain', 1960], ["Hy Lạp", 1960], ["Thổ Nhĩ Kỳ", 1961], ["Morocco", 1963], ["Bồ Đào Nha", 1964], ["Tunisia", 1965], ["Nam Tư", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "Mặt trận Quốc gia (Pháp)", founded: 1972, mark: "Jean-Marie Le Pen vào vòng bầu cử tổng thống cuối cùng, 2002" },
  { party: "Đảng Tự do (Áo)", founded: 1956, mark: "tham gia chính phủ dưới ảnh hưởng của Jörg Haider, 2000" },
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
  [1928, 'penicillin', "Alexander Fleming tìm ra penicillin (được sản xuất hàng loạt từ thập niên 1940)"], [1948, 'NHS', "Dịch vụ Y tế Quốc gia của Anh: chăm sóc miễn phí cho mọi người"],
  [1961, "thuốc tránh thai", "thuốc tránh thai được bán ở Tây Đức và Anh"], [1967, "luật phá thai", "Đạo luật Phá thai của Anh; Pháp cho phép tránh thai"],
  [1978, 'IVF', "Louise Brown, em bé đầu tiên thụ thai bằng IVF, chào đời ở Anh"], [1996, "Dolly", "cừu Dolly, động vật có vú đầu tiên được nhân bản từ một tế bào trưởng thành"],
  [2003, 'genome', "giải mã xong bộ gen người"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["Vương quốc Anh (không gồm Bắc Ireland)", 1967], ["Pháp (luật Veil)", 1975], ["Tây Đức", 1976], ["Ý", 1978], ["Ireland (trưng cầu dân ý)", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "đài phát thanh BBC", text: "Công ty Phát thanh Anh (British Broadcasting Company) bắt đầu phát sóng" },
  { y: 1936, k: 'tc', short: "truyền hình BBC", text: "BBC bắt đầu phát truyền hình thường xuyên" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "giới phê bình Pháp công kích “Coca-thuộc địa hóa” khi Coca-Cola mở rộng" },
  { y: 1956, k: 'tc', short: "Eurovision", text: "Cuộc thi Ca khúc Eurovision đầu tiên, được phát sóng khắp Tây Âu" },
  { y: 1962, k: 'tc', short: "Telstar", text: "chương trình truyền hình trực tiếp đầu tiên qua Đại Tây Dương, bằng vệ tinh" },
  { y: 1972, k: 'gr', short: "Giới hạn của sự tăng trưởng", text: "báo cáo của Câu lạc bộ Roma cảnh báo về việc cạn kiệt hành tinh" },
  { y: 1983, k: 'gr', short: "Đảng Xanh", text: "Đảng Xanh của Tây Đức vào Quốc hội Liên bang (Bundestag) (5.6%, 27 ghế)" },
  { y: 1989, k: 'tc', short: "Web", text: "Tim Berners-Lee đề xuất World Wide Web tại CERN" },
  { y: 1990, k: 'us', short: "McDonald’s ở Moskva", text: "McDonald’s mở cửa ở Moskva" },
  { y: 1991, k: 'tc', short: 'GSM', text: "cuộc gọi di động GSM đầu tiên, ở Phần Lan" },
  { y: 1992, k: 'us', short: "Euro Disney", text: "Euro Disney khai trương bên ngoài Paris" },
  { y: 1995, k: 'tc', short: 'WTO', text: "Tổ chức Thương mại Thế giới thay thế GATT" },
  { y: 1997, k: 'gr', short: "Kyoto", text: "Nghị định thư Kyoto về khí nhà kính" },
  { y: 1999, k: 'gr', short: "Millau", text: "nông dân Pháp phá dỡ một cửa hàng McDonald’s ở Millau" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "điện thoại thông minh: internet trong từng chiếc túi" },
  { y: 2015, k: 'gr', short: "Paris", text: "Hiệp định khí hậu Paris" },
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
  { k: "nghệ thuật thị giác", items: "Chủ nghĩa lập thể (Picasso, Braque, từ 1907), Chủ nghĩa vị lai (1909), Dada (Zürich, 1916), Chủ nghĩa siêu thực (1924), Chủ nghĩa biểu hiện trừu tượng, Pop Art" },
  { k: 'architecture', items: "Bauhaus (Weimar, 1919), chủ nghĩa hiện đại (Le Corbusier), chủ nghĩa hậu hiện đại" },
  { k: 'music', items: "vở Lễ Xuân (The Rite of Spring) của Stravinsky (Paris, 1913), phương pháp mười hai âm của Schoenberg, Richard Strauss" },
  { k: 'writers', items: "Kafka, Joyce (Ulysses, 1922), Woolf, Remarque (Phía Tây không có gì lạ, 1929), Sartre" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "Cách mạng", text: "những người Bolshevik nắm quyền ở Nga" },
  { y: 1945, k: 'cw', short: "Yalta", text: "Yalta; châu Âu bị chia cắt tại nơi các đạo quân gặp nhau" },
  { y: 1948, k: 'eu', short: "Marshall", text: "Kế hoạch Marshall bắt đầu" },
  { y: 1949, k: 'cw', short: 'NATO', text: "NATO; hai nhà nước Đức" },
  { y: 1949, k: 'so', short: "Giới tính thứ hai", text: "cuốn Giới tính thứ hai của Beauvoir" },
  { y: 1956, k: 'cw', short: "Hungary", text: "cuộc nổi dậy Hungary bị đàn áp" },
  { y: 1957, k: 'eu', short: "Roma", text: "Hiệp ước Roma" },
  { y: 1961, k: 'cw', short: "Tường", text: "Bức tường Berlin" },
  { y: 1962, k: 'so', short: "Công đồng Vatican II", text: "Công đồng Vatican II khai mạc" },
  { y: 1962, k: 'eu', short: "Algeria", text: "Algeria độc lập" },
  { y: 1968, k: 'so', short: '1968', text: "Tháng 5 năm 1968 ở Paris; Mùa xuân Praha" },
  { y: 1973, k: 'eu', short: "cú sốc dầu mỏ", text: "cú sốc dầu mỏ chấm dứt thời kỳ bùng nổ" },
  { y: 1979, k: 'so', short: "Thatcher", text: "Thatcher, nữ thủ tướng đầu tiên của Anh" },
  { y: 1989, k: 'cw', short: '1989', text: "chế độ cộng sản chấm dứt ở Đông Âu" },
  { y: 1991, k: 'cw', short: "Liên Xô chấm dứt", text: "Liên Xô giải thể; các cuộc chiến ở Nam Tư" },
  { y: 1993, k: 'eu', short: "Maastricht", text: "Liên minh châu Âu" },
  { y: 2004, k: 'eu', short: "Mở rộng", text: "mười thành viên mới, tám nước từng theo chế độ cộng sản" },
  { y: 2015, k: 'so', short: "Tị nạn", text: "hơn một triệu người xin tị nạn" },
  { y: 2020, k: 'eu', short: "Brexit", text: "Anh rời EU" },
  { y: 2022, k: 'cw', short: "Ukraine", text: "Nga xâm lược Ukraine" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "Chiến tranh thế giới thứ nhất" }, { a: 1939, b: 1945, k: 'ink', name: "Chiến tranh thế giới thứ hai" },
  { a: 1947, b: 1991, k: 'cw', name: "Chiến tranh Lạnh" }, { a: 1950, b: 1973, k: 'so', name: "thời kỳ bùng nổ" }, { a: 1993, b: 2025, k: 'eu', name: "Liên minh châu Âu" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
