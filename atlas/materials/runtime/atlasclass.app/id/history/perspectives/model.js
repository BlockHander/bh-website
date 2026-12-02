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
const HABSBURG_CORE = any(C("Austria", "Ceko", "Slovakia", "Hungaria", "Slovenia", "Kroasia"), GALICIA, TRANSYLVANIA, VOJVODINA, P('Italy', TRENTINO), P('Italy', TRIESTE));
const RUSSIA = t => (['Russia', "Finlandia", "Estonia", "Latvia", "Lituania", "Belarus", "Moldova", "Georgia", "Armenia", "Azerbaijan", "Kazakhstan"].includes(t.country) && !PRUSSIA_PL(t))
  || (t.country === 'Ukraine' && !GALICIA(t)) || (t.country === 'Poland' && !PRUSSIA_PL(t) && !GALICIA(t));
const NSCHLESWIG = t => t.country === 'Denmark' && t.lat < 55.45 && t.lon < 10.0;

// ---------- the cover and 7.3: Italy and Germany unified, region by region (Britannica) ----------
// side: it the Kingdom of Sardinia, then Italy; de Prussia, then Germany; at the Austrian lands in Italy (until).
// d0–d1: the region's tiles fill from its seed between the two dates (one date: all at once).
export const UNI = { run: 30, from: 1856, to: 1872 };
export const uniYear = c => yearOf(c, UNI.run, UNI.from, UNI.to);
export const STEPS = [
  { side: 'it', key: 'piedmont', name: "Kerajaan Sardinia (Piedmont)", d0: 1815, d1: 1815, seed: [7.7, 45.1], where: any(P('Italy', PIEDMONT), SARDINIA, SAVOY_NICE) },
  { side: 'it', key: 'lombardy', name: "Lombardia, dari Austria", d0: 1859.5, d1: 1859.6, seed: [9.2, 45.5], where: P('Italy', LOMBARDY) },
  { side: 'it', key: 'duchies', name: "Parma, Modena, Toskana dan Romagna, lewat plebisit", d0: 1860.2, d1: 1860.3, seed: [11.25, 43.8], where: P('Italy', DUCHIES) },
  { side: 'it', key: 'south', name: "Sisilia dan Napoli, direbut oleh Seribu Orang Garibaldi", d0: 1860.37, d1: 1860.7, seed: [12.44, 37.8], where: P('Italy', SOUTH) },
  { side: 'it', key: 'marche', name: "Marche dan Umbria, dari paus", d0: 1860.7, d1: 1860.8, seed: [13.5, 43.6], where: P('Italy', MARCHE) },
  { side: 'it', key: 'venetia', name: "Venetia, dari Austria", d0: 1866.8, d1: 1866.9, seed: [12.3, 45.4], where: t => t.country === 'Italy' && t.lat > 44.75 && t.lon > 10.6 && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'it', key: 'rome', name: "Roma dan Lazio, dari paus", d0: 1870.72, d1: 1870.8, seed: [12.5, 41.9], where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'de', key: 'prussia', name: "Prusia", d0: 1815, d1: 1815, seed: [13.4, 52.5], where: any(PRUSSIA_E, PRUSSIA_W, PRUSSIA_PL) },
  { side: 'de', key: 'schleswig', name: "Schleswig dan Holstein, dari Denmark", d0: 1864.8, d1: 1864.9, seed: [9.6, 54.4], where: any(t => t.country === 'Germany' && t.lat > 53.4 && t.lon < 11.2, NSCHLESWIG) },
  { side: 'de', key: 'annex', name: "Hannover, Hessen-Kassel, Nassau dan Frankfurt, dianeksasi", d0: 1866.6, d1: 1866.7, seed: [9.7, 52.4], where: t => t.country === 'Germany' && t.lat >= 50.0 && t.lon < 11.0 },
  { side: 'de', key: 'north', name: "sisa Konfederasi Jerman Utara", d0: 1867.3, d1: 1867.4, seed: [12.4, 51.3], where: t => t.country === 'Germany' && t.lat >= 49.9 },
  { side: 'de', key: 'southde', name: "Bavaria, Württemberg, Baden dan Hessen selatan", d0: 1871.0, d1: 1871.05, seed: [11.6, 48.1], where: C('Germany') },
  { side: 'de', key: 'alsace', name: "Alsace-Lorraine, dari Prancis", d0: 1871.36, d1: 1871.4, seed: [7.75, 48.6], where: P('France', ALSACE) },
];
// the Austrian lands in Italy, and the empire behind them (dark), until each was lost
export const AUSTRIA_IT = [
  { name: "Lombardia", until: 1859.5, where: P('Italy', LOMBARDY) },
  { name: "Venetia", until: 1866.8, where: STEPS.find(s => s.key === 'venetia').where },
  { name: "Trentino dan Trieste (“Italia yang belum ditebus”)", until: 1919, where: any(P('Italy', TRENTINO), P('Italy', TRIESTE)) },
  { name: "Kekaisaran Austria", until: 1919, where: C("Austria", "Ceko", "Slovakia", "Hungaria", "Slovenia", "Kroasia") },
];
export const SAVOY_LOST = 1860.25;   // Savoy and Nice to France (Treaty of Turin, 24 March 1860), Napoleon III's price
export const isSavoy = SAVOY_NICE;
export const UNI_EVENTS = [
  { y: 1856, text: "Kongres Paris mengakhiri Perang Krimea" },
  { y: 1858.5, text: "Cavour dan Napoleon III bertemu di Plombières" },
  { y: 1859.4, text: "Perang dengan Austria: Magenta dan Solferino" },
  { y: 1860.2, text: "Plebisit di Italia tengah; Savoy dan Nice ke Prancis" },
  { y: 1860.37, text: "Seribu Orang Garibaldi mendarat di Marsala (11 Mei)" },
  { y: 1860.8, text: "Plebisit di selatan (21 Oktober)" },
  { y: 1861.2, text: "Kerajaan Italia diproklamasikan (17 Maret)" },
  { y: 1862.7, text: "Bismarck menjadi menteri-presiden Prusia" },
  { y: 1864.1, text: "Prusia dan Austria berperang melawan Denmark" },
  { y: 1866.5, text: "Prusia mengalahkan Austria di Königgrätz (3 Juli)" },
  { y: 1867.3, text: "Konfederasi Jerman Utara" },
  { y: 1870.55, text: "Perang Prancis–Prusia; Sedan (2 September)" },
  { y: 1870.72, text: "Pasukan Italia memasuki Roma (20 September)" },
  { y: 1871.05, text: "Kekaisaran Jerman diproklamasikan di Versailles (18 Januari)" },
  { y: 1871.36, text: "Perjanjian Frankfurt: Alsace-Lorraine ke Jerman" },
];
export const uniEvent = y => last(UNI_EVENTS, y);
export const UNI_PLACES = [
  { key: 'turin', name: "Turin", lon: 7.69, lat: 45.07, side: 'it', y: 1815 },
  { key: 'marsala', name: "Marsala", lon: 12.44, lat: 37.8, side: 'it', y: 1860.37 },
  { key: 'rome', name: "Roma", lon: 12.5, lat: 41.9, side: 'it', y: 1870.72 },
  { key: 'berlin', name: "Berlin", lon: 13.4, lat: 52.52, side: 'de', y: 1815 },
  { key: 'koniggratz', name: "Königgrätz", lon: 15.83, lat: 50.21, side: 'de', y: 1866.5 },
  { key: 'sedan', name: "Sedan", lon: 4.94, lat: 49.7, side: 'de', y: 1870.67 },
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
  ah: { name: "Austria-Hongaria", where: any(HABSBURG_CORE, C('Bosnia and Herz.')) },
  it: { name: 'Italy', where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  ru: { name: 'Russia', where: RUSSIA },
  fr: { name: 'France', where: t => t.country === 'France' && !inPoly(ALSACE, t.lon, t.lat) },
  gb: { name: "Britania", where: C('United Kingdom', "Irlandia") },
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
  { y: 1871, text: "Jerman bersatu; Prancis terisolasi" },
  { y: 1873, text: "Liga Tiga Kaisar" },
  { y: 1878.5, text: "Kongres Berlin; Rusia kecewa" },
  { y: 1879.8, text: "Aliansi Ganda: Jerman dan Austria-Hungaria" },
  { y: 1881.5, text: "Liga Tiga Kaisar diperbarui" },
  { y: 1882.4, text: "Aliansi Tiga: Italia bergabung" },
  { y: 1887.4, text: "Perjanjian Reasuransi dengan Rusia" },
  { y: 1890.2, text: "Bismarck dipecat; perjanjian itu berakhir" },
  { y: 1894, text: "Aliansi Prancis–Rusia" },
  { y: 1904.3, text: "Entente Cordiale: Inggris dan Prancis" },
  { y: 1905.25, text: "Krisis Maroko pertama (Tangier)" },
  { y: 1907.65, text: "Entente Inggris–Rusia: Entente Tiga" },
  { y: 1908.8, text: "Austria-Hungaria menganeksasi Bosnia" },
  { y: 1911.5, text: "Krisis Maroko kedua (Agadir)" },
  { y: 1912.8, text: "Perang Balkan Pertama (1912–1913)" },
  { y: 1913.5, text: "Perang Balkan Kedua" },
  { y: 1914.49, text: "Sarajevo: adipati agung ditembak (28 Juni)" },
];
export const allyEvent = y => last(ALLY_EVENTS, y);
export const CRISES = [
  { key: 'berlin', name: "Kongres Berlin", y: 1878.5, lon: 13.4, lat: 52.52 },
  { key: 'tangier', name: "Tangier", y: 1905.25, lon: -5.8, lat: 35.77 },
  { key: 'bosnia', name: "Bosnia dianeksasi", y: 1908.8, lon: 17.6, lat: 44.3 },
  { key: 'balkan', name: "Perang Balkan", y: 1912.8, lon: 26.56, lat: 41.68 },
  { key: 'sarajevo', name: "Sarajevo", y: 1914.49, lon: 18.41, lat: 43.86 },
];
export const BISMARCK = { dismissed: 1890, league: 1873, dual: 1879, triple: 1882, reinsurance: 1887 };
export const ENTENTE = { francoRussian: 1894, cordiale: 1904, angloRussian: 1907 };
export const BALKAN = { berlin: 1878, bosnia: 1908, first: 1912, second: 1913, sarajevo: 1914 };

// ---------- 7.1 the Vienna settlement, its revolutions and the Crimean War, 1815–1856 ----------
export const CTX = { run: 30, from: 1815, to: 1857 };
export const ctxYear = c => yearOf(c, CTX.run, CTX.from, CTX.to);
// the five great powers of the Concert of Europe, and the Ottoman Empire, in 1815 (lift: so neighbours show their border)
export const POWERS_1815 = [
  { key: 'austria', name: "Kekaisaran Austria", lift: 0.16, where: any(HABSBURG_CORE, P('Italy', LOMBARDY), STEPS.find(s => s.key === 'venetia').where) },
  { key: 'prussia', name: "Prusia", lift: 0.22, where: STEPS.find(s => s.key === 'prussia').where },
  { key: 'russia', name: 'Russia', lift: 0.1, where: RUSSIA },
  { key: 'france', name: 'France', lift: 0.14, where: t => t.country === 'France' && !SAVOY_NICE(t) },
  { key: 'britain', name: "Britania", lift: 0.14, where: C('United Kingdom', "Irlandia") },
  { key: 'ottoman', name: "Kekaisaran Utsmaniyah", lift: 0.06, where: any(C("Turki", "Bulgaria", "Makedonia", "Albania", "Kosovo", 'Bosnia and Herz.', "Suriah", "Irak", "Lebanon", "Yordania", "Siprus", "Siprus Utara"),
    t => t.country === 'Serbia' && !VOJVODINA(t), t => t.country === 'Romania' && !TRANSYLVANIA(t), t => t.country === 'Greece' && t.lat > 39.2) },
  { key: 'greece', name: "Yunani (Utsmaniyah hingga 1830)", lift: 0.06, until: 1830, where: t => t.country === 'Greece' && t.lat <= 39.2 },
];
// the risings against the settlement, each in its year, and the war that broke the Concert
export const REVOLTS = [
  { key: 'cadiz', name: "Spanyol", y: 1820, lon: -6.3, lat: 36.5, wave: 1820, text: "perwira tentara memaksakan konstitusi pada Ferdinand VII; pasukan Prancis memulihkannya (1823)" },
  { key: 'naples', name: "Napoli", y: 1820.5, lon: 14.25, lat: 40.85, wave: 1820, text: "Carbonari memaksakan konstitusi; pasukan Austria mengakhirinya (1821)" },
  { key: 'greece', name: 'Greece', y: 1821.2, lon: 22.0, lat: 37.5, wave: 1820, text: "perang kemerdekaan Yunani, dimenangkan pada 1830 dengan bantuan Inggris, Prancis dan Rusia" },
  { key: 'decembrists', name: "St Petersburg", y: 1825.95, lon: 30.3, lat: 59.94, wave: 1820, text: "kaum Dekabris, perwira yang menuntut konstitusi, dihancurkan oleh Nicholas I" },
  { key: 'paris1830', name: "Paris", y: 1830.55, lon: 2.35, lat: 48.86, wave: 1830, text: "Revolusi Juli: Charles X turun, Louis-Philippe naik" },
  { key: 'brussels', name: "Brussel", y: 1830.7, lon: 4.35, lat: 50.85, wave: 1830, text: "Belgia memisahkan diri dari Belanda (kemerdekaan diakui 1831, dijamin 1839)" },
  { key: 'warsaw', name: "Warsawa", y: 1830.9, lon: 21.0, lat: 52.23, wave: 1830, text: "Pemberontakan November melawan kekuasaan Rusia, dihancurkan pada 1831" },
  { key: 'paris1848', name: "Paris", y: 1848.15, lon: 2.35, lat: 48.86, wave: 1848, text: "Februari: Louis-Philippe jatuh; Republik Kedua" },
  { key: 'vienna', name: "Wina", y: 1848.2, lon: 16.37, lat: 48.21, wave: 1848, text: "Maret: Metternich melarikan diri" },
  { key: 'milan', name: "Milan", y: 1848.22, lon: 9.19, lat: 45.46, wave: 1848, text: "Lima Hari mengusir orang Austria; Piedmont berperang, dan kalah" },
  { key: 'budapest', name: "Budapest", y: 1848.21, lon: 19.04, lat: 47.5, wave: 1848, text: "Hungaria mengambil pemerintahan sendiri; pasukan Rusia membantu menumpasnya (1849)" },
  { key: 'berlin', name: "Berlin", y: 1848.22, lon: 13.4, lat: 52.52, wave: 1848, text: "Maret: barikade; raja menjanjikan konstitusi" },
  { key: 'frankfurt', name: "Frankfurt", y: 1848.38, lon: 8.68, lat: 50.11, wave: 1848, text: "Mei: Parlemen Frankfurt bersidang untuk menyatukan Jerman" },
  { key: 'prague', name: "Praha", y: 1848.45, lon: 14.42, lat: 50.08, wave: 1848, text: "Juni: Kongres Slavia; pemberontakan dibombardir hingga menyerah" },
  { key: 'rome', name: "Roma", y: 1849.1, lon: 12.5, lat: 41.9, wave: 1848, text: "Republik Roma (Mazzini, Garibaldi), diakhiri oleh pasukan Prancis" },
];
export const CRIMEA = { from: 1853, to: 1856, lon: 33.5, lat: 44.6, place: "Sevastopol", treaty: "Perjanjian Paris (1856)", piedmont: 1855 };
export const ctxEvent = y => { const r = last(REVOLTS, y); return y >= CRIMEA.from + 0.8 ? { y: CRIMEA.from + 0.8, name: "Perang Krimea", text: `${CRIMEA.from}–${CRIMEA.to}: Inggris, Prancis (dan sejak ${CRIMEA.piedmont} Piedmont) bersama Utsmaniyah melawan Rusia` } : r; };
export const VIENNA = { from: 1814, to: 1815, five: ["Austria", "Britania", 'France', "Prusia", 'Russia'], carlsbad: 1819, metternichFled: 1848 };

// ---------- 7.2 nationalism: its forms, on five plinths ----------
export const NAT = { run: 30 };
export const FORMS = [
  { key: 'romantic', name: 'romantic', what: "jiwa suatu bangsa dalam bahasa, nyanyian dan dongengnya", who: "Fichte, Grimm bersaudara" },
  { key: 'liberal', name: 'liberal', what: "bangsa-bangsa bebas di bawah konstitusi", who: "Italia Muda (Young Italy) Mazzini" },
  { key: 'state', name: "konservatif", what: "nasionalisme yang dimanfaatkan untuk membangun negara yang kuat", who: "Napoleon III, Cavour, Bismarck" },
  { key: 'racial', name: "rasial dan chauvinis", what: "bangsa sebagai ras; antisemitisme", who: "Peristiwa Dreyfus, Karl Lueger" },
  { key: 'zion', name: "Zionisme", what: "sebuah bangsa Yahudi, sebagai jawaban atas antisemitisme", who: "Theodor Herzl" },
];
export const formU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.13 * i, 0.13 + 0.13 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const formNow = c => { const u = frac(c / NAT.run); let k = 0; FORMS.forEach((m, i) => { if (u >= 0.03 + 0.13 * i) k = i; }); return FORMS[k]; };
export const barU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.025 * i, 0.12 + 0.025 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const NATS = { fichte: [1807, 1808], grimm: 1812, mazzini: 1831, slavic: 1848, dreyfus: 1894, zola: 1898, dreyfusCleared: 1906, lueger: [1897, 1910], stoecker: 1878, herzl: 1896, basel: 1897, ausgleich: 1867, pogroms: 1881, napoleonIII: 1852 };
// Austria-Hungary's languages, census of 1910 (the Austrian half counted the language of daily use, the Hungarian half
// the mother tongue): thousands of speakers (Wikipedia, "Ethnic and religious composition of Austria-Hungary")
export const AH1910 = { total: 51390, langs: [["Jerman", 12007], ["Hungaria", 10056], ["Ceko", 6442], ['Serbo-Croatian', 5622], ["Polandia", 4977], ["Rutenia", 3998], ["Rumania", 3224], ["Slovakia", 1968], ["Slovenia", 1256], ["Italia", 768]] };
export const ahPct = name => 100 * AH1910.langs.find(l => l[0] === name)[1] / AH1910.total;

// ---------- 7.4 Darwin's tree of life, and its misuse ----------
export const TREE = { run: 30, levels: 6, seed: 20, beagle: [1831, 1836], notebook: 1837, wallace: 1858, origin: 1859, descent: 1871, spencer: 1864, galton: 1883 };
export const treeU = c => smooth(0.04, 0.7, frac(c / TREE.run)) * (1 - smooth(0.93, 0.99, frac(c / TREE.run)));

// ---------- 7.5 the age of progress and modernity: certainty, then doubt ----------
export const MOD = { run: 30 };
// the orrery's planets: each period divides the run (integer harmonics), so the clockwork closes on itself
export const PLANETS = [{ r: 1.1, n: 6 }, { r: 1.75, n: 4 }, { r: 2.4, n: 3 }, { r: 3.05, n: 2 }];
export const IDEAS = [
  { key: 'comte', y: 1830, who: "Auguste Comte", what: "positivisme: hanya sains yang memberi pengetahuan (Course of Positive Philosophy, 1830–1842)", side: 'old' },
  { key: 'darwin', y: 1859, who: "Charles Darwin", what: "On the Origin of Species", side: 'old' },
  { key: 'marx', y: 1867, who: "Karl Marx", what: "Capital: sosialisme “ilmiah”", side: 'old' },
  { key: 'nietzsche', y: 1882, who: "Friedrich Nietzsche", what: "“Tuhan sudah mati” (The Gay Science, 1882); kehendak untuk berkuasa", side: 'new' },
  { key: 'freud', y: 1900, who: "Sigmund Freud", what: "The Interpretation of Dreams: alam bawah sadar", side: 'new' },
  { key: 'planck', y: 1900.9, who: "Max Planck", what: "energi datang dalam kuanta", side: 'new' },
  { key: 'einstein', y: 1905, who: "Albert Einstein", what: "relativitas khusus: tak ada ruang atau waktu yang mutlak", side: 'new' },
  { key: 'bergson', y: 1907, who: "Henri Bergson", what: "Creative Evolution: intuisi dan élan vital", side: 'new' },
  { key: 'sorel', y: 1908, who: "Georges Sorel", what: "Reflections on Violence: mitos pemogokan umum", side: 'new' },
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
  { pow: 'br', name: "Koloni Tanjung, Natal, lalu republik-republik Boer", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("Afrika Selatan") },
  { pow: 'br', name: "Basutoland (Lesotho)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("Lesotho") },
  { pow: 'br', name: "Swaziland", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "Bechuanaland (Botswana)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("Botswana") },
  { pow: 'br', name: "Rhodesia Selatan (Zimbabwe)", d0: 1890, d1: 1897, seed: [29, -21], where: C("Zimbabwe") },
  { pow: 'br', name: "Rhodesia Utara (Zambia)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("Zambia") },
  { pow: 'br', name: "Nyasaland (Malawi)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("Malawi") },
  { pow: 'br', name: "Mesir", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("Mesir") },
  { pow: 'br', name: "Sudan Anglo-Mesir", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("Sudan", "Sudan Selatan") },
  { pow: 'br', name: "Uganda", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("Uganda") },
  { pow: 'br', name: "Afrika Timur Inggris (Kenya)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("Kenya") },
  { pow: 'br', name: "Somaliland Inggris", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("Somaliland") },
  { pow: 'br', name: "Lagos, lalu Nigeria", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "Pantai Emas dan Asante (Ghana)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("Ghana") },
  { pow: 'br', name: "Sierra Leone", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("Sierra Leone") },
  { pow: 'br', name: "Gambia", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("Gambia") },
  { pow: 'fr', name: "Aljazair", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("Aljazair") },
  { pow: 'fr', name: "Tunisia", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("Tunisia") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "Senegal", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("Senegal") },
  { pow: 'fr', name: "Mauritania", d0: 1902, d1: 1912, seed: [-16, 18], where: C("Mauritania") },
  { pow: 'fr', name: "Sudan Prancis (Mali)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("Mali") },
  { pow: 'fr', name: "Guinea", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("Guinea") },
  { pow: 'fr', name: "Pantai Gading", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("Pantai Gading") },
  { pow: 'fr', name: "Volta Hulu (Burkina Faso)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("Burkina Faso") },
  { pow: 'fr', name: "Dahomey (Benin)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("Benin") },
  { pow: 'fr', name: "Niger", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("Niger") },
  { pow: 'fr', name: "Chad", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("Chad") },
  { pow: 'fr', name: "Ubangi-Shari (Rep. Afrika Tengah)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("Rep. Afrika Tengah") },
  { pow: 'fr', name: "Kongo Prancis dan Gabon", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("Kongo", "Gabon") },
  { pow: 'fr', name: "Madagaskar", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("Madagaskar") },
  { pow: 'fr', name: "Somaliland Prancis (Djibouti)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("Djibouti") },
  { pow: 'ot', who: "Belgia", name: "Negara Bebas Kongo (milik Leopold II), Kongo Belgia sejak 1908", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("Rep. Dem. Kongo") },
  { pow: 'ot', who: 'Germany', name: "Togoland", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("Togo") },
  { pow: 'ot', who: 'Germany', name: "Kamerun", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("Kamerun") },
  { pow: 'ot', who: 'Germany', name: "Afrika Barat Daya Jerman", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("Namibia") },
  { pow: 'ot', who: 'Germany', name: "Afrika Timur Jerman", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("Tanzania", "Rwanda", "Burundi") },
  { pow: 'ot', who: "Portugal", name: "Angola (pesisir)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "Portugal", name: "Angola (pedalaman)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "Portugal", name: "Mozambik", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("Mozambik") },
  { pow: 'ot', who: "Portugal", name: "Guinea Portugis", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: 'Italy', name: "Eritrea", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("Eritrea") },
  { pow: 'ot', who: 'Italy', name: "Somaliland Italia", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("Somalia") },
  { pow: 'ot', who: 'Italy', name: "Libya (direbut dari Utsmaniyah)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("Libya") },
  { pow: 'ot', who: "Spanyol", name: "Sahara Spanyol", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("Sahara Barat") },
  { pow: 'ot', who: "Spanyol", name: "Maroko utara", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "Spanyol", name: "Guinea Spanyol", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("Guinea Ekuatorial") },
];
export const INDEPENDENT = ["Etiopia", "Liberia"];   // the two African states still independent in 1914
export const AFR_EVENTS = [
  { y: 1869, text: "Terusan Suez dibuka" },
  { y: 1879, text: "Stanley mematok Kongo untuk Leopold II" },
  { y: 1882, text: "Inggris menduduki Mesir" },
  { y: 1884, text: "Konferensi Berlin, 1884–1885" },
  { y: 1896, text: "Ethiopia mengalahkan Italia di Adwa" },
  { y: 1898, text: "Omdurman; krisis Fashoda" },
  { y: 1899, text: "Perang Afrika Selatan (Perang Boer), 1899–1902" },
  { y: 1908, text: "Belgia mengambil alih Kongo dari Leopold II" },
  { y: 1912, text: "Maroko dibagi; Italia merebut Libya" },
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
  { pow: 'br', where: any(C("Kanada", "Australia", "Selandia Baru", "India", "Pakistan", "Bangladesh", "Myanmar", "Sri Lanka", "Malaysia", "Afrika Selatan", "Lesotho", 'eSwatini', "Botswana", "Zimbabwe",
    "Zambia", "Malawi", "Kenya", "Uganda", "Sudan", "Sudan Selatan", "Mesir", 'Nigeria', "Ghana", "Sierra Leone", "Gambia", "Somaliland", "Guyana"), t => t.country === 'Papua New Guinea' && t.lat < -7) },
  { pow: 'fr', where: any(C("Aljazair", "Tunisia", "Mauritania", "Senegal", "Mali", "Guinea", "Pantai Gading", "Burkina Faso", "Benin", "Niger", "Chad", "Rep. Afrika Tengah", "Kongo", "Gabon",
    "Madagaskar", "Djibouti", "Vietnam", "Laos", "Kamboja", "Kaledonia Baru"), t => t.country === 'Morocco' && t.lat < 34.8, t => t.country === 'France' && t.lon < -40) },
  { pow: 'ot', where: any(C("Rep. Dem. Kongo", "Togo", "Kamerun", "Namibia", "Tanzania", "Rwanda", "Burundi", 'Angola', "Mozambik", 'Guinea-Bissau', 'Timor-Leste', "Eritrea", "Somalia",
    "Libya", "Sahara Barat", "Guinea Ekuatorial", "Indonesia", "Suriname"), t => t.country === 'Papua New Guinea' && t.lat >= -7, t => t.country === 'Morocco' && t.lat >= 34.8) },
];
export const EMP = { run: 30, from: 1855, to: 1914 };
export const empYear = c => yearOf(c, EMP.run, EMP.from, EMP.to);
// kind: the answers to empire (resist), and the crises between the powers it caused (crisis)
export const ANSWERS = [
  { key: 'sepoy', name: "Pemberontakan Sepoy", y: 1857, lon: 77.7, lat: 29, kind: 'resist', text: "prajurit India milik Kompeni bangkit; Mahkota mengambil alih India (1858)" },
  { key: 'meiji', name: "Restorasi Meiji", y: 1868, lon: 139.7, lat: 35.7, kind: 'resist', text: "Jepang memodernisasi diri agar tetap merdeka, dan sendiri menjadi kekaisaran" },
  { key: 'zulu', name: "Perlawanan Zulu", y: 1879, lon: 30.65, lat: -28.36, kind: 'resist', text: "orang Zulu menghancurkan satu kolom Inggris di Isandlwana (22 Januari)" },
  { key: 'congress', name: "Kongres Nasional India", y: 1885, lon: 72.88, lat: 19.08, kind: 'resist', text: "orang India berpendidikan Barat berorganisasi untuk mendapat suara dalam pemerintahan" },
  { key: 'adwa', name: "Adwa", y: 1896, lon: 38.9, lat: 14.17, kind: 'resist', text: "Ethiopia mengalahkan Italia dan tetap merdeka" },
  { key: 'fashoda', name: "Fashoda", y: 1898, lon: 32.1, lat: 9.9, kind: 'crisis', text: "pasukan Inggris dan Prancis bertemu di Sungai Nil; Prancis mundur" },
  { key: 'boxer', name: "Pemberontakan Boxer", y: 1900, lon: 116.4, lat: 39.9, kind: 'resist', text: "kaum Boxer mengepung kedutaan di Beijing; delapan negara menumpas mereka" },
  { key: 'tangier', name: "Tangier", y: 1905, lon: -5.8, lat: 35.77, kind: 'crisis', text: "Wilhelm II mendukung kemerdekaan Maroko; Inggris mendukung Prancis" },
  { key: 'agadir', name: "Agadir", y: 1911, lon: -9.6, lat: 30.4, kind: 'crisis', text: "sebuah kapal meriam Jerman; Prancis mempertahankan Maroko, Jerman mendapat sebagian Kongo" },
];
export const answerNow = y => last(ANSWERS, y);
export const DEBATE = { panGerman: 1891, hobson: 1902, lenin: 1917, congoReform: 1904, boer: [1899, 1902] };

// ---------- 7.8 four easels: Romanticism, Realism, Impressionism, Cubism ----------
export const ART = { run: 30 };
export const EASELS = [
  { key: 'romantic', name: "Romantisisme", when: "sekitar 1800–1850", work: "Friedrich, Wanderer above the Sea of Fog (sekitar 1818)" },
  { key: 'realist', name: "Realisme", when: "sekitar 1840–1880", work: "Millet, The Gleaners (1857)" },
  { key: 'impression', name: "Impresionisme", when: "sejak 1874", work: "Monet, Impression, Sunrise (1872)" },
  { key: 'cubist', name: "Kubisme", when: "sejak 1907", work: "Picasso dan Braque, sejak 1907–1908" },
];
export const easelU = (c, i) => { const u = frac(c / ART.run); return smooth(0.04 + 0.2 * i, 0.2 + 0.2 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const easelNow = c => { const u = frac(c / ART.run); let k = 0; EASELS.forEach((e, i) => { if (u >= 0.04 + 0.2 * i) k = i; }); return EASELS[k]; };
export const ARTS = { goya: 1814, wanderer: 1818, frankenstein: 1818, hayWain: 1821, ninth: 1824, liberty: 1830, hugo: 1862, stoneBreakers: 1849, gleaners: 1857, hardTimes: 1854, crime: 1866, war: 1869, germinal: 1885,
  refuses: 1863, sunrise: 1872, firstShow: 1874, starry: 1889, fauves: 1905, demoiselles: 1907, rite: 1913, lyrical: 1798 };

// ---------- 7.9 causation: the century on one line, causes joined to their effects ----------
// [year, short name, row (0 nations and unification, 1 alliances and empire, 2 ideas and arts), the name of its cause or null]
const EV = [
  [1815, "Kongres Wina", 0, null],
  [1830, "revolusi 1830", 0, "Kongres Wina"],
  [1848, "revolusi 1848", 0, "Kongres Wina"],
  [1854, "Perang Krimea", 0, "Kongres Wina"],
  [1857, "Pemberontakan Sepoy", 1, null],
  [1859, "Asal-usul Spesies", 2, null],
  [1861, "Kerajaan Italia", 0, "Perang Krimea"],
  [1864, "“yang terkuat yang bertahan”", 2, "Asal-usul Spesies"],
  [1871, "Kekaisaran Jerman", 0, "Perang Krimea"],
  [1874, "Kaum Impresionis", 2, null],
  [1879, "Aliansi Ganda", 1, "Kekaisaran Jerman"],
  [1884, "Konferensi Berlin", 1, "Kekaisaran Jerman"],
  [1890, "Bismarck dipecat", 1, null],
  [1894, "Aliansi Prancis-Rusia", 1, "Bismarck dipecat"],
  [1898, "Fashoda", 1, "Konferensi Berlin"],
  [1900, "Freud, Planck", 2, null],
  [1904, "Entente Cordiale", 1, "Fashoda"],
  [1905, "Krisis Tangier", 1, "Entente Cordiale"],
  [1908, "Bosnia dianeksasi", 0, null],
  [1912, "Perang Balkan", 0, "Bosnia dianeksasi"],
  [1914, "Sarajevo", 0, "Perang Balkan"],
];
export const EVENTS = EV.map(([y, name, row, cause]) => ({ y, name, row, cause: cause ? EV.findIndex(e => e[1] === cause) : -1 }));
export const CAUSE = { run: 30, from: 1812, to: 1916 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
