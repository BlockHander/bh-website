// Absolutism and constitutionalism, c. 1648–1815: every date, number and name the pages, plates, readouts and questions
// use, and the clock of each scene. Pure functions; every run is 30 s and every loop closes on it. Dates: Britannica
// throughout. Where historians' estimates differ (populations, the slave trade) the pages say "about" and name the source.
// The maps colour today's countries, so the historical states here are rules on a tile's country and position: a
// schematic of who held what, when, not a survey of the old borders.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.8, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const span = (y0, y1) => c => y0 + (y1 - y0) * arc(frac(c / RUN));
const latest = (list, y) => { let e = null; for (const v of list) if (v.y <= y + 1e-6) e = v; return e; };
// a box in degrees: lon0, lon1, lat0, lat1
const bx = (t, a, b, c, d) => t.lon >= a && t.lon <= b && t.lat >= c && t.lat <= d;
const is = (t, ...cs) => cs.includes(t.country);

export const PERIOD = { from: 1648, to: 1815, examShare: '10–15%' };
export const RUN = 30;

// ---------- the cover: Europe's governments, 1610 → 1720. kind: abs an absolute monarchy (red), con a constitutional
// state or republic run by an assembly (blue), noble a monarchy the nobles' assembly ruled (dark) ----------
const BRANDENBURG = t => is(t, 'Germany', 'Poland') && bx(t, 11.2, 15.9, 51.6, 53.4);
const DUCAL = t => is(t, 'Poland', 'Russia', "Lituania") && bx(t, 19.5, 22.9, 53.4, 55.4);   // Ducal (East) Prussia
const CLEVES = t => t.country === 'Germany' && bx(t, 6.0, 8.0, 51.1, 51.9);
const POMERANIA = t => t.country === 'Poland' && bx(t, 14.9, 17.8, 53.4, 54.85);   // Farther Pomerania, Brandenburg's from 1648
const STETTIN = t => is(t, 'Germany', 'Poland') && bx(t, 13.3, 14.95, 53.2, 54.0);    // Swedish until 1720
const SILESIA = t => t.country === 'Poland' && bx(t, 14.8, 18.9, 49.9, 51.85);
const SMOLENSK = t => t.country === 'Russia' && bx(t, 30.7, 34.6, 53.2, 55.9);
const INGRIA = t => t.country === 'Russia' && t.lon >= 23 && t.lon < 33.5 && t.lat > 58.7;   // Swedish 1617–1721
const TRANSCARPATHIA = t => t.country === 'Ukraine' && t.lon < 24.5 && t.lat < 48.6;   // Hungarian, not Polish
const PRUSSIA0 = t => BRANDENBURG(t) || DUCAL(t) || CLEVES(t);
const MUSCOVY = t => (t.country === 'Russia' && t.lon >= 23 && !SMOLENSK(t) && !INGRIA(t)) || (t.country === 'Ukraine' && t.lon >= 35.5 && t.lat >= 48);
const POLAND0 = t => (t.country === 'Poland' && t.lon >= 15 && !PRUSSIA0(t) && !POMERANIA(t) && !STETTIN(t) && !SILESIA(t)) || is(t, "Lituania", 'Belarus')
  || (t.country === 'Ukraine' && t.lat >= 47.9 && t.lon < 35.5 && !TRANSCARPATHIA(t)) || (t.country === 'Latvia' && (t.lat < 56.85 || t.lon > 26.2)) || SMOLENSK(t);
export const REGIMES = [
  { key: 'spain', kind: 'abs', y: 1610, name: 'Spain', text: "los reyes Habsburgo de España, Felipe III y Felipe IV", where: t => t.country === 'Spain' },
  { key: 'habsburg', kind: 'abs', y: 1620, name: "Los Habsburgo austriacos", text: "la batalla de la Montaña Blanca: los Habsburgo aplastan a los estamentos de Bohemia", where: t => is(t, "Austria", "Chequia", "Eslovenia", "Eslovaquia") || SILESIA(t) },
  { key: 'dutch', kind: 'con', y: 1648, name: "La República Holandesa", text: "España reconoce la República Holandesa (Paz de Münster)", where: t => t.country === 'Netherlands' },
  { key: 'poland', kind: 'noble', y: 1652, name: "Polonia-Lituania", text: "el primer liberum veto: un diputado noble disuelve la Dieta", where: POLAND0 },
  { key: 'prussia', kind: 'abs', y: 1653, name: "Brandeburgo-Prusia", text: "el Gran Elector obtiene de sus estamentos impuestos para un ejército permanente", where: PRUSSIA0 },
  { key: 'denmark', kind: 'abs', y: 1660, name: "Dinamarca-Noruega", text: "Federico III se convierte en rey absoluto hereditario (la Ley Real, 1665)", where: t => is(t, "Dinamarca", "Noruega") },
  { key: 'france', kind: 'abs', y: 1661, name: 'France', text: "Luis XIV inicia su gobierno personal", where: t => t.country === 'France' },
  { key: 'sweden', kind: 'abs', y: 1680, to: 1719, name: "Suecia", text: "el Riksdag acepta el gobierno absoluto de Carlos XI", where: t => is(t, "Suecia", 'Finland') },
  { key: 'russia', kind: 'abs', y: 1689, name: 'Russia', text: "Pedro I toma el poder", where: MUSCOVY },
  { key: 'england', kind: 'con', y: 1689, name: "Inglaterra (Gran Bretaña desde 1707)", text: "la Declaración de Derechos: la corona bajo el Parlamento", where: t => t.country === 'United Kingdom' },
];
export const SWEDEN_LIBERTY = 1719;   // the Age of Liberty: the Riksdag rules Sweden after Charles XII's death (1718)
export const GOV = { y0: 1610, y1: 1720 };
export const govYear = span(GOV.y0, GOV.y1);
export const regimeAt = y => latest(REGIMES, y);
// 3.1: challenges to the crowns, each pin rising in its year. kind: elite nobles and estates against a monarch (red),
// region a minority or regional identity against the dominant one (blue), treaty (dark)
export const CHALLENGES = [
  { key: 'prague', y: 1618, kind: 'region', name: "Praga", lon: 14.42, lat: 50.09, text: "la Defenestración de Praga: los estamentos protestantes de Bohemia desafían a los Habsburgo" },
  { key: 'rochelle', y: 1628, kind: 'elite', name: "La Rochelle", lon: -1.15, lat: 46.16, text: "Richelieu toma el bastión hugonote" },
  { key: 'edinburgh', y: 1638, kind: 'region', name: "Edimburgo", lon: -3.19, lat: 55.95, text: "el Pacto Nacional escocés desafía la Iglesia de Carlos I" },
  { key: 'barcelona', y: 1640, kind: 'elite', name: "Barcelona", lon: 2.17, lat: 41.39, text: "la revuelta de los catalanes contra Felipe IV (1640–1652)" },
  { key: 'lisbon', y: 1640, kind: 'region', name: "Lisboa", lon: -9.14, lat: 38.72, text: "Portugal se separa de la corona española" },
  { key: 'dublin', y: 1641, kind: 'region', name: "Dublín", lon: -6.26, lat: 53.35, text: "el alzamiento católico irlandés" },
  { key: 'paris', y: 1648, kind: 'elite', name: "París", lon: 2.35, lat: 48.86, text: "la Fronda: jueces y nobles se alzan contra la regencia (1648–1653)" },
  { key: 'munster', y: 1648, kind: 'treaty', name: "Münster", lon: 7.63, lat: 51.96, text: "la Paz de Westfalia; se reconoce la independencia holandesa" },
  { key: 'warsaw', y: 1652, kind: 'elite', name: "Varsovia", lon: 21.01, lat: 52.23, text: "el primer liberum veto en la Dieta polaca" },
  { key: 'rennes', y: 1675, kind: 'region', name: "Bretaña", lon: -2.8, lat: 48.1, text: "la revuelta bretona del Papel Sellado contra los impuestos de Luis XIV" },
  { key: 'hungary', y: 1703, kind: 'elite', name: "Hungría", lon: 21.0, lat: 47.9, text: "los nobles húngaros se alzan bajo Francisco II Rákóczi (1703–1711)" },
];
export const challengeAt = y => latest(CHALLENGES, y);
export const WESTPHALIA = { y: 1648, war: [1618, 1648] };
export const RICHELIEU = { from: 1624, to: 1642 };
export const FRONDE = [1648, 1653];
export const HUS = 1415;

// ---------- 3.2 crown and Parliament, 1603 → 1721. tilt: −1 the crown has the upper hand, +1 Parliament. A schematic
// of who held power, not a measurement ----------
export const ENG = [
  { y: 1603, tilt: -0.5, short: "Jacobo I", text: "Jacobo VI de Escocia se convierte en Jacobo I de Inglaterra y reclama el derecho divino de los reyes" },
  { y: 1625, tilt: -0.5, short: "Carlos I", text: "Carlos I se convierte en rey" },
  { y: 1628, tilt: -0.2, short: "Petición de Derechos", text: "la Petición de Derechos del Parlamento: ningún impuesto sin su consentimiento, ningún encarcelamiento sin causa" },
  { y: 1629, tilt: -0.85, short: "Gobierno personal", text: "Carlos I disuelve el Parlamento y gobierna once años sin él" },
  { y: 1640, tilt: -0.2, short: "Parlamento Largo", text: "la guerra con los escoceses obliga a Carlos a convocar al Parlamento: el Parlamento Largo" },
  { y: 1642, tilt: 0, short: "Guerra civil", text: "guerra civil: realistas (cavaliers) contra parlamentarios (cabezas redondas)" },
  { y: 1645, tilt: 0.4, short: "Naseby", text: "el Nuevo Ejército Modelo del Parlamento vence en Naseby" },
  { y: 1649, tilt: 0.85, short: "Ejecución de Carlos", text: "Carlos I es juzgado y decapitado (30 de enero); Inglaterra se convierte en una república (Commonwealth)" },
  { y: 1653, tilt: 0.1, short: "Protectorado", text: "Oliver Cromwell gobierna como Lord Protector, respaldado por el ejército" },
  { y: 1660, tilt: -0.3, short: "Restauración", text: "la Restauración: Carlos II regresa como rey" },
  { y: 1679, tilt: -0.1, short: "Habeas Corpus", text: "la Ley de Habeas Corpus: nadie puede ser encarcelado sin ser llevado ante un tribunal" },
  { y: 1685, tilt: -0.6, short: "Jacobo II", text: "el católico Jacobo II se convierte en rey y forma un ejército permanente" },
  { y: 1688, tilt: 0.3, short: "Revolución Gloriosa", text: "la Revolución Gloriosa: Jacobo II huye; Guillermo III y María II son invitados a gobernar" },
  { y: 1689, tilt: 0.7, short: "Declaración de Derechos", text: "la Declaración de Derechos: ni impuestos, ni leyes suspendidas, ni ejército en tiempo de paz sin el Parlamento" },
  { y: 1701, tilt: 0.8, short: "Acta de Establecimiento", text: "el Acta de Establecimiento: el Parlamento fija una sucesión protestante" },
  { y: 1707, tilt: 0.8, short: "Unión", text: "el Acta de Unión une a Inglaterra y Escocia como Gran Bretaña" },
  { y: 1721, tilt: 0.9, short: "Walpole", text: "Robert Walpole dirige el gobierno: el primer primer ministro" },
];
export const CROWN = { y0: 1603, y1: 1721, gone: [1649, 1660], cromwell: [1653, 1658], personal: [1629, 1640], war: [1642, 1651] };
export const crownYear = span(CROWN.y0, CROWN.y1);
export const engAt = y => latest(ENG, y);
export const tiltAt = y => { let v = ENG[0].tilt; for (let i = 1; i < ENG.length; i++) v += (ENG[i].tilt - ENG[i - 1].tilt) * smooth(ENG[i].y - 0.5, ENG[i].y + 1, y); return v; };
export const STUART = { leviathan: 1651, twoTreatises: 1689, toleration: 1689, testAct: 1673, boe: 1694 };

// ---------- 3.3 farming and the putting-out system ----------
// the Norfolk four-course rotation: each field turns to the next crop each year, so nothing lies fallow
export const ROTATION = [
  { key: 'wheat', name: 'wheat', role: "cereal para pan, vendido en el mercado" },
  { key: 'turnips', name: 'turnips', role: "forraje de invierno: animales mantenidos vivos durante el invierno, y su estiércol" },
  { key: 'barley', name: 'barley', role: "cereal para cerveza y forraje" },
  { key: 'clover', name: 'clover', role: "pastoreo y heno; sus raíces fijan nitrógeno en el suelo" },
];
export const FARMYEAR = RUN / ROTATION.length;   // one farming year a quarter-run: the four-year cycle closes on the run
export const farmYear = c => Math.floor(frac(c / RUN) * ROTATION.length);
export const cropOf = (field, c) => ROTATION[(field + farmYear(c)) % ROTATION.length];
export const growth = c => { const u = frac(c / FARMYEAR); return smooth(0.03, 0.4, u) * (1 - smooth(0.92, 0.99, u)); };
// England's population, millions (Wrigley, Davies, Oeppen and Schofield, English Population History, 1997; 1801 the census year)
export const ENGLAND_POP = [[1701, 5.21], [1751, 5.92], [1801, 8.67]];
export const AGRI = { tull: 1701, townshend: 1730, bakewell: 1760, potatoPrussia: 1756 };
export const FINANCE = { wisselbank: 1609, voc: 1602, boe: 1694, lloyds: 1688, bubbles: 1720 };
// the merchant's round: two a run, three cottages, then the market
export const PUT = { per: RUN / 2, cottages: 3 };
export const putU = c => frac(c / PUT.per);

// ---------- 3.4 the Atlantic economy: the triangle trade ----------
// people embarked from Africa in the transatlantic slave trade, and landed alive in the Americas (SlaveVoyages,
// Trans-Atlantic Slave Trade Database estimates, 1501–1866)
export const SLAVE_CENTURY = [['1501–1600', 277506], ['1601–1700', 1875631], ['1701–1800', 6494619], ['1801–1866', 3873580]];
export const EMBARKED = 12521336, LANDED = 10702656;
export const SLAVE_FLAG = [["Portugal y Brasil", 5848266], ["Gran Bretaña", 3259441], ['France', 1381404], ["España y Uruguay", 1061524], ["los Países Bajos", 554336], ["Estados Unidos", 305326], ["Dinamarca y el Báltico", 111040]];
export const LEGS = [
  { key: 'out', name: "De Europa a África", cargo: "telas, armas, hierro, aguardiente", pal: 'dark', pts: [[-3, 53.4], [-6, 48], [-12, 40], [-17, 28], [-18.5, 20], [-18, 14], [-14, 8], [-8, 4], [-1.2, 4.4], [2.1, 5.9]] },
  { key: 'middle', name: "el pasaje medio", cargo: "africanos esclavizados", pal: 'red', pts: [[2.1, 5.9], [-5, 3], [-20, 5], [-40, 10], [-55, 13.5], [-65, 16.5], [-76.8, 17.6]] },
  { key: 'home', name: "De América a Europa", cargo: "azúcar, tabaco, café, ron, algodón", pal: 'blue', pts: [[-76.8, 17.6], [-79.5, 23.5], [-78, 30], [-72, 36], [-55, 42], [-35, 47], [-15, 51], [-6, 51.8], [-3, 53.4]] },
];
export const BRAZIL_LEG = { key: 'south', name: "De Luanda a Bahía", cargo: "africanos esclavizados", pts: [[13.2, -8.8], [5, -10], [-15, -13], [-30, -14], [-38.5, -13]] };
export const legAt = u => LEGS[Math.min(Math.floor(u * 3), 2)];
export const PLANTATIONS = t => is(t, "Cuba", "Haití", "Rep. Dominicana", "Jamaica", "Puerto Rico", "Guyana", "Surinam") || (t.country === 'Brazil' && t.lat > -25 && t.lon > -50) || (t.country === 'USA' && ['VA', 'MD', 'NC', 'SC', 'GA'].includes(t.state));
export const POWERS = ['United Kingdom', 'France', 'Spain', "Portugal", 'Netherlands'];
export const MERC = { navigation: 1651, colbert: [1665, 1683], eic: 1600, voc: 1602, frEic: 1664, asiento: 1713, coffeeLondon: 1652, calico: 1700 };

// ---------- 3.5 the Dutch Golden Age, 1595 → 1700 ----------
export const DUTCH = { utrecht: 1579, abjuration: 1581, voc: 1602, wic: 1621, wisselbank: 1609, truce: [1609, 1621], munster: 1648, rampjaar: 1672, mareLiberum: 1609, nightWatch: 1642, tulips: 1637, ethics: 1677, newAmsterdam: [1625, 1664], angloDutch: [[1652, 1654], [1665, 1667], [1672, 1674]], houtman: 1595 };
export const POSTS = [
  { key: 'ambon', y: 1605, name: "Ambon", lon: 128.18, lat: -3.7, text: "el primer fuerte de la VOC, tomado a los portugueses: clavo" },
  { key: 'batavia', y: 1619, name: "Batavia", lon: 106.83, lat: -6.13, text: "Jan Pieterszoon Coen funda la sede asiática de la VOC" },
  { key: 'zeelandia', y: 1624, name: "Fuerte Zeelandia", lon: 120.16, lat: 23.0, text: "una base holandesa en Taiwán (perdida en 1662)" },
  { key: 'dejima', y: 1641, name: "Dejima", lon: 129.87, lat: 32.74, text: "los únicos europeos autorizados a comerciar con Japón" },
  { key: 'malacca', y: 1641, name: "Malaca", lon: 102.25, lat: 2.19, text: "tomado a los portugueses: el estrecho hacia China" },
  { key: 'cape', y: 1652, name: "Ciudad del Cabo", lon: 18.42, lat: -33.92, text: "la estación de Jan van Riebeeck para abastecer a las flotas" },
  { key: 'colombo', y: 1656, name: "Colombo", lon: 79.86, lat: 6.93, text: "tomado a los portugueses: la canela de Ceilán" },
];
export const NL_ROUTES = [
  { key: 'baltic', y: 1595, name: "El comercio del Báltico", short: "cereal y madera de Danzig", pal: 'blue', pts: [[4.9, 52.4], [5.5, 53.6], [8.2, 56.5], [10.6, 57.9], [12.0, 56.6], [12.7, 55.6], [14.5, 55.0], [18.65, 54.4]] },
  { key: 'cape', y: 1595, name: "De Ámsterdam al Cabo", short: "de ida hacia el Cabo", pal: 'red', pts: [[4.9, 52.4], [3, 51.6], [-1, 50.2], [-6, 48.5], [-12, 40], [-17, 28], [-19.5, 18], [-19, 8], [-12, 0], [0, -15], [10, -28], [18.4, -34]] },
  { key: 'east', y: 1611, name: "La ruta de Brouwer hacia Batavia", short: "hacia el este con los vientos del oeste", pal: 'red', pts: [[18.4, -34], [35, -35.3], [60, -35.5], [85, -35], [104, -28], [108, -15], [106.8, -6.1]] },
  { key: 'japan', y: 1641, name: "De Batavia a Dejima", short: "hacia Japón", pal: 'red', pts: [[106.8, -6.1], [108, 2], [112, 9], [117, 17], [123, 25], [129.87, 32.74]] },
  { key: 'ceylon', y: 1656, name: "De Batavia a Malaca y Ceilán", short: "hacia Ceilán", pal: 'red', pts: [[106.8, -6.1], [104, 1], [102.3, 2.2], [97, 5.5], [88, 6], [79.9, 6.9]] },
];
export const NL = { y0: 1595, y1: 1700 };
export const nlYear = span(NL.y0, NL.y1);
export const routeU = (r, y) => smooth(r.y - 1, r.y + 1.5, y);
export const nlAt = y => latest([...POSTS, { y: DUTCH.voc, name: "Ámsterdam", text: "se funda con carta real la Compañía Neerlandesa de las Indias Orientales (VOC)" }, { y: DUTCH.munster, name: "Münster", text: "España reconoce la República Holandesa" }].sort((a, b) => a.y - b.y), y);

// ---------- 3.6 Louis XIV's wars and the balance of power, 1648 → 1715 ----------
// France's gains, each French tile in its box taken in the treaty's year; the rest of today's France came later
export const GAINS = [
  { key: 'roussillon', y: 1659, name: "Rosellón", treaty: "Tratado de los Pirineos", box: [1.6, 3.3, 42.2, 42.95] },
  { key: 'artois', y: 1659, name: "Artois", treaty: "Tratado de los Pirineos", box: [1.5, 2.3, 50.2, 50.9] },
  { key: 'flanders', y: 1668, name: "Lille y la Flandes francesa", treaty: "Tratado de Aquisgrán", box: [2.3, 4.4, 50.2, 51.2] },
  { key: 'hainaut', y: 1678, name: "Cambrai y Valenciennes", treaty: "Tratado de Nimega", box: [2.45, 4.4, 49.85, 50.2] },
  { key: 'comte', y: 1678, name: "Franco Condado", treaty: "Tratado de Nimega", box: [5.2, 7.1, 46.25, 48.0] },
];
export const LATER = [   // French only after Louis XIV
  { name: "Lorena", y: 1766, box: [5.0, 7.0, 48.1, 49.6] }, { name: "Córcega", y: 1768, box: [8.3, 9.8, 41.2, 43.2] },
  { name: "Saboya", y: 1860, box: [5.8, 7.8, 45.05, 46.45] }, { name: "Niza", y: 1860, box: [6.85, 7.8, 43.6, 44.4] },
];
const inBox = (t, b) => bx(t, ...b);
export const gainOf = t => t.country === 'France' ? GAINS.find(g => inBox(t, g.box)) || null : null;
export const laterOf = t => t.country === 'France' ? LATER.find(g => inBox(t, g.box)) || null : null;
// the wars, and who stood against France (blue) and with it (dark)
export const WARS = [
  { key: 'devolution', a: 1667, b: 1668, name: "la Guerra de Devolución", treaty: "Aquisgrán, 1668", foes: ['Spain', "Bélgica"], allies: [] },
  { key: 'dutchwar', a: 1672, b: 1678, name: "la Guerra Holandesa", treaty: "Nimega, 1678", foes: ['Netherlands', 'Spain', "Bélgica", "Austria", "Chequia"], allies: [] },
  { key: 'nineyears', a: 1688, b: 1697, name: "la Guerra de los Nueve Años", treaty: "Ryswick, 1697", foes: ['Netherlands', 'United Kingdom', 'Spain', "Bélgica", "Austria", "Chequia"], allies: [] },
  { key: 'succession', a: 1701, b: 1714, name: "la Guerra de Sucesión Española", treaty: "Utrecht, 1713, y Rastatt, 1714", foes: ['Netherlands', 'United Kingdom', "Austria", "Chequia", "Portugal"], allies: ['Spain'] },
];
export const STRASBOURG = { y: 1681, lon: 7.75, lat: 48.58 };
export const VIENNA = { y: 1683, day: "12 de septiembre", lon: 16.37, lat: 48.21, karlowitz: 1699 };
export const UTRECHT = { y: 1713, rastatt: 1714 };
export const LOUIS = { born: 1638, king: 1643, personal: 1661, court: 1682, nantes: 1685, died: 1715, colbert: [1665, 1683] };
export const BAL = { y0: 1648, y1: 1715 };
export const balYear = span(BAL.y0, BAL.y1);
export const warAt = y => WARS.find(w => y >= w.a && y < w.b + 1) || null;
export const warOn = (w, y) => smooth(w.a, w.a + 0.6, y) * (1 - smooth(w.b + 0.4, w.b + 1, y));
const BAL_EVENTS = [...GAINS.map(g => ({ y: g.y, text: `${g.treaty}: ${g.name} para Francia` })), { y: STRASBOURG.y, text: "Francia se apodera de Estrasburgo" },
  { y: VIENNA.y, text: "los otomanos son derrotados en Viena" }, { y: 1697, text: "Tratado de Ryswick: Francia conserva Estrasburgo" }, { y: UTRECHT.y, text: "Paz de Utrecht: Felipe V conserva España, sin unirla jamás a Francia" }].sort((a, b) => a.y - b.y);
export const balAt = y => latest(BAL_EVENTS, y);
export const MILITARY = { gustavus: [1611, 1632], breitenfeld: 1631, vauban: [1633, 1707] };

// ---------- 3.7 Versailles: the king's court, his intendants and his army ----------
export const VERSAILLES = { court: 1682, mirrors: 357, hall: [1678, 1684] };
export const HUGUENOTS = 200000;   // who left France after 1685: estimates run from about 150,000 to over 200,000
export const PETER = { born: 1672, tsar: 1682, sole: 1696, embassy: [1697, 1698], beards: 1698, stPete: 1703, poltava: 1709, capital: 1712, senate: 1711, synod: 1721, nystad: 1721, emperor: 1721, ranks: 1722, ranksN: 14, academy: 1724, died: 1725 };
export const CATHERINE = { from: 1762, to: 1796, pugachev: [1773, 1775], charter: 1785 };
export const HOHENZOLLERN = { elector: [1640, 1688], recess: 1653, kingdom: 1701, soldier: [1713, 1740], fred2: [1740, 1786], army1740: 80000 };
export const HABSBURG = { pragmatic: 1713, theresa: [1740, 1780], aix: 1748, sevenYears: [1756, 1763], diplomatic: 1756 };
// the court's round, in fractions of a run: nobles come in, intendants ride out and taxes come back
export const COURT = { provinces: 4, nobles: 10 };

// ---------- 3.8 the east, 1640 → 1795: Prussia (red), Russia (blue) and Austria (dark) grow; Poland-Lithuania is partitioned ----------
export const EAST_BASE = t => PRUSSIA0(t) ? 'prussia' : MUSCOVY(t) ? 'russia' : (is(t, "Austria", "Chequia", "Eslovenia", "Eslovaquia") || SILESIA(t)) ? 'austria' : POLAND0(t) ? 'poland' : null;
// each step hands the tiles it holds to `to`; a partition (from: 'poland') takes only what Poland still holds
export const STEPS = [
  { y: 1648, to: 'prussia', text: "Paz de Westfalia: la Pomerania Ulterior pasa a Brandeburgo", where: POMERANIA },
  { y: 1667, to: 'russia', text: "Tregua de Andrusovo: Smolensk, Kiev y la Ucrania al este del Dniéper pasan a Rusia", where: t => SMOLENSK(t) || (t.country === 'Ukraine' && t.lon >= 30.4 && t.lon < 35.5 && t.lat >= 48) },
  { y: 1699, to: 'austria', text: "Tratado de Karlowitz: los otomanos ceden Hungría y Transilvania", where: t => is(t, "Hungría", "Croacia") || (t.country === 'Romania' && t.lat > 45.6 && t.lon < 26.5) },
  { y: 1720, to: 'prussia', text: "Tratado de Estocolmo: Stettin y el sur de la Pomerania sueca pasan a Prusia", where: STETTIN },
  { y: 1721, to: 'russia', text: "Tratado de Nystad: Estonia, Livonia, Ingria y parte de Carelia pasan a Rusia", where: t => t.country === 'Estonia' || (t.country === 'Latvia' && t.lat >= 56.85 && t.lon <= 26.2) || INGRIA(t) || (t.country === 'Finland' && t.lon > 27.3 && t.lat < 61.8) },
  { y: 1742, to: 'prussia', text: "Tratado de Berlín: Federico II conserva Silesia", where: SILESIA },
  { y: 1772, to: 'prussia', from: 'poland', text: "Primera Partición: Prusia Occidental pasa a Prusia", where: t => bx(t, 15.0, 19.7, 52.75, 54.95) },
  { y: 1772, to: 'russia', from: 'poland', text: "Primera Partición: el este de Bielorrusia y Latgale pasan a Rusia", where: t => (t.country === 'Belarus' && t.lon >= 28) || (t.country === 'Latvia' && t.lon > 26.2) },
  { y: 1772, to: 'austria', from: 'poland', text: "Primera Partición: Galitzia pasa a Austria", where: t => (t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 50.45)) || (t.country === 'Ukraine' && bx(t, 22.0, 26.3, 48.3, 50.6)) },
  { y: 1783, to: 'russia', text: "Rusia toma la costa del mar Negro y Crimea (1774–1792)", where: t => t.country === 'Ukraine' && t.lat < 47.9 },
  { y: 1793, to: 'prussia', from: 'poland', text: "Segunda Partición: Danzig, Thorn y la Gran Polonia pasan a Prusia", where: t => t.country === 'Poland' && bx(t, 15.0, 20.1, 50.8, 52.75) },
  { y: 1793, to: 'russia', from: 'poland', text: "Segunda Partición: el centro de Bielorrusia y la Ucrania de la margen derecha pasan a Rusia", where: t => (t.country === 'Belarus' && t.lon >= 25.6) || (t.country === 'Ukraine' && t.lon >= 26.2) },
  { y: 1795, to: 'prussia', from: 'poland', text: "Tercera Partición: Varsovia pasa a Prusia", where: t => t.country === 'Poland' && bx(t, 19.7, 23.9, 52.3, 54.5) },
  { y: 1795, to: 'austria', from: 'poland', text: "Tercera Partición: Cracovia y Lublin pasan a Austria", where: t => t.country === 'Poland' && bx(t, 19.0, 24.3, 49.0, 52.3) },
  { y: 1795, to: 'russia', from: 'poland', text: "Tercera Partición: Lituania, Curlandia y el resto pasan a Rusia; Polonia desaparece", where: () => true },
];
// a tile's owners through time: [[year, owner], …], the first from the base
export function history(t) {
  const h = [[-Infinity, EAST_BASE(t)]];
  for (const s of STEPS) { const now = h[h.length - 1][1]; if (s.where(t) && (!s.from || now === s.from) && now !== s.to) h.push([s.y, s.to]); }
  return h;
}
export const POWERS3 = { prussia: { name: "Prusia", pal: 'red' }, russia: { name: 'Russia', pal: 'blue' }, austria: { name: "Austria", pal: 'dark' }, poland: { name: "Polonia-Lituania", pal: 'paper' } };
export const PARTITIONS = [1772, 1793, 1795];
export const EAST = { y0: 1640, y1: 1795 };
export const eastYear = span(EAST.y0, EAST.y1);
const EAST_EVENTS = [{ y: 1640, text: "Federico Guillermo, el Gran Elector, gobierna Brandeburgo-Prusia" }, { y: PETER.tsar, text: "Pedro I se convierte en zar" },
  { y: HOHENZOLLERN.kingdom, text: "Federico I es coronado rey en Prusia" }, { y: PETER.stPete, text: "Pedro funda San Petersburgo" }, { y: PETER.poltava, text: "Pedro derrota a Carlos XII de Suecia en Poltava" },
  { y: 1740, text: "Federico II invade Silesia; guerra de sucesión de María Teresa" }, { y: CATHERINE.from, text: "Catalina II, la Grande, se convierte en emperatriz" },
  ...STEPS.filter((s, i) => STEPS.findIndex(q => q.y === s.y) === i).map(s => ({ y: s.y, text: s.y === 1772 ? "Primera Partición de Polonia" : s.y === 1793 ? "Segunda Partición de Polonia" : s.y === 1795 ? "Tercera Partición: Polonia desaparece" : s.text }))].sort((a, b) => a.y - b.y);
export const eastAt = y => latest(EAST_EVENTS, y);
export const EAST_PINS = [
  { key: 'stpete', y: PETER.stPete, name: "San Petersburgo", lon: 30.32, lat: 59.94, pal: 'blue' },
  { key: 'poltava', y: PETER.poltava, name: "Poltava", lon: 34.55, lat: 49.59, pal: 'blue' },
  { key: 'konigsberg', y: HOHENZOLLERN.kingdom, name: "Königsberg", lon: 20.51, lat: 54.71, pal: 'red' },
];
