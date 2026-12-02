// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Ondas e información", sub: "ondas, patrones y códigos",
    body: `
      <p class="lede">Una <b>onda</b> es un patrón que se mueve. Las ondas llevan energía de un lugar a otro, y los patrones pueden llevar mensajes.</p>
      <p>En la figura, las ondas corren por el agua de izquierda a derecha. El flotador rojo las sigue: sube por cada cresta y baja a cada valle.</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "Ondas en el agua",
  },
  {
    kicker: "5.1 · 4.º grado", title: "Las partes de una onda", sub: "cresta, valle, amplitud y longitud de onda",
    body: `
      <p class="lede">Las ondas del agua tienen un patrón regular de lugares altos y bajos.</p>
      <ul class="rules">
        <li>Una <b>cresta</b> es un punto alto. Un <b>valle</b> es un punto bajo.</li>
        <li>La <b>amplitud</b> es qué tan alto sube una cresta sobre el nivel del agua en calma. Aquí es de ${M.AMP} m (tamaños inventados).</li>
        <li>La <b>longitud de onda</b> es la distancia de una cresta a la siguiente. Aquí es de ${M.LAMBDA} m.</li>
      </ul>
      <p>Una cresta nueva llega al flotador cada ${M.PERIOD} segundos. En ${M.RUN} segundos pasan ${M.CRESTS} crestas.</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "Amplitud y longitud de onda",
  },
  {
    kicker: "5.2 · 4.º grado", title: "Las ondas mueven cosas", sub: "la energía viaja; el agua se queda",
    body: `
      <p class="lede">Mira el flotador rojo. Sube y baja, pero se queda en el mismo lugar.</p>
      <p>La onda se mueve por el agua, pero el agua misma no viaja con ella. Lo que lleva la onda es <b>energía</b>. Esa energía levanta el flotador y lo deja caer otra vez.</p>
      <p>Una onda que llega a la orilla puede mover la arena y tirar cosas. Esa es la energía que trajo desde lejos.</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "Un flotador que sube y baja en su lugar",
  },
  {
    kicker: '5.3 · Grade 4', title: "Ondas más grandes, más energía", sub: "amplitud, y el sonido como onda",
    body: `
      <p class="lede">Una onda con más amplitud lleva más energía.</p>
      <p>Las dos ondas de la figura tienen la misma longitud de onda. La amplitud de la onda grande es de ${M.BIG} m, ${M.TIMES} veces los ${M.SMALL} m de la pequeña (tamaños inventados). Levanta su flotador ${M.TIMES} veces más alto.</p>
      <p>El <b>sonido</b> también es una onda. La piel de un tambor <b>vibra</b>: se mueve de un lado a otro muy rápido. Empuja el aire, y la onda viaja por el aire hasta tus oídos. Si golpeas el tambor con más fuerza, las vibraciones más grandes producen un sonido más fuerte.</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "Una onda pequeña y una onda grande",
  },
  {
    kicker: '5.4 · Grade 4', title: "Los patrones llevan mensajes", sub: "Código Morse",
    body: `
      <p class="lede">Un patrón puede llevar un mensaje. En el <b>código Morse</b>, cada letra es un patrón de señales cortas (puntos) y largas (rayas).</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>La lámpara parpadea <b>${M.WORD}</b>, la llamada de auxilio: ${M.marks.map(code).join('  ')}. Una raya dura ${M.DASH} veces lo que dura un punto, y entre letra y letra hay una pausa más larga.</p>
      <p>El mismo patrón se puede enviar con sonido, como pitidos o golpes de tambor, o con luz, como los destellos de un barco.</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "SOS en destellos",
  },
  {
    kicker: '5.5 · Grade 4', title: "Códigos de 1 y 0", sub: "cómo envían imágenes las computadoras",
    body: `
      <p class="lede">Las computadoras y los teléfonos envían palabras, sonidos e imágenes como patrones de solo dos señales: encendido y apagado, que se escriben <b>1</b> y <b>0</b>. Esto es un código <b>digital</b>.</p>
      <p>La imagen es una cuadrícula de ${M.COLS} por ${M.ROWS} cuadros. Cada cuadro se envía como un número: 1 significa coloreado, 0 significa en blanco. Los cuadros llegan uno por uno, fila por fila, y aparece el corazón.</p>
      <p>El código tiene ${M.CELLS} números, y ${M.ONES} de ellos son 1. Una foto real funciona igual, con millones de cuadros.</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "Un corazón, cuadro por cuadro",
  },
];

export const PLATES = {
  water1: { text: "La superficie del agua. El patrón de crestas y valles se mueve hacia la derecha.", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "El nivel en calma: donde está el agua cuando no hay ondas.", facts: () => [] },
  float1: { text: "Un flotador. Sube y baja en un solo lugar mientras pasan las ondas.", facts: s => [["altura ahora", `${M.height(0, s.c).toFixed(1)} m`], ["crestas que pasaron", String(M.passed(s.c))]] },
  amp1: { text: "Amplitud: del nivel en calma hasta una cresta.", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "Longitud de onda: de una cresta a la siguiente.", facts: () => [['wavelength', `${M.LAMBDA} m`], ["pasa una cresta cada", `${M.PERIOD} s`]] },
  small3: { text: "Una onda pequeña. Levanta su flotador solo un poco.", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "Una onda grande, con la misma longitud de onda. Lleva más energía.", facts: () => [['amplitude', `${M.BIG} m`], ["veces la pequeña", String(M.TIMES)]] },
  lamp4: { text: "Una lámpara de señales. Los destellos cortos son puntos y los largos son rayas.", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `El mensaje ${M.WORD}, una marca por cada destello. La marca roja es la que se está enviando.`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "La imagen: una cuadrícula de cuadros, enviados uno a la vez.", facts: s => [["cuadros recibidos", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "Los 1: los cuadros coloreados que forman el corazón.", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "Los 0: los cuadros en blanco alrededor del corazón.", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
