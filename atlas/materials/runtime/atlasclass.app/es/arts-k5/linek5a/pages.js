// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Línea y figura", sub: "las primeras marcas que hace un artista",
    body: `
      <p class="lede">Una <b>línea</b> es el camino que deja un punto al moverse.</p>
      <p>Pon tu lápiz en el papel y muévelo. La punta del lápiz sale a caminar. Por donde pasó queda una línea.</p>
      <p>Los artistas usan líneas para dibujar bordes, para formar figuras y para mostrar sentimientos. Todo dibujo empieza aquí.</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "Un punto sale a caminar",
  },
  {
    kicker: "1.1 · Grados K–2", title: "Tipos de líneas", sub: "recta, curva, zigzag, ondulada, espiral, cortada",
    body: `
      <p class="lede">Hay muchos tipos de líneas. Aquí hay ${M.KINDS.length}.</p>
      <ul class="rules">
        <li>Una línea <b>recta</b> nunca se dobla.</li>
        <li>Una línea <b>curva</b> se dobla suavemente.</li>
        <li>Una línea en <b>zigzag</b> tiene esquinas puntiagudas.</li>
        <li>Una línea <b>ondulada</b> sube y baja en curvas, una y otra vez.</li>
        <li>Una <b>espiral</b> da vueltas alrededor de un centro.</li>
        <li>Una línea <b>cortada</b> se detiene y vuelve a empezar.</li>
      </ul>
      <p>Las líneas también pueden ser gruesas o delgadas, largas o cortas. Intenta dibujar cada tipo.</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "Seis tipos de líneas",
  },
  {
    kicker: "1.2 · Grados 1–3", title: "Líneas con sentimiento", sub: "la dirección de una línea cambia lo que se siente",
    body: `
      <p class="lede">La dirección de una línea puede darle un sentimiento a una imagen.</p>
      <p>Las líneas <b>horizontales</b> están acostadas, como el suelo o un lago tranquilo. Se sienten tranquilas y en reposo.</p>
      <p>Las líneas <b>verticales</b> están de pie, como los árboles y los edificios altos. Se sienten altas y fuertes.</p>
      <p>Las líneas <b>diagonales</b> se inclinan. Parece que podrían caerse o echarse a correr, así que se sienten en movimiento y agitadas.</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "Horizontal, vertical, diagonal",
  },
  {
    kicker: "1.3 · Grados K–2", title: "Las líneas forman figuras", sub: "una línea que se cierra forma una figura",
    body: `
      <p class="lede">Cuando una línea regresa al punto donde empezó, forma una <b>figura</b>.</p>
      <p>Una figura es plana. Tiene alto y ancho. Tiene un adentro y un afuera.</p>
      <p>Aquí una línea se cierra ${M.SHAPES.length} veces: ${list(M.SHAPES.map(s => s[0]))}.</p>
      <p>Un círculo no tiene lados rectos. Un triángulo tiene ${M.SHAPES[2][1]}. Un cuadrado y un rectángulo tienen ${M.SHAPES[1][1]} cada uno.</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "Cuatro líneas que se cierran",
  },
  {
    kicker: "1.4 · Grados 2–4", title: "Figuras geométricas y orgánicas", sub: "figuras medidas y figuras libres",
    body: `
      <p class="lede">Las figuras vienen en dos grandes familias.</p>
      <p>Las figuras <b>geométricas</b> son exactas y parejas, como ${list(M.GEOMETRIC)}. Las podrías hacer con una regla o un compás.</p>
      <p>Las figuras <b>orgánicas</b> son libres y desiguales, como ${list(M.ORGANIC)}. Son las figuras que encontramos en la naturaleza.</p>
      <p>Muchas obras de arte usan las dos. Un dibujo de una ciudad puede estar lleno de figuras geométricas; uno de un jardín, de figuras orgánicas.</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "Dos familias de figuras",
  },
  {
    kicker: "1.5 · Grados 3–5", title: "Líneas de contorno", sub: "dibujar el borde de una cosa",
    body: `
      <p class="lede">Una <b>línea de contorno</b> sigue el borde de una cosa.</p>
      <p>Para dibujar un contorno, mira el borde del objeto. Mueve la vista despacio a lo largo de él. Deja que tu lápiz se mueva igual, a la misma velocidad.</p>
      <p>Mira el objeto más que el papel. La línea puede temblar. No importa: un dibujo de contorno muestra qué tan atentamente miraste.</p>
      <p>Las líneas del interior, como el doblez de una manga, también pueden ser contornos.</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "Siguiendo el borde de un florero",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `Una línea ${k}.`, facts: () => [['kind', k], ["uno de", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "Papel: el espacio donde sucede un dibujo.", facts: () => [['shape', 'rectangle']] },
  walk: { text: "El camino que el punto ha recorrido hasta ahora.", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "Un punto que se mueve. Por donde pasó queda la línea.", facts: () => [['makes', "una línea"]] },
  page1: { text: "Seis líneas, una debajo de otra.", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "Acostada, como el suelo.", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "De pie, como un árbol.", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "Inclinada, como si fuera a caerse o a echarse a correr.", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "Cuatro líneas que se cierran.", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `${k}: una línea que se cierra.`, facts: () => [["lados rectos", `${n}`]] }])),
  geometric: { text: "Figuras exactas, hechas midiendo.", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "Figuras libres, como las de la naturaleza.", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "El borde de una figura orgánica se curva y se dobla.", facts: () => [["lados rectos", '0']] },
  vase: { text: "La cosa que se dibuja.", facts: () => [['form', "un sólido"]] },
  eye: { text: "Mira el borde, despacio.", facts: () => [["mira", "el objeto"]] },
  drawing: { text: "Una línea que sigue el borde.", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};
