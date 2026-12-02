// Networks of exchange, c. 1200–1450: every date, number, name and route the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run (30 s each). Places are [lon, lat];
// routes are drawn through the towns named, a schematic of the main ways, not a survey. Sources are noted line by line
// (Britannica unless named); where historians disagree (tolls, populations, dates of founding) the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const lerpYear = (c, run, y0, y1, a, b) => y0 + (y1 - y0) * arc(frac(c / run), a, b);
// great-circle distance, km, along a polyline of [lon, lat]
const R_EARTH = 6371;
const hav = ([a, b], [c, d]) => { const r = Math.PI / 180, x = Math.sin((d - b) * r / 2) ** 2 + Math.cos(b * r) * Math.cos(d * r) * Math.sin((c - a) * r / 2) ** 2; return 2 * R_EARTH * Math.asin(Math.sqrt(x)); };
export const pathKm = pts => pts.slice(1).reduce((s, p, i) => s + hav(pts[i], p), 0);

export const PERIOD = { from: 1200, to: 1450 };
export const RUN = 30;

// ---------- places: [lon, lat] ----------
export const PL = {
  changan: [108.9, 34.3], lanzhou: [103.8, 36.1], dunhuang: [94.7, 40.1], turfan: [89.2, 42.9], kucha: [82.96, 41.7], kashgar: [76.0, 39.5],
  samarkand: [67.0, 39.65], bukhara: [64.4, 39.8], merv: [62.2, 37.6], nishapur: [58.8, 36.2], rayy: [51.4, 35.6], tabriz: [46.3, 38.1],
  trebizond: [39.7, 41.0], constantinople: [28.98, 41.0], venice: [12.3, 45.4], caffa: [35.4, 45.0], tana: [39.4, 47.1], sarai: [47.5, 47.4],
  otrar: [68.3, 42.85], baghdad: [44.4, 33.3], aleppo: [37.2, 36.2], hangzhou: [120.15, 30.25], kaifeng: [114.3, 34.8], khanbaliq: [116.4, 39.9],
  karakorum: [102.8, 47.2], quanzhou: [118.6, 24.9], malacca: [102.25, 2.2], calicut: [75.78, 11.25], cambay: [72.6, 22.3], hormuz: [56.3, 27.1],
  aden: [45.0, 12.8], mogadishu: [45.34, 2.04], malindi: [40.1, -3.2], mombasa: [39.67, -4.05], kilwa: [39.5, -8.96], sofala: [34.8, -20.2],
  zimbabwe: [30.93, -20.27], cairo: [31.24, 30.04], alexandria: [29.9, 31.2], mecca: [39.83, 21.42], damascus: [36.3, 33.5],
  timbuktu: [-3.0, 16.77], gao: [0.05, 16.27], djenne: [-4.55, 13.9], niani: [-8.4, 11.4], walata: [-7.0, 17.3], taghaza: [-4.98, 23.6],
  sijilmasa: [-4.27, 31.28], fez: [-5.0, 34.03], tunis: [10.18, 36.8], tripoli: [13.18, 32.9], ghadames: [9.5, 30.13], tadmekka: [1.6, 18.6],
  tuat: [-0.28, 27.87], bilma: [12.9, 18.7], murzuk: [13.9, 25.9], kanem: [14.5, 13.5], tangier: [-5.8, 35.77], delhi: [77.2, 28.6],
  nanjing: [118.8, 32.06], bambuk: [-11.3, 13.6], bure: [-9.2, 11.6], lynn: [0.4, 52.75], jerusalem: [35.23, 31.78], rome: [12.5, 41.9],
};
const R = (...k) => k.map(x => Array.isArray(x) ? x : PL[x]);

// ---------- the three networks (cover; 2.1, 2.3, 2.4, 2.7) ----------
// net: silk (the Silk Roads), ocean (the Indian Ocean), sahara (the trans-Saharan routes)
export const NETS = {
  silk: { name: "रेशम मार्ग ", routes: [
    R('changan', 'lanzhou', 'dunhuang', 'turfan', 'kucha', 'kashgar', 'samarkand', 'bukhara', 'merv', 'nishapur', 'rayy', 'tabriz', 'trebizond', [33, 41.9], 'constantinople'),
    R('otrar', [60, 45.5], 'sarai', 'tana', 'caffa'),
    R('rayy', [48.5, 34.8], 'baghdad', 'aleppo'),
    R('constantinople', [26.2, 40.1], [24.3, 37.9], [21.6, 36.6], [19.5, 39.7], [17.2, 42.2], 'venice'),
  ] },
  ocean: { name: "हिंद महासागर ", routes: [
    R('kilwa', 'mombasa', 'malindi', 'mogadishu', [51.2, 11.9], 'aden'),
    R('aden', [52, 14.6], [58.6, 20.6], [59, 23.6], 'hormuz'),
    R('aden', [55, 12.5], [65, 12.3], 'calicut'),
    R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca'),
    R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou'),
    R('aden', [43.3, 12.8], [40, 17], [37.3, 22.5], [34.5, 26.4], [32.6, 29.9]),
  ] },
  sahara: { name: "सहारा-पार के मार्ग ", routes: [
    R('timbuktu', [-3.53, 18.9], 'taghaza', 'sijilmasa', 'fez'),
    R('gao', 'tadmekka', 'ghadames', 'tunis'),
    R('kanem', 'bilma', 'murzuk', 'tripoli'),
  ] },
};
export const SILK_KM = Math.round(pathKm(NETS.silk.routes[0]) / 100) * 100;   // Chang'an to Constantinople, along the drawn route
// the movers: on each network, caravans or ships per route, out and back, a trip per half run
export const MOVE = { trip: RUN / 2, camels: 3 };
export const tripU = (c, k) => frac(c / MOVE.trip + k);

// trading cities on the Silk Roads (2.1): the pins, and what each was
export const CITIES = [
  { key: 'changan', name: "छांगआन ", what: "स्थल-मार्गों का पूर्वी छोर " },
  { key: 'kaifeng', name: "खाईफ़ेंग ", what: "उत्तरी सोंग की राजधानी, 1127 तक " },
  { key: 'hangzhou', name: "हांगझोउ ", what: "दक्षिणी सोंग की राजधानी, 1138–1276 " },
  { key: 'dunhuang', name: "तुनहुआंग ", what: "ताकलामाकान के किनारे की मरूद्यान-बस्ती; बौद्ध गुफाएँ " },
  { key: 'kashgar', name: "काशगर ", what: "मरूद्यान जहाँ ताकलामाकान के चारों ओर के मार्ग मिलते हैं " },
  { key: 'samarkand', name: "समरकंद", what: "सोग्दियाई व्यापारिक नगर; काग़ज़ निर्माण; 1370 से तैमूर की राजधानी " },
  { key: 'bukhara', name: "बुख़ारा ", what: "ट्रांसऑक्सियाना में इस्लामी शिक्षा और व्यापार " },
  { key: 'tabriz', name: "तबरेज़", what: "इल-ख़ानत की राजधानी और बाज़ार, 1200 के दशक के अंत में " },
  { key: 'baghdad', name: "बग़दाद ", what: "अब्बासी राजधानी, 1258 में लूटी गई " },
  { key: 'constantinople', name: "कुस्तुंतुनिया", what: "बॉस्फ़ोरस पर बाइज़ेंटाइन राजधानी " },
  { key: 'caffa', name: "काफ़ा ", what: "क्रीमिया में जेनोआ का बंदरगाह " },
  { key: 'venice', name: "वेनिस ", what: "इतालवी व्यापारी गणराज्य " },
];
// a caravanserai a day's travel apart (about 30–40 km): the figure stands one at each of these fractions of the main route
export const SERAI = { every: [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9], km: '30–40' };
// goods each way on the Silk Roads (westbound: red loads; eastbound: blue)
export const SILK_GOODS = { west: ['silk', 'porcelain', 'paper', 'tea'], east: ['horses', 'silver', 'glass', "ऊनी और सूती कपड़ा "] };
// commercial practices (2.1): China's paper money and credit; Muslim and Italian banking (Britannica)
export const MONEY = { flying: "800 के दशक ", jiaozi: 1024, yuanChao: 1260, medici: 1397, camelKg: '150–250' };

// ---------- 2.2 the Mongol Empire, conquered region by region (approximate; a schematic of control, not a survey) ----------
// kh: the khanate it fell to after the empire split (yuan, chagatai, ilkhanate, horde). Order matters: the first region
// that holds a tile claims it.
export const MON = { run: RUN, y0: 1200, y1: 1300, split: 1260, kublai: 1294 };
export const monYear = c => lerpYear(c, MON.run, MON.y0, MON.y1, 0.04, 0.8);
export const KHANATES = [
  { key: 'yuan', name: "युआन राजवंश ", capital: "खानबालिक (बीजिंग) ", ruled: "चीन, मंगोलिया, कोरिया (आश्रित), तिब्बत ", end: "1368 (मिंग ने चीन से खदेड़ा) " },
  { key: 'chagatai', name: "चग़ताई ख़ानत ", capital: "अलमालिक ", ruled: "मध्य एशिया ", end: "1340 के दशक में बँटी; इसका पूर्वी भाग 1600 के दशक तक चला " },
  { key: 'ilkhanate', name: "इल-ख़ानत ", capital: "तबरेज़", ruled: "फ़ारस, इराक़, काकेशस, पूर्वी अनातोलिया ", end: "1335 के बाद बिखर गई " },
  { key: 'horde', name: "गोल्डन होर्ड ", capital: "सराय ", ruled: "पश्चिमी स्टेपी; रूस की रियासतें इसे नज़राना देती थीं ", end: '1502' },
];
const C = (t, ...n) => n.includes(t.country);
export const MONGOL = [
  { name: "मंगोलों की मातृभूमि ", kh: 'yuan', d0: 1204, d1: 1206, seed: PL.karakorum, where: t => C(t, "मंगोलिया") || (C(t, 'Russia') && t.lat < 53 && t.lon > 88 && t.lon < 120) },
  { name: "शी शिया का तांगुत राज्य ", kh: 'yuan', d0: 1209, d1: 1227, seed: [106.3, 38.5], where: t => C(t, 'China') && t.lon >= 96 && t.lon < 110 && t.lat >= 34 },
  { name: "उत्तरी चीन का जिन ", kh: 'yuan', d0: 1211, d1: 1234, seed: PL.khanbaliq, where: t => C(t, 'China') && t.lon >= 110 && t.lat >= 33 },
  { name: "क़रा ख़ितई ", kh: 'chagatai', d0: 1218, d1: 1219, seed: [75.2, 42.75], where: t => (C(t, 'China') && t.lon < 96 && t.lat >= 35) || C(t, "किर्गिज़स्तान") || (C(t, "कज़ाख़स्तान") && t.lat < 46 && t.lon > 68) },
  { name: "ख़्वारज़्म: ट्रांसऑक्सियाना ", kh: 'chagatai', d0: 1219, d1: 1221, seed: PL.otrar, where: t => C(t, "उज़्बेकिस्तान", "ताजिकिस्तान") || (C(t, "कज़ाख़स्तान") && t.lat < 46) },
  { name: "ख़्वारज़्म: ख़ुरासान ", kh: 'ilkhanate', d0: 1220, d1: 1222, seed: PL.merv, where: t => C(t, "तुर्कमेनिस्तान", "अफ़ग़ानिस्तान") || (C(t, 'Iran') && t.lon >= 54) },
  { name: "फ़ारस और काकेशस ", kh: 'ilkhanate', d0: 1231, d1: 1240, seed: PL.tabriz, where: t => C(t, 'Iran', "अज़रबैजान", "आर्मीनिया", "जॉर्जिया") },
  { name: "कोरिया (आश्रित) ", kh: 'yuan', d0: 1231, d1: 1259, seed: [126.55, 37.97], where: t => C(t, "उत्तर कोरिया", "दक्षिण कोरिया") },
  { name: "पश्चिमी स्टेपी और रूस की रियासतें ", kh: 'horde', d0: 1236, d1: 1241, seed: [49.1, 54.98], where: t => C(t, "यूक्रेन", "कज़ाख़स्तान") || (C(t, 'Russia') && t.lat < 58 && t.lon > 30 && t.lon < 88) },
  { name: "अनातोलिया (रूम के सलजूक़, आश्रित) ", kh: 'ilkhanate', d0: 1243, d1: 1244, seed: [39.5, 40.2], where: t => C(t, "तुर्की") && t.lon >= 31 },
  { name: "तिब्बत", kh: 'yuan', d0: 1247, d1: 1252, seed: [91.1, 29.65], where: t => C(t, 'China') && t.lon < 100 && t.lat < 35 && t.lat > 27.5 },
  { name: "दाली (युन्नान) ", kh: 'yuan', d0: 1253, d1: 1254, seed: [100.2, 25.6], where: t => C(t, 'China') && t.lon < 106 && t.lat < 29 },
  { name: "इराक़ और बग़दाद ", kh: 'ilkhanate', d0: 1258, d1: 1259, seed: PL.baghdad, where: t => C(t, "इराक़") },
  { name: "दक्षिणी सोंग ", kh: 'yuan', d0: 1268, d1: 1279, seed: [112.1, 32.0], where: t => C(t, 'China') && t.lon >= 100 && t.lat < 34 },
];
export const monNow = y => { let r = null; for (const m of MONGOL) if (m.d0 <= y + 1e-6) r = m; return r; };
// states that held the Mongols off (blue), each from the year it did
export const RESIST = [
  { key: 'mamluk', name: "मामलूक मिस्र और सीरिया ", y: 1260, what: "1260 में ऐन जालूत में जीते ", where: t => C(t, "मिस्र", "इज़राइल", "फ़िलिस्तीन", "लेबनान", "जॉर्डन", "सीरिया") },
  { key: 'delhi', name: "दिल्ली सल्तनत ", y: 1206, what: "1290 के दशक–1300 के दशक में मंगोल आक्रमणों को लौटा दिया ", where: t => (C(t, 'India') && t.lat > 21.5) || C(t, "पाकिस्तान") },
  { key: 'japan', name: "जापान", y: 1274, what: "आक्रमण विफल रहे, 1274 और 1281 ", where: t => C(t, "जापान") },
  { key: 'viet', name: "दाई वियत ", y: 1258, what: "आक्रमणों को खदेड़ा, 1258, 1285 और 1288 ", where: t => C(t, "वियतनाम") && t.lat > 16 },
];
// the places that rise as the year reaches them (pal: red the Mongols' doing; blue a defeat of them)
export const MPLACES = [
  { key: 'karakorum', name: "क़राक़ोरम ", y: 1220, lon: 102.8, lat: 47.2, pal: 'red', text: "मंगोल राजधानी, लगभग 1220 में स्थापित " },
  { key: 'zhongdu', name: "चोंगदू ", y: 1215, lon: 116.4, lat: 39.9, pal: 'red', text: "जिन राजधानी (बीजिंग) का पतन, 1215 " },
  { key: 'samarkand', name: "समरकंद", y: 1220, lon: 67.0, lat: 39.65, pal: 'red', text: "बुख़ारा और समरक़ंद पर अधिकार, 1220 " },
  { key: 'kyiv', name: "कीव ", y: 1240, lon: 30.5, lat: 50.45, pal: 'red', text: "दिसंबर 1240 में लूटा गया " },
  { key: 'baghdad', name: "बग़दाद ", y: 1258, lon: 44.4, lat: 33.3, pal: 'red', text: "फ़रवरी 1258 में हुलेगू द्वारा लूटा गया; अब्बासी ख़िलाफ़त का अंत " },
  { key: 'ain-jalut', name: "ऐन जालूत ", y: 1260, lon: 35.35, lat: 32.55, pal: 'blue', text: "सितंबर 1260 में मामलूकों ने मंगोलों को हराया " },
  { key: 'hakata-bay', name: "हाकाता खाड़ी ", y: 1274, lon: 130.4, lat: 33.6, pal: 'blue', text: "जापान पर आक्रमण विफल, 1274 और 1281 " },
  { key: 'hangzhou', name: "हांगझोउ ", y: 1276, lon: 120.15, lat: 30.25, pal: 'red', text: "सोंग राजधानी का आत्मसमर्पण, 1276 " },
];
export const MON_FACTS = { area: "23–24 मिलियन वर्ग किमी ", chinggis: 1206, died: 1227, legnica: 1241, yuan: 1271, song: 1279, maragha: 1259, ghazan: 1295, ming: 1368, paper: 1260 };

// ---------- 2.3 the Indian Ocean: a year of monsoons; ships out and back with them; Zheng He ----------
// The southwest monsoon blows from about June to September, the northeast from about December to March (NOAA, IMD).
// Month m runs 0–12 over the run; wind(m) > 0 blows from the southwest (toward India and China), < 0 from the northeast.
export const IND = { run: RUN };
export const month = c => 12 * frac(c / IND.run);
export const wind = c => Math.sin(TAU * (month(c) - 4) / 12);                   // +1 in July, −1 in January
export const sailU = c => (1 - Math.cos(TAU * (month(c) - 4) / 12)) / 2;       // 0 at the south-west end in April, 1 at the north-east end in October
export const MONTHS = ["जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];
export const windText = c => { const w = wind(c); return Math.abs(w) < 0.35 ? "हवाएँ पलटती हैं " : w > 0 ? "दक्षिण-पश्चिमी मानसून: जहाज़ भारत और चीन की ओर चलते हैं " : "उत्तर-पूर्वी मानसून: जहाज़ अरब और अफ़्रीका की ओर चलते हैं "; };
// the ships' routes, each from its south-west end to its north-east end; kind: dhow (one mast) or junk (three)
export const LANES = [
  { key: 'swahili', kind: 'dhow', from: "किलवा ", to: "कालीकट ", pts: R('kilwa', 'mombasa', 'malindi', [48, 2], [60, 7.5], 'calicut') },
  { key: 'arabia', kind: 'dhow', from: "अदन ", to: "खंभात ", pts: R('aden', [52, 14.6], [62, 18.5], [70.8, 21.2], 'cambay') },
  { key: 'bengal', kind: 'dhow', from: "कालीकट ", to: "मलक्का ", pts: R('calicut', [77, 7.2], [80.5, 5.4], [92, 6.2], [98.5, 5.3], 'malacca') },
  { key: 'china', kind: 'junk', from: "मलक्का ", to: "छ्वानझोउ ", pts: R('malacca', [105, 3], [108.6, 9.5], [110.4, 16], [114, 21.3], 'quanzhou') },
];
export const PORTS = [
  { key: 'kilwa', name: "किलवा ", what: "स्वाहिली नगर-राज्य; ग्रेट ज़िम्बाब्वे का सोना इसी से होकर गुज़रता था " },
  { key: 'mombasa', name: "मोम्बासा ", what: "स्वाहिली बंदरगाह " }, { key: 'mogadishu', name: "मोगादिशु ", what: "सोमाली बंदरगाह और सल्तनत " },
  { key: 'aden', name: "अदन ", what: "लाल सागर और मिस्र का प्रवेश-द्वार " }, { key: 'hormuz', name: "होर्मुज़ ", what: "फ़ारस की खाड़ी के मुहाने पर द्वीपीय बंदरगाह " },
  { key: 'cambay', name: "खंभात ", what: "सूती वस्त्रों के लिए गुजरात का बंदरगाह " }, { key: 'calicut', name: "कालीकट ", what: "मालाबार तट का काली मिर्च का बंदरगाह " },
  { key: 'malacca', name: "मलक्का ", what: "जलडमरूमध्य पर सल्तनत, लगभग 1400 में स्थापित " }, { key: 'quanzhou', name: "छ्वानझोउ ", what: "चीन का महान बंदरगाह; मुस्लिम और हिंदू व्यापारी वहाँ रहते थे " },
];
// Zheng He's seven voyages, 1405–1433 (Britannica; Mingshi for the first fleet: 62 large ships, about 27,800 men; other
// accounts give over 300 ships in all). The figure draws the route of the later voyages, and the branch to East Africa (1417–1419).
export const ZHENG = { y0: 1405, y1: 1433, voyages: 7, ships: 62, men: 27800,
  main: R('nanjing', [122, 30.5], [120.5, 26], [116, 22], [109.6, 13.8], [106.5, 5], 'malacca', [97.5, 5.8], [88, 6], [80.3, 5.7], [77, 7.2], 'calicut', [66, 18], [60, 23], 'hormuz'),
  africa: R('calicut', [62, 8], [52, 3.8], 'mogadishu', 'malindi') };
export const ZH = { start: 0.06, main: 0.5, africa: 0.18, wipe: [0.9, 0.98] };
export const zhMain = c => smooth(ZH.start, ZH.start + ZH.main, frac(c / IND.run));
export const zhAfrica = c => smooth(ZH.start + ZH.main, ZH.start + ZH.main + ZH.africa, frac(c / IND.run));
export const zhWipe = c => smooth(...ZH.wipe, frac(c / IND.run));
// the states that grew with the trade (dark): Swahili coast, Gujarat, Malacca
export const SWAHILI_COAST = R('mogadishu', 'malindi', 'mombasa', [39.2, -6.16], 'kilwa', 'sofala');
export const STATES = { gujarat: 1407, malacca: 1400, zimbabwe: '1200–1450', zimPop: "10,000 या अधिक " };

// ---------- 2.4 the trans-Saharan trade: Mali growing, caravans each way, Mansa Musa's hajj ----------
// the year runs to the hajj (1324), holds there while the hajj draws, then runs on to Ibn Battuta's visit and 1360
export const SAH = { run: RUN, y0: 1220, hajj: 1324, y1: 1360 };
export const sahYear = c => { const u = frac(c / SAH.run);
  return SAH.y0 + ((SAH.hajj - SAH.y0) * smooth(0.04, 0.4, u) + smooth(0.4, 0.72, u) + (SAH.y1 - SAH.hajj - 1) * smooth(0.72, 0.85, u)) * (1 - smooth(0.9, 1, u)); };
// Mali at its height, about 1350 (approximate), spreading from Niani after Sundiata's victory at Kirina (c. 1235)
export const MALI = { kirina: 1235, peak: 1340, seed: PL.niani,
  poly: [[-17.3, 14.8], [-16.6, 12.3], [-13.5, 11.2], [-11, 9.3], [-8, 8.8], [-5.5, 10], [-3.5, 11], [-1, 12.6], [1.2, 13.6], [2.6, 15.5], [1.8, 17.4], [-1, 18.2], [-4, 19.2], [-7, 18.4], [-10, 17.6], [-13.5, 17], [-16.4, 16.5]] };
export const MUSA = { reign: "लगभग 1312–1337 ", hajj: 1324, back: 1325, mosque: 1327, route: R('niani', 'walata', 'tuat', [12, 28.3], [22, 29.6], 'cairo', [33.6, 28.4], [36.6, 25.3], 'mecca') };
export const MUSA_T = { start: 0.42, grow: 0.28, wipe: [0.9, 0.97] };   // the hajj draws while the year holds at 1324–1325
export const musaU = c => smooth(MUSA_T.start, MUSA_T.start + MUSA_T.grow, frac(c / SAH.run));
export const musaWipe = c => smooth(...MUSA_T.wipe, frac(c / SAH.run));
export const TRADE = { north: ['gold', 'ivory', "दास बनाए गए लोग ", "कोला नट "], south: ['salt', 'copper', 'horses', 'cloth', 'books'] };
export const STOWNS = [
  { key: 'timbuktu', name: "टिम्बकटू ", what: "नाइजर का बंदरगाह और इस्लामी शिक्षा का केंद्र " }, { key: 'gao', name: "गाओ ", what: "नाइजर का नगर, लगभग 1325 से माली के अधीन " },
  { key: 'djenne', name: "जेने ", what: "नाइजर के भीतरी डेल्टा का बाज़ार " }, { key: 'niani', name: "नियानी ", what: "माना जाता है कि माली की राजधानी (स्थान विवादित) " },
  { key: 'walata', name: "वालाता ", what: "रेगिस्तान के किनारे का अंतिम पड़ाव " }, { key: 'sijilmasa', name: "सिजिलमासा ", what: "उत्तरी अंतिम पड़ाव, मोरक्को " },
  { key: 'fez', name: "फ़ेज़ ", what: "मरीनी राजधानी " }, { key: 'tunis', name: "तूनिस", what: "हफ़्सी राजधानी " }, { key: 'tripoli', name: "त्रिपोली", what: 'port' },
  { key: 'cairo', name: "काहिरा", what: "मामलूक राजधानी " }, { key: 'mecca', name: "मक्का ", what: "हज का गंतव्य " },
];
export const IBN_MALI = { y: 1352, back: 1353 };

// ---------- 2.5 travellers: Ibn Battuta, Marco Polo, Margery Kempe (Britannica; routes simplified) ----------
// each stop: [lon, lat, year, place]; the traveller rides his route in his own slot of the run
export const TRAV = [
  { key: 'ibn', who: "इब्न बतूता ", pal: 'red', years: '1325–1354', from: "तांजियर ", km: "लगभग 120,000 किमी (अनुमान भिन्न हैं) ", book: "रिहला, जो 1355 में इब्न जुज़य को लिखवाया गया ",
    stops: [[-5.8, 35.77, 1325, "तांजियर "], [10.18, 36.8, 1325, "तूनिस"], [31.24, 30.04, 1326, "काहिरा"], [36.3, 33.5, 1326, "दमिश्क "], [39.83, 21.42, 1326, "मक्का "],
      [44.4, 33.3, 1327, "बग़दाद "], [45.0, 12.8, 1330, "अदन "], [45.34, 2.04, 1331, "मोगादिशु "], [39.5, -8.96, 1331, "किलवा "], [56.3, 27.1, 1332, "होर्मुज़ "],
      [28.98, 41.0, 1332, "कुस्तुंतुनिया"], [47.5, 47.4, 1333, "सराय "], [67.0, 39.65, 1333, "समरकंद"], [77.2, 28.6, 1334, "दिल्ली"], [75.78, 11.25, 1342, "कालीकट "],
      [73.5, 4.2, 1343, "मालदीव "], [91.8, 22.3, 1345, "बंगाल"], [97.1, 5.2, 1345, "सुमात्रा "], [118.6, 24.9, 1345, "छ्वानझोउ "],
      [97.1, 5.2, 1347, "सुमात्रा "], [75.78, 11.25, 1347, "कालीकट "], [56.3, 27.1, 1347, "होर्मुज़ "], [36.3, 33.5, 1348, "दमिश्क "], [-5.0, 34.03, 1349, "फ़ेज़ "],
      [-4.98, 23.6, 1352, "तगाज़ा "], [-8.4, 11.4, 1352, "माली"], [-3.0, 16.77, 1353, "टिम्बकटू "], [-5.0, 34.03, 1354, "फ़ेज़ "]] },
  { key: 'polo', who: "मार्को पोलो ", pal: 'blue', years: '1271–1295', from: "वेनिस ", book: "उसका यात्रा-वृत्तांत, जो लगभग 1298 में जेनोआ की जेल में पीसा के रुस्तीचेलो को सुनाया गया ",
    stops: [[12.3, 45.4, 1271, "वेनिस "], [35.07, 32.93, 1271, "एकर "], [46.3, 38.1, 1272, "तबरेज़"], [56.3, 27.1, 1272, "होर्मुज़ "], [66.9, 36.76, 1273, "बल्ख़ "],
      [76.0, 39.5, 1274, "काशगर "], [94.7, 40.1, 1274, "तुनहुआंग "], [116.2, 42.36, 1275, "शांगदू "], [116.4, 39.9, 1276, "खानबालिक "], [118.6, 24.9, 1291, "छ्वानझोउ "],
      [109.2, 13.8, 1292, "चंपा "], [97.1, 5.2, 1292, "सुमात्रा "], [80.0, 7.0, 1293, "श्रीलंका"], [56.3, 27.1, 1293, "होर्मुज़ "], [46.3, 38.1, 1294, "तबरेज़"],
      [39.7, 41.0, 1295, "त्रेबिज़ोंद "], [28.98, 41.0, 1295, "कुस्तुंतुनिया"], [12.3, 45.4, 1295, "वेनिस "]] },
  { key: 'kempe', who: "मार्जरी केम्प ", pal: 'dark', years: '1413–1415', from: "किंग्स लिन ", book: "द बुक ऑफ़ मार्जरी केम्प, जो 1430 के दशक में लिखवाई गई ",
    stops: [[0.4, 52.75, 1413, "किंग्स लिन "], [9.17, 47.66, 1413, "कॉन्स्टैन्स "], [12.3, 45.4, 1414, "वेनिस "], [34.75, 32.05, 1414, "जाफ़ा "], [35.23, 31.78, 1414, "येरुशलम "],
      [12.3, 45.4, 1414, "वेनिस "], [12.6, 43.07, 1414, "असीसी "], [12.5, 41.9, 1414, "रोम"], [0.4, 52.75, 1415, "किंग्स लिन "]] },
];
TRAV.forEach(t => { t.pts = t.stops.map(s => [s[0], s[1]]); });
export const TRAV_T = { start: 0.03, step: 0.28, grow: 0.25, wipe: [0.9, 0.97] };
export const travU = (c, i) => { const s = TRAV_T.start + TRAV_T.step * i; return smooth(s, s + TRAV_T.grow, frac(c / RUN)); };
export const travWipe = c => smooth(...TRAV_T.wipe, frac(c / RUN));
// the stop a traveller has reached at u ∈ [0, 1] (stops evenly along the route's points)
export const stopAt = (t, u) => t.stops[Math.min(t.stops.length - 1, Math.floor(u * (t.stops.length - 1) + 1e-6))];
export const travNow = c => { const u = frac(c / RUN); let k = 0; TRAV.forEach((t, i) => { if (u >= TRAV_T.start + TRAV_T.step * i) k = i; }); return { t: TRAV[k], s: stopAt(TRAV[k], travU(c, k)) }; };

// ---------- 2.6 the Black Death, region by region, and crops on the move ----------
// Dates: Benedictow (2004) and Britannica; the origin near Lake Issyk-Kul, Kyrgyzstan, 1338–1339 (Spyrou et al., Nature, 2022).
// Whether the same plague struck China and India then is debated, so the figure leaves them out.
export const PLAGUE = { run: RUN, y0: 1336, y1: 1354, caffa: 1346, messina: 1347, europe: "एक-तिहाई से आधे के बीच (कुछ अनुमान 60% तक जाते हैं) ", egypt: "लगभग एक-तिहाई " };
export const plagueYear = c => lerpYear(c, PLAGUE.run, PLAGUE.y0, PLAGUE.y1, 0.04, 0.8);
export const SPREAD = [
  { name: "इस्सिक-कुल झील के पास ", d0: 1338, d1: 1340, seed: [75.5, 42.6], where: t => C(t, "किर्गिज़स्तान") || (C(t, "कज़ाख़स्तान") && t.lat < 46 && t.lon > 66) },
  { name: "निचला वोल्गा (गोल्डन होर्ड) ", d0: 1345, d1: 1346.5, seed: PL.sarai, where: t => C(t, "कज़ाख़स्तान") || (C(t, 'Russia') && t.lat < 52 && t.lon > 38 && t.lon < 60) },
  { name: "काफ़ा, क्रीमिया में ", d0: 1346, d1: 1346.6, seed: PL.caffa, where: t => C(t, "यूक्रेन") && t.lat < 46.4 },
  { name: "कुस्तुंतुनिया और बाल्कन ", d0: 1347, d1: 1348.5, seed: PL.constantinople, where: t => C(t, "तुर्की", "यूनान", "बुल्गारिया", "मैसेडोनिया", "अल्बानिया", "सर्बिया", "मोंटेनेग्रो", "कोसोवो", "बोस्निया और हर्ज़े.", "साइप्रस", "रोमानिया", "मोल्दोवा") },
  { name: "सिसिली और इटली ", d0: 1347.8, d1: 1348.7, seed: [15.55, 38.19], where: t => C(t, "इटली", "स्लोवेनिया", "क्रोएशिया") },
  { name: "मिस्र", d0: 1347.8, d1: 1349, seed: PL.alexandria, where: t => C(t, "मिस्र") || (C(t, "लीबिया") && t.lon > 20 && t.lat > 29) },
  { name: "फ़्रांस", d0: 1347.9, d1: 1349, seed: [5.37, 43.3], where: t => C(t, "फ़्रांस", "स्विट्ज़रलैंड", "बेल्जियम", "लक्ज़मबर्ग") },
  { name: "सीरिया, फ़िलिस्तीन और इराक़ ", d0: 1348, d1: 1349.5, seed: [34.45, 31.5], where: t => C(t, "इज़राइल", "फ़िलिस्तीन", "लेबनान", "सीरिया", "जॉर्डन", "इराक़") },
  { name: "स्पेन और पुर्तगाल ", d0: 1348, d1: 1349.3, seed: [2.65, 39.57], where: t => C(t, "स्पेन", "पुर्तगाल") },
  { name: "उत्तर अफ़्रीका", d0: 1348, d1: 1349.5, seed: PL.tunis, where: t => (C(t, "ट्यूनीशिया")) || (C(t, "अल्जीरिया") && t.lat > 33.5) || (C(t, "लीबिया") && t.lat > 30.5) || (C(t, "मोरक्को") && t.lat > 31) },
  { name: "इंग्लैंड और आयरलैंड ", d0: 1348.5, d1: 1350, seed: [-2.46, 50.6], where: t => C(t, 'United Kingdom', "आयरलैंड") },
  { name: "जर्मनी और मध्य यूरोप ", d0: 1348.5, d1: 1350.5, seed: [11, 47.5], where: t => C(t, "जर्मनी", "ऑस्ट्रिया", "चेकिया", "हंगरी", "स्लोवाकिया", "नीदरलैंड", "डेनमार्क") },
  { name: "मक्का ", d0: 1349, d1: 1349.5, seed: PL.mecca, where: t => C(t, "सऊदी अरब") && t.lon < 42 && t.lat > 19 },
  { name: "नॉर्वे और स्वीडन ", d0: 1349.3, d1: 1350.5, seed: [5.32, 60.39], where: t => C(t, "नॉर्वे", "स्वीडन") },
  { name: "पोलैंड, बाल्टिक और रूस की रियासतें ", d0: 1350.5, d1: 1353.5, seed: [28.3, 57.8], where: t => C(t, "पोलैंड", "लिथुआनिया", "लातविया", "एस्टोनिया", "बेलारूस", "फ़िनलैंड", "यूक्रेन") || (C(t, 'Russia') && t.lat >= 52 && t.lon < 45) },
];
export const spreadNow = y => { let r = null; for (const s of SPREAD) if (s.d0 <= y + 1e-6) r = s; return r; };
// crops that moved along the same routes (blue), drawn growing in turn over the run
export const CROPS = [
  { key: 'champa', name: "चंपा चावल ", what: "चंपा (वियतनाम) से सोंग चीन तक; सूखा सहने वाला, जल्दी पकने वाला, साल में दो फ़सलें ", y: 1012,
    pts: R([108.6, 13.8], [109.8, 16.5], [109.6, 19.6], [113, 21.8], [117, 23.6], [119.3, 26.1], [119.6, 29.5], [118.8, 32.06]) },
  { key: 'banana', name: "केले ", what: "दक्षिण-पूर्व एशिया से हिंद महासागर पार करके पूर्वी अफ़्रीका तक, फिर भीतर की ओर ", y: null,
    pts: R([104, -3], [92, -6], [75, -9], [58, -13.5], [47.8, -15.2], [41.5, -11], [39.3, -6.8], [34, -4], [30, -1.5]) },
  { key: 'citrus', name: 'citrus', what: "खट्टे संतरे, नींबू और लाइम, जिन्हें मुस्लिम किसान और व्यापारी पश्चिम में सिसिली और अल-अंदलुस तक ले गए ", y: null,
    pts: R([73, 22.5], [61, 25.5], [53, 31], [44.4, 33.3], [36.3, 33.5], [30.5, 30.6], [20, 32.2], [10.18, 36.8], [13.4, 37.6], [3, 37.2], [-4.8, 37.9]) },
];
export const CROP_T = { start: 0.05, step: 0.24, grow: 0.2, wipe: [0.9, 0.97] };
export const cropU = (c, i) => { const s = CROP_T.start + CROP_T.step * i; return smooth(s, s + CROP_T.grow, frac(c / RUN)); };
export const cropWipe = c => smooth(...CROP_T.wipe, frac(c / RUN));
export const CHAMPA = { y: 1012, emperor: "झेनज़ोंग ", chinaPop: "100 million" };

// ---------- 2.7 the period on one strip, coloured by network ----------
// net: mon (the Mongols and the Silk Roads, red), ocean (blue), sahara (dark), cul (travel, plague and ideas, ink)
export const TIME = { run: RUN, from: 1200, to: 1450 };
export const timeYear = c => lerpYear(c, TIME.run, TIME.from, TIME.to, 0.03, 0.85);
export const EVENTS = [
  { y: 1206, net: 'mon', short: "चिंगिस ख़ान ", text: "तेमुजिन को मंगोलों का चिंगिस ख़ान घोषित किया जाता है " },
  { y: 1220, net: 'mon', short: "समरकंद", text: "मंगोल बुख़ारा और समरक़ंद पर अधिकार करते हैं " },
  { y: 1235, net: 'sahara', short: "किरीना ", text: "सुंदियाता केइता किरीना में जीतता है; माली साम्राज्य का उदय (लगभग 1235) " },
  { y: 1240, net: 'mon', short: "कीव ", text: "मंगोल कीव को लूटते हैं " },
  { y: 1258, net: 'mon', short: "बग़दाद ", text: "हुलेगू बग़दाद को लूटता है; अब्बासी ख़िलाफ़त का अंत " },
  { y: 1260, net: 'mon', short: "ऐन जालूत ", text: "मामलूक ऐन जालूत में मंगोलों को हराते हैं " },
  { y: 1271, net: 'mon', short: "युआन ", text: "कुबलाई ख़ान युआन राजवंश की घोषणा करता है " },
  { y: 1279, net: 'mon', short: "सोंग का पतन ", text: "युआन दक्षिणी सोंग की विजय पूरी करते हैं " },
  { y: 1295, net: 'cul', short: "पोलो घर लौटा ", text: "मार्को पोलो वेनिस लौटता है " },
  { y: 1324, net: 'sahara', short: "मंसा मूसा ", text: "माली का मंसा मूसा हज के लिए काहिरा से गुज़रता है " },
  { y: 1325, net: 'cul', short: "इब्न बतूता ", text: "इब्न बतूता तांजियर से निकलता है; वह 1354 तक यात्रा करता है " },
  { y: 1347, net: 'cul', short: "ब्लैक डेथ ", text: "प्लेग कुस्तुंतुनिया और भूमध्य सागर पहुँचता है " },
  { y: 1368, net: 'mon', short: "मिंग ", text: "मिंग युआन को चीन से खदेड़ते हैं " },
  { y: 1400, net: 'ocean', short: "मलक्का ", text: "मलक्का की स्थापना (लगभग 1400) " },
  { y: 1405, net: 'ocean', short: "झेंग हे ", text: "झेंग हे की सात यात्राओं में पहली " },
  { y: 1413, net: 'cul', short: "केम्प ", text: "मार्जरी केम्प येरुशलम के लिए निकलती है " },
  { y: 1433, net: 'ocean', short: "यात्राएँ समाप्त ", text: "झेंग हे की अंतिम यात्रा लौटती है; मिंग यात्राएँ बंद कर देते हैं " },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
export const SPANS = [
  { a: 1250, b: 1350, name: "पैक्स मंगोलिका (लगभग) ", net: 'mon' }, { a: 1235, b: 1450, name: "माली साम्राज्य ", net: 'sahara' },
  { a: 1346, b: 1353, name: "ब्लैक डेथ ", net: 'cul' }, { a: 1405, b: 1433, name: "झेंग हे की यात्राएँ ", net: 'ocean' },
];
// the comparison (2.7): the three networks, row by row
export const COMPARE = [
  { row: "किसके द्वारा ले जाया गया ", silk: "ऊँटों और घोड़ों के कारवाँ ", ocean: "मानसूनी हवाओं पर चलते धाऊ और जंक जहाज़ ", sahara: "ऊँटों के कारवाँ " },
  { row: 'technology', silk: "कारवाँसराय, काग़ज़ी मुद्रा, हुंडियाँ ", ocean: "कुतुबनुमा, एस्ट्रोलैब, तिकोने पाल, पतवार और जलरोधी खानों वाले जंक जहाज़ ", sahara: "ऊँट की काठी " },
  { row: 'goods', silk: "रेशम, चीनी मिट्टी के बर्तन, घोड़े, चाँदी ", ocean: "कपड़े, मसाले, चीनी मिट्टी के बर्तन, सोना, हाथीदाँत, लकड़ी, चावल ", sahara: "सोना, नमक, हाथीदाँत, दास बनाए गए लोग " },
  { row: "जो राज्य बढ़े ", silk: "मंगोल ख़ानतें; वेनिस और जेनोआ ", ocean: "स्वाहिली नगर-राज्य, गुजरात, मलक्का ", sahara: "माली (बाद में सोंघाई) " },
  { row: "जो फैला ", silk: "बौद्ध धर्म, इस्लाम, काग़ज़, बारूद, प्लेग ", ocean: "इस्लाम, हिंदू धर्म और बौद्ध धर्म, व्यापारी प्रवासी समुदाय ", sahara: "इस्लाम और अरबी शिक्षा " },
];
export const NET_PAL = { mon: 'red', silk: 'red', ocean: 'blue', sahara: 'dark', cul: 'ink' };
