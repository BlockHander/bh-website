// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Escritura informativa y narrativa", sub: "explicar con claridad y contar bien un cuento",
    body: `
      <p class="lede">La escritura informativa explica un tema para que el lector lo entienda. La escritura narrativa cuenta un cuento para que el lector lo viva.</p>
      <p>Ambas dependen del orden. Un ensayo informativo clasifica sus datos en secciones; un cuento pone sus sucesos en una secuencia y decide qué momentos merecen más palabras. La figura empieza clasificando datos sobre ${M.TOPIC.toLowerCase()} en las secciones de un ensayo.</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "Datos en secciones",
  },
  {
    kicker: "7.1 · 6.º grado", title: "Organizar un ensayo informativo", sub: "una introducción, secciones, una conclusión",
    body: `
      <p class="lede">Un ensayo informativo presenta su tema, agrupa la información relacionada en secciones y termina con una conclusión.</p>
      <p>El tema, ${M.TOPIC.toLowerCase()}, se divide en tres secciones: ${M.SECTIONS.join(', ')}. ${M.SECTIONS.map((sct, i) => `En ${sct}: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}.`).join(' ')}</p>
      <p>Cada sección se vuelve un párrafo, con una oración temática que le dice al lector de qué trata. Los títulos pueden ayudar en un informe más largo. La conclusión reúne las secciones: ¿por qué importan estos datos?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "Tres secciones",
  },
  {
    kicker: "7.2 · 7.º grado", title: "Desarrollar el tema", sub: "datos, definiciones, detalles, ejemplos, citas",
    body: `
      <p class="lede">Un tema se desarrolla con apoyo <b>pertinente</b> de distintos tipos.</p>
      <table class="data"><tr><th>tipo</th><th>sobre las tortugas marinas</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>Usa un <b>lenguaje preciso</b>: <i>hatchling</i>, no “baby turtle thing”. Define una palabra que tu lector quizá no conozca. Y mantén un estilo formal: un ensayo informativo explica; no conversa.</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "Cinco tipos de apoyo",
  },
  {
    kicker: "7.3 · 6.º grado", title: "Contar un cuento en orden", sub: "narrador, personajes, secuencia",
    body: `
      <p class="lede">Una narración empieza presentando la situación y al narrador, y luego avanza por los sucesos en un orden claro.</p>
      <p>El cuento: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}.</p>
      <p>El narrador es ${M.NARRATOR}. Cada suceso lleva al siguiente: la placa manda a Maya a Alder Lane; el número que falta la manda con un vecino; el vecino la manda a Birch Street. Un cuento con causas claras se siente como si fuera hacia algún lado.</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "Cinco sucesos, en orden",
  },
  {
    kicker: "7.4 · 7.º grado", title: "Ritmo, diálogo y descripción", sub: "hacer más lento el relato donde importa",
    body: `
      <p class="lede">El <b>ritmo</b> es qué tan rápido avanza un cuento. Los buenos escritores resumen lo ordinario y lo hacen más lento en los momentos que importan.</p>
      <p>La búsqueda se puede contar en pocas oraciones. El momento en la puerta merece una página: ${M.SLOW.join(', ')}. La <b>descripción</b> concreta (vistas, sonidos, sentimientos) y el <b>diálogo</b> hacen más lento el tiempo, para que el lector sienta el momento como Maya.</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>Pregunta en cada escena: ¿es un momento para pasar rápido o para vivirlo?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "El momento clave, alargado",
  },
  {
    kicker: "7.5 · 8.º grado", title: "Saltos en el tiempo y el final", sub: "transiciones que mueven al lector",
    body: `
      <p class="lede">Cuando un cuento salta en el tiempo o en el lugar, una <b>transición</b> se lo dice al lector. Un salto hacia atrás es una <b>escena retrospectiva</b> (flashback).</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” lleva al lector al pasado; “Now” lo trae de vuelta. La escena retrospectiva explica por qué el perro perdido le importa tanto a Maya: ella misma perdió una mascota.</p>
      <p>La <b>conclusión</b> de una narración reflexiona sobre lo que pasó. No solo “and then I went home”, sino lo que Maya comprendió: “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "Al pasado y de vuelta",
  },
];

export const PLATES = {
  topic: { text: "El tema del ensayo.", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "Las secciones: una para cada parte del tema.", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "Datos, cada uno colocado en su sección.", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "El tema, en el centro de su apoyo.", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "Cinco tipos de apoyo.", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "El apoyo que se agrega ahora.", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "Los sucesos del cuento, en orden.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Cada suceso, que lleva al siguiente.", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya, la narradora.", facts: () => [["punto de vista", M.NARRATOR]] },
  summarized: { text: "Sucesos contados rápido, en resumen.", facts: () => [] },
  moment: { text: "El momento clave, más lento.", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "El presente del cuento.", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "El pasado: una escena retrospectiva.", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "Transiciones que llevan al lector entre tiempos.", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "Dónde está el cuento, momento a momento.", facts: s => [["ahora en", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
