// Consequences of industrialization (AP World History Unit 6), c. 1750–1900: every date, number and name the pages,
// plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes on its scene's run.
// Sources are noted line by line; where historians disagree (deaths, migrant totals, output shares) the pages say
// "about" or "estimates vary". Regions of rule are drawn by modern country, spreading from a seed between two dates:
// a schematic of control, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's year: holds at the start, runs forward, holds at the end, so the loop closes behind the fade
export const yearOf = (c, run, a, b, hold = 0.06) => a + (b - a) * smooth(hold, 0.86, frac(c / run));
const lerpSeries = (S, x) => { if (x <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (x <= S[i][0]) { const [a, p] = S[i - 1], [b, q] = S[i]; return p + (q - p) * (x - a) / (b - a); } return S[S.length - 1][1]; };

export const UNIT = { n: 6, from: 1750, to: 1900, share: '12–15%' };
const C = (...names) => t => names.includes(t.country);

// ---------- the cover and 6.3: the scramble for Africa, 1870–1914 (Britannica, by country) ----------
// pow: br Britain, fr France, ot the other powers (Belgium's king, Germany, Portugal, Italy, Spain). The dates are the
// start of conquest or treaty and the year control was effective; a region's tiles fill from its seed between them.
export const AFR = { run: 30, from: 1870, to: 1914, resFrom: 1850, share1870: 10, share1914: 90 };   // about 10% of Africa under European rule in 1870, about 90% by 1914
export const afrYear = (c, res = 0) => yearOf(c, AFR.run, AFR.from + (AFR.resFrom - AFR.from) * res, AFR.to);
export const AFRICA = [
  // Britain
  { pow: 'br', name: "开普殖民地、纳塔尔，然后是布尔人共和国", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("南非") },
  { pow: 'br', name: "巴苏陀兰（莱索托）", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("莱索托") },
  { pow: 'br', name: "斯威士兰", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "贝专纳兰（博茨瓦纳）", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("博茨瓦纳") },
  { pow: 'br', name: "南罗得西亚（津巴布韦）", d0: 1890, d1: 1897, seed: [29, -21], where: C("津巴布韦") },
  { pow: 'br', name: "北罗得西亚（赞比亚）", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("赞比亚") },
  { pow: 'br', name: "尼亚萨兰（马拉维）", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("马拉维") },
  { pow: 'br', name: "埃及", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("埃及") },
  { pow: 'br', name: "英埃共管苏丹", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("苏丹", "南苏丹") },
  { pow: 'br', name: "乌干达", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("乌干达") },
  { pow: 'br', name: "英属东非（肯尼亚）", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("肯尼亚") },
  { pow: 'br', name: "英属索马里兰", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("索马里兰") },
  { pow: 'br', name: "拉各斯，然后是尼日利亚", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "黄金海岸与阿散蒂（加纳）", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("加纳") },
  { pow: 'br', name: "塞拉利昂", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("塞拉利昂") },
  { pow: 'br', name: "冈比亚", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("冈比亚") },
  // France
  { pow: 'fr', name: "阿尔及利亚", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("阿尔及利亚") },
  { pow: 'fr', name: "突尼斯", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("突尼斯") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "塞内加尔", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("塞内加尔") },
  { pow: 'fr', name: "毛里塔尼亚", d0: 1902, d1: 1912, seed: [-16, 18], where: C("毛里塔尼亚") },
  { pow: 'fr', name: "法属苏丹（马里）", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("马里") },
  { pow: 'fr', name: "几内亚", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("几内亚") },
  { pow: 'fr', name: "科特迪瓦", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("科特迪瓦") },
  { pow: 'fr', name: "上沃尔特（布基纳法索）", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("布基纳法索") },
  { pow: 'fr', name: "达荷美（贝宁）", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("贝宁") },
  { pow: 'fr', name: "尼日尔", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("尼日尔") },
  { pow: 'fr', name: "乍得", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("乍得") },
  { pow: 'fr', name: "乌班吉沙立（中非共和国）", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("中非共和国") },
  { pow: 'fr', name: "法属刚果与加蓬", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("刚果", "加蓬") },
  { pow: 'fr', name: "马达加斯加", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("马达加斯加") },
  { pow: 'fr', name: "法属索马里兰（吉布提）", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("吉布提") },
  // the other powers
  { pow: 'ot', who: "比利时", name: "刚果自由邦（利奥波德二世的），1908年起为比属刚果", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("刚果民主共和国") },
  { pow: 'ot', who: "德国", name: "多哥兰", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("多哥") },
  { pow: 'ot', who: "德国", name: "喀麦隆", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("喀麦隆") },
  { pow: 'ot', who: "德国", name: "德属西南非洲", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("纳米比亚") },
  { pow: 'ot', who: "德国", name: "德属东非", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("坦桑尼亚", "卢旺达", "布隆迪") },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（沿海）", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（内陆）", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "葡萄牙", name: "莫桑比克", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("莫桑比克") },
  { pow: 'ot', who: "葡萄牙", name: "葡属几内亚", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: "意大利", name: "厄立特里亚", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("厄立特里亚") },
  { pow: 'ot', who: "意大利", name: "意属索马里兰", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("索马里") },
  { pow: 'ot', who: "意大利", name: "利比亚（从奥斯曼帝国手中夺取）", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("利比亚") },
  { pow: 'ot', who: "西班牙", name: "西属撒哈拉", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("西撒哈拉") },
  { pow: 'ot', who: "西班牙", name: "摩洛哥北部", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "西班牙", name: "西属几内亚", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("赤道几内亚") },
];
export const INDEPENDENT = ["埃塞俄比亚", "利比里亚"];   // the two African states still independent in 1914
// the African countries (the map also shows southern Europe and Arabia)
export const AFRICAN = ["阿尔及利亚", "突尼斯", 'Morocco', "利比亚", "埃及", "西撒哈拉", "毛里塔尼亚", "马里", "尼日尔", "乍得", "苏丹", "厄立特里亚", "塞内加尔", "布基纳法索", "埃塞俄比亚", "冈比亚", 'Nigeria',
  "喀麦隆", 'Guinea-Bissau', "几内亚", "吉布提", "贝宁", "南苏丹", "索马里", "加纳", "多哥", "索马里兰", "科特迪瓦", "中非共和国", "塞拉利昂", "利比里亚", "肯尼亚",
  "刚果民主共和国", "乌干达", "刚果", "赤道几内亚", "加蓬", "圣多美和普林西比", "卢旺达", "坦桑尼亚", "布隆迪", 'Angola', "赞比亚", "马拉维", "莫桑比克", "马达加斯加", "津巴布韦",
  "纳米比亚", "博茨瓦纳", "南非", 'eSwatini', "莱索托"];
// the scramble's turning points (Britannica)
export const AFR_EVENTS = [
  { y: 1869, text: "苏伊士运河通航" },
  { y: 1879, text: "斯坦利为利奥波德二世圈占刚果" },
  { y: 1882, text: "英国占领埃及" },
  { y: 1884, text: "柏林会议，1884–1885年" },
  { y: 1885, text: "利奥波德二世的刚果自由邦获得承认" },
  { y: 1896, text: "埃塞俄比亚在阿杜瓦击败意大利（3月1日）" },
  { y: 1898, text: "恩图曼战役；法绍达危机" },
  { y: 1899, text: "南非（布尔）战争，1899–1902年" },
  { y: 1908, text: "比利时从利奥波德二世手中接管刚果" },
  { y: 1912, text: "摩洛哥被瓜分；意大利占领利比亚" },
];
export const afrEvent = y => AFR_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const AFR_PLACES = [
  { name: "苏伊士运河", y: 1869, lon: 32.35, lat: 30.6 },
  { name: 'Adwa', y: 1896, lon: 38.9, lat: 14.17 },
  { name: "法绍达", y: 1898, lon: 32.1, lat: 9.9 },
  { name: "金伯利", y: 1871, lon: 24.77, lat: -28.74 },
];
export const BERLIN = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// 6.3: resistance in Africa, each rising in its year (Britannica)
export const RESIST = [
  { key: 'xhosa', name: "科萨人杀牛事件", y: 1856, end: 1857, lon: 27.5, lat: -32.8, kind: 'millenarian', text: "农加乌塞的预言：杀掉牛，死者就会复活，英国人将被一扫而空。数万人因此饿死。" },
  { key: 'zulu', name: "祖鲁王国，伊散德尔瓦纳", y: 1879, lon: 30.65, lat: -28.36, kind: 'direct', text: "祖鲁军队在伊散德尔瓦纳歼灭了一支英军纵队（1879年1月22日）；同年7月英国在乌伦迪获胜。" },
  { key: 'mahdi', name: "马赫迪国家", y: 1881, end: 1898, lon: 32.48, lat: 15.65, kind: 'religious', text: "穆罕默德·艾哈迈德，即马赫迪，把埃及人和英国人赶出苏丹（喀土穆，1885年）；他的国家于1898年在恩图曼覆灭。" },
  { key: 'samori', name: "萨莫里·杜尔", y: 1882, end: 1898, lon: -8.9, lat: 10.6, kind: 'direct', text: "萨莫里·杜尔的瓦苏鲁帝国与法国人作战十六年，直到1898年他被俘。" },
  { key: 'adwa', name: "埃塞俄比亚，阿杜瓦", y: 1896, lon: 38.9, lat: 14.17, kind: 'state', text: "梅内利克二世的军队配有现代步枪，在阿杜瓦击败了意大利：埃塞俄比亚保持了独立。" },
  { key: 'asante', name: "雅·阿散蒂瓦", y: 1900, lon: -1.62, lat: 6.69, kind: 'direct', text: "阿散蒂的太后雅·阿散蒂瓦领导了反抗英国的金凳子战争（1900年）。" },
];
export const resistNow = y => RESIST.filter(r => r.y <= y + 1e-6).pop() || null;

// ---------- 6.1 rationales: Europe's share of the world's land, and the motives ----------
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (including former colonies such as the Americas), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const WHY = { run: 30 };
export const MOTIVES = [
  { key: 'econ', name: "经济", what: "为工业提供原材料、市场和投资场所" },
  { key: 'ideas', name: "意识形态", what: "“教化使命”、传教士、社会达尔文主义" },
  { key: 'nation', name: "民族主义", what: "声望、竞争、港口和煤站" },
  { key: 'tools', name: "手段", what: "轮船、奎宁、后装步枪、马克沁机枪" },
];
export const motiveU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.03 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const motiveNow = c => { const u = frac(c / WHY.run); let k = 0; MOTIVES.forEach((m, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return MOTIVES[k]; };
export const barU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.1 + 0.16 * i, 0.24 + 0.16 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const IDEAS = {
  spencer: { who: "赫伯特·斯宾塞", y: 1864, what: "“适者生存”" },
  kipling: { who: "拉迪亚德·吉卜林", y: 1899, what: "《白人的负担》" },
  ferry: { y: 1885, who: "茹费理" },          // his speech on colonial policy to the Chamber of Deputies, 28 July 1885
  maxim: 1884, quinine: 1820,                      // the Maxim gun demonstrated in 1884; quinine isolated in 1820 (Pelletier and Caventou)
};

// ---------- 6.2 state expansion in Asia and the Pacific, 1750–1914 ----------
// Each area's tiles take the date of the nearest of its seeds (Britannica): British India annexed piece by piece,
// French Indochina, the Dutch East Indies, Russia's Central Asia, Japan's Taiwan and Korea; the Philippines Spanish,
// then American from 1898. pow: br, fr, ot (Netherlands, Russia, Japan, the US), old (Spain and Portugal)
export const ASIA = { run: 30, from: 1750, to: 1914 };
export const asiaYear = c => yearOf(c, ASIA.run, ASIA.from, ASIA.to);
export const ASIA_RULE = [
  { pow: 'br', name: "英属印度", where: C("印度", "巴基斯坦", "孟加拉国"), seeds: [
    [88.4, 22.6, 1757, "孟加拉（普拉西）"], [85.5, 25.5, 1765, "比哈尔"], [80.3, 13.1, 1792, "卡纳蒂克"], [76.6, 12.3, 1799, "迈索尔"], [78.5, 10.5, 1801, "最南端"],
    [77.2, 28.6, 1803, "德里"], [72.9, 19.1, 1818, "马拉塔地区"], [78.2, 22.5, 1818, "印度中部"], [74, 26.5, 1818, "拉其普特纳"], [92, 26.2, 1826, "阿萨姆"],
    [68.4, 25.4, 1843, "信德"], [74.3, 31.5, 1849, "旁遮普"], [75, 34, 1846, "克什米尔"], [81, 26.8, 1856, "奥德"], [70, 31, 1849, "边境地带"]] },
  { pow: 'br', name: "锡兰", where: C("斯里兰卡"), seeds: [[79.9, 6.9, 1796, "锡兰"]] },
  { pow: 'br', name: "缅甸", where: C("缅甸"), seeds: [[93.5, 20.2, 1826, "若开"], [98.4, 14, 1826, "丹那沙林"], [96.2, 16.8, 1852, "下缅甸"], [96.1, 21.9, 1885, "上缅甸"], [97, 25.4, 1886, "北部"]] },
  { pow: 'br', name: "马来亚与婆罗洲", where: t => ["马来西亚", "新加坡", "文莱"].includes(t.country), seeds: [[100.3, 5.4, 1786, "槟城"], [103.8, 1.35, 1819, "新加坡"], [101.7, 3.1, 1874, "马来各邦"], [102.5, 5, 1909, "北部各邦"], [113, 3, 1888, "沙捞越、文莱、北婆罗洲"]] },
  { pow: 'fr', name: "法属印度支那", where: C("越南", "柬埔寨", "老挝"), seeds: [[106.7, 10.8, 1859, "西贡，交趾支那"], [104.9, 11.6, 1863, "柬埔寨"], [107.6, 16.5, 1883, "安南"], [105.8, 21, 1884, "东京（北圻）"], [102.6, 18, 1893, "老挝"]] },
  { pow: 'ot', who: "荷兰", name: "荷属东印度", where: C("印度尼西亚"), seeds: [[106.8, -6.2, 1750, "巴达维亚"], [110.4, -7.5, 1830, "爪哇（爪哇战争之后）"], [100.4, -0.9, 1838, "苏门答腊西部"], [104, -3, 1860, "苏门答腊南部"],
    [113, -1, 1860, "婆罗洲"], [128, -3.5, 1750, "马鲁古群岛"], [120, -2, 1905, "苏拉威西"], [95.3, 5.4, 1904, "亚齐"], [115.2, -8.5, 1908, "巴厘"], [138, -4, 1898, "新几内亚西部"], [121, -9.5, 1910, "小巽他群岛"]] },
  { pow: 'ot', who: "德国与英国", name: "新几内亚", where: C("巴布亚新几内亚"), seeds: [[147, -6, 1884, "新几内亚"]] },
  { pow: 'ot', who: 'Russia', name: "俄属中亚", where: C("哈萨克斯坦", "乌兹别克斯坦", "吉尔吉斯斯坦", "塔吉克斯坦", "土库曼斯坦"), seeds: [[72, 50, 1822, "哈萨克草原"], [76.9, 43.25, 1854, "韦尔尼（阿拉木图）"],
    [69.3, 41.3, 1865, "塔什干"], [67, 39.65, 1868, "撒马尔罕"], [71.8, 40.4, 1876, "浩罕"], [68.8, 38.6, 1868, "布哈拉（保护国）"], [61.8, 37.6, 1884, "梅尔夫"], [74.6, 42.9, 1867, "吉尔吉斯地区"]] },
  { pow: 'ot', who: 'Russia', name: "俄国远东", where: t => t.country === 'Russia' && t.lon > 127 && t.lat < 54, seeds: [[132, 47, 1858, "阿穆尔河（黑龙江）"], [131.9, 43.1, 1860, "符拉迪沃斯托克（海参崴）"]] },
  { pow: 'ot', who: "日本", name: 'Taiwan', where: C('Taiwan'), seeds: [[121, 23.7, 1895, 'Taiwan']] },
  { pow: 'ot', who: "日本", name: "朝鲜", where: C("朝鲜", "韩国"), seeds: [[126.98, 37.57, 1905, "朝鲜（1905年成为保护国，1910年被吞并）"]] },
  { pow: 'ot', who: "美国", name: "菲律宾", where: C("菲律宾"), seeds: [[121, 14.6, 1898, "菲律宾"]] },
  { pow: 'old', who: "西班牙", name: "西属菲律宾", where: C("菲律宾"), seeds: [[121, 14.6, 1571, "马尼拉"]], until: 1898 },
  { pow: 'old', who: "葡萄牙", name: "葡属帝汶", where: C('Timor-Leste'), seeds: [[125.6, -8.55, 1702, "帝力"]] },
];
export const RUSSIA_OLD = 1700;   // Siberia: Russian since the 1600s
export const ASIA_PLACES = [
  { key: 'plassey', name: "普拉西", y: 1757, lon: 88.25, lat: 23.8, pow: 'br' },
  { key: 'singapore', name: "新加坡", y: 1819, lon: 103.8, lat: 1.35, pow: 'br' },
  { key: 'hong-kong', name: "香港", y: 1842, lon: 114.17, lat: 22.3, pow: 'br' },
  { key: 'meerut-1857', name: "密鲁特，1857年", y: 1857, lon: 77.7, lat: 29, pow: 'br' },
  { key: 'saigon', name: "西贡", y: 1859, lon: 106.7, lat: 10.8, pow: 'fr' },
  { key: 'tashkent', name: "塔什干", y: 1865, lon: 69.3, lat: 41.3, pow: 'ot' },
  { key: 'seoul', name: "首尔", y: 1910, lon: 126.98, lat: 37.57, pow: 'ot' },
];
export const ASIA_EVENTS = [
  { y: 1757, text: "东印度公司在普拉西获胜" },
  { y: 1765, text: "公司获得对孟加拉的征税权" },
  { y: 1799, text: "迈索尔陷落（蒂普苏丹阵亡）" },
  { y: 1818, text: "马拉塔诸势力被击败" },
  { y: 1825, text: "反抗荷兰统治的爪哇战争（1825–1830年）" },
  { y: 1830, text: "爪哇的强制种植制度" },
  { y: 1849, text: "英国吞并旁遮普" },
  { y: 1857, text: "印度民族大起义，1857–1858年" },
  { y: 1858, text: "英国王室统治印度：英属印度" },
  { y: 1862, text: "法国占领交趾支那" },
  { y: 1865, text: "俄国占领塔什干" },
  { y: 1876, text: "维多利亚被立为印度女皇" },
  { y: 1885, text: "英国征服上缅甸" },
  { y: 1887, text: "法国组建印度支那联邦" },
  { y: 1895, text: "日本占领台湾" },
  { y: 1898, text: "美国占领夏威夷和菲律宾" },
  { y: 1910, text: "日本吞并朝鲜" },
];
export const asiaEvent = y => ASIA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const INDIA = { plassey: 1757, revolt: [1857, 1858], raj: 1858, empress: 1876, congress: 1885 };   // the Indian National Congress: 1885

// ---------- 6.4 export economies: a raw material each, carried to the industrial core, finished goods back ----------
// (Britannica; the regions are the classic examples the course names: cotton, rubber, palm oil, sugar, wheat, meat,
// guano, metals and minerals)
export const ECON = { run: 30 };
export const EXPORTS = [
  { key: 'cotton', name: 'cotton', where: "埃及、印度、美国南部", at: [[31, 30.2], [77, 21], [-87, 33]], cty: ["埃及", "印度"], states: ['MS', 'AL', 'GA', 'SC', 'LA', 'TX', 'AR', 'TN'] },
  { key: 'rubber', name: 'rubber', where: "刚果、亚马孙", at: [[23, -2], [-60, -3.1]], cty: ["刚果民主共和国"], poly: [[-70, 1], [-50, 1], [-50, -9], [-70, -9]], polyCty: "巴西" },
  { key: 'palm', name: "棕榈油", where: "西非", at: [[7, 6]], cty: ['Nigeria', "加纳", "贝宁", "多哥", "科特迪瓦", "塞拉利昂"] },
  { key: 'sugar', name: 'sugar', where: "古巴、夏威夷、爪哇", at: [[-79, 22], [110.4, -7.3]], cty: ["古巴"], poly: [[105, -6], [115, -6], [115, -9], [105, -9]], polyCty: "印度尼西亚" },
  { key: 'wheat', name: "小麦和牛肉", where: "阿根廷、澳大利亚", at: [[-61, -34], [146, -33]], cty: ["阿根廷", "乌拉圭"], poly: [[138, -26], [154, -26], [154, -39], [138, -39]], polyCty: "澳大利亚" },
  { key: 'guano', name: "鸟粪和硝石", where: "秘鲁、智利", at: [[-76.2, -13.6], [-69.9, -21]], cty: ["秘鲁", "智利"] },
  { key: 'minerals', name: "黄金、钻石和铜", where: "南非、智利、赞比亚", at: [[28, -26.2], [24.77, -28.74]], cty: ["南非"] },
];
export const CORE = ['United Kingdom', "法国", "德国", "比利时", "荷兰"];
export const CORE_US = ['NY', 'PA', 'NJ', 'MA', 'CT', 'RI', 'OH', 'MI', 'IL', 'IN', 'WI', 'MD', 'DE', 'NH', 'VT', 'ME'];
export const LONDON = [-0.1, 51.5];
export const EX_T = { first: 0.04, step: 0.1, fly: 0.12, back: 0.8 };   // each commodity's slot in the run; finished goods go back out at 0.8
export const exportU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / ECON.run)); };
export const goodsU = c => smooth(EX_T.back, EX_T.back + 0.1, frac(c / ECON.run));
export const exportNow = c => { const u = frac(c / ECON.run); if (u >= EX_T.back) return null; let k = 0; EXPORTS.forEach((e, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return EXPORTS[k]; };
// shares of world manufacturing output, percent (Bairoch 1982, as tabulated by Paul Kennedy, The Rise and Fall of the
// Great Powers, 1987, table 6). Other historians think Asia's early shares too high, but the direction is not disputed.
export const MFG_YEARS = [1750, 1800, 1830, 1860, 1880, 1900];
export const MFG = {
  china: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2],
  india: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7],
  uk: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5],
  us: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6],
};
export const mfgAt = (k, y) => MFG[k][MFG_YEARS.indexOf(y)];
export const SUEZ = { opened: 1869, shares: 1875, egyptDebt: 1876 };   // Britain bought Egypt's canal shares in 1875; the Caisse de la Dette, 1876
export const KIMBERLEY = 1871, RAND = 1886, DEBEERS = 1888;

// ---------- 6.5 economic imperialism in China: opium in, silver out, the treaty ports, the spheres ----------
export const CHINA = { run: 30, from: 1800, to: 1900 };
export const chinaYear = c => yearOf(c, CHINA.run, CHINA.from, CHINA.to);
// opium chests imported a year: about 4,500 in 1800, about 10,000 in the 1820s, about 40,000 by 1838 (Britannica;
// estimates vary). Drawn one chest per thousand.
export const OPIUM = [[1800, 4500], [1825, 10000], [1838, 40000]];
export const opiumAt = y => y > 1839 ? null : Math.exp(lerpSeries(OPIUM.map(([a, b]) => [a, Math.log(b)]), y));
export const LIN = { y: 1839, chests: 20283, place: "虎门" };   // Lin Zexu destroyed 20,283 chests at Humen, June 1839
export const OPIUM_WARS = [{ n: "第一次", from: 1839, to: 1842, treaty: "《南京条约》（1842年）" }, { n: "第二次", from: 1856, to: 1860, treaty: "《天津条约》（1858年）、《北京条约》（1860年）" }];
export const NANJING = { y: 1842, indemnity: 21, ports: 5, cede: "香港" };   // 21 million silver dollars; five ports; Hong Kong ceded
export const PORTS = [
  { name: "广州", y: 1842, lon: 113.26, lat: 23.13 }, { name: "厦门", y: 1842, lon: 118.08, lat: 24.48 }, { name: "福州", y: 1842, lon: 119.3, lat: 26.08 },
  { name: "宁波", y: 1842, lon: 121.55, lat: 29.87 }, { name: "上海", y: 1842, lon: 121.47, lat: 31.23 },
  { name: "天津", y: 1860, lon: 117.2, lat: 39.13 }, { name: "汉口", y: 1861, lon: 114.3, lat: 30.6 }, { name: "营口（牛庄）", y: 1861, lon: 122.2, lat: 40.7 },
];
// spheres of influence, about 1898 (Britannica): rough polygons over the provinces, [lon, lat]
export const SPHERES = [
  { pow: 'br', name: "英国：长江流域", y: 1898, poly: [[102, 33.5], [112, 33.5], [118.5, 34.5], [122.5, 32.5], [122.5, 28.5], [117, 28], [113, 25.3], [108, 26], [102, 26.5], [97.5, 28.5], [99, 32]] },
  { pow: 'fr', name: "法国：云南、广西和广州湾", y: 1897, poly: [[97.5, 28.5], [102, 26.5], [108, 26], [111.5, 24], [111.5, 21], [106, 21.5], [101, 21], [97.5, 24]] },
  { pow: 'ot', who: "德国", name: "德国：山东", y: 1898, poly: [[114.8, 36.2], [115.5, 38.3], [118.5, 38.4], [122.8, 37.6], [121, 35.4], [118.5, 34.4], [116, 34.6]] },
  { pow: 'ot', who: 'Russia', name: "俄国：东北", y: 1898, poly: [[119, 40.5], [121, 38.7], [123, 39.6], [125, 40.2], [131, 42.5], [135, 48.5], [127, 53.6], [119, 53.4], [117, 47]] },
  { pow: 'ot', who: "日本", name: "日本：福建", y: 1898, poly: [[115.8, 24.6], [117, 23.5], [120.5, 26.5], [120.5, 28], [118.2, 28.3], [116.4, 26.5]] },
];
export const CHINA_EVENTS = [
  { y: 1800, text: "印度鸦片运到广州，以白银支付" },
  { y: 1839, text: "林则徐销毁20,283箱鸦片" },
  { y: 1840, text: "第一次鸦片战争（1839–1842年）" },
  { y: 1842, text: "《南京条约》：香港，五个口岸" },
  { y: 1850, text: "太平天国运动（1850–1864年）" },
  { y: 1856, text: "第二次鸦片战争（1856–1860年）" },
  { y: 1860, text: "《北京条约》：增开更多口岸" },
  { y: 1895, text: "日本击败中国；台湾被割让" },
  { y: 1898, text: "列强划分势力范围" },
  { y: 1899, text: "美国的“门户开放”照会" },
];
export const chinaEvent = y => CHINA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const OPIUM_ROUTE = [[88.3, 22.5], [89, 19.5], [92, 14], [95, 8.5], [98.3, 5.8], [100.8, 3], [103.9, 1.2], [106, 4.5], [109.3, 11], [111.5, 17], [113.6, 22.2]];
export const CANTON = [113.26, 23.13], CALCUTTA = [88.35, 22.55];
export const LATAM = { britishInvest: "铁路、港口、矿山和贷款", bananas: 1899 };   // United Fruit: 1899

// ---------- 6.6 and 6.7 migration: McKeown's three great circuits, the coerced routes, the enclaves ----------
// Adam McKeown, "Global Migration, 1846–1940," Journal of World History 15 (2004): long-distance migrants, millions
export const CIRCUITS = [
  { key: 'atl', name: "欧洲人迁往美洲", lo: 55, hi: 58, pal: 'red', routes: [
    [[-8, 53.3], [-30, 50], [-55, 44], [-71.06, 42.36]], [[10, 53.5], [0, 50.5], [-30, 45], [-74, 40.7]], [[24, 57], [0, 57.5], [-40, 52], [-71.2, 46.8]],
    [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 18], [-46.3, -23.9]], [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 8], [-58.4, -34.6]]] },
  { key: 'south', name: "印度人和华南人迁往东南亚、印度洋沿岸和南太平洋", short: "印度人和华南人迁往东南亚", lo: 48, hi: 52, pal: 'blue', routes: [
    [[88.3, 22.5], [92, 17], [96.2, 16.8]], [[80.3, 13.1], [90, 6], [100.3, 5.4], [101.7, 3.1]], [[113.3, 23.1], [110, 12], [103.8, 1.35]],
    [[118.1, 24.5], [120, 18], [120.97, 14.6]], [[113.3, 23.1], [109, 5], [106.8, -6.2]], [[80.3, 13.1], [70, -5], [57.5, -20.2]]] },
  { key: 'north', name: "东北亚人和俄罗斯人迁往中国东北、西伯利亚和中亚", short: "前往中国东北、西伯利亚、中亚", lo: 46, hi: 51, pal: 'dark', routes: [
    [[117, 36.5], [121, 40], [123.4, 41.8], [126.6, 45.8]], [[37.6, 55.75], [60, 56], [82.9, 55]], [[30.5, 50.4], [50, 48], [69.3, 41.3]], [[37.6, 55.75], [70, 54], [104.3, 52.3]]] },
];
export const MCKEOWN = { from: 1846, to: 1940 };
// coerced and contract labor (Northrup, Indentured Labor in the Age of Imperialism, 1995; Britannica)
export const BOUND = [
  { key: 'india', name: "契约印度劳工", to: "毛里求斯、加勒比、纳塔尔、斐济", y0: 1834, y1: 1917, routes: [
    [[80.3, 13.1], [60, -15], [20, -37], [-10, -15], [-40, 0], [-61.2, 10.6]], [[80.3, 13.1], [55, -15], [31, -29.9]], [[80.3, 13.1], [100, -15], [120, -37], [155, -35], [178.4, -18.1]]] },
  { key: 'china', name: "华工（契约劳工）", to: "古巴和秘鲁", y0: 1847, y1: 1874, routes: [
    [[113.3, 23.1], [106, -7], [60, -32], [20, -37], [-20, -5], [-60, 15], [-82.4, 23.1]]] },
  { key: 'convict', name: "英国囚犯", to: "澳大利亚", y0: 1788, y1: 1868, routes: [
    [[-0.1, 51.5], [-20, 20], [0, -30], [20, -38], [80, -40], [115, -35], [151.2, -33.9]]] },
];
export const CONVICTS = 162000;   // transported to Australia, 1788–1868 (about)
export const CUBA_CHINESE = 125000, PERU_CHINESE = 100000;   // about, 1847–1874
export const INDIAN_INDENTURED = 1.3;   // millions, about (Northrup)
export const MIG = { run: 30 };
export const IRELAND = { c1841: 8175124, c1851: 6552385, died: 1, left: 1 };   // census of Ireland; the famine, 1845–1852: about a million died, a million or more emigrated
export const WORLDPOP = [[1800, 1.0], [1900, 1.6]];   // billions, about (UN estimates)
// 6.7: enclaves (red) and receiving societies' restrictions (blue), each rising in its year
export const ENCLAVES = [
  { key: 'chinatown-san-francisco', name: "唐人街，旧金山", y: 1850, lon: -122.4, lat: 37.8 },
  { key: 'irish-boston-and-new-york', name: "爱尔兰人聚居的波士顿和纽约", y: 1847, lon: -71.06, lat: 42.36 },
  { key: 'italians-in-buenos-aires', name: "布宜诺斯艾利斯的意大利人", y: 1880, lon: -58.4, lat: -34.6 },
  { key: 'indians-in-natal-and-trinidad', name: "纳塔尔和特立尼达的印度人", y: 1860, lon: 31, lat: -29.9 },
  { key: 'chinese-in-singapore-and-malaya', name: "新加坡和马来亚的华人", y: 1850, lon: 103.8, lat: 1.35 },
  { key: 'japanese-in-hawaii', name: "夏威夷的日本人", y: 1885, lon: -157.8, lat: 21.3 },
];
export const LIMITS = [
  { name: "《排华法案》，美国", y: 1882, lon: -77, lat: 38.9 },
  { name: "白澳政策（《移民限制法》）", y: 1901, lon: 145, lat: -37.8 },
];
export const migU = (c, i) => { const u = frac(c / MIG.run); return smooth(0.04 + 0.12 * i, 0.2 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const EFF = { run: 30, from: 1840, to: 1910 };
export const effYear = c => yearOf(c, EFF.run, EFF.from, EFF.to);

// ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and trade, 1 empire and resistance, 2 people on the move), its cause (index) or −1]
export const EVENTS = [
  [1757, "普拉西", 1, -1],
  [1769, "瓦特的蒸汽机", 0, -1],
  [1780, "图帕克·阿马鲁二世", 1, -1],
  [1788, "囚犯被流放到澳大利亚", 2, -1],
  [1830, "爪哇的强制种植制度", 0, -1],
  [1834, "印度契约劳工制", 2, -1],
  [1839, "鸦片战争", 1, 0],
  [1842, "通商口岸", 0, 6],
  [1845, "爱尔兰大饥荒", 2, -1],
  [1857, "印度民族大起义", 1, 0],
  [1858, "英属印度", 1, 9],
  [1869, "苏伊士运河", 0, 1],
  [1876, "冷藏船", 0, 1],
  [1882, "《排华法案》", 2, -1],
  [1884, "柏林会议", 1, 11],
  [1896, 'Adwa', 1, 14],
  [1898, "中国的势力范围", 0, 7],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1750, to: 1902 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
// the region a power last began to take by year y (for the plates)
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
