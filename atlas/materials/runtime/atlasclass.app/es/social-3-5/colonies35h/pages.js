// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "La exploración y las trece colonias", sub: "navegar hacia el oeste y poblar la costa",
    body: `
      <p class="lede">En ${M.FIRST}, colonos ingleses construyeron un fuerte en Jamestown, Virginia. Para ${M.LAST}, Inglaterra tenía ${M.COLONIES.length} colonias a lo largo de la costa del Atlántico.</p>
      <p>Una <b>colonia</b> es un asentamiento gobernado por un país lejano. Estas colonias eran gobernadas por Inglaterra (que después se llamó Gran Bretaña).</p>
      <p>La figura las funda una por una, en orden. Las colonias se dibujan con las líneas de los estados de hoy, que llegaron después.</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "Las trece colonias, fundadas una por una",
  },
  {
    kicker: "4.1 · 5.º grado", title: "Por qué exploraron los europeos", sub: "un camino más rápido a Asia",
    body: `
      <p class="lede">En los años 1400, los europeos querían especias, seda y oro de Asia. El viaje por tierra era largo, lento y caro.</p>
      <p>Los marineros esperaban llegar a Asia por mar. Barcos y herramientas nuevos, como la brújula, los ayudaron a navegar más lejos de la costa.</p>
      <p><b>Cristóbal Colón</b> creía que podía llegar a Asia navegando hacia el oeste. España pagó su viaje. Sus tres barcos, ${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}, salieron de España el ${M.SAIL.left}. Se detuvieron en las islas Canarias y luego cruzaron el Atlántico.</p>
      <p>El ${M.SAIL.landfall} llegaron a una isla de las Bahamas. Colón pensó que estaba cerca de Asia. Había llegado a América, tierras que los europeos no conocían, pero donde ya vivían millones de personas.</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "El primer viaje de Colón, 1492",
  },
  {
    kicker: "4.2 · 5.º grado", title: "España, Francia e Inglaterra", sub: "tres imperios en América del Norte",
    body: `
      <p class="lede">Después de Colón, los países europeos compitieron por reclamar tierras en América.</p>
      ${rows(['country', "primer pueblo duradero", "lo que quería"], [
        ['Spain', `${S("San Agustín")[0]}, ${S("San Agustín")[2]}`, "oro y plata, y difundir su religión"],
        ['England', `${S("Jamestown")[0]}, ${S("Jamestown")[2]}`, "tierra para cultivar y riquezas para vender"],
        ['France', `${S("Quebec")[0]}, ${S("Quebec")[2]}`, "pieles, comerciadas con las naciones indígenas"],
      ])}
      <p>San Agustín, en Florida, es la ciudad más antigua fundada por europeos en lo que hoy es Estados Unidos. Los holandeses también construyeron una colonia, Nueva Holanda, que Inglaterra tomó en 1664 y renombró Nueva York.</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "España, Inglaterra y Francia se establecen",
  },
  {
    kicker: "4.3 · 5.º grado", title: "Jamestown y Plymouth", sub: "las primeras colonias inglesas",
    body: `
      <p class="lede">En mayo de ${M.JAMESTOWN.year}, unos ${M.JAMESTOWN.colonists} colonos ingleses construyeron un fuerte a orillas del río James, en Virginia. Lo llamaron <b>Jamestown</b>.</p>
      <p>Los primeros años fueron duros. Muchos colonos murieron de hambre y enfermedades. El pueblo powhatan, que vivía allí, intercambiaba alimentos con ellos y a veces peleaba contra ellos.</p>
      <p>Luego los colonos empezaron a cultivar <b>tabaco</b> para venderlo en Inglaterra, y la colonia creció. En ${M.JAMESTOWN.assembly}, los colonos de Virginia eligieron su propia asamblea para hacer leyes. Ese mismo año llegaron a Virginia los primeros africanos esclavizados.</p>
      <p>En ${M.PLYMOUTH.year}, los <b>Peregrinos</b> navegaron en el <b>Mayflower</b>, con ${M.PLYMOUTH.passengers} pasajeros, y fundaron Plymouth, en Massachusetts. Antes de desembarcar, los hombres firmaron el <b>Pacto del Mayflower</b>, en el que acordaron hacer leyes justas entre todos. El pueblo wampanoag los ayudó a aprender a cultivar la tierra.</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "Jamestown: el fuerte, el barco y el tabaco",
  },
  {
    kicker: "4.4 · 5.º grado", title: "Tres regiones coloniales", sub: "cómo la tierra le dio forma a cada una",
    body: `
      <p class="lede">Las colonias se convirtieron en tres regiones. La tierra y el clima de cada región le dieron forma a la manera de vivir de la gente.</p>
      ${rows(['region', "tierra y clima", "cómo se ganaba la vida la gente"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>En Nueva Inglaterra, los pueblos tenían <b>asambleas municipales</b> donde los hombres votaban sobre asuntos locales. Filadelfia, en las Colonias del Centro, se convirtió en la ciudad más grande.</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "Nueva Inglaterra, Colonias del Centro y Colonias del Sur",
  },
  {
    kicker: "4.5 · 5.º grado", title: "La esclavitud en las colonias", sub: "personas sometidas a esclavitud",
    body: `
      <p class="lede">La <b>esclavitud</b> significa que unas personas son propiedad de otras y se les obliga a trabajar sin paga.</p>
      <p>A los africanos los capturaban, los encadenaban en barcos y los llevaban a través del Atlántico. Muchos murieron en el camino. Los que vivieron eran vendidos a los colonos. Sus hijos también eran esclavizados.</p>
      <p>La esclavitud era legal en las trece colonias. La mayoría de las personas esclavizadas trabajaba en las plantaciones del Sur.</p>
      ${rows(['year', "personas en las colonias", "Personas negras"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>Para ${M.POP[2][0]}, cerca de 1 de cada ${Math.round(1 / M.SHARE_1750)} personas en las colonias era negra, y la mayoría estaba esclavizada. Las personas esclavizadas se resistieron de muchas maneras: trabajaban despacio, escapaban, conservaban su propia música y creencias, y a veces se rebelaban.</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "Personas en las colonias, 1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "La costa del Atlántico de América del Norte, dibujada con las líneas de los estados de hoy.", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "Las trece colonias inglesas, cada una iluminada cuando fue fundada.", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "Las tres regiones de las colonias.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "El océano Atlántico, entre Europa y África y América.", facts: () => [["cruzado por Colón", '1492']] },
  voyage: { text: "La ruta de Colón en 1492: España, las islas Canarias y luego hacia el oeste a través del Atlántico.", facts: s => [["salió de España", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "América del Norte, cuando tres imperios europeos empezaban a reclamarla.", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "Nueva España: México, y Florida al norte.", facts: () => [["primer pueblo", "San Agustín, 1565"]] },
  france: { text: "Nueva Francia: a lo largo del río San Lorenzo.", facts: () => [["primer pueblo", "Quebec, 1608"]] },
  england: { text: "La Virginia inglesa, y después las otras colonias a lo largo de la costa.", facts: () => [["primer pueblo", "Jamestown, 1607"]] },
  fort: { text: "James Fort: un triángulo de altos postes de madera junto al río James.", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "Los colonos llegaron en tres barcos pequeños.", facts: () => [['arrived', "Mayo de 1607"]] },
  tobacco: { text: "El tabaco, vendido en Inglaterra, enriqueció a Virginia y aumentó su necesidad de trabajadores.", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "El pueblo powhatan había vivido aquí mucho antes de que llegaran los ingleses.", facts: () => [['homes', "casas cubiertas de corteza"]] },
  chart: { text: "Cuántas personas vivían en las colonias.", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "Todas las personas que vivían en las trece colonias (sin contar las naciones indígenas).", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "Personas negras en las colonias. La mayoría estaban esclavizadas.", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
