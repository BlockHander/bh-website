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
  ot: { name: "Otomano", full: "Império Otomano", capital: "Istambul", faith: "Islã sunita", pal: 'red' },
  sa: { name: "Safávida", full: "Império Safávida", capital: "Tabriz, depois Qazvin, depois Isfahan", faith: "Islã xiita (duodecimano)", pal: 'red' },
  mu: { name: "Mogol", full: "Império Mogol", capital: "Agra, Fatehpur Sikri, Lahore, Délhi", faith: "Islã sunita (com maioria hindu)", pal: 'red' },
  qi: { name: "Qing", full: "Império Qing", capital: "Pequim", faith: "Estado confuciano; governantes manchus, patronos do budismo tibetano", pal: 'blue' },
  ru: { name: "Russo", full: "Rússia (Moscóvia, depois o Império Russo)", capital: "Moscou, depois São Petersburgo", faith: "Cristianismo ortodoxo", pal: 'dark' },
};
export const RULERS = {
  mehmed: { name: "Maomé II", r: [1451, 1481], emp: 'ot' }, selim: { name: "Selim I", r: [1512, 1520], emp: 'ot' }, suleyman: { name: "Solimão I", r: [1520, 1566], emp: 'ot' },
  ismail: { name: "Ismail I", r: [1501, 1524], emp: 'sa' }, abbas: { name: "Abbas I", r: [1588, 1629], emp: 'sa' },
  babur: { name: "Babur", r: [1526, 1530], emp: 'mu' }, akbar: { name: "Akbar", r: [1556, 1605], emp: 'mu' }, shahjahan: { name: "Shah Jahan", r: [1628, 1658], emp: 'mu' }, aurangzeb: { name: "Aurangzeb", r: [1658, 1707], emp: 'mu' },
  kangxi: { name: "Kangxi", r: [1661, 1722], emp: 'qi' }, qianlong: { name: "Qianlong", r: [1735, 1796], emp: 'qi' },
  ivan3: { name: "Ivan III", r: [1462, 1505], emp: 'ru' }, ivan4: { name: "Ivan IV", r: [1533, 1584], emp: 'ru' }, peter: { name: "Pedro I", r: [1682, 1725], emp: 'ru' },
};
export const reign = k => `${RULERS[k].r[0]}–${RULERS[k].r[1]}`;

// ---------- the period's events (pow: who acted) ----------
export const EVENTS = [
  { y: 1453, pow: 'ot', short: "Constantinopla", text: "Constantinopla cai diante do canhão de Mehmed II" },
  { y: 1480, pow: 'ru', short: "Ugra", text: "Ivan III encerra o tributo à Horda Dourada" },
  { y: 1501, pow: 'sa', short: "Ismail", text: "Ismail I, xá em Tabriz, torna o Irã xiita" },
  { y: 1514, pow: 'ot', short: "Chaldiran", text: "Armas de fogo otomanas vencem os safávidas em Chaldiran" },
  { y: 1517, pow: 'ot', short: "Cairo", text: "Os otomanos conquistam o Egito mameluco" },
  { y: 1526, pow: 'mu', short: "Panipat", text: "Babur vence em Panipat; os otomanos vencem em Mohács" },
  { y: 1529, pow: 'ot', short: "Viena", text: "O cerco de Viena por Solimão fracassa" },
  { y: 1547, pow: 'ru', short: 'tsar', text: "Ivan IV é coroado tsar" },
  { y: 1552, pow: 'ru', short: "Cazã", text: "Ivan IV toma Cazã (Astracã, 1556)" },
  { y: 1556, pow: 'mu', short: "Akbar", text: "Akbar torna-se imperador mogol" },
  { y: 1582, pow: 'ru', short: "Sibir", text: "Os cossacos de Yermak tomam Sibir" },
  { y: 1598, pow: 'sa', short: "Isfahan", text: "Abas I faz de Isfahan sua capital" },
  { y: 1616, pow: 'qi', short: "Jin Posterior", text: "Nurhaci funda o Jin Posterior dos manchus" },
  { y: 1639, pow: 'ru', short: "Pacífico", text: "Os cossacos chegam ao Pacífico" },
  { y: 1644, pow: 'qi', short: "Pequim", text: "Os manchus tomam Pequim: a dinastia Qing" },
  { y: 1654, pow: 'ru', short: "Pereiaslav", text: "Os cossacos da Ucrânia aceitam o tsar" },
  { y: 1683, pow: 'qi', short: "Taiwan", text: "Os Qing tomam Taiwan; os otomanos fracassam em Viena" },
  { y: 1689, pow: 'ru', short: "Nertchinsk", text: "Tratado de Nertchinsk: fronteira entre a Rússia e os Qing" },
  { y: 1699, pow: 'ot', short: "Karlowitz", text: "Karlowitz: os otomanos cedem a Hungria" },
  { y: 1707, pow: 'mu', short: "Aurangzeb", text: "Aurangzeb morre; os mogóis entram em declínio" },
  { y: 1721, pow: 'ru', short: 'empire', text: "Pedro I proclama o Império Russo" },
  { y: 1722, pow: 'sa', short: "Afegãos", text: "Rebeldes afegãos tomam Isfahan" },
  { y: 1736, pow: 'sa', short: "Nader", text: "Nader Xá põe fim à dinastia safávida" },
  { y: 1739, pow: 'mu', short: "Karnal", text: "Nader Xá saqueia Délhi" },
];
export const ev = s => EVENTS.find(e => e.short === s).y;
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };

// ---------- the regions each empire ruled (where: on a hex tile { country, lon, lat }). end: the years it was lost ----------
const is = (...cs) => t => cs.includes(t.country);
const IN = (t, lo0, lo1, la0, la1) => t.lon >= lo0 && t.lon < lo1 && t.lat >= la0 && t.lat < la1;
export const RULE = [
  // Ottoman
  { pow: 'ot', name: "Constantinopla", d0: 1453, d1: 1453.5, seed: [28.98, 41.01], near: 0.8 },
  { pow: 'ot', name: "o oeste da Anatólia e a Trácia", d0: 1400, d1: 1400, seed: [29, 40], where: t => t.country === 'Turkey' && t.lon < 32.5 },
  { pow: 'ot', name: "Bulgária, Macedônia e Grécia", d0: 1400, d1: 1400, seed: [25, 42], where: is("Bulgária", "Macedônia", "Grécia") },
  { pow: 'ot', name: "Sérvia, Bósnia e Montenegro", d0: 1455, d1: 1499, seed: [20.9, 44.66], where: is("Sérvia", "Kosovo", "Bósnia e Herz.", "Montenegro") },
  { pow: 'ot', name: "o centro da Anatólia", d0: 1461, d1: 1474, seed: [32.5, 37.9], where: t => t.country === 'Turkey' && t.lon < 38 },
  { pow: 'ot', name: "Albânia", d0: 1468, d1: 1479, seed: [19.8, 41.3], where: is("Albânia") },
  { pow: 'ot', name: "Crimeia (um canato vassalo)", d0: 1475, d1: 1476, seed: [35.38, 45.03], where: t => t.country === 'Ukraine' && t.lat < 46.3 && t.lon > 32.5 },
  { pow: 'ot', name: "Valáquia e Moldávia (vassalas)", d0: 1476, d1: 1541, seed: [26.1, 44.4], where: is("Romênia", "Moldávia") },
  { pow: 'ot', name: "o leste da Anatólia", d0: 1514, d1: 1516, seed: [38, 38.5], where: is('Turkey') },
  { pow: 'ot', name: "Síria e Palestina", d0: 1516, d1: 1517, seed: [37.16, 36.2], where: is("Síria", "Líbano", "Israel", "Palestina", "Jordânia") },
  { pow: 'ot', name: "Egito", d0: 1517, d1: 1517.6, seed: [31.24, 30.04], where: is("Egito") },
  { pow: 'ot', name: "o Hejaz (Meca e Medina)", d0: 1517, d1: 1518, seed: [39.8, 21.4], where: t => t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19 && t.lat < 29 },
  { pow: 'ot', name: "Argel", d0: 1516, d1: 1529, seed: [3.06, 36.75], where: t => t.country === 'Algeria' && t.lat > 34.5 },
  { pow: 'ot', name: 'Hungary', d0: 1526, d1: 1541, e0: 1686, e1: 1699, seed: [18.68, 45.99], where: t => t.country === 'Hungary' && !(t.lat > 47.6 && t.lon < 19.5) },
  { pow: 'ot', name: "Iraque", d0: 1534, d1: 1546, seed: [44.37, 33.31], where: is("Iraque") },
  { pow: 'ot', name: 'Yemen', d0: 1538, d1: 1547, e0: 1630, e1: 1636, seed: [45.03, 12.8], where: t => t.country === 'Yemen' && t.lon < 46 },
  { pow: 'ot', name: "Trípoli", d0: 1551, d1: 1556, seed: [13.19, 32.89], where: t => t.country === 'Libya' && t.lat > 30 },
  { pow: 'ot', name: "Chipre", d0: 1570, d1: 1571, seed: [33.36, 35.18], where: is("Chipre", "Chipre do Norte") },
  { pow: 'ot', name: "Túnis", d0: 1574, d1: 1575, seed: [10.18, 36.8], where: is("Tunísia") },
  // Safavid
  { pow: 'sa', name: 'Iran', d0: 1501, d1: 1510, e0: 1722, e1: 1736, seed: [46.29, 38.08], where: is('Iran', "Azerbaijão", "Armênia") },
  { pow: 'sa', name: "Iraque", d0: 1508, d1: 1509, e0: 1534, e1: 1535, seed: [44.37, 33.31], where: is("Iraque") },
  { pow: 'sa', name: "Herat", d0: 1510, d1: 1511, e0: 1717, e1: 1722, seed: [62.2, 34.35], where: t => t.country === 'Afghanistan' && t.lon < 64.5 },
  // Mughal
  { pow: 'mu', name: "Cabul", d0: 1504, d1: 1505, e0: 1738, e1: 1740, seed: [69.17, 34.53], where: t => t.country === 'Afghanistan' && t.lon > 67.5 && t.lat > 33.3 },
  { pow: 'mu', name: "Guzerate", d0: 1572, d1: 1573, e0: 1730, e1: 1750, seed: [72.58, 23.02], where: t => t.country === 'India' && t.lon < 73.8 && t.lat >= 20 && t.lat < 24.2 },
  { pow: 'mu', name: "Caxemira", d0: 1586, d1: 1587, seed: [74.8, 34.08], where: t => ['India', 'Pakistan', "Geleira Siachen"].includes(t.country) && t.lat >= 33 && t.lon < 76.5 },
  { pow: 'mu', name: "o Punjab, Délhi e Agra", d0: 1526, d1: 1530, seed: [76.97, 29.39], where: t => (t.country === 'India' && IN(t, 70.5, 80.5, 26, 33)) || (t.country === 'Pakistan' && t.lon >= 69.5 && t.lat >= 28.5 && t.lat < 33) },
  { pow: 'mu', name: "Rajputana e Malwa", d0: 1558, d1: 1570, e0: 1730, e1: 1750, seed: [74.64, 26.45], where: t => t.country === 'India' && IN(t, 68, 80.5, 22, 26) },
  { pow: 'mu', name: "Bengala e Bihar", d0: 1574, d1: 1576, e0: 1717, e1: 1740, seed: [85.1, 25.6], where: t => t.country === 'Bangladesh' || (t.country === 'India' && t.lon >= 80.5 && t.lon < 92 && t.lat >= 21.5 && !(t.lat > 26.2 && t.lon > 89.6)) },
  { pow: 'mu', name: "Sindh", d0: 1591, d1: 1592, e0: 1739, e1: 1745, seed: [67.9, 24.75], where: t => t.country === 'Pakistan' && t.lat < 28.5 && t.lon >= 66.5 },
  { pow: 'mu', name: "Orissa", d0: 1590, d1: 1592, e0: 1741, e1: 1750, seed: [85.8, 20.3], where: t => t.country === 'India' && IN(t, 81, 88, 17.5, 21.5) },
  { pow: 'mu', name: "Khandesh e Berar", d0: 1595, d1: 1601, e0: 1724, e1: 1740, seed: [76.23, 21.31], where: t => t.country === 'India' && t.lat >= 19 && t.lat < 22 && t.lon < 81 },
  { pow: 'mu', name: "Ahmadnagar", d0: 1633, d1: 1636, e0: 1724, e1: 1740, seed: [74.74, 19.09], where: t => t.country === 'India' && t.lat >= 17.5 && t.lat < 19 && t.lon < 81 },
  { pow: 'mu', name: "Bijapur e Golconda", d0: 1686, d1: 1687, e0: 1724, e1: 1740, seed: [75.71, 16.83], where: t => t.country === 'India' && t.lat >= 14 && t.lat < 17.5 },
  { pow: 'mu', name: "o Carnático", d0: 1690, d1: 1700, e0: 1724, e1: 1740, seed: [79.4, 12.25], where: t => t.country === 'India' && t.lat >= 10.5 && t.lat < 14 },
  // Qing
  { pow: 'qi', name: "Manchúria", d0: 1616, d1: 1640, seed: [124.83, 41.7], where: t => (t.country === 'China' && t.lon >= 119 && t.lat >= 40.5) || (t.country === 'Russia' && t.lon >= 121 && t.lat < 54) },
  { pow: 'qi', name: "Mongólia Interior", d0: 1632, d1: 1636, seed: [111.7, 40.8], where: t => t.country === 'China' && t.lat >= 40.5 && t.lon >= 106 },
  { pow: 'qi', name: "China propriamente dita (as terras Ming)", d0: 1644, d1: 1662, seed: [116.4, 39.9], where: t => t.country === 'China' && t.lat < 40.5 && (t.lon >= 103 || (t.lon >= 98 && t.lat >= 36) || (t.lon >= 97.5 && t.lat < 29)) },
  { pow: 'qi', name: "Taiwan", d0: 1683, d1: 1684, seed: [120.2, 23], where: is("Taiwan") },
  { pow: 'qi', name: "Mongólia (os khalkhas)", d0: 1688, d1: 1697, seed: [113, 46.5], where: is("Mongólia") },
  { pow: 'qi', name: "Tibete (um protetorado)", d0: 1720, d1: 1721, seed: [91.1, 29.65], where: t => t.country === 'China' && t.lat < 32 && t.lon >= 78 && t.lon < 103 },
  { pow: 'qi', name: "Qinghai", d0: 1723, d1: 1724, seed: [101.78, 36.62], where: t => t.country === 'China' && t.lat < 39 && t.lon >= 89 && t.lon < 103 },
  // Russia (Kaliningrad, Prussian then, is left out)
  { pow: 'ru', name: "Moscóvia", d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && IN(t, 33, 44, 53.5, 57.5) },
  { pow: 'ru', name: "Conquistas de Ivan III: Novgorod, Tver e o norte", d0: 1462, d1: 1505, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 50 && t.lat >= 52 },
  { pow: 'ru', name: "a fronteira sul", d0: 1503, d1: 1600, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 44 && t.lat >= 50 },
  { pow: 'ru', name: "Cazã e Astracã", d0: 1552, d1: 1557, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon >= 44 && t.lon < 56 && t.lat >= 45 },
  { pow: 'ru', name: "o oeste da Sibéria", d0: 1582, d1: 1600, seed: [68.25, 58.2], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 75 && t.lat >= 55 },
  { pow: 'ru', name: "o centro da Sibéria", d0: 1604, d1: 1630, seed: [84.95, 56.5], where: t => t.country === 'Russia' && t.lon >= 75 && t.lon < 100 && t.lat >= 52 },
  { pow: 'ru', name: "o leste da Sibéria, até o Pacífico", d0: 1632, d1: 1649, seed: [129.7, 62], where: t => t.country === 'Russia' && t.lon >= 110 && t.lat >= 54 },
  { pow: 'ru', name: "Lago Baikal", d0: 1640, d1: 1666, seed: [104.3, 52.3], where: t => t.country === 'Russia' && t.lon >= 100 && t.lon < 121 && t.lat >= 49 },
  { pow: 'ru', name: "Ucrânia da margem esquerda", d0: 1654, d1: 1667, seed: [31.45, 50.07], where: t => t.country === 'Ukraine' && t.lon >= 31 && t.lat >= 48.5 },
  { pow: 'ru', name: "Estônia e Livônia", d0: 1710, d1: 1721, seed: [24.75, 59.44], where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lon >= 24.5) },
  { pow: 'ru', name: "os fortes da estepe do sul da Sibéria", d0: 1716, d1: 1730, seed: [73.37, 54.98], where: t => t.country === 'Russia' && t.lon >= 56 && t.lon < 100 && t.lat < 55 },
];
// lifts, so neighbouring empires of one colour still part at an inked step
export const LIFT = { ot: 0.16, sa: 0.3, mu: 0.22, qi: 0.18, ru: 0.12 };

// ---------- the cover: the five empires, year by year ----------
export const EMPS = { run: 36 };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / EMPS.run));
// capitals, rising in the year they became one (Moscow throughout)
export const CAPITALS = [
  { name: "Moscou", y: 1400, lon: 37.62, lat: 55.75, pow: 'ru' },
  { name: "Istambul", y: 1453, lon: 28.98, lat: 41.01, pow: 'ot' },
  { name: "Tabriz", y: 1501, lon: 46.29, lat: 38.08, end: 1598, pow: 'sa' },
  { name: "Isfahan", y: 1598, lon: 51.67, lat: 32.65, end: 1736, pow: 'sa' },
  { name: "Agra", y: 1526, lon: 78.01, lat: 27.18, pow: 'mu' },
  { name: "Pequim", y: 1644, lon: 116.4, lat: 39.9, pow: 'qi' },
  { name: "São Petersburgo", y: 1712, lon: 30.32, lat: 59.94, pow: 'ru' },   // founded 1703; the capital from 1712
];
// the empires standing in a year (an empire stands from its first region's date until its last region is lost)
export const rulingNow = y => Object.keys(EMP).filter(k => RULE.some(r => r.pow === k && r.d0 <= y && (r.e1 === undefined || y < r.e1)));

// ---------- 3.1 the gunpowder battles on the map of the Islamic world ----------
export const GUNS = { run: 36, recoil: 4 };   // a cannon fires every run / 9 s: 4 s
export const gunYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / GUNS.run));
// win: the side that won (pow, or 'na' for Nader Shah); lose: whom it beat
export const BATTLES = [
  { key: 'const', y: 1453, name: "Constantinopla", lon: 28.98, lat: 41.01, win: 'ot', lose: "o Império Bizantino", note: "Bombardas otomanas, entre elas o grande canhão de Orban, abrem brechas nas muralhas terrestres após um cerco de cerca de sete semanas" },
  { key: 'chaldiran', y: 1514, name: "Chaldiran", lon: 44.0, lat: 39.1, win: 'ot', lose: "os safávidas", note: "A artilharia de campo otomana e os mosquetes dos janízaros destroçam a cavalaria safávida" },
  { key: 'marj', y: 1516, name: "Marj Dabiq", lon: 37.3, lat: 36.5, win: 'ot', lose: "os mamelucos", note: "O poder de fogo otomano derrota o sultão mameluco; o Egito cai no ano seguinte" },
  { key: 'mohacs', y: 1526, name: "Mohács", lon: 18.68, lat: 45.99, win: 'ot', lose: 'Hungary', note: "O exército de Solimão destrói o exército húngaro; o rei Luís II morre" },
  { key: 'panipat', y: 1526, name: "Panipat", lon: 76.97, lat: 29.39, win: 'mu', lose: "Ibrahim Lodi, sultão de Délhi", note: "Os canhões de campo e os mosquetes de mecha de Babur, atrás de uma linha de carroças, derrotam um exército muito maior, com elefantes de guerra" },
  { key: 'vienna', y: 1529, name: "Viena", lon: 16.37, lat: 48.21, win: null, lose: "os otomanos", note: "O cerco otomano fracassa, como o segundo, em 1683: o limite da Europa otomana" },
  { key: 'karnal', y: 1739, name: "Karnal", lon: 76.98, lat: 29.69, win: 'na', lose: "os mogóis", note: "Nader Xá do Irã derrota o exército mogol e saqueia Délhi" },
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
  protestant: { name: "Protestante", side: 'new' }, catholic: { name: "Católico", side: 'old' },
  shia: { name: "Islamismo xiita", side: 'new' }, sunni: { name: "Islã sunita", side: 'old' },
  sikh: { name: "Siquismo", side: 'new' }, orthodox: { name: "Cristianismo ortodoxo", side: 'orth' },
};
const CATHOLIC = ["Espanha", "Portugal", "França", "Itália", "Bélgica", "Países Baixos", "Luxemburgo", 'Germany', "Áustria", 'Switzerland', "Tchéquia", "Eslováquia", "Polônia", "Lituânia", 'Latvia', 'Estonia', "Irlanda", 'United Kingdom', "Dinamarca", "Noruega", "Suécia", "Finlândia", "Croácia", "Eslovênia", 'Hungary'];
export const FAITHS = [
  // the Reformation: Protestant churches established by law, region by region (Peace of Augsburg 1555; the Dutch Republic 1581)
  { creed: 'protestant', name: "Saxônia e norte da Alemanha", d0: 1517, d1: 1545, seed: [12.65, 51.87], where: t => t.country === 'Germany' && t.lat >= 50.3 },
  { creed: 'protestant', name: "Zurique, Berna e Genebra", d0: 1523, d1: 1541, seed: [8.54, 47.37], where: t => t.country === 'Switzerland' && (t.lat > 47.1 || t.lon < 7.2) },
  { creed: 'protestant', name: "Livônia (Riga, Tallinn)", d0: 1523, d1: 1530, seed: [24.1, 56.95], where: is('Estonia', 'Latvia') },
  { creed: 'protestant', name: "Suécia e Finlândia", d0: 1527, d1: 1540, seed: [18.07, 59.33], where: is("Suécia", "Finlândia") },
  { creed: 'protestant', name: "Inglaterra", d0: 1534, d1: 1559, seed: [-0.13, 51.5], where: t => t.country === 'United Kingdom' && t.lat < 55 && t.lon > -5.4 },
  { creed: 'protestant', name: "Dinamarca e Noruega", d0: 1536, d1: 1540, seed: [12.57, 55.68], where: is("Dinamarca", "Noruega") },
  { creed: 'protestant', name: "Escócia", d0: 1560, d1: 1561, seed: [-3.19, 55.95], where: t => t.country === 'United Kingdom' && t.lat >= 55 },
  { creed: 'protestant', name: "a República Holandesa", d0: 1572, d1: 1581, seed: [4.9, 52.37], where: is("Países Baixos") },
  { creed: 'catholic', name: "Europa católica", d0: 1400, d1: 1400, seed: [12.5, 41.9], where: t => CATHOLIC.includes(t.country) && !(t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) },
  // Shia Iran: Ismail's conversion of a mostly Sunni country, from Tabriz
  { creed: 'shia', name: "Irã safávida", d0: 1501, d1: 1512, seed: [46.29, 38.08], where: is('Iran', "Azerbaijão") },
  // the Punjab, where Guru Nanak taught (from about 1499) and Amritsar's Harmandir Sahib received the Adi Granth (1604)
  { creed: 'sikh', name: "o Punjab", d0: 1499, d1: 1604, seed: [75.0, 31.9], where: t => ['India', 'Pakistan'].includes(t.country) && IN(t, 71.5, 77.5, 29.5, 32.8) },
  { creed: 'sunni', name: "as terras otomanas", d0: 1400, d1: 1400, seed: [28.98, 41.01], where: t => ['Turkey', "Grécia", "Bulgária", "Macedônia", "Sérvia", "Kosovo", "Bósnia e Herz.", "Albânia", "Montenegro", "Síria", "Líbano", "Israel", "Palestina", "Jordânia", "Iraque", "Egito", 'Libya', "Tunísia", 'Algeria', "Chipre", "Chipre do Norte"].includes(t.country) || (t.country === 'Hungary' && t.lon > 18 && t.lat < 47.6) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { creed: 'sunni', name: "o Irã antes dos safávidas", d0: 1400, d1: 1400, e0: 1501, e1: 1512, seed: [46.29, 38.08], where: is('Iran', "Azerbaijão") },
  { creed: 'sunni', name: "Marrocos, Arábia e Ásia Central", d0: 1400, d1: 1400, seed: [-6.8, 34], where: is("Marrocos", "Saara Ocid.", 'Saudi Arabia', 'Yemen', "Omã", "Emirados Árabes Unidos", "Catar", "Kuwait", "Uzbequistão", "Turcomenistão", "Tajiquistão", "Quirguistão", 'Afghanistan') },
  { creed: 'sunni', name: "as terras mogóis (antes, de Délhi)", d0: 1400, d1: 1400, seed: [77.2, 28.6], where: t => t.country === 'Bangladesh' || t.country === 'Pakistan' || (t.country === 'India' && t.lat >= 21.5 && t.lon < 92 && !(t.lat > 26.2 && t.lon > 89.6) && !(t.lat > 33 && t.lon > 76.5)) },
  { creed: 'orthodox', name: 'Russia', d0: 1400, d1: 1400, seed: [37.62, 55.75], where: t => t.country === 'Russia' && t.lon >= 27 && t.lon < 60 && t.lat >= 50 },
  { creed: 'orthodox', name: "Valáquia e Moldávia", d0: 1400, d1: 1400, seed: [26.1, 44.4], where: is("Romênia", "Moldávia") },
];
// the places the page names, rising as the year reaches them
export const SITES = [
  { key: 'rome', name: "Roma", y: 1400, lon: 12.5, lat: 41.9, creed: 'catholic' },
  { key: 'istanbul', name: "Istambul", y: 1400, lon: 28.98, lat: 41.01, creed: 'sunni' },
  { key: 'tabriz', name: "Tabriz", y: 1501, lon: 46.29, lat: 38.08, creed: 'shia' },
  { key: 'wittenberg', name: "Wittenberg", y: 1517, lon: 12.65, lat: 51.87, creed: 'protestant' },
  { key: 'london', name: "Londres", y: 1534, lon: -0.13, lat: 51.5, creed: 'protestant' },
  { key: 'geneva', name: "Genebra", y: 1541, lon: 6.14, lat: 46.2, creed: 'protestant' },
  { key: 'trent', name: "Trento", y: 1545, lon: 11.12, lat: 46.07, creed: 'catholic' },
  { key: 'fatehpur-sikri', name: "Fatehpur Sikri", y: 1575, lon: 77.67, lat: 27.09, creed: 'sunni' },
  { key: 'amritsar', name: "Amritsar", y: 1604, lon: 74.87, lat: 31.63, creed: 'sikh' },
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
  { pow: 'ot', a: 1299, b: 1922, name: "dinastia otomana, c. 1299–1922" },
  { pow: 'sa', a: 1501, b: 1736, name: "dinastia safávida, 1501–1736" },
  { pow: 'mu', a: 1526, b: 1857, name: "dinastia mogol, 1526–1857 (interlúdio Suri, 1540–1555)" },
  { pow: 'qi', a: 1616, b: 1912, name: "o Jin Posterior desde 1616, rebatizado Qing em 1636; governantes da China, 1644–1912" },
  { pow: 'ru', a: 1400, b: 1917, name: "grão-príncipes de Moscou, depois tsares (desde 1547) e imperadores (desde 1721), até 1917" },
];
// greatest extent, million km² (Taagepera); Russia's at 1750, a range (14–17) whose middle is drawn
export const AREA = [
  { pow: 'ot', km2: 5.2, y: 1683 }, { pow: 'sa', km2: 2.9, y: 1630 }, { pow: 'mu', km2: 4.0, y: 1690 },
  { pow: 'qi', km2: 14.7, y: 1790 }, { pow: 'ru', km2: 15.5, y: 1750, range: [14, 17] },
];
export const RUSSIA = { area1533: 2.8, area1584: 5.4, pop: [[1500, 6], [1600, 12], [1646, 14], [1719, 15.7]] };   // million km², million people
export const barU = (c, i) => { const u = frac(c / COMP.run); return smooth(0.05 + 0.1 * i, 0.15 + 0.1 * i, u) * (1 - smooth(0.92, 0.99, u)); };
