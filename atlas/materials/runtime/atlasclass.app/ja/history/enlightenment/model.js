// Scientific, philosophical and political developments, c. 1648–1815: every date, number, work and state the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Regions are drawn on the hex map as rules on a tile's country and [lon, lat] (a polygon, a distance from a place): a
// schematic of who ruled where, not a survey. Dates are Britannica's unless noted; population figures are the
// historians' estimates named beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1648, to: 1815 };
export const EXAM = '10–15%';
export const RUN = 30;                                   // every scene's run, s
export const STILL = 24;                                 // the reduced-motion moment: late in each run, all drawn
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude), as maps.js
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
const tag = (f, cs) => Object.assign(f, cs && { cs: new Set(cs) });
const C = (...n) => tag(t => n.includes(t.country), n);
const P = poly => tag(t => inPoly(poly, t.lon, t.lat));
const near = (lon, lat, r) => tag(t => dist(t, lon, lat) < r);
const is = (c, f) => tag(t => t.country === c && f(t), [c]);
const any = (...fs) => tag(t => fs.some(f => f(t)), fs.every(f => f.cs) && fs.flatMap(f => [...f.cs]));
const and = (a, f) => tag(t => a(t) && f(t), a.cs && [...a.cs]);
export const pass = (w, t) => !w.cs || w.cs.has(t.country);

// ---------- the cover: royal and national academies and societies of science, by the year each was founded ----------
export const ACADEMIES = [
  { key: 'leopoldina', name: "レオポルディーナ", city: "シュヴァインフルト", lon: 10.23, lat: 50.05, y: 1652 },
  { key: 'cimento', name: "チメント・アカデミー", city: "フィレンツェ", lon: 11.26, lat: 43.77, y: 1657 },
  { key: 'royal-society', name: "王立協会", city: "ロンドン", lon: -0.13, lat: 51.51, y: 1660 },
  { key: 'academie', name: "科学アカデミー", city: "パリ", lon: 2.35, lat: 48.86, y: 1666 },
  { key: 'berlin', name: "ベルリン科学協会", city: "ベルリン", lon: 13.4, lat: 52.52, y: 1700 },
  { key: 'uppsala', name: "王立科学協会", city: "ウプサラ", lon: 17.64, lat: 59.86, y: 1710 },
  { key: 'bologna', name: "科学研究所", city: "ボローニャ", lon: 11.34, lat: 44.49, y: 1714 },
  { key: 'petersburg', name: "科学アカデミー", city: "サンクトペテルブルク", lon: 30.32, lat: 59.94, y: 1724 },
  { key: 'stockholm', name: "スウェーデン王立科学アカデミー", city: "ストックホルム", lon: 18.07, lat: 59.33, y: 1739 },
  { key: 'copenhagen', name: "デンマーク王立アカデミー", city: "コペンハーゲン", lon: 12.57, lat: 55.68, y: 1742 },
  { key: 'gottingen', name: "ゲッティンゲン科学アカデミー", city: "ゲッティンゲン", lon: 9.93, lat: 51.54, y: 1751 },
  { key: 'haarlem', name: "ホラント科学協会", city: "ハールレム", lon: 4.64, lat: 52.38, y: 1752 },
  { key: 'munich', name: "バイエルン科学アカデミー", city: "ミュンヘン", lon: 11.58, lat: 48.14, y: 1759 },
  { key: 'trondheim', name: "ノルウェー王立協会", city: "トロンハイム", lon: 10.4, lat: 63.43, y: 1760 },
  { key: 'mannheim', name: "プファルツ科学アカデミー", city: "マンハイム", lon: 8.47, lat: 49.49, y: 1763 },
  { key: 'barcelona', name: "王立科学・芸術アカデミー", city: "バルセロナ", lon: 2.17, lat: 41.39, y: 1764 },
  { key: 'brussels', name: "帝立王立アカデミー", city: "ブリュッセル", lon: 4.35, lat: 50.85, y: 1772 },
  { key: 'lisbon', name: "科学アカデミー", city: "リスボン", lon: -9.14, lat: 38.72, y: 1779 },
  { key: 'turin', name: "王立科学アカデミー", city: "トリノ", lon: 7.69, lat: 45.07, y: 1783 },
  { key: 'edinburgh', name: "エディンバラ王立協会", city: "エディンバラ", lon: -3.19, lat: 55.95, y: 1783 },
  { key: 'prague', name: "ボヘミア王立協会", city: "プラハ", lon: 14.42, lat: 50.08, y: 1784 },
  { key: 'dublin', name: "アイルランド王立アカデミー", city: "ダブリン", lon: -6.26, lat: 53.35, y: 1785 },
];
export const RING = { r: 1.5, spread: 5 };              // degrees round each academy; years for its ring to fill
// the year a tile turns red: its nearest academy's founding, plus the time for the ring to reach it
export const arrival = t => { let y = Infinity; for (const a of ACADEMIES) { const d = dist(t, a.lon, a.lat); if (d < RING.r) y = Math.min(y, a.y + RING.spread * d / RING.r); } return y; };
export const academiesBy = y => ACADEMIES.filter(a => a.y <= y).length;

// ---------- 4.1 the works on one strip, 1450–1800 (k: ctx the earlier changes, sci the Scientific Revolution, enl the
// Enlightenment) ----------
export const STRIP = { from: 1440, to: 1800 };
export const WORKS = [
  { y: 1455, k: 'ctx', short: 'Gutenberg Bible', text: "グーテンベルクが活版印刷で聖書を印刷(1455年ごろ)" },
  { y: 1492, k: 'ctx', short: "コロンブス", text: "コロンブスがカリブ海に到達" },
  { y: 1517, k: 'ctx', short: "ルター", text: "ルターの九十五か条の論題" },
  { y: 1543, k: 'sci', short: "コペルニクス", text: "コペルニクス『天球の回転について』" },
  { y: 1543, k: 'sci', short: "ヴェサリウス", text: "ヴェサリウス『人体の構造について』" },
  { y: 1609, k: 'sci', short: "ケプラー", text: "ケプラー『新天文学』:火星の軌道は楕円である" },
  { y: 1610, k: 'sci', short: "ガリレオ", text: "ガリレオ『星界の報告』:木星の衛星" },
  { y: 1620, k: 'sci', short: "ベーコン", text: "ベーコン『ノヴム・オルガヌム』:実験からの帰納" },
  { y: 1628, k: 'sci', short: "ハーヴィー", text: "ハーヴィー『心臓と血液の運動について』" },
  { y: 1637, k: 'sci', short: "デカルト", text: "デカルト『方法序説』:演繹" },
  { y: 1648, k: 'ctx', short: "ウェストファリア", text: "ウェストファリア条約が三十年戦争を終結させる" },
  { y: 1687, k: 'sci', short: "ニュートン", text: "ニュートン『プリンキピア』:万有引力" },
  { y: 1689, k: 'enl', short: "ロック", text: "ロック『統治二論』" },
  { y: 1748, k: 'enl', short: "モンテスキュー", text: "モンテスキュー『法の精神』" },
  { y: 1751, k: 'enl', short: "『百科全書』", text: "『百科全書』の第1巻" },
  { y: 1762, k: 'enl', short: "ルソー", text: "ルソー『社会契約論』と『エミール』" },
  { y: 1764, k: 'enl', short: "ベッカリーア", text: "ベッカリーア『犯罪と刑罰』" },
  { y: 1776, k: 'enl', short: "Smith", text: "スミス『国富論』" },
  { y: 1792, k: 'enl', short: "ウルストンクラフト", text: "ウルストンクラフト『女性の権利の擁護』" },
];
export const work = s => WORKS.find(w => w.short === s);
export const workIn = y => { let e = null; for (const w of WORKS) if (w.y <= y + 1e-6) e = w; return e; };
export const LANES = { ctx: "それ以前の変化", sci: "科学革命", enl: "啓蒙思想" };

// ---------- 4.2 the two models of the heavens, and Harvey's circulation ----------
// Periods are rounded so the loop closes: Earth 7.5 s a year, Mars 15 s (two years; the real Mars year is 1.88), so
// Earth laps Mars once every 15 s and Mars loops back once a lap. Orbits are circles; radii in astronomical units.
export const SKY = { earth: 7.5, mars: 15, rE: 1, rM: 1.52, marsYear: 1.88, t0: STILL };   // t0: an opposition (Earth between Sun and Mars)
export const angE = c => TAU * (c - SKY.t0) / SKY.earth, angM = c => TAU * (c - SKY.t0) / SKY.mars;
export const earthAt = c => [SKY.rE * Math.cos(angE(c)), SKY.rE * Math.sin(angE(c))];
export const marsAt = c => [SKY.rM * Math.cos(angM(c)), SKY.rM * Math.sin(angM(c))];
// Mars as seen from Earth: the geocentric picture is the same motion with Earth held still (deferent + epicycle)
export const marsFromEarth = c => { const e = earthAt(c), m = marsAt(c); return [m[0] - e[0], m[1] - e[1]]; };
export const marsLon = c => { const [x, y] = marsFromEarth(c); return Math.atan2(y, x); };
export const retrograde = c => { let d = marsLon(c + 0.01) - marsLon(c - 0.01); d = (d + 3 * Math.PI) % TAU - Math.PI; return d < 0; };
export const HEART = { lap: 10 };                       // s for blood to go round both loops: three laps a run
export const SCIENTISTS = [
  { name: "ニコラウス・コペルニクス", life: '1473–1543', work: "『天球の回転について』", y: 1543, idea: "中心にあるのは地球ではなく太陽" },
  { name: "ティコ・ブラーエ", life: '1546–1601', work: "ウラニボリでの観測", y: '1576–1597', idea: "肉眼による惑星の最も正確な測定" },
  { name: "ヨハネス・ケプラー", life: '1571–1630', work: "『新天文学』", y: 1609, idea: "惑星は楕円を描いて動き、太陽に近いほど速い" },
  { name: "ガリレオ・ガリレイ", life: '1564–1642', work: "『星界の報告』、『天文対話』", y: '1610; 1632', idea: "望遠鏡による観測:木星の衛星、金星の満ち欠け" },
  { name: "アイザック・ニュートン", life: '1642–1727', work: "『自然哲学の数学的諸原理』(プリンキピア)", y: 1687, idea: "運動の三法則と万有引力" },
  { name: "アンドレアス・ヴェサリウス", life: '1514–1564', work: "『人体の構造について』", y: 1543, idea: "解剖に基づく解剖学。ガレノスの誤りを正した" },
  { name: "ウィリアム・ハーヴィー", life: '1578–1657', work: "『心臓と血液の運動について』", y: 1628, idea: "心臓は血液を閉じた回路に沿って送り出すポンプである" },
  { name: "フランシス・ベーコン", life: '1561–1626', work: "『ノヴム・オルガヌム』", y: 1620, idea: "帰納:多くの観察から一般法則を導く" },
  { name: "ルネ・デカルト", life: '1596–1650', work: "『方法序説』", y: 1637, idea: "演繹:確かな第一原理から理性によって下る" },
];
export const GALILEO = { trial: 1633, dialogue: 1632, messenger: 1610 };

// ---------- 4.3 the salon and the Encyclopédie ----------
export const SALON = { turn: 5, guests: 5 };            // s each speaker holds the floor: the hostess and five guests, one round a run
export const ENCY = { from: 1751, to: 1772, textVols: 17, plateVols: 11, articles: '72,000', banned: 1759 };
// text volumes 1–7 came out one a year, 1751–1757; the privilege was revoked in 1759 and volumes 8–17 appeared together
// in 1765. The plates' eleven volumes came out 1762–1772 (spread evenly here: a schematic).
export const TEXT_YEARS = [1751, 1752, 1753, 1754, 1755, 1756, 1757, ...Array(10).fill(1765)];
export const PLATE_YEARS = Array.from({ length: 11 }, (_, i) => 1762 + i);
export const encyBy = y => ({ text: TEXT_YEARS.filter(v => v <= y).length, plates: PLATE_YEARS.filter(v => v <= y).length });
export const ENCY_RUN = { from: 1748, to: 1774 };
export const PHILOSOPHES = [
  { name: "ジョン・ロック", life: '1632–1704', work: "『統治二論』、『人間知性論』", y: 1689, idea: "生命・自由・財産という自然権。同意による統治。心は白紙である" },
  { name: "モンテスキュー", life: '1689–1755', work: "『法の精神』", y: 1748, idea: "権力分立:立法、行政、司法" },
  { name: "ヴォルテール", life: '1694–1778', work: "『イギリス便り』(哲学書簡)、『カンディード』、『寛容論』", y: '1734; 1759; 1763', idea: "宗教的寛容、言論の自由、教会権力への攻撃" },
  { name: "ドゥニ・ディドロ", life: '1713–1784', work: "『百科全書』(ダランベールとともに)", y: '1751–1772', idea: "すべての知識を理性によって整理し、広い読者に向けて" },
  { name: "ジャン=ジャック・ルソー", life: '1712–1778', work: "『社会契約論』、『エミール』", y: 1762, idea: "一般意志。人民主権。女性には別の領域" },
  { name: "チェーザレ・ベッカリーア", life: '1738–1794', work: "『犯罪と刑罰』", y: 1764, idea: "拷問と死刑に反対" },
  { name: "フランソワ・ケネー", life: '1694–1774', work: "『経済表』", y: 1758, idea: "重農主義者:富の源泉は土地。自由放任" },
  { name: "アダム・スミス", life: '1723–1790', work: "国富論", y: 1776, idea: "自由貿易、分業、市場の「見えざる手」" },
  { name: "デイヴィッド・ヒューム", life: '1711–1776', work: "『人間本性論』、『自然宗教をめぐる対話』", y: '1739–1740; 1779', idea: "懐疑論:奇跡と因果関係への疑い" },
  { name: "メアリ・ウルストンクラフト", life: '1759–1797', work: "女性の権利の擁護", y: 1792, idea: "女性も男性と同じように理性を働かせ、同じ教育を受けるに値する" },
];

// ---------- 4.4 the new farming, the people, the town ----------
// the Norfolk four-course rotation: no fallow; a field moves on a step each year (four years a run)
export const NORFOLK = { years: 4 };
export const CROPS = [
  { key: 'wheat', name: 'wheat', h: 1, fodder: false },
  { key: 'turnips', name: "カブ(冬の飼料)", h: 0.28, fodder: true },
  { key: 'barley', name: 'barley', h: 0.8, fodder: false },
  { key: 'clover', name: "クローバー(飼料。窒素を固定する)", h: 0.2, fodder: true },
];
export const FIELDS4 = ["畑1", "畑2", "畑3", "畑4"];
export const cropOf = (field, year) => (field + year) % 4;
export const farmNow = c => { const v = 4 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k, crops: [0, 1, 2, 3].map(i => cropOf(i, k)) }; };
export const CROPPED = { three: 2 / 3, four: 1 };        // the share of arable in crops each year
// England's population (Wrigley and Schofield, The Population History of England, 1981), millions
export const ENGLAND = [[1701, 5.06], [1751, 5.77], [1801, 8.66]];
// London's population (E. A. Wrigley's estimates), people
export const LONDON = [[1700, 575000], [1750, 675000], [1801, 959000]];
export const TOWN = { from: 1700, to: 1801, houses: 30, walk: 10 };   // houses at the 1801 size; s for a migrant's walk: three a run
export const lerpData = (d, y) => { if (y <= d[0][0]) return d[0][1]; for (let i = 1; i < d.length; i++) if (y <= d[i][0]) return d[i - 1][1] + (d[i][1] - d[i - 1][1]) * (y - d[i - 1][0]) / (d[i][0] - d[i - 1][0]); return d[d.length - 1][1]; };
export const latest = (d, y) => { let r = null; for (const p of d) if (p[0] <= y + 1e-6) r = p; return r; };
export const MARSEILLE = { y: 1720, dead: '50,000', of: '90,000' };   // the last great plague of western Europe, 1720–1722: about 50,000 of Marseille's 90,000 people died (estimates vary)
export const MARRIAGE = { women: '25–26', men: '27–28', never: '10–20%' };   // the European marriage pattern, west of the Hajnal line: ages at first marriage; share never marrying
export const INOCULATION = { montagu: 1721, jenner: 1796 };

// ---------- 4.5 culture, the press and readers ----------
// signatures in French marriage registers (the Maggiolo survey, as Furet and Ozouf give it), percent able to sign
export const LITERACY = { periods: ['1686–1690', '1786–1790'], men: [29, 47], women: [14, 27] };
export const PRESS = { pull: 5 };                      // s per sheet: six a run
export const ART = [
  { name: "ジャン・ロレンツォ・ベルニーニ", what: "サン・ピエトロ大聖堂のバルダッキーノ(1623–1634年)と列柱廊(1656–1667年)", style: 'Baroque' },
  { name: "ディエゴ・ベラスケス", what: "『ラス・メニーナス』(1656年)。スペイン王フェリペ4世のために描かれた", style: 'Baroque' },
  { name: "J・S・バッハとG・F・ヘンデル", what: "教会カンタータと受難曲。ヘンデルの『メサイア』(1742年)", style: 'Baroque' },
  { name: "レンブラントとフェルメール", what: "商人の買い手向けのオランダの肖像画、集団肖像画、室内の情景", style: 'Dutch Golden Age' },
  { name: "ジャック=ルイ・ダヴィッド", what: "『ホラティウス兄弟の誓い』(1784年)", style: 'Neoclassical' },
  { name: "ジャック=ジェルマン・スフロ", what: "パリのサント=ジュヌヴィエーヴ教会(1757年着工)。1791年にパンテオンとなる", style: 'Neoclassical' },
];
export const NOVELS = [
  { who: "ダニエル・デフォー", what: "『ロビンソン・クルーソー』", y: 1719 }, { who: "サミュエル・リチャードソン", what: "『パミラ』", y: 1740 },
  { who: "ヘンリー・フィールディング", what: "『トム・ジョーンズ』", y: 1749 }, { who: "J・W・フォン・ゲーテ", what: "『若きヴェルターの悩み』", y: 1774 },
  { who: "ジェーン・オースティン", what: "『高慢と偏見』", y: 1813 },
];

// ---------- 4.6 enlightened absolutism and the partitions of Poland (pow: prussia, habsburg, russia, poland) ----------
export const POWER = { from: 1740, to: 1800 };
// Poland-Lithuania in 1772, Courland (its vassal) and Polish Livonia with it
const PL1772 = [[16.9, 54.6], [18.4, 54.8], [19.4, 54.4], [19.5, 53.9], [19.8, 53.4], [21.0, 53.2], [22.0, 53.3], [22.8, 53.9], [22.8, 55.05], [21.3, 55.25],
  [21.1, 55.9], [21.0, 56.5], [21.6, 57.4], [22.6, 57.75], [23.5, 57.05], [24.0, 56.85], [25.85, 56.5], [26.4, 56.7], [27.2, 57.1], [28.2, 56.7], [28.3, 56.1],
  [28.8, 55.8], [30.8, 55.6], [31.6, 55.0], [31.3, 54.0], [31.8, 53.0], [31.0, 52.0], [30.5, 51.3], [30.5, 50.4], [31.3, 49.5], [31.0, 48.6], [29.5, 48.0],
  [28.0, 48.2], [26.5, 48.3], [24.8, 48.6], [23.0, 49.0], [22.4, 49.2], [20.5, 49.4], [19.3, 49.5], [18.9, 49.9], [18.6, 50.6], [18.3, 51.2], [17.5, 51.3],
  [16.6, 51.6], [16.0, 52.1], [15.6, 52.6], [16.0, 53.2], [16.6, 53.5]];
const EAST_PRUSSIA = [[19.4, 54.4], [19.9, 54.6], [20.5, 54.95], [21.1, 55.7], [21.3, 55.25], [22.8, 55.05], [22.8, 53.9], [22.0, 53.3], [21.0, 53.2], [19.8, 53.4], [19.5, 53.9]];
const BRANDENBURG = [[10.6, 52.0], [11.0, 52.9], [11.6, 53.1], [12.3, 53.3], [13.3, 53.6], [13.8, 53.9], [14.3, 54.0], [15.5, 54.25], [16.8, 54.65], [17.7, 54.8],
  [17.6, 54.2], [16.9, 54.6], [16.6, 53.5], [16.0, 53.2], [15.6, 52.6], [16.0, 52.1], [15.1, 51.9], [14.7, 51.6], [14.0, 51.6], [13.2, 51.7], [12.3, 51.8], [11.5, 51.8], [10.9, 51.8]];
// Poland's Ukrainian palatinates reach a little past the polygon's edge on the hex grid (Bukovina and Transcarpathia excepted)
const inPL = t => inPoly(PL1772, t.lon, t.lat) || (t.country === 'Ukraine' && t.lon < 29.5 && t.lat > 48.0 && !(t.lon < 24.6 && t.lat < 48.65) && !(t.lon > 25.0 && t.lon < 26.6 && t.lat < 48.6));
const pl = f => tag(t => inPL(t) && f(t));
const DANZIG = [18.65, 54.35], THORN = [18.6, 53.01];
const z72P = pl(t => t.lat > 52.9 && t.lon < 19.8 && dist(t, ...DANZIG) > 0.35 && dist(t, ...THORN) > 0.3);
const z72A = pl(t => t.lon > 19.4 && t.lon < 26.3 && t.lat < (t.lon < 21.4 ? 50.05 : 50.8));
const z72R = pl(t => (t.lat > 55.4 && t.lon > 25.8) || (t.lon > 29.3 && t.lat > 54.0) || (t.lon > 30.0 && t.lat > 52.4));
const z93P = pl(t => t.lon < 20.5 && t.lat > 50.6);
const z93R = pl(t => t.lon > 26.0);
const z95P = pl(t => t.lat > 52.0 && t.lat < 55.05 && t.lon < 23.6);
const z95A = pl(t => t.lat <= 52.0 && t.lon < 24.0);
const SILESIA = is('Poland', t => !inPL(t) && t.lat < 51.8 && t.lon > 14.9 && t.lon < 19.2);
const BUKOVINA = any(is('Ukraine', t => t.lat > 47.9 && t.lat < 48.6 && t.lon > 25.0 && t.lon < 26.6), is("ルーマニア", t => t.lat > 47.4 && t.lon > 25.0 && t.lon < 26.6));
export const PART = [1772, 1793, 1795];
export const POWERS = [
  // the partitions first (the first rule that holds for a tile at a year wins), then Silesia, then the standing states
  { key: 'p72', pow: 'prussia', a: 1772, where: z72P }, { key: 'a72', pow: 'habsburg', a: 1772, where: z72A }, { key: 'r72', pow: 'russia', a: 1772, where: any(z72R, is("ベラルーシ", t => !inPL(t))) },
  { key: 'p93', pow: 'prussia', a: 1793, where: z93P }, { key: 'r93', pow: 'russia', a: 1793, where: z93R },
  { key: 'p95', pow: 'prussia', a: 1795, where: z95P }, { key: 'a95', pow: 'habsburg', a: 1795, where: z95A }, { key: 'r95', pow: 'russia', a: 1795, where: pl(() => true) },
  { key: 'poland', pow: 'poland', where: pl(() => true) },
  { key: 'silesiaP', pow: 'prussia', seed: [16.9, 51.1], d0: 1740.95, d1: 1742, far: 2.6, where: SILESIA },   // invaded December 1740; ceded 1742
  { key: 'silesiaH', pow: 'habsburg', where: SILESIA },
  { key: 'eastPrussia', pow: 'prussia', where: P(EAST_PRUSSIA) },
  { key: 'brandenburg', pow: 'prussia', where: tag(t => (t.country === 'Germany' || t.country === 'Poland') && inPoly(BRANDENBURG, t.lon, t.lat) || (t.country === 'Poland' && !inPL(t) && t.lat >= 51.8), ['Germany', 'Poland']) },
  { key: 'westlands', pow: 'prussia', where: any(near(7.5, 51.45, 0.55), near(6.2, 51.75, 0.4), near(8.9, 52.3, 0.4)) },   // Mark, Cleves, Minden
  { key: 'eastFrisia', pow: 'prussia', a: 1744, where: near(7.3, 53.4, 0.5) },
  { key: 'bukovina', pow: 'habsburg', a: 1775, where: BUKOVINA },
  { key: 'habsburg', pow: 'habsburg', where: any(C("オーストリア", "チェコ", "スロバキア", "ハンガリー", "スロベニア", "クロアチア", "ベルギー", "ルクセンブルク"),
    is("ルーマニア", t => (t.lat > 45.4 && t.lon < 26.0) || (t.lon < 22.6 && t.lat > 44.6)), is("セルビア", t => t.lat > 44.9), is('Ukraine', t => t.lon < 24.6 && t.lat < 48.65), is("イタリア", t => t.lat > 44.9 && t.lat < 46.6 && t.lon > 8.6 && t.lon < 11.0)) },
  { key: 'kuban', pow: 'russia', a: 1783, where: is('Russia', t => t.lat < 47.2 && t.lat > 44.5) },
  { key: 'russia', pow: 'russia', where: any(is('Russia', t => t.lat >= 47.2 && !(t.lon < 23.5 && t.lat < 55.5)), C("エストニア"), is("ラトビア", t => !inPL(t))) },
  { key: 'oldFinland', pow: 'russia', a: 1743, where: is("フィンランド", t => t.lon > 26.8) },
  { key: 'hetmanate', pow: 'russia', where: is('Ukraine', t => !inPL(t) && t.lat > 47.5 && t.lon > 29.5) },
  { key: 'crimea', pow: 'russia', a: 1783, where: is('Ukraine', t => !inPL(t) && t.lon >= 31.5) },
  { key: 'yedisan', pow: 'russia', a: 1792, where: is('Ukraine', t => !inPL(t) && t.lon > 29.5) },
];
export const POWER_NAMES = { prussia: 'Prussia', habsburg: "ハプスブルク君主国", russia: 'Russia', poland: 'Poland-Lithuania' };
export const MONARCHS = [
  { key: 'fw1', name: "フリードリヒ・ヴィルヘルム1世", state: 'Prussia', a: 1713, b: 1740, enlightened: false, did: "「兵隊王」。軍を約80,000人にまで育て、効率的で倹約的な官僚制を築いた" },
  { key: 'f2', name: "フリードリヒ2世(大王)", state: 'Prussia', a: 1740, b: 1786, enlightened: true, did: "シュレジエンを奪取。ほとんどの司法拷問を廃止。宗教的寛容。学校の整備。自らを国家の「第一の僕」と称した。農奴制とユンカーの特権は維持した" },
  { key: 'mt', name: "マリア・テレジア", state: 'Habsburg monarchy', a: 1740, b: 1780, enlightened: false, did: "シュレジエンを失った後、税制・軍・官僚制を改革。国営の初等学校を開始(1774年)。農民が負っていたロボット(賦役)を制限した" },
  { key: 'j2', name: "ヨーゼフ2世", state: 'Habsburg monarchy', a: 1780, b: 1790, enlightened: true, did: "寛容令(1781年)。農奴を人身的拘束から解放(1781年)。観想修道院を閉鎖。ドイツ語を統治の言語とした" },
  { key: 'c2', name: "エカチェリーナ2世(大帝)", state: 'Russia', a: 1762, b: 1796, enlightened: true, did: "ヴォルテールやディドロと文通。『訓令』(ナカース、1767年)はモンテスキューとベッカリーアに学んだ。プガチョフの乱(1773–1775年)の後は貴族と農奴制を強化した" },
];
export const rulersAt = y => MONARCHS.filter(m => m.a <= y && y < m.b);
export const TOLERATION = [
  { y: 1689, where: "イギリス", what: "寛容法:プロテスタントの非国教徒に礼拝を認める" },
  { y: 1781, where: 'Habsburg monarchy', what: "ヨーゼフ2世の寛容令:ルター派、カルヴァン派、正教徒に対して" },
  { y: 1782, where: "ウィーンと下オーストリア", what: "ヨーゼフ2世のユダヤ人に対する寛容令" },
  { y: 1787, where: "フランス", what: "ヴェルサイユ勅令:プロテスタントに市民としての地位を認める" },
  { y: 1791, where: "フランス", what: "ユダヤ人に完全な市民権" },
];
export const POWER_PLACES = [
  { key: 'berlin', name: "ベルリン", lon: 13.4, lat: 52.52, pal: 'red' }, { key: 'vienna', name: "ウィーン", lon: 16.37, lat: 48.21, pal: 'blue' },
  { key: 'petersburg', name: "サンクトペテルブルク", lon: 30.32, lat: 59.94, pal: 'dark' }, { key: 'warsaw', name: "ワルシャワ", lon: 21.01, lat: 52.23, pal: 'paper' },
  { key: 'moscow', name: "モスクワ", lon: 37.62, lat: 55.75, pal: 'dark' },
];

// ---------- 4.7 the causes and effects, as a web: col 0 the earlier changes, 1 the Scientific Revolution, 2 the
// Enlightenment, 3 its effects. The pulse runs one column a quarter of the run ----------
export const NODES = [
  { key: 'humanism', short: 'humanism', col: 0, row: 0, name: "ルネサンスの人文主義と再発見された古代の文献" },
  { key: 'print', short: 'printing', col: 0, row: 1, name: "印刷術" },
  { key: 'voyages', short: 'exploration', col: 0, row: 2, name: "大航海:新しい土地、植物、人々" },
  { key: 'reform', short: "宗教改革", col: 0, row: 3, name: "宗教改革が教会の権威を分裂させる" },
  { key: 'method', short: "新しい方法", col: 1, row: 0.8, name: "観察、実験、数学" },
  { key: 'laws', short: "自然法則", col: 1, row: 2.2, name: "自然法則:ニュートンの秩序ある宇宙" },
  { key: 'society', short: "理性と社会", col: 2, row: 0.5, name: "統治、法、経済に応用された理性" },
  { key: 'religion', short: "理神論と寛容", col: 2, row: 1.5, name: "理神論、懐疑論、そして寛容を求める主張" },
  { key: 'public', short: "読書する公衆", col: 2, row: 2.5, name: "サロン、コーヒーハウス、印刷物:読書する公衆" },
  { key: 'absolutists', short: "啓蒙専制主義", col: 3, row: 0, name: "啓蒙専制主義" },
  { key: 'toleration', short: 'toleration', col: 3, row: 1, name: "宗教的少数派への寛容" },
  { key: 'market', short: "自由貿易", col: 3, row: 2, name: "重商主義に対する自由貿易" },
  { key: 'revolution', short: 'revolutions', col: 3, row: 3, name: "アメリカ革命とフランス革命" },
];
export const EDGES = [
  ['humanism', 'method'], ['print', 'method'], ['voyages', 'method'], ['reform', 'method'], ['print', 'laws'], ['humanism', 'laws'],
  ['method', 'society'], ['laws', 'society'], ['laws', 'religion'], ['method', 'religion'], ['laws', 'public'],
  ['society', 'absolutists'], ['religion', 'toleration'], ['society', 'market'], ['society', 'revolution'], ['public', 'revolution'], ['public', 'absolutists'],
];
export const causeNow = c => { const v = 3 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k }; };   // k: which column the pulses leave
