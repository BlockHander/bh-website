// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Luz del Sol, calor y tiempo atmosférico", sub: "el Sol calienta el suelo",
    body: `
      <p class="lede">La luz del sol calienta las cosas.</p>
      <p>Un grupo pone dos termómetros afuera. Uno está a la luz del sol. Otro está a la sombra.</p>
      <p>Por la mañana los dos marcan ${M.START0}°. Al mediodía el que está al sol marca ${M.SUN0}°. El que está a la sombra marca ${M.SHADE0}°.</p>
      <p>La línea roja sube cuando hace más <b>calor</b>.</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "Al sol y a la sombra",
  },
  {
    kicker: "2.1 · Kínder", title: "El Sol calienta las cosas", sub: "arena, roca y agua",
    body: `
      <p class="lede">El Sol brilla sobre arena, una roca y agua.</p>
      <p>Un grupo las revisa por la mañana. Las tres están a ${M.START1}°.</p>
      <p>Al mediodía revisan otra vez:</p>
      <table class="data"><tr><th>cosa</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>al mediodía</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>Las tres se calentaron con la luz del sol. Unas se calentaron más que otras.</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "Arena, roca y agua al sol",
  },
  {
    kicker: '2.2 · Kindergarten', title: "Haz un poco de sombra", sub: "bloquea la luz del sol para mantenerte fresco",
    body: `
      <p class="lede">Un lugar del patio se pone caliente.</p>
      <p>El grupo construye una <b>sombra</b>. Bloquea la luz del sol.</p>
      <p>Al sol el lugar está a ${M.OPEN2}°. Bajo la sombra está a ${M.UNDER2}°.</p>
      <p>Un árbol, una sombrilla o un techo pueden hacer sombra.</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "Una sombra sobre un lugar caliente",
  },
  {
    kicker: "2.3 · Kínder", title: "¿Qué es el clima?", sub: "mira hacia arriba y mira el termómetro",
    body: `
      <p class="lede">El <b>clima</b> es cómo están el cielo y el aire hoy.</p>
      <p>Puede estar ${M.KINDS3.slice(0, -1).join(", ")} o ${M.KINDS3.at(-1)}. También puede haber viento.</p>
      <p>Miramos el cielo. Leemos un termómetro para ver qué tan caliente está.</p>
      <p>El clima puede cambiar de un día a otro.</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "Cuatro tipos de clima",
  },
  {
    kicker: "2.4 · Kínder", title: "El clima tiene patrones", sub: "cuenta los días",
    body: `
      <p class="lede">Un grupo anota el clima cada día en ${M.MONTH4}.</p>
      <table class="data"><tr><th>clima</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>días</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>Los días ${cap(M.most4)} fueron los más frecuentes. Los días ${cap(M.least4)} fueron los menos frecuentes.</p>
      <p>Algunos patrones regresan cada año. El verano es caluroso. El invierno es frío.</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `Nuestro clima en ${M.MONTH4}`,
  },
  {
    kicker: "2.5 · Kínder", title: "Prepárate para las tormentas", sub: "un pronóstico nos dice lo que viene",
    body: `
      <p class="lede">Un <b>pronóstico</b> nos dice cómo estará el clima.</p>
      <p>Este dice que viene una tormenta. La familia se mete a la casa antes de que llegue.</p>
      <p>Las tormentas pueden traer viento fuerte, lluvia intensa y rayos. Cuando oigas un trueno, entra a un lugar cerrado.</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "Llega una tormenta",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "La luz del Sol calienta el suelo.", facts: () => [["ilumina", "el suelo abierto"]] },
  inSun0: { text: "Este está a la luz del sol.", facts: s => [['now', `${M.sun0(s.c)}°`], ["al mediodía", `${M.SUN0}°`]] },
  inShade0: { text: "Este está bajo una sombra.", facts: s => [['now', `${M.shade0(s.c)}°`], ["al mediodía", `${M.SHADE0}°`]] },
  sun1: { text: "El Sol brilla sobre las tres.", facts: () => [['morning', `${M.START1}° cada una`]] },
  sand1: { text: "Arena al sol.", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["al mediodía", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "Una roca al sol.", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["al mediodía", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "Agua al sol.", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["al mediodía", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "El Sol del mediodía brilla desde arriba.", facts: () => [["en el suelo abierto", `${M.OPEN2}°`]] },
  shade2: { text: "La sombra bloquea la luz del sol.", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "al sol"]] },
  spot2: { text: "El lugar bajo la sombra se queda más fresco.", facts: s => [['now', `${M.ground2(s.c)}°`], ["al sol", `${M.OPEN2}°`], ["a la sombra", `${M.UNDER2}°`]] },
  sky3: { text: "El cielo cambia de un día a otro.", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "El termómetro dice qué tan caliente está.", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `Una marca por cada día de ${M.MONTH4}.`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `Los días ${cap(M.most4)} fueron los más frecuentes.`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "Adentro es el lugar seguro durante una tormenta.", facts: () => [["entrar", "antes de la tormenta"]] },
  family5: { text: "Oyeron el pronóstico y se prepararon.", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "entrando"]] },
  storm5: { text: "Nubes oscuras, lluvia y rayos.", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "Un pronóstico nos dice el clima que viene.", facts: s => [['says', M.stage5(s.c)]] },
};
