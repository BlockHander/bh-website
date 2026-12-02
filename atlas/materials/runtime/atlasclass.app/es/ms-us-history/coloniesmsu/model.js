// The thirteen colonies (US History and Civics, chapter 1): every date and number the pages quote and the figure
// draws. Pure functions of the clock; every loop closes on its run.
// Founding years are the ones US textbooks give for each colony (the first lasting English settlement or charter):
// Virginia 1607 (Jamestown), Massachusetts 1620 (Plymouth; Massachusetts Bay 1630), New Hampshire 1623, Maryland 1634,
// Connecticut 1636, Rhode Island 1636, Delaware 1638 (New Sweden), North and South Carolina 1663 (the Carolina charter),
// New York and New Jersey 1664 (taken from the Dutch), Pennsylvania 1681 (Penn's charter), Georgia 1732 (charter).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

// [name, postal codes drawn for it (today's state lines), founded, region, first town [name, lon, lat]]
export const COLONIES = [
  ["Virginia", ['VA', 'WV'], 1607, 'ches', ["Jamestown", -76.78, 37.21]],
  ["Massachusetts", ['MA', 'ME'], 1620, 'ne', ["Plymouth", -70.66, 41.96]],
  ["Nuevo Hampshire", ['NH'], 1623, 'ne', ["Portsmouth", -70.76, 43.07]],
  ["Maryland", ['MD'], 1634, 'ches', ["St. Mary’s City", -76.43, 38.19]],
  ["Connecticut", ['CT'], 1636, 'ne', ["Hartford", -72.68, 41.76]],
  ["Rhode Island", ['RI'], 1636, 'ne', ["Providence", -71.41, 41.82]],
  ["Delaware", ['DE'], 1638, 'mid', ["Fort Christina", -75.56, 39.74]],
  ["Carolina del Norte", ['NC'], 1663, 'south', ["Albemarle", -76.3, 36.1]],
  ["Carolina del Sur", ['SC'], 1663, 'south', ["Charles Town", -79.93, 32.78]],
  ["Nueva York", ['NY'], 1664, 'mid', ["Ciudad de Nueva York", -74.01, 40.71]],
  ["Nueva Jersey", ['NJ'], 1664, 'mid', ["Elizabethtown", -74.21, 40.66]],
  ["Pensilvania", ['PA'], 1681, 'mid', ["Filadelfia", -75.16, 39.95]],
  ["Georgia", ['GA'], 1732, 'south', ["Savannah", -81.09, 32.08]],
];
export const REGIONS = { ne: "Nueva Inglaterra", mid: "las Colonias del Centro", ches: "la bahía de Chesapeake", south: "las Colonias del Sur" };
export const inRegion = r => COLONIES.filter(c => c[3] === r);

// ---------- the founding map: the year sweeps 1600 → 1740, each colony rising as it is founded, then all sink ----------
export const FOUND = { run: 24, y0: 1600, y1: 1740, a: 0.05, b: 0.8 };
export const foundU = c => frac(c / FOUND.run);
export const foundYear = c => FOUND.y0 + (FOUND.y1 - FOUND.y0) * smooth(FOUND.a, FOUND.b, foundU(c));
export const fade = c => 1 - smooth(0.93, 1, foundU(c));                     // everything sinks at the run's end
export const rise = (c, year) => smooth(year, year + 5, foundYear(c)) * fade(c);
export const foundedBy = y => COLONIES.filter(r => r[2] <= y).length;
export const STILL = 0.88 * FOUND.run;                                      // reduced motion: all thirteen up

// ---------- Jamestown and the Chesapeake ----------
// Jamestown, May 1607: 104 men and boys landed (Historic Jamestowne, NPS). Tobacco: John Rolfe's first crop shipped
// 1614. The House of Burgesses first met July 30, 1619; the first recorded Africans in English Virginia arrived at
// Point Comfort in late August 1619.
export const JAMES = { year: 1607, settlers: 104, tobacco: 1614, burgesses: 1619 };
// ---------- New England ----------
// The Mayflower Compact was signed November 11, 1620 (Old Style) by 41 men aboard the Mayflower; 102 passengers sailed.
// Massachusetts Bay, 1630, under John Winthrop. Harvard College, 1636.
export const NE = { compact: 1620, signers: 41, passengers: 102, bay: 1630, harvard: 1636 };
// ---------- the Middle Colonies ----------
// New Netherland became New York when the English took it in 1664. William Penn's charter, March 4, 1681.
export const MID = { taken: 1664, penn: 1681 };
// ---------- the Atlantic: the slave trade and trade with England ----------
// SlaveVoyages (Trans-Atlantic Slave Trade Database) estimates about 12.5 million Africans were forced aboard slave
// ships in 1501–1866, about 10.7 million survived the voyage, and about 388,000 were carried directly to mainland
// North America.
export const SLAVE = { embarked: 12.5, landed: 10.7, mainland: 388000, from: 1501, to: 1866 };
export const pctLost = () => Math.round(100 * (SLAVE.embarked - SLAVE.landed) / SLAVE.embarked);   // 14%

// routes as [lon, lat] points: the triangle (New England → West Africa → the West Indies → New England), and the
// mercantile pair (raw goods to England, manufactured goods back)
export const PORTS = { boston: [-71.06, 42.36], africa: [-1.2, 5.1], jamaica: [-76.8, 18.0], london: [0.1, 51.5], charles: [-79.93, 32.78] };
export const ROUTES = [
  { key: 'rum', from: 'boston', to: 'africa', via: [[-50, 33], [-22, 20]], goods: "ron y artículos de hierro", leg: 1 },
  { key: 'passage', from: 'africa', to: 'jamaica', via: [[-22, 10], [-50, 13]], goods: "africanos esclavizados (el Pasaje Medio)", leg: 2 },
  { key: 'molasses', from: 'jamaica', to: 'boston', via: [[-74, 26], [-72, 34]], goods: "azúcar y melaza", leg: 3 },
  { key: 'raw', from: 'charles', to: 'london', via: [[-60, 38], [-25, 47]], goods: "tabaco, arroz, pieles, madera", leg: 0 },
  { key: 'made', from: 'london', to: 'boston', via: [[-25, 52], [-55, 46]], goods: "telas, herramientas y otros productos manufacturados", leg: 0 },
];
export const TRADE = { run: 18 };
export const tradeU = c => frac(c / TRADE.run);
// each ship sails its leg in its third of the run (the England pair sails all run, out of phase)
export const shipU = (c, r) => r.leg ? smooth(0, 1, (tradeU(c) * 3 - (r.leg - 1))) : frac(tradeU(c) + (r.key === 'made' ? 0.5 : 0));
export const legOn = c => 1 + Math.min(2, Math.floor(tradeU(c) * 3));
