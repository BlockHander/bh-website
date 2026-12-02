// Revolutions, c. 1750–1900: every date, number and name the pages, plates, readouts and questions use, and the clock of
// each scene. Pure functions; every run is 30 s and every loop closes on it. Sources are noted line by line; where
// historians' estimates differ (manufacturing shares, coal output, city populations) the pages say "about".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const lerpTable = (xs, ys, x) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };

export const PERIOD = { from: 1750, to: 1900, examShare: '12–15%' };
export const RUN = 30;

// ---------- the period's events (Britannica throughout). kind: rev political revolution and nationalism, ind industry
// and technology, ref ideas, reforms and reactions. tl: shown on the 5.10 strip ----------
export const EVENTS = [
  { y: 1769, kind: 'ind', short: "Động cơ của Watt", tl: 1, text: "James Watt được cấp bằng sáng chế bộ ngưng tụ tách rời cho động cơ hơi nước" },
  { y: 1771, kind: 'ind', short: "Nhà máy Cromford", text: "Richard Arkwright mở nhà máy bông chạy bằng sức nước ở Cromford" },
  { y: 1776, kind: 'rev', short: "Độc lập", tl: 1, text: "Tuyên ngôn Độc lập (4 tháng 7)" },
  { y: 1776, kind: 'ref', short: "Của cải của các quốc gia", text: "Adam Smith xuất bản cuốn Của cải của các quốc gia" },
  { y: 1789, kind: 'rev', short: "Cách mạng Pháp", tl: 1, text: "Ngục Bastille thất thủ (14 tháng 7); Tuyên ngôn Nhân quyền và Dân quyền (tháng 8)" },
  { y: 1791, kind: 'rev', short: 'Saint-Domingue', tl: 1, text: "Người nô lệ nổi dậy ở Saint-Domingue (tháng 8)" },
  { y: 1804, kind: 'rev', short: 'Haiti', tl: 1, text: "Haiti tuyên bố độc lập (1 tháng 1)" },
  { y: 1807, kind: 'ref', short: "Cấm buôn bán nô lệ", tl: 1, text: "Anh xoá bỏ việc buôn bán nô lệ qua Đại Tây Dương" },
  { y: 1810, kind: 'rev', short: "Hidalgo", tl: 1, text: "Miguel Hidalgo kêu gọi người Mexico nổi dậy (16 tháng 9)" },
  { y: 1824, kind: 'rev', short: "Ayacucho", tl: 1, text: "Đạo quân lớn cuối cùng của Tây Ban Nha ở Nam Mỹ bị đánh bại tại Ayacucho" },
  { y: 1830, kind: 'ind', short: 'Liverpool–Manchester', tl: 1, text: "Tuyến đường sắt Liverpool–Manchester, tuyến hơi nước đầu tiên nối hai thành phố, khánh thành" },
  { y: 1833, kind: 'ref', short: "Đạo luật Nhà máy", tl: 1, text: "Đạo luật Nhà máy của Anh hạn chế lao động trẻ em trong các nhà máy dệt; chế độ nô lệ bị xoá bỏ trong Đế quốc Anh" },
  { y: 1839, kind: 'ref', short: "Tanzimat", tl: 1, text: "Sắc lệnh Gülhane của Ottoman mở đầu các cải cách Tanzimat" },
  { y: 1848, kind: 'rev', short: "Châu Âu nổi dậy", tl: 1, text: "Các cuộc cách mạng ở Paris, Viên, Berlin, Milano và Budapest" },
  { y: 1848, kind: 'ref', short: "Tuyên ngôn Đảng Cộng sản", tl: 1, text: "Marx và Engels xuất bản Tuyên ngôn Đảng Cộng sản" },
  { y: 1856, kind: 'ind', short: "Thép Bessemer", tl: 1, text: "Henry Bessemer công bố quy trình luyện thép giá rẻ của mình" },
  { y: 1861, kind: 'ref', short: "Giải phóng nông nô", tl: 1, text: "Alexander II giải phóng nông nô Nga" },
  { y: 1861, kind: 'rev', short: 'Italy', tl: 1, text: "Vương quốc Ý được tuyên bố thành lập" },
  { y: 1866, kind: 'ind', short: "Cáp Đại Tây Dương", tl: 1, text: "Một tuyến cáp điện báo bền vững nối Ireland và Newfoundland" },
  { y: 1868, kind: 'ref', short: "Minh Trị Duy Tân", tl: 1, text: "Minh Trị Duy Tân: chính phủ mới của Nhật Bản bắt tay vào công nghiệp hoá" },
  { y: 1869, kind: 'ind', short: "Kênh đào Suez", tl: 1, text: "Kênh đào Suez khánh thành; đường sắt xuyên lục địa Hoa Kỳ được nối liền" },
  { y: 1871, kind: 'rev', short: 'Germany', tl: 1, text: "Đế quốc Đức được tuyên bố thành lập tại Versailles (18 tháng 1)" },
  { y: 1876, kind: 'ind', short: "Động cơ Otto", text: "Nikolaus Otto chế tạo động cơ đốt trong bốn kỳ" },
  { y: 1888, kind: 'ref', short: "Brazil xoá bỏ nô lệ", tl: 1, text: "Brazil xoá bỏ chế độ nô lệ, nước cuối cùng ở châu Mỹ làm điều này" },
  { y: 1898, kind: 'rev', short: "Cuba, Philippines", tl: 1, text: "Tây Ban Nha mất Cuba và Philippines" },
];
export const eventAt = (y, kinds) => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6 && (!kinds || kinds.includes(v.kind))) e = v; return e; };

// ---------- the cover and 5.2: the Atlantic world, 1750 → 1900 ----------
export const ATL = { y0: 1750, y1: 1900 };
export const atlYear = c => ATL.y0 + (ATL.y1 - ATL.y0) * arc(frac(c / RUN));
const ORIG13 = ['NH', 'MA', 'ME', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA', 'VT', 'KY', 'TN', 'OH', 'IN', 'IL', 'MI', 'WI', 'AL', 'MS', 'MN'];   // the United States of 1783 (to the Mississippi), by today's states
const MEXICO1821 = ['CA', 'NV', 'UT', 'AZ', 'NM', 'TX', 'CO'];   // roughly: Mexico's north before 1848
// the new states, red as each wins independence (or, in Europe, unifies), spreading from a seed between d0 and d1.
// Tiles go by today's borders: a schematic of when, not a survey of where. Dates: Britannica.
export const NATIONS = [
  { key: 'us', name: "Hoa Kì", d0: 1776, d1: 1783, seed: [-75.2, 39.95], where: t => t.country === 'USA' && ORIG13.includes(t.state) },
  { key: 'uswest', name: "Hoa Kỳ, phía tây sông Mississippi", d0: 1803, d1: 1848, seed: [-90.2, 38.6], where: t => t.country === 'USA' && !ORIG13.includes(t.state) && !MEXICO1821.includes(t.state) && t.state !== 'FL' },
  { key: 'fl', name: "Florida (thuộc Tây Ban Nha đến năm 1819)", d0: 1819, d1: 1821, seed: [-81.7, 30.3], where: t => t.state === 'FL' },
  { key: 'haiti', name: 'Haiti', d0: 1791, d1: 1804, seed: [-72.2, 19.76], where: t => t.country === 'Haiti' },
  { key: 'dr', name: "Santo Domingo (thuộc Haiti 1822–1844)", d0: 1821, d1: 1822, seed: [-69.9, 18.5], where: t => t.country === 'Dominican Rep.' },
  { key: 'mexico', name: 'Mexico', d0: 1810, d1: 1821, seed: [-100.93, 21.16], where: t => t.country === 'Mexico' || (t.country === 'USA' && MEXICO1821.includes(t.state)) },
  { key: 'central', name: "Trung Mỹ", d0: 1821, d1: 1822, seed: [-90.5, 14.6], where: t => ["Guatemala", "Honduras", "El Salvador", "Nicaragua", "Costa Rica"].includes(t.country) },
  { key: 'colombia', name: "Tân Granada (Colombia, gồm cả Panama)", d0: 1810, d1: 1819, seed: [-74.1, 4.6], where: t => t.country === 'Colombia' || t.country === 'Panama' },
  { key: 'venezuela', name: 'Venezuela', d0: 1811, d1: 1821, seed: [-66.9, 10.5], where: t => t.country === 'Venezuela' },
  { key: 'ecuador', name: 'Ecuador', d0: 1820, d1: 1822, seed: [-78.5, -0.2], where: t => t.country === 'Ecuador' },
  { key: 'peru', name: 'Peru', d0: 1821, d1: 1824, seed: [-77.0, -12.05], where: t => t.country === 'Peru' },
  { key: 'bolivia', name: 'Bolivia', d0: 1824, d1: 1825, seed: [-65.3, -19.0], where: t => t.country === 'Bolivia' },
  { key: 'argentina', name: "Argentina (Các tỉnh Liên hiệp)", d0: 1810, d1: 1816, seed: [-58.4, -34.6], where: t => t.country === 'Argentina' },
  { key: 'paraguay', name: 'Paraguay', d0: 1811, d1: 1812, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' },
  { key: 'chile', name: 'Chile', d0: 1817, d1: 1818, seed: [-70.65, -33.45], where: t => t.country === 'Chile' },
  { key: 'uruguay', name: 'Uruguay', d0: 1825, d1: 1828, seed: [-56.2, -34.9], where: t => t.country === 'Uruguay' },
  { key: 'brazil', name: "Brazil (một đế quốc dưới thời Pedro I)", d0: 1822, d1: 1824, seed: [-46.6, -23.59], where: t => t.country === 'Brazil' },
  { key: 'cuba', name: 'Cuba', d0: 1898, d1: 1899, seed: [-82.4, 23.1], where: t => t.country === 'Cuba' },
  { key: 'greece', name: 'Greece', d0: 1821, d1: 1830, seed: [23.7, 38.0], where: t => t.country === 'Greece' },
  { key: 'belgium', name: 'Belgium', d0: 1830, d1: 1831, seed: [4.35, 50.85], where: t => t.country === 'Belgium' },
  { key: 'italy', name: 'Italy', d0: 1859, d1: 1870, seed: [7.69, 45.07], where: t => t.country === 'Italy' },
  { key: 'germany', name: 'Germany', d0: 1866, d1: 1871, seed: [13.4, 52.5], where: t => t.country === 'Germany' },
];
// Italy did not unify outward from Turin, so its tiles carry their own dates: Lombardy 1859, the centre and the south
// 1860, Venetia 1866, Rome 1870 (Piedmont itself, 1859)
export const italyDate = t => t.lon > 11 && t.lat > 45 ? 1866 : t.lat > 41.2 && t.lat < 42.9 && t.lon > 11.4 ? 1870 : t.lat < 43 || t.lon > 9.5 ? 1860 : 1859;
// what stayed a colony to 1900 (blue): British, Danish, Dutch, French and Spanish America
export const COLONIES = ["Canada", "Greenland", "Jamaica", "Bahamas", "Puerto Rico", "Guyana", "Suriname", "Belize", "Curaçao"];
// the imperial homelands (dark); France turns red while it is a revolution (1789 to Napoleon's empire, 1804)
export const EMPIRES = ['United Kingdom', "Ireland", "Tây Ban Nha", "Bồ Đào Nha", 'France', "Hà Lan"];
export const FRANCE_REV = [1789, 1804];
// the pins of 5.2, rising as the year reaches them
export const REVS = [
  { key: 'philadelphia', y: 1776, name: "Philadelphia", lon: -75.2, lat: 39.95, text: "Tuyên ngôn Độc lập" },
  { key: 'tinta', y: 1780, name: "Tinta", lon: -71.4, lat: -14.1, text: "Cuộc nổi dậy của Túpac Amaru II ở vùng Andes (1780–1781)" },
  { key: 'paris', y: 1789, name: "Paris", lon: 2.35, lat: 48.86, text: "ngục Bastille; Tuyên ngôn Nhân quyền" },
  { key: 'saint-domingue', y: 1791, name: "Saint-Domingue", lon: -72.2, lat: 19.76, text: "cuộc nổi dậy của nô lệ đã lập nên Haiti (1791–1804)" },
  { key: 'dolores', y: 1810, name: "Dolores", lon: -100.93, lat: 21.16, text: "lời kêu gọi nổi dậy của Hidalgo" },
  { key: 'kingston', y: 1815, name: 'Kingston', lon: -76.8, lat: 17.97, text: "Bức thư Jamaica của Bolívar" },
  { key: 'athens', y: 1821, name: "Athens", lon: 23.7, lat: 38.0, text: "cuộc chiến tranh giành độc lập của Hy Lạp (1821–1830)" },
  { key: 'ipiranga', y: 1822, name: "Ipiranga", lon: -46.6, lat: -23.59, text: "Pedro I tuyên bố Brazil độc lập" },
  { key: 'ayacucho', y: 1824, name: "Ayacucho", lon: -74.22, lat: -13.16, text: "trận đánh lớn cuối cùng chống Tây Ban Nha" },
  { key: 'vienna', y: 1848, name: "Vienna", lon: 16.37, lat: 48.21, text: "các cuộc cách mạng năm 1848" },
  { key: 'turin', y: 1861, name: "Torino", lon: 7.69, lat: 45.07, text: "Vương quốc Ý" },
  { key: 'berlin', y: 1871, name: "Berlin", lon: 13.4, lat: 52.5, text: "Đế quốc Đức" },
  { key: 'havana', y: 1898, name: "Havana", lon: -82.4, lat: 23.1, text: "Cuba giành độc lập từ Tây Ban Nha" },
];
export const revAt = y => { let p = null; for (const r of REVS) if (r.y <= y + 1e-6) p = r; return p; };
// Saint-Domingue in 1789 (Britannica; estimates vary): about 500,000 enslaved people, 30,000 whites, 28,000 free people of colour
export const SAINT_DOMINGUE = { enslaved: 500000, white: 30000, free: 28000 };

// ---------- 5.1 the Enlightenment: the books, and the documents they fed ----------
export const BOOKS = [
  { key: 'newton', who: "Isaac Newton", title: "Các nguyên lý toán học của triết học tự nhiên (Principia)", y: 1687, idea: "tự nhiên vận hành theo những quy luật mà lí trí có thể tìm ra" },
  { key: 'locke', who: "John Locke", title: "Two Treatises of Government", y: 1689, idea: "quyền tự nhiên về sự sống, tự do và tài sản; chính quyền dựa trên sự đồng thuận" },
  { key: 'montesquieu', who: "Montesquieu", title: "The Spirit of the Laws", y: 1748, idea: "tách biệt quyền lập pháp, hành pháp và tư pháp" },
  { key: 'rousseau', who: "Jean-Jacques Rousseau", title: "Khế ước xã hội", y: 1762, idea: "chủ quyền thuộc về nhân dân, ý chí chung" },
  { key: 'voltaire', who: "Voltaire", title: "Luận về sự khoan dung", y: 1763, idea: "khoan dung tôn giáo và tự do ngôn luận" },
  { key: 'smith', who: "Adam Smith", title: "Của cải của các quốc gia", y: 1776, idea: "thị trường tự do và sự phân công lao động" },
  { key: 'wollstonecraft', who: "Mary Wollstonecraft", title: "Bảo vệ quyền của phụ nữ", y: 1792, idea: "giáo dục và quyền bình đẳng cho phụ nữ" },
];
export const DOCS = [
  { key: 'independence', name: "Tuyên ngôn Độc lập", y: 1776, from: ['locke'] },
  { key: 'rights', name: "Tuyên ngôn Nhân quyền và Dân quyền", y: 1789, from: ['locke', 'montesquieu', 'rousseau'] },
];
export const BK = { y0: 1680, y1: 1800 };
export const bookYear = c => BK.y0 + (BK.y1 - BK.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const bookNow = y => { let b = null; for (const v of BOOKS) if (v.y <= y + 1e-6) b = v; return b; };
// the widening of rights the Enlightenment fed (Britannica)
export const RIGHTS = [
  { y: 1791, what: "Olympe de Gouges, Tuyên ngôn Quyền của phụ nữ và nữ công dân" },
  { y: 1807, what: "Anh cấm buôn bán nô lệ qua Đại Tây Dương" },
  { y: 1833, what: "Anh xoá bỏ chế độ nô lệ trong đế quốc của mình (có hiệu lực năm 1834)" },
  { y: 1848, what: "Pháp lại xoá bỏ chế độ nô lệ và cho mọi nam giới quyền bầu cử; Hội nghị Seneca Falls" },
  { y: 1861, what: "Nga giải phóng nông nô" },
  { y: 1865, what: "Tu chính án thứ Mười ba chấm dứt chế độ nô lệ ở Hoa Kỳ" },
  { y: 1888, what: "Brazil xoá bỏ chế độ nô lệ" },
  { y: 1893, what: "New Zealand trao quyền bầu cử toàn quốc cho phụ nữ" },
];

// ---------- 5.3 the steam engine and Britain's coal ----------
export const ENGINE = { strokes: 10, newcomen: 1712, watt: 1769, rotary: 1782 };   // strokes per run; Boulton and Watt's rotary engine: early 1780s
export const crank = c => TAU * ENGINE.strokes * c / RUN;
// British coal output, millions of long tons: Flinn (1750, 1800) and Church (1830) estimates, then official returns
// (1854 the first); every figure is rounded and the early ones are estimates
export const COAL = [[1750, 5], [1800, 15], [1830, 30], [1854, 65], [1870, 110], [1900, 225]];
export const coalU = (c, i) => { const u = frac(c / RUN); return smooth(0.05 + 0.12 * i, 0.14 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const coalShown = c => { let k = -1; COAL.forEach((_, i) => { if (coalU(c, i) > 0.5) k = i; }); return k < 0 ? null : COAL[k]; };
export const TEXTILE = { jenny: 1764, waterFrame: 1769, cromford: 1771, mule: 1779, powerLoom: 1785, gin: 1793, darby: 1709 };

// ---------- 5.4 shares of world manufacturing output, % (Bairoch 1982, as tabled by Paul Kennedy, The Rise and Fall of
// the Great Powers, 1987, Table 6). Estimates: Bairoch's Asian figures are debated, but the direction is not ----------
export const SHARE_YEARS = [1750, 1800, 1830, 1860, 1880, 1900];
export const SHARE = {
  uk: { name: 'United Kingdom', v: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5] },
  france: { name: 'France', v: [4.0, 4.2, 5.2, 7.9, 7.8, 6.8] },
  germany: { name: "Các bang Đức / Đức", v: [2.9, 3.5, 3.5, 4.9, 8.5, 13.2] },
  habsburg: { name: "Đế quốc Habsburg", v: [2.9, 3.2, 3.2, 4.2, 4.4, 4.7] },
  italy: { name: "Các quốc gia Ý / Ý", v: [2.4, 2.5, 2.3, 2.5, 2.5, 2.5] },
  russia: { name: 'Russia', v: [5.0, 5.6, 5.6, 7.0, 7.6, 8.8] },
  usa: { name: "Hoa Kỳ", v: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6] },
  japan: { name: 'Japan', v: [3.8, 3.5, 2.8, 2.6, 2.4, 2.4] },
  china: { name: 'China', v: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2] },
  india: { name: "Ấn Độ (cùng Pakistan)", v: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7] },
};
export const SHARE_EUROPE = [23.2, 28.1, 34.2, 53.2, 61.3, 62.0];          // Europe as a whole, Russia included
export const SHARE_THIRD = [73.0, 67.7, 60.9, 36.6, 20.9, 11.0];           // the rest of the world ("Third World")
export const SHARE_PAL = { uk: 'red', france: 'red', germany: 'red', habsburg: 'red', italy: 'red', usa: 'red', russia: 'dark', japan: 'dark', china: 'blue', india: 'blue' };
export const SHARE_LANDS = { uk: ['United Kingdom', "Ireland"], france: ['France'], germany: ['Germany'], habsburg: ["Áo", "Hungary", "Séc", "Slovakia", "Croatia", "Bosnia và Herz."], italy: ['Italy'],
  russia: ['Russia', "Ukraine", "Belarus", "Ba Lan", "Litva", "Latvia", "Estonia", "Phần Lan"], usa: ['USA'], japan: ['Japan'], china: ['China'], india: ["Ấn Độ", "Pakistan", "Bangladesh"] };
export const WORLD = { y0: 1750, y1: 1900 };
export const shareYear = c => WORLD.y0 + (WORLD.y1 - WORLD.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
export const shareAt = (k, y) => lerpTable(SHARE_YEARS, SHARE[k].v, y);
export const shareCol = (k, y) => SHARE[k].v[SHARE_YEARS.indexOf(y)];

// ---------- 5.5 railways, steamships and telegraph cables (Britannica). kind: rail red, cable blue, steam dark ----------
export const NET = { y0: 1825, y1: 1900 };
export const netYear = c => NET.y0 + (NET.y1 - NET.y0) * arc(frac(c / RUN), 0.04, 0.82, 0.9);
const SUEZ = [[-0.1, 51.5], [-5.5, 48.6], [-9.8, 43.2], [-9.8, 37.4], [-5.8, 35.95], [2, 37.4], [11.5, 37.6], [20, 34.5], [32.3, 31.3], [32.55, 29.9], [35.5, 25.5], [40, 19], [43.4, 12.6], [45, 12.6], [58, 15.2], [72.8, 18.9]];
export const ROUTES = [
  { key: 'gwr', name: "Great Western, từ Bristol đến New York bằng hơi nước", short: "hơi nước vượt Đại Tây Dương", y: 1838, kind: 'steam', pts: [[-2.6, 51.4], [-10, 51], [-30, 47.5], [-55, 42.5], [-74, 40.6]] },
  { key: 'india', name: "Tuyến đường sắt Bombay–Calcutta", short: "Từ Bombay đến Calcutta bằng đường sắt", y: 1870, y0: 1853, kind: 'rail', pts: [[72.8, 18.9], [77.4, 22.5], [79.9, 23.2], [82.9, 25.3], [86, 24], [88.4, 22.6]] },
  { key: 'cable', name: "Cáp điện báo xuyên Đại Tây Dương", short: "cáp Đại Tây Dương", y: 1866, kind: 'cable', pts: [[-10.3, 51.9], [-25, 52.6], [-40, 51], [-53.4, 47.8]] },
  { key: 'uspac', name: "Đường sắt xuyên lục địa Hoa Kỳ", short: "đường sắt xuyên lục địa", y: 1869, y0: 1863, kind: 'rail', pts: [[-74, 40.7], [-80, 40.4], [-87.6, 41.9], [-95.9, 41.3], [-104.8, 41.1], [-112.5, 41.6], [-121.5, 38.6]] },
  { key: 'suez', name: "Tàu hơi nước qua kênh đào Suez, từ London đến Bombay", short: "qua Suez đến Bombay", y: 1869, kind: 'steam', pts: SUEZ },
  { key: 'redsea', name: "Cáp ngầm từ Anh đến Bombay", short: "cáp đến Ấn Độ", y: 1870, kind: 'cable', pts: SUEZ.map(([lo, la]) => [lo + 0.8, la - 1.2]) },
  { key: 'cpr', name: "Đường sắt Canadian Pacific", short: "Canadian Pacific", y: 1885, y0: 1881, kind: 'rail', pts: [[-73.6, 45.5], [-79.4, 46.3], [-84.3, 46.5], [-89.2, 48.4], [-97.1, 49.9], [-106.6, 50.4], [-114, 51], [-123.1, 49.3]] },
];
export const routeU = (r, y) => r.y0 ? smooth(r.y0, r.y + 0.5, y) : smooth(r.y - 1, r.y + 0.5, y);
export const routeNow = y => { let r = null; for (const v of ROUTES) if (v.y <= y + 1e-6 && (!r || v.y >= r.y)) r = v; return r; };
export const FIRSTS = { rocket: 1829, lm: 1830, morse: 1844, cable1858: 1858, cable: 1866, suez: 1869, uspac: 1869, india: 1853, indiaMiles: 21, cpr: 1885, greatWestern: 1838, gwDays: 15, telephone: 1876 };

// ---------- 5.6 the state's hand: Muhammad Ali's Egypt, Meiji Japan, Witte's Russia (Britannica) ----------
export const STATE = { y0: 1800, y1: 1905 };
export const stateYear = c => STATE.y0 + (STATE.y1 - STATE.y0) * arc(frac(c / RUN), 0.04, 0.82, 0.9);
export const EGYPT = { from: 1805, to: 1848, balta: 1838, british: 1882 };   // Muhammad Ali's rule; the Anglo-Ottoman treaty of Balta Liman; British occupation
export const MEIJI = { y: 1868, iwakura: [1871, 1873], rail: 1872, tomioka: 1872, conscription: 1873, constitution: 1889, yawata: 1901 };
export const WITTE = { from: 1892, to: 1903, transsib: 1891, through: 1904, gold: 1897 };
export const TRANSSIB = [[37.6, 55.75], [49.1, 55.8], [61.4, 55.2], [73.4, 55.0], [82.9, 55.0], [92.9, 56.0], [104.3, 52.3], [113.5, 52.0], [121, 48.5], [126.6, 45.8], [131.9, 43.1]];
export const STATE_PINS = [
  { name: "Cairo: các nhà máy của Muhammad Ali", y: 1818, lon: 31.24, lat: 30.05, pal: 'red' },
  { name: "Đường sắt Tokyo–Yokohama", y: MEIJI.rail, lon: 139.7, lat: 35.68, pal: 'red' },
  { name: "Nhà máy tơ Tomioka", y: MEIJI.tomioka, lon: 138.89, lat: 36.25, pal: 'red' },
  { name: "Xưởng thép Yawata", y: MEIJI.yawata, lon: 130.8, lat: 33.87, pal: 'red' },
  { name: "Vladivostok", y: WITTE.transsib, lon: 131.9, lat: 43.1, pal: 'dark' },
];
// how hard the state is pushing industry, 0..1, by year: Egypt's rises under Muhammad Ali and fades once the 1838 treaty
// and the 1841 settlement broke his monopolies and army; Japan's from 1868; Russia's with Witte
export const egyptPush = y => smooth(EGYPT.from, 1820, y) * (1 - 0.65 * smooth(EGYPT.balta, EGYPT.to + 2, y));
export const japanPush = y => smooth(MEIJI.y, 1890, y);
export const russiaPush = y => 0.3 * smooth(1861, 1880, y) + 0.7 * smooth(WITTE.transsib, WITTE.to, y);
export const transsibU = y => smooth(WITTE.transsib, WITTE.through, y);

// ---------- 5.7 capital: shareholders, the exchange, the company ----------
export const CAP = { per: 7.5 };   // s per round of money: four a run
export const FINANCE = { smith: 1776, lse: 1801, nyse: 1792, limited: 1855, jointStock: 1856, ukGold: 1821, deGold: 1873, usGold: 1900, hsbc: 1865, lever: 1885, unilever: 1929, bonMarche: 1852 };

// ---------- 5.8 workers and the law: the legal week of young people (13–18) in British textile mills (Factory Acts) ----------
export const HOURS = [[1833, 69], [1847, 58], [1874, 56.5]];
export const HOURS_RANGE = [1825, 1900];
export const hoursAt = y => { let h = null; for (const [a, v] of HOURS) if (y >= a) h = v; return h; };
export const LAB = { y0: 1825, y1: 1900 };
export const labYear = c => LAB.y0 + (LAB.y1 - LAB.y0) * arc(frac(c / RUN), 0.04, 0.82, 0.9);
// the strike's phases within a run: at work, walking out, out on strike, walking back
export const STRIKE = { out0: 0.25, out1: 0.4, back0: 0.75, back1: 0.92 };
export const strikeOut = c => { const u = frac(c / RUN); return smooth(STRIKE.out0, STRIKE.out1, u) * (1 - smooth(STRIKE.back0, STRIKE.back1, u)); };
export const LABOR = { luddites: [1811, 1816], charter: 1838, manifesto: 1848, kapital: 1867, first: 1864, second: 1889, tuc: 1868, owen: 1800, harmony: 1825, bismarck: [1883, 1889], tanzimat: [1839, 1876], ottoConst: 1876, selfStr: [1861, 1895], jiangnan: 1865, hundredDays: 1898, boxers: [1899, 1901] };

// ---------- 5.9 the industrial city: Manchester (census; Manchester township, then the city), thousands ----------
export const MANCH = [[1801, 75], [1851, 303], [1901, 544]];
export const LONDON = [[1801, 1.1], [1851, 2.7], [1901, 6.5]];   // millions, the Greater London area (census)
export const CITY = { y0: 1801, y1: 1901, perHouse: 10, villas: 1830 };   // a red house per 10,000 people; villas from 1830
export const cityYear = c => CITY.y0 + (CITY.y1 - CITY.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
export const manchAt = y => lerpTable(MANCH.map(r => r[0]), MANCH.map(r => r[1]), y);
// average age at death in Manchester, 1840s, by class (Edwin Chadwick, Report on the Sanitary Condition of the
// Labouring Population, 1842; infants included, so low)
export const CHADWICK = [["giới chuyên môn và tầng lớp quý tộc nhỏ", 38], ["thợ buôn bán nhỏ và gia đình họ", 20], ["thợ máy, lao động chân tay và gia đình họ", 17]];
export const URBAN = { half: 1851 };   // the census year in which about half of Britain's people lived in towns

// ---------- 5.10 the period on one strip ----------
export const TIME = { from: 1750, to: 1900 };
export const timeYear = c => TIME.from + (TIME.to - TIME.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const SPANS = [
  { a: 1789, b: 1799, name: "Cách mạng Pháp", kind: 'rev' }, { a: 1810, b: 1826, name: "các cuộc chiến tranh giành độc lập ở châu Mỹ Latinh", kind: 'rev' },
  { a: 1839, b: 1876, name: "Tanzimat", kind: 'ref' }, { a: 1861, b: 1895, name: "Phong trào Tự cường của Trung Quốc", kind: 'ref' },
];
