// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Forma, espacio y textura", sub: "figuras que ocupan espacio, y cómo se sienten las cosas",
    body: `
      <p class="lede">Una figura es plana. Una <b>forma</b> ocupa espacio.</p>
      <p>Mira el círculo. Se hace grueso y redondo y se convierte en una <b>esfera</b>, como una pelota. El cuadrado se convierte en un <b>cubo</b>, como un bloque.</p>
      <p>En este capítulo: las formas, la escultura, el espacio alrededor de las cosas, cómo mostrar lo cercano y lo lejano en un papel plano, y la textura, la manera en que se siente una superficie.</p>`,
    cam: cam('open', 30, { el: 8 }), lit: 'sphere0', look: {}, scene: 'open',
    fig: "De figura a forma",
  },
  {
    kicker: "3.1 · Grados K–2", title: "Figura y forma", sub: "plana, o que ocupa espacio",
    body: `
      <p class="lede">Una <b>figura</b> tiene ${M.SHAPE_DIMS} dimensiones: alto y ancho. Una <b>forma</b> tiene ${M.FORM_DIMS}: alto, ancho y <b>profundidad</b>.</p>
      <p>Puedes dibujar una figura en el papel. Una forma la puedes tener en la mano y darle vueltas.</p>
      <p>Cada figura plana de arriba corresponde a una forma de abajo: ${list(M.PAIRS.map(([s, f]) => `${s} and ${f}`))}.</p>
      <p>Si miras un cono de lado, ves un triángulo. Si miras una lata de lado, ves un rectángulo.</p>`,
    cam: cam('pairs', 34, { dy: 0.2 }), lit: 'cube', look: {}, scene: 'pairs',
    fig: "Figuras y sus formas",
  },
  {
    kicker: "3.2 · Grados 1–3", title: "Escultura", sub: "arte hecho con formas",
    body: `
      <p class="lede">Una <b>escultura</b> es arte hecho con formas. Se puede tallar, armar o moldear con barro.</p>
      <p>Una escultura <b>de bulto</b> se sostiene sola. Puedes caminar alrededor de ella, y se ve diferente desde cada lado. Esta apila ${list(M.ROUND)}.</p>
      <p>Un <b>relieve</b> sobresale de un fondo plano, como la imagen de una moneda. Casi siempre se ve de frente.</p>`,
    cam: cam('sculpt', 32, { dy: -0.3 }), lit: 'round', look: {}, scene: 'sculpt',
    fig: "En bulto redondo y en relieve",
  },
  {
    kicker: "3.3 · Grados 2–4", title: "Espacio positivo y negativo", sub: "la figura y el espacio que la rodea",
    body: `
      <p class="lede">El <b>espacio positivo</b> es la figura o el objeto mismo. El <b>espacio negativo</b> es el espacio que lo rodea y que queda entre sus partes.</p>
      <p>Aquí se recortó una estrella de una cartulina. La estrella es el espacio positivo. El hueco que deja, con la cartulina alrededor, es el espacio negativo.</p>
      <p>Los artistas miran los dos. A veces el espacio entre las cosas forma una figura propia, como el hueco entre una taza y su asa.</p>`,
    cam: cam('space', 30, { dx: 0.4 }), lit: 'positive', look: {}, scene: 'space',
    fig: "Una estrella y el hueco que deja",
  },
  {
    kicker: "3.4 · Grados 3–5", title: "Mostrar el espacio en un papel plano", sub: "traslape, tamaño y colocación",
    body: `
      <p class="lede">El papel es plano, pero una imagen puede parecer profunda. Los artistas usan ${M.CUES.length} trucos.</p>
      <ul class="rules">
        <li><b>Traslape:</b> lo que está adelante tapa una parte de lo que está atrás.</li>
        <li><b>Tamaño:</b> lo lejano se dibuja más pequeño.</li>
        <li><b>Colocación:</b> lo lejano se dibuja más arriba en la hoja, más cerca de la línea del horizonte.</li>
      </ul>
      <p>Mira cómo el árbol rojo se aleja. Se hace más pequeño y sube, y el árbol lejano lo traslapa.</p>`,
    cam: cam('depth', 32), lit: 'moving', look: {}, scene: 'depth',
    fig: "Un árbol que se aleja",
  },
  {
    kicker: "3.5 · Grados K–5", title: "Textura", sub: "cómo se siente una superficie, o cómo parece que se siente",
    body: `
      <p class="lede">La <b>textura</b> es cómo se siente una superficie: rugosa, lisa, áspera, suave.</p>
      <p>La <b>textura real</b> es de verdad. La puedes sentir con los dedos, como la corteza de un árbol, una esponja o las protuberancias de una escultura.</p>
      <p>La <b>textura visual</b> está dibujada o pintada. Solo parece áspera o peluda. Si la tocas, el papel es liso.</p>
      <p>Aquí dos muestras tienen textura real. La tercera tiene líneas dibujadas: textura visual.</p>`,
    cam: cam('texture', 33, { dy: -0.2, el: 14 }), lit: 'touch', look: {}, scene: 'texture',
    fig: "Textura real y textura visual",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sphere0: { text: "Un círculo al que se le agrega profundidad: una esfera.", facts: s => [['depth', M.depth(s.c) < 0.5 ? 'little' : 'full'], ['dimensions', M.depth(s.c) < 0.5 ? `${M.SHAPE_DIMS}` : `${M.FORM_DIMS}`]] },
  cube0: { text: "Un cuadrado al que se le agrega profundidad: un cubo.", facts: () => [['faces', '6']] },
  ...Object.fromEntries(M.PAIRS.flatMap(([s, f]) => [
    [s, { text: `${s}: figura plana.`, facts: () => [['dimensions', `${M.SHAPE_DIMS}`], ['form', f]] }],
    [f, { text: `${f}: forma que ocupa espacio.`, facts: () => [['dimensions', `${M.FORM_DIMS}`], ['shape', s]] }]])),
  round: { text: "Se sostiene solo: camina alrededor de ella.", facts: () => [['forms', M.ROUND.join(', ')]] },
  relief: { text: "Formas que sobresalen de un panel plano.", facts: () => [["visto desde ", "el frente"]] },
  positive: { text: "La estrella misma.", facts: () => [['space', 'positive']] },
  negative: { text: "El hueco y la cartulina alrededor.", facts: () => [['space', 'negative']] },
  picture: { text: "Una hoja plana que muestra lo cercano y lo lejano.", facts: () => [['tricks', M.CUES.join(', ')]] },
  trees: { text: "Lo cercano es grande y está abajo; lo lejano es pequeño y está arriba.", facts: () => [["tamaño lejano", `${Math.round(M.FAR_SCALE * 100)}% del cercano`]] },
  moving: { text: "El mismo árbol, alejándose.", facts: s => [['now', M.away(s.c) > 0.5 ? 'far' : 'near']] },
  bumpy: { text: "Protuberancias que puedes sentir.", facts: () => [['texture', 'actual'], ["protuberancias de lado a lado", `${M.BUMPS}`]] },
  ridged: { text: "Crestas que puedes sentir.", facts: () => [['texture', 'actual']] },
  drawn: { text: "Líneas que solo parecen ásperas.", facts: () => [['texture', 'implied']] },
  touch: { text: "Una yema de dedo que se mueve sobre las protuberancias.", facts: () => [['feels', 'bumpy']] },
};
