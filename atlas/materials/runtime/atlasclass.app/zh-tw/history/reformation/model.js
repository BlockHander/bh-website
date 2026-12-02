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
  ['2.1', "16 與 17 世紀挑戰與發展的背景"], ['2.2', "路德與新教宗教改革"],
  ['2.3', "新教改革的延續"], ['2.4', "宗教戰爭"], ['2.5', "天主教改革"],
  ['2.6', "16 世紀的社會與政治"], ['2.7', "16 世紀的藝術：矯飾主義與巴洛克藝術"],
  ['2.8', "宗教改革時代與宗教戰爭中的因果關係"],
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
  { key: 'parmigianino', who: "帕米賈尼諾", what: "長頸聖母", when: "約 1535–1540 年", style: 'Mannerist' },
  { key: 'greco', who: "葛雷柯", what: "奧爾加斯伯爵的葬禮", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "卡拉瓦喬", what: "聖馬太蒙召", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "阿提米夏·簡提列斯基", what: "茱蒂斯斬殺荷羅孚尼", when: "約 1620 年", style: 'Baroque' },
  { key: 'rubens', who: "彼得·保羅·魯本斯", what: "瑪麗·德·梅迪奇組畫", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "吉安·洛倫佐·貝尼尼", what: "聖彼得大教堂的華蓋", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "吉安·洛倫佐·貝尼尼", what: "聖女大德蘭的狂喜", when: '1647–1652', style: 'Baroque' },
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
const royalHungary = t => ["斯洛伐克", "克羅埃西亞"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "新教", title: "新教教會", sub: "自 1517 年起逐地確立" },
  cath: { name: "天主教", title: "天主教會", sub: "1500 年的整個西方基督教世界" },
  orth: { name: "東正教", title: "東正教", sub: "莫斯科公國，以及受鄂圖曼統治的基督徒" },
  islam: { name: "穆斯林", title: "鄂圖曼與穆斯林地區", sub: "蘇丹的帝國與北非" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "薩克森與德國北部", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "普魯士公國", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "蘇黎世、伯恩、巴塞爾與日內瓦", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "利沃尼亞（里加、塔林）", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("愛沙尼亞", "拉脫維亞") },
  { creed: 'prot', name: "瑞典與芬蘭", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("瑞典", "芬蘭") },
  { creed: 'prot', name: "符騰堡與普法爾茨", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "英格蘭與威爾斯", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "丹麥與挪威", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("丹麥", "挪威") },
  { creed: 'prot', name: "蘇格蘭", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "荷蘭共和國", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("荷蘭") },
  { creed: 'prot', name: "波希米亞", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "奧地利貴族", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "胡格諾派的法國", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "波蘭與立陶宛貴族", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "立陶宛"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "特蘭西瓦尼亞與匈牙利東部", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "西方基督教世界", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "葡萄牙", 'France', 'Italy', 'Belgium', "荷蘭", "愛爾蘭", 'Germany', 'Austria', 'Switzerland', 'Czechia', "斯洛伐克", 'Poland', "立陶宛", "拉脫維亞", "愛沙尼亞", 'United Kingdom', "丹麥", "挪威", "瑞典", "芬蘭", "克羅埃西亞", "斯洛維尼亞", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "東正教地區", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "白俄羅斯", 'Ukraine', 'Moldova', 'Romania', "保加利亞", "塞爾維亞", "馬其頓", 'Greece', "蒙特內哥羅", "喬治亞", "亞美尼亞", "賽普勒斯", "北賽普勒斯"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "穆斯林地區", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "阿爾巴尼亞", "波士尼亞與赫塞哥維納", "科索沃", "摩洛哥", 'Algeria', "突尼西亞", "敘利亞", "黎巴嫩", "約旦", "伊拉克", 'Iran', "亞塞拜然", "哈薩克"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "羅馬", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "維滕貝格", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "蘇黎世", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "日內瓦", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "特倫托", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "奧格斯堡", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "明斯特", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "哈布斯堡", title: "哈布斯堡領地", sub: "查理五世的繼承地，1519–1556 年為皇帝" },
  fra: { name: 'France', title: "法蘭西王國", sub: "瓦盧瓦王朝的國王，哈布斯堡的對手" },
  ott: { name: "鄂圖曼", title: "鄂圖曼帝國", sub: "蘇萊曼一世，1520–1566 年為蘇丹" },
};
export const RULE = [
  { pow: 'hab', name: "奧地利（哈布斯堡世襲領地）", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "斯洛維尼亞") },
  { pow: 'hab', name: "勃艮第的尼德蘭", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("荷蘭", 'Belgium') },
  { pow: 'hab', name: "弗朗什–孔泰", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "西班牙、那不勒斯、西西里與薩丁尼亞", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "波希米亞與王室匈牙利", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "米蘭", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "布列塔尼", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "安那托利亞、色雷斯、希臘與保加利亞", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "保加利亞", "馬其頓"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "塞爾維亞、波士尼亞與阿爾巴尼亞", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("塞爾維亞", "科索沃", "波士尼亞與赫塞哥維納", "阿爾巴尼亞", "蒙特內哥羅") },
  { pow: 'ott', name: "克里米亞（附庸汗國）", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "瓦拉幾亞與摩爾達維亞（附庸）", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "安那托利亞東部與敘利亞", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "敘利亞", "黎巴嫩", "約旦"].includes(t.country) },
  { pow: 'ott', name: "阿爾及爾", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "羅得島", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "匈牙利中部", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "伊拉克", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("伊拉克") },
  { pow: 'ott', name: "特蘭西瓦尼亞（附庸國）", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "沃爾姆斯", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "路德在皇帝面前" },
  { key: 'pavia', name: "帕維亞", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "查理五世的軍隊俘虜法蘭西斯一世" },
  { key: 'mohacs', name: "莫哈奇", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "蘇萊曼摧毀匈牙利軍隊" },
  { key: 'rome', name: "羅馬", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "查理五世未領到薪餉的軍隊洗劫該城" },
  { key: 'vienna', name: "維也納", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "鄂圖曼的圍城失敗" },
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
  { key: 'faith', name: "唯憑信心得救", old: "信心與善功，加上聖禮" },
  { key: 'scripture', name: "唯獨聖經", old: "聖經與教會傳統，由教宗與大公會議詮釋" },
  { key: 'priesthood', name: "信徒皆祭司", old: "神職人員被分別出來，居中傳遞恩典" },
  { key: 'sacraments', name: "兩項聖禮：洗禮與聖餐", old: "七項聖禮" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "路德宗", title: "路德宗教會", sub: "德意志、斯堪地那維亞、波羅的海地區" },
  ref: { name: "改革宗", title: "改革宗（喀爾文宗）教會", sub: "從蘇黎世與日內瓦向外擴展" },
  ang: { name: "英國國教會", title: "英格蘭國教會", sub: "君主為其最高領袖" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "薩克森與德國北部", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "普魯士公國", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "利沃尼亞", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("愛沙尼亞", "拉脫維亞") },
  { br: 'lut', name: "瑞典與芬蘭", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("瑞典", "芬蘭") },
  { br: 'lut', name: "符騰堡", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "丹麥與挪威", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("丹麥", "挪威") },
  { br: 'ref', name: "蘇黎世、伯恩、巴塞爾與日內瓦", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "特蘭西瓦尼亞與匈牙利東部", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "波蘭與立陶宛貴族", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "立陶宛"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "法國的胡格諾派", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "蘇格蘭", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "普法爾茨", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "荷蘭共和國", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("荷蘭") },
  { br: 'ang', name: "英格蘭與威爾斯", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "維滕貝格", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "蘇黎世", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "首次成人洗禮", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "施萊特海姆", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "明斯特", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "日內瓦", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "愛丁堡", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "華沙", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "哈布斯堡", title: "哈布斯堡領地", sub: "西班牙與奧地利兩支，天主教統一的捍衛者" },
  dut: { name: "荷蘭", title: "荷蘭共和國", sub: "1568 年起反抗腓力二世，1648 年獨立" },
  ott: { name: "鄂圖曼", title: "鄂圖曼帝國", sub: "在陸地與海上與哈布斯堡作戰" },
};
export const WAR_RULE = [
  { side: 'hab', name: "西班牙、那不勒斯、西西里、薩丁尼亞與米蘭", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "西屬尼德蘭與弗朗什–孔泰", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "尼德蘭北部", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("荷蘭") },
  { side: 'hab', name: "葡萄牙", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("葡萄牙") },
  { side: 'hab', name: "奧地利、波希米亞與王室匈牙利", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "斯洛維尼亞", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "聯合省", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("荷蘭") },
  { side: 'ott', name: "鄂圖曼領地", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "保加利亞", "馬其頓", "塞爾維亞", "科索沃", "波士尼亞與赫塞哥維納", "阿爾巴尼亞", "蒙特內哥羅", "敘利亞", "黎巴嫩", "約旦", "伊拉克"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "賽普勒斯", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("賽普勒斯", "北賽普勒斯") },
  { side: 'ott', name: "突尼斯", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("突尼西亞") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "瓦西", lon: 4.95, lat: 48.5, win: null, war: "法國宗教戰爭", note: "吉斯公爵的人馬殺害正在禮拜的胡格諾派信徒；法國宗教戰爭爆發" },
  { key: 'heiligerlee', y: 1568, name: "海利格萊", lon: 7.0, lat: 53.15, win: 'pro', war: "尼德蘭起義", note: "拿騷的路易的叛軍擊敗一支西班牙部隊：尼德蘭起義的首次勝利" },
  { key: 'lepanto', y: 1571, name: "勒班陀", lon: 21.0, lat: 38.25, win: 'cat', war: "哈布斯堡與鄂圖曼之戰", note: "由西班牙與威尼斯領導的神聖同盟槳帆戰船摧毀鄂圖曼艦隊" },
  { key: 'bartholomew', y: 1572, name: "聖巴托羅繆日", lon: 2.35, lat: 48.86, win: null, war: "法國宗教戰爭", note: "天主教暴民在宮廷煽動下屠殺巴黎，繼而各省的胡格諾派信徒" },
  { key: 'armada', y: 1588, name: "無敵艦隊", lon: 1.6, lat: 50.9, win: 'pro', war: "英西戰爭", note: "腓力二世的艦隊未能把軍隊運到英格蘭，返航時在蘇格蘭與愛爾蘭附近遇難" },
  { key: 'nantes', y: 1598, name: "南特", lon: -1.55, lat: 47.22, win: null, war: "法國宗教戰爭", note: "亨利四世的敕令允許胡格諾派在指定地點與設防城鎮自由禮拜" },
  { key: 'prague', y: 1618, name: "布拉格", lon: 14.42, lat: 50.09, win: null, war: "三十年戰爭", note: "波希米亞新教貴族將兩名帝國攝政及其祕書從布拉格城堡的窗口扔出：起義爆發" },
  { key: 'whitemountain', y: 1620, name: "白山", lon: 14.32, lat: 50.08, win: 'cat', war: "三十年戰爭", note: "帝國與天主教聯盟的軍隊擊潰波希米亞叛軍；波希米亞重新成為天主教地區" },
  { key: 'lutter', y: 1626, name: "盧特", lon: 10.27, lat: 51.98, win: 'cat', war: "三十年戰爭", note: "蒂利的天主教聯盟軍隊擊敗丹麥的克里斯蒂安四世" },
  { key: 'breitenfeld', y: 1631, name: "布賴滕費爾德", lon: 12.37, lat: 51.4, win: 'pro', war: "三十年戰爭", note: "瑞典的古斯塔夫·阿道夫（部分資金來自天主教的法國）擊潰蒂利" },
  { key: 'lutzen', y: 1632, name: "呂岑", lon: 12.14, lat: 51.24, win: 'pro', war: "三十年戰爭", note: "瑞典人擊敗華倫斯坦，但古斯塔夫·阿道夫陣亡" },
  { key: 'nordlingen', y: 1634, name: "內德林根", lon: 10.49, lat: 48.85, win: 'cat', war: "三十年戰爭", note: "西班牙與帝國軍隊摧毀瑞典軍隊；法國於 1635 年公開參戰" },
  { key: 'rocroi', y: 1643, name: "羅克魯瓦", lon: 4.52, lat: 49.93, win: 'pro', war: "法西戰爭", note: "天主教的法國擊敗西班牙步兵：一個天主教強權擊敗哈布斯堡" },
  { key: 'westphalia', y: 1648, name: "西伐利亞", lon: 7.85, lat: 52.12, win: null, war: "三十年戰爭", note: "在明斯特與奧斯那布呂克簽訂的條約結束了三十年戰爭與八十年戰爭" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "1545 年 12 月 13 日", closed: "1563 年 12 月 4 日" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "保祿三世" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "儒略三世" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "庇護四世" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "聖經與傳統；拉丁文武加大譯本為權威聖經" },
  { s: 6, y: 1547.03, name: "稱義：藉上帝的恩典，在信心中領受，並在善功中實踐" },
  { s: 7, y: 1547.17, name: "七項聖禮" },
  { s: 13, y: 1551.78, name: "聖體：變體論" },
  { s: 22, y: 1562.7, name: "彌撒是一種祭獻" },
  { s: 23, y: 1563.54, name: "每個教區設立神學院以培養神父" },
  { s: 25, y: 1563.92, name: "煉獄、聖徒、聖像與贖罪券（禁止販賣的流弊受到譴責）" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["亞洲（1542 年果阿，1549 年日本）", "美洲", "新教的歐洲"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["一月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "冬季：室內紡紗與打穀" }, { a: 1.2, b: 2, name: "四旬期前的狂歡節" }, { a: 2, b: 3.4, name: "四旬期：齋戒，不設宴" },
  { a: 3.4, b: 5.5, name: "復活節與播種" }, { a: 5.5, b: 6, name: "聖約翰節前夕（仲夏）篝火" }, { a: 6, b: 7, name: "收割乾草" },
  { a: 7, b: 9, name: "收成" }, { a: 9, b: 10.5, name: "豐收宴與教區守護聖人節" }, { a: 10.5, b: 12, name: "將臨期，然後是聖誕節" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "第一等級：神職人員", n: 2, note: "教會法庭、什一稅、免除許多稅賦" },
  { key: 'nobles', name: "第二等級：貴族", n: 4, note: "土地、頭銜、官職、免除直接稅" },
  { key: 'commons', name: "第三等級：其他所有人", n: 9, note: "農民（絕大多數）、工匠、商人：他們繳納稅款" },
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
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "教會的弊端", note: "贖罪券、聖職買賣、缺席且世俗化的神職人員、文藝復興時期的教宗" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "基督教人文主義", note: "伊拉斯謨的希臘文新約聖經（1516 年）：回到原始文獻" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "印刷機", note: "廉價的小冊子與白話聖經使思想迅速傳播" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "諸侯的野心", note: "教會土地、收入，以及擺脫皇帝與教宗的獨立" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "哈布斯堡的對手", note: "法國與鄂圖曼使查理五世無法消滅路德宗" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "路德的決裂，1517–1521 年", note: "論綱、1520 年的論著、沃爾姆斯帝國議會" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "國家教會", note: "諸侯、國王與城市議會掌控宗教" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "激進派與起義", note: "再洗禮派；農民戰爭，1524–1525 年" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "天主教改革", note: "特倫托會議與耶穌會：使分裂固定下來的革新" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "宗教戰爭", note: "法國、尼德蘭、三十年戰爭" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "西發里亞，1648 年", note: "主權國家；單一基督教世界理想的終結" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
