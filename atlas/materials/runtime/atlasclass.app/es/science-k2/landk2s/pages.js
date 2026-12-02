// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Tierra y agua", sub: "la Tierra siempre está cambiando",
    body: `
      <p class="lede">La lluvia cae sobre una colina. El agua corre hacia abajo.</p>
      <p>Se lleva pedacitos de arena y tierra. Terminan en el lago de abajo.</p>
      <p>El viento y el agua mueven la tierra, un poquito a la vez. Algunos cambios en la tierra son rápidos. Otros son muy lentos.</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "La lluvia lleva arena a un lago",
  },
  {
    kicker: "9.1 · 2.º grado", title: "Rápido y lento", sub: "minutos, o millones de años",
    body: `
      <p class="lede">Algunos cambios ocurren rápido. Un deslave puede pasar en minutos. Un volcán puede hacer erupción en horas.</p>
      <p>Algunos cambios son muy, muy lentos. Un río desgasta la roca, poco a poco.</p>
      <p>El río Colorado formó el Gran Cañón de esta manera. Tardó entre ${lo} y ${hi} millones de años, más o menos.</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "Un deslave y un cañón",
  },
  {
    kicker: "9.2 · 2.º grado", title: "El agua mueve la tierra", sub: "una colina de arena en una charola",
    body: `
      <p class="lede">Haz una colina de arena en una charola. Vierte ${M.POUR2} tazas de agua encima.</p>
      <p>El agua corre hacia abajo. Se lleva arena y la reparte al pie de la colina.</p>
      <p>El agua que se mueve, el viento y el hielo se llevan la tierra. Esto se llama <b>erosión</b>.</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "El agua arrastra una colina de arena",
  },
  {
    kicker: "9.3 · 2.º grado", title: "Frénala", sub: "plantas, muros y cercas",
    body: `
      <p class="lede">Una clase hace dos colinas. Una no tiene plantas. La otra sí. Las dos reciben la misma lluvia.</p>
      <p>La colina sin plantas perdió ${M.BARE3} tazas de arena. La colina con plantas perdió solo ${M.PLANTED3}.</p>
      <p>Las raíces sujetan la tierra en su lugar. Las personas también construyen muros, cercas y presas para frenar el viento y el agua.</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "Una colina sin plantas y una colina con plantas",
  },
  {
    kicker: "9.4 · 2.º grado", title: "Mapas de la tierra y el agua", sub: "mirar desde arriba",
    body: `
      <p class="lede">Un <b>mapa</b> es un dibujo de un lugar visto desde arriba.</p>
      <p>Muestra las formas de la tierra y del agua: ${M.FEATURES4.join(', ')}.</p>
      <p>La tierra es alta o plana. Un río es largo y delgado. Un lago tiene tierra por todos lados. El océano es enorme.</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "La tierra y el agua vistas desde arriba",
  },
  {
    kicker: "9.5 · 2.º grado", title: "Dónde hay agua", sub: "salada, dulce, sólida, líquida",
    body: `
      <p class="lede">Imagina toda el agua de la Tierra como ${M.DROPS5} gotas.</p>
      <p>Unas ${M.OCEAN_PCT} gotas están en el <b>océano</b>. El agua del océano es salada.</p>
      <p>El resto es sobre todo hielo y agua bajo la tierra. Solo un poquito está en los ríos y los lagos. Esa es agua dulce.</p>
      <p>El agua puede ser sólida, como el hielo y la nieve. Puede ser líquida, como la lluvia. El hielo tibio se derrite y se vuelve agua.</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "Dónde está el agua de la Tierra",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "La lluvia corre por ella.", facts: () => [] },
  lake0: { text: "La arena se asienta al fondo.", facts: () => [] },
  sand0: { text: "El agua que se mueve la lleva hacia abajo.", facts: () => [["granos dibujados", `${M.GRAINS0}`]] },
  slide1: { text: "Rápido: ocurre en minutos.", facts: () => [["qué tan rápido", 'minutes']] },
  canyon1: { text: "Lento: un río desgasta la roca.", facts: s => [["Gran Cañón", `entre ${lo} y ${hi} millones de años, más o menos`], ['shown', `${M.years1(s.c).toFixed(1)} millones de años`]] },
  tray2: { text: "Una colina de arena en un extremo.", facts: () => [] },
  water2: { text: "Se vierte sobre la colina.", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "Se la lleva y se reparte: erosión.", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "No hay raíces que sujeten la tierra.", facts: () => [["la arena arrastrada", `${M.BARE3} cups`]] },
  planted3: { text: "Las raíces sujetan la tierra en su lugar.", facts: () => [["la arena arrastrada", `${M.PLANTED3} cups`]] },
  washed3: { text: "Un grano por cada taza.", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "Tierra alta y tierra plana.", facts: () => [['shapes', "montaña, colina, terreno plano"]] },
  water4: { text: "Un río, un lago y el océano.", facts: s => [["nombrado ahora", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "La mayor parte del agua de la Tierra está en el océano salado.", facts: () => [['ocean', `cerca de ${M.OCEAN_PCT} de ${M.DROPS5}`], ["todo lo demás", `cerca de ${M.DROPS5 - M.OCEAN_PCT} de ${M.DROPS5}`]] },
  ice5: { text: "Agua sólida. Se derrite cuando hace calor.", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};
