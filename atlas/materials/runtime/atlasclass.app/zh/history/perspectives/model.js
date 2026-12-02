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
const HABSBURG_CORE = any(C("奥地利", "捷克", "斯洛伐克", "匈牙利", "斯洛文尼亚", "克罗地亚"), GALICIA, TRANSYLVANIA, VOJVODINA, P('Italy', TRENTINO), P('Italy', TRIESTE));
const RUSSIA = t => (['Russia', "芬兰", "爱沙尼亚", "拉脱维亚", "立陶宛", "白俄罗斯", "摩尔多瓦", "佐治亚", "亚美尼亚", "阿塞拜疆", "哈萨克斯坦"].includes(t.country) && !PRUSSIA_PL(t))
  || (t.country === 'Ukraine' && !GALICIA(t)) || (t.country === 'Poland' && !PRUSSIA_PL(t) && !GALICIA(t));
const NSCHLESWIG = t => t.country === 'Denmark' && t.lat < 55.45 && t.lon < 10.0;

// ---------- the cover and 7.3: Italy and Germany unified, region by region (Britannica) ----------
// side: it the Kingdom of Sardinia, then Italy; de Prussia, then Germany; at the Austrian lands in Italy (until).
// d0–d1: the region's tiles fill from its seed between the two dates (one date: all at once).
export const UNI = { run: 30, from: 1856, to: 1872 };
export const uniYear = c => yearOf(c, UNI.run, UNI.from, UNI.to);
export const STEPS = [
  { side: 'it', key: 'piedmont', name: "撒丁王国（皮埃蒙特）", d0: 1815, d1: 1815, seed: [7.7, 45.1], where: any(P('Italy', PIEDMONT), SARDINIA, SAVOY_NICE) },
  { side: 'it', key: 'lombardy', name: "伦巴第，来自奥地利", d0: 1859.5, d1: 1859.6, seed: [9.2, 45.5], where: P('Italy', LOMBARDY) },
  { side: 'it', key: 'duchies', name: "帕尔马、摩德纳、托斯卡纳和罗马涅，通过公民投票", d0: 1860.2, d1: 1860.3, seed: [11.25, 43.8], where: P('Italy', DUCHIES) },
  { side: 'it', key: 'south', name: "西西里和那不勒斯，被加里波第的千人军夺取", d0: 1860.37, d1: 1860.7, seed: [12.44, 37.8], where: P('Italy', SOUTH) },
  { side: 'it', key: 'marche', name: "马尔凯和翁布里亚，来自教皇", d0: 1860.7, d1: 1860.8, seed: [13.5, 43.6], where: P('Italy', MARCHE) },
  { side: 'it', key: 'venetia', name: "威尼托，来自奥地利", d0: 1866.8, d1: 1866.9, seed: [12.3, 45.4], where: t => t.country === 'Italy' && t.lat > 44.75 && t.lon > 10.6 && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'it', key: 'rome', name: "罗马和拉齐奥，来自教皇", d0: 1870.72, d1: 1870.8, seed: [12.5, 41.9], where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'de', key: 'prussia', name: "普鲁士", d0: 1815, d1: 1815, seed: [13.4, 52.5], where: any(PRUSSIA_E, PRUSSIA_W, PRUSSIA_PL) },
  { side: 'de', key: 'schleswig', name: "石勒苏益格和荷尔斯泰因，来自丹麦", d0: 1864.8, d1: 1864.9, seed: [9.6, 54.4], where: any(t => t.country === 'Germany' && t.lat > 53.4 && t.lon < 11.2, NSCHLESWIG) },
  { side: 'de', key: 'annex', name: "汉诺威、黑森–卡塞尔、拿骚和法兰克福，被兼并", d0: 1866.6, d1: 1866.7, seed: [9.7, 52.4], where: t => t.country === 'Germany' && t.lat >= 50.0 && t.lon < 11.0 },
  { side: 'de', key: 'north', name: "北德意志邦联的其余部分", d0: 1867.3, d1: 1867.4, seed: [12.4, 51.3], where: t => t.country === 'Germany' && t.lat >= 49.9 },
  { side: 'de', key: 'southde', name: "巴伐利亚、符腾堡、巴登和黑森南部", d0: 1871.0, d1: 1871.05, seed: [11.6, 48.1], where: C('Germany') },
  { side: 'de', key: 'alsace', name: "阿尔萨斯–洛林，来自法国", d0: 1871.36, d1: 1871.4, seed: [7.75, 48.6], where: P('France', ALSACE) },
];
// the Austrian lands in Italy, and the empire behind them (dark), until each was lost
export const AUSTRIA_IT = [
  { name: "伦巴第", until: 1859.5, where: P('Italy', LOMBARDY) },
  { name: "威尼托", until: 1866.8, where: STEPS.find(s => s.key === 'venetia').where },
  { name: "特伦蒂诺和的里雅斯特（“未收复的意大利”）", until: 1919, where: any(P('Italy', TRENTINO), P('Italy', TRIESTE)) },
  { name: "奥地利帝国", until: 1919, where: C("奥地利", "捷克", "斯洛伐克", "匈牙利", "斯洛文尼亚", "克罗地亚") },
];
export const SAVOY_LOST = 1860.25;   // Savoy and Nice to France (Treaty of Turin, 24 March 1860), Napoleon III's price
export const isSavoy = SAVOY_NICE;
export const UNI_EVENTS = [
  { y: 1856, text: "巴黎会议结束克里米亚战争" },
  { y: 1858.5, text: "加富尔和拿破仑三世在普隆比埃会晤" },
  { y: 1859.4, text: "对奥地利的战争：马真塔和索尔费里诺" },
  { y: 1860.2, text: "意大利中部举行公民投票；萨伏依和尼斯归法国" },
  { y: 1860.37, text: "加里波第的千人军在马尔萨拉登陆（5 月 11 日）" },
  { y: 1860.8, text: "南部举行公民投票（10 月 21 日）" },
  { y: 1861.2, text: "意大利王国宣告成立（3 月 17 日）" },
  { y: 1862.7, text: "俾斯麦出任普鲁士首相" },
  { y: 1864.1, text: "普鲁士和奥地利对丹麦作战" },
  { y: 1866.5, text: "普鲁士在柯尼希格雷茨击败奥地利（7 月 3 日）" },
  { y: 1867.3, text: "北德意志邦联" },
  { y: 1870.55, text: "普法战争；色当（9 月 2 日）" },
  { y: 1870.72, text: "意大利军队进入罗马（9 月 20 日）" },
  { y: 1871.05, text: "德意志帝国在凡尔赛宣告成立（1 月 18 日）" },
  { y: 1871.36, text: "《法兰克福条约》：阿尔萨斯–洛林归德国" },
];
export const uniEvent = y => last(UNI_EVENTS, y);
export const UNI_PLACES = [
  { key: 'turin', name: "都灵", lon: 7.69, lat: 45.07, side: 'it', y: 1815 },
  { key: 'marsala', name: "马尔萨拉", lon: 12.44, lat: 37.8, side: 'it', y: 1860.37 },
  { key: 'rome', name: "罗马", lon: 12.5, lat: 41.9, side: 'it', y: 1870.72 },
  { key: 'berlin', name: "柏林", lon: 13.4, lat: 52.52, side: 'de', y: 1815 },
  { key: 'koniggratz', name: "柯尼希格雷茨", lon: 15.83, lat: 50.21, side: 'de', y: 1866.5 },
  { key: 'sedan', name: "色当", lon: 4.94, lat: 49.7, side: 'de', y: 1870.67 },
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
  ah: { name: "奥匈帝国", where: any(HABSBURG_CORE, C('Bosnia and Herz.')) },
  it: { name: 'Italy', where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  ru: { name: 'Russia', where: RUSSIA },
  fr: { name: 'France', where: t => t.country === 'France' && !inPoly(ALSACE, t.lon, t.lat) },
  gb: { name: "英国", where: C('United Kingdom', "爱尔兰") },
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
  { y: 1871, text: "德国统一；法国孤立" },
  { y: 1873, text: "三皇同盟" },
  { y: 1878.5, text: "柏林会议；俄国心怀不满" },
  { y: 1879.8, text: "两国同盟：德国与奥匈帝国" },
  { y: 1881.5, text: "三皇同盟续约" },
  { y: 1882.4, text: "三国同盟：意大利加入" },
  { y: 1887.4, text: "与俄国的《再保险条约》" },
  { y: 1890.2, text: "俾斯麦被解职；条约失效" },
  { y: 1894, text: "法俄同盟" },
  { y: 1904.3, text: "英法协约：英国与法国" },
  { y: 1905.25, text: "第一次摩洛哥危机（丹吉尔）" },
  { y: 1907.65, text: "英俄协约：三国协约" },
  { y: 1908.8, text: "奥匈帝国吞并波斯尼亚" },
  { y: 1911.5, text: "第二次摩洛哥危机（阿加迪尔）" },
  { y: 1912.8, text: "第一次巴尔干战争（1912–1913）" },
  { y: 1913.5, text: "第二次巴尔干战争" },
  { y: 1914.49, text: "萨拉热窝：大公遇刺（6 月 28 日）" },
];
export const allyEvent = y => last(ALLY_EVENTS, y);
export const CRISES = [
  { key: 'berlin', name: "柏林会议", y: 1878.5, lon: 13.4, lat: 52.52 },
  { key: 'tangier', name: "丹吉尔", y: 1905.25, lon: -5.8, lat: 35.77 },
  { key: 'bosnia', name: "波斯尼亚被吞并", y: 1908.8, lon: 17.6, lat: 44.3 },
  { key: 'balkan', name: "巴尔干战争", y: 1912.8, lon: 26.56, lat: 41.68 },
  { key: 'sarajevo', name: "萨拉热窝", y: 1914.49, lon: 18.41, lat: 43.86 },
];
export const BISMARCK = { dismissed: 1890, league: 1873, dual: 1879, triple: 1882, reinsurance: 1887 };
export const ENTENTE = { francoRussian: 1894, cordiale: 1904, angloRussian: 1907 };
export const BALKAN = { berlin: 1878, bosnia: 1908, first: 1912, second: 1913, sarajevo: 1914 };

// ---------- 7.1 the Vienna settlement, its revolutions and the Crimean War, 1815–1856 ----------
export const CTX = { run: 30, from: 1815, to: 1857 };
export const ctxYear = c => yearOf(c, CTX.run, CTX.from, CTX.to);
// the five great powers of the Concert of Europe, and the Ottoman Empire, in 1815 (lift: so neighbours show their border)
export const POWERS_1815 = [
  { key: 'austria', name: "奥地利帝国", lift: 0.16, where: any(HABSBURG_CORE, P('Italy', LOMBARDY), STEPS.find(s => s.key === 'venetia').where) },
  { key: 'prussia', name: "普鲁士", lift: 0.22, where: STEPS.find(s => s.key === 'prussia').where },
  { key: 'russia', name: 'Russia', lift: 0.1, where: RUSSIA },
  { key: 'france', name: 'France', lift: 0.14, where: t => t.country === 'France' && !SAVOY_NICE(t) },
  { key: 'britain', name: "英国", lift: 0.14, where: C('United Kingdom', "爱尔兰") },
  { key: 'ottoman', name: "奥斯曼帝国", lift: 0.06, where: any(C("土耳其", "保加利亚", "马其顿", "阿尔巴尼亚", "科索沃", 'Bosnia and Herz.', "叙利亚", "伊拉克", "黎巴嫩", "约旦", "塞浦路斯", "北塞浦路斯"),
    t => t.country === 'Serbia' && !VOJVODINA(t), t => t.country === 'Romania' && !TRANSYLVANIA(t), t => t.country === 'Greece' && t.lat > 39.2) },
  { key: 'greece', name: "希腊（1830 年前属奥斯曼）", lift: 0.06, until: 1830, where: t => t.country === 'Greece' && t.lat <= 39.2 },
];
// the risings against the settlement, each in its year, and the war that broke the Concert
export const REVOLTS = [
  { key: 'cadiz', name: "西班牙", y: 1820, lon: -6.3, lat: 36.5, wave: 1820, text: "军官迫使斐迪南七世接受宪法；法国军队使他复位（1823）" },
  { key: 'naples', name: "那不勒斯", y: 1820.5, lon: 14.25, lat: 40.85, wave: 1820, text: "烧炭党人迫使国王接受宪法；奥地利军队终结了它（1821）" },
  { key: 'greece', name: 'Greece', y: 1821.2, lon: 22.0, lat: 37.5, wave: 1820, text: "希腊独立战争，在英、法、俄的帮助下于 1830 年获胜" },
  { key: 'decembrists', name: "圣彼得堡", y: 1825.95, lon: 30.3, lat: 59.94, wave: 1820, text: "十二月党人，即要求宪法的军官，被尼古拉一世镇压" },
  { key: 'paris1830', name: "巴黎", y: 1830.55, lon: 2.35, lat: 48.86, wave: 1830, text: "七月革命：查理十世下台，路易–菲利普上台" },
  { key: 'brussels', name: "布鲁塞尔", y: 1830.7, lon: 4.35, lat: 50.85, wave: 1830, text: "比利时脱离荷兰（1831 年独立获承认，1839 年获保证）" },
  { key: 'warsaw', name: "华沙", y: 1830.9, lon: 21.0, lat: 52.23, wave: 1830, text: "反抗俄国统治的十一月起义，1831 年被镇压" },
  { key: 'paris1848', name: "巴黎", y: 1848.15, lon: 2.35, lat: 48.86, wave: 1848, text: "2 月：路易–菲利普倒台；第二共和国" },
  { key: 'vienna', name: "维也纳", y: 1848.2, lon: 16.37, lat: 48.21, wave: 1848, text: "3 月：梅特涅出逃" },
  { key: 'milan', name: "米兰", y: 1848.22, lon: 9.19, lat: 45.46, wave: 1848, text: "五日起义赶走了奥地利人；皮埃蒙特参战，战败" },
  { key: 'budapest', name: "布达佩斯", y: 1848.21, lon: 19.04, lat: 47.5, wave: 1848, text: "匈牙利取得自治；俄军帮助镇压（1849）" },
  { key: 'berlin', name: "柏林", y: 1848.22, lon: 13.4, lat: 52.52, wave: 1848, text: "3 月：街垒；国王承诺制定宪法" },
  { key: 'frankfurt', name: "法兰克福", y: 1848.38, lon: 8.68, lat: 50.11, wave: 1848, text: "5 月：法兰克福议会开会，要统一德国" },
  { key: 'prague', name: "布拉格", y: 1848.45, lon: 14.42, lat: 50.08, wave: 1848, text: "6 月：斯拉夫人大会；起义遭炮击而投降" },
  { key: 'rome', name: "罗马", y: 1849.1, lon: 12.5, lat: 41.9, wave: 1848, text: "罗马共和国（马志尼、加里波第），被法国军队终结" },
];
export const CRIMEA = { from: 1853, to: 1856, lon: 33.5, lat: 44.6, place: "塞瓦斯托波尔", treaty: "《巴黎条约》（1856）", piedmont: 1855 };
export const ctxEvent = y => { const r = last(REVOLTS, y); return y >= CRIMEA.from + 0.8 ? { y: CRIMEA.from + 0.8, name: "克里米亚战争", text: `${CRIMEA.from}–${CRIMEA.to}：英国、法国（自 ${CRIMEA.piedmont} 年起还有皮埃蒙特）与奥斯曼人一起对抗俄国` } : r; };
export const VIENNA = { from: 1814, to: 1815, five: ["奥地利", "英国", 'France', "普鲁士", 'Russia'], carlsbad: 1819, metternichFled: 1848 };

// ---------- 7.2 nationalism: its forms, on five plinths ----------
export const NAT = { run: 30 };
export const FORMS = [
  { key: 'romantic', name: 'romantic', what: "一个民族的灵魂体现在它的语言、歌曲和故事中", who: "费希特、格林兄弟" },
  { key: 'liberal', name: 'liberal', what: "宪法之下的自由民族", who: "马志尼的青年意大利" },
  { key: 'state', name: "保守派", what: "利用民族主义来建设强大的国家", who: "拿破仑三世、加富尔、俾斯麦" },
  { key: 'racial', name: "种族主义和沙文主义", what: "民族即种族；反犹主义", who: "德雷福斯事件、卡尔·卢埃格尔" },
  { key: 'zion', name: "犹太复国主义", what: "一个犹太民族，对反犹主义的回应", who: "西奥多·赫茨尔" },
];
export const formU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.13 * i, 0.13 + 0.13 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const formNow = c => { const u = frac(c / NAT.run); let k = 0; FORMS.forEach((m, i) => { if (u >= 0.03 + 0.13 * i) k = i; }); return FORMS[k]; };
export const barU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.025 * i, 0.12 + 0.025 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const NATS = { fichte: [1807, 1808], grimm: 1812, mazzini: 1831, slavic: 1848, dreyfus: 1894, zola: 1898, dreyfusCleared: 1906, lueger: [1897, 1910], stoecker: 1878, herzl: 1896, basel: 1897, ausgleich: 1867, pogroms: 1881, napoleonIII: 1852 };
// Austria-Hungary's languages, census of 1910 (the Austrian half counted the language of daily use, the Hungarian half
// the mother tongue): thousands of speakers (Wikipedia, "Ethnic and religious composition of Austria-Hungary")
export const AH1910 = { total: 51390, langs: [["德国", 12007], ["匈牙利人", 10056], ["捷克人", 6442], ['Serbo-Croatian', 5622], ["波兰人", 4977], ["鲁塞尼亚人", 3998], ["罗马尼亚人", 3224], ["斯洛伐克人", 1968], ["斯洛文尼亚人", 1256], ["意大利语", 768]] };
export const ahPct = name => 100 * AH1910.langs.find(l => l[0] === name)[1] / AH1910.total;

// ---------- 7.4 Darwin's tree of life, and its misuse ----------
export const TREE = { run: 30, levels: 6, seed: 20, beagle: [1831, 1836], notebook: 1837, wallace: 1858, origin: 1859, descent: 1871, spencer: 1864, galton: 1883 };
export const treeU = c => smooth(0.04, 0.7, frac(c / TREE.run)) * (1 - smooth(0.93, 0.99, frac(c / TREE.run)));

// ---------- 7.5 the age of progress and modernity: certainty, then doubt ----------
export const MOD = { run: 30 };
// the orrery's planets: each period divides the run (integer harmonics), so the clockwork closes on itself
export const PLANETS = [{ r: 1.1, n: 6 }, { r: 1.75, n: 4 }, { r: 2.4, n: 3 }, { r: 3.05, n: 2 }];
export const IDEAS = [
  { key: 'comte', y: 1830, who: "奥古斯特·孔德", what: "实证主义：只有科学才能提供知识（《实证哲学教程》，1830–1842）", side: 'old' },
  { key: 'darwin', y: 1859, who: "查尔斯·达尔文", what: "《物种起源》", side: 'old' },
  { key: 'marx', y: 1867, who: "卡尔·马克思", what: "《资本论》：一种“科学”社会主义", side: 'old' },
  { key: 'nietzsche', y: 1882, who: "弗里德里希·尼采", what: "“上帝死了”（《快乐的科学》，1882）；权力意志", side: 'new' },
  { key: 'freud', y: 1900, who: "西格蒙德·弗洛伊德", what: "《梦的解析》：无意识", side: 'new' },
  { key: 'planck', y: 1900.9, who: "马克斯·普朗克", what: "能量以量子的形式存在", side: 'new' },
  { key: 'einstein', y: 1905, who: "阿尔伯特·爱因斯坦", what: "狭义相对论：没有绝对的空间和时间", side: 'new' },
  { key: 'bergson', y: 1907, who: "亨利·柏格森", what: "《创造进化论》：直觉和生命冲动", side: 'new' },
  { key: 'sorel', y: 1908, who: "乔治·索雷尔", what: "《论暴力》：总罢工的神话", side: 'new' },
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
  { pow: 'ot', who: "比利时", name: "刚果自由邦（利奥波德二世的），1908年起为比属刚果", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("刚果民主共和国") },
  { pow: 'ot', who: 'Germany', name: "多哥兰", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("多哥") },
  { pow: 'ot', who: 'Germany', name: "喀麦隆", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("喀麦隆") },
  { pow: 'ot', who: 'Germany', name: "德属西南非洲", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("纳米比亚") },
  { pow: 'ot', who: 'Germany', name: "德属东非", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("坦桑尼亚", "卢旺达", "布隆迪") },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（沿海）", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "葡萄牙", name: "安哥拉（内陆）", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "葡萄牙", name: "莫桑比克", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("莫桑比克") },
  { pow: 'ot', who: "葡萄牙", name: "葡属几内亚", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: 'Italy', name: "厄立特里亚", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("厄立特里亚") },
  { pow: 'ot', who: 'Italy', name: "意属索马里兰", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("索马里") },
  { pow: 'ot', who: 'Italy', name: "利比亚（从奥斯曼帝国手中夺取）", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("利比亚") },
  { pow: 'ot', who: "西班牙", name: "西属撒哈拉", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("西撒哈拉") },
  { pow: 'ot', who: "西班牙", name: "摩洛哥北部", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "西班牙", name: "西属几内亚", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("赤道几内亚") },
];
export const INDEPENDENT = ["埃塞俄比亚", "利比里亚"];   // the two African states still independent in 1914
export const AFR_EVENTS = [
  { y: 1869, text: "苏伊士运河通航" },
  { y: 1879, text: "斯坦利为利奥波德二世圈占刚果" },
  { y: 1882, text: "英国占领埃及" },
  { y: 1884, text: "柏林会议，1884–1885年" },
  { y: 1896, text: "埃塞俄比亚在阿杜瓦击败意大利" },
  { y: 1898, text: "恩图曼战役；法绍达危机" },
  { y: 1899, text: "南非（布尔）战争，1899–1902年" },
  { y: 1908, text: "比利时从利奥波德二世手中接管刚果" },
  { y: 1912, text: "摩洛哥被瓜分；意大利占领利比亚" },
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
  { pow: 'br', where: any(C("加拿大", "澳大利亚", "新西兰", "印度", "巴基斯坦", "孟加拉国", "缅甸", "斯里兰卡", "马来西亚", "南非", "莱索托", 'eSwatini', "博茨瓦纳", "津巴布韦",
    "赞比亚", "马拉维", "肯尼亚", "乌干达", "苏丹", "南苏丹", "埃及", 'Nigeria', "加纳", "塞拉利昂", "冈比亚", "索马里兰", "圭亚那"), t => t.country === 'Papua New Guinea' && t.lat < -7) },
  { pow: 'fr', where: any(C("阿尔及利亚", "突尼斯", "毛里塔尼亚", "塞内加尔", "马里", "几内亚", "科特迪瓦", "布基纳法索", "贝宁", "尼日尔", "乍得", "中非共和国", "刚果", "加蓬",
    "马达加斯加", "吉布提", "越南", "老挝", "柬埔寨", "新喀里多尼亚"), t => t.country === 'Morocco' && t.lat < 34.8, t => t.country === 'France' && t.lon < -40) },
  { pow: 'ot', where: any(C("刚果民主共和国", "多哥", "喀麦隆", "纳米比亚", "坦桑尼亚", "卢旺达", "布隆迪", 'Angola', "莫桑比克", 'Guinea-Bissau', 'Timor-Leste', "厄立特里亚", "索马里",
    "利比亚", "西撒哈拉", "赤道几内亚", "印度尼西亚", "苏里南"), t => t.country === 'Papua New Guinea' && t.lat >= -7, t => t.country === 'Morocco' && t.lat >= 34.8) },
];
export const EMP = { run: 30, from: 1855, to: 1914 };
export const empYear = c => yearOf(c, EMP.run, EMP.from, EMP.to);
// kind: the answers to empire (resist), and the crises between the powers it caused (crisis)
export const ANSWERS = [
  { key: 'sepoy', name: "印度兵变", y: 1857, lon: 77.7, lat: 29, kind: 'resist', text: "东印度公司的印度士兵起义；英国王室接管印度（1858）" },
  { key: 'meiji', name: "明治维新", y: 1868, lon: 139.7, lat: 35.7, kind: 'resist', text: "日本通过现代化保持自由，并自己也成为帝国" },
  { key: 'zulu', name: "祖鲁人的抵抗", y: 1879, lon: 30.65, lat: -28.36, kind: 'resist', text: "祖鲁人在伊散德尔瓦纳消灭了一支英军纵队（1 月 22 日）" },
  { key: 'congress', name: "印度国民大会党", y: 1885, lon: 72.88, lat: 19.08, kind: 'resist', text: "受过西方教育的印度人组织起来，争取在政府中的发言权" },
  { key: 'adwa', name: "阿杜瓦", y: 1896, lon: 38.9, lat: 14.17, kind: 'resist', text: "埃塞俄比亚击败意大利并保持独立" },
  { key: 'fashoda', name: "法绍达", y: 1898, lon: 32.1, lat: 9.9, kind: 'crisis', text: "英国和法国军队在尼罗河相遇；法国退让" },
  { key: 'boxer', name: "义和团运动", y: 1900, lon: 116.4, lat: 39.9, kind: 'resist', text: "义和团围攻北京的使馆区；八国联军将其镇压" },
  { key: 'tangier', name: "丹吉尔", y: 1905, lon: -5.8, lat: 35.77, kind: 'crisis', text: "威廉二世支持摩洛哥独立；英国支持法国" },
  { key: 'agadir', name: "阿加迪尔", y: 1911, lon: -9.6, lat: 30.4, kind: 'crisis', text: "一艘德国炮艇；法国保住摩洛哥，德国得到刚果的一部分" },
];
export const answerNow = y => last(ANSWERS, y);
export const DEBATE = { panGerman: 1891, hobson: 1902, lenin: 1917, congoReform: 1904, boer: [1899, 1902] };

// ---------- 7.8 four easels: Romanticism, Realism, Impressionism, Cubism ----------
export const ART = { run: 30 };
export const EASELS = [
  { key: 'romantic', name: "浪漫主义", when: "约 1800–1850", work: "弗里德里希，《雾海上的漫游者》（约 1818）" },
  { key: 'realist', name: "现实主义", when: "约 1840–1880", work: "米勒，《拾穗者》（1857）" },
  { key: 'impression', name: "印象派", when: "自 1874 年起", work: "莫奈，《印象·日出》（1872）" },
  { key: 'cubist', name: "立体主义", when: "自 1907 年起", work: "毕加索和布拉克，自 1907–1908 年起" },
];
export const easelU = (c, i) => { const u = frac(c / ART.run); return smooth(0.04 + 0.2 * i, 0.2 + 0.2 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const easelNow = c => { const u = frac(c / ART.run); let k = 0; EASELS.forEach((e, i) => { if (u >= 0.04 + 0.2 * i) k = i; }); return EASELS[k]; };
export const ARTS = { goya: 1814, wanderer: 1818, frankenstein: 1818, hayWain: 1821, ninth: 1824, liberty: 1830, hugo: 1862, stoneBreakers: 1849, gleaners: 1857, hardTimes: 1854, crime: 1866, war: 1869, germinal: 1885,
  refuses: 1863, sunrise: 1872, firstShow: 1874, starry: 1889, fauves: 1905, demoiselles: 1907, rite: 1913, lyrical: 1798 };

// ---------- 7.9 causation: the century on one line, causes joined to their effects ----------
// [year, short name, row (0 nations and unification, 1 alliances and empire, 2 ideas and arts), the name of its cause or null]
const EV = [
  [1815, "维也纳会议", 0, null],
  [1830, "1830 年革命", 0, "维也纳会议"],
  [1848, "1848年革命", 0, "维也纳会议"],
  [1854, "克里米亚战争", 0, "维也纳会议"],
  [1857, "印度兵变", 1, null],
  [1859, "物种起源", 2, null],
  [1861, "意大利王国", 0, "克里米亚战争"],
  [1864, "“适者生存”", 2, "物种起源"],
  [1871, "德意志帝国", 0, "克里米亚战争"],
  [1874, "印象派", 2, null],
  [1879, "德奥同盟", 1, "德意志帝国"],
  [1884, "柏林会议", 1, "德意志帝国"],
  [1890, "俾斯麦被罢免", 1, null],
  [1894, "法俄同盟", 1, "俾斯麦被罢免"],
  [1898, "法绍达", 1, "柏林会议"],
  [1900, "弗洛伊德、普朗克", 2, null],
  [1904, "英法协约", 1, "法绍达"],
  [1905, "丹吉尔危机", 1, "英法协约"],
  [1908, "波斯尼亚被吞并", 0, null],
  [1912, "巴尔干战争", 0, "波斯尼亚被吞并"],
  [1914, "萨拉热窝", 0, "巴尔干战争"],
];
export const EVENTS = EV.map(([y, name, row, cause]) => ({ y, name, row, cause: cause ? EV.findIndex(e => e[1] === cause) : -1 }));
export const CAUSE = { run: 30, from: 1812, to: 1916 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
