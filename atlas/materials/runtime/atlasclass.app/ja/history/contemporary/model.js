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
export const SOVIET = ['Russia', "ウクライナ", "ベラルーシ", "エストニア", "ラトビア", "リトアニア", "モルドバ", "ジョージア", "アルメニア", "アゼルバイジャン", "カザフスタン"];
export const YUGO = ["スロベニア", "クロアチア", 'Bosnia and Herz.', "セルビア", "モンテネグロ", "コソボ", "マケドニア"];

// ---------- the cover: Europe's two blocs, 1945–1990, and the Iron Curtain ----------
// side: w NATO, e communist rule, n neutral or non-aligned. A later step wins; part splits a country's tiles.
export const BLOC = [
  { y: 1945, side: 'e', c: SOVIET, why: "ソ連" }, { y: 1945, side: 'n', c: ["スウェーデン", "スイス", "アイルランド", 'Spain'], why: "戦争で中立:スウェーデン、スイス、アイルランド、フランコのスペイン" },
  { y: 1945, side: 'e', c: YUGO, why: "チトーの共産主義ユーゴスラヴィア" }, { y: 1946, side: 'e', c: ["アルバニア", "ブルガリア"], why: "アルバニアとブルガリア:共産党支配" },
  { y: 1947, side: 'e', c: ["ポーランド", "ルーマニア"], why: "ポーランドとルーマニア:共産党支配" }, { y: 1948, side: 'e', c: ["チェコ", "スロバキア"], why: "チェコスロヴァキア:共産党のクーデタ、1948年2月" },
  { y: 1948, side: 'n', c: YUGO, why: "チトーがスターリンと決別(1948年6月)" }, { y: 1948, side: 'n', c: ["フィンランド"], why: "フィンランドとモスクワの条約:共産主義ではなく中立" },
  { y: 1949, side: 'e', c: ["ハンガリー"], why: "ハンガリー:人民共和国" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "東ドイツ、1949年10月" },
  { y: 1949, side: 'w', c: ['United Kingdom', "フランス", "ベルギー", "オランダ", "デンマーク", "ノルウェー", "イタリア", "ポルトガル"], why: "NATO創設、1949年4月" },
  { y: 1952, side: 'w', c: ["ギリシャ", "トルコ"], why: "ギリシャとトルコがNATOに加盟" }, { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "西ドイツがNATOに加盟。ワルシャワ条約機構が対抗" },
  { y: 1955, side: 'n', c: ["オーストリア"], why: "オーストリア:占領が終わり、中立に" }, { y: 1982, side: 'w', c: ['Spain'], why: "民主主義に戻ったスペインがNATOに加盟" },
];
export const BLOCS = { y0: 1945, y1: 1990 };
export const blocYear = yearClock(BLOCS.y0, BLOCS.y1, 0.04, 0.82, 0.9);
export const blocNote = y => latest(BLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "戦時中の同盟が崩れる");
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
  { s: 'r', name: "シチリアからローマへ", d0: ymd(1943, 7, 10), d1: ymd(1944, 6, 4), seed: [14.5, 37.4], where: t => inC(t, "イタリア") && t.lat < 41.9 },
  { s: 'r', name: "北イタリア", d0: ymd(1944, 6, 4), d1: ymd(1945, 5, 2), seed: [12.5, 41.9], where: t => inC(t, "イタリア") },
  { s: 'r', name: "フランス", d0: ymd(1944, 6, 6), d1: ymd(1944, 12, 1), seed: [-0.6, 49.3], where: t => inC(t, "フランス") },
  { s: 'r', name: "ベルギー", d0: ymd(1944, 9, 3), d1: ymd(1944, 10, 1), seed: [4.35, 50.85], where: t => inC(t, "ベルギー") },
  { s: 'r', name: "オランダ", d0: ymd(1944, 9, 14), d1: ymd(1945, 5, 5), seed: [5.7, 50.85], where: t => inC(t, "オランダ") },
  { s: 'b', name: "東ドイツ", d0: ymd(1945, 1, 31), d1: ymd(1945, 5, 2), seed: [14.6, 52.5], where: t => inC(t, 'Germany') && eastG([t.lon, t.lat]) },
  { s: 'r', name: "西ドイツ", d0: ymd(1944, 10, 21), d1: ymd(1945, 5, 8), seed: [6.1, 50.8], where: t => inC(t, 'Germany') },
  { s: 'r', name: "オーストリア西部", d0: ymd(1945, 4, 28), d1: ymd(1945, 5, 8), seed: [10.2, 47.4], where: t => inC(t, "オーストリア") && t.lon < 14.3 },
  { s: 'b', name: "オーストリア東部(ウィーン)", d0: ymd(1945, 3, 29), d1: ymd(1945, 4, 13), seed: [16.6, 47.5], where: t => inC(t, "オーストリア") },
  { s: 'r', name: "ボヘミア西部(プルゼニ)", d0: ymd(1945, 5, 4), d1: ymd(1945, 5, 8), seed: [12.6, 50.0], where: t => inC(t, "チェコ") && t.lon < 13.5 },
  { s: 'b', name: "ボヘミアとモラヴィア(プラハ)", d0: ymd(1945, 4, 15), d1: ymd(1945, 5, 11), seed: [18.2, 49.8], where: t => inC(t, "チェコ") },
  { s: 'r', name: "デンマーク", d0: ymd(1945, 5, 5), d1: ymd(1945, 5, 6), seed: [9.5, 55.5], where: t => inC(t, "デンマーク") },
  { s: 'r', name: "ノルウェー(ドイツの降伏)", d0: ymd(1945, 5, 8), d1: ymd(1945, 5, 9), seed: [10.7, 59.9], where: t => inC(t, "ノルウェー") },
  { s: 'r', name: "ギリシャ", d0: ymd(1944, 10, 12), d1: ymd(1944, 11, 2), seed: [23.7, 38.0], where: t => inC(t, "ギリシャ") },
  { s: 'b', name: "ウクライナ", d0: ymd(1943, 8, 23), d1: ymd(1944, 7, 27), seed: [37.0, 50.0], where: t => inC(t, "ウクライナ") },
  { s: 'b', name: "ベラルーシ(バグラチオン作戦)", d0: ymd(1944, 6, 22), d1: ymd(1944, 8, 1), seed: [30.5, 55.0], where: t => inC(t, "ベラルーシ") },
  { s: 'b', name: "モルドバ", d0: ymd(1944, 3, 26), d1: ymd(1944, 8, 24), seed: [28.8, 48.2], where: t => inC(t, "モルドバ") },
  { s: 'b', name: "エストニア", d0: ymd(1944, 7, 26), d1: ymd(1944, 11, 24), seed: [28.0, 59.3], where: t => inC(t, "エストニア") },
  { s: 'b', name: "ラトビア", d0: ymd(1944, 7, 20), d1: ymd(1945, 5, 9), seed: [27.5, 56.4], where: t => inC(t, "ラトビア") },
  { s: 'b', name: "リトアニア", d0: ymd(1944, 7, 13), d1: ymd(1945, 1, 28), seed: [25.3, 54.7], where: t => inC(t, "リトアニア") },
  { s: 'b', name: "ポーランド", d0: ymd(1944, 7, 20), d1: ymd(1945, 3, 30), seed: [24.0, 51.1], where: t => inC(t, "ポーランド") },
  { s: 'b', name: "ルーマニア", d0: ymd(1944, 8, 23), d1: ymd(1944, 9, 30), seed: [27.5, 47.2], where: t => inC(t, "ルーマニア") },
  { s: 'b', name: "ブルガリア", d0: ymd(1944, 9, 8), d1: ymd(1944, 9, 20), seed: [28.0, 43.6], where: t => inC(t, "ブルガリア") },
  { s: 'b', name: "ハンガリー(ブダペスト、1945年2月)", d0: ymd(1944, 10, 6), d1: ymd(1945, 4, 4), seed: [21.5, 46.2], where: t => inC(t, "ハンガリー") },
  { s: 'b', name: "スロバキア", d0: ymd(1944, 10, 6), d1: ymd(1945, 5, 1), seed: [22.2, 49.1], where: t => inC(t, "スロバキア") },
  { s: 'd', name: "ユーゴスラヴィア(チトーのパルチザン、ベオグラードには赤軍)", d0: ymd(1944, 9, 6), d1: ymd(1945, 5, 15), seed: [20.5, 44.8], where: t => YUGO.includes(t.country) },
  { s: 'd', name: "アルバニア(パルチザン)", d0: ymd(1944, 10, 1), d1: ymd(1944, 11, 29), seed: [20.0, 40.5], where: t => inC(t, "アルバニア") },
];
export const WAR_NOTES = [
  [WAR.y0, "赤軍がスターリングラードとクルスクで勝利"], [ymd(1943, 7, 10), "連合国軍がシチリアに上陸する"], [ymd(1944, 6, 4), "ローマが陥落"],
  [ymd(1944, 6, 6), "Dデイ:ノルマンディー上陸"], [ymd(1944, 6, 22), "バグラチオン作戦がドイツ中央軍集団を粉砕"], [ymd(1944, 8, 25), "パリ解放"],
  [ymd(1944, 8, 23), "ルーマニアが寝返る"], [ymd(1944, 10, 20), "ベオグラード陥落"], [ymd(1945, 1, 17), "赤軍がワルシャワを占領"],
  [ymd(1945, 2, 4), "ヤルタ会談:ローズヴェルト、チャーチル、スターリンが会談"], [ymd(1945, 4, 13), "ウィーンが赤軍の手に落ちる"], [ymd(1945, 4, 25), "エルベ川のトルガウで両軍が合流"],
  [ymd(1945, 5, 2), "ベルリン降伏"], [ymd(1945, 5, 8), "ドイツ降伏:ヨーロッパ戦勝記念日"],
].sort((a, b) => a[0] - b[0]);
export const TORGAU = { y: ymd(1945, 4, 25), lon: 13.0, lat: 51.56 };
export const WW2 = { sovietDead: 27, unFounded: ymd(1945, 10, 24), yalta: ymd(1945, 2, 4), potsdam: ymd(1945, 7, 17) };   // Soviet war dead: about 27 million (most estimates)

// ---------- 9.2 the Marshall Plan: aid by country, $ millions, by fiscal year (1948/49, 1949/50, 1950/51) ----------
// Schain (ed.), The Marshall Plan: Fifty Years After (2001), as tabled on Wikipedia's "Marshall Plan"; scholars differ
// on exactly which American aid counts, so totals vary from about $12.4 to $13.3 billion. Belgium's row includes
// Luxembourg, Italy's Trieste. map: the country's tiles on the europe map (West Germany is Germany west of the line).
const A = (c, y1, y2, y3, o = {}) => ({ c, by: [y1, y2, y3], total: y1 + y2 + y3, ...o });
export const AID = [
  A('United Kingdom', 1316, 921, 1060), A("フランス", 1085, 691, 520), A("西ドイツ", 510, 438, 500, { map: 'Germany', part: ll => !eastG(ll) }),
  A("イタリア", 594, 405, 205, { note: "トリエステを含む" }), A("オランダ", 471, 302, 355), A("ベルギー", 195, 222, 360, { note: "ルクセンブルクを含む" }),
  A("オーストリア", 232, 166, 70), A("デンマーク", 103, 87, 195), A("ギリシャ", 175, 156, 45), A("ノルウェー", 82, 90, 200), A("スウェーデン", 39, 48, 260),
  A("トルコ", 28, 59, 50), A("アイルランド", 88, 45, 0), A("ポルトガル", 0, 0, 70), A("アイスランド", 6, 22, 15, { off: true }),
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
export const REFUSED = ["ポーランド", "チェコ", "スロバキア", "ハンガリー", "ルーマニア", "ブルガリア", "アルバニア", "フィンランド", ...SOVIET];
// GDP per capita, 2011 dollars (Maddison Project Database 2023, via Our World in Data): West Germany's "miracle"
export const MIRACLE = { de50: 6186, de60: 12282, fr50: 8266, fr60: 11792, it50: 5582, it60: 9430 };

// ---------- 9.3 the Cold War around the world, 1945–1990 (the world map) ----------
export const GBLOC = [
  { y: 1945, side: 'e', c: [...SOVIET, "ウズベキスタン", "トルクメニスタン", "キルギス", "タジキスタン", "モンゴル"], why: "ソ連とモンゴル" },
  { y: 1947, side: 'e', c: ["ポーランド", "ルーマニア", "ブルガリア", "アルバニア"], why: "東ヨーロッパの共産党支配" }, { y: 1948, side: 'e', c: ["チェコ", "スロバキア", "北朝鮮"], why: "チェコスロヴァキア、北朝鮮" },
  { y: 1949, side: 'e', c: ["ハンガリー", 'China'], why: "中華人民共和国" }, { y: 1949, side: 'e', c: ['Germany'], part: eastG, why: "東ドイツ" },
  { y: 1949, side: 'w', c: ['USA', "カナダ", 'United Kingdom', "フランス", "ベルギー", "オランダ", "デンマーク", "ノルウェー", "アイスランド", "イタリア", "ポルトガル"], why: "NATO、1949年4月" },
  { y: 1951, side: 'w', c: ["オーストラリア", "ニュージーランド", "日本", "フィリピン"], why: "ANZUSと日米条約、1951年" }, { y: 1952, side: 'w', c: ["ギリシャ", "トルコ"], why: "ギリシャとトルコがNATOに加盟" },
  { y: 1953, side: 'w', c: ["韓国"], why: "朝鮮休戦協定。韓国との米国の条約" }, { y: 1954, side: 'e', c: ["ベトナム"], part: ([, la]) => la >= 17, why: "北ベトナム(ジュネーヴ、1954年)" },
  { y: 1955, side: 'w', c: ['Germany'], part: ll => !eastG(ll), why: "NATOの西ドイツ。ワルシャワ条約機構" },
  { y: 1961, side: 'n', c: ["インド", "インドネシア", "エジプト", "ガーナ", "セルビア", "クロアチア", 'Bosnia and Herz.', "モンテネグロ", "アフガニスタン", "ミャンマー", "スリランカ", "エチオピア", "アルジェリア", "モロッコ", "チュニジア", "マリ", "ギニア", "スーダン", "サウジアラビア", "イラク", "イエメン", "ソマリア", "ネパール", "カンボジア", "コンゴ民主共和国"], why: "非同盟運動、ベオグラード、1961年" },
  { y: 1961, side: 'e', c: ["キューバ"], why: "カストロがキューバの社会主義を宣言" }, { y: 1975, side: 'e', c: ["ベトナム", "ラオス", "アンゴラ", "モザンビーク"], why: "インドシナでの共産主義の勝利。アンゴラ、モザンビーク" },
  { y: 1978, side: 'e', c: ["アフガニスタン"], why: "アフガニスタン:共産党のクーデタ。1979年12月のソ連の侵攻" }, { y: 1982, side: 'w', c: ['Spain'], why: "スペインがNATOに加盟" },
];
export const GLOBE = { y0: 1945, y1: 1990 };
export const globeYear = yearClock(GLOBE.y0, GLOBE.y1, 0.04, 0.82, 0.9);
export const globeNote = y => latest(GBLOC.map(b => [b.y, b.why]).sort((a, b) => a[0] - b[0]), y, "戦時の同盟国が仲たがいする");
// the "hot wars" in which the superpowers backed opposite sides, and the crises (pins from the start year)
export const HOT = [
  { name: "ベルリン封鎖", a: ymd(1948, 6, 24), b: 1949, lon: 13.4, lat: 52.5 }, { name: "朝鮮戦争", a: 1950, b: 1953, lon: 127.5, lat: 38.3 },
  { name: "スエズとハンガリー", a: 1956, b: 1956, lon: 32.4, lat: 30.6 }, { name: "キューバ危機", a: ymd(1962, 10, 16), b: 1962, lon: -79.5, lat: 22 },
  { name: "ベトナム戦争", a: 1965, b: 1975, lon: 106.5, lat: 15.5 }, { name: "ヨム・キプル戦争", a: ymd(1973, 10, 6), b: 1973, lon: 34.5, lat: 31.5 },
  { name: "アンゴラ内戦", a: 1975, b: 2002, lon: 17.5, lat: -12.5 }, { name: "ソ連のアフガニスタン戦争", a: ymd(1979, 12, 24), b: 1989, lon: 67, lat: 34 },
];

// ---------- 9.4 the Berlin Wall, 1949–1990 (a diorama) ----------
// Berlin Wall: around West Berlin 155 km, 43 km of it between East and West Berlin; the concrete wall 3.6 m high;
// 302 watchtowers. Flight: around 3.6 million left the Soviet zone and East Germany, 1945–1961 (Berlin Senate);
// over 5,000 escaped over the Wall; those killed at it: estimates from 136 to more than 200.
export const WALL = { up: ymd(1961, 8, 13), open: ymd(1989, 11, 9), unity: ymd(1990, 10, 3), km: 155, cityKm: 43, towers: 302, fled: 3.6, over: 5000, dead: [136, 200], kennedy: ymd(1963, 6, 26), reagan: ymd(1987, 6, 12) };
export const BERLIN = { y0: 1949, y1: 1991 };
export const wallYear = yearClock(BERLIN.y0, BERLIN.y1, 0.03, 0.84, 0.92);
export const WALL_NOTES = [
  [BERLIN.y0, "2つのドイツ国家:毎週数千人が西へ越える"], [ymd(1953, 6, 17), "東ドイツの蜂起が鎮圧される"], [ymd(1958, 11, 10), "フルシチョフが西側にベルリンからの撤退を要求"],
  [WALL.up, "1961年8月13日:西ベルリンの周りに有刺鉄線、そしてコンクリートの壁"], [ymd(1961, 10, 27), "チェックポイント・チャーリーでアメリカ軍とソ連軍の戦車がにらみ合う"], [WALL.kennedy, "ケネディの西ベルリン演説:「イッヒ・ビン・アイン・ベルリーナー」(私はベルリン市民だ)"],
  [ymd(1972, 12, 21), "東西ドイツが相互承認(基本条約)"], [WALL.reagan, "ブランデンブルク門でのレーガン"], [ymd(1989, 9, 11), "ハンガリーがオーストリアとの国境を開く"],
  [WALL.open, "1989年11月9日：壁が開く"], [WALL.unity, "ドイツ統一"],
];
// how many walk west a second: many before the Wall, none while it stands, a crowd when it opens
export const flow = y => y < WALL.up ? 1 : y < WALL.open ? 0 : 1.6 * (1 - smooth(WALL.unity - 0.2, WALL.unity + 0.4, y)) + 0.4;
// the revolts against Soviet control (the table on 9.4)
export const REVOLTS = [
  { where: "東ドイツ", when: "1953年6月", what: "労働ノルマをめぐるストライキと蜂起", end: "ソ連の戦車で鎮圧" },
  { where: "ポーランド(ポズナニ)", when: "1956年6〜10月", what: "労働者の反乱。ゴムウカが復帰", end: "ブロック内での改革" },
  { where: "ハンガリー", when: "1956年10〜11月", what: "イムレ・ナジがワルシャワ条約機構からの脱退を宣言", end: "ソ連の侵攻。ナジは1958年に処刑" },
  { where: "チェコスロバキア", when: "1968年1〜8月", what: "ドゥプチェクの「人間の顔をした社会主義」", end: "ワルシャワ条約機構軍の侵攻、8月20〜21日" },
  { where: "ポーランド", when: '1980–1981', what: "連帯、自由な労働組合", end: "戒厳令、1981年12月" },
];
export const HUNGARY = { fled: 200000, killed: 2500 };   // about 200,000 fled abroad; about 2,500 Hungarians killed (estimates)

// ---------- 9.5 Yugoslavia breaks apart, 1991–2008 (the Balkans, drawn large) ----------
// when each republic declared independence (Macedonia: the referendum; Kosovo under UN rule from June 1999)
export const YU = [
  { c: "スロベニア", y: ymd(1991, 6, 25), how: "10日間の戦争" }, { c: "クロアチア", y: ymd(1991, 6, 25), how: "セルビア人反乱勢力とユーゴスラヴィア軍との戦争、1995年まで" },
  { c: "マケドニア", y: ymd(1991, 9, 8), how: "平和的な投票" }, { c: 'Bosnia and Herz.', y: ymd(1992, 3, 3), how: "戦争、1992〜1995年" },
  { c: "モンテネグロ", y: ymd(2006, 6, 3), how: "住民投票" }, { c: "コソボ", y: ymd(2008, 2, 17), how: "戦争(1998〜1999年)と国連統治のあと", un: ymd(1999, 6, 10) },
];
export const YUGO_CLOCK = { y0: 1990, y1: 2009 };
export const yuYear = yearClock(YUGO_CLOCK.y0, YUGO_CLOCK.y1, 0.03, 0.84, 0.92);
export const YU_PINS = [
  { name: "ヴコヴァル", y: ymd(1991, 11, 18), lon: 19.0, lat: 45.35, note: "87日間の包囲の末に陥落" },
  { name: "サライェヴォ", y: ymd(1992, 4, 5), lon: 18.4, lat: 43.86, note: "1992年4月〜1996年2月に包囲された" },
  { name: "スレブレニツァ", y: ymd(1995, 7, 11), lon: 19.3, lat: 44.1, note: "ボシュニャク人の男性と少年約8,000人が殺害された" },
  { name: "ベオグラード", y: ymd(1999, 3, 24), lon: 20.46, lat: 44.8, note: "NATOがユーゴスラヴィアを空爆、1999年3〜6月" },
  { name: "プリシュティナ", y: ymd(1999, 6, 10), lon: 21.17, lat: 42.66, note: "NATOと国連がコソヴォを管理" },
];
export const BOSNIA = { dead: 100000, displaced: 2.2, srebrenica: 8000, dayton: ymd(1995, 12, 14), kosovoFled: 850000, bombingDays: 78 };   // about 100,000 dead (estimates); about 2.2 million displaced
export const YU_NOTES = [
  [YUGO_CLOCK.y0, "ユーゴスラヴィア共産主義者同盟が解体。各共和国で自由選挙"], ...YU.map(e => [e.y, `${e.c === 'Bosnia and Herz.' ? "ボスニア・ヘルツェゴヴィナ" : e.c}が独立を宣言`]),
  ...YU_PINS.map(p => [p.y, `${p.name}: ${p.note}`]), [BOSNIA.dayton, "デイトン合意がボスニア戦争を終わらせる"], [ymd(2001, 4, 1), "ミロシェヴィッチが逮捕され、ハーグへ移送"],
].sort((a, b) => a[0] - b[0]);
// separatist and nationalist violence elsewhere (the table on 9.5)
export const SEPARATISTS = [
  { where: "北アイルランド", who: "IRAとロイヤリストの武装組織", when: '1968–1998', end: "ベルファスト合意(聖金曜日の合意)、1998年", dead: "約3,500" },
  { where: "バスク地方", who: 'ETA', when: '1959–2018', end: "ETAは2011年に武装闘争を終え、2018年に解散", dead: "800人以上" },
  { where: "チェチェン", who: "ロシアに対するチェチェン分離派", when: '1994–1996, 1999–2009', end: "グロズヌイが破壊され、ロシアの支配が回復", dead: "数万人" },
  { where: "ベルギー", who: "フラマン系政党とワロン系政党", when: "1960年代から", end: "連邦国家に(1993年)、平和的に", dead: '—' },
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
export const GROW_MARKS = [[1957, "ローマ"], [1973, "石油ショック"], [1979, "サッチャー"], [1989, '1989'], [2008, 'crash']];   // [year, short label]
export const OIL = { y: ymd(1973, 10, 17), from: 3, to: 12 };   // the OPEC embargo: the price of a barrel roughly quadrupled, about $3 to $12
export const WELFARE = [
  { what: "イギリス:ベヴァリッジ報告", when: 1942 }, { what: "フランス:社会保障制度", when: 1945 }, { what: "イギリス:国民保健サービス", when: 1948 },
  { what: "西ドイツ:「社会的市場経済」", when: 1949 }, { what: "スウェーデン:「国民の家」(フォルクヘーメット)", when: "1932年から" },
];

// ---------- 9.7 communist rule ends, 1989–1992 (the europe map) ----------
export const FALL = { y0: ymd(1988, 9, 1), y1: ymd(1992, 6, 1), soviet: ymd(1991, 12, 26) };
export const fallYear = yearClock(FALL.y0, FALL.y1, 0.04, 0.84, 0.92);
export const LEFT = [
  { c: ["ポーランド"], y: ymd(1989, 6, 4), what: "ポーランド:「連帯」が自由選挙枠を総取り" }, { c: ["ハンガリー"], y: ymd(1989, 10, 23), what: "ハンガリーが共和国を宣言" },
  { c: ['Germany'], part: eastG, y: ymd(1989, 11, 9), what: "東ドイツ:ベルリンの壁が開く" }, { c: ["ブルガリア"], y: ymd(1989, 11, 10), what: "ブルガリア:ジフコフが失脚" },
  { c: ["チェコ", "スロバキア"], y: ymd(1989, 11, 17), what: "チェコスロヴァキア:ビロード革命" }, { c: ["ルーマニア"], y: ymd(1989, 12, 22), what: "ルーマニア:チャウシェスクが打倒される" },
  { c: ["リトアニア"], y: ymd(1990, 3, 11), what: "リトアニアが独立を宣言" }, { c: ["ジョージア"], y: ymd(1991, 4, 9), what: "グルジア(ジョージア)が独立を宣言" },
  { c: ["エストニア"], y: ymd(1991, 8, 20), what: "クーデタ失敗のあと:エストニア" }, { c: ["ラトビア"], y: ymd(1991, 8, 21), what: "ラトビア" },
  { c: ["ウクライナ"], y: ymd(1991, 8, 24), what: "ウクライナが独立を宣言" }, { c: ["ベラルーシ"], y: ymd(1991, 8, 25), what: "ベラルーシが独立を宣言" },
  { c: ["モルドバ"], y: ymd(1991, 8, 27), what: "モルドヴァが独立を宣言" }, { c: ["アゼルバイジャン"], y: ymd(1991, 8, 30), what: "アゼルバイジャンが独立を宣言" },
  { c: ["アルメニア"], y: ymd(1991, 9, 21), what: "アルメニアが独立を宣言" }, { c: ["カザフスタン"], y: ymd(1991, 12, 16), what: "カザフスタンが独立を宣言" },
  { c: ["アルバニア"], y: ymd(1992, 3, 22), what: "アルバニア:共産党が選挙に敗れる" },
];
export const FALL_PINS = [
  { name: "グダニスク", y: ymd(1980, 8, 31), lon: 18.6, lat: 54.4, note: "連帯、1980年" }, { name: "ベルリン", y: ymd(1989, 11, 9), lon: 13.4, lat: 52.5, note: "壁が開く" },
  { name: "プラハ", y: ymd(1989, 11, 17), lon: 14.4, lat: 50.1, note: "ビロード革命" }, { name: "ティミショアラ", y: ymd(1989, 12, 16), lon: 21.2, lat: 45.75, note: "ルーマニアの蜂起が始まる" },
  { name: "ヴィリニュス", y: ymd(1991, 1, 13), lon: 25.3, lat: 54.7, note: "ソ連軍が14人を殺害" }, { name: "モスクワ", y: ymd(1991, 8, 19), lon: 37.6, lat: 55.75, note: "8月のクーデタが失敗" },
];
export const FALL_NOTES = [
  [FALL.y0, "ゴルバチョフの改革。ポーランドでのストライキ"], [ymd(1989, 2, 6), "ポーランドの円卓会議"], [ymd(1989, 9, 11), "ハンガリーがオーストリアとの国境を開く"],
  [ymd(1989, 10, 9), "ライプツィヒで70,000人が行進"], ...LEFT.map(l => [l.y, l.what]), [ymd(1990, 10, 3), "ドイツ統一"], [FALL.soviet, "ソ連が解体される"],
].sort((a, b) => a[0] - b[0]);
export const SUCCESSORS = 15;
export const SPLIT = { czsk: ymd(1993, 1, 1) };

// ---------- 9.8 votes for women (the europe map, 1900–1980) ----------
// the year of the law giving women the national vote. part: a first, limited vote (by age, education or property)
// before the equal one (Britain: women over 30 in 1918, equal 1928; Ireland, with Britain in 1918, equal in the Free
// State, 1922; Portugal: limited 1931, equal 1976). Russia's 1917 law held in Ukraine and Belarus, then Russian.
const V1 = (c, y, part = null) => ({ c: [].concat(c), y, part });
export const VOTE = [
  V1("フィンランド", 1906), V1("ノルウェー", 1913), V1("デンマーク", 1915), V1(['Russia', "ウクライナ", "ベラルーシ"], 1917), V1(["エストニア", "ラトビア", "リトアニア"], 1918),
  V1("ポーランド", 1918), V1('Germany', 1918), V1("オーストリア", 1918), V1('United Kingdom', 1928, 1918), V1("アイルランド", 1922, 1918),
  V1("オランダ", 1919), V1("スウェーデン", 1919), V1(["チェコ", "スロバキア"], 1920), V1('Spain', 1931), V1("トルコ", 1934),
  V1("フランス", 1944), V1("イタリア", 1945), V1("ベルギー", 1948), V1("ギリシャ", 1952), V1("スイス", 1971), V1("ポルトガル", 1976, 1931),
];
export const VOTES = { y0: 1900, y1: 1980 };
export const voteYear = yearClock(VOTES.y0, VOTES.y1, 0.03, 0.84, 0.92);
export const voteOf = c => VOTE.find(v => v.c.includes(c));
export const votedBy = y => VOTE.filter(v => v.y <= y + 1e-6).length;
export const voteNote = y => latest([...VOTE.map(v => [v.y, `${v.c[0]}${v.c.length > 1 ? " ほか" : ''}:平等な選挙権`]), ...VOTE.filter(v => v.part).map(v => [v.part, `${v.c[0]}:最初の、限定的な選挙権`])].sort((a, b) => a[0] - b[0]), y, "ヨーロッパには国政選挙で投票できる女性が1人もいない");
export const WOMEN = [
  { who: "マーガレット・サッチャー", what: "イギリスの首相", when: '1979–1990' },
  { who: "メアリー・ロビンソン", what: "アイルランドの大統領", when: '1990–1997' },
  { who: "エディット・クレソン", what: "フランスの首相", when: '1991–1992' },
  { who: "アンゲラ・メルケル", what: "ドイツの首相", when: '2005–2021' },
];

// ---------- 9.9 decolonization: Europe's colonies independent, 1945–1980 (the world map) ----------
// from: who ruled it in 1945 (uk Britain, fr France, nl the Netherlands, be Belgium, pt Portugal, it Italy, es
// Spain); how: 'neg' by negotiation (often after mass protest), 'arm' by armed struggle. part splits a country's tiles.
export const RULER = { uk: "イギリス", fr: "フランス", nl: "オランダ", be: "ベルギー", pt: "ポルトガル", it: "イタリア", es: 'Spain' };
const I = (c, y, from, how = 'neg', o = {}) => ({ c, y, from, how, ...o });
export const INDEP = [
  I("ヨルダン", 1946, 'uk'), I("シリア", 1946, 'fr'), I("インド", 1947, 'uk'), I("パキスタン", 1947, 'uk'), I("バングラデシュ", 1947, 'uk', 'neg', { note: "東パキスタンとして" }),
  I("ミャンマー", 1948, 'uk'), I("スリランカ", 1948, 'uk'), I("インドネシア", 1949, 'nl', 'arm'), I("リビア", 1951, 'it'), I("カンボジア", 1953, 'fr'), I("ラオス", 1953, 'fr'),
  I("ベトナム", 1954, 'fr', 'arm'), I("スーダン", 1956, 'uk'), I("南スーダン", 1956, 'uk'), I("モロッコ", 1956, 'fr'), I("チュニジア", 1956, 'fr'), I("ガーナ", 1957, 'uk'),
  I("マレーシア", 1957, 'uk'), I("ギニア", 1958, 'fr'),
  ...["カメルーン", "トーゴ", "マダガスカル", "ベナン", "ニジェール", "ブルキナファソ", "コートジボワール", "チャド", "中央アフリカ", "コンゴ共和国", "ガボン", "セネガル", "マリ", "モーリタニア"].map(c => I(c, 1960, 'fr')),
  I("コンゴ民主共和国", 1960, 'be'), I("ソマリア", 1960, 'it'), I("ソマリランド", 1960, 'uk'), I('Nigeria', 1960, 'uk'), I("シエラレオネ", 1961, 'uk'), I("タンザニア", 1961, 'uk'),
  I("アルジェリア", 1962, 'fr', 'arm'), I("ウガンダ", 1962, 'uk'), I("ブルンジ", 1962, 'be'), I("ケニア", 1963, 'uk'), I("マラウイ", 1964, 'uk'), I("ザンビア", 1964, 'uk'), I("ガンビア", 1965, 'uk'),
  I("ボツワナ", 1966, 'uk'), I("レソト", 1966, 'uk'), I("ガイアナ", 1966, 'uk'), I("イエメン", 1967, 'uk', 'arm', { part: ([lo]) => lo >= 45.5, note: "南イエメン(アデン)" }),
  I("赤道ギニア", 1968, 'es'), I('eSwatini', 1968, 'uk'), I("カタール", 1971, 'uk'), I("アラブ首長国連邦", 1971, 'uk'),
  I('Guinea-Bissau', 1974, 'pt', 'arm'), I("アンゴラ", 1975, 'pt', 'arm'), I("モザンビーク", 1975, 'pt', 'arm'), I("スリナム", 1975, 'nl'), I("ジブチ", 1977, 'fr'), I("ソロモン諸島", 1978, 'uk'),
  I("ジンバブエ", 1980, 'uk', 'arm', { note: "白人少数派支配のローデシアの戦争のあと" }),
];
export const indepOf = (c, ll) => INDEP.find(e => e.c === c && (!e.part || e.part(ll)));
export const DECOL = { y0: 1945, y1: 1981 };
export const decolYear = yearClock(DECOL.y0, DECOL.y1, 0.04, 0.82, 0.9);
// states independent by y among those drawn (Bangladesh and South Sudan count with Pakistan and Sudan; Somaliland with Somalia)
const MERGED = { Bangladesh: "パキスタン", 'S. Sudan': "スーダン", Somaliland: "ソマリア" };
export const newStates = (y, list = INDEP) => new Set(list.filter(e => e.y <= y + 1e-6).map(e => MERGED[e.c] || e.c)).size;
export const DECOL_NOTES = [
  [1945, "帝国が最大の広がりに。支配者は戦争で疲弊"], [1947, "インドとパキスタンが独立"], [1949, "インドネシアがオランダとの戦争に勝つ"],
  [1954, "フランスがディエンビエンフーで敗れる。アルジェリア戦争が始まる"], [1956, "スエズ:イギリスとフランスが撤退を強いられる"], [1957, "ガーナ、サハラ以南のアフリカで最初の独立"],
  [1960, "「アフリカの年」"], [1962, "アルジェリア、フランスとの戦争に勝利"], [1967, "イギリスがアデンから撤退"], [1971, "イギリス、ペルシア湾岸から撤退"],
  [1975, "ポルトガル帝国の終わり:アンゴラ、モザンビーク"], [1980, "ジンバブエ"],
];
export const ALGERIA = { from: 1954, to: 1962, evian: ymd(1962, 3, 18), pieds: "約800,000人", settlers: "約1百万人" };   // pieds-noirs who left for France, 1962 (estimates vary)
export const SUEZ = { y: 1956, nationalized: ymd(1956, 7, 26) };

// ---------- 9.10 the European Union, member by member (the europe map, 1950–2025) ----------
// members by the year they joined (the six of 1952 founded the Coal and Steel Community, then the EEC, 1958). Off the
// map: Luxembourg (1952) and Malta (2004). East Germany joined with Germany's reunification (1990). The UK left on 31
// January 2020.
export const EU = [
  { y: 1952, c: ["フランス", 'Germany', "イタリア", "ベルギー", "オランダ"], off: ["ルクセンブルク"], part: { Germany: ll => !eastG(ll) }, what: "6か国が石炭鉄鋼共同体を設立" },
  { y: 1973, c: ['United Kingdom', "アイルランド", "デンマーク"], what: "イギリス、アイルランド、デンマークが加盟" }, { y: 1981, c: ["ギリシャ"], what: "ギリシアが加盟" },
  { y: 1986, c: ['Spain', "ポルトガル"], what: "スペインとポルトガルが加盟" }, { y: ymd(1990, 10, 3), c: ['Germany'], part: { Germany: eastG }, what: "東ドイツが統一によって加盟", noCount: true },
  { y: 1995, c: ["オーストリア", "フィンランド", "スウェーデン"], what: "オーストリア、フィンランド、スウェーデンが加盟" },
  { y: ymd(2004, 5, 1), c: ["ポーランド", "チェコ", "スロバキア", "ハンガリー", "スロベニア", "エストニア", "ラトビア", "リトアニア", "キプロス"], off: ["マルタ"], what: "10か国が加盟。うち8か国はかつて共産党支配の国" },
  { y: 2007, c: ["ルーマニア", "ブルガリア"], what: "ルーマニアとブルガリアが加盟" }, { y: ymd(2013, 7, 1), c: ["クロアチア"], what: "クロアチアが加盟" },
];
export const BREXIT = { vote: ymd(2016, 6, 23), leave: 51.9, left: ymd(2020, 1, 31) };
export const euOf = (c, ll) => EU.find(e => e.c.includes(c) && (!e.part || !e.part[c] || e.part[c](ll)));
export const members = y => EU.filter(e => e.y <= y + 1e-6 && !e.noCount).reduce((a, e) => a + e.c.length + (e.off || []).length, 0) - (y >= BREXIT.left ? 1 : 0);
export const EUC = { y0: 1950, y1: 2025 };
export const euYear = yearClock(EUC.y0, EUC.y1, 0.03, 0.84, 0.92);
export const EU_NOTES = [
  [EUC.y0, "シューマン宣言、1950年5月9日"], ...EU.map(e => [e.y, e.what]), [ymd(1957, 3, 25), "ローマ条約:共同市場"], [ymd(1993, 11, 1), "マーストリヒト条約:ヨーロッパ連合"],
  [1995, "シェンゲン圏が国境を開く"], [1999, "ユーロ、銀行間取引用(硬貨と紙幣は2002年)"], [BREXIT.vote, `イギリスが離脱に投票、${BREXIT.leave}%`], [BREXIT.left, "イギリスが離脱"],
].sort((a, b) => a[0] - b[0]);
export const EU_TABLE = [[1952, 6], [1973, 9], [1981, 10], [1986, 12], [1995, 15], [2004, 25], [2007, 27], [2013, 28], [2020, 27]];   // [year, members after it]

// ---------- 9.11 migration into Europe (routes on the europe map) ----------
// red: the labour migration of the boom, 1950s–1973; blue: the asylum route of 2015 through Turkey and the Balkans
export const ROUTES = [
  { key: 'tr', pal: 'red', name: "トルコから西ドイツへ(1961年の協定)", pts: [[29.0, 41.0], [26.5, 41.7], [23.3, 42.7], [20.5, 44.8], [16.0, 45.8], [14.5, 46.05], [11.6, 48.1], [8.7, 50.1], [6.96, 50.94]] },
  { key: 'dz', pal: 'red', name: "アルジェリアからフランスへ", pts: [[3.05, 36.75], [4.2, 39.5], [5.4, 43.3], [4.8, 45.75], [3.5, 47.3], [2.35, 48.85]] },
  { key: 'ma', pal: 'red', name: "モロッコからフランス、ベルギー、オランダへ", pts: [[-5.8, 35.8], [-4.4, 38.2], [-3.7, 40.4], [-2.0, 43.2], [-0.6, 44.8], [1.0, 47.0], [2.35, 48.85], [4.35, 50.85], [4.9, 52.37]] },
  { key: 'pt', pal: 'red', name: "ポルトガルからフランスへ", pts: [[-9.1, 38.7], [-8.0, 40.2], [-5.7, 41.0], [-3.7, 42.3], [-1.5, 43.4], [0.3, 46.6], [2.35, 48.85]] },
  { key: 'it', pal: 'red', name: "イタリア南部からスイスと西ドイツへ", pts: [[15.6, 38.2], [16.2, 39.5], [14.25, 40.85], [12.5, 41.9], [11.25, 43.77], [9.2, 45.47], [8.55, 47.37], [9.18, 48.78]] },
  { key: 'ca', pal: 'red', name: "カリブ海からイギリスへ(1948年から)", pts: [[-12.0, 47.5], [-8.0, 49.0], [-4.0, 50.0], [-1.5, 50.6], [0.37, 51.46]] },
  { key: 'sy', pal: 'blue', name: "シリアからドイツへ、バルカン・ルート経由、2015年", pts: [[37.2, 36.2], [33.0, 37.8], [29.5, 38.6], [27.2, 38.4], [26.4, 39.1], [23.6, 37.95], [22.9, 40.64], [21.43, 42.0], [20.46, 44.8], [19.04, 47.5], [16.37, 48.21], [13.0, 47.8], [11.58, 48.14]] },
];
export const MIG = { run: RUN, cross: 6 };   // each walker crosses its route in 6 s (6 divides the run)
// the eras of the scene's loop: the labour migration fills the first half, the asylum route the second
export const migEra = c => frac(c / RUN) < 0.5 ? 'boom' : 'asylum';
export const migW = c => { const u = frac(c / RUN); return { boom: smooth(0, 0.06, u) * (1 - smooth(0.44, 0.5, u)), asylum: smooth(0.5, 0.56, u) * (1 - smooth(0.94, 1, u)) }; };
export const RECRUIT = [["イタリア", 1955], ['Spain', 1960], ["ギリシャ", 1960], ["トルコ", 1961], ["モロッコ", 1963], ["ポルトガル", 1964], ["チュニジア", 1965], ["ユーゴスラビア", 1968]];   // West Germany's recruitment agreements
export const GUEST = { stop: ymd(1973, 11, 23), workers: 2.6 };   // the recruitment stop; about 2.6 million foreign workers in West Germany in 1973
export const WINDRUSH = { y: ymd(1948, 6, 22), passengers: 1027 };   // The National Archives: 1,027 passengers, most from the Caribbean
export const ASYLUM = { y: 2015, eu: 1255600, de: 441800, deArrivals: 890000 };   // Eurostat first-time asylum applicants, EU 2015 and Germany; about 890,000 arrivals registered in Germany
export const RIGHT = [
  { party: "国民戦線(フランス)", founded: 1972, mark: "ジャン=マリー・ル・ペンが大統領選の決選投票に進む、2002年" },
  { party: "自由党(オーストリア)", founded: 1956, mark: "イェルク・ハイダーの影響下で政権入り、2000年" },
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
  [1928, 'penicillin', "アレクサンダー・フレミングがペニシリンを発見(大量生産は1940年代から)"], [1948, 'NHS', "イギリスの国民保健サービス:すべての人に無料の医療"],
  [1961, "ピル", "経口避妊薬(ピル)が西ドイツとイギリスで発売"], [1967, "中絶法", "イギリスの中絶法。フランスが避妊を認める"],
  [1978, 'IVF', "体外受精で初めて受胎した赤ちゃん、ルイーズ・ブラウンがイギリスで誕生"], [1996, "ドリー", "羊のドリー、成体の細胞から初めてつくられたクローン哺乳類"],
  [2003, 'genome', "ヒトゲノムの塩基配列が解読される"],
];
export const IVF = { y: ymd(1978, 7, 25) };
export const LAWS = [   // abortion made legal (on broad grounds)
  ["イギリス(北アイルランドを除く)", 1967], ["フランス(ヴェイユ法)", 1975], ["西ドイツ", 1976], ["イタリア", 1978], ["アイルランド(国民投票)", 2018],
];

// ---------- 9.13 globalization: the technologies of connection, and the response (a strip, 1920–2020) ----------
// k: tc communications technology (red), us American goods and culture (dark), gr the Greens and the critics (blue)
export const TECH = { from: 1920, to: 2020, step: 10 };
export const techYear = yearClock(TECH.from, TECH.to, 0.03, 0.86, 0.92);
export const TECH_EVENTS = [
  { y: 1922, k: 'tc', short: "BBCラジオ", text: "英国放送会社が放送を開始" },
  { y: 1936, k: 'tc', short: "BBCテレビ", text: "BBCが定期テレビ放送を開始" },
  { y: 1950, k: 'us', short: 'Coca-Cola', text: "コカ・コーラの拡大に、フランスの批評家が「コカ・コロニゼーション」と非難" },
  { y: 1956, k: 'tc', short: "ユーロビジョン", text: "第1回ユーロビジョン・ソング・コンテストが西ヨーロッパ全域に放送された" },
  { y: 1962, k: 'tc', short: "テルスター", text: "衛星による、大西洋をまたぐ初のテレビ生中継" },
  { y: 1972, k: 'gr', short: "成長の限界", text: "ローマ・クラブの報告書が地球の資源の枯渇を警告" },
  { y: 1983, k: 'gr', short: "緑の党", text: "西ドイツの緑の党が連邦議会に進出(5.6%、27議席)" },
  { y: 1989, k: 'tc', short: "ウェブ", text: "ティム・バーナーズ=リーがCERNでワールド・ワイド・ウェブを提案" },
  { y: 1990, k: 'us', short: "モスクワのマクドナルド", text: "モスクワにマクドナルドが開店" },
  { y: 1991, k: 'tc', short: 'GSM', text: "フィンランドで初のGSM携帯電話の通話" },
  { y: 1992, k: 'us', short: "ユーロ・ディズニー", text: "ユーロ・ディズニーがパリ郊外に開園" },
  { y: 1995, k: 'tc', short: 'WTO', text: "世界貿易機関(WTO)がGATTに代わる" },
  { y: 1997, k: 'gr', short: "京都", text: "温室効果ガスに関する京都議定書" },
  { y: 1999, k: 'gr', short: "ミヨー", text: "フランスの農民がミヨーでマクドナルドを解体" },
  { y: 2007, k: 'tc', short: 'smartphone', text: "スマートフォン:誰のポケットにもインターネット" },
  { y: 2015, k: 'gr', short: "パリ", text: "パリ協定(気候変動)" },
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
  { k: "視覚芸術", items: "キュビスム(ピカソ、ブラック、1907年から)、未来派(1909年)、ダダ(チューリヒ、1916年)、シュルレアリスム(1924年)、抽象表現主義、ポップ・アート" },
  { k: 'architecture', items: "バウハウス(ヴァイマル、1919年)、モダニズム(ル・コルビュジエ)、ポストモダニズム" },
  { k: 'music', items: "ストラヴィンスキーの『春の祭典』(パリ、1913年)、シェーンベルクの十二音技法、リヒャルト・シュトラウス" },
  { k: 'writers', items: "カフカ、ジョイス(『ユリシーズ』、1922年)、ウルフ、レマルク(『西部戦線異状なし』、1929年)、サルトル" },
];
export const VATICAN2 = { a: ymd(1962, 10, 11), b: ymd(1965, 12, 8) };
export const JP2 = { elected: ymd(1978, 10, 16), poland: 1979 };

// ---------- 9.15 the unit on one strip, 1914–2025 ----------
// k: cw the Cold War and the division (blue), eu integration and the new Europe (red), so society and culture (dark)
export const TIME = { from: 1910, to: 2030, step: 10 };
export const timeYear = yearClock(TIME.from, TIME.to, 0.03, 0.86, 0.92);
export const EVENTS = [
  { y: 1917, k: 'cw', short: "独立革命", text: "ボリシェヴィキがロシアで権力を握る" },
  { y: 1945, k: 'cw', short: "ヤルタ", text: "ヤルタ。軍隊が出会った場所でヨーロッパが分かれる" },
  { y: 1948, k: 'eu', short: "マーシャル", text: "マーシャル・プランが始まる" },
  { y: 1949, k: 'cw', short: 'NATO', text: "NATO。2つのドイツ国家" },
  { y: 1949, k: 'so', short: "第二の性", text: "ボーヴォワールの『第二の性』" },
  { y: 1956, k: 'cw', short: "ハンガリー", text: "ハンガリー蜂起が鎮圧される" },
  { y: 1957, k: 'eu', short: "ローマ", text: "ローマ条約" },
  { y: 1961, k: 'cw', short: "壁", text: "ベルリンの壁" },
  { y: 1962, k: 'so', short: "第2バチカン公会議", text: "第2バチカン公会議が開会" },
  { y: 1962, k: 'eu', short: "アルジェリア", text: "アルジェリア独立" },
  { y: 1968, k: 'so', short: '1968', text: "パリの1968年5月。プラハの春" },
  { y: 1973, k: 'eu', short: "石油ショック", text: "石油ショックで好況が終わる" },
  { y: 1979, k: 'so', short: "サッチャー", text: "サッチャー、イギリス初の女性首相" },
  { y: 1989, k: 'cw', short: '1989', text: "東ヨーロッパで共産党支配が終わる" },
  { y: 1991, k: 'cw', short: "ソ連の終わり", text: "ソ連の解体。ユーゴスラヴィアの戦争" },
  { y: 1993, k: 'eu', short: "マーストリヒト", text: "ヨーロッパ連合" },
  { y: 2004, k: 'eu', short: "拡大", text: "10の新規加盟国、うち8か国はかつて共産党支配" },
  { y: 2015, k: 'so', short: "庇護", text: "1百万人を超える庇護申請者" },
  { y: 2020, k: 'eu', short: "ブレグジット", text: "イギリスがEUを離脱" },
  { y: 2022, k: 'cw', short: "ウクライナ", text: "ロシアがウクライナに侵攻" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1914, b: 1918, k: 'ink', name: "第一次世界大戦" }, { a: 1939, b: 1945, k: 'ink', name: "第二次世界大戦" },
  { a: 1947, b: 1991, k: 'cw', name: "冷戦" }, { a: 1950, b: 1973, k: 'so', name: "好況" }, { a: 1993, b: 2025, k: 'eu', name: "ヨーロッパ連合" },
];
export const UKRAINE = { crimea: 2014, invasion: ymd(2022, 2, 24) };
