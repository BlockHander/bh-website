// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Patrón, equilibrio y cómo mirar el arte", sub: "cómo organizan los artistas una imagen, y cómo hablamos de ella",
    body: `
      <p class="lede">Los artistas eligen dónde va cada cosa. Repiten algunas, equilibran otras y hacen que una destaque.</p>
      <p>Aquí crece un <b>patrón</b>: círculo, cuadrado, círculo, cuadrado. La pieza más nueva es roja.</p>
      <p>Este capítulo trata del patrón, el equilibrio y el énfasis, y después de cómo mirar una obra de arte y hablar de ella.</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: "Un patrón, pieza por pieza",
  },
  {
    kicker: "4.1 · Grados K–2", title: "Patrón", sub: "algo que se repite",
    body: `
      <p class="lede">Un <b>patrón</b> es algo que se repite: una figura, un color o una línea, una y otra vez.</p>
      <p>La parte que se repite es la <b>unidad</b>. El corchete azul la muestra.</p>
      <ul class="rules">
        <li><b>AB:</b> ${shapes('AB')}, y otra vez.</li>
        <li><b>ABB:</b> ${shapes('ABB')}, y otra vez.</li>
        <li><b>ABC:</b> ${shapes('ABC')}, y otra vez.</li>
      </ul>
      <p>Para saber qué sigue, busca la unidad. Cuando termina, empieza de nuevo. Así, cada fila continúa con ${M.SHAPE_OF.A}.</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: "Tres patrones y lo que sigue",
  },
  {
    kicker: "4.2 · Grados 1–3", title: "Simetría", sub: "dos mitades que coinciden",
    body: `
      <p class="lede">Una cosa tiene <b>simetría</b> cuando una mitad es el reflejo de la otra, como en un espejo.</p>
      <p>Si la doblas sobre el <b>eje de simetría</b>, las dos mitades encajan exactamente. Una mariposa, una cara y una hoja son casi simétricas.</p>
      <p>Mira cómo se despliega el ala roja. Tiene la misma forma y las mismas manchas que el ala azul, pero volteada.</p>
      <p>Una imagen con mitades que coinciden tiene <b>equilibrio simétrico</b>. Se siente tranquila y estable.</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: "Un ala se despliega para igualar a la otra",
  },
  {
    kicker: "4.3 · Grados 3–5", title: "Equilibrio asimétrico y radial", sub: "equilibrio sin mitades que coincidan",
    body: `
      <p class="lede">Una imagen puede sentirse equilibrada aunque sus dos mitades sean diferentes.</p>
      <p>El <b>equilibrio asimétrico</b> funciona como un sube y baja. Algo grande cerca del centro puede equilibrar algo pequeño lejos del centro. Aquí el bloque grande pesa ${M.BIG.w} y está a ${M.BIG.d} paso del centro. El bloque pequeño pesa ${M.SMALL.w}. Se equilibra cuando se desliza ${M.BALANCE_D} pasos hacia afuera.</p>
      <p>El <b>equilibrio radial</b> se extiende desde un centro, como los rayos de una rueda o los pétalos de una flor. Aquí ${M.PETALS} pétalos iguales giran alrededor de un centro.</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: "Un sube y baja y una flor",
  },
  {
    kicker: "4.4 · Grados 3–5", title: "Énfasis", sub: "el lugar a donde primero va tu mirada",
    body: `
      <p class="lede">El <b>énfasis</b> hace que una parte de una obra destaque. Esa parte es el <b>punto focal</b>.</p>
      <p>Aquí ${M.GRID[0] * M.GRID[1]} discos son iguales. Luego uno cambia de color y crece. Tu mirada va directo a él.</p>
      <p>Los artistas crean un punto focal haciendo que una cosa sea <b>diferente</b>: un color más brillante, un tamaño más grande, una figura distinta o un lugar hacia donde llevan las líneas.</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: "Uno que es diferente",
  },
  {
    kicker: "4.5 · Grados K–5", title: "Mirar el arte", sub: "describir, analizar, interpretar, juzgar",
    body: `
      <p class="lede">Hablar de arte lleva ${M.STEPS.length} pasos, uno a la vez.</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>Describe</b> solo lo que cualquiera puede ver: un círculo rojo, dos colinas azules, una casita. <b>Analiza</b> cómo están organizadas las partes: el sol está arriba a la derecha, las colinas se traslapan. <b>Interpreta</b> qué podría significar o cómo se siente: una mañana tranquila en el campo.</p>
      <p>Por último, <b>juzga</b> y da razones tomadas de la obra misma: “Se siente tranquila porque las figuras son sencillas y las líneas son casi todas horizontales”.</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: "Cuatro pasos para mirar",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: "Un patrón: la misma unidad una y otra vez.", facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', "círculo, cuadrado"]] },
  units: { text: "La unidad que se repite en cada fila.", facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: "Cuando la unidad termina, empieza de nuevo.", facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `Un patrón ${u}, mostrado ${M.REPEATS} veces.`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: "Una mitad de una figura simétrica.", facts: () => [['spots', '2']] },
  mirror: { text: "La misma mitad, volteada sobre la línea.", facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: "El eje de simetría: dobla aquí.", facts: () => [['halves', '2']] },
  seesaw: { text: "Queda nivelado cuando los dos lados se equilibran.", facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : "se inclina a la izquierda"]] },
  big: { text: "Pesado, cerca del centro.", facts: () => [['weight', `${M.BIG.w}`], ["pasos fuera", `${M.BIG.d}`]] },
  small: { text: "Ligero, más lejos.", facts: s => [['weight', `${M.SMALL.w}`], ["pasos fuera", M.smallD(s.c).toFixed(1)]] },
  radial: { text: "Partes organizadas alrededor de un centro.", facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: "Muchos iguales: ninguno destaca.", facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: "Diferente en color y tamaño: el punto focal.", facts: () => [["se distingue por", "color, tamaño"]] },
  artwork: { text: "Un paisaje para mirar.", facts: () => [['parts', "colinas, casa, sol"]] },
  steps: { text: "Describir, analizar, interpretar, juzgar.", facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};
