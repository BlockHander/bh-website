// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Regiones de Estados Unidos", sub: "tierra, agua, recursos y estados",
    body: `
      <p class="lede">Estados Unidos tiene ${M.STATES} estados. Los geógrafos los agrupan en <b>regiones</b>: áreas cuyos lugares tienen algo en común.</p>
      <p>Una forma común usa ${M.REGIONS.length} regiones: ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} y ${M.REGIONS.at(-1).name}. Los estados de una región están cerca unos de otros y a menudo comparten relieves, clima y formas de ganarse la vida.</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>No todos los libros trazan las líneas de la misma manera. Algunos ponen a Delaware, Maryland o Virginia Occidental en otra región. Alaska y Hawái, que quedan fuera de este mapa, están en el Oeste.</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "Las cinco regiones",
  },
  {
    kicker: '2.1 · Grade 4', title: "Montañas y llanuras", sub: "la forma de la tierra",
    body: `
      <p class="lede">Un <b>accidente geográfico</b> es una forma natural de la tierra, como una montaña, un valle o una llanura.</p>
      <ul class="rules">
        <li>Las <b>Montañas Rocosas</b> cruzan el Oeste. Son altas y escarpadas.</li>
        <li>Los <b>Montes Apalaches</b> cruzan el Este. Son mucho más antiguos, y están desgastados, más bajos y más redondeados.</li>
        <li>Las <b>Grandes Llanuras</b> están entre ellos: tierra ancha y plana, buena para la agricultura y la ganadería.</li>
        <li>Una <b>llanura costera</b> baja y plana corre a lo largo del océano Atlántico y del Golfo de México.</li>
      </ul>
      <p>En la figura, la tierra más alta se ve más elevada.</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "Cadenas montañosas y llanuras",
  },
  {
    kicker: "2.2 · 4.º grado", title: "Ríos, lagos y costas", sub: "dónde está el agua",
    body: `
      <p class="lede">El <b>río Mississippi</b> nace en el lago Itasca, en Minnesota, y fluye hacia el sur hasta el Golfo de México.</p>
      <p>Muchos ríos más pequeños desembocan en él. Barcos y barcazas llevan por él cosechas y mercancías.</p>
      <p>Los cinco <b>Grandes Lagos</b> están entre Estados Unidos y Canadá: Superior, Michigan, Huron, Erie y Ontario. El lago Michigan es el único que está por completo en Estados Unidos.</p>
      <p>El país tiene costas en el océano Pacífico, el océano Atlántico y el Golfo de México. Muchas ciudades grandes crecieron en costas, lagos y ríos, donde los barcos podían llegar.</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "El Mississippi fluye hacia el sur",
  },
  {
    kicker: "2.3 · 4.º grado", title: "Recursos naturales", sub: "lo que nos dan la tierra y el agua",
    body: `
      <p class="lede">Un <b>recurso natural</b> es algo de la naturaleza que la gente usa, como el agua, el suelo, los árboles o el petróleo.</p>
      <ul class="rules">
        <li>Los recursos <b>renovables</b> vuelven a crecer o se reponen: los bosques, los cultivos, los peces, el viento y la luz del sol.</li>
        <li>Los recursos <b>no renovables</b> tardan millones de años en formarse. Una vez usados, se acaban: el petróleo, el carbón y el gas natural.</li>
      </ul>
      <p>Cada región usa lo que tiene. Texas, en el ${R('southwest').name}, extrae más petróleo que cualquier otro estado. Wyoming, en el ${R('west').name}, extrae más carbón. ${M.NAMES[res('Corn')[5]]} cultiva maíz en el suelo rico del ${R('midwest').name}. Washington cultiva más manzanas. Maine es famoso por sus langostas.</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "Los recursos y de dónde vienen",
  },
  {
    kicker: "2.4 · 4.º grado", title: "Estados y capitales", sub: "cómo está organizado cada estado",
    body: `
      <p class="lede">Cada estado tiene una <b>capital</b>: la ciudad donde se reúne su gobierno.</p>
      <p>Todos los estados funcionan casi de la misma manera. Tienen su propia constitución, un <b>gobernador</b> que los dirige, una <b>legislatura</b> que hace sus leyes y sus propios tribunales.</p>
      <p>La capital no siempre es la ciudad más grande:</p>
      ${rows(['state', 'capital', "ciudad más grande"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>En Ohio, la capital y la ciudad más grande son la misma: Columbus.</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "Un estado, su capital y su ciudad más grande",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `Estados Unidos: ${M.STATES} estados.`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "La región nombrada en la figura, iluminada en rojo.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "El relieve de Estados Unidos, con la tierra más alta más elevada.", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "Las Rocosas en el Oeste y los Apalaches en el Este, con las Grandes Llanuras entre ellas.", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "El río Mississippi: desde el lago Itasca, Minnesota, hacia el sur hasta el Golfo de México.", facts: () => [['starts', "Lago Itasca, Minnesota"], ['ends', "Golfo de México"]] },
  resmap: { text: "De dónde vienen algunos recursos naturales.", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "No renovables: el petróleo y el carbón tardaron millones de años en formarse.", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "Renovables: los cultivos, los árboles y los peces vuelven a crecer si se usan con cuidado.", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "Los cincuenta estados, cada uno con una capital.", facts: () => [['states', String(M.STATES)]] },
  state: { text: "Un estado, con un alfiler en su capital.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "La ciudad más grande del estado, por número de habitantes.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["ciudad más grande", r[4]]]; } },
};
