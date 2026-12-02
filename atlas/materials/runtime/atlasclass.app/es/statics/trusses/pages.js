// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN (T)` : `${f(-v, 2)} kN (C)`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Armaduras", sub: "triángulos que sostienen un puente",
    body: `
      <p class="lede">Una <b>armadura</b> es un armazón de elementos rectos unidos en sus extremos. Hecha de triángulos, no puede cambiar de forma sin que un elemento se estire o se acorte, por lo que es ligera y muy rígida.</p>
      <p>La estática la analiza con dos suposiciones: las uniones son pasadores sin fricción y las cargas actúan solo en los nodos. Entonces cada elemento es un elemento de dos fuerzas (4.3): o lo jalan, en <b>tensión</b> (rojo), o lo empujan, en <b>compresión</b> (azul).</p>
      <p>Esta armadura Pratt cubre ${M.SPAN} m en cuatro paneles de ${M.PANEL} m, con ${M.DEPTH} m de peralte, y lleva ${M.CASE_A.L1} kN en cada nodo interior del tablero. Por simetría, cada apoyo toma ${f(A.R0, 0)} kN.</p>
      <p>Tiene <i>m</i> = ${M.MEMBERS.length} elementos y <i>j</i> = ${Object.keys(M.JOINTS).length} nodos. Cada nodo da dos ecuaciones, y <i>m</i> + 3 = 2<i>j</i> (${M.MEMBERS.length} + 3 = 16), así que las fuerzas en los elementos y las tres reacciones pueden hallarse solo con estática: la armadura es determinada.</p>
      <p>Cuerda inferior en tensión, cuerda superior en compresión: la armadura funciona como una viga peraltada (capítulo 6).</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "Una armadura Pratt bajo las cargas de su tablero",
  },
  {
    kicker: '5.1', title: "El método de los nodos", sub: "un pasador a la vez",
    body: `
      <p class="lede">Libera un nodo. Sus fuerzas concurren en el pasador, así que es una partícula (capítulo 2): dos ecuaciones, por lo que hay como máximo dos elementos desconocidos por nodo. Empieza donde eso se cumpla.</p>
      <p>En L<sub>0</sub> el apoyo empuja hacia arriba ${f(M.J0.R, 0)} kN, y concurren dos elementos: el montante extremo de 45° L<sub>0</sub>U<sub>1</sub> y la cuerda inferior L<sub>0</sub>L<sub>1</sub>. Supón ambos en tensión (jalando alejándose del pasador):</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>Así, <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN: negativa, por lo que el montante extremo está en <b>compresión</b>, ${f(-M.J0.L0U1, 2)} kN. Entonces <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN, en <b>tensión</b>.</p>
      <p>Pasa a un nodo donde queden solo dos incógnitas y repite. Todas las fuerzas:</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "El nodo L₀ y sus tres fuerzas",
  },
  {
    kicker: '5.2', title: "Elementos de fuerza cero", sub: "detéctalos antes de calcular",
    body: `
      <p class="lede">Algunos elementos no soportan nada bajo una carga dada. Dos reglas permiten hallarlos por inspección:</p>
      <p><b>1.</b> En un nodo sin carga con solo dos elementos que no son colineales, ambos son elementos de fuerza cero.</p>
      <p><b>2.</b> En un nodo sin carga con tres elementos, dos de ellos colineales, el tercero es un elemento de fuerza cero.</p>
      <p>Pon una sola carga de ${M.CASE_B.L2} kN a la mitad del claro. En L<sub>1</sub>, las dos cuerdas son colineales y no se aplica nada, así que la vertical U<sub>1</sub>L<sub>1</sub> soporta cero (regla 2). Lo mismo ocurre en L<sub>3</sub> y en U<sub>2</sub>, donde las dos cuerdas superiores son colineales: ${M.ZEROS_B.map(nm).join(', ')} no soportan nada.</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>No son inútiles: arriostran las cuerdas contra el pandeo y soportan carga en cuanto esta se mueve. Bajo las cargas del tablero de la página inicial, U<sub>1</sub>L<sub>1</sub> soporta ${f(M.kN(A, 'U1L1'), 0)} kN.</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "Elementos de fuerza cero bajo una sola carga",
  },
  {
    kicker: '5.3', title: "El método de las secciones", sub: "corta y toma momentos",
    body: `
      <p class="lede">Para hallar la fuerza de un elemento en el interior de una armadura, no avances nodo por nodo. Corta la armadura a través de ese elemento (y de otros dos a lo sumo) y trata cualquiera de las partes como un cuerpo rígido: tres ecuaciones (capítulo 4).</p>
      <p>Corta por el segundo panel. La parte izquierda lleva la reacción de ${f(A.R0, 0)} kN y la carga de ${M.CASE_A.L1} kN en L<sub>1</sub>. Elige puntos para los momentos donde se cruzan dos de las tres líneas desconocidas:</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>Cada ecuación dio una respuesta directa, los mismos valores que dan los nodos. La diagonal soporta la <b>fuerza cortante</b> del panel, 30 − 20 = 10 kN, así que necesita 10/sen 45° = ${f(M.SEC.U1L2, 2)} kN.</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "Una armadura cortada por un panel",
  },
  {
    kicker: '5.4', title: "Marcos y máquinas", sub: "elementos con tres o más fuerzas",
    body: `
      <p class="lede">Un <b>marco</b> o una <b>máquina</b> contiene al menos un elemento con fuerzas en tres o más puntos, o con cargas entre sus extremos. Sus elementos no son elementos de dos fuerzas, así que desármalo y aplica las tres ecuaciones a cada pieza.</p>
      <p>Los marcos están quietos y soportan cargas; las máquinas se mueven y convierten una fuerza de entrada en una fuerza de salida distinta. Las pinzas son una máquina.</p>
      <p>Aprieta cada mango con ${PL.F} N, a <i>a</i> = ${PL.a * 1000} mm del pasador. El tornillo está a <i>b</i> = ${PL.b * 1000} mm del pasador, del otro lado. Toma una mitad sola y sus momentos respecto al pasador:</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>Así, el agarre es de ${f(PL.grip, 0)} N, una ventaja mecánica de <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}. ΣF<sub>y</sub> = 0 en esa misma mitad muestra que el pasador soporta ${f(PL.pin, 0)} N, la fuerza de la mano y la del tornillo juntas.</p>
      <p>Las fuerzas entre las dos mitades, en el pasador y sobre el tornillo, son iguales y opuestas en cada una: dibújalas así en ambos diagramas de cuerpo libre.</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "Unas pinzas que aprietan un tornillo",
  },
];

export const PLATES = {
  truss: { text: "Cada elemento soporta un jalón (rojo, tensión) o un empujón (azul, compresión) a lo largo de su longitud.",
    facts: () => [["cuerda superior U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["cuerda inferior L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["montante extremo L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `${f(A.R0, 0)} kN cada una`]] },
  joints: { text: "Un pasador y las tres fuerzas sobre él: la reacción y las fuerzas de los dos elementos, que se equilibran.",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "Bajo una sola carga a la mitad del claro, las tres verticales no soportan nada.",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "La parte izquierda, liberada, se equilibra bajo la reacción, una carga y las fuerzas de los tres elementos cortados.",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "Cada mitad es una palanca respecto al pasador: una fuerza pequeña en el mango largo, una grande en la quijada corta.",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
