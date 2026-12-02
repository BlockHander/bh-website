// Age of Reformation, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard textbook
// chronology. The Thirty Years' War's toll: Britannica ("The Thirty Years' War and the Peace of Westphalia": a fall of
// 15–20 percent, from about 20 million to 16 or 17 million). Witch trials: Brian Levack, The Witch-Hunt in Early Modern
// Europe, 3rd ed. (2006): about 90,000 prosecutions and 45,000 executions, about three-quarters of the accused women.
// Luther in print: Mark U. Edwards Jr., Printing, Propaganda, and Martin Luther (1994). The territories are schematic:
// the official faith of each ruler, by modern country and a few lines of latitude and longitude, each spreading from a
// seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1648, examShare: '10–15%' };
export const TOPICS = [
  ['2.1', "Bối cảnh của những thách thức và diễn biến thế kỉ 16 và 17"], ['2.2', "Luther và Cải cách Tin Lành"],
  ['2.3', "Cải cách Tin Lành tiếp diễn"], ['2.4', "Các cuộc chiến tranh tôn giáo"], ['2.5', "Cải cách Công giáo"],
  ['2.6', "Xã hội và chính trị thế kỉ 16"], ['2.7', "Nghệ thuật thế kỉ 16: Mannerism và nghệ thuật Baroque"],
  ['2.8', "Quan hệ nhân quả trong Thời đại Cải cách Tôn giáo và các cuộc chiến tranh tôn giáo"],
];

// ---------- the dates the pages quote ----------
export const LUTHER = { born: 1483, theses: 1517, leipzig: 1519, treatises: 1520, bull: 1520, excommunicated: 1521, worms: 1521, testament: 1522, bible: 1534, married: 1525, died: 1546 };
export const GERMANY = { peasants: [1524, 1525], twelveArticles: 1525, confession: 1530, schmalkaldic: 1531, war: [1546, 1547], muhlberg: 1547, augsburg: 1555 };
export const SWISS = { zurich: 1523, kappel: 1531, marburg: 1529, institutes: 1536, geneva: 1541, ordinances: 1541, servetus: 1553, calvinDied: 1564, grebel: 1525, schleitheim: 1527, munster: [1534, 1535] };
export const ENGLAND = { supremacy: 1534, dissolution: [1536, 1541], prayerBook: 1549, mary: [1553, 1558], settlement: 1559, articles: 1563, scotland: 1560, tyndale: 1526, kingJames: 1611 };
export const FRANCE = { placards: 1534, vassy: 1562, wars: [1562, 1598], bartholomew: 1572, henrys: [1585, 1589], henry4: 1589, converts: 1593, nantes: 1598, henry4Died: 1610 };
export const HABSBURG = { charlesEmperor: 1519, charlesAbdicates: 1556, spain: 1516, pavia: 1525, mohacs: 1526, sackRome: 1527, vienna: 1529, cateau: 1559, lepanto: 1571, armada: 1588, portugal: [1580, 1640] };
export const DUTCH = { revolt: 1568, brill: 1572, utrecht: 1579, abjuration: 1581, truce: [1609, 1621], recognized: 1648 };
export const POLAND = { warsaw: 1573 };
export const THIRTY = { prague: 1618, whiteMountain: 1620, danish: [1625, 1629], restitution: 1629, gustavus: 1630, breitenfeld: 1631, lutzen: 1632, nordlingen: 1634, praguePeace: 1635, france: 1635, rocroi: 1643, westphalia: 1648 };
export const CATHOLIC = { consilium: 1537, ursulines: 1535, jesuits: 1540, inquisition: 1542, index: 1559, tridentineIndex: 1564, teresa: 1562, xavier: 1542, japan: 1549, gesu: 1584 };
export const SOCIETY = { pizan: 1405, malleus: 1486, carolina: 1532, poorLaw: 1601, bruegel: 1559 };
export const ART = [
  { key: 'parmigianino', who: "Parmigianino", what: "Madonna cổ dài", when: "khoảng 1535–1540", style: 'Mannerist' },
  { key: 'greco', who: "El Greco", what: "Lễ an táng bá tước Orgaz", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "Caravaggio", what: "Ơn gọi của thánh Matthêu", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "Artemisia Gentileschi", what: "Judith chém Holofernes", when: "khoảng 1620", style: 'Baroque' },
  { key: 'rubens', who: "Peter Paul Rubens", what: "chu trình tranh Marie de’ Medici", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "Gian Lorenzo Bernini", what: "tán lọng của Đền thờ Thánh Phêrô", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "Gian Lorenzo Bernini", what: "Cơn xuất thần của thánh Teresa", when: '1647–1652', style: 'Baroque' },
];
export const art = k => ART.find(a => a.key === k);

// ---------- the war's toll in the Holy Roman Empire (Britannica), and the witch trials (Levack) ----------
export const TOLL = { before: 20, after: [16, 17], pct: [15, 20] };   // million people; percent
export const WITCH = { peak: [1580, 1650], tried: 90000, executed: 45000, women: 0.75, oldExecuted: 60000 };
export const PRINT = { rivals: 17, span: [1518, 1525] };   // Edwards: Luther's German works outnumbered those of the next 17 publicists combined

// ---------- the map tiles ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
const sparse = t => (t.r + 2 * t.c) % 3 === 0;   // every third tile: a mixed land (nobles, towns, pockets), drawn scattered
const westGer = t => t.lon < 8.6 && t.lat < 52.6;   // the Rhineland prince-bishops: Cologne, Trier, Mainz, Münster
const transyl = t => t.country === 'Romania' && t.lat >= 45.6 && t.lon < 25.8;
const crimea = t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5;
const palat = t => t.country === 'Germany' && IN(t, 7.5, 8.95, 49, 50.1);
const franche = t => t.country === 'France' && IN(t, 5.2, 7.2, 46.2, 47.9);
const milan = t => t.country === 'Italy' && IN(t, 8.5, 10.4, 44.7, 46.6);
const naples = t => t.country === 'Italy' && ((t.lat < 41.9 && t.lon > 13.3) || (t.lat < 41.2 && t.lon > 12.5) || t.lat < 38.4 || (t.lon < 10 && t.lat < 41.4));   // with Sicily and Sardinia
const royalHungary = t => ["Slovakia", "Croatia"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "Tin Lành", title: "Các giáo hội Tin Lành", sub: "được thiết lập từng vùng một từ 1517" },
  cath: { name: "Công giáo", title: "Giáo hội Công giáo", sub: "toàn bộ Kitô giáo phương Tây năm 1500" },
  orth: { name: "Chính thống giáo", title: "Chính thống giáo", sub: "Đại công quốc Moskva, và các tín hữu Kitô dưới quyền Ottoman" },
  islam: { name: "Hồi giáo", title: "Các vùng đất Ottoman và Hồi giáo", sub: "đế quốc của quốc vương và Bắc Phi" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "Sachsen và miền bắc nước Đức", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "Công quốc Phổ", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "Zürich, Bern, Basel và Genève", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "Livonia (Riga, Tallinn)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("Estonia", "Latvia") },
  { creed: 'prot', name: "Thụy Điển và Phần Lan", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("Thụy Điển", "Phần Lan") },
  { creed: 'prot', name: "Württemberg và Pfalz", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "Anh và Wales", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "Đan Mạch và Na Uy", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("Đan Mạch", "Na Uy") },
  { creed: 'prot', name: "Scotland", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "Cộng hòa Hà Lan", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Hà Lan") },
  { creed: 'prot', name: "Bohemia", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "Quý tộc Áo", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "Pháp của người Huguenot", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "Quý tộc Ba Lan và Litva", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "Litva"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "Transylvania và đông Hungary", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "Kitô giáo phương Tây", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "Bồ Đào Nha", 'France', 'Italy', 'Belgium', "Hà Lan", "Ireland", 'Germany', 'Austria', 'Switzerland', 'Czechia', "Slovakia", 'Poland', "Litva", "Latvia", "Estonia", 'United Kingdom', "Đan Mạch", "Na Uy", "Thụy Điển", "Phần Lan", "Croatia", "Slovenia", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "Các vùng Chính thống giáo", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "Belarus", 'Ukraine', 'Moldova', 'Romania', "Bulgaria", "Serbia", "Macedonia", 'Greece', "Montenegro", "Georgia", "Armenia", "Síp", "Bắc Síp"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "Các vùng Hồi giáo", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "Albania", "Bosnia và Herz.", "Kosovo", "Morocco", 'Algeria', "Tunisia", "Syria", "Lebanon", "Jordan", "Iraq", 'Iran', "Azerbaijan", "Kazakhstan"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "Roma", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "Wittenberg", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "Zürich", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "Geneva", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "Trent", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "Augsburg", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "Münster", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "Habsburg", title: "Các đất đai Habsburg", sub: "Phần thừa kế của Charles V, hoàng đế 1519–1556" },
  fra: { name: 'France', title: "Vương quốc Pháp", sub: "các vua nhà Valois, đối thủ của nhà Habsburg" },
  ott: { name: "Ottoman", title: "Đế quốc Ottoman", sub: "Süleyman I, quốc vương 1520–1566" },
};
export const RULE = [
  { pow: 'hab', name: "Áo (các đất đai cha truyền của nhà Habsburg)", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "Slovenia") },
  { pow: 'hab', name: "Hạ Lục địa thuộc Burgundy", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("Hà Lan", 'Belgium') },
  { pow: 'hab', name: "Franche-Comté", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "Tây Ban Nha, Napoli, Sicilia và Sardegna", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "Bohemia và Hungary thuộc hoàng gia", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "Milan", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "Bretagne", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "Anatolia, Thracia, Hy Lạp và Bulgaria", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "Bulgaria", "Macedonia"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "Serbia, Bosna và Albania", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("Serbia", "Kosovo", "Bosnia và Herz.", "Albania", "Montenegro") },
  { pow: 'ott', name: "Crimea (một hãn quốc chư hầu)", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "Wallachia và Moldavia (chư hầu)", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "đông Anatolia và Syria", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "Syria", "Lebanon", "Jordan"].includes(t.country) },
  { pow: 'ott', name: "Algiers", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "Rhodes", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "trung Hungary", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "Iraq", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("Iraq") },
  { pow: 'ott', name: "Transylvania (một chư hầu)", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "Worms", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "Luther trước mặt hoàng đế" },
  { key: 'pavia', name: "Pavia", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "quân của Charles V bắt giữ François I" },
  { key: 'mohacs', name: "Mohács", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "Süleyman tiêu diệt quân đội Hungary" },
  { key: 'rome', name: "Roma", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "quân lính không được trả lương của Charles V cướp phá thành phố" },
  { key: 'vienna', name: "Vienna", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "cuộc bao vây của Ottoman thất bại" },
];
export const ctxEvent = y => { let e = null; for (const v of CTX_SITES) if (v.y <= y + 1e-6) e = v; return e; };
export const ruledNow = (pow, y) => RULE.filter(r => r.pow === pow && r.d0 > CTX.from && r.d0 <= y).map(r => r.name);

// ---------- 2.2 Luther: the indulgence, the theses, the press ----------
export const PRESS = { run: 24, coins: 3, sheets: 6 };   // three coins drop each run; the press pulls a sheet every 4 s
export const coinU = (c, k) => frac(PRESS.coins * c / PRESS.run + k / PRESS.coins);
export const pullU = c => frac(PRESS.sheets * c / PRESS.run);
export const sheetU = (c, k) => frac(c / PRESS.run + k / PRESS.sheets);
// the year shown: 1517 → 1525 over the run, the pamphlets multiplying
export const pressYear = c => LUTHER.theses + (PRINT.span[1] - LUTHER.theses) * arc(frac(c / PRESS.run), 0.04, 0.85, 0.92);
export const DOCTRINE = [
  { key: 'faith', name: "Được cứu rỗi chỉ nhờ đức tin", old: "đức tin và việc lành, cùng các bí tích" },
  { key: 'scripture', name: "Chỉ dựa vào Kinh Thánh", old: "Kinh Thánh và truyền thống của Giáo hội, do giáo hoàng và các công đồng giải thích" },
  { key: 'priesthood', name: "Chức tư tế của mọi tín hữu", old: "các linh mục được tách riêng ra, làm trung gian ban ân sủng" },
  { key: 'sacraments', name: "Hai bí tích: rửa tội và rước lễ", old: "bảy bí tích" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "Luther", title: "Các giáo hội Luther", sub: "Đức, Scandinavia, vùng Baltic" },
  ref: { name: "Cải cách", title: "Các giáo hội Cải cách (Calvin)", sub: "từ Zürich và Genève lan ra ngoài" },
  ang: { name: "Anh giáo", title: "Giáo hội Anh", sub: "quân vương là người đứng đầu tối cao của nó" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "Sachsen và miền bắc nước Đức", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "Công quốc Phổ", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "Livonia", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("Estonia", "Latvia") },
  { br: 'lut', name: "Thụy Điển và Phần Lan", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("Thụy Điển", "Phần Lan") },
  { br: 'lut', name: "Württemberg", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "Đan Mạch và Na Uy", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("Đan Mạch", "Na Uy") },
  { br: 'ref', name: "Zürich, Bern, Basel và Genève", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "Transylvania và đông Hungary", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "Quý tộc Ba Lan và Litva", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "Litva"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "người Huguenot ở Pháp", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "Scotland", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "Pfalz", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "Cộng hòa Hà Lan", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Hà Lan") },
  { br: 'ang', name: "Anh và Wales", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "Wittenberg", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "Zürich", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "những lễ rửa tội người lớn đầu tiên", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "Schleitheim", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "Münster", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "Geneva", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "Edinburgh", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "Warszawa", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "Habsburg", title: "Các đất đai Habsburg", sub: "các nhánh Tây Ban Nha và Áo, những người bảo vệ sự thống nhất Công giáo" },
  dut: { name: "Hà Lan", title: "Cộng hòa Hà Lan", sub: "nổi dậy chống Philip II từ 1568, độc lập năm 1648" },
  ott: { name: "Ottoman", title: "Đế quốc Ottoman", sub: "chiến tranh với nhà Habsburg trên bộ và trên biển" },
};
export const WAR_RULE = [
  { side: 'hab', name: "Tây Ban Nha, Napoli, Sicilia, Sardegna và Milano", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "Hạ Lục địa thuộc Tây Ban Nha và Franche-Comté", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "miền bắc Hạ Lục địa", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("Hà Lan") },
  { side: 'hab', name: "Bồ Đào Nha", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("Bồ Đào Nha") },
  { side: 'hab', name: "Áo, Bohemia và Hungary thuộc hoàng gia", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "Slovenia", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "Liên tỉnh", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Hà Lan") },
  { side: 'ott', name: "các vùng đất Ottoman", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "Bulgaria", "Macedonia", "Serbia", "Kosovo", "Bosnia và Herz.", "Albania", "Montenegro", "Syria", "Lebanon", "Jordan", "Iraq"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "Síp", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("Síp", "Bắc Síp") },
  { side: 'ott', name: "Tunis", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("Tunisia") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "Vassy", lon: 4.95, lat: 48.5, win: null, war: "Các cuộc chiến tranh tôn giáo ở Pháp", note: "quân của Công tước xứ Guise giết người Huguenot đang hành lễ; các cuộc chiến tranh tôn giáo ở Pháp bắt đầu" },
  { key: 'heiligerlee', y: 1568, name: "Heiligerlee", lon: 7.0, lat: 53.15, win: 'pro', war: "Cuộc nổi dậy của Hà Lan", note: "quân nổi dậy của Louis xứ Nassau đánh bại một đạo quân Tây Ban Nha: chiến thắng đầu tiên của cuộc nổi dậy Hà Lan" },
  { key: 'lepanto', y: 1571, name: "Lepanto", lon: 21.0, lat: 38.25, win: 'cat', war: "Các cuộc chiến Habsburg–Ottoman", note: "các thuyền galley của Liên minh Thần thánh, do Tây Ban Nha và Venezia dẫn đầu, tiêu diệt hạm đội Ottoman" },
  { key: 'bartholomew', y: 1572, name: "Ngày Thánh Bartholomew", lon: 2.35, lat: 48.86, win: null, war: "Các cuộc chiến tranh tôn giáo ở Pháp", note: "đám đông Công giáo, do triều đình xúi giục, tàn sát người Huguenot ở Paris rồi ở các tỉnh" },
  { key: 'armada', y: 1588, name: "Hạm đội Armada", lon: 1.6, lat: 50.9, win: 'pro', war: "Chiến tranh Anh–Tây Ban Nha", note: "hạm đội của Philip II không đưa được một đạo quân sang Anh và bị đắm trên đường về vòng quanh Scotland và Ireland" },
  { key: 'nantes', y: 1598, name: "Nantes", lon: -1.55, lat: 47.22, win: null, war: "Các cuộc chiến tranh tôn giáo ở Pháp", note: "Sắc lệnh của Henri IV cho người Huguenot tự do hành lễ ở những nơi nhất định và các thành phố có công sự" },
  { key: 'prague', y: 1618, name: "Praha", lon: 14.42, lat: 50.09, win: null, war: "Chiến tranh Ba mươi năm", note: "Quý tộc Tin Lành Bohemia ném hai quan nhiếp chính của hoàng đế và thư kí của họ ra khỏi cửa sổ Lâu đài Praha: cuộc nổi dậy bắt đầu" },
  { key: 'whitemountain', y: 1620, name: "Núi Trắng", lon: 14.32, lat: 50.08, win: 'cat', war: "Chiến tranh Ba mươi năm", note: "quân đội của hoàng đế và Liên đoàn Công giáo nghiền nát quân nổi dậy Bohemia; Bohemia lại bị Công giáo hóa" },
  { key: 'lutter', y: 1626, name: "Lutter", lon: 10.27, lat: 51.98, win: 'cat', war: "Chiến tranh Ba mươi năm", note: "quân Liên đoàn Công giáo của Tilly đánh bại Christian IV của Đan Mạch" },
  { key: 'breitenfeld', y: 1631, name: "Breitenfeld", lon: 12.37, lat: 51.4, win: 'pro', war: "Chiến tranh Ba mươi năm", note: "Gustav II Adolf của Thụy Điển, được nước Pháp Công giáo trả tiền một phần, đánh tan Tilly" },
  { key: 'lutzen', y: 1632, name: "Lützen", lon: 12.14, lat: 51.24, win: 'pro', war: "Chiến tranh Ba mươi năm", note: "quân Thụy Điển đánh bại Wallenstein, nhưng Gustav II Adolf tử trận" },
  { key: 'nordlingen', y: 1634, name: "Nördlingen", lon: 10.49, lat: 48.85, win: 'cat', war: "Chiến tranh Ba mươi năm", note: "quân đội Tây Ban Nha và của hoàng đế tiêu diệt quân Thụy Điển; Pháp công khai tham chiến năm 1635" },
  { key: 'rocroi', y: 1643, name: "Rocroi", lon: 4.52, lat: 49.93, win: 'pro', war: "Chiến tranh Pháp–Tây Ban Nha", note: "nước Pháp Công giáo đánh bại bộ binh Tây Ban Nha: một cường quốc Công giáo đánh bại nhà Habsburg" },
  { key: 'westphalia', y: 1648, name: "Westphalia", lon: 7.85, lat: 52.12, win: null, war: "Chiến tranh Ba mươi năm", note: "các hiệp ước kí tại Münster và Osnabrück chấm dứt Chiến tranh Ba mươi năm và Chiến tranh Tám mươi năm" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "13 tháng 12 năm 1545", closed: "4 tháng 12 năm 1563" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "Paul III" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "Julius III" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "Pius IV" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "Kinh Thánh và truyền thống; bản Vulgate tiếng Latinh là Kinh Thánh có thẩm quyền" },
  { s: 6, y: 1547.03, name: "Sự công chính hóa: nhờ ân sủng của Thiên Chúa, được đón nhận trong đức tin và thể hiện qua việc lành" },
  { s: 7, y: 1547.17, name: "Bảy bí tích" },
  { s: 13, y: 1551.78, name: "Bí tích Thánh Thể: thuyết hóa bản thể" },
  { s: 22, y: 1562.7, name: "Thánh lễ là một hy tế" },
  { s: 23, y: 1563.54, name: "Một chủng viện ở mỗi giáo phận để đào tạo linh mục" },
  { s: 25, y: 1563.92, name: "Luyện ngục, các thánh, ảnh tượng và ân xá (việc buôn bán bị lên án là lạm dụng)" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["Châu Á (Goa 1542, Nhật Bản 1549)", "châu Mỹ", "Châu Âu Tin Lành"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "mùa đông: kéo sợi và đập lúa trong nhà" }, { a: 1.2, b: 2, name: "Lễ hội Carnival, trước Mùa Chay" }, { a: 2, b: 3.4, name: "Mùa Chay: ăn chay, không tiệc tùng" },
  { a: 3.4, b: 5.5, name: "Lễ Phục sinh và gieo hạt" }, { a: 5.5, b: 6, name: "Những đống lửa đêm lễ thánh Gioan (Giữa hè)" }, { a: 6, b: 7, name: "làm cỏ khô" },
  { a: 7, b: 9, name: "vụ thu hoạch" }, { a: 9, b: 10.5, name: "tiệc mùa gặt và ngày lễ thánh bổn mạng của giáo xứ" }, { a: 10.5, b: 12, name: "Mùa Vọng, rồi Giáng sinh" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "Đẳng cấp thứ nhất: giáo sĩ", n: 2, note: "tòa án giáo hội, thuế thập phân, miễn nhiều loại thuế" },
  { key: 'nobles', name: "Đẳng cấp thứ hai: quý tộc", n: 4, note: "đất đai, tước vị, chức vụ, miễn thuế trực thu" },
  { key: 'commons', name: "Đẳng cấp thứ ba: tất cả những người còn lại", n: 9, note: "nông dân (đại đa số), thợ thủ công, thương nhân: họ đóng thuế" },
];

// ---------- 2.7 art: Renaissance balance, Mannerist distortion, Baroque drama ----------
export const ARTS = { run: 24 };
export const stretch = c => sweep(c, 1, 1.55, ARTS.run);   // the Mannerist figure elongates and returns
export const twist = c => sweep(c, 0, 0.9, ARTS.run);       // and twists
export const rise = c => arc(frac(c / ARTS.run), 0.05, 0.6, 0.9);   // the baldachin's canopy comes down onto its columns

// ---------- 2.8 causation: causes, the Reformation, its effects ----------
export const CAUSE = { run: 24, pulses: 3 };
// col: 0 the long-term causes, 1 the break, 2 the effects, 3 the outcome. kind: 'rel' (red) religious, 'pol' (blue) political and economic
export const NODES = [
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "Những lạm dụng của Giáo hội", note: "xá tội, mua bán chức thánh, giáo sĩ vắng mặt và thế tục, các giáo hoàng thời Phục hưng" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "Chủ nghĩa nhân văn Kitô giáo", note: "Tân Ước tiếng Hy Lạp của Erasmus (1516): trở về nguồn" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "Máy in", note: "những cuốn sách mỏng rẻ tiền và Kinh Thánh bằng tiếng bản ngữ làm tư tưởng lan nhanh" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "Tham vọng của các hầu tước", note: "đất đai giáo hội, thu nhập và sự độc lập khỏi hoàng đế và giáo hoàng" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "Các đối thủ Habsburg", note: "Pháp và người Ottoman khiến Charles V không thể nghiền nát phái Luther" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "Sự đoạn tuyệt của Luther, 1517–1521", note: "các luận đề, các luận thuyết năm 1520, Quốc hội Worms" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "Các giáo hội nhà nước", note: "các hầu tước, vua và hội đồng thành phố nắm quyền kiểm soát tôn giáo" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "Phái cấp tiến và các cuộc nổi dậy", note: "phái Tái Rửa tội; Chiến tranh Nông dân, 1524–1525" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "Cải cách Công giáo", note: "Trento và Dòng Tên: sự đổi mới làm cho sự chia rẽ thành cố định" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "Các cuộc chiến tranh tôn giáo", note: "Pháp, Hà Lan, Chiến tranh Ba mươi năm" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "Westphalia, 1648", note: "các quốc gia có chủ quyền; sự chấm dứt lí tưởng về một Kitô quốc duy nhất" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
