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
const MON = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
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
export const SNAKE = { date: "1754 年 5 月 9 日", paper: "《賓夕法尼亞公報》", run: 14,
  parts: ['N.E.', 'N.Y.', 'N.J.', 'P.', 'M.', 'V.', 'N.C.', 'S.C.'],
  names: ["新英格蘭", "紐約", "紐澤西", "賓夕法尼亞", "馬里蘭", "維吉尼亞", "北卡羅來納", "南卡羅來納"] };
export const snakeU = c => frac(c / SNAKE.run);
// piece k (0 the head) joins in turn from the head down, and comes apart again tail first: 0 cut apart, 1 joined
export const snakePiece = (c, k) => { const u = snakeU(c); return smooth(0.1 + 0.045 * k, 0.32 + 0.045 * k, u) * (1 - smooth(0.8 + 0.012 * (7 - k), 0.9 + 0.012 * (7 - k), u)); };
export const snakeJoin = c => Math.min(...SNAKE.parts.map((_, k) => snakePiece(c, k)));   // the whole snake: joined only when every piece is
// the chapter's arc in one table (page 0)
export const ARC = [
  ['1754–1763', "七年戰爭：英國把法國逐出北美洲"],
  ['1763–1775', "英國向殖民地徵稅並加強管制；殖民者抵抗"],
  ['1775–1783', "獨立戰爭；1776 年宣布獨立"],
  ['1781–1789', "《邦聯條例》"],
  ['1787–1791', "憲法制定、批准並增修（權利法案）"],
  ['1789–1800', "華盛頓與亞當斯建立新政府；最早的政黨"],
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
  { name: "布拉多克，1755", kind: 'army', from: yr(1755, 5, 29), arrive: yr(1755, 7, 9), to: yr(1755, 7, 9),            // from Fort Cumberland to the Monongahela
    pts: [[-78.76, 39.65], [-79.2, 39.8], [-79.6, 40.1], [-79.87, 40.41]] },
  { name: "福布斯，1758", kind: 'army', from: yr(1758, 7, 1), arrive: yr(1758, 11, 25), to: yr(1758, 11, 25),           // (about) Carlisle, Raystown, Loyalhanna, the forks of the Ohio
    pts: [[-77.19, 40.2], [-78.5, 40.02], [-79.24, 40.24], [-80.0, 40.44]] },
  { name: "沃爾夫，1759", kind: 'ship', from: yr(1759, 6, 4), arrive: yr(1759, 6, 27), to: yr(1759, 9, 13),             // Louisbourg up the St. Lawrence to Quebec; the siege to September 13
    pts: [[-60.0, 45.9], [-60.4, 47.2], [-64.3, 49.1], [-67.6, 48.9], [-70.0, 47.6], [-71.21, 46.81]] },
  { name: "阿默斯特，1760", kind: 'army', from: yr(1760, 8, 10), arrive: yr(1760, 9, 6), to: TRANSFER.montreal,          // Oswego down the St. Lawrence to Montreal
    pts: [[-76.51, 43.46], [-75.8, 44.3], [-74.8, 44.95], [-73.57, 45.5]] },
];
export const SYW_EVENTS = [
  [yr(1754, 5, 28), "朱蒙維爾谷與必需堡", -79.6, 39.85, "年輕的喬治·華盛頓率領的維吉尼亞民兵伏擊一支法軍小隊（5 月 28 日）；法軍迫使他交出必需堡（7 月 3 日）。戰爭開始。"],
  [yr(1754, 6, 19), "奧爾巴尼會議", -73.76, 42.65, "七個殖民地聚會；富蘭克林的《奧爾巴尼聯盟計畫》提出設立共同議會，但被每個殖民地議會和英國否決。"],
  [yr(1755, 7, 9), "布拉多克的失敗", -79.87, 40.41, "法軍與原住民軍隊在杜肯堡附近擊潰布拉多克將軍的英軍。"],
  [TRANSFER.louisbourg, "路易斯堡", -60.0, 45.9, "英軍攻占布雷頓角島上的法國要塞（1758 年 7 月），打開了聖羅倫斯河。"],
  [TRANSFER.duquesne, "迪肯堡", -80.0, 40.44, "法軍放棄俄亥俄河分叉處的堡壘；英軍重建後改名匹特堡。"],
  [TRANSFER.quebec, "魁北克", -71.21, 46.81, "沃爾夫在亞伯拉罕平原擊敗蒙卡姆（1759 年 9 月 13 日）；魁北克投降。"],
  [TRANSFER.montreal, "蒙特婁", -73.57, 45.5, "蒙特婁投降（1760 年 9 月）：新法蘭西落入英國手中。"],
  [TRANSFER.paris, "巴黎條約", null, null, "法國把加拿大及密西西比河以東的土地讓給英國；西班牙把佛羅里達讓給英國。法國早已把河西的路易斯安那和紐奧良讓給西班牙（1762）。"],
  [yr(1763, 5, 7), "龐蒂亞克戰爭", -83.05, 42.33, "龐蒂亞克（渥太華族）與結盟的各族從 1763 年 5 月起攻擊五大湖周圍的英國堡壘。"],
  [TRANSFER.proclamation, "1763 年公告", null, null, "王室禁止殖民者在阿帕拉契分水嶺以西定居。"],
];

// ---------- 3.3 taxation without representation: the acts and the answers, 1763–1775 ----------
// kind: 'act' a British measure (red), 'resp' a colonial response (blue)
export const ACTS = [
  { key: 'sugar', y: yr(1764, 4, 5), kind: 'act', name: "糖稅法", note: "把外國糖蜜的關稅從每加侖 6 便士降到 3 便士，但嚴格執行；走私者在不設陪審團的海事法庭受審" },
  { key: 'stamp', y: yr(1765, 3, 22), kind: 'act', name: "印花稅法", note: "對印刷紙張直接徵稅：報紙、法律文件、執照、撲克牌；自 1765 年 11 月 1 日起生效" },
  { key: 'stampcongress', y: yr(1765, 10, 7), kind: 'resp', name: "印花稅法大會", note: "九個殖民地；其《權利與不滿宣言》（10 月 19 日）否認議會有權向他們徵稅" },
  { key: 'declaratory', y: yr(1766, 3, 18), kind: 'act', name: "廢除；《宣示法》", note: "廢除印花稅法，同一天議會宣布它有權「在任何情況下」約束殖民地" },
  { key: 'townshend', y: yr(1767, 6, 29), kind: 'act', name: "湯森法案", note: "對進口的玻璃、鉛、油漆、紙張和茶葉課稅，用來支付王室總督和法官的薪俸" },
  { key: 'boycott', y: yr(1768, 8, 1), kind: 'resp', name: "不進口運動", note: "商人協議不進口英國貨；自由之女紡織土布" },
  { key: 'massacre', y: yr(1770, 3, 5), kind: 'resp', name: "波士頓大屠殺", note: "士兵向人群開槍：五人死亡，其中包括克里斯珀斯·阿塔克斯" },
  { key: 'committees', y: yr(1772, 11, 2), kind: 'resp', name: "通訊委員會", note: "波士頓的委員會（1772），然後是殖民地之間的委員會（1773）：共享各殖民地的消息與計畫" },
  { key: 'tea', y: yr(1773, 12, 16), kind: 'resp', name: "波士頓茶葉事件", note: "342 箱東印度公司的茶葉被倒入波士頓港" },
  { key: 'coercive', y: yr(1774, 3, 31), kind: 'act', name: "高壓法案", note: "關閉波士頓港；削減麻薩諸塞的特許狀政府；官員的審判移往他處；軍隊駐紮民宅" },
  { key: 'continental', y: yr(1774, 9, 5), kind: 'resp', name: "第一次大陸會議", note: "十二個殖民地（喬治亞未參加）；《大陸聯盟》：由地方委員會執行的抵制" },
  { key: 'lexington', y: yr(1775, 4, 19), kind: 'resp', name: "萊辛頓與康科德", note: "民兵迎擊前來奪取武器的英軍：戰爭開始" },
];
export const TAX = { from: 1763.6, to: 1775.7, run: 30, chests: 342, killed: 5, sugarOld: 6, sugarNew: 3, colonies: 9,
  soldiers: 8 };   // the soldiers of the 29th Regiment under Captain Preston who fired on King Street (all eight tried; two convicted of manslaughter)
export const taxYear = c => TAX.from + (TAX.to - TAX.from) * smooth(0.02, 0.86, frac(c / TAX.run));

// ---------- 3.4 the ideas: Common Sense and the Declaration ----------
export const PRESS = { run: 10, pulls: 5,                       // pulls of the press per loop
  cs: { date: "1776 年 1 月 10 日", pages: 47, claim: 120000, claimMonths: 3, low: 75000 },   // Paine's claim; skeptics' upper limit (Loughran 2007, Raphael 2013)
  dunlap: { date: "1776 年 7 月 4–5 日", printed: 200, survive: 26 },   // the first printing of the Declaration: about 200 broadsides (Library of Congress)
  books: [["洛克", "《政府二論》", 1689], ["孟德斯鳩", "《論法的精神》", 1748], ['Paine', "《常識》", 1776]] };
export const pressU = c => frac(c / PRESS.run * PRESS.pulls);   // within one pull
export const pulls = c => Math.floor(c / PRESS.run * PRESS.pulls);
export const DECL = { adopted: "1776 年 7 月 4 日", lee: "1776 年 7 月 2 日", grievances: 27 };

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
  ["紐約", -73.97, 40.72, 0.55, yr(1776, 8, 27), yr(1783, 11, 25)],
  ["紐波特", -71.31, 41.49, 0.28, yr(1776, 12, 8), yr(1779, 10, 25)],
  ["費城", -75.16, 39.95, 0.42, yr(1777, 9, 26), yr(1778, 6, 18)],
  ["喬治亞", -81.6, 32.4, 1.25, yr(1778, 12, 29), yr(1782, 7, 11)],
  ["查爾斯頓", -79.93, 32.78, 0.6, yr(1780, 5, 12), yr(1782, 12, 14)],
  ["南卡羅來納內陸", -80.9, 34.2, 1.25, yr(1780, 6, 1), yr(1781, 6, 15)],
  ["維吉尼亞", -76.6, 37.15, 0.5, yr(1781, 5, 20), yr(1781, 10, 19)],
];
export const occupiedAt = (lon, lat, y) => OCCUPIED.some(([, a, b, r, f, t]) => y >= f && y < t && Math.hypot((lon - a) * Math.cos(lat * Math.PI / 180), lat - b) < r);
export const BATTLES = [
  [yr(1775, 4, 19), "萊辛頓與康科德", -71.32, 42.46],
  [yr(1775, 5, 10), "提康德羅加", -73.39, 43.84],
  [yr(1775, 6, 17), "邦克山", -71.06, 42.38],
  [yr(1775, 12, 31), "魁北克", -71.21, 46.81],
  [yr(1776, 8, 27), "長島", -73.95, 40.64],
  [yr(1776, 12, 26), "特倫頓", -74.76, 40.22],
  [yr(1777, 9, 11), "白蘭地酒河", -75.59, 39.88],
  [yr(1777, 10, 17), "薩拉托加", -73.64, 43.01],
  [yr(1777, 12, 19), "福吉谷", -75.45, 40.1],
  [yr(1778, 6, 28), "蒙茅斯", -74.32, 40.26],
  [yr(1778, 12, 29), "薩凡納", -81.09, 32.08],
  [yr(1780, 5, 12), "查爾斯頓", -79.93, 32.78],
  [yr(1780, 8, 16), "卡姆登", -80.6, 34.25],
  [yr(1780, 10, 7), "國王山", -81.39, 35.14],
  [yr(1781, 1, 17), "考彭斯", -81.82, 35.14],
  [yr(1781, 3, 15), "吉爾福德縣府", -79.84, 36.13],
  [yr(1781, 9, 5), "切薩皮克角（海戰）", -75.85, 36.95],
  [yr(1781, 10, 19), "約克鎮", -76.51, 37.24],
];
export const WAR_NOTES = [
  [WAR.from, "萊辛頓與康科德：戰爭開始"],
  [yr(1775, 6, 17), "邦克山；華盛頓在劍橋就任統帥"],
  [yr(1776, 3, 17), "英軍撤出波士頓"],
  [yr(1776, 7, 4), "宣布獨立"],
  [yr(1776, 8, 27), "長島：豪攻占紐約"],
  [yr(1776, 12, 26), "特倫頓：華盛頓渡過德拉瓦河"],
  [yr(1777, 9, 26), "豪攻占費城"],
  [yr(1777, 10, 17), "薩拉托加：伯戈因投降"],
  [yr(1777, 12, 19), "在福吉谷過冬"],
  [yr(1778, 2, 6), "與法國結盟"],
  [yr(1778, 6, 18), "英軍撤出費城"],
  [yr(1778, 12, 29), "南方戰略：攻占薩凡納"],
  [yr(1780, 5, 12), "查爾斯頓淪陷"],
  [yr(1780, 10, 7), "國王山"],
  [yr(1781, 1, 17), "考彭斯"],
  [yr(1781, 5, 20), "康沃利斯進軍維吉尼亞"],
  [yr(1781, 8, 19), "華盛頓與羅尚博向南進軍"],
  [yr(1781, 9, 5), "法國艦隊控制切薩皮克灣"],
  [yr(1781, 10, 19), "康沃利斯在約克鎮投降"],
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
  ['VT', yr(1777, 7, 8), "1777 年憲法（成年人）"],
  ['PA', yr(1780, 3, 1), "漸進廢奴法"],
  ['MA', yr(1783, 4, 1), "法院判決（誇克·沃克案，1781–83）"],
  ['NH', yr(1783, 6, 1), "憲法被解讀為終結奴隸制；奴隸制逐漸消失"],
  ['CT', yr(1784, 3, 1), "漸進廢奴法"],
  ['RI', yr(1784, 3, 1), "漸進廢奴法"],
  ['NY', yr(1799, 3, 29), "漸進廢奴法"],
  ['NJ', yr(1804, 2, 15), "漸進廢奴法"],
];
export const ABOL = { from: 1776.0, to: 1805.0, run: 30, nwo: yr(1787, 7, 13), pa: yr(1780, 3, 1), ny: 1827 };
export const abolYear = c => sweep(c, ABOL.from, ABOL.to, ABOL.run);
export const SLAVE_STATES = ['DE', 'MD', 'VA', 'WV', 'KY', 'NC', 'TN', 'SC', 'GA'];
export const GLOBAL = [
  ["法國", 1789, "《人權與公民權宣言》（1789 年 8 月）；曾參加美國獨立戰爭的拉法葉在傑佛遜的建議下起草"],
  ['Haiti', 1791, "聖多明哥的奴隸起義（1791）；杜桑·盧維杜爾；1804 年獨立，第一個黑人共和國"],
  ["拉丁美洲", 1810, "反抗西班牙的獨立運動，1810 年代–1820 年代；西蒙·玻利瓦爾"],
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
export const NWO = { date: "1787 年 7 月 13 日", assembly: 5000, statehood: 60000, states: [3, 5] };
export const SHAYS = { from: yr(1786, 8, 29), armory: "1787 年 1 月 25 日", place: "春田" };   // courts closed from August 1786; the attack on the federal arsenal

// ---------- 3.8 the Convention and ratification ----------
export const CONVENTION = { opened: "1787 年 5 月 25 日", signed: "1787 年 9 月 17 日", delegates: 55, signers: 39, compromise: "1787 年 7 月 16 日", slaveTrade: 1808 };
// the House as the Constitution first allotted it (Art. I, §2), until a census: 65 seats
export const HOUSE_1787 = { NH: 3, MA: 8, RI: 1, CT: 5, NY: 6, NJ: 4, PA: 8, DE: 1, MD: 6, VA: 10, NC: 5, SC: 5, GA: 3 };
export const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
// ratification: [state, date, yes, no] (Documentary History of the Ratification; NARA)
export const RATIFY = [
  ['DE', yr(1787, 12, 7), 30, 0], ['PA', yr(1787, 12, 12), 46, 23], ['NJ', yr(1787, 12, 18), 38, 0], ['GA', yr(1788, 1, 2), 26, 0],
  ['CT', yr(1788, 1, 9), 128, 40], ['MA', yr(1788, 2, 6), 187, 168], ['MD', yr(1788, 4, 28), 63, 11], ['SC', yr(1788, 5, 23), 149, 73],
  ['NH', yr(1788, 6, 21), 57, 47], ['VA', yr(1788, 6, 25), 89, 79], ['NY', yr(1788, 7, 26), 30, 27], ['NC', yr(1789, 11, 21), 194, 77], ['RI', yr(1790, 5, 29), 34, 32],
];
export const RATIFY_DAY = ["1787 年 12 月 7 日", "1787 年 12 月 12 日", "1787 年 12 月 18 日", "1788 年 1 月 2 日", "1788 年 1 月 9 日", "1788 年 2 月 6 日", "1788 年 4 月 28 日",
  "1788 年 5 月 23 日", "1788 年 6 月 21 日", "1788 年 6 月 25 日", "1788 年 7 月 26 日", "1789 年 11 月 21 日", "1790 年 5 月 29 日"];
// refusals before they ratified: North Carolina's first convention adjourned without ratifying; Rhode Island's voters rejected it
export const REFUSED = { NC: yr(1788, 8, 2), RI: yr(1788, 3, 24) };
export const RAT = { from: yr(1787, 11, 15), to: yr(1790, 7, 1), run: 36, needed: 9, inForce: "1789 年 3 月 4 日", billProposed: "1789 年 9 月 25 日", billRatified: "December 15, 1791" };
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
  ['veto', "總統可否決法案", 'exec', 'legis'],
  ['override', "國會兩院各以三分之二多數可推翻否決", 'legis', 'exec'],
  ['nominate', "總統提名法官", 'exec', 'jud'],
  ['confirm', "參議院同意或否決（條約須經三分之二批准）", 'legis', 'jud'],
  ['impeach', "眾議院彈劾，參議院審理總統或法官", 'legis', 'exec'],
  ['review', "法院可宣告法律違憲（司法審查；1803 年《馬伯利訴麥迪遜案》中提出）", 'jud', 'legis'],
];
export const CON = { run: 24, override: '2/3', amend: ["兩院各 2/3", "各州的 3/4"], justices: 6 };
export const checkAt = c => Math.floor(frac(c / CON.run) * CHECKS.length);

// ---------- 3.10 shaping a new republic: Hamilton's plan, and the 1790s ----------
// Report on the Public Credit (January 1790), $ millions (rounded)
export const DEBT = { foreign: 12, domestic: 40, state: 25, assumed: 21.5, run: 18 };
export const DEBT_ALL = DEBT.foreign + DEBT.domestic + DEBT.state;
export const BANK = { chartered: "1791 年 2 月 25 日", years: 20, capital: 10, gov: 2 };   // the Bank of the United States
export const WHISKEY = { excise: 1791, rising: 1794, militia: 12950 };
export const debtU = c => frac(c / DEBT.run);
export const NEUTRAL = { proclamation: "1793 年 4 月 22 日", jay: 1794, jaySenate: [20, 10], pinckney: 1795, farewell: "1796 年 9 月 19 日", xyz: 1797, alien: 1798, naturalize: [5, 14] };
export const ELECTION_1796 = [["亞當斯", 71], ["傑佛遜", 68], ["托馬斯·平克尼", 59], ["伯爾", 30]];
export const ELECTION_1800 = [["傑佛遜", 73], ["伯爾", 73], ["亞當斯", 65], ["C. C. 平克尼", 64], ["傑伊", 1]];
export const HOUSE_BALLOTS = 36;                                   // the House chose Jefferson on its 36th ballot, February 17, 1801

// ---------- 3.11 an American identity: a Federal-style building, and the books ----------
export const BANKHALL = { done: 1797, city: "費城", columns: 6, run: 18 };   // the First Bank of the United States
export const BUILD = [[0, "台階"], [0.14, "牆面"], [0.3, "六根柱子"], [0.46, "柱上楣構"], [0.58, "山牆"], [0.7, "1797 年完工"]];
export const identU = c => frac(c / BANKHALL.run);
export const WORKS = [
  ["克雷夫科爾", "《一位美國農夫的來信》", 1782, "「那麼，美國人是什麼人？這個新人？」"],
  ["諾亞·韋伯斯特", "「藍皮拼字書」", 1783, "為美國學校編的美式拼字"],
  ["查爾斯·布洛克登·布朗", "《維蘭德》", 1798, "一部美國哥德小說"],
];
export const PEALE = 1789;

// ---------- 3.12 movement in the early republic, 1783–1800 ----------
export const WEST = { from: 1783.5, to: 1800.5, run: 40, peace: yr(1783, 9, 3), pinckney: yr(1795, 10, 27), greenville: yr(1795, 8, 3), jay: yr(1796, 6, 1),
  missionsBy1800: 18, missionsAll: 21, firstMission: 1769, lastMission: 1823 };
export const westYear = c => sweep(c, WEST.from, WEST.to, WEST.run);
export const ADMITTED = [['VT', yr(1791, 3, 4), "佛蒙特"], ['KY', yr(1792, 6, 1), "肯塔基"], ['TN', yr(1796, 6, 1), "田納西"]];
export const POP = { 1790: 3929214, 1800: 5308483 };                               // census totals (Census Bureau)
export const POP_W = { KY: [73677, 220955], TN: [35691, 105602] };                 // 1790 (TN: the Southwest Territory), 1800
export const ENSLAVED = { 1790: 697681, 1800: 893602 };
// the Greenville line: the land the western confederacy ceded (most of present Ohio), [lon, lat]
export const GREENVILLE = [[-81.7, 41.5], [-81.4, 40.6], [-84.8, 40.4], [-85.2, 38.75], [-84.5, 39.1], [-82.6, 38.4], [-80.6, 40.6], [-80.52, 42.0]];
export const WEST_EVENTS = [
  [yr(1785, 1, 21), "麥金托什堡", -80.3, 40.7, "與俄亥俄地區各族簽訂的條約，大多數族人不接受"],
  [yr(1788, 4, 7), "馬里埃塔", -81.45, 39.42, "《西北法令》之下的第一個聚居地"],
  [yr(1790, 10, 22), "哈默的失敗", -85.14, 41.08, "西部聯盟在凱奇翁加擊潰一支美軍"],
  [yr(1791, 11, 4), "聖克萊爾的失敗", -84.78, 40.41, "小龜（邁阿密族）與藍夾克（肖尼族）摧毀聖克萊爾的軍隊：約 1,600 人"],
  [yr(1793, 6, 1), "軋棉機", -81.2, 32.1, "伊萊·惠特尼的軋棉機（1794 年取得專利）使高地棉有利可圖：奴隸制向內陸移動"],
  [yr(1794, 8, 20), "倒木之役", -83.69, 41.55, "安東尼·韋恩擊敗該聯盟；邁阿密堡的英軍對他們關上大門"],
  [yr(1794, 8, 1), "威士忌叛亂", -80.1, 40.2, "賓夕法尼亞西部的農民起而反抗威士忌消費稅"],
  [WEST.greenville, "《格林維爾條約》", -84.63, 40.1, "該聯盟割讓今天俄亥俄的大部分土地"],
  [WEST.pinckney, "《平克尼條約》", -90.07, 29.95, "西班牙對美國人開放密西西比河和紐奧良港；邊界定在北緯 31°"],
  [yr(1798, 4, 7), "密西西比領地", -90.5, 32.3, "由國會設立，允許奴隸制"],
];
// Spain's missions in Alta California founded by 1800 (Serra founded the first nine)
export const MISSIONS = [
  ["聖地牙哥", 1769, -117.11, 32.78], ["聖卡洛斯（卡梅爾）", 1770, -121.92, 36.54], ["聖安東尼奧", 1771, -121.25, 36.01], ["聖加百列", 1771, -118.11, 34.1],
  ["聖路易斯奧比斯波", 1772, -120.66, 35.28], ["舊金山", 1776, -122.43, 37.76], ["聖胡安卡皮斯特拉諾", 1776, -117.66, 33.5], ["聖塔克拉拉", 1777, -121.94, 37.35],
  ["聖布埃納文圖拉", 1782, -119.3, 34.28], ["聖塔芭芭拉", 1786, -119.71, 34.44], ["拉普里西馬", 1787, -120.42, 34.67], ["聖塔克魯茲", 1791, -122.03, 36.98],
  ["索萊達", 1791, -121.36, 36.4], ["聖荷西", 1797, -121.92, 37.53], ["聖胡安包蒂斯塔", 1797, -121.54, 36.85], ["聖米格爾", 1797, -120.69, 35.75],
  ["聖費爾南多", 1797, -118.46, 34.27], ["聖路易斯雷", 1798, -117.32, 33.23],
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
export const SPANS = [[1754, 1763, "七年戰爭", 'red', 0], [1775, 1783, "獨立戰爭", 'red', 0], [1781, 1789, "《條例》", 'blue', 1], [1789, 1800.9, "憲法", 'blue', 1]];
export const SYN_EVENTS = [
  [1754.4, "奧爾巴尼計畫"], [1763.1, "《巴黎條約》；公告"], [1765.2, "印花稅法"], [1770.2, "波士頓大屠殺"], [1773.9, "茶葉事件"],
  [1776.5, "《獨立宣言》"], [1777.8, "薩拉托加"], [1781.8, "約克鎮"], [1783.7, "巴黎條約"], [1786.9, "謝斯叛亂"],
  [1787.4, "制憲會議"], [1789.3, "華盛頓就職"], [1791.9, "權利法案"], [1794.6, "威士忌叛亂"], [1795.6, "格林維爾、平克尼"],
  [1796.7, "告別演說"], [1798.5, "《外國人與煽動叛亂法》"], [1800.9, "傑佛遜當選"],
];
