// Renaissance and exploration, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use,
// and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s unless said). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1648 };
export const EXAM = '10–15%';

// ---------- the cover and 1.5: Europe year by year on the europe map ----------
// pow: mon the new monarchies (red: Spain, France, England, Portugal); div the divided lands (blue: the Holy Roman
// Empire's many states and the Italian states); ott the Ottoman Empire (dark). Each region spreads from its seed between
// d0 and d1. Regions are modern countries cut by [lon, lat] boxes: a schematic of rule, not a survey. The first rule
// that holds a tile owns it, so the small regions come before the country that contains them.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const FR = (f) => t => t.country === 'France' && f(t), ES = f => t => t.country === 'Spain' && f(t), UK = f => t => t.country === 'United Kingdom' && f(t);
export const RULE = [
  // Spain: Castile and Aragon joined by the marriage of Isabella and Ferdinand (1469; Ferdinand king of Aragon 1479)
  { pow: 'mon', name: "Granada", d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: "Navarra", d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: "Mahkota Aragon", d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: "Kastilia", d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: "Korsika (Genoa)", d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: "Savoy", d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: "Alsace", d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: "Franche-Comté", d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: "Lorraine", d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: "Burgundi", d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: "Provence", d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: "Bretagne", d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: "Gascony", d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: "Skotlandia", d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: "Inggris dan Wales", d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: "Kekaisaran Romawi Suci", d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ["Jerman", "Austria", "Ceko", "Swiss", "Belanda", "Belgia", "Slovenia"].includes(t.country) },
  { pow: 'div', name: "Negara-negara Italia", d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: "Rumelia dan Anatolia Utsmaniyah", d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ["Turki", "Bulgaria", "Makedonia"].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: "Bosnia", d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: "Krimea", d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: "Suriah", d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ["Suriah", "Lebanon", "Yordania"].includes(t.country) },
  { pow: 'ott', name: "Aljir", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: "Tunis", d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: "sebuah monarki baru", div: "negeri-negeri yang terpecah", ott: "Kekaisaran Utsmaniyah" };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: "Utsmaniyah merebut Konstantinopel; Perang Seratus Tahun berakhir" },
  { y: 1455, text: "Alkitab Gutenberg dicetak di Mainz (sekitar 1455)" },
  { y: 1469, text: "Isabella dari Kastila menikah dengan Ferdinand dari Aragon" },
  { y: 1477, text: "Louis XI dari Prancis merebut Burgundi" },
  { y: 1485, text: "Henry VII mendirikan dinasti Tudor" },
  { y: 1492, text: "Granada jatuh; Kolumbus berlayar untuk Kastila" },
  { y: 1494, text: "Prancis menyerbu Italia; Perjanjian Tordesillas" },
  { y: 1498, text: "da Gama mencapai India lewat laut" },
  { y: 1513, text: "Machiavelli menulis The Prince" },
  { y: 1517, text: "Luther menempelkan Sembilan Puluh Lima Tesisnya" },
  { y: 1526, text: "Utsmaniyah menang di Mohács" },
  { y: 1534, text: "Undang-Undang Supremasi: Henry VIII memimpin Gereja Inggris" },
  { y: 1555, text: "Perdamaian Augsburg" },
  { y: 1571, text: "Utsmaniyah merebut Siprus; Lepanto" },
  { y: 1588, text: "Armada Spanyol gagal" },
  { y: 1598, text: "Edik Nantes" },
  { y: 1603, text: "James VI dari Skotlandia menjadi James I dari Inggris" },
  { y: 1609, text: "Bank Amsterdam didirikan" },
  { y: 1618, text: "Perang Tiga Puluh Tahun dimulai" },
  { y: 1648, text: "Perdamaian Westfalen" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: "Firenze", y: 1450, lon: 11.25, lat: 43.77, what: "bank Medici dan Renaisans" },
  { key: 'mainz', name: "Mainz", y: 1455, lon: 8.27, lat: 50.0, what: "Mesin cetak Gutenberg (sekitar 1455)" },
  { key: 'venice', name: "Venesia", y: 1494, lon: 12.34, lat: 45.44, what: "Aldine Press (sejak sekitar 1494)" },
  { key: 'lisbon', name: "Lisboa", y: 1497, lon: -9.14, lat: 38.72, what: "da Gama berlayar menuju India, 1497" },
  { key: 'seville', name: "Sevilla", y: 1503, lon: -5.98, lat: 37.39, what: "Casa de Contratación, 1503" },
  { key: 'rome', name: "Roma", y: 1506, lon: 12.48, lat: 41.9, what: "Santo Petrus yang baru mulai dibangun, 1506" },
  { key: 'antwerp', name: "Antwerpen", y: 1531, lon: 4.4, lat: 51.22, what: "bursa barunya, 1531" },
  { key: 'london', name: "London", y: 1600, lon: -0.13, lat: 51.5, what: "Perusahaan Hindia Timur, 1600" },
  { key: 'amsterdam', name: "Amsterdam", y: 1609, lon: 4.9, lat: 52.37, what: "Bank Amsterdam, 1609" },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: "Inkuisisi Spanyol", y: 1478, lon: -5.98, lat: 37.39, text: "didirikan lewat bulla kepausan atas permintaan Ferdinand dan Isabella, 1478; pengadilan pertamanya bersidang di Sevilla, 1480" },
  { key: 'granada', name: "Jatuhnya Granada", y: 1492, lon: -3.6, lat: 37.18, text: "kerajaan Muslim terakhir di Spanyol jatuh; orang Yahudi yang menolak dibaptis diusir pada tahun yang sama" },
  { key: 'bologna', name: "Konkordat Bologna", y: 1516, lon: 11.34, lat: 44.49, text: "Paus Leo X mengizinkan Francis I menunjuk para uskup dan abbas Prancis" },
  { key: 'prince', name: "The Prince", y: 1513, lon: 11.25, lat: 43.77, text: "Machiavelli, yang tak lagi menjabat di Florence, menulis buku pegangan kekuasaannya (dicetak 1532)" },
  { key: 'supremacy', name: "Undang-Undang Supremasi", y: 1534, lon: -0.13, lat: 51.5, text: "Parlemen menjadikan Henry VIII pemimpin tertinggi Gereja Inggris" },
  { key: 'augsburg', name: "Perdamaian Augsburg", y: 1555, lon: 10.9, lat: 48.37, text: "setiap pangeran Jerman memilih Lutheran atau Katolik untuk wilayahnya" },
  { key: 'bodin', name: "Six Books karya Bodin", y: 1576, lon: 2.35, lat: 48.85, text: "Jean Bodin mendefinisikan kedaulatan: kekuasaan mutlak dan abadi suatu persemakmuran" },
  { key: 'nantes', name: "Edik Nantes", y: 1598, lon: -1.55, lat: 47.22, text: "Henry IV memberi kaum Huguenot kebebasan beribadah di tempat-tempat tertentu" },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: "Petrarca", text: "penyair dan sarjana yang memburu teks-teks Latin yang hilang" },
  { key: 'schism', a: 1378, b: 1417, name: "Skisma Besar", text: "dua, lalu tiga paus yang bersaing; berakhir di Konsili Konstanz" },
  { key: 'dome', a: 1420, b: 1436, name: "Kubah Brunelleschi", text: "kubah katedral Florence" },
  { key: 'bible', a: 1454, b: 1455, name: "Alkitab Gutenberg", text: "buku besar pertama yang dicetak dengan huruf logam lepas di Eropa" },
  { key: 'david', a: 1501, b: 1504, name: "David karya Michelangelo", text: "dipahat untuk republik Florence" },
  { key: 'sistine', a: 1508, b: 1512, name: "Langit-langit Sistina", text: "dilukis oleh Michelangelo untuk Paus Yulius II" },
  { key: 'utopia', a: 1516, b: 1516, name: "Utopia; Perjanjian Baru berbahasa Yunani", text: "Utopia karya Thomas More dan Perjanjian Baru berbahasa Yunani karya Erasmus" },
  { key: 'luther', a: 1517, b: 1521, name: "Luther", text: "Sembilan Puluh Lima Tesis, 1517; dikucilkan 1521" },
  { key: 'trent', a: 1545, b: 1563, name: "Konsili Trente", text: "Gereja Katolik menjawab kaum Protestan" },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: "Perang Seratus Tahun", text: "Inggris dan Prancis" },
  { key: 'plague', a: 1347, b: 1351, name: "Wabah Hitam", text: "mungkin sepertiga penduduk Eropa meninggal (perkiraan berbeda-beda)" },
  { key: 'const', a: 1453, b: 1453, name: "Jatuhnya Konstantinopel", text: "Utsmaniyah mengakhiri Kekaisaran Bizantium" },
  { key: 'columbus', a: 1492, b: 1493, name: "Kolumbus", text: "pelayaran pertama menyeberangi Atlantik, untuk Kastila" },
  { key: 'italian', a: 1494, b: 1559, name: "Perang-Perang Italia", text: "Prancis dan Spanyol berperang memperebutkan Italia" },
  { key: 'mexico', a: 1519, b: 1521, name: "Penaklukan Meksiko", text: "Cortés dan sekutu-sekutu pribuminya merebut Tenochtitlan" },
  { key: 'augsburg', a: 1555, b: 1555, name: "Perdamaian Augsburg", text: "para pangeran Jerman memilih agama wilayahnya" },
  { key: 'dutch', a: 1568, b: 1648, name: "Pemberontakan Belanda", text: "Belanda utara memisahkan diri dari Spanyol" },
  { key: 'thirty', a: 1618, b: 1648, name: "Perang Tiga Puluh Tahun", text: "diakhiri oleh Perdamaian Westfalen" },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: "mungkin sepertiga", constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: "Petrarca", life: '1304–1374', work: "mengumpulkan dan menyalin surat-surat Cicero; disebut bapak humanisme" },
  { name: "Leonardo Bruni", life: "sekitar 1370–1444", work: "kanselir Florence; History of the Florentine People; humanisme sipil" },
  { name: "Leon Battista Alberti", life: '1404–1472', work: "On Painting (1435): kaidah-kaidah perspektif" },
  { name: "Lorenzo Valla", life: "sekitar 1407–1457", work: "membuktikan bahwa Donasi Konstantinus adalah pemalsuan (1440)" },
  { name: "Marsilio Ficino", life: '1433–1499', work: "menerjemahkan Plato ke dalam bahasa Latin untuk keluarga Medici" },
  { name: "Pico della Mirandola", life: '1463–1494', work: "Oration on the Dignity of Man (1486)" },
  { name: "Baldassare Castiglione", life: '1478–1529', work: "The Book of the Courtier (1528)" },
];
export const ARTISTS = [
  { name: "Filippo Brunelleschi", life: '1377–1446', work: "kubah katedral Florence; memperagakan perspektif linear (sekitar 1415–1420)" },
  { name: "Donatello", life: "sekitar 1386–1466", work: "David perunggu, patung telanjang berdiri bebas pertama sejak zaman kuno" },
  { name: "Masaccio", life: '1401–1428', work: "The Holy Trinity (sekitar 1427), dilukis dengan perspektif yang ketat" },
  { name: "Leonardo da Vinci", life: '1452–1519', work: "The Last Supper (sekitar 1495–1498)" },
  { name: "Michelangelo", life: '1475–1564', work: "David (1501–1504); langit-langit Kapel Sistina (1508–1512)" },
  { name: "Raphael", life: '1483–1520', work: "The School of Athens (1509–1511), untuk Paus Yulius II" },
  { name: "Andrea Palladio", life: '1508–1580', work: "vila-vila berdasarkan model Romawi; The Four Books of Architecture (1570)" },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: "Firenze", side: 'it', lon: 11.25, lat: 43.77, who: "tempat bermulanya" },
  { key: 'n-venice', name: "Venesia", side: 'it', lon: 12.34, lat: 45.44, who: "para pencetak, pelukis, Aldine Press" },
  { key: 'n-rome', name: "Roma", side: 'it', lon: 12.48, lat: 41.9, who: "para paus Renaisans" },
  { key: 'n-bruges', name: "Brugge", side: 'no', lon: 3.22, lat: 51.21, who: "Jan van Eyck (wafat 1441): lukisan cat minyak, detail yang diamati dengan cermat" },
  { key: 'n-nuremberg', name: "Nuremberg", side: 'no', lon: 11.08, lat: 49.45, who: "Albrecht Dürer (1471–1528): ukiran dan cetakan kayu" },
  { key: 'n-rotterdam', name: "Rotterdam", side: 'no', lon: 4.48, lat: 51.92, who: "Erasmus (sekitar 1466–1536) lahir di sini" },
  { key: 'n-basel', name: "Basel", side: 'no', lon: 7.59, lat: 47.56, who: "Perjanjian Baru berbahasa Yunani karya Erasmus, dicetak oleh Froben, 1516" },
  { key: 'n-london', name: "London", side: 'no', lon: -0.13, lat: 51.5, who: "Thomas More, Utopia (1516)" },
  { key: 'n-antwerp', name: "Antwerpen", side: 'no', lon: 4.4, lat: 51.22, who: "Pieter Bruegel si Tua (sekitar 1525–1569): kehidupan petani" },
  { key: 'n-alcala', name: "Alcalá", side: 'no', lon: -3.36, lat: 40.48, who: "Universitas Kardinal Cisneros; Alkitab Poliglot Complutensian (dicetak 1514–1517)" },
  { key: 'n-bordeaux', name: "Bordeaux", side: 'no', lon: -0.58, lat: 44.84, who: "Montaigne, Essays (1580)" },
  { key: 'n-amsterdam', name: "Amsterdam", side: 'no', lon: 4.9, lat: 52.37, who: "Rembrandt (1606–1669): orang biasa dalam cahaya dan bayang-bayang" },
];
export const TRAVELS = [
  { key: 'durer', who: "Dürer", text: "Nuremberg ke Venesia, 1494–1495 (dan lagi 1505–1507)", pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: "Erasmus", text: "Italia, 1506–1509 (bersama pencetak Aldus di Venesia, 1508), lalu ke London, 1509", pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: "Para pencetak Jerman", text: "dari Rhineland ke Subiaco, dekat Roma, 1465: mesin cetak pertama di Italia", pal: 'blue', u: [0.6, 0.86],
    pts: [[8.27, 50.0], [8.6, 47.4], [9.6, 45.5], [11.2, 43.8], [13.1, 41.92]] },
];
export const travelU = (c, i) => { const [a, b] = TRAVELS[i].u; return smooth(a, b, frac(c / RUN)); };
export const travelWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const travelNow = c => { const u = frac(c / RUN); let k = 0; TRAVELS.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return TRAVELS[k]; };
export const ERASMUS = { folly: 1511, greekNT: 1516 };

// ---------- 1.4 printing: a hand press, one impression per cycle ----------
// phases of a cycle (fractions): ink the type, lay the sheet, run the bed in, pull the bar, run out, lift the sheet
export const PRESS = { cycle: 10, run: 40 };
export const pressU = c => frac(c / PRESS.cycle);
export const pressPhase = u => u < 0.18 ? "memberi tinta pada huruf" : u < 0.32 ? "meletakkan lembaran" : u < 0.42 ? "mendorong alas masuk" : u < 0.62 ? "menarik tuas" : u < 0.74 ? "menarik alas keluar" : "mengangkat lembaran yang sudah tercetak";
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: "Mainz", y: '1450s', who: "Johannes Gutenberg" }, { town: "Subiaco", y: '1465', who: "Sweynheym dan Pannartz, dari Jerman" },
  { town: "Roma", y: '1467', who: "mitra yang sama" }, { town: "Venesia", y: '1469', who: "Johann dari Speyer" },
  { town: "Paris", y: '1470', who: "sebuah mesin cetak di Sorbonne" }, { town: "Kraków", y: '1473', who: '' },
  { town: "Westminster", y: '1476', who: "William Caxton, pencetak pertama Inggris" }, { town: "Lisboa", y: '1489', who: '' },
];
export const PRINT = { bible: "sekitar 1455", towns: "sekitar 240 sampai 270", copies: "lebih dari 20 juta", impressions: "1,500 sampai 3,600", caxtonChaucer: "sekitar 1476" };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: "kompas magnetik", from: "Tiongkok (dipakai di laut sekitar 1100)", use: "arah haluan dalam cuaca apa pun" },
  { key: 'rudder', name: "kemudi tiang buritan", from: "Tiongkok lebih dulu; Eropa utara sekitar 1200", use: "mengemudikan lambung kapal besar dari buritan" },
  { key: 'lateen', name: "layar lateen", from: "Samudra Hindia dan Laut Tengah", use: "layar segitiga yang dapat berlayar lebih dekat ke arah angin" },
  { key: 'astrolabe', name: "astrolab dan kuadran", from: "astronomi Yunani, lalu Islam", use: "tinggi matahari atau Bintang Utara: garis lintang" },
  { key: 'portolan', name: "peta portolan", from: "para pembuat peta Mediterania, sejak akhir 1200-an", use: "pesisir, pelabuhan, dan arah kompas" },
  { key: 'guns', name: "senjata api dan mesiu", from: "mesiu dari Tiongkok; meriam cor di Eropa", use: "daya tembak di laut dan terhadap benteng" },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: "Bartolomeu Dias", pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: "mengitari Tanjung Harapan",
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: "Christopher Columbus", pow: "Kastilia", side: 'ib', years: '1492–1493', y: 1492, what: "mencapai Karibia, berlayar ke barat menuju Asia",
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: "John Cabot", pow: "Inggris", side: 'at', years: '1497', y: 1497, what: "tiba di Newfoundland atau Cape Breton",
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: "Vasco da Gama", pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: "berlayar mengitari Afrika ke Kalikut, India",
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: "Pedro Álvares Cabral", pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: "bertujuan ke India, mendarat di Brasil",
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: "Ferdinand Magellan dan Juan Sebastián Elcano", pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: "pelayaran pertama keliling dunia",
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: "Jacques Cartier", pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: "berlayar menyusuri Sungai Santo Lawrence",
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: "Henry Hudson", pow: "Perusahaan Hindia Timur Belanda", side: 'at', years: '1609', y: 1609, what: "mencari jalur ke Asia; berlayar menyusuri Sungai Hudson",
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: "Hispaniola dan Kuba", d0: 1493, d1: 1514, seed: [-70, 19], where: t => ["Kuba", "Haiti", "Rep. Dominika", "Jamaika", "Puerto Riko"].includes(t.country) },
  { side: 'ib', name: "Spanyol Baru", d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ["Guatemala", "El Salvador", "Honduras", "Nikaragua", "Kosta Rika", "Panama"].includes(t.country) },
  { side: 'ib', name: "Peru", d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ["Peru", "Ekuador", "Bolivia", "Kolombia", "Venezuela"].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: "Río de la Plata", d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: "Filipina", d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: "Florida", d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: "Prancis Baru", d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: "Virginia", d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: "New England", d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: "Belanda Baru", d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: "Jawa Belanda", d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: "Elmina", y: 1482, lon: -1.35, lat: 5.1 }, { name: "Luanda", y: 1576, lon: 13.2, lat: -8.8 }, { name: "Mozambik", y: 1507, lon: 40.7, lat: -15.0 },
  { name: "Goa", y: 1510, lon: 73.8, lat: 15.5 }, { name: "Malaka", y: 1511, lon: 102.25, lat: 2.2 }, { name: "Hormuz", y: 1515, lon: 56.3, lat: 27.1 },
  { name: "Makau", y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: "Perusahaan Hindia Timur Inggris", y: 1600 }, { name: "Perusahaan Hindia Timur Belanda (VOC)", y: 1602 }, { name: "Perusahaan Hindia Barat Belanda", y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: "tomat", to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: "kentang", to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: "kuda", to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: "babi", to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: "jagung", to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: "cacar", to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: "kalkun", to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: "Lisboa", sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: "Sevilla", sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: "Antwerpen", sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: "Amsterdam", sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: "London", sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: "Bristol", sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: "Venesia", sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: "Genoa", sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: "mungkin 90 persen", within: "sekitar satu abad", mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: "Afrika Tengah bagian barat (Luanda)", to: "Brasil (Salvador)", period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: "Teluk Benin", to: "Brasil (Pernambuco)", period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: "Pantai Emas (Elmina)", to: "Amerika Spanyol (Cartagena)", period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: "Senegambia", to: "Karibia (Hispaniola)", period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: "pesisir gula Brasil", d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: "Karibia Spanyol", d0: 1510, seed: [-70, 19], where: t => ["Kuba", "Haiti", "Rep. Dominika", "Jamaika", "Puerto Riko"].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ["biji-bijian musim dingin (gandum atau gandum hitam)", "tanaman musim semi (jelai, haver, kacang polong, kacang-kacangan)", 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: "pembukuan berpasangan", when: "pedagang Italia; dicetak oleh Luca Pacioli, 1494" },
  { name: "Bank Medici", when: "1397–1494, cabang dari London hingga Roma" },
  { name: "Firma Fugger", when: "Augsburg; Jakob Fugger (1459–1525) meminjamkan uang kepada keluarga Habsburg" },
  { name: "Bursa Antwerpen", when: "gedung bursa barunya, 1531" },
  { name: "Perusahaan Hindia Timur Inggris", when: "mendapat piagam 1600" },
  { name: "Perusahaan Hindia Timur Belanda", when: "mendapat piagam 1602; sahamnya diperdagangkan di Amsterdam" },
  { name: "Bank Amsterdam", when: "didirikan 1609" },
];
export const ECON = { priceRise: "kira-kira enam kali lipat", priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: "pertengahan dua puluhan" };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: "teks klasik ditemukan kembali", sub: "perburuan Petrarca; sarjana Yunani setelah 1453" },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: "negara-kota yang kaya dan saling bersaing", sub: "para pelindung: keluarga Medici, para paus" },
  { key: 'press', col: 0, row: 2, chain: 'red', name: "mesin cetak", sub: "Mainz, 1450-an" },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: "para perantara perdagangan rempah-rempah", sub: "Venesia dan pedagang Muslim mengambil keuntungannya" },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: "monarki-monarki baru bersaing", sub: "emas, kemuliaan, Tuhan" },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: "kapal dan instrumen", sub: "karavel, kompas, astrolab, senjata api" },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: "Renaisans", sub: "humanisme; naturalisme dalam seni" },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: "Zaman Penjelajahan", sub: "pelayaran, imperium, perdagangan" },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: "Reformasi", sub: "Para humanis Kristen membaca Alkitab dalam bahasa Yunani dan mengkritik Gereja" },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: "gagasan sekuler tentang negara", sub: "Machiavelli, Bodin" },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: "Pertukaran Kolumbus", sub: "tanaman, hewan, penyakit" },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: "perdagangan budak Atlantik", sub: "untuk perkebunan" },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: "kekuatan bergeser ke Atlantik", sub: "Antwerpen, Amsterdam, London" },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
