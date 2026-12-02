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
  ['2.1', "16世纪和17世纪的挑战与发展的背景"], ['2.2', "路德与新教宗教改革"],
  ['2.3', "新教改革的继续"], ['2.4', "宗教战争"], ['2.5', "天主教改革"],
  ['2.6', "16世纪的社会与政治"], ['2.7', "16世纪的艺术：风格主义与巴洛克艺术"],
  ['2.8', "宗教改革时代和宗教战争中的因果关系"],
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
  { key: 'parmigianino', who: "帕尔米贾尼诺", what: "《长颈圣母》", when: "约 1535–1540", style: 'Mannerist' },
  { key: 'greco', who: "埃尔·格列柯", what: "《奥尔加斯伯爵的葬礼》", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "卡拉瓦乔", what: "《圣马太蒙召》", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "阿尔泰米西娅·真蒂莱斯基", what: "《朱迪斯斩杀荷罗孚尼》", when: "约 1620", style: 'Baroque' },
  { key: 'rubens', who: "彼得·保罗·鲁本斯", what: "玛丽·德·美第奇系列画", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "詹洛伦佐·贝尼尼", what: "圣彼得大教堂的青铜华盖", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "詹洛伦佐·贝尼尼", what: "《圣特蕾莎的狂喜》", when: '1647–1652', style: 'Baroque' },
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
const royalHungary = t => ["斯洛伐克", "克罗地亚"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "新教", title: "新教教会", sub: "自1517年起逐地确立" },
  cath: { name: "天主教", title: "天主教会", sub: "1500年的整个西方基督教世界" },
  orth: { name: "东正教", title: "东正教", sub: "莫斯科公国，以及奥斯曼统治下的基督徒" },
  islam: { name: "穆斯林", title: "奥斯曼和穆斯林地区", sub: "苏丹的帝国和北非" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "萨克森和德意志北部", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "普鲁士公国", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "苏黎世、伯尔尼、巴塞尔和日内瓦", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "利沃尼亚（里加、塔林）", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("爱沙尼亚", "拉脱维亚") },
  { creed: 'prot', name: "瑞典和芬兰", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("瑞典", "芬兰") },
  { creed: 'prot', name: "符腾堡和普法尔茨", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "英格兰和威尔士", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "丹麦和挪威", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("丹麦", "挪威") },
  { creed: 'prot', name: "苏格兰", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "荷兰共和国", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("荷兰") },
  { creed: 'prot', name: "波希米亚", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "奥地利贵族", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "胡格诺派的法国", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "波兰和立陶宛贵族", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "立陶宛"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "特兰西瓦尼亚和匈牙利东部", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "西方基督教世界", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "葡萄牙", 'France', 'Italy', 'Belgium', "荷兰", "爱尔兰", 'Germany', 'Austria', 'Switzerland', 'Czechia', "斯洛伐克", 'Poland', "立陶宛", "拉脱维亚", "爱沙尼亚", 'United Kingdom', "丹麦", "挪威", "瑞典", "芬兰", "克罗地亚", "斯洛文尼亚", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "东正教地区", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "白俄罗斯", 'Ukraine', 'Moldova', 'Romania', "保加利亚", "塞尔维亚", "马其顿", 'Greece', "黑山", "佐治亚", "亚美尼亚", "塞浦路斯", "北塞浦路斯"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "穆斯林地区", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "阿尔巴尼亚", "波黑", "科索沃", "摩洛哥", 'Algeria', "突尼斯", "叙利亚", "黎巴嫩", "约旦", "伊拉克", 'Iran', "阿塞拜疆", "哈萨克斯坦"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "罗马", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "维滕贝格", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "苏黎世", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "日内瓦", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "特伦托", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "奥格斯堡", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "明斯特", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "哈布斯堡", title: "哈布斯堡领地", sub: "查理五世的继承地，1519–1556年为皇帝" },
  fra: { name: 'France', title: "法兰西王国", sub: "瓦卢瓦王朝的国王，哈布斯堡的对手" },
  ott: { name: "奥斯曼", title: "奥斯曼帝国", sub: "苏莱曼一世，1520–1566年为苏丹" },
};
export const RULE = [
  { pow: 'hab', name: "奥地利（哈布斯堡世袭领地）", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "斯洛文尼亚") },
  { pow: 'hab', name: "勃艮第的尼德兰", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("荷兰", 'Belgium') },
  { pow: 'hab', name: "弗朗什-孔泰", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "西班牙、那不勒斯、西西里和撒丁", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "波希米亚和王室匈牙利", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "米兰", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "布列塔尼", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "安纳托利亚、色雷斯、希腊和保加利亚", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "保加利亚", "马其顿"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "塞尔维亚、波斯尼亚和阿尔巴尼亚", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("塞尔维亚", "科索沃", "波黑", "阿尔巴尼亚", "黑山") },
  { pow: 'ott', name: "克里米亚（附庸汗国）", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "瓦拉几亚和摩尔达维亚（附庸国）", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "安纳托利亚东部和叙利亚", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "叙利亚", "黎巴嫩", "约旦"].includes(t.country) },
  { pow: 'ott', name: "阿尔及尔", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "罗得岛", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "匈牙利中部", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "伊拉克", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("伊拉克") },
  { pow: 'ott', name: "特兰西瓦尼亚（附庸国）", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "沃尔姆斯", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "路德在皇帝面前" },
  { key: 'pavia', name: "帕维亚", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "查理五世的军队俘虏弗朗索瓦一世" },
  { key: 'mohacs', name: "莫哈奇", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "苏莱曼摧毁匈牙利军队" },
  { key: 'rome', name: "罗马", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "查理五世欠饷的士兵洗劫该城" },
  { key: 'vienna', name: "维也纳", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "奥斯曼的围攻失败" },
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
  { key: 'faith', name: "唯独因信称义", old: "信心与善功，加上圣礼" },
  { key: 'scripture', name: "唯独圣经", old: "圣经与教会传统，由教皇和公会议解释" },
  { key: 'priesthood', name: "信徒皆祭司", old: "祭司与众不同，充当恩典的中介" },
  { key: 'sacraments', name: "两种圣礼：洗礼和圣餐", old: "七项圣礼" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "路德宗", title: "路德宗教会", sub: "德意志、斯堪的纳维亚、波罗的海地区" },
  ref: { name: "改革宗", title: "改革宗（加尔文宗）教会", sub: "从苏黎世和日内瓦向外传播" },
  ang: { name: "圣公会", title: "英国国教会", sub: "君主为其最高管理者" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "萨克森和德意志北部", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "普鲁士公国", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "利沃尼亚", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("爱沙尼亚", "拉脱维亚") },
  { br: 'lut', name: "瑞典和芬兰", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("瑞典", "芬兰") },
  { br: 'lut', name: "符腾堡", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "丹麦和挪威", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("丹麦", "挪威") },
  { br: 'ref', name: "苏黎世、伯尔尼、巴塞尔和日内瓦", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "特兰西瓦尼亚和匈牙利东部", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "波兰和立陶宛贵族", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "立陶宛"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "法国的胡格诺派", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "苏格兰", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "普法尔茨", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "荷兰共和国", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("荷兰") },
  { br: 'ang', name: "英格兰和威尔士", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "维滕贝格", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "苏黎世", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "首次成人洗礼", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "施莱特海姆", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "明斯特", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "日内瓦", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "爱丁堡", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "华沙", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "哈布斯堡", title: "哈布斯堡领地", sub: "西班牙和奥地利两支，天主教统一的捍卫者" },
  dut: { name: "荷兰", title: "荷兰共和国", sub: "1568年起反抗腓力二世，1648年独立" },
  ott: { name: "奥斯曼", title: "奥斯曼帝国", sub: "在陆地和海上与哈布斯堡交战" },
};
export const WAR_RULE = [
  { side: 'hab', name: "西班牙、那不勒斯、西西里、撒丁和米兰", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "西属尼德兰和弗朗什-孔泰", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "尼德兰北部", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("荷兰") },
  { side: 'hab', name: "葡萄牙", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("葡萄牙") },
  { side: 'hab', name: "奥地利、波希米亚和王室匈牙利", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "斯洛文尼亚", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "联省共和国", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("荷兰") },
  { side: 'ott', name: "奥斯曼领土", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "保加利亚", "马其顿", "塞尔维亚", "科索沃", "波黑", "阿尔巴尼亚", "黑山", "叙利亚", "黎巴嫩", "约旦", "伊拉克"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "塞浦路斯", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("塞浦路斯", "北塞浦路斯") },
  { side: 'ott', name: "突尼斯", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("突尼斯") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "瓦西", lon: 4.95, lat: 48.5, win: null, war: "法国宗教战争", note: "吉斯公爵的人马杀害正在礼拜的胡格诺派教徒；法国宗教战争开始" },
  { key: 'heiligerlee', y: 1568, name: "海利赫莱", lon: 7.0, lat: 53.15, win: 'pro', war: "尼德兰起义", note: "拿骚的路易的叛军击败一支西班牙军队：尼德兰起义的第一场胜利" },
  { key: 'lepanto', y: 1571, name: "勒班陀", lon: 21.0, lat: 38.25, win: 'cat', war: "哈布斯堡与奥斯曼之间的战争", note: "由西班牙和威尼斯领导的神圣同盟的桨帆船，摧毁了奥斯曼舰队" },
  { key: 'bartholomew', y: 1572, name: "圣巴托洛缪日", lon: 2.35, lat: 48.86, win: null, war: "法国宗教战争", note: "天主教暴民在宫廷的煽动下，先在巴黎、后在各省屠杀胡格诺派教徒" },
  { key: 'armada', y: 1588, name: "无敌舰队", lon: 1.6, lat: 50.9, win: 'pro', war: "英西战争", note: "腓力二世的舰队未能把军队运到英格兰，返航时绕过苏格兰和爱尔兰，遭到毁坏" },
  { key: 'nantes', y: 1598, name: "南特", lon: -1.55, lat: 47.22, win: null, war: "法国宗教战争", note: "亨利四世的敕令给予胡格诺派在指定地点和设防城镇的礼拜自由" },
  { key: 'prague', y: 1618, name: "布拉格", lon: 14.42, lat: 50.09, win: null, war: "三十年战争", note: "波希米亚新教贵族把两名帝国摄政官和他们的秘书从布拉格城堡的窗户扔出去：叛乱开始" },
  { key: 'whitemountain', y: 1620, name: "白山", lon: 14.32, lat: 50.08, win: 'cat', war: "三十年战争", note: "帝国和天主教同盟的军队击溃波希米亚叛军；波希米亚重新成为天主教地区" },
  { key: 'lutter', y: 1626, name: "吕特", lon: 10.27, lat: 51.98, win: 'cat', war: "三十年战争", note: "蒂利的天主教同盟军队击败丹麦的克里斯蒂安四世" },
  { key: 'breitenfeld', y: 1631, name: "布赖滕费尔德", lon: 12.37, lat: 51.4, win: 'pro', war: "三十年战争", note: "瑞典的古斯塔夫·阿道夫，部分军费由天主教的法国提供，击溃蒂利" },
  { key: 'lutzen', y: 1632, name: "吕岑", lon: 12.14, lat: 51.24, win: 'pro', war: "三十年战争", note: "瑞典人击败华伦斯坦，但古斯塔夫·阿道夫阵亡" },
  { key: 'nordlingen', y: 1634, name: "讷德林根", lon: 10.49, lat: 48.85, win: 'cat', war: "三十年战争", note: "西班牙和帝国的军队摧毁瑞典军队；法国于1635年公开参战" },
  { key: 'rocroi', y: 1643, name: "罗克鲁瓦", lon: 4.52, lat: 49.93, win: 'pro', war: "法西战争", note: "天主教的法国击败西班牙步兵：一个天主教强国击败了哈布斯堡" },
  { key: 'westphalia', y: 1648, name: "威斯特伐利亚", lon: 7.85, lat: 52.12, win: null, war: "三十年战争", note: "在明斯特和奥斯纳布吕克签订的条约结束了三十年战争和八十年战争" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "1545年12月13日", closed: "1563年12月4日" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "保罗三世" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "尤利乌斯三世" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "庇护四世" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "圣经与传统；拉丁文《武加大译本》为权威圣经" },
  { s: 6, y: 1547.03, name: "称义：凭上帝的恩典，通过信心领受，并在善功中体现" },
  { s: 7, y: 1547.17, name: "七项圣礼" },
  { s: 13, y: 1551.78, name: "圣体圣事：全质变化说" },
  { s: 22, y: 1562.7, name: "弥撒是一种祭献" },
  { s: 23, y: 1563.54, name: "每个教区设立一所神学院培养司铎" },
  { s: 25, y: 1563.92, name: "炼狱、圣徒、圣像和赎罪券（谴责出售赎罪券的弊端）" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["亚洲（1542年果阿，1549年日本）", "美洲", "新教欧洲"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "冬季：室内纺线和脱粒" }, { a: 1.2, b: 2, name: "四旬期前的狂欢节" }, { a: 2, b: 3.4, name: "四旬期：斋戒，没有宴会" },
  { a: 3.4, b: 5.5, name: "复活节和播种" }, { a: 5.5, b: 6, name: "圣约翰节前夜（仲夏）篝火" }, { a: 6, b: 7, name: "晒干草" },
  { a: 7, b: 9, name: "收成" }, { a: 9, b: 10.5, name: "丰收宴会和教区主保圣人节" }, { a: 10.5, b: 12, name: "将临期，然后是圣诞节" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "第一等级：教士", n: 2, note: "教会法庭、什一税、免除许多税收" },
  { key: 'nobles', name: "第二等级：贵族", n: 4, note: "土地、头衔、官职、免除直接税" },
  { key: 'commons', name: "第三等级：其他所有人", n: 9, note: "农民（绝大多数）、工匠、商人：他们缴纳税收" },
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
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "教会的弊端", note: "赎罪券、买卖圣职、缺席而世俗的神职人员、文艺复兴时期的教皇" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "基督教人文主义", note: "伊拉斯谟的希腊文新约（1516年）：回到原始文本" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "印刷机", note: "廉价的小册子和白话圣经使思想迅速传播" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "诸侯的野心", note: "教会土地、收入，以及脱离皇帝和教皇而独立" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "哈布斯堡的对手", note: "法国和奥斯曼人使查理五世无法镇压路德宗" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "路德的决裂，1517–1521年", note: "论纲、1520年的论著、沃尔姆斯帝国议会" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "国家教会", note: "诸侯、国王和城市议会掌控宗教" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "激进派与叛乱", note: "再洗礼派；农民战争，1524–1525年" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "天主教改革", note: "特伦托与耶稣会：使分裂固定下来的复兴" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "宗教战争", note: "法国、尼德兰、三十年战争" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "威斯特伐利亚，1648年", note: "主权国家；单一基督教世界理想的终结" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
