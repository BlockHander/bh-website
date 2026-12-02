// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Trama, conflicto y personaje", sub: "cómo se construye un cuento y qué lo impulsa",
    body: `
      <p class="lede">Un cuento es una cadena de sucesos. Algo presiona a un personaje, la presión aumenta y algo tiene que ceder.</p>
      <p>Este capítulo sigue un cuento breve, “The Kite” (“El papalote”). Nadia, de doce años, construye un papalote con los planos de su abuelo, que ya murió, y lo hace volar en la feria del pueblo. La figura coloca cada suceso de su historia sobre papel cuadriculado, tan alto como la tensión que lleva.</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "El arco de la trama de “The Kite”",
  },
  {
    kicker: "1.1 · 6.º grado", title: "El arco de la trama", sub: "exposición, nudo, clímax, desenlace, resolución",
    body: `
      <p class="lede">La mayoría de los cuentos pasan por cinco etapas. Juntas forman el <b>arco de la trama</b>.</p>
      <p>La <b>exposición</b> presenta a los personajes y el ambiente: ${ev[0].what}. En el <b>nudo</b> (acción ascendente), las complicaciones aumentan la tensión: ${ev[1].what}, luego ${ev[2].what}, luego ${ev[3].what}.</p>
      <p>El <b>clímax</b> es el punto de giro, el momento de mayor tensión, cuando se decide el conflicto principal: ${ev[M.CLIMAX].what}. En la <b>acción descendente</b>, el cuento trata lo que causó el clímax: ${ev[5].what}. La <b>resolución</b> cierra la historia: ${ev[6].what}.</p>
      <p>Las alturas de la figura son una lectura, no una medición. Los lectores pueden no estar de acuerdo en qué tan tenso es un momento, pero el clímax es donde se define el resultado.</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Cinco etapas, siete sucesos",
  },
  {
    kicker: "1.2 · 6.º grado", title: "Conflicto", sub: "la lucha que impulsa la trama",
    body: `
      <p class="lede">Un <b>conflicto</b> es una lucha entre fuerzas opuestas. Sin uno, no pasa nada.</p>
      <p>Un conflicto <b>externo</b> enfrenta a un personaje con algo de afuera: otra persona (<b>personaje contra personaje</b>), una fuerza de la naturaleza (<b>personaje contra naturaleza</b>), o una ley, costumbre o grupo (<b>personaje contra sociedad</b>). Un conflicto <b>interno</b> es una lucha en la mente del propio personaje (<b>personaje contra sí mismo</b>).</p>
      <p>Nadia enfrenta los cuatro. ${M.CONFLICTS.map(c => `En ${c.kind}, ${c.what}.`).join(' ')} La mayoría de los cuentos tienen un conflicto principal, el que se resuelve en el clímax. En “The Kite”, es Nadia contra el viento y contra su propia duda.</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "Cuatro tipos de conflicto",
  },
  {
    kicker: "1.3 · 7.º grado", title: "Cómo interactúan los elementos del cuento", sub: "el ambiente, el personaje y la trama se moldean entre sí",
    body: `
      <p class="lede">Las partes de un cuento no están separadas. El ambiente puede causar sucesos, los sucesos pueden cambiar a los personajes, y las decisiones de los personajes dirigen la trama.</p>
      <p>En “The Kite”, el ambiente es ${M.ELEMENTS.setting}. ${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>Para explicar una interacción, nombra los dos elementos y el cambio: no solo “el cuento ocurre en una colina”, sino “el viento de la colina <i>causa</i> la caída que pone a prueba a Nadia”. Palabras como <i>causa</i>, <i>obliga</i>, <i>lleva a</i> y <i>cambia</i> muestran el vínculo.</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "Ambiente, personaje, trama",
  },
  {
    kicker: "1.4 · 6.º grado", title: "Cómo cambian los personajes", sub: "personajes dinámicos y estáticos, y sus motivos",
    body: `
      <p class="lede">Un personaje <b>dinámico</b> cambia de una manera importante durante el cuento. Un personaje <b>estático</b> sigue igual.</p>
      <p>Al principio, Nadia duda de sí misma y del papalote anticuado. Al final confía en su propio criterio. El cambio llega en el clímax, cuando actúa según el consejo de su abuelo. Es dinámica.</p>
      <p>La Sra. Ortiz, la estricta juez de la feria, es tan estricta al final como al principio. Es estática. Un personaje estático no es más débil: su criterio fijo es lo que hace que el triunfo de Nadia signifique algo.</p>
      <p>Para seguir un cambio, compara lo que un personaje dice, hace y piensa al principio con lo mismo al final, y busca el suceso que causó la diferencia. Pregunta también qué quiere el personaje. El <b>motivo</b> de Nadia es honrar a su abuelo, por eso se arriesga a seguir su consejo.</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "Confianza y severidad, de principio a fin",
  },
  {
    kicker: "1.5 · 8.º grado", title: "Diálogo y sucesos", sub: "líneas que mueven el cuento, revelan a un personaje u obligan a elegir",
    body: `
      <p class="lede">Un buen diálogo hace un trabajo. Una línea puede <b>impulsar la acción</b>, <b>revelar a un personaje</b> o <b>provocar una decisión</b>.</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `Una línea ${r.role}: ${r.why}.`).join(' ')}</p>
      <p>Cuando expliques qué hace una línea de diálogo, cítala y luego di qué cambia por ella: lo que está en juego, lo que sabemos de un personaje o lo que el personaje hace después.</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "Tres funciones de una línea de diálogo",
  },
];

export const PLATES = {
  board: { text: "Papel cuadriculado para el cuento: dónde cae cada suceso y qué tan tenso es (una lectura).", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "Los sucesos de “The Kite”, cada uno tan alto como su tensión.", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "El clímax: el punto de giro, donde se decide el conflicto principal.", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "Hasta dónde ha llegado el lector en el cuento.", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "el comienzo" : ev[k].part]]; } },
  nadia: { text: "Nadia, la protagonista: todos los conflictos la presionan.", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "Theo, su rival: un conflicto con otra persona.", facts: () => [['type', 'external']] },
  cs: { text: "Su duda: un conflicto en su propia mente.", facts: () => [['type', 'internal']] },
  cn: { text: "El viento: un conflicto con la naturaleza.", facts: () => [['type', 'external']] },
  cy: { text: "La regla de la feria y la multitud detrás de ella: un conflicto con la sociedad.", facts: () => [['type', 'external']] },
  elements: { text: "Ambiente y trama, dos de los elementos del cuento.", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "El personaje, moldeado por el ambiente y la trama, y que a su vez moldea la trama.", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "Un elemento que cambia a otro.", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "El cuento de principio a fin, una parada por cada suceso.", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "La confianza de Nadia (una lectura): baja hasta el clímax, alta después.", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["inicio → final", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "La severidad de la Sra. Ortiz: la misma en cada parada.", facts: () => [["inicio → final", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "La caída en “The Kite”, contada casi toda en diálogo.", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "Tres funciones que puede cumplir una línea de diálogo.", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["esta línea", r.role]]; } },
};
