// Absolutism and constitutionalism, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout. Where historians' estimates differ (populations, the slave trade) the pages say "about" and name the source.
// The maps colour today's countries, so the historical states here are rules on a tile's country and position: a
// schematic of who held what, when, not a survey of the old borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const span = (y0, y1) => c => y0 + (y1 - y0) * arc(frac(c / RUN));
const latest = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };
// a box in degrees: lon0, lon1, lat0, lat1
const bx = (t, a, b, c, d) => t.lon >= a && t.lon <= b && t.lat >= c && t.lat <= d;
const is = (t, ...cs) => cs.includes(t.country);

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the cover: Europe's governments, 1610 → 1720. kind: abs an absolute monarchy (red), con a constitutional
// state or republic run by an assembly (blue), noble a monarchy the nobles' assembly ruled (dark) ----------
const BRANDENBURG = t => is(t, 'Germany', 'Poland') && bx(t, 11.2, 15.9, 51.6, 53.4);
const DUCAL = t => is(t, 'Poland', 'Russia', "立陶宛") && bx(t, 19.5, 22.9, 53.4, 55.4);   // Ducal (East) Prussia
const CLEVES = t => t.country === 'Germany' && bx(t, 6.0, 8.0, 51.1, 51.9);
const POMERANIA = t => t.country === 'Poland' && bx(t, 14.9, 17.8, 53.4, 54.85);   // Farther Pomerania, Brandenburg's from 1648
const STETTIN = t => is(t, 'Germany', 'Poland') && bx(t, 13.3, 14.95, 53.2, 54.0);    // Swedish until 1720
const SILESIA = t => t.country === 'Poland' && bx(t, 14.8, 18.9, 49.9, 51.85);
const SMOLENSK = t => t.country === 'Russia' && bx(t, 30.7, 34.6, 53.2, 55.9);
const INGRIA = t => t.country === 'Russia' && t.lon >= 23 && t.lon < 33.5 && t.lat > 58.7;   // Swedish 1617–1721
const TRANSCARPATHIA = t => t.country === 'Ukraine' && t.lon < 24.5 && t.lat < 48.6;   // Hungarian, not Polish
const PRUSSIA0 = t => BRANDENBURG(t) || DUCAL(t) || CLEVES(t);
const MUSCOVY = t => (t.country === 'Russia' && t.lon >= 23 && !SMOLENSK(t) && !INGRIA(t)) || (t.country === 'Ukraine' && t.lon >= 35.5 && t.lat >= 48);
const POLAND0 = t => (t.country === 'Poland' && t.lon >= 15 && !PRUSSIA0(t) && !POMERANIA(t) && !STETTIN(t) && !SILESIA(t)) || is(t, "立陶宛", 'Belarus')
  || (t.country === 'Ukraine' && t.lat >= 47.9 && t.lon < 35.5 && !TRANSCARPATHIA(t)) || (t.country === 'Latvia' && (t.lat < 56.85 || t.lon > 26.2)) || SMOLENSK(t);
export const REGIMES = [
  { key: 'spain', kind: 'abs', y: 1610, name: 'Spain', text: "西班牙的哈布斯堡国王腓力三世和腓力四世", where: t => t.country === 'Spain' },
  { key: 'habsburg', kind: 'abs', y: 1620, name: "奥地利哈布斯堡王朝", text: "白山战役：哈布斯堡击溃波希米亚等级会议", where: t => is(t, "奥地利", "捷克", "斯洛文尼亚", "斯洛伐克") || SILESIA(t) },
  { key: 'dutch', kind: 'con', y: 1648, name: "荷兰共和国", text: "西班牙承认荷兰共和国（《明斯特和约》）", where: t => t.country === 'Netherlands' },
  { key: 'poland', kind: 'noble', y: 1652, name: "波兰-立陶宛", text: "首次自由否决权：一名贵族议员解散了议会（Sejm）", where: POLAND0 },
  { key: 'prussia', kind: 'abs', y: 1653, name: "勃兰登堡-普鲁士", text: "大选侯从其等级会议手中争得了为常备军征税的权力", where: PRUSSIA0 },
  { key: 'denmark', kind: 'abs', y: 1660, name: "丹麦-挪威", text: "腓特烈三世成为世袭的专制国王（《王权法》，1665年）", where: t => is(t, "丹麦", "挪威") },
  { key: 'france', kind: 'abs', y: 1661, name: 'France', text: "路易十四开始亲政", where: t => t.country === 'France' },
  { key: 'sweden', kind: 'abs', y: 1680, to: 1719, name: "瑞典", text: "议会（Riksdag）接受卡尔十一世的专制统治", where: t => is(t, "瑞典", 'Finland') },
  { key: 'russia', kind: 'abs', y: 1689, name: 'Russia', text: "彼得一世掌权", where: MUSCOVY },
  { key: 'england', kind: 'con', y: 1689, name: "英格兰（1707年起为大不列颠）", text: "《权利法案》：王权置于议会之下", where: t => t.country === 'United Kingdom' },
];
export const SWEDEN_LIBERTY = 1719;   // the Age of Liberty: the Riksdag rules Sweden after Charles XII's death (1718)
export const GOV = { y0: 1610, y1: 1720 };
export const govYear = span(GOV.y0, GOV.y1);
export const regimeAt = y => latest(REGIMES, y);
// 3.1: challenges to the crowns, each pin rising in its year. kind: elite nobles and estates against a monarch (red),
// region a minority or regional identity against the dominant one (blue), treaty (dark)
export const CHALLENGES = [
  { key: 'prague', y: 1618, kind: 'region', name: "布拉格", lon: 14.42, lat: 50.09, text: "布拉格抛出窗外事件：波希米亚的新教等级会议反抗哈布斯堡" },
  { key: 'rochelle', y: 1628, kind: 'elite', name: "拉罗谢尔", lon: -1.15, lat: 46.16, text: "黎塞留攻占胡格诺派的据点" },
  { key: 'edinburgh', y: 1638, kind: 'region', name: "爱丁堡", lon: -3.19, lat: 55.95, text: "苏格兰《国民盟约》反抗查理一世的教会政策" },
  { key: 'barcelona', y: 1640, kind: 'elite', name: "巴塞罗那", lon: 2.17, lat: 41.39, text: "加泰罗尼亚人反抗腓力四世的叛乱（1640–1652年）" },
  { key: 'lisbon', y: 1640, kind: 'region', name: "里斯本", lon: -9.14, lat: 38.72, text: "葡萄牙脱离西班牙王室" },
  { key: 'dublin', y: 1641, kind: 'region', name: "都柏林", lon: -6.26, lat: 53.35, text: "爱尔兰天主教徒起义" },
  { key: 'paris', y: 1648, kind: 'elite', name: "巴黎", lon: 2.35, lat: 48.86, text: "投石党运动：法官和贵族起来反抗摄政（1648–1653年）" },
  { key: 'munster', y: 1648, kind: 'treaty', name: "明斯特", lon: 7.63, lat: 51.96, text: "《威斯特伐利亚和约》；荷兰独立获得承认" },
  { key: 'warsaw', y: 1652, kind: 'elite', name: "华沙", lon: 21.01, lat: 52.23, text: "波兰议会（Sejm）首次出现自由否决权" },
  { key: 'rennes', y: 1675, kind: 'region', name: "布列塔尼", lon: -2.8, lat: 48.1, text: "布列塔尼因反对路易十四课税而发生的“印花纸”叛乱" },
  { key: 'hungary', y: 1703, kind: 'elite', name: "匈牙利", lon: 21.0, lat: 47.9, text: "匈牙利贵族在弗朗茨二世·拉科齐领导下起义（1703–1711年）" },
];
export const challengeAt = y => latest(CHALLENGES, y);
export const WESTPHALIA = { y: 1648, war: [1618, 1648] };
export const RICHELIEU = { from: 1624, to: 1642 };
export const FRONDE = [1648, 1653];
export const HUS = 1415;

// ---------- 3.2 crown and Parliament, 1603 → 1721. tilt: −1 the crown has the upper hand, +1 Parliament. A schematic
// of who held power, not a measurement ----------
export const ENG = [
  { y: 1603, tilt: -0.5, short: "詹姆斯一世", text: "苏格兰的詹姆斯六世成为英格兰的詹姆斯一世，并宣称君权神授" },
  { y: 1625, tilt: -0.5, short: "查理一世", text: "查理一世即位" },
  { y: 1628, tilt: -0.2, short: "《权利请愿书》", text: "议会的《权利请愿书》：未经议会同意不得征税，无故不得监禁" },
  { y: 1629, tilt: -0.85, short: "个人统治", text: "查理一世解散议会，不召开议会统治十一年" },
  { y: 1640, tilt: -0.2, short: "长期议会", text: "对苏格兰的战争迫使查理召开议会：长期议会" },
  { y: 1642, tilt: 0, short: "内战", text: "内战：保王党（骑士党）对议会党（圆颅党）" },
  { y: 1645, tilt: 0.4, short: "纳西比", text: "议会的新模范军在纳西比获胜" },
  { y: 1649, tilt: 0.85, short: "查理被处决", text: "查理一世受审并被斩首（1月30日）；英格兰成为共和国" },
  { y: 1653, tilt: 0.1, short: "护国政体", text: "奥利弗·克伦威尔以护国公身份统治，由军队支持" },
  { y: 1660, tilt: -0.3, short: "复辟", text: "复辟：查理二世回国为王" },
  { y: 1679, tilt: -0.1, short: "《人身保护法》", text: "《人身保护法》：未经法庭审理不得监禁" },
  { y: 1685, tilt: -0.6, short: "詹姆斯二世", text: "天主教徒詹姆斯二世即位并建立常备军" },
  { y: 1688, tilt: 0.3, short: "光荣革命", text: "光荣革命：詹姆斯二世出逃；威廉三世和玛丽二世受邀执政" },
  { y: 1689, tilt: 0.7, short: "《权利法案》", text: "《权利法案》：未经议会同意，不得征税、中止法律或在和平时期维持军队" },
  { y: 1701, tilt: 0.8, short: "《王位继承法》", text: "《王位继承法》：议会确定由新教徒继承王位" },
  { y: 1707, tilt: 0.8, short: "联邦", text: "《联合法案》使英格兰和苏格兰合并为大不列颠" },
  { y: 1721, tilt: 0.9, short: "沃波尔", text: "罗伯特·沃波尔领导政府：第一位首相" },
];
export const CROWN = { y0: 1603, y1: 1721, gone: [1649, 1660], cromwell: [1653, 1658], personal: [1629, 1640], war: [1642, 1651] };
export const crownYear = span(CROWN.y0, CROWN.y1);
export const engAt = y => latest(ENG, y);
export const tiltAt = y => { let v = ENG[0].tilt; for (let i = 1; i < ENG.length; i++) v += (ENG[i].tilt - ENG[i - 1].tilt) * smooth(ENG[i].y - 0.5, ENG[i].y + 1, y); return v; };
export const STUART = { leviathan: 1651, twoTreatises: 1689, toleration: 1689, testAct: 1673, boe: 1694 };

// ---------- 3.3 farming and the putting-out system ----------
// the Norfolk four-course rotation: each field turns to the next crop each year, so nothing lies fallow
export const ROTATION = [
  { key: 'wheat', name: 'wheat', role: "做面包的谷物，拿到市场上出售" },
  { key: 'turnips', name: 'turnips', role: "冬季饲料：让牲畜熬过冬天的饲料，以及它们的粪肥" },
  { key: 'barley', name: 'barley', role: "酿麦酒的谷物和饲料" },
  { key: 'clover', name: 'clover', role: "放牧和干草；其根瘤能把氮固定在土壤中" },
];
export const FARMYEAR = RUN / ROTATION.length;   // one farming year a quarter-run: the four-year cycle closes on the run
export const farmYear = c => Math.floor(frac(c / RUN) * ROTATION.length);
export const cropOf = (field, c) => ROTATION[(field + farmYear(c)) % ROTATION.length];
export const growth = c => { const u = frac(c / FARMYEAR); return smooth(0.03, 0.4, u) * (1 - smooth(0.92, 0.99, u)); };
// England's population, millions (Wrigley, Davies, Oeppen and Schofield, English Population History, 1997; 1801 the census year)
export const ENGLAND_POP = [[1701, 5.21], [1751, 5.92], [1801, 8.67]];
export const AGRI = { tull: 1701, townshend: 1730, bakewell: 1760, potatoPrussia: 1756 };
export const FINANCE = { wisselbank: 1609, voc: 1602, boe: 1694, lloyds: 1688, bubbles: 1720 };
// the merchant's round: two a run, three cottages, then the market
export const PUT = { per: RUN / 2, cottages: 3 };
export const putU = c => frac(c / PUT.per);

// ---------- 3.4 the Atlantic economy: the triangle trade ----------
// people embarked from Africa in the transatlantic slave trade, and landed alive in the Americas (SlaveVoyages,
// Trans-Atlantic Slave Trade Database estimates, 1501–1866)
export const SLAVE_CENTURY = [['1501–1600', 277506], ['1601–1700', 1875631], ['1701–1800', 6494619], ['1801–1866', 3873580]];
export const EMBARKED = 12521336, LANDED = 10702656;
export const SLAVE_FLAG = [["葡萄牙和巴西", 5848266], ["英国", 3259441], ['France', 1381404], ["西班牙和乌拉圭", 1061524], ["荷兰", 554336], ["美国", 305326], ["丹麦和波罗的海", 111040]];
export const LEGS = [
  { key: 'out', name: "从欧洲到非洲", cargo: "布匹、枪炮、铁、白兰地", pal: 'dark', pts: [[-3, 53.4], [-6, 48], [-12, 40], [-17, 28], [-18.5, 20], [-18, 14], [-14, 8], [-8, 4], [-1.2, 4.4], [2.1, 5.9]] },
  { key: 'middle', name: "中间航道", cargo: "被奴役的非洲人", pal: 'red', pts: [[2.1, 5.9], [-5, 3], [-20, 5], [-40, 10], [-55, 13.5], [-65, 16.5], [-76.8, 17.6]] },
  { key: 'home', name: "从美洲到欧洲", cargo: "糖、烟草、咖啡、朗姆酒、棉花", pal: 'blue', pts: [[-76.8, 17.6], [-79.5, 23.5], [-78, 30], [-72, 36], [-55, 42], [-35, 47], [-15, 51], [-6, 51.8], [-3, 53.4]] },
];
export const BRAZIL_LEG = { key: 'south', name: "罗安达至巴伊亚", cargo: "被奴役的非洲人", pts: [[13.2, -8.8], [5, -10], [-15, -13], [-30, -14], [-38.5, -13]] };
export const legAt = u => LEGS[Math.min(Math.floor(u * 3), 2)];
export const PLANTATIONS = t => is(t, "古巴", "海地", "多米尼加", "牙买加", "波多黎各", "圭亚那", "苏里南") || (t.country === 'Brazil' && t.lat > -25 && t.lon > -50) || (t.country === 'USA' && ['VA', 'MD', 'NC', 'SC', 'GA'].includes(t.state));
export const POWERS = ['United Kingdom', 'France', 'Spain', "葡萄牙", 'Netherlands'];
export const MERC = { navigation: 1651, colbert: [1665, 1683], eic: 1600, voc: 1602, frEic: 1664, asiento: 1713, coffeeLondon: 1652, calico: 1700 };

// ---------- 3.5 the Dutch Golden Age, 1595 → 1700 ----------
export const DUTCH = { utrecht: 1579, abjuration: 1581, voc: 1602, wic: 1621, wisselbank: 1609, truce: [1609, 1621], munster: 1648, rampjaar: 1672, mareLiberum: 1609, nightWatch: 1642, tulips: 1637, ethics: 1677, newAmsterdam: [1625, 1664], angloDutch: [[1652, 1654], [1665, 1667], [1672, 1674]], houtman: 1595 };
export const POSTS = [
  { key: 'ambon', y: 1605, name: "安汶", lon: 128.18, lat: -3.7, text: "荷兰东印度公司从葡萄牙人手中夺取的第一座堡垒：丁香" },
  { key: 'batavia', y: 1619, name: "巴达维亚", lon: 106.83, lat: -6.13, text: "扬·彼得斯佐恩·科恩建立荷兰东印度公司的亚洲总部" },
  { key: 'zeelandia', y: 1624, name: "热兰遮城", lon: 120.16, lat: 23.0, text: "荷兰在台湾的据点（1662年丧失）" },
  { key: 'dejima', y: 1641, name: "出岛", lon: 129.87, lat: 32.74, text: "唯一获准与日本贸易的欧洲人" },
  { key: 'malacca', y: 1641, name: "马六甲", lon: 102.25, lat: 2.19, text: "从葡萄牙人手中夺取：通往中国的海峡" },
  { key: 'cape', y: 1652, name: "开普敦", lon: 18.42, lat: -33.92, text: "扬·范里贝克为补给船队而建的据点" },
  { key: 'colombo', y: 1656, name: "科伦坡", lon: 79.86, lat: 6.93, text: "从葡萄牙人手中夺取：锡兰的肉桂" },
];
export const NL_ROUTES = [
  { key: 'baltic', y: 1595, name: "波罗的海贸易", short: "来自但泽的谷物和木材", pal: 'blue', pts: [[4.9, 52.4], [5.5, 53.6], [8.2, 56.5], [10.6, 57.9], [12.0, 56.6], [12.7, 55.6], [14.5, 55.0], [18.65, 54.4]] },
  { key: 'cape', y: 1595, name: "从阿姆斯特丹到好望角", short: "出航至好望角", pal: 'red', pts: [[4.9, 52.4], [3, 51.6], [-1, 50.2], [-6, 48.5], [-12, 40], [-17, 28], [-19.5, 18], [-19, 8], [-12, 0], [0, -15], [10, -28], [18.4, -34]] },
  { key: 'east', y: 1611, name: "布劳威尔航线通往巴达维亚", short: "借西风向东航行", pal: 'red', pts: [[18.4, -34], [35, -35.3], [60, -35.5], [85, -35], [104, -28], [108, -15], [106.8, -6.1]] },
  { key: 'japan', y: 1641, name: "从巴达维亚到出岛", short: "前往日本", pal: 'red', pts: [[106.8, -6.1], [108, 2], [112, 9], [117, 17], [123, 25], [129.87, 32.74]] },
  { key: 'ceylon', y: 1656, name: "从巴达维亚到马六甲和锡兰", short: "前往锡兰", pal: 'red', pts: [[106.8, -6.1], [104, 1], [102.3, 2.2], [97, 5.5], [88, 6], [79.9, 6.9]] },
];
export const NL = { y0: 1595, y1: 1700 };
export const nlYear = span(NL.y0, NL.y1);
export const routeU = (r, y) => smooth(r.y - 1, r.y + 1.5, y);
export const nlAt = y => latest([...POSTS, { y: DUTCH.voc, name: "阿姆斯特丹", text: "荷兰东印度公司（VOC）获得特许状" }, { y: DUTCH.munster, name: "明斯特", text: "西班牙承认荷兰共和国" }].sort((a, b) => a.y - b.y), y);

// ---------- 3.6 Louis XIV's wars and the balance of power, 1648 → 1715 ----------
// France's gains, each French tile in its box taken in the treaty's year; the rest of today's France came later
export const GAINS = [
  { key: 'roussillon', y: 1659, name: "鲁西永", treaty: "《比利牛斯和约》", box: [1.6, 3.3, 42.2, 42.95] },
  { key: 'artois', y: 1659, name: "阿图瓦", treaty: "《比利牛斯和约》", box: [1.5, 2.3, 50.2, 50.9] },
  { key: 'flanders', y: 1668, name: "里尔和法属佛兰德", treaty: "《亚琛和约》", box: [2.3, 4.4, 50.2, 51.2] },
  { key: 'hainaut', y: 1678, name: "康布雷和瓦朗谢讷", treaty: "《奈梅亨和约》", box: [2.45, 4.4, 49.85, 50.2] },
  { key: 'comte', y: 1678, name: "弗朗什-孔泰", treaty: "《奈梅亨和约》", box: [5.2, 7.1, 46.25, 48.0] },
];
export const LATER = [   // French only after Louis XIV
  { name: "洛林", y: 1766, box: [5.0, 7.0, 48.1, 49.6] }, { name: "科西嘉", y: 1768, box: [8.3, 9.8, 41.2, 43.2] },
  { name: "萨伏依", y: 1860, box: [5.8, 7.8, 45.05, 46.45] }, { name: "尼斯", y: 1860, box: [6.85, 7.8, 43.6, 44.4] },
];
const inBox = (t, b) => bx(t, ...b);
export const gainOf = t => t.country === 'France' ? GAINS.find(g => inBox(t, g.box)) || null : null;
export const laterOf = t => t.country === 'France' ? LATER.find(g => inBox(t, g.box)) || null : null;
// the wars, and who stood against France (blue) and with it (dark)
export const WARS = [
  { key: 'devolution', a: 1667, b: 1668, name: "遗产继承战争", treaty: "亚琛，1668年", foes: ['Spain', "比利时"], allies: [] },
  { key: 'dutchwar', a: 1672, b: 1678, name: "荷兰战争", treaty: "奈梅亨，1678年", foes: ['Netherlands', 'Spain', "比利时", "奥地利", "捷克"], allies: [] },
  { key: 'nineyears', a: 1688, b: 1697, name: "九年战争", treaty: "赖斯韦克，1697年", foes: ['Netherlands', 'United Kingdom', 'Spain', "比利时", "奥地利", "捷克"], allies: [] },
  { key: 'succession', a: 1701, b: 1714, name: "西班牙王位继承战争", treaty: "乌得勒支，1713年，以及拉施塔特，1714年", foes: ['Netherlands', 'United Kingdom', "奥地利", "捷克", "葡萄牙"], allies: ['Spain'] },
];
export const STRASBOURG = { y: 1681, lon: 7.75, lat: 48.58 };
export const VIENNA = { y: 1683, day: "9月12日", lon: 16.37, lat: 48.21, karlowitz: 1699 };
export const UTRECHT = { y: 1713, rastatt: 1714 };
export const LOUIS = { born: 1638, king: 1643, personal: 1661, court: 1682, nantes: 1685, died: 1715, colbert: [1665, 1683] };
export const BAL = { y0: 1648, y1: 1715 };
export const balYear = span(BAL.y0, BAL.y1);
export const warAt = y => WARS.find(w => y >= w.a && y < w.b + 1) || null;
export const warOn = (w, y) => smooth(w.a, w.a + 0.6, y) * (1 - smooth(w.b + 0.4, w.b + 1, y));
const BAL_EVENTS = [...GAINS.map(g => ({ y: g.y, text: `${g.treaty}：${g.name}归法国` })), { y: STRASBOURG.y, text: "法国夺取斯特拉斯堡" },
  { y: VIENNA.y, text: "奥斯曼人在维也纳被击败" }, { y: 1697, text: "《赖斯韦克和约》：法国保有斯特拉斯堡" }, { y: UTRECHT.y, text: "《乌得勒支和约》：腓力五世保有西班牙，但西班牙绝不与法国合并" }].sort((a, b) => a.y - b.y);
export const balAt = y => latest(BAL_EVENTS, y);
export const MILITARY = { gustavus: [1611, 1632], breitenfeld: 1631, vauban: [1633, 1707] };

// ---------- 3.7 Versailles: the king's court, his intendants and his army ----------
export const VERSAILLES = { court: 1682, mirrors: 357, hall: [1678, 1684] };
export const HUGUENOTS = 200000;   // who left France after 1685: estimates run from about 150,000 to over 200,000
export const PETER = { born: 1672, tsar: 1682, sole: 1696, embassy: [1697, 1698], beards: 1698, stPete: 1703, poltava: 1709, capital: 1712, senate: 1711, synod: 1721, nystad: 1721, emperor: 1721, ranks: 1722, ranksN: 14, academy: 1724, died: 1725 };
export const CATHERINE = { from: 1762, to: 1796, pugachev: [1773, 1775], charter: 1785 };
export const HOHENZOLLERN = { elector: [1640, 1688], recess: 1653, kingdom: 1701, soldier: [1713, 1740], fred2: [1740, 1786], army1740: 80000 };
export const HABSBURG = { pragmatic: 1713, theresa: [1740, 1780], aix: 1748, sevenYears: [1756, 1763], diplomatic: 1756 };
// the court's round, in fractions of a run: nobles come in, intendants ride out and taxes come back
export const COURT = { provinces: 4, nobles: 10 };

// ---------- 3.8 the east, 1640 → 1795: Prussia (red), Russia (blue) and Austria (dark) grow; Poland-Lithuania is partitioned ----------
export const EAST_BASE = t => PRUSSIA0(t) ? 'prussia' : MUSCOVY(t) ? 'russia' : (is(t, "奥地利", "捷克", "斯洛文尼亚", "斯洛伐克") || SILESIA(t)) ? 'austria' : POLAND0(t) ? 'poland' : null;
// each step hands the tiles it holds to `to`; a partition (from: 'poland') takes only what Poland still holds
export const STEPS = [
  { y: 1648, to: 'prussia', text: "《威斯特伐利亚和约》：远波美拉尼亚归勃兰登堡", where: POMERANIA },
  { y: 1667, to: 'russia', text: "《安德鲁索沃停战协定》：斯摩棱斯克、基辅和第聂伯河以东的乌克兰归俄国", where: t => SMOLENSK(t) || (t.country === 'Ukraine' && t.lon >= 30.4 && t.lon < 35.5 && t.lat >= 48) },
  { y: 1699, to: 'austria', text: "《卡尔洛维茨和约》：奥斯曼人放弃匈牙利和特兰西瓦尼亚", where: t => is(t, "匈牙利", "克罗地亚") || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26.5) },
  { y: 1720, to: 'prussia', text: "《斯德哥尔摩条约》：什切青和瑞典波美拉尼亚南部归普鲁士", where: STETTIN },
  { y: 1721, to: 'russia', text: "《尼斯塔德和约》：爱沙尼亚、利沃尼亚、因格里亚和卡累利阿一部分归俄国", where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lat >= 56.85 && t.lon <= 26.2) || INGRIA(t) || (t.country === 'Finland' && t.lon > 27.3 && t.lat < 61.8) },
  { y: 1742, to: 'prussia', text: "《柏林条约》：腓特烈二世保有西里西亚", where: SILESIA },
  { y: 1772, to: 'prussia', from: 'poland', text: "第一次瓜分：西普鲁士归普鲁士", where: t => bx(t, 15.0, 19.7, 52.75, 54.95) },
  { y: 1772, to: 'russia', from: 'poland', text: "第一次瓜分：白俄罗斯东部和拉特加莱归俄国", where: t => (t.country === 'Belarus' && t.lon >= 28) || (t.country === 'Latvia' && t.lon > 26.2) },
  { y: 1772, to: 'austria', from: 'poland', text: "第一次瓜分：加利西亚归奥地利", where: t => (t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 50.45)) || (t.country === 'Ukraine' && bx(t, 22.0, 26.3, 48.3, 50.6)) },
  { y: 1783, to: 'russia', text: "俄国夺取黑海沿岸和克里米亚（1774–1792年）", where: t => t.country === 'Ukraine' && t.lat < 47.9 },
  { y: 1793, to: 'prussia', from: 'poland', text: "第二次瓜分：但泽、托伦和大波兰归普鲁士", where: t => t.country === 'Poland' && bx(t, 15.0, 20.1, 50.8, 52.75) },
  { y: 1793, to: 'russia', from: 'poland', text: "第二次瓜分：白俄罗斯中部和第聂伯河右岸乌克兰归俄国", where: t => (t.country === 'Belarus' && t.lon >= 25.6) || (t.country === 'Ukraine' && t.lon >= 26.2) },
  { y: 1795, to: 'prussia', from: 'poland', text: "第三次瓜分：华沙归普鲁士", where: t => t.country === 'Poland' && bx(t, 19.7, 23.9, 52.3, 54.5) },
  { y: 1795, to: 'austria', from: 'poland', text: "第三次瓜分：克拉科夫和卢布林归奥地利", where: t => t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 52.3) },
  { y: 1795, to: 'russia', from: 'poland', text: "第三次瓜分：立陶宛、库尔兰及其余地区归俄国；波兰灭亡", where: () => true },
];
// a tile's owners through time: [[year, owner], …], the first from the base
export function history(t) {
  const h = [[-Infinity, EAST_BASE(t)]];
  for (const s of STEPS) { const now = h[h.length - 1][1]; if (s.where(t) && (!s.from || now === s.from) && now !== s.to) h.push([s.y, s.to]); }
  return h;
}
export const POWERS3 = { prussia: { name: "普鲁士", pal: 'red' }, russia: { name: 'Russia', pal: 'blue' }, austria: { name: "奥地利", pal: 'dark' }, poland: { name: "波兰-立陶宛", pal: 'paper' } };
export const PARTITIONS = [1772, 1793, 1795];
export const EAST = { y0: 1640, y1: 1795 };
export const eastYear = span(EAST.y0, EAST.y1);
const EAST_EVENTS = [{ y: 1640, text: "腓特烈·威廉，即大选侯，统治勃兰登堡-普鲁士" }, { y: PETER.tsar, text: "彼得一世成为沙皇" },
  { y: HOHENZOLLERN.kingdom, text: "腓特烈一世在普鲁士加冕为王" }, { y: PETER.stPete, text: "彼得创建圣彼得堡" }, { y: PETER.poltava, text: "彼得在波尔塔瓦击败瑞典的卡尔十二世" },
  { y: 1740, text: "腓特烈二世入侵西里西亚；玛丽亚·特蕾西亚的王位继承战争" }, { y: CATHERINE.from, text: "叶卡捷琳娜二世（大帝）成为女皇" },
  ...STEPS.filter((s, i) => STEPS.findIndex(q => q.y === s.y) === i).map(s => ({ y: s.y, text: s.y === 1772 ? "第一次瓜分波兰" : s.y === 1793 ? "第二次瓜分波兰" : s.y === 1795 ? "第三次瓜分：波兰从地图上消失" : s.text }))].sort((a, b) => a.y - b.y);
export const eastAt = y => latest(EAST_EVENTS, y);
export const EAST_PINS = [
  { key: 'stpete', y: PETER.stPete, name: "圣彼得堡", lon: 30.32, lat: 59.94, pal: 'blue' },
  { key: 'poltava', y: PETER.poltava, name: "波尔塔瓦", lon: 34.55, lat: 49.59, pal: 'blue' },
  { key: 'konigsberg', y: HOHENZOLLERN.kingdom, name: "柯尼斯堡", lon: 20.51, lat: 54.71, pal: 'red' },
];
