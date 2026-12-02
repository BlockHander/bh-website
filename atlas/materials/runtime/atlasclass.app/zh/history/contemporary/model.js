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
const MON = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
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
export const SOVIET = ['Russia', "乌克兰", "白俄罗斯", "爱沙尼亚", "拉脱维亚", "立陶宛", "摩尔多瓦", "佐治亚", "亚美尼亚", "阿塞拜疆", "哈萨克斯坦"];
export const YUGO = ["斯洛文尼亚", "克罗地亚", 'Bosnia and Herz.', "塞尔维亚", "黑山", "科索沃", "马其顿"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "苏联" }, { y: 1945, side: 'n', c: ["瑞典", "瑞士", "爱尔兰", 'Spain'], why: "战争中保持中立：瑞典、瑞士、爱尔兰、佛朗哥的西班牙" },
  { y: 1945, side: 'e', c: YUGO, why: "铁托的共产主义南斯拉夫" }, { y: 1946, side: 'e', c: ["阿尔巴尼亚", "保加利亚"], why: "阿尔巴尼亚和保加利亚：共产党执政" },
  { y: 1947, side: 'e', c: ["波兰", "罗马尼亚"], why: "波兰和罗马尼亚：共产党执政" }, { y: 1948, side: 'e', c: ["捷克", "斯洛伐克"], why: "捷克斯洛伐克：共产党政变，1948年2月" },
  { y: 1948, side: 'n', c: YUGO, why: "铁托与斯大林决裂（1948年6月）" }, { y: 1948, side: 'n', c: ["芬兰"], why: "芬兰与莫斯科签订条约：中立，而非共产主义" },
  { y: 1949, side: 'e', c: ["匈牙利"], why: "匈牙利：人民共和国" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "东德,1949 年 10 月" },
  { y: 1949, side: 'w', c: ['United Kingdom', "法国", "比利时", "荷兰", "丹麦", "挪威", "意大利", "葡萄牙"], why: "北约成立，1949年4月" },
  { y: 1952, side: 'w', c: ["希腊", "土耳其"], why: "希腊和土耳其加入北约" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "西德加入北约；华沙条约组织作出回应" },
  { y: 1955, side: 'n', c: ["奥地利"], why: "奥地利：占领结束，保持中立" }, { y: 1982, side: 'w', c: ['Spain'], why: "西班牙重归民主，加入北约" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "战时同盟破裂");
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
  { s: 'r', name: "从西西里到罗马", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "意大利") && t.lat < 41.9 },
  { s: 'r', name: "意大利北部", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "意大利") },
  { s: 'r', name: "法国", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "法国") },
  { s: 'r', name: "比利时", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "比利时") },
  { s: 'r', name: "荷兰", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "荷兰") },
  { s: 'b', name: "德国东部", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "德国西部", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "奥地利西部", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "奥地利") && t.lon < 14.3 },
  { s: 'b', name: "奥地利东部（维也纳）", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "奥地利") },
  { s: 'r', name: "波希米亚西部（皮尔森）", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "捷克") && t.lon < 13.5 },
  { s: 'b', name: "波希米亚和摩拉维亚（布拉格）", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "捷克") },
  { s: 'r', name: "丹麦", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "丹麦") },
  { s: 'r', name: "挪威（德军投降）", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "挪威") },
  { s: 'r', name: "希腊", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "希腊") },
  { s: 'b', name: "乌克兰", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "乌克兰") },
  { s: 'b', name: "白俄罗斯（巴格拉季昂行动）", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "白俄罗斯") },
  { s: 'b', name: "摩尔多瓦", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "摩尔多瓦") },
  { s: 'b', name: "爱沙尼亚", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "爱沙尼亚") },
  { s: 'b', name: "拉脱维亚", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "拉脱维亚") },
  { s: 'b', name: "立陶宛", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "立陶宛") },
  { s: 'b', name: "波兰", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "波兰") },
  { s: 'b', name: "罗马尼亚", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "罗马尼亚") },
  { s: 'b', name: "保加利亚", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "保加利亚") },
  { s: 'b', name: "匈牙利（布达佩斯，1945年2月）", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "匈牙利") },
  { s: 'b', name: "斯洛伐克", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "斯洛伐克") },
  { s: 'd', name: "南斯拉夫（铁托的游击队，红军进抵贝尔格莱德）", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "阿尔巴尼亚（其游击队）", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "阿尔巴尼亚") },
];
export const WAR_NOTES = [
  [WAR.y0, "红军在斯大林格勒和库尔斯克获胜"], [ymd(1943, 7, 10), "盟军在西西里登陆"], [ymd(1944, 6, 4), "罗马被攻占"],
  [ymd(1944, 6, 6), "D日：诺曼底登陆"], [ymd(1944, 6, 22), "巴格拉季昂行动粉碎德军中央集团军群"], [ymd(1944, 8, 25), "巴黎解放"],
  [ymd(1944, 8, 23), "罗马尼亚倒戈"], [ymd(1944, 10, 20), "贝尔格莱德被攻占"], [ymd(1945, 1, 17), "红军攻占华沙"],
  [ymd(1945, 2, 4), "雅尔塔：罗斯福、丘吉尔和斯大林会晤"], [ymd(1945, 4, 13), "维也纳落入红军之手"], [ymd(1945, 4, 25), "两军在易北河畔的托尔高会师"],
  [ymd(1945, 5, 2), "柏林投降"], [ymd(1945, 5, 8), "德国投降：欧战胜利日"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("法国", 1085, 691, 520), A("西德", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("意大利", 594, 405, 205, { note: "连同的里雅斯特" }), A("荷兰", 471, 302, 355), A("比利时", 195, 222, 360, { note: "连同卢森堡" }),
  A("奥地利", 232, 166, 70), A("丹麦", 103, 87, 195), A("希腊", 175, 156, 45), A("挪威", 82, 90, 200), A("瑞典", 39, 48, 260),
  A("土耳其", 28, 59, 50), A("爱尔兰", 88, 45, 0), A("葡萄牙", 0, 0, 70), A("冰岛", 6, 22, 15, { off: true }),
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
export const REFUSED = ["波兰", "捷克", "斯洛伐克", "匈牙利", "罗马尼亚", "保加利亚", "阿尔巴尼亚", "芬兰", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "乌兹别克斯坦", "土库曼斯坦", "吉尔吉斯斯坦", "塔吉克斯坦", "蒙古"], why: "苏联和蒙古" },
  { y: 1947, side: 'e', c: ["波兰", "罗马尼亚", "保加利亚", "阿尔巴尼亚"], why: "东欧的共产党政权" }, { y: 1948, side: 'e', c: ["捷克", "斯洛伐克", "朝鲜"], why: "捷克斯洛伐克；朝鲜" },
  { y: 1949, side: 'e', c: ["匈牙利", 'China'], why: "中华人民共和国" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "东德" },
  { y: 1949, side: 'w', c: ['USA', "加拿大", 'United Kingdom', "法国", "比利时", "荷兰", "丹麦", "挪威", "冰岛", "意大利", "葡萄牙"], why: "北约，1949年4月" },
  { y: 1951, side: 'w', c: ["澳大利亚", "新西兰", "日本", "菲律宾"], why: "澳新美同盟和美日条约，1951年" }, { y: 1952, side: 'w', c: ["希腊", "土耳其"], why: "希腊和土耳其加入北约" },
  { y: 1953, side: 'w', c: ["韩国"], why: "朝鲜停战协定；美国与韩国订立条约" }, { y: 1954, side: 'e', c: ["越南"], part: ([, la]) => la >= 17, why: "北越(日内瓦会议,1954 年)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "西德加入北约；华沙条约组织" },
  { y: 1961, side: 'n', c: ["印度", "印度尼西亚", "埃及", "加纳", "塞尔维亚", "克罗地亚", 'Bosnia and Herz.', "黑山", "阿富汗", "缅甸", "斯里兰卡", "埃塞俄比亚", "阿尔及利亚", "摩洛哥", "突尼斯", "马里", "几内亚", "苏丹", "沙特阿拉伯", "伊拉克", "也门", "索马里", "尼泊尔", "柬埔寨", "刚果民主共和国"], why: "不结盟运动，贝尔格莱德，1961年" },
  { y: 1961, side: 'e', c: ["古巴"], why: "卡斯特罗宣布古巴为社会主义国家" }, { y: 1975, side: 'e', c: ["越南", "老挝", "安哥拉", "莫桑比克"], why: "共产党在印度支那获胜；安哥拉、莫桑比克" },
  { y: 1978, side: 'e', c: ["阿富汗"], why: "阿富汗：共产党政变；苏联入侵，1979年12月" }, { y: 1982, side: 'w', c: ['Spain'], why: "西班牙加入北约" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "战时盟友反目");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "柏林封锁", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "朝鲜战争", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "苏伊士和匈牙利", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "古巴导弹危机", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "越南战争", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "赎罪日战争", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "安哥拉内战", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "苏联入侵阿富汗战争", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "两个德国：每周有数千人越境到西方"], [ymd(1953, 6, 17), "东德起义被镇压"], [ymd(1958, 11, 10), "赫鲁晓夫要求西方撤出柏林"],
  [WALL.up, "1961年8月13日：铁丝网，随后是混凝土墙，围住西柏林"], [ymd(1961, 10, 27), "美军与苏军坦克在查理检查站对峙"], [WALL.kennedy, "肯尼迪在西柏林：“Ich bin ein Berliner”"],
  [ymd(1972, 12, 21), "两个德国相互承认（《基础条约》）"], [WALL.reagan, "里根在勃兰登堡门"], [ymd(1989, 9, 11), "匈牙利向奥地利开放边境"],
  [WALL.open, "1989 年 11 月 9 日：柏林墙开放"], [WALL.unity, "德国统一"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "东德", when: "1953年6月", what: "因工作定额而发生的罢工和起义", end: "被苏联坦克镇压" },
  { where: "波兰（波兹南）", when: "1956年6月至10月", what: "工人起义；哥穆尔卡复出", end: "阵营内的改革" },
  { where: "匈牙利", when: "1956年10月至11月", what: "伊姆雷·纳吉宣布退出华沙条约组织", end: "苏联入侵；纳吉于1958年被处决" },
  { where: "捷克斯洛伐克", when: "1968年1月至8月", what: "杜布切克的“人道的社会主义”", end: "华沙条约组织国家入侵，8月20日至21日" },
  { where: "波兰", when: '1980–1981', what: "团结工会，一个自由工会", end: "戒严令，1981年12月" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "斯洛文尼亚", y: ymd(1991, 6, 25), how: "十天战争" }, { c: "克罗地亚", y: ymd(1991, 6, 25), how: "与塞尔维亚叛乱分子和南斯拉夫人民军作战，至1995年" },
  { c: "马其顿", y: ymd(1991, 9, 8), how: "和平投票" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "战争，1992–1995年" },
  { c: "黑山", y: ymd(2006, 6, 3), how: "全民公决" }, { c: "科索沃", y: ymd(2008, 2, 17), how: "战争（1998–1999年）和联合国管理之后", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "武科瓦尔", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "被围困87天后陷落" },
  { name: "萨拉热窝", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "1992年4月至1996年2月被围" },
  { name: "斯雷布雷尼察", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "约8,000名波斯尼亚穆斯林男子和男孩被杀害" },
  { name: "贝尔格莱德", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "北约轰炸南斯拉夫，1999年3月至6月" },
  { name: "普里什蒂纳", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "北约和联合国接管科索沃" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "南斯拉夫共产主义者联盟解体；各共和国举行自由选举"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "波斯尼亚和黑塞哥维那" : e.c}宣布独立`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "《代顿协议》结束波斯尼亚战争"], [ymd(2001, 4, 1), "米洛舍维奇被捕；被送往海牙"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "北爱尔兰", who: "爱尔兰共和军与效忠派准军事组织", when: '1968–1998', end: "《耶稣受难日协议》，1998年", dead: "约3,500" },
  { where: "巴斯克地区", who: 'ETA', when: '1959–2018', end: "埃塔于2011年结束武装斗争，2018年解散", dead: "800多" },
  { where: "车臣", who: "车臣分离主义者对抗俄罗斯", when: '1994–1996, 1999–2009', end: "格罗兹尼被毁；俄罗斯恢复控制", dead: "数万" },
  { where: "比利时", who: "佛兰德和瓦隆政党", when: "自1960年代起", end: "成为联邦制国家（1993年），和平完成", dead: '—' },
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
export const GROW_MARKS = [[1957, "罗马"], [1973, "石油冲击"], [1979, "撒切尔"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "英国：《贝弗里奇报告》", when: 1942 }, { what: "法国：社会保障制度", when: 1945 }, { what: "英国：国民医疗服务体系", when: 1948 },
  { what: "西德：“社会市场经济”", when: 1949 }, { what: "瑞典：“人民之家”（folkhemmet）", when: "自1932年起" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["波兰"], y: ymd(1989, 6, 4), what: "波兰:团结工会横扫自由选举的议席" }, { c: ["匈牙利"], y: ymd(1989, 10, 23), what: "匈牙利宣布成立共和国" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "东德:柏林墙开放" }, { c: ["保加利亚"], y: ymd(1989, 11, 10), what: "保加利亚:日夫科夫下台" },
  { c: ["捷克", "斯洛伐克"], y: ymd(1989, 11, 17), what: "捷克斯洛伐克:天鹅绒革命" }, { c: ["罗马尼亚"], y: ymd(1989, 12, 22), what: "罗马尼亚:齐奥塞斯库被推翻" },
  { c: ["立陶宛"], y: ymd(1990, 3, 11), what: "立陶宛宣布独立" }, { c: ["佐治亚"], y: ymd(1991, 4, 9), what: "格鲁吉亚宣布独立" },
  { c: ["爱沙尼亚"], y: ymd(1991, 8, 20), what: "未遂政变之后：爱沙尼亚" }, { c: ["拉脱维亚"], y: ymd(1991, 8, 21), what: "拉脱维亚" },
  { c: ["乌克兰"], y: ymd(1991, 8, 24), what: "乌克兰宣布独立" }, { c: ["白俄罗斯"], y: ymd(1991, 8, 25), what: "白俄罗斯宣布独立" },
  { c: ["摩尔多瓦"], y: ymd(1991, 8, 27), what: "摩尔多瓦宣布独立" }, { c: ["阿塞拜疆"], y: ymd(1991, 8, 30), what: "阿塞拜疆宣布独立" },
  { c: ["亚美尼亚"], y: ymd(1991, 9, 21), what: "亚美尼亚宣布独立" }, { c: ["哈萨克斯坦"], y: ymd(1991, 12, 16), what: "哈萨克斯坦宣布独立" },
  { c: ["阿尔巴尼亚"], y: ymd(1992, 3, 22), what: "阿尔巴尼亚：共产党在选举中落败" },
];
export const FALL_PINS = [
  { name: "格但斯克", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "团结工会，1980年" }, { name: "柏林", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "柏林墙开放" },
  { name: "布拉格", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "天鹅绒革命" }, { name: "蒂米什瓦拉", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "罗马尼亚起义爆发" },
  { name: "维尔纽斯", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "苏军杀害14人" }, { name: "莫斯科", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "八月政变失败" },
];
export const FALL_NOTES = [
  [FALL.y0, "戈尔巴乔夫的改革；波兰的罢工"], [ymd(1989, 2, 6), "波兰圆桌会议"], [ymd(1989, 9, 11), "匈牙利向奥地利开放边境"],
  [ymd(1989, 10, 9), "70,000人在莱比锡游行"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "德国统一"], [FALL.soviet, "苏联解体"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("芬兰", 1906), V1("挪威", 1913), V1("丹麦", 1915), V1(['Russia', "乌克兰", "白俄罗斯"], 1917), V1(["爱沙尼亚", "拉脱维亚", "立陶宛"], 1918),
  V1("波兰", 1918), V1('Germany', 1918), V1("奥地利", 1918), V1('United Kingdom', 1928, 1918), V1("爱尔兰", 1922, 1918),
  V1("荷兰", 1919), V1("瑞典", 1919), V1(["捷克", "斯洛伐克"], 1920), V1('Spain', 1931), V1("土耳其", 1934),
  V1("法国", 1944), V1("意大利", 1945), V1("比利时", 1948), V1("希腊", 1952), V1("瑞士", 1971), V1("葡萄牙", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " 等国" : ''}：平等选举权`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}：首次有限度的投票`])].sort((a, b) => a[0] - b[0]), y, "没有一位欧洲妇女在全国选举中投票");
export const WOMEN = [
  { who: "玛格丽特·撒切尔", what: "英国首相", when: '1979–1990' },
  { who: "玛丽·罗宾逊", what: "爱尔兰总统", when: '1990–1997' },
  { who: "艾迪特·克勒松", what: "法国总理", when: '1991–1992' },
  { who: "安格拉·默克尔", what: "德国总理", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "英国", fr: "法国", nl: "荷兰", be: "比利时", pt: "葡萄牙", it: "意大利", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("约旦", 1946, 'uk'), I("叙利亚", 1946, 'fr'), I("印度", 1947, 'uk'), I("巴基斯坦", 1947, 'uk'), I("孟加拉国", 1947, 'uk', 'neg', { note: "作为东巴基斯坦" }),
  I("缅甸", 1948, 'uk'), I("斯里兰卡", 1948, 'uk'), I("印度尼西亚", 1949, 'nl', 'arm'), I("利比亚", 1951, 'it'), I("柬埔寨", 1953, 'fr'), I("老挝", 1953, 'fr'),
  I("越南", 1954, 'fr', 'arm'), I("苏丹", 1956, 'uk'), I("南苏丹", 1956, 'uk'), I("摩洛哥", 1956, 'fr'), I("突尼斯", 1956, 'fr'), I("加纳", 1957, 'uk'),
  I("马来西亚", 1957, 'uk'), I("几内亚", 1958, 'fr'),
  ...["喀麦隆", "多哥", "马达加斯加", "贝宁", "尼日尔", "布基纳法索", "科特迪瓦", "乍得", "中非共和国", "刚果", "加蓬", "塞内加尔", "马里", "毛里塔尼亚"].map(c => I(c, 1960, 'fr')),
  I("刚果民主共和国", 1960, 'be'), I("索马里", 1960, 'it'), I("索马里兰", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("塞拉利昂", 1961, 'uk'), I("坦桑尼亚", 1961, 'uk'),
  I("阿尔及利亚", 1962, 'fr', 'arm'), I("乌干达", 1962, 'uk'), I("布隆迪", 1962, 'be'), I("肯尼亚", 1963, 'uk'), I("马拉维", 1964, 'uk'), I("赞比亚", 1964, 'uk'), I("冈比亚", 1965, 'uk'),
  I("博茨瓦纳", 1966, 'uk'), I("莱索托", 1966, 'uk'), I("圭亚那", 1966, 'uk'), I("也门", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "南也门(亚丁)" }),
  I("赤道几内亚", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("卡塔尔", 1971, 'uk'), I("阿拉伯联合酋长国", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("安哥拉", 1975, 'pt', 'arm'), I("莫桑比克", 1975, 'pt', 'arm'), I("苏里南", 1975, 'nl'), I("吉布提", 1977, 'fr'), I("所罗门群岛", 1978, 'uk'),
  I("津巴布韦", 1980, 'uk', 'arm', { note: "白人少数统治的罗得西亚的战争之后" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "巴基斯坦", 'S. Sudan': "苏丹", Somaliland: "索马里" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "帝国达到最大版图，统治者被战争拖垮"], [1947, "印度和巴基斯坦独立"], [1949, "印度尼西亚赢得对荷兰的战争"],
  [1954, "法国在奠边府战败；阿尔及利亚战争爆发"], [1956, "苏伊士：英国和法国被迫撤军"], [1957, "加纳,撒哈拉以南非洲第一个独立国家"],
  [1960, "“非洲年”"], [1962, "阿尔及利亚赢得对法战争"], [1967, "英国撤出亚丁"], [1971, "英国撤出海湾地区"],
  [1975, "葡萄牙帝国终结:安哥拉、莫桑比克"], [1980, "津巴布韦"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "约800,000", settlers: "约一百万" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["法国", 'Germany', "意大利", "比利时", "荷兰"], off: ["卢森堡"], part: { Germany: ll => !eastG(ll) }, what: "六国创建煤钢共同体" },
  { y: 1973, c: ['United Kingdom', "爱尔兰", "丹麦"], what: "英国、爱尔兰和丹麦加入" }, { y: 1981, c: ["希腊"], what: "希腊加入" },
  { y: 1986, c: ['Spain', "葡萄牙"], what: "西班牙和葡萄牙加入" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "东德通过统一加入", noCount: true },
  { y: 1995, c: ["奥地利", "芬兰", "瑞典"], what: "奥地利、芬兰和瑞典加入" },
  { y: ymd(2004, 5, 1), c: ["波兰", "捷克", "斯洛伐克", "匈牙利", "斯洛文尼亚", "爱沙尼亚", "拉脱维亚", "立陶宛", "塞浦路斯"], off: ["马耳他"], what: "十国加入，其中八国曾是共产党执政国家" },
  { y: 2007, c: ["罗马尼亚", "保加利亚"], what: "罗马尼亚和保加利亚加入" }, { y: ymd(2013, 7, 1), c: ["克罗地亚"], what: "克罗地亚加入" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "《舒曼宣言》，1950年5月9日"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "《罗马条约》：共同市场"], [ymd(1993, 11, 1), "《马斯特里赫特条约》：欧洲联盟"],
  [1995, "申根区开放边界"], [1999, "欧元，用于银行（硬币和纸币于2002年）"], [BREXIT.vote, `英国投票脱离，${BREXIT.leave}%`], [BREXIT.left, "英国脱离"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "土耳其到西德（1961年协议）", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "阿尔及利亚到法国", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "摩洛哥到法国、比利时和荷兰", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "葡萄牙到法国", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "意大利南部到瑞士和西德", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "加勒比地区到英国（自1948年起）", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "叙利亚经巴尔干路线到德国，2015年", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["意大利", 1955], ['Spain', 1960], ["希腊", 1960], ["土耳其", 1961], ["摩洛哥", 1963], ["葡萄牙", 1964], ["突尼斯", 1965], ["南斯拉夫", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "国民阵线（法国）", founded: 1972, mark: "让–马里·勒庞进入总统选举第二轮，2002年" },
  { party: "自由党（奥地利）", founded: 1956, mark: "在约尔格·海德尔的影响下加入政府，2000年" },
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
  [1928, 'penicillin', "亚历山大·弗莱明发现青霉素（1940年代起大规模生产）"], [1948, 'NHS', "英国国民医疗服务体系：人人享受免费医疗"],
  [1961, "避孕药", "避孕药在西德和英国上市"], [1967, "堕胎法", "英国的《堕胎法》；法国允许避孕"],
  [1978, 'IVF', "路易丝·布朗，第一个通过体外受精受孕的婴儿，在英格兰出生"], [1996, "多莉", "绵羊多莉，第一只用成体细胞克隆的哺乳动物"],
  [2003, 'genome', "人类基因组测序完成"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["联合王国（北爱尔兰除外）", 1967], ["法国（《韦伊法》）", 1975], ["西德", 1976], ["意大利", 1978], ["爱尔兰（公民投票）", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "BBC广播", text: "英国广播公司开始播音" },
  { y: 1936, k: 'tc', short: "BBC电视", text: "BBC开始定期播出电视节目" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "可口可乐扩张之际，法国批评者抨击“可口可乐殖民化”" },
  { y: 1956, k: 'tc', short: "欧洲歌唱大赛", text: "首届欧洲歌唱大赛，在整个西欧播出" },
  { y: 1962, k: 'tc', short: "通信卫星“电星”", text: "首次通过卫星跨大西洋现场转播电视" },
  { y: 1972, k: 'gr', short: "《增长的极限》", text: "罗马俱乐部的报告警告地球资源将被耗尽" },
  { y: 1983, k: 'gr', short: "绿党", text: "西德绿党进入联邦议院（5.6%，27席）" },
  { y: 1989, k: 'tc', short: "万维网", text: "蒂姆·伯纳斯–李在欧洲核子研究中心提出万维网" },
  { y: 1990, k: 'us', short: "莫斯科的麦当劳", text: "麦当劳在莫斯科开业" },
  { y: 1991, k: 'tc', short: 'GSM', text: "芬兰打出第一个GSM移动电话" },
  { y: 1992, k: 'us', short: "欧洲迪士尼", text: "欧洲迪士尼在巴黎郊外开业" },
  { y: 1995, k: 'tc', short: 'WTO', text: "世界贸易组织取代关贸总协定" },
  { y: 1997, k: 'gr', short: "京都", text: "关于温室气体的《京都议定书》" },
  { y: 1999, k: 'gr', short: "米约", text: "法国农民在米约拆除一家麦当劳" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "智能手机：每个人口袋里的互联网" },
  { y: 2015, k: 'gr', short: "巴黎", text: "《巴黎气候协定》" },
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
  { k: "视觉艺术", items: "立体主义（毕加索、布拉克，自1907年起）、未来主义（1909年）、达达主义（苏黎世，1916年）、超现实主义（1924年）、抽象表现主义、波普艺术" },
  { k: 'architecture', items: "包豪斯（魏玛，1919年）、现代主义（勒·柯布西耶）、后现代主义" },
  { k: 'music', items: "斯特拉文斯基的《春之祭》（巴黎，1913年）、勋伯格的十二音技法、理查德·施特劳斯" },
  { k: 'writers', items: "卡夫卡、乔伊斯（《尤利西斯》，1922年）、伍尔夫、雷马克（《西线无战事》，1929年）、萨特" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "革命", text: "布尔什维克在俄国夺取政权" },
  { y: 1945, k: 'cw', short: "雅尔塔", text: "雅尔塔；欧洲在两军会师之处被分割" },
  { y: 1948, k: 'eu', short: "马歇尔", text: "马歇尔计划开始" },
  { y: 1949, k: 'cw', short: 'NATO', text: "北约；两个德国" },
  { y: 1949, k: 'so', short: "《第二性》", text: "波伏娃的《第二性》" },
  { y: 1956, k: 'cw', short: "匈牙利", text: "匈牙利起义被镇压" },
  { y: 1957, k: 'eu', short: "罗马", text: "《罗马条约》" },
  { y: 1961, k: 'cw', short: "墙", text: "柏林墙" },
  { y: 1962, k: 'so', short: "梵蒂冈第二次大公会议", text: "第二届梵蒂冈大公会议开幕" },
  { y: 1962, k: 'eu', short: "阿尔及利亚", text: "阿尔及利亚独立" },
  { y: 1968, k: 'so', short: '1968', text: "1968年5月的巴黎；布拉格之春" },
  { y: 1973, k: 'eu', short: "石油冲击", text: "石油危机终结繁荣" },
  { y: 1979, k: 'so', short: "撒切尔", text: "撒切尔，英国第一位女首相" },
  { y: 1989, k: 'cw', short: '1989', text: "东欧共产党政权终结" },
  { y: 1991, k: 'cw', short: "苏联终结", text: "苏联解体；南斯拉夫战争" },
  { y: 1993, k: 'eu', short: "马斯特里赫特", text: "欧洲联盟" },
  { y: 2004, k: 'eu', short: "扩大", text: "十个新成员国，其中八个曾是共产党执政国家" },
  { y: 2015, k: 'so', short: "庇护", text: "超过一百万名寻求庇护者" },
  { y: 2020, k: 'eu', short: "英国脱欧", text: "英国脱离欧盟" },
  { y: 2022, k: 'cw', short: "乌克兰", text: "俄罗斯入侵乌克兰" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "第一次世界大战" }, { a: 1939, b: 1945, k: 'ink', name: "第二次世界大战" },
  { a: 1947, b: 1991, k: 'cw', name: "冷战" }, { a: 1950, b: 1973, k: 'so', name: "繁荣" }, { a: 1993, b: 2025, k: 'eu', name: "欧洲联盟" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
