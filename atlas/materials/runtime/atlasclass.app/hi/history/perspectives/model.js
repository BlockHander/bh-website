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
const HABSBURG_CORE = any(C("ऑस्ट्रिया", "चेकिया", "स्लोवाकिया", "हंगरी", "स्लोवेनिया", "क्रोएशिया"), GALICIA, TRANSYLVANIA, VOJVODINA, P('Italy', TRENTINO), P('Italy', TRIESTE));
const RUSSIA = t => (['Russia', "फ़िनलैंड", "एस्टोनिया", "लातविया", "लिथुआनिया", "बेलारूस", "मोल्दोवा", "जॉर्जिया", "आर्मीनिया", "अज़रबैजान", "कज़ाख़स्तान"].includes(t.country) && !PRUSSIA_PL(t))
  || (t.country === 'Ukraine' && !GALICIA(t)) || (t.country === 'Poland' && !PRUSSIA_PL(t) && !GALICIA(t));
const NSCHLESWIG = t => t.country === 'Denmark' && t.lat < 55.45 && t.lon < 10.0;

// ---------- the cover and 7.3: Italy and Germany unified, region by region (Britannica) ----------
// side: it the Kingdom of Sardinia, then Italy; de Prussia, then Germany; at the Austrian lands in Italy (until).
// d0–d1: the region's tiles fill from its seed between the two dates (one date: all at once).
export const UNI = { run: 30, from: 1856, to: 1872 };
export const uniYear = c => yearOf(c, UNI.run, UNI.from, UNI.to);
export const STEPS = [
  { side: 'it', key: 'piedmont', name: "सार्डीनिया का राज्य (पीडमॉन्ट)", d0: 1815, d1: 1815, seed: [7.7, 45.1], where: any(P('Italy', PIEDMONT), SARDINIA, SAVOY_NICE) },
  { side: 'it', key: 'lombardy', name: "लोम्बार्डी, ऑस्ट्रिया से", d0: 1859.5, d1: 1859.6, seed: [9.2, 45.5], where: P('Italy', LOMBARDY) },
  { side: 'it', key: 'duchies', name: "परमा, मोदेना, टस्कनी और रोमान्या, जनमत-संग्रह से", d0: 1860.2, d1: 1860.3, seed: [11.25, 43.8], where: P('Italy', DUCHIES) },
  { side: 'it', key: 'south', name: "सिसिली और नेपल्स, गैरिबाल्डी के हज़ार स्वयंसेवकों द्वारा लिए गए", d0: 1860.37, d1: 1860.7, seed: [12.44, 37.8], where: P('Italy', SOUTH) },
  { side: 'it', key: 'marche', name: "मार्के और उम्ब्रिया, पोप से", d0: 1860.7, d1: 1860.8, seed: [13.5, 43.6], where: P('Italy', MARCHE) },
  { side: 'it', key: 'venetia', name: "वेनेतो, ऑस्ट्रिया से", d0: 1866.8, d1: 1866.9, seed: [12.3, 45.4], where: t => t.country === 'Italy' && t.lat > 44.75 && t.lon > 10.6 && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'it', key: 'rome', name: "रोम और लात्सियो, पोप से", d0: 1870.72, d1: 1870.8, seed: [12.5, 41.9], where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  { side: 'de', key: 'prussia', name: "प्रशिया", d0: 1815, d1: 1815, seed: [13.4, 52.5], where: any(PRUSSIA_E, PRUSSIA_W, PRUSSIA_PL) },
  { side: 'de', key: 'schleswig', name: "श्लेस्विग और होल्स्टाइन, डेनमार्क से", d0: 1864.8, d1: 1864.9, seed: [9.6, 54.4], where: any(t => t.country === 'Germany' && t.lat > 53.4 && t.lon < 11.2, NSCHLESWIG) },
  { side: 'de', key: 'annex', name: "हनोवर, हेसे-कासेल, नासाउ और फ़्रैंकफ़र्ट, मिला लिए गए", d0: 1866.6, d1: 1866.7, seed: [9.7, 52.4], where: t => t.country === 'Germany' && t.lat >= 50.0 && t.lon < 11.0 },
  { side: 'de', key: 'north', name: "उत्तरी जर्मन परिसंघ का शेष भाग", d0: 1867.3, d1: 1867.4, seed: [12.4, 51.3], where: t => t.country === 'Germany' && t.lat >= 49.9 },
  { side: 'de', key: 'southde', name: "बवेरिया, वुर्टेमबर्ग, बाडेन और दक्षिणी हेसे", d0: 1871.0, d1: 1871.05, seed: [11.6, 48.1], where: C('Germany') },
  { side: 'de', key: 'alsace', name: "अल्सास-लॉरेन, फ़्रांस से", d0: 1871.36, d1: 1871.4, seed: [7.75, 48.6], where: P('France', ALSACE) },
];
// the Austrian lands in Italy, and the empire behind them (dark), until each was lost
export const AUSTRIA_IT = [
  { name: "लोम्बार्डी", until: 1859.5, where: P('Italy', LOMBARDY) },
  { name: "वेनेतो", until: 1866.8, where: STEPS.find(s => s.key === 'venetia').where },
  { name: "त्रेंतिनो और त्रिएस्ते (“अमुक्त इटली”)", until: 1919, where: any(P('Italy', TRENTINO), P('Italy', TRIESTE)) },
  { name: "ऑस्ट्रियाई साम्राज्य", until: 1919, where: C("ऑस्ट्रिया", "चेकिया", "स्लोवाकिया", "हंगरी", "स्लोवेनिया", "क्रोएशिया") },
];
export const SAVOY_LOST = 1860.25;   // Savoy and Nice to France (Treaty of Turin, 24 March 1860), Napoleon III's price
export const isSavoy = SAVOY_NICE;
export const UNI_EVENTS = [
  { y: 1856, text: "पेरिस की कांग्रेस क्रीमिया युद्ध को समाप्त करती है" },
  { y: 1858.5, text: "कावूर और नेपोलियन तृतीय प्लोंबिएर में मिलते हैं" },
  { y: 1859.4, text: "ऑस्ट्रिया से युद्ध: मैजेंटा और सोल्फ़ेरीनो" },
  { y: 1860.2, text: "मध्य इटली में जनमत-संग्रह; सेवॉय और नीस फ़्रांस को" },
  { y: 1860.37, text: "गैरिबाल्डी के हज़ार स्वयंसेवक मार्सला में उतरते हैं (11 मई)" },
  { y: 1860.8, text: "दक्षिण में जनमत-संग्रह (21 अक्तूबर)" },
  { y: 1861.2, text: "इटली के राज्य की घोषणा (17 मार्च)" },
  { y: 1862.7, text: "बिस्मार्क प्रशा का मंत्री-अध्यक्ष बनता है" },
  { y: 1864.1, text: "प्रशा और ऑस्ट्रिया डेनमार्क से युद्ध में" },
  { y: 1866.5, text: "प्रशा कोनिग्रेट्ज़ में ऑस्ट्रिया को हराता है (3 जुलाई)" },
  { y: 1867.3, text: "उत्तरी जर्मन परिसंघ" },
  { y: 1870.55, text: "फ़्रांस-प्रशा युद्ध; सेदान (2 सितंबर)" },
  { y: 1870.72, text: "इतालवी सैनिक रोम में प्रवेश करते हैं (20 सितंबर)" },
  { y: 1871.05, text: "वर्साय में जर्मन साम्राज्य की घोषणा (18 जनवरी)" },
  { y: 1871.36, text: "फ़्रैंकफ़र्ट की संधि: अल्सास-लॉरेन जर्मनी को" },
];
export const uniEvent = y => last(UNI_EVENTS, y);
export const UNI_PLACES = [
  { key: 'turin', name: "तूरिन", lon: 7.69, lat: 45.07, side: 'it', y: 1815 },
  { key: 'marsala', name: "मार्सला", lon: 12.44, lat: 37.8, side: 'it', y: 1860.37 },
  { key: 'rome', name: "रोम", lon: 12.5, lat: 41.9, side: 'it', y: 1870.72 },
  { key: 'berlin', name: "बर्लिन", lon: 13.4, lat: 52.52, side: 'de', y: 1815 },
  { key: 'koniggratz', name: "कोनिग्रेट्ज़", lon: 15.83, lat: 50.21, side: 'de', y: 1866.5 },
  { key: 'sedan', name: "सेदान", lon: 4.94, lat: 49.7, side: 'de', y: 1870.67 },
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
  ah: { name: "ऑस्ट्रिया-हंगरी", where: any(HABSBURG_CORE, C('Bosnia and Herz.')) },
  it: { name: 'Italy', where: t => t.country === 'Italy' && !inPoly(TRENTINO, t.lon, t.lat) && !inPoly(TRIESTE, t.lon, t.lat) },
  ru: { name: 'Russia', where: RUSSIA },
  fr: { name: 'France', where: t => t.country === 'France' && !inPoly(ALSACE, t.lon, t.lat) },
  gb: { name: "ब्रिटेन", where: C('United Kingdom', "आयरलैंड") },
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
  { y: 1871, text: "जर्मनी एकीकृत; फ़्रांस अलग-थलग" },
  { y: 1873, text: "तीन सम्राटों की लीग" },
  { y: 1878.5, text: "बर्लिन कांग्रेस; रूस असंतुष्ट" },
  { y: 1879.8, text: "द्विपक्षीय गठबंधन: जर्मनी और ऑस्ट्रिया-हंगरी" },
  { y: 1881.5, text: "तीन सम्राटों की लीग का नवीनीकरण" },
  { y: 1882.4, text: "त्रिपक्षीय गठबंधन: इटली शामिल होता है" },
  { y: 1887.4, text: "रूस के साथ पुनर्बीमा संधि" },
  { y: 1890.2, text: "बिस्मार्क बर्खास्त; संधि समाप्त" },
  { y: 1894, text: "फ़्रांस-रूस गठबंधन" },
  { y: 1904.3, text: "हार्दिक समझौता (Entente Cordiale): ब्रिटेन और फ़्रांस" },
  { y: 1905.25, text: "पहला मोरक्को संकट (तैंजियर)" },
  { y: 1907.65, text: "ब्रिटिश-रूसी समझौता: त्रिपक्षीय एंटेंटे" },
  { y: 1908.8, text: "ऑस्ट्रिया-हंगरी बोस्निया को मिलाता है" },
  { y: 1911.5, text: "दूसरा मोरक्को संकट (अगादिर)" },
  { y: 1912.8, text: "पहला बाल्कन युद्ध (1912–1913)" },
  { y: 1913.5, text: "दूसरा बाल्कन युद्ध" },
  { y: 1914.49, text: "साराजेवो: आर्कड्यूक को गोली मारी गई (28 जून)" },
];
export const allyEvent = y => last(ALLY_EVENTS, y);
export const CRISES = [
  { key: 'berlin', name: "बर्लिन कांग्रेस", y: 1878.5, lon: 13.4, lat: 52.52 },
  { key: 'tangier', name: "तांजियर ", y: 1905.25, lon: -5.8, lat: 35.77 },
  { key: 'bosnia', name: "बोस्निया का विलय", y: 1908.8, lon: 17.6, lat: 44.3 },
  { key: 'balkan', name: "बाल्कन युद्ध", y: 1912.8, lon: 26.56, lat: 41.68 },
  { key: 'sarajevo', name: "साराजेवो", y: 1914.49, lon: 18.41, lat: 43.86 },
];
export const BISMARCK = { dismissed: 1890, league: 1873, dual: 1879, triple: 1882, reinsurance: 1887 };
export const ENTENTE = { francoRussian: 1894, cordiale: 1904, angloRussian: 1907 };
export const BALKAN = { berlin: 1878, bosnia: 1908, first: 1912, second: 1913, sarajevo: 1914 };

// ---------- 7.1 the Vienna settlement, its revolutions and the Crimean War, 1815–1856 ----------
export const CTX = { run: 30, from: 1815, to: 1857 };
export const ctxYear = c => yearOf(c, CTX.run, CTX.from, CTX.to);
// the five great powers of the Concert of Europe, and the Ottoman Empire, in 1815 (lift: so neighbours show their border)
export const POWERS_1815 = [
  { key: 'austria', name: "ऑस्ट्रियाई साम्राज्य", lift: 0.16, where: any(HABSBURG_CORE, P('Italy', LOMBARDY), STEPS.find(s => s.key === 'venetia').where) },
  { key: 'prussia', name: "प्रशिया", lift: 0.22, where: STEPS.find(s => s.key === 'prussia').where },
  { key: 'russia', name: 'Russia', lift: 0.1, where: RUSSIA },
  { key: 'france', name: 'France', lift: 0.14, where: t => t.country === 'France' && !SAVOY_NICE(t) },
  { key: 'britain', name: "ब्रिटेन", lift: 0.14, where: C('United Kingdom', "आयरलैंड") },
  { key: 'ottoman', name: "उस्मानी साम्राज्य", lift: 0.06, where: any(C("तुर्की", "बुल्गारिया", "मैसेडोनिया", "अल्बानिया", "कोसोवो", 'Bosnia and Herz.', "सीरिया", "इराक़", "लेबनान", "जॉर्डन", "साइप्रस", "उत्तरी साइप्रस"),
    t => t.country === 'Serbia' && !VOJVODINA(t), t => t.country === 'Romania' && !TRANSYLVANIA(t), t => t.country === 'Greece' && t.lat > 39.2) },
  { key: 'greece', name: "यूनान (1830 तक उस्मानी)", lift: 0.06, until: 1830, where: t => t.country === 'Greece' && t.lat <= 39.2 },
];
// the risings against the settlement, each in its year, and the war that broke the Concert
export const REVOLTS = [
  { key: 'cadiz', name: "स्पेन", y: 1820, lon: -6.3, lat: 36.5, wave: 1820, text: "सेना अधिकारी फ़र्डिनेंड VII पर संविधान थोपते हैं; फ़्रांसीसी सैनिक उसे बहाल करते हैं (1823)" },
  { key: 'naples', name: "नेपल्स", y: 1820.5, lon: 14.25, lat: 40.85, wave: 1820, text: "कार्बोनारी संविधान थोपते हैं; ऑस्ट्रियाई सैनिक उसे समाप्त करते हैं (1821)" },
  { key: 'greece', name: 'Greece', y: 1821.2, lon: 22.0, lat: 37.5, wave: 1820, text: "यूनानी स्वतंत्रता संग्राम, ब्रिटिश, फ़्रांसीसी और रूसी सहायता से 1830 में जीता" },
  { key: 'decembrists', name: "सेंट पीटर्सबर्ग", y: 1825.95, lon: 30.3, lat: 59.94, wave: 1820, text: "डिकेब्रिस्ट, संविधान माँगने वाले अधिकारी, जिन्हें निकोलस प्रथम ने कुचल दिया" },
  { key: 'paris1830', name: "पेरिस", y: 1830.55, lon: 2.35, lat: 48.86, wave: 1830, text: "जुलाई क्रांति: चार्ल्स X बाहर, लुई-फ़िलिप अंदर" },
  { key: 'brussels', name: "ब्रसेल्स", y: 1830.7, lon: 4.35, lat: 50.85, wave: 1830, text: "बेल्जियम नीदरलैंड से अलग होता है (स्वतंत्रता 1831 में मान्य, 1839 में गारंटीकृत)" },
  { key: 'warsaw', name: "वारसॉ", y: 1830.9, lon: 21.0, lat: 52.23, wave: 1830, text: "रूसी शासन के विरुद्ध नवंबर विद्रोह, 1831 में कुचला गया" },
  { key: 'paris1848', name: "पेरिस", y: 1848.15, lon: 2.35, lat: 48.86, wave: 1848, text: "फ़रवरी: लुई-फ़िलिप का पतन; द्वितीय गणराज्य" },
  { key: 'vienna', name: "वियना", y: 1848.2, lon: 16.37, lat: 48.21, wave: 1848, text: "मार्च: मेटरनिख भागता है" },
  { key: 'milan', name: "मिलान", y: 1848.22, lon: 9.19, lat: 45.46, wave: 1848, text: "पाँच दिन ऑस्ट्रियाइयों को निकाल देते हैं; पीडमॉन्ट युद्ध में उतरता है, और हारता है" },
  { key: 'budapest', name: "बुडापेस्ट", y: 1848.21, lon: 19.04, lat: 47.5, wave: 1848, text: "हंगरी स्वशासन लेता है; रूसी सैनिक उसे कुचलने में मदद करते हैं (1849)" },
  { key: 'berlin', name: "बर्लिन", y: 1848.22, lon: 13.4, lat: 52.52, wave: 1848, text: "मार्च: अवरोध; राजा संविधान का वादा करता है" },
  { key: 'frankfurt', name: "फ़्रैंकफ़र्ट", y: 1848.38, lon: 8.68, lat: 50.11, wave: 1848, text: "मई: जर्मनी को एकजुट करने के लिए फ़्रैंकफ़र्ट संसद जुटती है" },
  { key: 'prague', name: "प्राग", y: 1848.45, lon: 14.42, lat: 50.08, wave: 1848, text: "जून: स्लाव कांग्रेस; विद्रोह पर गोलाबारी कर समर्पण कराया गया" },
  { key: 'rome', name: "रोम", y: 1849.1, lon: 12.5, lat: 41.9, wave: 1848, text: "रोमन गणराज्य (मात्सिनी, गैरिबाल्डी), फ़्रांसीसी सैनिकों द्वारा समाप्त" },
];
export const CRIMEA = { from: 1853, to: 1856, lon: 33.5, lat: 44.6, place: "सेवास्तोपोल", treaty: "पेरिस की संधि (1856)", piedmont: 1855 };
export const ctxEvent = y => { const r = last(REVOLTS, y); return y >= CRIMEA.from + 0.8 ? { y: CRIMEA.from + 0.8, name: "क्रीमिया युद्ध", text: `${CRIMEA.from}–${CRIMEA.to}: ब्रिटेन, फ़्रांस (और ${CRIMEA.piedmont} से पीडमॉन्ट) उस्मानियों के साथ रूस के विरुद्ध` } : r; };
export const VIENNA = { from: 1814, to: 1815, five: ["ऑस्ट्रिया", "ब्रिटेन", 'France', "प्रशिया", 'Russia'], carlsbad: 1819, metternichFled: 1848 };

// ---------- 7.2 nationalism: its forms, on five plinths ----------
export const NAT = { run: 30 };
export const FORMS = [
  { key: 'romantic', name: 'romantic', what: "किसी जन की आत्मा उसकी भाषा, गीतों और कथाओं में", who: "फ़िख़्टे, ग्रिम बंधु" },
  { key: 'liberal', name: 'liberal', what: "संविधानों के अंतर्गत स्वतंत्र राष्ट्र", who: "मात्सिनी का यंग इटली" },
  { key: 'state', name: "रूढ़िवादी", what: "मज़बूत राज्य बनाने के लिए जोता गया राष्ट्रवाद", who: "नेपोलियन तृतीय, कावूर, बिस्मार्क" },
  { key: 'racial', name: "नस्लीय और अंध-राष्ट्रवादी", what: "राष्ट्र एक नस्ल के रूप में; यहूदी-विरोध", who: "ड्रेफ़स कांड, कार्ल लुएगर" },
  { key: 'zion', name: "यहूदीवाद (ज़ायनवाद)", what: "यहूदी-विरोध के उत्तर में एक यहूदी राष्ट्र", who: "थियोडोर हर्त्ज़ल" },
];
export const formU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.13 * i, 0.13 + 0.13 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const formNow = c => { const u = frac(c / NAT.run); let k = 0; FORMS.forEach((m, i) => { if (u >= 0.03 + 0.13 * i) k = i; }); return FORMS[k]; };
export const barU = (c, i) => { const u = frac(c / NAT.run); return smooth(0.03 + 0.025 * i, 0.12 + 0.025 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const NATS = { fichte: [1807, 1808], grimm: 1812, mazzini: 1831, slavic: 1848, dreyfus: 1894, zola: 1898, dreyfusCleared: 1906, lueger: [1897, 1910], stoecker: 1878, herzl: 1896, basel: 1897, ausgleich: 1867, pogroms: 1881, napoleonIII: 1852 };
// Austria-Hungary's languages, census of 1910 (the Austrian half counted the language of daily use, the Hungarian half
// the mother tongue): thousands of speakers (Wikipedia, "Ethnic and religious composition of Austria-Hungary")
export const AH1910 = { total: 51390, langs: [["जर्मन", 12007], ["हंगेरियाई", 10056], ["चेक", 6442], ['Serbo-Croatian', 5622], ["पोलिश", 4977], ["रुथेनियाई", 3998], ["रोमानियाई", 3224], ["स्लोवाक", 1968], ["स्लोवेनियाई", 1256], ["इतालवी", 768]] };
export const ahPct = name => 100 * AH1910.langs.find(l => l[0] === name)[1] / AH1910.total;

// ---------- 7.4 Darwin's tree of life, and its misuse ----------
export const TREE = { run: 30, levels: 6, seed: 20, beagle: [1831, 1836], notebook: 1837, wallace: 1858, origin: 1859, descent: 1871, spencer: 1864, galton: 1883 };
export const treeU = c => smooth(0.04, 0.7, frac(c / TREE.run)) * (1 - smooth(0.93, 0.99, frac(c / TREE.run)));

// ---------- 7.5 the age of progress and modernity: certainty, then doubt ----------
export const MOD = { run: 30 };
// the orrery's planets: each period divides the run (integer harmonics), so the clockwork closes on itself
export const PLANETS = [{ r: 1.1, n: 6 }, { r: 1.75, n: 4 }, { r: 2.4, n: 3 }, { r: 3.05, n: 2 }];
export const IDEAS = [
  { key: 'comte', y: 1830, who: "ऑगस्त कॉम्त", what: "प्रत्यक्षवाद: केवल विज्ञान ज्ञान देता है (Course of Positive Philosophy, 1830–1842)", side: 'old' },
  { key: 'darwin', y: 1859, who: "चार्ल्स डार्विन", what: "On the Origin of Species", side: 'old' },
  { key: 'marx', y: 1867, who: "कार्ल मार्क्स", what: "पूँजी: एक “वैज्ञानिक” समाजवाद", side: 'old' },
  { key: 'nietzsche', y: 1882, who: "फ़्रीड्रिष नीत्शे", what: "“ईश्वर मर चुका है” (The Gay Science, 1882); शक्ति की इच्छा", side: 'new' },
  { key: 'freud', y: 1900, who: "सिगमंड फ़्रायड", what: "The Interpretation of Dreams: अचेतन मन", side: 'new' },
  { key: 'planck', y: 1900.9, who: "मैक्स प्लांक", what: "ऊर्जा क्वांटा में आती है", side: 'new' },
  { key: 'einstein', y: 1905, who: "अल्बर्ट आइंस्टीन", what: "विशेष आपेक्षिकता: कोई निरपेक्ष दिक् या काल नहीं", side: 'new' },
  { key: 'bergson', y: 1907, who: "आंरी बेर्गसाँ", what: "Creative Evolution: अंतर्ज्ञान और élan vital", side: 'new' },
  { key: 'sorel', y: 1908, who: "ज़ॉर्ज सोरेल", what: "Reflections on Violence: आम हड़ताल का मिथक", side: 'new' },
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
  { pow: 'br', name: "केप कॉलोनी, नेटाल, फिर बोअर गणराज्य", d0: 1806, d1: 1902, seed: [18.4, -33.9], where: C("दक्षिण अफ्रीका") },
  { pow: 'br', name: "बासुतोलैंड (लेसोथो)", d0: 1868, d1: 1868, seed: [27.5, -29.3], where: C("लेसोथो") },
  { pow: 'br', name: "स्वाज़ीलैंड", d0: 1903, d1: 1906, seed: [31.1, -26.3], where: C('eSwatini') },
  { pow: 'br', name: "बेचुआनालैंड (बोत्सवाना)", d0: 1885, d1: 1895, seed: [25.9, -24.6], where: C("बोत्सवाना") },
  { pow: 'br', name: "दक्षिणी रोडेशिया (ज़िम्बाब्वे)", d0: 1890, d1: 1897, seed: [29, -21], where: C("ज़िम्बाब्वे") },
  { pow: 'br', name: "उत्तरी रोडेशिया (ज़ाम्बिया)", d0: 1891, d1: 1900, seed: [28, -15.4], where: C("ज़ाम्बिया") },
  { pow: 'br', name: "न्यासालैंड (मलावी)", d0: 1891, d1: 1895, seed: [35, -15.8], where: C("मलावी") },
  { pow: 'br', name: "मिस्र", d0: 1882, d1: 1882.6, seed: [29.9, 31.2], where: C("मिस्र") },
  { pow: 'br', name: "आंग्ल-मिस्री सूडान", d0: 1896, d1: 1899, seed: [31, 21.5], where: C("सूडान", "दक्षिण सूडान") },
  { pow: 'br', name: "युगांडा", d0: 1890, d1: 1896, seed: [32.6, 0.3], where: C("युगांडा") },
  { pow: 'br', name: "ब्रिटिश पूर्वी अफ़्रीका (केन्या)", d0: 1888, d1: 1900, seed: [39.7, -4], where: C("केन्या") },
  { pow: 'br', name: "ब्रिटिश सोमालीलैंड", d0: 1884, d1: 1887, seed: [45, 10.4], where: C("सोमालीलैंड") },
  { pow: 'br', name: "लागोस, फिर नाइजीरिया", d0: 1861, d1: 1903, seed: [3.4, 6.5], where: C('Nigeria') },
  { pow: 'br', name: "गोल्ड कोस्ट और अशांति (घाना)", d0: 1874, d1: 1901, seed: [-1.25, 5.1], where: C("घाना") },
  { pow: 'br', name: "सिएरा लियोन", d0: 1808, d1: 1896, seed: [-13.2, 8.5], where: C("सिएरा लियोन") },
  { pow: 'br', name: "गांबिया", d0: 1816, d1: 1894, seed: [-16.6, 13.45], where: C("गाम्बिया") },
  { pow: 'fr', name: "अल्जीरिया", d0: 1830, d1: 1900, seed: [3.06, 36.75], where: C("अल्जीरिया") },
  { pow: 'fr', name: "ट्यूनीशिया", d0: 1881, d1: 1882, seed: [10.2, 36.8], where: C("ट्यूनीशिया") },
  { pow: 'fr', name: 'Morocco', d0: 1907, d1: 1912, seed: [-7.6, 33.6], where: t => t.country === 'Morocco' && t.lat < 34.8 },
  { pow: 'fr', name: "सेनेगल", d0: 1854, d1: 1890, seed: [-16.5, 16], where: C("सेनेगल") },
  { pow: 'fr', name: "मॉरीतानिया", d0: 1902, d1: 1912, seed: [-16, 18], where: C("मॉरीतानिया") },
  { pow: 'fr', name: "फ़्रांसीसी सूडान (माली)", d0: 1880, d1: 1898, seed: [-11.4, 14.4], where: C("माली") },
  { pow: 'fr', name: "गिनी", d0: 1880, d1: 1898, seed: [-13.7, 9.5], where: C("गिनी") },
  { pow: 'fr', name: "कोत दिव्वार", d0: 1886, d1: 1898, seed: [-3.7, 5.2], where: C("कोत द'इवोआर") },
  { pow: 'fr', name: "ऊपरी वोल्टा (बुर्किना फ़ासो)", d0: 1895, d1: 1898, seed: [-1.5, 12.4], where: C("बुर्किना फ़ासो") },
  { pow: 'fr', name: "दाहोमी (बेनिन)", d0: 1883, d1: 1894, seed: [2.6, 6.5], where: C("बेनिन") },
  { pow: 'fr', name: "नाइजर", d0: 1897, d1: 1912, seed: [2.1, 13.5], where: C("नाइजर") },
  { pow: 'fr', name: "चाड", d0: 1897, d1: 1912, seed: [15, 12.1], where: C("चाड") },
  { pow: 'fr', name: "उबांगी-शारी (मध्य अफ़्रीकी गणराज्य)", d0: 1889, d1: 1903, seed: [18.6, 4.4], where: C("मध्य अफ्रीकी गणराज्य") },
  { pow: 'fr', name: "फ़्रांसीसी कांगो और गैबॉन", d0: 1880, d1: 1890, seed: [9.45, 0.4], where: C("कांगो", "गैबॉन") },
  { pow: 'fr', name: "मेडागास्कर", d0: 1894, d1: 1897, seed: [46.3, -15.7], where: C("मेडागास्कर") },
  { pow: 'fr', name: "फ़्रांसीसी सोमालीलैंड (जिबूती)", d0: 1884, d1: 1888, seed: [43.1, 11.6], where: C("जिबूती") },
  { pow: 'ot', who: "बेल्जियम", name: "कांगो मुक्त राज्य (लियोपोल्ड द्वितीय का), 1908 से बेल्जियम कांगो", d0: 1879, d1: 1895, seed: [13.05, -5.85], where: C("लोकतांत्रिक गणराज्य कांगो") },
  { pow: 'ot', who: 'Germany', name: "टोगोलैंड", d0: 1884, d1: 1899, seed: [1.2, 6.1], where: C("टोगो") },
  { pow: 'ot', who: 'Germany', name: "कामेरुन", d0: 1884, d1: 1907, seed: [9.7, 4.05], where: C("कैमरून") },
  { pow: 'ot', who: 'Germany', name: "जर्मन दक्षिण-पश्चिम अफ्रीका", d0: 1884, d1: 1894, seed: [15.15, -26.65], where: C("नामीबिया") },
  { pow: 'ot', who: 'Germany', name: "जर्मन पूर्वी अफ्रीका", d0: 1885, d1: 1898, seed: [39.3, -6.8], where: C("तंज़ानिया", "रवांडा", "बुरुंडी") },
  { pow: 'ot', who: "पुर्तगाल", name: "अंगोला (तट)", d0: 1575, d1: 1850, seed: [13.2, -8.8], where: t => t.country === 'Angola' && t.lon < 14.6 },
  { pow: 'ot', who: "पुर्तगाल", name: "अंगोला (भीतरी भाग)", d0: 1880, d1: 1915, seed: [15, -11], where: C('Angola') },
  { pow: 'ot', who: "पुर्तगाल", name: "मोज़ाम्बिक", d0: 1880, d1: 1902, seed: [34.8, -19.8], where: C("मोज़ाम्बिक") },
  { pow: 'ot', who: "पुर्तगाल", name: "पुर्तगाली गिनी", d0: 1879, d1: 1915, seed: [-15.6, 11.85], where: C('Guinea-Bissau') },
  { pow: 'ot', who: 'Italy', name: "इरीट्रिया", d0: 1882, d1: 1890, seed: [42.7, 13], where: C("इरीट्रिया") },
  { pow: 'ot', who: 'Italy', name: "इतालवी सोमालीलैंड", d0: 1889, d1: 1905, seed: [45.3, 2.05], where: C("सोमालिया") },
  { pow: 'ot', who: 'Italy', name: "लीबिया (उस्मानियों से छीना)", d0: 1911, d1: 1912.5, seed: [13.2, 32.9], where: C("लीबिया") },
  { pow: 'ot', who: "स्पेन", name: "स्पेनी सहारा", d0: 1884, d1: 1912, seed: [-15.9, 23.7], where: C("प. सहारा") },
  { pow: 'ot', who: "स्पेन", name: "उत्तरी मोरक्को", d0: 1912, d1: 1913, seed: [-5.3, 35.6], where: t => t.country === 'Morocco' && t.lat >= 34.8 },
  { pow: 'ot', who: "स्पेन", name: "स्पेनी गिनी", d0: 1858, d1: 1900, seed: [8.8, 3.75], where: C("भूमध्यरेखीय गिनी") },
];
export const INDEPENDENT = ["इथियोपिया", "लाइबेरिया"];   // the two African states still independent in 1914
export const AFR_EVENTS = [
  { y: 1869, text: "स्वेज़ नहर खुलती है" },
  { y: 1879, text: "स्टैनली लियोपोल्ड द्वितीय के लिए कांगो पर दावा जमाता है" },
  { y: 1882, text: "ब्रिटेन मिस्र पर क़ब्ज़ा करता है" },
  { y: 1884, text: "बर्लिन सम्मेलन, 1884–1885" },
  { y: 1896, text: "इथियोपिया अदवा में इटली को हराता है" },
  { y: 1898, text: "ओमदुरमान; फ़शोदा संकट" },
  { y: 1899, text: "दक्षिण अफ़्रीकी (बोअर) युद्ध, 1899–1902" },
  { y: 1908, text: "बेल्जियम लियोपोल्ड द्वितीय से कांगो ले लेता है" },
  { y: 1912, text: "मोरक्को बँटता है; इटली लीबिया ले लेता है" },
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
  { pow: 'br', where: any(C("कनाडा", "ऑस्ट्रेलिया", "न्यूज़ीलैंड", "भारत", "पाकिस्तान", "बांग्लादेश", "म्यांमार", "श्रीलंका", "मलेशिया", "दक्षिण अफ्रीका", "लेसोथो", 'eSwatini', "बोत्सवाना", "ज़िम्बाब्वे",
    "ज़ाम्बिया", "मलावी", "केन्या", "युगांडा", "सूडान", "दक्षिण सूडान", "मिस्र", 'Nigeria', "घाना", "सिएरा लियोन", "गाम्बिया", "सोमालीलैंड", "गुयाना"), t => t.country === 'Papua New Guinea' && t.lat < -7) },
  { pow: 'fr', where: any(C("अल्जीरिया", "ट्यूनीशिया", "मॉरीतानिया", "सेनेगल", "माली", "गिनी", "कोत द'इवोआर", "बुर्किना फ़ासो", "बेनिन", "नाइजर", "चाड", "मध्य अफ्रीकी गणराज्य", "कांगो", "गैबॉन",
    "मेडागास्कर", "जिबूती", "वियतनाम", "लाओस", "कंबोडिया", "न्यू कैलेडोनिया"), t => t.country === 'Morocco' && t.lat < 34.8, t => t.country === 'France' && t.lon < -40) },
  { pow: 'ot', where: any(C("लोकतांत्रिक गणराज्य कांगो", "टोगो", "कैमरून", "नामीबिया", "तंज़ानिया", "रवांडा", "बुरुंडी", 'Angola', "मोज़ाम्बिक", 'Guinea-Bissau', 'Timor-Leste', "इरीट्रिया", "सोमालिया",
    "लीबिया", "प. सहारा", "भूमध्यरेखीय गिनी", "इंडोनेशिया", "सूरीनाम"), t => t.country === 'Papua New Guinea' && t.lat >= -7, t => t.country === 'Morocco' && t.lat >= 34.8) },
];
export const EMP = { run: 30, from: 1855, to: 1914 };
export const empYear = c => yearOf(c, EMP.run, EMP.from, EMP.to);
// kind: the answers to empire (resist), and the crises between the powers it caused (crisis)
export const ANSWERS = [
  { key: 'sepoy', name: "सिपाही विद्रोह", y: 1857, lon: 77.7, lat: 29, kind: 'resist', text: "कंपनी के भारतीय सिपाही विद्रोह करते हैं; ताज भारत को अपने अधीन लेता है (1858)" },
  { key: 'meiji', name: "मीजी पुनर्स्थापना", y: 1868, lon: 139.7, lat: 35.7, kind: 'resist', text: "जापान स्वतंत्र रहने के लिए आधुनिक बनता है, और स्वयं साम्राज्य बन जाता है" },
  { key: 'zulu', name: "ज़ुलू प्रतिरोध", y: 1879, lon: 30.65, lat: -28.36, kind: 'resist', text: "ज़ुलू इसंदलवाना में एक ब्रिटिश टुकड़ी नष्ट करते हैं (22 जनवरी)" },
  { key: 'congress', name: "भारतीय राष्ट्रीय कांग्रेस", y: 1885, lon: 72.88, lat: 19.08, kind: 'resist', text: "पश्चिमी शिक्षा प्राप्त भारतीय शासन में आवाज़ के लिए संगठित होते हैं" },
  { key: 'adwa', name: "अदवा", y: 1896, lon: 38.9, lat: 14.17, kind: 'resist', text: "इथियोपिया इटली को हराता है और स्वतंत्र रहता है" },
  { key: 'fashoda', name: "फ़शोदा", y: 1898, lon: 32.1, lat: 9.9, kind: 'crisis', text: "ब्रिटिश और फ़्रांसीसी सेनाएँ नील पर मिलती हैं; फ़्रांस पीछे हटता है" },
  { key: 'boxer', name: "बॉक्सर विद्रोह", y: 1900, lon: 116.4, lat: 39.9, kind: 'resist', text: "बॉक्सर बीजिंग के दूतावासों की घेराबंदी करते हैं; आठ शक्तियाँ उन्हें कुचल देती हैं" },
  { key: 'tangier', name: "तांजियर ", y: 1905, lon: -5.8, lat: 35.77, kind: 'crisis', text: "विल्हेल्म द्वितीय मोरक्को की स्वतंत्रता का समर्थन करता है; ब्रिटेन फ़्रांस का" },
  { key: 'agadir', name: "अगादिर", y: 1911, lon: -9.6, lat: 30.4, kind: 'crisis', text: "एक जर्मन तोपनाव; फ़्रांस मोरक्को रखता है, जर्मनी को कांगो का एक भाग मिलता है" },
];
export const answerNow = y => last(ANSWERS, y);
export const DEBATE = { panGerman: 1891, hobson: 1902, lenin: 1917, congoReform: 1904, boer: [1899, 1902] };

// ---------- 7.8 four easels: Romanticism, Realism, Impressionism, Cubism ----------
export const ART = { run: 30 };
export const EASELS = [
  { key: 'romantic', name: "रोमांटिकवाद", when: "लगभग 1800–1850", work: "फ़्रीड्रिक, Wanderer above the Sea of Fog (लगभग 1818)" },
  { key: 'realist', name: "यथार्थवाद", when: "लगभग 1840–1880", work: "मिले, The Gleaners (1857)" },
  { key: 'impression', name: "प्रभाववाद", when: "1874 से", work: "मोने, Impression, Sunrise (1872)" },
  { key: 'cubist', name: "घनवाद", when: "1907 से", work: "पिकासो और ब्राक, 1907–1908 से" },
];
export const easelU = (c, i) => { const u = frac(c / ART.run); return smooth(0.04 + 0.2 * i, 0.2 + 0.2 * i, u) * (1 - smooth(0.93, 0.99, u)); };
export const easelNow = c => { const u = frac(c / ART.run); let k = 0; EASELS.forEach((e, i) => { if (u >= 0.04 + 0.2 * i) k = i; }); return EASELS[k]; };
export const ARTS = { goya: 1814, wanderer: 1818, frankenstein: 1818, hayWain: 1821, ninth: 1824, liberty: 1830, hugo: 1862, stoneBreakers: 1849, gleaners: 1857, hardTimes: 1854, crime: 1866, war: 1869, germinal: 1885,
  refuses: 1863, sunrise: 1872, firstShow: 1874, starry: 1889, fauves: 1905, demoiselles: 1907, rite: 1913, lyrical: 1798 };

// ---------- 7.9 causation: the century on one line, causes joined to their effects ----------
// [year, short name, row (0 nations and unification, 1 alliances and empire, 2 ideas and arts), the name of its cause or null]
const EV = [
  [1815, "वियना कांग्रेस", 0, null],
  [1830, "1830 की क्रांतियाँ", 0, "वियना कांग्रेस"],
  [1848, "1848 की क्रांतियाँ", 0, "वियना कांग्रेस"],
  [1854, "क्रीमिया युद्ध", 0, "वियना कांग्रेस"],
  [1857, "सिपाही विद्रोह", 1, null],
  [1859, "ऑरिजिन ऑफ़ स्पीशीज़", 2, null],
  [1861, "इटली का राज्य", 0, "क्रीमिया युद्ध"],
  [1864, "“योग्यतम की उत्तरजीविता”", 2, "ऑरिजिन ऑफ़ स्पीशीज़"],
  [1871, "जर्मन साम्राज्य", 0, "क्रीमिया युद्ध"],
  [1874, "प्रभाववादी", 2, null],
  [1879, "द्वि-संधि (ड्यूअल अलायंस)", 1, "जर्मन साम्राज्य"],
  [1884, "बर्लिन सम्मेलन", 1, "जर्मन साम्राज्य"],
  [1890, "बिस्मार्क की बर्खास्तगी", 1, null],
  [1894, "फ़्रांस-रूस संधि", 1, "बिस्मार्क की बर्खास्तगी"],
  [1898, "फ़शोदा", 1, "बर्लिन सम्मेलन"],
  [1900, "फ़्रायड, प्लांक", 2, null],
  [1904, "सौहार्दपूर्ण समझौता (आंतां कोर्द्याल)", 1, "फ़शोदा"],
  [1905, "टैंजियर संकट", 1, "सौहार्दपूर्ण समझौता (आंतां कोर्द्याल)"],
  [1908, "बोस्निया का विलय", 0, null],
  [1912, "बाल्कन युद्ध", 0, "बोस्निया का विलय"],
  [1914, "साराजेवो", 0, "बाल्कन युद्ध"],
];
export const EVENTS = EV.map(([y, name, row, cause]) => ({ y, name, row, cause: cause ? EV.findIndex(e => e[1] === cause) : -1 }));
export const CAUSE = { run: 30, from: 1812, to: 1916 };
export const causeYear = c => yearOf(c, CAUSE.run, CAUSE.from, CAUSE.to);
