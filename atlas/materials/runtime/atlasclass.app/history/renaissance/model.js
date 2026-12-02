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
  { pow: 'mon', name: 'Granada', d0: 1492, d1: 1492, seed: [-3.6, 37.18], where: ES(t => t.lat < 37.7 && t.lon > -5.3 && t.lon < -1.7) },   // falls 2 January 1492
  { pow: 'mon', name: 'Navarre', d0: 1512, d1: 1512, seed: [-1.65, 42.8], where: ES(t => t.lon > -2.5 && t.lon < -1.0 && t.lat > 42.0 && t.lat < 43.4) },
  { pow: 'mon', name: 'The crown of Aragon', d0: 1479, d1: 1479, seed: [-0.9, 41.65], where: ES(t => (t.lon > -1.2 && t.lat > 38.3) || (t.lon > -2.0 && t.lat > 40.4)) },
  { pow: 'mon', name: 'Castile', d0: 1400, d1: 1400, seed: [-4.0, 39.9], where: t => t.country === 'Spain' },
  { pow: 'mon', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  // France: the crown gathers in the great fiefs
  { pow: 'div', name: 'Corsica (Genoa)', d0: 1400, d1: 1400, seed: [9.1, 42.2], where: FR(t => t.lon > 8.3) },
  { pow: 'div', name: 'Savoy', d0: 1400, d1: 1400, seed: [6.2, 45.6], where: FR(t => (t.lon > 5.8 && t.lat > 45.0 && t.lat < 46.5) || (t.lon > 6.8 && t.lat < 44.3)) },
  { pow: 'div', name: 'Alsace', d0: 1400, d1: 1400, lost: [1648, 'mon'], seed: [7.75, 48.58], where: FR(t => t.lon > 6.9 && t.lat > 47.4 && t.lat < 49.1) },   // Habsburg rights in Alsace to France at Westphalia
  { pow: 'div', name: 'Franche-Comté', d0: 1400, d1: 1400, seed: [6.0, 47.2], where: FR(t => t.lon > 5.2 && t.lat > 46.3 && t.lat < 48.0) },   // Spanish Habsburg until 1678
  { pow: 'div', name: 'Lorraine', d0: 1400, d1: 1400, seed: [6.2, 48.7], where: FR(t => t.lon > 5.5 && t.lat >= 48.0) },
  { pow: 'mon', name: 'Burgundy', d0: 1477, d1: 1477, seed: [5.04, 47.32], where: FR(t => t.lon > 3.3 && t.lon < 5.5 && t.lat > 46.2 && t.lat < 48.0) },   // Louis XI seizes the duchy after Charles the Bold dies, 1477
  { pow: 'mon', name: 'Provence', d0: 1481, d1: 1481, seed: [5.45, 43.53], where: FR(t => t.lon > 4.6 && t.lat < 44.6) },
  { pow: 'mon', name: 'Brittany', d0: 1491, d1: 1491, seed: [-1.68, 48.11], where: FR(t => t.lon < -1.0 && t.lat > 47.0) },   // Anne of Brittany marries Charles VIII, 1491
  { pow: 'mon', name: 'Gascony', d0: 1453, d1: 1453, seed: [-0.58, 44.84], where: FR(t => t.lon < 0.8 && t.lat < 45.6 && t.lat > 43.2) },   // Bordeaux falls: the Hundred Years' War ends, 1453
  { pow: 'mon', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 41 },
  // the British Isles
  { pow: 'mon', name: 'Scotland', d0: 1603, d1: 1603, seed: [-3.19, 55.95], where: UK(t => t.lat > 55.3 || (t.lat > 54.95 && t.lon < -3.0)) },   // James VI becomes James I: the Union of the Crowns
  { pow: 'mon', name: 'Ireland', d0: 1541, d1: 1603, seed: [-6.26, 53.35], where: t => t.country === 'Ireland' || (t.country === 'United Kingdom' && t.lon < -5.4 && t.lat > 54.0) },   // Kingdom of Ireland 1541; Tudor conquest complete 1603
  { pow: 'mon', name: 'England and Wales', d0: 1400, d1: 1400, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' },
  // the divided lands
  { pow: 'div', name: 'The Holy Roman Empire', d0: 1400, d1: 1400, seed: [10.9, 48.4], where: t => ['Germany', 'Austria', 'Czechia', 'Switzerland', 'Netherlands', 'Belgium', 'Slovenia'].includes(t.country) },
  { pow: 'div', name: 'The Italian states', d0: 1400, d1: 1400, seed: [11.25, 43.77], where: t => t.country === 'Italy' },
  // the Ottomans
  { pow: 'ott', name: 'Ottoman Rumelia and Anatolia', d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ['Turkey', 'Bulgaria', 'Macedonia'].includes(t.country) || (t.country === 'Greece' && t.lat > 35.7) },
  { pow: 'ott', name: 'Kosovo', d0: 1455, d1: 1455, seed: [21.2, 42.66], where: t => t.country === 'Kosovo' },
  { pow: 'ott', name: 'Serbia', d0: 1459, d1: 1459, seed: [20.46, 44.8], where: t => t.country === 'Serbia' },
  { pow: 'ott', name: 'Bosnia', d0: 1463, d1: 1463, seed: [18.4, 43.85], where: t => t.country === 'Bosnia and Herz.' },
  { pow: 'ott', name: 'Crimea', d0: 1475, d1: 1475, seed: [34.1, 44.95], where: t => t.country === 'Ukraine' && t.lat < 46.2 && t.lon > 32.4 },   // the khanate a vassal, Caffa taken 1475
  { pow: 'ott', name: 'Albania', d0: 1479, d1: 1479, seed: [19.8, 41.33], where: t => t.country === 'Albania' },
  { pow: 'ott', name: 'Montenegro', d0: 1499, d1: 1499, seed: [19.26, 42.44], where: t => t.country === 'Montenegro' },
  { pow: 'ott', name: 'Syria', d0: 1516, d1: 1517, seed: [36.3, 33.5], where: t => ['Syria', 'Lebanon', 'Jordan'].includes(t.country) },
  { pow: 'ott', name: 'Algiers', d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' },
  { pow: 'ott', name: 'Hungary', d0: 1526, d1: 1541, seed: [18.7, 45.98], where: t => t.country === 'Hungary' && t.lat < 47.9 },   // Mohács 1526; Buda taken 1541
  { pow: 'ott', name: 'Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'ott', name: 'Cyprus', d0: 1571, d1: 1571, seed: [33.4, 35.15], where: t => t.country === 'Cyprus' || t.country === 'N. Cyprus' },
  { pow: 'ott', name: 'Tunis', d0: 1574, d1: 1574, seed: [10.18, 36.8], where: t => t.country === 'Tunisia' },
];
export const POW = { mon: 'a new monarchy', div: 'the divided lands', ott: 'the Ottoman Empire' };
export const HUE = { mon: 'red', div: 'blue', ott: 'dark' };
export const EVENTS = [
  { y: 1453, text: 'the Ottomans take Constantinople; the Hundred Years’ War ends' },
  { y: 1455, text: 'the Gutenberg Bible is printed at Mainz (about 1455)' },
  { y: 1469, text: 'Isabella of Castile marries Ferdinand of Aragon' },
  { y: 1477, text: 'Louis XI of France takes Burgundy' },
  { y: 1485, text: 'Henry VII founds the Tudor dynasty' },
  { y: 1492, text: 'Granada falls; Columbus sails for Castile' },
  { y: 1494, text: 'France invades Italy; the Treaty of Tordesillas' },
  { y: 1498, text: 'da Gama reaches India by sea' },
  { y: 1513, text: 'Machiavelli writes The Prince' },
  { y: 1517, text: 'Luther posts his Ninety-five Theses' },
  { y: 1526, text: 'the Ottomans win at Mohács' },
  { y: 1534, text: 'the Act of Supremacy: Henry VIII heads the Church of England' },
  { y: 1555, text: 'the Peace of Augsburg' },
  { y: 1571, text: 'the Ottomans take Cyprus; Lepanto' },
  { y: 1588, text: 'the Spanish Armada fails' },
  { y: 1598, text: 'the Edict of Nantes' },
  { y: 1603, text: 'James VI of Scotland becomes James I of England' },
  { y: 1609, text: 'the Bank of Amsterdam is founded' },
  { y: 1618, text: 'the Thirty Years’ War begins' },
  { y: 1648, text: 'the Peace of Westphalia' },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: centres of the Renaissance and of the new trade, rising in their year
export const HUBS = [
  { key: 'florence', name: 'Florence', y: 1450, lon: 11.25, lat: 43.77, what: 'the Medici bank and the Renaissance' },
  { key: 'mainz', name: 'Mainz', y: 1455, lon: 8.27, lat: 50.0, what: 'Gutenberg’s press (about 1455)' },
  { key: 'venice', name: 'Venice', y: 1494, lon: 12.34, lat: 45.44, what: 'the Aldine Press (from about 1494)' },
  { key: 'lisbon', name: 'Lisbon', y: 1497, lon: -9.14, lat: 38.72, what: 'da Gama sails for India, 1497' },
  { key: 'seville', name: 'Seville', y: 1503, lon: -5.98, lat: 37.39, what: 'the Casa de Contratación, 1503' },
  { key: 'rome', name: 'Rome', y: 1506, lon: 12.48, lat: 41.9, what: 'the new St. Peter’s begun, 1506' },
  { key: 'antwerp', name: 'Antwerp', y: 1531, lon: 4.4, lat: 51.22, what: 'its new bourse, 1531' },
  { key: 'london', name: 'London', y: 1600, lon: -0.13, lat: 51.5, what: 'the East India Company, 1600' },
  { key: 'amsterdam', name: 'Amsterdam', y: 1609, lon: 4.9, lat: 52.37, what: 'the Bank of Amsterdam, 1609' },
];

// ---------- 1.5 new monarchies: where the crowns took hold of tax, army, law and church ----------
export const MON = [
  { key: 'inquisition', name: 'Spanish Inquisition', y: 1478, lon: -5.98, lat: 37.39, text: 'set up by papal bull at Ferdinand and Isabella’s request, 1478; its first tribunal sat at Seville, 1480' },
  { key: 'granada', name: 'Fall of Granada', y: 1492, lon: -3.6, lat: 37.18, text: 'the last Muslim kingdom in Spain falls; Jews who refuse baptism are expelled the same year' },
  { key: 'bologna', name: 'Concordat of Bologna', y: 1516, lon: 11.34, lat: 44.49, text: 'Pope Leo X lets Francis I name France’s bishops and abbots' },
  { key: 'prince', name: 'The Prince', y: 1513, lon: 11.25, lat: 43.77, text: 'Machiavelli, out of office in Florence, writes his handbook of power (printed 1532)' },
  { key: 'supremacy', name: 'Act of Supremacy', y: 1534, lon: -0.13, lat: 51.5, text: 'Parliament makes Henry VIII supreme head of the Church of England' },
  { key: 'augsburg', name: 'Peace of Augsburg', y: 1555, lon: 10.9, lat: 48.37, text: 'each German prince chooses Lutheran or Catholic for his lands' },
  { key: 'bodin', name: 'Bodin’s Six Books', y: 1576, lon: 2.35, lat: 48.85, text: 'Jean Bodin defines sovereignty: the absolute and perpetual power of a commonwealth' },
  { key: 'nantes', name: 'Edict of Nantes', y: 1598, lon: -1.55, lat: 47.22, text: 'Henry IV grants the Huguenots freedom of worship in set places' },
];
export const MON_FACTS = { starChamber: 1487, bookOfPrayer: 1549, henry7: 1485, elizabeth: [1558, 1603], francis1: [1515, 1547], isabella: [1474, 1504], ferdinand: [1479, 1516], bodin: 1576, grotius: 1625 };

// ---------- 1.1 context: a chart of years, ideas above the line, power below; before 1450 in grey ----------
export const CTX = { run: RUN, from: 1300, to: 1650 };
export const ctxYear = c => CTX.from + (CTX.to - CTX.from) * arc(frac(c / CTX.run), 0.03, 0.85, 0.9);
export const IDEAS = [
  { key: 'petrarch', a: 1304, b: 1374, name: 'Petrarch', text: 'the poet and scholar who hunted down lost Latin texts' },
  { key: 'schism', a: 1378, b: 1417, name: 'Great Schism', text: 'two, then three, rival popes; ended at the Council of Constance' },
  { key: 'dome', a: 1420, b: 1436, name: 'Brunelleschi’s dome', text: 'the dome of Florence cathedral' },
  { key: 'bible', a: 1454, b: 1455, name: 'Gutenberg Bible', text: 'the first great book printed with movable metal type in Europe' },
  { key: 'david', a: 1501, b: 1504, name: 'Michelangelo’s David', text: 'carved for the Florentine republic' },
  { key: 'sistine', a: 1508, b: 1512, name: 'Sistine ceiling', text: 'painted by Michelangelo for Pope Julius II' },
  { key: 'utopia', a: 1516, b: 1516, name: 'Utopia; Greek New Testament', text: 'Thomas More’s Utopia and Erasmus’s Greek New Testament' },
  { key: 'luther', a: 1517, b: 1521, name: 'Luther', text: 'the Ninety-five Theses, 1517; excommunicated 1521' },
  { key: 'trent', a: 1545, b: 1563, name: 'Council of Trent', text: 'the Catholic Church answers the Protestants' },
];
export const POWER = [
  { key: 'hundred', a: 1337, b: 1453, name: 'Hundred Years’ War', text: 'England and France' },
  { key: 'plague', a: 1347, b: 1351, name: 'Black Death', text: 'perhaps a third of Europe’s people die (estimates vary)' },
  { key: 'const', a: 1453, b: 1453, name: 'Fall of Constantinople', text: 'the Ottomans end the Byzantine Empire' },
  { key: 'columbus', a: 1492, b: 1493, name: 'Columbus', text: 'the first voyage across the Atlantic, for Castile' },
  { key: 'italian', a: 1494, b: 1559, name: 'Italian Wars', text: 'France and Spain fight over Italy' },
  { key: 'mexico', a: 1519, b: 1521, name: 'Conquest of Mexico', text: 'Cortés and his Indigenous allies take Tenochtitlan' },
  { key: 'augsburg', a: 1555, b: 1555, name: 'Peace of Augsburg', text: 'German princes choose their lands’ religion' },
  { key: 'dutch', a: 1568, b: 1648, name: 'Dutch Revolt', text: 'the northern Netherlands break from Spain' },
  { key: 'thirty', a: 1618, b: 1648, name: 'Thirty Years’ War', text: 'ended by the Peace of Westphalia' },
];
export const ctxNow = y => [...IDEAS, ...POWER].filter(e => e.a <= y && y <= e.b + 0.5);
export const CONTEXT = { plague: 'perhaps a third', constantinople: 1453, schism: [1378, 1417] };

// ---------- 1.2 perspective: Alberti's window. The eye at height EYE, D in front of the picture plane (z = 0); the floor
// runs back from it in square tiles. A floor point (x, 0, −d) seen through the plane lands at x′ = x·D/(D + d),
// y′ = EYE·d/(D + d): every orthogonal (a line straight back, x fixed) runs to the vanishing point (0, EYE). ----------
export const PERSP = { run: 20, eye: 1.6, D: 4, cols: 6, rows: 8, tile: 1 };
export const project = (x, d) => { const t = PERSP.D / (PERSP.D + d); return [x * t, PERSP.eye * (1 - t)]; };
// the ray walks back along the right-hand orthogonal, a row at a time, twice a run
export const perspD = c => PERSP.rows * smooth(0.05, 0.85, frac(2 * c / PERSP.run));
export const HUMANISTS = [
  { name: 'Petrarch', life: '1304–1374', work: 'collected and copied Cicero’s letters; called the father of humanism' },
  { name: 'Leonardo Bruni', life: 'about 1370–1444', work: 'chancellor of Florence; History of the Florentine People; civic humanism' },
  { name: 'Leon Battista Alberti', life: '1404–1472', work: 'On Painting (1435): the rules of perspective' },
  { name: 'Lorenzo Valla', life: 'about 1407–1457', work: 'proved the Donation of Constantine a forgery (1440)' },
  { name: 'Marsilio Ficino', life: '1433–1499', work: 'translated Plato into Latin for the Medici' },
  { name: 'Pico della Mirandola', life: '1463–1494', work: 'Oration on the Dignity of Man (1486)' },
  { name: 'Baldassare Castiglione', life: '1478–1529', work: 'The Book of the Courtier (1528)' },
];
export const ARTISTS = [
  { name: 'Filippo Brunelleschi', life: '1377–1446', work: 'the dome of Florence cathedral; showed linear perspective (about 1415–1420)' },
  { name: 'Donatello', life: 'about 1386–1466', work: 'a bronze David, the first free-standing nude since antiquity' },
  { name: 'Masaccio', life: '1401–1428', work: 'The Holy Trinity (about 1427), painted in strict perspective' },
  { name: 'Leonardo da Vinci', life: '1452–1519', work: 'The Last Supper (about 1495–1498)' },
  { name: 'Michelangelo', life: '1475–1564', work: 'David (1501–1504); the Sistine Chapel ceiling (1508–1512)' },
  { name: 'Raphael', life: '1483–1520', work: 'The School of Athens (1509–1511), for Pope Julius II' },
  { name: 'Andrea Palladio', life: '1508–1580', work: 'villas on Roman models; The Four Books of Architecture (1570)' },
];

// ---------- 1.3 the Northern Renaissance: centres on the europe map, and the travels that joined them ----------
export const NORTH = [
  { key: 'n-florence', name: 'Florence', side: 'it', lon: 11.25, lat: 43.77, who: 'where it began' },
  { key: 'n-venice', name: 'Venice', side: 'it', lon: 12.34, lat: 45.44, who: 'printers, painters, the Aldine Press' },
  { key: 'n-rome', name: 'Rome', side: 'it', lon: 12.48, lat: 41.9, who: 'the Renaissance popes' },
  { key: 'n-bruges', name: 'Bruges', side: 'no', lon: 3.22, lat: 51.21, who: 'Jan van Eyck (died 1441): oil painting, close-observed detail' },
  { key: 'n-nuremberg', name: 'Nuremberg', side: 'no', lon: 11.08, lat: 49.45, who: 'Albrecht Dürer (1471–1528): engravings and woodcuts' },
  { key: 'n-rotterdam', name: 'Rotterdam', side: 'no', lon: 4.48, lat: 51.92, who: 'Erasmus (about 1466–1536) was born here' },
  { key: 'n-basel', name: 'Basel', side: 'no', lon: 7.59, lat: 47.56, who: 'Erasmus’s Greek New Testament, printed by Froben, 1516' },
  { key: 'n-london', name: 'London', side: 'no', lon: -0.13, lat: 51.5, who: 'Thomas More, Utopia (1516)' },
  { key: 'n-antwerp', name: 'Antwerp', side: 'no', lon: 4.4, lat: 51.22, who: 'Pieter Bruegel the Elder (about 1525–1569): peasant life' },
  { key: 'n-alcala', name: 'Alcalá', side: 'no', lon: -3.36, lat: 40.48, who: 'Cardinal Cisneros’s university; the Complutensian Polyglot Bible (printed 1514–1517)' },
  { key: 'n-bordeaux', name: 'Bordeaux', side: 'no', lon: -0.58, lat: 44.84, who: 'Montaigne, Essays (1580)' },
  { key: 'n-amsterdam', name: 'Amsterdam', side: 'no', lon: 4.9, lat: 52.37, who: 'Rembrandt (1606–1669): ordinary people in light and shadow' },
];
export const TRAVELS = [
  { key: 'durer', who: 'Dürer', text: 'Nuremberg to Venice, 1494–1495 (and again 1505–1507)', pal: 'red', u: [0.04, 0.3],
    pts: [[11.08, 49.45], [11.5, 47.6], [11.9, 46.4], [12.34, 45.44]] },
  { key: 'erasmus', who: 'Erasmus', text: 'Italy, 1506–1509 (with the printer Aldus at Venice, 1508), then to London, 1509', pal: 'red', u: [0.3, 0.6],
    pts: [[12.34, 45.44], [9.5, 46.2], [7.6, 47.56], [6, 49.6], [4.4, 50.85], [1.8, 51], [-0.13, 51.5]] },
  { key: 'printers', who: 'German printers', text: 'from the Rhineland to Subiaco, near Rome, 1465: the first press in Italy', pal: 'blue', u: [0.6, 0.86],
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
export const pressPhase = u => u < 0.18 ? 'inking the type' : u < 0.32 ? 'laying the sheet' : u < 0.42 ? 'running the bed in' : u < 0.62 ? 'pulling the bar' : u < 0.74 ? 'running the bed out' : 'lifting the printed sheet';
export const pressCount = c => Math.floor(frac(c / PRESS.run) * PRESS.run / PRESS.cycle) + (pressU(c) >= 0.62 ? 1 : 0);   // 1–4 a run
// Spread of printing (Wikipedia, "Spread of the printing press"; first known printing in each town)
export const SPREAD = [
  { town: 'Mainz', y: '1450s', who: 'Johannes Gutenberg' }, { town: 'Subiaco', y: '1465', who: 'Sweynheym and Pannartz, from Germany' },
  { town: 'Rome', y: '1467', who: 'the same partners' }, { town: 'Venice', y: '1469', who: 'Johann of Speyer' },
  { town: 'Paris', y: '1470', who: 'a press at the Sorbonne' }, { town: 'Kraków', y: '1473', who: '' },
  { town: 'Westminster', y: '1476', who: 'William Caxton, England’s first printer' }, { town: 'Lisbon', y: '1489', who: '' },
];
export const PRINT = { bible: 'about 1455', towns: 'about 240 to 270', copies: 'over 20 million', impressions: '1,500 to 3,600', caxtonChaucer: 'about 1476' };

// ---------- 1.6 the caravel: what let it sail the open ocean, tacking into the wind ----------
export const SHIP = { run: 20 };
// heading swings across the wind: one tack each half run; the yard and the rudder follow
export const tack = c => Math.sin(TAU * c / SHIP.run);
export const TECHS = [
  { key: 'compass', name: 'magnetic compass', from: 'China (used at sea by about 1100)', use: 'a heading in any weather' },
  { key: 'rudder', name: 'sternpost rudder', from: 'China first; northern Europe by about 1200', use: 'steering a big hull from the stern' },
  { key: 'lateen', name: 'lateen rig', from: 'the Indian Ocean and the Mediterranean', use: 'triangular sails that sail closer to the wind' },
  { key: 'astrolabe', name: 'astrolabe and quadrant', from: 'Greek, then Islamic, astronomy', use: 'the height of the sun or Pole Star: the latitude' },
  { key: 'portolan', name: 'portolan charts', from: 'Mediterranean chartmakers, from the late 1200s', use: 'coasts, harbors and compass bearings' },
  { key: 'guns', name: 'guns and gunpowder', from: 'gunpowder from China; cast cannon in Europe', use: 'firepower at sea and against forts' },
];

// ---------- 1.7 rivals on the world stage: voyages, the Tordesillas line and colonies, year by year ----------
export const RIV = { run: RUN, from: 1480, to: 1648 };
export const rivYear = c => RIV.from + (RIV.to - RIV.from) * arc(frac(c / RIV.run), 0.03, 0.85, 0.9);
// lon may run past −180 (the drawing splits a route at the map's edge). pow: ib Iberian (red), at Atlantic rivals (blue)
export const VOY = [
  { key: 'dias', who: 'Bartolomeu Dias', pow: 'Portugal', side: 'ib', years: '1487–1488', y: 1487, what: 'rounds the Cape of Good Hope',
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: 'Christopher Columbus', pow: 'Castile', side: 'ib', years: '1492–1493', y: 1492, what: 'reaches the Caribbean, sailing west for Asia',
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: 'John Cabot', pow: 'England', side: 'at', years: '1497', y: 1497, what: 'reaches Newfoundland or Cape Breton',
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: 'Vasco da Gama', pow: 'Portugal', side: 'ib', years: '1497–1499', y: 1497, what: 'sails round Africa to Calicut, India',
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'cabral', who: 'Pedro Álvares Cabral', pow: 'Portugal', side: 'ib', years: '1500', y: 1500, what: 'bound for India, lands in Brazil',
    pts: [[-9.1, 38.7], [-18, 20], [-28, 0], [-34, -10], [-39.1, -16.4]] },
  { key: 'magellan', who: 'Ferdinand Magellan and Juan Sebastián Elcano', pow: 'Spain', side: 'ib', years: '1519–1522', y: 1519, what: 'the first voyage round the world',
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'cartier', who: 'Jacques Cartier', pow: 'France', side: 'at', years: '1534–1536', y: 1534, what: 'sails up the St. Lawrence River',
    pts: [[-2.0, 48.65], [-15, 49], [-35, 50], [-52, 51.5], [-60, 49.5], [-68, 48.5], [-71.2, 46.8]] },
  { key: 'hudson', who: 'Henry Hudson', pow: 'the Dutch East India Company', side: 'at', years: '1609', y: 1609, what: 'seeks a passage to Asia; sails up the Hudson River',
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const voyU = (v, y) => smooth(v.y, v.y + (v.key === 'magellan' ? 10 : 6), y);
export const voyNow = y => { let k = null; for (const v of VOY) if (v.y <= y) k = v; return k; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522
export const TORDESILLAS = { y: 1494, leagues: 370, lon: -46.6, zaragoza: 1529 };   // 370 leagues west of the Cape Verde Islands (about 46° 37′ W)
// colonies and posts on the world map. pow as VOY's side. Regions and dates approximate: a schematic of claims
const USA = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const COLONIES = [
  { side: 'ib', name: 'Hispaniola and Cuba', d0: 1493, d1: 1514, seed: [-70, 19], where: t => ['Cuba', 'Haiti', 'Dominican Rep.', 'Jamaica', 'Puerto Rico'].includes(t.country) },
  { side: 'ib', name: 'New Spain', d0: 1519, d1: 1550, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' || ['Guatemala', 'El Salvador', 'Honduras', 'Nicaragua', 'Costa Rica', 'Panama'].includes(t.country) },
  { side: 'ib', name: 'Peru', d0: 1532, d1: 1560, seed: [-78.5, -9], where: t => ['Peru', 'Ecuador', 'Bolivia', 'Colombia', 'Venezuela'].includes(t.country) || (t.country === 'Chile' && t.lat > -38) },
  { side: 'ib', name: 'Río de la Plata', d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { side: 'ib', name: 'Brazil', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -47 },
  { side: 'ib', name: 'The Philippines', d0: 1565, d1: 1600, seed: [121, 14.6], where: t => t.country === 'Philippines' },
  { side: 'ib', name: 'Florida', d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { side: 'at', name: 'New France', d0: 1608, d1: 1640, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -80 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { side: 'at', name: 'Virginia', d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: USA('VA', 'MD') },
  { side: 'at', name: 'New England', d0: 1620, d1: 1640, seed: [-70.7, 42], where: USA('MA', 'CT', 'RI', 'NH', 'ME') },
  { side: 'at', name: 'New Netherland', d0: 1624, d1: 1630, seed: [-74, 40.7], where: USA('NY', 'NJ', 'DE') },
  { side: 'at', name: 'Dutch Java', d0: 1619, d1: 1640, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 112 },
];
// the Portuguese commercial network (KC-1.3.III.A): forts and factories, each rising in its year
export const PT_POSTS = [
  { name: 'Elmina', y: 1482, lon: -1.35, lat: 5.1 }, { name: 'Luanda', y: 1576, lon: 13.2, lat: -8.8 }, { name: 'Mozambique', y: 1507, lon: 40.7, lat: -15.0 },
  { name: 'Goa', y: 1510, lon: 73.8, lat: 15.5 }, { name: 'Malacca', y: 1511, lon: 102.25, lat: 2.2 }, { name: 'Hormuz', y: 1515, lon: 56.3, lat: 27.1 },
  { name: 'Macau', y: 1557, lon: 113.5, lat: 22.2 },
];
export const COMPANIES = [
  { name: 'English East India Company', y: 1600 }, { name: 'Dutch East India Company (VOC)', y: 1602 }, { name: 'Dutch West India Company', y: 1621 },
];

// ---------- 1.8 the Columbian Exchange and the Atlantic ports (atlantic map) ----------
// to: am (to the Americas, blue) or eu (to Europe, red). The CED's own lists.
export const EXCH = [
  { key: 'wheat', name: 'wheat', to: 'am', pts: [[-6, 37], [-30, 30], [-60, 22], [-96.1, 19.2]] },
  { key: 'tomato', name: 'tomatoes', to: 'eu', pts: [[-96.1, 19.2], [-70, 28], [-40, 36], [-10, 38.5], [11, 43]] },
  { key: 'cattle', name: 'cattle', to: 'am', pts: [[-6, 37], [-35, 28], [-58, 20], [-70, 18.5]] },
  { key: 'potato', name: 'potatoes', to: 'eu', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: 'horses', to: 'am', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'squash', name: 'squash', to: 'eu', pts: [[-90, 18], [-60, 30], [-30, 39], [-9, 39]] },
  { key: 'pig', name: 'pigs', to: 'am', pts: [[-6, 37], [-30, 25], [-55, 18], [-75, 18]] },
  { key: 'maize', name: 'corn (maize)', to: 'eu', pts: [[-75, 20], [-50, 30], [-25, 38], [-6, 37]] },
  { key: 'sheep', name: 'sheep', to: 'am', pts: [[-6, 37], [-40, 22], [-75, 12], [-90, 18]] },
  { key: 'tobacco', name: 'tobacco', to: 'eu', pts: [[-76.5, 37], [-50, 44], [-25, 49], [-3, 51]] },
  { key: 'pox', name: 'smallpox', to: 'am', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'turkey', name: 'turkeys', to: 'eu', pts: [[-99, 20], [-70, 30], [-40, 37], [-6, 37]] },
  { key: 'measles', name: 'measles', to: 'am', pts: [[-6, 37], [-35, 20], [-60, 5], [-75, -5], [-77, -12]] },
];
export const EX_T = { first: 0.03, step: 0.064, fly: 0.08 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
// the ports: the Atlantic ones the trade made, the Mediterranean ones it left behind (CED examples and Britannica)
export const PORTS = [
  { key: 'lisbon', name: 'Lisbon', sea: 'atl', lon: -9.14, lat: 38.72 }, { key: 'seville', name: 'Seville', sea: 'atl', lon: -5.98, lat: 37.39 },
  { key: 'antwerp', name: 'Antwerp', sea: 'atl', lon: 4.4, lat: 51.22 }, { key: 'amsterdam', name: 'Amsterdam', sea: 'atl', lon: 4.9, lat: 52.37 },
  { key: 'london', name: 'London', sea: 'atl', lon: -0.13, lat: 51.5 }, { key: 'bristol', name: 'Bristol', sea: 'atl', lon: -2.6, lat: 51.45 },
  { key: 'venice', name: 'Venice', sea: 'med', lon: 12.34, lat: 45.44 }, { key: 'genoa', name: 'Genoa', sea: 'med', lon: 8.93, lat: 44.41 },
];
export const NATIVE = { fall: 'perhaps 90 percent', within: 'about a century', mexico: 1520 };   // estimates vary widely

// ---------- 1.9 the slave trade (atlantic map): embarkation to the plantation colonies ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, as in AP World's chapter)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844], [1626, 1650, 315050]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337, LANDED_ALL = 10702656;   // 1501–1875, the same estimates
export const SL = { run: RUN, from: 1500, to: 1650 };
export const slYear = c => SL.from + (SL.to - SL.from) * arc(frac(c / SL.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999) || null;
export const PASSAGES = [
  { key: 'luanda', from: 'West Central Africa (Luanda)', to: 'Brazil (Salvador)', period: 20, pts: [[13.2, -8.8], [0, -12], [-20, -14], [-38.5, -13]] },
  { key: 'benin', from: 'the Bight of Benin', to: 'Brazil (Pernambuco)', period: 20, pts: [[2.4, 6.3], [-10, 2], [-25, -4], [-34.9, -8.05]] },
  { key: 'gold', from: 'the Gold Coast (Elmina)', to: 'Spanish America (Cartagena)', period: 40, pts: [[-1.35, 5.1], [-20, 8], [-45, 11], [-65, 12], [-75.5, 10.4]] },
  { key: 'senegambia', from: 'Senegambia', to: 'the Caribbean (Hispaniola)', period: 40, pts: [[-16.6, 14.5], [-35, 17], [-55, 18], [-69.9, 18.5]] },
];
export const passU = (k, c) => { const p = PASSAGES.find(q => q.key === k); return frac(c / p.period + (k === 'benin' ? 0.5 : k === 'senegambia' ? 0.5 : 0)); };
export const PLANT = [
  { key: 'brazil', name: 'Brazil’s sugar coast', d0: 1530, seed: [-35, -8], where: t => t.country === 'Brazil' && t.lon > -41 && t.lat > -14.5 },
  { key: 'carib', name: 'The Spanish Caribbean', d0: 1510, seed: [-70, 19], where: t => ['Cuba', 'Haiti', 'Dominican Rep.', 'Jamaica', 'Puerto Rico'].includes(t.country) },
];
export const SLAVE_FACTS = { asiento: 1518, hawkins: [1562, 1569], saoTome: '1500s', brazilSugar: '1530s' };

// ---------- 1.10 the commercial revolution: a village's open fields, rotated, then enclosed ----------
export const FIELD = { run: 40 };
// years 1–3 of the rotation over u ∈ [0, 0.48); then the hedges rise (enclosure) and the sheep come; then back
export const fieldU = c => frac(c / FIELD.run);
export const rotYear = c => Math.min(2, Math.floor(3 * fieldU(c) / 0.48));
export const enclosed = c => { const u = fieldU(c); return smooth(0.5, 0.7, u) * (1 - smooth(0.92, 0.99, u)); };
export const CROPS = ['winter grain (wheat or rye)', 'spring crop (barley, oats, peas, beans)', 'fallow'];
export const cropOf = (field, year) => CROPS[(field + year) % 3];
export const BANKING = [
  { name: 'double-entry bookkeeping', when: 'Italian merchants; printed by Luca Pacioli, 1494' },
  { name: 'Medici bank', when: '1397–1494, branches from London to Rome' },
  { name: 'Fugger firm', when: 'Augsburg; Jakob Fugger (1459–1525) lent to the Habsburgs' },
  { name: 'Antwerp bourse', when: 'its new exchange building, 1531' },
  { name: 'English East India Company', when: 'chartered 1600' },
  { name: 'Dutch East India Company', when: 'chartered 1602; its shares traded in Amsterdam' },
  { name: 'Bank of Amsterdam', when: 'founded 1609' },
];
export const ECON = { priceRise: 'roughly sixfold', priceYears: 150, peasantsWar: [1524, 1525], kett: 1549, marriage: 'the mid-twenties' };

// ---------- 1.11 causation: cards and the links between them; a pulse runs down each chain ----------
// col 0 causes, 1 the developments, 2 the consequences; chain: red the Renaissance, blue exploration
export const CARDS = [
  { key: 'texts', col: 0, row: 0, chain: 'red', name: 'classical texts recovered', sub: 'Petrarch’s hunt; Greek scholars after 1453' },
  { key: 'wealth', col: 0, row: 1, chain: 'red', name: 'rich, rival city-states', sub: 'patrons: the Medici, the popes' },
  { key: 'press', col: 0, row: 2, chain: 'red', name: 'the printing press', sub: 'Mainz, 1450s' },
  { key: 'spice', col: 0, row: 3, chain: 'blue', name: 'the spice trade’s middlemen', sub: 'Venice and Muslim merchants took the profit' },
  { key: 'states', col: 0, row: 4, chain: 'blue', name: 'new monarchies compete', sub: 'gold, glory, God' },
  { key: 'tech', col: 0, row: 5, chain: 'blue', name: 'ships and instruments', sub: 'caravel, compass, astrolabe, guns' },
  { key: 'ren', col: 1, row: 1, chain: 'red', name: 'The Renaissance', sub: 'humanism; naturalism in art' },
  { key: 'exp', col: 1, row: 4, chain: 'blue', name: 'The Age of Exploration', sub: 'voyages, empires, trade' },
  { key: 'reform', col: 2, row: 0, chain: 'red', name: 'the Reformation', sub: 'Christian humanists read the Bible in Greek and criticize the Church' },
  { key: 'secular', col: 2, row: 1.5, chain: 'red', name: 'secular ideas of the state', sub: 'Machiavelli, Bodin' },
  { key: 'exch', col: 2, row: 3, chain: 'blue', name: 'the Columbian Exchange', sub: 'crops, animals, disease' },
  { key: 'slave', col: 2, row: 4, chain: 'blue', name: 'the Atlantic slave trade', sub: 'for the plantations' },
  { key: 'atl', col: 2, row: 5, chain: 'blue', name: 'power shifts to the Atlantic', sub: 'Antwerp, Amsterdam, London' },
];
export const LINKS = [['texts', 'ren'], ['wealth', 'ren'], ['press', 'ren'], ['press', 'reform'], ['spice', 'exp'], ['states', 'exp'], ['tech', 'exp'],
  ['ren', 'reform'], ['ren', 'secular'], ['exp', 'exch'], ['exp', 'slave'], ['exp', 'atl'], ['exch', 'slave']];
export const CAUSE = { run: RUN };
// a link lights in turn: causes in, then effects out, a link every LINK_T of the run
export const LINK_T = 0.85 / LINKS.length;
export const linkU = (c, i) => smooth(0.03 + LINK_T * i, 0.03 + LINK_T * (i + 0.9), frac(c / CAUSE.run)) * (1 - smooth(0.92, 0.99, frac(c / CAUSE.run)));
export const linkNow = c => { const u = frac(c / CAUSE.run); let k = -1; LINKS.forEach((_, i) => { if (u >= 0.03 + LINK_T * i) k = i; }); return k < 0 || u > 0.92 ? null : LINKS[k]; };
export const card = k => CARDS.find(c => c.key === k);
