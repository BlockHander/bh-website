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
  { key: 'leopoldina', name: "Leopoldina", city: "Schweinfurt", lon: 10.23, lat: 50.05, y: 1652 },
  { key: 'cimento', name: "Accademia del Cimento", city: "Firenze", lon: 11.26, lat: 43.77, y: 1657 },
  { key: 'royal-society', name: "Hội Hoàng gia", city: "London", lon: -0.13, lat: 51.51, y: 1660 },
  { key: 'academie', name: "Viện Hàn lâm Khoa học", city: "Paris", lon: 2.35, lat: 48.86, y: 1666 },
  { key: 'berlin', name: "Hội Khoa học Berlin", city: "Berlin", lon: 13.4, lat: 52.52, y: 1700 },
  { key: 'uppsala', name: "Hội Khoa học Hoàng gia", city: "Uppsala", lon: 17.64, lat: 59.86, y: 1710 },
  { key: 'bologna', name: "Viện Khoa học", city: "Bologna", lon: 11.34, lat: 44.49, y: 1714 },
  { key: 'petersburg', name: "Viện Hàn lâm Khoa học", city: "Sankt-Peterburg", lon: 30.32, lat: 59.94, y: 1724 },
  { key: 'stockholm', name: "Viện Hàn lâm Khoa học Hoàng gia Thụy Điển", city: "Stockholm", lon: 18.07, lat: 59.33, y: 1739 },
  { key: 'copenhagen', name: "Viện Hàn lâm Hoàng gia Đan Mạch", city: "Copenhagen", lon: 12.57, lat: 55.68, y: 1742 },
  { key: 'gottingen', name: "Viện Hàn lâm Göttingen", city: "Göttingen", lon: 9.93, lat: 51.54, y: 1751 },
  { key: 'haarlem', name: "Hội Khoa học Hà Lan", city: "Haarlem", lon: 4.64, lat: 52.38, y: 1752 },
  { key: 'munich', name: "Viện Hàn lâm Bayern", city: "Munich", lon: 11.58, lat: 48.14, y: 1759 },
  { key: 'trondheim', name: "Hội Hoàng gia Na Uy", city: "Trondheim", lon: 10.4, lat: 63.43, y: 1760 },
  { key: 'mannheim', name: "Viện Hàn lâm Palatinat", city: "Mannheim", lon: 8.47, lat: 49.49, y: 1763 },
  { key: 'barcelona', name: "Viện Hàn lâm Khoa học và Nghệ thuật Hoàng gia", city: "Barcelona", lon: 2.17, lat: 41.39, y: 1764 },
  { key: 'brussels', name: "Viện Hàn lâm Hoàng gia và Đế quốc", city: "Brussels", lon: 4.35, lat: 50.85, y: 1772 },
  { key: 'lisbon', name: "Viện Hàn lâm Khoa học", city: "Lisbon", lon: -9.14, lat: 38.72, y: 1779 },
  { key: 'turin', name: "Viện Hàn lâm Khoa học Hoàng gia", city: "Torino", lon: 7.69, lat: 45.07, y: 1783 },
  { key: 'edinburgh', name: "Hội Hoàng gia Edinburgh", city: "Edinburgh", lon: -3.19, lat: 55.95, y: 1783 },
  { key: 'prague', name: "Hội Hoàng gia Bohemia", city: "Praha", lon: 14.42, lat: 50.08, y: 1784 },
  { key: 'dublin', name: "Viện Hàn lâm Hoàng gia Ireland", city: "Dublin", lon: -6.26, lat: 53.35, y: 1785 },
];
export const RING = { r: 1.5, spread: 5 };              // degrees round each academy; years for its ring to fill
// the year a tile turns red: its nearest academy's founding, plus the time for the ring to reach it
export const arrival = t => { let y = Infinity; for (const a of ACADEMIES) { const d = dist(t, a.lon, a.lat); if (d < RING.r) y = Math.min(y, a.y + RING.spread * d / RING.r); } return y; };
export const academiesBy = y => ACADEMIES.filter(a => a.y <= y).length;

// ---------- 4.1 the works on one strip, 1450–1800 (k: ctx the earlier changes, sci the Scientific Revolution, enl the
// Enlightenment) ----------
export const STRIP = { from: 1440, to: 1800 };
export const WORKS = [
  { y: 1455, k: 'ctx', short: 'Gutenberg Bible', text: "Gutenberg in Kinh Thánh bằng chữ rời (khoảng 1455)" },
  { y: 1492, k: 'ctx', short: "Columbus", text: "Columbus đến vùng Caribe" },
  { y: 1517, k: 'ctx', short: "Luther", text: "Chín mươi lăm luận đề của Luther" },
  { y: 1543, k: 'sci', short: "Copernicus", text: "Copernicus, Về sự quay của các thiên cầu" },
  { y: 1543, k: 'sci', short: "Vesalius", text: "Vesalius, Về cấu tạo cơ thể người" },
  { y: 1609, k: 'sci', short: "Kepler", text: "Kepler, Thiên văn học mới: quỹ đạo sao Hỏa là một hình elip" },
  { y: 1610, k: 'sci', short: "Galileo", text: "Galileo, Sứ giả của các vì sao: các vệ tinh của sao Mộc" },
  { y: 1620, k: 'sci', short: "Bacon", text: "Bacon, Novum Organum: quy nạp từ thí nghiệm" },
  { y: 1628, k: 'sci', short: "Harvey", text: "Harvey, Về chuyển động của tim và máu" },
  { y: 1637, k: 'sci', short: "Descartes", text: "Descartes, Luận về phương pháp: suy diễn" },
  { y: 1648, k: 'ctx', short: "Westphalia", text: "Hòa ước Westphalia chấm dứt Chiến tranh Ba mươi năm" },
  { y: 1687, k: 'sci', short: "Newton", text: "Newton, Principia: lực hấp dẫn phổ quát" },
  { y: 1689, k: 'enl', short: "Locke", text: "Locke, Hai chuyên luận về chính quyền" },
  { y: 1748, k: 'enl', short: "Montesquieu", text: "Montesquieu, Tinh thần pháp luật" },
  { y: 1751, k: 'enl', short: "Bách khoa toàn thư", text: "Tập đầu tiên của bộ Bách khoa toàn thư" },
  { y: 1762, k: 'enl', short: "Rousseau", text: "Rousseau, Khế ước xã hội và Émile" },
  { y: 1764, k: 'enl', short: "Beccaria", text: "Beccaria, Về tội phạm và hình phạt" },
  { y: 1776, k: 'enl', short: "Smith", text: "Smith, Của cải của các dân tộc" },
  { y: 1792, k: 'enl', short: "Wollstonecraft", text: "Wollstonecraft, Bênh vực quyền của phụ nữ" },
];
export const work = s => WORKS.find(w => w.short === s);
export const workIn = y => { let e = null; for (const w of WORKS) if (w.y <= y + 1e-6) e = w; return e; };
export const LANES = { ctx: "những thay đổi trước đó", sci: "Cách mạng Khoa học", enl: "Khai sáng" };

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
  { name: "Nicolaus Copernicus", life: '1473–1543', work: "Về sự quay của các thiên cầu", y: 1543, idea: "Mặt Trời, không phải Trái Đất, ở trung tâm" },
  { name: "Tycho Brahe", life: '1546–1601', work: "các quan sát tại Uraniborg", y: '1576–1597', idea: "những phép đo hành tinh bằng mắt thường chính xác nhất" },
  { name: "Johannes Kepler", life: '1571–1630', work: "Thiên văn học mới", y: 1609, idea: "các hành tinh chuyển động theo hình elip, nhanh hơn khi gần Mặt Trời" },
  { name: "Galileo Galilei", life: '1564–1642', work: "Sứ giả của các vì sao; Đối thoại về hai hệ thống thế giới chính", y: '1610; 1632', idea: "kính thiên văn: các vệ tinh của sao Mộc, các pha của sao Kim" },
  { name: "Isaac Newton", life: '1642–1727', work: "Các nguyên lý toán học của triết học tự nhiên (Principia)", y: 1687, idea: "ba định luật chuyển động và định luật vạn vật hấp dẫn" },
  { name: "Andreas Vesalius", life: '1514–1564', work: "Về cấu tạo cơ thể người", y: 1543, idea: "giải phẫu học dựa trên mổ xác, sửa lại Galen" },
  { name: "William Harvey", life: '1578–1657', work: "Về chuyển động của tim và máu", y: 1628, idea: "tim bơm máu đi quanh một vòng kín" },
  { name: "Francis Bacon", life: '1561–1626', work: "Novum Organum", y: 1620, idea: "quy nạp: rút ra quy luật chung từ nhiều quan sát" },
  { name: "René Descartes", life: '1596–1650', work: "Luận về phương pháp", y: 1637, idea: "suy diễn: dùng lý trí đi xuống từ những nguyên lý đầu tiên chắc chắn" },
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
  { name: "John Locke", life: '1632–1704', work: "Hai chuyên luận về chính quyền; Khảo luận về giác tính con người", y: 1689, idea: "các quyền tự nhiên về sinh mạng, tự do và tài sản; chính quyền dựa trên sự đồng thuận; tâm trí là một tấm bảng trắng" },
  { name: "Montesquieu", life: '1689–1755', work: "The Spirit of the Laws", y: 1748, idea: "phân quyền: lập pháp, hành pháp, tư pháp" },
  { name: "Voltaire", life: '1694–1778', work: "Những lá thư về người Anh; Candide; Luận về sự khoan dung", y: '1734; 1759; 1763', idea: "khoan dung tôn giáo, tự do ngôn luận, công kích quyền lực của Giáo hội" },
  { name: "Denis Diderot", life: '1713–1784', work: "bộ Bách khoa toàn thư (cùng d’Alembert)", y: '1751–1772', idea: "mọi tri thức được sắp xếp bằng lý trí, dành cho đông đảo công chúng" },
  { name: "Jean-Jacques Rousseau", life: '1712–1778', work: "Khế ước xã hội; Émile", y: 1762, idea: "ý chí chung; chủ quyền của nhân dân; những lĩnh vực riêng cho phụ nữ" },
  { name: "Cesare Beccaria", life: '1738–1794', work: "Về tội phạm và hình phạt", y: 1764, idea: "chống tra tấn và án tử hình" },
  { name: "François Quesnay", life: '1694–1774', work: "Tableau économique", y: 1758, idea: "phái trọng nông: đất đai là nguồn của cải; tự do kinh doanh" },
  { name: "Adam Smith", life: '1723–1790', work: "Của cải của các quốc gia", y: 1776, idea: "tự do thương mại, phân công lao động, “bàn tay vô hình” của thị trường" },
  { name: "David Hume", life: '1711–1776', work: "Khảo luận về bản tính con người; Đối thoại về tôn giáo tự nhiên", y: '1739–1740; 1779', idea: "thuyết hoài nghi: nghi ngờ về phép màu và quan hệ nhân quả" },
  { name: "Mary Wollstonecraft", life: '1759–1797', work: "Bảo vệ quyền của phụ nữ", y: 1792, idea: "phụ nữ cũng suy luận như đàn ông và xứng đáng được hưởng nền giáo dục như nhau" },
];

// ---------- 4.4 the new farming, the people, the town ----------
// the Norfolk four-course rotation: no fallow; a field moves on a step each year (four years a run)
export const NORFOLK = { years: 4 };
export const CROPS = [
  { key: 'wheat', name: 'wheat', h: 1, fodder: false },
  { key: 'turnips', name: "củ cải (thức ăn gia súc mùa đông)", h: 0.28, fodder: true },
  { key: 'barley', name: 'barley', h: 0.8, fodder: false },
  { key: 'clover', name: "cỏ ba lá (thức ăn gia súc; cố định đạm)", h: 0.2, fodder: true },
];
export const FIELDS4 = ["ruộng 1", "ruộng 2", "ruộng 3", "ruộng 4"];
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
  { name: "Gian Lorenzo Bernini", what: "Baldacchino của Nhà thờ Thánh Phêrô (1623–1634) và hàng cột (1656–1667)", style: 'Baroque' },
  { name: "Diego Velázquez", what: "Las Meninas (1656), vẽ cho Felipe IV của Tây Ban Nha", style: 'Baroque' },
  { name: "J. S. Bach và G. F. Handel", what: "cantata và khổ nạn ca cho nhà thờ; Messiah của Handel (1742)", style: 'Baroque' },
  { name: "Rembrandt và Vermeer", what: "chân dung, chân dung tập thể và cảnh sinh hoạt gia đình của Hà Lan cho người mua là thương nhân", style: 'Dutch Golden Age' },
  { name: "Jacques-Louis David", what: "Lời thề của anh em nhà Horatii (1784)", style: 'Neoclassical' },
  { name: "Jacques-Germain Soufflot", what: "nhà thờ Sainte-Geneviève, Paris (khởi công 1757), trở thành đền Panthéon năm 1791", style: 'Neoclassical' },
];
export const NOVELS = [
  { who: "Daniel Defoe", what: "Robinson Crusoe", y: 1719 }, { who: "Samuel Richardson", what: "Pamela", y: 1740 },
  { who: "Henry Fielding", what: "Tom Jones", y: 1749 }, { who: "J. W. von Goethe", what: "Nỗi đau của chàng Werther", y: 1774 },
  { who: "Jane Austen", what: "Kiêu hãnh và định kiến", y: 1813 },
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
const BUKOVINA = any(is('Ukraine', t => t.lat > 47.9 && t.lat < 48.6 && t.lon > 25.0 && t.lon < 26.6), is("Romania", t => t.lat > 47.4 && t.lon > 25.0 && t.lon < 26.6));
export const PART = [1772, 1793, 1795];
export const POWERS = [
  // the partitions first (the first rule that holds for a tile at a year wins), then Silesia, then the standing states
  { key: 'p72', pow: 'prussia', a: 1772, where: z72P }, { key: 'a72', pow: 'habsburg', a: 1772, where: z72A }, { key: 'r72', pow: 'russia', a: 1772, where: any(z72R, is("Belarus", t => !inPL(t))) },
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
  { key: 'habsburg', pow: 'habsburg', where: any(C("Áo", "Séc", "Slovakia", "Hungary", "Slovenia", "Croatia", "Bỉ", "Luxembourg"),
    is("Romania", t => (t.lat > 45.4 && t.lon < 26.0) || (t.lon < 22.6 && t.lat > 44.6)), is("Serbia", t => t.lat > 44.9), is('Ukraine', t => t.lon < 24.6 && t.lat < 48.65), is("Ý", t => t.lat > 44.9 && t.lat < 46.6 && t.lon > 8.6 && t.lon < 11.0)) },
  { key: 'kuban', pow: 'russia', a: 1783, where: is('Russia', t => t.lat < 47.2 && t.lat > 44.5) },
  { key: 'russia', pow: 'russia', where: any(is('Russia', t => t.lat >= 47.2 && !(t.lon < 23.5 && t.lat < 55.5)), C("Estonia"), is("Latvia", t => !inPL(t))) },
  { key: 'oldFinland', pow: 'russia', a: 1743, where: is("Phần Lan", t => t.lon > 26.8) },
  { key: 'hetmanate', pow: 'russia', where: is('Ukraine', t => !inPL(t) && t.lat > 47.5 && t.lon > 29.5) },
  { key: 'crimea', pow: 'russia', a: 1783, where: is('Ukraine', t => !inPL(t) && t.lon >= 31.5) },
  { key: 'yedisan', pow: 'russia', a: 1792, where: is('Ukraine', t => !inPL(t) && t.lon > 29.5) },
];
export const POWER_NAMES = { prussia: 'Prussia', habsburg: "chế độ quân chủ Habsburg", russia: 'Russia', poland: 'Poland-Lithuania' };
export const MONARCHS = [
  { key: 'fw1', name: "Friedrich Wilhelm I", state: 'Prussia', a: 1713, b: 1740, enlightened: false, did: "“vua lính”: xây dựng quân đội khoảng 80,000 người và một bộ máy quan liêu hiệu quả, tiết kiệm" },
  { key: 'f2', name: "Friedrich II (Đại đế)", state: 'Prussia', a: 1740, b: 1786, enlightened: true, did: "chiếm Silesia; bãi bỏ phần lớn việc tra tấn trong xét xử; khoan dung tôn giáo; trường học; tự gọi mình là “người phục vụ thứ nhất” của nhà nước; giữ chế độ nông nô và đặc quyền của giới Junker" },
  { key: 'mt', name: "Maria Theresia", state: 'Habsburg monarchy', a: 1740, b: 1780, enlightened: false, did: "cải cách thuế, quân đội và bộ máy quan liêu sau khi mất Silesia; lập các trường tiểu học nhà nước (1774); hạn chế robot (lao dịch cưỡng bức) mà nông dân phải làm" },
  { key: 'j2', name: "Joseph II", state: 'Habsburg monarchy', a: 1780, b: 1790, enlightened: true, did: "Sắc lệnh Khoan dung (1781); giải phóng nông nô khỏi sự lệ thuộc cá nhân (1781); đóng cửa các tu viện chiêm niệm; tiếng Đức là ngôn ngữ của chính quyền" },
  { key: 'c2', name: "Yekaterina II (Đại đế)", state: 'Russia', a: 1762, b: 1796, enlightened: true, did: "viết thư cho Voltaire và Diderot; Chỉ dụ (Nakaz, 1767) dựa trên Montesquieu và Beccaria; sau cuộc nổi dậy của Pugachev (1773–1775) củng cố giới quý tộc và chế độ nông nô" },
];
export const rulersAt = y => MONARCHS.filter(m => m.a <= y && y < m.b);
export const TOLERATION = [
  { y: 1689, where: "Anh", what: "Đạo luật Khoan dung: được thờ phụng cho những người Tin Lành bất đồng" },
  { y: 1781, where: 'Habsburg monarchy', what: "Sắc lệnh Khoan dung của Joseph II cho người Luther, Calvin và Chính thống giáo" },
  { y: 1782, where: "Viên và Hạ Áo", what: "Sắc lệnh Khoan dung của Joseph II dành cho người Do Thái" },
  { y: 1787, where: "Pháp", what: "Sắc lệnh Versailles: địa vị dân sự cho người Tin Lành" },
  { y: 1791, where: "Pháp", what: "quyền công dân đầy đủ cho người Do Thái" },
];
export const POWER_PLACES = [
  { key: 'berlin', name: "Berlin", lon: 13.4, lat: 52.52, pal: 'red' }, { key: 'vienna', name: "Vienna", lon: 16.37, lat: 48.21, pal: 'blue' },
  { key: 'petersburg', name: "Sankt-Peterburg", lon: 30.32, lat: 59.94, pal: 'dark' }, { key: 'warsaw', name: "Warszawa", lon: 21.01, lat: 52.23, pal: 'paper' },
  { key: 'moscow', name: "Moscow", lon: 37.62, lat: 55.75, pal: 'dark' },
];

// ---------- 4.7 the causes and effects, as a web: col 0 the earlier changes, 1 the Scientific Revolution, 2 the
// Enlightenment, 3 its effects. The pulse runs one column a quarter of the run ----------
export const NODES = [
  { key: 'humanism', short: 'humanism', col: 0, row: 0, name: "chủ nghĩa nhân văn thời Phục hưng và các văn bản cổ đại được tìm lại" },
  { key: 'print', short: 'printing', col: 0, row: 1, name: "máy in" },
  { key: 'voyages', short: 'exploration', col: 0, row: 2, name: "các chuyến thám hiểm: những vùng đất, cây cối và dân tộc mới" },
  { key: 'reform', short: "Cải cách Tin Lành", col: 0, row: 3, name: "Cải cách Tin Lành chia rẽ quyền uy của Giáo hội" },
  { key: 'method', short: "phương pháp mới", col: 1, row: 0.8, name: "quan sát, thí nghiệm và toán học" },
  { key: 'laws', short: "các quy luật tự nhiên", col: 1, row: 2.2, name: "các quy luật tự nhiên: vũ trụ có trật tự của Newton" },
  { key: 'society', short: "lý trí và xã hội", col: 2, row: 0.5, name: "lý trí được áp dụng vào chính quyền, luật pháp và kinh tế" },
  { key: 'religion', short: "thuyết thần giáo và sự khoan dung", col: 2, row: 1.5, name: "thuyết thần giáo, thuyết hoài nghi và lập luận cho sự khoan dung" },
  { key: 'public', short: "công chúng đọc sách", col: 2, row: 2.5, name: "salon, quán cà phê và sách báo in: một công chúng đọc sách" },
  { key: 'absolutists', short: "chuyên chế khai sáng", col: 3, row: 0, name: "chuyên chế khai sáng" },
  { key: 'toleration', short: 'toleration', col: 3, row: 1, name: "khoan dung đối với các nhóm thiểu số tôn giáo" },
  { key: 'market', short: "thương mại tự do", col: 3, row: 2, name: "tự do thương mại chống lại chủ nghĩa trọng thương" },
  { key: 'revolution', short: 'revolutions', col: 3, row: 3, name: "các cuộc cách mạng Mỹ và Pháp" },
];
export const EDGES = [
  ['humanism', 'method'], ['print', 'method'], ['voyages', 'method'], ['reform', 'method'], ['print', 'laws'], ['humanism', 'laws'],
  ['method', 'society'], ['laws', 'society'], ['laws', 'religion'], ['method', 'religion'], ['laws', 'public'],
  ['society', 'absolutists'], ['religion', 'toleration'], ['society', 'market'], ['society', 'revolution'], ['public', 'revolution'], ['public', 'absolutists'],
];
export const causeNow = c => { const v = 3 * frac(c / RUN), k = Math.floor(v); return { k, w: v - k }; };   // k: which column the pulses leave
