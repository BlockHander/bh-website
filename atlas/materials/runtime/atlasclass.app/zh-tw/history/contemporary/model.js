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
const MON = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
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
export const SOVIET = ['Russia', "烏克蘭", "白俄羅斯", "愛沙尼亞", "拉脫維亞", "立陶宛", "摩爾多瓦", "喬治亞", "亞美尼亞", "亞塞拜然", "哈薩克"];
export const YUGO = ["斯洛維尼亞", "克羅埃西亞", 'Bosnia and Herz.', "塞爾維亞", "蒙特內哥羅", "科索沃", "馬其頓"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "蘇聯" }, { y: 1945, side: 'n', c: ["瑞典", "瑞士", "愛爾蘭", 'Spain'], why: "戰時中立：瑞典、瑞士、愛爾蘭、佛朗哥的西班牙" },
  { y: 1945, side: 'e', c: YUGO, why: "狄托的共產南斯拉夫" }, { y: 1946, side: 'e', c: ["阿爾巴尼亞", "保加利亞"], why: "阿爾巴尼亞與保加利亞：共產統治" },
  { y: 1947, side: 'e', c: ["波蘭", "羅馬尼亞"], why: "波蘭與羅馬尼亞：共產統治" }, { y: 1948, side: 'e', c: ["捷克", "斯洛伐克"], why: "捷克斯洛伐克：共產黨政變，1948 年 2 月" },
  { y: 1948, side: 'n', c: YUGO, why: "狄托與史達林決裂（1948 年 6 月）" }, { y: 1948, side: 'n', c: ["芬蘭"], why: "芬蘭與莫斯科的條約：中立，而非共產" },
  { y: 1949, side: 'e', c: ["匈牙利"], why: "匈牙利：人民共和國" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "東德，1949 年 10 月" },
  { y: 1949, side: 'w', c: ['United Kingdom', "法國", "比利時", "荷蘭", "丹麥", "挪威", "義大利", "葡萄牙"], why: "北約成立，1949 年 4 月" },
  { y: 1952, side: 'w', c: ["希臘", "土耳其"], why: "希臘與土耳其加入北約" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "西德加入北約；華沙公約組織起而對抗" },
  { y: 1955, side: 'n', c: ["奧地利"], why: "奧地利：結束佔領，成為中立國" }, { y: 1982, side: 'w', c: ['Spain'], why: "西班牙再度成為民主國家，加入北約" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "戰時同盟瓦解");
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
  { s: 'r', name: "從西西里到羅馬", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "義大利") && t.lat < 41.9 },
  { s: 'r', name: "義大利北部", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "義大利") },
  { s: 'r', name: "法國", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "法國") },
  { s: 'r', name: "比利時", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "比利時") },
  { s: 'r', name: "荷蘭", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "荷蘭") },
  { s: 'b', name: "東德", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "西德", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "奧地利西部", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "奧地利") && t.lon < 14.3 },
  { s: 'b', name: "奧地利東部（維也納）", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "奧地利") },
  { s: 'r', name: "波希米亞西部（皮爾森）", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "捷克") && t.lon < 13.5 },
  { s: 'b', name: "波希米亞與摩拉維亞（布拉格）", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "捷克") },
  { s: 'r', name: "丹麥", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "丹麥") },
  { s: 'r', name: "挪威（德軍投降）", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "挪威") },
  { s: 'r', name: "希臘", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "希臘") },
  { s: 'b', name: "烏克蘭", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "烏克蘭") },
  { s: 'b', name: "白俄羅斯（巴格拉基昂行動）", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "白俄羅斯") },
  { s: 'b', name: "摩爾多瓦", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "摩爾多瓦") },
  { s: 'b', name: "愛沙尼亞", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "愛沙尼亞") },
  { s: 'b', name: "拉脫維亞", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "拉脫維亞") },
  { s: 'b', name: "立陶宛", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "立陶宛") },
  { s: 'b', name: "波蘭", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "波蘭") },
  { s: 'b', name: "羅馬尼亞", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "羅馬尼亞") },
  { s: 'b', name: "保加利亞", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "保加利亞") },
  { s: 'b', name: "匈牙利（布達佩斯，1945 年 2 月）", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "匈牙利") },
  { s: 'b', name: "斯洛伐克", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "斯洛伐克") },
  { s: 'd', name: "南斯拉夫（狄托的游擊隊，與紅軍在貝爾格勒會合）", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "阿爾巴尼亞（當地游擊隊）", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "阿爾巴尼亞") },
];
export const WAR_NOTES = [
  [WAR.y0, "紅軍已在史達林格勒與庫爾斯克獲勝"], [ymd(1943, 7, 10), "盟軍在西西里登陸"], [ymd(1944, 6, 4), "羅馬被攻佔"],
  [ymd(1944, 6, 6), "D 日：諾曼第登陸"], [ymd(1944, 6, 22), "巴格拉基昂行動粉碎德軍中央集團軍群"], [ymd(1944, 8, 25), "巴黎解放"],
  [ymd(1944, 8, 23), "羅馬尼亞倒戈"], [ymd(1944, 10, 20), "貝爾格勒被攻佔"], [ymd(1945, 1, 17), "紅軍攻佔華沙"],
  [ymd(1945, 2, 4), "雅爾達：羅斯福、邱吉爾與史達林會面"], [ymd(1945, 4, 13), "維也納落入紅軍之手"], [ymd(1945, 4, 25), "兩軍在易北河畔的托爾高會師"],
  [ymd(1945, 5, 2), "柏林投降"], [ymd(1945, 5, 8), "德國投降：歐戰勝利日"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("法國", 1085, 691, 520), A("西德", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("義大利", 594, 405, 205, { note: "連同的里雅斯特" }), A("荷蘭", 471, 302, 355), A("比利時", 195, 222, 360, { note: "連同盧森堡" }),
  A("奧地利", 232, 166, 70), A("丹麥", 103, 87, 195), A("希臘", 175, 156, 45), A("挪威", 82, 90, 200), A("瑞典", 39, 48, 260),
  A("土耳其", 28, 59, 50), A("愛爾蘭", 88, 45, 0), A("葡萄牙", 0, 0, 70), A("冰島", 6, 22, 15, { off: true }),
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
export const REFUSED = ["波蘭", "捷克", "斯洛伐克", "匈牙利", "羅馬尼亞", "保加利亞", "阿爾巴尼亞", "芬蘭", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "烏茲別克", "土庫曼", "吉爾吉斯", "塔吉克", "蒙古"], why: "蘇聯與蒙古" },
  { y: 1947, side: 'e', c: ["波蘭", "羅馬尼亞", "保加利亞", "阿爾巴尼亞"], why: "東歐的共產統治" }, { y: 1948, side: 'e', c: ["捷克", "斯洛伐克", "北韓"], why: "捷克斯洛伐克；北韓" },
  { y: 1949, side: 'e', c: ["匈牙利", 'China'], why: "中華人民共和國" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "東德" },
  { y: 1949, side: 'w', c: ['USA', "加拿大", 'United Kingdom', "法國", "比利時", "荷蘭", "丹麥", "挪威", "冰島", "義大利", "葡萄牙"], why: "北約，1949 年 4 月" },
  { y: 1951, side: 'w', c: ["澳洲", "紐西蘭", "日本", "菲律賓"], why: "《澳紐美安全條約》與美日條約，1951 年" }, { y: 1952, side: 'w', c: ["希臘", "土耳其"], why: "希臘與土耳其加入北約" },
  { y: 1953, side: 'w', c: ["南韓"], why: "韓戰停戰協定；美國與南韓的條約" }, { y: 1954, side: 'e', c: ["越南"], part: ([, la]) => la >= 17, why: "北越（日內瓦，1954 年）" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "西德加入北約；華沙公約組織" },
  { y: 1961, side: 'n', c: ["印度", "印尼", "埃及", "迦納", "塞爾維亞", "克羅埃西亞", 'Bosnia and Herz.', "蒙特內哥羅", "阿富汗", "緬甸", "斯里蘭卡", "衣索比亞", "阿爾及利亞", "摩洛哥", "突尼西亞", "馬利", "幾內亞", "蘇丹", "沙烏地阿拉伯", "伊拉克", "葉門", "索馬利亞", "尼泊爾", "柬埔寨", "剛果民主共和國"], why: "不結盟運動，貝爾格勒，1961 年" },
  { y: 1961, side: 'e', c: ["古巴"], why: "卡斯楚宣布古巴為社會主義國家" }, { y: 1975, side: 'e', c: ["越南", "寮國", "安哥拉", "莫三比克"], why: "印度支那的共產黨勝利；安哥拉、莫三比克" },
  { y: 1978, side: 'e', c: ["阿富汗"], why: "阿富汗：共產黨政變；蘇聯於 1979 年 12 月入侵" }, { y: 1982, side: 'w', c: ['Spain'], why: "西班牙加入北約" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "戰時盟友反目");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "柏林封鎖", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "韓戰", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "蘇伊士與匈牙利", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "古巴飛彈危機", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "越戰", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "贖罪日戰爭", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "安哥拉內戰", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "蘇聯入侵阿富汗之戰", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "兩個德國：每週有數千人逃往西方"], [ymd(1953, 6, 17), "東德的起義被鎮壓"], [ymd(1958, 11, 10), "赫魯雪夫要求西方撤出柏林"],
  [WALL.up, "1961 年 8 月 13 日：先是鐵絲網，後是水泥牆，圍住西柏林"], [ymd(1961, 10, 27), "美國與蘇聯坦克在查理檢查哨對峙"], [WALL.kennedy, "甘迺迪在西柏林：「我是柏林人」（Ich bin ein Berliner）"],
  [ymd(1972, 12, 21), "兩個德國互相承認（《基本條約》）"], [WALL.reagan, "雷根在布蘭登堡門"], [ymd(1989, 9, 11), "匈牙利向奧地利開放邊界"],
  [WALL.open, "1989 年 11 月 9 日:圍牆開放"], [WALL.unity, "德國統一"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "東德", when: "1953 年 6 月", what: "因工作定額而起的罷工與起義", end: "被蘇聯坦克鎮壓" },
  { where: "波蘭（波茲南）", when: "1956 年 6 月至 10 月", what: "工人起義；哥穆爾卡重新上台", end: "陣營內的改革" },
  { where: "匈牙利", when: "1956 年 10 月至 11 月", what: "納吉·伊姆雷宣布退出華沙公約組織", end: "蘇聯入侵；納吉於 1958 年被處決" },
  { where: "捷克斯洛伐克", when: "1968 年 1 月至 8 月", what: "杜布切克的「帶有人性面孔的社會主義」", end: "華沙公約組織入侵，8 月 20–21 日" },
  { where: "波蘭", when: '1980–1981', what: "團結工聯，一個自由工會", end: "戒嚴令，1981 年 12 月" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "斯洛維尼亞", y: ymd(1991, 6, 25), how: "十日戰爭" }, { c: "克羅埃西亞", y: ymd(1991, 6, 25), how: "與塞族叛軍及南斯拉夫軍隊交戰，至 1995 年" },
  { c: "馬其頓", y: ymd(1991, 9, 8), how: "一次和平的投票" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "戰爭，1992–1995 年" },
  { c: "蒙特內哥羅", y: ymd(2006, 6, 3), how: "一次公民投票" }, { c: "科索沃", y: ymd(2008, 2, 17), how: "歷經戰爭（1998–1999）與聯合國管理之後", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "武科瓦爾", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "歷經 87 天圍城後陷落" },
  { name: "塞拉耶佛", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "1992 年 4 月至 1996 年 2 月被圍" },
  { name: "斯雷布雷尼察", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "約 8,000 名波士尼亞穆斯林男子與男孩遭殺害" },
  { name: "貝爾格勒", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "北約轟炸南斯拉夫，1999 年 3 月至 6 月" },
  { name: "普里什蒂納", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "北約與聯合國接管科索沃" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "南斯拉夫共產主義者聯盟解體；各共和國舉行自由選舉"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "波士尼亞與赫塞哥維納" : e.c}宣布獨立`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "《岱頓協議》結束波士尼亞戰爭"], [ymd(2001, 4, 1), "米洛舍維奇被捕；移交海牙"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "北愛爾蘭", who: "愛爾蘭共和軍與效忠派準軍事組織", when: '1968–1998', end: "《耶穌受難日協議》，1998 年", dead: "約 3,500" },
  { where: "巴斯克地區", who: 'ETA', when: '1959–2018', end: "「埃塔」於 2011 年結束武裝行動，2018 年解散", dead: "逾 800" },
  { where: "車臣", who: "車臣分離主義者對抗俄羅斯", when: '1994–1996, 1999–2009', end: "格羅茲尼被毀；俄羅斯恢復控制", dead: "數萬" },
  { where: "比利時", who: "法蘭德斯與瓦隆政黨", when: "自 1960 年代起", end: "1993 年成為聯邦國家，過程和平", dead: '—' },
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
export const GROW_MARKS = [[1957, "羅馬"], [1973, "石油危機"], [1979, "柴契爾"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "英國：貝弗里奇報告", when: 1942 }, { what: "法國：社會安全制度", when: 1945 }, { what: "英國：國民保健署", when: 1948 },
  { what: "西德：「社會市場經濟」", when: 1949 }, { what: "瑞典：「人民之家」（folkhemmet）", when: "自 1932 年起" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["波蘭"], y: ymd(1989, 6, 4), what: "波蘭：團結工聯橫掃開放的議席" }, { c: ["匈牙利"], y: ymd(1989, 10, 23), what: "匈牙利宣布成立共和國" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "東德：柏林圍牆開放" }, { c: ["保加利亞"], y: ymd(1989, 11, 10), what: "保加利亞：日夫科夫下台" },
  { c: ["捷克", "斯洛伐克"], y: ymd(1989, 11, 17), what: "捷克斯洛伐克：天鵝絨革命" }, { c: ["羅馬尼亞"], y: ymd(1989, 12, 22), what: "羅馬尼亞：希奧塞古被推翻" },
  { c: ["立陶宛"], y: ymd(1990, 3, 11), what: "立陶宛宣布獨立" }, { c: ["喬治亞"], y: ymd(1991, 4, 9), what: "喬治亞宣布獨立" },
  { c: ["愛沙尼亞"], y: ymd(1991, 8, 20), what: "政變失敗後：愛沙尼亞" }, { c: ["拉脫維亞"], y: ymd(1991, 8, 21), what: "拉脫維亞" },
  { c: ["烏克蘭"], y: ymd(1991, 8, 24), what: "烏克蘭宣布獨立" }, { c: ["白俄羅斯"], y: ymd(1991, 8, 25), what: "白俄羅斯宣布獨立" },
  { c: ["摩爾多瓦"], y: ymd(1991, 8, 27), what: "摩爾多瓦宣布獨立" }, { c: ["亞塞拜然"], y: ymd(1991, 8, 30), what: "亞塞拜然宣布獨立" },
  { c: ["亞美尼亞"], y: ymd(1991, 9, 21), what: "亞美尼亞宣布獨立" }, { c: ["哈薩克"], y: ymd(1991, 12, 16), what: "哈薩克宣布獨立" },
  { c: ["阿爾巴尼亞"], y: ymd(1992, 3, 22), what: "阿爾巴尼亞：共產黨在選舉中落敗" },
];
export const FALL_PINS = [
  { name: "格但斯克", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "團結工聯，1980 年" }, { name: "柏林", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "圍牆開放" },
  { name: "布拉格", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "天鵝絨革命" }, { name: "提米什瓦拉", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "羅馬尼亞起義爆發" },
  { name: "維爾紐斯", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "蘇聯軍隊殺害 14 人" }, { name: "莫斯科", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "八月政變失敗" },
];
export const FALL_NOTES = [
  [FALL.y0, "戈巴契夫的改革；波蘭的罷工"], [ymd(1989, 2, 6), "波蘭圓桌會議"], [ymd(1989, 9, 11), "匈牙利向奧地利開放邊界"],
  [ymd(1989, 10, 9), "70,000 人在萊比錫遊行"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "德國統一"], [FALL.soviet, "蘇聯解體"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("芬蘭", 1906), V1("挪威", 1913), V1("丹麥", 1915), V1(['Russia', "烏克蘭", "白俄羅斯"], 1917), V1(["愛沙尼亞", "拉脫維亞", "立陶宛"], 1918),
  V1("波蘭", 1918), V1('Germany', 1918), V1("奧地利", 1918), V1('United Kingdom', 1928, 1918), V1("愛爾蘭", 1922, 1918),
  V1("荷蘭", 1919), V1("瑞典", 1919), V1(["捷克", "斯洛伐克"], 1920), V1('Spain', 1931), V1("土耳其", 1934),
  V1("法國", 1944), V1("義大利", 1945), V1("比利時", 1948), V1("希臘", 1952), V1("瑞士", 1971), V1("葡萄牙", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " 和其他" : ''}：平等投票權`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}：首次有限度的投票`])].sort((a, b) => a[0] - b[0]), y, "歐洲沒有任何女性能在全國選舉中投票");
export const WOMEN = [
  { who: "瑪格麗特·柴契爾", what: "英國首相", when: '1979–1990' },
  { who: "瑪麗·羅賓遜", what: "愛爾蘭總統", when: '1990–1997' },
  { who: "艾迪特·克勒松", what: "法國總理", when: '1991–1992' },
  { who: "安格拉·梅克爾", what: "德國總理", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "英國", fr: "法國", nl: "荷蘭", be: "比利時", pt: "葡萄牙", it: "義大利", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("約旦", 1946, 'uk'), I("敘利亞", 1946, 'fr'), I("印度", 1947, 'uk'), I("巴基斯坦", 1947, 'uk'), I("孟加拉", 1947, 'uk', 'neg', { note: "當時稱為東巴基斯坦" }),
  I("緬甸", 1948, 'uk'), I("斯里蘭卡", 1948, 'uk'), I("印尼", 1949, 'nl', 'arm'), I("利比亞", 1951, 'it'), I("柬埔寨", 1953, 'fr'), I("寮國", 1953, 'fr'),
  I("越南", 1954, 'fr', 'arm'), I("蘇丹", 1956, 'uk'), I("南蘇丹", 1956, 'uk'), I("摩洛哥", 1956, 'fr'), I("突尼西亞", 1956, 'fr'), I("迦納", 1957, 'uk'),
  I("馬來西亞", 1957, 'uk'), I("幾內亞", 1958, 'fr'),
  ...["喀麥隆", "多哥", "馬達加斯加", "貝南", "尼日", "布吉納法索", "象牙海岸", "查德", "中非共和國", "剛果", "加彭", "塞內加爾", "馬利", "茅利塔尼亞"].map(c => I(c, 1960, 'fr')),
  I("剛果民主共和國", 1960, 'be'), I("索馬利亞", 1960, 'it'), I("索馬利蘭", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("獅子山", 1961, 'uk'), I("坦尚尼亞", 1961, 'uk'),
  I("阿爾及利亞", 1962, 'fr', 'arm'), I("烏干達", 1962, 'uk'), I("蒲隆地", 1962, 'be'), I("肯亞", 1963, 'uk'), I("馬拉威", 1964, 'uk'), I("尚比亞", 1964, 'uk'), I("甘比亞", 1965, 'uk'),
  I("波札那", 1966, 'uk'), I("賴索托", 1966, 'uk'), I("蓋亞那", 1966, 'uk'), I("葉門", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "南葉門（亞丁）" }),
  I("赤道幾內亞", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("卡達", 1971, 'uk'), I("阿拉伯聯合大公國", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("安哥拉", 1975, 'pt', 'arm'), I("莫三比克", 1975, 'pt', 'arm'), I("蘇利南", 1975, 'nl'), I("吉布地", 1977, 'fr'), I("索羅門群島", 1978, 'uk'),
  I("辛巴威", 1980, 'uk', 'arm', { note: "在白人少數統治的羅得西亞戰爭之後" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "巴基斯坦", 'S. Sudan': "蘇丹", Somaliland: "索馬利亞" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "帝國版圖最大之時，統治者卻被戰爭拖垮"], [1947, "印度與巴基斯坦獨立"], [1949, "印尼贏得對荷蘭的戰爭"],
  [1954, "法國在奠邊府戰敗；阿爾及利亞戰爭開始"], [1956, "蘇伊士：英法被迫撤軍"], [1957, "迦納，撒哈拉以南非洲的第一個獨立國家"],
  [1960, "「非洲年」"], [1962, "阿爾及利亞贏得對法戰爭"], [1967, "英國撤出亞丁"], [1971, "英國撤出波斯灣"],
  [1975, "葡萄牙帝國終結：安哥拉、莫三比克"], [1980, "辛巴威"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "約 800,000", settlers: "約一百萬" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["法國", 'Germany', "義大利", "比利時", "荷蘭"], off: ["盧森堡"], part: { Germany: ll => !eastG(ll) }, what: "六國創立煤鋼共同體" },
  { y: 1973, c: ['United Kingdom', "愛爾蘭", "丹麥"], what: "英國、愛爾蘭與丹麥加入" }, { y: 1981, c: ["希臘"], what: "希臘加入" },
  { y: 1986, c: ['Spain', "葡萄牙"], what: "西班牙與葡萄牙加入" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "東德透過統一加入", noCount: true },
  { y: 1995, c: ["奧地利", "芬蘭", "瑞典"], what: "奧地利、芬蘭與瑞典加入" },
  { y: ymd(2004, 5, 1), c: ["波蘭", "捷克", "斯洛伐克", "匈牙利", "斯洛維尼亞", "愛沙尼亞", "拉脫維亞", "立陶宛", "賽普勒斯"], off: ["馬爾他"], what: "十國加入，其中八國曾是共產國家" },
  { y: 2007, c: ["羅馬尼亞", "保加利亞"], what: "羅馬尼亞與保加利亞加入" }, { y: ymd(2013, 7, 1), c: ["克羅埃西亞"], what: "克羅埃西亞加入" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "《舒曼宣言》，1950 年 5 月 9 日"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "《羅馬條約》：共同市場"], [ymd(1993, 11, 1), "《馬斯垂克條約》：歐洲聯盟"],
  [1995, "申根區開放邊界"], [1999, "歐元，先用於銀行（硬幣與紙鈔於 2002 年）"], [BREXIT.vote, `英國投票脫離，${BREXIT.leave}%`], [BREXIT.left, "英國脫離"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "土耳其到西德（1961 年協議）", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "阿爾及利亞到法國", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "摩洛哥到法國、比利時與荷蘭", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "葡萄牙到法國", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "義大利南部到瑞士與西德", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "加勒比海地區到英國（自 1948 年起）", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "敘利亞經巴爾幹路線到德國，2015 年", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["義大利", 1955], ['Spain', 1960], ["希臘", 1960], ["土耳其", 1961], ["摩洛哥", 1963], ["葡萄牙", 1964], ["突尼西亞", 1965], ["南斯拉夫", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "國民陣線（法國）", founded: 1972, mark: "尚-馬利·勒朋進入總統選舉決選，2002 年" },
  { party: "自由黨（奧地利）", founded: 1956, mark: "在約爾格·海德的影響下加入政府，2000 年" },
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
  [1928, 'penicillin', "亞歷山大·弗萊明發現盤尼西林（1940 年代起大量生產）"], [1948, 'NHS', "英國國民保健署：全民免費醫療"],
  [1961, "避孕藥", "口服避孕藥在西德與英國上市"], [1967, "墮胎法", "英國的《墮胎法》；法國允許避孕"],
  [1978, 'IVF', "路易絲·布朗，第一個以試管嬰兒技術受孕的嬰兒，在英國出生"], [1996, "桃莉", "桃莉羊，第一隻由成體細胞複製出的哺乳動物"],
  [2003, 'genome', "人類基因體定序完成"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["英國（不含北愛爾蘭）", 1967], ["法國（《韋伊法》）", 1975], ["西德", 1976], ["義大利", 1978], ["愛爾蘭（公民投票）", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "BBC 廣播", text: "英國廣播公司開始播音" },
  { y: 1936, k: 'tc', short: "BBC 電視", text: "BBC 開始定期播送電視節目" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "隨著可口可樂擴張，法國批評者抨擊「可口可樂殖民」" },
  { y: 1956, k: 'tc', short: "歐洲歌唱大賽", text: "首屆歐洲歌唱大賽，向整個西歐轉播" },
  { y: 1962, k: 'tc', short: "電星衛星", text: "第一次經由衛星橫越大西洋的電視直播" },
  { y: 1972, k: 'gr', short: "《成長的極限》", text: "羅馬俱樂部的報告警告地球資源將被耗盡" },
  { y: 1983, k: 'gr', short: "綠黨", text: "西德綠黨進入聯邦議院（5.6%，27 席）" },
  { y: 1989, k: 'tc', short: "全球資訊網", text: "提姆·柏納斯-李在 CERN 提出全球資訊網" },
  { y: 1990, k: 'us', short: "莫斯科的麥當勞", text: "麥當勞在莫斯科開幕" },
  { y: 1991, k: 'tc', short: 'GSM', text: "首通 GSM 行動電話，在芬蘭" },
  { y: 1992, k: 'us', short: "歐洲迪士尼", text: "歐洲迪士尼在巴黎郊外開幕" },
  { y: 1995, k: 'tc', short: 'WTO', text: "世界貿易組織取代關貿總協定" },
  { y: 1997, k: 'gr', short: "京都", text: "規範溫室氣體的《京都議定書》" },
  { y: 1999, k: 'gr', short: "米洛", text: "法國農民拆毀米洛的一家麥當勞" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "智慧型手機：網路隨身帶著走" },
  { y: 2015, k: 'gr', short: "巴黎", text: "《巴黎氣候協定》" },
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
  { k: "視覺藝術", items: "立體主義（畢卡索、布拉克，自 1907 年起）、未來主義（1909）、達達主義（蘇黎世，1916）、超現實主義（1924）、抽象表現主義、普普藝術" },
  { k: 'architecture', items: "包浩斯（威瑪，1919）、現代主義（柯比意）、後現代主義" },
  { k: 'music', items: "史特拉汶斯基的《春之祭》（巴黎，1913）、荀白克的十二音列技法、理查·史特勞斯" },
  { k: 'writers', items: "卡夫卡、喬伊斯（《尤利西斯》，1922）、吳爾芙、雷馬克（《西線無戰事》，1929）、沙特" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "革命", text: "布爾什維克在俄國掌權" },
  { y: 1945, k: 'cw', short: "雅爾達", text: "雅爾達；歐洲在軍隊會師之處被劃分" },
  { y: 1948, k: 'eu', short: "馬歇爾", text: "馬歇爾計畫開始" },
  { y: 1949, k: 'cw', short: 'NATO', text: "北約；兩個德國" },
  { y: 1949, k: 'so', short: "第二性", text: "波娃的《第二性》" },
  { y: 1956, k: 'cw', short: "匈牙利", text: "匈牙利起義被鎮壓" },
  { y: 1957, k: 'eu', short: "羅馬", text: "《羅馬條約》" },
  { y: 1961, k: 'cw', short: "牆", text: "柏林圍牆" },
  { y: 1962, k: 'so', short: "梵蒂岡第二次大公會議", text: "第二次梵蒂岡大公會議開幕" },
  { y: 1962, k: 'eu', short: "阿爾及利亞", text: "阿爾及利亞獨立" },
  { y: 1968, k: 'so', short: '1968', text: "1968 年 5 月的巴黎；布拉格之春" },
  { y: 1973, k: 'eu', short: "石油危機", text: "石油危機終結繁榮" },
  { y: 1979, k: 'so', short: "柴契爾", text: "柴契爾，英國第一位女首相" },
  { y: 1989, k: 'cw', short: '1989', text: "東歐共產統治結束" },
  { y: 1991, k: 'cw', short: "蘇聯終結", text: "蘇聯解體；南斯拉夫的戰爭" },
  { y: 1993, k: 'eu', short: "馬斯垂克", text: "歐洲聯盟" },
  { y: 2004, k: 'eu', short: "擴大", text: "十個新成員國，其中八國曾是共產國家" },
  { y: 2015, k: 'so', short: "庇護", text: "超過一百萬名尋求庇護者" },
  { y: 2020, k: 'eu', short: "英國脫歐", text: "英國退出歐盟" },
  { y: 2022, k: 'cw', short: "烏克蘭", text: "俄羅斯入侵烏克蘭" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "第一次世界大戰" }, { a: 1939, b: 1945, k: 'ink', name: "第二次世界大戰" },
  { a: 1947, b: 1991, k: 'cw', name: "冷戰" }, { a: 1950, b: 1973, k: 'so', name: "繁榮" }, { a: 1993, b: 2025, k: 'eu', name: "歐洲聯盟" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
