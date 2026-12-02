// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "La superficie cambiante de la Tierra", sub: "capas, intemperismo, erosión y peligros naturales",
    body: `
      <p class="lede">La superficie de la Tierra siempre está cambiando. La mayoría de los cambios son muy lentos, como un río que desgasta la roca. Algunos son rápidos, como un terremoto.</p>
      <p>En la figura, capas de roca se depositan una sobre otra a lo largo de muchísimo tiempo. Las capas guardan un registro de cómo era la tierra.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "Capas de roca que se acumulan",
  },
  {
    kicker: "7.1 · 4.º grado", title: "Capas de roca y fósiles", sub: "leer la historia en un acantilado",
    body: `
      <p class="lede">La arena y el lodo se asientan en capas planas y poco a poco se endurecen y forman roca. Las capas nuevas se forman encima de las viejas, así que la <b>capa más antigua está abajo</b>.</p>
      ${rows(['layer', 'rock', "se formó en"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">Las capas de la figura son inventadas, para mostrar la idea.</p>
      <p>Un <b>fósil</b> es lo que queda de un ser vivo en la roca. Una concha marina en una capa significa que ese lugar estaba bajo el agua cuando se formó la capa, aunque hoy sea tierra seca o una montaña.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "Un fósil de concha en la caliza",
  },
  {
    kicker: "7.2 · 4.º grado", title: "Meteorización", sub: "romper la roca en pedazos más pequeños",
    body: `
      <p class="lede">El <b>intemperismo</b> rompe la roca en pedazos más pequeños. El agua, el hielo, el viento y las plantas lo producen.</p>
      <p>En la figura, el agua llena una grieta de una roca. Cuando se congela, crece cerca de ${M.SWELL}%. El hielo empuja y ensancha la grieta. Se derrite, la llena otra vez y se vuelve a congelar. Poco a poco, la roca se parte.</p>
      <ul class="rules">
        <li><b>Plantas:</b> las raíces crecen en las grietas y las abren.</li>
        <li><b>Viento:</b> la arena que sopla raspa y desgasta la roca.</li>
        <li><b>Agua:</b> el agua que corre hace chocar las piedras y las redondea.</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "Hielo que parte una roca",
  },
  {
    kicker: "7.3 · 4.º grado", title: "Erosión y depositación", sub: "mover los pedazos y dejarlos caer",
    body: `
      <p class="lede">La <b>erosión</b> se lleva la roca rota. El agua que corre, el viento y el hielo hacen la mayor parte.</p>
      <p>En la figura, un río se lleva arena y piedras y hace su cauce cada vez más profundo. Donde llega al mar, el agua se frena y deja caer su arena. Dejarla caer se llama <b>depositación</b>. Con el tiempo forma tierra nueva llamada <b>delta</b>.</p>
      <p>La erosión suele ser lenta. El río Colorado cortó el Gran Cañón en los últimos ${M.CANYON.myLo} a ${M.CANYON.myHi} millones de años, más o menos. Hoy el cañón mide unas ${M.CANYON.miles} millas de río de largo y unas ${M.CANYON.deepMi} milla (${M.CANYON.deepKm} km) de profundidad.</p>
      <p class="small">Cifras del Gran Cañón del Servicio de Parques Nacionales.</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "Un río que corta un cañón",
  },
  {
    kicker: "7.4 · 4.º grado", title: "Patrones en un mapa", sub: "dónde están las montañas, los volcanes y los terremotos",
    body: `
      <p class="lede">Los mapas muestran dónde están los rasgos de la Tierra. Cuando los pones en un mismo mapa, aparecen patrones.</p>
      <p>La capa exterior de la Tierra está rota en piezas enormes llamadas <b>placas</b>. Donde las placas se encuentran, el suelo tiembla con los terremotos, se forman volcanes y se levantan montañas.</p>
      <p>Muchos bordes de placas rodean el océano Pacífico. Hay tantos volcanes y terremotos allí que se le llama el <b>Cinturón de Fuego</b>. Cerca del ${M.RING_PCT}% de los terremotos más grandes del mundo ocurren a lo largo de él.</p>
      <p class="small">Porcentaje de terremotos del Servicio Geológico de EE. UU.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "El Cinturón de Fuego",
  },
  {
    kicker: "7.5 · 4.º grado", title: "Mantenerse a salvo de los peligros naturales", sub: "diseños que reducen el daño",
    body: `
      <p class="lede">No podemos detener los terremotos, las inundaciones ni las erupciones. Pero podemos diseñar maneras de reducir el daño que causan.</p>
      ${rows(['hazard', "una solución"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>Una clase construyó torres y las sacudió en una mesa ${M.TEST_SHAKES} veces (resultados inventados):</p>
      ${rows(['design', "sacudidas que resistió", "costo (bloques)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>Duró más: ${M.BEST}. Los ingenieros comparan diseños como este y luego eligen el que funciona mejor para su costo.</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "Dos torres sobre una mesa que tiembla",
  },
];

export const PLATES = {
  layers1: { text: "Capas de roca, depositadas una sobre otra. La de abajo es la más antigua.", facts: s => [["capas hasta ahora", String(M.layersDown(s.c))]] },
  fossil1: { text: `Un fósil de concha en la ${M.LAYERS[M.FOSSIL][0]}. Este lugar fue alguna vez un mar poco profundo.`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "El mar que cubrió este lugar mientras se formaban la lutita y la caliza.", facts: () => [] },
  ground2: { text: "El suelo bajo la roca.", facts: () => [] },
  rock2: { text: "Una roca grande con una grieta. Cada congelamiento la parte un poco más.", facts: () => [] },
  ice2: { text: `Agua en la grieta. Congelada, ocupa cerca de ${M.SWELL}% más espacio y separa la roca.`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} mL de agua`, `unos ${M.ICE_AFTER} mL de hielo`]] },
  plateau3: { text: "La tierra: capas de roca que el río va cortando.", facts: () => [] },
  river3: { text: "El río: agua que corre y se lleva arena y piedras.", facts: () => [] },
  sea3: { text: "El mar. Aquí el río se frena y deja caer su carga.", facts: () => [] },
  sand3: { text: "Arena y lodo: se los lleva el río (erosión) y los deja en el mar (depositación) para formar un delta.", facts: () => [["Profundidad del Gran Cañón", `cerca de ${M.CANYON.deepKm} km`], ["tiempo que tardó en cortarse", `unos ${M.CANYON.myLo}–${M.CANYON.myHi} millones de años`]] },
  pacific4: { text: "El océano Pacífico, el más grande, con bordes de placas alrededor de gran parte de él.", facts: () => [] },
  land4: { text: "Las tierras alrededor del Pacífico: Asia y Australia al oeste, América al este.", facts: () => [] },
  volcanoes4: { text: "Volcanes en anillo alrededor del Pacífico: el Cinturón de Fuego.", facts: () => [] },
  quakes4: { text: "Terremotos, también en el anillo, donde las placas se empujan y se deslizan una junto a otra.", facts: () => [["los terremotos más grandes aquí", `cerca de ${M.RING_PCT}%`]] },
  table5: { text: "Una mesa que tiembla como el suelo en un terremoto.", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "Una torre sencilla. Se mueve mucho.", facts: () => [['lasted', `${M.DESIGNS[0][1]} de ${M.TEST_SHAKES} sacudidas`]] },
  braced5: { text: "Una torre con travesaños rojos. Dan rigidez a cada piso, así que se mueve menos.", facts: () => [['lasted', `${M.DESIGNS[1][1]} de ${M.TEST_SHAKES} sacudidas`]] },
};
