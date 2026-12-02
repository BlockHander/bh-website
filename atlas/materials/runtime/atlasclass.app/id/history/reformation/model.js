// Age of Reformation, c. 1450–1648: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard textbook
// chronology. The Thirty Years' War's toll: Britannica ("The Thirty Years' War and the Peace of Westphalia": a fall of
// 15–20 percent, from about 20 million to 16 or 17 million). Witch trials: Brian Levack, The Witch-Hunt in Early Modern
// Europe, 3rd ed. (2006): about 90,000 prosecutions and 45,000 executions, about three-quarters of the accused women.
// Luther in print: Mark U. Edwards Jr., Printing, Propaganda, and Martin Luther (1994). The territories are schematic:
// the official faith of each ruler, by modern country and a few lines of latitude and longitude, each spreading from a
// seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1648, examShare: '10–15%' };
export const TOPICS = [
  ['2.1', "Menempatkan Tantangan dan Perkembangan Abad ke-16 dan ke-17 dalam Konteks"], ['2.2', "Luther dan Reformasi Protestan"],
  ['2.3', "Reformasi Protestan berlanjut"], ['2.4', "Perang-perang agama"], ['2.5', "Reformasi Katolik"],
  ['2.6', "Masyarakat dan politik abad ke-16"], ['2.7', "Seni abad ke-16: Manierisme dan seni Barok"],
  ['2.8', "Kausalitas pada Zaman Reformasi dan perang-perang agama"],
];

// ---------- the dates the pages quote ----------
export const LUTHER = { born: 1483, theses: 1517, leipzig: 1519, treatises: 1520, bull: 1520, excommunicated: 1521, worms: 1521, testament: 1522, bible: 1534, married: 1525, died: 1546 };
export const GERMANY = { peasants: [1524, 1525], twelveArticles: 1525, confession: 1530, schmalkaldic: 1531, war: [1546, 1547], muhlberg: 1547, augsburg: 1555 };
export const SWISS = { zurich: 1523, kappel: 1531, marburg: 1529, institutes: 1536, geneva: 1541, ordinances: 1541, servetus: 1553, calvinDied: 1564, grebel: 1525, schleitheim: 1527, munster: [1534, 1535] };
export const ENGLAND = { supremacy: 1534, dissolution: [1536, 1541], prayerBook: 1549, mary: [1553, 1558], settlement: 1559, articles: 1563, scotland: 1560, tyndale: 1526, kingJames: 1611 };
export const FRANCE = { placards: 1534, vassy: 1562, wars: [1562, 1598], bartholomew: 1572, henrys: [1585, 1589], henry4: 1589, converts: 1593, nantes: 1598, henry4Died: 1610 };
export const HABSBURG = { charlesEmperor: 1519, charlesAbdicates: 1556, spain: 1516, pavia: 1525, mohacs: 1526, sackRome: 1527, vienna: 1529, cateau: 1559, lepanto: 1571, armada: 1588, portugal: [1580, 1640] };
export const DUTCH = { revolt: 1568, brill: 1572, utrecht: 1579, abjuration: 1581, truce: [1609, 1621], recognized: 1648 };
export const POLAND = { warsaw: 1573 };
export const THIRTY = { prague: 1618, whiteMountain: 1620, danish: [1625, 1629], restitution: 1629, gustavus: 1630, breitenfeld: 1631, lutzen: 1632, nordlingen: 1634, praguePeace: 1635, france: 1635, rocroi: 1643, westphalia: 1648 };
export const CATHOLIC = { consilium: 1537, ursulines: 1535, jesuits: 1540, inquisition: 1542, index: 1559, tridentineIndex: 1564, teresa: 1562, xavier: 1542, japan: 1549, gesu: 1584 };
export const SOCIETY = { pizan: 1405, malleus: 1486, carolina: 1532, poorLaw: 1601, bruegel: 1559 };
export const ART = [
  { key: 'parmigianino', who: "Parmigianino", what: "Madonna dengan Leher Panjang", when: "c. 1535–1540", style: 'Mannerist' },
  { key: 'greco', who: "El Greco", what: "Penguburan Count Orgaz", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "Caravaggio", what: "Panggilan Santo Matius", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "Artemisia Gentileschi", what: "Judith Memenggal Holofernes", when: "c. 1620", style: 'Baroque' },
  { key: 'rubens', who: "Peter Paul Rubens", what: "siklus Marie de’ Medici", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "Gian Lorenzo Bernini", what: "baldakin Basilika Santo Petrus", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "Gian Lorenzo Bernini", what: "Ekstasi Santa Teresa", when: '1647–1652', style: 'Baroque' },
];
export const art = k => ART.find(a => a.key === k);

// ---------- the war's toll in the Holy Roman Empire (Britannica), and the witch trials (Levack) ----------
export const TOLL = { before: 20, after: [16, 17], pct: [15, 20] };   // million people; percent
export const WITCH = { peak: [1580, 1650], tried: 90000, executed: 45000, women: 0.75, oldExecuted: 60000 };
export const PRINT = { rivals: 17, span: [1518, 1525] };   // Edwards: Luther's German works outnumbered those of the next 17 publicists combined

// ---------- the map tiles ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
const sparse = t => (t.r + 2 * t.c) % 3 === 0;   // every third tile: a mixed land (nobles, towns, pockets), drawn scattered
const westGer = t => t.lon < 8.6 && t.lat < 52.6;   // the Rhineland prince-bishops: Cologne, Trier, Mainz, Münster
const transyl = t => t.country === 'Romania' && t.lat >= 45.6 && t.lon < 25.8;
const crimea = t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5;
const palat = t => t.country === 'Germany' && IN(t, 7.5, 8.95, 49, 50.1);
const franche = t => t.country === 'France' && IN(t, 5.2, 7.2, 46.2, 47.9);
const milan = t => t.country === 'Italy' && IN(t, 8.5, 10.4, 44.7, 46.6);
const naples = t => t.country === 'Italy' && ((t.lat < 41.9 && t.lon > 13.3) || (t.lat < 41.2 && t.lon > 12.5) || t.lat < 38.4 || (t.lon < 10 && t.lat < 41.4));   // with Sicily and Sardinia
const royalHungary = t => ["Slovakia", "Kroasia"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "Protestan", title: "Gereja Protestan", sub: "ditetapkan wilayah demi wilayah sejak 1517" },
  cath: { name: "Katolik", title: "Gereja Katolik", sub: "seluruh Susunan Kristen Barat pada 1500" },
  orth: { name: "Ortodoks", title: "Kristen Ortodoks", sub: "Muscovy, dan umat Kristen di bawah pemerintahan Ottoman" },
  islam: { name: "Muslim", title: "Wilayah Ottoman dan Muslim", sub: "kekaisaran sultan dan Afrika Utara" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "Sachsen dan Jerman utara", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "Prusia Ducal", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "Zürich, Bern, Basel, dan Jenewa", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "Livonia (Riga, Tallinn)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("Estonia", "Latvia") },
  { creed: 'prot', name: "Swedia dan Finlandia", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("Swedia", "Finlandia") },
  { creed: 'prot', name: "Württemberg dan Palatinat", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "Inggris dan Wales", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "Denmark dan Norwegia", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("Denmark", "Norwegia") },
  { creed: 'prot', name: "Skotlandia", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "Republik Belanda", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Belanda") },
  { creed: 'prot', name: "Bohemia", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "Bangsawan Austria", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "Prancis Huguenot", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "Bangsawan Polandia dan Lituania", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "Lituania"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "Transilvania dan Hungaria timur", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "Susunan Kristen Barat", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "Portugal", 'France', 'Italy', 'Belgium', "Belanda", "Irlandia", 'Germany', 'Austria', 'Switzerland', 'Czechia', "Slovakia", 'Poland', "Lituania", "Latvia", "Estonia", 'United Kingdom', "Denmark", "Norwegia", "Swedia", "Finlandia", "Kroasia", "Slovenia", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "Wilayah Ortodoks", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "Belarus", 'Ukraine', 'Moldova', 'Romania', "Bulgaria", "Serbia", "Makedonia", 'Greece', "Montenegro", "Georgia", "Armenia", "Siprus", "Siprus Utara"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "Wilayah Muslim", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "Albania", "Bosnia-Herz.", "Kosovo", "Maroko", 'Algeria', "Tunisia", "Suriah", "Lebanon", "Yordania", "Irak", 'Iran', "Azerbaijan", "Kazakhstan"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "Roma", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "Wittenberg", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "Zürich", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "Jenewa", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "Trento", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "Augsburg", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "Münster", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "Habsburg", title: "Wilayah Habsburg", sub: "Warisan Charles V, kaisar 1519–1556" },
  fra: { name: 'France', title: "Kerajaan Prancis", sub: "raja-raja Valois, saingan Habsburg" },
  ott: { name: "Utsmaniyah", title: "Kesultanan Utsmaniyah", sub: "Süleyman I, sultan 1520–1566" },
};
export const RULE = [
  { pow: 'hab', name: "Austria (tanah turun-temurun Habsburg)", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "Slovenia") },
  { pow: 'hab', name: "Belanda Burgundi", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("Belanda", 'Belgium') },
  { pow: 'hab', name: "Franche-Comté", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "Spanyol, Napoli, Sisilia, dan Sardinia", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "Bohemia dan Hungaria Kerajaan", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "Milan", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "Bretagne", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "Anatolia, Thrace, Yunani, dan Bulgaria", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "Bulgaria", "Makedonia"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "Serbia, Bosnia, dan Albania", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("Serbia", "Kosovo", "Bosnia-Herz.", "Albania", "Montenegro") },
  { pow: 'ott', name: "Krimea (khanat bawahan)", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "Wallachia dan Moldavia (negara bawahan)", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "Anatolia timur dan Suriah", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "Suriah", "Lebanon", "Yordania"].includes(t.country) },
  { pow: 'ott', name: "Aljir", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "Rhodes", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "Hungaria tengah", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "Irak", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("Irak") },
  { pow: 'ott', name: "Transilvania (sebuah vasal)", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "Worms", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "Luther di hadapan kaisar" },
  { key: 'pavia', name: "Pavia", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "Pasukan Charles V menawan Francis I" },
  { key: 'mohacs', name: "Mohács", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "Süleyman menghancurkan tentara Hungaria" },
  { key: 'rome', name: "Roma", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "Pasukan Charles V yang tak dibayar menjarah kota itu" },
  { key: 'vienna', name: "Wina", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "pengepungan Ottoman gagal" },
];
export const ctxEvent = y => { let e = null; for (const v of CTX_SITES) if (v.y <= y + 1e-6) e = v; return e; };
export const ruledNow = (pow, y) => RULE.filter(r => r.pow === pow && r.d0 > CTX.from && r.d0 <= y).map(r => r.name);

// ---------- 2.2 Luther: the indulgence, the theses, the press ----------
export const PRESS = { run: 24, coins: 3, sheets: 6 };   // three coins drop each run; the press pulls a sheet every 4 s
export const coinU = (c, k) => frac(PRESS.coins * c / PRESS.run + k / PRESS.coins);
export const pullU = c => frac(PRESS.sheets * c / PRESS.run);
export const sheetU = (c, k) => frac(c / PRESS.run + k / PRESS.sheets);
// the year shown: 1517 → 1525 over the run, the pamphlets multiplying
export const pressYear = c => LUTHER.theses + (PRINT.span[1] - LUTHER.theses) * arc(frac(c / PRESS.run), 0.04, 0.85, 0.92);
export const DOCTRINE = [
  { key: 'faith', name: "Keselamatan hanya melalui iman", old: "iman dan perbuatan baik, bersama sakramen" },
  { key: 'scripture', name: "Hanya Kitab Suci", old: "Kitab Suci dan tradisi Gereja, ditafsirkan oleh paus dan konsili" },
  { key: 'priesthood', name: "Imamat semua orang percaya", old: "imam dikhususkan, menjadi perantara rahmat" },
  { key: 'sacraments', name: "Dua sakramen: baptisan dan perjamuan", old: "tujuh sakramen" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "Lutheran", title: "Gereja-gereja Lutheran", sub: "Jerman, Skandinavia, Baltik" },
  ref: { name: "Reformasi", title: "Gereja-gereja Reformasi (Calvinis)", sub: "dari Zürich dan Jenewa ke luar" },
  ang: { name: "Anglikan", title: "Gereja Inggris (Church of England)", sub: "raja sebagai gubernur tertingginya" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "Sachsen dan Jerman utara", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "Prusia Ducal", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "Livonia", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("Estonia", "Latvia") },
  { br: 'lut', name: "Swedia dan Finlandia", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("Swedia", "Finlandia") },
  { br: 'lut', name: "Württemberg", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "Denmark dan Norwegia", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("Denmark", "Norwegia") },
  { br: 'ref', name: "Zürich, Bern, Basel, dan Jenewa", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "Transilvania dan Hungaria timur", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "Bangsawan Polandia dan Lituania", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "Lituania"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "kaum Huguenot di Prancis", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "Skotlandia", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "Palatinat", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "Republik Belanda", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Belanda") },
  { br: 'ang', name: "Inggris dan Wales", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "Wittenberg", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "Zürich", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "baptisan dewasa yang pertama", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "Schleitheim", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "Münster", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "Jenewa", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "Edinburgh", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "Warsawa", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "Habsburg", title: "Wilayah Habsburg", sub: "Cabang Spanyol dan Austria, pembela kesatuan Katolik" },
  dut: { name: "Belanda", title: "Republik Belanda", sub: "pemberontak terhadap Philip II sejak 1568, merdeka 1648" },
  ott: { name: "Utsmaniyah", title: "Kesultanan Utsmaniyah", sub: "berperang melawan Habsburg di darat dan laut" },
};
export const WAR_RULE = [
  { side: 'hab', name: "Spanyol, Napoli, Sisilia, Sardinia, dan Milan", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "Belanda Spanyol dan Franche-Comté", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "Belanda bagian utara", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("Belanda") },
  { side: 'hab', name: "Portugal", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("Portugal") },
  { side: 'hab', name: "Austria, Bohemia, dan Hungaria Kerajaan", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "Slovenia", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "Provinsi-Provinsi Bersatu", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Belanda") },
  { side: 'ott', name: "wilayah Utsmaniyah", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "Bulgaria", "Makedonia", "Serbia", "Kosovo", "Bosnia-Herz.", "Albania", "Montenegro", "Suriah", "Lebanon", "Yordania", "Irak"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "Siprus", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("Siprus", "Siprus Utara") },
  { side: 'ott', name: "Tunis", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("Tunisia") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "Vassy", lon: 4.95, lat: 48.5, win: null, war: "perang-perang agama Prancis", note: "Orang-orang Duke of Guise membunuh kaum Huguenot yang sedang beribadah; perang-perang agama Prancis dimulai" },
  { key: 'heiligerlee', y: 1568, name: "Heiligerlee", lon: 7.0, lat: 53.15, win: 'pro', war: "Pemberontakan Belanda", note: "Pemberontak Louis dari Nassau mengalahkan pasukan Spanyol: kemenangan pertama Pemberontakan Belanda" },
  { key: 'lepanto', y: 1571, name: "Lepanto", lon: 21.0, lat: 38.25, win: 'cat', war: "Perang Habsburg–Ottoman", note: "kapal-kapal galai Liga Suci, dipimpin Spanyol dan Venesia, menghancurkan armada Ottoman" },
  { key: 'bartholomew', y: 1572, name: "Hari Santo Bartolomeus", lon: 2.35, lat: 48.86, win: null, war: "perang-perang agama Prancis", note: "Massa Katolik, yang dipicu istana, membantai kaum Huguenot di Paris lalu di provinsi-provinsi" },
  { key: 'armada', y: 1588, name: "Armada", lon: 1.6, lat: 50.9, win: 'pro', war: "Perang Inggris–Spanyol", note: "Armada Philip II gagal membawa pasukan ke Inggris dan hancur dalam perjalanan pulang mengitari Skotlandia dan Irlandia" },
  { key: 'nantes', y: 1598, name: "Nantes", lon: -1.55, lat: 47.22, win: null, war: "perang-perang agama Prancis", note: "Edik Henry IV memberi kaum Huguenot kebebasan beribadah di tempat-tempat tertentu dan kota-kota berbenteng" },
  { key: 'prague', y: 1618, name: "Praha", lon: 14.42, lat: 50.09, win: null, war: "Perang Tiga Puluh Tahun", note: "Para bangsawan Protestan Bohemia melempar dua wakil kaisar dan sekretaris mereka dari jendela Istana Praha: pemberontakan dimulai" },
  { key: 'whitemountain', y: 1620, name: "Gunung Putih", lon: 14.32, lat: 50.08, win: 'cat', war: "Perang Tiga Puluh Tahun", note: "pasukan kekaisaran dan Liga Katolik menghancurkan pemberontak Bohemia; Bohemia dijadikan Katolik kembali" },
  { key: 'lutter', y: 1626, name: "Lutter", lon: 10.27, lat: 51.98, win: 'cat', war: "Perang Tiga Puluh Tahun", note: "Pasukan Liga Katolik pimpinan Tilly mengalahkan Christian IV dari Denmark" },
  { key: 'breitenfeld', y: 1631, name: "Breitenfeld", lon: 12.37, lat: 51.4, win: 'pro', war: "Perang Tiga Puluh Tahun", note: "Gustavus Adolphus dari Swedia, yang sebagian dibayar oleh Prancis Katolik, menghancurkan Tilly" },
  { key: 'lutzen', y: 1632, name: "Lützen", lon: 12.14, lat: 51.24, win: 'pro', war: "Perang Tiga Puluh Tahun", note: "Swedia mengalahkan Wallenstein, tetapi Gustavus Adolphus tewas" },
  { key: 'nordlingen', y: 1634, name: "Nördlingen", lon: 10.49, lat: 48.85, win: 'cat', war: "Perang Tiga Puluh Tahun", note: "Pasukan Spanyol dan kekaisaran menghancurkan tentara Swedia; Prancis terang-terangan memasuki perang pada 1635" },
  { key: 'rocroi', y: 1643, name: "Rocroi", lon: 4.52, lat: 49.93, win: 'pro', war: "Perang Prancis-Spanyol", note: "Prancis Katolik mengalahkan infanteri Spanyol: sebuah kekuatan Katolik mengalahkan Habsburg" },
  { key: 'westphalia', y: 1648, name: "Westfalen", lon: 7.85, lat: 52.12, win: null, war: "Perang Tiga Puluh Tahun", note: "perjanjian yang ditandatangani di Münster dan Osnabrück mengakhiri Perang Tiga Puluh Tahun dan Perang Delapan Puluh Tahun" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "13 Desember 1545", closed: "4 Desember 1563" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "Paul III" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "Julius III" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "Pius IV" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "Kitab Suci dan tradisi; Vulgata Latin sebagai Alkitab yang berwenang" },
  { s: 6, y: 1547.03, name: "Pembenaran: oleh kasih karunia Allah, diterima dalam iman dan diwujudkan dalam perbuatan baik" },
  { s: 7, y: 1547.17, name: "Tujuh sakramen" },
  { s: 13, y: 1551.78, name: "Ekaristi: transubstansiasi" },
  { s: 22, y: 1562.7, name: "Misa sebagai kurban" },
  { s: 23, y: 1563.54, name: "Seminari di setiap keuskupan untuk melatih imam" },
  { s: 25, y: 1563.92, name: "Api penyucian, orang kudus, gambar suci, dan indulgensi (penyalahgunaan penjualan dikecam)" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["Asia (Goa 1542, Jepang 1549)", "Benua Amerika", "Eropa Protestan"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "musim dingin: memintal dan mengirik di dalam ruangan" }, { a: 1.2, b: 2, name: "Karnaval, sebelum Prapaskah" }, { a: 2, b: 3.4, name: "Prapaskah: berpuasa, tanpa pesta" },
  { a: 3.4, b: 5.5, name: "Paskah dan musim menabur" }, { a: 5.5, b: 6, name: "api unggun Malam Santo Yohanes (Midsummer)" }, { a: 6, b: 7, name: "memanen jerami" },
  { a: 7, b: 9, name: "panen" }, { a: 9, b: 10.5, name: "pesta panen dan hari santo pelindung paroki" }, { a: 10.5, b: 12, name: "Adven, lalu Natal" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "Golongan pertama: klerus", n: 2, note: "pengadilan gereja, persepuluhan, pembebasan dari banyak pajak" },
  { key: 'nobles', name: "Golongan kedua: kaum bangsawan", n: 4, note: "tanah, gelar, jabatan, pembebasan dari pajak langsung" },
  { key: 'commons', name: "Golongan ketiga: semua orang lainnya", n: 9, note: "petani (sebagian besar), pengrajin, pedagang: merekalah yang membayar pajak" },
];

// ---------- 2.7 art: Renaissance balance, Mannerist distortion, Baroque drama ----------
export const ARTS = { run: 24 };
export const stretch = c => sweep(c, 1, 1.55, ARTS.run);   // the Mannerist figure elongates and returns
export const twist = c => sweep(c, 0, 0.9, ARTS.run);       // and twists
export const rise = c => arc(frac(c / ARTS.run), 0.05, 0.6, 0.9);   // the baldachin's canopy comes down onto its columns

// ---------- 2.8 causation: causes, the Reformation, its effects ----------
export const CAUSE = { run: 24, pulses: 3 };
// col: 0 the long-term causes, 1 the break, 2 the effects, 3 the outcome. kind: 'rel' (red) religious, 'pol' (blue) political and economic
export const NODES = [
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "Penyalahgunaan di Gereja", note: "indulgensi, simoni, klerus yang absen dan duniawi, paus-paus Renaisans" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "Humanisme Kristen", note: "Perjanjian Baru berbahasa Yunani karya Erasmus (1516): kembali ke sumber-sumbernya" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "Mesin cetak", note: "pamflet murah dan Alkitab berbahasa daerah menyebarkan gagasan dengan cepat" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "Ambisi para pangeran", note: "tanah gereja, pendapatan, dan kemerdekaan dari kaisar dan paus" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "Saingan Habsburg", note: "Prancis dan Ottoman mencegah Charles V menghancurkan kaum Lutheran" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "Putusnya Luther dengan Gereja, 1517–1521", note: "tesis-tesis, risalah-risalah 1520, Sidang Worms" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "Gereja negara", note: "pangeran, raja, dan dewan kota mengambil alih urusan agama" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "Kaum radikal dan pemberontakan", note: "Anabaptis; Perang Petani, 1524–1525" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "Reformasi Katolik", note: "Trente dan kaum Yesuit: pembaruan yang mengukuhkan perpecahan" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "Perang-perang agama", note: "Prancis, Belanda, Perang Tiga Puluh Tahun" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "Westfalen, 1648", note: "negara berdaulat; berakhirnya cita-cita satu Susunan Kristen" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
