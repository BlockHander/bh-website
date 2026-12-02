// Renaissance and exploration, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s unless said). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1648 };
export const EXAM = '10–15%';

// ---------- the cover and 1.5: Europe year by year on the europe map ----------
// pow: mon the new monarchies (red: Spain, France, England, Portugal); div the divided lands (blue: the Holy Roman
// Empire's many states and the Italian states); ott the Ottoman Empire (dark). Each region spreads from its seed between
// d0 and d1. Regions are modern countries cut by [lon, lat] boxes: a schematic of rule, not a survey. The first rule
// that holds a tile owns it, so the small regions come before the country that contains them.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const FR = (f) => t => t.country === 'France' && f(t), ES = f => t => t.country === 'Spain' && f(t), UK = f => t => t.country === 'United Kingdom' && f(t);
export const RULE = [
  // Spain: Castile and Aragon joined by the marriage of Isabella and Ferdinand (1469; Ferdinand king of Aragon 1479)
  { pow: 'mon', name: "Granada", d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: "Navarra", d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: "Vương quốc Aragón", d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: "Castile", d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: "Corse (Genova)", d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: "Savoie", d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: "Alsace", d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: "Franche-Comté", d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: "Lorraine", d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: "Bourgogne", d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: "Provence", d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: "Bretagne", d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: "Gascogne", d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: "Scotland", d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: "Anh và Wales", d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: "Đế quốc La Mã Thần thánh", d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ["Đức", "Áo", "Séc", "Thụy Sĩ", "Hà Lan", "Bỉ", "Slovenia"].includes(t.country) },
  { pow: 'div', name: "Các quốc gia Ý", d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: "Rumelia và Anatolia thuộc Ottoman", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["Thổ Nhĩ Kỳ", "Bulgaria", "Macedonia"].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: "Bosnia", d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: "Krym", d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: "Syria", d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ["Syria", "Lebanon", "Jordan"].includes(t.country) },
  { pow: 'ott', name: "Algiers", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: "Tunis", d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: "một vương quốc mới", div: "những vùng đất bị chia rẽ", ott: "Đế quốc Ottoman" };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: "người Ottoman chiếm Constantinople; Chiến tranh Trăm năm kết thúc" },
  { y: 1455, text: "Kinh Thánh Gutenberg được in ở Mainz (khoảng 1455)" },
  { y: 1469, text: "Isabella của Castilla kết hôn với Ferdinand của Aragón" },
  { y: 1477, text: "Louis XI của Pháp chiếm Bourgogne" },
  { y: 1485, text: "Henry VII lập nên triều đại Tudor" },
  { y: 1492, text: "Granada thất thủ; Columbus ra khơi cho Castilla" },
  { y: 1494, text: "Pháp xâm lược Ý; Hiệp ước Tordesillas" },
  { y: 1498, text: "da Gama đến Ấn Độ bằng đường biển" },
  { y: 1513, text: "Machiavelli viết Quân vương" },
  { y: 1517, text: "Luther dán Chín mươi lăm luận đề" },
  { y: 1526, text: "người Ottoman thắng ở Mohács" },
  { y: 1534, text: "Đạo luật Tối thượng: Henry VIII đứng đầu Giáo hội Anh" },
  { y: 1555, text: "Hòa ước Augsburg" },
  { y: 1571, text: "người Ottoman chiếm Síp; Lepanto" },
  { y: 1588, text: "Hạm đội Armada Tây Ban Nha thất bại" },
  { y: 1598, text: "Sắc lệnh Nantes" },
  { y: 1603, text: "James VI của Scotland trở thành James I của Anh" },
  { y: 1609, text: "Ngân hàng Amsterdam được thành lập" },
  { y: 1618, text: "Chiến tranh Ba mươi năm bắt đầu" },
  { y: 1648, text: "Hòa ước Westphalia" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: "Firenze", y: 1450, lon: 11.25, lat: 43.77, what: "ngân hàng Medici và Phục hưng" },
  { key: 'mainz', name: "Mainz", y: 1455, lon: 8.27, lat: 50.0, what: "Máy in của Gutenberg (khoảng 1455)" },
  { key: 'venice', name: "Venice", y: 1494, lon: 12.34, lat: 45.44, what: "Nhà in Aldine (từ khoảng 1494)" },
  { key: 'lisbon', name: "Lisbon", y: 1497, lon: -9.14, lat: 38.72, what: "da Gama ra khơi đến Ấn Độ, 1497" },
  { key: 'seville', name: "Seville", y: 1503, lon: -5.98, lat: 37.39, what: "Casa de Contratación, 1503" },
  { key: 'rome', name: "Roma", y: 1506, lon: 12.48, lat: 41.9, what: "Thánh đường Thánh Phêrô mới được khởi công, 1506" },
  { key: 'antwerp', name: "Antwerpen", y: 1531, lon: 4.4, lat: 51.22, what: "sở giao dịch mới của nó, 1531" },
  { key: 'london', name: "London", y: 1600, lon: -0.13, lat: 51.5, what: "Công ti Đông Ấn, 1600" },
  { key: 'amsterdam', name: "Amsterdam", y: 1609, lon: 4.9, lat: 52.37, what: "Ngân hàng Amsterdam, 1609" },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: "Tòa án Dị giáo Tây Ban Nha", y: 1478, lon: -5.98, lat: 37.39, text: "được lập bằng sắc chỉ của Giáo hoàng theo yêu cầu của Ferdinand và Isabella, 1478; phiên tòa đầu tiên họp ở Sevilla, 1480" },
  { key: 'granada', name: "Granada thất thủ", y: 1492, lon: -3.6, lat: 37.18, text: "vương quốc Hồi giáo cuối cùng ở Tây Ban Nha sụp đổ; người Do Thái từ chối rửa tội bị trục xuất cùng năm" },
  { key: 'bologna', name: "Hiệp ước Bologna", y: 1516, lon: 11.34, lat: 44.49, text: "Giáo hoàng Leo X cho Francis I chỉ định các giám mục và tu viện trưởng của Pháp" },
  { key: 'prince', name: "Quân vương", y: 1513, lon: 11.25, lat: 43.77, text: "Machiavelli, mất chức ở Firenze, viết cuốn sổ tay về quyền lực (in năm 1532)" },
  { key: 'supremacy', name: "Đạo luật Tối thượng", y: 1534, lon: -0.13, lat: 51.5, text: "Nghị viện đưa Henry VIII lên làm người đứng đầu tối cao của Giáo hội Anh" },
  { key: 'augsburg', name: "Hòa ước Augsburg", y: 1555, lon: 10.9, lat: 48.37, text: "mỗi hầu tước Đức chọn Luther hay Công giáo cho vùng đất của mình" },
  { key: 'bodin', name: "Sáu quyển của Bodin", y: 1576, lon: 2.35, lat: 48.85, text: "Jean Bodin định nghĩa chủ quyền: quyền lực tuyệt đối và vĩnh viễn của một cộng đồng chính trị" },
  { key: 'nantes', name: "Sắc lệnh Nantes", y: 1598, lon: -1.55, lat: 47.22, text: "Henry IV cho người Huguenot tự do thờ phượng ở những nơi được quy định" },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: "Petrarca", text: "nhà thơ và học giả săn tìm các văn bản Latin thất lạc" },
  { key: 'schism', a: 1378, b: 1417, name: "Đại Ly khai", text: "hai, rồi ba giáo hoàng đối địch; chấm dứt tại Công đồng Konstanz" },
  { key: 'dome', a: 1420, b: 1436, name: "Mái vòm của Brunelleschi", text: "mái vòm của nhà thờ chính tòa Firenze" },
  { key: 'bible', a: 1454, b: 1455, name: "Kinh Thánh Gutenberg", text: "cuốn sách lớn đầu tiên in bằng chữ kim loại rời ở châu Âu" },
  { key: 'david', a: 1501, b: 1504, name: "David của Michelangelo", text: "được tạc cho nước cộng hòa Firenze" },
  { key: 'sistine', a: 1508, b: 1512, name: "Trần nhà nguyện Sistina", text: "do Michelangelo vẽ cho Giáo hoàng Julius II" },
  { key: 'utopia', a: 1516, b: 1516, name: "Utopia; Tân Ước tiếng Hy Lạp", text: "Utopia của Thomas More và Tân Ước tiếng Hy Lạp của Erasmus" },
  { key: 'luther', a: 1517, b: 1521, name: "Luther", text: "Chín mươi lăm luận đề, 1517; bị rút phép thông công 1521" },
  { key: 'trent', a: 1545, b: 1563, name: "Công đồng Trent", text: "Giáo hội Công giáo đáp lại phái Tin Lành" },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: "Chiến tranh Trăm năm", text: "Anh và Pháp" },
  { key: 'plague', a: 1347, b: 1351, name: "Cái Chết Đen", text: "có lẽ một phần ba dân số châu Âu chết (các ước tính khác nhau)" },
  { key: 'const', a: 1453, b: 1453, name: "Constantinople thất thủ", text: "người Ottoman chấm dứt Đế quốc Byzantine" },
  { key: 'columbus', a: 1492, b: 1493, name: "Columbus", text: "chuyến đi đầu tiên vượt Đại Tây Dương, cho Castilla" },
  { key: 'italian', a: 1494, b: 1559, name: "Các cuộc Chiến tranh Ý", text: "Pháp và Tây Ban Nha giao chiến vì Ý" },
  { key: 'mexico', a: 1519, b: 1521, name: "Cuộc chinh phục Mexico", text: "Cortés cùng các đồng minh bản địa chiếm Tenochtitlan" },
  { key: 'augsburg', a: 1555, b: 1555, name: "Hòa ước Augsburg", text: "các hầu tước Đức chọn tôn giáo cho vùng đất của mình" },
  { key: 'dutch', a: 1568, b: 1648, name: "Cuộc nổi dậy của Hà Lan", text: "miền bắc Hà Lan tách khỏi Tây Ban Nha" },
  { key: 'thirty', a: 1618, b: 1648, name: "Chiến tranh Ba mươi năm", text: "chấm dứt bởi Hòa ước Westphalia" },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: "có lẽ một phần ba", constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: "Petrarca", life: '1304–1374', work: "thu thập và sao chép các bức thư của Cicero; được gọi là cha đẻ của chủ nghĩa nhân văn" },
  { name: "Leonardo Bruni", life: "khoảng 1370–1444", work: "chưởng ấn Firenze; Lịch sử dân tộc Firenze; chủ nghĩa nhân văn công dân" },
  { name: "Leon Battista Alberti", life: '1404–1472', work: "Về hội họa (1435): các quy tắc của phép phối cảnh" },
  { name: "Lorenzo Valla", life: "khoảng 1407–1457", work: "chứng minh Sắc chỉ Hiến tặng Constantine là giả mạo (1440)" },
  { name: "Marsilio Ficino", life: '1433–1499', work: "dịch Plato sang tiếng Latin cho nhà Medici" },
  { name: "Pico della Mirandola", life: '1463–1494', work: "Diễn từ về phẩm giá con người (1486)" },
  { name: "Baldassare Castiglione", life: '1478–1529', work: "Quyển sách về người cận thần (1528)" },
];
export const ARTISTS = [
  { name: "Filippo Brunelleschi", life: '1377–1446', work: "mái vòm của nhà thờ chính tòa Firenze; trình bày phép phối cảnh tuyến tính (khoảng 1415–1420)" },
  { name: "Donatello", life: "khoảng 1386–1466", work: "một tượng David bằng đồng, bức tượng khỏa thân đứng tự do đầu tiên kể từ thời cổ đại" },
  { name: "Masaccio", life: '1401–1428', work: "Chúa Ba Ngôi (khoảng 1427), vẽ theo phối cảnh chặt chẽ" },
  { name: "Leonardo da Vinci", life: '1452–1519', work: "Bữa Tiệc Ly (khoảng 1495–1498)" },
  { name: "Michelangelo", life: '1475–1564', work: "David (1501–1504); trần nhà nguyện Sistina (1508–1512)" },
  { name: "Raffaello", life: '1483–1520', work: "Trường học Athens (1509–1511), cho Giáo hoàng Julius II" },
  { name: "Andrea Palladio", life: '1508–1580', work: "các biệt thự theo mẫu La Mã; Bốn quyển sách về kiến trúc (1570)" },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: "Firenze", side: 'it', lon: 11.25, lat: 43.77, who: "nơi nó bắt đầu" },
  { key: 'n-venice', name: "Venice", side: 'it', lon: 12.34, lat: 45.44, who: "các nhà in, họa sĩ, Nhà in Aldine" },
  { key: 'n-rome', name: "Roma", side: 'it', lon: 12.48, lat: 41.9, who: "các giáo hoàng thời Phục hưng" },
  { key: 'n-bruges', name: "Brugge", side: 'no', lon: 3.22, lat: 51.21, who: "Jan van Eyck (mất 1441): hội họa sơn dầu, chi tiết quan sát tỉ mỉ" },
  { key: 'n-nuremberg', name: "Nürnberg", side: 'no', lon: 11.08, lat: 49.45, who: "Albrecht Dürer (1471–1528): tranh khắc và tranh khắc gỗ" },
  { key: 'n-rotterdam', name: "Rotterdam", side: 'no', lon: 4.48, lat: 51.92, who: "Erasmus (khoảng 1466–1536) sinh ra ở đây" },
  { key: 'n-basel', name: "Basel", side: 'no', lon: 7.59, lat: 47.56, who: "Tân Ước tiếng Hy Lạp của Erasmus, do Froben in, 1516" },
  { key: 'n-london', name: "London", side: 'no', lon: -0.13, lat: 51.5, who: "Thomas More, Utopia (1516)" },
  { key: 'n-antwerp', name: "Antwerpen", side: 'no', lon: 4.4, lat: 51.22, who: "Pieter Bruegel Cha (khoảng 1525–1569): đời sống nông dân" },
  { key: 'n-alcala', name: "Alcalá", side: 'no', lon: -3.36, lat: 40.48, who: "Đại học của Hồng y Cisneros; Kinh Thánh Đa ngữ Complutense (in 1514–1517)" },
  { key: 'n-bordeaux', name: "Bordeaux", side: 'no', lon: -0.58, lat: 44.84, who: "Montaigne, Tiểu luận (1580)" },
  { key: 'n-amsterdam', name: "Amsterdam", side: 'no', lon: 4.9, lat: 52.37, who: "Rembrandt (1606–1669): người bình thường trong ánh sáng và bóng tối" },
];
export const TRAVELS = [
  { key: 'durer', who: "Dürer", text: "Từ Nürnberg đến Venezia, 1494–1495 (và lần nữa 1505–1507)", pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: "Erasmus", text: "Ý, 1506–1509 (cùng nhà in Aldus ở Venezia, 1508), rồi đến London, 1509", pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: "Các nhà in người Đức", text: "từ vùng Rhein đến Subiaco, gần Roma, 1465: nhà in đầu tiên ở Ý", pal: 'blue', u: [0.6, 0.86],
    pts: [[8.27, 50.0], [8.6, 47.4], [9.6, 45.5], [11.2, 43.8], [13.1, 41.92]] },
];
export const travelU = (c, i) => { const [a, b] = TRAVELS[i].u; return smooth(a, b, frac(c / RUN)); };
export const travelWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const travelNow = c => { const u = frac(c / RUN); let k = 0; TRAVELS.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return TRAVELS[k]; };
export const ERASMUS = { folly: 1511, greekNT: 1516 };

// ---------- 1.4 printing: a hand press, one impression per cycle ----------
// phases of a cycle (fractions): ink the type, lay the sheet, run the bed in, pull the bar, run out, lift the sheet
export const PRESS = { cycle: 10, run: 40 };
export const pressU = c => frac(c / PRESS.cycle);
export const pressPhase = u => u < 0.18 ? "bôi mực lên chữ" : u < 0.32 ? "đặt tờ giấy" : u < 0.42 ? "đẩy bàn vào" : u < 0.62 ? "kéo cần gạt" : u < 0.74 ? "đẩy bàn ra" : "nhấc tờ đã in";
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: "Mainz", y: '1450s', who: "Johannes Gutenberg" }, { town: "Subiaco", y: '1465', who: "Sweynheym và Pannartz, đến từ Đức" },
  { town: "Roma", y: '1467', who: "cũng hai người cộng sự ấy" }, { town: "Venice", y: '1469', who: "Johann thành Speyer" },
  { town: "Paris", y: '1470', who: "một nhà in ở Sorbonne" }, { town: "Kraków", y: '1473', who: '' },
  { town: "Westminster", y: '1476', who: "William Caxton, nhà in đầu tiên của nước Anh" }, { town: "Lisbon", y: '1489', who: '' },
];
export const PRINT = { bible: "khoảng 1455", towns: "khoảng 240 đến 270", copies: "hơn 20 triệu", impressions: "1,500 đến 3,600", caxtonChaucer: "khoảng 1476" };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: "la bàn từ", from: "Trung Quốc (được dùng trên biển từ khoảng 1100)", use: "một hướng đi trong mọi thời tiết" },
  { key: 'rudder', name: "bánh lái đuôi tàu", from: "Trung Quốc trước tiên; Bắc Âu đến khoảng 1200", use: "lái một thân tàu lớn từ đuôi tàu" },
  { key: 'lateen', name: "cách bố trí buồm tam giác", from: "Ấn Độ Dương và Địa Trung Hải", use: "những cánh buồm tam giác đi được sát hướng gió hơn" },
  { key: 'astrolabe', name: "astrolabe và góc phần tư", from: "thiên văn học Hy Lạp, rồi Hồi giáo", use: "độ cao của Mặt Trời hoặc sao Bắc Cực: vĩ độ" },
  { key: 'portolan', name: "hải đồ portolan", from: "các thợ vẽ bản đồ vùng Địa Trung Hải, từ cuối những năm 1200", use: "bờ biển, bến cảng và các hướng la bàn" },
  { key: 'guns', name: "súng và thuốc súng", from: "thuốc súng từ Trung Quốc; đại bác đúc ở châu Âu", use: "hỏa lực trên biển và chống lại các pháo đài" },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: "Bartolomeu Dias", pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: "vòng qua Mũi Hảo Vọng",
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "Christopher Columbus", pow: "Castile", side: 'ib', years: '1492–1493', y: 1492, what: "đến vùng Caribe, khi đi về phía tây hướng tới châu Á",
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "John Cabot", pow: "Anh", side: 'at', years: '1497', y: 1497, what: "đến Newfoundland hoặc Cape Breton",
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "Vasco da Gama", pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: "đi vòng quanh châu Phi đến Calicut, Ấn Độ",
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: "Pedro Álvares Cabral", pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: "đi đến Ấn Độ, nhưng cập bến Brazil",
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: "Ferdinand Magellan và Juan Sebastián Elcano", pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: "chuyến đi đầu tiên vòng quanh thế giới",
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: "Jacques Cartier", pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: "ngược dòng sông St. Lawrence",
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: "Henry Hudson", pow: "Công ty Đông Ấn Hà Lan", side: 'at', years: '1609', y: 1609, what: "tìm một lối đi sang châu Á; ngược sông Hudson",
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: "Hispaniola và Cuba", d0: 1493, d1: 1514, seed: [-70, 19], where: t => ["Cuba", "Haiti", "Cộng hòa Dominica", "Jamaica", "Puerto Rico"].includes(t.country) },
  { side: 'ib', name: "Tân Tây Ban Nha", d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ["Guatemala", "El Salvador", "Honduras", "Nicaragua", "Costa Rica", "Panama"].includes(t.country) },
  { side: 'ib', name: "Peru", d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ["Peru", "Ecuador", "Bolivia", "Colombia", "Venezuela"].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: "Río de la Plata", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: "Philippines", d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: "Florida", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: "Tân Pháp", d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: "Virginia", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: "New England", d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: "Tân Hà Lan", d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: "Java thuộc Hà Lan", d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: "Elmina", y: 1482, lon: -1.35, lat: 5.1 }, { name: "Luanda", y: 1576, lon: 13.2, lat: -8.8 }, { name: "Mozambique", y: 1507, lon: 40.7, lat: -15.0 },
  { name: "Goa", y: 1510, lon: 73.8, lat: 15.5 }, { name: "Malacca", y: 1511, lon: 102.25, lat: 2.2 }, { name: "Hormuz", y: 1515, lon: 56.3, lat: 27.1 },
  { name: "Macau", y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: "Công ty Đông Ấn Anh", y: 1600 }, { name: "Công ty Đông Ấn Hà Lan (VOC)", y: 1602 }, { name: "Công ti Tây Ấn Hà Lan", y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: "cà chua", to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: "khoai tây", to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "ngựa", to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: "lợn", to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: "ngô (bắp)", to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: "bệnh đậu mùa", to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: "gà tây", to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: "Lisbon", sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: "Seville", sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: "Antwerpen", sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: "Amsterdam", sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: "London", sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: "Bristol", sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: "Venice", sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: "Genoa", sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: "có lẽ 90 phần trăm", within: "khoảng một thế kỉ", mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: "Tây Trung Phi (Luanda)", to: "Brazil (Salvador)", period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: "Vịnh Benin", to: "Brazil (Pernambuco)", period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: "Bờ Biển Vàng (Elmina)", to: "châu Mỹ thuộc Tây Ban Nha (Cartagena)", period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: "Senegambia", to: "vùng Caribe (Hispaniola)", period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: "bờ biển mía của Brazil", d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: "Vùng Caribe thuộc Tây Ban Nha", d0: 1510, seed: [-70, 19], where: t => ["Cuba", "Haiti", "Cộng hòa Dominica", "Jamaica", "Puerto Rico"].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ["ngũ cốc mùa đông (lúa mì hoặc lúa mạch đen)", "cây trồng mùa xuân (đại mạch, yến mạch, đậu Hà Lan, đậu tằm)", 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: "kế toán kép", when: "các thương nhân Ý; do Luca Pacioli in, 1494" },
  { name: "Ngân hàng Medici", when: "1397–1494, có chi nhánh từ London đến Roma" },
  { name: "Công ti Fugger", when: "Augsburg; Jakob Fugger (1459–1525) cho nhà Habsburg vay" },
  { name: "Sở giao dịch Antwerpen", when: "tòa nhà giao dịch mới của nó, 1531" },
  { name: "Công ty Đông Ấn Anh", when: "được cấp phép 1600" },
  { name: "Công ty Đông Ấn Hà Lan", when: "được cấp phép 1602; cổ phiếu của nó được giao dịch ở Amsterdam" },
  { name: "Ngân hàng Amsterdam", when: "thành lập 1609" },
];
export const ECON = { priceRise: "khoảng sáu lần", priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: "khoảng giữa độ tuổi hai mươi" };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: "các văn bản cổ điển được khôi phục", sub: "cuộc săn tìm của Petrarca; các học giả Hy Lạp sau 1453" },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: "các thành bang giàu có, đối địch nhau", sub: "những người bảo trợ: nhà Medici, các giáo hoàng" },
  { key: 'press', col: 0, row: 2, chain: 'red', name: "máy in", sub: "Mainz, những năm 1450" },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: "các trung gian của buôn bán gia vị", sub: "Venezia và các thương nhân Hồi giáo hưởng lợi nhuận" },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: "các vương quốc mới cạnh tranh", sub: "vàng, vinh quang, Thiên Chúa" },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: "tàu thuyền và dụng cụ", sub: "caravel, la bàn, astrolabe, súng" },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: "Phục hưng", sub: "chủ nghĩa nhân văn; chủ nghĩa tự nhiên trong nghệ thuật" },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: "Thời đại Thám hiểm", sub: "các chuyến đi, đế quốc, thương mại" },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: "Cải cách Tin Lành", sub: "Các nhà nhân văn Kitô giáo đọc Kinh Thánh bằng tiếng Hy Lạp và phê phán Giáo hội" },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: "các tư tưởng thế tục về nhà nước", sub: "Machiavelli, Bodin" },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: "Trao đổi Colombo", sub: "cây trồng, động vật, bệnh tật" },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: "buôn bán nô lệ Đại Tây Dương", sub: "cho các đồn điền" },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: "quyền lực chuyển sang Đại Tây Dương", sub: "Antwerpen, Amsterdam, London" },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
