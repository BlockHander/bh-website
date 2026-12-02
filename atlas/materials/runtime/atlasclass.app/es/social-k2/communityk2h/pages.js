// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Mi comunidad", sub: "lugares, ayudantes y cómo moverse",
    body: `
      <p class="lede">Una <b>comunidad</b> es un lugar donde la gente vive, trabaja y juega junta.</p>
      <p>Son las casas, la escuela y las tiendas. Sobre todo, son las <b>personas</b>.</p>
      <p>Los vecinos se ayudan unos a otros.</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "Nuestra calle",
  },
  {
    kicker: '4.1', title: "Lugares de una comunidad", sub: "donde la gente vive, aprende, trabaja y juega",
    body: `
      <p class="lede">Cada lugar de una comunidad tiene un trabajo.</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li>Un <b>${k}</b> es ${what}.</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "Lugares del pueblo",
  },
  {
    kicker: '4.2', title: "Ayudantes de la comunidad", sub: "personas cuyo trabajo nos ayuda a todos",
    body: `
      <p class="lede">Muchas personas trabajan para ayudar a toda la comunidad.</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li>Un <b>${who}</b> ${what}.</li>`).join('')}</ul>
      <p>Tú también puedes ayudar: sé amable y sigue las reglas.</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "Sale el camión de bomberos",
  },
  {
    kicker: '4.3', title: "Ciudad, zona residencial y campo", sub: "tres tipos de comunidades",
    body: `
      <p class="lede">Las comunidades no son todas iguales.</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>Las granjas de las zonas rurales producen gran parte de la comida que come la gente de las ciudades.</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "De la ciudad al campo",
  },
  {
    kicker: '4.4', title: "Cómo moverse", sub: "las personas y las cosas van de un lugar a otro",
    body: `
      <p class="lede">La gente necesita ir de un lugar a otro.</p>
      <p>Camina, anda en bicicleta, maneja un coche o toma un autobús o un tren.</p>
      <p>Un autobús lleva a muchas personas a la vez. Se detiene en las paradas. Aquí suben ${M.WAITING4.join(', then ')} personas: ${M.RIDERS4} pasajeros en total.</p>
      <p>Los camiones, los trenes, los barcos y los aviones también llevan <b>mercancías</b>, como comida y juguetes.</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "La ruta del autobús",
  },
  {
    kicker: '4.5', title: "Hacerla mejor", sub: "trabajar juntos por nuestra comunidad",
    body: `
      <p class="lede">Las personas pueden hacer de su comunidad un lugar mejor.</p>
      <p>Aquí, los vecinos limpian el parque. Recogen ${M.TRASH5} pedazos de basura. Luego plantan ${M.TREES5} árboles nuevos.</p>
      <p>Cuando trabajamos juntos, se hace un trabajo grande.</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "La limpieza de un parque",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "Casas, una escuela y una tienda en una calle.", facts: () => [['places', '5']] },
  people0: { text: "Las personas que viven y trabajan aquí.", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "Cada lugar tiene un trabajo.", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "El lugar que se nombra ahora.", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "El camión de bomberos espera aquí.", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "Alguien de aquí necesita ayuda.", facts: () => [['called', "la estación de bomberos"]] },
  truck2: { text: "Los bomberos van a ayudar.", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "Los bomberos cuidan a la gente.", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "Más ayudantes de la comunidad.", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `Ciudad: ${M.KINDS3[0][1]}.`, facts: () => [['kind', 'city']] },
  suburb3: { text: `Zona residencial: ${M.KINDS3[1][1]}.`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `Zona rural: ${M.KINDS3[2][1]}.`, facts: () => [['kind', 'rural']] },
  car3: { text: "El coche va de la ciudad al campo.", facts: s => [["ahora en", M.kind3(s.c)]] },
  route4: { text: "El autobús da la misma vuelta una y otra vez.", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "La gente espera en las paradas.", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "Un autobús lleva a muchas personas.", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "Un parque es para todos.", facts: () => [["compartido por", "la comunidad"]] },
  bin5: { text: "La basura va en el bote.", facts: s => [["recogidos", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "Basura en el pasto.", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "Vecinos que trabajan juntos.", facts: () => [['neighbors', '3']] },
  trees5: { text: "Árboles nuevos para el parque.", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs
