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
  ['2.1', "Contexto de los desafíos y desarrollos de los siglos 16 y 17"], ['2.2', "Lutero y la Reforma protestante"],
  ['2.3', "Continúa la reforma protestante"], ['2.4', "Guerras de religión"], ['2.5', "La Reforma católica"],
  ['2.6', "Sociedad y política del siglo 16"], ['2.7', "Arte del siglo 16: manierismo y arte barroco"],
  ['2.8', "La causalidad en la Era de la Reforma y las guerras de religión"],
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
  { key: 'parmigianino', who: "Parmigianino", what: "La Virgen del cuello largo", when: "c. 1535–1540", style: 'Mannerist' },
  { key: 'greco', who: "El Greco", what: "El entierro del conde de Orgaz", when: '1586–1588', style: 'Mannerist' },
  { key: 'caravaggio', who: "Caravaggio", what: "La vocación de san Mateo", when: '1599–1600', style: 'Baroque' },
  { key: 'gentileschi', who: "Artemisia Gentileschi", what: "Judit decapitando a Holofernes", when: "c. 1620", style: 'Baroque' },
  { key: 'rubens', who: "Pedro Pablo Rubens", what: "el ciclo de María de Médicis", when: '1622–1625', style: 'Baroque' },
  { key: 'bernini', who: "Gian Lorenzo Bernini", what: "el baldaquino de San Pedro", when: '1623–1634', style: 'Baroque' },
  { key: 'teresa', who: "Gian Lorenzo Bernini", what: "El éxtasis de santa Teresa", when: '1647–1652', style: 'Baroque' },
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
const royalHungary = t => ["Eslovaquia", "Croacia"].includes(t.country) || (t.country === 'Hungary' && (t.lon < 17.8 || t.lat >= 47.9));
const otHungary = t => t.country === 'Hungary' && !royalHungary(t);
const prussia = t => (t.country === 'Poland' && IN(t, 19.2, 22.9, 53.4, 56)) || (t.country === 'Russia' && t.lon < 23);

// the cover: the official faith of each land, 1500–1648 (creed keys: prot red, cath blue, orth dark, islam dark)
export const CONF = { run: 36, from: 1500, to: 1648 };
export const confYear = c => CONF.from + (CONF.to - CONF.from) * arc(frac(c / CONF.run));
export const CREEDS = {
  prot: { name: "Protestante", title: "Iglesias protestantes", sub: "establecida tierra por tierra desde 1517" },
  cath: { name: "Católico", title: "La Iglesia católica", sub: "toda la cristiandad occidental en 1500" },
  orth: { name: "Ortodoxos", title: "Cristianismo ortodoxo", sub: "Moscovia, y los cristianos bajo dominio otomano" },
  islam: { name: "Musulmán", title: "Tierras otomanas y musulmanas", sub: "el imperio del sultán y el norte de África" },
};
// mixed: the Protestants were a minority or a nobility among Catholics, so both show (the Protestant tiles scattered)
export const FAITHS = [
  { creed: 'prot', name: "Sajonia y el norte de Alemania", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { creed: 'prot', name: "Prusia Ducal", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { creed: 'prot', name: "Zúrich, Berna, Basilea y Ginebra", d0: 1523, d1: 1536, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { creed: 'prot', name: "Livonia (Riga, Tallin)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("Estonia", "Letonia") },
  { creed: 'prot', name: "Suecia y Finlandia", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("Suecia", "Finlandia") },
  { creed: 'prot', name: "Wurtemberg y el Palatinado", d0: 1534, d1: 1563, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) },
  { creed: 'prot', name: "Inglaterra y Gales", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'prot', name: "Dinamarca y Noruega", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("Dinamarca", "Noruega") },
  { creed: 'prot', name: "Escocia", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'prot', name: "la República de los Países Bajos", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Países Bajos") },
  { creed: 'prot', name: "Bohemia", d0: 1520, d1: 1550, e0: 1620, e1: 1627, seed: [14.42, 50.09], where: is('Czechia') },
  { creed: 'prot', name: "Nobles austriacos", mixed: true, d0: 1525, d1: 1560, e0: 1598, e1: 1628, seed: [16.37, 48.21], where: t => t.country === 'Austria' && sparse(t) },
  { creed: 'prot', name: "La Francia hugonota", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { creed: 'prot', name: "Nobles polacos y lituanos", mixed: true, d0: 1548, d1: 1573, e0: 1600, e1: 1648, seed: [21.01, 52.23], where: t => ['Poland', "Lituania"].includes(t.country) && !prussia(t) && sparse(t) },
  { creed: 'prot', name: "Transilvania y el este de Hungría", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { creed: 'cath', name: "Cristiandad occidental", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => ['Spain', "Portugal", 'France', 'Italy', 'Belgium', "Países Bajos", "Irlanda", 'Germany', 'Austria', 'Switzerland', 'Czechia', "Eslovaquia", 'Poland', "Lituania", "Letonia", "Estonia", 'United Kingdom', "Dinamarca", "Noruega", "Suecia", "Finlandia", "Croacia", "Eslovenia", 'Hungary'].includes(t.country) || prussia(t) || transyl(t) },
  { creed: 'orth', name: "Tierras ortodoxas", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => (['Russia', "Bielorrusia", 'Ukraine', 'Moldova', 'Romania', "Bulgaria", "Serbia", "Macedonia", 'Greece', "Montenegro", "Georgia", "Armenia", "Chipre", "Chipre del Norte"].includes(t.country) && !prussia(t) && !transyl(t) && !crimea(t)) },
  { creed: 'islam', name: "Tierras musulmanas", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "Albania", "Bosnia y Herz.", "Kosovo", "Marruecos", 'Algeria', "Túnez", "Siria", "Líbano", "Jordania", "Irak", 'Iran', "Azerbaiyán", "Kazajistán"].includes(t.country) || crimea(t) },
];
export const CONF_SITES = [
  { key: 'rome', name: "Roma", y: 1400, lon: 12.5, lat: 41.9, creed: 'cath' },
  { key: 'wittenberg', name: "Wittenberg", y: 1517, lon: 12.65, lat: 51.87, creed: 'prot' },
  { key: 'zurich', name: "Zúrich", y: 1523, lon: 8.54, lat: 47.37, creed: 'prot' },
  { key: 'geneva', name: "Ginebra", y: 1541, lon: 6.14, lat: 46.2, creed: 'prot' },
  { key: 'trent', name: "Trento", y: 1545, lon: 11.12, lat: 46.07, creed: 'cath' },
  { key: 'augsburg', name: "Augsburgo", y: 1555, lon: 10.9, lat: 48.37, creed: 'cath' },
  { key: 'munster', name: "Münster", y: 1648, lon: 7.63, lat: 51.96, creed: 'cath' },
];
export const FAITH_NOW = y => FAITHS.filter(r => r.creed === 'prot' && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);
export const protLost = y => FAITHS.filter(r => r.creed === 'prot' && r.e0 !== undefined && r.e0 <= y).map(r => r.name);

// ---------- 2.1 the political map: Charles V's inheritance, France, and the Ottomans, 1480–1560 ----------
export const CTX = { run: 36, from: 1480, to: 1560 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run));
export const POWERS = {
  hab: { name: "Habsburgo", title: "Las tierras de los Habsburgo", sub: "La herencia de Carlos V, emperador 1519–1556" },
  fra: { name: 'France', title: "El Reino de Francia", sub: "los reyes Valois, rivales de los Habsburgo" },
  ott: { name: "Otomano", title: "El Imperio otomano", sub: "Solimán I, sultán 1520–1566" },
};
export const RULE = [
  { pow: 'hab', name: "Austria (las tierras hereditarias de los Habsburgo)", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: is('Austria', "Eslovenia") },
  { pow: 'hab', name: "los Países Bajos borgoñones", d0: 1482, d1: 1483, seed: [4.35, 50.85], where: is("Países Bajos", 'Belgium') },
  { pow: 'hab', name: "Franco Condado", d0: 1493, d1: 1494, seed: [6.02, 47.24], where: franche },
  { pow: 'hab', name: "España, Nápoles, Sicilia y Cerdeña", d0: 1516, d1: 1518, seed: [-4.72, 41.65], where: t => t.country === 'Spain' || naples(t) },
  { pow: 'hab', name: "Bohemia y la Hungría real", d0: 1526, d1: 1527, seed: [14.42, 50.09], where: t => t.country === 'Czechia' || royalHungary(t) },
  { pow: 'hab', name: "Milán", d0: 1535, d1: 1536, seed: [9.19, 45.46], where: milan },
  { pow: 'fra', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.86], where: t => t.country === 'France' && !franche(t) && !(t.lon < -1 && t.lat > 47) },
  { pow: 'fra', name: "Bretaña", d0: 1491, d1: 1492, seed: [-1.68, 48.11], where: t => t.country === 'France' && t.lon < -1 && t.lat > 47 },
  { pow: 'ott', name: "Anatolia, Tracia, Grecia y Bulgaria", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "Bulgaria", "Macedonia"].includes(t.country) && !(t.country === 'Turkey' && t.lon > 38) },
  { pow: 'ott', name: "Serbia, Bosnia y Albania", d0: 1459, d1: 1479, seed: [20.46, 44.82], where: is("Serbia", "Kosovo", "Bosnia y Herz.", "Albania", "Montenegro") },
  { pow: 'ott', name: "Crimea (un kanato vasallo)", d0: 1475, d1: 1476, seed: [34.1, 44.95], where: crimea },
  { pow: 'ott', name: "Valaquia y Moldavia (vasallas)", d0: 1476, d1: 1504, seed: [26.1, 44.43], where: t => (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { pow: 'ott', name: "el este de Anatolia y Siria", d0: 1514, d1: 1517, seed: [37.16, 36.2], where: t => ['Turkey', "Siria", "Líbano", "Jordania"].includes(t.country) },
  { pow: 'ott', name: "Argel", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ott', name: "Rodas", d0: 1522, d1: 1523, seed: [28.22, 36.43], where: t => t.country === 'Greece' && t.lon > 27.6 && t.lat < 36.6 },
  { pow: 'ott', name: "Hungría central", d0: 1526, d1: 1543, seed: [18.68, 45.99], where: otHungary },
  { pow: 'ott', name: "Irak", d0: 1534, d1: 1535, seed: [44.37, 33.31], where: is("Irak") },
  { pow: 'ott', name: "Transilvania (un vasallo)", d0: 1541, d1: 1542, seed: [23.6, 46.77], where: transyl },
];
export const CTX_SITES = [
  { key: 'worms', name: "Worms", y: 1521, lon: 8.36, lat: 49.63, pow: 'hab', note: "Lutero ante el emperador" },
  { key: 'pavia', name: "Pavía", y: 1525, lon: 9.16, lat: 45.19, pow: 'hab', note: "el ejército de Carlos V captura a Francisco I" },
  { key: 'mohacs', name: "Mohács", y: 1526, lon: 18.68, lat: 45.99, pow: 'ott', note: "Solimán destruye al ejército húngaro" },
  { key: 'rome', name: "Roma", y: 1527, lon: 12.5, lat: 41.9, pow: 'hab', note: "las tropas impagadas de Carlos V saquean la ciudad" },
  { key: 'vienna', name: "Viena", y: 1529, lon: 16.37, lat: 48.21, pow: 'ott', note: "fracasa el sitio otomano" },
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
  { key: 'faith', name: "La salvación solo por la fe", old: "la fe y las buenas obras, con los sacramentos" },
  { key: 'scripture', name: "Solo la Escritura", old: "la Escritura y la tradición de la Iglesia, interpretadas por el papa y los concilios" },
  { key: 'priesthood', name: "El sacerdocio de todos los creyentes", old: "sacerdotes apartados, que median la gracia" },
  { key: 'sacraments', name: "Dos sacramentos: el bautismo y la comunión", old: "siete sacramentos" },
];

// ---------- 2.3 the branches of Protestantism, 1517–1600 (lut blue, ref red, ang dark) ----------
export const BRANCH = { run: 36, from: 1517, to: 1600 };
export const branchYear = c => BRANCH.from + (BRANCH.to - BRANCH.from) * arc(frac(c / BRANCH.run));
export const BRANCHES = {
  lut: { name: "Luterana", title: "Iglesias luteranas", sub: "Alemania, Escandinavia, el Báltico" },
  ref: { name: "Reformada", title: "Iglesias reformadas (calvinistas)", sub: "desde Zúrich y Ginebra hacia fuera" },
  ang: { name: "Anglicana", title: "La Iglesia de Inglaterra", sub: "el monarca, su gobernador supremo" },
};
export const BRANCH_RULE = [
  { br: 'lut', name: "Sajonia y el norte de Alemania", d0: 1520, d1: 1555, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 && !westGer(t) },
  { br: 'lut', name: "Prusia Ducal", d0: 1525, d1: 1526, seed: [20.51, 54.71], where: prussia },
  { br: 'lut', name: "Livonia", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is("Estonia", "Letonia") },
  { br: 'lut', name: "Suecia y Finlandia", d0: 1527, d1: 1544, seed: [18.07, 59.33], where: is("Suecia", "Finlandia") },
  { br: 'lut', name: "Wurtemberg", d0: 1534, d1: 1536, seed: [9.18, 48.78], where: t => t.country === 'Germany' && IN(t, 7.5, 10.2, 48.3, 50.3) && !palat(t) },
  { br: 'lut', name: "Dinamarca y Noruega", d0: 1536, d1: 1537, seed: [12.57, 55.68], where: is("Dinamarca", "Noruega") },
  { br: 'ref', name: "Zúrich, Berna, Basilea y Ginebra", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.4) },
  { br: 'ref', name: "Transilvania y el este de Hungría", mixed: true, d0: 1545, d1: 1568, seed: [23.6, 46.77], where: t => (transyl(t) || (t.country === 'Hungary' && t.lon > 20.4)) && sparse(t) },
  { br: 'ref', name: "Nobles polacos y lituanos", mixed: true, d0: 1550, d1: 1573, seed: [21.01, 52.23], where: t => ['Poland', "Lituania"].includes(t.country) && !prussia(t) && sparse(t) },
  { br: 'ref', name: "los hugonotes de Francia", mixed: true, d0: 1555, d1: 1572, seed: [-1.15, 46.16], where: t => t.country === 'France' && t.lat > 43 && t.lat < 46.6 && t.lon < 4.6 && sparse(t) },
  { br: 'ref', name: "Escocia", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { br: 'ref', name: "el Palatinado", d0: 1563, d1: 1564, seed: [8.69, 49.4], where: palat },
  { br: 'ref', name: "la República de los Países Bajos", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Países Bajos") },
  { br: 'ang', name: "Inglaterra y Gales", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
];
// the radicals and the reformers' cities (kind: 'ana' Anabaptist, else the branch)
export const BRANCH_SITES = [
  { key: 'wittenberg', name: "Wittenberg", y: 1517, lon: 12.65, lat: 51.87, br: 'lut' },
  { key: 'zurich', name: "Zúrich", y: 1523, lon: 8.54, lat: 47.37, br: 'ref' },
  { key: 'zurich-ana', name: "primeros bautismos de adultos", y: 1525, lon: 8.54, lat: 47.37, br: 'ana' },
  { key: 'schleitheim', name: "Schleitheim", y: 1527, lon: 8.48, lat: 47.75, br: 'ana' },
  { key: 'munster', name: "Münster", y: 1534, lon: 7.63, lat: 51.96, br: 'ana' },
  { key: 'geneva', name: "Ginebra", y: 1541, lon: 6.14, lat: 46.2, br: 'ref' },
  { key: 'edinburgh', name: "Edimburgo", y: 1560, lon: -3.19, lat: 55.95, br: 'ref' },
  { key: 'warsaw', name: "Varsovia", y: 1573, lon: 21.01, lat: 52.23, br: 'ref' },
];
export const branchNow = (br, y) => BRANCH_RULE.filter(r => r.br === br && r.d0 <= y).map(r => r.name);

// ---------- 2.4 the wars of religion, 1555–1648 ----------
export const WARS = { run: 40, from: 1555, to: 1648, recoil: 5 };
export const warYear = c => WARS.from + (WARS.to - WARS.from) * arc(frac(c / WARS.run), 0.03, 0.86, 0.92);
export const SIDES = {
  hab: { name: "Habsburgo", title: "Las tierras de los Habsburgo", sub: "ramas española y austriaca, defensoras de la unidad católica" },
  dut: { name: "Holandeses", title: "La República Holandesa", sub: "rebeldes contra Felipe II desde 1568, independientes en 1648" },
  ott: { name: "Otomano", title: "El Imperio otomano", sub: "en guerra con los Habsburgo por tierra y mar" },
};
export const WAR_RULE = [
  { side: 'hab', name: "España, Nápoles, Sicilia, Cerdeña y Milán", d0: 1400, d1: 1400, seed: [-3.7, 40.42], where: t => t.country === 'Spain' || naples(t) || milan(t) },
  { side: 'hab', name: "los Países Bajos españoles y el Franco Condado", d0: 1400, d1: 1400, seed: [4.35, 50.85], where: t => t.country === 'Belgium' || franche(t) },
  { side: 'hab', name: "los Países Bajos del norte", d0: 1400, d1: 1400, e0: 1572, e1: 1581, seed: [4.16, 51.9], where: is("Países Bajos") },
  { side: 'hab', name: "Portugal", d0: 1580, d1: 1581, e0: 1640, e1: 1641, seed: [-9.14, 38.72], where: is("Portugal") },
  { side: 'hab', name: "Austria, Bohemia y la Hungría real", d0: 1400, d1: 1400, seed: [16.37, 48.21], where: t => ['Austria', "Eslovenia", 'Czechia'].includes(t.country) || royalHungary(t) },
  { side: 'dut', name: "las Provincias Unidas", d0: 1572, d1: 1581, seed: [4.16, 51.9], where: is("Países Bajos") },
  { side: 'ott', name: "las tierras otomanas", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', "Bulgaria", "Macedonia", "Serbia", "Kosovo", "Bosnia y Herz.", "Albania", "Montenegro", "Siria", "Líbano", "Jordania", "Irak"].includes(t.country) || otHungary(t) || crimea(t) || (t.country === 'Algeria' && t.lat > 34.5) || (t.country === 'Romania' && !transyl(t)) || t.country === 'Moldova' },
  { side: 'ott', name: "Chipre", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("Chipre", "Chipre del Norte") },
  { side: 'ott', name: "Túnez", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("Túnez") },
];
// win: 'pro' the side against the Habsburgs (Protestants, rebels, and Catholic France from 1635), 'cat' the Habsburg and
// Catholic side, null an event that is no battle (a massacre, a defenestration, a peace)
export const BATTLES = [
  { key: 'vassy', y: 1562, name: "Vassy", lon: 4.95, lat: 48.5, win: null, war: "guerras de religión francesas", note: "los hombres del duque de Guisa matan a hugonotes que estaban en culto; comienzan las guerras de religión francesas" },
  { key: 'heiligerlee', y: 1568, name: "Heiligerlee", lon: 7.0, lat: 53.15, win: 'pro', war: "Revuelta holandesa", note: "los rebeldes de Luis de Nassau derrotan a una fuerza española: la primera victoria de la revuelta holandesa" },
  { key: 'lepanto', y: 1571, name: "Lepanto", lon: 21.0, lat: 38.25, win: 'cat', war: "guerras entre Habsburgo y otomanos", note: "las galeras de la Santa Liga, encabezadas por España y Venecia, destruyen la flota otomana" },
  { key: 'bartholomew', y: 1572, name: "el día de San Bartolomé", lon: 2.35, lat: 48.86, win: null, war: "guerras de religión francesas", note: "turbas católicas, incitadas por la corte, masacran a hugonotes en París y luego en las provincias" },
  { key: 'armada', y: 1588, name: "la Armada", lon: 1.6, lat: 50.9, win: 'pro', war: "Guerra anglo-española", note: "la flota de Felipe II no logra llevar un ejército a Inglaterra y naufraga en el regreso alrededor de Escocia e Irlanda" },
  { key: 'nantes', y: 1598, name: "Nantes", lon: -1.55, lat: 47.22, win: null, war: "guerras de religión francesas", note: "el edicto de Enrique IV concede a los hugonotes libertad de culto en lugares determinados y ciudades fortificadas" },
  { key: 'prague', y: 1618, name: "Praga", lon: 14.42, lat: 50.09, win: null, war: "Guerra de los Treinta Años", note: "nobles protestantes bohemios arrojan por una ventana del castillo de Praga a dos regentes imperiales y a su secretario: comienza la revuelta" },
  { key: 'whitemountain', y: 1620, name: "la Montaña Blanca", lon: 14.32, lat: 50.08, win: 'cat', war: "Guerra de los Treinta Años", note: "el ejército imperial y de la Liga Católica aplasta a los rebeldes bohemios; Bohemia vuelve a ser católica" },
  { key: 'lutter', y: 1626, name: "Lutter", lon: 10.27, lat: 51.98, win: 'cat', war: "Guerra de los Treinta Años", note: "el ejército de la Liga Católica de Tilly derrota a Cristián IV de Dinamarca" },
  { key: 'breitenfeld', y: 1631, name: "Breitenfeld", lon: 12.37, lat: 51.4, win: 'pro', war: "Guerra de los Treinta Años", note: "Gustavo Adolfo de Suecia, pagado en parte por la Francia católica, derrota a Tilly" },
  { key: 'lutzen', y: 1632, name: "Lützen", lon: 12.14, lat: 51.24, win: 'pro', war: "Guerra de los Treinta Años", note: "los suecos vencen a Wallenstein, pero Gustavo Adolfo muere" },
  { key: 'nordlingen', y: 1634, name: "Nördlingen", lon: 10.49, lat: 48.85, win: 'cat', war: "Guerra de los Treinta Años", note: "los ejércitos español e imperial destruyen al ejército sueco; Francia entra abiertamente en la guerra en 1635" },
  { key: 'rocroi', y: 1643, name: "Rocroi", lon: 4.52, lat: 49.93, win: 'pro', war: "Guerra franco-española", note: "la Francia católica derrota a la infantería española: una potencia católica vence a los Habsburgo" },
  { key: 'westphalia', y: 1648, name: "Westfalia", lon: 7.85, lat: 52.12, win: null, war: "Guerra de los Treinta Años", note: "los tratados firmados en Münster y Osnabrück ponen fin a la Guerra de los Treinta Años y a la Guerra de los Ochenta Años" },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };
// the Armada's course: Lisbon, up the Channel, round Scotland and Ireland (the wrecks on the Irish coast)
export const ARMADA_ROUTE = [[-9.3, 38.6], [-9.8, 42.5], [-6.5, 48.2], [-3.5, 50.0], [1.6, 50.9], [3.0, 53.5], [2.0, 57.5], [-2.0, 59.6], [-7.5, 58.5], [-10.5, 55.0], [-10.8, 52.0]];
export const ARMADA = { from: 1588, to: 1589 };

// ---------- 2.5 the Council of Trent, 1545–1563, and the Jesuits ----------
export const TRENT = { run: 36, from: 1545, to: 1563, sessions: 25, opened: "13 de diciembre de 1545", closed: "4 de diciembre de 1563" };
// the council's three periods, and the sessions each held (9 and 10 at Bologna, 1547)
export const PERIODS = [{ a: 1545.95, b: 1547.4, s: [1, 10], pope: "Pablo III" }, { a: 1551.3, b: 1552.3, s: [11, 16], pope: "Julio III" }, { a: 1562.05, b: 1563.95, s: [17, 25], pope: "Pío IV" }];
// the sessions the pages name, with the decree each passed
export const DECREES = [
  { s: 4, y: 1546.27, name: "Escritura y tradición; la Vulgata latina, la Biblia autorizada" },
  { s: 6, y: 1547.03, name: "Justificación: por la gracia de Dios, recibida en la fe y manifestada en las buenas obras" },
  { s: 7, y: 1547.17, name: "Los siete sacramentos" },
  { s: 13, y: 1551.78, name: "La eucaristía: transubstanciación" },
  { s: 22, y: 1562.7, name: "La misa es un sacrificio" },
  { s: 23, y: 1563.54, name: "Un seminario en cada diócesis para formar sacerdotes" },
  { s: 25, y: 1563.92, name: "Purgatorio, santos, imágenes e indulgencias (se condenan los abusos en su venta)" },
];
export const trentYear = c => TRENT.from + (TRENT.to + 1 - TRENT.from) * arc(frac(c / TRENT.run), 0.03, 0.85, 0.93);
// the session reached in a year: through each period the sessions are spread evenly
export const sessionAt = y => { let n = 0; for (const p of PERIODS) n = y >= p.b ? p.s[1] : y > p.a ? Math.max(n, p.s[0] - 1 + Math.floor((p.s[1] - p.s[0] + 1) * (y - p.a) / (p.b - p.a))) : n; return n; };
export const inSession = y => PERIODS.findIndex(p => y >= p.a && y < p.b);
export const decreeAt = y => { let d = null; for (const v of DECREES) if (v.y <= y) d = v; return d; };
export const JESUITS = { walkers: 6, routes: ["Asia (Goa 1542, Japón 1549)", "las Américas", "Europa protestante"] };
export const jesuitU = (c, k) => frac(2 * c / TRENT.run + k / JESUITS.walkers);

// ---------- 2.6 society: a year in a town, by its calendar ----------
export const YEAR = { run: 24 };
export const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const monthOf = c => 12 * frac(c / YEAR.run);   // 0 → 12 over the run
// the season each month belongs to, on the religious and agricultural calendar
export const SEASONS = [
  { a: 0, b: 1.2, name: "invierno: hilar y trillar bajo techo" }, { a: 1.2, b: 2, name: "Carnaval, antes de la Cuaresma" }, { a: 2, b: 3.4, name: "Cuaresma: ayuno, sin fiestas" },
  { a: 3.4, b: 5.5, name: "Pascua y siembra" }, { a: 5.5, b: 6, name: "hogueras de la víspera de san Juan (solsticio de verano)" }, { a: 6, b: 7, name: "siega del heno" },
  { a: 7, b: 9, name: "la cosecha" }, { a: 9, b: 10.5, name: "fiestas de la cosecha y el día del santo patrono de la parroquia" }, { a: 10.5, b: 12, name: "Adviento, luego Navidad" },
];
export const seasonAt = m => SEASONS.find(s => m >= s.a && m < s.b) || SEASONS[0];
export const carnival = m => smooth(1.15, 1.35, m) * (1 - smooth(1.85, 2.05, m));
export const harvest = m => smooth(6.9, 7.2, m) * (1 - smooth(8.8, 9.1, m));
export const ESTATES = [
  { key: 'clergy', name: "Primer estamento: el clero", n: 2, note: "tribunales eclesiásticos, diezmos, exención de muchos impuestos" },
  { key: 'nobles', name: "Segundo estamento: la nobleza", n: 4, note: "tierras, títulos, cargos, exención de impuestos directos" },
  { key: 'commons', name: "Tercer estamento: todos los demás", n: 9, note: "campesinos (la gran mayoría), artesanos, mercaderes: ellos pagaban los impuestos" },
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
  { key: 'abuses', col: 0, row: 0, kind: 'rel', name: "Abusos de la Iglesia", note: "indulgencias, simonía, clérigos ausentes y mundanos, los papas del Renacimiento" },
  { key: 'humanism', col: 0, row: 1, kind: 'rel', name: "Humanismo cristiano", note: "el Nuevo Testamento griego de Erasmo (1516): de vuelta a las fuentes" },
  { key: 'press', col: 0, row: 2, kind: 'rel', name: "La imprenta", note: "panfletos baratos y Biblias en lengua vernácula difunden rápido las ideas" },
  { key: 'princes', col: 0, row: 3, kind: 'pol', name: "Ambiciones de los príncipes", note: "tierras de la Iglesia, ingresos e independencia del emperador y del papa" },
  { key: 'rivals', col: 0, row: 4, kind: 'pol', name: "Rivales de los Habsburgo", note: "Francia y los otomanos impidieron que Carlos V aplastara a los luteranos" },
  { key: 'luther', col: 1, row: 2, kind: 'rel', name: "La ruptura de Lutero, 1517–1521", note: "las tesis, los tratados de 1520, la Dieta de Worms" },
  { key: 'churches', col: 2, row: 0.5, kind: 'pol', name: "Iglesias de Estado", note: "príncipes, reyes y consejos municipales toman el control de la religión" },
  { key: 'radicals', col: 2, row: 1.75, kind: 'rel', name: "Radicales y revueltas", note: "anabaptistas; la Guerra de los Campesinos, 1524–1525" },
  { key: 'catholic', col: 2, row: 3, kind: 'rel', name: "Reforma católica", note: "Trento y los jesuitas: una renovación que fijó la división" },
  { key: 'wars', col: 2, row: 4.25, kind: 'pol', name: "Guerras de religión", note: "Francia, los Países Bajos, la Guerra de los Treinta Años" },
  { key: 'westphalia', col: 3, row: 2.4, kind: 'pol', name: "Westfalia, 1648", note: "estados soberanos; el fin del ideal de una sola cristiandad" },
];
export const EDGES = [['abuses', 'luther'], ['humanism', 'luther'], ['press', 'luther'], ['princes', 'luther'], ['rivals', 'luther'],
  ['luther', 'churches'], ['luther', 'radicals'], ['luther', 'catholic'], ['luther', 'wars'], ['princes', 'churches'], ['rivals', 'wars'],
  ['churches', 'westphalia'], ['catholic', 'westphalia'], ['wars', 'westphalia']];
export const pulseU = (c, k) => frac(c / CAUSE.run * 2 + k / CAUSE.pulses);
export const PRACTICE = {};   // the paid questions are in problems/reformation.mjs
