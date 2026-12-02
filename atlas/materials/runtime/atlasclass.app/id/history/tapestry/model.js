// The global tapestry, c. 1200–1450: every date, ruler, state and region the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run. Regions are drawn on the hex maps as
// rules on a tile's country and [lon, lat] (a polygon, a distance from a place): a schematic of who ruled where, not a
// survey. A state's tiles can spread from a seed between two dates (d0 at the seed, d1 at `far` degrees from it).
// Dates are Britannica's unless noted; "c." dates are traditional or disputed and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1200, to: 1450 };
export const EXAM = '8–10%';

// even–odd point in polygon on [lon, lat] pairs, and the distance in degrees (east–west shrunk by latitude), as maps.js
export function inPoly(poly, lon, lat) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++)
    if ((poly[i][1] > lat) !== (poly[j][1] > lat) && lon < (poly[j][0] - poly[i][0]) * (lat - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) c = !c;
  return c;
}
export const dist = (t, lon, lat) => Math.hypot((t.lon - lon) * Math.cos(t.lat * Math.PI / 180), t.lat - lat);
// each rule may carry cs (the countries it can hold) and bb ([lon0, lon1, lat0, lat1]), so a map's tiles are sorted
// against fifty rules quickly (pass, below)
const tag = (f, cs, bb) => Object.assign(f, cs && { cs: new Set(cs) }, bb && { bb });
const C = (...n) => tag(t => n.includes(t.country), n);
const P = poly => tag(t => inPoly(poly, t.lon, t.lat), null, [Math.min(...poly.map(p => p[0])), Math.max(...poly.map(p => p[0])), Math.min(...poly.map(p => p[1])), Math.max(...poly.map(p => p[1]))]);
const near = (lon, lat, r) => tag(t => dist(t, lon, lat) < r, null, [lon - 3 * r, lon + 3 * r, lat - r, lat + r]);
const is = (c, f) => tag(t => t.country === c && f(t), [c], f.bb);
const any = (...fs) => tag(t => fs.some(f => f(t)), fs.every(f => f.cs) && fs.flatMap(f => [...f.cs]),
  fs.every(f => f.bb) && [Math.min(...fs.map(f => f.bb[0])), Math.max(...fs.map(f => f.bb[1])), Math.min(...fs.map(f => f.bb[2])), Math.max(...fs.map(f => f.bb[3]))]);
// a quick test a tile must pass before a rule's own
export const pass = (w, t) => (!w.cs || w.cs.has(t.country)) && (!w.bb || (t.lon >= w.bb[0] && t.lon <= w.bb[1] && t.lat >= w.bb[2] && t.lat <= w.bb[3]));

// ---------- the period's events, by region (ea East Asia, di Dar al-Islam, sa South and Southeast Asia, am the Americas,
// af Africa, eu Europe). c: the date is approximate or traditional ----------
export const EVENTS = [
  { y: 1204, r: 'eu', short: "Perang Salib Keempat", text: "Perang Salib Keempat menjarah Konstantinopel" },
  { y: 1206, r: 'ea', short: "Jenghis Khan", text: "Temüjin dinyatakan sebagai Jenghis Khan bangsa Mongol" },
  { y: 1206, r: 'sa', short: "Kesultanan Delhi", text: "Qutb al-Din Aibak mendirikan Kesultanan Delhi" },
  { y: 1212, r: 'di', short: "Las Navas", text: "Raja-raja Kristen mengalahkan bangsa Almohad di Las Navas" },
  { y: 1215, r: 'eu', short: "Magna Carta", text: "Para baron memaksa Raja John menerima Magna Carta" },
  { y: 1215, r: 'ea', short: "Zhongdu", text: "Bangsa Mongol merebut Zhongdu (Beijing), ibu kota Jin" },
  { y: 1219, r: 'di', short: "Khwarazm", text: "Bangsa Mongol menyerbu Khwarazm (1219–1221)" },
  { y: 1220, r: 'am', c: 1, short: "Mayapán", text: "Mayapán menjadi kota Maya terkemuka" },
  { y: 1227, r: 'ea', short: "Xi Xia", text: "Bangsa Mongol menghancurkan Xi Xia; Jenghis Khan wafat" },
  { y: 1234, r: 'ea', short: "Jin runtuh", text: "Dinasti Jin jatuh ke tangan bangsa Mongol" },
  { y: 1235, r: 'af', c: 1, short: "Sundiata", text: "Sundiata Keita mengalahkan Sosso dan mendirikan Mali" },
  { y: 1236, r: 'di', short: "Córdoba", text: "Kastila merebut Córdoba" },
  { y: 1237, r: 'ea', short: "Tripitaka Koreana", text: "Korea mulai mengukir Tripitaka Koreana" },
  { y: 1248, r: 'di', short: "Sevilla", text: "Kastila merebut Sevilla; Iberia Muslim menyusut menjadi Granada" },
  { y: 1250, r: 'di', short: "Mamluk", text: "Prajurit Mamluk merebut kekuasaan di Mesir" },
  { y: 1258, r: 'di', short: "Baghdad", text: "Hulagu menjarah Baghdad; khalifah terakhir dibunuh" },
  { y: 1260, r: 'di', short: "Ain Jalut", text: "Bangsa Mamluk mengalahkan bangsa Mongol di Ain Jalut" },
  { y: 1270, r: 'af', short: "Salomonik", text: "Yekuno Amlak mendirikan dinasti Salomonik di Ethiopia" },
  { y: 1271, r: 'ea', short: "Yuan", text: "Kubilai Khan memproklamasikan dinasti Yuan" },
  { y: 1274, r: 'ea', short: "Jepang, 1274", text: "Invasi Mongol ke Jepang gagal" },
  { y: 1279, r: 'ea', short: "Song runtuh", text: "Pasukan Song terakhir dihancurkan di Yamen" },
  { y: 1281, r: 'ea', short: "Jepang, 1281", text: "Topan menghancurkan invasi Mongol kedua ke Jepang" },
  { y: 1288, r: 'ea', short: "Bạch Đằng", text: "Đại Việt mengalahkan bangsa Mongol di Bạch Đằng" },
  { y: 1290, r: 'eu', short: "Pengusiran", text: "Edward I mengusir kaum Yahudi dari Inggris" },
  { y: 1291, r: 'di', short: "Akko", text: "Bangsa Mamluk merebut Acre, benteng terakhir tentara salib" },
  { y: 1293, r: 'sa', short: "Majapahit", text: "Raden Wijaya mendirikan Majapahit di Jawa" },
  { y: 1293, r: 'ea', short: "Kanal Besar", text: "Kanal Besar mencapai ibu kota Yuan, Dadu" },
  { y: 1295, r: 'di', short: "Ghazan", text: "Ilkhan Ghazan memeluk Islam" },
  { y: 1297, r: 'sa', short: "Pasai", text: "Wafatnya Malik al-Salih, penguasa Muslim Samudra Pasai" },
  { y: 1299, r: 'di', c: 1, short: "Osman", text: "Negara Osman di Anatolia: Utsmaniyah yang pertama" },
  { y: 1310, r: 'sa', short: "Malik Kafur", text: "Pasukan Delhi menyerbu ke selatan hingga Madurai (1310–1311)" },
  { y: 1313, r: 'di', short: "Özbeg", text: "Özbeg menjadikan Islam agama Gerombolan Emas (Golden Horde)" },
  { y: 1315, r: 'ea', short: 'exams', text: "Dinasti Yuan memulihkan ujian pegawai negeri" },
  { y: 1324, r: 'af', short: 'hajj', text: "Mansa Musa tiba di Kairo dalam perjalanan ke Mekah" },
  { y: 1325, r: 'am', c: 1, short: "Tenochtitlan", text: "Bangsa Mexica mendirikan Tenochtitlan" },
  { y: 1326, r: 'di', short: "Bursa", text: "Bangsa Utsmaniyah merebut Bursa" },
  { y: 1331, r: 'af', short: "Kilwa", text: "Ibn Battuta mengunjungi Kilwa di pesisir Swahili" },
  { y: 1336, r: 'sa', short: "Vijayanagara", text: "Harihara dan Bukka mendirikan Vijayanagara" },
  { y: 1336, r: 'ea', short: "Ashikaga", text: "Keshogunan Ashikaga dimulai di Jepang" },
  { y: 1337, r: 'eu', short: "Perang Seratus Tahun", text: "Inggris dan Prancis memulai Perang Seratus Tahun" },
  { y: 1347, r: 'eu', short: "Wabah Hitam", text: "Maut Hitam tiba di Eropa (1347–1351)" },
  { y: 1347, r: 'sa', short: "Bahmani", text: "Kesultanan Bahmani memisahkan diri di Dekkan" },
  { y: 1350, r: 'am', c: 1, short: "Cahokia", text: "Cahokia sebagian besar ditinggalkan" },
  { y: 1352, r: 'af', short: "Ibn Battuta", text: "Ibn Battuta mengunjungi Mali (1352–1353)" },
  { y: 1354, r: 'di', short: "Gallipoli", text: "Bangsa Utsmaniyah menyeberang ke Eropa di Gallipoli" },
  { y: 1368, r: 'ea', short: "Ming", text: "Zhu Yuanzhang mendirikan Dinasti Ming; bangsa Yuan melarikan diri" },
  { y: 1370, r: 'di', short: "Timur Lenk", text: "Timur Lenk menjadi penguasa Asia Tengah" },
  { y: 1378, r: 'eu', short: "Skisma Besar", text: "Skisma Besar: paus-paus tandingan (1378–1417)" },
  { y: 1381, r: 'eu', short: "Pemberontakan Petani", text: "Pemberontakan Petani di Inggris" },
  { y: 1389, r: 'di', short: "Kosovo", text: "Bangsa Utsmaniyah mengalahkan bangsa Serbia di Kosovo" },
  { y: 1390, r: 'af', c: 1, short: "Kongo", text: "Kerajaan Kongo didirikan" },
  { y: 1392, r: 'ea', short: "Joseon", text: "Yi Seong-gye mendirikan Dinasti Joseon di Korea" },
  { y: 1398, r: 'sa', short: "Timur Lenk di Delhi", text: "Timur Lenk menjarah Delhi" },
  { y: 1400, r: 'sa', c: 1, short: "Malaka", text: "Parameswara mendirikan Malaka" },
  { y: 1402, r: 'di', short: "Ankara", text: "Timur Lenk mengalahkan bangsa Utsmaniyah di Ankara" },
  { y: 1405, r: 'ea', short: "Zheng He", text: "Pelayaran pertama Cheng Ho (1405–1433)" },
  { y: 1421, r: 'ea', short: "Beijing", text: "Ibu kota Ming pindah ke Beijing" },
  { y: 1428, r: 'am', short: "Aliansi Tiga Serangkai", text: "Tenochtitlan membentuk Aliansi Tiga Serangkai" },
  { y: 1431, r: 'sa', c: 1, short: "Angkor", text: "Ayutthaya menjarah Angkor" },
  { y: 1433, r: 'af', short: "Timbuktu", text: "Perampok Tuareg merebut Timbuktu dari Mali" },
  { y: 1438, r: 'am', c: 1, short: "Pachacuti", text: "Pachacuti memulai penaklukan Inka" },
  { y: 1441, r: 'am', c: 1, short: "Mayapán runtuh", text: "Mayapán dihancurkan" },
  { y: 1443, r: 'ea', short: "Hangul", text: "Para cendekiawan Raja Sejong menciptakan hangul" },
  { y: 1450, r: 'af', c: 1, short: "Great Zimbabwe", text: "Great Zimbabwe ditinggalkan" },
  { y: 1470, r: 'am', c: 1, short: "Chimú", text: "Bangsa Inka menaklukkan bangsa Chimú" },
  { y: 1493, r: 'am', short: "Huayna Capac", text: "Huayna Capac membawa Kekaisaran Inka ke puncaknya" },
  { y: 1502, r: 'am', short: "Moctezuma II", text: "Moctezuma II menjadi penguasa bangsa Mexica" },
];
export const eventIn = (r, y) => { let e = null; for (const v of EVENTS) if ((!r || r.includes(v.r)) && v.y <= y + 1e-6) e = v; return e; };
export const ev = s => EVENTS.find(e => e.short === s).y;

// ---------- who ruled where, by the faith of the rulers: islam, asian (Buddhist, Hindu or Confucian), christ, mongol
// (Mongol rulers before they turned Muslim), local (rulers of local faiths). The first rule that holds for a tile at a
// year wins, so conquests come first. Shared by the cover (all of Afro-Eurasia), 1.2 (Dar al-Islam), 1.3 (South and
// Southeast Asia) and 1.5 (Africa); each colours the faiths its own way. r: a region a scene may leave out. ----------
export const FAITH = { islam: "Penguasa Muslim", asian: "Penguasa Buddha, Hindu, atau Konfusianis", christ: "Penguasa Kristen", mongol: "Penguasa Mongol (sebelum menjadi Muslim)", local: "penguasa agama lokal" };
const EUROPE = ["Norwegia", "Swedia", "Finlandia", "Estonia", "Latvia", 'United Kingdom', "Irlandia", "Denmark", "Jerman", "Polandia", "Belanda", "Belgia",
  "Luksemburg", "Prancis", "Ceko", "Austria", "Swiss", "Italia", "Slovenia", "Kroasia", "Bosnia-Herz.", "Serbia", "Montenegro", "Kosovo", "Albania",
  "Makedonia", "Yunani", "Bulgaria", "Rumania", "Moldova", "Hungaria", "Slovakia", "Siprus", "Siprus Utara", "Georgia", "Armenia", "Spanyol", "Portugal", "Belarus", "Ukraina"];
const HORDE = any(is("Kazakhstan", t => t.lon < 75 && t.lat > 45.5), is('Russia', t => t.lon > 38 && t.lon < 75 && (t.lat < 52 || (t.lat < 56.5 && t.lon > 46 && t.lon < 53))), is("Ukraina", t => t.lat < 47.5));
const IBERIA_S = tag(t => t.lat < 39.3, ["Spanyol", "Portugal"]);
const CRUSADER = [[34.75, 32.0], [35.1, 32.0], [35.3, 33.1], [35.95, 34.6], [36.1, 35.6], [36.5, 36.3], [36.3, 36.6], [35.7, 36.6], [35.7, 35.6], [35.6, 34.5], [35.1, 33.1], [34.7, 32.3]];
const BAHMANI = [[73.2, 18.6], [74.5, 20.0], [77.5, 20.2], [79.8, 19.6], [81.0, 17.6], [79.5, 16.2], [77.5, 15.7], [75.2, 15.7], [73.8, 16.4], [73.3, 17.3]];
const MEWAR = [[73.0, 24.0], [73.4, 25.8], [75.0, 25.9], [75.6, 24.6], [74.6, 23.7]];
export const RULERS = [
  { key: 'constantinople', f: 'christ', where: near(28.97, 41.01, 0.7) },                                              // Byzantine to 1453
  { key: 'trebizond', f: 'christ', where: is("Turki", t => t.lat > 40.2 && t.lon > 37.5 && t.lon < 41.8) },           // the empire of Trebizond, 1204–1461
  { key: 'ottomanEurope', f: 'islam', seed: [26.67, 40.41], d0: 1354, d1: 1430, far: 6.5,                                 // from Gallipoli, 1354
    where: any(C("Bulgaria", "Makedonia", "Kosovo"), is("Yunani", t => t.lat > 39), is("Turki", t => t.lon < 29.6 && t.lat > 40.4), is("Serbia", t => t.lat < 43.6)) },
  { key: 'crusader', f: 'christ', b: 1291, where: P(CRUSADER) },                                                        // the crusader coast, to the fall of Acre
  { key: 'cilicia', f: 'christ', b: 1375, where: is("Turki", t => t.lat > 36.5 && t.lat < 38.3 && t.lon > 33.8 && t.lon < 36.4) },   // Armenian Cilicia, to 1375
  { key: 'anatoliaWest', f: 'islam', seed: [31.2, 39.3], d0: 1280, d1: 1340, far: 3.8, where: is("Turki", t => t.lon < 31) },   // Turkish beyliks take Byzantine Anatolia
  { key: 'byzantium', f: 'christ', where: is("Turki", t => t.lon < 31 || (t.lon < 29.6 && t.lat > 40.4)) },
  { key: 'anatolia', f: 'islam', where: C("Turki") },                                                                  // Seljuks of Rum, then beyliks and Ottomans
  { key: 'granada', f: 'islam', where: is("Spanyol", t => t.lat < 37.7 && t.lon > -5.4 && t.lon < -1.9) },               // the Nasrid kingdom, 1232–1492
  { key: 'reconquista', f: 'christ', seed: [-3.7, 40.0], d0: 1212, d1: 1250, far: 4.8, where: IBERIA_S },
  { key: 'andalus', f: 'islam', where: IBERIA_S },
  { key: 'lithuania', f: 'local', b: 1387, where: C("Lituania") },                                                    // pagan grand dukes, to 1387
  { key: 'volga', f: 'islam', b: 1236, where: is('Russia', t => t.lat > 52 && t.lat < 56.5 && t.lon > 46 && t.lon < 53) },   // Volga Bulgaria, Muslim since the 900s
  { key: 'horde', f: 'mongol', a: 1237, b: 1313, where: HORDE },                                                        // the Golden Horde, until Özbeg made Islam its faith
  { key: 'hordeIslam', f: 'islam', a: 1313, where: HORDE },
  { key: 'rus', f: 'christ', where: is('Russia', t => t.lon < 60) },
  { key: 'europe', f: 'christ', where: C(...EUROPE) },
  { key: 'mongolCA', f: 'mongol', seed: [68.3, 42.85], d0: 1219, d1: 1222, far: 10, b: 1330,                            // from Otrar, 1219; the Chagatai khans turned Muslim c. 1330
    where: any(C("Uzbekistan", "Tajikistan", "Kirgizstan"), is("Kazakhstan", t => t.lat <= 45.5 && t.lon < 75)) },
  { key: 'mongolIran', f: 'mongol', seed: [61.8, 37.6], d0: 1220, d1: 1240, far: 12, b: 1295, where: C('Iran', "Turkmenistan", "Afghanistan", "Azerbaijan") },
  { key: 'mongolIraq', f: 'mongol', a: 1258, b: 1295, where: C("Irak") },
  { key: 'islamCore', f: 'islam', where: any(C('Iran', "Irak", "Afghanistan", "Azerbaijan", "Turkmenistan", "Uzbekistan", "Tajikistan", "Kirgizstan", "Pakistan", "Suriah",
    "Yordania", "Lebanon", "Israel", "Palestina", "Arab Saudi", "Yaman", "Oman", "Uni Emirat Arab", "Qatar", "Kuwait", "Bahrain", "Mesir", "Maroko", "Tunisia"),
    is("Kazakhstan", t => t.lat <= 45.5 && t.lon < 75), is("Aljazair", t => t.lat > 28), is("Libya", t => t.lat > 28), is("Sahara Barat", t => t.lat > 24)) },
  { key: 'nubiaNorth', f: 'islam', a: 1320, where: is("Sudan", t => t.lat > 16) },                                      // Makuria under a Muslim king from c. 1320
  { key: 'nubia', f: 'christ', where: is("Sudan", t => t.lat > 12.5) },
  { key: 'adal', f: 'islam', where: any(C("Djibouti", "Somaliland", "Somalia"), is("Etiopia", t => t.lon > 41.5 && t.lat > 7)) },   // Ifat, then Adal
  { key: 'ethiopia', f: 'christ', where: any(C("Eritrea"), is("Etiopia", t => t.lat > 8)) },
  { key: 'swahili', f: 'islam', where: any(near(40.12, -3.22, 0.75), near(39.67, -4.05, 0.75), near(39.2, -6.16, 0.75), near(39.51, -8.96, 0.85), near(41.1, -2.1, 0.6), near(34.8, -20.2, 0.75)) },
  { key: 'mali', f: 'islam', seed: [-8.4, 11.4], d0: 1235, d1: 1300, far: 9.5,
    where: tag(t => t.lat > 10.3 && t.lat < 17.5 && t.lon < 0.8, ["Mali", "Senegal", "Gambia", "Mauritania", "Guinea", 'Guinea-Bissau', "Burkina Faso", "Niger"]) },
  { key: 'kanem', f: 'islam', where: any(is("Chad", t => t.lat > 12 && t.lat < 16.5 && t.lon < 19.5), is("Niger", t => t.lon > 11 && t.lat > 12.5 && t.lat < 15.5), is('Nigeria', t => t.lon > 11.5 && t.lat > 10.5), is("Kamerun", t => t.lat > 10.5)) },
  { key: 'hausa', f: 'islam', a: 1360, where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("Niger", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },   // Kano's rulers Muslim from Yaji (1349–1385)
  { key: 'hausaCities', f: 'local', where: any(is('Nigeria', t => t.lon > 6.5 && t.lon <= 11.5 && t.lat > 10.3), is("Niger", t => t.lon > 6.5 && t.lon <= 11 && t.lat > 12.8 && t.lat < 14.6)) },
  { key: 'greatZimbabwe', f: 'local', seed: [30.93, -20.27], d0: 1220, d1: 1290, far: 4.5, b: 1450,
    where: any(is("Zimbabwe", t => t.lat < -17.6), is("Botswana", t => t.lon > 26.5 && t.lat > -22.5), is("Mozambik", t => t.lon < 33.4 && t.lat < -18 && t.lat > -22.5), is("Afrika Selatan", t => t.lat > -23 && t.lon > 29)) },
  { key: 'mutapa', f: 'local', seed: [31.0, -16.6], d0: 1430, d1: 1450, far: 3.5, where: any(is("Zimbabwe", t => t.lat >= -18.5), is("Mozambik", t => t.lon < 34 && t.lat > -18.5 && t.lat < -15)) },
  { key: 'kongo', f: 'local', seed: [14.25, -6.27], d0: 1390, d1: 1430, far: 3.5, where: any(is("Angola", t => t.lat > -9.5 && t.lon < 17), is("Rep. Dem. Kongo", t => t.lon < 16.5 && t.lat < -4), is("Kongo", t => t.lat < -4)) },
  { key: 'benin', f: 'local', where: is('Nigeria', t => t.lon > 5 && t.lon < 6.8 && t.lat > 5.7 && t.lat < 7.4) },     // Edo kingdom of Benin
  { key: 'ife', f: 'local', where: any(is('Nigeria', t => t.lon > 2.7 && t.lon <= 5 && t.lat > 7 && t.lat < 9), is("Benin", t => t.lon > 2.4 && t.lat > 7.5 && t.lat < 9)) },   // Ife and the Yoruba towns
  // South Asia
  { key: 'bahmani', f: 'islam', a: 1347, where: is("India", P(BAHMANI)) },
  { key: 'vijayanagara', f: 'asian', seed: [76.46, 15.33], d0: 1336, d1: 1380, far: 7.5, where: is("India", t => t.lat < 16.2) },
  { key: 'mewarLate', f: 'asian', a: 1326, where: is("India", P(MEWAR)) },                                             // Mewar regained Chittor c. 1326
  { key: 'kashmir', f: 'islam', a: 1339, where: tag(t => t.lat > 32.8 && t.lon > 73.5 && t.lon < 77.5, ["India", "Pakistan"]) },
  { key: 'delhiSouth', f: 'islam', a: 1310, b: 1336, where: is("India", t => t.lat < 21.5 && t.lon < 81.5) },          // raids from 1310, revolts from 1335–1336
  { key: 'mewarEarly', f: 'asian', b: 1303, where: is("India", P(MEWAR)) },                                            // Alauddin Khalji takes Chittor, 1303
  { key: 'delhiCentral', f: 'islam', seed: [76.0, 23.2], d0: 1297, d1: 1310, far: 6, where: is("India", t => t.lat >= 21.5 && t.lat < 24.6 && t.lon < 85.5) },   // Gujarat 1299, Malwa 1305
  { key: 'delhi', f: 'islam', seed: [77.2, 28.6], d0: 1192, d1: 1215, far: 9, where: any(is("India", t => t.lat >= 24.6 && t.lat <= 32.8 && t.lon < 85.5), C("Pakistan")) },
  { key: 'bengal', f: 'islam', seed: [88.14, 24.87], d0: 1204, d1: 1225, far: 4, where: any(is("India", t => t.lon >= 85.5 && t.lat >= 21.5 && t.lat < 27.2 && !(t.lat > 25.5 && t.lon > 89.8)), is("Bangladesh", t => t.lon < 91.3)) },
  { key: 'india', f: 'asian', where: C("India", "Nepal", "Bhutan", "Sri Lanka", "Bangladesh") },
  // Southeast Asia
  { key: 'pasai', f: 'islam', a: 1290, where: is("Indonesia", t => t.lon < 98.5 && t.lat > 3.4) },
  { key: 'malacca', f: 'islam', a: 1414, where: is("Malaysia", t => t.lon < 104 && t.lat < 3.2 && t.lat > 1.2) },      // Malacca's ruler took up Islam c. 1414 (dates vary)
  { key: 'seAsia', f: 'asian', where: any(C("Myanmar", "Thailand", "Kamboja", "Laos", "Vietnam"), is("Malaysia", t => t.lon < 104.5), is("Indonesia", t => t.lon < 106.2 || (t.lat < -5.8 && t.lon < 116))) },
  // East Asia (the cover only)
  { key: 'mongolia', f: 'mongol', r: 'ea', a: 1206, where: any(C("Mongolia"), is('China', t => t.lat > 41.5 && t.lon < 120 && t.lon > 96)) },
  { key: 'eastAsia', f: 'asian', r: 'ea', where: any(is('China', t => !(t.lon < 96 && t.lat > 35) && !(t.lat > 41.5 && t.lon < 120)), C("Korea Utara", "Korea Selatan", "Jepang")) },
];

// ---------- the scenes' clocks: each runs its period once a run (the arc), then eases back ----------
export const RUN = 30;
export const yearOf = (c, y0 = PERIOD.from, y1 = PERIOD.to) => y0 + (y1 - y0) * arc(frac(c / RUN));

// ---------- the cover: cities of the period (pins), rising when founded ----------
export const CITIES = [
  { key: 'hangzhou', name: 'Hangzhou', lon: 120.2, lat: 30.25 }, { key: 'karakorum', name: "Karakorum", lon: 102.8, lat: 47.2, y: 1220 }, { key: 'delhi', name: "Delhi", lon: 77.2, lat: 28.6 },
  { key: 'baghdad', name: "Baghdad", lon: 44.4, lat: 33.3 }, { key: 'cairo', name: "Kairo", lon: 31.24, lat: 30.04 }, { key: 'constantinople', name: "Konstantinopel", lon: 28.97, lat: 41.01 },
  { key: 'venice', name: "Venesia", lon: 12.33, lat: 45.44 }, { key: 'timbuktu', name: "Timbuktu", lon: -3.0, lat: 16.77 }, { key: 'kilwa', name: "Kilwa", lon: 39.51, lat: -8.96 },
  { key: 'great-zimbabwe', name: "Great Zimbabwe", lon: 30.93, lat: -20.27, end: 1450 }, { key: 'angkor', name: "Angkor", lon: 103.87, lat: 13.41 }, { key: 'malacca', name: "Malaka", lon: 102.25, lat: 2.2, y: 1400 },
  { key: 'samarkand', name: "Samarkand", lon: 66.96, lat: 39.65 },
];

// ---------- 1.1 East Asia: the dynasties of China (pow: song and ming Chinese, yuan the Mongols, jin the Jurchen Jin and
// Tangut Xi Xia). The Huai River line: the Song–Jin border from 1142 ----------
const SONG = [[103.5, 32.5], [104.5, 33.1], [106.5, 33.3], [110, 33.3], [112, 32.9], [114, 32.2], [116, 32.3], [117.5, 33], [119.3, 33.8], [121, 32.9], [122.5, 31],
  [122.5, 29.5], [121, 26], [118, 23], [115, 22], [111, 20.8], [110.5, 18], [109, 17.8], [108, 20], [108, 21.5], [106.5, 22.3], [105.8, 23], [105.5, 24.5], [104.5, 25.5],
  [103.5, 27], [102.5, 28.5], [102, 30], [102.5, 31.5]];
const JIN = [[104, 33], [106.5, 33.3], [110, 33.3], [112, 32.9], [114, 32.2], [116, 32.3], [117.5, 33], [119.3, 33.8], [121, 32.9], [122.5, 34], [123, 39], [125, 40],
  [130.5, 42.5], [131, 45], [134.5, 48], [128, 50], [121, 49], [118, 45], [113, 42.5], [110, 41.5], [108, 39], [106, 36.5], [104.5, 35]];
const XIA = [[97, 39.5], [99, 41.5], [104, 42.2], [108, 40.5], [108, 38.5], [106.5, 36.2], [104.5, 35.4], [102.5, 36], [100, 37.5]];
const china = t => t.country === 'China';
const inSong = t => china(t) && inPoly(SONG, t.lon, t.lat), inJin = t => china(t) && inPoly(JIN, t.lon, t.lat) && !inPoly(XIA, t.lon, t.lat);
const inXia = t => china(t) && inPoly(XIA, t.lon, t.lat), inDali = t => china(t) && !inSong(t) && t.lon > 97.5 && t.lon < 105.5 && t.lat > 21 && t.lat < 29;
const chinaProper = t => china(t) && t.lon > 98.5 && !(t.lon < 103 && t.lat > 28.5 && t.lat < 37) && !(t.lat > 41 && t.lon < 118) && !(t.lat > 43.5);
export const CHINA = [
  { key: 'ming', pow: 'ming', seed: [118.8, 32.05], d0: 1356, d1: 1388, far: 14, where: chinaProper },                // from Nanjing, taken 1356; Yunnan 1382, Liaodong 1387
  { key: 'mongolia', pow: 'yuan', seed: [108.5, 47.5], d0: 1200, d1: 1206, far: 9, where: any(C("Mongolia"), is('China', t => t.lat > 41 && t.lon < 121 && t.lon > 96)) },
  { key: 'mXia', pow: 'yuan', seed: [106, 41.5], d0: 1209, d1: 1227, far: 9, where: inXia },
  { key: 'mJin', pow: 'yuan', seed: [114, 43], d0: 1211, d1: 1234, far: 11, where: inJin },                                // Zhongdu 1215, Kaifeng 1233, Caizhou 1234
  { key: 'mDali', pow: 'yuan', a: 1253, where: inDali },
  { key: 'mSong', pow: 'yuan', seed: [112.1, 32.0], d0: 1268, d1: 1279, far: 13, where: inSong },                          // from Xiangyang (siege 1268–1273) to Yamen
  { key: 'xia', pow: 'jin', where: inXia },
  { key: 'jin', pow: 'jin', where: inJin },
  { key: 'song', pow: 'song', where: inSong },
];
export const DYN = [
  { key: 'song', name: "Song Selatan", who: "Tionghoa", a: 1127, b: 1279, cap: "Lin’an (Hangzhou)" },
  { key: 'jin', name: "Jin", who: "Jurchen", a: 1115, b: 1234, cap: "Zhongdu (Beijing), lalu Kaifeng" },
  { key: 'xia', name: "Xi Xia", who: "Tangut", a: 1038, b: 1227, cap: "Xingqing (Yinchuan)" },
  { key: 'yuan', name: "Yuan", who: "Mongol", a: 1271, b: 1368, cap: "Dadu (Beijing)" },
  { key: 'ming', name: "Ming", who: "Tionghoa", a: 1368, b: 1644, cap: "Nanjing; Beijing sejak 1421" },
];
export const dynNow = y => y < 1234 ? "Song Selatan di selatan; Jin di utara" : y < 1271 ? "Song Selatan; bangsa Mongol menguasai utara" : y < 1279 ? "bangsa Yuan menaklukkan Song" : y < 1368 ? "Pemerintahan Yuan (Mongol)" : "Dinasti Ming";
export const NEIGHBORS = [
  { place: "Jepang", a: "Keshogunan Kamakura", da: '1185–1333', b: "Keshogunan Ashikaga", db: '1336–1573' },
  { place: "Korea", a: "Goryeo", da: '918–1392', b: "Joseon", db: '1392–1897' },
  { place: "Vietnam (Đại Việt)", a: "Dinasti Trần", da: '1225–1400', b: "Pendudukan Ming, lalu dinasti Lê", db: '1407–1427; 1428–1789' },
];
// the Grand Canal: the southern reaches the Song used, and the Yuan's cut north to Dadu (1283–1293)
export const CANAL = {
  south: [[120.2, 30.25], [120.6, 31.3], [119.4, 32.4], [119.0, 33.5]],
  north: [[119.0, 33.5], [117.2, 34.3], [116.6, 35.4], [115.7, 36.85], [116.3, 37.45], [117.2, 39.1], [116.4, 39.9]],
  cut: [1283, 1293],
};
export const BARGE = 10;      // s per leg of the grain barge on the canal: three round trips a run
export const IRON = { y: 1078, tons: 125000 };                    // Hartwell's estimate of Song iron output
export const TRIPITAKA = { blocks: 81258, from: 1237, to: 1248 };   // UNESCO
export const CHAMPA = 1012;                                       // Emperor Zhenzong has Champa rice distributed
export const EXAMS = { yuan: 1315 };
export const capital = y => y < 1215 ? "Zhongdu (Jin)" : y < 1267 ? "Zhongdu (Mongol)" : y < 1368 ? "Dadu (ibu kota Yuan)" : y < 1421 ? "Beiping (Ming)" : "Beijing (ibu kota Ming)";

// ---------- 1.2 Dar al-Islam ----------
export const STATES_DI = [
  { name: "Seljuk Rum", a: 1077, b: 1308, where: "Anatolia", note: "sultan-sultan Turki; vasal bangsa Mongol sejak 1243" },
  { name: "Ayyubiyah", a: 1171, b: 1250, where: "Mesir, Suriah", note: "Dinasti Salahuddin; memerangi tentara salib" },
  { name: "Kesultanan Delhi", a: 1206, b: 1526, where: "India utara", note: "Sultan-sultan Turki yang memerintah mayoritas Hindu" },
  { name: "Granada Nasriyah", a: 1232, b: 1492, where: "Spanyol selatan", note: "negara Muslim terakhir di Iberia" },
  { name: "Kesultanan Mamluk", a: 1250, b: 1517, where: "Mesir, Suriah, Hijaz", note: "tentara budak yang menjadi sultan" },
  { name: "Ilkhanat", a: 1256, b: 1335, where: "Iran, Irak", note: "Mongol; Muslim sejak 1295" },
  { name: "Utsmaniyah", a: 1299, b: 1922, where: "Anatolia, Balkan", note: "negara perbatasan Turki para ghazi" },
  { name: "Timuriyah", a: 1370, b: 1507, where: "Asia Tengah, Iran", note: "penaklukan Timur Lenk dan para penerusnya" },
];
export const SCHOLARS = [
  { name: "Ibn Rushd (Averroes)", life: '1126–1198', what: "ulasan atas Aristoteles, dibaca dalam bahasa Latin di Eropa" },
  { name: "Nasir al-Din al-Tusi", life: '1201–1274', what: "trigonometri; model planet; observatorium Maragheh (1259)" },
  { name: "Rumi", life: '1207–1273', what: "penyair sufi; pengikutnya mendirikan tarekat Maulawiyah" },
  { name: "Ibn Battuta", life: "1304–c. 1369", what: "mengembara di dunia Muslim dari Maroko hingga Tiongkok, 1325–1354" },
  { name: "Ibn Khaldun", life: '1332–1406', what: "Muqaddimah (1377): teori tentang bangkit dan runtuhnya dinasti" },
];
// Hülegü's march on Baghdad, 1256–1258: Samarkand, Merv, Tus, Rey, Hamadan, Baghdad
export const HULEGU = { pts: [[66.96, 39.65], [61.8, 37.6], [59.6, 36.3], [55.0, 35.9], [51.4, 35.6], [48.5, 34.8], [46.2, 34.2], [44.4, 33.3]], from: 1256, to: 1258 };
export const DI_PLACES = [
  { key: 'baghdad', name: "Baghdad", lon: 44.4, lat: 33.3, sub: "dijarah 1258" }, { key: 'cairo', name: "Kairo", lon: 31.24, lat: 30.04, sub: "ibu kota Mamluk" },
  { key: 'maragheh', name: "Maragheh", lon: 46.27, lat: 37.39, y: 1259, sub: "observatorium al-Tusi" }, { key: 'konya', name: "Konya", lon: 32.48, lat: 37.87, sub: "ibu kota Seljuk; Rumi" },
  { key: 'bursa', name: "Bursa", lon: 29.06, lat: 40.18, y: 1326, sub: "ibu kota pertama Utsmaniyah" }, { key: 'granada', name: "Granada", lon: -3.6, lat: 37.18, sub: "kerajaan Nasriyah" },
  { key: 'delhi', name: "Delhi", lon: 77.2, lat: 28.6, sub: "Kesultanan Delhi" }, { key: 'samarkand', name: "Samarkand", lon: 66.96, lat: 39.65, y: 1370, sub: "ibu kota Timur Lenk" },
  { key: 'mecca', name: "Mekah", lon: 39.83, lat: 21.42, sub: "ibadah haji" },
];

// ---------- 1.3 South and Southeast Asia ----------
export const STATES_SA = [
  { name: "Kesultanan Delhi", faith: 'Muslim', dates: '1206–1526', how: "pasukan berkuda Turki; pemberian tanah (iqta) bagi para perwira; pajak jizyah bagi non-Muslim" },
  { name: "Vijayanagara", faith: "Hindu", dates: '1336–1646', how: "raja-raja prajurit, pelindung kuil, dan upeti; perang dengan para sultan Bahmani" },
  { name: "Kerajaan-kerajaan Rajput", faith: "Hindu", dates: "sejak sekitar 700", how: "klan prajurit yang menguasai benteng-benteng Rajasthan melawan Delhi" },
  { name: "Sriwijaya", faith: "Buddha", dates: "sekitar 650–sekitar 1300", how: "bea atas kapal di Selat Malaka" },
  { name: "Majapahit", faith: 'Hindu-Buddhist', dates: "1293–sekitar 1527", how: "perdagangan beras dan laut Jawa; upeti dari pulau-pulau" },
  { name: "Kekaisaran Khmer", faith: "Hindu, lalu Buddha", dates: '802–1431', how: "padi irigasi di sekitar Angkor; raja-dewa" },
  { name: "Kerajaan-kerajaan Sinhala", faith: "Buddha", dates: "sekitar 400-an SM–1815", how: "raja-raja Buddha Theravada di Sri Lanka" },
];
export const ANGKOR = { built: "sekitar 1113–1150", king: "Suryawarman II", god: "Wisnu", ha: 160, jvii: "sekitar 1181–1218", sacked: 1431 };   // site area: about 160 hectares
// a merchant ship's round trip, Gujarat to Malacca and back: how Islam crossed the Bay of Bengal
export const VOYAGE = { pts: [[72.6, 21.6], [72.2, 17], [74.6, 12.5], [75.8, 9.6], [77.6, 7.4], [80.6, 5.6], [86, 5.6], [92, 5.6], [95.6, 5.9], [98.4, 4.6], [100.6, 3.4], [102.25, 2.05]], leg: 7.5 };   // s per leg: two round trips a run
export const SA_PLACES = [
  { key: 'delhi', name: "Delhi", lon: 77.2, lat: 28.6, pal: 'red' }, { key: 'hampi', name: "Hampi", lon: 76.46, lat: 15.33, y: 1336, pal: 'blue' },
  { key: 'pagan', name: "Pagan", lon: 94.86, lat: 21.17, pal: 'blue' }, { key: 'palembang', name: "Palembang", lon: 104.75, lat: -2.99, pal: 'blue' },
  { key: 'trowulan', name: "Trowulan", lon: 112.38, lat: -7.56, y: 1293, pal: 'blue' }, { key: 'malacca', name: "Malaka", lon: 102.25, lat: 2.2, y: 1400, pal: 'red' },
  { key: 'pasai', name: "Pasai", lon: 97.15, lat: 5.15, y: 1290, pal: 'red' },
];

// ---------- 1.4 the Americas (pow: aztec the Mexica and their allies, inca, other: the Maya, Tarascans, Tlaxcala, Chimú) ----------
export const AM = { from: 1200, to: 1525 };
const AZTEC = [[-101.0, 21.6], [-98.0, 22.4], [-97.0, 21.2], [-96.0, 19.5], [-94.5, 18.2], [-94.0, 16.3], [-92.5, 15.4], [-92.1, 14.5], [-93.5, 15.6], [-96.0, 15.6],
  [-98.5, 16.3], [-100.6, 17.2], [-101.5, 18.3], [-100.6, 19.2]];
const INCA = [[-81, -3], [-80.5, 1.5], [-77.5, 2.5], [-76.5, 1.5], [-77.3, -1], [-76, -5], [-74.5, -9], [-72.5, -11.5], [-69.5, -12.5], [-67.5, -14.5], [-64.2, -17.5],
  [-63.6, -22], [-64.5, -27], [-66, -31], [-68.3, -34], [-70, -36], [-73.2, -36], [-71.6, -30], [-70.2, -18], [-72, -17], [-76, -14], [-78, -10], [-80, -6.5], [-81.2, -5]];
export const AMER = [
  { key: 'tlaxcala', pow: 'other', where: near(-98.2, 19.35, 0.5) },                                                  // never conquered
  { key: 'tarascan', pow: 'other', a: 1300, where: is('Mexico', t => t.lon < -100.6 && t.lon > -103.8 && t.lat > 18.2 && t.lat < 20.8) },
  { key: 'aztecCity', pow: 'aztec', a: 1325, where: near(-99.13, 19.43, 0.45) },
  { key: 'aztec', pow: 'aztec', seed: [-99.13, 19.43], d0: 1428, d1: 1515, far: 7.5, where: is('Mexico', P(AZTEC)) },   // the Triple Alliance from 1428; Soconusco by c. 1500
  { key: 'maya', pow: 'other', where: any(is('Mexico', t => t.lon > -91.6 && t.lat > 17.6), C("Belize"), is("Guatemala", t => t.lat > 15.4)) },
  { key: 'incaCity', pow: 'inca', where: near(-72, -13.5, 1.3) },                                                     // the kingdom of Cuzco, before Pachacuti
  { key: 'inca', pow: 'inca', seed: [-72, -13.5], d0: 1438, d1: 1527, far: 22, where: tag(P(INCA), ["Peru", "Ekuador", "Bolivia", "Cile", "Argentina", "Kolombia"]) },
  { key: 'chimu', pow: 'other', b: 1470, where: is("Peru", t => t.lat > -10.5 && t.lat < -3.6 && t.lon < -77.6) },
];
export const MEXICA = { founded: 1325, alliance: 1428, provinces: 38, city: '150,000–250,000' };   // Codex Mendoza (1540s): 38 tributary provinces; Tenochtitlan's population: estimates vary
export const INCA_FACTS = { pachacuti: '1438–1471', topa: '1471–1493', huayna: '1493–1527', roads: 30000 };   // UNESCO, Qhapaq Ñan: about 30,000 km
// the Inca roads from Cuzco: the highland road north to Quito and south toward Santiago, grown with the empire
export const ROADS = {
  north: [[-72, -13.5], [-74.0, -13.6], [-75.5, -11.8], [-76.6, -9.9], [-78.5, -7.16], [-79.0, -2.9], [-78.5, -0.22]],
  south: [[-72, -13.5], [-69.5, -15.8], [-67.5, -18.5], [-65.7, -21.4], [-66.3, -24.5], [-67.6, -28.5], [-69.0, -32.0], [-70.65, -33.45]],
};
export const AM_PLACES = [
  { key: 'mayapan', name: "Mayapán", lon: -89.46, lat: 20.63, y: 1220, end: 1441, pal: 'dark' }, { key: 'tzintzuntzan', name: "Tzintzuntzan", lon: -101.58, lat: 19.63, y: 1320, pal: 'dark' },
  { key: 'chan-chan', name: "Chan Chan", lon: -79.07, lat: -8.1, pal: 'dark' }, { key: 'quito', name: "Quito", lon: -78.5, lat: -0.22, y: 1490, pal: 'blue' },
];

// ---------- 1.5 Africa ----------
export const MALI = { founded: 1235, musa: "c. 1312–1337", hajj: 1324, mosque: 1327, battuta: 1352 };   // Mansa Musa's reign: dates vary
export const ZIMBABWE = { from: "sekitar 1200", to: "sekitar 1450", wall: 250, height: 11, tower: 10, people: '10,000–20,000' };   // Great Enclosure: about 250 m round, up to 11 m high; conical tower about 10 m
export const LALIBELA = { churches: 11, reign: "sekitar 1181–1221", solomonic: 1270 };   // UNESCO: 11 rock-hewn churches
// Mansa Musa's road to Mecca (schematic): Niani, across the Sahara to Cairo, then by the pilgrim road to Mecca
export const HAJJ = { pts: [[-8.4, 11.4], [-6.0, 14.6], [-3.0, 16.77], [-0.5, 21.0], [0.3, 27.9], [8.5, 30.0], [18.0, 29.4], [25.5, 29.2], [31.24, 30.04], [34.0, 28.8], [36.6, 26.0], [39.0, 23.5], [39.83, 21.42]],
  grow: [1324, 1336], walk: 15 };   // s for the caravan's trip: two a run
export const AF_PLACES = [
  { key: 'niani', name: "Niani", lon: -8.4, lat: 11.4, y: 1235, pal: 'red' }, { key: 'kano', name: "Kano", lon: 8.52, lat: 12.0, pal: 'blue' },
  { key: 'kilwa', name: "Kilwa", lon: 39.51, lat: -8.96, pal: 'red' }, { key: 'mombasa', name: "Mombasa", lon: 39.67, lat: -4.05, pal: 'red' }, { key: 'mogadishu', name: "Mogadishu", lon: 45.34, lat: 2.04, pal: 'red' },
  { key: 'mbanza-kongo', name: "Mbanza Kongo", lon: 14.25, lat: -6.27, y: 1390, pal: 'blue' }, { key: 'benin', name: "Benin", lon: 5.62, lat: 6.34, pal: 'blue' },
  { key: 'cairo', name: "Kairo", lon: 31.24, lat: 30.04, pal: 'red' }, { key: 'mecca', name: "Mekah", lon: 39.83, lat: 21.42, pal: 'red' },
];

// ---------- 1.6 Europe: the manor's three fields in rotation, a year at a time (three years a run) ----------
export const MANOR = { run: 30, years: 3 };
export const FIELDS = ["ladang utara", "ladang timur", "ladang selatan"];
export const ROLES = [
  { key: 'winter', name: "biji-bijian musim dingin (gandum, gandum hitam)", short: "biji-bijian musim dingin", h: 1 },
  { key: 'spring', name: "tanaman musim semi (haver, jelai, kacang polong, buncis)", short: "tanaman musim semi", h: 0.62 },
  { key: 'fallow', name: "dibiarkan bera, digembalai dan dipupuk", short: 'fallow', h: 0 },
];
export const roleOf = (field, year) => (field + year) % 3;       // a field goes winter → spring → fallow → winter
export const manorNow = c => { const v = 3 * frac(c / MANOR.run), k = Math.floor(v); return { k, w: v - k, roles: [0, 1, 2].map(i => roleOf(i, k)) }; };
export const CROPPED = { two: 1 / 2, three: 2 / 3 };              // the share of arable in crops each year
export const FEUDAL = [
  { key: 'serfs', name: "petani dan budak tani", pal: 'red', n: 12, owes: "kerja, sewa, dan pungutan bagi tuan tanah", gets: "tanah untuk digarap, perlindungan" },
  { key: 'knights', name: 'knights', pal: 'paper', n: 6, owes: "dinas militer", gets: "sebuah fief (sebuah manor)" },
  { key: 'lords', name: "para tuan dan uskup", pal: 'blue', n: 4, owes: "kesetiaan, ksatria, dan nasihat bagi raja", gets: "fief-fief besar" },
  { key: 'king', name: "sang raja", pal: 'blue', n: 1, owes: "perlindungan; diurapi oleh Gereja", gets: "kesetiaan dan pengabdian" },
];
export const PLAGUE = { from: 1347, to: 1351, share: "sepertiga hingga separuh" };

// ---------- 1.7 comparison: states on one strip, by region; f is the rulers' faith (as on the cover) ----------
export const ROWS = [
  { key: 'ea', name: "Asia Timur" }, { key: 'di', name: "Dar al-Islam" }, { key: 'sa', name: "Asia Selatan, Asia Tenggara" },
  { key: 'am', name: "Benua Amerika" }, { key: 'af', name: "Afrika" }, { key: 'eu', name: "Eropa" },
];
export const BARS = [
  { r: 'ea', name: "Song Selatan", a: 1127, b: 1279, f: 'asian' }, { r: 'ea', name: "Yuan", a: 1271, b: 1368, f: 'mongol' }, { r: 'ea', name: "Ming", a: 1368, b: 1644, f: 'asian' },
  { r: 'di', name: "Abbasiyah", a: 750, b: 1258, f: 'islam' }, { r: 'di', name: "Mamluk", a: 1250, b: 1517, f: 'islam' }, { r: 'di', name: "Ilkhanat", a: 1256, b: 1335, f: 'mongol' },
  { r: 'di', name: "Utsmaniyah", a: 1299, b: 1922, f: 'islam' },
  { r: 'sa', name: "Kesultanan Delhi", a: 1206, b: 1526, f: 'islam' }, { r: 'sa', name: "Khmer", a: 802, b: 1431, f: 'asian' },
  { r: 'sa', name: "Majapahit", a: 1293, b: 1527, f: 'asian' }, { r: 'sa', name: "Vijayanagara", a: 1336, b: 1646, f: 'asian' },
  { r: 'am', name: "Mayapán", a: 1220, b: 1441, f: 'local' }, { r: 'am', name: "Chimú", a: 900, b: 1470, f: 'local' }, { r: 'am', name: "Mexica", a: 1325, b: 1521, f: 'local' },
  { r: 'am', name: "Kekaisaran Inka", a: 1438, b: 1533, f: 'local' },
  { r: 'af', name: "Great Zimbabwe", a: 1220, b: 1450, f: 'local' }, { r: 'af', name: "Mali", a: 1235, b: 1600, f: 'islam' }, { r: 'af', name: "Ethiopia Salomonik", a: 1270, b: 1974, f: 'christ' },
  { r: 'eu', name: "Bizantium", a: 330, b: 1453, f: 'christ' }, { r: 'eu', name: "Kekaisaran Romawi Suci", a: 962, b: 1806, f: 'christ' }, { r: 'eu', name: "Granada Nasriyah", a: 1232, b: 1492, f: 'islam' },
];
export const TIME = { from: 1200, to: 1450 };
