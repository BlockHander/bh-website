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
  { pow: 'br', name: "開普殖民地、納塔爾，接著是波耳人共和國", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("南非") },
  { pow: 'br', name: "巴蘇陀蘭（賴索托）", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("賴索托") },
  { pow: 'br', name: "史瓦濟蘭", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "貝專納蘭（波札那）", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("波札那") },
  { pow: 'br', name: "南羅德西亞（辛巴威）", d0: 1890, d1: 1897, seed: [29, -21], where: C("辛巴威") },
  { pow: 'br', name: "北羅德西亞（尚比亞）", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("尚比亞") },
  { pow: 'br', name: "尼亞薩蘭（馬拉威）", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("馬拉威") },
  { pow: 'br', name: "埃及", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("埃及") },
  { pow: 'br', name: "英埃蘇丹", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("蘇丹", "南蘇丹") },
  { pow: 'br', name: "烏干達", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("烏干達") },
  { pow: 'br', name: "英屬東非（肯亞）", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("肯亞") },
  { pow: 'br', name: "英屬索馬利蘭", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("索馬利蘭") },
  { pow: 'br', name: "拉哥斯，接著是奈及利亞", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "黃金海岸與阿散蒂（迦納）", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("迦納") },
  { pow: 'br', name: "獅子山", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("獅子山") },
  { pow: 'br', name: "甘比亞", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("甘比亞") },
  // France
  { pow: 'fr', name: "阿爾及利亞", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("阿爾及利亞") },
  { pow: 'fr', name: "突尼西亞", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("突尼西亞") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "塞內加爾", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("塞內加爾") },
  { pow: 'fr', name: "茅利塔尼亞", d0: 1902, d1: 1912, seed: [-16, 18], where: C("茅利塔尼亞") },
  { pow: 'fr', name: "法屬蘇丹（馬利）", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("馬利") },
  { pow: 'fr', name: "幾內亞", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("幾內亞") },
  { pow: 'fr', name: "象牙海岸", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("象牙海岸") },
  { pow: 'fr', name: "上沃爾特（布吉納法索）", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("布吉納法索") },
  { pow: 'fr', name: "達荷美（貝南）", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("貝南") },
  { pow: 'fr', name: "尼日", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("尼日") },
  { pow: 'fr', name: "查德", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("查德") },
  { pow: 'fr', name: "烏班吉沙里（中非共和國）", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("中非共和國") },
  { pow: 'fr', name: "法屬剛果與加彭", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("剛果", "加彭") },
  { pow: 'fr', name: "馬達加斯加", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("馬達加斯加") },
  { pow: 'fr', name: "法屬索馬利蘭（吉布地）", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("吉布地") },
  // the other powers
  { pow: 'ot', who: "比利時", name: "剛果自由邦（利奧波德二世的私人領地），1908 年起為比屬剛果", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("剛果民主共和國") },
  { pow: 'ot', who: "德國", name: "多哥蘭", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("多哥") },
  { pow: 'ot', who: "德國", name: "喀麥隆（德屬）", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("喀麥隆") },
  { pow: 'ot', who: "德國", name: "德屬西南非", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("納米比亞") },
  { pow: 'ot', who: "德國", name: "德屬東非", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("坦尚尼亞", "盧安達", "蒲隆地") },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（沿海）", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（內陸）", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "葡萄牙", name: "莫三比克", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("莫三比克") },
  { pow: 'ot', who: "葡萄牙", name: "葡屬幾內亞", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: "義大利", name: "厄利垂亞", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("厄利垂亞") },
  { pow: 'ot', who: "義大利", name: "義屬索馬利蘭", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("索馬利亞") },
  { pow: 'ot', who: "義大利", name: "利比亞（從鄂圖曼帝國手中奪取）", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("利比亞") },
  { pow: 'ot', who: "西班牙", name: "西屬撒哈拉", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("西撒哈拉") },
  { pow: 'ot', who: "西班牙", name: "摩洛哥北部", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "西班牙", name: "西屬幾內亞", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("赤道幾內亞") },
];
export const INDEPENDENT = ["衣索比亞", "賴比瑞亞"];   // the two African states still independent in 1914
// the African countries (the map also shows southern Europe and Arabia)
export const AFRICAN = ["阿爾及利亞", "突尼西亞", 'Morocco', "利比亞", "埃及", "西撒哈拉", "茅利塔尼亞", "馬利", "尼日", "查德", "蘇丹", "厄利垂亞", "塞內加爾", "布吉納法索", "衣索比亞", "甘比亞", 'Nigeria',
  "喀麥隆", 'Guinea-Bissau', "幾內亞", "吉布地", "貝南", "南蘇丹", "索馬利亞", "迦納", "多哥", "索馬利蘭", "象牙海岸", "中非共和國", "獅子山", "賴比瑞亞", "肯亞",
  "剛果民主共和國", "烏干達", "剛果", "赤道幾內亞", "加彭", "聖多美普林西比", "盧安達", "坦尚尼亞", "蒲隆地", 'Angola', "尚比亞", "馬拉威", "莫三比克", "馬達加斯加", "辛巴威",
  "納米比亞", "波札那", "南非", 'eSwatini', "賴索托"];
// the scramble's turning points (Britannica)
export const AFR_EVENTS = [
  { y: 1869, text: "蘇伊士運河通航" },
  { y: 1879, text: "史坦利為利奧波德二世圈占剛果" },
  { y: 1882, text: "英國占領埃及" },
  { y: 1884, text: "柏林會議，1884–1885" },
  { y: 1885, text: "利奧波德二世的剛果自由邦獲得承認" },
  { y: 1896, text: "衣索比亞在阿杜瓦擊敗義大利（3 月 1 日）" },
  { y: 1898, text: "恩圖曼戰役；法紹達危機" },
  { y: 1899, text: "南非（波耳）戰爭，1899–1902" },
  { y: 1908, text: "比利時從利奧波德二世手中接管剛果" },
  { y: 1912, text: "摩洛哥被瓜分；義大利奪取利比亞" },
];
export const afrEvent = y => AFR_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const AFR_PLACES = [
  { name: "蘇伊士運河", y: 1869, lon: 32.35, lat: 30.6 },
  { name: 'Adwa', y: 1896, lon: 38.9, lat: 14.17 },
  { name: "法紹達", y: 1898, lon: 32.1, lat: 9.9 },
  { name: "金伯利", y: 1871, lon: 24.77, lat: -28.74 },
];
export const BERLIN = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// 6.3: resistance in Africa, each rising in its year (Britannica)
export const RESIST = [
  { key: 'xhosa', name: "科薩人殺牛事件", y: 1856, end: 1857, lon: 27.5, lat: -32.8, kind: 'millenarian', text: "農加烏瑟的預言：殺掉牛隻，死者就會復活，英國人將被一掃而空。數以萬計的人因此餓死。" },
  { key: 'zulu', name: "祖魯王國，伊散德瓦納", y: 1879, lon: 30.65, lat: -28.36, kind: 'direct', text: "祖魯軍隊在伊散德瓦納殲滅了一支英軍縱隊（1879 年 1 月 22 日）；同年 7 月，英國在烏倫迪獲勝。" },
  { key: 'mahdi', name: "馬赫迪國家", y: 1881, end: 1898, lon: 32.48, lat: 15.65, kind: 'religious', text: "穆罕默德·艾哈邁德，即馬赫迪，把埃及人與英國人趕出蘇丹（喀土穆，1885 年）；他的國家於 1898 年在恩圖曼覆亡。" },
  { key: 'samori', name: "薩莫里·杜爾", y: 1882, end: 1898, lon: -8.9, lat: 10.6, kind: 'direct', text: "薩莫里·杜爾的瓦蘇魯帝國與法國作戰十六年，直到 1898 年他被俘。" },
  { key: 'adwa', name: "衣索比亞，阿杜瓦", y: 1896, lon: 38.9, lat: 14.17, kind: 'state', text: "孟尼利克二世的軍隊配備現代步槍，在阿杜瓦擊敗義大利：衣索比亞保持獨立。" },
  { key: 'asante', name: "雅阿·阿森特瓦", y: 1900, lon: -1.62, lat: 6.69, kind: 'direct', text: "阿散蒂的太后雅阿·阿森特瓦領導「金凳子戰爭」對抗英國人（1900 年）。" },
];
export const resistNow = y => RESIST.filter(r => r.y <= y + 1e-6).pop() || null;

// ---------- 6.1 rationales: Europe's share of the world's land, and the motives ----------
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (including former colonies such as the Americas), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const WHY = { run: 30 };
export const MOTIVES = [
  { key: 'econ', name: "經濟", what: "為工業提供原料、市場與投資場所" },
  { key: 'ideas', name: "意識形態", what: "「教化使命」、傳教士、社會達爾文主義" },
  { key: 'nation', name: "民族主義", what: "聲望、競爭、港口與加煤站" },
  { key: 'tools', name: "手段", what: "輪船、奎寧、後膛槍、馬克沁機槍" },
];
export const motiveU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.03 + 0.14 * i, 0.13 + 0.14 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const motiveNow = c => { const u = frac(c / WHY.run); let k = 0; MOTIVES.forEach((m, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return MOTIVES[k]; };
export const barU = (c, i) => { const u = frac(c / WHY.run); return smooth(0.1 + 0.16 * i, 0.24 + 0.16 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const IDEAS = {
  spencer: { who: "赫伯特·史賓賽", y: 1864, what: "「適者生存」" },
  kipling: { who: "魯德亞德·吉卜林", y: 1899, what: "〈白人的負擔〉" },
  ferry: { y: 1885, who: "茹費理" },          // his speech on colonial policy to the Chamber of Deputies, 28 July 1885
  maxim: 1884, quinine: 1820,                      // the Maxim gun demonstrated in 1884; quinine isolated in 1820 (Pelletier and Caventou)
};

// ---------- 6.2 state expansion in Asia and the Pacific, 1750–1914 ----------
// Each area's tiles take the date of the nearest of its seeds (Britannica): British India annexed piece by piece,
// French Indochina, the Dutch East Indies, Russia's Central Asia, Japan's Taiwan and Korea; the Philippines Spanish,
// then American from 1898. pow: br, fr, ot (Netherlands, Russia, Japan, the US), old (Spain and Portugal)
export const ASIA = { run: 30, from: 1750, to: 1914 };
export const asiaYear = c => yearOf(c, ASIA.run, ASIA.from, ASIA.to);
export const ASIA_RULE = [
  { pow: 'br', name: "英屬印度", where: C("印度", "巴基斯坦", "孟加拉"), seeds: [
    [88.4, 22.6, 1757, "孟加拉（普拉西）"], [85.5, 25.5, 1765, "比哈爾"], [80.3, 13.1, 1792, "卡納蒂克"], [76.6, 12.3, 1799, "邁索爾"], [78.5, 10.5, 1801, "最南端"],
    [77.2, 28.6, 1803, "德里"], [72.9, 19.1, 1818, "馬拉塔地區"], [78.2, 22.5, 1818, "印度中部"], [74, 26.5, 1818, "拉傑普塔納"], [92, 26.2, 1826, "阿薩姆"],
    [68.4, 25.4, 1843, "信德"], [74.3, 31.5, 1849, "旁遮普"], [75, 34, 1846, "喀什米爾"], [81, 26.8, 1856, "奧德"], [70, 31, 1849, "邊境地區"]] },
  { pow: 'br', name: "錫蘭", where: C("斯里蘭卡"), seeds: [[79.9, 6.9, 1796, "錫蘭"]] },
  { pow: 'br', name: "緬甸", where: C("緬甸"), seeds: [[93.5, 20.2, 1826, "阿拉干"], [98.4, 14, 1826, "丹那沙冷"], [96.2, 16.8, 1852, "下緬甸"], [96.1, 21.9, 1885, "上緬甸"], [97, 25.4, 1886, "北部"]] },
  { pow: 'br', name: "馬來亞與婆羅洲", where: t => ["馬來西亞", "新加坡", "汶萊"].includes(t.country), seeds: [[100.3, 5.4, 1786, "檳城"], [103.8, 1.35, 1819, "新加坡"], [101.7, 3.1, 1874, "馬來各邦"], [102.5, 5, 1909, "北部各邦"], [113, 3, 1888, "砂拉越、汶萊、北婆羅洲"]] },
  { pow: 'fr', name: "法屬印度支那", where: C("越南", "柬埔寨", "寮國"), seeds: [[106.7, 10.8, 1859, "西貢、交趾支那"], [104.9, 11.6, 1863, "柬埔寨"], [107.6, 16.5, 1883, "安南"], [105.8, 21, 1884, "東京（北圻）"], [102.6, 18, 1893, "寮國"]] },
  { pow: 'ot', who: "荷蘭", name: "荷屬東印度", where: C("印尼"), seeds: [[106.8, -6.2, 1750, "巴達維亞"], [110.4, -7.5, 1830, "爪哇（爪哇戰爭之後）"], [100.4, -0.9, 1838, "蘇門答臘西部"], [104, -3, 1860, "蘇門答臘南部"],
    [113, -1, 1860, "婆羅洲"], [128, -3.5, 1750, "摩鹿加群島"], [120, -2, 1905, "蘇拉威西"], [95.3, 5.4, 1904, "亞齊"], [115.2, -8.5, 1908, "峇里島"], [138, -4, 1898, "新幾內亞西部"], [121, -9.5, 1910, "小巽他群島"]] },
  { pow: 'ot', who: "德國與英國", name: "新幾內亞", where: C("巴布亞紐幾內亞"), seeds: [[147, -6, 1884, "新幾內亞"]] },
  { pow: 'ot', who: 'Russia', name: "俄屬中亞", where: C("哈薩克", "烏茲別克", "吉爾吉斯", "塔吉克", "土庫曼"), seeds: [[72, 50, 1822, "哈薩克草原"], [76.9, 43.25, 1854, "韋爾內（阿拉木圖）"],
    [69.3, 41.3, 1865, "塔什干"], [67, 39.65, 1868, "撒馬爾罕"], [71.8, 40.4, 1876, "浩罕"], [68.8, 38.6, 1868, "布哈拉（保護國）"], [61.8, 37.6, 1884, "梅爾夫"], [74.6, 42.9, 1867, "吉爾吉斯地區"]] },
  { pow: 'ot', who: 'Russia', name: "俄屬遠東", where: t => t.country === 'Russia' && t.lon > 127 && t.lat < 54, seeds: [[132, 47, 1858, "黑龍江（阿穆爾河）"], [131.9, 43.1, 1860, "海參崴（符拉迪沃斯托克）"]] },
  { pow: 'ot', who: "日本", name: 'Taiwan', where: C('Taiwan'), seeds: [[121, 23.7, 1895, 'Taiwan']] },
  { pow: 'ot', who: "日本", name: "韓戰", where: C("北韓", "南韓"), seeds: [[126.98, 37.57, 1905, "朝鮮（1905 年成為保護國，1910 年被併吞）"]] },
  { pow: 'ot', who: "美國", name: "菲律賓", where: C("菲律賓"), seeds: [[121, 14.6, 1898, "菲律賓"]] },
  { pow: 'old', who: "西班牙", name: "西屬菲律賓", where: C("菲律賓"), seeds: [[121, 14.6, 1571, "馬尼拉"]], until: 1898 },
  { pow: 'old', who: "葡萄牙", name: "葡屬帝汶", where: C('Timor-Leste'), seeds: [[125.6, -8.55, 1702, "帝力"]] },
];
export const RUSSIA_OLD = 1700;   // Siberia: Russian since the 1600s
export const ASIA_PLACES = [
  { key: 'plassey', name: "普拉西", y: 1757, lon: 88.25, lat: 23.8, pow: 'br' },
  { key: 'singapore', name: "新加坡", y: 1819, lon: 103.8, lat: 1.35, pow: 'br' },
  { key: 'hong-kong', name: "香港", y: 1842, lon: 114.17, lat: 22.3, pow: 'br' },
  { key: 'meerut-1857', name: "密拉特，1857", y: 1857, lon: 77.7, lat: 29, pow: 'br' },
  { key: 'saigon', name: "西貢", y: 1859, lon: 106.7, lat: 10.8, pow: 'fr' },
  { key: 'tashkent', name: "塔什干", y: 1865, lon: 69.3, lat: 41.3, pow: 'ot' },
  { key: 'seoul', name: "首爾", y: 1910, lon: 126.98, lat: 37.57, pow: 'ot' },
];
export const ASIA_EVENTS = [
  { y: 1757, text: "東印度公司在普拉西獲勝" },
  { y: 1765, text: "公司取得向孟加拉徵稅的權利" },
  { y: 1799, text: "邁索爾陷落（提普蘇丹陣亡）" },
  { y: 1818, text: "馬拉塔諸勢力被擊敗" },
  { y: 1825, text: "反抗荷蘭統治的爪哇戰爭（1825–1830）" },
  { y: 1830, text: "爪哇的強制種植制度" },
  { y: 1849, text: "英國併吞旁遮普" },
  { y: 1857, text: "印度民變，1857–1858" },
  { y: 1858, text: "英國王室統治印度：英屬印度" },
  { y: 1862, text: "法國奪取交趾支那" },
  { y: 1865, text: "俄國奪取塔什干" },
  { y: 1876, text: "維多利亞被加冕為印度女皇" },
  { y: 1885, text: "英國征服上緬甸" },
  { y: 1887, text: "法國成立印度支那聯邦" },
  { y: 1895, text: "日本奪取臺灣" },
  { y: 1898, text: "美國奪取夏威夷與菲律賓" },
  { y: 1910, text: "日本併吞朝鮮" },
];
export const asiaEvent = y => ASIA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const INDIA = { plassey: 1757, revolt: [1857, 1858], raj: 1858, empress: 1876, congress: 1885 };   // the Indian National Congress: 1885

// ---------- 6.4 export economies: a raw material each, carried to the industrial core, finished goods back ----------
// (Britannica; the regions are the classic examples the course names: cotton, rubber, palm oil, sugar, wheat, meat,
// guano, metals and minerals)
export const ECON = { run: 30 };
export const EXPORTS = [
  { key: 'cotton', name: 'cotton', where: "埃及、印度、美國南部", at: [[31, 30.2], [77, 21], [-87, 33]], cty: ["埃及", "印度"], states: ['MS', 'AL', 'GA', 'SC', 'LA', 'TX', 'AR', 'TN'] },
  { key: 'rubber', name: 'rubber', where: "剛果、亞馬遜", at: [[23, -2], [-60, -3.1]], cty: ["剛果民主共和國"], poly: [[-70, 1], [-50, 1], [-50, -9], [-70, -9]], polyCty: "巴西" },
  { key: 'palm', name: "棕櫚油", where: "西非", at: [[7, 6]], cty: ['Nigeria', "迦納", "貝南", "多哥", "象牙海岸", "獅子山"] },
  { key: 'sugar', name: 'sugar', where: "古巴、夏威夷、爪哇", at: [[-79, 22], [110.4, -7.3]], cty: ["古巴"], poly: [[105, -6], [115, -6], [115, -9], [105, -9]], polyCty: "印尼" },
  { key: 'wheat', name: "小麥與牛肉", where: "阿根廷、澳洲", at: [[-61, -34], [146, -33]], cty: ["阿根廷", "烏拉圭"], poly: [[138, -26], [154, -26], [154, -39], [138, -39]], polyCty: "澳洲" },
  { key: 'guano', name: "鳥糞與硝石", where: "秘魯、智利", at: [[-76.2, -13.6], [-69.9, -21]], cty: ["秘魯", "智利"] },
  { key: 'minerals', name: "黃金、鑽石與銅", where: "南非、智利、尚比亞", at: [[28, -26.2], [24.77, -28.74]], cty: ["南非"] },
];
export const CORE = ['United Kingdom', "法國", "德國", "比利時", "荷蘭"];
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
export const LIN = { y: 1839, chests: 20283, place: "虎門" };   // Lin Zexu destroyed 20,283 chests at Humen, June 1839
export const OPIUM_WARS = [{ n: "第一", from: 1839, to: 1842, treaty: "南京條約（1842）" }, { n: "第二", from: 1856, to: 1860, treaty: "天津條約（1858）、北京條約（1860）" }];
export const NANJING = { y: 1842, indemnity: 21, ports: 5, cede: "香港" };   // 21 million silver dollars; five ports; Hong Kong ceded
export const PORTS = [
  { name: "廣州", y: 1842, lon: 113.26, lat: 23.13 }, { name: "廈門", y: 1842, lon: 118.08, lat: 24.48 }, { name: "福州", y: 1842, lon: 119.3, lat: 26.08 },
  { name: "寧波", y: 1842, lon: 121.55, lat: 29.87 }, { name: "上海", y: 1842, lon: 121.47, lat: 31.23 },
  { name: "天津", y: 1860, lon: 117.2, lat: 39.13 }, { name: "漢口", y: 1861, lon: 114.3, lat: 30.6 }, { name: "營口（牛莊）", y: 1861, lon: 122.2, lat: 40.7 },
];
// spheres of influence, about 1898 (Britannica): rough polygons over the provinces, [lon, lat]
export const SPHERES = [
  { pow: 'br', name: "英國：長江流域", y: 1898, poly: [[102, 33.5], [112, 33.5], [118.5, 34.5], [122.5, 32.5], [122.5, 28.5], [117, 28], [113, 25.3], [108, 26], [102, 26.5], [97.5, 28.5], [99, 32]] },
  { pow: 'fr', name: "法國：雲南、廣西與廣州灣", y: 1897, poly: [[97.5, 28.5], [102, 26.5], [108, 26], [111.5, 24], [111.5, 21], [106, 21.5], [101, 21], [97.5, 24]] },
  { pow: 'ot', who: "德國", name: "德國：山東", y: 1898, poly: [[114.8, 36.2], [115.5, 38.3], [118.5, 38.4], [122.8, 37.6], [121, 35.4], [118.5, 34.4], [116, 34.6]] },
  { pow: 'ot', who: 'Russia', name: "俄國：滿洲", y: 1898, poly: [[119, 40.5], [121, 38.7], [123, 39.6], [125, 40.2], [131, 42.5], [135, 48.5], [127, 53.6], [119, 53.4], [117, 47]] },
  { pow: 'ot', who: "日本", name: "日本：福建", y: 1898, poly: [[115.8, 24.6], [117, 23.5], [120.5, 26.5], [120.5, 28], [118.2, 28.3], [116.4, 26.5]] },
];
export const CHINA_EVENTS = [
  { y: 1800, text: "印度鴉片運往廣州，以白銀支付" },
  { y: 1839, text: "林則徐銷毀 20,283 箱鴉片" },
  { y: 1840, text: "第一次鴉片戰爭（1839–1842）" },
  { y: 1842, text: "南京條約：割讓香港、開放五口" },
  { y: 1850, text: "太平天國之亂（1850–1864）" },
  { y: 1856, text: "第二次鴉片戰爭（1856–1860）" },
  { y: 1860, text: "北京條約：增開更多口岸" },
  { y: 1895, text: "日本擊敗中國；臺灣被割讓" },
  { y: 1898, text: "列強劃分勢力範圍" },
  { y: 1899, text: "美國的「門戶開放」照會" },
];
export const chinaEvent = y => CHINA_EVENTS.filter(e => e.y <= y + 1e-6).pop() || null;
export const OPIUM_ROUTE = [[88.3, 22.5], [89, 19.5], [92, 14], [95, 8.5], [98.3, 5.8], [100.8, 3], [103.9, 1.2], [106, 4.5], [109.3, 11], [111.5, 17], [113.6, 22.2]];
export const CANTON = [113.26, 23.13], CALCUTTA = [88.35, 22.55];
export const LATAM = { britishInvest: "鐵路、港口、礦場與貸款", bananas: 1899 };   // United Fruit: 1899

// ---------- 6.6 and 6.7 migration: McKeown's three great circuits, the coerced routes, the enclaves ----------
// Adam McKeown, "Global Migration, 1846–1940," Journal of World History 15 (2004): long-distance migrants, millions
export const CIRCUITS = [
  { key: 'atl', name: "歐洲人前往美洲", lo: 55, hi: 58, pal: 'red', routes: [
    [[-8, 53.3], [-30, 50], [-55, 44], [-71.06, 42.36]], [[10, 53.5], [0, 50.5], [-30, 45], [-74, 40.7]], [[24, 57], [0, 57.5], [-40, 52], [-71.2, 46.8]],
    [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 18], [-46.3, -23.9]], [[14.3, 40.8], [-6, 36], [-18, 30], [-30, 8], [-58.4, -34.6]]] },
  { key: 'south', name: "印度人與華南人前往東南亞、印度洋沿岸與南太平洋", short: "印度人與華南人前往東南亞", lo: 48, hi: 52, pal: 'blue', routes: [
    [[88.3, 22.5], [92, 17], [96.2, 16.8]], [[80.3, 13.1], [90, 6], [100.3, 5.4], [101.7, 3.1]], [[113.3, 23.1], [110, 12], [103.8, 1.35]],
    [[118.1, 24.5], [120, 18], [120.97, 14.6]], [[113.3, 23.1], [109, 5], [106.8, -6.2]], [[80.3, 13.1], [70, -5], [57.5, -20.2]]] },
  { key: 'north', name: "東北亞人與俄羅斯人前往滿洲、西伯利亞與中亞", short: "前往滿洲、西伯利亞、中亞", lo: 46, hi: 51, pal: 'dark', routes: [
    [[117, 36.5], [121, 40], [123.4, 41.8], [126.6, 45.8]], [[37.6, 55.75], [60, 56], [82.9, 55]], [[30.5, 50.4], [50, 48], [69.3, 41.3]], [[37.6, 55.75], [70, 54], [104.3, 52.3]]] },
];
export const MCKEOWN = { from: 1846, to: 1940 };
// coerced and contract labor (Northrup, Indentured Labor in the Age of Imperialism, 1995; Britannica)
export const BOUND = [
  { key: 'india', name: "印度契約工", to: "模里西斯、加勒比海、納塔爾、斐濟", y0: 1834, y1: 1917, routes: [
    [[80.3, 13.1], [60, -15], [20, -37], [-10, -15], [-40, 0], [-61.2, 10.6]], [[80.3, 13.1], [55, -15], [31, -29.9]], [[80.3, 13.1], [100, -15], [120, -37], [155, -35], [178.4, -18.1]]] },
  { key: 'china', name: "華人契約勞工", to: "古巴與秘魯", y0: 1847, y1: 1874, routes: [
    [[113.3, 23.1], [106, -7], [60, -32], [20, -37], [-20, -5], [-60, 15], [-82.4, 23.1]]] },
  { key: 'convict', name: "英國囚犯", to: "澳洲", y0: 1788, y1: 1868, routes: [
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
  { key: 'chinatown-san-francisco', name: "舊金山唐人街", y: 1850, lon: -122.4, lat: 37.8 },
  { key: 'irish-boston-and-new-york', name: "愛爾蘭人聚居的波士頓與紐約", y: 1847, lon: -71.06, lat: 42.36 },
  { key: 'italians-in-buenos-aires', name: "布宜諾斯艾利斯的義大利人", y: 1880, lon: -58.4, lat: -34.6 },
  { key: 'indians-in-natal-and-trinidad', name: "納塔爾與千里達的印度人", y: 1860, lon: 31, lat: -29.9 },
  { key: 'chinese-in-singapore-and-malaya', name: "新加坡與馬來亞的華人", y: 1850, lon: 103.8, lat: 1.35 },
  { key: 'japanese-in-hawaii', name: "夏威夷的日本人", y: 1885, lon: -157.8, lat: 21.3 },
];
export const LIMITS = [
  { name: "美國《排華法案》", y: 1882, lon: -77, lat: 38.9 },
  { name: "白澳政策（《移民限制法》）", y: 1901, lon: 145, lat: -37.8 },
];
export const migU = (c, i) => { const u = frac(c / MIG.run); return smooth(0.04 + 0.12 * i, 0.2 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const EFF = { run: 30, from: 1840, to: 1910 };
export const effYear = c => yearOf(c, EFF.run, EFF.from, EFF.to);

// ---------- 6.8 causation: the age on one line, causes joined to their effects ----------
// [year, short name, row (0 industry and trade, 1 empire and resistance, 2 people on the move), its cause (index) or −1]
export const EVENTS = [
  [1757, "普拉西", 1, -1],
  [1769, "瓦特的蒸汽機", 0, -1],
  [1780, "圖帕克·阿馬魯二世", 1, -1],
  [1788, "囚犯被送往澳洲", 2, -1],
  [1830, "爪哇的強制種植制度", 0, -1],
  [1834, "印度契約勞工制", 2, -1],
  [1839, "鴉片戰爭", 1, 0],
  [1842, "通商口岸", 0, 6],
  [1845, "愛爾蘭大饑荒", 2, -1],
  [1857, "印度民變", 1, 0],
  [1858, "英屬印度", 1, 9],
  [1869, "蘇伊士運河", 0, 1],
  [1876, "冷藏船", 0, 1],
  [1882, "《排華法案》", 2, -1],
  [1884, "柏林會議", 1, 11],
  [1896, 'Adwa', 1, 14],
  [1898, "在中國的勢力範圍", 0, 7],
].map(([y, name, row, cause]) => ({ y, name, row, cause }));
export const CAUSE = { run: 30, from: 1750, to: 1902 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
// the region a power last began to take by year y (for the plates)
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
