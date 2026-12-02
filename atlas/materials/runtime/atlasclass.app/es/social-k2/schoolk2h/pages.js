// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Yo y mi escuela", sub: "grupos, reglas y turnos",
    body: `
      <p class="lede">Tú eres una persona. También eres parte de un grupo.</p>
      <p>Este grupo tiene ${M.KIDS0} niños y una maestra. El niño rojo soy <b>yo</b>.</p>
      <p>Cuando quiero hablar, levanto la mano.</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Mi salón de clases",
  },
  {
    kicker: '1.1', title: "Pertenezco a grupos", sub: "de mí a mi comunidad",
    body: `
      <p class="lede">Un <b>grupo</b> es un conjunto de personas que están juntas.</p>
      <p>Estoy en muchos grupos. Cada uno es más grande que el anterior.</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>Todos en un grupo lo ayudan, no solo quien lo dirige.</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "Yo y los grupos que me rodean",
  },
  {
    kicker: '1.2', title: "Por qué hay reglas", sub: "las reglas nos cuidan y son justas",
    body: `
      <p class="lede">Una <b>regla</b> nos dice qué hacer.</p>
      <p>Las reglas nos mantienen <b>seguros</b>. Las reglas ayudan a que las cosas sean <b>justas</b>.</p>
      <p>Aquí la regla es: caminar en fila, uno por uno. Así nadie se empuja en la puerta.</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "Uno por uno",
  },
  {
    kicker: '1.3', title: "Reglas en muchos lugares", sub: "en la escuela, en casa, en la calle",
    body: `
      <p class="lede">Hay reglas en muchos lugares, no solo en la escuela.</p>
      <ul class="rules">
        <li><b>En casa:</b> guarda tus juguetes.</li>
        <li><b>En el parque:</b> espera tu turno en el resbaladero.</li>
        <li><b>En la calle:</b> los coches se detienen en una señal de alto. Las personas cruzan por el cruce peatonal.</li>
      </ul>
      <p>Las reglas de todo un pueblo o país se llaman <b>leyes</b>.</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "Alto, luego cruza",
  },
  {
    kicker: '1.4', title: "Personas que mandan", sub: "los líderes nos ayudan a seguir las reglas",
    body: `
      <p class="lede">Algunas personas están <b>a cargo</b>. Tienen un trabajo que hacer.</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li>El/la <b>${who}</b> está a cargo de ${where}. ${who} ${job}.</li>`).join('')}</ul>
      <p>Las escuchamos. Nos ayudan a estar seguros.</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "Quién está a cargo, y dónde",
  },
  {
    kicker: '1.5', title: "Turnos para hablar", sub: "escuchar y luego compartir",
    body: `
      <p class="lede">En un grupo, nos turnamos para <b>hablar</b>.</p>
      <p>Un niño tiene el bastón de la palabra y habla. Todos los demás escuchan. Luego el bastón pasa al siguiente niño.</p>
      <p>Los amigos pueden pensar cosas distintas. Está bien. Escuchamos y somos amables.</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "Alrededor del círculo",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "Un salón de clases es un lugar para aprender juntos.", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "Todos los del grupo.", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "Un niño: yo. Levanto la mano para hablar.", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "La maestra ayuda al grupo a aprender.", facts: () => [["a cargo de", "el grupo"]] },
  me1: { text: "El grupo más pequeño soy solo yo.", facts: () => [['people', '1']] },
  family1: { text: "Mi familia: las personas con quienes vivo.", facts: () => [['group', 'family']] },
  class1: { text: "Mi grupo: mis compañeros y mi maestra.", facts: () => [['group', 'class']] },
  school1: { text: "Mi escuela: todos los grupos juntos.", facts: () => [['group', 'school']] },
  town1: { text: "Mi comunidad: las personas que viven y trabajan cerca de mí.", facts: () => [['group', 'community']] },
  door2: { text: "Solo cabe un niño a la vez.", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "La regla: caminar en fila, uno por uno.", facts: s => [["en fila", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "Un cruce peatonal muestra dónde cruzar.", facts: () => [["cruza por", "el cruce peatonal"]] },
  stop3: { text: "Una señal de alto es una regla para los conductores.", facts: () => [['drivers', 'stop']] },
  car3: { text: "El coche se detiene y espera.", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "Mira a ambos lados. Cruza cuando los coches se detengan.", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["a cargo de", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["a cargo de", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "arriba: alto" : 'down']] },
  circle5: { text: "Uno habla. Los demás escuchan.", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "El bastón de la palabra pasa por el círculo.", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
