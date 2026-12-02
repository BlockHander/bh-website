// Contact and conquest, 1491–1607: every date, number and name the pages, plates, readouts and questions use, and the
// clock of each scene. Pure functions; every loop closes on its scene's run. Sources are noted line by line; where
// historians disagree (populations, death tolls, founding dates) the range is kept and the pages say so.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
export const yearText = y => y < 0 ? `${Math.round(-y)} BCE` : `${Math.round(y)}${y < 1000 ? ' CE' : ''}`;

export const PERIOD = { from: 1491, to: 1607 };

// ---------- the period's events (Britannica; NPS for St. Augustine, Roanoke and Jamestown). pow: who acted ----------
// pow: es Spain, pt Portugal, en England, fr France, eu Europe at large
export const EVENTS = [
  { y: 1492, pow: 'es', short: "Colón", tl: 1, text: "Cae Granada (enero); Colón llega a las Bahamas (12 de octubre)" },
  { y: 1494, pow: 'es', short: "Tordesillas", tl: 1, text: "El Tratado de Tordesillas reparte el mundo no cristiano entre España y Portugal" },
  { y: 1497, pow: 'en', short: "Cabot", text: "John Cabot, navegando para Inglaterra, llega a Terranova o a la isla del Cabo Bretón" },
  { y: 1498, pow: 'pt', short: "Da Gama en la India", tl: 1, text: "Vasco da Gama llega por mar a Calicut, en la India, rodeando África" },
  { y: 1500, pow: 'pt', short: "Cabral, Brasil", tl: 1, text: "Pedro Álvares Cabral reclama Brasil para Portugal" },
  { y: 1507, pow: 'eu', short: '“America”', tl: 1, text: "El mapamundi de Martin Waldseemüller nombra al nuevo continente «América»" },
  { y: 1512, pow: 'es', short: "Leyes de Burgos", text: "Las Leyes de Burgos intentan regular la encomienda" },
  { y: 1517, pow: 'eu', short: "Lutero", tl: 1, text: "Las 95 tesis de Martín Lutero inician la Reforma protestante" },
  { y: 1519, pow: 'es', short: "Cortés desembarca", text: "Hernán Cortés desembarca en México" },
  { y: 1521, pow: 'es', short: "Cae Tenochtitlan", tl: 1, text: "Tenochtitlan cae ante Cortés y sus aliados nativos (13 de agosto)" },
  { y: 1532, pow: 'es', short: "Cajamarca", tl: 1, text: "Francisco Pizarro captura al gobernante inca Atahualpa en Cajamarca" },
  { y: 1534, pow: 'fr', short: "Cartier", tl: 1, text: "Jacques Cartier, por Francia, entra en el golfo de San Lorenzo" },
  { y: 1539, pow: 'es', short: "De Soto", text: "Expedición de Hernando de Soto por el Sureste (1539–1542)" },
  { y: 1540, pow: 'es', short: "Coronado", text: "Expedición de Francisco Vázquez de Coronado al Suroeste y las Llanuras (1540–1542)" },
  { y: 1542, pow: 'es', short: "Leyes Nuevas", tl: 1, text: "Las Leyes Nuevas prohíben esclavizar a los nativos y limitan la encomienda" },
  { y: 1545, pow: 'es', short: "Plata de Potosí", tl: 1, text: "Se descubre plata en Potosí, en los Andes" },
  { y: 1550, pow: 'es', short: "Valladolid", tl: 1, text: "Las Casas y Sepúlveda debaten en Valladolid (1550–1551)" },
  { y: 1565, pow: 'es', short: "San Agustín", tl: 1, text: "España funda San Agustín, en Florida" },
  { y: 1585, pow: 'en', short: 'Roanoke', tl: 1, text: "Primera colonia inglesa de Roanoke (1585); una segunda, «perdida», en 1587" },
  { y: 1588, pow: 'en', short: "Armada", text: "Inglaterra derrota a la Armada española" },
  { y: 1598, pow: 'es', short: "Oñate", tl: 1, text: "Juan de Oñate lleva colonos a Nuevo México" },
  { y: 1607, pow: 'en', short: "Jamestown", tl: 1, text: "Inglaterra funda Jamestown, Virginia" },
];
export const eventAt = y => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6) e = v; return e; };

// ---------- the cover: Spain and Portugal in the Atlantic world, year by year ----------
export const ATL = { run: 30, fleet: 15 };                      // a fleet's round trip: half the run
export const coverYear = c => PERIOD.from + (PERIOD.to - PERIOD.from) * arc(frac(c / ATL.run));
export const TORDESILLAS = { y: 1494, lon: -46.5, leagues: 370 };   // 370 leagues west of the Cape Verde Islands: about 46°30′ W (Britannica)
// regions of Spanish (es) and Portuguese (pt) rule, approximate, each spreading from a seed between two dates
// (Britannica, by country). Tiles outside any region stay unclaimed. A schematic of control, not a survey.
export const RULE = [
  { pow: 'es', name: "La Española", d0: 1494, d1: 1500, seed: [-71.1, 19.9], where: t => t.country === 'Haiti' || t.country === 'Dominican Rep.' },   // La Isabela, January 1494
  { pow: 'es', name: 'Puerto Rico', d0: 1508, d1: 1511, seed: [-66.1, 18.4], where: t => t.country === 'Puerto Rico' },
  { pow: 'es', name: 'Jamaica', d0: 1509, d1: 1511, seed: [-77.2, 18.4], where: t => t.country === 'Jamaica' },
  { pow: 'es', name: 'Cuba', d0: 1511, d1: 1514, seed: [-74.5, 20.3], where: t => t.country === 'Cuba' },
  { pow: 'es', name: 'Panama', d0: 1510, d1: 1519, seed: [-77.4, 8.2], where: t => t.country === 'Panama' || t.country === 'Costa Rica' },
  { pow: 'es', name: "Centro de México", d0: 1519, d1: 1522, seed: [-96.1, 19.2], where: t => t.country === 'Mexico' && t.lat < 22.5 && t.lon < -92 },
  { pow: 'es', name: "Centroamérica", d0: 1523, d1: 1530, seed: [-90.5, 14.6], where: t => ["Guatemala", "El Salvador", "Honduras", "Nicaragua"].includes(t.country) },
  { pow: 'es', name: "Yucatán", d0: 1527, d1: 1546, seed: [-90.5, 19.8], where: t => t.country === 'Mexico' && t.lon >= -92 },
  { pow: 'es', name: "Norte de Nueva España", d0: 1529, d1: 1600, seed: [-99.1, 19.4], where: t => t.country === 'Mexico' && t.lat >= 22.5 && t.lat < 29 && t.lon > -110 },
  { pow: 'es', name: 'Peru', d0: 1532, d1: 1536, seed: [-80.5, -3.6], where: t => t.country === 'Peru' && t.lon < -72 },
  { pow: 'es', name: 'Ecuador', d0: 1534, d1: 1535, seed: [-78.5, -0.2], where: t => t.country === 'Ecuador' && t.lon < -77.5 },
  { pow: 'es', name: "Nueva Granada", d0: 1525, d1: 1540, seed: [-74.2, 11.2], where: t => t.country === 'Colombia' && t.lat > 1 },
  { pow: 'es', name: 'Venezuela', d0: 1527, d1: 1567, seed: [-69.7, 11.4], where: t => t.country === 'Venezuela' && t.lat > 7 },
  { pow: 'es', name: "Alto Perú", d0: 1538, d1: 1545, seed: [-68.1, -16.5], where: t => t.country === 'Bolivia' && t.lon < -64 },
  { pow: 'es', name: 'Chile', d0: 1541, d1: 1553, seed: [-70.65, -33.45], where: t => t.country === 'Chile' && t.lat > -38 },
  { pow: 'es', name: 'Paraguay', d0: 1537, d1: 1560, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' },
  { pow: 'es', name: "Tucumán", d0: 1553, d1: 1580, seed: [-64.3, -27.8], where: t => t.country === 'Argentina' && t.lat > -34 && t.lon < -63 },
  { pow: 'es', name: "Buenos Aires", d0: 1580, d1: 1581, seed: [-58.4, -34.6], near: 1.6 },
  { pow: 'es', name: "San Agustín", d0: 1565, d1: 1566, seed: [-81.3, 29.9], near: 1.5 },
  { pow: 'es', name: "Nuevo México", d0: 1598, d1: 1600, seed: [-106.3, 35.5], where: t => t.lon > -108 && t.lon < -104.5 && t.lat > 33 && t.lat < 36.8 },
  { pow: 'es', name: "Granada", d0: 1492, d1: 1492.5, seed: [-3.6, 37.2], where: t => t.country === 'Spain' && t.lat < 37.8 && t.lon > -5.5 && t.lon < -1.8 },
  { pow: 'es', name: "Castilla y Aragón", d0: 1400, d1: 1400, seed: [-3.7, 40.4], where: t => t.country === 'Spain' },
  { pow: 'pt', name: 'Portugal', d0: 1400, d1: 1400, seed: [-9.1, 38.7], where: t => t.country === 'Portugal' },
  { pow: 'pt', name: "Brasil (al este de la línea)", d0: 1500, d1: 1550, seed: [-39.1, -16.4], where: t => t.country === 'Brazil' && t.lon > TORDESILLAS.lon },
  { pow: 'pt', name: "Ceuta", d0: 1415, d1: 1415, seed: [-5.3, 35.9], near: 1.5 },
  { pow: 'pt', name: "Arguin", d0: 1448, d1: 1448, seed: [-16.5, 20.6], near: 1.6 },
  { pow: 'pt', name: "Elmina", d0: 1482, d1: 1482, seed: [-1.35, 5.1], near: 1.6 },
  { pow: 'pt', name: "Sofala", d0: 1505, d1: 1505, seed: [34.8, -20.2], near: 1.6 },
  { pow: 'pt', name: "Isla de Mozambique", d0: 1507, d1: 1507, seed: [40.7, -15.0], near: 1.6 },
  { pow: 'pt', name: "Luanda", d0: 1576, d1: 1576, seed: [13.2, -8.8], near: 1.6 },
  { pow: 'en', name: "Jamestown", d0: 1607, d1: 1607, seed: [-76.8, 37.2], near: 1.3 },
];
// the rivals, standing by: England, France and the Netherlands at home
export const RIVALS = ['United Kingdom', "Irlanda", "Francia", "Países Bajos", "Bélgica"];
// the places that light up on the cover as the year reaches them (Britannica; NPS for St. Augustine, Roanoke and
// Jamestown). Santo Domingo: founded 1496 by Bartholomew Columbus; Salvador: Brazil's first capital, 1549; Roanoke:
// found deserted when John White came back in 1590 (end). off: the label's shift on the map, where it would collide.
export const PLACES = [
  { name: "Elmina", y: 1482, lon: -1.35, lat: 5.1, pow: 'pt' },
  { name: "Santo Domingo", y: 1496, lon: -69.9, lat: 18.5, pow: 'es', off: [0.4, 0.55] },
  { name: 'Tenochtitlan', y: 1521, lon: -99.1, lat: 19.4, pow: 'es', off: [-1.9, 0] },
  { name: "Cuzco", y: 1533, lon: -72, lat: -13.5, pow: 'es', off: [-2.0, 0] },
  { name: "Potosí", y: 1545, lon: -65.75, lat: -19.6, pow: 'es', off: [-2.5, 0.1] },
  { name: "Salvador", y: 1549, lon: -38.5, lat: -12.97, pow: 'pt', off: [2.3, 0.1] },
  { name: "San Agustín", y: 1565, lon: -81.3, lat: 29.9, pow: 'es' },
  { name: 'Roanoke', y: 1585, end: 1590, lon: -75.7, lat: 35.9, pow: 'en' },
  { name: "Jamestown", y: 1607, lon: -76.8, lat: 37.2, pow: 'en' },
];
export const placeNow = y => { let p = null; for (const v of PLACES) if (v.y <= y + 1e-6) p = v; return p; };
// the treasure fleets' round trips (Spain: Seville to Veracruz, home by Havana and the Gulf Stream; Portugal: Lisbon, Elmina, Brazil)
export const FLEETS = {
  es: [[-6.3, 36.6], [-15.5, 28.2], [-40, 18], [-61, 14.8], [-75, 16.5], [-86, 20.5], [-96.1, 19.4], [-90, 23.6], [-82.4, 23.4], [-79.6, 26.5], [-60, 34], [-27, 38.6], [-12, 37.6], [-6.3, 36.6]],
  pt: [[-9.4, 38.6], [-17.5, 28], [-19, 14.5], [-14, 6], [-1.4, 3.8], [6.4, 0.2], [-15, -6], [-36.5, -12.8], [-30, -2], [-36, 18], [-30, 33], [-18, 39], [-9.4, 38.6]],
};

// ---------- 1.3 the voyages (Britannica; Cabot's landfall is disputed: Newfoundland or Cape Breton) ----------
export const VOY = [
  { key: 'dias', who: "Bartolomeu Dias", pow: 'Portugal', pal: 'blue', years: '1487–1488', y: 1488, what: "dobla el cabo de Buena Esperanza",
    pts: [[-9.1, 38.7], [-17.6, 14.6], [-15, 8.5], [-8, 3.8], [2, 3.4], [8.6, 1.2], [9.2, -8], [11.4, -17], [14.4, -26], [16.8, -33], [19.2, -35.4], [22.6, -34.8], [26.6, -34]] },
  { key: 'columbus', who: "Cristóbal Colón", pow: 'Spain', pal: 'red', years: '1492', y: 1492, what: "cruza hasta las Bahamas, Cuba y La Española",
    pts: [[-6.9, 37.2], [-12, 32], [-17.2, 28.1], [-35, 27.6], [-55, 26.4], [-74.5, 24.1], [-76.3, 22.4], [-75.8, 20.6], [-72.4, 20.1]] },
  { key: 'cabot', who: "John Cabot", pow: "Inglaterra", pal: 'dark', years: '1497', y: 1497, what: "llega a Terranova o a la isla del Cabo Bretón",
    pts: [[-2.6, 51.4], [-10.5, 51.6], [-25, 53], [-40, 52.6], [-55.4, 50.6]] },
  { key: 'gama', who: "Vasco da Gama", pow: 'Portugal', pal: 'blue', years: '1497–1499', y: 1498, what: "navega alrededor de África hasta la India",
    pts: [[-9.1, 38.7], [-16.5, 28], [-23.6, 15], [-21, 1], [-27, -15], [-20, -29], [0, -36], [16.5, -33], [19.2, -35.5], [26, -34.6], [33.4, -30], [36.4, -22.5], [40.9, -15], [40.4, -6], [40.6, -3.2], [44.5, 2.5]] },
  { key: 'cabral', who: "Pedro Álvares Cabral", pow: 'Portugal', pal: 'blue', years: '1500', y: 1500, what: "desembarca en Brasil rumbo a la India",
    pts: [[-9.1, 38.7], [-16.5, 28], [-23.6, 15], [-30, 0], [-35.5, -12], [-38.7, -16.4]] },
  { key: 'cartier', who: "Jacques Cartier", pow: "Francia", pal: 'dark', years: '1534', y: 1534, what: "entra en el golfo de San Lorenzo",
    pts: [[-2.1, 48.7], [-14, 49.6], [-34, 50.6], [-52, 51.6], [-56.8, 51.2], [-61.5, 49.4], [-64.6, 48.8]] },
];
// each voyage grows in its own slot; all are drawn by 0.82, then wiped from their starts (0.9–0.98)
export const VOYAGE = { run: 30, start: 0.03, step: 0.13, grow: 0.11 };
export const voyU = (c, i) => { const u = frac(c / VOYAGE.run), s = VOYAGE.start + VOYAGE.step * i; return smooth(s, s + VOYAGE.grow, u); };
export const voyWipe = c => smooth(0.9, 0.98, frac(c / VOYAGE.run));
export const voyNow = c => { const u = frac(c / VOYAGE.run); let k = 0; VOY.forEach((v, i) => { if (u >= VOYAGE.start + VOYAGE.step * i) k = i; }); return VOY[k]; };

// ---------- 1.2 North America before contact: maize spreading north (dates: Piperno et al. 2009, Balsas, ~8,700 years
// ago; maize in the Southwest by ~2100 BCE, Merrill et al. 2009; in the East by ~200 BCE, a staple only after ~900 CE,
// Smith 1989). Each region's tiles turn red from its seed between d0 and d1. ----------
export const NA = { run: 30, y0: -7000, y1: 1491 };
export const naYear = c => NA.y0 + (NA.y1 - NA.y0) * arc(frac(c / NA.run), 0.03, 0.8, 0.9);
export const MAIZE = [
  { key: 'meso', name: "Mesoamérica", d0: -7000, d1: -3000, seed: [-100.5, 18.2],
    where: t => (t.country === 'Mexico' && t.lat < 23 && t.lon > -106) || ["Guatemala", "Belice", "Honduras", "El Salvador", "Nicaragua"].includes(t.country) },
  { key: 'north', name: "norte de México", d0: -3000, d1: -2200, seed: [-104, 23], where: t => t.country === 'Mexico' && t.lat >= 23 && t.lat < 31.5 && t.lon > -111 && t.lon < -102 },
  { key: 'sw', name: "el Suroeste", d0: -2100, d1: -500, seed: [-110.5, 31.6], where: t => ['AZ', 'NM'].includes(t.state) || (['UT', 'CO'].includes(t.state) && t.lat < 38.6) },
  { key: 'east', name: "los Bosques del Este", d0: -200, d1: 1000, seed: [-88, 36],
    where: t => (t.country === 'USA' && t.lon > -99 && t.lat < 44.8 && !(t.state === 'FL' && t.lat < 27.6) && t.state !== 'ME') || (t.country === 'Canada' && t.lon > -81 && t.lon < -70 && t.lat < 46.5) },
];
export const maizeNow = y => MAIZE.filter(r => y >= r.d0).map(r => r.name);
export const MAIZE_STAPLE = 900;          // CE: maize becomes the staple in the Mississippi valley and the East
// the societies the figure builds (NPS, UNESCO, Britannica). Dates are CE.
export const SOC = {
  aztec: { name: "Mexica (azteca)", place: 'Tenochtitlan', label: 'Tenochtitlan', lon: -99.13, lat: 19.43, founded: 1325, pop: '150,000–250,000' },
  pueblo: { name: "Pueblo ancestrales", place: 'Chaco Canyon', label: 'Chaco Canyon', lon: -107.96, lat: 36.06, from: 850, to: 1150, rooms: "Pueblo Bonito: unas 650 habitaciones" },
  cahokia: { name: "Misisipianos", place: 'Cahokia', label: 'Cahokia', lon: -90.06, lat: 38.66, peak: '1050–1150', pop: '10,000–20,000', mound: 30 },   // Monks Mound, m (UNESCO: 30 m, ~100 ft)
  iroquois: { name: "Haudenosaunee (iroqueses)", place: "Onondaga", label: "Haudenosaunee", lon: -76.2, lat: 43.0, nations: ["Mohawk", "Oneida", "Onondaga", "Cayuga", "Séneca"], founded: "entre c. 1142 y c. 1600 (discutido)" },
  plains: { name: "Pueblos de las Llanuras", place: "las Grandes Llanuras", label: "cazadores de bisontes", lon: -101.5, lat: 41.4 },
  chinook: { name: "Chinook", place: "el curso bajo del río Columbia", label: "Chinook", lon: -123.4, lat: 46.3 },
};

// long-distance trade into Cahokia at its height (NPS, Cahokia Mounds): copper from Lake Superior, marine shell from
// the Gulf coast, by river; drawn from the city's rise (1050) on. pts: [lon, lat] along the rivers.
export const NA_TRADE = [
  { key: 'copper', name: 'copper', y: 1050, pts: [[-88.4, 47.2], [-89.4, 45.6], [-89.9, 43.6], [-91.0, 42.2], [-90.6, 40.4], [-90.1, 38.66]] },
  { key: 'shell', name: "conchas", y: 1080, pts: [[-88.0, 30.5], [-89.2, 32.6], [-90.4, 34.8], [-89.6, 36.6], [-90.1, 38.66]] },
];
export const NA_CARRY = 7.5;              // s per trip of the traders on the rivers: four a run

// ---------- 1.4 the Columbian Exchange, and central Mexico's population ----------
export const EX = { run: 30 };
// in the order they cross; to: 'am' (Old World → the Americas, red) or 'ow' (the Americas → Old World, blue)
export const CARGO = [
  { key: 'horse', name: "caballos", to: 'am' }, { key: 'maize', name: 'maize', to: 'ow' }, { key: 'cattle', name: 'cattle', to: 'am' },
  { key: 'potato', name: "papas", to: 'ow' }, { key: 'pig', name: "cerdos", to: 'am' }, { key: 'tomato', name: "tomates", to: 'ow' },
  { key: 'wheat', name: 'wheat', to: 'am' }, { key: 'cacao', name: 'cacao', to: 'ow' }, { key: 'cane', name: "caña de azúcar", to: 'am' },
  { key: 'tobacco', name: 'tobacco', to: 'ow' }, { key: 'pox', name: "viruela", to: 'am' },
];
export const CARGO_T = { first: 0.03, step: 0.055, fly: 0.09 };
export const cargoU = (c, i) => { const s = CARGO_T.first + CARGO_T.step * i; return smooth(s, s + CARGO_T.fly, frac(c / EX.run)); };
export const exInFlight = c => { const u = frac(c / EX.run); for (let i = CARGO.length - 1; i >= 0; i--) { const s = CARGO_T.first + CARGO_T.step * i; if (u >= s) return u < s + CARGO_T.fly ? CARGO[i] : null; } return null; };
// central Mexico, millions: Borah and Cook (1969), the highest of the estimates; others start far lower (McCaa's table:
// 1519 from 4.5 million, Rosenblat, to 30, Cook and Borah's upper bound; 1595 from 1.1, Zambardino, to 3.5, Rosenblat)
export const MEXPOP = [[1518, 25.2], [1532, 16.8], [1548, 6.3], [1568, 2.65], [1595, 1.375], [1605, 1.075]];
export const MEX_RANGE = { 1519: [4.5, 30], 1595: [1.1, 3.5] };
export const mexPop = y => {   // log-linear between the estimates
  if (y <= MEXPOP[0][0]) return MEXPOP[0][1];
  for (let i = 1; i < MEXPOP.length; i++) if (y <= MEXPOP[i][0]) { const [a, pa] = MEXPOP[i - 1], [b, pb] = MEXPOP[i]; return pa * (pb / pa) ** ((y - a) / (b - a)); }
  return MEXPOP[MEXPOP.length - 1][1];
};
export const MEX_FALL = 1 - MEXPOP[MEXPOP.length - 1][1] / MEXPOP[0][1];   // the share lost, 1518–1605, on these figures
// the curve draws once smallpox has landed
const poxLand = CARGO_T.first + CARGO_T.step * (CARGO.length - 1) + CARGO_T.fly;
export const chartYear = c => { const u = frac(c / EX.run); return MEXPOP[0][0] + (MEXPOP[MEXPOP.length - 1][0] - MEXPOP[0][0]) * smooth(poxLand - 0.1, 0.8, u) * (1 - smooth(0.93, 0.99, u)); };
// the whole hemisphere: Koch et al. 2019 (Quaternary Science Reviews), from 119 regional estimates
export const HEMI = { pop1492: 60.5, iqr: [44.8, 78.2], dead: 56, share: 0.9, low: 8.4, high: 112.55 };   // millions; low Kroeber 1939, high Dobyns 1966
export const SMALLPOX = { hispaniola: 1518, mexico: 1520 };   // reached Hispaniola late 1518; Tenochtitlan in 1520

// ---------- 1.5 labor, slavery and caste ----------
export const LAB = { run: 30, walk: 10 };
// enslaved Africans embarked for the Americas, by quarter century (SlaveVoyages estimates, via the BU table)
export const EMBARKED = [[1501, 1525, 13363], [1526, 1550, 50762], [1551, 1575, 61007], [1576, 1600, 152373]];
export const EMBARKED_SUM = EMBARKED.reduce((a, r) => a + r[2], 0);
export const barU = (c, i) => smooth(0.06 + 0.14 * i, 0.18 + 0.14 * i, frac(c / LAB.run)) * (1 - smooth(0.92, 0.99, frac(c / LAB.run)));
export const embarkedSoFar = c => Math.round(EMBARKED.reduce((a, r, i) => a + r[2] * barU(c, i), 0));
// the casta ranking, bottom to top, as textbooks give it (it varied by place and time)
export const CASTA = [
  { key: 'african', name: "africanos esclavizados", short: "africanos esclavizados", pal: 'red', n: 8 },
  { key: 'indio', name: "indios (pueblos nativos)", short: 'indios', pal: 'red', n: 8 },
  { key: 'mulatto', name: "mulatos y zambos", short: "mulatos, zambos", pal: 'paper', n: 6 },
  { key: 'mestizo', name: "mestizos", short: 'mestizos', pal: 'paper', n: 6 },
  { key: 'criollo', name: "criollos", short: 'criollos', pal: 'blue', n: 4 },
  { key: 'peninsular', name: "peninsulares", short: 'peninsulares', pal: 'blue', n: 4 },
];
export const LABOR = { encomienda: 1503, burgos: 1512, newLaws: 1542, potosi: 1545, mita: 1573, asiento: 1518, elmina: 1482, firstAfricans: 1502 };   // 1503: the crown's instruction to Ovando; 1573: Viceroy Toledo's mita (Britannica)

// ---------- 1.6 worldviews: four rows, European | Native ----------
export const VIEWS = { run: 30 };
export const ROWS = [
  { key: 'land', name: 'land', eu: "poseída, delimitada, comprada y vendida", na: "usada, de propiedad común de los parientes" },
  { key: 'faith', name: "religión", eu: "un solo Dios; convertir al mundo", na: "espíritus en el mundo natural" },
  { key: 'family', name: "trabajo y familia", eu: "los hombres cultivan; hogares patriarcales", na: "las mujeres cultivan; descendencia a menudo por línea materna" },
  { key: 'power', name: 'power', eu: "monarcas, nobles, la Iglesia", na: "consejos, parentesco, consenso, regalos" },
];
export const rowU = (c, i) => { const u = frac(c / VIEWS.run); return smooth(0.03 + 0.14 * i, 0.12 + 0.14 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const rowNow = c => { const u = frac(c / VIEWS.run); let k = 0; ROWS.forEach((r, i) => { if (u >= 0.03 + 0.14 * i) k = i; }); return ROWS[k]; };
export const TRADE = [{ key: 'kettle', name: "calderos de metal", to: 'na' }, { key: 'gun', name: "armas de fuego", to: 'na' }, { key: 'corn', name: 'maize', to: 'eu' }, { key: 'leaf', name: 'tobacco', to: 'eu' }];
export const DEBATE = { y0: 1550, y1: 1551, place: "Valladolid", written: 1542, shortAccount: 1552 };   // Brevísima relación, written 1542, printed 1552

// ---------- 1.7 the period on one timeline ----------
export const TIME = { run: 30, from: 1490, to: 1610 };
export const timeYear = c => TIME.from + (TIME.to - TIME.from) * arc(frac(c / TIME.run), 0.03, 0.85, 0.9);
export const SPANS = [
  { a: 1519, b: 1521, name: "conquista de los mexica", pow: 'es' }, { a: 1532, b: 1533, name: "conquista de los incas", pow: 'es' },
  { a: 1503, b: 1542, name: "la encomienda en su apogeo", pow: 'es' }, { a: 1517, b: 1563, name: "la Reforma hasta el Concilio de Trento", pow: 'eu' },
];
