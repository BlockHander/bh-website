// Transoceanic interconnections, c. 1450–1750: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every loop closes on its scene's run (40 s each). Sources are noted
// line by line (Britannica unless said); where historians disagree the page says "about" or "estimates vary".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const RUN = 40;
export const PERIOD = { from: 1450, to: 1750 };
export const EXAM = '12–15%';

// ---------- the cover: who held what, year by year, on the world map ----------
// pow: pt Portugal, es Spain (red: the Iberian maritime empires); nl the Dutch, en England, fr France (blue: the
// northern Europeans and their companies); land: the great land-based states (dark). Each region spreads from its seed
// between d0 and d1; `lost: [year, pow]` hands it on. near: tiles within that many degrees of the seed (a post).
// Regions and dates are approximate: a schematic of control and claims, not a survey.
export const COVER = { run: RUN };
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / COVER.run));
const US = (...s) => t => s.includes(t.state) && t.lon > -81.5;
export const RULE = [
  // Iberia and its posts
  { pow: 'pt', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  { pow: 'es', name: 'Castile and Aragon', d0: 1400, d1: 1400, seed: [-3.7, 40.4], where: t => t.country === 'Spain' },
  { pow: 'pt', name: 'Elmina', d0: 1482, d1: 1482, seed: [-1.35, 5.1], near: 2.6, lost: [1637, 'nl'] },   // Dutch take it, 1637
  { pow: 'pt', name: 'Sofala and Mozambique', d0: 1505, d1: 1510, seed: [40.7, -15.0], near: 4 },          // Sofala 1505, Mozambique Island 1507
  { pow: 'pt', name: 'Goa', d0: 1510, d1: 1510, seed: [73.8, 15.5], near: 2.4 },                           // Albuquerque, 1510
  { pow: 'pt', name: 'Malacca', d0: 1511, d1: 1511, seed: [102.25, 2.2], near: 2.4, lost: [1641, 'nl'] },
  { pow: 'pt', name: 'Hormuz', d0: 1515, d1: 1515, seed: [56.3, 27.1], near: 2.4, lost: [1622, 'land'] },  // to Safavid Persia with English ships
  { pow: 'pt', name: 'Ceylon coast', d0: 1517, d1: 1530, seed: [79.9, 6.9], near: 2.6, lost: [1658, 'nl'] },
  { pow: 'pt', name: 'Macau', d0: 1557, d1: 1557, seed: [113.5, 22.2], near: 1.8 },
  { pow: 'pt', name: 'Angola', d0: 1576, d1: 1620, seed: [13.2, -8.8], near: 4.5 },                       // Luanda, 1576
  { pow: 'pt', name: 'Brazil (the coast)', d0: 1500, d1: 1600, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > -46.5 },
  { pow: 'pt', name: 'Brazil (the interior)', d0: 1600, d1: 1750, seed: [-46.6, -23.5], where: t => t.country === 'Brazil' },   // bandeirantes; Treaty of Madrid, 1750
  { pow: 'es', name: 'Cuba', d0: 1511, d1: 1514, seed: [-77.9, 21.4], where: t => t.country === 'Cuba' },
  { pow: 'es', name: 'Panama', d0: 1510, d1: 1519, seed: [-79.5, 9], where: t => t.country === 'Panama' || t.country === 'Costa Rica' },
  { pow: 'es', name: 'Central Mexico', d0: 1519, d1: 1525, seed: [-96.1, 19.2], where: t => t.country === 'Mexico' && t.lat < 22.5 },
  { pow: 'es', name: 'Central America', d0: 1523, d1: 1530, seed: [-90.5, 14.6], where: t => ['Guatemala', 'El Salvador', 'Honduras', 'Nicaragua'].includes(t.country) },
  { pow: 'es', name: 'Northern New Spain', d0: 1530, d1: 1600, seed: [-102.6, 22.8], where: t => t.country === 'Mexico' },
  { pow: 'es', name: 'Peru and the Andes', d0: 1532, d1: 1545, seed: [-78.5, -7.2], where: t => ['Peru', 'Ecuador', 'Bolivia'].includes(t.country) },
  { pow: 'es', name: 'New Granada and Venezuela', d0: 1525, d1: 1570, seed: [-74.2, 11.2], where: t => t.country === 'Colombia' || t.country === 'Venezuela' },
  { pow: 'es', name: 'Chile', d0: 1541, d1: 1560, seed: [-70.65, -33.45], where: t => t.country === 'Chile' && t.lat > -38 },
  { pow: 'es', name: 'Río de la Plata', d0: 1537, d1: 1580, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' || (t.country === 'Argentina' && t.lat > -35) },
  { pow: 'es', name: 'Florida', d0: 1565, d1: 1570, seed: [-81.3, 29.9], where: t => t.state === 'FL' },
  { pow: 'es', name: 'New Mexico', d0: 1598, d1: 1610, seed: [-106.3, 35.5], where: t => t.state === 'NM' },
  { pow: 'es', name: 'Texas', d0: 1690, d1: 1720, seed: [-98.5, 29.4], where: t => t.state === 'TX' },
  { pow: 'es', name: 'The Philippines', d0: 1565, d1: 1600, seed: [123.9, 10.3], where: t => t.country === 'Philippines' },   // Cebu 1565, Manila 1571
  // the northern Europeans: homes, then colonies and company posts
  { pow: 'en', name: 'England', d0: 1400, d1: 1400, seed: [-0.1, 51.5], where: t => t.country === 'United Kingdom' },
  { pow: 'nl', name: 'The Netherlands', d0: 1400, d1: 1400, seed: [4.9, 52.4], where: t => t.country === 'Netherlands' },
  { pow: 'fr', name: 'France', d0: 1400, d1: 1400, seed: [2.35, 48.85], where: t => t.country === 'France' && t.lat > 40 },
  { pow: 'en', name: 'Virginia and Maryland', d0: 1607, d1: 1640, seed: [-76.8, 37.2], where: US('VA', 'MD') },
  { pow: 'en', name: 'New England', d0: 1620, d1: 1640, seed: [-70.7, 42], where: US('MA', 'CT', 'RI', 'NH', 'ME', 'VT') },
  { pow: 'nl', name: 'New Netherland', d0: 1624, d1: 1630, seed: [-74, 40.7], where: US('NY', 'NJ', 'DE'), lost: [1664, 'en'] },
  { pow: 'en', name: 'Pennsylvania', d0: 1681, d1: 1690, seed: [-75.2, 40], where: US('PA') },
  { pow: 'en', name: 'The Carolinas', d0: 1663, d1: 1700, seed: [-79.9, 32.8], where: US('NC', 'SC') },
  { pow: 'en', name: 'Georgia', d0: 1733, d1: 1740, seed: [-81.1, 32.1], where: US('GA') },
  { pow: 'en', name: 'Hudson’s Bay Company', d0: 1670, d1: 1690, seed: [-80, 51.3], where: t => t.country === 'Canada' && t.lon > -96 && t.lon < -76 && t.lat > 50 && t.lat < 61 },
  { pow: 'fr', name: 'New France', d0: 1608, d1: 1670, seed: [-71.2, 46.8], where: t => t.country === 'Canada' && t.lon > -82 && t.lon < -60 && t.lat > 43 && t.lat <= 50 },
  { pow: 'fr', name: 'Louisiana', d0: 1699, d1: 1720, seed: [-90.1, 30], where: t => t.state === 'LA' || t.state === 'MS' },
  { pow: 'nl', name: 'Guyana and Suriname', d0: 1616, d1: 1670, seed: [-58.2, 6.8], where: t => t.country === 'Guyana' || t.country === 'Suriname' },
  { pow: 'fr', name: 'French Guiana', d0: 1664, d1: 1670, seed: [-52.3, 4.9], where: t => t.country === 'France' && t.lat < 10 },
  { pow: 'nl', name: 'The Moluccas', d0: 1605, d1: 1621, seed: [128.2, -3.7], near: 4 },                  // Ambon 1605, Banda 1621
  { pow: 'nl', name: 'Java', d0: 1619, d1: 1750, seed: [106.8, -6.2], where: t => t.country === 'Indonesia' && t.lat < -5.5 && t.lon < 115 },   // Batavia, 1619
  { pow: 'nl', name: 'Taiwan', d0: 1624, d1: 1630, seed: [120.2, 23], where: t => t.country === 'Taiwan', lost: [1662, 'land'] },   // Koxinga, 1662
  { pow: 'nl', name: 'The Cape', d0: 1652, d1: 1750, seed: [18.4, -33.9], where: t => t.country === 'South Africa' && t.lon < 23 && t.lat < -30 },
  { pow: 'en', name: 'Madras, Bombay, Calcutta', d0: 1639, d1: 1690, seed: [80.3, 13.1], where: t => [[80.3, 13.1], [72.9, 19.1], [88.4, 22.6]].some(([lo, la]) => Math.hypot(t.lon - lo, t.lat - la) < 1.8) },
  { pow: 'fr', name: 'Pondicherry', d0: 1674, d1: 1674, seed: [79.8, 11.9], near: 1.4 },
  // the land-based states
  { pow: 'land', name: 'The Ottoman Empire', d0: 1400, d1: 1400, seed: [28.98, 41.0], where: t => ['Turkey', 'Greece', 'Bulgaria', 'Serbia', 'Bosnia and Herz.', 'Albania', 'Montenegro'].includes(t.country) },
  { pow: 'land', name: 'Ottoman Syria, Egypt and Arabia', d0: 1516, d1: 1520, seed: [36.3, 33.5], where: t => ['Syria', 'Jordan', 'Egypt'].includes(t.country) || (t.country === 'Saudi Arabia' && t.lon < 41 && t.lat > 19) },
  { pow: 'land', name: 'Ottoman Iraq', d0: 1534, d1: 1536, seed: [44.4, 33.3], where: t => t.country === 'Iraq' },
  { pow: 'land', name: 'Ottoman Hungary', d0: 1526, d1: 1541, seed: [19, 47.5], where: t => t.country === 'Hungary' },
  { pow: 'land', name: 'Ottoman North Africa', d0: 1516, d1: 1574, seed: [3, 36.7], where: t => ['Algeria', 'Tunisia', 'Libya'].includes(t.country) && t.lat > 31 },
  { pow: 'land', name: 'Safavid Persia', d0: 1501, d1: 1510, seed: [46.3, 38.1], where: t => ['Iran', 'Azerbaijan', 'Armenia'].includes(t.country) },
  { pow: 'land', name: 'The Mughal north', d0: 1526, d1: 1576, seed: [77, 29.4], where: t => ['Pakistan', 'Bangladesh'].includes(t.country) || (t.country === 'India' && t.lat > 22) },   // Panipat 1526; Bengal 1576
  { pow: 'land', name: 'The Mughal Deccan', d0: 1595, d1: 1690, seed: [75.3, 19.9], where: t => t.country === 'India' && t.lat > 11 },   // Golconda falls 1687
  { pow: 'land', name: 'Ming, then Qing, China', d0: 1400, d1: 1400, seed: [116.4, 39.9], where: t => t.country === 'China' },
  { pow: 'land', name: 'Japan', d0: 1400, d1: 1400, seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { pow: 'land', name: 'Muscovy', d0: 1400, d1: 1400, seed: [37.6, 55.75], where: t => t.country === 'Russia' && t.lon < 45 },
  { pow: 'land', name: 'Kazan and Astrakhan', d0: 1552, d1: 1556, seed: [49.1, 55.8], where: t => t.country === 'Russia' && t.lon < 62 },
  { pow: 'land', name: 'Siberia', d0: 1582, d1: 1649, seed: [65.5, 58], where: t => t.country === 'Russia' },   // Yermak 1582; Okhotsk, on the Pacific, 1647
];
export const POW = { pt: 'Portugal', es: 'Spain', nl: 'the Dutch', en: 'England', fr: 'France', land: 'a land empire' };
export const HUE = { pt: 'red', es: 'red', nl: 'blue', en: 'blue', fr: 'blue', land: 'dark' };
// the cover's moments (the readout): year → what happened
export const EVENTS = [
  { y: 1453, text: 'Ottomans take Constantinople' },
  { y: 1482, text: 'Portugal builds Elmina on the Gold Coast' },
  { y: 1488, text: 'Dias rounds the Cape of Good Hope' },
  { y: 1492, text: 'Columbus crosses the Atlantic for Castile' },
  { y: 1498, text: 'da Gama reaches Calicut by sea' },
  { y: 1510, text: 'Albuquerque takes Goa' },
  { y: 1521, text: 'Tenochtitlan falls; Magellan dies in the Philippines' },
  { y: 1526, text: 'Babur founds the Mughal Empire at Panipat' },
  { y: 1545, text: 'silver found at Potosí' },
  { y: 1571, text: 'Spain founds Manila; the galleons link Acapulco and Asia' },
  { y: 1582, text: 'Yermak’s Cossacks cross the Urals into Siberia' },
  { y: 1600, text: 'the English East India Company is chartered' },
  { y: 1602, text: 'the Dutch East India Company (VOC) is founded' },
  { y: 1619, text: 'the VOC founds Batavia on Java' },
  { y: 1639, text: 'Japan expels the Portuguese' },
  { y: 1644, text: 'the Manchu Qing take Beijing' },
  { y: 1652, text: 'the VOC settles the Cape' },
  { y: 1664, text: 'England takes New Netherland' },
  { y: 1701, text: 'Osei Tutu founds the Asante kingdom' },
  { y: 1736, text: 'the Safavid dynasty ends' },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };
// pins on the cover: the hubs of the new world economy, rising in their founding years
export const HUBS = [
  { key: 'elmina', name: 'Elmina', y: 1482, lon: -1.35, lat: 5.1, pow: 'pt' },
  { key: 'goa', name: 'Goa', y: 1510, lon: 73.8, lat: 15.5, pow: 'pt' },
  { key: 'potosi', name: 'Potosí', y: 1545, lon: -65.75, lat: -19.6, pow: 'es' },
  { key: 'macau', name: 'Macau', y: 1557, lon: 113.5, lat: 22.2, pow: 'pt' },
  { key: 'manila', name: 'Manila', y: 1571, lon: 121, lat: 14.6, pow: 'es' },
  { key: 'batavia', name: 'Batavia', y: 1619, lon: 106.8, lat: -6.2, pow: 'nl' },
  { key: 'jamestown', name: 'Jamestown', y: 1607, lon: -76.8, lat: 37.2, pow: 'en' },
  { key: 'quebec', name: 'Quebec', y: 1608, lon: -71.2, lat: 46.8, pow: 'fr' },
  { key: 'cape-town', name: 'Cape Town', y: 1652, lon: 18.4, lat: -33.9, pow: 'nl' },
];

// ---------- 4.1 technology: a caravel running south, its astrolabe finding the latitude ----------
// At an equinox the noon sun stands at the zenith over the equator, so its altitude is 90° − |latitude|: a navigator
// who measured the noon sun with an astrolabe (and a table of the sun's declination on other days) knew his latitude.
export const TECH = { run: RUN, lat0: 38.7, lat1: -34.4 };   // Lisbon to the Cape of Good Hope (34.4° S)
export const techLat = c => sweep(c, TECH.lat0, TECH.lat1, TECH.run);
export const sunAlt = lat => 90 - Math.abs(lat);
export const latText = lat => `${Math.abs(lat).toFixed(1)}° ${lat >= 0 ? 'N' : 'S'}`;
export const SHIPS = [
  { key: 'caravel', name: 'Caravel', when: '1400s', text: 'small and fast; lateen (triangular) sails let it tack into the wind' },
  { key: 'carrack', name: 'Carrack', when: '1400s–1500s', text: 'large, with castles fore and aft and square sails: a cargo ship for long voyages' },
  { key: 'fluyt', name: 'Fluyt', when: 'about 1595', text: 'Dutch: long, narrow and cheap to crew, built to carry bulk cargo' },
];
// where the tools came from
export const ORIGINS = [
  { key: 'compass', name: 'magnetic compass', from: 'China (used at sea by about 1100)' },
  { key: 'astrolabe', name: 'astrolabe', from: 'Greek, then Islamic, astronomy; a simpler sea version by the late 1400s' },
  { key: 'lateen', name: 'lateen sail', from: 'the Indian Ocean and the Mediterranean' },
];

// ---------- 4.2 voyages, on the world map (lon may run past −180: the drawing splits a route at the map's edge) ----------
export const VOY = [
  { key: 'dias', who: 'Bartolomeu Dias', pow: 'Portugal', pal: 'red', years: '1487–1488', y: 1488, what: 'rounds the Cape of Good Hope', u: [0.02, 0.12],
    pts: [[-9.1, 38.7], [-17, 28], [-19, 15], [-13, 5], [0, 2.5], [8, -2], [11, -15], [13.5, -26], [16.5, -34], [20, -36.5], [26.5, -34.5]] },
  { key: 'columbus', who: 'Christopher Columbus', pow: 'Castile', pal: 'blue', years: '1492', y: 1492, what: 'crosses to the Caribbean', u: [0.12, 0.22],
    pts: [[-6.9, 37.2], [-15.5, 28.1], [-35, 27], [-55, 25.5], [-74.5, 24], [-76, 21.5]] },
  { key: 'cabot', who: 'John Cabot', pow: 'England', pal: 'dark', years: '1497', y: 1497, what: 'reaches Newfoundland or Cape Breton', u: [0.22, 0.3],
    pts: [[-2.6, 51.4], [-12, 52], [-30, 53], [-45, 52], [-55.5, 49.5]] },
  { key: 'gama', who: 'Vasco da Gama', pow: 'Portugal', pal: 'red', years: '1497–1499', y: 1498, what: 'sails round Africa to Calicut, India', u: [0.3, 0.44],
    pts: [[-9.1, 38.7], [-21, 16], [-26, -5], [-22, -27], [0, -38], [18, -37], [33, -30], [41, -15], [40.5, -3.2], [55, 6], [75.8, 11.25]] },
  { key: 'magellan', who: 'Ferdinand Magellan and Juan Sebastián Elcano', pow: 'Spain', pal: 'blue', years: '1519–1522', y: 1519, what: 'the first voyage round the world', u: [0.44, 0.7],
    pts: [[-6.35, 36.8], [-16, 28], [-26, 5], [-35, -8], [-43.2, -22.9], [-57, -36], [-67.7, -49.3], [-70, -52.6], [-77, -51], [-80, -35], [-100, -20], [-140, -12], [-180, 5],
      [-215.3, 13.4], [-236.1, 10.3], [-232.6, 0.8], [-235, -9], [-270, -22], [-310, -35], [-340, -36.5], [-352, -22], [-368, 8], [-372, 25], [-366.35, 36.8]] },
  { key: 'hudson', who: 'Henry Hudson', pow: 'the Dutch East India Company', pal: 'dark', years: '1609', y: 1609, what: 'seeks a passage to Asia; sails up the Hudson River', u: [0.7, 0.8],
    pts: [[4.9, 52.4], [-4, 58.5], [-25, 57], [-45, 50], [-62, 43.5], [-74, 40.6], [-73.9, 42.6]] },
];
export const VOY_WIPE = [0.9, 0.98];
export const voyU = (c, i) => { const [a, b] = VOY[i].u; return smooth(a, b, frac(c / RUN)); };
export const voyWipe = c => smooth(...VOY_WIPE, frac(c / RUN));
export const voyNow = c => { const u = frac(c / RUN); let k = 0; VOY.forEach((v, i) => { if (u >= v.u[0]) k = i; }); return VOY[k]; };
export const MAGELLAN = { crew0: 270, ships0: 5, crew1: 18, mactan: 1521 };   // about 270 sailed in five ships; Victoria brought 18 home, 1522

// ---------- 4.3 the Columbian Exchange, worldwide: out of the Americas (red) and into them (blue) ----------
// when: the first sure date or the usual textbook dating (approximate)
export const EXCH = [
  { key: 'pox', name: 'smallpox', to: 'am', when: '1520 in Mexico', pts: [[-6, 37], [-40, 28], [-75, 22], [-96.1, 19.2]] },
  { key: 'potato', name: 'potatoes', to: 'ow', when: 'Spain by the 1570s', pts: [[-72, -13.5], [-79, -5], [-79.5, 9], [-60, 25], [-30, 36], [-6, 37]] },
  { key: 'horse', name: 'horses', to: 'am', when: 'Mexico 1519; the Plains by about 1700', pts: [[-6, 37], [-45, 27], [-96.1, 19.2], [-104, 30], [-100, 40]] },
  { key: 'maize', name: 'maize', to: 'ow', when: 'West Africa in the 1500s', pts: [[-38.5, -13], [-25, -3], [-10, 3], [-1.35, 5.1]] },
  { key: 'cane', name: 'sugarcane', to: 'am', when: 'Brazil by the 1530s', pts: [[6.7, 0.3], [-10, -5], [-25, -8], [-35, -8]] },
  { key: 'cassava', name: 'cassava', to: 'ow', when: 'Kongo and Angola in the late 1500s', pts: [[-38.5, -13], [-15, -12], [5, -9], [13.2, -8.8]] },
  { key: 'rice', name: 'rice (African know-how)', to: 'am', when: 'Carolina by the 1690s', pts: [[-16, 13], [-35, 20], [-60, 28], [-79.9, 32.8]] },
  { key: 'chili', name: 'chili peppers', to: 'ow', when: 'India and Asia in the 1500s', pts: [[-38.5, -13], [-15, -30], [18, -38], [45, -20], [65, 5], [73.8, 15.5]] },
  { key: 'fever', name: 'yellow fever and malaria', to: 'am', when: 'Barbados yellow fever epidemic, 1647', pts: [[-1.35, 5.1], [-30, 10], [-59.6, 13.1]] },
  { key: 'sweet', name: 'sweet potatoes', to: 'ow', when: 'Fujian, China, in the 1590s', pts: [[-99.9, 16.8], [-150, 13], [-210, 13], [-239, 14.6], [-240.7, 24.5]] },
  { key: 'coffee', name: 'coffee', to: 'am', when: 'Suriname 1718; Brazil 1727', pts: [[4.9, 52.4], [-10, 40], [-35, 18], [-55.2, 5.8]] },
];
export const EX_T = { first: 0.03, step: 0.066, fly: 0.1 };
export const exU = (c, i) => { const s = EX_T.first + EX_T.step * i; return smooth(s, s + EX_T.fly, frac(c / RUN)); };
export const exNow = c => { const u = frac(c / RUN); let k = -1; EXCH.forEach((_, i) => { if (u >= EX_T.first + EX_T.step * i) k = i; }); return k < 0 ? null : EXCH[k]; };
export const exWipe = c => smooth(0.9, 0.98, frac(c / RUN));
export const YELLOW_FEVER = 1647;

// ---------- 4.4 maritime empires established: trading posts on the Afro-Eurasian map ----------
// pow as on the cover; end/to: lost to whom (Britannica)
export const POSTS = [
  { key: 'elmina', name: 'Elmina', pow: 'pt', y: 1482, lon: -1.35, lat: 5.1, end: 1637, to: 'the Dutch' },
  { key: 'sofala', name: 'Sofala', pow: 'pt', y: 1505, lon: 34.8, lat: -20.2 },
  { key: 'mozambique', name: 'Mozambique', pow: 'pt', y: 1507, lon: 40.7, lat: -15.0 },
  { key: 'goa', name: 'Goa', pow: 'pt', y: 1510, lon: 73.8, lat: 15.5 },
  { key: 'malacca', name: 'Malacca', pow: 'pt', y: 1511, lon: 102.25, lat: 2.2, end: 1641, to: 'the Dutch' },
  { key: 'hormuz', name: 'Hormuz', pow: 'pt', y: 1515, lon: 56.3, lat: 27.1, end: 1622, to: 'Safavid Persia' },
  { key: 'colombo', name: 'Colombo', pow: 'pt', y: 1517, lon: 79.9, lat: 6.9, end: 1656, to: 'the Dutch' },
  { key: 'diu', name: 'Diu', pow: 'pt', y: 1535, lon: 71, lat: 20.7 },
  { key: 'macau', name: 'Macau', pow: 'pt', y: 1557, lon: 113.5, lat: 22.2 },
  { key: 'manila', name: 'Manila', pow: 'es', y: 1571, lon: 121, lat: 14.6 },
  { key: 'luanda', name: 'Luanda', pow: 'pt', y: 1576, lon: 13.2, lat: -8.8 },
  { key: 'mombasa', name: 'Mombasa', pow: 'pt', y: 1593, lon: 39.7, lat: -4.05, end: 1698, to: 'Oman' },   // Fort Jesus
  { key: 'ambon', name: 'Ambon', pow: 'nl', y: 1605, lon: 128.2, lat: -3.7 },
  { key: 'surat', name: 'Surat', pow: 'en', y: 1613, lon: 72.8, lat: 21.2 },      // the English factory, by the Mughal emperor's leave
  { key: 'batavia', name: 'Batavia', pow: 'nl', y: 1619, lon: 106.8, lat: -6.2 },
  { key: 'zeelandia-taiwan', name: 'Zeelandia (Taiwan)', pow: 'nl', y: 1624, lon: 120.2, lat: 23, end: 1662, to: 'Zheng Chenggong (Koxinga)' },
  { key: 'madras', name: 'Madras', pow: 'en', y: 1639, lon: 80.3, lat: 13.1 },
  { key: 'dejima', name: 'Dejima', pow: 'nl', y: 1641, lon: 129.87, lat: 32.74 },  // the one Dutch post Japan allowed
  { key: 'cape-town', name: 'Cape Town', pow: 'nl', y: 1652, lon: 18.4, lat: -33.9 },
  { key: 'bombay', name: 'Bombay', pow: 'en', y: 1668, lon: 72.9, lat: 19.1 },     // Portuguese dowry to Charles II, 1661; to the company, 1668
  { key: 'pondicherry', name: 'Pondicherry', pow: 'fr', y: 1674, lon: 79.8, lat: 11.9 },
  { key: 'calcutta', name: 'Calcutta', pow: 'en', y: 1690, lon: 88.4, lat: 22.6 },
];
export const POSTS_T = { run: RUN, from: 1480, to: 1750 };
export const postYear = c => POSTS_T.from + (POSTS_T.to - POSTS_T.from) * arc(frac(c / POSTS_T.run), 0.03, 0.82, 0.9);
export const postNow = y => { let p = null; for (const v of POSTS) if (v.y <= y + 1e-6) p = v; return p; };
export const postsHeld = (y, pow) => POSTS.filter(p => (pow.includes(p.pow)) && p.y <= y && !(p.end && p.end <= y)).length;
// the African and Asian states that set the terms (dark)
export const STATES = [
  { key: 'kongo', name: 'Kingdom of Kongo', d0: 1400, sub: 'its king Nzinga a Nkuwu baptized 1491; Afonso I (r. about 1506–1543) a Catholic ruler', seed: [14.3, -5.9],
    where: t => (t.country === 'Angola' && t.lat > -9.5 && t.lon < 17) || (t.country === 'Dem. Rep. Congo' && t.lat < -4 && t.lon < 16.5) },
  { key: 'asante', name: 'Asante', d0: 1701, sub: 'founded by Osei Tutu, about 1701; grew rich on gold and the slave trade', seed: [-1.6, 6.7],
    where: t => t.country === 'Ghana' && t.lat > 5.5 && t.lat < 9 },
  { key: 'japan', name: 'Tokugawa Japan', d0: 1633, sub: 'the seclusion edicts, 1633–1639: Christianity banned, the Portuguese expelled', seed: [139.7, 35.7], where: t => t.country === 'Japan' },
  { key: 'china', name: 'Ming and Qing China', d0: 1400, sub: 'trade allowed only on the state’s terms; silver poured in', seed: [116.4, 39.9], where: t => t.country === 'China' },
];
export const JAPAN = { christianBan: 1614, edicts: [1633, 1639], portugueseOut: 1639, dejima: 1641 };
export const CHINA = { haijinLifted: 1567, qing: 1644, kangxiOpen: 1684, canton: 1757 };   // Ming eased the sea ban 1567; Kangxi reopened trade 1684; the Canton system 1757
// the two fleets on the map: the Portuguese Carreira da Índia and a VOC ship to Batavia
export const LANES = {
  pt: [[-9.4, 38.6], [-18, 20], [-16, 0], [-5, -25], [15, -38], [32, -32], [40.7, -15.0], [55, -3], [73.8, 15.5]],
  nl: [[4.5, 53], [-8, 47], [-18, 20], [-14, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2]],
};
export const LANE_PERIOD = 20;   // s, out and back: two a run

// ---------- 4.5 maintained and developed: the trade routes of the world economy ----------
export const ROUTES = [
  { key: 'galleon', name: 'Manila galleon', pal: 'red', from: 'Acapulco', to: 'Manila', period: 20, years: '1565–1815',
    pts: [[-99.9, 16.8], [-130, 13], [-180, 12.5], [-215, 13.4], [-239, 14.6], [-226, 26], [-215, 36], [-180, 41], [-140, 40], [-122, 36], [-110, 24], [-99.9, 16.8]] },
  { key: 'fleet', name: 'treasure fleet', pal: 'red', from: 'Veracruz', to: 'Seville', period: 20, years: '1560s–1700s',
    pts: [[-96.1, 19.2], [-88, 22.5], [-82.4, 23.4], [-79, 27], [-60, 35], [-30, 38.5], [-6.3, 36.6], [-20, 28], [-45, 18], [-63, 15.5], [-80, 17], [-96.1, 19.2]] },
  { key: 'triangle', name: 'Atlantic triangle', pal: 'blue', from: 'Europe', to: 'the West African coast and the Caribbean', period: 20, years: '1600s–1700s',
    pts: [[-3, 51], [-12, 40], [-20, 20], [-10, 5], [2.1, 6.0], [-20, 8], [-45, 14], [-76.8, 17.6], [-70, 30], [-45, 42], [-20, 49], [-3, 51]] },
  { key: 'southatl', name: 'South Atlantic run', pal: 'blue', from: 'Luanda', to: 'Salvador and Rio', period: 20, years: '1570s–1800s',
    pts: [[13.2, -8.8], [0, -14], [-20, -16], [-38.5, -13], [-30, -22], [-10, -22], [5, -15], [13.2, -8.8]] },
  { key: 'voc', name: 'VOC ship', pal: 'dark', from: 'Amsterdam', to: 'Batavia', period: 40, years: '1602–1799',
    pts: [[4.9, 52.4], [-8, 47], [-20, 20], [-15, -10], [10, -36], [18.4, -33.9], [40, -38], [80, -38], [100, -20], [106.8, -6.2], [95, 0], [75, -10], [50, -28], [25, -37], [5, -20], [-14, 5], [-25, 30], [-8, 47], [4.9, 52.4]] },
];
// silver on the last legs: Manila's Chinese junks to Fujian, and the Potosí mule trains to the Pacific
// a route's legs: [point index where the leg ends, what it carried]; legOf finds the leg at u (by length, in degrees)
export const LEGS = {
  galleon: [[4, 'Acapulco → Manila: American silver west'], [11, 'Manila → Acapulco: Chinese silk and porcelain east']],
  fleet: [[6, 'Veracruz → Havana → Seville: silver to Spain'], [11, 'Seville → Veracruz: European goods and people']],
  triangle: [[4, 'Europe → West Africa: cloth, guns, iron, alcohol'], [7, 'the Middle Passage: enslaved Africans to the Caribbean'], [11, 'home: sugar, rum, tobacco']],
  southatl: [[3, 'Luanda → Salvador: enslaved Africans to Brazil'], [7, 'Brazil → Luanda: tobacco, rum (cachaça), gold']],
  voc: [[9, 'Amsterdam → the Cape → Batavia: silver east'], [18, 'Batavia → Amsterdam: pepper, nutmeg, cloves, textiles']],
};
const cumOf = pts => pts.reduce((a, p, i) => (a.push(i ? a[i - 1] + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), a), []);
export const routeU = (key, c) => { const r = ROUTES.find(q => q.key === key); return frac(c / r.period + (key === 'southatl' ? 0.5 : 0)); };
export const legOf = (key, c) => {
  const r = ROUTES.find(q => q.key === key), cum = cumOf(r.pts), d = routeU(key, c) * cum[cum.length - 1];
  return LEGS[key].find(([i]) => d <= cum[i] + 1e-9)[1];
};
export const SILVER = { china: [[121, 14.6], [119.5, 19], [118, 24.4]], potosi: [[-65.75, -19.6], [-70.3, -18.5], [-77, -12], [-79.5, 8.9]] };
export const SILVER_T = { period: 10 };
// the global numbers (estimates vary widely)
export const SILVER_FACTS = { potosi: 1545, zacatecas: 1546, singleWhip: 1581, americasShare: 'roughly 80 percent', manilaFounded: 1571 };
export const COMPANIES = [
  { key: 'eic', name: 'English East India Company', chartered: 1600, date: '31 December 1600', end: 1874 },
  { key: 'voc', name: 'Dutch East India Company (VOC)', chartered: 1602, date: '20 March 1602', end: 1799, capital: '6.4 million guilders' },
  { key: 'hbc', name: 'Hudson’s Bay Company', chartered: 1670, date: '2 May 1670', end: null },
  { key: 'cif', name: 'French East India Company', chartered: 1664, date: '1664', end: 1769 },
];
// the period's coerced labor systems (4.5)
export const LABOR = [
  { key: 'chattel', name: 'chattel slavery', where: 'Brazil, the Caribbean, the American South', who: 'enslaved Africans and their children, owned as property' },
  { key: 'mita', name: 'mit’a', where: 'the Andes (Potosí), from 1573', who: 'Native men drafted in rotation; adapted from an Inca labor tax' },
  { key: 'encomienda', name: 'encomienda', where: 'Spanish America, 1500s', who: 'Native people owing tribute and labor to a grantee' },
  { key: 'hacienda', name: 'hacienda', where: 'Spanish America, 1600s on', who: 'large estates; Native and mixed laborers, often bound by debt' },
  { key: 'indenture', name: 'indentured servitude', where: 'the English colonies', who: 'Europeans who worked four to seven years for their passage' },
];

// ---------- 4.6 challenges to state power: a chart of years, revolts above the line, wars between states below ----------
export const CHAL = { run: RUN, from: 1500, to: 1750 };   // nothing on the chart starts before 1514
export const chalYear = c => CHAL.from + (CHAL.to - CHAL.from) * arc(frac(c / CHAL.run), 0.03, 0.85, 0.9);
// internal: a = start, b = end (Britannica). against: the state challenged
export const REVOLTS = [
  { key: 'palmares', a: 1605, b: 1694, name: 'Palmares', against: 'Portuguese Brazil', text: 'a maroon state of escaped slaves in Brazil, destroyed 1694' },
  { key: 'nzinga', a: 1624, b: 1663, name: 'Queen Nzinga', against: 'Portugal', text: 'Nzinga of Ndongo and Matamba resists Portugal in Angola, 1620s–1663' },
  { key: 'lizicheng', a: 1630, b: 1645, name: 'Li Zicheng', against: 'the Ming', text: 'the peasant rebel Li Zicheng takes Beijing, 1644; the last Ming emperor hangs himself' },
  { key: 'shimabara', a: 1637, b: 1638, name: 'Shimabara', against: 'the Tokugawa', text: 'a largely Christian peasant revolt in Japan, crushed 1638' },
  { key: 'fronde', a: 1648, b: 1653, name: 'the Fronde', against: 'the French crown', text: 'nobles and the Paris Parlement against the young Louis XIV’s government' },
  { key: 'khmel', a: 1648, b: 1657, name: 'Khmelnytsky', against: 'Poland–Lithuania', text: 'Bohdan Khmelnytsky’s Cossack uprising in Ukraine' },
  { key: 'razin', a: 1670, b: 1671, name: 'Stenka Razin', against: 'the tsar', text: 'Cossacks and peasants rise along the Volga; Razin executed 1671' },
  { key: 'metacom', a: 1675, b: 1676, name: 'Metacom’s War', against: 'New England', text: 'the Wampanoag leader Metacom (King Philip) against the English colonies' },
  { key: 'pueblo', a: 1680, b: 1692, name: 'Pueblo Revolt', against: 'Spanish New Mexico', text: 'led by Popé, the Pueblos drive out the Spanish, who return in 1692' },
  { key: 'maratha', a: 1674, b: 1707, name: 'the Marathas', against: 'the Mughals', text: 'Shivaji crowned 1674; Aurangzeb’s Deccan wars drain the empire till 1707' },
  { key: 'maroon', a: 1728, b: 1739, name: 'Jamaica’s Maroons', against: 'British Jamaica', text: 'the First Maroon War ends in a treaty recognizing Maroon towns' },
];
// external: rivalries and wars between states
export const WARS = [
  { key: 'chaldiran', a: 1514, b: 1515, name: 'Chaldiran', text: 'Ottoman guns defeat the Safavids, 1514' },
  { key: 'ottsaf', a: 1532, b: 1555, name: 'Ottoman–Safavid wars', text: 'wars over Iraq and the Caucasus; the Peace of Amasya, 1555' },
  { key: 'armada', a: 1585, b: 1604, name: 'Anglo-Spanish War', text: 'the Spanish Armada fails, 1588' },
  { key: 'imjin', a: 1592, b: 1598, name: 'Imjin War', text: 'Toyotomi Hideyoshi invades Korea; Korea and Ming China drive Japan out' },
  { key: 'dutchpt', a: 1602, b: 1663, name: 'Dutch–Portuguese War', text: 'the VOC takes Portuguese posts from Elmina to Malacca and Ceylon' },
  { key: 'thirty', a: 1618, b: 1648, name: 'Thirty Years’ War', text: 'Europe’s religious and dynastic war, ended by the Peace of Westphalia' },
  { key: 'ottsaf2', a: 1623, b: 1639, name: 'Ottoman–Safavid', text: 'the Treaty of Zuhab, 1639, fixes a border close to today’s Iran–Iraq line' },
  { key: 'qing', a: 1644, b: 1683, name: 'Qing conquest', text: 'the Manchus take Beijing, 1644, and Taiwan, 1683' },
  { key: 'kandahar', a: 1649, b: 1653, name: 'Mughal–Safavid', text: 'Mughal–Safavid war over Kandahar' },
  { key: 'anglodutch', a: 1652, b: 1674, name: 'Anglo-Dutch Wars', text: 'three naval wars over trade, 1652–1654, 1665–1667, 1672–1674' },
  { key: 'vienna', a: 1683, b: 1699, name: 'Great Turkish War', text: 'the Ottoman siege of Vienna fails, 1683; Hungary lost, 1699' },
];
export const chalNow = y => { const on = [...REVOLTS, ...WARS].filter(e => e.a <= y && y <= e.b + 0.5); return on; };

// ---------- 4.7 social hierarchies: three states, each a stepped pyramid (rulers, the group used but held down, the many) ----------
export const HIER = { run: RUN };
export const PYRAMIDS = [
  { key: 'qing', name: 'Qing China', tiers: [
    { name: 'Han peasants, artisans and merchants', short: 'the Han majority', pal: 'paper', n: 14 },
    { name: 'Han scholar-officials', short: 'Han officials', pal: 'blue', n: 8 },
    { name: 'the Manchu emperor and the banners', short: 'Manchu rulers', pal: 'red', n: 3 }] },
  { key: 'ottoman', name: 'The Ottoman Empire', tiers: [
    { name: 'reaya: the tax-paying peasants and townspeople', short: 'reaya (taxpayers)', pal: 'paper', n: 14 },
    { name: 'Christian and Jewish millets: merchants, bankers, interpreters', short: 'the millets', pal: 'blue', n: 8 },
    { name: 'the sultan and the askeri: officials, janissaries, ulama', short: 'sultan and askeri', pal: 'red', n: 3 }] },
  { key: 'spain', name: 'Spanish America', tiers: [
    { name: 'Native peoples, people of mixed descent, enslaved Africans', short: 'castas, indios, the enslaved', pal: 'paper', n: 14 },
    { name: 'criollos: Spaniards born in the Americas', short: 'criollos', pal: 'blue', n: 8 },
    { name: 'peninsulares: Spaniards born in Spain', short: 'peninsulares', pal: 'red', n: 3 }] },
];
export const tierU = (c, i) => { const u = frac(c / HIER.run); return smooth(0.03 + 0.1 * i, 0.12 + 0.1 * i, u) * (1 - smooth(0.93, 0.99, u)); };
// a climber: one of the middle tier steps toward the top and is turned back, four times a run
export const CLIMB = 10;
export const climbU = c => { const u = frac(c / CLIMB); return smooth(0.1, 0.45, u) * (1 - smooth(0.6, 0.9, u)); };
export const MANCHU = { share: 'perhaps 2 percent' };   // of Qing China's people: estimates vary

// ---------- 4.8 continuity and change: the Atlantic slave trade grows; the land empires endure ----------
// enslaved Africans embarked, by quarter century (SlaveVoyages estimates, legacy.slavevoyages.org)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373], [1601, 1625, 352844],
  [1626, 1650, 315050], [1651, 1675, 488065], [1676, 1700, 719675], [1701, 1725, 1088909], [1726, 1750, 1471725]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const EMBARKED_ALL = 12521337;   // 1501–1875, the same estimates
// whole-trade totals by the flag of the carrying ship, 1501–1875 (same source)
export const FLAGS = [['Portugal and Brazil', 5848266], ['Great Britain', 3259441], ['France', 1381404], ['Spain and Uruguay', 1061524], ['the Netherlands', 554336], ['the United States', 305326], ['Denmark and the Baltic', 111040]];
export const CC = { run: RUN, from: 1450, to: 1750 };
export const ccYear = c => CC.from + (CC.to - CC.from) * arc(frac(c / CC.run), 0.03, 0.82, 0.9);
export const embarkedIn = y => { const r = EMBARKED.find(([a, b]) => y >= a && y <= b + 0.999); return r || null; };
// the states and companies, as rows on the chart (founding and end, Britannica); kind: land (dark) or sea (blue)
export const DYNASTIES = [
  { name: 'Ottoman Empire', a: 1299, b: 1922, kind: 'land' },
  { name: 'Safavid Persia', a: 1501, b: 1736, kind: 'land' },
  { name: 'Mughal Empire', a: 1526, b: 1857, kind: 'land' },
  { name: 'Ming', a: 1368, b: 1644, kind: 'land' },
  { name: 'Qing', a: 1644, b: 1912, kind: 'land' },
  { name: 'Tokugawa shogunate', a: 1603, b: 1868, kind: 'land' },
  { name: 'Portuguese Estado da Índia', a: 1505, b: 1961, kind: 'sea' },
  { name: 'English East India Company', a: 1600, b: 1874, kind: 'sea' },
  { name: 'Dutch East India Company', a: 1602, b: 1799, kind: 'sea' },
];
