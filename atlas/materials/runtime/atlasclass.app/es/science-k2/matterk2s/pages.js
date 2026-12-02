// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Materiales", sub: "de qué están hechas las cosas",
    body: `
      <p class="lede">Todo está hecho de algo. Aquello de lo que está hecho es su <b>material</b>.</p>
      <p>Aquí hay ${M.MATS.length} materiales: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}.</p>
      <p>Cada uno tiene sus propias <b>propiedades</b>. ¿Es duro o blando? ¿Se dobla? ¿Puedes ver a través de él?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "Cinco materiales",
  },
  {
    kicker: "7.1 · 2.º grado", title: "Clasificar por propiedad", sub: "una prueba a la vez",
    body: `
      <p class="lede">Los científicos clasifican las cosas por sus propiedades.</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} Sí: ${yesOf(t.key).join(', ')}.</li>`).join('')}</ul>
      <p>Cada prueba clasifica los mismos bloques de una manera nueva.</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "Clasificar cinco bloques",
  },
  {
    kicker: "7.2 · 2.º grado", title: "Sólidos y líquidos", sub: "conservan su forma, o toman la forma",
    body: `
      <p class="lede">Un bloque es un <b>sólido</b>. Conserva su propia forma, lo pongas donde lo pongas.</p>
      <p>El agua es un <b>líquido</b>. Toma la forma de lo que la contiene.</p>
      <p>Vierte ${M.WATER_ML} mL de agua de un vaso alto a un tazón ancho. Ahora se ve baja y ancha. Pero es la misma agua, y la misma cantidad.</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "La misma agua, dos formas",
  },
  {
    kicker: "7.3 · 2.º grado", title: "El mejor material para el trabajo", sub: "pruébalo",
    body: `
      <p class="lede">¿Qué material hace la mejor pelota que rebota? Un grupo prueba tres pelotas.</p>
      <p>Sueltan cada una desde ${M.DROP_CM} cm. Miden qué tan alto rebota.</p>
      <table class="data"><tr><th>pelota</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>rebotó (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>El hule rebota más alto. Es el mejor material para una pelota que rebota.</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "Tres pelotas que se sueltan",
  },
  {
    kicker: "7.4 · 2.º grado", title: "Piezas pequeñas, cosas nuevas", sub: "desármalo, vuélvelo a armar",
    body: `
      <p class="lede">Aquí hay ${M.BLOCKS4} bloques en una torre.</p>
      <p>Desarma la torre. Usa los mismos ${M.BLOCKS4} bloques para construir un puente.</p>
      <p>Muchas cosas grandes están hechas de piezas pequeñas. Con las mismas piezas se puede construir algo nuevo.</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "Una torre se vuelve puente",
  },
  {
    kicker: "7.5 · 2.º grado", title: "Calentar y enfriar", sub: "algunos cambios se pueden revertir, otros no",
    body: `
      <p class="lede">El calor puede cambiar un material. El frío también.</p>
      <p>Calienta un cubo de hielo y se derrite en agua. Enfría el agua y se congela otra vez en hielo. Ese cambio puede <b>regresar</b>.</p>
      <p>Cocina un huevo y se pone blanco y firme. Enfríalo y sigue cocido. Ese cambio no puede regresar.</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "Hielo y huevo, calentados y enfriados",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "Cada material tiene sus propias propiedades.", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "Sí a la izquierda. No a la derecha.", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "Los mismos bloques, clasificados de una manera nueva cada vez.", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "Los sólidos conservan su propia forma.", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "Un líquido toma la forma de lo que lo contiene.", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "el tazón" : "el vaso"]] },
  stick3: { text: "Todas las pelotas se sueltan desde la misma altura.", facts: () => [["se soltó desde", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `Una pelota de ${b.name.toLowerCase()}.`, facts: () => [["se soltó desde", `${M.DROP_CM} cm`], ["rebotó", `${b.cm} cm`]] }])),
  blocks4: { text: "Las mismas piezas, otra forma.", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "un puente" : "una torre"]] },
  ice5: { text: "Se derrite con calor. Se congela con frío. Puede regresar.", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["hielo derretido", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "Cocido para siempre. No puede regresar.", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "crudo o cocinándose"]] },
};
