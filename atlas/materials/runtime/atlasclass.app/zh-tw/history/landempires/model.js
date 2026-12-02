// Land-based empires, c. 1450–1750: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard
// textbook chronology; areas: Taagepera's estimates as tabulated in Wikipedia's "List of largest empires"; Russia's
// population: Wikipedia, "Tsardom of Russia". The territories are schematic: regions of rule by modern country and a
// few lines of latitude and longitude, each spreading from a seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1750, examShare: '12–15%' };

// ---------- the five empires (pow keys) and their rulers ----------
export const EMP = {
  ot: { name: "鄂圖曼", full: "鄂圖曼帝國", capital: "伊斯坦堡", faith: "遜尼派伊斯蘭", pal: 'red' },
  sa: { name: "薩法維", full: "薩法維帝國", capital: "大不里士，接著是加茲溫，然後是伊斯法罕", faith: "什葉派（十二伊瑪目派）伊斯蘭", pal: 'red' },
  mu: { name: "蒙兀兒", full: "蒙兀兒帝國", capital: "阿格拉、法塔赫布爾·西克里、拉合爾、德里", faith: "遜尼派伊斯蘭（多數人口為印度教徒）", pal: 'red' },
  qi: { name: "清", full: "清帝國", capital: "北京", faith: "儒家國家；滿洲統治者，藏傳佛教的支持者", pal: 'blue' },
  ru: { name: "俄羅斯", full: "俄羅斯（莫斯科公國，之後是俄羅斯帝國）", capital: "莫斯科，之後是聖彼得堡", faith: "東正教", pal: 'dark' },
};
export const RULERS = {
  mehmed: { name: "穆罕默德二世", r: [1451, 1481], emp: 'ot' }, selim: { name: "塞利姆一世", r: [1512, 1520], emp: 'ot' }, suleyman: { name: "蘇萊曼一世", r: [1520, 1566], emp: 'ot' },
  ismail: { name: "伊斯瑪儀一世", r: [1501, 1524], emp: 'sa' }, abbas: { name: "阿拔斯一世", r: [1588, 1629], emp: 'sa' },
  babur: { name: "巴布爾", r: [1526, 1530], emp: 'mu' }, akbar: { name: "阿克巴", r: [1556, 1605], emp: 'mu' }, shahjahan: { name: "沙賈汗", r: [1628, 1658], emp: 'mu' }, aurangzeb: { name: "奧朗則布", r: [1658, 1707], emp: 'mu' },
  kangxi: { name: "康熙", r: [1661, 1722], emp: 'qi' }, qianlong: { name: "乾隆", r: [1735, 1796], emp: 'qi' },
  ivan3: { name: "伊凡三世", r: [1462, 1505], emp: 'ru' }, ivan4: { name: "伊凡四世", r: [1533, 1584], emp: 'ru' }, peter: { name: "彼得一世", r: [1682, 1725], emp: 'ru' },
};
export const reign = k => `${RULERS[k].r[0]}–${RULERS[k].r[1]}`;

// ---------- the period's events (pow: who acted) ----------
export const EVENTS = [
  { y: 1453, pow: 'ot', short: "君士坦丁堡", text: "君士坦丁堡陷落於穆罕默德二世的大砲之下" },
  { y: 1480, pow: 'ru', short: "烏格拉河", text: "伊凡三世終止向金帳汗國進貢" },
  { y: 1501, pow: 'sa', short: "伊斯瑪儀", text: "伊斯瑪儀一世在大不里士稱王，使伊朗改宗什葉派" },
  { y: 1514, pow: 'ot', short: "恰爾迪蘭", text: "鄂圖曼的火砲在恰爾迪蘭擊敗薩法維王朝" },
  { y: 1517, pow: 'ot', short: "開羅", text: "鄂圖曼帝國征服馬木留克王朝統治的埃及" },
  { y: 1526, pow: 'mu', short: "帕尼帕特", text: "巴布爾在帕尼帕特獲勝；鄂圖曼人在莫哈奇獲勝" },
  { y: 1529, pow: 'ot', short: "維也納", text: "蘇萊曼圍攻維也納失敗" },
  { y: 1547, pow: 'ru', short: 'tsar', text: "伊凡四世加冕為沙皇" },
  { y: 1552, pow: 'ru', short: "喀山", text: "伊凡四世攻下喀山（1556年攻下阿斯特拉罕）" },
  { y: 1556, pow: 'mu', short: "阿克巴", text: "阿克巴成為蒙兀兒皇帝" },
  { y: 1582, pow: 'ru', short: "西伯利亞", text: "葉爾馬克的哥薩克人攻下西伯利亞" },
  { y: 1598, pow: 'sa', short: "伊斯法罕", text: "阿拔斯一世定都伊斯法罕" },
  { y: 1616, pow: 'qi', short: "後金", text: "努爾哈赤建立滿洲人的後金" },
  { y: 1639, pow: 'ru', short: "太平洋", text: "哥薩克人抵達太平洋" },
  { y: 1644, pow: 'qi', short: "北京", text: "滿洲人攻占北京：清朝建立" },
  { y: 1654, pow: 'ru', short: "佩列亞斯拉夫", text: "烏克蘭的哥薩克人臣服於沙皇" },
  { y: 1683, pow: 'qi', short: "台灣", text: "清朝收復臺灣；鄂圖曼帝國圍攻維也納失敗" },
  { y: 1689, pow: 'ru', short: "尼布楚", text: "《尼布楚條約》：俄國與清朝的邊界" },
  { y: 1699, pow: 'ot', short: "卡洛維茨", text: "《卡洛維茨條約》：鄂圖曼帝國割讓匈牙利" },
  { y: 1707, pow: 'mu', short: "奧朗則布", text: "奧朗則布去世；蒙兀兒帝國衰落" },
  { y: 1721, pow: 'ru', short: 'empire', text: "彼得一世宣布成立俄羅斯帝國" },
  { y: 1722, pow: 'sa', short: "阿富汗人", text: "阿富汗叛軍攻占伊斯法罕" },
  { y: 1736, pow: 'sa', short: "納迪爾", text: "納迪爾沙終結薩法維王朝" },
  { y: 1739, pow: 'mu', short: "卡爾納爾", text: "納迪爾沙洗劫德里" },
];
export const ev = s => EVENTS.find(e => e.short === s).y;
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };

// ---------- the regions each empire ruled (where: on a hex tile { country, lon, lat }). end: the years it was lost ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
export const RULE = [
  // Ottoman
  { pow: 'ot', name: "君士坦丁堡", d0: 1453, d1: 1453.5, seed: [28.98, 41.01], near: 0.8 },
  { pow: 'ot', name: "安那托利亞西部與色雷斯", d0: 1400, d1: 1400, seed: [29, 40], where: t => t.country === 'Turkey' && t.lon < 32.5 },
  { pow: 'ot', name: "保加利亞、馬其頓與希臘", d0: 1400, d1: 1400, seed: [25, 42], where: is("保加利亞", "馬其頓", "希臘") },
  { pow: 'ot', name: "塞爾維亞、波士尼亞與蒙特內哥羅", d0: 1455, d1: 1499, seed: [20.9, 44.66], where: is("塞爾維亞", "科索沃", "波士尼亞與赫塞哥維納", "蒙特內哥羅") },
  { pow: 'ot', name: "安那托利亞中部", d0: 1461, d1: 1474, seed: [32.5, 37.9], where: t => t.country === 'Turkey' && t.lon < 38 },
  { pow: 'ot', name: "阿爾巴尼亞", d0: 1468, d1: 1479, seed: [19.8, 41.3], where: is("阿爾巴尼亞") },
  { pow: 'ot', name: "克里米亞（附庸汗國）", d0: 1475, d1: 1476, seed: [35.38, 45.03], where: t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5 },
  { pow: 'ot', name: "瓦拉幾亞與摩爾達維亞（附庸）", d0: 1476, d1: 1541, seed: [26.1, 44.4], where: is("羅馬尼亞", "摩爾多瓦") },
  { pow: 'ot', name: "安那托利亞東部", d0: 1514, d1: 1516, seed: [38, 38.5], where: is('Turkey') },
  { pow: 'ot', name: "敘利亞與巴勒斯坦", d0: 1516, d1: 1517, seed: [37.16, 36.2], where: is("敘利亞", "黎巴嫩", "以色列", "巴勒斯坦", "約旦") },
  { pow: 'ot', name: "埃及", d0: 1517, d1: 1517.6, seed: [31.24, 30.04], where: is("埃及") },
  { pow: 'ot', name: "漢志（麥加與麥地那）", d0: 1517, d1: 1518, seed: [39.8, 21.4], where: t => t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19 && t.lat < 29 },
  { pow: 'ot', name: "阿爾及爾", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ot', name: 'Hungary', d0: 1526, d1: 1541, e0: 1686, e1: 1699, seed: [18.68, 45.99], where: t => t.country === 'Hungary' && !(t.lat > 47.6 && t.lon < 19.5) },
  { pow: 'ot', name: "伊拉克", d0: 1534, d1: 1546, seed: [44.37, 33.31], where: is("伊拉克") },
  { pow: 'ot', name: 'Yemen', d0: 1538, d1: 1547, e0: 1630, e1: 1636, seed: [45.03, 12.8], where: t => t.country === 'Yemen' && t.lon < 46 },
  { pow: 'ot', name: "的黎波里", d0: 1551, d1: 1556, seed: [13.19, 32.89], where: t => t.country === 'Libya' && t.lat > 30 },
  { pow: 'ot', name: "賽普勒斯", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("賽普勒斯", "北賽普勒斯") },
  { pow: 'ot', name: "突尼斯", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("突尼西亞") },
  // Safavid
  { pow: 'sa', name: 'Iran', d0: 1501, d1: 1510, e0: 1722, e1: 1736, seed: [46.29, 38.08], where: is('Iran', "亞塞拜然", "亞美尼亞") },
  { pow: 'sa', name: "伊拉克", d0: 1508, d1: 1509, e0: 1534, e1: 1535, seed: [44.37, 33.31], where: is("伊拉克") },
  { pow: 'sa', name: "赫拉特", d0: 1510, d1: 1511, e0: 1717, e1: 1722, seed: [62.2, 34.35], where: t => t.country === 'Afghanistan' && t.lon < 64.5 },
  // Mughal
  { pow: 'mu', name: "喀布爾", d0: 1504, d1: 1505, e0: 1738, e1: 1740, seed: [69.17, 34.53], where: t => t.country === 'Afghanistan' && t.lon > 67.5 && t.lat > 33.3 },
  { pow: 'mu', name: "古吉拉特", d0: 1572, d1: 1573, e0: 1730, e1: 1750, seed: [72.58, 23.02], where: t => t.country === 'India' && t.lon < 73.8 && t.lat >= 20 && t.lat < 24.2 },
  { pow: 'mu', name: "喀什米爾", d0: 1586, d1: 1587, seed: [74.8, 34.08], where: t => ['India', 'Pakistan', "錫亞琴冰川"].includes(t.country) && t.lat >= 33 && t.lon < 76.5 },
  { pow: 'mu', name: "旁遮普、德里與阿格拉", d0: 1526, d1: 1530, seed: [76.97, 29.39], where: t => (t.country === 'India' && IN(t, 70.5, 80.5, 26, 33)) || (t.country === 'Pakistan' && t.lon >= 69.5 && t.lat >= 28.5 && t.lat < 33) },
  { pow: 'mu', name: "拉吉普塔納與馬爾瓦", d0: 1558, d1: 1570, e0: 1730, e1: 1750, seed: [74.64, 26.45], where: t => t.country === 'India' && IN(t, 68, 80.5, 22, 26) },
  { pow: 'mu', name: "孟加拉與比哈爾", d0: 1574, d1: 1576, e0: 1717, e1: 1740, seed: [85.1, 25.6], where: t => t.country === 'Bangladesh' || (t.country === 'India' && t.lon >= 80.5 && t.lon < 92 && t.lat >= 21.5 && !(t.lat > 26.2 && t.lon > 89.6)) },
  { pow: 'mu', name: "信德", d0: 1591, d1: 1592, e0: 1739, e1: 1745, seed: [67.9, 24.75], where: t => t.country === 'Pakistan' && t.lat < 28.5 && t.lon >= 66.5 },
  { pow: 'mu', name: "奧里薩", d0: 1590, d1: 1592, e0: 1741, e1: 1750, seed: [85.8, 20.3], where: t => t.country === 'India' && IN(t, 81, 88, 17.5, 21.5) },
  { pow: 'mu', name: "坎德什與貝拉爾", d0: 1595, d1: 1601, e0: 1724, e1: 1740, seed: [76.23, 21.31], where: t => t.country === 'India' && t.lat >= 19 && t.lat < 22 && t.lon < 81 },
  { pow: 'mu', name: "艾哈邁德訥格爾", d0: 1633, d1: 1636, e0: 1724, e1: 1740, seed: [74.74, 19.09], where: t => t.country === 'India' && t.lat >= 17.5 && t.lat < 19 && t.lon < 81 },
  { pow: 'mu', name: "比賈布爾與戈爾康達", d0: 1686, d1: 1687, e0: 1724, e1: 1740, seed: [75.71, 16.83], where: t => t.country === 'India' && t.lat >= 14 && t.lat < 17.5 },
  { pow: 'mu', name: "卡納蒂克", d0: 1690, d1: 1700, e0: 1724, e1: 1740, seed: [79.4, 12.25], where: t => t.country === 'India' && t.lat >= 10.5 && t.lat < 14 },
  // Qing
  { pow: 'qi', name: "滿洲", d0: 1616, d1: 1640, seed: [124.83, 41.7], where: t => (t.country === 'China' && t.lon >= 119 && t.lat >= 40.5) || (t.country === 'Russia' && t.lon >= 121 && t.lat < 54) },
  { pow: 'qi', name: "內蒙古", d0: 1632, d1: 1636, seed: [111.7, 40.8], where: t => t.country === 'China' && t.lat >= 40.5 && t.lon >= 106 },
  { pow: 'qi', name: "中國本部（明朝舊地）", d0: 1644, d1: 1662, seed: [116.4, 39.9], where: t => t.country === 'China' && t.lat < 40.5 && (t.lon >= 103 || (t.lon >= 98 && t.lat >= 36) || (t.lon >= 97.5 && t.lat < 29)) },
  { pow: 'qi', name: "台灣", d0: 1683, d1: 1684, seed: [120.2, 23], where: is("台灣") },
  { pow: 'qi', name: "蒙古（喀爾喀）", d0: 1688, d1: 1697, seed: [113, 46.5], where: is("蒙古") },
  { pow: 'qi', name: "西藏（保護國）", d0: 1720, d1: 1721, seed: [91.1, 29.65], where: t => t.country === 'China' && t.lat < 32 && t.lon >= 78 && t.lon < 103 },
  { pow: 'qi', name: "青海", d0: 1723, d1: 1724, seed: [101.78, 36.62], where: t => t.country === 'China' && t.lat < 39 && t.lon >= 89 && t.lon < 103 },
  // Russia (Kaliningrad, Prussian then, is left out)
  { pow: 'ru', name: "莫斯科公國", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && IN(t, 33, 44, 53.5, 57.5) },
  { pow: 'ru', name: "伊凡三世的擴張：諾夫哥羅德、特維爾與北方", d0: 1462, d1: 1505, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 50 && t.lat >= 52 },
  { pow: 'ru', name: "南部邊疆", d0: 1503, d1: 1600, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 44 && t.lat >= 50 },
  { pow: 'ru', name: "喀山與阿斯特拉罕", d0: 1552, d1: 1557, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon >= 44 && t.lon < 56 && t.lat >= 45 },
  { pow: 'ru', name: "西西伯利亞", d0: 1582, d1: 1600, seed: [68.25, 58.2], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 75 && t.lat >= 55 },
  { pow: 'ru', name: "中西伯利亞", d0: 1604, d1: 1630, seed: [84.95, 56.5], where: t => t.country === 'Russia' && t.lon >= 75 && t.lon < 100 && t.lat >= 52 },
  { pow: 'ru', name: "東西伯利亞，直抵太平洋", d0: 1632, d1: 1649, seed: [129.7, 62], where: t => t.country === 'Russia' && t.lon >= 110 && t.lat >= 54 },
  { pow: 'ru', name: "貝加爾湖", d0: 1640, d1: 1666, seed: [104.3, 52.3], where: t => t.country === 'Russia' && t.lon >= 100 && t.lon < 121 && t.lat >= 49 },
  { pow: 'ru', name: "左岸烏克蘭", d0: 1654, d1: 1667, seed: [31.45, 50.07], where: t => t.country === 'Ukraine' && t.lon >= 31 && t.lat >= 48.5 },
  { pow: 'ru', name: "愛沙尼亞與利沃尼亞", d0: 1710, d1: 1721, seed: [24.75, 59.44], where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lon >= 24.5) },
  { pow: 'ru', name: "南西伯利亞的草原要塞", d0: 1716, d1: 1730, seed: [73.37, 54.98], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 100 && t.lat < 55 },
];
// lifts, so neighbouring empires of one colour still part at an inked step
export const LIFT = { ot: 0.16, sa: 0.3, mu: 0.22, qi: 0.18, ru: 0.12 };

// ---------- the cover: the five empires, year by year ----------
export const EMPS = { run: 36 };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / EMPS.run));
// capitals, rising in the year they became one (Moscow throughout)
export const CAPITALS = [
  { name: "莫斯科", y: 1400, lon: 37.62, lat: 55.75, pow: 'ru' },
  { name: "伊斯坦堡", y: 1453, lon: 28.98, lat: 41.01, pow: 'ot' },
  { name: "大不里士", y: 1501, lon: 46.29, lat: 38.08, end: 1598, pow: 'sa' },
  { name: "伊斯法罕", y: 1598, lon: 51.67, lat: 32.65, end: 1736, pow: 'sa' },
  { name: "阿格拉", y: 1526, lon: 78.01, lat: 27.18, pow: 'mu' },
  { name: "北京", y: 1644, lon: 116.4, lat: 39.9, pow: 'qi' },
  { name: "聖彼得堡", y: 1712, lon: 30.32, lat: 59.94, pow: 'ru' },   // founded 1703; the capital from 1712
];
// the empires standing in a year (an empire stands from its first region's date until its last region is lost)
export const rulingNow = y => Object.keys(EMP).filter(k => RULE.some(r => r.pow === k && r.d0 <= y && (r.e1 === undefined || y < r.e1)));

// ---------- 3.1 the gunpowder battles on the map of the Islamic world ----------
export const GUNS = { run: 36, recoil: 4 };   // a cannon fires every run / 9 s: 4 s
export const gunYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / GUNS.run));
// win: the side that won (pow, or 'na' for Nader Shah); lose: whom it beat
export const BATTLES = [
  { key: 'const', y: 1453, name: "君士坦丁堡", lon: 28.98, lat: 41.01, win: 'ot', lose: "拜占庭帝國", note: "鄂圖曼的火砲，包括奧爾班的巨砲，在圍城約七週後轟開陸牆" },
  { key: 'chaldiran', y: 1514, name: "恰爾迪蘭", lon: 44.0, lat: 39.1, win: 'ot', lose: "薩法維王朝", note: "鄂圖曼的野戰砲與耶尼切里的火繩槍擊潰薩法維騎兵" },
  { key: 'marj', y: 1516, name: "馬爾季達比克", lon: 37.3, lat: 36.5, win: 'ot', lose: "馬木留克王朝", note: "鄂圖曼的火力擊敗馬木留克蘇丹；埃及於次年陷落" },
  { key: 'mohacs', y: 1526, name: "莫哈奇", lon: 18.68, lat: 45.99, win: 'ot', lose: 'Hungary', note: "蘇萊曼的軍隊殲滅匈牙利軍隊；國王路易二世戰死" },
  { key: 'panipat', y: 1526, name: "帕尼帕特", lon: 76.97, lat: 29.39, win: 'mu', lose: "德里蘇丹易卜拉欣·洛迪", note: "巴布爾的野戰砲與火繩槍藏在一排車陣之後，擊敗了人數遠多、擁有戰象的大軍" },
  { key: 'vienna', y: 1529, name: "維也納", lon: 16.37, lat: 48.21, win: null, lose: "鄂圖曼帝國", note: "鄂圖曼的圍城再度失敗，如同1683年的第二次圍城：這是鄂圖曼在歐洲的極限" },
  { key: 'karnal', y: 1739, name: "卡爾納爾", lon: 76.98, lat: 29.69, win: 'na', lose: "蒙兀兒帝國", note: "伊朗的納迪爾沙擊潰蒙兀兒軍隊並洗劫德里" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };

// ---------- 3.2 administration ----------
export const ADMIN = { run: 24, boys: 6, sacks: 3 };   // six boys walk each run; a harvest is split three times a run
export const DEVSHIRME = { firstRecord: 1438, ages: [8, 20], muslimsAdmitted: 1594, endedBy: 1648 };   // levies every few years; Muslims allowed into the corps 1594; Christian levies had lapsed by about the 1640s
export const STATE_SHARE = 1 / 3;   // Akbar's land revenue: one-third of the average produce (the zabt, Todar Mal's survey, c. 1580)
export const TAX = { zabt: 1580, malikane: 1695, kangxiFreeze: 1712, tableOfRanks: 1722, ranks: 14, queue: 1645, versailles: 1682 };
export const TAJ = { from: 1632, to: 1653 };   // the Taj Mahal, Agra: begun 1632, the complex finished about 1653
export const tajYear = c => TAJ.from + (TAJ.to - TAJ.from) * arc(frac(c / ADMIN.run), 0.04, 0.7, 0.9);
export const boyU = (c, k) => frac(c / ADMIN.run + k / ADMIN.boys);
export const sackU = (c, k) => frac(3 * c / ADMIN.run + k / ADMIN.sacks);

// ---------- 3.3 belief systems: the faith of each ruling state, 1490–1650 ----------
export const FAITH = { run: 36, from: 1490, to: 1650 };
export const faithYear = c => FAITH.from + (FAITH.to - FAITH.from) * arc(frac(c / FAITH.run));
// kind: the faith; side: 'new' (red: the breakaways), 'old' (blue: the establishments), 'orth' (dark: Orthodox)
export const CREEDS = {
  protestant: { name: "新教", side: 'new' }, catholic: { name: "天主教", side: 'old' },
  shia: { name: "什葉派伊斯蘭", side: 'new' }, sunni: { name: "遜尼派伊斯蘭", side: 'old' },
  sikh: { name: "錫克教", side: 'new' }, orthodox: { name: "東正教", side: 'orth' },
};
const CATHOLIC = ["西班牙", "葡萄牙", "法國", "義大利", "比利時", "荷蘭", "盧森堡", 'Germany', "奧地利", 'Switzerland', "捷克", "斯洛伐克", "波蘭", "立陶宛", 'Latvia', 'Estonia', "愛爾蘭", 'United Kingdom', "丹麥", "挪威", "瑞典", "芬蘭", "克羅埃西亞", "斯洛維尼亞", 'Hungary'];
export const FAITHS = [
  // the Reformation: Protestant churches established by law, region by region (Peace of Augsburg 1555; the Dutch Republic 1581)
  { creed: 'protestant', name: "薩克森與德國北部", d0: 1517, d1: 1545, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 },
  { creed: 'protestant', name: "蘇黎世、伯恩與日內瓦", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.2) },
  { creed: 'protestant', name: "利沃尼亞（里加、塔林）", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is('Estonia', 'Latvia') },
  { creed: 'protestant', name: "瑞典與芬蘭", d0: 1527, d1: 1540, seed: [18.07, 59.33], where: is("瑞典", "芬蘭") },
  { creed: 'protestant', name: "英國", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'protestant', name: "丹麥與挪威", d0: 1536, d1: 1540, seed: [12.57, 55.68], where: is("丹麥", "挪威") },
  { creed: 'protestant', name: "蘇格蘭", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'protestant', name: "荷蘭共和國", d0: 1572, d1: 1581, seed: [4.9, 52.37], where: is("荷蘭") },
  { creed: 'catholic', name: "天主教歐洲", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => CATHOLIC.includes(t.country) && !(t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) },
  // Shia Iran: Ismail's conversion of a mostly Sunni country, from Tabriz
  { creed: 'shia', name: "薩法維王朝統治的伊朗", d0: 1501, d1: 1512, seed: [46.29, 38.08], where: is('Iran', "亞塞拜然") },
  // the Punjab, where Guru Nanak taught (from about 1499) and Amritsar's Harmandir Sahib received the Adi Granth (1604)
  { creed: 'sikh', name: "旁遮普", d0: 1499, d1: 1604, seed: [75.0, 31.9], where: t => ['India', 'Pakistan'].includes(t.country) && IN(t, 71.5, 77.5, 29.5, 32.8) },
  { creed: 'sunni', name: "鄂圖曼領地", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "希臘", "保加利亞", "馬其頓", "塞爾維亞", "科索沃", "波士尼亞與赫塞哥維納", "阿爾巴尼亞", "蒙特內哥羅", "敘利亞", "黎巴嫩", "以色列", "巴勒斯坦", "約旦", "伊拉克", "埃及", 'Libya', "突尼西亞", 'Algeria', "賽普勒斯", "北賽普勒斯"].includes(t.country) || (t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { creed: 'sunni', name: "薩法維王朝以前的伊朗", d0: 1400, d1: 1400, e0: 1501, e1: 1512, seed: [46.29, 38.08], where: is('Iran', "亞塞拜然") },
  { creed: 'sunni', name: "摩洛哥、阿拉伯與中亞", d0: 1400, d1: 1400, seed: [-6.8, 34], where: is("摩洛哥", "西撒哈拉", 'Saudi Arabia', 'Yemen', "阿曼", "阿拉伯聯合大公國", "卡達", "科威特", "烏茲別克", "土庫曼", "塔吉克", "吉爾吉斯", 'Afghanistan') },
  { creed: 'sunni', name: "蒙兀兒（先前的德里）領地", d0: 1400, d1: 1400, seed: [77.2, 28.6], where: t => t.country === 'Bangladesh' || t.country === 'Pakistan' || (t.country === 'India' && t.lat >= 21.5 && t.lon < 92 && !(t.lat > 26.2 && t.lon > 89.6) && !(t.lat > 33 && t.lon > 76.5)) },
  { creed: 'orthodox', name: 'Russia', d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 60 && t.lat >= 50 },
  { creed: 'orthodox', name: "瓦拉幾亞與摩爾達維亞", d0: 1400, d1: 1400, seed: [26.1, 44.4], where: is("羅馬尼亞", "摩爾多瓦") },
];
// the places the page names, rising as the year reaches them
export const SITES = [
  { key: 'rome', name: "羅馬", y: 1400, lon: 12.5, lat: 41.9, creed: 'catholic' },
  { key: 'istanbul', name: "伊斯坦堡", y: 1400, lon: 28.98, lat: 41.01, creed: 'sunni' },
  { key: 'tabriz', name: "大不里士", y: 1501, lon: 46.29, lat: 38.08, creed: 'shia' },
  { key: 'wittenberg', name: "維滕貝格", y: 1517, lon: 12.65, lat: 51.87, creed: 'protestant' },
  { key: 'london', name: "倫敦", y: 1534, lon: -0.13, lat: 51.5, creed: 'protestant' },
  { key: 'geneva', name: "日內瓦", y: 1541, lon: 6.14, lat: 46.2, creed: 'protestant' },
  { key: 'trent', name: "特倫托", y: 1545, lon: 11.12, lat: 46.07, creed: 'catholic' },
  { key: 'fatehpur-sikri', name: "法塔赫布爾西格里", y: 1575, lon: 77.67, lat: 27.09, creed: 'sunni' },
  { key: 'amritsar', name: "阿姆利則", y: 1604, lon: 74.87, lat: 31.63, creed: 'sikh' },
];
export const REFORM = { luther: 1517, worms: 1521, augsburg: 1555, trentFrom: 1545, trentTo: 1563, jesuits: 1540, supremacy: 1534, calvin: 1541, nantes: 1598, war: [1618, 1648] };
export const ISLAM = { ismail: 1501, chaldiran: 1514, ibadatKhana: 1575, dinIlahi: 1582, jizyaEnd: 1564, jizyaBack: 1679 };
export const SIKH = { nanak: [1469, 1539], adiGranth: 1604, arjan: 1606, khalsa: 1699 };
export const FAITH_NOW = y => FAITHS.filter(r => r.d0 > 1450 && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);

// ---------- 3.4 comparison: the empires on one strip, and their size ----------
export const COMP = { run: 30, from: 1450, to: 1750 };
export const compYear = c => COMP.from + (COMP.to - COMP.from) * arc(frac(c / COMP.run), 0.03, 0.85, 0.9);
// dynasties' dates (a: founded, b: ended; the strip shows 1450–1750)
export const SPANS = [
  { pow: 'ot', a: 1299, b: 1922, name: "鄂圖曼王朝，約1299–1922年" },
  { pow: 'sa', a: 1501, b: 1736, name: "薩法維王朝，1501–1736年" },
  { pow: 'mu', a: 1526, b: 1857, name: "蒙兀兒王朝，1526–1857年（1540–1555年為蘇爾王朝插曲）" },
  { pow: 'qi', a: 1616, b: 1912, name: "後金自1616年起，1636年改稱清；統治中國，1644–1912年" },
  { pow: 'ru', a: 1400, b: 1917, name: "莫斯科大公，其後為沙皇（自1547年）與皇帝（自1721年），至1917年" },
];
// greatest extent, million km² (Taagepera); Russia's at 1750, a range (14–17) whose middle is drawn
export const AREA = [
  { pow: 'ot', km2: 5.2, y: 1683 }, { pow: 'sa', km2: 2.9, y: 1630 }, { pow: 'mu', km2: 4.0, y: 1690 },
  { pow: 'qi', km2: 14.7, y: 1790 }, { pow: 'ru', km2: 15.5, y: 1750, range: [14, 17] },
];
export const RUSSIA = { area1533: 2.8, area1584: 5.4, pop: [[1500, 6], [1600, 12], [1646, 14], [1719, 15.7]] };   // million km², million people
export const barU = (c, i) => { const u = frac(c / COMP.run); return smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, u) * (1 - smooth(0.92, 0.99, u)); };
