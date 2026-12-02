// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Hábitats, semillas y polinizadores", sub: "las plantas y los animales se ayudan",
    body: `
      <p class="lede">Una abeja visita una flor para beber néctar dulce.</p>
      <p>Un polvo muy fino llamado <b>polen</b> se pega a la abeja. La abeja lo lleva a la siguiente flor.</p>
      <p>La abeja consigue comida. Las flores reciben polen, y así pueden hacer semillas. Las plantas y los animales se ayudan.</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "Una abeja visita tres flores",
  },
  {
    kicker: "8.1 · 2.º grado", title: "Lo que necesitan las plantas para crecer", sub: "una prueba justa",
    body: `
      <p class="lede">¿Las plantas necesitan agua y luz? Una clase prueba ${M.TEST1.length} plantas durante ${M.DAYS1} días.</p>
      <p>Las tres empiezan con ${M.START_CM} cm de alto. Solo una cosa es distinta en cada una.</p>
      <table class="data"><tr><th>planta</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>día ${M.DAYS1} (cm)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>La planta con agua y luz creció hasta ${ok.cm} cm. La planta ${dry.name.toLowerCase()} se marchitó. La planta ${dark.name.toLowerCase()} creció delgada y débil.</p>
      <p>Las plantas necesitan <b>agua</b> y <b>luz</b> para crecer bien.</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "Tres plantas, dos semanas",
  },
  {
    kicker: "8.2 · 2.º grado", title: "Cómo viajan las semillas", sub: "viento, pelaje y agua",
    body: `
      <p class="lede">Una planta no puede caminar. Pero sus semillas pueden viajar.</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>Algunas semillas, como <b>${w.seed}</b>, ${w.how}.</li>`).join('')}</ul>
      <p>Los animales también ayudan. Algunos comen fruta y dejan caer las semillas lejos.</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "Las semillas viajan de tres maneras",
  },
  {
    kicker: "8.3 · 2.º grado", title: "El polen hace semillas", sub: "el trabajo de los polinizadores",
    body: `
      <p class="lede">Muchas flores necesitan polen de otra flor para hacer semillas.</p>
      <p>Una abeja recoge polen en la primera flor. Lo lleva a la segunda flor. Entonces la segunda flor puede hacer semillas.</p>
      <p>Los animales que llevan polen se llaman <b>polinizadores</b>. Las abejas, las mariposas, las polillas y algunas aves y murciélagos son polinizadores.</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "Polen de una flor a otra",
  },
  {
    kicker: "8.4 · 2.º grado", title: "Hábitats", sub: "muchas clases de vida en un solo lugar",
    body: `
      <p class="lede">Un <b>hábitat</b> es el lugar donde vive una planta o un animal.</p>
      <p>Una clase cuenta las clases de seres vivos que ve. En el estanque: ${M.POND4.join(', ')}. Son ${M.POND4.length} clases.</p>
      <p>En el campo: ${M.FIELD4.join(', ')}. Son ${M.FIELD4.length} clases.</p>
      <p>Cada hábitat tiene muchas clases de seres vivos. Cada uno consigue allí lo que necesita.</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "Un estanque y un campo",
  },
  {
    kicker: "8.5 · De kínder a 2.º grado", title: "Haz una abeja de juguete", sub: "prueba cómo funciona",
    body: `
      <p class="lede">Puedes hacer un <b>modelo</b> de un polinizador.</p>
      <p>Pon ${M.DOTS5} puntitos de polvo en una flor de papel. Tócala con un palito peludo. Luego toca una segunda flor.</p>
      <p>En un intento, el palito recogió ${M.STUCK5} puntitos. Dejó ${M.LEFT5} en la segunda flor. ¡Funciona como una abeja!</p>
      <p>Prueba también con un palito liso. ¿Cuál mueve más polvo?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "Un palito peludo como abeja modelo",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "Las flores hacen néctar dulce. Las abejas vienen a beberlo.", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "Lleva polen de flor en flor.", facts: s => [["ahora en", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "Solo una cosa es distinta en cada planta.", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "Mantiene la luz lejos de una planta.", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "Dos plantas reciben agua.", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "Las semillas ligeras y esponjosas se van volando.", facts: () => [["transportado por", "el viento"]] },
  fur2: { text: "Los ganchos se enganchan en el pelaje. La semilla viaja de paseo.", facts: () => [["transportado por", "un animal"]] },
  water2: { text: "Un coco flota lejos por el mar.", facts: () => [["transportado por", "el agua"]] },
  flower3: { text: "La segunda flor necesita polen de la primera.", facts: () => [] },
  seeds3: { text: "Las semillas se forman después de que llega el polen.", facts: () => [['seeds', '6']] },
  bee3: { text: "Un polinizador.", facts: s => [["llevando polen", M.U(s.c) < 0.5 ? 'yes' : "sobró un poco"]] },
  pond4: { text: "Un hábitat de agua.", facts: () => [['kinds', `${M.POND4.length}`], ["seres vivos", M.POND4.join(', ')]] },
  field4: { text: "Un hábitat de tierra.", facts: () => [['kinds', `${M.FIELD4.length}`], ["seres vivos", M.FIELD4.join(', ')]] },
  flowers5: { text: "Flores de papel. El polvo hace de polen.", facts: () => [["puntitos al inicio", `${M.DOTS5}`]] },
  stick5: { text: "Es peludo, como una abeja. El polvo se le pega.", facts: () => [["recogidos", `${M.STUCK5}`], ["dejados en la flor 2", `${M.LEFT5}`]] },
};
