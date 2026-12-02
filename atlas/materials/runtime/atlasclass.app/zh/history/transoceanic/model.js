// Transoceanic interconnections, c. 1450–1750: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s each). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1750 };
export const EXAM = '12–15%';

// ---------- the cover: who held what, year by year, on the world map ----------
// pow: pt Portugal, es Spain (red: the Iberian maritime empires); nl the Dutch, en England, fr France (blue: the
// northern Europeans and their companies); land: the great land-based states (dark). Each region spreads from its seed
// between d0 and d1; `lost: [year, pow]` hands it on. near: tiles within that many degrees of the seed (a post).
// Regions and dates are approximate: a schematic of control and claims, not a survey.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const US = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const RULE = [
  // Iberia and its posts
  { pow: 'pt', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  { pow: 'es', name: "卡斯蒂利亚与阿拉贡", d0: 1400, d1: 1400, seed: [-3.7, 40.4], where: t => t.country === 'Spain' },
  { pow: 'pt', name: "埃尔米纳", d0: 1482, d1: 1482, seed: [-1.35, 5.1], near: 2.6, lost: [1637, 'nl'] },   // Dutch take it, 1637
  { pow: 'pt', name: "索法拉和莫桑比克", d0: 1505, d1: 1510, seed: [40.7, -15.0], near: 4 },          // Sofala 1505, Mozambique Island 1507
  { pow: 'pt', name: "果阿", d0: 1510, d1: 1510, seed: [73.8, 15.5], near: 2.4 },                           // Albuquerque, 1510
  { pow: 'pt', name: "马六甲", d0: 1511, d1: 1511, seed: [102.25, 2.2], near: 2.4, lost: [1641, 'nl'] },
  { pow: 'pt', name: "霍尔木兹", d0: 1515, d1: 1515, seed: [56.3, 27.1], near: 2.4, lost: [1622, 'land'] },  // to Safavid Persia with English ships
  { pow: 'pt', name: "锡兰海岸", d0: 1517, d1: 1530, seed: [79.9, 6.9], near: 2.6, lost: [1658, 'nl'] },
  { pow: 'pt', name: "澳门", d0: 1557, d1: 1557, seed: [113.5, 22.2], near: 1.8 },
  { pow: 'pt', name: 'Angola', d0: 1576, d1: 1620, seed: [13.2, -8.8], near: 4.5 },                       // Luanda, 1576
  { pow: 'pt', name: "巴西（沿海）", d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -46.5 },
  { pow: 'pt', name: "巴西（内陆）", d0: 1600, d1: 1750, seed: [-46.6, -23.5], where: t => t.country === 'Brazil' },   // bandeirantes; Treaty of Madrid, 1750
  { pow: 'es', name: 'Cuba', d0: 1511, d1: 1514, seed: [-77.9, 21.4], where: t => t.country === 'Cuba' },
  { pow: 'es', name: 'Panama', d0: 1510, d1: 1519, seed: [-79.5, 9], where: t => t.country === 'Panama' || t.country === 'Costa Rica' },
  { pow: 'es', name: "墨西哥中部", d0: 1519, d1: 1525, seed: [-96.1, 19.2], where: t => t.country === 'Mexico' && t.lat < 22.5 },
  { pow: 'es', name: "中美洲", d0: 1523, d1: 1530, seed: [-90.5, 14.6], where: t => ["危地马拉", "萨尔瓦多", "洪都拉斯", "尼加拉瓜"].includes(t.country) },
  { pow: 'es', name: "新西班牙北部", d0: 1530, d1: 1600, seed: [-102.6, 22.8], where: t => t.country === 'Mexico' },
  { pow: 'es', name: "秘鲁和安第斯", d0: 1532, d1: 1545, seed: [-78.5, -7.2], where: t => ["秘鲁", "厄瓜多尔", "玻利维亚"].includes(t.country) },
  { pow: 'es', name: "新格拉纳达和委内瑞拉", d0: 1525, d1: 1570, seed: [-74.2, 11.2], where: t => t.country === 'Colombia' || t.country === 'Venezuela' },
  { pow: 'es', name: 'Chile', d0: 1541, d1: 1560, seed: [-70.65, -33.45], where: t => t.country === 'Chile' && t.lat > -38 },
  { pow: 'es', name: "拉普拉塔河", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { pow: 'es', name: "佛罗里达", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { pow: 'es', name: "新墨西哥", d0: 1598, d1: 1610, seed: [-106.3, 35.5], where: t => t.state === 'NM' },
  { pow: 'es', name: "得克萨斯", d0: 1690, d1: 1720, seed: [-98.5, 29.4], where: t => t.state === 'TX' },
  { pow: 'es', name: "菲律宾", d0: 1565, d1: 1600, seed: [123.9, 10.3], where: t => t.country === 'Philippines' },   // Cebu 1565, Manila 1571
  // the northern Europeans: homes, then colonies and company posts
  { pow: 'en', name: "英国", d0: 1400, d1: 1400, seed: [-0.1, 51.5], where: t => t.country === 'United Kingdom' },
  { pow: 'nl', name: "荷兰", d0: 1400, d1: 1400, seed: [4.9, 52.4], where: t => t.country === 'Netherlands' },
  { pow: 'fr', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 40 },
  { pow: 'en', name: "弗吉尼亚和马里兰", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: US('VA', 'MD') },
  { pow: 'en', name: "新英格兰", d0: 1620, d1: 1640, seed: [-70.7, 42], where: US('MA', 'CT', 'RI', 'NH', 'ME', 'VT') },
  { pow: 'nl', name: "新尼德兰", d0: 1624, d1: 1630, seed: [-74, 40.7], where: US('NY', 'NJ', 'DE'), lost: [1664, 'en'] },
  { pow: 'en', name: "宾夕法尼亚", d0: 1681, d1: 1690, seed: [-75.2, 40], where: US('PA') },
  { pow: 'en', name: "卡罗来纳", d0: 1663, d1: 1700, seed: [-79.9, 32.8], where: US('NC', 'SC') },
  { pow: 'en', name: "佐治亚", d0: 1733, d1: 1740, seed: [-81.1, 32.1], where: US('GA') },
  { pow: 'en', name: "哈德逊湾公司", d0: 1670, d1: 1690, seed: [-80, 51.3], where: t => t.country === 'Canada' && t.lon > -96 && t.lon < -76 && t.lat > 50 && t.lat < 61 },
  { pow: 'fr', name: "新法兰西", d0: 1608, d1: 1670, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -82 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { pow: 'fr', name: "路易斯安那", d0: 1699, d1: 1720, seed: [-90.1, 30], where: t => t.state === 'LA' || t.state === 'MS' },
  { pow: 'nl', name: "圭亚那和苏里南", d0: 1616, d1: 1670, seed: [-58.2, 6.8], where: t => t.country === 'Guyana' || t.country === 'Suriname' },
  { pow: 'fr', name: "法属圭亚那", d0: 1664, d1: 1670, seed: [-52.3, 4.9], where: t => t.country === 'France' && t.lat < 10 },
  { pow: 'nl', name: "香料群岛（马鲁古）", d0: 1605, d1: 1621, seed: [128.2, -3.7], near: 4 },                  // Ambon 1605, Banda 1621
  { pow: 'nl', name: "爪哇", d0: 1619, d1: 1750, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 115 },   // Batavia, 1619
  { pow: 'nl', name: 'Taiwan', d0: 1624, d1: 1630, seed: [120.2, 23], where: t => t.country === 'Taiwan', lost: [1662, 'land'] },   // Koxinga, 1662
  { pow: 'nl', name: "好望角", d0: 1652, d1: 1750, seed: [18.4, -33.9], where: t => t.country === 'South Africa' && t.lon < 23 && t.lat < -30 },
  { pow: 'en', name: "马德拉斯、孟买、加尔各答", d0: 1639, d1: 1690, seed: [80.3, 13.1], where: t => [[80.3, 13.1], [72.9, 19.1], [88.4, 22.6]].some(([lo, la]) => Math.hypot(t.lon - lo, t.lat - la) < 1.8) },
  { pow: 'fr', name: "本地治里", d0: 1674, d1: 1674, seed: [79.8, 11.9], near: 1.4 },
  // the land-based states
  { pow: 'land', name: "奥斯曼帝国", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["土耳其", "希腊", "保加利亚", "塞尔维亚", "波黑", "阿尔巴尼亚", "黑山"].includes(t.country) },
  { pow: 'land', name: "奥斯曼治下的叙利亚、埃及和阿拉伯", d0: 1516, d1: 1520, seed: [36.3, 33.5], where: t => ["叙利亚", "约旦", "埃及"].includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { pow: 'land', name: "奥斯曼治下的伊拉克", d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'land', name: "奥斯曼治下的匈牙利", d0: 1526, d1: 1541, seed: [19, 47.5], where: t => t.country === 'Hungary' },
  { pow: 'land', name: "奥斯曼治下的北非", d0: 1516, d1: 1574, seed: [3, 36.7], where: t => ["阿尔及利亚", "突尼斯", "利比亚"].includes(t.country) && t.lat > 31 },
  { pow: 'land', name: "萨法维波斯", d0: 1501, d1: 1510, seed: [46.3, 38.1], where: t => ['Iran', "阿塞拜疆", "亚美尼亚"].includes(t.country) },
  { pow: 'land', name: "莫卧儿北部", d0: 1526, d1: 1576, seed: [77, 29.4], where: t => ["巴基斯坦", "孟加拉国"].includes(t.country) || (t.country === 'India' && t.lat > 22) },   // Panipat 1526; Bengal 1576
  { pow: 'land', name: "莫卧儿德干", d0: 1595, d1: 1690, seed: [75.3, 19.9], where: t => t.country === 'India' && t.lat > 11 },   // Golconda falls 1687
  { pow: 'land', name: "明朝和清朝中国", d0: 1400, d1: 1400, seed: [116.4, 39.9], where: t => t.country === 'China' },
  { pow: 'land', name: 'Japan', d0: 1400, d1: 1400, seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { pow: 'land', name: "莫斯科公国", d0: 1400, d1: 1400, seed: [37.6, 55.75], where: t => t.country === 'Russia' && t.lon < 45 },
  { pow: 'land', name: "喀山和阿斯特拉罕", d0: 1552, d1: 1556, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon < 62 },
  { pow: 'land', name: "西伯利亚", d0: 1582, d1: 1649, seed: [65.5, 58], where: t => t.country === 'Russia' },   // Yermak 1582; Okhotsk, on the Pacific, 1647
];
export const POW = { pt: 'Portugal', es: 'Spain', nl: "荷兰人", en: "英国", fr: 'France', land: "陆上帝国" };
export const HUE = { pt: 'red', es: 'red', nl: 'blue', en: 'blue', fr: 'blue', land: 'dark' };
// the cover's moments (the readout): year → what happened
export const EVENTS = [
  { y: 1453, text: "奥斯曼人攻占君士坦丁堡" },
  { y: 1482, text: "葡萄牙在黄金海岸建造埃尔米纳" },
  { y: 1488, text: "迪亚士绕过好望角" },
  { y: 1492, text: "哥伦布为卡斯蒂利亚横渡大西洋" },
  { y: 1498, text: "达·伽马由海路抵达卡利卡特" },
  { y: 1510, text: "阿尔布克尔克攻占果阿" },
  { y: 1521, text: "特诺奇提特兰陷落；麦哲伦死于菲律宾" },
  { y: 1526, text: "巴布尔在帕尼帕特建立莫卧儿帝国" },
  { y: 1545, text: "在波托西发现白银" },
  { y: 1571, text: "西班牙建立马尼拉；大帆船连接阿卡普尔科与亚洲" },
  { y: 1582, text: "叶尔马克的哥萨克越过乌拉尔山进入西伯利亚" },
  { y: 1600, text: "英国东印度公司获颁特许状" },
  { y: 1602, text: "荷兰东印度公司（VOC）成立" },
  { y: 1619, text: "VOC在爪哇建立巴达维亚" },
  { y: 1639, text: "日本驱逐葡萄牙人" },
  { y: 1644, text: "满洲清军攻占北京" },
  { y: 1652, text: "VOC在好望角定居" },
  { y: 1664, text: "英国夺取新尼德兰" },
  { y: 1701, text: "奥塞·图图建立阿散蒂王国" },
  { y: 1736, text: "萨法维王朝灭亡" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: the hubs of the new world economy, rising in their founding years
export const HUBS = [
  { key: 'elmina', name: "埃尔米纳", y: 1482, lon: -1.35, lat: 5.1, pow: 'pt' },
  { key: 'goa', name: "果阿", y: 1510, lon: 73.8, lat: 15.5, pow: 'pt' },
  { key: 'potosi', name: "波托西", y: 1545, lon: -65.75, lat: -19.6, pow: 'es' },
  { key: 'macau', name: "澳门", y: 1557, lon: 113.5, lat: 22.2, pow: 'pt' },
  { key: 'manila', name: 'Manila', y: 1571, lon: 121, lat: 14.6, pow: 'es' },
  { key: 'batavia', name: "巴达维亚", y: 1619, lon: 106.8, lat: -6.2, pow: 'nl' },
  { key: 'jamestown', name: "詹姆斯敦", y: 1607, lon: -76.8, lat: 37.2, pow: 'en' },
  { key: 'quebec', name: "魁北克", y: 1608, lon: -71.2, lat: 46.8, pow: 'fr' },
  { key: 'cape-town', name: "开普敦", y: 1652, lon: 18.4, lat: -33.9, pow: 'nl' },
];

// ---------- 4.1 technology: a caravel running south, its astrolabe finding the latitude ----------
// At an equinox the noon sun stands at the zenith over the equator, so its altitude is 90° − |latitude|: a navigator
// who measured the noon sun with an astrolabe (and a table of the sun's declination on other days) knew his latitude.
export const TECH = { run: RUN, lat0: 38.7, lat1: -34.4 };   // Lisbon to the Cape of Good Hope (34.4° S)
export const techLat = c => sweep(c, TECH.lat0, TECH.lat1, TECH.run);
export const sunAlt = lat => 90 - Math.abs(lat);
export const latText = lat => `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}`;
export const SHIPS = [
  { key: 'caravel', name: "卡拉维尔帆船", when: '1400s', text: "船小而快；三角帆（拉丁帆）使它能迎风斜行" },
  { key: 'carrack', name: "克拉克帆船", when: '1400s–1500s', text: "船体庞大，首尾有高大的船楼，挂方帆：适合远航的货船" },
  { key: 'fluyt', name: "福禄特船", when: "约1595年", text: "荷兰的船：细长，所需船员少、成本低，专为运载大宗货物而造" },
];
// where the tools came from
export const ORIGINS = [
  { key: 'compass', name: "磁罗盘", from: "中国（约1100年已用于海上）" },
  { key: 'astrolabe', name: 'astrolabe', from: "来自希腊、继而伊斯兰世界的天文学；1400年代后期出现了较简单的航海版" },
  { key: 'lateen', name: "三角帆（拉丁帆）", from: "印度洋和地中海" },
];

// ---------- 4.2 voyages, on the world map (lon may run past −180: the drawing splits a route at the map's edge) ----------
export const VOY = [
  { key: 'dias', who: "巴尔托洛梅乌·迪亚士", pow: 'Portugal', pal: 'red', years: '1487–1488', y: 1488, what: "绕过好望角", u: [0.02, 0.12],
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "克里斯托弗·哥伦布", pow: "卡斯蒂利亚", pal: 'blue', years: '1492', y: 1492, what: "横渡到加勒比海", u: [0.12, 0.22],
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "约翰·卡博特", pow: "英国", pal: 'dark', years: '1497', y: 1497, what: "抵达纽芬兰或布雷顿角", u: [0.22, 0.3],
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "瓦斯科·达·伽马", pow: 'Portugal', pal: 'red', years: '1497–1499', y: 1498, what: "绕过非洲航行到印度的卡利卡特", u: [0.3, 0.44],
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'magellan', who: "费迪南德·麦哲伦和胡安·塞巴斯蒂安·埃尔卡诺", pow: 'Spain', pal: 'blue', years: '1519–1522', y: 1519, what: "第一次环球航行", u: [0.44, 0.7],
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'hudson', who: "亨利·哈德逊", pow: "荷兰东印度公司", pal: 'dark', years: '1609', y: 1609, what: "寻找通往亚洲的航道；沿哈德逊河上溯", u: [0.7, 0.8],
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const VOY_WIPE = [0.9, 0.98];
export const voyU = (c, i) => { const [a, b] = VOY[i].u; return smooth(a, b, frac(c / RUN)); };
export const voyWipe = c => smooth(...VOY_WIPE, frac(c / RUN));
export const voyNow = c => { const u = frac(c / RUN); let k = 0; VOY.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return VOY[k]; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522

// ---------- 4.3 the Columbian Exchange, worldwide: out of the Americas (red) and into them (blue) ----------
// when: the first sure date or the usual textbook dating (approximate)
export const EXCH = [
  { key: 'pox', name: "天花", to: 'am', when: "1520年，墨西哥", pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'potato', name: "土豆", to: 'ow', when: "1570年代的西班牙", pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "马", to: 'am', when: "1519年的墨西哥；约1700年的大平原", pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'maize', name: 'maize', to: 'ow', when: "1500年代的西非", pts: [[-38.5, -13], [-25, -3], [-10, 3], [-1.35, 5.1]] },
  { key: 'cane', name: "甘蔗", to: 'am', when: "1530年代的巴西", pts: [[6.7, 0.3], [-10, -5], [-25, -8], [-35, -8]] },
  { key: 'cassava', name: 'cassava', to: 'ow', when: "1500年代后期的刚果和安哥拉", pts: [[-38.5, -13], [-15, -12], [5, -9], [13.2, -8.8]] },
  { key: 'rice', name: "稻米（非洲人的技术）", to: 'am', when: "1690年代的卡罗来纳", pts: [[-16, 13], [-35, 20], [-60, 28], [-79.9, 32.8]] },
  { key: 'chili', name: "辣椒", to: 'ow', when: "1500年代的印度和亚洲", pts: [[-38.5, -13], [-15, -30], [18, -38], [45, -20], [65, 5], [73.8, 15.5]] },
  { key: 'fever', name: "黄热病和疟疾", to: 'am', when: "1647年巴巴多斯黄热病疫情", pts: [[-1.35, 5.1], [-30, 10], [-59.6, 13.1]] },
  { key: 'sweet', name: "甘薯", to: 'ow', when: "1590年代的中国福建", pts: [[-99.9, 16.8], [-150, 13], [-210, 13], [-239, 14.6], [-240.7, 24.5]] },
  { key: 'coffee', name: 'coffee', to: 'am', when: "1718年的苏里南；1727年的巴西", pts: [[4.9, 52.4], [-10, 40], [-35, 18], [-55.2, 5.8]] },
];
export const EX_T = { first: 0.03, step: 0.066, fly: 0.1 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const YELLOW_FEVER = 1647;

// ---------- 4.4 maritime empires established: trading posts on the Afro-Eurasian map ----------
// pow as on the cover; end/to: lost to whom (Britannica)
export const POSTS = [
  { key: 'elmina', name: "埃尔米纳", pow: 'pt', y: 1482, lon: -1.35, lat: 5.1, end: 1637, to: "荷兰人" },
  { key: 'sofala', name: "索法拉", pow: 'pt', y: 1505, lon: 34.8, lat: -20.2 },
  { key: 'mozambique', name: "莫桑比克", pow: 'pt', y: 1507, lon: 40.7, lat: -15.0 },
  { key: 'goa', name: "果阿", pow: 'pt', y: 1510, lon: 73.8, lat: 15.5 },
  { key: 'malacca', name: "马六甲", pow: 'pt', y: 1511, lon: 102.25, lat: 2.2, end: 1641, to: "荷兰人" },
  { key: 'hormuz', name: "霍尔木兹", pow: 'pt', y: 1515, lon: 56.3, lat: 27.1, end: 1622, to: "萨法维波斯" },
  { key: 'colombo', name: "科伦坡", pow: 'pt', y: 1517, lon: 79.9, lat: 6.9, end: 1656, to: "荷兰人" },
  { key: 'diu', name: "第乌", pow: 'pt', y: 1535, lon: 71, lat: 20.7 },
  { key: 'macau', name: "澳门", pow: 'pt', y: 1557, lon: 113.5, lat: 22.2 },
  { key: 'manila', name: 'Manila', pow: 'es', y: 1571, lon: 121, lat: 14.6 },
  { key: 'luanda', name: "罗安达", pow: 'pt', y: 1576, lon: 13.2, lat: -8.8 },
  { key: 'mombasa', name: "蒙巴萨", pow: 'pt', y: 1593, lon: 39.7, lat: -4.05, end: 1698, to: "阿曼" },   // Fort Jesus
  { key: 'ambon', name: "安汶", pow: 'nl', y: 1605, lon: 128.2, lat: -3.7 },
  { key: 'surat', name: "苏拉特", pow: 'en', y: 1613, lon: 72.8, lat: 21.2 },      // the English factory, by the Mughal emperor's leave
  { key: 'batavia', name: "巴达维亚", pow: 'nl', y: 1619, lon: 106.8, lat: -6.2 },
  { key: 'zeelandia-taiwan', name: "热兰遮（台湾）", pow: 'nl', y: 1624, lon: 120.2, lat: 23, end: 1662, to: "郑成功（国姓爷）" },
  { key: 'madras', name: "马德拉斯", pow: 'en', y: 1639, lon: 80.3, lat: 13.1 },
  { key: 'dejima', name: "出岛", pow: 'nl', y: 1641, lon: 129.87, lat: 32.74 },  // the one Dutch post Japan allowed
  { key: 'cape-town', name: "开普敦", pow: 'nl', y: 1652, lon: 18.4, lat: -33.9 },
  { key: 'bombay', name: "孟买", pow: 'en', y: 1668, lon: 72.9, lat: 19.1 },     // Portuguese dowry to Charles II, 1661; to the company, 1668
  { key: 'pondicherry', name: "本地治里", pow: 'fr', y: 1674, lon: 79.8, lat: 11.9 },
  { key: 'calcutta', name: "加尔各答", pow: 'en', y: 1690, lon: 88.4, lat: 22.6 },
];
export const POSTS_T = { run: RUN, from: 1480, to: 1750 };
export const postYear = c => POSTS_T.from + (POSTS_T.to - POSTS_T.from) * arc(frac(c / POSTS_T.run), 0.03, 0.82, 0.9);
export const postNow = y => { let p = null; for (const v of POSTS) if (v.y <= y + 1e-6) p = v; return p; };
export const postsHeld = (y, pow) => POSTS.filter(p => (pow.includes(p.pow)) && p.y <= y && !(p.end && p.end <= y)).length;
// the African and Asian states that set the terms (dark)
export const STATES = [
  { key: 'kongo', name: "刚果王国", d0: 1400, sub: "其国王恩津加·恩库武于1491年受洗；阿方索一世（在位约1506–1543）是天主教统治者", seed: [14.3, -5.9],
    where: t => (t.country === 'Angola' && t.lat > -9.5 && t.lon < 17) || (t.country === 'Dem. Rep. Congo' && t.lat < -4 && t.lon < 16.5) },
  { key: 'asante', name: "阿散蒂", d0: 1701, sub: "由奥塞·图图约于1701年建立；靠黄金和奴隶贸易致富", seed: [-1.6, 6.7],
    where: t => t.country === 'Ghana' && t.lat > 5.5 && t.lat < 9 },
  { key: 'japan', name: "德川时代的日本", d0: 1633, sub: "1633–1639年的锁国令：禁止基督教，驱逐葡萄牙人", seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { key: 'china', name: "明朝和清朝中国", d0: 1400, sub: "只在国家规定的条件下允许贸易；白银大量涌入", seed: [116.4, 39.9], where: t => t.country === 'China' },
];
export const JAPAN = { christianBan: 1614, edicts: [1633, 1639], portugueseOut: 1639, dejima: 1641 };
export const CHINA = { haijinLifted: 1567, qing: 1644, kangxiOpen: 1684, canton: 1757 };   // Ming eased the sea ban 1567; Kangxi reopened trade 1684; the Canton system 1757
// the two fleets on the map: the Portuguese Carreira da Índia and a VOC ship to Batavia
export const LANES = {
  pt: [[-9.4, 38.6], [-18, 20], [-16, 0], [-5, -25], [15, -38], [32, -32], [40.7, -15.0], [55, -3], [73.8, 15.5]],
  nl: [[4.5, 53], [-8, 47], [-18, 20], [-14, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2]],
};
export const LANE_PERIOD = 20;   // s, out and back: two a run

// ---------- 4.5 maintained and developed: the trade routes of the world economy ----------
export const ROUTES = [
  { key: 'galleon', name: "马尼拉大帆船", pal: 'red', from: "阿卡普尔科", to: 'Manila', period: 20, years: '1565–1815',
    pts: [[-99.9, 16.8], [-130, 13], [-180, 12.5], [-215, 13.4], [-239, 14.6], [-226, 26], [-215, 36], [-180, 41], [-140, 40], [-122, 36], [-110, 24], [-99.9, 16.8]] },
  { key: 'fleet', name: "珍宝船队", pal: 'red', from: "韦拉克鲁斯", to: 'Seville', period: 20, years: '1560s–1700s',
    pts: [[-96.1, 19.2], [-88, 22.5], [-82.4, 23.4], [-79, 27], [-60, 35], [-30, 38.5], [-6.3, 36.6], [-20, 28], [-45, 18], [-63, 15.5], [-80, 17], [-96.1, 19.2]] },
  { key: 'triangle', name: "大西洋三角贸易", pal: 'blue', from: "欧洲", to: "西非海岸和加勒比海", period: 20, years: '1600s–1700s',
    pts: [[-3, 51], [-12, 40], [-20, 20], [-10, 5], [2.1, 6.0], [-20, 8], [-45, 14], [-76.8, 17.6], [-70, 30], [-45, 42], [-20, 49], [-3, 51]] },
  { key: 'southatl', name: "南大西洋航线", pal: 'blue', from: "罗安达", to: "萨尔瓦多和里约", period: 20, years: '1570s–1800s',
    pts: [[13.2, -8.8], [0, -14], [-20, -16], [-38.5, -13], [-30, -22], [-10, -22], [5, -15], [13.2, -8.8]] },
  { key: 'voc', name: "VOC船只", pal: 'dark', from: "阿姆斯特丹", to: "巴达维亚", period: 40, years: '1602–1799',
    pts: [[4.9, 52.4], [-8, 47], [-20, 20], [-15, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2], [95, 0], [75, -10], [50, -28], [25, -37], [5, -20], [-14, 5], [-25, 30], [-8, 47], [4.9, 52.4]] },
];
// silver on the last legs: Manila's Chinese junks to Fujian, and the Potosí mule trains to the Pacific
// a route's legs: [point index where the leg ends, what it carried]; legOf finds the leg at u (by length, in degrees)
export const LEGS = {
  galleon: [[4, "阿卡普尔科→马尼拉：美洲白银西运"], [11, "马尼拉→阿卡普尔科：中国丝绸和瓷器东运"]],
  fleet: [[6, "韦拉克鲁斯→哈瓦那→塞维利亚：白银运往西班牙"], [11, "塞维利亚→韦拉克鲁斯：欧洲货物和人员"]],
  triangle: [[4, "欧洲→西非：布匹、枪支、铁、酒"], [7, "中间航程：被奴役的非洲人被运往加勒比海"], [11, "返程：糖、朗姆酒、烟草"]],
  southatl: [[3, "罗安达→萨尔瓦多：被奴役的非洲人被运往巴西"], [7, "巴西→罗安达：烟草、朗姆酒（卡莎萨）、黄金"]],
  voc: [[9, "阿姆斯特丹→好望角→巴达维亚：白银东运"], [18, "巴达维亚→阿姆斯特丹：胡椒、肉豆蔻、丁香、纺织品"]],
};
const cumOf = pts => pts.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), a), []);
export const routeU = (key, c) => { const r = ROUTES.find(q => q.key === key); return frac(c / r.period + (key === 'southatl' ? 0.5 : 0)); };
export const legOf = (key, c) => {
  const r = ROUTES.find(q => q.key === key), cum = cumOf(r.pts), d = routeU(key, c) * cum[cum.length - 1];
  return LEGS[key].find(([i]) => d <= cum[i] + 1e-9)[1];
};
export const SILVER = { china: [[121, 14.6], [119.5, 19], [118, 24.4]], potosi: [[-65.75, -19.6], [-70.3, -18.5], [-77, -12], [-79.5, 8.9]] };
export const SILVER_T = { period: 10 };
// the global numbers (estimates vary widely)
export const SILVER_FACTS = { potosi: 1545, zacatecas: 1546, singleWhip: 1581, americasShare: "约80%", manilaFounded: 1571 };
export const COMPANIES = [
  { key: 'eic', name: "英国东印度公司", chartered: 1600, date: "1600年12月31日", end: 1874 },
  { key: 'voc', name: "荷兰东印度公司（VOC）", chartered: 1602, date: "1602年3月20日", end: 1799, capital: "6.4百万荷兰盾" },
  { key: 'hbc', name: "哈德逊湾公司", chartered: 1670, date: "1670年5月2日", end: null },
  { key: 'cif', name: "法国东印度公司", chartered: 1664, date: '1664', end: 1769 },
];
// the period's coerced labor systems (4.5)
export const LABOR = [
  { key: 'chattel', name: "动产奴隶制", where: "巴西、加勒比海、美国南部", who: "被奴役的非洲人及其子女，被当作财产占有" },
  { key: 'mita', name: "米塔", where: "安第斯（波托西），自1573年起", who: "轮流征调土著男子；由印加的劳役税改造而来" },
  { key: 'encomienda', name: 'encomienda', where: "西属美洲，1500年代", who: "向受封者缴纳贡赋并服劳役的土著居民" },
  { key: 'hacienda', name: 'hacienda', where: "西属美洲，1600年代起", who: "大庄园；土著和混血劳工，常因债务而被束缚" },
  { key: 'indenture', name: "契约仆役制", where: "英国殖民地", who: "为抵偿船费而劳动四至七年的欧洲人" },
];

// ---------- 4.6 challenges to state power: a chart of years, revolts above the line, wars between states below ----------
export const CHAL = { run: RUN, from: 1500, to: 1750 };   // nothing on the chart starts before 1514
export const chalYear = c => CHAL.from + (CHAL.to - CHAL.from) * arc(frac(c / CHAL.run), 0.03, 0.85, 0.9);
// internal: a = start, b = end (Britannica). against: the state challenged
export const REVOLTS = [
  { key: 'palmares', a: 1605, b: 1694, name: "帕尔马雷斯", against: "葡属巴西", text: "巴西由逃亡奴隶建立的逃奴国家，1694年被摧毁" },
  { key: 'nzinga', a: 1624, b: 1663, name: "恩津加女王", against: 'Portugal', text: "恩东戈和马坦巴的恩津加在安哥拉抵抗葡萄牙，1620年代–1663年" },
  { key: 'lizicheng', a: 1630, b: 1645, name: "李自成", against: "明朝", text: "农民起义领袖李自成攻占北京，1644年；明朝末代皇帝自缢" },
  { key: 'shimabara', a: 1637, b: 1638, name: "岛原", against: "德川幕府", text: "日本一场以基督徒为主的农民起义，1638年被镇压" },
  { key: 'fronde', a: 1648, b: 1653, name: "投石党之乱", against: "法国王室", text: "贵族和巴黎高等法院反对年幼的路易十四的政府" },
  { key: 'khmel', a: 1648, b: 1657, name: "赫梅利尼茨基", against: 'Poland–Lithuania', text: "博赫丹·赫梅利尼茨基领导的乌克兰哥萨克起义" },
  { key: 'razin', a: 1670, b: 1671, name: "斯捷潘·拉辛", against: "沙皇", text: "哥萨克和农民在伏尔加河沿岸起义；拉辛于1671年被处决" },
  { key: 'metacom', a: 1675, b: 1676, name: "梅塔科姆战争", against: "新英格兰", text: "万帕诺亚格人首领梅塔科姆（菲利普王）反抗英国殖民地" },
  { key: 'pueblo', a: 1680, b: 1692, name: "普韦布洛起义", against: "西属新墨西哥", text: "在波佩的领导下，普韦布洛人赶走了西班牙人，西班牙人于1692年卷土重来" },
  { key: 'maratha', a: 1674, b: 1707, name: "马拉塔人", against: "莫卧儿人", text: "西瓦吉于1674年加冕；奥朗则布在德干的战争拖垮了帝国，直到1707年" },
  { key: 'maroon', a: 1728, b: 1739, name: "牙买加的逃奴", against: "英属牙买加", text: "第一次逃奴战争以承认逃奴村镇的条约告终" },
];
// external: rivalries and wars between states
export const WARS = [
  { key: 'chaldiran', a: 1514, b: 1515, name: "查尔迪兰", text: "奥斯曼的火炮击败萨法维人，1514年" },
  { key: 'ottsaf', a: 1532, b: 1555, name: "奥斯曼—萨法维战争", text: "争夺伊拉克和高加索的战争；1555年的阿马西亚和约" },
  { key: 'armada', a: 1585, b: 1604, name: "英西战争", text: "西班牙无敌舰队失败，1588年" },
  { key: 'imjin', a: 1592, b: 1598, name: "壬辰战争", text: "丰臣秀吉入侵朝鲜；朝鲜和明朝把日本赶了出去" },
  { key: 'dutchpt', a: 1602, b: 1663, name: "荷葡战争", text: "VOC夺取葡萄牙从埃尔米纳到马六甲和锡兰的据点" },
  { key: 'thirty', a: 1618, b: 1648, name: "三十年战争", text: "欧洲的宗教与王朝战争，以《威斯特伐利亚和约》告终" },
  { key: 'ottsaf2', a: 1623, b: 1639, name: "奥斯曼—萨法维", text: "1639年的《祖哈布条约》确定了一条接近今天伊朗—伊拉克边界的国界线" },
  { key: 'qing', a: 1644, b: 1683, name: "清朝征服", text: "满洲人攻占北京（1644年）和台湾（1683年）" },
  { key: 'kandahar', a: 1649, b: 1653, name: "莫卧儿—萨法维", text: "莫卧儿与萨法维争夺坎大哈的战争" },
  { key: 'anglodutch', a: 1652, b: 1674, name: "英荷战争", text: "三次争夺贸易的海战，1652–1654年、1665–1667年、1672–1674年" },
  { key: 'vienna', a: 1683, b: 1699, name: "大土耳其战争", text: "奥斯曼围攻维也纳失败，1683年；1699年失去匈牙利" },
];
export const chalNow = y => { const on = [...REVOLTS, ...WARS].filter(e => e.a <= y && y <= e.b + 0.5); return on; };

// ---------- 4.7 social hierarchies: three states, each a stepped pyramid (rulers, the group used but held down, the many) ----------
export const HIER = { run: RUN };
export const PYRAMIDS = [
  { key: 'qing', name: "清朝中国", tiers: [
    { name: "汉族农民、工匠和商人", short: "占多数的汉人", pal: 'paper', n: 14 },
    { name: "汉族士大夫官员", short: "汉族官员", pal: 'blue', n: 8 },
    { name: "满洲皇帝和八旗", short: "满洲统治者", pal: 'red', n: 3 }] },
  { key: 'ottoman', name: "奥斯曼帝国", tiers: [
    { name: "拉亚（reaya）：纳税的农民和城镇居民", short: "拉亚（纳税人）", pal: 'paper', n: 14 },
    { name: "基督教和犹太教米利特：商人、银行家、翻译", short: "米利特", pal: 'blue', n: 8 },
    { name: "苏丹与阿斯克里（askeri）：官员、近卫军、乌理玛", short: "苏丹与阿斯克里", pal: 'red', n: 3 }] },
  { key: 'spain', name: "西属美洲", tiers: [
    { name: "土著居民、混血者、被奴役的非洲人", short: "卡斯塔、印第奥人、奴隶", pal: 'paper', n: 14 },
    { name: "克里奥尔人：在美洲出生的西班牙人", short: 'criollos', pal: 'blue', n: 8 },
    { name: "半岛人：在西班牙出生的西班牙人", short: 'peninsulares', pal: 'red', n: 3 }] },
];
export const tierU = (c, i) => { const u = frac(c / HIER.run); return smooth(0.03 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.93, 0.99, u)); };
// a climber: one of the middle tier steps toward the top and is turned back, four times a run
export const CLIMB = 10;
export const climbU = c => { const u = frac(c / CLIMB); return smooth(0.1, 0.45, u) * (1 - smooth(0.6, 0.9, u)); };
export const MANCHU = { share: "大约2%" };   // of Qing China's people: estimates vary

// ---------- 4.8 continuity and change: the Atlantic slave trade grows; the land empires endure ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, legacy.slavevoyages.org)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844],
  [1626, 1650, 315050], [1651, 1675, 488065], [1676, 1700, 719675], [1701, 1725, 1088909], [1726, 1750, 1471725]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337;   // 1501–1875, the same estimates
// whole-trade totals by the flag of the carrying ship, 1501–1875 (same source)
export const FLAGS = [["葡萄牙和巴西", 5848266], ["大不列颠", 3259441], ['France', 1381404], ["西班牙和乌拉圭", 1061524], ["荷兰", 554336], ["美国", 305326], ["丹麦和波罗的海", 111040]];
export const CC = { run: RUN, from: 1450, to: 1750 };
export const ccYear = c => CC.from + (CC.to - CC.from) * arc(frac(c / CC.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => { const r = EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999); return r || null; };
// the states and companies, as rows on the chart (founding and end, Britannica); kind: land (dark) or sea (blue)
export const DYNASTIES = [
  { name: "奥斯曼帝国", a: 1299, b: 1922, kind: 'land' },
  { name: "萨法维波斯", a: 1501, b: 1736, kind: 'land' },
  { name: "莫卧儿帝国", a: 1526, b: 1857, kind: 'land' },
  { name: "明", a: 1368, b: 1644, kind: 'land' },
  { name: "清", a: 1644, b: 1912, kind: 'land' },
  { name: "德川幕府", a: 1603, b: 1868, kind: 'land' },
  { name: "葡属印度国", a: 1505, b: 1961, kind: 'sea' },
  { name: "英国东印度公司", a: 1600, b: 1874, kind: 'sea' },
  { name: "荷兰东印度公司", a: 1602, b: 1799, kind: 'sea' },
];
