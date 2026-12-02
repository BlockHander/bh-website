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
const MON = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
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
export const RULER = { uk: "英国", fr: "法国", nl: "荷兰", pt: "葡萄牙", be: "比利时", it: "意大利(前殖民地)", es: "西班牙", us: "美国", jp: "日本(至 1945 年)", au: "澳大利亚", za: "南非" };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, state: o.state || c, ...o });
export const INDEP = [
  I("菲律宾", 1946, 'us'), I("约旦", 1946, 'uk'), I("叙利亚", 1946, 'fr'), I("黎巴嫩", 1943, 'fr'),
  I('India', 1947, 'uk'), I('Pakistan', 1947, 'uk'), I('Bangladesh', 1947, 'uk', 'neg', { state: 'Pakistan', note: "时称东巴基斯坦;1971 年起为孟加拉国" }),
  I('Myanmar', 1948, 'uk'), I('Sri Lanka', 1948, 'uk'), I("以色列", 1948, 'uk'), I('North Korea', 1948, 'jp'), I('South Korea', 1948, 'jp'),
  I("印度尼西亚", 1949, 'nl', 'arm'), I("利比亚", 1951, 'it'), I('Cambodia', 1953, 'fr'), I('Laos', 1953, 'fr'), I('Vietnam', 1954, 'fr', 'arm'),
  I("苏丹", 1956, 'uk'), I("南苏丹", 1956, 'uk', 'neg', { state: "苏丹", note: "苏丹的一部分;2011 年起为南苏丹" }), I("摩洛哥", 1956, 'fr'), I("突尼斯", 1956, 'fr'),
  I('Ghana', 1957, 'uk'), I("马来西亚", 1957, 'uk', 'neg', { label: "马来亚", part: ([lo]) => lo < 106 }), I("马来西亚", 1963, 'uk', 'neg', { label: "沙巴和砂拉越", part: ([lo]) => lo >= 106 }),
  I("几内亚", 1958, 'fr'),
  ...["喀麦隆", "多哥", "马达加斯加", "贝宁", "尼日尔", "布基纳法索", "科特迪瓦", "乍得", "中非共和国", "刚果", "加蓬", "塞内加尔", "马里", "毛里塔尼亚"].map(c => I(c, 1960, 'fr')),
  I("刚果民主共和国", 1960, 'be'), I("索马里", 1960, 'it'), I("索马里兰", 1960, 'uk', 'neg', { state: "索马里", note: "1960 年 7 月 1 日并入索马里" }), I('Nigeria', 1960, 'uk'), I("塞浦路斯", 1960, 'uk'),
  I("塞拉利昂", 1961, 'uk'), I("坦桑尼亚", 1961, 'uk', 'neg', { note: "时称坦噶尼喀;1964 年与桑给巴尔合并" }), I("科威特", 1961, 'uk'),
  I("阿尔及利亚", 1962, 'fr', 'arm'), I("乌干达", 1962, 'uk'), I("卢旺达", 1962, 'be'), I("布隆迪", 1962, 'be'),
  I("肯尼亚", 1963, 'uk'), I("马拉维", 1964, 'uk'), I("赞比亚", 1964, 'uk'), I("冈比亚", 1965, 'uk'),
  I("博茨瓦纳", 1966, 'uk'), I("莱索托", 1966, 'uk'), I("圭亚那", 1966, 'uk'),
  I("也门", 1967, 'uk', 'arm', { label: "南也门(亚丁)", part: ([lo]) => lo >= 45.5 }),
  I("赤道几内亚", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("卡塔尔", 1971, 'uk'), I("阿拉伯联合酋长国", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("安哥拉", 1975, 'pt', 'arm'), I("莫桑比克", 1975, 'pt', 'arm'), I("圣多美和普林西比", 1975, 'pt'),
  I("巴布亚新几内亚", 1975, 'au'), I("苏里南", 1975, 'nl'), I("吉布提", 1977, 'fr'), I("所罗门群岛", 1978, 'uk'),
  I("津巴布韦", 1980, 'uk', 'arm', { note: "1965 年,白人少数派统治的罗得西亚宣布独立" }), I("纳米比亚", 1990, 'za', 'arm'),
].filter(e => e.y >= 1945);
// still ruled from outside at the end of the run: Western Sahara (Spain left in 1976; Morocco holds most of it, its
// status disputed) and New Caledonia (France)
export const UNFREE = [{ c: 'W. Sahara', from: 'es', left: 1976 }, { c: "新喀里多尼亚", from: 'fr', left: Infinity }];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
// states (not tiles) independent since 1945 by year y, among those in `list` (the world map leaves out the smallest)
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => e.state)).size;
export const COVER = { y0: 1945, y1: 1990 };
export const coverYear = yearClock(COVER.y0, COVER.y1, 0.04, 0.82, 0.9);
// the cover readout's notes, by year
export const MILESTONES = [
  [1945, "联合国成立,有 51 个会员国"], [1947, "印度和巴基斯坦独立"], [1949, "印度尼西亚从荷兰手中赢得独立"],
  [1954, "法国在奠边府战败"], [1957, "加纳,撒哈拉以南非洲第一个独立国家"], [1960, "“非洲年”:17 个非洲国家独立"],
  [1962, "阿尔及利亚赢得对法战争"], [1964, "马拉维和赞比亚"], [1966, "博茨瓦纳和莱索托"], [1968, "斯威士兰、赤道几内亚"],
  [1971, "英国撤出海湾地区"], [1975, "葡萄牙帝国终结:安哥拉、莫桑比克"], [1980, "津巴布韦"], [1990, "纳米比亚,非洲最后一块殖民地"],
];

// ---------- 8.1 the empires in 1945, and their sea lanes ----------
export const EMPIRE = { run: RUN, laps: 2 };   // each ship sails its lane twice a run
// the lanes, [lon, lat] through the sea (London–Suez–Bombay–Singapore; Marseille–Algiers; Marseille–Dakar)
export const LANES = [
  { key: 'india', pal: 'red', name: "经苏伊士运河从伦敦到孟买和新加坡", pts: [[-1, 50.6], [-6, 48.5], [-10.5, 43.5], [-10, 38], [-6.5, 35.9], [0, 37], [8, 37.6], [14.5, 35.6], [24, 33.6], [32.3, 31.6], [33.2, 28], [36.5, 23], [40.5, 16.5], [43.5, 12.4], [48, 12.2], [56, 14], [65, 17], [72.6, 18.8], [74, 11], [77.5, 6.5], [81, 5.5], [92, 6], [97.5, 6.5], [100.5, 3.4], [103.8, 1.2]] },
  { key: 'algiers', pal: 'blue', name: "马赛到阿尔及尔", pts: [[5.4, 43.1], [5, 41], [4, 38.6], [3.1, 37]] },
  { key: 'dakar', pal: 'blue', name: "马赛到达喀尔", pts: [[5.4, 43.1], [3, 40.5], [-1, 37.4], [-5.8, 35.9], [-10, 34.5], [-13.5, 28.8], [-17.5, 21.5], [-17.8, 14.7]] },
];
export const WW2 = { indianArmy: 2.5, ukLoan: 3.75, unFounding: 51, charter: 1945 };   // Indian Army: about 2.5 million (largest volunteer army); US loan to Britain, 1946: $3.75 billion

// ---------- 8.2 the blocs, year by year (the alliances; communist states; the Non-Aligned founders) ----------
// side: w the United States and its allies, e the Soviet Union, its allies and other communist states, n non-aligned.
// Each step applies from its year (a later step wins); part splits a country's tiles (East and West Germany, North
// and South Vietnam). The non-aligned founders are the 25 states at Belgrade, 1961 (Cuba, also a founder, is drawn
// with the communist side).
export const SOVIET = ['Russia', "乌克兰", "白俄罗斯", "哈萨克斯坦", "乌兹别克斯坦", "土库曼斯坦", "吉尔吉斯斯坦", "塔吉克斯坦", "佐治亚", "亚美尼亚", "阿塞拜疆", "爱沙尼亚", "拉脱维亚", "立陶宛"];
const eastG = ([lo, la]) => lo >= 11.2 && la >= 50.3, westG = ll => !eastG(ll), northV = ([, la]) => la >= 17, southV = ll => !northV(ll);
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "苏联" }, { y: 1945, side: 'e', c: ['Mongolia'], why: "1924 年起为共产党统治" },
  { y: 1946, side: 'e', c: ["阿尔巴尼亚", "保加利亚"], why: "共产党统治" }, { y: 1947, side: 'e', c: ["波兰", "罗马尼亚"], why: "共产党统治" },
  { y: 1948, side: 'e', c: ["斯洛伐克"], why: "捷克斯洛伐克:共产党政变,1948 年 2 月" }, { y: 1949, side: 'e', c: ["匈牙利"], why: "共产党统治" },
  { y: 1949, side: 'e', c: ["德国"], part: eastG, why: "东德,1949 年 10 月" },
  { y: 1948, side: 'e', c: ['North Korea'], why: 'North Korea' }, { y: 1949, side: 'e', c: ['China'], why: "中华人民共和国成立,1949 年 10 月 1 日" },
  { y: 1954, side: 'e', c: ['Vietnam'], part: northV, why: "北越(日内瓦会议,1954 年)" }, { y: 1961, side: 'e', c: ["古巴"], why: "卡斯特罗宣布革命为社会主义性质" },
  { y: 1949, side: 'w', c: ['USA', "加拿大", 'United Kingdom', "法国", "比利时", "荷兰", "丹麦", "挪威", "冰岛", "意大利", "葡萄牙"], why: "北约,1949 年" },
  { y: 1951, side: 'w', c: ["澳大利亚", "新西兰"], why: "ANZUS(澳新美安全条约),1951 年" }, { y: 1951, side: 'w', c: ["日本", "菲律宾"], why: "与美国签订安全条约,1951 年" },
  { y: 1952, side: 'w', c: ["希腊", "土耳其"], why: "北约,1952 年" }, { y: 1953, side: 'w', c: ['South Korea'], why: "与美国签订防御条约,1953 年" },
  { y: 1954, side: 'w', c: ["泰国", 'Pakistan', 'Bangladesh'], why: "东南亚条约组织,1954 年" }, { y: 1954, side: 'w', c: ['Taiwan'], why: "与美国签订防御条约,1954 年" },
  { y: 1955, side: 'w', c: ["德国"], part: westG, why: "西德加入北约,1955 年" }, { y: 1955, side: 'w', c: ['Iran', "伊拉克"], why: "巴格达条约组织(中央条约组织),1955 年" },
  { y: 1955, side: 'w', c: ['Vietnam'], part: southV, why: "南越,受美国支持" },
  { y: 1961, side: 'n', c: ["阿富汗", "阿尔及利亚", 'Myanmar', 'Cambodia', 'Sri Lanka', "刚果民主共和国", "埃塞俄比亚", 'Ghana', "几内亚", 'India', "印度尼西亚", "伊拉克", "马里", "摩洛哥", "尼泊尔", "沙特阿拉伯", "索马里", "索马里兰", "苏丹", "南苏丹", "突尼斯", "埃及", "也门", "塞尔维亚", "克罗地亚", "波黑", "黑山"], why: "不结盟运动的创始国之一,1961 年贝尔格莱德" },
  { y: 1975, side: 'e', c: ['Vietnam', 'Laos', 'Cambodia'], why: "共产党取得胜利,1975 年" }, { y: 1975, side: 'e', c: ["安哥拉", "莫桑比克"], why: "马克思主义政府,获苏联和古巴援助" },
  { y: 1977, side: 'e', c: ["埃塞俄比亚"], why: "德格政权转向苏联" }, { y: 1978, side: 'e', c: ["阿富汗"], why: "共产党政变,1978 年;苏联入侵,1979 年" },
  { y: 1979, side: 'n', c: ['Iran', 'Pakistan', 'Bangladesh'], why: "退出中央条约组织,加入不结盟运动" }, { y: 1979, side: 'e', c: ["尼加拉瓜"], why: "桑地诺阵线夺取政权" },
  { y: 1982, side: 'w', c: ["西班牙"], why: "北约,1982 年" },
];
export const NAM = { founders: 25, today: 120, bandung: 1955, belgrade: 1961, bandungStates: 29 };
// proxy wars and crises, pinned from their start (Britannica). lon, lat: where the pin stands
export const PROXY = [
  { name: "柏林空运", a: 1948, b: 1949, lon: 13.4, lat: 52.5 }, { name: "朝鲜战争", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "越南战争", a: 1955, b: 1975, lon: 106.5, lat: 15.5 }, { name: "刚果危机", a: 1960, b: 1965, lon: 24, lat: -2 },
  { name: "古巴导弹危机", a: 1962, b: 1962, lon: -79.5, lat: 22 }, { name: "安哥拉内战", a: 1975, b: 2002, lon: 17.5, lat: -12.5 },
  { name: "苏联入侵阿富汗战争", a: 1979, b: 1989, lon: 67, lat: 34 }, { name: "尼加拉瓜反政府武装战争", a: 1981, b: 1990, lon: -85.5, lat: 12.8 },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "战时同盟破裂");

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
export const TREATIES = [[1963, "《部分禁止核试验条约》", "《禁止核试验条约》"], [1968, 'Non-Proliferation', 'NPT'], [1972, "第一阶段限制战略武器谈判", "第一阶段限制战略武器谈判"], [1987, 'INF', 'INF'], [1991, "《第一阶段削减战略武器条约》", "《第一阶段削减战略武器条约》"]];   // [year, name, short label]
export const FIRSTS = [[1945, "美国的原子弹(广岛、长崎)"], [1949, "苏联第一颗原子弹"], [1952, "美国第一颗氢弹"], [1957, "“斯普特尼克”"], [1962, "古巴导弹危机"], [1969, "登月"], [1983, "战略防御倡议"]];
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
  { name: "陕西根据地(延安)", d0: ymd(1935, 10), d1: ymd(1937, 1), seed: [108.6, 36.8], where: t => inChina(t) && Math.hypot(t.lon - 108.6, t.lat - 36.8) < 2.6 },
  { name: "东北", d0: ymd(1946, 3), d1: ymd(1948, 11), seed: [126.6, 45.8], where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "华北", d0: ymd(1945, 9), d1: ymd(1949, 2), seed: [108.6, 36.8], where: t => inChina(t) && t.lat >= 33.6 && t.lon >= 105 },
  { name: "长江流域(南京、上海)", d0: ymd(1949, 1), d1: ymd(1949, 8), seed: [117.5, 33.6], where: t => inChina(t) && t.lat >= 25.5 && t.lon >= 107 },
  { name: "西北和新疆", d0: ymd(1949, 8), d1: ymd(1949, 12), seed: [103.8, 36.1], where: t => inChina(t) && t.lat >= 33.6 },
  { name: "南方(广州、海南)", d0: ymd(1949, 8), d1: ymd(1950, 5), seed: [114, 25.5], where: t => inChina(t) && t.lon >= 107 },
  { name: "西南(重庆、成都)", d0: ymd(1949, 11), d1: ymd(1950, 3), seed: [106.5, 29.6], where: inChina },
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
  { name: "退居台湾的国民党", a: ymd(1945, 10, 25), b: Infinity, where: t => t.country === 'Taiwan' },
  { name: 'South Korea', a: ymd(1948, 8, 15), b: Infinity, where: t => t.country === 'South Korea' },
  { name: "南越", a: ymd(1954, 7, 21), b: ymd(1975, 4, 30), where: t => t.country === 'Vietnam' && t.lat < 17 },
];
export const JAPAN = [   // Japan's empire: [from, until] (the surrender, 15 August 1945)
  { name: "台湾(1895 年起)", a: 1900, b: ymd(1945, 8, 15), where: t => t.country === 'Taiwan' },
  { name: "朝鲜(1910 年起)", a: 1910, b: ymd(1945, 8, 15), where: t => t.country === 'North Korea' || t.country === 'South Korea' },
  { name: "东北(伪满洲国,1932 年起)", a: 1932, b: ymd(1945, 8, 15), where: t => inChina(t) && t.lat >= 40.8 && t.lon >= 118 },
  { name: "华东(1937 年起)", a: ymd(1937, 7, 7), b: ymd(1945, 8, 15), seed: [116.4, 39.9], spread: 1.3, where: t => inChina(t) && t.lon >= 110.5 && t.lat > 22 && t.lat < 40.8 },
  { name: "东南亚(1941–1942 年)", a: ymd(1941, 12, 8), b: ymd(1945, 8, 15), seed: [106, 15], spread: 0.45, where: t => ['Vietnam', 'Laos', 'Cambodia', "马来西亚", "新加坡", "印度尼西亚", "菲律宾", 'Myanmar', "文莱", 'Timor-Leste'].includes(t.country) },
];
// the Long March, October 1934 – October 1935 (Ruijin, the Xiang River, Zunyi, the Jinsha, Luding Bridge, the
// grasslands, Wuqi); about 86,000 set out and fewer than 10,000 arrived (estimates vary)
export const MARCH = { a: ymd(1934, 10, 16), b: ymd(1935, 10, 19), out: 86000, pts: [[116.0, 25.9], [114.3, 25.4], [111.6, 25.5], [110.9, 25.7], [109.3, 26.4], [107.6, 26.9], [106.9, 27.7], [105.8, 28.1], [104.2, 26.6], [102.6, 26.1], [102.2, 29.9], [102.7, 30.9], [102.4, 32.0], [102.6, 33.3], [103.9, 34.1], [106.0, 35.6], [108.2, 36.9]] };
export const marchU = y => smooth(MARCH.a, MARCH.b, y);
export const CHINA_PINS = [
  { name: "延安", y: ymd(1937, 1), lon: 109.5, lat: 36.6 }, { name: "北京", y: ymd(1949, 10, 1), lon: 116.4, lat: 39.9 },
  { name: 'Taipei', y: ymd(1949, 12, 7), lon: 121.5, lat: 25.0 }, { name: "平壤", y: ymd(1948, 9, 9), lon: 125.8, lat: 39.0 },
  { name: "奠边府", y: ymd(1954, 5, 7), lon: 103.0, lat: 21.4 }, { name: 'Saigon', y: ymd(1975, 4, 30), lon: 106.7, lat: 10.8 },
];
export const CHINA_NOTES = [
  [CHINA.y0, "共产党在江西被包围"], [MARCH.a, "长征开始"], [MARCH.b, "长征部队抵达陕西"],
  [ymd(1937, 7, 7), "日本侵华;内战暂时停火"], [ymd(1941, 12, 8), "日本占领东南亚"], [ymd(1945, 8, 15), "日本投降;内战重启"],
  [ymd(1948, 11), "共产党占领东北"], [ymd(1949, 10, 1), "毛泽东宣告中华人民共和国成立"], [ymd(1949, 12, 7), "国民党迁往台湾"],
  [ymd(1950, 6, 25), "朝鲜战争(1950–1953 年)"], [ymd(1951, 10), "解放军进入拉萨"], [ymd(1954, 5, 7), "奠边府:法国退出印度支那"],
  [1958, "大跃进(1958–1962 年)"], [1966, "文化大革命(1966–1976 年)"], [ymd(1975, 4, 30), "西贡陷落;老挝和柬埔寨转为共产党执政"],
];
export const LEAP = { deaths: [15, 45], from: 1958, to: 1962 };   // famine deaths, millions: estimates range from about 15 to 45

// ---------- 8.5 Africa's independence, and the UN's growth ----------
export const AFRICA = { y0: 1945, y1: 1992 };
export const afYear = yearClock(AFRICA.y0, AFRICA.y1, 0.03, 0.84, 0.92);
export const AF_OLD = ["埃及", "埃塞俄比亚", "厄立特里亚", "利比里亚", "南非"];   // independent before 1945 (Eritrea: federated with Ethiopia, 1952)
export const AF_ISLANDS = [["毛里求斯", 1968], ["佛得角", 1975], ["科摩罗", 1975], ["塞舌尔", 1976]];   // states the map's tiles are too coarse to draw
export const AF_LANDS = new Set(["阿尔及利亚", "突尼斯", "摩洛哥", "利比亚", "埃及", 'W. Sahara', "毛里塔尼亚", "马里", "尼日尔", "乍得", "苏丹", "南苏丹", "厄立特里亚", "塞内加尔", "布基纳法索", "埃塞俄比亚", "冈比亚", 'Nigeria', "喀麦隆", 'Guinea-Bissau', "几内亚", "吉布提", "贝宁", "索马里", 'Ghana', "多哥", "索马里兰", "科特迪瓦", "中非共和国", "塞拉利昂", "利比里亚", "肯尼亚", "刚果民主共和国", "乌干达", "刚果", "赤道几内亚", "加蓬", "圣多美和普林西比", "卢旺达", "坦桑尼亚", "布隆迪", "安哥拉", "赞比亚", "马拉维", "莫桑比克", "马达加斯加", "津巴布韦", "纳米比亚", "博茨瓦纳", "南非", 'eSwatini', "莱索托"]);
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
export const ALGERIA = { from: 1954, to: 1962, deaths: "数十万人(阿尔及利亚政府称 1.5百万)", pieds: "约 900,000" };   // pieds-noirs who left for France, 1962 (estimates vary)

// ---------- 8.6 partition, 1947: two states and the refugees between them ----------
export const PART = { y0: ymd(1947, 3), y1: ymd(1948, 3), line: ymd(1947, 8, 17), pk: ymd(1947, 8, 14), in: ymd(1947, 8, 15), displaced: [10, 20], mid: 15, dead: [0.2, 2] };   // millions; the Radcliffe line published 17 August
export const partYear = yearClock(PART.y0, PART.y1, 0.04, 0.84, 0.92);
// the refugee streams: red Muslims going to Pakistan, blue Hindus and Sikhs going to India ([lon, lat], start → end)
export const STREAMS = [
  { key: 'w-pk', pal: 'red', name: "穆斯林前往西巴基斯坦", pts: [[77.2, 28.6], [76.0, 30.3], [74.9, 31.6], [74.3, 31.5], [73.1, 31.4]] },
  { key: 'w-in', pal: 'blue', name: "印度教徒和锡克教徒前往印度", pts: [[73.0, 33.6], [73.6, 32.4], [74.3, 31.6], [74.9, 31.6], [76.4, 30.4]] },
  { key: 'e-pk', pal: 'red', name: "穆斯林前往东巴基斯坦", pts: [[88.4, 22.6], [88.9, 23.2], [89.6, 23.6], [90.4, 23.8]] },
  { key: 'e-in', pal: 'blue', name: "印度教徒前往西孟加拉", pts: [[91.0, 24.6], [90.2, 24.4], [89.2, 23.6], [88.5, 22.9]] },
];
export const PART_NOTES = [
  [PART.y0, "蒙巴顿作为末任总督抵达"], [ymd(1947, 6, 3), "印巴分治方案公布"], [PART.pk, "巴基斯坦独立"],
  [PART.in, "印度独立"], [PART.line, "拉德克利夫线公布;逃难开始"], [ymd(1947, 10, 22), "克什米尔战争(至 1949 年 1 月)"],
  [ymd(1948, 1, 30), "甘地在德里遇刺"],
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
  { who: "莫罕达斯·甘地", where: 'India', how: "坚持真理:非暴力的公民不服从", when: "食盐长征,1930 年;退出印度运动,1942 年" },
  { who: "小马丁·路德·金", where: "美国", how: "非暴力的抵制、游行和静坐", when: "蒙哥马利,1955–1956 年;华盛顿,1963 年" },
  { who: "纳尔逊·曼德拉", where: "南非", how: "非暴力反抗,继而转向破坏行动(1961 年起)", when: "1962–1990 年入狱;1994 年任总统" },
];
export const MANDELA = { jailed: 1962, freed: ymd(1990, 2, 11), years: 27, president: 1994, sharpeville: ymd(1960, 3, 21), killed: 69, apartheid: 1948 };

// ---------- 8.8 the end of the Cold War: communist rule ends, 1989–1991 ----------
export const END = { y0: 1985, y1: ymd(1992, 6), soviet: ymd(1991, 12, 26) };
export const endYear = yearClock(END.y0, END.y1, 0.04, 0.84, 0.92);
// when each left communist rule or the Soviet Union (the republics: independence declared after the August coup,
// except Lithuania, March 1990, and Georgia, April 1991; Albania: the Democratic Party's election win, March 1992)
export const LEFT = [
  { c: ["波兰"], y: ymd(1989, 6, 4), what: "波兰:团结工会横扫自由选举的议席" }, { c: ["匈牙利"], y: ymd(1989, 10, 23), what: "匈牙利宣布成立共和国" },
  { c: ["德国"], part: eastG, y: ymd(1989, 11, 9), what: "东德:柏林墙开放" }, { c: ["保加利亚"], y: ymd(1989, 11, 10), what: "保加利亚:日夫科夫下台" },
  { c: ["斯洛伐克"], y: ymd(1989, 11, 17), what: "捷克斯洛伐克:天鹅绒革命" }, { c: ["罗马尼亚"], y: ymd(1989, 12, 22), what: "罗马尼亚:齐奥塞斯库被推翻" },
  { c: ['Mongolia'], y: ymd(1990, 3, 9), what: "蒙古:政治局集体辞职" }, { c: ["立陶宛"], y: ymd(1990, 3, 11), what: "立陶宛宣布独立" },
  { c: ["佐治亚"], y: ymd(1991, 4, 9), what: "格鲁吉亚宣布独立" }, { c: ["爱沙尼亚", "拉脱维亚"], y: ymd(1991, 8, 20), what: "未遂政变之后:爱沙尼亚和拉脱维亚" },
  { c: ["乌克兰"], y: ymd(1991, 8, 24), what: "乌克兰宣布独立" }, { c: ["白俄罗斯"], y: ymd(1991, 8, 25), what: "白俄罗斯宣布独立" },
  { c: ["阿塞拜疆", "乌兹别克斯坦", "吉尔吉斯斯坦"], y: ymd(1991, 8, 30), what: "阿塞拜疆、乌兹别克斯坦、吉尔吉斯斯坦" }, { c: ["塔吉克斯坦"], y: ymd(1991, 9, 9), what: "塔吉克斯坦宣布独立" },
  { c: ["亚美尼亚"], y: ymd(1991, 9, 21), what: "亚美尼亚宣布独立" }, { c: ["土库曼斯坦"], y: ymd(1991, 10, 27), what: "土库曼斯坦宣布独立" },
  { c: ["哈萨克斯坦"], y: ymd(1991, 12, 16), what: "哈萨克斯坦宣布独立" }, { c: ["阿尔巴尼亚"], y: ymd(1992, 3, 22), what: "阿尔巴尼亚:共产党在选举中落败" },
];
export const STILL = ['China', 'North Korea', 'Vietnam', 'Laos', "古巴"];   // communist rule went on
export const END_PINS = [
  { name: "格但斯克:团结工会", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4 }, { name: "喀布尔:苏军撤离", y: ymd(1989, 2, 15), lon: 69.2, lat: 34.5 },
  { name: "天安门广场", y: ymd(1989, 6, 4), lon: 116.4, lat: 39.9, pal: 'blue' }, { name: "柏林墙开放", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5 },
  { name: "莫斯科:八月政变失败", y: ymd(1991, 8, 21), lon: 37.6, lat: 55.75 },
];
export const END_NOTES = [
  [END.y0, "戈尔巴乔夫成为苏联领导人(3 月)"], [ymd(1986, 4, 26), "切尔诺贝利"], [ymd(1987, 12, 8), "《中导条约》"], [ymd(1989, 2, 15), "最后一批苏军撤出阿富汗"],
  ...LEFT.map(l => [l.y, l.what]).slice(0, 6), [ymd(1990, 10, 3), "德国统一"], ...LEFT.map(l => [l.y, l.what]).slice(6),
  [END.soviet, "苏联解体"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;

// ---------- 8.9 the unit on one strip: decolonization above, the Cold War below ----------
// k: dc decolonization and new states (red), rs resistance (dark), cw the Cold War and communism (blue)
export const TIME = { from: 1910, to: 2000, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "俄国革命", text: "布尔什维克在俄国夺取政权" },
  { y: 1930, k: 'rs', short: "食盐长征", text: "甘地的食盐长征" },
  { y: 1934, k: 'cw', short: "长征", text: "长征(1934–1935 年)" },
  { y: 1947, k: 'dc', short: 'India', text: "印度和巴基斯坦独立;印巴分治" },
  { y: 1948, k: 'rs', short: "种族隔离", text: "南非国民党开始实行种族隔离" },
  { y: 1949, k: 'cw', short: "中华人民共和国,北约", text: "中华人民共和国成立;北约成立" },
  { y: 1950, k: 'cw', short: "朝鲜", text: "朝鲜战争(1950–1953 年)" },
  { y: 1955, k: 'dc', short: "万隆", text: "万隆会议" },
  { y: 1957, k: 'dc', short: 'Ghana', text: "加纳独立" },
  { y: 1960, k: 'dc', short: "非洲年", text: "17 个非洲国家独立" },
  { y: 1962, k: 'cw', short: "导弹危机", text: "古巴导弹危机" },
  { y: 1962, k: 'dc', short: "阿尔及利亚", text: "阿尔及利亚独立" },
  { y: 1968, k: 'rs', short: "抗议", text: "从巴黎到布拉格再到墨西哥城的抗议浪潮" },
  { y: 1975, k: 'dc', short: "安哥拉", text: "葡萄牙帝国终结:安哥拉、莫桑比克" },
  { y: 1975, k: 'cw', short: 'Saigon', text: "西贡陷落;越南在共产党领导下统一" },
  { y: 1979, k: 'cw', short: "阿富汗", text: "苏联入侵阿富汗" },
  { y: 1989, k: 'cw', short: "墙", text: "柏林墙开放" },
  { y: 1990, k: 'rs', short: "曼德拉", text: "曼德拉在狱中 27 年后获释" },
  { y: 1991, k: 'cw', short: "苏联终结", text: "苏联解体" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "第一次世界大战" }, { a: 1939, b: 1945, k: 'ink', name: "第二次世界大战" },
  { a: 1947, b: 1991, k: 'cw', name: "冷战" }, { a: 1945, b: 1975, k: 'dc', name: "独立的大浪潮" },
];
