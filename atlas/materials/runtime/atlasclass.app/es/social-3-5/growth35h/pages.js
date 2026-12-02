// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Una nación en crecimiento", sub: "hacia el oeste, hasta el Pacífico, y gente de lejos",
    body: `
      <p class="lede">En 1783, Estados Unidos llegaba al oeste solo hasta el río Mississippi. En 1853 se extendía hasta el océano Pacífico.</p>
      <p>La figura agrega cada pedazo de tierra por turno:</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>Gran parte de esta tierra ya era el hogar de naciones nativas. Conforme el país creció, ellas perdieron la mayor parte.</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "Estados Unidos crece, 1783–1853",
  },
  {
    kicker: "8.1 · 5.º grado", title: "La Compra de Luisiana", sub: "el país duplica su tamaño",
    body: `
      <p class="lede">En ${M.LOUISIANA.year}, el presidente ${M.LOUISIANA.president} compró el Territorio de Luisiana a ${M.LOUISIANA.from} por $${M.LOUISIANA.price} millones.</p>
      <p>Se extendía desde el río Mississippi hasta las Montañas Rocosas. Tenía unas ${fmt(M.LOUISIANA.mi2)} millas cuadradas, casi tanto como todo el país antes de la compra (${fmt(M.LOUISIANA.before)}), así que Estados Unidos casi duplicó su tamaño.</p>
      <p>La compra le dio al país el puerto de Nueva Orleans, así que los agricultores podían enviar sus cosechas por el Mississippi hasta el mar.</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "La Compra de Luisiana, 1803",
  },
  {
    kicker: "8.2 · 5.º grado", title: "Lewis y Clark", sub: "explorando el Oeste, 1804–1806",
    body: `
      <p class="lede">Jefferson envió a Meriwether Lewis y William Clark a explorar la nueva tierra y a buscar un camino hacia el Pacífico.</p>
      <p>Su grupo, el <b>Cuerpo de Descubrimiento</b> (Corps of Discovery), salió de cerca de San Luis el ${M.LC.left}. Remaron por el río Missouri y cruzaron las Montañas Rocosas.</p>
      <p><b>Sacagawea</b>, una mujer shoshone lemhi, viajó con ellos. Los ayudó a hablar con los shoshones y a conseguir caballos para cruzar las montañas.</p>
      <p>Llegaron al océano Pacífico en ${M.LC.pacific} y volvieron a San Luis el ${M.LC.back}. Trajeron mapas y notas sobre la tierra, las plantas, los animales y las naciones que conocieron.</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "La ruta de Lewis y Clark",
  },
  {
    kicker: "8.3 · 5.º grado", title: "Caminos al oeste y la fiebre del oro", sub: "carretas cubiertas y los forty-niners",
    body: `
      <p class="lede">En la década de 1840, miles de familias cargaron <b>carretas cubiertas</b> y se fueron al oeste por el <b>Camino de Oregón</b> (Oregon Trail).</p>
      <p>El camino medía unas ${fmt(M.TRAIL.miles)} millas, desde Independence, Missouri, hasta Oregón. El viaje duraba ${M.TRAIL.months} meses. La gente iba por tierras ricas para cultivar.</p>
      <p>El ${M.TRAIL.gold}, se encontró oro en el molino de Sutter, en California. En ${M.TRAIL.rush}, tanta gente corrió hacia allá que los llamaron <b>forty-niners</b> (buscadores de oro). California creció rápido y se volvió estado en 1850.</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "El Camino de Oregón y el oro en California",
  },
  {
    kicker: "8.4 · 5.º grado", title: "Naciones nativas obligadas a ir al oeste", sub: "el Sendero de las Lágrimas",
    body: `
      <p class="lede">Como los colonos querían más tierra, el gobierno sacó a las naciones nativas de las suyas.</p>
      <p>La <b>Ley de Remoción de Indígenas</b> (Indian Removal Act) de ${M.REMOVAL.act}, firmada por el presidente Andrew Jackson, llevó a la expulsión forzada de las naciones ${M.REMOVAL.nations.slice(0, -1).join(', ')} y ${M.REMOVAL.nations.at(-1)} del sureste al Territorio Indígena, hoy Oklahoma.</p>
      <p>En ${M.REMOVAL.march}, los soldados obligaron a los cherokees a caminar al oeste en pleno invierno. Murieron unos ${fmt(M.REMOVAL.died)} cherokees. Este viaje se llama el <b>Sendero de las Lágrimas</b> (Trail of Tears).</p>
      <p>La Nación Cherokee reconstruyó su gobierno en Oklahoma, donde hoy está su capital.</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "El Sendero de las Lágrimas, 1838–39",
  },
  {
    kicker: "8.5 · 5.º grado", title: "Ferrocarriles e inmigrantes", sub: "unir al país",
    body: `
      <p class="lede">En ${M.RAIL.act}, el Congreso pagó a dos compañías para construir un ferrocarril a través del país. La Central Pacific construyó hacia el este desde Sacramento; la Union Pacific construyó hacia el oeste desde Omaha.</p>
      <p>Miles de trabajadores chinos construyeron gran parte de la Central Pacific, a través de la empinada Sierra Nevada. Muchos trabajadores irlandeses construyeron la Union Pacific. Las dos líneas se unieron en ${M.RAIL.place}, el ${M.RAIL.met}. Un viaje por el país que antes tomaba meses ahora tomaba como una semana.</p>
      <p>Millones de <b>inmigrantes</b> llegaron a Estados Unidos en busca de trabajo y libertad. De ${M.ELLIS.open} a ${M.ELLIS.close}, más de ${M.ELLIS.millions} millones de ellos pisaron tierra por primera vez en <b>Ellis Island</b>, en el puerto de Nueva York.</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "El ferrocarril transcontinental y Ellis Island",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "América del Norte, mientras Estados Unidos crecía hacia el oeste.", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "La tierra que tenía Estados Unidos; el pedazo más nuevo se levanta en rojo.", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "antes de 1783"]]; } },
  purchase: { text: "La Compra de Luisiana: del Mississippi a las Montañas Rocosas.", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} millones`], ['size', `unas ${fmt(M.LOUISIANA.mi2)} millas cuadradas`]] },
  routemap: { text: "Estados Unidos hoy, con una ruta de los años 1800.", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "El Cuerpo de Descubrimiento: por el Missouri, sobre las Rocosas y por el Columbia hasta el Pacífico.", facts: () => [['left', M.LC.left], ["llegaron al Pacífico", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "El Camino de Oregón, recorrido a pie junto a las carretas cubiertas.", facts: () => [['length', `unas ${fmt(M.TRAIL.miles)} millas`], ['time', `${M.TRAIL.months} months`], ["se encontró oro", M.TRAIL.gold]] },
  tears: { text: "El Sendero de las Lágrimas: los cherokees obligados a dejar su tierra e ir al Territorio Indígena.", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "Dos ferrocarriles construidos uno hacia el otro hasta unirse.", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["Ellis Island", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
