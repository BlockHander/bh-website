// Revolutions, c. 1750–1900: every date, number and name the pages, plates, readouts and questions use, and the clock of
// each scene. Pure functions; every run is 30 s and every loop closes on it. Sources are noted line by line; where
// historians' estimates differ (manufacturing shares, coal output, city populations) the pages say "about".
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// a run's arc: rises over [a, b], holds, and eases back over [d, 1], so the loop closes
const arc = (u, a = 0.04, b = 0.78, d = 0.9) => smooth(a, b, u) * (1 - smooth(d, 1, u));
const lerpTable = (xs, ys, x) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };

export const PERIOD = { from: 1750, to: 1900, examShare: '12–15%' };
export const RUN = 30;

// ---------- the period's events (Britannica throughout). kind: rev political revolution and nationalism, ind industry
// and technology, ref ideas, reforms and reactions. tl: shown on the 5.10 strip ----------
export const EVENTS = [
  { y: 1769, kind: 'ind', short: "La máquina de Watt", tl: 1, text: "James Watt patenta el condensador separado para la máquina de vapor" },
  { y: 1771, kind: 'ind', short: "Fábrica de Cromford", text: "Richard Arkwright abre su fábrica de algodón movida por agua en Cromford" },
  { y: 1776, kind: 'rev', short: "Independencia", tl: 1, text: "La Declaración de Independencia (4 de julio)" },
  { y: 1776, kind: 'ref', short: "La riqueza de las naciones", text: "Adam Smith publica La riqueza de las naciones" },
  { y: 1789, kind: 'rev', short: "Revolución francesa", tl: 1, text: "Cae la Bastilla (14 de julio); la Declaración de los Derechos del Hombre y del Ciudadano (agosto)" },
  { y: 1791, kind: 'rev', short: 'Saint-Domingue', tl: 1, text: "Los esclavizados se levantan en Saint-Domingue (agosto)" },
  { y: 1804, kind: 'rev', short: 'Haiti', tl: 1, text: "Haití declara su independencia (1 de enero)" },
  { y: 1807, kind: 'ref', short: "Fin de la trata", tl: 1, text: "Gran Bretaña abole la trata de esclavos en el Atlántico" },
  { y: 1810, kind: 'rev', short: "Hidalgo", tl: 1, text: "Miguel Hidalgo llama a los mexicanos a levantarse (16 de septiembre)" },
  { y: 1824, kind: 'rev', short: "Ayacucho", tl: 1, text: "El último gran ejército de España en Sudamérica es derrotado en Ayacucho" },
  { y: 1830, kind: 'ind', short: 'Liverpool–Manchester', tl: 1, text: "Se inaugura el ferrocarril de Liverpool a Mánchester, la primera línea de vapor entre ciudades" },
  { y: 1833, kind: 'ref', short: "Ley Fabril", tl: 1, text: "La Ley Fabril de Gran Bretaña limita el trabajo infantil en las fábricas textiles; se abole la esclavitud en el Imperio británico" },
  { y: 1839, kind: 'ref', short: "Tanzimat", tl: 1, text: "El Edicto de Gülhane del Imperio otomano abre las reformas del Tanzimat" },
  { y: 1848, kind: 'rev', short: "Europa en rebelión", tl: 1, text: "Revoluciones en París, Viena, Berlín, Milán y Budapest" },
  { y: 1848, kind: 'ref', short: "Manifiesto comunista", tl: 1, text: "Marx y Engels publican El manifiesto comunista" },
  { y: 1856, kind: 'ind', short: "Acero Bessemer", tl: 1, text: "Henry Bessemer anuncia su proceso para producir acero barato" },
  { y: 1861, kind: 'ref', short: "Siervos liberados", tl: 1, text: "Alejandro II libera a los siervos de Rusia" },
  { y: 1861, kind: 'rev', short: 'Italy', tl: 1, text: "Se proclama el Reino de Italia" },
  { y: 1866, kind: 'ind', short: "Cable atlántico", tl: 1, text: "Un cable de telégrafo duradero une Irlanda y Terranova" },
  { y: 1868, kind: 'ref', short: "Restauración Meiji", tl: 1, text: "La Restauración Meiji: el nuevo gobierno de Japón se propone industrializar el país" },
  { y: 1869, kind: 'ind', short: "Canal de Suez", tl: 1, text: "Se inaugura el canal de Suez; se une el ferrocarril transcontinental de Estados Unidos" },
  { y: 1871, kind: 'rev', short: 'Germany', tl: 1, text: "Se proclama el Imperio alemán en Versalles (18 de enero)" },
  { y: 1876, kind: 'ind', short: "Motor de Otto", text: "Nikolaus Otto construye un motor de combustión interna de cuatro tiempos" },
  { y: 1888, kind: 'ref', short: "Abolición en Brasil", tl: 1, text: "Brasil abole la esclavitud, el último país de América en hacerlo" },
  { y: 1898, kind: 'rev', short: "Cuba, Filipinas", tl: 1, text: "España pierde Cuba y Filipinas" },
];
export const eventAt = (y, kinds) => { let e = null; for (const v of EVENTS) if (v.y <= y + 1e-6 && (!kinds || kinds.includes(v.kind))) e = v; return e; };

// ---------- the cover and 5.2: the Atlantic world, 1750 → 1900 ----------
export const ATL = { y0: 1750, y1: 1900 };
export const atlYear = c => ATL.y0 + (ATL.y1 - ATL.y0) * arc(frac(c / RUN));
const ORIG13 = ['NH', 'MA', 'ME', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'WV', 'NC', 'SC', 'GA', 'VT', 'KY', 'TN', 'OH', 'IN', 'IL', 'MI', 'WI', 'AL', 'MS', 'MN'];   // the United States of 1783 (to the Mississippi), by today's states
const MEXICO1821 = ['CA', 'NV', 'UT', 'AZ', 'NM', 'TX', 'CO'];   // roughly: Mexico's north before 1848
// the new states, red as each wins independence (or, in Europe, unifies), spreading from a seed between d0 and d1.
// Tiles go by today's borders: a schematic of when, not a survey of where. Dates: Britannica.
export const NATIONS = [
  { key: 'us', name: "Estados Unidos", d0: 1776, d1: 1783, seed: [-75.2, 39.95], where: t => t.country === 'USA' && ORIG13.includes(t.state) },
  { key: 'uswest', name: "Estados Unidos, al oeste del Misisipi", d0: 1803, d1: 1848, seed: [-90.2, 38.6], where: t => t.country === 'USA' && !ORIG13.includes(t.state) && !MEXICO1821.includes(t.state) && t.state !== 'FL' },
  { key: 'fl', name: "Florida (española hasta 1819)", d0: 1819, d1: 1821, seed: [-81.7, 30.3], where: t => t.state === 'FL' },
  { key: 'haiti', name: 'Haiti', d0: 1791, d1: 1804, seed: [-72.2, 19.76], where: t => t.country === 'Haiti' },
  { key: 'dr', name: "Santo Domingo (bajo Haití 1822–1844)", d0: 1821, d1: 1822, seed: [-69.9, 18.5], where: t => t.country === 'Dominican Rep.' },
  { key: 'mexico', name: 'Mexico', d0: 1810, d1: 1821, seed: [-100.93, 21.16], where: t => t.country === 'Mexico' || (t.country === 'USA' && MEXICO1821.includes(t.state)) },
  { key: 'central', name: "Centroamérica", d0: 1821, d1: 1822, seed: [-90.5, 14.6], where: t => ["Guatemala", "Honduras", "El Salvador", "Nicaragua", "Costa Rica"].includes(t.country) },
  { key: 'colombia', name: "Nueva Granada (Colombia, con Panamá)", d0: 1810, d1: 1819, seed: [-74.1, 4.6], where: t => t.country === 'Colombia' || t.country === 'Panama' },
  { key: 'venezuela', name: 'Venezuela', d0: 1811, d1: 1821, seed: [-66.9, 10.5], where: t => t.country === 'Venezuela' },
  { key: 'ecuador', name: 'Ecuador', d0: 1820, d1: 1822, seed: [-78.5, -0.2], where: t => t.country === 'Ecuador' },
  { key: 'peru', name: 'Peru', d0: 1821, d1: 1824, seed: [-77.0, -12.05], where: t => t.country === 'Peru' },
  { key: 'bolivia', name: 'Bolivia', d0: 1824, d1: 1825, seed: [-65.3, -19.0], where: t => t.country === 'Bolivia' },
  { key: 'argentina', name: "Argentina (las Provincias Unidas)", d0: 1810, d1: 1816, seed: [-58.4, -34.6], where: t => t.country === 'Argentina' },
  { key: 'paraguay', name: 'Paraguay', d0: 1811, d1: 1812, seed: [-57.6, -25.3], where: t => t.country === 'Paraguay' },
  { key: 'chile', name: 'Chile', d0: 1817, d1: 1818, seed: [-70.65, -33.45], where: t => t.country === 'Chile' },
  { key: 'uruguay', name: 'Uruguay', d0: 1825, d1: 1828, seed: [-56.2, -34.9], where: t => t.country === 'Uruguay' },
  { key: 'brazil', name: "Brasil (un imperio bajo Pedro I)", d0: 1822, d1: 1824, seed: [-46.6, -23.59], where: t => t.country === 'Brazil' },
  { key: 'cuba', name: 'Cuba', d0: 1898, d1: 1899, seed: [-82.4, 23.1], where: t => t.country === 'Cuba' },
  { key: 'greece', name: 'Greece', d0: 1821, d1: 1830, seed: [23.7, 38.0], where: t => t.country === 'Greece' },
  { key: 'belgium', name: 'Belgium', d0: 1830, d1: 1831, seed: [4.35, 50.85], where: t => t.country === 'Belgium' },
  { key: 'italy', name: 'Italy', d0: 1859, d1: 1870, seed: [7.69, 45.07], where: t => t.country === 'Italy' },
  { key: 'germany', name: 'Germany', d0: 1866, d1: 1871, seed: [13.4, 52.5], where: t => t.country === 'Germany' },
];
// Italy did not unify outward from Turin, so its tiles carry their own dates: Lombardy 1859, the centre and the south
// 1860, Venetia 1866, Rome 1870 (Piedmont itself, 1859)
export const italyDate = t => t.lon > 11 && t.lat > 45 ? 1866 : t.lat > 41.2 && t.lat < 42.9 && t.lon > 11.4 ? 1870 : t.lat < 43 || t.lon > 9.5 ? 1860 : 1859;
// what stayed a colony to 1900 (blue): British, Danish, Dutch, French and Spanish America
export const COLONIES = ["Canadá", "Groenlandia", "Jamaica", "Bahamas", "Puerto Rico", "Guyana", "Surinam", "Belice", "Curazao"];
// the imperial homelands (dark); France turns red while it is a revolution (1789 to Napoleon's empire, 1804)
export const EMPIRES = ['United Kingdom', "Irlanda", "España", "Portugal", 'France', "Países Bajos"];
export const FRANCE_REV = [1789, 1804];
// the pins of 5.2, rising as the year reaches them
export const REVS = [
  { key: 'philadelphia', y: 1776, name: "Filadelfia", lon: -75.2, lat: 39.95, text: "la Declaración de Independencia" },
  { key: 'tinta', y: 1780, name: "Tinta", lon: -71.4, lat: -14.1, text: "La rebelión andina de Túpac Amaru II (1780–1781)" },
  { key: 'paris', y: 1789, name: "París", lon: 2.35, lat: 48.86, text: "la Bastilla; los Derechos del Hombre" },
  { key: 'saint-domingue', y: 1791, name: "Saint-Domingue", lon: -72.2, lat: 19.76, text: "la rebelión de esclavos que dio origen a Haití (1791–1804)" },
  { key: 'dolores', y: 1810, name: "Dolores", lon: -100.93, lat: 21.16, text: "el Grito de Dolores de Hidalgo" },
  { key: 'kingston', y: 1815, name: 'Kingston', lon: -76.8, lat: 17.97, text: "La Carta de Jamaica de Bolívar" },
  { key: 'athens', y: 1821, name: "Atenas", lon: 23.7, lat: 38.0, text: "la guerra de independencia de Grecia (1821–1830)" },
  { key: 'ipiranga', y: 1822, name: "Ipiranga", lon: -46.6, lat: -23.59, text: "Pedro I declara la independencia de Brasil" },
  { key: 'ayacucho', y: 1824, name: "Ayacucho", lon: -74.22, lat: -13.16, text: "la última gran batalla contra España" },
  { key: 'vienna', y: 1848, name: "Viena", lon: 16.37, lat: 48.21, text: "las revoluciones de 1848" },
  { key: 'turin', y: 1861, name: "Turín", lon: 7.69, lat: 45.07, text: "el Reino de Italia" },
  { key: 'berlin', y: 1871, name: "Berlín", lon: 13.4, lat: 52.5, text: "el Imperio alemán" },
  { key: 'havana', y: 1898, name: "La Habana", lon: -82.4, lat: 23.1, text: "Cuba obtiene su independencia de España" },
];
export const revAt = y => { let p = null; for (const r of REVS) if (r.y <= y + 1e-6) p = r; return p; };
// Saint-Domingue in 1789 (Britannica; estimates vary): about 500,000 enslaved people, 30,000 whites, 28,000 free people of colour
export const SAINT_DOMINGUE = { enslaved: 500000, white: 30000, free: 28000 };

// ---------- 5.1 the Enlightenment: the books, and the documents they fed ----------
export const BOOKS = [
  { key: 'newton', who: "Isaac Newton", title: "Principia", y: 1687, idea: "la naturaleza se rige por leyes que la razón puede descubrir" },
  { key: 'locke', who: "John Locke", title: "Dos tratados sobre el gobierno civil", y: 1689, idea: "derechos naturales a la vida, la libertad y la propiedad; gobierno por consentimiento" },
  { key: 'montesquieu', who: "Montesquieu", title: "El espíritu de las leyes", y: 1748, idea: "separar los poderes legislativo, ejecutivo y judicial" },
  { key: 'rousseau', who: "Jean-Jacques Rousseau", title: "El contrato social", y: 1762, idea: "la soberanía pertenece al pueblo, la voluntad general" },
  { key: 'voltaire', who: "Voltaire", title: "Tratado sobre la tolerancia", y: 1763, idea: "tolerancia religiosa y libertad de expresión" },
  { key: 'smith', who: "Adam Smith", title: "La riqueza de las naciones", y: 1776, idea: "mercados libres y división del trabajo" },
  { key: 'wollstonecraft', who: "Mary Wollstonecraft", title: "Vindicación de los derechos de la mujer", y: 1792, idea: "educación e igualdad de derechos para las mujeres" },
];
export const DOCS = [
  { key: 'independence', name: "Declaración de Independencia", y: 1776, from: ['locke'] },
  { key: 'rights', name: "Declaración de los Derechos del Hombre y del Ciudadano", y: 1789, from: ['locke', 'montesquieu', 'rousseau'] },
];
export const BK = { y0: 1680, y1: 1800 };
export const bookYear = c => BK.y0 + (BK.y1 - BK.y0) * arc(frac(c / RUN), 0.03, 0.8, 0.9);
export const bookNow = y => { let b = null; for (const v of BOOKS) if (v.y <= y + 1e-6) b = v; return b; };
// the widening of rights the Enlightenment fed (Britannica)
export const RIGHTS = [
  { y: 1791, what: "Olympe de Gouges, Declaración de los Derechos de la Mujer y de la Ciudadana" },
  { y: 1807, what: "Gran Bretaña prohíbe la trata de esclavos en el Atlántico" },
  { y: 1833, what: "Gran Bretaña abole la esclavitud en su imperio (en vigor en 1834)" },
  { y: 1848, what: "Francia vuelve a abolir la esclavitud y da el voto a todos los hombres; la Convención de Seneca Falls" },
  { y: 1861, what: "Rusia libera a sus siervos" },
  { y: 1865, what: "La Decimotercera Enmienda pone fin a la esclavitud en Estados Unidos" },
  { y: 1888, what: "Brasil abole la esclavitud" },
  { y: 1893, what: "Nueva Zelanda da el voto a las mujeres en las elecciones nacionales" },
];

// ---------- 5.3 the steam engine and Britain's coal ----------
export const ENGINE = { strokes: 10, newcomen: 1712, watt: 1769, rotary: 1782 };   // strokes per run; Boulton and Watt's rotary engine: early 1780s
export const crank = c => TAU * ENGINE.strokes * c / RUN;
// British coal output, millions of long tons: Flinn (1750, 1800) and Church (1830) estimates, then official returns
// (1854 the first); every figure is rounded and the early ones are estimates
export const COAL = [[1750, 5], [1800, 15], [1830, 30], [1854, 65], [1870, 110], [1900, 225]];
export const coalU = (c, i) => { const u = frac(c / RUN); return smooth(0.05 + 0.12 * i, 0.14 + 0.12 * i, u) * (1 - smooth(0.92, 0.99, u)); };
export const coalShown = c => { let k = -1; COAL.forEach((_, i) => { if (coalU(c, i) > 0.5) k = i; }); return k < 0 ? null : COAL[k]; };
export const TEXTILE = { jenny: 1764, waterFrame: 1769, cromford: 1771, mule: 1779, powerLoom: 1785, gin: 1793, darby: 1709 };

// ---------- 5.4 shares of world manufacturing output, % (Bairoch 1982, as tabled by Paul Kennedy, The Rise and Fall of
// the Great Powers, 1987, Table 6). Estimates: Bairoch's Asian figures are debated, but the direction is not ----------
export const SHARE_YEARS = [1750, 1800, 1830, 1860, 1880, 1900];
export const SHARE = {
  uk: { name: 'United Kingdom', v: [1.9, 4.3, 9.5, 19.9, 22.9, 18.5] },
  france: { name: 'France', v: [4.0, 4.2, 5.2, 7.9, 7.8, 6.8] },
  germany: { name: "Estados alemanes / Alemania", v: [2.9, 3.5, 3.5, 4.9, 8.5, 13.2] },
  habsburg: { name: "Imperio de los Habsburgo", v: [2.9, 3.2, 3.2, 4.2, 4.4, 4.7] },
  italy: { name: "Estados italianos / Italia", v: [2.4, 2.5, 2.3, 2.5, 2.5, 2.5] },
  russia: { name: 'Russia', v: [5.0, 5.6, 5.6, 7.0, 7.6, 8.8] },
  usa: { name: "Estados Unidos", v: [0.1, 0.8, 2.4, 7.2, 14.7, 23.6] },
  japan: { name: 'Japan', v: [3.8, 3.5, 2.8, 2.6, 2.4, 2.4] },
  china: { name: 'China', v: [32.8, 33.3, 29.8, 19.7, 12.5, 6.2] },
  india: { name: "India (con Pakistán)", v: [24.5, 19.7, 17.6, 8.6, 2.8, 1.7] },
};
export const SHARE_EUROPE = [23.2, 28.1, 34.2, 53.2, 61.3, 62.0];          // Europe as a whole, Russia included
export const SHARE_THIRD = [73.0, 67.7, 60.9, 36.6, 20.9, 11.0];           // the rest of the world ("Third World")
export const SHARE_PAL = { uk: 'red', france: 'red', germany: 'red', habsburg: 'red', italy: 'red', usa: 'red', russia: 'dark', japan: 'dark', china: 'blue', india: 'blue' };
export const SHARE_LANDS = { uk: ['United Kingdom', "Irlanda"], france: ['France'], germany: ['Germany'], habsburg: ["Austria", "Hungría", "Chequia", "Eslovaquia", "Croacia", "Bosnia y Herz."], italy: ['Italy'],
  russia: ['Russia', "Ucrania", "Bielorrusia", "Polonia", "Lituania", "Letonia", "Estonia", "Finlandia"], usa: ['USA'], japan: ['Japan'], china: ['China'], india: ["India", "Pakistán", "Bangladesh"] };
export const WORLD = { y0: 1750, y1: 1900 };
export const shareYear = c => WORLD.y0 + (WORLD.y1 - WORLD.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
export const shareAt = (k, y) => lerpTable(SHARE_YEARS, SHARE[k].v, y);
export const shareCol = (k, y) => SHARE[k].v[SHARE_YEARS.indexOf(y)];

// ---------- 5.5 railways, steamships and telegraph cables (Britannica). kind: rail red, cable blue, steam dark ----------
export const NET = { y0: 1825, y1: 1900 };
export const netYear = c => NET.y0 + (NET.y1 - NET.y0) * arc(frac(c / RUN), 0.04, 0.82, 0.9);
const SUEZ = [[-0.1, 51.5], [-5.5, 48.6], [-9.8, 43.2], [-9.8, 37.4], [-5.8, 35.95], [2, 37.4], [11.5, 37.6], [20, 34.5], [32.3, 31.3], [32.55, 29.9], [35.5, 25.5], [40, 19], [43.4, 12.6], [45, 12.6], [58, 15.2], [72.8, 18.9]];
export const ROUTES = [
  { key: 'gwr', name: "Great Western, de Bristol a Nueva York a vapor", short: "vapor a través del Atlántico", y: 1838, kind: 'steam', pts: [[-2.6, 51.4], [-10, 51], [-30, 47.5], [-55, 42.5], [-74, 40.6]] },
  { key: 'india', name: "El ferrocarril Bombay–Calcuta", short: "De Bombay a Calcuta en tren", y: 1870, y0: 1853, kind: 'rail', pts: [[72.8, 18.9], [77.4, 22.5], [79.9, 23.2], [82.9, 25.3], [86, 24], [88.4, 22.6]] },
  { key: 'cable', name: "El cable telegráfico transatlántico", short: "el cable atlántico", y: 1866, kind: 'cable', pts: [[-10.3, 51.9], [-25, 52.6], [-40, 51], [-53.4, 47.8]] },
  { key: 'uspac', name: "El ferrocarril transcontinental de Estados Unidos", short: "el ferrocarril transcontinental", y: 1869, y0: 1863, kind: 'rail', pts: [[-74, 40.7], [-80, 40.4], [-87.6, 41.9], [-95.9, 41.3], [-104.8, 41.1], [-112.5, 41.6], [-121.5, 38.6]] },
  { key: 'suez', name: "Vapores por el canal de Suez, de Londres a Bombay", short: "por Suez a Bombay", y: 1869, kind: 'steam', pts: SUEZ },
  { key: 'redsea', name: "El cable submarino, de Gran Bretaña a Bombay", short: "el cable a la India", y: 1870, kind: 'cable', pts: SUEZ.map(([lo, la]) => [lo + 0.8, la - 1.2]) },
  { key: 'cpr', name: "El Ferrocarril del Pacífico Canadiense", short: "el Pacífico Canadiense", y: 1885, y0: 1881, kind: 'rail', pts: [[-73.6, 45.5], [-79.4, 46.3], [-84.3, 46.5], [-89.2, 48.4], [-97.1, 49.9], [-106.6, 50.4], [-114, 51], [-123.1, 49.3]] },
];
export const routeU = (r, y) => r.y0 ? smooth(r.y0, r.y + 0.5, y) : smooth(r.y - 1, r.y + 0.5, y);
export const routeNow = y => { let r = null; for (const v of ROUTES) if (v.y <= y + 1e-6 && (!r || v.y >= r.y)) r = v; return r; };
export const FIRSTS = { rocket: 1829, lm: 1830, morse: 1844, cable1858: 1858, cable: 1866, suez: 1869, uspac: 1869, india: 1853, indiaMiles: 21, cpr: 1885, greatWestern: 1838, gwDays: 15, telephone: 1876 };

// ---------- 5.6 the state's hand: Muhammad Ali's Egypt, Meiji Japan, Witte's Russia (Britannica) ----------
export const STATE = { y0: 1800, y1: 1905 };
export const stateYear = c => STATE.y0 + (STATE.y1 - STATE.y0) * arc(frac(c / RUN), 0.04, 0.82, 0.9);
export const EGYPT = { from: 1805, to: 1848, balta: 1838, british: 1882 };   // Muhammad Ali's rule; the Anglo-Ottoman treaty of Balta Liman; British occupation
export const MEIJI = { y: 1868, iwakura: [1871, 1873], rail: 1872, tomioka: 1872, conscription: 1873, constitution: 1889, yawata: 1901 };
export const WITTE = { from: 1892, to: 1903, transsib: 1891, through: 1904, gold: 1897 };
export const TRANSSIB = [[37.6, 55.75], [49.1, 55.8], [61.4, 55.2], [73.4, 55.0], [82.9, 55.0], [92.9, 56.0], [104.3, 52.3], [113.5, 52.0], [121, 48.5], [126.6, 45.8], [131.9, 43.1]];
export const STATE_PINS = [
  { name: "El Cairo: las fábricas de Muhammad Ali", y: 1818, lon: 31.24, lat: 30.05, pal: 'red' },
  { name: "Ferrocarril Tokio–Yokohama", y: MEIJI.rail, lon: 139.7, lat: 35.68, pal: 'red' },
  { name: "Hilandería de seda de Tomioka", y: MEIJI.tomioka, lon: 138.89, lat: 36.25, pal: 'red' },
  { name: "Siderúrgica de Yawata", y: MEIJI.yawata, lon: 130.8, lat: 33.87, pal: 'red' },
  { name: "Vladivostok", y: WITTE.transsib, lon: 131.9, lat: 43.1, pal: 'dark' },
];
// how hard the state is pushing industry, 0..1, by year: Egypt's rises under Muhammad Ali and fades once the 1838 treaty
// and the 1841 settlement broke his monopolies and army; Japan's from 1868; Russia's with Witte
export const egyptPush = y => smooth(EGYPT.from, 1820, y) * (1 - 0.65 * smooth(EGYPT.balta, EGYPT.to + 2, y));
export const japanPush = y => smooth(MEIJI.y, 1890, y);
export const russiaPush = y => 0.3 * smooth(1861, 1880, y) + 0.7 * smooth(WITTE.transsib, WITTE.to, y);
export const transsibU = y => smooth(WITTE.transsib, WITTE.through, y);

// ---------- 5.7 capital: shareholders, the exchange, the company ----------
export const CAP = { per: 7.5 };   // s per round of money: four a run
export const FINANCE = { smith: 1776, lse: 1801, nyse: 1792, limited: 1855, jointStock: 1856, ukGold: 1821, deGold: 1873, usGold: 1900, hsbc: 1865, lever: 1885, unilever: 1929, bonMarche: 1852 };

// ---------- 5.8 workers and the law: the legal week of young people (13–18) in British textile mills (Factory Acts) ----------
export const HOURS = [[1833, 69], [1847, 58], [1874, 56.5]];
export const HOURS_RANGE = [1825, 1900];
export const hoursAt = y => { let h = null; for (const [a, v] of HOURS) if (y >= a) h = v; return h; };
export const LAB = { y0: 1825, y1: 1900 };
export const labYear = c => LAB.y0 + (LAB.y1 - LAB.y0) * arc(frac(c / RUN), 0.04, 0.82, 0.9);
// the strike's phases within a run: at work, walking out, out on strike, walking back
export const STRIKE = { out0: 0.25, out1: 0.4, back0: 0.75, back1: 0.92 };
export const strikeOut = c => { const u = frac(c / RUN); return smooth(STRIKE.out0, STRIKE.out1, u) * (1 - smooth(STRIKE.back0, STRIKE.back1, u)); };
export const LABOR = { luddites: [1811, 1816], charter: 1838, manifesto: 1848, kapital: 1867, first: 1864, second: 1889, tuc: 1868, owen: 1800, harmony: 1825, bismarck: [1883, 1889], tanzimat: [1839, 1876], ottoConst: 1876, selfStr: [1861, 1895], jiangnan: 1865, hundredDays: 1898, boxers: [1899, 1901] };

// ---------- 5.9 the industrial city: Manchester (census; Manchester township, then the city), thousands ----------
export const MANCH = [[1801, 75], [1851, 303], [1901, 544]];
export const LONDON = [[1801, 1.1], [1851, 2.7], [1901, 6.5]];   // millions, the Greater London area (census)
export const CITY = { y0: 1801, y1: 1901, perHouse: 10, villas: 1830 };   // a red house per 10,000 people; villas from 1830
export const cityYear = c => CITY.y0 + (CITY.y1 - CITY.y0) * arc(frac(c / RUN), 0.04, 0.8, 0.9);
export const manchAt = y => lerpTable(MANCH.map(r => r[0]), MANCH.map(r => r[1]), y);
// average age at death in Manchester, 1840s, by class (Edwin Chadwick, Report on the Sanitary Condition of the
// Labouring Population, 1842; infants included, so low)
export const CHADWICK = [["profesionistas y pequeña nobleza rural", 38], ["comerciantes y artesanos y sus familias", 20], ["operarios, jornaleros y sus familias", 17]];
export const URBAN = { half: 1851 };   // the census year in which about half of Britain's people lived in towns

// ---------- 5.10 the period on one strip ----------
export const TIME = { from: 1750, to: 1900 };
export const timeYear = c => TIME.from + (TIME.to - TIME.from) * arc(frac(c / RUN), 0.03, 0.85, 0.9);
export const SPANS = [
  { a: 1789, b: 1799, name: "la Revolución francesa", kind: 'rev' }, { a: 1810, b: 1826, name: "las guerras de independencia de América Latina", kind: 'rev' },
  { a: 1839, b: 1876, name: "el Tanzimat", kind: 'ref' }, { a: 1861, b: 1895, name: "el Autofortalecimiento de China", kind: 'ref' },
];
