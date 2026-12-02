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
const MON = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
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
export const RULER = { uk: "Anh", fr: "Pháp", nl: "Hà Lan", pt: "Bồ Đào Nha", be: "Bỉ", it: "Ý (cựu thuộc địa)", es: "Tây Ban Nha", us: "Hoa Kỳ", jp: "Nhật Bản (đến 1945)", au: "Úc", za: "Nam Phi" };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, state: o.state || c, ...o });
export const INDEP = [
  I("Philippines", 1946, 'us'), I("Jordan", 1946, 'uk'), I("Syria", 1946, 'fr'), I("Lebanon", 1943, 'fr'),
  I('India', 1947, 'uk'), I('Pakistan', 1947, 'uk'), I('Bangladesh', 1947, 'uk', 'neg', { state: 'Pakistan', note: "là Đông Pakistan; Bangladesh từ 1971" }),
  I('Myanmar', 1948, 'uk'), I('Sri Lanka', 1948, 'uk'), I("Israel", 1948, 'uk'), I('North Korea', 1948, 'jp'), I('South Korea', 1948, 'jp'),
  I("Indonesia", 1949, 'nl', 'arm'), I("Libya", 1951, 'it'), I('Cambodia', 1953, 'fr'), I('Laos', 1953, 'fr'), I('Vietnam', 1954, 'fr', 'arm'),
  I("Sudan", 1956, 'uk'), I("Nam Sudan", 1956, 'uk', 'neg', { state: "Sudan", note: "một phần của Sudan; Nam Sudan từ 2011" }), I("Morocco", 1956, 'fr'), I("Tunisia", 1956, 'fr'),
  I('Ghana', 1957, 'uk'), I("Malaysia", 1957, 'uk', 'neg', { label: "Malaya", part: ([lo]) => lo < 106 }), I("Malaysia", 1963, 'uk', 'neg', { label: "Sabah và Sarawak", part: ([lo]) => lo >= 106 }),
  I("Guinea", 1958, 'fr'),
  ...["Cameroon", "Togo", "Madagascar", "Benin", "Niger", "Burkina Faso", "Côte d'Ivoire", "Chad", "Cộng hòa Trung Phi", "Congo", "Gabon", "Senegal", "Mali", "Mauritania"].map(c => I(c, 1960, 'fr')),
  I("CHDC Congo", 1960, 'be'), I("Somalia", 1960, 'it'), I("Somaliland", 1960, 'uk', 'neg', { state: "Somalia", note: "sáp nhập vào Somalia, ngày 1 tháng 7 năm 1960" }), I('Nigeria', 1960, 'uk'), I("Síp", 1960, 'uk'),
  I("Sierra Leone", 1961, 'uk'), I("Tanzania", 1961, 'uk', 'neg', { note: "là Tanganyika; Zanzibar gia nhập năm 1964" }), I("Kuwait", 1961, 'uk'),
  I("Algeria", 1962, 'fr', 'arm'), I("Uganda", 1962, 'uk'), I("Rwanda", 1962, 'be'), I("Burundi", 1962, 'be'),
  I("Kenya", 1963, 'uk'), I("Malawi", 1964, 'uk'), I("Zambia", 1964, 'uk'), I("Gambia", 1965, 'uk'),
  I("Botswana", 1966, 'uk'), I("Lesotho", 1966, 'uk'), I("Guyana", 1966, 'uk'),
  I("Yemen", 1967, 'uk', 'arm', { label: "Nam Yemen (Aden)", part: ([lo]) => lo >= 45.5 }),
  I("Guinea Xích đạo", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("Qatar", 1971, 'uk'), I("Các Tiểu vương quốc Ả Rập Thống nhất", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("Angola", 1975, 'pt', 'arm'), I("Mozambique", 1975, 'pt', 'arm'), I("São Tomé và Príncipe", 1975, 'pt'),
  I("Papua New Guinea", 1975, 'au'), I("Suriname", 1975, 'nl'), I("Djibouti", 1977, 'fr'), I("Quần đảo Solomon", 1978, 'uk'),
  I("Zimbabwe", 1980, 'uk', 'arm', { note: "Rhodesia do thiểu số da trắng cai trị tuyên bố độc lập năm 1965" }), I("Namibia", 1990, 'za', 'arm'),
].filter(e => e.y >= 1945);
// still ruled from outside at the end of the run: Western Sahara (Spain left in 1976; Morocco holds most of it, its
// status disputed) and New Caledonia (France)
export const UNFREE = [{ c: 'W. Sahara', from: 'es', left: 1976 }, { c: "New Caledonia", from: 'fr', left: Infinity }];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
// states (not tiles) independent since 1945 by year y, among those in `list` (the world map leaves out the smallest)
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => e.state)).size;
export const COVER = { y0: 1945, y1: 1990 };
export const coverYear = yearClock(COVER.y0, COVER.y1, 0.04, 0.82, 0.9);
// the cover readout's notes, by year
export const MILESTONES = [
  [1945, "Liên Hợp Quốc được thành lập với 51 thành viên"], [1947, "Ấn Độ và Pakistan độc lập"], [1949, "Indonesia giành độc lập từ Hà Lan"],
  [1954, "Pháp thất bại ở Điện Biên Phủ"], [1957, "Ghana, nước đầu tiên ở châu Phi hạ Sahara"], [1960, "“Năm châu Phi”: 17 quốc gia châu Phi"],
  [1962, "Algeria thắng cuộc chiến chống Pháp"], [1964, "Malawi và Zambia"], [1966, "Botswana và Lesotho"], [1968, "eSwatini, Guinea Xích đạo"],
  [1971, "Anh rút khỏi vùng Vịnh"], [1975, "Đế quốc Bồ Đào Nha chấm dứt: Angola, Mozambique"], [1980, "Zimbabwe"], [1990, "Namibia, thuộc địa cuối cùng của châu Phi"],
];

// ---------- 8.1 the empires in 1945, and their sea lanes ----------
export const EMPIRE = { run: RUN, laps: 2 };   // each ship sails its lane twice a run
// the lanes, [lon, lat] through the sea (London–Suez–Bombay–Singapore; Marseille–Algiers; Marseille–Dakar)
export const LANES = [
  { key: 'india', pal: 'red', name: "London đến Bombay và Singapore, qua Suez", pts: [[-1, 50.6], [-6, 48.5], [-10.5, 43.5], [-10, 38], [-6.5, 35.9], [0, 37], [8, 37.6], [14.5, 35.6], [24, 33.6], [32.3, 31.6], [33.2, 28], [36.5, 23], [40.5, 16.5], [43.5, 12.4], [48, 12.2], [56, 14], [65, 17], [72.6, 18.8], [74, 11], [77.5, 6.5], [81, 5.5], [92, 6], [97.5, 6.5], [100.5, 3.4], [103.8, 1.2]] },
  { key: 'algiers', pal: 'blue', name: "Marseille đến Algiers", pts: [[5.4, 43.1], [5, 41], [4, 38.6], [3.1, 37]] },
  { key: 'dakar', pal: 'blue', name: "Marseille đến Dakar", pts: [[5.4, 43.1], [3, 40.5], [-1, 37.4], [-5.8, 35.9], [-10, 34.5], [-13.5, 28.8], [-17.5, 21.5], [-17.8, 14.7]] },
];
export const WW2 = { indianArmy: 2.5, ukLoan: 3.75, unFounding: 51, charter: 1945 };   // Indian Army: about 2.5 million (largest volunteer army); US loan to Britain, 1946: $3.75 billion

// ---------- 8.2 the blocs, year by year (the alliances; communist states; the Non-Aligned founders) ----------
// side: w the United States and its allies, e the Soviet Union, its allies and other communist states, n non-aligned.
// Each step applies from its year (a later step wins); part splits a country's tiles (East and West Germany, North
// and South Vietnam). The non-aligned founders are the 25 states at Belgrade, 1961 (Cuba, also a founder, is drawn
// with the communist side).
export const SOVIET = ['Russia', "Ukraine", "Belarus", "Kazakhstan", "Uzbekistan", "Turkmenistan", "Kyrgyzstan", "Tajikistan", "Georgia", "Armenia", "Azerbaijan", "Estonia", "Latvia", "Litva"];
const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3, westG = ll => !eastG(ll), northV = ([, la]) => la >= 17, southV = ll => !northV(ll);
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "Liên Xô" }, { y: 1945, side: 'e', c: ['Mongolia'], why: "theo cộng sản từ 1924" },
  { y: 1946, side: 'e', c: ["Albania", "Bulgaria"], why: "chế độ cộng sản" }, { y: 1947, side: 'e', c: ["Ba Lan", "Romania"], why: "chế độ cộng sản" },
  { y: 1948, side: 'e', c: ["Slovakia"], why: "Tiệp Khắc: đảo chính cộng sản, tháng 2 năm 1948" }, { y: 1949, side: 'e', c: ["Hungary"], why: "chế độ cộng sản" },
  { y: 1949, side: 'e', c: ["Đức"], part: eastG, why: "Đông Đức, tháng 10 năm 1949" },
  { y: 1948, side: 'e', c: ['North Korea'], why: 'North Korea' }, { y: 1949, side: 'e', c: ['China'], why: "nước Cộng hòa Nhân dân, ngày 1 tháng 10 năm 1949" },
  { y: 1954, side: 'e', c: ['Vietnam'], part: northV, why: "Bắc Việt Nam (Geneva, 1954)" }, { y: 1961, side: 'e', c: ["Cuba"], why: "Castro tuyên bố cuộc cách mạng theo hướng xã hội chủ nghĩa" },
  { y: 1949, side: 'w', c: ['USA', "Canada", 'United Kingdom', "Pháp", "Bỉ", "Hà Lan", "Đan Mạch", "Na Uy", "Iceland", "Ý", "Bồ Đào Nha"], why: "NATO, 1949" },
  { y: 1951, side: 'w', c: ["Úc", "New Zealand"], why: "ANZUS, 1951" }, { y: 1951, side: 'w', c: ["Nhật Bản", "Philippines"], why: "các hiệp ước an ninh với Mỹ, 1951" },
  { y: 1952, side: 'w', c: ["Hy Lạp", "Thổ Nhĩ Kỳ"], why: "NATO, 1952" }, { y: 1953, side: 'w', c: ['South Korea'], why: "hiệp ước phòng thủ với Mỹ, 1953" },
  { y: 1954, side: 'w', c: ["Thái Lan", 'Pakistan', 'Bangladesh'], why: "SEATO, 1954" }, { y: 1954, side: 'w', c: ['Taiwan'], why: "hiệp ước phòng thủ với Mỹ, 1954" },
  { y: 1955, side: 'w', c: ["Đức"], part: westG, why: "Tây Đức gia nhập NATO, 1955" }, { y: 1955, side: 'w', c: ['Iran', "Iraq"], why: "Hiệp ước Baghdad (CENTO), 1955" },
  { y: 1955, side: 'w', c: ['Vietnam'], part: southV, why: "Nam Việt Nam, được Mỹ hậu thuẫn" },
  { y: 1961, side: 'n', c: ["Afghanistan", "Algeria", 'Myanmar', 'Cambodia', 'Sri Lanka', "CHDC Congo", "Ethiopia", 'Ghana', "Guinea", 'India', "Indonesia", "Iraq", "Mali", "Morocco", "Nepal", "Ả Rập Xê Út", "Somalia", "Somaliland", "Sudan", "Nam Sudan", "Tunisia", "Ai Cập", "Yemen", "Serbia", "Croatia", "Bosnia và Herz.", "Montenegro"], why: "một trong những nước sáng lập Phong trào Không liên kết, Belgrade 1961" },
  { y: 1975, side: 'e', c: ['Vietnam', 'Laos', 'Cambodia'], why: "những chiến thắng của cộng sản, 1975" }, { y: 1975, side: 'e', c: ["Angola", "Mozambique"], why: "các chính phủ Mác-xít, được Liên Xô và Cuba viện trợ" },
  { y: 1977, side: 'e', c: ["Ethiopia"], why: "Derg ngả về Liên Xô" }, { y: 1978, side: 'e', c: ["Afghanistan"], why: "đảo chính cộng sản, 1978; Liên Xô xâm lược, 1979" },
  { y: 1979, side: 'n', c: ['Iran', 'Pakistan', 'Bangladesh'], why: "rời CENTO, gia nhập Phong trào Không liên kết" }, { y: 1979, side: 'e', c: ["Nicaragua"], why: "phe Sandinista lên nắm quyền" },
  { y: 1982, side: 'w', c: ["Tây Ban Nha"], why: "NATO, 1982" },
];
export const NAM = { founders: 25, today: 120, bandung: 1955, belgrade: 1961, bandungStates: 29 };
// proxy wars and crises, pinned from their start (Britannica). lon, lat: where the pin stands
export const PROXY = [
  { name: "Cầu hàng không Berlin", a: 1948, b: 1949, lon: 13.4, lat: 52.5 }, { name: "Chiến tranh Triều Tiên", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "Chiến tranh Việt Nam", a: 1955, b: 1975, lon: 106.5, lat: 15.5 }, { name: "Khủng hoảng Congo", a: 1960, b: 1965, lon: 24, lat: -2 },
  { name: "khủng hoảng tên lửa Cuba", a: 1962, b: 1962, lon: -79.5, lat: 22 }, { name: "Nội chiến Angola", a: 1975, b: 2002, lon: 17.5, lat: -12.5 },
  { name: "Chiến tranh của Liên Xô ở Afghanistan", a: 1979, b: 1989, lon: 67, lat: 34 }, { name: "Chiến tranh Contra, Nicaragua", a: 1981, b: 1990, lon: -85.5, lat: 12.8 },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "liên minh thời chiến tan vỡ");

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
export const TREATIES = [[1963, "Hiệp ước Cấm thử hạn chế", "Hiệp ước Cấm thử"], [1968, 'Non-Proliferation', 'NPT'], [1972, "SALT I", "SALT I"], [1987, 'INF', 'INF'], [1991, "START I", "START I"]];   // [year, name, short label]
export const FIRSTS = [[1945, "bom của Mỹ (Hiroshima, Nagasaki)"], [1949, "quả bom đầu tiên của Liên Xô"], [1952, "quả bom khinh khí đầu tiên của Mỹ"], [1957, "Sputnik"], [1962, "khủng hoảng tên lửa Cuba"], [1969, "đổ bộ Mặt Trăng"], [1983, "Sáng kiến Phòng thủ Chiến lược"]];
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
  { name: "Tây Tạng", d0: ymd(1950, 10), d1: ymd(1951, 10), seed: [97.2, 31.1], where: t => inChina(t) && t.lon < 98.6 && t.lat < 36 && t.lat > 27.5 },
  { name: "căn cứ Thiểm Tây (Diên An)", d0: ymd(1935, 10), d1: ymd(1937, 1), seed: [108.6, 36.8], where: t => inChina(t) && Math.hypot(t.lon - 108.6, t.lat - 36.8) < 2.6 },
  { name: "Mãn Châu", d0: ymd(1946, 3), d1: ymd(1948, 11), seed: [126.6, 45.8], where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "Hoa Bắc", d0: ymd(1945, 9), d1: ymd(1949, 2), seed: [108.6, 36.8], where: t => inChina(t) && t.lat >= 33.6 && t.lon >= 105 },
  { name: "thung lũng Trường Giang (Nam Kinh, Thượng Hải)", d0: ymd(1949, 1), d1: ymd(1949, 8), seed: [117.5, 33.6], where: t => inChina(t) && t.lat >= 25.5 && t.lon >= 107 },
  { name: "Tây Bắc và Tân Cương", d0: ymd(1949, 8), d1: ymd(1949, 12), seed: [103.8, 36.1], where: t => inChina(t) && t.lat >= 33.6 },
  { name: "miền nam (Quảng Châu, Hải Nam)", d0: ymd(1949, 8), d1: ymd(1950, 5), seed: [114, 25.5], where: t => inChina(t) && t.lon >= 107 },
  { name: "Tây Nam (Trùng Khánh, Thành Đô)", d0: ymd(1949, 11), d1: ymd(1950, 3), seed: [106.5, 29.6], where: inChina },
];
export const ASIA_REDS = [   // the other communist states on the map
  { name: 'Mongolia', y: 1924, where: t => t.country === 'Mongolia' },
  { name: 'North Korea', y: ymd(1948, 9, 9), where: t => t.country === 'North Korea' },
  { name: "Bắc Việt Nam", y: ymd(1954, 7, 21), where: t => t.country === 'Vietnam' && t.lat >= 17 },
  { name: 'Cambodia', y: ymd(1975, 4, 17), where: t => t.country === 'Cambodia' },
  { name: "Nam Việt Nam", y: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
  { name: 'Laos', y: ymd(1975, 12, 2), where: t => t.country === 'Laos' },
];
export const ASIA_BLUES = [   // anti-communist governments: [from, until]
  { name: "phe Quốc dân đảng ở Đài Loan", a: ymd(1945, 10, 25), b: Infinity, where: t => t.country === 'Taiwan' },
  { name: 'South Korea', a: ymd(1948, 8, 15), b: Infinity, where: t => t.country === 'South Korea' },
  { name: "Nam Việt Nam", a: ymd(1954, 7, 21), b: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
];
export const JAPAN = [   // Japan's empire: [from, until] (the surrender, 15 August 1945)
  { name: "Đài Loan (từ 1895)", a: 1900, b: ymd(1945, 8, 15), where: t => t.country === 'Taiwan' },
  { name: "Triều Tiên (từ 1910)", a: 1910, b: ymd(1945, 8, 15), where: t => t.country === 'North Korea' || t.country === 'South Korea' },
  { name: "Mãn Châu (Mãn Châu Quốc, từ 1932)", a: 1932, b: ymd(1945, 8, 15), where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "miền đông Trung Quốc (từ 1937)", a: ymd(1937, 7, 7), b: ymd(1945, 8, 15), seed: [116.4, 39.9], spread: 1.3, where: t => inChina(t) && t.lon >= 110.5 && t.lat > 22 && t.lat < 40.8 },
  { name: "Đông Nam Á (1941–1942)", a: ymd(1941, 12, 8), b: ymd(1945, 8, 15), seed: [106, 15], spread: 0.45, where: t => ['Vietnam', 'Laos', 'Cambodia', "Malaysia", "Singapore", "Indonesia", "Philippines", 'Myanmar', "Brunei", 'Timor-Leste'].includes(t.country) },
];
// the Long March, October 1934 – October 1935 (Ruijin, the Xiang River, Zunyi, the Jinsha, Luding Bridge, the
// grasslands, Wuqi); about 86,000 set out and fewer than 10,000 arrived (estimates vary)
export const MARCH = { a: ymd(1934, 10, 16), b: ymd(1935, 10, 19), out: 86000, pts: [[116.0, 25.9], [114.3, 25.4], [111.6, 25.5], [110.9, 25.7], [109.3, 26.4], [107.6, 26.9], [106.9, 27.7], [105.8, 28.1], [104.2, 26.6], [102.6, 26.1], [102.2, 29.9], [102.7, 30.9], [102.4, 32.0], [102.6, 33.3], [103.9, 34.1], [106.0, 35.6], [108.2, 36.9]] };
export const marchU = y => smooth(MARCH.a, MARCH.b, y);
export const CHINA_PINS = [
  { name: "Diên An", y: ymd(1937, 1), lon: 109.5, lat: 36.6 }, { name: "Bắc Kinh", y: ymd(1949, 10, 1), lon: 116.4, lat: 39.9 },
  { name: 'Taipei', y: ymd(1949, 12, 7), lon: 121.5, lat: 25.0 }, { name: "Bình Nhưỡng", y: ymd(1948, 9, 9), lon: 125.8, lat: 39.0 },
  { name: "Điện Biên Phủ", y: ymd(1954, 5, 7), lon: 103.0, lat: 21.4 }, { name: 'Saigon', y: ymd(1975, 4, 30), lon: 106.7, lat: 10.8 },
];
export const CHINA_NOTES = [
  [CHINA.y0, "Cộng sản bị bao vây ở Giang Tây"], [MARCH.a, "Vạn lý Trường chinh bắt đầu"], [MARCH.b, "đoàn quân đến Thiểm Tây"],
  [ymd(1937, 7, 7), "Nhật xâm lược Trung Quốc; ngừng bắn trong nội chiến"], [ymd(1941, 12, 8), "Nhật chiếm Đông Nam Á"], [ymd(1945, 8, 15), "Nhật đầu hàng; nội chiến tiếp diễn"],
  [ymd(1948, 11), "Cộng sản chiếm Mãn Châu"], [ymd(1949, 10, 1), "Mao tuyên bố thành lập nước Cộng hòa Nhân dân"], [ymd(1949, 12, 7), "Quốc dân đảng dời sang Đài Loan"],
  [ymd(1950, 6, 25), "Chiến tranh Triều Tiên (1950–1953)"], [ymd(1951, 10), "Giải phóng quân Trung Quốc vào Lhasa"], [ymd(1954, 5, 7), "Điện Biên Phủ: Pháp rời Đông Dương"],
  [1958, "Đại nhảy vọt (1958–1962)"], [1966, "Cách mạng Văn hóa (1966–1976)"], [ymd(1975, 4, 30), "Sài Gòn thất thủ; Lào và Campuchia theo cộng sản"],
];
export const LEAP = { deaths: [15, 45], from: 1958, to: 1962 };   // famine deaths, millions: estimates range from about 15 to 45

// ---------- 8.5 Africa's independence, and the UN's growth ----------
export const AFRICA = { y0: 1945, y1: 1992 };
export const afYear = yearClock(AFRICA.y0, AFRICA.y1, 0.03, 0.84, 0.92);
export const AF_OLD = ["Ai Cập", "Ethiopia", "Eritrea", "Liberia", "Nam Phi"];   // independent before 1945 (Eritrea: federated with Ethiopia, 1952)
export const AF_ISLANDS = [["Mauritius", 1968], ["Cabo Verde", 1975], ["Comoros", 1975], ["Seychelles", 1976]];   // states the map's tiles are too coarse to draw
export const AF_LANDS = new Set(["Algeria", "Tunisia", "Morocco", "Libya", "Ai Cập", 'W. Sahara', "Mauritania", "Mali", "Niger", "Chad", "Sudan", "Nam Sudan", "Eritrea", "Senegal", "Burkina Faso", "Ethiopia", "Gambia", 'Nigeria', "Cameroon", 'Guinea-Bissau', "Guinea", "Djibouti", "Benin", "Somalia", 'Ghana', "Togo", "Somaliland", "Côte d'Ivoire", "Cộng hòa Trung Phi", "Sierra Leone", "Liberia", "Kenya", "CHDC Congo", "Uganda", "Congo", "Guinea Xích đạo", "Gabon", "São Tomé và Príncipe", "Rwanda", "Tanzania", "Burundi", "Angola", "Zambia", "Malawi", "Mozambique", "Madagascar", "Zimbabwe", "Namibia", "Botswana", "Nam Phi", 'eSwatini', "Lesotho"]);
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
export const ALGERIA = { from: 1954, to: 1962, deaths: "hàng trăm nghìn người (chính phủ Algeria nói là 1.5 triệu)", pieds: "khoảng 900,000" };   // pieds-noirs who left for France, 1962 (estimates vary)

// ---------- 8.6 partition, 1947: two states and the refugees between them ----------
export const PART = { y0: ymd(1947, 3), y1: ymd(1948, 3), line: ymd(1947, 8, 17), pk: ymd(1947, 8, 14), in: ymd(1947, 8, 15), displaced: [10, 20], mid: 15, dead: [0.2, 2] };   // millions; the Radcliffe line published 17 August
export const partYear = yearClock(PART.y0, PART.y1, 0.04, 0.84, 0.92);
// the refugee streams: red Muslims going to Pakistan, blue Hindus and Sikhs going to India ([lon, lat], start → end)
export const STREAMS = [
  { key: 'w-pk', pal: 'red', name: "người Hồi giáo sang Tây Pakistan", pts: [[77.2, 28.6], [76.0, 30.3], [74.9, 31.6], [74.3, 31.5], [73.1, 31.4]] },
  { key: 'w-in', pal: 'blue', name: "người Hindu và người Sikh sang Ấn Độ", pts: [[73.0, 33.6], [73.6, 32.4], [74.3, 31.6], [74.9, 31.6], [76.4, 30.4]] },
  { key: 'e-pk', pal: 'red', name: "người Hồi giáo sang Đông Pakistan", pts: [[88.4, 22.6], [88.9, 23.2], [89.6, 23.6], [90.4, 23.8]] },
  { key: 'e-in', pal: 'blue', name: "người Hindu sang Tây Bengal", pts: [[91.0, 24.6], [90.2, 24.4], [89.2, 23.6], [88.5, 22.9]] },
];
export const PART_NOTES = [
  [PART.y0, "Mountbatten đến nhận chức phó vương cuối cùng"], [ymd(1947, 6, 3), "kế hoạch chia cắt được công bố"], [PART.pk, "Pakistan độc lập"],
  [PART.in, "Ấn Độ độc lập"], [PART.line, "đường Radcliffe được công bố; cuộc tháo chạy bắt đầu"], [ymd(1947, 10, 22), "chiến tranh vì Kashmir (đến tháng 1 năm 1949)"],
  [ymd(1948, 1, 30), "Gandhi bị ám sát ở Delhi"],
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
  { who: "Mohandas Gandhi", where: 'India', how: "satyagraha: bất tuân dân sự bất bạo động", when: "Hành trình muối 1930; Phong trào Thoát khỏi Ấn Độ 1942" },
  { who: "Martin Luther King Jr.", where: "Hoa Kỳ", how: "tẩy chay, tuần hành và ngồi biểu tình bất bạo động", when: "Montgomery 1955–1956; Washington 1963" },
  { who: "Nelson Mandela", where: "Nam Phi", how: "chống đối bất bạo động, rồi phá hoại (từ 1961)", when: "bị tù 1962–1990; tổng thống 1994" },
];
export const MANDELA = { jailed: 1962, freed: ymd(1990, 2, 11), years: 27, president: 1994, sharpeville: ymd(1960, 3, 21), killed: 69, apartheid: 1948 };

// ---------- 8.8 the end of the Cold War: communist rule ends, 1989–1991 ----------
export const END = { y0: 1985, y1: ymd(1992, 6), soviet: ymd(1991, 12, 26) };
export const endYear = yearClock(END.y0, END.y1, 0.04, 0.84, 0.92);
// when each left communist rule or the Soviet Union (the republics: independence declared after the August coup,
// except Lithuania, March 1990, and Georgia, April 1991; Albania: the Democratic Party's election win, March 1992)
export const LEFT = [
  { c: ["Ba Lan"], y: ymd(1989, 6, 4), what: "Ba Lan: Công đoàn Đoàn kết thắng áp đảo các ghế được bầu tự do" }, { c: ["Hungary"], y: ymd(1989, 10, 23), what: "Hungary tuyên bố thành lập nước cộng hòa" },
  { c: ["Đức"], part: eastG, y: ymd(1989, 11, 9), what: "Đông Đức: Bức tường Berlin mở cửa" }, { c: ["Bulgaria"], y: ymd(1989, 11, 10), what: "Bulgaria: Zhivkov bị lật đổ" },
  { c: ["Slovakia"], y: ymd(1989, 11, 17), what: "Tiệp Khắc: Cách mạng Nhung" }, { c: ["Romania"], y: ymd(1989, 12, 22), what: "Romania: Ceaușescu bị lật đổ" },
  { c: ['Mongolia'], y: ymd(1990, 3, 9), what: "Mông Cổ: Bộ Chính trị từ chức" }, { c: ["Litva"], y: ymd(1990, 3, 11), what: "Lithuania tuyên bố độc lập" },
  { c: ["Georgia"], y: ymd(1991, 4, 9), what: "Gruzia tuyên bố độc lập" }, { c: ["Estonia", "Latvia"], y: ymd(1991, 8, 20), what: "sau cuộc đảo chính thất bại: Estonia và Latvia" },
  { c: ["Ukraine"], y: ymd(1991, 8, 24), what: "Ukraine tuyên bố độc lập" }, { c: ["Belarus"], y: ymd(1991, 8, 25), what: "Belarus tuyên bố độc lập" },
  { c: ["Azerbaijan", "Uzbekistan", "Kyrgyzstan"], y: ymd(1991, 8, 30), what: "Azerbaijan, Uzbekistan, Kyrgyzstan" }, { c: ["Tajikistan"], y: ymd(1991, 9, 9), what: "Tajikistan tuyên bố độc lập" },
  { c: ["Armenia"], y: ymd(1991, 9, 21), what: "Armenia tuyên bố độc lập" }, { c: ["Turkmenistan"], y: ymd(1991, 10, 27), what: "Turkmenistan tuyên bố độc lập" },
  { c: ["Kazakhstan"], y: ymd(1991, 12, 16), what: "Kazakhstan tuyên bố độc lập" }, { c: ["Albania"], y: ymd(1992, 3, 22), what: "Albania: cộng sản thua cuộc bầu cử" },
];
export const STILL = ['China', 'North Korea', 'Vietnam', 'Laos', "Cuba"];   // communist rule went on
export const END_PINS = [
  { name: "Gdańsk: Công đoàn Đoàn kết", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4 }, { name: "Kabul: quân Liên Xô rút đi", y: ymd(1989, 2, 15), lon: 69.2, lat: 34.5 },
  { name: "Quảng trường Thiên An Môn", y: ymd(1989, 6, 4), lon: 116.4, lat: 39.9, pal: 'blue' }, { name: "Bức tường Berlin mở cửa", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5 },
  { name: "Moskva: cuộc đảo chính tháng 8 thất bại", y: ymd(1991, 8, 21), lon: 37.6, lat: 55.75 },
];
export const END_NOTES = [
  [END.y0, "Gorbachev trở thành lãnh đạo Liên Xô (tháng 3)"], [ymd(1986, 4, 26), "Chernobyl"], [ymd(1987, 12, 8), "Hiệp ước INF"], [ymd(1989, 2, 15), "những binh sĩ Liên Xô cuối cùng rời Afghanistan"],
  ...LEFT.map(l => [l.y, l.what]).slice(0, 6), [ymd(1990, 10, 3), "Nước Đức thống nhất"], ...LEFT.map(l => [l.y, l.what]).slice(6),
  [END.soviet, "Liên Xô bị giải thể"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;

// ---------- 8.9 the unit on one strip: decolonization above, the Cold War below ----------
// k: dc decolonization and new states (red), rs resistance (dark), cw the Cold War and communism (blue)
export const TIME = { from: 1910, to: 2000, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "Cách mạng Nga", text: "những người Bolshevik nắm quyền ở Nga" },
  { y: 1930, k: 'rs', short: "Hành trình muối", text: "Hành trình muối của Gandhi" },
  { y: 1934, k: 'cw', short: "Vạn lý Trường chinh", text: "Vạn lý Trường chinh (1934–1935)" },
  { y: 1947, k: 'dc', short: 'India', text: "Ấn Độ và Pakistan độc lập; chia cắt" },
  { y: 1948, k: 'rs', short: "Apartheid", text: "Đảng Quốc gia Nam Phi bắt đầu chế độ apartheid" },
  { y: 1949, k: 'cw', short: "CHND Trung Hoa, NATO", text: "nước Cộng hòa Nhân dân Trung Hoa; NATO" },
  { y: 1950, k: 'cw', short: "Triều Tiên", text: "Chiến tranh Triều Tiên (1950–1953)" },
  { y: 1955, k: 'dc', short: "Bandung", text: "Hội nghị Bandung" },
  { y: 1957, k: 'dc', short: 'Ghana', text: "Ghana độc lập" },
  { y: 1960, k: 'dc', short: "Năm châu Phi", text: "17 quốc gia châu Phi độc lập" },
  { y: 1962, k: 'cw', short: "Khủng hoảng tên lửa", text: "khủng hoảng tên lửa Cuba" },
  { y: 1962, k: 'dc', short: "Algeria", text: "Algeria độc lập" },
  { y: 1968, k: 'rs', short: "Biểu tình", text: "biểu tình từ Paris đến Praha đến Thành phố Mexico" },
  { y: 1975, k: 'dc', short: "Angola", text: "Đế quốc Bồ Đào Nha chấm dứt: Angola, Mozambique" },
  { y: 1975, k: 'cw', short: 'Saigon', text: "Sài Gòn thất thủ; Việt Nam thống nhất dưới chế độ cộng sản" },
  { y: 1979, k: 'cw', short: "Afghanistan", text: "Liên Xô xâm lược Afghanistan" },
  { y: 1989, k: 'cw', short: "Tường", text: "Bức tường Berlin mở" },
  { y: 1990, k: 'rs', short: "Mandela", text: "Mandela được trả tự do sau 27 năm" },
  { y: 1991, k: 'cw', short: "Liên Xô chấm dứt", text: "Liên Xô tan rã" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "Chiến tranh thế giới thứ nhất" }, { a: 1939, b: 1945, k: 'ink', name: "Chiến tranh thế giới thứ hai" },
  { a: 1947, b: 1991, k: 'cw', name: "Chiến tranh Lạnh" }, { a: 1945, b: 1975, k: 'dc', name: "làn sóng độc lập lớn" },
];
