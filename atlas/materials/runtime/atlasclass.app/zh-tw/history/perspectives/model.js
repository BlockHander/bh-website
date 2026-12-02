// 19th-century perspectives and political developments (AP European History Unit 7), c. 1815–1914: every date, number
// and name the pages, plates, readouts and questions use, and the clock of each scene. Pure functions; every loop closes
// on its scene's run. Sources are noted line by line (Britannica unless said); where historians disagree the pages say
// "about". States are drawn by modern country, cut by [lon, lat] polygons where a border ran through one: a schematic
// of who held what, not a survey.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's year: holds at the start, runs forward, holds at the end, so the loop closes behind the fade
export const yearOf = (c, run, a, b, hold = 0.06) => a + (b - a) * smooth(hold, 0.86, frac(c / run));
const last = (list, y) => list.filter(e => e.y <= y + 1e-6).pop() || null;
// even–odd point in polygon on [lon, lat] (the same test as maps.js, so the model can be checked without three.js)
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}

export const UNIT = { n: 7, from: 1815, to: 1914, share: '10–15%' };
const C = (...names) => t => names.includes(t.country);
const P = (country, poly) => t => t.country === country && inPoly(poly, t.lon, t.lat);
const any = (...fs) => t => fs.some(f => f(t));

// ---------- the borders the scenes share (modern countries, cut where an old border ran through one) ----------
const PIEDMONT = [[6.6, 46.5], [8.6, 46.5], [8.75, 45.2], [9.6, 44.6], [10.05, 44.05], [8.0, 43.6], [6.6, 43.9]];
const LOMBARDY = [[8.6, 46.7], [10.6, 46.7], [10.75, 45.0], [9.6, 44.95], [8.75, 45.2]];
const DUCHIES = [[9.6, 44.6], [9.6, 44.95], [10.75, 45.0], [12.35, 44.95], [12.8, 44.0], [12.2, 43.6], [11.9, 42.8], [11.4, 42.35], [10.4, 42.8], [10.05, 44.05]];
const MARCHE = [[12.2, 43.6], [12.8, 44.0], [13.95, 42.9], [13.2, 42.55], [12.4, 42.35], [11.9, 42.8]];
const SOUTH = [[11.0, 41.25], [13.1, 41.25], [13.95, 42.9], [19, 42.9], [19, 35.5], [11.0, 35.5]];   // the Two Sicilies, from Terracina to the Tronto
const TRENTINO = [[10.4, 45.75], [10.4, 47.2], [12.6, 47.2], [12.0, 45.9]], TRIESTE = [[13.25, 46.4], [14.0, 46.4], [14.0, 45.4], [13.25, 45.5]];
const SARDINIA = t => t.country === 'Italy' && t.lon < 10.2 && t.lat < 41.4;
const SAVOY_NICE = t => t.country === 'France' && ((t.lon > 5.7 && t.lat > 45.05 && t.lat < 46.45) || (t.lon > 6.85 && t.lat < 44.25));
const ALSACE = [[5.9, 49.55], [8.3, 49.1], [7.6, 47.4], [6.85, 47.45], [6.9, 48.3], [5.9, 48.9]];
const PRUSSIA_E = t => t.country === 'Germany' && t.lon > 10.8 && t.lat > 51.0 && !(t.lon > 12.2 && t.lat < 51.45) && !(t.lat > 53.05 && t.lon < 13.0);
const PRUSSIA_W = P('Germany', [[5.9, 49.1], [7.3, 49.1], [7.9, 50.3], [8.2, 50.9], [9.45, 51.3], [9.45, 52.5], [7.0, 52.45], [5.9, 51.8]]);
const PRUSSIA_PL = t => (t.country === 'Poland' && (t.lon < 18.6 || t.lat > 53.4) && !(t.lon > 22.4 && t.lat < 54.4)) || (t.country === 'Russia' && t.lon < 23 && t.lat > 54 && t.lat < 55.4);
const GALICIA = t => (t.country === 'Poland' && t.lat < 50.35 && t.lon > 19.0) || (t.country === 'Ukraine' && t.lon < 26.6 && t.lat > 47.7);
const TRANSYLVANIA = t => t.country === 'Romania' && ((t.lat > 45.3 && t.lon < 25.8) || (t.lat > 47.4 && t.lon < 26.4));
const VOJVODINA = t => t.country === 'Serbia' && t.lat > 44.85;
const HABSBURG_CORE = any(C("奧地利", "捷克", "斯洛伐克", "匈牙利", "斯洛維尼亞", "克羅埃西亞"), GALICIA, TRANSYLVANIA, VOJVODINA, P('Italy', TRENTINO), P('Italy', TRIESTE));
const RUSSIA = t => (['Russia', "芬蘭", "愛沙尼亞", "拉脫維亞", "立陶宛", "白俄羅斯", "摩爾多瓦", "喬治亞", "亞美尼亞", "亞塞拜然", "哈薩克"].includes(t.country) && !PRUSSIA_PL(t))
  || (t.country === 'Ukraine' && !GALICIA(t)) || (t.country === 'Poland' && !PRUSSIA_PL(t) && !GALICIA(t));
const NSCHLESWIG = t => t.country === 'Denmark' && t.lat < 55.45 && t.lon < 10.0;

// ---------- the cover and 7.3: Italy and Germany unified, region by region (Britannica) ----------
// side: it the Kingdom of Sardinia, then Italy; de Prussia, then Germany; at the Austrian lands in Italy (until).
// d0–d1: the region's tiles fill from its seed between the two dates (one date: all at once).
export const UNI = { run: 30, from: 1856, to: 1872 };
export const uniYear = c => yearOf(c, UNI.run, UNI.from, UNI.to);
export const STEPS = [
  { side: 'it', key: 'piedmont', name: "薩丁尼亞王國（皮埃蒙特）", d0: 1815, d1: 1815, seed: [7.7, 45.1], where: any(P('Italy', PIEDMONT), SARDINIA, SAVOY_NICE) },
  { side: 'it', key: 'lombardy', name: "倫巴底，取自奧地利", d0: 1859.5, d1: 1859.6, seed: [9.2, 45.5], where: P('Italy', LOMBARDY) },
  { side: 'it', key: 'duchies', name: "帕爾馬、摩德納、托斯卡尼與羅馬涅，經公民投票", d0: 1860.2, d1: 1860.3, seed: [11.25, 43.8], where: P('Italy', DUCHIES) },
  { side: 'it', key: 'south', name: "西西里與那不勒斯，被加里波底的千人隊奪取", d0: 1860.37, d1: 1860.7, seed: [12.44, 37.8], where: P('Italy', SOUTH) },
  { side: 'it', key: 'marche', name: "馬爾凱與翁布里亞，取自教宗", d0: 1860.7, d1: 1860.8, seed: [13.5, 43.6], where: P('Italy', MARCHE) },
  { side: 'it', key: 'venetia', name: "威尼西亞，取自奧地利", d0: 1866.8, d1: 1866.9, seed: [12.3, 45.4], where: t => t.country === 'Italy' && t.lat > 44.75 && t.lon > 10.6 && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'it', key: 'rome', name: "羅馬與拉齊奧，取自教宗", d0: 1870.72, d1: 1870.8, seed: [12.5, 41.9], where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'de', key: 'prussia', name: "普魯士", d0: 1815, d1: 1815, seed: [13.4, 52.5], where: any(PRUSSIA_E, PRUSSIA_W, PRUSSIA_PL) },
  { side: 'de', key: 'schleswig', name: "石勒蘇益格與荷爾斯泰因，取自丹麥", d0: 1864.8, d1: 1864.9, seed: [9.6, 54.4], where: any(t => t.country === 'Germany' && t.lat > 53.4 && t.lon < 11.2, NSCHLESWIG) },
  { side: 'de', key: 'annex', name: "漢諾威、黑森–卡塞爾、拿騷與法蘭克福，被併吞", d0: 1866.6, d1: 1866.7, seed: [9.7, 52.4], where: t => t.country === 'Germany' && t.lat >= 50.0 && t.lon < 11.0 },
  { side: 'de', key: 'north', name: "北德意志邦聯的其餘部分", d0: 1867.3, d1: 1867.4, seed: [12.4, 51.3], where: t => t.country === 'Germany' && t.lat >= 49.9 },
  { side: 'de', key: 'southde', name: "巴伐利亞、符騰堡、巴登與南黑森", d0: 1871.0, d1: 1871.05, seed: [11.6, 48.1], where: C('Germany') },
  { side: 'de', key: 'alsace', name: "阿爾薩斯–洛林，取自法國", d0: 1871.36, d1: 1871.4, seed: [7.75, 48.6], where: P('France', ALSACE) },
];
// the Austrian lands in Italy, and the empire behind them (dark), until each was lost
export const AUSTRIA_IT = [
  { name: "倫巴底", until: 1859.5, where: P('Italy', LOMBARDY) },
  { name: "威尼西亞", until: 1866.8, where: STEPS.find(s => s.key === 'venetia').where },
  { name: "特倫蒂諾與的里雅斯特（「未收復的義大利」）", until: 1919, where: any(P('Italy', TRENTINO), P('Italy', TRIESTE)) },
  { name: "奧地利帝國", until: 1919, where: C("奧地利", "捷克", "斯洛伐克", "匈牙利", "斯洛維尼亞", "克羅埃西亞") },
];
export const SAVOY_LOST = 1860.25;   // Savoy and Nice to France (Treaty of Turin, 24 March 1860), Napoleon III's price
export const isSavoy = SAVOY_NICE;
export const UNI_EVENTS = [
  { y: 1856, text: "巴黎會議結束克里米亞戰爭" },
  { y: 1858.5, text: "加富爾與拿破崙三世在普隆比埃會面" },
  { y: 1859.4, text: "對奧地利的戰爭：馬真塔與索爾費里諾" },
  { y: 1860.2, text: "義大利中部舉行公民投票；薩伏依與尼斯歸法國" },
  { y: 1860.37, text: "加里波底的千人隊在馬薩拉登陸（5 月 11 日）" },
  { y: 1860.8, text: "南部公民投票（10 月 21 日）" },
  { y: 1861.2, text: "義大利王國宣告成立（3 月 17 日）" },
  { y: 1862.7, text: "俾斯麥出任普魯士首相" },
  { y: 1864.1, text: "普魯士與奧地利對丹麥開戰" },
  { y: 1866.5, text: "普魯士在柯尼希格雷茨擊敗奧地利（7 月 3 日）" },
  { y: 1867.3, text: "北德意志邦聯" },
  { y: 1870.55, text: "普法戰爭；色當（9 月 2 日）" },
  { y: 1870.72, text: "義大利軍隊進入羅馬（9 月 20 日）" },
  { y: 1871.05, text: "德意志帝國在凡爾賽宣告成立（1 月 18 日）" },
  { y: 1871.36, text: "《法蘭克福條約》：阿爾薩斯–洛林歸德國" },
];
export const uniEvent = y => last(UNI_EVENTS, y);
export const UNI_PLACES = [
  { key: 'turin', name: "杜林", lon: 7.69, lat: 45.07, side: 'it', y: 1815 },
  { key: 'marsala', name: "馬薩拉", lon: 12.44, lat: 37.8, side: 'it', y: 1860.37 },
  { key: 'rome', name: "羅馬", lon: 12.5, lat: 41.9, side: 'it', y: 1870.72 },
  { key: 'berlin', name: "柏林", lon: 13.4, lat: 52.52, side: 'de', y: 1815 },
  { key: 'koniggratz', name: "柯尼希格雷茨", lon: 15.83, lat: 50.21, side: 'de', y: 1866.5 },
  { key: 'sedan', name: "色當", lon: 4.94, lat: 49.7, side: 'de', y: 1870.67 },
];
// the plebiscites of 21 October 1860 (Dickinson College, House Divided; Britannica): yes and no votes
export const PLEBISCITE = { naples: { yes: 1302064, no: 10312 }, sicily: { yes: 432053, no: 667 } };
export const ITALY = { plombieres: 1858, war: 1859, solferino: 1859, villafranca: 1859, thousand: 1860, men: 1000, kingdom: 1861, cavourDied: 1861, venetia: 1866, rome: 1870, capital: 1871 };
export const GERMANY = { zollverein: 1834, bismarck: 1862, ironBlood: 1862, denmark: 1864, austria: 1866, northConf: 1867, ems: 1870, war: [1870, 1871], empire: 1871, frankfurt: 1871, indemnity: 5 };   // indemnity: 5 billion francs

// ---------- 7.3 (look ally): the alliances, 1871–1914 ----------
// Each power's bloc in year y: red Germany and its allies, blue the Entente, dark the isolated or uncommitted.
export const ALLY = { run: 30, from: 1871, to: 1914 };
export const allyYear = c => yearOf(c, ALLY.run, ALLY.from, ALLY.to);
export const POWERS = {
  de: { name: 'Germany', where: any(C('Germany'), PRUSSIA_PL, P('France', ALSACE), NSCHLESWIG) },
  ah: { name: "奧匈帝國", where: any(HABSBURG_CORE, C('Bosnia and Herz.')) },
  it: { name: 'Italy', where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  ru: { name: 'Russia', where: RUSSIA },
  fr: { name: 'France', where: t => t.country === 'France' && !inPoly(ALSACE, t.lon, t.lat) },
  gb: { name: "英國", where: C('United Kingdom', "愛爾蘭") },
};
// [from, to, bloc]: Germany's partners from the Three Emperors' League (1873) to the lapse of the Reinsurance Treaty
// (1890); then France and Russia (1894), Britain and France (1904), Britain and Russia (1907)
export const BLOCS = {
  de: [[1871, 1915, 'red']],
  ah: [[1873, 1915, 'red']],
  it: [[1882, 1915, 'red']],
  ru: [[1873, 1878.5, 'red'], [1881.5, 1890.4, 'red'], [1894, 1915, 'blue']],
  fr: [[1894, 1915, 'blue']],
  gb: [[1904.3, 1915, 'blue']],
};
export const blocOf = (k, y) => (BLOCS[k].find(([a, b]) => y >= a && y < b) || [0, 0, 'dark'])[2];
export const BOSNIA_OCCUPIED = 1878.5, BOSNIA_ANNEXED = 1908.8;
export const ALLY_EVENTS = [
  { y: 1871, text: "德國統一；法國孤立" },
  { y: 1873, text: "三皇同盟" },
  { y: 1878.5, text: "柏林會議；俄國心懷不滿" },
  { y: 1879.8, text: "兩國同盟：德國與奧匈帝國" },
  { y: 1881.5, text: "三皇同盟續約" },
  { y: 1882.4, text: "三國同盟：義大利加入" },
  { y: 1887.4, text: "與俄國的《再保險條約》" },
  { y: 1890.2, text: "俾斯麥被免職；條約失效" },
  { y: 1894, text: "法俄同盟" },
  { y: 1904.3, text: "《英法協約》：英國與法國" },
  { y: 1905.25, text: "第一次摩洛哥危機（丹吉爾）" },
  { y: 1907.65, text: "《英俄協約》：三國協約" },
  { y: 1908.8, text: "奧匈帝國吞併波士尼亞" },
  { y: 1911.5, text: "第二次摩洛哥危機（阿加迪爾）" },
  { y: 1912.8, text: "第一次巴爾幹戰爭（1912–1913 年）" },
  { y: 1913.5, text: "第二次巴爾幹戰爭" },
  { y: 1914.49, text: "薩拉熱窩：大公遇刺（6 月 28 日）" },
];
export const allyEvent = y => last(ALLY_EVENTS, y);
export const CRISES = [
  { key: 'berlin', name: "柏林會議", y: 1878.5, lon: 13.4, lat: 52.52 },
  { key: 'tangier', name: "丹吉爾", y: 1905.25, lon: -5.8, lat: 35.77 },
  { key: 'bosnia', name: "波士尼亞被吞併", y: 1908.8, lon: 17.6, lat: 44.3 },
  { key: 'balkan', name: "巴爾幹戰爭", y: 1912.8, lon: 26.56, lat: 41.68 },
  { key: 'sarajevo', name: "塞拉耶佛", y: 1914.49, lon: 18.41, lat: 43.86 },
];
export const BISMARCK = { dismissed: 1890, league: 1873, dual: 1879, triple: 1882, reinsurance: 1887 };
export const ENTENTE = { francoRussian: 1894, cordiale: 1904, angloRussian: 1907 };
export const BALKAN = { berlin: 1878, bosnia: 1908, first: 1912, second: 1913, sarajevo: 1914 };

// ---------- 7.1 the Vienna settlement, its revolutions and the Crimean War, 1815–1856 ----------
export const CTX = { run: 30, from: 1815, to: 1857 };
export const ctxYear = c => yearOf(c, CTX.run, CTX.from, CTX.to);
// the five great powers of the Concert of Europe, and the Ottoman Empire, in 1815 (lift: so neighbours show their border)
export const POWERS_1815 = [
  { key: 'austria', name: "奧地利帝國", lift: 0.16, where: any(HABSBURG_CORE, P('Italy', LOMBARDY), STEPS.find(s => s.key === 'venetia').where) },
  { key: 'prussia', name: "普魯士", lift: 0.22, where: STEPS.find(s => s.key === 'prussia').where },
  { key: 'russia', name: 'Russia', lift: 0.1, where: RUSSIA },
  { key: 'france', name: 'France', lift: 0.14, where: t => t.country === 'France' && !SAVOY_NICE(t) },
  { key: 'britain', name: "英國", lift: 0.14, where: C('United Kingdom', "愛爾蘭") },
  { key: 'ottoman', name: "鄂圖曼帝國", lift: 0.06, where: any(C("土耳其", "保加利亞", "馬其頓", "阿爾巴尼亞", "科索沃", 'Bosnia and Herz.', "敘利亞", "伊拉克", "黎巴嫩", "約旦", "賽普勒斯", "北賽普勒斯"),
    t => t.country === 'Serbia' && !VOJVODINA(t), t => t.country === 'Romania' && !TRANSYLVANIA(t), t => t.country === 'Greece' && t.lat > 39.2) },
  { key: 'greece', name: "希臘（1830 年前屬鄂圖曼）", lift: 0.06, until: 1830, where: t => t.country === 'Greece' && t.lat <= 39.2 },
];
// the risings against the settlement, each in its year, and the war that broke the Concert
export const REVOLTS = [
  { key: 'cadiz', name: "西班牙", y: 1820, lon: -6.3, lat: 36.5, wave: 1820, text: "軍官們迫使斐迪南七世接受憲法；法軍恢復其統治（1823 年）" },
  { key: 'naples', name: "那不勒斯", y: 1820.5, lon: 14.25, lat: 40.85, wave: 1820, text: "燒炭黨人迫使國王接受憲法；奧地利軍隊終結了它（1821 年）" },
  { key: 'greece', name: 'Greece', y: 1821.2, lon: 22.0, lat: 37.5, wave: 1820, text: "希臘獨立戰爭，在英、法、俄的協助下於 1830 年獲勝" },
  { key: 'decembrists', name: "聖彼得堡", y: 1825.95, lon: 30.3, lat: 59.94, wave: 1820, text: "十二月黨人，要求憲法的軍官，被尼古拉一世鎮壓" },
  { key: 'paris1830', name: "巴黎", y: 1830.55, lon: 2.35, lat: 48.86, wave: 1830, text: "七月革命：查理十世下台，路易–菲利普上台" },
  { key: 'brussels', name: "布魯塞爾", y: 1830.7, lon: 4.35, lat: 50.85, wave: 1830, text: "比利時脫離荷蘭（1831 年獲承認獨立，1839 年獲得保證）" },
  { key: 'warsaw', name: "華沙", y: 1830.9, lon: 21.0, lat: 52.23, wave: 1830, text: "反抗俄國統治的十一月起義，1831 年被鎮壓" },
  { key: 'paris1848', name: "巴黎", y: 1848.15, lon: 2.35, lat: 48.86, wave: 1848, text: "二月：路易–菲利普垮台；第二共和" },
  { key: 'vienna', name: "維也納", y: 1848.2, lon: 16.37, lat: 48.21, wave: 1848, text: "三月：梅特涅逃亡" },
  { key: 'milan', name: "米蘭", y: 1848.22, lon: 9.19, lat: 45.46, wave: 1848, text: "五日起義趕走了奧地利人；皮埃蒙特參戰，並且戰敗" },
  { key: 'budapest', name: "布達佩斯", y: 1848.21, lon: 19.04, lat: 47.5, wave: 1848, text: "匈牙利取得自治；俄國軍隊協助將其鎮壓（1849 年）" },
  { key: 'berlin', name: "柏林", y: 1848.22, lon: 13.4, lat: 52.52, wave: 1848, text: "三月：街壘；國王承諾制定憲法" },
  { key: 'frankfurt', name: "法蘭克福", y: 1848.38, lon: 8.68, lat: 50.11, wave: 1848, text: "五月：法蘭克福國民議會召開，要統一德國" },
  { key: 'prague', name: "布拉格", y: 1848.45, lon: 14.42, lat: 50.08, wave: 1848, text: "六月：斯拉夫人大會；起義在砲轟下投降" },
  { key: 'rome', name: "羅馬", y: 1849.1, lon: 12.5, lat: 41.9, wave: 1848, text: "羅馬共和國（馬志尼、加里波底），被法軍終結" },
];
export const CRIMEA = { from: 1853, to: 1856, lon: 33.5, lat: 44.6, place: "塞凡堡", treaty: "《巴黎條約》（1856 年）", piedmont: 1855 };
export const ctxEvent = y => { const r = last(REVOLTS, y); return y >= CRIMEA.from + 0.8 ? { y: CRIMEA.from + 0.8, name: "克里米亞戰爭", text: `${CRIMEA.from}–${CRIMEA.to} 年：英國、法國（自 ${CRIMEA.piedmont} 年起還有皮埃蒙特）與鄂圖曼對抗俄國` } : r; };
export const VIENNA = { from: 1814, to: 1815, five: ["奧地利", "英國", 'France', "普魯士", 'Russia'], carlsbad: 1819, metternichFled: 1848 };

// ---------- 7.2 nationalism: its forms, on five plinths ----------
export const NAT = { run: 30 };
export const FORMS = [
  { key: 'romantic', name: 'romantic', what: "一個民族的靈魂存在於它的語言、歌謠與故事中", who: "費希特、格林兄弟" },
  { key: 'liberal', name: 'liberal', what: "憲法之下的自由民族", who: "馬志尼的青年義大利" },
  { key: 'state', name: "保守派", what: "被用來建立強大國家的民族主義", who: "拿破崙三世、加富爾、俾斯麥" },
  { key: 'racial', name: "種族主義與沙文主義", what: "把民族視為種族；反猶太主義", who: "德雷福斯事件、卡爾·盧埃格" },
  { key: 'zion', name: "錫安主義", what: "一個猶太民族，作為對反猶太主義的回應", who: "西奧多·赫茨爾" },
];
export const formU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.13 * i, 0.13 + 0.13 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const formNow = c => { const u = frac(c / NAT.run); let k = 0; FORMS.forEach((m, i) => { if (u >= 0.03 + 0.13 * i) k = i; }); return FORMS[k]; };
export const barU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.025 * i, 0.12 + 0.025 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const NATS = { fichte: [1807, 1808], grimm: 1812, mazzini: 1831, slavic: 1848, dreyfus: 1894, zola: 1898, dreyfusCleared: 1906, lueger: [1897, 1910], stoecker: 1878, herzl: 1896, basel: 1897, ausgleich: 1867, pogroms: 1881, napoleonIII: 1852 };
// Austria-Hungary's languages, census of 1910 (the Austrian half counted the language of daily use, the Hungarian half
// the mother tongue): thousands of speakers (Wikipedia, "Ethnic and religious composition of Austria-Hungary")
export const AH1910 = { total: 51390, langs: [["德國", 12007], ["匈牙利人", 10056], ["捷克人", 6442], ['Serbo-Croatian', 5622], ["波蘭人", 4977], ["魯塞尼亞人", 3998], ["羅馬尼亞人", 3224], ["斯洛伐克人", 1968], ["斯洛維尼亞人", 1256], ["義大利文", 768]] };
export const ahPct = name => 100 * AH1910.langs.find(l => l[0] === name)[1] / AH1910.total;

// ---------- 7.4 Darwin's tree of life, and its misuse ----------
export const TREE = { run: 30, levels: 6, seed: 20, beagle: [1831, 1836], notebook: 1837, wallace: 1858, origin: 1859, descent: 1871, spencer: 1864, galton: 1883 };
export const treeU = c => smooth(0.04, 0.7, frac(c / TREE.run)) * (1 - smooth(0.93, 0.99, frac(c / TREE.run)));

// ---------- 7.5 the age of progress and modernity: certainty, then doubt ----------
export const MOD = { run: 30 };
// the orrery's planets: each period divides the run (integer harmonics), so the clockwork closes on itself
export const PLANETS = [{ r: 1.1, n: 6 }, { r: 1.75, n: 4 }, { r: 2.4, n: 3 }, { r: 3.05, n: 2 }];
export const IDEAS = [
  { key: 'comte', y: 1830, who: "奧古斯特·孔德", what: "實證主義：只有科學能給予知識（《實證哲學教程》，1830–1842 年）", side: 'old' },
  { key: 'darwin', y: 1859, who: "查爾斯·達爾文", what: "《物種起源》", side: 'old' },
  { key: 'marx', y: 1867, who: "卡爾·馬克思", what: "《資本論》：一種「科學的」社會主義", side: 'old' },
  { key: 'nietzsche', y: 1882, who: "弗里德里希·尼采", what: "「上帝已死」（《快樂的科學》，1882 年）；權力意志", side: 'new' },
  { key: 'freud', y: 1900, who: "西格蒙德·佛洛伊德", what: "《夢的解析》：潛意識", side: 'new' },
  { key: 'planck', y: 1900.9, who: "馬克斯·普朗克", what: "能量以量子為單位", side: 'new' },
  { key: 'einstein', y: 1905, who: "阿爾伯特·愛因斯坦", what: "狹義相對論：沒有絕對的空間與時間", side: 'new' },
  { key: 'bergson', y: 1907, who: "亨利·柏格森", what: "《創造進化論》：直覺與生命衝力", side: 'new' },
  { key: 'sorel', y: 1908, who: "喬治·索雷爾", what: "《論暴力》：總罷工的神話", side: 'new' },
];
export const MODT = { from: 1825, to: 1915 };
export const modYear = c => yearOf(c, MOD.run, MODT.from, MODT.to);
export const ideaNow = y => last(IDEAS, y);
export const doubtU = c => smooth(MODT.from + 0.6 * (MODT.to - MODT.from), MODT.to - 4, modYear(c));   // from about 1879 the clockwork loses its certainty
export const SCIENCE = { pasteur: 1862, lister: 1867, xrays: 1895, becquerel: 1896, curieNobel: 1903, rutherford: 1911, generalRelativity: 1915 };

// ---------- 7.6 the new imperialism: Africa, 1870–1914, tile by tile (Britannica, by modern country) ----------
export const AFR = { run: 30, from: 1870, to: 1914, share1870: 10, share1914: 90 };   // about 10% of Africa under European rule in 1870, about 90% by 1914
export const afrYear = c => yearOf(c, AFR.run, AFR.from, AFR.to);
export const AFRICA = [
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
  { pow: 'ot', who: "比利時", name: "剛果自由邦（利奧波德二世的私人領地），1908 年起為比屬剛果", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("剛果民主共和國") },
  { pow: 'ot', who: 'Germany', name: "多哥蘭", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("多哥") },
  { pow: 'ot', who: 'Germany', name: "喀麥隆（德屬）", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("喀麥隆") },
  { pow: 'ot', who: 'Germany', name: "德屬西南非", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("納米比亞") },
  { pow: 'ot', who: 'Germany', name: "德屬東非", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("坦尚尼亞", "盧安達", "蒲隆地") },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（沿海）", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（內陸）", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "葡萄牙", name: "莫三比克", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("莫三比克") },
  { pow: 'ot', who: "葡萄牙", name: "葡屬幾內亞", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: 'Italy', name: "厄利垂亞", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("厄利垂亞") },
  { pow: 'ot', who: 'Italy', name: "義屬索馬利蘭", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("索馬利亞") },
  { pow: 'ot', who: 'Italy', name: "利比亞（從鄂圖曼帝國手中奪取）", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("利比亞") },
  { pow: 'ot', who: "西班牙", name: "西屬撒哈拉", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("西撒哈拉") },
  { pow: 'ot', who: "西班牙", name: "摩洛哥北部", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "西班牙", name: "西屬幾內亞", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("赤道幾內亞") },
];
export const INDEPENDENT = ["衣索比亞", "賴比瑞亞"];   // the two African states still independent in 1914
export const AFR_EVENTS = [
  { y: 1869, text: "蘇伊士運河通航" },
  { y: 1879, text: "史坦利為利奧波德二世圈占剛果" },
  { y: 1882, text: "英國占領埃及" },
  { y: 1884, text: "柏林會議，1884–1885" },
  { y: 1896, text: "衣索比亞在阿杜瓦擊敗義大利" },
  { y: 1898, text: "恩圖曼戰役；法紹達危機" },
  { y: 1899, text: "南非（波耳）戰爭，1899–1902" },
  { y: 1908, text: "比利時從利奧波德二世手中接管剛果" },
  { y: 1912, text: "摩洛哥被瓜分；義大利奪取利比亞" },
];
export const afrEvent = y => last(AFR_EVENTS, y);
export const afrLatest = (pow, y) => { let best = null; for (const r of AFRICA) if (r.pow === pow && r.d0 <= y && r.d0 >= 1860 && (!best || r.d0 >= best.d0)) best = r; return best; };
// Fieldhouse's figures, as quoted by Headrick (The Tools of Empire, 1981): land occupied or controlled by Europeans and
// their descendants (former colonies such as the Americas included), percent of the world's land surface
export const LANDSHARE = [[1800, 35], [1878, 67], [1914, 84]];
export const BERLIN_CONF = { from: 1884, to: 1885, powers: 14 };   // 14 states sent delegates; no African ruler was invited
// the methods: weapons, transport and communication, medicine (Britannica)
export const TECH = { quinine: 1820, dreyse: 1841, minie: 1849, suez: 1869, maxim: 1884, pasteur: 1862, lister: 1867, ether: 1846 };
export const OMDURMAN = { y: 1898, britishDead: 48, sudaneseDead: [10000, 12000] };   // estimates of the Sudanese dead vary

// ---------- 7.7 the European empires in 1914, and the answers to them ----------
// pow: br Britain, fr France, ot the other European powers (Belgium, Germany, Netherlands, Portugal, Italy, Spain)
export const EMPIRES = [
  { pow: 'br', where: any(C("加拿大", "澳洲", "紐西蘭", "印度", "巴基斯坦", "孟加拉", "緬甸", "斯里蘭卡", "馬來西亞", "南非", "賴索托", 'eSwatini', "波札那", "辛巴威",
    "尚比亞", "馬拉威", "肯亞", "烏干達", "蘇丹", "南蘇丹", "埃及", 'Nigeria', "迦納", "獅子山", "甘比亞", "索馬利蘭", "蓋亞那"), t => t.country === 'Papua New Guinea' && t.lat < -7) },
  { pow: 'fr', where: any(C("阿爾及利亞", "突尼西亞", "茅利塔尼亞", "塞內加爾", "馬利", "幾內亞", "象牙海岸", "布吉納法索", "貝南", "尼日", "查德", "中非共和國", "剛果", "加彭",
    "馬達加斯加", "吉布地", "越南", "寮國", "柬埔寨", "新喀里多尼亞"), t => t.country === 'Morocco' && t.lat < 34.8, t => t.country === 'France' && t.lon < -40) },
  { pow: 'ot', where: any(C("剛果民主共和國", "多哥", "喀麥隆", "納米比亞", "坦尚尼亞", "盧安達", "蒲隆地", 'Angola', "莫三比克", 'Guinea-Bissau', 'Timor-Leste', "厄利垂亞", "索馬利亞",
    "利比亞", "西撒哈拉", "赤道幾內亞", "印尼", "蘇利南"), t => t.country === 'Papua New Guinea' && t.lat >= -7, t => t.country === 'Morocco' && t.lat >= 34.8) },
];
export const EMP = { run: 30, from: 1855, to: 1914 };
export const empYear = c => yearOf(c, EMP.run, EMP.from, EMP.to);
// kind: the answers to empire (resist), and the crises between the powers it caused (crisis)
export const ANSWERS = [
  { key: 'sepoy', name: "印度兵變", y: 1857, lon: 77.7, lat: 29, kind: 'resist', text: "公司的印度士兵起事；英國王室接管印度（1858 年）" },
  { key: 'meiji', name: "明治維新", y: 1868, lon: 139.7, lat: 35.7, kind: 'resist', text: "日本為保持自由而現代化，自己也成為帝國" },
  { key: 'zulu', name: "祖魯人的抵抗", y: 1879, lon: 30.65, lat: -28.36, kind: 'resist', text: "祖魯人在伊桑德爾瓦納殲滅一支英軍縱隊（1 月 22 日）" },
  { key: 'congress', name: "印度國民大會黨", y: 1885, lon: 72.88, lat: 19.08, kind: 'resist', text: "受過西方教育的印度人組織起來，爭取在政府中的發言權" },
  { key: 'adwa', name: "阿杜瓦", y: 1896, lon: 38.9, lat: 14.17, kind: 'resist', text: "衣索比亞擊敗義大利並保持獨立" },
  { key: 'fashoda', name: "法紹達", y: 1898, lon: 32.1, lat: 9.9, kind: 'crisis', text: "英法軍隊在尼羅河相遇；法國退讓" },
  { key: 'boxer', name: "義和團之亂", y: 1900, lon: 116.4, lat: 39.9, kind: 'resist', text: "義和團圍攻北京的使館區；八國聯軍將其鎮壓" },
  { key: 'tangier', name: "丹吉爾", y: 1905, lon: -5.8, lat: 35.77, kind: 'crisis', text: "威廉二世支持摩洛哥獨立；英國支持法國" },
  { key: 'agadir', name: "阿加迪爾", y: 1911, lon: -9.6, lat: 30.4, kind: 'crisis', text: "一艘德國砲艦；法國保有摩洛哥，德國得到剛果的一部分" },
];
export const answerNow = y => last(ANSWERS, y);
export const DEBATE = { panGerman: 1891, hobson: 1902, lenin: 1917, congoReform: 1904, boer: [1899, 1902] };

// ---------- 7.8 four easels: Romanticism, Realism, Impressionism, Cubism ----------
export const ART = { run: 30 };
export const EASELS = [
  { key: 'romantic', name: "浪漫主義", when: "約 1800–1850 年", work: "弗里德里希，《霧海上的旅人》（約 1818 年）" },
  { key: 'realist', name: "寫實主義", when: "約 1840–1880 年", work: "米勒，《拾穗》（1857 年）" },
  { key: 'impression', name: "印象派", when: "自 1874 年起", work: "莫內，《印象·日出》（1872 年）" },
  { key: 'cubist', name: "立體派", when: "自 1907 年起", work: "畢卡索與布拉克，自 1907–1908 年起" },
];
export const easelU = (c, i) => { const u = frac(c / ART.run); return smooth(0.04 + 0.2 * i, 0.2 + 0.2 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const easelNow = c => { const u = frac(c / ART.run); let k = 0; EASELS.forEach((e, i) => { if (u >= 0.04 + 0.2 * i) k = i; }); return EASELS[k]; };
export const ARTS = { goya: 1814, wanderer: 1818, frankenstein: 1818, hayWain: 1821, ninth: 1824, liberty: 1830, hugo: 1862, stoneBreakers: 1849, gleaners: 1857, hardTimes: 1854, crime: 1866, war: 1869, germinal: 1885,
  refuses: 1863, sunrise: 1872, firstShow: 1874, starry: 1889, fauves: 1905, demoiselles: 1907, rite: 1913, lyrical: 1798 };

// ---------- 7.9 causation: the century on one line, causes joined to their effects ----------
// [year, short name, row (0 nations and unification, 1 alliances and empire, 2 ideas and arts), the name of its cause or null]
const EV = [
  [1815, "維也納會議", 0, null],
  [1830, "1830 年革命", 0, "維也納會議"],
  [1848, "1848 年革命", 0, "維也納會議"],
  [1854, "克里米亞戰爭", 0, "維也納會議"],
  [1857, "印度兵變", 1, null],
  [1859, "物種起源", 2, null],
  [1861, "義大利王國", 0, "克里米亞戰爭"],
  [1864, "「適者生存」", 2, "物種起源"],
  [1871, "德意志帝國", 0, "克里米亞戰爭"],
  [1874, "印象派", 2, null],
  [1879, "德奧同盟", 1, "德意志帝國"],
  [1884, "柏林會議", 1, "德意志帝國"],
  [1890, "俾斯麥遭解職", 1, null],
  [1894, "法俄同盟", 1, "俾斯麥遭解職"],
  [1898, "法紹達", 1, "柏林會議"],
  [1900, "佛洛伊德、普朗克", 2, null],
  [1904, "英法協約", 1, "法紹達"],
  [1905, "丹吉爾危機", 1, "英法協約"],
  [1908, "波士尼亞被吞併", 0, null],
  [1912, "巴爾幹戰爭", 0, "波士尼亞被吞併"],
  [1914, "塞拉耶佛", 0, "巴爾幹戰爭"],
];
export const EVENTS = EV.map(([y, name, row, cause]) => ({ y, name, row, cause: cause ? EV.findIndex(e => e[1] === cause) : -1 }));
export const CAUSE = { run: 30, from: 1812, to: 1916 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
