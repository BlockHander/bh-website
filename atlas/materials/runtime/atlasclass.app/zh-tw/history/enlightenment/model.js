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
  { key: 'leopoldina', name: "利奧波第那學院", city: "施韋因富特", lon: 10.23, lat: 50.05, y: 1652 },
  { key: 'cimento', name: "西芒托學院", city: "佛羅倫斯", lon: 11.26, lat: 43.77, y: 1657 },
  { key: 'royal-society', name: "皇家學會", city: "倫敦", lon: -0.13, lat: 51.51, y: 1660 },
  { key: 'academie', name: "法國科學院", city: "巴黎", lon: 2.35, lat: 48.86, y: 1666 },
  { key: 'berlin', name: "柏林科學學會", city: "柏林", lon: 13.4, lat: 52.52, y: 1700 },
  { key: 'uppsala', name: "皇家科學學會", city: "烏普薩拉", lon: 17.64, lat: 59.86, y: 1710 },
  { key: 'bologna', name: "科學研究院", city: "波隆那", lon: 11.34, lat: 44.49, y: 1714 },
  { key: 'petersburg', name: "科學院", city: "聖彼得堡", lon: 30.32, lat: 59.94, y: 1724 },
  { key: 'stockholm', name: "瑞典皇家科學院", city: "斯德哥爾摩", lon: 18.07, lat: 59.33, y: 1739 },
  { key: 'copenhagen', name: "丹麥皇家科學院", city: "哥本哈根", lon: 12.57, lat: 55.68, y: 1742 },
  { key: 'gottingen', name: "哥廷根科學院", city: "哥廷根", lon: 9.93, lat: 51.54, y: 1751 },
  { key: 'haarlem', name: "荷蘭科學學會", city: "哈倫", lon: 4.64, lat: 52.38, y: 1752 },
  { key: 'munich', name: "巴伐利亞科學院", city: "慕尼黑", lon: 11.58, lat: 48.14, y: 1759 },
  { key: 'trondheim', name: "挪威皇家學會", city: "特隆赫姆", lon: 10.4, lat: 63.43, y: 1760 },
  { key: 'mannheim', name: "普法爾茨科學院", city: "曼海姆", lon: 8.47, lat: 49.49, y: 1763 },
  { key: 'barcelona', name: "皇家科學與藝術學院", city: "巴塞隆納", lon: 2.17, lat: 41.39, y: 1764 },
  { key: 'brussels', name: "皇家與帝國學院", city: "布魯塞爾", lon: 4.35, lat: 50.85, y: 1772 },
  { key: 'lisbon', name: "科學院", city: "里斯本", lon: -9.14, lat: 38.72, y: 1779 },
  { key: 'turin', name: "皇家科學院", city: "杜林", lon: 7.69, lat: 45.07, y: 1783 },
  { key: 'edinburgh', name: "愛丁堡皇家學會", city: "愛丁堡", lon: -3.19, lat: 55.95, y: 1783 },
  { key: 'prague', name: "波希米亞皇家學會", city: "布拉格", lon: 14.42, lat: 50.08, y: 1784 },
  { key: 'dublin', name: "愛爾蘭皇家學院", city: "都柏林", lon: -6.26, lat: 53.35, y: 1785 },
];
export const RING = { r: 1.5, spread: 5 };              // degrees round each academy; years for its ring to fill
// the year a tile turns red: its nearest academy's founding, plus the time for the ring to reach it
export const arrival = t => { let y = Infinity; for (const a of ACADEMIES) { const d = dist(t, a.lon, a.lat); if (d < RING.r) y = Math.min(y, a.y + RING.spread * d / RING.r); } return y; };
export const academiesBy = y => ACADEMIES.filter(a => a.y <= y).length;

// ---------- 4.1 the works on one strip, 1450–1800 (k: ctx the earlier changes, sci the Scientific Revolution, enl the
// Enlightenment) ----------
export const STRIP = { from: 1440, to: 1800 };
export const WORKS = [
  { y: 1455, k: 'ctx', short: 'Gutenberg Bible', text: "古騰堡以活字印刷《聖經》（約 1455 年）" },
  { y: 1492, k: 'ctx', short: "哥倫布", text: "哥倫布抵達加勒比海" },
  { y: 1517, k: 'ctx', short: "路德", text: "路德的《九十五條論綱》" },
  { y: 1543, k: 'sci', short: "哥白尼", text: "哥白尼，《天體運行論》" },
  { y: 1543, k: 'sci', short: "維薩里", text: "維薩里，《人體構造論》" },
  { y: 1609, k: 'sci', short: "克卜勒", text: "克卜勒，《新天文學》：火星軌道是橢圓" },
  { y: 1610, k: 'sci', short: "伽利略", text: "伽利略，《星際信使》：木星的衛星" },
  { y: 1620, k: 'sci', short: "培根", text: "培根，《新工具》：由實驗歸納" },
  { y: 1628, k: 'sci', short: "哈維", text: "哈維，《心血運動論》" },
  { y: 1637, k: 'sci', short: "笛卡兒", text: "笛卡兒，《談談方法》：演繹" },
  { y: 1648, k: 'ctx', short: "西伐利亞", text: "西發里亞和約結束三十年戰爭" },
  { y: 1687, k: 'sci', short: "牛頓", text: "牛頓，《原理》：萬有引力" },
  { y: 1689, k: 'enl', short: "洛克", text: "洛克，《政府論二篇》" },
  { y: 1748, k: 'enl', short: "孟德斯鳩", text: "孟德斯鳩，《論法的精神》" },
  { y: 1751, k: 'enl', short: "《百科全書》", text: "《百科全書》第一卷" },
  { y: 1762, k: 'enl', short: "盧梭", text: "盧梭，《社會契約論》與《愛彌兒》" },
  { y: 1764, k: 'enl', short: "貝卡利亞", text: "貝卡利亞，《論犯罪與刑罰》" },
  { y: 1776, k: 'enl', short: "Smith", text: "斯密，《國富論》" },
  { y: 1792, k: 'enl', short: "沃斯通克拉夫特", text: "沃斯通克拉夫特，《女權辯護》" },
];
export const work = s => WORKS.find(w => w.short === s);
export const workIn = y => { let e = null; for (const w of WORKS) if (w.y <= y + 1e-6) e = w; return e; };
export const LANES = { ctx: "較早的變化", sci: "科學革命", enl: "啟蒙運動" };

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
  { name: "尼古拉·哥白尼", life: '1473–1543', work: "《天體運行論》", y: 1543, idea: "太陽而非地球位於中心" },
  { name: "第谷·布拉赫", life: '1546–1601', work: "在烏拉尼堡的觀測", y: '1576–1597', idea: "當時最精確的行星肉眼測量" },
  { name: "約翰尼斯·克卜勒", life: '1571–1630', work: "《新天文學》", y: 1609, idea: "行星沿橢圓運行，靠近太陽時較快" },
  { name: "伽利略·伽利萊", life: '1564–1642', work: "《星際信使》；《關於托勒密和哥白尼兩大世界體系的對話》", y: '1610; 1632', idea: "望遠鏡：木星的衛星、金星的盈虧" },
  { name: "艾薩克·牛頓", life: '1642–1727', work: "《自然哲學的數學原理》（《原理》）", y: 1687, idea: "三大運動定律與萬有引力" },
  { name: "安德烈亞斯·維薩里", life: '1514–1564', work: "《人體構造論》", y: 1543, idea: "由解剖得來的解剖學，糾正蓋倫" },
  { name: "威廉·哈維", life: '1578–1657', work: "《心血運動論》", y: 1628, idea: "心臟將血液泵送在封閉的循環中" },
  { name: "法蘭西斯·培根", life: '1561–1626', work: "《新工具》", y: 1620, idea: "歸納法：從眾多觀察歸結出一般法則" },
  { name: "勒內·笛卡兒", life: '1596–1650', work: "《談談方法》", y: 1637, idea: "演繹法：從確定的第一原理向下推理" },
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
  { name: "約翰·洛克", life: '1632–1704', work: "《政府論二篇》；《人類理解論》", y: 1689, idea: "生命、自由與財產的天賦權利；經同意的統治；心靈是一塊白板" },
  { name: "孟德斯鳩", life: '1689–1755', work: "《論法的精神》", y: 1748, idea: "三權分立：立法、行政、司法" },
  { name: "伏爾泰", life: '1694–1778', work: "《哲學通信》；《憨第德》；《論寬容》", y: '1734; 1759; 1763', idea: "宗教寬容、言論自由、抨擊教會的權力" },
  { name: "德尼·狄德羅", life: '1713–1784', work: "《百科全書》（與達朗貝爾合編）", y: '1751–1772', idea: "一切知識依理性編排，為廣大大眾而寫" },
  { name: "尚-雅克·盧梭", life: '1712–1778', work: "《社會契約論》；《愛彌兒》", y: 1762, idea: "公意；人民主權；女性有分離的領域" },
  { name: "切薩雷·貝卡利亞", life: '1738–1794', work: "《論犯罪與刑罰》", y: 1764, idea: "反對酷刑與死刑" },
  { name: "弗朗索瓦·魁奈", life: '1694–1774', work: "《經濟表》", y: 1758, idea: "重農學派：土地是財富的來源；自由放任" },
  { name: "亞當·斯密", life: '1723–1790', work: "國富論", y: 1776, idea: "自由貿易、分工、市場的「看不見的手」" },
  { name: "大衛·休謨", life: '1711–1776', work: "《人性論》；《自然宗教對話錄》", y: '1739–1740; 1779', idea: "懷疑論：對奇蹟與因果關係的懷疑" },
  { name: "瑪麗·沃斯通克拉夫特", life: '1759–1797', work: "為女權辯護", y: 1792, idea: "女性與男性一樣會推理，應該受同樣的教育" },
];

// ---------- 4.4 the new farming, the people, the town ----------
// the Norfolk four-course rotation: no fallow; a field moves on a step each year (four years a run)
export const NORFOLK = { years: 4 };
export const CROPS = [
  { key: 'wheat', name: 'wheat', h: 1, fodder: false },
  { key: 'turnips', name: "蕪菁（冬季飼料）", h: 0.28, fodder: true },
  { key: 'barley', name: 'barley', h: 0.8, fodder: false },
  { key: 'clover', name: "三葉草（飼料；固氮）", h: 0.2, fodder: true },
];
export const FIELDS4 = ["田地 1", "田地 2", "田地 3", "田地 4"];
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
  { name: "吉安·洛倫佐·貝尼尼", what: "聖彼得大教堂的華蓋（1623–1634 年）與柱廊（1656–1667 年）", style: 'Baroque' },
  { name: "迭戈·委拉斯開茲", what: "《宮娥》（1656 年），為西班牙的腓力四世而作", style: 'Baroque' },
  { name: "J. S. 巴赫與 G. F. 韓德爾", what: "教會清唱劇與受難曲；韓德爾的《彌賽亞》（1742 年）", style: 'Baroque' },
  { name: "林布蘭與維梅爾", what: "為商人買主所作的荷蘭肖像畫、群像畫與家居場景", style: 'Dutch Golden Age' },
  { name: "雅克–路易·大衛", what: "《賀拉斯兄弟之誓》（1784 年）", style: 'Neoclassical' },
  { name: "雅克–熱爾曼·蘇夫洛", what: "巴黎聖熱納維耶芙教堂（1757 年開工），1791 年改為萬神殿", style: 'Neoclassical' },
];
export const NOVELS = [
  { who: "丹尼爾·笛福", what: "《魯賓遜漂流記》", y: 1719 }, { who: "塞繆爾·理查森", what: "《帕米拉》", y: 1740 },
  { who: "亨利·菲爾丁", what: "《湯姆·瓊斯》", y: 1749 }, { who: "J. W. 馮·歌德", what: "《少年維特的煩惱》", y: 1774 },
  { who: "珍·奧斯汀", what: "《傲慢與偏見》", y: 1813 },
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
const BUKOVINA = any(is('Ukraine', t => t.lat > 47.9 && t.lat < 48.6 && t.lon > 25.0 && t.lon < 26.6), is("羅馬尼亞", t => t.lat > 47.4 && t.lon > 25.0 && t.lon < 26.6));
export const PART = [1772, 1793, 1795];
export const POWERS = [
  // the partitions first (the first rule that holds for a tile at a year wins), then Silesia, then the standing states
  { key: 'p72', pow: 'prussia', a: 1772, where: z72P }, { key: 'a72', pow: 'habsburg', a: 1772, where: z72A }, { key: 'r72', pow: 'russia', a: 1772, where: any(z72R, is("白俄羅斯", t => !inPL(t))) },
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
  { key: 'habsburg', pow: 'habsburg', where: any(C("奧地利", "捷克", "斯洛伐克", "匈牙利", "斯洛維尼亞", "克羅埃西亞", "比利時", "盧森堡"),
    is("羅馬尼亞", t => (t.lat > 45.4 && t.lon < 26.0) || (t.lon < 22.6 && t.lat > 44.6)), is("塞爾維亞", t => t.lat > 44.9), is('Ukraine', t => t.lon < 24.6 && t.lat < 48.65), is("義大利", t => t.lat > 44.9 && t.lat < 46.6 && t.lon > 8.6 && t.lon < 11.0)) },
  { key: 'kuban', pow: 'russia', a: 1783, where: is('Russia', t => t.lat < 47.2 && t.lat > 44.5) },
  { key: 'russia', pow: 'russia', where: any(is('Russia', t => t.lat >= 47.2 && !(t.lon < 23.5 && t.lat < 55.5)), C("愛沙尼亞"), is("拉脫維亞", t => !inPL(t))) },
  { key: 'oldFinland', pow: 'russia', a: 1743, where: is("芬蘭", t => t.lon > 26.8) },
  { key: 'hetmanate', pow: 'russia', where: is('Ukraine', t => !inPL(t) && t.lat > 47.5 && t.lon > 29.5) },
  { key: 'crimea', pow: 'russia', a: 1783, where: is('Ukraine', t => !inPL(t) && t.lon >= 31.5) },
  { key: 'yedisan', pow: 'russia', a: 1792, where: is('Ukraine', t => !inPL(t) && t.lon > 29.5) },
];
export const POWER_NAMES = { prussia: 'Prussia', habsburg: "哈布斯堡君主國", russia: 'Russia', poland: 'Poland-Lithuania' };
export const MONARCHS = [
  { key: 'fw1', name: "腓特烈·威廉一世", state: 'Prussia', a: 1713, b: 1740, enlightened: false, did: "「軍人國王」：把軍隊擴建到約 80,000 人，並建立高效而節儉的官僚體系" },
  { key: 'f2', name: "腓特烈二世（大王）", state: 'Prussia', a: 1740, b: 1786, enlightened: true, did: "奪取西利西亞；廢除大部分司法酷刑；宗教寬容；興辦學校；自稱國家的「第一公僕」；保留農奴制與容克的特權" },
  { key: 'mt', name: "瑪麗亞·特蕾西亞", state: 'Habsburg monarchy', a: 1740, b: 1780, enlightened: false, did: "失去西利西亞後改革稅制、軍隊與官僚體系；開辦國立初等學校（1774 年）；限制農民所負的徭役（勞役）" },
  { key: 'j2', name: "約瑟夫二世", state: 'Habsburg monarchy', a: 1780, b: 1790, enlightened: true, did: "《寬容敕令》（1781 年）；解除農奴的人身依附（1781 年）；關閉靜修修道院；以德語為政府語言" },
  { key: 'c2', name: "葉卡捷琳娜二世（大帝）", state: 'Russia', a: 1762, b: 1796, enlightened: true, did: "與伏爾泰、狄德羅通信；《訓令》（1767 年）取材自孟德斯鳩與貝卡利亞；普加喬夫起義（1773–1775 年）之後強化貴族與農奴制" },
];
export const rulersAt = y => MONARCHS.filter(m => m.a <= y && y < m.b);
export const TOLERATION = [
  { y: 1689, where: "英國", what: "《寬容法》：准許新教非國教徒禮拜" },
  { y: 1781, where: 'Habsburg monarchy', what: "約瑟夫二世針對路德宗、喀爾文宗與東正教的《寬容敕令》" },
  { y: 1782, where: "維也納與下奧地利", what: "約瑟夫二世針對猶太人的《寬容敕令》" },
  { y: 1787, where: "法國", what: "《凡爾賽敕令》：賦予新教徒公民身分" },
  { y: 1791, where: "法國", what: "猶太人獲得完整公民權" },
];
export const POWER_PLACES = [
  { key: 'berlin', name: "柏林", lon: 13.4, lat: 52.52, pal: 'red' }, { key: 'vienna', name: "維也納", lon: 16.37, lat: 48.21, pal: 'blue' },
  { key: 'petersburg', name: "聖彼得堡", lon: 30.32, lat: 59.94, pal: 'dark' }, { key: 'warsaw', name: "華沙", lon: 21.01, lat: 52.23, pal: 'paper' },
  { key: 'moscow', name: "莫斯科", lon: 37.62, lat: 55.75, pal: 'dark' },
];

// ---------- 4.7 the causes and effects, as a web: col 0 the earlier changes, 1 the Scientific Revolution, 2 the
// Enlightenment, 3 its effects. The pulse runs one column a quarter of the run ----------
export const NODES = [
  { key: 'humanism', short: 'humanism', col: 0, row: 0, name: "文藝復興人文主義與重新發現的古代典籍" },
  { key: 'print', short: 'printing', col: 0, row: 1, name: "印刷術" },
  { key: 'voyages', short: 'exploration', col: 0, row: 2, name: "探索航行：新的土地、植物與民族" },
  { key: 'reform', short: "宗教改革", col: 0, row: 3, name: "宗教改革分裂了教會的權威" },
  { key: 'method', short: "新方法", col: 1, row: 0.8, name: "觀察、實驗與數學" },
  { key: 'laws', short: "自然法則", col: 1, row: 2.2, name: "自然法則：牛頓井然有序的宇宙" },
  { key: 'society', short: "理性與社會", col: 2, row: 0.5, name: "理性應用於政府、法律與經濟" },
  { key: 'religion', short: "自然神論與寬容", col: 2, row: 1.5, name: "自然神論、懷疑論與寬容的主張" },
  { key: 'public', short: "閱讀大眾", col: 2, row: 2.5, name: "沙龍、咖啡館與印刷品：閱讀大眾" },
  { key: 'absolutists', short: "開明專制", col: 3, row: 0, name: "開明專制" },
  { key: 'toleration', short: 'toleration', col: 3, row: 1, name: "寬容宗教少數群體" },
  { key: 'market', short: "自由貿易", col: 3, row: 2, name: "自由貿易對抗重商主義" },
  { key: 'revolution', short: 'revolutions', col: 3, row: 3, name: "美國革命與法國大革命" },
];
export const EDGES = [
  ['humanism', 'method'], ['print', 'method'], ['voyages', 'method'], ['reform', 'method'], ['print', 'laws'], ['humanism', 'laws'],
  ['method', 'society'], ['laws', 'society'], ['laws', 'religion'], ['method', 'religion'], ['laws', 'public'],
  ['society', 'absolutists'], ['religion', 'toleration'], ['society', 'market'], ['society', 'revolution'], ['public', 'revolution'], ['public', 'absolutists'],
];
export const causeNow = c => { const v = 3 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k }; };   // k: which column the pulses leave
