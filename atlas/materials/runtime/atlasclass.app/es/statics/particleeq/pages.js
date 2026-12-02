// Chapter 2 of Statics, page by page: equilibrium of a particle (the free-body diagram, springs, cables and pulleys,
// coplanar force systems, a design load, and three-dimensional systems). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const R = M.RING, S = M.SPR, P = M.PUL, D = M.D3;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Equilibrio de una partícula", sub: "ΣF = 0",
    body: `
      <p class="lede">Un cuerpo está en <b>equilibrio</b> cuando está en reposo o se mueve con velocidad constante. Según la primera ley de Newton, eso ocurre exactamente cuando las fuerzas sobre él suman cero: <b>ΣF</b> = <b>0</b>.</p>
      <p>Cuando todas las fuerzas concurren en un punto, el cuerpo puede tratarse como una <b>partícula</b>. Aquí una caja de ${R.m} kg cuelga de un anillo sostenido por dos cables. Sobre el anillo actúan tres fuerzas: las dos tensiones de los cables y el peso de la caja, <i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N.</p>
      <p>El primer paso en todo problema de estática es el <b>diagrama de cuerpo libre</b>: dibuja el cuerpo solo, liberado de todo lo que lo toca, y dibuja cada fuerza que eso ejerce sobre él. Nada más. En la figura, las tres fuerzas del anillo salen de él.</p>
      <p>Un cable solo puede jalar, a lo largo de su propia longitud. Así que la dirección de cada tensión se conoce antes de hacer cualquier cuenta; solo su magnitud es desconocida. Dos incógnitas y, en un plano, dos ecuaciones: ΣF<sub>x</sub> = 0 y ΣF<sub>y</sub> = 0.</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "Un anillo y su diagrama de cuerpo libre",
  },
  {
    kicker: '2.1', title: "Resortes", sub: "F = ks",
    body: `
      <p class="lede">Un resorte elástico lineal jala hacia atrás con una fuerza proporcional a cuánto se estira (o empuja, si se comprime): <i>F</i> = <i>ks</i>.</p>
      <p><i>k</i> es la <b>rigidez</b> en N/m, y <i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> es la <b>deformación</b>: la longitud actual del resorte menos su longitud sin estirar.</p>
      <p>Se cuelga una carga de ${S.m} kg de un resorte con <i>k</i> = ${S.k} N/m y <i>l</i><sub>0</sub> = ${S.l0} m. En reposo, el resorte soporta todo el peso:</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>así que cuelga con una longitud de ${f(S.l, 3)} m. En la figura la carga se baja con la mano: mientras la mano todavía sostiene parte de ella (en azul), el resorte se estira menos. El estiramiento de un resorte mide su fuerza, y así funciona un dinamómetro.</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "Un resorte que soporta una carga",
  },
  {
    kicker: '2.2', title: "Cables y poleas", sub: "una polea cambia la dirección de una fuerza, no su valor",
    body: `
      <p class="lede">En estática los cables se consideran sin peso e inextensibles, y las poleas sin fricción. Entonces un cable soporta la <b>misma tensión</b> en todos sus puntos, aun cuando se curve sobre una polea.</p>
      <p>Un bloque de ${P.m} kg cuelga de un cable que pasa por una polea, así que la tensión es <i>T</i> = ${f(P.W)} N en ambos lados, sea cual sea el ángulo con que sale el extremo libre.</p>
      <p>El eje de la polea, en cambio, siente las dos tensiones. Con el extremo libre a un ángulo θ de la vertical, las dos suman</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "carga sobre el eje"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>Una polea que devuelve una cuerda directo sobre sí misma soporta el doble de carga. Para eso hay que diseñar su soporte.</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "Un cable sobre una polea sin fricción",
  },
  {
    kicker: '2.3', title: "Sistemas de fuerzas coplanares", sub: "dos ecuaciones, dos incógnitas",
    body: `
      <p class="lede">Volvamos al anillo. Con <i>x</i> hacia la derecha y <i>y</i> hacia arriba, escribe las componentes de cada fuerza e iguala ambas sumas a cero.</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>La primera da <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>; sustitúyela en la segunda:</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub> (cable de 30°)", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub> (cable de 45°)", `${f(R.T2)} N`]])}
      <p>Las dos tensiones resultan positivas, así que los dos cables de verdad jalan: las direcciones supuestas eran correctas. Una respuesta negativa significaría que un cable debe empujar, lo cual no puede.</p>
      <p>Dibujadas de punta a cola, tres fuerzas en equilibrio cierran un triángulo (a la derecha del montaje). Aquí cada tensión es menor que el peso, pero si aplanas los cables, la superan.</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "El triángulo de fuerzas del anillo",
  },
  {
    kicker: '2.4', title: "La mayor carga segura", sub: "qué cable falla primero",
    body: `
      <p class="lede">El diseño invierte la pregunta: dado lo que soporta cada cable, ¿qué tan pesada puede ser la caja que cuelga?</p>
      <p>Las ecuaciones de 2.3 son lineales, así que cada tensión es una fracción fija del peso: <i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i> y <i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>. Si cualquiera de los cables se rompe a ${M.CAP} N, el cable de 45° llega primero a ese valor:</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>Con esa carga el cable 1 soporta solo ${f(M.K1 * M.WMAX, 0)} N. En la figura la caja crece de 100 kg a 260 kg; después de ${f(M.MMAX, 0)} kg el cable de 45° se pone rojo.</p>
      <p>Revisa siempre cada elemento contra su propio límite: el que manda no siempre es el que parece más inclinado.</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "El montaje cargado hasta que un cable cede",
  },
  {
    kicker: '2.5', title: "Sistemas tridimensionales", sub: "tres ecuaciones, tres incógnitas",
    body: `
      <p class="lede">En el espacio, ΣF = 0 da tres ecuaciones, ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0, suficientes para tres tensiones desconocidas.</p>
      <p>Una caja de ${D.m} kg (<i>W</i> = ${f(D.W, 0)} N) cuelga del anillo O con cables a A (${D.A.join(', ')}) m, B (${D.B.join(', ')}) m y C (${D.C.join(', ')}) m. Escribe cada tensión como <i>T</i> por su vector unitario (capítulo 1.5): OA y OB miden 3 m, OC mide 5 m.</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>Así, <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>, luego <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>, y (20/9)<i>T</i><sub>A</sub> = 981 N:</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "Una caja colgada de tres cables",
  },
];

export const PLATES = {
  ring: { text: "El anillo, liberado: dos tensiones de cable a lo largo de los cables y el peso que cuelga abajo. Su suma es cero.",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "La fuerza del resorte es k por el estiramiento. Mientras una mano ayuda a sostener la carga, el resorte se estira menos.",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["estiramiento <i>s</i>", `${f(p.s, 3)} m`], ["fuerza del resorte <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "La tensión es la misma en ambos lados. El eje soporta su suma vectorial.",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["carga sobre el eje", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "Tres fuerzas en equilibrio, deslizadas de punta a cola, forman un triángulo cerrado.",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `Cada tensión crece en proporción a la carga. El cable de 45° llega primero a ${M.CAP} N.`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "Tres cables en el espacio sostienen el anillo. Cada tensión actúa a lo largo de su propio cable.",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};
