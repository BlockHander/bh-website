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
const MON = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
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
export const RULER = { uk: "英國", fr: "法國", nl: "荷蘭", pt: "葡萄牙", be: "比利時", it: "義大利（前殖民地）", es: "西班牙", us: "美國", jp: "日本（至 1945 年）", au: "澳洲", za: "南非" };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, state: o.state || c, ...o });
export const INDEP = [
  I("菲律賓", 1946, 'us'), I("約旦", 1946, 'uk'), I("敘利亞", 1946, 'fr'), I("黎巴嫩", 1943, 'fr'),
  I('India', 1947, 'uk'), I('Pakistan', 1947, 'uk'), I('Bangladesh', 1947, 'uk', 'neg', { state: 'Pakistan', note: "稱東巴基斯坦；1971 年起為孟加拉" }),
  I('Myanmar', 1948, 'uk'), I('Sri Lanka', 1948, 'uk'), I("以色列", 1948, 'uk'), I('North Korea', 1948, 'jp'), I('South Korea', 1948, 'jp'),
  I("印尼", 1949, 'nl', 'arm'), I("利比亞", 1951, 'it'), I('Cambodia', 1953, 'fr'), I('Laos', 1953, 'fr'), I('Vietnam', 1954, 'fr', 'arm'),
  I("蘇丹", 1956, 'uk'), I("南蘇丹", 1956, 'uk', 'neg', { state: "蘇丹", note: "蘇丹的一部分；2011 年起為南蘇丹" }), I("摩洛哥", 1956, 'fr'), I("突尼西亞", 1956, 'fr'),
  I('Ghana', 1957, 'uk'), I("馬來西亞", 1957, 'uk', 'neg', { label: "馬來亞", part: ([lo]) => lo < 106 }), I("馬來西亞", 1963, 'uk', 'neg', { label: "沙巴與砂拉越", part: ([lo]) => lo >= 106 }),
  I("幾內亞", 1958, 'fr'),
  ...["喀麥隆", "多哥", "馬達加斯加", "貝南", "尼日", "布吉納法索", "象牙海岸", "查德", "中非共和國", "剛果", "加彭", "塞內加爾", "馬利", "茅利塔尼亞"].map(c => I(c, 1960, 'fr')),
  I("剛果民主共和國", 1960, 'be'), I("索馬利亞", 1960, 'it'), I("索馬利蘭", 1960, 'uk', 'neg', { state: "索馬利亞", note: "1960 年 7 月 1 日併入索馬利亞" }), I('Nigeria', 1960, 'uk'), I("賽普勒斯", 1960, 'uk'),
  I("獅子山", 1961, 'uk'), I("坦尚尼亞", 1961, 'uk', 'neg', { note: "原為坦干伊喀；1964 年與尚吉巴合併" }), I("科威特", 1961, 'uk'),
  I("阿爾及利亞", 1962, 'fr', 'arm'), I("烏干達", 1962, 'uk'), I("盧安達", 1962, 'be'), I("蒲隆地", 1962, 'be'),
  I("肯亞", 1963, 'uk'), I("馬拉威", 1964, 'uk'), I("尚比亞", 1964, 'uk'), I("甘比亞", 1965, 'uk'),
  I("波札那", 1966, 'uk'), I("賴索托", 1966, 'uk'), I("蓋亞那", 1966, 'uk'),
  I("葉門", 1967, 'uk', 'arm', { label: "南葉門（亞丁）", part: ([lo]) => lo >= 45.5 }),
  I("赤道幾內亞", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("卡達", 1971, 'uk'), I("阿拉伯聯合大公國", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("安哥拉", 1975, 'pt', 'arm'), I("莫三比克", 1975, 'pt', 'arm'), I("聖多美普林西比", 1975, 'pt'),
  I("巴布亞紐幾內亞", 1975, 'au'), I("蘇利南", 1975, 'nl'), I("吉布地", 1977, 'fr'), I("索羅門群島", 1978, 'uk'),
  I("辛巴威", 1980, 'uk', 'arm', { note: "白人少數統治的羅德西亞於 1965 年單方面宣布獨立" }), I("納米比亞", 1990, 'za', 'arm'),
].filter(e => e.y >= 1945);
// still ruled from outside at the end of the run: Western Sahara (Spain left in 1976; Morocco holds most of it, its
// status disputed) and New Caledonia (France)
export const UNFREE = [{ c: 'W. Sahara', from: 'es', left: 1976 }, { c: "新喀里多尼亞", from: 'fr', left: Infinity }];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
// states (not tiles) independent since 1945 by year y, among those in `list` (the world map leaves out the smallest)
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => e.state)).size;
export const COVER = { y0: 1945, y1: 1990 };
export const coverYear = yearClock(COVER.y0, COVER.y1, 0.04, 0.82, 0.9);
// the cover readout's notes, by year
export const MILESTONES = [
  [1945, "聯合國成立，有 51 個會員國"], [1947, "印度與巴基斯坦獨立"], [1949, "印尼從荷蘭手中贏得獨立"],
  [1954, "法國在奠邊府戰敗"], [1957, "迦納，撒哈拉以南非洲的第一個獨立國家"], [1960, "「非洲年」：17 個非洲國家獨立"],
  [1962, "阿爾及利亞贏得對法戰爭"], [1964, "馬拉威與尚比亞"], [1966, "波札那與賴索托"], [1968, "史瓦帝尼、赤道幾內亞"],
  [1971, "英國撤出波斯灣"], [1975, "葡萄牙帝國終結：安哥拉、莫三比克"], [1980, "辛巴威"], [1990, "納米比亞，非洲最後的殖民地"],
];

// ---------- 8.1 the empires in 1945, and their sea lanes ----------
export const EMPIRE = { run: RUN, laps: 2 };   // each ship sails its lane twice a run
// the lanes, [lon, lat] through the sea (London–Suez–Bombay–Singapore; Marseille–Algiers; Marseille–Dakar)
export const LANES = [
  { key: 'india', pal: 'red', name: "經蘇伊士運河，從倫敦到孟買與新加坡", pts: [[-1, 50.6], [-6, 48.5], [-10.5, 43.5], [-10, 38], [-6.5, 35.9], [0, 37], [8, 37.6], [14.5, 35.6], [24, 33.6], [32.3, 31.6], [33.2, 28], [36.5, 23], [40.5, 16.5], [43.5, 12.4], [48, 12.2], [56, 14], [65, 17], [72.6, 18.8], [74, 11], [77.5, 6.5], [81, 5.5], [92, 6], [97.5, 6.5], [100.5, 3.4], [103.8, 1.2]] },
  { key: 'algiers', pal: 'blue', name: "從馬賽到阿爾及爾", pts: [[5.4, 43.1], [5, 41], [4, 38.6], [3.1, 37]] },
  { key: 'dakar', pal: 'blue', name: "從馬賽到達喀爾", pts: [[5.4, 43.1], [3, 40.5], [-1, 37.4], [-5.8, 35.9], [-10, 34.5], [-13.5, 28.8], [-17.5, 21.5], [-17.8, 14.7]] },
];
export const WW2 = { indianArmy: 2.5, ukLoan: 3.75, unFounding: 51, charter: 1945 };   // Indian Army: about 2.5 million (largest volunteer army); US loan to Britain, 1946: $3.75 billion

// ---------- 8.2 the blocs, year by year (the alliances; communist states; the Non-Aligned founders) ----------
// side: w the United States and its allies, e the Soviet Union, its allies and other communist states, n non-aligned.
// Each step applies from its year (a later step wins); part splits a country's tiles (East and West Germany, North
// and South Vietnam). The non-aligned founders are the 25 states at Belgrade, 1961 (Cuba, also a founder, is drawn
// with the communist side).
export const SOVIET = ['Russia', "烏克蘭", "白俄羅斯", "哈薩克", "烏茲別克", "土庫曼", "吉爾吉斯", "塔吉克", "喬治亞", "亞美尼亞", "亞塞拜然", "愛沙尼亞", "拉脫維亞", "立陶宛"];
const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3, westG = ll => !eastG(ll), northV = ([, la]) => la >= 17, southV = ll => !northV(ll);
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "蘇聯" }, { y: 1945, side: 'e', c: ['Mongolia'], why: "1924 年起為共產國家" },
  { y: 1946, side: 'e', c: ["阿爾巴尼亞", "保加利亞"], why: "共產統治" }, { y: 1947, side: 'e', c: ["波蘭", "羅馬尼亞"], why: "共產統治" },
  { y: 1948, side: 'e', c: ["斯洛伐克"], why: "捷克斯洛伐克：共產黨政變，1948 年 2 月" }, { y: 1949, side: 'e', c: ["匈牙利"], why: "共產統治" },
  { y: 1949, side: 'e', c: ["德國"], part: eastG, why: "東德，1949 年 10 月" },
  { y: 1948, side: 'e', c: ['North Korea'], why: 'North Korea' }, { y: 1949, side: 'e', c: ['China'], why: "中華人民共和國，1949 年 10 月 1 日" },
  { y: 1954, side: 'e', c: ['Vietnam'], part: northV, why: "北越（日內瓦，1954 年）" }, { y: 1961, side: 'e', c: ["古巴"], why: "卡斯楚宣布革命為社會主義革命" },
  { y: 1949, side: 'w', c: ['USA', "加拿大", 'United Kingdom', "法國", "比利時", "荷蘭", "丹麥", "挪威", "冰島", "義大利", "葡萄牙"], why: "北約，1949 年" },
  { y: 1951, side: 'w', c: ["澳洲", "紐西蘭"], why: "澳紐美安全條約，1951 年" }, { y: 1951, side: 'w', c: ["日本", "菲律賓"], why: "與美國簽訂安全條約，1951 年" },
  { y: 1952, side: 'w', c: ["希臘", "土耳其"], why: "北約，1952 年" }, { y: 1953, side: 'w', c: ['South Korea'], why: "與美國簽訂防禦條約，1953 年" },
  { y: 1954, side: 'w', c: ["泰國", 'Pakistan', 'Bangladesh'], why: "東南亞公約組織，1954 年" }, { y: 1954, side: 'w', c: ['Taiwan'], why: "與美國簽訂防禦條約，1954 年" },
  { y: 1955, side: 'w', c: ["德國"], part: westG, why: "西德加入北約，1955 年" }, { y: 1955, side: 'w', c: ['Iran', "伊拉克"], why: "巴格達公約（中央條約組織），1955 年" },
  { y: 1955, side: 'w', c: ['Vietnam'], part: southV, why: "南越，由美國支持" },
  { y: 1961, side: 'n', c: ["阿富汗", "阿爾及利亞", 'Myanmar', 'Cambodia', 'Sri Lanka', "剛果民主共和國", "衣索比亞", 'Ghana', "幾內亞", 'India', "印尼", "伊拉克", "馬利", "摩洛哥", "尼泊爾", "沙烏地阿拉伯", "索馬利亞", "索馬利蘭", "蘇丹", "南蘇丹", "突尼西亞", "埃及", "葉門", "塞爾維亞", "克羅埃西亞", "波士尼亞與赫塞哥維納", "蒙特內哥羅"], why: "不結盟運動的創始成員，貝爾格勒，1961 年" },
  { y: 1975, side: 'e', c: ['Vietnam', 'Laos', 'Cambodia'], why: "共產黨獲勝，1975 年" }, { y: 1975, side: 'e', c: ["安哥拉", "莫三比克"], why: "馬克思主義政府，獲蘇聯與古巴援助" },
  { y: 1977, side: 'e', c: ["衣索比亞"], why: "德爾格轉向蘇聯" }, { y: 1978, side: 'e', c: ["阿富汗"], why: "共產黨政變，1978 年；蘇聯入侵，1979 年" },
  { y: 1979, side: 'n', c: ['Iran', 'Pakistan', 'Bangladesh'], why: "退出中央條約組織，加入不結盟運動" }, { y: 1979, side: 'e', c: ["尼加拉瓜"], why: "桑定解放陣線掌權" },
  { y: 1982, side: 'w', c: ["西班牙"], why: "北約，1982 年" },
];
export const NAM = { founders: 25, today: 120, bandung: 1955, belgrade: 1961, bandungStates: 29 };
// proxy wars and crises, pinned from their start (Britannica). lon, lat: where the pin stands
export const PROXY = [
  { name: "柏林空運", a: 1948, b: 1949, lon: 13.4, lat: 52.5 }, { name: "韓戰", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "越戰", a: 1955, b: 1975, lon: 106.5, lat: 15.5 }, { name: "剛果危機", a: 1960, b: 1965, lon: 24, lat: -2 },
  { name: "古巴飛彈危機", a: 1962, b: 1962, lon: -79.5, lat: 22 }, { name: "安哥拉內戰", a: 1975, b: 2002, lon: 17.5, lat: -12.5 },
  { name: "蘇聯入侵阿富汗之戰", a: 1979, b: 1989, lon: 67, lat: 34 }, { name: "反抗軍戰爭，尼加拉瓜", a: 1981, b: 1990, lon: -85.5, lat: 12.8 },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "戰時同盟瓦解");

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
export const TREATIES = [[1963, "部分禁止核試驗條約", "禁止核試驗條約"], [1968, 'Non-Proliferation', 'NPT'], [1972, "第一階段限武談判協定", "第一階段限武談判協定"], [1987, 'INF', 'INF'], [1991, "第一階段削減戰略武器條約", "第一階段削減戰略武器條約"]];   // [year, name, short label]
export const FIRSTS = [[1945, "美國原子彈（廣島、長崎）"], [1949, "蘇聯第一顆原子彈"], [1952, "美國第一顆氫彈"], [1957, "史普尼克"], [1962, "古巴飛彈危機"], [1969, "登陸月球"], [1983, "戰略防禦計畫"]];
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
  { name: "西藏", d0: ymd(1950, 10), d1: ymd(1951, 10), seed: [97.2, 31.1], where: t => inChina(t) && t.lon < 98.6 && t.lat < 36 && t.lat > 27.5 },
  { name: "陝西根據地（延安）", d0: ymd(1935, 10), d1: ymd(1937, 1), seed: [108.6, 36.8], where: t => inChina(t) && Math.hypot(t.lon - 108.6, t.lat - 36.8) < 2.6 },
  { name: "滿洲", d0: ymd(1946, 3), d1: ymd(1948, 11), seed: [126.6, 45.8], where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "華北", d0: ymd(1945, 9), d1: ymd(1949, 2), seed: [108.6, 36.8], where: t => inChina(t) && t.lat >= 33.6 && t.lon >= 105 },
  { name: "長江流域（南京、上海）", d0: ymd(1949, 1), d1: ymd(1949, 8), seed: [117.5, 33.6], where: t => inChina(t) && t.lat >= 25.5 && t.lon >= 107 },
  { name: "西北與新疆", d0: ymd(1949, 8), d1: ymd(1949, 12), seed: [103.8, 36.1], where: t => inChina(t) && t.lat >= 33.6 },
  { name: "南方（廣州、海南）", d0: ymd(1949, 8), d1: ymd(1950, 5), seed: [114, 25.5], where: t => inChina(t) && t.lon >= 107 },
  { name: "西南（重慶、成都）", d0: ymd(1949, 11), d1: ymd(1950, 3), seed: [106.5, 29.6], where: inChina },
];
export const ASIA_REDS = [   // the other communist states on the map
  { name: 'Mongolia', y: 1924, where: t => t.country === 'Mongolia' },
  { name: 'North Korea', y: ymd(1948, 9, 9), where: t => t.country === 'North Korea' },
  { name: "北越", y: ymd(1954, 7, 21), where: t => t.country === 'Vietnam' && t.lat >= 17 },
  { name: 'Cambodia', y: ymd(1975, 4, 17), where: t => t.country === 'Cambodia' },
  { name: "南越", y: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
  { name: 'Laos', y: ymd(1975, 12, 2), where: t => t.country === 'Laos' },
];
export const ASIA_BLUES = [   // anti-communist governments: [from, until]
  { name: "退守臺灣的國民黨", a: ymd(1945, 10, 25), b: Infinity, where: t => t.country === 'Taiwan' },
  { name: 'South Korea', a: ymd(1948, 8, 15), b: Infinity, where: t => t.country === 'South Korea' },
  { name: "南越", a: ymd(1954, 7, 21), b: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
];
export const JAPAN = [   // Japan's empire: [from, until] (the surrender, 15 August 1945)
  { name: "臺灣（1895 年起）", a: 1900, b: ymd(1945, 8, 15), where: t => t.country === 'Taiwan' },
  { name: "朝鮮（1910 年起）", a: 1910, b: ymd(1945, 8, 15), where: t => t.country === 'North Korea' || t.country === 'South Korea' },
  { name: "滿洲（滿洲國，1932 年起）", a: 1932, b: ymd(1945, 8, 15), where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "華東（1937 年起）", a: ymd(1937, 7, 7), b: ymd(1945, 8, 15), seed: [116.4, 39.9], spread: 1.3, where: t => inChina(t) && t.lon >= 110.5 && t.lat > 22 && t.lat < 40.8 },
  { name: "東南亞（1941–1942 年）", a: ymd(1941, 12, 8), b: ymd(1945, 8, 15), seed: [106, 15], spread: 0.45, where: t => ['Vietnam', 'Laos', 'Cambodia', "馬來西亞", "新加坡", "印尼", "菲律賓", 'Myanmar', "汶萊", 'Timor-Leste'].includes(t.country) },
];
// the Long March, October 1934 – October 1935 (Ruijin, the Xiang River, Zunyi, the Jinsha, Luding Bridge, the
// grasslands, Wuqi); about 86,000 set out and fewer than 10,000 arrived (estimates vary)
export const MARCH = { a: ymd(1934, 10, 16), b: ymd(1935, 10, 19), out: 86000, pts: [[116.0, 25.9], [114.3, 25.4], [111.6, 25.5], [110.9, 25.7], [109.3, 26.4], [107.6, 26.9], [106.9, 27.7], [105.8, 28.1], [104.2, 26.6], [102.6, 26.1], [102.2, 29.9], [102.7, 30.9], [102.4, 32.0], [102.6, 33.3], [103.9, 34.1], [106.0, 35.6], [108.2, 36.9]] };
export const marchU = y => smooth(MARCH.a, MARCH.b, y);
export const CHINA_PINS = [
  { name: "延安", y: ymd(1937, 1), lon: 109.5, lat: 36.6 }, { name: "北京", y: ymd(1949, 10, 1), lon: 116.4, lat: 39.9 },
  { name: 'Taipei', y: ymd(1949, 12, 7), lon: 121.5, lat: 25.0 }, { name: "平壤", y: ymd(1948, 9, 9), lon: 125.8, lat: 39.0 },
  { name: "奠邊府", y: ymd(1954, 5, 7), lon: 103.0, lat: 21.4 }, { name: 'Saigon', y: ymd(1975, 4, 30), lon: 106.7, lat: 10.8 },
];
export const CHINA_NOTES = [
  [CHINA.y0, "共產黨在江西遭到包圍"], [MARCH.a, "長征開始"], [MARCH.b, "長征部隊抵達陝西"],
  [ymd(1937, 7, 7), "日本入侵中國；國共內戰暫時休戰"], [ymd(1941, 12, 8), "日本占領東南亞"], [ymd(1945, 8, 15), "日本投降；內戰再起"],
  [ymd(1948, 11), "共產黨取得東北"], [ymd(1949, 10, 1), "毛澤東宣布成立中華人民共和國"], [ymd(1949, 12, 7), "國民黨遷往臺灣"],
  [ymd(1950, 6, 25), "韓戰（1950–1953 年）"], [ymd(1951, 10), "解放軍進入拉薩"], [ymd(1954, 5, 7), "奠邊府：法國退出印度支那"],
  [1958, "大躍進（1958–1962 年）"], [1966, "文化大革命（1966–1976 年）"], [ymd(1975, 4, 30), "西貢陷落；寮國與柬埔寨成為共產國家"],
];
export const LEAP = { deaths: [15, 45], from: 1958, to: 1962 };   // famine deaths, millions: estimates range from about 15 to 45

// ---------- 8.5 Africa's independence, and the UN's growth ----------
export const AFRICA = { y0: 1945, y1: 1992 };
export const afYear = yearClock(AFRICA.y0, AFRICA.y1, 0.03, 0.84, 0.92);
export const AF_OLD = ["埃及", "衣索比亞", "厄利垂亞", "賴比瑞亞", "南非"];   // independent before 1945 (Eritrea: federated with Ethiopia, 1952)
export const AF_ISLANDS = [["模里西斯", 1968], ["維德角", 1975], ["葛摩", 1975], ["塞席爾", 1976]];   // states the map's tiles are too coarse to draw
export const AF_LANDS = new Set(["阿爾及利亞", "突尼西亞", "摩洛哥", "利比亞", "埃及", 'W. Sahara', "茅利塔尼亞", "馬利", "尼日", "查德", "蘇丹", "南蘇丹", "厄利垂亞", "塞內加爾", "布吉納法索", "衣索比亞", "甘比亞", 'Nigeria', "喀麥隆", 'Guinea-Bissau', "幾內亞", "吉布地", "貝南", "索馬利亞", 'Ghana', "多哥", "索馬利蘭", "象牙海岸", "中非共和國", "獅子山", "賴比瑞亞", "肯亞", "剛果民主共和國", "烏干達", "剛果", "赤道幾內亞", "加彭", "聖多美普林西比", "盧安達", "坦尚尼亞", "蒲隆地", "安哥拉", "尚比亞", "馬拉威", "莫三比克", "馬達加斯加", "辛巴威", "納米比亞", "波札那", "南非", 'eSwatini', "賴索托"]);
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
export const ALGERIA = { from: 1954, to: 1962, deaths: "數十萬人（阿爾及利亞政府稱有 1.5 百萬人）", pieds: "約 900,000 人" };   // pieds-noirs who left for France, 1962 (estimates vary)

// ---------- 8.6 partition, 1947: two states and the refugees between them ----------
export const PART = { y0: ymd(1947, 3), y1: ymd(1948, 3), line: ymd(1947, 8, 17), pk: ymd(1947, 8, 14), in: ymd(1947, 8, 15), displaced: [10, 20], mid: 15, dead: [0.2, 2] };   // millions; the Radcliffe line published 17 August
export const partYear = yearClock(PART.y0, PART.y1, 0.04, 0.84, 0.92);
// the refugee streams: red Muslims going to Pakistan, blue Hindus and Sikhs going to India ([lon, lat], start → end)
export const STREAMS = [
  { key: 'w-pk', pal: 'red', name: "穆斯林前往西巴基斯坦", pts: [[77.2, 28.6], [76.0, 30.3], [74.9, 31.6], [74.3, 31.5], [73.1, 31.4]] },
  { key: 'w-in', pal: 'blue', name: "印度教徒與錫克教徒前往印度", pts: [[73.0, 33.6], [73.6, 32.4], [74.3, 31.6], [74.9, 31.6], [76.4, 30.4]] },
  { key: 'e-pk', pal: 'red', name: "穆斯林前往東巴基斯坦", pts: [[88.4, 22.6], [88.9, 23.2], [89.6, 23.6], [90.4, 23.8]] },
  { key: 'e-in', pal: 'blue', name: "印度教徒前往西孟加拉", pts: [[91.0, 24.6], [90.2, 24.4], [89.2, 23.6], [88.5, 22.9]] },
];
export const PART_NOTES = [
  [PART.y0, "蒙巴頓抵達，成為最後一任總督"], [ymd(1947, 6, 3), "分治計畫公布"], [PART.pk, "巴基斯坦獨立"],
  [PART.in, "印度獨立"], [PART.line, "雷德克里夫線公布；難民逃亡開始"], [ymd(1947, 10, 22), "喀什米爾戰爭（至 1949 年 1 月）"],
  [ymd(1948, 1, 30), "甘地在德里遇刺身亡"],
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
  { who: "莫罕達斯·甘地", where: 'India', how: "非暴力不合作運動：以非暴力方式進行公民不服從", when: "1930 年食鹽長征；1942 年退出印度運動" },
  { who: "小馬丁·路德·金恩", where: "美國", how: "非暴力的抵制、遊行與靜坐", when: "1955–1956 年蒙哥馬利；1963 年華盛頓" },
  { who: "尼爾森·曼德拉", where: "南非", how: "先是非暴力抗命，後轉為破壞行動（1961 年起）", when: "1962–1990 年入獄；1994 年擔任總統" },
];
export const MANDELA = { jailed: 1962, freed: ymd(1990, 2, 11), years: 27, president: 1994, sharpeville: ymd(1960, 3, 21), killed: 69, apartheid: 1948 };

// ---------- 8.8 the end of the Cold War: communist rule ends, 1989–1991 ----------
export const END = { y0: 1985, y1: ymd(1992, 6), soviet: ymd(1991, 12, 26) };
export const endYear = yearClock(END.y0, END.y1, 0.04, 0.84, 0.92);
// when each left communist rule or the Soviet Union (the republics: independence declared after the August coup,
// except Lithuania, March 1990, and Georgia, April 1991; Albania: the Democratic Party's election win, March 1992)
export const LEFT = [
  { c: ["波蘭"], y: ymd(1989, 6, 4), what: "波蘭：團結工聯橫掃開放的議席" }, { c: ["匈牙利"], y: ymd(1989, 10, 23), what: "匈牙利宣布成立共和國" },
  { c: ["德國"], part: eastG, y: ymd(1989, 11, 9), what: "東德：柏林圍牆開放" }, { c: ["保加利亞"], y: ymd(1989, 11, 10), what: "保加利亞：日夫科夫下台" },
  { c: ["斯洛伐克"], y: ymd(1989, 11, 17), what: "捷克斯洛伐克：天鵝絨革命" }, { c: ["羅馬尼亞"], y: ymd(1989, 12, 22), what: "羅馬尼亞：希奧塞古被推翻" },
  { c: ['Mongolia'], y: ymd(1990, 3, 9), what: "蒙古：政治局總辭" }, { c: ["立陶宛"], y: ymd(1990, 3, 11), what: "立陶宛宣布獨立" },
  { c: ["喬治亞"], y: ymd(1991, 4, 9), what: "喬治亞宣布獨立" }, { c: ["愛沙尼亞", "拉脫維亞"], y: ymd(1991, 8, 20), what: "政變失敗後：愛沙尼亞與拉脫維亞" },
  { c: ["烏克蘭"], y: ymd(1991, 8, 24), what: "烏克蘭宣布獨立" }, { c: ["白俄羅斯"], y: ymd(1991, 8, 25), what: "白俄羅斯宣布獨立" },
  { c: ["亞塞拜然", "烏茲別克", "吉爾吉斯"], y: ymd(1991, 8, 30), what: "亞塞拜然、烏茲別克、吉爾吉斯" }, { c: ["塔吉克"], y: ymd(1991, 9, 9), what: "塔吉克宣布獨立" },
  { c: ["亞美尼亞"], y: ymd(1991, 9, 21), what: "亞美尼亞宣布獨立" }, { c: ["土庫曼"], y: ymd(1991, 10, 27), what: "土庫曼宣布獨立" },
  { c: ["哈薩克"], y: ymd(1991, 12, 16), what: "哈薩克宣布獨立" }, { c: ["阿爾巴尼亞"], y: ymd(1992, 3, 22), what: "阿爾巴尼亞：共產黨在選舉中落敗" },
];
export const STILL = ['China', 'North Korea', 'Vietnam', 'Laos', "古巴"];   // communist rule went on
export const END_PINS = [
  { name: "格但斯克：團結工聯", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4 }, { name: "喀布爾：蘇軍撤離", y: ymd(1989, 2, 15), lon: 69.2, lat: 34.5 },
  { name: "天安門廣場", y: ymd(1989, 6, 4), lon: 116.4, lat: 39.9, pal: 'blue' }, { name: "柏林圍牆開放", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5 },
  { name: "莫斯科：八月政變失敗", y: ymd(1991, 8, 21), lon: 37.6, lat: 55.75 },
];
export const END_NOTES = [
  [END.y0, "戈巴契夫成為蘇聯領導人（3 月）"], [ymd(1986, 4, 26), "車諾比"], [ymd(1987, 12, 8), "中程飛彈條約"], [ymd(1989, 2, 15), "最後一批蘇軍撤出阿富汗"],
  ...LEFT.map(l => [l.y, l.what]).slice(0, 6), [ymd(1990, 10, 3), "德國統一"], ...LEFT.map(l => [l.y, l.what]).slice(6),
  [END.soviet, "蘇聯解體"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;

// ---------- 8.9 the unit on one strip: decolonization above, the Cold War below ----------
// k: dc decolonization and new states (red), rs resistance (dark), cw the Cold War and communism (blue)
export const TIME = { from: 1910, to: 2000, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "俄國革命", text: "布爾什維克在俄國掌權" },
  { y: 1930, k: 'rs', short: "食鹽長征", text: "甘地的食鹽長征" },
  { y: 1934, k: 'cw', short: "長征", text: "長征（1934–1935 年）" },
  { y: 1947, k: 'dc', short: 'India', text: "印度與巴基斯坦獨立；分治" },
  { y: 1948, k: 'rs', short: "種族隔離", text: "南非國民黨開始實行種族隔離" },
  { y: 1949, k: 'cw', short: "中華人民共和國、北約", text: "中華人民共和國；北約" },
  { y: 1950, k: 'cw', short: "韓戰", text: "韓戰（1950–1953 年）" },
  { y: 1955, k: 'dc', short: "萬隆", text: "萬隆會議" },
  { y: 1957, k: 'dc', short: 'Ghana', text: "迦納獨立" },
  { y: 1960, k: 'dc', short: "非洲年", text: "17 個非洲國家獨立" },
  { y: 1962, k: 'cw', short: "飛彈危機", text: "古巴飛彈危機" },
  { y: 1962, k: 'dc', short: "阿爾及利亞", text: "阿爾及利亞獨立" },
  { y: 1968, k: 'rs', short: "抗議運動", text: "從巴黎到布拉格再到墨西哥城的抗議浪潮" },
  { y: 1975, k: 'dc', short: "安哥拉", text: "葡萄牙帝國終結：安哥拉、莫三比克" },
  { y: 1975, k: 'cw', short: 'Saigon', text: "西貢陷落；越南在共產統治下統一" },
  { y: 1979, k: 'cw', short: "阿富汗", text: "蘇聯入侵阿富汗" },
  { y: 1989, k: 'cw', short: "牆", text: "柏林圍牆開放" },
  { y: 1990, k: 'rs', short: "曼德拉", text: "曼德拉在被關押 27 年後獲釋" },
  { y: 1991, k: 'cw', short: "蘇聯終結", text: "蘇聯解體" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "第一次世界大戰" }, { a: 1939, b: 1945, k: 'ink', name: "第二次世界大戰" },
  { a: 1947, b: 1991, k: 'cw', name: "冷戰" }, { a: 1945, b: 1975, k: 'dc', name: "獨立的大浪潮" },
];
