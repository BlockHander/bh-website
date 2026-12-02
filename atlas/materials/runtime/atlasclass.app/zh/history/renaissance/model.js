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
  { pow: 'mon', name: "格拉纳达", d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: "纳瓦拉", d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: "阿拉贡王室", d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: "卡斯蒂利亚", d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: "科西嘉（热那亚）", d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: "萨伏依", d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: "阿尔萨斯", d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: "弗朗什-孔泰", d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: "洛林", d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: "勃艮第", d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: "普罗旺斯", d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: "布列塔尼", d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: "加斯科涅", d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: "苏格兰", d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: "英格兰和威尔士", d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: "神圣罗马帝国", d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ["德国", "奥地利", "捷克", "瑞士", "荷兰", "比利时", "斯洛文尼亚"].includes(t.country) },
  { pow: 'div', name: "意大利各邦", d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: "奥斯曼的鲁米利亚和安纳托利亚", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["土耳其", "保加利亚", "马其顿"].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: "波斯尼亚", d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: "克里米亚", d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: "叙利亚", d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ["叙利亚", "黎巴嫩", "约旦"].includes(t.country) },
  { pow: 'ott', name: "阿尔及尔", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: "突尼斯", d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: "一个新君主国", div: "分裂的土地", ott: "奥斯曼帝国" };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: "奥斯曼人攻占君士坦丁堡；百年战争结束" },
  { y: 1455, text: "古腾堡圣经在美因茨印成（约1455年）" },
  { y: 1469, text: "卡斯蒂利亚的伊莎贝拉与阿拉贡的斐迪南结婚" },
  { y: 1477, text: "法国的路易十一夺取勃艮第" },
  { y: 1485, text: "亨利七世创立都铎王朝" },
  { y: 1492, text: "格拉纳达陷落；哥伦布为卡斯蒂利亚出航" },
  { y: 1494, text: "法国入侵意大利；《托尔德西里亚斯条约》" },
  { y: 1498, text: "达·伽马经海路抵达印度" },
  { y: 1513, text: "马基雅维利写作《君主论》" },
  { y: 1517, text: "路德贴出《九十五条论纲》" },
  { y: 1526, text: "奥斯曼人在摩哈赤获胜" },
  { y: 1534, text: "《至尊法案》：亨利八世成为英国国教会首脑" },
  { y: 1555, text: "《奥格斯堡和约》" },
  { y: 1571, text: "奥斯曼人攻占塞浦路斯；勒班陀海战" },
  { y: 1588, text: "西班牙无敌舰队失败" },
  { y: 1598, text: "《南特敕令》" },
  { y: 1603, text: "苏格兰的詹姆斯六世成为英国的詹姆斯一世" },
  { y: 1609, text: "阿姆斯特丹银行成立" },
  { y: 1618, text: "三十年战争爆发" },
  { y: 1648, text: "《威斯特伐利亚和约》" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: "佛罗伦萨", y: 1450, lon: 11.25, lat: 43.77, what: "美第奇银行与文艺复兴" },
  { key: 'mainz', name: "美因茨", y: 1455, lon: 8.27, lat: 50.0, what: "古腾堡的印刷机（约1455年）" },
  { key: 'venice', name: "威尼斯", y: 1494, lon: 12.34, lat: 45.44, what: "阿尔丁出版社（约1494年起）" },
  { key: 'lisbon', name: "里斯本", y: 1497, lon: -9.14, lat: 38.72, what: "达·伽马启航前往印度，1497年" },
  { key: 'seville', name: "塞维利亚", y: 1503, lon: -5.98, lat: 37.39, what: "贸易署（Casa de Contratación），1503年" },
  { key: 'rome', name: "罗马", y: 1506, lon: 12.48, lat: 41.9, what: "新圣彼得大教堂动工，1506年" },
  { key: 'antwerp', name: "安特卫普", y: 1531, lon: 4.4, lat: 51.22, what: "它的新交易所，1531年" },
  { key: 'london', name: "伦敦", y: 1600, lon: -0.13, lat: 51.5, what: "东印度公司，1600年" },
  { key: 'amsterdam', name: "阿姆斯特丹", y: 1609, lon: 4.9, lat: 52.37, what: "阿姆斯特丹银行，1609年" },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: "西班牙宗教裁判所", y: 1478, lon: -5.98, lat: 37.39, text: "1478年应斐迪南和伊莎贝拉的请求，由教皇诏书设立；它的第一个法庭1480年在塞维利亚开庭" },
  { key: 'granada', name: "格拉纳达陷落", y: 1492, lon: -3.6, lat: 37.18, text: "西班牙最后一个穆斯林王国陷落；拒绝受洗的犹太人在同一年被驱逐" },
  { key: 'bologna', name: "《博洛尼亚协定》", y: 1516, lon: 11.34, lat: 44.49, text: "教皇利奥十世允许弗朗索瓦一世任命法国的主教和修道院院长" },
  { key: 'prince', name: "《君主论》", y: 1513, lon: 11.25, lat: 43.77, text: "马基雅维利在佛罗伦萨失去官职后，写下了他的权力手册（1532年印行）" },
  { key: 'supremacy', name: "《至尊法案》", y: 1534, lon: -0.13, lat: 51.5, text: "议会立亨利八世为英国国教会的最高首脑" },
  { key: 'augsburg', name: "《奥格斯堡和约》", y: 1555, lon: 10.9, lat: 48.37, text: "每个德意志诸侯为自己的领地选择路德宗或天主教" },
  { key: 'bodin', name: "博丹的《国家六书》", y: 1576, lon: 2.35, lat: 48.85, text: "让·博丹界定了主权：一个国家绝对而永久的权力" },
  { key: 'nantes', name: "《南特敕令》", y: 1598, lon: -1.55, lat: 47.22, text: "亨利四世准许胡格诺派在指定地点有信仰自由" },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: "彼特拉克", text: "诗人和学者，四处搜寻失传的拉丁文献" },
  { key: 'schism', a: 1378, b: 1417, name: "大分裂", text: "先是两个，后来是三个相互对立的教皇；在康斯坦茨公会议上结束" },
  { key: 'dome', a: 1420, b: 1436, name: "布鲁内莱斯基的穹顶", text: "佛罗伦萨大教堂的穹顶" },
  { key: 'bible', a: 1454, b: 1455, name: "古腾堡圣经", text: "欧洲第一部用金属活字印刷的巨著" },
  { key: 'david', a: 1501, b: 1504, name: "米开朗琪罗的《大卫》", text: "为佛罗伦萨共和国雕刻" },
  { key: 'sistine', a: 1508, b: 1512, name: "西斯廷礼拜堂天顶画", text: "米开朗琪罗为教皇尤利乌斯二世所绘" },
  { key: 'utopia', a: 1516, b: 1516, name: "《乌托邦》；希腊文《新约》", text: "托马斯·莫尔的《乌托邦》和伊拉斯谟的希腊文《新约》" },
  { key: 'luther', a: 1517, b: 1521, name: "路德", text: "《九十五条论纲》，1517年；1521年被开除教籍" },
  { key: 'trent', a: 1545, b: 1563, name: "特伦托公会议", text: "天主教会对新教的回应" },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: "百年战争", text: "英国和法国" },
  { key: 'plague', a: 1347, b: 1351, name: "黑死病", text: "也许有三分之一的欧洲人死去（估计数不一）" },
  { key: 'const', a: 1453, b: 1453, name: "君士坦丁堡陷落", text: "奥斯曼人终结了拜占庭帝国" },
  { key: 'columbus', a: 1492, b: 1493, name: "哥伦布", text: "为卡斯蒂利亚进行的第一次横渡大西洋的航行" },
  { key: 'italian', a: 1494, b: 1559, name: "意大利战争", text: "法国和西班牙争夺意大利" },
  { key: 'mexico', a: 1519, b: 1521, name: "征服墨西哥", text: "科尔特斯和他的印第安盟友攻占特诺奇蒂特兰" },
  { key: 'augsburg', a: 1555, b: 1555, name: "《奥格斯堡和约》", text: "德意志诸侯选择各自领地的宗教" },
  { key: 'dutch', a: 1568, b: 1648, name: "尼德兰起义", text: "北尼德兰脱离西班牙" },
  { key: 'thirty', a: 1618, b: 1648, name: "三十年战争", text: "以《威斯特伐利亚和约》告终" },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: "也许有三分之一", constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: "彼特拉克", life: '1304–1374', work: "收集并抄写西塞罗的书信；被称为人文主义之父" },
  { name: "莱奥纳尔多·布鲁尼", life: "约1370–1444年", work: "佛罗伦萨的执政官；《佛罗伦萨人民史》；公民人文主义" },
  { name: "莱昂·巴蒂斯塔·阿尔贝蒂", life: '1404–1472', work: "《论绘画》（1435年）：透视法的规则" },
  { name: "洛伦佐·瓦拉", life: "约1407–1457年", work: "证明《君士坦丁赠礼》是伪造的（1440年）" },
  { name: "马尔西利奥·菲奇诺", life: '1433–1499', work: "为美第奇家族把柏拉图译成拉丁文" },
  { name: "皮科·德拉·米兰多拉", life: '1463–1494', work: "《论人的尊严》（1486年）" },
  { name: "巴尔达萨雷·卡斯蒂廖内", life: '1478–1529', work: "《廷臣论》（1528年）" },
];
export const ARTISTS = [
  { name: "菲利波·布鲁内莱斯基", life: '1377–1446', work: "佛罗伦萨大教堂的穹顶；展示了线性透视（约1415–1420年）" },
  { name: "多纳泰罗", life: "约1386–1466年", work: "一尊青铜的《大卫》，古代以来第一尊独立的裸体雕像" },
  { name: "马萨乔", life: '1401–1428', work: "《神圣三位一体》（约1427年），用严格的透视法绘成" },
  { name: "列奥纳多·达·芬奇", life: '1452–1519', work: "《最后的晚餐》（约1495–1498年）" },
  { name: "米开朗琪罗", life: '1475–1564', work: "《大卫》（1501–1504年）；西斯廷礼拜堂天顶画（1508–1512年）" },
  { name: "拉斐尔", life: '1483–1520', work: "《雅典学院》（1509–1511年），为教皇尤利乌斯二世所绘" },
  { name: "安德烈亚·帕拉第奥", life: '1508–1580', work: "以罗马为范本的别墅；《建筑四书》（1570年）" },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: "佛罗伦萨", side: 'it', lon: 11.25, lat: 43.77, who: "它开始的地方" },
  { key: 'n-venice', name: "威尼斯", side: 'it', lon: 12.34, lat: 45.44, who: "印刷商、画家、阿尔丁出版社" },
  { key: 'n-rome', name: "罗马", side: 'it', lon: 12.48, lat: 41.9, who: "文艺复兴时期的教皇们" },
  { key: 'n-bruges', name: "布鲁日", side: 'no', lon: 3.22, lat: 51.21, who: "扬·凡·艾克（卒于1441年）：油画，细致入微的观察" },
  { key: 'n-nuremberg', name: "纽伦堡", side: 'no', lon: 11.08, lat: 49.45, who: "阿尔布雷希特·丢勒（1471–1528年）：版画和木刻" },
  { key: 'n-rotterdam', name: "鹿特丹", side: 'no', lon: 4.48, lat: 51.92, who: "伊拉斯谟（约1466–1536年）生于此地" },
  { key: 'n-basel', name: "巴塞尔", side: 'no', lon: 7.59, lat: 47.56, who: "伊拉斯谟的希腊文《新约》，由弗罗本印刷，1516年" },
  { key: 'n-london', name: "伦敦", side: 'no', lon: -0.13, lat: 51.5, who: "托马斯·莫尔，《乌托邦》（1516年）" },
  { key: 'n-antwerp', name: "安特卫普", side: 'no', lon: 4.4, lat: 51.22, who: "老彼得·勃鲁盖尔（约1525–1569年）：农民生活" },
  { key: 'n-alcala', name: "阿尔卡拉", side: 'no', lon: -3.36, lat: 40.48, who: "西斯内罗斯枢机主教的大学；《康普鲁顿多语种圣经》（1514–1517年印行）" },
  { key: 'n-bordeaux', name: "波尔多", side: 'no', lon: -0.58, lat: 44.84, who: "蒙田，《随笔集》（1580年）" },
  { key: 'n-amsterdam', name: "阿姆斯特丹", side: 'no', lon: 4.9, lat: 52.37, who: "伦勃朗（1606–1669年）：光影中的普通人" },
];
export const TRAVELS = [
  { key: 'durer', who: "丢勒", text: "从纽伦堡到威尼斯，1494–1495年（以及1505–1507年再次前往）", pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: "伊拉斯谟", text: "意大利，1506–1509年（1508年在威尼斯与印刷商阿尔杜斯在一起），然后前往伦敦，1509年", pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: "德意志印刷商", text: "从莱茵兰到罗马附近的苏比亚科，1465年：意大利的第一台印刷机", pal: 'blue', u: [0.6, 0.86],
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
export const pressPhase = u => u < 0.18 ? "给活字上墨" : u < 0.32 ? "铺上纸张" : u < 0.42 ? "把版台推进去" : u < 0.62 ? "拉压杆" : u < 0.74 ? "把版台拉出来" : "揭起印好的纸张";
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: "美因茨", y: '1450s', who: "约翰内斯·古腾堡" }, { town: "苏比亚科", y: '1465', who: "来自德意志的斯威恩海姆和潘纳茨" },
  { town: "罗马", y: '1467', who: "同样的合伙人" }, { town: "威尼斯", y: '1469', who: "施派尔的约翰" },
  { town: "巴黎", y: '1470', who: "索邦的一台印刷机" }, { town: "克拉科夫", y: '1473', who: '' },
  { town: "威斯敏斯特", y: '1476', who: "威廉·卡克斯顿，英国的第一位印刷商" }, { town: "里斯本", y: '1489', who: '' },
];
export const PRINT = { bible: "约1455年", towns: "约240至270", copies: "超过20百万", impressions: "1,500至3,600", caxtonChaucer: "约1476年" };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: "磁罗盘", from: "中国（约1100年已用于海上）", use: "任何天气下都能保持航向" },
  { key: 'rudder', name: "艉柱舵", from: "先是中国；北欧约在1200年前后", use: "从船尾驾驭庞大的船体" },
  { key: 'lateen', name: "三角帆装置", from: "印度洋和地中海", use: "三角形的帆，能更贴近风向航行" },
  { key: 'astrolabe', name: "星盘和象限仪", from: "希腊天文学，后来是伊斯兰天文学", use: "太阳或北极星的高度：即纬度" },
  { key: 'portolan', name: "波特兰海图", from: "地中海的制图者，自1200年代晚期起", use: "海岸、港口和罗盘方位" },
  { key: 'guns', name: "火炮和火药", from: "火药来自中国；欧洲铸造大炮", use: "海上以及对要塞作战的火力" },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: "巴尔托洛梅乌·迪亚士", pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: "绕过好望角",
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "克里斯托弗·哥伦布", pow: "卡斯蒂利亚", side: 'ib', years: '1492–1493', y: 1492, what: "向西驶往亚洲，到达加勒比地区",
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "约翰·卡博特", pow: "英国", side: 'at', years: '1497', y: 1497, what: "抵达纽芬兰或布雷顿角",
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "瓦斯科·达·伽马", pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: "绕过非洲航行到印度的卡利卡特",
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: "佩德罗·阿尔瓦雷斯·卡布拉尔", pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: "驶往印度，却到了巴西",
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: "费迪南德·麦哲伦和胡安·塞巴斯蒂安·埃尔卡诺", pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: "第一次环球航行",
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: "雅克·卡蒂埃", pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: "溯圣劳伦斯河而上",
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: "亨利·哈德逊", pow: "荷兰东印度公司", side: 'at', years: '1609', y: 1609, what: "寻找通往亚洲的航道；沿哈德逊河上溯",
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: "伊斯帕尼奥拉岛和古巴", d0: 1493, d1: 1514, seed: [-70, 19], where: t => ["古巴", "海地", "多米尼加", "牙买加", "波多黎各"].includes(t.country) },
  { side: 'ib', name: "新西班牙", d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ["危地马拉", "萨尔瓦多", "洪都拉斯", "尼加拉瓜", "哥斯达黎加", "巴拿马"].includes(t.country) },
  { side: 'ib', name: "秘鲁", d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ["秘鲁", "厄瓜多尔", "玻利维亚", "哥伦比亚", "委内瑞拉"].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: "拉普拉塔河", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: "菲律宾", d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: "佛罗里达", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: "新法兰西", d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: "弗吉尼亚", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: "新英格兰", d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: "新尼德兰", d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: "荷属爪哇", d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: "埃尔米纳", y: 1482, lon: -1.35, lat: 5.1 }, { name: "罗安达", y: 1576, lon: 13.2, lat: -8.8 }, { name: "莫桑比克", y: 1507, lon: 40.7, lat: -15.0 },
  { name: "果阿", y: 1510, lon: 73.8, lat: 15.5 }, { name: "马六甲", y: 1511, lon: 102.25, lat: 2.2 }, { name: "霍尔木兹", y: 1515, lon: 56.3, lat: 27.1 },
  { name: "澳门", y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: "英国东印度公司", y: 1600 }, { name: "荷兰东印度公司（VOC）", y: 1602 }, { name: "荷兰西印度公司", y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: "番茄", to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: "土豆", to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "马", to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: "猪", to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: "玉米", to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: "天花", to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: "火鸡", to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: "里斯本", sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: "塞维利亚", sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: "安特卫普", sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: "阿姆斯特丹", sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: "伦敦", sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: "布里斯托尔", sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: "威尼斯", sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: "热那亚", sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: "也许达90%", within: "约一个世纪", mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: "中西非（罗安达）", to: "巴西（萨尔瓦多）", period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: "贝宁湾", to: "巴西（伯南布哥）", period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: "黄金海岸（埃尔米纳）", to: "西属美洲（卡塔赫纳）", period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: "塞内冈比亚", to: "加勒比地区（伊斯帕尼奥拉岛）", period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: "巴西的甘蔗海岸", d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: "西属加勒比", d0: 1510, seed: [-70, 19], where: t => ["古巴", "海地", "多米尼加", "牙买加", "波多黎各"].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ["冬季谷物（小麦或黑麦）", "春季作物（大麦、燕麦、豌豆、蚕豆）", 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: "复式记账法", when: "意大利商人；1494年由卢卡·帕乔利印行" },
  { name: "美第奇银行", when: "1397–1494年，分行从伦敦到罗马" },
  { name: "富格尔商行", when: "奥格斯堡；雅各布·富格尔（1459–1525年）向哈布斯堡家族放贷" },
  { name: "安特卫普交易所", when: "它的新交易所大楼，1531年" },
  { name: "英国东印度公司", when: "1600年特许成立" },
  { name: "荷兰东印度公司", when: "1602年特许成立；其股票在阿姆斯特丹交易" },
  { name: "阿姆斯特丹银行", when: "1609年成立" },
];
export const ECON = { priceRise: "大约增至六倍", priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: "二十五岁左右" };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: "古典文献的重新发现", sub: "彼特拉克的搜寻；1453年之后的希腊学者" },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: "富裕而相互竞争的城邦", sub: "赞助人：美第奇家族、教皇们" },
  { key: 'press', col: 0, row: 2, chain: 'red', name: "印刷术", sub: "美因茨，1450年代" },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: "香料贸易的中间商", sub: "威尼斯人和穆斯林商人获取利润" },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: "新君主国相互竞争", sub: "黄金、荣耀、上帝" },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: "船舶和仪器", sub: "卡拉维尔帆船、罗盘、星盘、火炮" },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: "文艺复兴", sub: "人文主义；艺术中的自然主义" },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: "大航海时代", sub: "航海、帝国、贸易" },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: "宗教改革", sub: "基督教人文主义者用希腊文阅读圣经，并批评教会" },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: "世俗的国家观念", sub: "马基雅维利、博丹" },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: "哥伦布大交换", sub: "作物、动物、疾病" },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: "大西洋奴隶贸易", sub: "为了种植园" },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: "权力转向大西洋", sub: "安特卫普、阿姆斯特丹、伦敦" },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
