// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Leer cuentos", sub: "quién, dónde, qué pasa y por qué importa",
    body: `
      <p class="lede">Un cuento tiene personas o animales. Les pasan cosas.</p>
      ${story}
      <p>En este capítulo leemos este cuento de cinco maneras.</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "Un mapa del cuento",
  },
  {
    kicker: "4.1 · Kínder", title: "Quién y dónde", sub: "personajes y escenario",
    body: `
      <p class="lede">Los <b>personajes</b> son aquellos de quienes trata el cuento.</p>
      <p>En ${M.TITLE}, los personajes son ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}.</p>
      <p>El <b>escenario</b> es dónde y cuándo ocurre el cuento. Aquí es ${M.SETTING.where}, en ${M.SETTING.when}.</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "El cuento, representado",
  },
  {
    kicker: "4.2 · Kínder y 1.er grado", title: "Inicio, desarrollo y final", sub: "volver a contar el cuento",
    body: `
      <p class="lede">Para <b>volver a contar</b> un cuento, di lo que pasa en orden.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>Usa los sucesos grandes. Deja fuera los pequeños.</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "Tres tarjetas del cuento",
  },
  {
    kicker: "4.3 · 1.er y 2.º grado", title: "Cómo se sienten los personajes", sub: "los sentimientos cambian cuando pasan cosas",
    body: `
      <p class="lede">Los personajes tienen sentimientos, igual que tú.</p>
      <p>Pip está contenta cuando su papalote vuela. Está triste cuando se atora. El cuento dice: “She felt sad.”</p>
      <p>Cuando Bo ayuda, las cosas mejoran. Al final, Pip está contenta otra vez.</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Los sentimientos de Pip",
  },
  {
    kicker: "4.4 · 2.º grado", title: "Problema y solución", sub: "la montaña del cuento",
    body: `
      <p class="lede">Muchos cuentos tienen un <b>problema</b>. El cuento sube hasta él.</p>
      <p><b>Problema:</b> ${M.PROBLEM}</p>
      <p><b>Solución:</b> ${M.SOLUTION}</p>
      <p>El inicio empieza el cuento. El final lo cierra.</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "La montaña del cuento",
  },
  {
    kicker: "4.5 · 2.º grado", title: "La enseñanza", sub: "lo que enseña el cuento",
    body: `
      <p class="lede">Muchos cuentos dejan una <b>enseñanza</b>.</p>
      <p>Mira lo que hacen los personajes. Pip necesita ayuda. Bo la ayuda. Pip da las gracias.</p>
      <p>Entonces la enseñanza es: <b>${M.LESSON}</b></p>
      <p>Una <b>fábula</b> es un cuento corto que deja una enseñanza. Sus personajes suelen ser animales que hablan.</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "Los sucesos y la enseñanza",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "Todo cuento tiene un inicio, un desarrollo y un final.", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip, el personaje principal.", facts: () => [['character', "Pip la ratona"]] },
  setting1: { text: "Dónde y cuándo ocurre el cuento.", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip es el personaje principal.", facts: () => [['who', "una ratona"]] },
  bo1: { text: "Bo es amigo de Pip.", facts: () => [['who', "un pájaro"]] },
  kite1: { text: "El papalote es de lo que trata el cuento.", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "Las partes, en orden.", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "La parte que estamos volviendo a contar.", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "Arriba es contento. Abajo es triste.", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "Cómo se siente Pip de principio a fin.", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Cómo se siente Pip ahora.", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "El problema está arriba.", facts: () => [['top', "el problema"]] },
  stops4: { text: "Las cuatro paradas de la montaña.", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip, recorriendo el cuento.", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "Lo que pasa en el cuento.", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "Lo que enseña el cuento.", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "Los sucesos muestran la enseñanza.", facts: () => [['events', `${M.EVENTS5.length}`]] },
};
