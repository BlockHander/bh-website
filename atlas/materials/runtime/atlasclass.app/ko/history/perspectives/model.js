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
const HABSBURG_CORE = any(C("오스트리아", "체코", "슬로바키아", "헝가리", "슬로베니아", "크로아티아"), GALICIA, TRANSYLVANIA, VOJVODINA, P('Italy', TRENTINO), P('Italy', TRIESTE));
const RUSSIA = t => (['Russia', "핀란드", "에스토니아", "라트비아", "리투아니아", "벨라루스", "몰도바", "조지아", "아르메니아", "아제르바이잔", "카자흐스탄"].includes(t.country) && !PRUSSIA_PL(t))
  || (t.country === 'Ukraine' && !GALICIA(t)) || (t.country === 'Poland' && !PRUSSIA_PL(t) && !GALICIA(t));
const NSCHLESWIG = t => t.country === 'Denmark' && t.lat < 55.45 && t.lon < 10.0;

// ---------- the cover and 7.3: Italy and Germany unified, region by region (Britannica) ----------
// side: it the Kingdom of Sardinia, then Italy; de Prussia, then Germany; at the Austrian lands in Italy (until).
// d0–d1: the region's tiles fill from its seed between the two dates (one date: all at once).
export const UNI = { run: 30, from: 1856, to: 1872 };
export const uniYear = c => yearOf(c, UNI.run, UNI.from, UNI.to);
export const STEPS = [
  { side: 'it', key: 'piedmont', name: "사르데냐 왕국(피에몬테)", d0: 1815, d1: 1815, seed: [7.7, 45.1], where: any(P('Italy', PIEDMONT), SARDINIA, SAVOY_NICE) },
  { side: 'it', key: 'lombardy', name: "롬바르디아, 오스트리아에서", d0: 1859.5, d1: 1859.6, seed: [9.2, 45.5], where: P('Italy', LOMBARDY) },
  { side: 'it', key: 'duchies', name: "파르마, 모데나, 토스카나, 로마냐, 주민 투표로", d0: 1860.2, d1: 1860.3, seed: [11.25, 43.8], where: P('Italy', DUCHIES) },
  { side: 'it', key: 'south', name: "시칠리아와 나폴리, 가리발디의 천인대가 점령", d0: 1860.37, d1: 1860.7, seed: [12.44, 37.8], where: P('Italy', SOUTH) },
  { side: 'it', key: 'marche', name: "마르케와 움브리아, 교황에게서", d0: 1860.7, d1: 1860.8, seed: [13.5, 43.6], where: P('Italy', MARCHE) },
  { side: 'it', key: 'venetia', name: "베네치아, 오스트리아에서", d0: 1866.8, d1: 1866.9, seed: [12.3, 45.4], where: t => t.country === 'Italy' && t.lat > 44.75 && t.lon > 10.6 && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'it', key: 'rome', name: "로마와 라치오, 교황에게서", d0: 1870.72, d1: 1870.8, seed: [12.5, 41.9], where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'de', key: 'prussia', name: "프로이센", d0: 1815, d1: 1815, seed: [13.4, 52.5], where: any(PRUSSIA_E, PRUSSIA_W, PRUSSIA_PL) },
  { side: 'de', key: 'schleswig', name: "슐레스비히와 홀슈타인, 덴마크에서", d0: 1864.8, d1: 1864.9, seed: [9.6, 54.4], where: any(t => t.country === 'Germany' && t.lat > 53.4 && t.lon < 11.2, NSCHLESWIG) },
  { side: 'de', key: 'annex', name: "하노버, 헤센카셀, 나사우, 프랑크푸르트, 병합됨", d0: 1866.6, d1: 1866.7, seed: [9.7, 52.4], where: t => t.country === 'Germany' && t.lat >= 50.0 && t.lon < 11.0 },
  { side: 'de', key: 'north', name: "북독일 연방의 나머지", d0: 1867.3, d1: 1867.4, seed: [12.4, 51.3], where: t => t.country === 'Germany' && t.lat >= 49.9 },
  { side: 'de', key: 'southde', name: "바이에른, 뷔르템베르크, 바덴, 남헤센", d0: 1871.0, d1: 1871.05, seed: [11.6, 48.1], where: C('Germany') },
  { side: 'de', key: 'alsace', name: "알자스-로렌, 프랑스에서", d0: 1871.36, d1: 1871.4, seed: [7.75, 48.6], where: P('France', ALSACE) },
];
// the Austrian lands in Italy, and the empire behind them (dark), until each was lost
export const AUSTRIA_IT = [
  { name: "롬바르디아", until: 1859.5, where: P('Italy', LOMBARDY) },
  { name: "베네치아", until: 1866.8, where: STEPS.find(s => s.key === 'venetia').where },
  { name: "트렌티노와 트리에스테(“미수복 이탈리아”)", until: 1919, where: any(P('Italy', TRENTINO), P('Italy', TRIESTE)) },
  { name: "오스트리아 제국", until: 1919, where: C("오스트리아", "체코", "슬로바키아", "헝가리", "슬로베니아", "크로아티아") },
];
export const SAVOY_LOST = 1860.25;   // Savoy and Nice to France (Treaty of Turin, 24 March 1860), Napoleon III's price
export const isSavoy = SAVOY_NICE;
export const UNI_EVENTS = [
  { y: 1856, text: "파리 회의가 크림 전쟁을 끝내다" },
  { y: 1858.5, text: "카보우르와 나폴레옹 3세가 플롱비에르에서 만나다" },
  { y: 1859.4, text: "오스트리아와의 전쟁: 마젠타와 솔페리노" },
  { y: 1860.2, text: "중부 이탈리아의 주민 투표; 사부아와 니스는 프랑스로" },
  { y: 1860.37, text: "가리발디의 천인대가 마르살라에 상륙(5월 11일)" },
  { y: 1860.8, text: "남부의 주민 투표(10월 21일)" },
  { y: 1861.2, text: "이탈리아 왕국 선포(3월 17일)" },
  { y: 1862.7, text: "비스마르크가 프로이센 총리가 되다" },
  { y: 1864.1, text: "프로이센과 오스트리아가 덴마크와 전쟁" },
  { y: 1866.5, text: "프로이센이 쾨니히그레츠에서 오스트리아를 꺾다(7월 3일)" },
  { y: 1867.3, text: "북독일 연방" },
  { y: 1870.55, text: "프로이센-프랑스 전쟁; 스당(9월 2일)" },
  { y: 1870.72, text: "이탈리아군이 로마에 입성(9월 20일)" },
  { y: 1871.05, text: "베르사유에서 독일 제국 선포(1월 18일)" },
  { y: 1871.36, text: "프랑크푸르트 조약: 알자스-로렌이 독일로" },
];
export const uniEvent = y => last(UNI_EVENTS, y);
export const UNI_PLACES = [
  { key: 'turin', name: "토리노", lon: 7.69, lat: 45.07, side: 'it', y: 1815 },
  { key: 'marsala', name: "마르살라", lon: 12.44, lat: 37.8, side: 'it', y: 1860.37 },
  { key: 'rome', name: "로마", lon: 12.5, lat: 41.9, side: 'it', y: 1870.72 },
  { key: 'berlin', name: "베를린", lon: 13.4, lat: 52.52, side: 'de', y: 1815 },
  { key: 'koniggratz', name: "쾨니히그레츠", lon: 15.83, lat: 50.21, side: 'de', y: 1866.5 },
  { key: 'sedan', name: "스당", lon: 4.94, lat: 49.7, side: 'de', y: 1870.67 },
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
  ah: { name: "오스트리아-헝가리", where: any(HABSBURG_CORE, C('Bosnia and Herz.')) },
  it: { name: 'Italy', where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  ru: { name: 'Russia', where: RUSSIA },
  fr: { name: 'France', where: t => t.country === 'France' && !inPoly(ALSACE, t.lon, t.lat) },
  gb: { name: "영국", where: C('United Kingdom', "아일랜드") },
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
  { y: 1871, text: "통일된 독일; 고립된 프랑스" },
  { y: 1873, text: "삼제 동맹" },
  { y: 1878.5, text: "베를린 회의; 러시아의 불만" },
  { y: 1879.8, text: "이중 동맹: 독일과 오스트리아-헝가리" },
  { y: 1881.5, text: "삼제 동맹 갱신" },
  { y: 1882.4, text: "삼국 동맹: 이탈리아가 가입" },
  { y: 1887.4, text: "러시아와의 재보장 조약" },
  { y: 1890.2, text: "비스마르크 해임; 조약이 만료됨" },
  { y: 1894, text: "프랑스-러시아 동맹" },
  { y: 1904.3, text: "영불 협상: 영국과 프랑스" },
  { y: 1905.25, text: "제1차 모로코 위기(탕헤르)" },
  { y: 1907.65, text: "영러 협상: 삼국 협상" },
  { y: 1908.8, text: "오스트리아-헝가리가 보스니아를 병합" },
  { y: 1911.5, text: "제2차 모로코 위기(아가디르)" },
  { y: 1912.8, text: "제1차 발칸 전쟁(1912–1913)" },
  { y: 1913.5, text: "제2차 발칸 전쟁" },
  { y: 1914.49, text: "사라예보: 대공이 총에 맞다(6월 28일)" },
];
export const allyEvent = y => last(ALLY_EVENTS, y);
export const CRISES = [
  { key: 'berlin', name: "베를린 회의", y: 1878.5, lon: 13.4, lat: 52.52 },
  { key: 'tangier', name: "탕헤르", y: 1905.25, lon: -5.8, lat: 35.77 },
  { key: 'bosnia', name: "보스니아 병합", y: 1908.8, lon: 17.6, lat: 44.3 },
  { key: 'balkan', name: "발칸 전쟁", y: 1912.8, lon: 26.56, lat: 41.68 },
  { key: 'sarajevo', name: "사라예보", y: 1914.49, lon: 18.41, lat: 43.86 },
];
export const BISMARCK = { dismissed: 1890, league: 1873, dual: 1879, triple: 1882, reinsurance: 1887 };
export const ENTENTE = { francoRussian: 1894, cordiale: 1904, angloRussian: 1907 };
export const BALKAN = { berlin: 1878, bosnia: 1908, first: 1912, second: 1913, sarajevo: 1914 };

// ---------- 7.1 the Vienna settlement, its revolutions and the Crimean War, 1815–1856 ----------
export const CTX = { run: 30, from: 1815, to: 1857 };
export const ctxYear = c => yearOf(c, CTX.run, CTX.from, CTX.to);
// the five great powers of the Concert of Europe, and the Ottoman Empire, in 1815 (lift: so neighbours show their border)
export const POWERS_1815 = [
  { key: 'austria', name: "오스트리아 제국", lift: 0.16, where: any(HABSBURG_CORE, P('Italy', LOMBARDY), STEPS.find(s => s.key === 'venetia').where) },
  { key: 'prussia', name: "프로이센", lift: 0.22, where: STEPS.find(s => s.key === 'prussia').where },
  { key: 'russia', name: 'Russia', lift: 0.1, where: RUSSIA },
  { key: 'france', name: 'France', lift: 0.14, where: t => t.country === 'France' && !SAVOY_NICE(t) },
  { key: 'britain', name: "영국", lift: 0.14, where: C('United Kingdom', "아일랜드") },
  { key: 'ottoman', name: "오스만 제국", lift: 0.06, where: any(C("튀르키예", "불가리아", "마케도니아", "알바니아", "코소보", 'Bosnia and Herz.', "시리아", "이라크", "레바논", "요르단", "키프로스", "북키프로스"),
    t => t.country === 'Serbia' && !VOJVODINA(t), t => t.country === 'Romania' && !TRANSYLVANIA(t), t => t.country === 'Greece' && t.lat > 39.2) },
  { key: 'greece', name: "그리스(1830년까지 오스만령)", lift: 0.06, until: 1830, where: t => t.country === 'Greece' && t.lat <= 39.2 },
];
// the risings against the settlement, each in its year, and the war that broke the Concert
export const REVOLTS = [
  { key: 'cadiz', name: "스페인", y: 1820, lon: -6.3, lat: 36.5, wave: 1820, text: "군 장교들이 페르난도 7세에게 헌법을 강요; 프랑스군이 그를 복위시킴(1823)" },
  { key: 'naples', name: "나폴리", y: 1820.5, lon: 14.25, lat: 40.85, wave: 1820, text: "카르보나리가 헌법을 강요; 오스트리아군이 끝냄(1821)" },
  { key: 'greece', name: 'Greece', y: 1821.2, lon: 22.0, lat: 37.5, wave: 1820, text: "그리스 독립 전쟁, 영국, 프랑스, 러시아의 도움으로 1830년에 승리" },
  { key: 'decembrists', name: "상트페테르부르크", y: 1825.95, lon: 30.3, lat: 59.94, wave: 1820, text: "헌법을 요구한 장교들인 데카브리스트, 니콜라이 1세에게 진압됨" },
  { key: 'paris1830', name: "파리", y: 1830.55, lon: 2.35, lat: 48.86, wave: 1830, text: "7월 혁명: 샤를 10세가 물러나고 루이 필리프가 오름" },
  { key: 'brussels', name: "브뤼셀", y: 1830.7, lon: 4.35, lat: 50.85, wave: 1830, text: "벨기에가 네덜란드에서 분리(독립 승인 1831, 보장 1839)" },
  { key: 'warsaw', name: "바르샤바", y: 1830.9, lon: 21.0, lat: 52.23, wave: 1830, text: "러시아 지배에 맞선 11월 봉기, 1831년에 진압됨" },
  { key: 'paris1848', name: "파리", y: 1848.15, lon: 2.35, lat: 48.86, wave: 1848, text: "2월: 루이 필리프가 무너짐; 제2공화국" },
  { key: 'vienna', name: "빈", y: 1848.2, lon: 16.37, lat: 48.21, wave: 1848, text: "3월: 메테르니히가 달아남" },
  { key: 'milan', name: "밀라노", y: 1848.22, lon: 9.19, lat: 45.46, wave: 1848, text: "5일간의 항쟁이 오스트리아인을 몰아냄; 피에몬테가 전쟁을 벌였으나 패함" },
  { key: 'budapest', name: "부다페스트", y: 1848.21, lon: 19.04, lat: 47.5, wave: 1848, text: "헝가리가 자치를 얻음; 러시아군이 도와 진압(1849)" },
  { key: 'berlin', name: "베를린", y: 1848.22, lon: 13.4, lat: 52.52, wave: 1848, text: "3월: 바리케이드; 왕이 헌법을 약속" },
  { key: 'frankfurt', name: "프랑크푸르트", y: 1848.38, lon: 8.68, lat: 50.11, wave: 1848, text: "5월: 프랑크푸르트 국민의회가 독일 통일을 위해 열림" },
  { key: 'prague', name: "프라하", y: 1848.45, lon: 14.42, lat: 50.08, wave: 1848, text: "6월: 슬라브 회의; 봉기가 포격으로 항복" },
  { key: 'rome', name: "로마", y: 1849.1, lon: 12.5, lat: 41.9, wave: 1848, text: "로마 공화국(마치니, 가리발디), 프랑스군이 끝냄" },
];
export const CRIMEA = { from: 1853, to: 1856, lon: 33.5, lat: 44.6, place: "세바스토폴", treaty: "파리 조약(1856)", piedmont: 1855 };
export const ctxEvent = y => { const r = last(REVOLTS, y); return y >= CRIMEA.from + 0.8 ? { y: CRIMEA.from + 0.8, name: "크림 전쟁", text: `${CRIMEA.from}–${CRIMEA.to}년: 영국, 프랑스(그리고 ${CRIMEA.piedmont}년부터 피에몬테)가 오스만과 함께 러시아에 맞섬` } : r; };
export const VIENNA = { from: 1814, to: 1815, five: ["오스트리아", "영국", 'France', "프로이센", 'Russia'], carlsbad: 1819, metternichFled: 1848 };

// ---------- 7.2 nationalism: its forms, on five plinths ----------
export const NAT = { run: 30 };
export const FORMS = [
  { key: 'romantic', name: 'romantic', what: "언어, 노래, 이야기에 담긴 민족의 영혼", who: "피히테, 그림 형제" },
  { key: 'liberal', name: 'liberal', what: "헌법 아래의 자유로운 민족들", who: "마치니의 청년 이탈리아" },
  { key: 'state', name: "보수", what: "강한 국가를 세우는 데 이용된 민족주의", who: "나폴레옹 3세, 카보우르, 비스마르크" },
  { key: 'racial', name: "인종주의적이고 배외주의적", what: "인종으로서의 민족; 반유대주의", who: "드레퓌스 사건, 카를 뤼거" },
  { key: 'zion', name: "시오니즘", what: "반유대주의에 답하는 유대 민족", who: "테오도어 헤르츨" },
];
export const formU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.13 * i, 0.13 + 0.13 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const formNow = c => { const u = frac(c / NAT.run); let k = 0; FORMS.forEach((m, i) => { if (u >= 0.03 + 0.13 * i) k = i; }); return FORMS[k]; };
export const barU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.025 * i, 0.12 + 0.025 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const NATS = { fichte: [1807, 1808], grimm: 1812, mazzini: 1831, slavic: 1848, dreyfus: 1894, zola: 1898, dreyfusCleared: 1906, lueger: [1897, 1910], stoecker: 1878, herzl: 1896, basel: 1897, ausgleich: 1867, pogroms: 1881, napoleonIII: 1852 };
// Austria-Hungary's languages, census of 1910 (the Austrian half counted the language of daily use, the Hungarian half
// the mother tongue): thousands of speakers (Wikipedia, "Ethnic and religious composition of Austria-Hungary")
export const AH1910 = { total: 51390, langs: [["독일령", 12007], ["헝가리어", 10056], ["체코어", 6442], ['Serbo-Croatian', 5622], ["폴란드어", 4977], ["루테니아어", 3998], ["루마니아어", 3224], ["슬로바키아어", 1968], ["슬로베니아어", 1256], ["이탈리아어", 768]] };
export const ahPct = name => 100 * AH1910.langs.find(l => l[0] === name)[1] / AH1910.total;

// ---------- 7.4 Darwin's tree of life, and its misuse ----------
export const TREE = { run: 30, levels: 6, seed: 20, beagle: [1831, 1836], notebook: 1837, wallace: 1858, origin: 1859, descent: 1871, spencer: 1864, galton: 1883 };
export const treeU = c => smooth(0.04, 0.7, frac(c / TREE.run)) * (1 - smooth(0.93, 0.99, frac(c / TREE.run)));

// ---------- 7.5 the age of progress and modernity: certainty, then doubt ----------
export const MOD = { run: 30 };
// the orrery's planets: each period divides the run (integer harmonics), so the clockwork closes on itself
export const PLANETS = [{ r: 1.1, n: 6 }, { r: 1.75, n: 4 }, { r: 2.4, n: 3 }, { r: 3.05, n: 2 }];
export const IDEAS = [
  { key: 'comte', y: 1830, who: "오귀스트 콩트", what: "실증주의: 과학만이 지식을 준다(《실증철학 강의》, 1830–1842)", side: 'old' },
  { key: 'darwin', y: 1859, who: "찰스 다윈", what: "종의 기원", side: 'old' },
  { key: 'marx', y: 1867, who: "카를 마르크스", what: "자본: “과학적” 사회주의", side: 'old' },
  { key: 'nietzsche', y: 1882, who: "프리드리히 니체", what: "“신은 죽었다”(《즐거운 학문》, 1882); 힘에의 의지", side: 'new' },
  { key: 'freud', y: 1900, who: "지그문트 프로이트", what: "꿈의 해석: 무의식", side: 'new' },
  { key: 'planck', y: 1900.9, who: "막스 플랑크", what: "에너지는 양자로 존재한다", side: 'new' },
  { key: 'einstein', y: 1905, who: "알베르트 아인슈타인", what: "특수 상대성 이론: 절대 공간도 절대 시간도 없다", side: 'new' },
  { key: 'bergson', y: 1907, who: "앙리 베르그송", what: "창조적 진화: 직관과 생의 약동", side: 'new' },
  { key: 'sorel', y: 1908, who: "조르주 소렐", what: "폭력에 대한 성찰: 총파업의 신화", side: 'new' },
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
  { pow: 'br', name: "케이프 식민지, 나탈, 이어 보어인 공화국들", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("남아프리카 공화국") },
  { pow: 'br', name: "바수톨란드 (레소토)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("레소토") },
  { pow: 'br', name: "스와질란드", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "베추아날란드 (보츠와나)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("보츠와나") },
  { pow: 'br', name: "남로디지아 (짐바브웨)", d0: 1890, d1: 1897, seed: [29, -21], where: C("짐바브웨") },
  { pow: 'br', name: "북로디지아 (잠비아)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("잠비아") },
  { pow: 'br', name: "니아살란드 (말라위)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("말라위") },
  { pow: 'br', name: "이집트", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("이집트") },
  { pow: 'br', name: "영국-이집트령 수단", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("수단", "남수단") },
  { pow: 'br', name: "우간다", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("우간다") },
  { pow: 'br', name: "영국령 동아프리카 (케냐)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("케냐") },
  { pow: 'br', name: "영국령 소말릴란드", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("소말릴란드") },
  { pow: 'br', name: "라고스, 이어 나이지리아", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "골드코스트와 아산티 (가나)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("가나") },
  { pow: 'br', name: "시에라리온", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("시에라리온") },
  { pow: 'br', name: "감비아", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("감비아") },
  { pow: 'fr', name: "알제리", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("알제리") },
  { pow: 'fr', name: "튀니지", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("튀니지") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "세네갈", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("세네갈") },
  { pow: 'fr', name: "모리타니", d0: 1902, d1: 1912, seed: [-16, 18], where: C("모리타니") },
  { pow: 'fr', name: "프랑스령 수단 (말리)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("말리") },
  { pow: 'fr', name: "기니", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("기니") },
  { pow: 'fr', name: "코트디부아르", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("코트디부아르") },
  { pow: 'fr', name: "오트볼타 (부르키나파소)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("부르키나파소") },
  { pow: 'fr', name: "다호메이 (베냉)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("베냉") },
  { pow: 'fr', name: "니제르", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("니제르") },
  { pow: 'fr', name: "차드", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("차드") },
  { pow: 'fr', name: "우방기샤리 (중앙아프리카 공화국)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("중앙아프리카 공화국") },
  { pow: 'fr', name: "프랑스령 콩고와 가봉", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("콩고", "가봉") },
  { pow: 'fr', name: "마다가스카르", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("마다가스카르") },
  { pow: 'fr', name: "프랑스령 소말릴란드 (지부티)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("지부티") },
  { pow: 'ot', who: "벨기에", name: "콩고 자유국 (레오폴드 2세의 소유), 1908년부터 벨기에령 콩고", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("콩고민주공화국") },
  { pow: 'ot', who: 'Germany', name: "토고란트", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("토고") },
  { pow: 'ot', who: 'Germany', name: "카메룬", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("카메룬") },
  { pow: 'ot', who: 'Germany', name: "독일령 남서아프리카", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("나미비아") },
  { pow: 'ot', who: 'Germany', name: "독일령 동아프리카", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("탄자니아", "르완다", "부룬디") },
  { pow: 'ot', who: "포르투갈", name: "앙골라 (해안)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "포르투갈", name: "앙골라 (내륙)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "포르투갈", name: "모잠비크", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("모잠비크") },
  { pow: 'ot', who: "포르투갈", name: "포르투갈령 기니", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: 'Italy', name: "에리트레아", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("에리트레아") },
  { pow: 'ot', who: 'Italy', name: "이탈리아령 소말릴란드", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("소말리아") },
  { pow: 'ot', who: 'Italy', name: "리비아 (오스만 제국에서 빼앗음)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("리비아") },
  { pow: 'ot', who: "스페인", name: "에스파냐령 사하라", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("서사하라") },
  { pow: 'ot', who: "스페인", name: "모로코 북부", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "스페인", name: "에스파냐령 기니", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("적도 기니") },
];
export const INDEPENDENT = ["에티오피아", "라이베리아"];   // the two African states still independent in 1914
export const AFR_EVENTS = [
  { y: 1869, text: "수에즈 운하 개통" },
  { y: 1879, text: "스탠리가 레오폴드 2세를 위해 콩고를 차지하다" },
  { y: 1882, text: "영국이 이집트를 점령하다" },
  { y: 1884, text: "베를린 회의, 1884–1885년" },
  { y: 1896, text: "에티오피아가 아도와에서 이탈리아를 꺾다" },
  { y: 1898, text: "옴두르만, 파쇼다 사건" },
  { y: 1899, text: "남아프리카 (보어) 전쟁, 1899–1902년" },
  { y: 1908, text: "벨기에가 레오폴드 2세에게서 콩고를 넘겨받다" },
  { y: 1912, text: "모로코 분할, 이탈리아의 리비아 점령" },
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
  { pow: 'br', where: any(C("캐나다", "오스트레일리아", "뉴질랜드", "인도", "파키스탄", "방글라데시", "미얀마", "스리랑카", "말레이시아", "남아프리카 공화국", "레소토", 'eSwatini', "보츠와나", "짐바브웨",
    "잠비아", "말라위", "케냐", "우간다", "수단", "남수단", "이집트", 'Nigeria', "가나", "시에라리온", "감비아", "소말릴란드", "가이아나"), t => t.country === 'Papua New Guinea' && t.lat < -7) },
  { pow: 'fr', where: any(C("알제리", "튀니지", "모리타니", "세네갈", "말리", "기니", "코트디부아르", "부르키나파소", "베냉", "니제르", "차드", "중앙아프리카 공화국", "콩고", "가봉",
    "마다가스카르", "지부티", "베트남", "라오스", "캄보디아", "누벨칼레도니"), t => t.country === 'Morocco' && t.lat < 34.8, t => t.country === 'France' && t.lon < -40) },
  { pow: 'ot', where: any(C("콩고민주공화국", "토고", "카메룬", "나미비아", "탄자니아", "르완다", "부룬디", 'Angola', "모잠비크", 'Guinea-Bissau', 'Timor-Leste', "에리트레아", "소말리아",
    "리비아", "서사하라", "적도 기니", "인도네시아", "수리남"), t => t.country === 'Papua New Guinea' && t.lat >= -7, t => t.country === 'Morocco' && t.lat >= 34.8) },
];
export const EMP = { run: 30, from: 1855, to: 1914 };
export const empYear = c => yearOf(c, EMP.run, EMP.from, EMP.to);
// kind: the answers to empire (resist), and the crises between the powers it caused (crisis)
export const ANSWERS = [
  { key: 'sepoy', name: "세포이 항쟁", y: 1857, lon: 77.7, lat: 29, kind: 'resist', text: "동인도 회사의 인도인 병사들이 봉기; 영국 왕실이 인도를 직접 통치(1858)" },
  { key: 'meiji', name: "메이지 유신", y: 1868, lon: 139.7, lat: 35.7, kind: 'resist', text: "일본이 독립을 지키려 근대화하고 스스로 제국이 되다" },
  { key: 'zulu', name: "줄루의 저항", y: 1879, lon: 30.65, lat: -28.36, kind: 'resist', text: "줄루가 이산들와나에서 영국군 부대를 격파(1월 22일)" },
  { key: 'congress', name: "인도 국민회의", y: 1885, lon: 72.88, lat: 19.08, kind: 'resist', text: "서양 교육을 받은 인도인들이 정부에서 발언권을 얻으려 조직" },
  { key: 'adwa', name: "아도와", y: 1896, lon: 38.9, lat: 14.17, kind: 'resist', text: "에티오피아가 이탈리아를 꺾고 독립을 지키다" },
  { key: 'fashoda', name: "파쇼다", y: 1898, lon: 32.1, lat: 9.9, kind: 'crisis', text: "영국군과 프랑스군이 나일강에서 대치; 프랑스가 물러섬" },
  { key: 'boxer', name: "의화단 운동", y: 1900, lon: 116.4, lat: 39.9, kind: 'resist', text: "의화단이 베이징의 공사관 지구를 포위; 8개국이 진압" },
  { key: 'tangier', name: "탕헤르", y: 1905, lon: -5.8, lat: 35.77, kind: 'crisis', text: "빌헬름 2세가 모로코의 독립을 지지; 영국은 프랑스를 지지" },
  { key: 'agadir', name: "아가디르", y: 1911, lon: -9.6, lat: 30.4, kind: 'crisis', text: "독일 포함; 프랑스는 모로코를 차지하고 독일은 콩고의 일부를 얻음" },
];
export const answerNow = y => last(ANSWERS, y);
export const DEBATE = { panGerman: 1891, hobson: 1902, lenin: 1917, congoReform: 1904, boer: [1899, 1902] };

// ---------- 7.8 four easels: Romanticism, Realism, Impressionism, Cubism ----------
export const ART = { run: 30 };
export const EASELS = [
  { key: 'romantic', name: "낭만주의", when: "1800–1850년경", work: "프리드리히, 안개 바다 위의 방랑자(1818년경)" },
  { key: 'realist', name: "사실주의", when: "1840–1880년경", work: "밀레, 이삭 줍는 사람들(1857)" },
  { key: 'impression', name: "인상주의", when: "1874년부터", work: "모네, 인상, 해돋이(1872)" },
  { key: 'cubist', name: "입체주의", when: "1907년부터", work: "피카소와 브라크, 1907–1908년부터" },
];
export const easelU = (c, i) => { const u = frac(c / ART.run); return smooth(0.04 + 0.2 * i, 0.2 + 0.2 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const easelNow = c => { const u = frac(c / ART.run); let k = 0; EASELS.forEach((e, i) => { if (u >= 0.04 + 0.2 * i) k = i; }); return EASELS[k]; };
export const ARTS = { goya: 1814, wanderer: 1818, frankenstein: 1818, hayWain: 1821, ninth: 1824, liberty: 1830, hugo: 1862, stoneBreakers: 1849, gleaners: 1857, hardTimes: 1854, crime: 1866, war: 1869, germinal: 1885,
  refuses: 1863, sunrise: 1872, firstShow: 1874, starry: 1889, fauves: 1905, demoiselles: 1907, rite: 1913, lyrical: 1798 };

// ---------- 7.9 causation: the century on one line, causes joined to their effects ----------
// [year, short name, row (0 nations and unification, 1 alliances and empire, 2 ideas and arts), the name of its cause or null]
const EV = [
  [1815, "빈 회의", 0, null],
  [1830, "1830년 혁명", 0, "빈 회의"],
  [1848, "1848년 혁명", 0, "빈 회의"],
  [1854, "크림 전쟁", 0, "빈 회의"],
  [1857, "세포이 항쟁", 1, null],
  [1859, "종의 기원", 2, null],
  [1861, "이탈리아 왕국", 0, "크림 전쟁"],
  [1864, "'적자생존'", 2, "종의 기원"],
  [1871, "독일 제국", 0, "크림 전쟁"],
  [1874, "인상파", 2, null],
  [1879, "이중 동맹", 1, "독일 제국"],
  [1884, "베를린 회의", 1, "독일 제국"],
  [1890, "비스마르크 해임", 1, null],
  [1894, "프랑스-러시아 동맹", 1, "비스마르크 해임"],
  [1898, "파쇼다", 1, "베를린 회의"],
  [1900, "프로이트, 플랑크", 2, null],
  [1904, "영불 협상", 1, "파쇼다"],
  [1905, "탕헤르 위기", 1, "영불 협상"],
  [1908, "보스니아 병합", 0, null],
  [1912, "발칸 전쟁", 0, "보스니아 병합"],
  [1914, "사라예보", 0, "발칸 전쟁"],
];
export const EVENTS = EV.map(([y, name, row, cause]) => ({ y, name, row, cause: cause ? EV.findIndex(e => e[1] === cause) : -1 }));
export const CAUSE = { run: 30, from: 1812, to: 1916 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
