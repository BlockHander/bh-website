// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Estructuras del cuerpo y sentidos", sub: "partes que ayudan a los seres vivos a sobrevivir",
    body: `
      <p class="lede">Todo ser vivo está formado por partes. Cada parte tiene una función que le ayuda a vivir, crecer y tener más de su especie.</p>
      <p>En la figura, el agua sube desde las raíces de una planta, por su tallo, hasta las hojas. Más adelante, las páginas miran dentro de un animal, siguen la luz hasta un ojo y observan a un niño atrapar una pelota.</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "Una planta con flores",
  },
  {
    kicker: "6.1 · 4.º grado", title: "Las partes de una planta y sus funciones", sub: "raíces, tallos, hojas, flores y espinas",
    body: `
      <p class="lede">Las partes de una planta trabajan juntas para mantenerla viva. Cada parte tiene su propia función.</p>
      ${rows(['part', "su función"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>Mira el agua azul. Entra por las raíces, sube por el tallo y llega a las hojas. Algunas partes son estructuras <b>externas</b>, como las espinas y las flores. Otras son <b>internas</b>, como los tubitos del tallo que llevan el agua.</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "Agua que sube por una planta",
  },
  {
    kicker: "6.2 · 4.º grado", title: "Por dentro y por fuera de un animal", sub: "órganos que mantienen funcionando un cuerpo",
    body: `
      <p class="lede">Los animales tienen partes dentro y fuera del cuerpo. Cada una ayuda al animal a sobrevivir.</p>
      ${rows(['inside', "su función"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>En la figura, el corazón rojo late y los pulmones azules se llenan de aire. El corazón de un adulto en reposo late entre ${M.HEART.lo} y ${M.HEART.hi} veces por minuto.</p>
      <p>Las partes externas también ayudan: ${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}.</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "Órganos dentro de un cuerpo",
  },
  {
    kicker: "6.3 · 4.º grado", title: "Cómo vemos", sub: "la luz rebota en las cosas y entra a nuestros ojos",
    body: `
      <p class="lede">Ves un objeto cuando la luz rebota en él y entra a tus ojos.</p>
      <p>Una lámpara produce su propia luz. Una manzana no. La luz de la lámpara llega a la manzana y rebota. Parte de esa luz entra al ojo, y así el ojo ve la manzana.</p>
      <p>Luego se apaga la lámpara. Ya no rebota luz en la manzana, así que el ojo no ve nada. Por eso no puedes ver en un cuarto oscuro.</p>
      <p>La luz es muy rápida. Viaja unos ${k(M.LIGHT_KM_S)} kilómetros cada segundo.</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "Lámpara, manzana, ojo",
  },
  {
    kicker: "6.4 · 4.º grado", title: "Sentidos, cerebro y respuesta", sub: "sentir, pensar y luego actuar",
    body: `
      <p class="lede">Tus sentidos reúnen información. Tu cerebro le da sentido y decide qué hacer.</p>
      <p>Los cinco sentidos son ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}.</p>
      <p>En la figura, los ojos ven una pelota. Un mensaje viaja al cerebro. El cerebro manda un mensaje a los brazos, y las manos atrapan la pelota. Todo esto tarda menos de un segundo.</p>
      <p>El cerebro también <b>recuerda</b>. Con práctica, atrapas más rápido. En una prueba inventada de la clase, una regla que se soltaba caía menos en cada intento antes de ser atrapada:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["la regla cayó (cm)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "Ver una pelota y atraparla",
  },
];

export const PLATES = {
  soil1: { text: "La tierra guarda el agua y las raíces.", facts: () => [] },
  roots1: { text: `Raíces: ${M.PLANT[0][1]}.`, facts: () => [] },
  stem1: { text: `El tallo ${M.PLANT[1][1]}.`, facts: () => [] },
  thorns1: { text: `Las espinas ${M.PLANT[4][1]}.`, facts: () => [] },
  leaves1: { text: `Las hojas ${M.PLANT[2][1]}.`, facts: () => [] },
  flower1: { text: `La flor ${M.PLANT[3][1]}.`, facts: () => [] },
  water1: { text: "Agua de la tierra, que entra por las raíces y sube por el tallo hasta las hojas.", facts: () => [] },
  skin2: { text: `Piel: ${M.OUTSIDE[0][1]}.`, facts: () => [] },
  brain2: { text: `El cerebro ${M.ORGANS[0][1]}.`, facts: () => [] },
  lungs2: { text: `Los pulmones ${M.ORGANS[2][1]}.`, facts: () => [["respiraciones en la figura", `${M.perMinute(M.BREATH)} por minuto`]] },
  heart2: { text: `El corazón ${M.ORGANS[1][1]}.`, facts: () => [["adulto en reposo", `${M.HEART.lo}–${M.HEART.hi} latidos por minuto`], ["en la figura", `${M.perMinute(M.BEAT)} por minuto`]] },
  stomach2: { text: `El estómago ${M.ORGANS[3][1]}.`, facts: () => [] },
  table3: { text: "Una mesa donde se apoya la manzana.", facts: () => [] },
  lamp3: { text: "La lámpara produce su propia luz.", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "La manzana no produce luz propia. La vemos por la luz que rebota en ella.", facts: () => [] },
  eye3: { text: "El ojo ve la manzana solo cuando la luz de la manzana entra en él.", facts: s => [["ve la manzana", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "Luz de la lámpara que rebota en la manzana y entra al ojo.", facts: () => [['speed', `unos ${k(M.LIGHT_KM_S)} km por segundo`]] },
  dark3: { text: "Con la lámpara apagada, no rebota luz en la manzana, así que no se ve nada.", facts: () => [] },
  kid4: { text: "Un niño a punto de atrapar una pelota.", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "Los ojos perciben que la pelota se acerca.", facts: () => [] },
  arms4: { text: "Los brazos y las manos se mueven cuando el cerebro les manda un mensaje.", facts: () => [] },
  ball4: { text: "Una pelota lanzada hacia el niño.", facts: () => [] },
  nerves4: { text: "El mensaje: de los ojos al cerebro, y luego del cerebro a los brazos.", facts: s => [['now', M.STEP(s.c)]] },
};
