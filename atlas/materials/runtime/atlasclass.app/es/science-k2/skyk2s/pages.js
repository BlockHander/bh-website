// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Patrones en el cielo", sub: "el Sol, la Luna y las estrellas",
    body: `
      <p class="lede">Cada mañana sale el Sol. Cada tarde se pone.</p>
      <p>Sale por el <b>este</b>. Al mediodía está alto en el cielo. Se pone por el <b>oeste</b>.</p>
      <p>El cielo tiene patrones. Las cosas pasan una y otra vez, así que podemos saber qué viene después.</p>
      <p class="note">Nunca mires directamente al Sol. Puede dañar tus ojos.</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "El camino del Sol en un día",
  },
  {
    kicker: "6.1 · 1.er grado", title: "Las sombras durante el día", sub: "larga, corta, larga",
    body: `
      <p class="lede">Un poste está bajo el sol. Su sombra apunta lejos del Sol.</p>
      <p>Por la mañana el Sol está bajo. La sombra es larga.</p>
      <p>Al mediodía el Sol está alto. La sombra es corta.</p>
      <p>Por la tarde el Sol vuelve a estar bajo. La sombra vuelve a ser larga, pero ahora apunta hacia el otro lado.</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "La sombra de un poste durante el día",
  },
  {
    kicker: '6.2 · Grade 1', title: "Día y noche", sub: "la Tierra gira",
    body: `
      <p class="lede">El Sol ilumina una mitad de la Tierra. Esa mitad tiene día. La otra mitad tiene noche.</p>
      <p>La Tierra da una vuelta completa cada ${M.HOURS} horas. Mientras gira, tu casa entra en la luz y luego sale de ella.</p>
      <p>Por eso parece que el Sol sale y se pone. En realidad es la Tierra la que gira.</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "La Tierra gira del día a la noche",
  },
  {
    kicker: "6.3 · 1.er grado", title: "Las formas de la Luna", sub: "un patrón cada mes",
    body: `
      <p class="lede">La Luna parece cambiar de forma. En realidad no cambia.</p>
      <p>El Sol siempre ilumina la mitad de la Luna. Mientras la Luna da la vuelta a la Tierra, vemos más o menos de la mitad iluminada.</p>
      <p>Va de una <b>luna creciente</b> delgada, a una <b>mitad</b>, a una <b>Luna llena</b> redonda, y de regreso. Tarda unos ${M.MONTH} días. Luego empieza otra vez.</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "Las formas de la Luna en un mes",
  },
  {
    kicker: "6.4 · 1.er grado", title: "Stars", sub: "siempre afuera",
    body: `
      <p class="lede">De noche puedes ver muchas estrellas. De día no.</p>
      <p>Las estrellas siguen ahí durante el día. La luz del Sol es tan brillante que las esconde.</p>
      <p>El Sol también es una estrella. Es la estrella más cercana a nosotros.</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "Las estrellas salen de noche",
  },
  {
    kicker: "6.5 · 1.er grado", title: "Días largos, días cortos", sub: "la luz del día a lo largo del año",
    body: `
      <p class="lede">Algunos días tienen más luz que otros.</p>
      <p>Las barras muestran las horas de luz del día en Chicago en un día de cada mes.</p>
      <p>En diciembre hay solo unas ${winter} horas de luz. En junio hay unas ${summer} horas.</p>
      <p>Los días de invierno son cortos. Los días de verano son largos. El patrón regresa cada año.</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "Horas de luz del día en Chicago",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "Miramos al sur. El este queda a la izquierda. El oeste queda a la derecha.", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "Arriba en el este, abajo en el oeste.", facts: s => [['time', M.clockText(s.c)], ["parte del día", M.part(s.c)]] },
  post1: { text: "Bloquea la luz del sol y hace una sombra.", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "Bajo por la mañana y por la tarde, alto al mediodía.", facts: s => [["altura en el cielo", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "Larga cuando el Sol está bajo. Corta cuando está alto.", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "Ilumina la mitad de la Tierra que mira hacia él.", facts: () => [['lights', "la mitad de la Tierra"]] },
  earth2: { text: "Da una vuelta al día.", facts: () => [["una vuelta", `${M.HOURS} hours`]] },
  you2: { text: "Tu casa entra al día y luego a la noche.", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "Las formas siguen un orden y luego empiezan otra vez.", facts: () => [["todas las formas", `unos ${M.MONTH} días`]] },
  moon3: { text: "Vemos más o menos de su mitad iluminada.", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["días desde la Luna nueva", `${M.day3(s.c)}`]] },
  sky4: { text: "Brillante de día. Oscuro de noche.", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "Siempre están ahí. De día la luz del sol las esconde.", facts: () => [["estrellas dibujadas", `${M.STARS}`]] },
  sun4: { text: "La estrella más cercana. Su luz esconde a las demás.", facts: () => [] },
  chart5: { text: "Más luz de día en verano, menos en invierno.", facts: s => [[M.MONTHS[M.month5(s.c)], `unas ${M.HOURS5[M.month5(s.c)]} horas`], ["diciembre", `unas ${winter} horas`], ["junio", `unas ${summer} horas`]] },
};
