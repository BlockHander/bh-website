// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Tema y punto de vista", sub: "qué significa un cuento y quién lo cuenta",
    body: `
      <p class="lede">Un cuento trata de más que lo que sucede. Debajo de los sucesos hay un <b>tema</b>, y todo cuento se cuenta desde un <b>punto de vista</b>.</p>
      <p>Este capítulo lee un cuento muy breve, “The Seed Jars” (“Los frascos de semillas”):</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Los detalles suben hasta un tema",
  },
  {
    kicker: "2.1 · 6.º grado", title: "Asunto y tema", sub: "una palabra o un mensaje",
    body: `
      <p class="lede">El <b>asunto</b> es de qué trata un cuento, en una o dos palabras. El <b>tema</b> es lo que el cuento dice sobre ese asunto, en una oración completa.</p>
      <p>El asunto de “The Seed Jars” es ${M.TOPIC}. Su tema es un enunciado sobre la generosidad: “${M.THEME}”</p>
      <p>Los cuentos pocas veces enuncian su tema. Lo infieres a partir de los detalles, sobre todo de lo que cambia y de cómo termina el conflicto. Aquí, ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}. Que un detalle como “${M.DETAILS.find(d => !d.theme).text}” quede por debajo del tema es justo la idea: no todos los detalles lo llevan.</p>
      <p>Un tema no es una sola palabra (“generosidad”) ni un resumen de la trama (“un hombre presta semillas”). Compruébalo: ¿se aplica a la vida más allá de este cuento?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Cuatro detalles llevan el tema",
  },
  {
    kicker: "2.2 · 7.º grado", title: "Cómo se desarrolla un tema", sub: "el inicio, el desarrollo y el final aportan a él",
    body: `
      <p class="lede">Un tema se construye a lo largo de todo un texto. Cada parte hace su propio trabajo.</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b>: ${d.adds}.`).join(' ')}</p>
      <p>Para analizar cómo se desarrolla un tema, mira dónde empieza el cuento, qué pone a prueba a los personajes y cómo se resuelve el conflicto. El final suele confirmar o dar vuelta al inicio: los vecinos que se rieron son los que traen las semillas.</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "El tema, parte por parte",
  },
  {
    kicker: "2.3 · 6.º grado", title: "Un resumen objetivo", sub: "sucesos clave, en orden, sin opiniones",
    body: `
      <p class="lede">Un <b>resumen</b> cuenta de nuevo los sucesos principales, en orden y con tus propias palabras. Un resumen <b>objetivo</b> deja fuera tus opiniones.</p>
      <p>En la figura se clasifica cada enunciado. Los sucesos clave entran: ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}. Las opiniones (“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”) y los detalles menores (“${M.SORT.find(d => d.why === 'a minor detail').text}”) se descartan.</p>
      <p>La prueba para una opinión: ¿alguien podría estar en desacuerdo con razón? La prueba para un detalle menor: ¿el cuento seguiría teniendo sentido sin él?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "Clasificar un resumen",
  },
  {
    kicker: "2.4 · 6.º grado", title: "Punto de vista", sub: "quién cuenta el cuento y cuánto sabe",
    body: `
      <p class="lede">El <b>punto de vista</b> es la posición desde la cual se cuenta el cuento.</p>
      <p>En <b>primera persona</b>, un personaje cuenta el cuento usando “I” (yo): ${M.SAMPLES.first} Solo sabemos lo que ese personaje sabe y piensa.</p>
      <p>En <b>tercera persona limitada</b>, un narrador fuera del cuento usa “he”, “she” y “they” (él, ella, ellos), pero sigue los pensamientos de un solo personaje: ${M.SAMPLES.limited}</p>
      <p>En <b>tercera persona omnisciente</b>, el narrador conoce los pensamientos de todos los personajes, e incluso el futuro: ${M.SAMPLES.omni}</p>
      <p>El punto de vista decide lo que un lector puede saber. Un narrador en primera persona puede equivocarse sobre otras personas, porque solo las vemos desde afuera.</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "Tres puntos de vista",
  },
  {
    kicker: "2.5 · 8.º grado", title: "Ironía dramática", sub: "cuando el lector sabe más que un personaje",
    body: `
      <p class="lede">La <b>ironía dramática</b> es una brecha entre lo que sabe un personaje y lo que sabe el lector.</p>
      <p>Imagina “The Seed Jars” contado de otra manera: en otoño, se le muestra al lector que ${M.IRONY.secret}, mientras que ${M.IRONY.thinks}. Cada escena de su preocupación se lee ahora distinto, porque sabemos lo que él no sabe.</p>
      <p>La brecha puede crear <b>suspenso</b> (¿se enterará a tiempo?) o <b>humor</b> (un personaje se equivoca con toda confianza). Cuando la veas, pregunta qué gana el autor al dejar que el lector conozca el secreto.</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "Por encima del muro",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars”, línea por línea. De aquí vienen los detalles.", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "El tema: lo que el cuento dice sobre su asunto, en una oración.", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "Detalles del cuento. Cuatro llevan el tema; uno no.", facts: () => [["lo llevan", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "El inicio, el desarrollo y el final del cuento.", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "Qué tan completo queda el tema después de cada parte (una lectura).", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "El resumen: solo los sucesos clave, en orden.", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "Lo que deja fuera un resumen objetivo.", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "Enunciados sobre el cuento, clasificados uno por uno.", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["esta", d.text], ['is', d.why]]; } },
  cast: { text: "Los personajes del cuento.", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "El narrador: la voz que cuenta el cuento.", facts: s => [["punto de vista", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "Lo que puede ver el narrador: las mentes a las que puede entrar el relato.", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["mentes a las que entra", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "Lo que se interpone entre el personaje y la verdad.", facts: () => [] },
  secret: { text: "Lo que sabe el lector y el personaje no.", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "El Sr. Abara, del lado cercano del muro.", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "El lector, que puede ver por encima del muro.", facts: () => [] },
};
