// Land-based empires, c. 1450–1750: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Dates: Britannica and the standard
// textbook chronology; areas: Taagepera's estimates as tabulated in Wikipedia's "List of largest empires"; Russia's
// population: Wikipedia, "Tsardom of Russia". The territories are schematic: regions of rule by modern country and a
// few lines of latitude and longitude, each spreading from a seed between two dates. Where historians differ the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
export const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));

export const PERIOD = { from: 1450, to: 1750, examShare: '12–15%' };

// ---------- the five empires (pow keys) and their rulers ----------
export const EMP = {
  ot: { name: 'Ottoman', full: 'Ottoman Empire', capital: 'Istanbul', faith: 'Sunni Islam', pal: 'red' },
  sa: { name: 'Safavid', full: 'Safavid Empire', capital: 'Tabriz, then Qazvin, then Isfahan', faith: 'Shia (Twelver) Islam', pal: 'red' },
  mu: { name: 'Mughal', full: 'Mughal Empire', capital: 'Agra, Fatehpur Sikri, Lahore, Delhi', faith: 'Sunni Islam (a Hindu majority)', pal: 'red' },
  qi: { name: 'Qing', full: 'Qing Empire', capital: 'Beijing', faith: 'Confucian state; Manchu rulers, Tibetan Buddhist patrons', pal: 'blue' },
  ru: { name: 'Russian', full: 'Russia (Muscovy, then the Russian Empire)', capital: 'Moscow, then St. Petersburg', faith: 'Orthodox Christianity', pal: 'dark' },
};
export const RULERS = {
  mehmed: { name: 'Mehmed II', r: [1451, 1481], emp: 'ot' }, selim: { name: 'Selim I', r: [1512, 1520], emp: 'ot' }, suleyman: { name: 'Süleyman I', r: [1520, 1566], emp: 'ot' },
  ismail: { name: 'Ismail I', r: [1501, 1524], emp: 'sa' }, abbas: { name: 'Abbas I', r: [1588, 1629], emp: 'sa' },
  babur: { name: 'Babur', r: [1526, 1530], emp: 'mu' }, akbar: { name: 'Akbar', r: [1556, 1605], emp: 'mu' }, shahjahan: { name: 'Shah Jahan', r: [1628, 1658], emp: 'mu' }, aurangzeb: { name: 'Aurangzeb', r: [1658, 1707], emp: 'mu' },
  kangxi: { name: 'Kangxi', r: [1661, 1722], emp: 'qi' }, qianlong: { name: 'Qianlong', r: [1735, 1796], emp: 'qi' },
  ivan3: { name: 'Ivan III', r: [1462, 1505], emp: 'ru' }, ivan4: { name: 'Ivan IV', r: [1533, 1584], emp: 'ru' }, peter: { name: 'Peter I', r: [1682, 1725], emp: 'ru' },
};
export const reign = k => `${RULERS[k].r[0]}–${RULERS[k].r[1]}`;

// ---------- the period's events (pow: who acted) ----------
export const EVENTS = [
  { y: 1453, pow: 'ot', short: 'Constantinople', text: 'Constantinople falls to Mehmed II’s cannon' },
  { y: 1480, pow: 'ru', short: 'Ugra', text: 'Ivan III ends tribute to the Golden Horde' },
  { y: 1501, pow: 'sa', short: 'Ismail', text: 'Ismail I, shah at Tabriz, makes Iran Shia' },
  { y: 1514, pow: 'ot', short: 'Chaldiran', text: 'Ottoman guns beat the Safavids at Chaldiran' },
  { y: 1517, pow: 'ot', short: 'Cairo', text: 'The Ottomans conquer Mamluk Egypt' },
  { y: 1526, pow: 'mu', short: 'Panipat', text: 'Babur wins at Panipat; Ottomans win at Mohács' },
  { y: 1529, pow: 'ot', short: 'Vienna', text: 'Süleyman’s siege of Vienna fails' },
  { y: 1547, pow: 'ru', short: 'tsar', text: 'Ivan IV is crowned tsar' },
  { y: 1552, pow: 'ru', short: 'Kazan', text: 'Ivan IV takes Kazan (Astrakhan, 1556)' },
  { y: 1556, pow: 'mu', short: 'Akbar', text: 'Akbar becomes Mughal emperor' },
  { y: 1582, pow: 'ru', short: 'Sibir', text: 'Yermak’s Cossacks take Sibir' },
  { y: 1598, pow: 'sa', short: 'Isfahan', text: 'Abbas I makes Isfahan his capital' },
  { y: 1616, pow: 'qi', short: 'Later Jin', text: 'Nurhaci founds the Manchus’ Later Jin' },
  { y: 1639, pow: 'ru', short: 'Pacific', text: 'Cossacks reach the Pacific' },
  { y: 1644, pow: 'qi', short: 'Beijing', text: 'The Manchus take Beijing: the Qing' },
  { y: 1654, pow: 'ru', short: 'Pereiaslav', text: 'Ukraine’s Cossacks accept the tsar' },
  { y: 1683, pow: 'qi', short: 'Taiwan', text: 'Qing take Taiwan; Ottomans fail at Vienna' },
  { y: 1689, pow: 'ru', short: 'Nerchinsk', text: 'Treaty of Nerchinsk: Russia–Qing border' },
  { y: 1699, pow: 'ot', short: 'Karlowitz', text: 'Karlowitz: the Ottomans cede Hungary' },
  { y: 1707, pow: 'mu', short: 'Aurangzeb', text: 'Aurangzeb dies; the Mughals decline' },
  { y: 1721, pow: 'ru', short: 'empire', text: 'Peter I proclaims the Russian Empire' },
  { y: 1722, pow: 'sa', short: 'Afghans', text: 'Afghan rebels take Isfahan' },
  { y: 1736, pow: 'sa', short: 'Nader', text: 'Nader Shah ends the Safavid dynasty' },
  { y: 1739, pow: 'mu', short: 'Karnal', text: 'Nader Shah sacks Delhi' },
];
export const ev = s => EVENTS.find(e => e.short === s).y;
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };

// ---------- the regions each empire ruled (where: on a hex tile { country, lon, lat }). end: the years it was lost ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
export const RULE = [
  // Ottoman
  { pow: 'ot', name: 'Constantinople', d0: 1453, d1: 1453.5, seed: [28.98, 41.01], near: 0.8 },
  { pow: 'ot', name: 'western Anatolia and Thrace', d0: 1400, d1: 1400, seed: [29, 40], where: t => t.country === 'Turkey' && t.lon < 32.5 },
  { pow: 'ot', name: 'Bulgaria, Macedonia and Greece', d0: 1400, d1: 1400, seed: [25, 42], where: is('Bulgaria', 'Macedonia', 'Greece') },
  { pow: 'ot', name: 'Serbia, Bosnia and Montenegro', d0: 1455, d1: 1499, seed: [20.9, 44.66], where: is('Serbia', 'Kosovo', 'Bosnia and Herz.', 'Montenegro') },
  { pow: 'ot', name: 'central Anatolia', d0: 1461, d1: 1474, seed: [32.5, 37.9], where: t => t.country === 'Turkey' && t.lon < 38 },
  { pow: 'ot', name: 'Albania', d0: 1468, d1: 1479, seed: [19.8, 41.3], where: is('Albania') },
  { pow: 'ot', name: 'Crimea (a vassal khanate)', d0: 1475, d1: 1476, seed: [35.38, 45.03], where: t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5 },
  { pow: 'ot', name: 'Wallachia and Moldavia (vassals)', d0: 1476, d1: 1541, seed: [26.1, 44.4], where: is('Romania', 'Moldova') },
  { pow: 'ot', name: 'eastern Anatolia', d0: 1514, d1: 1516, seed: [38, 38.5], where: is('Turkey') },
  { pow: 'ot', name: 'Syria and Palestine', d0: 1516, d1: 1517, seed: [37.16, 36.2], where: is('Syria', 'Lebanon', 'Israel', 'Palestine', 'Jordan') },
  { pow: 'ot', name: 'Egypt', d0: 1517, d1: 1517.6, seed: [31.24, 30.04], where: is('Egypt') },
  { pow: 'ot', name: 'the Hejaz (Mecca and Medina)', d0: 1517, d1: 1518, seed: [39.8, 21.4], where: t => t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19 && t.lat < 29 },
  { pow: 'ot', name: 'Algiers', d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ot', name: 'Hungary', d0: 1526, d1: 1541, e0: 1686, e1: 1699, seed: [18.68, 45.99], where: t => t.country === 'Hungary' && !(t.lat > 47.6 && t.lon < 19.5) },
  { pow: 'ot', name: 'Iraq', d0: 1534, d1: 1546, seed: [44.37, 33.31], where: is('Iraq') },
  { pow: 'ot', name: 'Yemen', d0: 1538, d1: 1547, e0: 1630, e1: 1636, seed: [45.03, 12.8], where: t => t.country === 'Yemen' && t.lon < 46 },
  { pow: 'ot', name: 'Tripoli', d0: 1551, d1: 1556, seed: [13.19, 32.89], where: t => t.country === 'Libya' && t.lat > 30 },
  { pow: 'ot', name: 'Cyprus', d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is('Cyprus', 'N. Cyprus') },
  { pow: 'ot', name: 'Tunis', d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is('Tunisia') },
  // Safavid
  { pow: 'sa', name: 'Iran', d0: 1501, d1: 1510, e0: 1722, e1: 1736, seed: [46.29, 38.08], where: is('Iran', 'Azerbaijan', 'Armenia') },
  { pow: 'sa', name: 'Iraq', d0: 1508, d1: 1509, e0: 1534, e1: 1535, seed: [44.37, 33.31], where: is('Iraq') },
  { pow: 'sa', name: 'Herat', d0: 1510, d1: 1511, e0: 1717, e1: 1722, seed: [62.2, 34.35], where: t => t.country === 'Afghanistan' && t.lon < 64.5 },
  // Mughal
  { pow: 'mu', name: 'Kabul', d0: 1504, d1: 1505, e0: 1738, e1: 1740, seed: [69.17, 34.53], where: t => t.country === 'Afghanistan' && t.lon > 67.5 && t.lat > 33.3 },
  { pow: 'mu', name: 'Gujarat', d0: 1572, d1: 1573, e0: 1730, e1: 1750, seed: [72.58, 23.02], where: t => t.country === 'India' && t.lon < 73.8 && t.lat >= 20 && t.lat < 24.2 },
  { pow: 'mu', name: 'Kashmir', d0: 1586, d1: 1587, seed: [74.8, 34.08], where: t => ['India', 'Pakistan', 'Siachen Glacier'].includes(t.country) && t.lat >= 33 && t.lon < 76.5 },
  { pow: 'mu', name: 'the Punjab, Delhi and Agra', d0: 1526, d1: 1530, seed: [76.97, 29.39], where: t => (t.country === 'India' && IN(t, 70.5, 80.5, 26, 33)) || (t.country === 'Pakistan' && t.lon >= 69.5 && t.lat >= 28.5 && t.lat < 33) },
  { pow: 'mu', name: 'Rajputana and Malwa', d0: 1558, d1: 1570, e0: 1730, e1: 1750, seed: [74.64, 26.45], where: t => t.country === 'India' && IN(t, 68, 80.5, 22, 26) },
  { pow: 'mu', name: 'Bengal and Bihar', d0: 1574, d1: 1576, e0: 1717, e1: 1740, seed: [85.1, 25.6], where: t => t.country === 'Bangladesh' || (t.country === 'India' && t.lon >= 80.5 && t.lon < 92 && t.lat >= 21.5 && !(t.lat > 26.2 && t.lon > 89.6)) },
  { pow: 'mu', name: 'Sindh', d0: 1591, d1: 1592, e0: 1739, e1: 1745, seed: [67.9, 24.75], where: t => t.country === 'Pakistan' && t.lat < 28.5 && t.lon >= 66.5 },
  { pow: 'mu', name: 'Orissa', d0: 1590, d1: 1592, e0: 1741, e1: 1750, seed: [85.8, 20.3], where: t => t.country === 'India' && IN(t, 81, 88, 17.5, 21.5) },
  { pow: 'mu', name: 'Khandesh and Berar', d0: 1595, d1: 1601, e0: 1724, e1: 1740, seed: [76.23, 21.31], where: t => t.country === 'India' && t.lat >= 19 && t.lat < 22 && t.lon < 81 },
  { pow: 'mu', name: 'Ahmadnagar', d0: 1633, d1: 1636, e0: 1724, e1: 1740, seed: [74.74, 19.09], where: t => t.country === 'India' && t.lat >= 17.5 && t.lat < 19 && t.lon < 81 },
  { pow: 'mu', name: 'Bijapur and Golconda', d0: 1686, d1: 1687, e0: 1724, e1: 1740, seed: [75.71, 16.83], where: t => t.country === 'India' && t.lat >= 14 && t.lat < 17.5 },
  { pow: 'mu', name: 'the Carnatic', d0: 1690, d1: 1700, e0: 1724, e1: 1740, seed: [79.4, 12.25], where: t => t.country === 'India' && t.lat >= 10.5 && t.lat < 14 },
  // Qing
  { pow: 'qi', name: 'Manchuria', d0: 1616, d1: 1640, seed: [124.83, 41.7], where: t => (t.country === 'China' && t.lon >= 119 && t.lat >= 40.5) || (t.country === 'Russia' && t.lon >= 121 && t.lat < 54) },
  { pow: 'qi', name: 'Inner Mongolia', d0: 1632, d1: 1636, seed: [111.7, 40.8], where: t => t.country === 'China' && t.lat >= 40.5 && t.lon >= 106 },
  { pow: 'qi', name: 'China proper (the Ming lands)', d0: 1644, d1: 1662, seed: [116.4, 39.9], where: t => t.country === 'China' && t.lat < 40.5 && (t.lon >= 103 || (t.lon >= 98 && t.lat >= 36) || (t.lon >= 97.5 && t.lat < 29)) },
  { pow: 'qi', name: 'Taiwan', d0: 1683, d1: 1684, seed: [120.2, 23], where: is('Taiwan') },
  { pow: 'qi', name: 'Mongolia (the Khalkha)', d0: 1688, d1: 1697, seed: [113, 46.5], where: is('Mongolia') },
  { pow: 'qi', name: 'Tibet (a protectorate)', d0: 1720, d1: 1721, seed: [91.1, 29.65], where: t => t.country === 'China' && t.lat < 32 && t.lon >= 78 && t.lon < 103 },
  { pow: 'qi', name: 'Qinghai', d0: 1723, d1: 1724, seed: [101.78, 36.62], where: t => t.country === 'China' && t.lat < 39 && t.lon >= 89 && t.lon < 103 },
  // Russia (Kaliningrad, Prussian then, is left out)
  { pow: 'ru', name: 'Muscovy', d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && IN(t, 33, 44, 53.5, 57.5) },
  { pow: 'ru', name: 'Ivan III’s gains: Novgorod, Tver and the north', d0: 1462, d1: 1505, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 50 && t.lat >= 52 },
  { pow: 'ru', name: 'the southern frontier', d0: 1503, d1: 1600, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 44 && t.lat >= 50 },
  { pow: 'ru', name: 'Kazan and Astrakhan', d0: 1552, d1: 1557, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon >= 44 && t.lon < 56 && t.lat >= 45 },
  { pow: 'ru', name: 'western Siberia', d0: 1582, d1: 1600, seed: [68.25, 58.2], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 75 && t.lat >= 55 },
  { pow: 'ru', name: 'central Siberia', d0: 1604, d1: 1630, seed: [84.95, 56.5], where: t => t.country === 'Russia' && t.lon >= 75 && t.lon < 100 && t.lat >= 52 },
  { pow: 'ru', name: 'eastern Siberia, to the Pacific', d0: 1632, d1: 1649, seed: [129.7, 62], where: t => t.country === 'Russia' && t.lon >= 110 && t.lat >= 54 },
  { pow: 'ru', name: 'Lake Baikal', d0: 1640, d1: 1666, seed: [104.3, 52.3], where: t => t.country === 'Russia' && t.lon >= 100 && t.lon < 121 && t.lat >= 49 },
  { pow: 'ru', name: 'Left-bank Ukraine', d0: 1654, d1: 1667, seed: [31.45, 50.07], where: t => t.country === 'Ukraine' && t.lon >= 31 && t.lat >= 48.5 },
  { pow: 'ru', name: 'Estonia and Livonia', d0: 1710, d1: 1721, seed: [24.75, 59.44], where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lon >= 24.5) },
  { pow: 'ru', name: 'the steppe forts of southern Siberia', d0: 1716, d1: 1730, seed: [73.37, 54.98], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 100 && t.lat < 55 },
];
// lifts, so neighbouring empires of one colour still part at an inked step
export const LIFT = { ot: 0.16, sa: 0.3, mu: 0.22, qi: 0.18, ru: 0.12 };

// ---------- the cover: the five empires, year by year ----------
export const EMPS = { run: 36 };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / EMPS.run));
// capitals, rising in the year they became one (Moscow throughout)
export const CAPITALS = [
  { name: 'Moscow', y: 1400, lon: 37.62, lat: 55.75, pow: 'ru' },
  { name: 'Istanbul', y: 1453, lon: 28.98, lat: 41.01, pow: 'ot' },
  { name: 'Tabriz', y: 1501, lon: 46.29, lat: 38.08, end: 1598, pow: 'sa' },
  { name: 'Isfahan', y: 1598, lon: 51.67, lat: 32.65, end: 1736, pow: 'sa' },
  { name: 'Agra', y: 1526, lon: 78.01, lat: 27.18, pow: 'mu' },
  { name: 'Beijing', y: 1644, lon: 116.4, lat: 39.9, pow: 'qi' },
  { name: 'St. Petersburg', y: 1712, lon: 30.32, lat: 59.94, pow: 'ru' },   // founded 1703; the capital from 1712
];
// the empires standing in a year (an empire stands from its first region's date until its last region is lost)
export const rulingNow = y => Object.keys(EMP).filter(k => RULE.some(r => r.pow === k && r.d0 <= y && (r.e1 === undefined || y < r.e1)));

// ---------- 3.1 the gunpowder battles on the map of the Islamic world ----------
export const GUNS = { run: 36, recoil: 4 };   // a cannon fires every run / 9 s: 4 s
export const gunYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / GUNS.run));
// win: the side that won (pow, or 'na' for Nader Shah); lose: whom it beat
export const BATTLES = [
  { key: 'const', y: 1453, name: 'Constantinople', lon: 28.98, lat: 41.01, win: 'ot', lose: 'the Byzantine Empire', note: 'Ottoman bombards, among them Orban’s great gun, breach the land walls after a siege of about seven weeks' },
  { key: 'chaldiran', y: 1514, name: 'Chaldiran', lon: 44.0, lat: 39.1, win: 'ot', lose: 'the Safavids', note: 'Ottoman field guns and Janissary muskets break the Safavid cavalry' },
  { key: 'marj', y: 1516, name: 'Marj Dabiq', lon: 37.3, lat: 36.5, win: 'ot', lose: 'the Mamluks', note: 'Ottoman firepower defeats the Mamluk sultan; Egypt falls the next year' },
  { key: 'mohacs', y: 1526, name: 'Mohács', lon: 18.68, lat: 45.99, win: 'ot', lose: 'Hungary', note: 'Süleyman’s army destroys the Hungarian army; King Louis II dies' },
  { key: 'panipat', y: 1526, name: 'Panipat', lon: 76.97, lat: 29.39, win: 'mu', lose: 'Ibrahim Lodi, Sultan of Delhi', note: 'Babur’s field guns and matchlocks, behind a line of carts, defeat a far larger army with war elephants' },
  { key: 'vienna', y: 1529, name: 'Vienna', lon: 16.37, lat: 48.21, win: null, lose: 'the Ottomans', note: 'the Ottoman siege fails, as a second does in 1683: the limit of Ottoman Europe' },
  { key: 'karnal', y: 1739, name: 'Karnal', lon: 76.98, lat: 29.69, win: 'na', lose: 'the Mughals', note: 'Nader Shah of Iran routs the Mughal army and sacks Delhi' },
];
export const battleAt = y => { let b = null; for (const v of BATTLES) if (v.y <= y + 1e-6) b = v; return b; };

// ---------- 3.2 administration ----------
export const ADMIN = { run: 24, boys: 6, sacks: 3 };   // six boys walk each run; a harvest is split three times a run
export const DEVSHIRME = { firstRecord: 1438, ages: [8, 20], muslimsAdmitted: 1594, endedBy: 1648 };   // levies every few years; Muslims allowed into the corps 1594; Christian levies had lapsed by about the 1640s
export const STATE_SHARE = 1 / 3;   // Akbar's land revenue: one-third of the average produce (the zabt, Todar Mal's survey, c. 1580)
export const TAX = { zabt: 1580, malikane: 1695, kangxiFreeze: 1712, tableOfRanks: 1722, ranks: 14, queue: 1645, versailles: 1682 };
export const TAJ = { from: 1632, to: 1653 };   // the Taj Mahal, Agra: begun 1632, the complex finished about 1653
export const tajYear = c => TAJ.from + (TAJ.to - TAJ.from) * arc(frac(c / ADMIN.run), 0.04, 0.7, 0.9);
export const boyU = (c, k) => frac(c / ADMIN.run + k / ADMIN.boys);
export const sackU = (c, k) => frac(3 * c / ADMIN.run + k / ADMIN.sacks);

// ---------- 3.3 belief systems: the faith of each ruling state, 1490–1650 ----------
export const FAITH = { run: 36, from: 1490, to: 1650 };
export const faithYear = c => FAITH.from + (FAITH.to - FAITH.from) * arc(frac(c / FAITH.run));
// kind: the faith; side: 'new' (red: the breakaways), 'old' (blue: the establishments), 'orth' (dark: Orthodox)
export const CREEDS = {
  protestant: { name: 'Protestant', side: 'new' }, catholic: { name: 'Catholic', side: 'old' },
  shia: { name: 'Shia Islam', side: 'new' }, sunni: { name: 'Sunni Islam', side: 'old' },
  sikh: { name: 'Sikhism', side: 'new' }, orthodox: { name: 'Orthodox Christianity', side: 'orth' },
};
const CATHOLIC = ['Spain', 'Portugal', 'France', 'Italy', 'Belgium', 'Netherlands', 'Luxembourg', 'Germany', 'Austria', 'Switzerland', 'Czechia', 'Slovakia', 'Poland', 'Lithuania', 'Latvia', 'Estonia', 'Ireland', 'United Kingdom', 'Denmark', 'Norway', 'Sweden', 'Finland', 'Croatia', 'Slovenia', 'Hungary'];
export const FAITHS = [
  // the Reformation: Protestant churches established by law, region by region (Peace of Augsburg 1555; the Dutch Republic 1581)
  { creed: 'protestant', name: 'Saxony and northern Germany', d0: 1517, d1: 1545, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 },
  { creed: 'protestant', name: 'Zürich, Bern and Geneva', d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.2) },
  { creed: 'protestant', name: 'Livonia (Riga, Tallinn)', d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is('Estonia', 'Latvia') },
  { creed: 'protestant', name: 'Sweden and Finland', d0: 1527, d1: 1540, seed: [18.07, 59.33], where: is('Sweden', 'Finland') },
  { creed: 'protestant', name: 'England', d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'protestant', name: 'Denmark and Norway', d0: 1536, d1: 1540, seed: [12.57, 55.68], where: is('Denmark', 'Norway') },
  { creed: 'protestant', name: 'Scotland', d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'protestant', name: 'the Dutch Republic', d0: 1572, d1: 1581, seed: [4.9, 52.37], where: is('Netherlands') },
  { creed: 'catholic', name: 'Catholic Europe', d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => CATHOLIC.includes(t.country) && !(t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) },
  // Shia Iran: Ismail's conversion of a mostly Sunni country, from Tabriz
  { creed: 'shia', name: 'Safavid Iran', d0: 1501, d1: 1512, seed: [46.29, 38.08], where: is('Iran', 'Azerbaijan') },
  // the Punjab, where Guru Nanak taught (from about 1499) and Amritsar's Harmandir Sahib received the Adi Granth (1604)
  { creed: 'sikh', name: 'the Punjab', d0: 1499, d1: 1604, seed: [75.0, 31.9], where: t => ['India', 'Pakistan'].includes(t.country) && IN(t, 71.5, 77.5, 29.5, 32.8) },
  { creed: 'sunni', name: 'the Ottoman lands', d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', 'Greece', 'Bulgaria', 'Macedonia', 'Serbia', 'Kosovo', 'Bosnia and Herz.', 'Albania', 'Montenegro', 'Syria', 'Lebanon', 'Israel', 'Palestine', 'Jordan', 'Iraq', 'Egypt', 'Libya', 'Tunisia', 'Algeria', 'Cyprus', 'N. Cyprus'].includes(t.country) || (t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { creed: 'sunni', name: 'Iran before the Safavids', d0: 1400, d1: 1400, e0: 1501, e1: 1512, seed: [46.29, 38.08], where: is('Iran', 'Azerbaijan') },
  { creed: 'sunni', name: 'Morocco, Arabia and Central Asia', d0: 1400, d1: 1400, seed: [-6.8, 34], where: is('Morocco', 'W. Sahara', 'Saudi Arabia', 'Yemen', 'Oman', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Uzbekistan', 'Turkmenistan', 'Tajikistan', 'Kyrgyzstan', 'Afghanistan') },
  { creed: 'sunni', name: 'the Mughal (earlier Delhi) lands', d0: 1400, d1: 1400, seed: [77.2, 28.6], where: t => t.country === 'Bangladesh' || t.country === 'Pakistan' || (t.country === 'India' && t.lat >= 21.5 && t.lon < 92 && !(t.lat > 26.2 && t.lon > 89.6) && !(t.lat > 33 && t.lon > 76.5)) },
  { creed: 'orthodox', name: 'Russia', d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 60 && t.lat >= 50 },
  { creed: 'orthodox', name: 'Wallachia and Moldavia', d0: 1400, d1: 1400, seed: [26.1, 44.4], where: is('Romania', 'Moldova') },
];
// the places the page names, rising as the year reaches them
export const SITES = [
  { key: 'rome', name: 'Rome', y: 1400, lon: 12.5, lat: 41.9, creed: 'catholic' },
  { key: 'istanbul', name: 'Istanbul', y: 1400, lon: 28.98, lat: 41.01, creed: 'sunni' },
  { key: 'tabriz', name: 'Tabriz', y: 1501, lon: 46.29, lat: 38.08, creed: 'shia' },
  { key: 'wittenberg', name: 'Wittenberg', y: 1517, lon: 12.65, lat: 51.87, creed: 'protestant' },
  { key: 'london', name: 'London', y: 1534, lon: -0.13, lat: 51.5, creed: 'protestant' },
  { key: 'geneva', name: 'Geneva', y: 1541, lon: 6.14, lat: 46.2, creed: 'protestant' },
  { key: 'trent', name: 'Trent', y: 1545, lon: 11.12, lat: 46.07, creed: 'catholic' },
  { key: 'fatehpur-sikri', name: 'Fatehpur Sikri', y: 1575, lon: 77.67, lat: 27.09, creed: 'sunni' },
  { key: 'amritsar', name: 'Amritsar', y: 1604, lon: 74.87, lat: 31.63, creed: 'sikh' },
];
export const REFORM = { luther: 1517, worms: 1521, augsburg: 1555, trentFrom: 1545, trentTo: 1563, jesuits: 1540, supremacy: 1534, calvin: 1541, nantes: 1598, war: [1618, 1648] };
export const ISLAM = { ismail: 1501, chaldiran: 1514, ibadatKhana: 1575, dinIlahi: 1582, jizyaEnd: 1564, jizyaBack: 1679 };
export const SIKH = { nanak: [1469, 1539], adiGranth: 1604, arjan: 1606, khalsa: 1699 };
export const FAITH_NOW = y => FAITHS.filter(r => r.d0 > 1450 && r.d0 <= y).sort((a, b) => a.d0 - b.d0).map(r => r.name);

// ---------- 3.4 comparison: the empires on one strip, and their size ----------
export const COMP = { run: 30, from: 1450, to: 1750 };
export const compYear = c => COMP.from + (COMP.to - COMP.from) * arc(frac(c / COMP.run), 0.03, 0.85, 0.9);
// dynasties' dates (a: founded, b: ended; the strip shows 1450–1750)
export const SPANS = [
  { pow: 'ot', a: 1299, b: 1922, name: 'Ottoman dynasty, c. 1299–1922' },
  { pow: 'sa', a: 1501, b: 1736, name: 'Safavid dynasty, 1501–1736' },
  { pow: 'mu', a: 1526, b: 1857, name: 'Mughal dynasty, 1526–1857 (Suri interlude 1540–1555)' },
  { pow: 'qi', a: 1616, b: 1912, name: 'the Later Jin from 1616, renamed Qing in 1636; rulers of China 1644–1912' },
  { pow: 'ru', a: 1400, b: 1917, name: 'grand princes of Moscow, then tsars (from 1547) and emperors (from 1721), to 1917' },
];
// greatest extent, million km² (Taagepera); Russia's at 1750, a range (14–17) whose middle is drawn
export const AREA = [
  { pow: 'ot', km2: 5.2, y: 1683 }, { pow: 'sa', km2: 2.9, y: 1630 }, { pow: 'mu', km2: 4.0, y: 1690 },
  { pow: 'qi', km2: 14.7, y: 1790 }, { pow: 'ru', km2: 15.5, y: 1750, range: [14, 17] },
];
export const RUSSIA = { area1533: 2.8, area1584: 5.4, pop: [[1500, 6], [1600, 12], [1646, 14], [1719, 15.7]] };   // million km², million people
export const barU = (c, i) => { const u = frac(c / COMP.run); return smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, u) * (1 - smooth(0.92, 0.99, u)); };
