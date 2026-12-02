// Revolution and the Constitution, 1754–1800: every date, number and name the pages, figure, readout, plates and
// questions use. Pure functions of the clock; each scene has a run (seconds) and every loop closes on itself.
// Dates are decimal years (yr(1776, 7, 4)); places are [lon, lat].
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const yr = (y, m = 1, d = 1) => y + (DAYS[m - 1] + d - 1) / 365;
const MON = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
// a decimal year back to a month and year ('June 1788')
export const monthOf = y => `${MON[Math.min(11, Math.floor(frac(y) * 12))]} ${Math.floor(y)}`;
export const fmt = n => n.toLocaleString('en-US');
// the step of a list [[date, …], …] in force at time y (the last one begun)
export const at = (list, y) => { let s = null; for (const e of list) if (y >= e[0]) s = e; return s; };
// a path of keyframes [[year, lon, lat], …] at year y: [lon, lat], or null outside it
export function along(keys, y) {
  if (y < keys[0][0] || y > keys[keys.length - 1][0]) return null;
  for (let i = 1; i < keys.length; i++) if (y <= keys[i][0]) {
    const [a, b] = [keys[i - 1], keys[i]], u = b[0] > a[0] ? smooth(0, 1, (y - a[0]) / (b[0] - a[0])) : 1;
    return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  }
  return [keys[keys.length - 1][1], keys[keys.length - 1][2]];
}

// ---------- page 0, the cover: Franklin's “Join, or Die” (Pennsylvania Gazette, May 9, 1754) ----------
// the woodcut's eight pieces, head to tail (Delaware went with Pennsylvania; Georgia was left off)
export const SNAKE = { date: "1754年5月9日", paper: "ペンシルベニア・ガゼット", run: 14,
  parts: ['N.E.', 'N.Y.', 'N.J.', 'P.', 'M.', 'V.', 'N.C.', 'S.C.'],
  names: ["ニューイングランド", "ニューヨーク", "ニュージャージー", "ペンシルベニア", "メリーランド", "バージニア", "ノースカロライナ", "サウスカロライナ"] };
export const snakeU = c => frac(c / SNAKE.run);
// piece k (0 the head) joins in turn from the head down, and comes apart again tail first: 0 cut apart, 1 joined
export const snakePiece = (c, k) => { const u = snakeU(c); return smooth(0.1 + 0.045 * k, 0.32 + 0.045 * k, u) * (1 - smooth(0.8 + 0.012 * (7 - k), 0.9 + 0.012 * (7 - k), u)); };
export const snakeJoin = c => Math.min(...SNAKE.parts.map((_, k) => snakePiece(c, k)));   // the whole snake: joined only when every piece is
// the chapter's arc in one table (page 0)
export const ARC = [
  ['1754–1763', "七年戦争。イギリスがフランスを北アメリカから追い出す"],
  ['1763–1775', "イギリスは植民地に課税し取り締まり、植民地の人々は抵抗する"],
  ['1775–1783', "独立戦争。1776年に独立を宣言"],
  ['1781–1789', "連合規約"],
  ['1787–1791', "憲法の起草、批准、修正(権利章典)"],
  ['1789–1800', "ワシントンとアダムズが新しい政府をつくる。最初の政党"],
];

// ---------- 3.2 the Seven Years' War in North America ----------
// claims are drawn by rules over the map's tiles (world.js), along these two lines. The divide is approximate: the
// Appalachian crest, which the Proclamation of 1763 made the limit of settlement.
export const DIVIDE = [[30.5, -82.2], [32.0, -82.9], [33.5, -83.5], [34.8, -83.3], [36.0, -82.0], [37.2, -80.6], [38.6, -79.6], [40.0, -78.7],
  [41.0, -77.6], [42.0, -76.0], [43.0, -74.8], [44.0, -73.6], [45.0, -71.6], [45.6, -70.5], [46.3, -69.4], [47.5, -68.0]];   // [lat, lon]
export const MISSISSIPPI = [[29.0, -89.3], [30.0, -91.2], [31.0, -91.6], [33.0, -91.1], [35.0, -90.1], [37.0, -89.2], [39.0, -90.4], [41.0, -91.0],
  [43.0, -91.2], [45.0, -92.9], [47.2, -95.2], [53, -95.2]];
export const lonAt = (line, lat) => {
  if (lat <= line[0][0]) return line[0][1];
  for (let i = 1; i < line.length; i++) if (lat <= line[i][0]) { const [a, b] = [line[i - 1], line[i]]; return a[1] + (b[1] - a[1]) * (lat - a[0]) / (b[0] - a[0]); }
  return line[line.length - 1][1];
};
export const SYW = { from: yr(1754, 5, 1), to: yr(1763, 12, 1), run: 40,
  debt: [75, 130],           // British national debt, £ millions, about, before and after the war (sources give 72–75 and 123–133)
  troops: 10000,             // the standing army Britain kept in North America after 1763
};
export const sywYear = c => sweep(c, SYW.from, SYW.to, SYW.run);
// when territory changed hands (for the tiles that did)
export const TRANSFER = { louisbourg: yr(1758, 7, 26), duquesne: yr(1758, 11, 25), niagara: yr(1759, 7, 26), quebec: yr(1759, 9, 13),
  montreal: yr(1760, 9, 8), fontainebleau: yr(1762, 11, 3), paris: yr(1763, 2, 10), proclamation: yr(1763, 10, 7) };
// where each transfer spread from (the tiles that changed hands turn over outward from here): [lon, lat]
export const TRANSFER_AT = { louisbourg: [-60.0, 45.9], duquesne: [-80.0, 40.44], niagara: [-79.06, 43.26], quebec: [-71.21, 46.81], montreal: [-73.57, 45.5],
  fontainebleau: [-90.07, 29.95], paris: [-80.0, 40.44] };
// British campaigns drawn on the map: [lon, lat] waypoints; set out (from), arrive, and the end (a defeat, a surrender)
export const CAMPAIGNS = [
  { name: "ブラドック、1755年", kind: 'army', from: yr(1755, 5, 29), arrive: yr(1755, 7, 9), to: yr(1755, 7, 9),            // from Fort Cumberland to the Monongahela
    pts: [[-78.76, 39.65], [-79.2, 39.8], [-79.6, 40.1], [-79.87, 40.41]] },
  { name: "フォーブズ、1758年", kind: 'army', from: yr(1758, 7, 1), arrive: yr(1758, 11, 25), to: yr(1758, 11, 25),           // (about) Carlisle, Raystown, Loyalhanna, the forks of the Ohio
    pts: [[-77.19, 40.2], [-78.5, 40.02], [-79.24, 40.24], [-80.0, 40.44]] },
  { name: "ウルフ、1759年", kind: 'ship', from: yr(1759, 6, 4), arrive: yr(1759, 6, 27), to: yr(1759, 9, 13),             // Louisbourg up the St. Lawrence to Quebec; the siege to September 13
    pts: [[-60.0, 45.9], [-60.4, 47.2], [-64.3, 49.1], [-67.6, 48.9], [-70.0, 47.6], [-71.21, 46.81]] },
  { name: "アマースト、1760年", kind: 'army', from: yr(1760, 8, 10), arrive: yr(1760, 9, 6), to: TRANSFER.montreal,          // Oswego down the St. Lawrence to Montreal
    pts: [[-76.51, 43.46], [-75.8, 44.3], [-74.8, 44.95], [-73.57, 45.5]] },
];
export const SYW_EVENTS = [
  [yr(1754, 5, 28), "ジュモンヴィル・グレンとネセシティ砦", -79.6, 39.85, "若きジョージ・ワシントン率いるヴァージニア民兵が、フランスの一隊を待ち伏せる(5月28日)。フランス軍は彼にネセシティ砦を明け渡させる(7月3日)。戦争が始まる。"],
  [yr(1754, 6, 19), "オールバニー会議", -73.76, 42.65, "7つの植民地が集まる。共通の評議会を置くフランクリンのオールバニー連合案は、すべての植民地議会とイギリスに退けられる。"],
  [yr(1755, 7, 9), "ブラドックの敗北", -79.87, 40.41, "フランス軍と先住民の軍が、デュケーン砦の近くでブラドック将軍のイギリス軍を敗走させる。"],
  [TRANSFER.louisbourg, "ルイブール", -60.0, 45.9, "イギリスがケープ・ブレトン島のフランスの要塞を奪う(1758年7月)。セントローレンス川への道が開ける。"],
  [TRANSFER.duquesne, "デュケーン砦", -80.0, 40.44, "フランスはオハイオ川の合流点の砦を放棄し、イギリスはそれを再建してピット砦とする。"],
  [TRANSFER.quebec, "ケベック", -71.21, 46.81, "ウルフがアブラハム平原でモンカルムを破る(1759年9月13日)。ケベックが降伏する。"],
  [TRANSFER.montreal, "モントリオール", -73.57, 45.5, "モントリオールが降伏する(1760年9月)。ヌーヴェル・フランスはイギリスの手に落ちる。"],
  [TRANSFER.paris, "パリ条約", null, null, "フランスはイギリスにカナダとミシシッピ川の東の土地を譲り、スペインはイギリスにフロリダを譲る。フランスはすでに、川の西のルイジアナとニューオーリンズをスペインに譲っていた(1762年)。"],
  [yr(1763, 5, 7), "ポンティアックの戦争", -83.05, 42.33, "ポンティアック(オタワ族)と同盟した諸部族が、1763年5月から五大湖周辺のイギリスの砦を攻撃する。"],
  [TRANSFER.proclamation, "1763年の国王宣言", null, null, "国王は、アパラチアの分水嶺より西への植民地人の入植を禁じる。"],
];

// ---------- 3.3 taxation without representation: the acts and the answers, 1763–1775 ----------
// kind: 'act' a British measure (red), 'resp' a colonial response (blue)
export const ACTS = [
  { key: 'sugar', y: yr(1764, 4, 5), kind: 'act', name: "砂糖法", note: "外国産糖蜜の関税を1ガロンあたり6ペンスから3ペンスに引き下げたが、取り締まりを強化した。密輸業者は陪審なしの海事裁判所で裁かれた" },
  { key: 'stamp', y: yr(1765, 3, 22), kind: 'act', name: "印紙法", note: "印刷物への直接税。新聞、法律文書、免許状、トランプなど。1765年11月1日に発効" },
  { key: 'stampcongress', y: yr(1765, 10, 7), kind: 'resp', name: "印紙法会議", note: "9つの植民地。その権利と不満の宣言(10月19日)は、議会が植民地人に課税できることを否定した" },
  { key: 'declaratory', y: yr(1766, 3, 18), kind: 'act', name: "廃止。宣言法", note: "印紙法は廃止されたが、同じ日に議会は植民地を「あらゆる場合において」拘束できると宣言した" },
  { key: 'townshend', y: yr(1767, 6, 29), kind: 'act', name: "タウンゼンド諸法", note: "輸入ガラス・鉛・塗料・紙・茶への関税。王室総督と裁判官の給与にあてる" },
  { key: 'boycott', y: yr(1768, 8, 1), kind: 'resp', name: "非輸入運動", note: "商人たちがイギリス製品を輸入しないと協定。「自由の娘たち」が自家製の布を紡ぐ" },
  { key: 'massacre', y: yr(1770, 3, 5), kind: 'resp', name: "ボストン虐殺事件", note: "兵士が群衆に発砲し、5人が死亡。クリスパス・アタックスもその一人" },
  { key: 'committees', y: yr(1772, 11, 2), kind: 'resp', name: "通信委員会", note: "ボストンの委員会(1772年)、続いて植民地間の委員会(1773年)。植民地の情報と計画を共有した" },
  { key: 'tea', y: yr(1773, 12, 16), kind: 'resp', name: "ボストン茶会事件", note: "東インド会社の茶342箱がボストン港に投棄された" },
  { key: 'coercive', y: yr(1774, 3, 31), kind: 'act', name: "強制諸法", note: "ボストン港の閉鎖、マサチューセッツの特許状に基づく政府の縮小、官吏の裁判の移送、軍隊の宿営" },
  { key: 'continental', y: yr(1774, 9, 5), kind: 'resp', name: "第1回大陸会議", note: "12植民地が参加(ジョージアを除く)。大陸協会を結成し、地方委員会がボイコットを徹底させた" },
  { key: 'lexington', y: yr(1775, 4, 19), kind: 'resp', name: "レキシントン・コンコードの戦い", note: "武器を押収しに来たイギリス軍に民兵が立ち向かい、戦争が始まる" },
];
export const TAX = { from: 1763.6, to: 1775.7, run: 30, chests: 342, killed: 5, sugarOld: 6, sugarNew: 3, colonies: 9,
  soldiers: 8 };   // the soldiers of the 29th Regiment under Captain Preston who fired on King Street (all eight tried; two convicted of manslaughter)
export const taxYear = c => TAX.from + (TAX.to - TAX.from) * smooth(0.02, 0.86, frac(c / TAX.run));

// ---------- 3.4 the ideas: Common Sense and the Declaration ----------
export const PRESS = { run: 10, pulls: 5,                       // pulls of the press per loop
  cs: { date: "1776年1月10日", pages: 47, claim: 120000, claimMonths: 3, low: 75000 },   // Paine's claim; skeptics' upper limit (Loughran 2007, Raphael 2013)
  dunlap: { date: "1776年7月4〜5日", printed: 200, survive: 26 },   // the first printing of the Declaration: about 200 broadsides (Library of Congress)
  books: [["ロック", "『統治二論』", 1689], ["モンテスキュー", "『法の精神』", 1748], ['Paine', "『コモン・センス』", 1776]] };
export const pressU = c => frac(c / PRESS.run * PRESS.pulls);   // within one pull
export const pulls = c => Math.floor(c / PRESS.run * PRESS.pulls);
export const DECL = { adopted: "1776年7月4日", lee: "1776年7月2日", grievances: 27 };

// ---------- 3.5 the Revolutionary War, 1775–1781 ----------
export const WAR = { from: yr(1775, 4, 1), to: yr(1781, 11, 10), run: 64,
  yorktown: { surrendered: 8000 },        // Cornwallis's soldiers and sailors, October 19, 1781, about (7,087 officers and men, with ~900 seamen)
  valley: { died: 2000, of: 12000 },      // deaths at Valley Forge, winter 1777–78 (NPS: “almost 2,000”)
  charleston: 5000,                       // Patriots captured at Charleston, May 1780 (about)
  loyalists: [60000, 80000],              // Loyalists who left the United States (estimates; Jasanoff 2011: ~60,000 with 15,000 enslaved people)
};
export const warYear = c => sweep(c, WAR.from, WAR.to, WAR.run);
// British-held ground: [name, lon, lat, radius°, from, to]
export const OCCUPIED = [
  ["Boston", -71.06, 42.36, 0.32, WAR.from, yr(1776, 3, 17)],
  ["ニューヨーク", -73.97, 40.72, 0.55, yr(1776, 8, 27), yr(1783, 11, 25)],
  ["ニューポート", -71.31, 41.49, 0.28, yr(1776, 12, 8), yr(1779, 10, 25)],
  ["フィラデルフィア", -75.16, 39.95, 0.42, yr(1777, 9, 26), yr(1778, 6, 18)],
  ["ジョージア", -81.6, 32.4, 1.25, yr(1778, 12, 29), yr(1782, 7, 11)],
  ["チャールストン", -79.93, 32.78, 0.6, yr(1780, 5, 12), yr(1782, 12, 14)],
  ["サウスカロライナの奥地", -80.9, 34.2, 1.25, yr(1780, 6, 1), yr(1781, 6, 15)],
  ["バージニア", -76.6, 37.15, 0.5, yr(1781, 5, 20), yr(1781, 10, 19)],
];
export const occupiedAt = (lon, lat, y) => OCCUPIED.some(([, a, b, r, f, t]) => y >= f && y < t && Math.hypot((lon - a) * Math.cos(lat * Math.PI / 180), lat - b) < r);
export const BATTLES = [
  [yr(1775, 4, 19), "レキシントン・コンコードの戦い", -71.32, 42.46],
  [yr(1775, 5, 10), "タイコンデロガ", -73.39, 43.84],
  [yr(1775, 6, 17), "バンカーヒル", -71.06, 42.38],
  [yr(1775, 12, 31), "ケベック", -71.21, 46.81],
  [yr(1776, 8, 27), "ロングアイランド", -73.95, 40.64],
  [yr(1776, 12, 26), "トレントン", -74.76, 40.22],
  [yr(1777, 9, 11), "ブランディワイン", -75.59, 39.88],
  [yr(1777, 10, 17), "サラトガ", -73.64, 43.01],
  [yr(1777, 12, 19), "バレーフォージ", -75.45, 40.1],
  [yr(1778, 6, 28), "モンマス", -74.32, 40.26],
  [yr(1778, 12, 29), "サバンナ", -81.09, 32.08],
  [yr(1780, 5, 12), "チャールストン", -79.93, 32.78],
  [yr(1780, 8, 16), "カムデン", -80.6, 34.25],
  [yr(1780, 10, 7), "キングズマウンテン", -81.39, 35.14],
  [yr(1781, 1, 17), "カウペンズ", -81.82, 35.14],
  [yr(1781, 3, 15), "ギルフォード・コートハウス", -79.84, 36.13],
  [yr(1781, 9, 5), "ケープ沖(海戦)", -75.85, 36.95],
  [yr(1781, 10, 19), "ヨークタウン", -76.51, 37.24],
];
export const WAR_NOTES = [
  [WAR.from, "レキシントン・コンコード:戦争の始まり"],
  [yr(1775, 6, 17), "バンカーヒル。ワシントンがケンブリッジで指揮をとる"],
  [yr(1776, 3, 17), "イギリス軍がボストンから撤退"],
  [yr(1776, 7, 4), "独立宣言"],
  [yr(1776, 8, 27), "ロングアイランド:ハウがニューヨークを占領"],
  [yr(1776, 12, 26), "トレントン:ワシントンがデラウェア川を渡る"],
  [yr(1777, 9, 26), "ハウがフィラデルフィアを占領"],
  [yr(1777, 10, 17), "サラトガ:バーゴインが降伏"],
  [yr(1777, 12, 19), "バレーフォージでの冬営"],
  [yr(1778, 2, 6), "フランスとの同盟"],
  [yr(1778, 6, 18), "イギリス軍がフィラデルフィアから撤退"],
  [yr(1778, 12, 29), "南部戦略:サバンナ占領"],
  [yr(1780, 5, 12), "チャールストン陥落"],
  [yr(1780, 10, 7), "キングズマウンテン"],
  [yr(1781, 1, 17), "カウペンズ"],
  [yr(1781, 5, 20), "コーンウォリスがバージニアへ進軍"],
  [yr(1781, 8, 19), "ワシントンとロシャンボーが南へ進軍"],
  [yr(1781, 9, 5), "フランス艦隊がチェサピーク湾を押さえる"],
  [yr(1781, 10, 19), "コーンウォリスがヨークタウンで降伏"],
];
// armies and fleets: keyframes [year, lon, lat]
export const MOVES = {
  washington: [[WAR.from, -71.12, 42.38], [yr(1776, 3, 17), -71.12, 42.38], [yr(1776, 4, 13), -73.98, 40.76], [yr(1776, 9, 15), -73.98, 40.8], [yr(1776, 10, 28), -73.76, 41.03],
    [yr(1776, 11, 25), -74.4, 40.55], [yr(1776, 12, 10), -74.95, 40.2], [yr(1776, 12, 26), -74.76, 40.22], [yr(1777, 1, 6), -74.48, 40.8], [yr(1777, 7, 20), -74.48, 40.8],
    [yr(1777, 9, 11), -75.59, 39.88], [yr(1777, 10, 4), -75.18, 40.05], [yr(1777, 12, 19), -75.45, 40.1], [yr(1778, 6, 19), -75.45, 40.1], [yr(1778, 6, 28), -74.32, 40.26],
    [yr(1778, 8, 10), -73.96, 41.39], [yr(1781, 8, 19), -73.96, 41.39], [yr(1781, 9, 2), -75.16, 39.95], [yr(1781, 9, 9), -76.08, 39.55], [yr(1781, 9, 26), -76.7, 37.27], [WAR.to, -76.55, 37.2]],
  howe: [[WAR.from, -71.06, 42.36], [yr(1776, 3, 17), -71.06, 42.36], [yr(1776, 4, 10), -65.2, 43.6], [yr(1776, 6, 10), -65.2, 43.6], [yr(1776, 7, 3), -74.1, 40.58],
    [yr(1776, 9, 15), -73.98, 40.76], [yr(1777, 7, 23), -73.98, 40.72], [yr(1777, 8, 5), -74.0, 38.6], [yr(1777, 8, 25), -75.85, 39.55], [yr(1777, 9, 11), -75.59, 39.88],
    [yr(1777, 9, 26), -75.16, 39.95], [yr(1778, 6, 18), -75.16, 39.95], [yr(1778, 6, 28), -74.32, 40.26], [yr(1778, 7, 6), -73.98, 40.72], [WAR.to, -73.98, 40.72]],
  burgoyne: [[yr(1777, 6, 13), -73.3, 45.2], [yr(1777, 7, 6), -73.39, 43.84], [yr(1777, 7, 30), -73.58, 43.27], [yr(1777, 9, 19), -73.64, 43.01], [yr(1777, 10, 17), -73.64, 43.01]],
  cornwallis: [[yr(1780, 5, 12), -79.93, 32.78], [yr(1780, 8, 16), -80.6, 34.25], [yr(1780, 9, 26), -80.84, 35.23], [yr(1781, 1, 10), -81.0, 34.9], [yr(1781, 3, 15), -79.84, 36.13],
    [yr(1781, 4, 7), -77.94, 34.23], [yr(1781, 5, 20), -77.4, 37.22], [yr(1781, 8, 2), -76.51, 37.24], [yr(1781, 10, 19), -76.51, 37.24]],
  greene: [[yr(1780, 12, 2), -80.84, 35.23], [yr(1781, 2, 14), -79.6, 36.55], [yr(1781, 3, 15), -79.84, 36.13], [yr(1781, 4, 25), -80.6, 34.27], [yr(1781, 9, 8), -80.06, 33.4], [WAR.to, -80.06, 33.4]],
  rochambeau: [[yr(1780, 7, 11), -71.31, 41.49], [yr(1781, 6, 10), -71.31, 41.49], [yr(1781, 7, 6), -73.85, 41.1], [yr(1781, 8, 19), -73.85, 41.1], [yr(1781, 9, 3), -75.2, 39.9],
    [yr(1781, 9, 10), -76.1, 39.5], [yr(1781, 9, 26), -76.78, 37.3], [WAR.to, -76.6, 37.22]],
  degrasse: [[yr(1781, 8, 15), -70.5, 32.2], [yr(1781, 8, 30), -76.0, 36.98], [WAR.to, -76.0, 36.98]],
  graves: [[yr(1781, 8, 31), -73.8, 40.3], [yr(1781, 9, 5), -75.6, 36.92], [yr(1781, 9, 13), -74.6, 37.8], [yr(1781, 9, 20), -73.9, 40.35], [WAR.to, -73.9, 40.35]],
};

// ---------- 3.6 the Revolution's ideals at home: slavery ended in the North, state by state ----------
// year it was abolished or put on a path to abolition, and how (Vermont was not yet a state)
export const ABOLITION = [
  ['VT', yr(1777, 7, 8), "1777年憲法(成人対象)"],
  ['PA', yr(1780, 3, 1), "漸進的奴隷解放法"],
  ['MA', yr(1783, 4, 1), "裁判所の判決(クォック・ウォーカー事件、1781〜83年)"],
  ['NH', yr(1783, 6, 1), "憲法が奴隷制を終わらせるものと解釈され、奴隷制は衰えた"],
  ['CT', yr(1784, 3, 1), "漸進的奴隷解放法"],
  ['RI', yr(1784, 3, 1), "漸進的奴隷解放法"],
  ['NY', yr(1799, 3, 29), "漸進的奴隷解放法"],
  ['NJ', yr(1804, 2, 15), "漸進的奴隷解放法"],
];
export const ABOL = { from: 1776.0, to: 1805.0, run: 30, nwo: yr(1787, 7, 13), pa: yr(1780, 3, 1), ny: 1827 };
export const abolYear = c => sweep(c, ABOL.from, ABOL.to, ABOL.run);
export const SLAVE_STATES = ['DE', 'MD', 'VA', 'WV', 'KY', 'NC', 'TN', 'SC', 'GA'];
export const GLOBAL = [
  ["フランス", 1789, "人間と市民の権利の宣言(1789年8月)。アメリカ独立戦争に参加したラファイエットが、ジェファーソンの助言を受けて起草した"],
  ['Haiti', 1791, "サン=ドマングの奴隷が蜂起(1791年)。トゥーサン・ルヴェルチュール。1804年に独立し、最初の黒人共和国となった"],
  ["ラテンアメリカ", 1810, "スペインに対する独立運動、1810〜1820年代。シモン・ボリバル"],
];

// ---------- 3.7 the Articles of Confederation and the western lands ----------
export const ARTICLES = { adopted: yr(1777, 11, 15), ratified: yr(1781, 3, 1), major: 9, amend: 13, states: 13, run: 20 };
export const STATES13 = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA'];
export const IMPOST = { rate: 5, year: 1781, refused: 'RI', refusedYear: 1782 };   // a 5% import duty for Congress; Rhode Island alone said no
// the loop: an amendment (needs 13) then an ordinary major measure (needs 9); k states vote yes in turn
export const artU = c => frac(c / ARTICLES.run);
export function artVote(c) {
  const u = artU(c), half = u < 0.5, v = half ? u / 0.5 : (u - 0.5) / 0.5;
  const need = half ? ARTICLES.amend : ARTICLES.major, cast = half ? 12 : ARTICLES.major;   // the impost: all but Rhode Island
  const k = Math.min(cast, Math.floor(smooth(0.05, 0.75, v) * (cast + 0.999)));
  return { half, v, need, cast, yes: k, kf: smooth(0.05, 0.75, v) * (cast + 0.999), done: v > 0.78, passed: k >= need };   // kf: the count, continuous
}
export const LAND = { year: 1785, township: 6, sections: 36, acres: 640, school: 16, price: 1, run: 20 };   // Land Ordinance, May 20, 1785
export const NWO = { date: "1787年7月13日", assembly: 5000, statehood: 60000, states: [3, 5] };
export const SHAYS = { from: yr(1786, 8, 29), armory: "1787年1月25日", place: "スプリングフィールド" };   // courts closed from August 1786; the attack on the federal arsenal

// ---------- 3.8 the Convention and ratification ----------
export const CONVENTION = { opened: "1787年5月25日", signed: "1787年9月17日", delegates: 55, signers: 39, compromise: "1787年7月16日", slaveTrade: 1808 };
// the House as the Constitution first allotted it (Art. I, §2), until a census: 65 seats
export const HOUSE_1787 = { NH: 3, MA: 8, RI: 1, CT: 5, NY: 6, NJ: 4, PA: 8, DE: 1, MD: 6, VA: 10, NC: 5, SC: 5, GA: 3 };
export const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
// ratification: [state, date, yes, no] (Documentary History of the Ratification; NARA)
export const RATIFY = [
  ['DE', yr(1787, 12, 7), 30, 0], ['PA', yr(1787, 12, 12), 46, 23], ['NJ', yr(1787, 12, 18), 38, 0], ['GA', yr(1788, 1, 2), 26, 0],
  ['CT', yr(1788, 1, 9), 128, 40], ['MA', yr(1788, 2, 6), 187, 168], ['MD', yr(1788, 4, 28), 63, 11], ['SC', yr(1788, 5, 23), 149, 73],
  ['NH', yr(1788, 6, 21), 57, 47], ['VA', yr(1788, 6, 25), 89, 79], ['NY', yr(1788, 7, 26), 30, 27], ['NC', yr(1789, 11, 21), 194, 77], ['RI', yr(1790, 5, 29), 34, 32],
];
export const RATIFY_DAY = ["1787年12月7日", "1787年12月12日", "1787年12月18日", "1788年1月2日", "1788年1月9日", "1788年2月6日", "1788年4月28日",
  "1788年5月23日", "1788年6月21日", "1788年6月25日", "1788年7月26日", "1789年11月21日", "1790年5月29日"];
// refusals before they ratified: North Carolina's first convention adjourned without ratifying; Rhode Island's voters rejected it
export const REFUSED = { NC: yr(1788, 8, 2), RI: yr(1788, 3, 24) };
export const RAT = { from: yr(1787, 11, 15), to: yr(1790, 7, 1), run: 36, needed: 9, inForce: "1789年3月4日", billProposed: "1789年9月25日", billRatified: "1791年12月15日" };
export const ratYear = c => sweep(c, RAT.from, RAT.to, RAT.run);
export const ratifiedBy = y => RATIFY.filter(r => y >= r[1]).length;
export const FEDERALIST = { essays: 85, hamilton: 51, madison: 29, jay: 5, from: 1787, to: 1788 };

// ---------- 3.9 the Constitution: the House as first apportioned by the census, the Senate, the checks ----------
// 1790 census, total and enslaved, by the states of 1792 (Massachusetts with Maine; Census Bureau)
export const CENSUS_1790 = {
  NH: [141885, 158], MA: [475327, 0], RI: [68825, 948], CT: [237946, 2764], VT: [85539, 0], NY: [340120, 21324], NJ: [184139, 11423], PA: [434373, 3737],
  DE: [59094, 8887], MD: [319728, 103036], VA: [747610, 292627], KY: [73677, 12430], NC: [393751, 100572], SC: [249073, 107094], GA: [82548, 29264],
};
export const RATIO = 33000;                                       // one representative per 33,000 (Apportionment Act of 1792)
export const fedPop = ([tot, sl]) => tot - sl + 0.6 * sl;          // free persons and three-fifths of “all other Persons”
export const SEATS = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, p]) => [s, Math.floor(fedPop(p) / RATIO)]));
export const SEATS_FREE = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, [t, sl]]) => [s, Math.floor((t - sl) / RATIO)]));   // had the enslaved not been counted
export const EXTRA = Object.fromEntries(Object.keys(SEATS).map(s => [s, SEATS[s] - SEATS_FREE[s]]));
export const HOUSE_1792 = sum(SEATS), EXTRA_ALL = sum(EXTRA), SENATE_1792 = 2 * Object.keys(SEATS).length;
export const CHECKS = [
  ['veto', "大統領は法案に拒否権を行使できる", 'exec', 'legis'],
  ['override', "議会は両院の3分の2で拒否権を覆せる", 'legis', 'exec'],
  ['nominate', "大統領が裁判官を指名する", 'exec', 'jud'],
  ['confirm', "上院が承認または却下する(条約の批准には3分の2が必要)", 'legis', 'jud'],
  ['impeach', "下院が大統領や裁判官を弾劾し、上院が裁判する", 'legis', 'exec'],
  ['review', "裁判所は法律を違憲として無効にできる(違憲審査。Marbury v. Madison、1803年で主張された)", 'jud', 'legis'],
];
export const CON = { run: 24, override: '2/3', amend: ["両院の3分の2", "州の4分の3"], justices: 6 };
export const checkAt = c => Math.floor(frac(c / CON.run) * CHECKS.length);

// ---------- 3.10 shaping a new republic: Hamilton's plan, and the 1790s ----------
// Report on the Public Credit (January 1790), $ millions (rounded)
export const DEBT = { foreign: 12, domestic: 40, state: 25, assumed: 21.5, run: 18 };
export const DEBT_ALL = DEBT.foreign + DEBT.domestic + DEBT.state;
export const BANK = { chartered: "1791年2月25日", years: 20, capital: 10, gov: 2 };   // the Bank of the United States
export const WHISKEY = { excise: 1791, rising: 1794, militia: 12950 };
export const debtU = c => frac(c / DEBT.run);
export const NEUTRAL = { proclamation: "1793年4月22日", jay: 1794, jaySenate: [20, 10], pinckney: 1795, farewell: "1796年9月19日", xyz: 1797, alien: 1798, naturalize: [5, 14] };
export const ELECTION_1796 = [["アダムズ", 71], ["ジェファソン", 68], ["トーマス・ピンクニー", 59], ["バー", 30]];
export const ELECTION_1800 = [["ジェファソン", 73], ["バー", 73], ["アダムズ", 65], ["C. C. ピンクニー", 64], ["ジェイ", 1]];
export const HOUSE_BALLOTS = 36;                                   // the House chose Jefferson on its 36th ballot, February 17, 1801

// ---------- 3.11 an American identity: a Federal-style building, and the books ----------
export const BANKHALL = { done: 1797, city: "フィラデルフィア", columns: 6, run: 18 };   // the First Bank of the United States
export const BUILD = [[0, "階段"], [0.14, "壁"], [0.3, "6本の円柱"], [0.46, "エンタブレチュア"], [0.58, "ペディメント"], [0.7, "1797年完成"]];
export const identU = c => frac(c / BANKHALL.run);
export const WORKS = [
  ["クレヴクール", "『アメリカ農夫の手紙』", 1782, "「ではアメリカ人とは何か、この新しい人間とは?」"],
  ["ノア・ウェブスター", "「青い表紙の綴り字教本」", 1783, "アメリカの学校のための、アメリカ式の綴り"],
  ["チャールズ・ブロックデン・ブラウン", "『ウィーランド』", 1798, "アメリカ・ゴシック小説"],
];
export const PEALE = 1789;

// ---------- 3.12 movement in the early republic, 1783–1800 ----------
export const WEST = { from: 1783.5, to: 1800.5, run: 40, peace: yr(1783, 9, 3), pinckney: yr(1795, 10, 27), greenville: yr(1795, 8, 3), jay: yr(1796, 6, 1),
  missionsBy1800: 18, missionsAll: 21, firstMission: 1769, lastMission: 1823 };
export const westYear = c => sweep(c, WEST.from, WEST.to, WEST.run);
export const ADMITTED = [['VT', yr(1791, 3, 4), "バーモント"], ['KY', yr(1792, 6, 1), "ケンタッキー"], ['TN', yr(1796, 6, 1), "テネシー"]];
export const POP = { 1790: 3929214, 1800: 5308483 };                               // census totals (Census Bureau)
export const POP_W = { KY: [73677, 220955], TN: [35691, 105602] };                 // 1790 (TN: the Southwest Territory), 1800
export const ENSLAVED = { 1790: 697681, 1800: 893602 };
// the Greenville line: the land the western confederacy ceded (most of present Ohio), [lon, lat]
export const GREENVILLE = [[-81.7, 41.5], [-81.4, 40.6], [-84.8, 40.4], [-85.2, 38.75], [-84.5, 39.1], [-82.6, 38.4], [-80.6, 40.6], [-80.52, 42.0]];
export const WEST_EVENTS = [
  [yr(1785, 1, 21), "フォート・マッキントッシュ", -80.3, 40.7, "オハイオ地方の諸部族との条約。大半の部族が拒否した"],
  [yr(1788, 4, 7), "マリエッタ", -81.45, 39.42, "北西部条例に基づく最初の入植地"],
  [yr(1790, 10, 22), "ハーマーの敗北", -85.14, 41.08, "西部連合がケキオンガで合衆国軍を撃破"],
  [yr(1791, 11, 4), "セントクレアの敗北", -84.78, 40.41, "リトル・タートル(マイアミ族)とブルー・ジャケット(ショーニー族)がセントクレア軍を壊滅させる。約1,600人"],
  [yr(1793, 6, 1), "綿繰り機", -81.2, 32.1, "イーライ・ホイットニーの綿繰り機(1794年に特許)で内陸綿が利益を生むようになり、奴隷制が内陸へ広がる"],
  [yr(1794, 8, 20), "フォールン・ティンバーズ", -83.69, 41.55, "アンソニー・ウェインが連合を破る。ミアミ砦のイギリス軍は連合に門を閉ざした"],
  [yr(1794, 8, 1), "ウイスキー反乱", -80.1, 40.2, "ペンシルベニア西部の農民がウイスキー消費税に反発して蜂起"],
  [WEST.greenville, "グリーンビル条約", -84.63, 40.1, "連合が現在のオハイオの大部分を割譲"],
  [WEST.pinckney, "ピンクニー条約", -90.07, 29.95, "スペインがミシシッピ川とニューオーリンズ港をアメリカ人に開放。国境は北緯31度"],
  [yr(1798, 4, 7), "ミシシッピ準州", -90.5, 32.3, "議会が設置。奴隷制を認める"],
];
// Spain's missions in Alta California founded by 1800 (Serra founded the first nine)
export const MISSIONS = [
  ["サンディエゴ", 1769, -117.11, 32.78], ["サンカルロス(カーメル)", 1770, -121.92, 36.54], ["サンアントニオ", 1771, -121.25, 36.01], ["サン・ガブリエル", 1771, -118.11, 34.1],
  ["サンルイスオビスポ", 1772, -120.66, 35.28], ["サンフランシスコ", 1776, -122.43, 37.76], ["サンファン・カピストラノ", 1776, -117.66, 33.5], ["サンタクララ", 1777, -121.94, 37.35],
  ["サンブエナベントゥーラ", 1782, -119.3, 34.28], ["サンタバーバラ", 1786, -119.71, 34.44], ["ラ・プリシマ", 1787, -120.42, 34.67], ["サンタクルス", 1791, -122.03, 36.98],
  ["ソレダード", 1791, -121.36, 36.4], ["サンノゼ", 1797, -121.92, 37.53], ["サンフアン・バウティスタ", 1797, -121.54, 36.85], ["サンミゲル", 1797, -120.69, 35.75],
  ["サンフェルナンド", 1797, -118.46, 34.27], ["サンルイスレイ", 1798, -117.32, 33.23],
];
export const ROUTES = {
  wilderness: [[-79.4, 37.4], [-81.6, 36.7], [-83.68, 36.6], [-84.0, 37.2], [-84.5, 38.05]],          // Virginia → Cumberland Gap → Kentucky
  ohio: [[-80.0, 40.44], [-80.7, 39.95], [-81.45, 39.42], [-82.4, 38.6], [-83.4, 38.65], [-84.51, 39.1]],   // Pittsburgh → Marietta → Cincinnati
  tennessee: [[-80.2, 36.2], [-82.2, 36.3], [-83.9, 35.96], [-85.5, 36.1], [-86.78, 36.16]],           // North Carolina → Knoxville → Nashville
};
export const SPAIN_SOUTH = 31;            // the 1795 border; Spain had claimed up to about 32°28′N (the Yazoo strip)
export const YAZOO = 32.47;

// ---------- 3.13 continuity and change: population and events, 1750–1800 ----------
// British mainland colonies, then the United States (Historical Statistics, series Z 1; censuses of 1790 and 1800), millions
export const POPS = [[1750, 1.171], [1760, 1.594], [1770, 2.148], [1780, 2.780], [1790, 3.929], [1800, 5.308]];
export const popAt = y => {
  if (y <= POPS[0][0]) return POPS[0][1];
  for (let i = 1; i < POPS.length; i++) if (y <= POPS[i][0]) { const [a, b] = [POPS[i - 1], POPS[i]]; return a[1] * (b[1] / a[1]) ** ((y - a[0]) / (b[0] - a[0])); }
  return POPS[POPS.length - 1][1];
};
export const SYN = { from: 1754, to: 1800.9, run: 44 };
export const synYear = c => sweep(c, SYN.from, SYN.to, SYN.run);
export const SPANS = [[1754, 1763, "七年戦争", 'red', 0], [1775, 1783, "独立戦争", 'red', 0], [1781, 1789, "連合規約", 'blue', 1], [1789, 1800.9, "憲法", 'blue', 1]];
export const SYN_EVENTS = [
  [1754.4, "オールバニー案"], [1763.1, "パリ条約、国王宣言"], [1765.2, "印紙法"], [1770.2, "ボストン虐殺事件"], [1773.9, "茶会事件"],
  [1776.5, "独立宣言"], [1777.8, "サラトガ"], [1781.8, "ヨークタウン"], [1783.7, "パリ条約"], [1786.9, "シェイズの反乱"],
  [1787.4, "憲法制定会議"], [1789.3, "ワシントン就任"], [1791.9, "権利章典"], [1794.6, "ウイスキー反乱"], [1795.6, "グリーンビル、ピンクニー"],
  [1796.7, "告別演説"], [1798.5, "外国人・治安諸法"], [1800.9, "ジェファーソン当選"],
];
