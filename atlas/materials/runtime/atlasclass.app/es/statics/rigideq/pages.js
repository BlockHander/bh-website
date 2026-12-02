// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Equilibrio de un cuerpo rígido", sub: "las fuerzas y los momentos se equilibran",
    body: `
      <p class="lede">A una partícula solo le basta con que sus fuerzas se equilibren. Un cuerpo real también puede girar, así que necesita una condición más: los momentos también deben equilibrarse.</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>En un plano son tres ecuaciones: Σ<i>F</i><sub>x</sub> = 0, Σ<i>F</i><sub>y</sub> = 0 y Σ<i>M</i><sub>O</sub> = 0 respecto a cualquier punto O que quieras.</p>
      <p>Una carga de ${M.BM.P} kN descansa sobre una viga de ${M.BM.L} m con un apoyo fijo en A y un rodillo en B. Toma momentos respecto a A, para que las incógnitas de A desaparezcan:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>Con la carga a ${M.A_TEXT} m de A, <i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN y Σ<i>F</i><sub>y</sub> = 0 deja <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN. Si haces rodar la carga, como en la figura, el apoyo más cercano a ella siempre soporta más.</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "Una carga que rueda a lo largo de una viga",
  },
  {
    kicker: '4.1', title: "Apoyos y reacciones", sub: "un apoyo responde en las formas en que impide el movimiento",
    body: `
      <p class="lede">Un apoyo ejerce una fuerza en cada dirección en la que impide que el cuerpo se mueva, y un momento si impide que gire. Esas son las <b>reacciones</b>, las incógnitas del diagrama de cuerpo libre.</p>
      ${tbl(['support', 'unknowns', "lo que puede ejercer"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p>Un <b>rodillo</b> impide solo el movimiento hacia su superficie, así que da una fuerza normal a ella. Un <b>pasador</b> impide el deslizamiento en todos los sentidos pero deja que el elemento gire: dos componentes de fuerza. Un <b>empotramiento</b> impide también el giro, así que añade un momento. Un <b>cable</b> o un eslabón con pasadores en los extremos jala a lo largo de su propia línea.</p>
      <p>La dirección en que dibujes una incógnita no importa: una respuesta negativa solo significa que actúa en sentido contrario. Lo que importa es dibujar todas las reacciones que el apoyo puede dar, y ninguna que no pueda.</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "Cuatro apoyos y sus reacciones",
  },
  {
    kicker: '4.2', title: "Resolver en dos dimensiones", sub: "cuerpo libre y luego tres ecuaciones",
    body: `
      <p class="lede">La receta: libera el cuerpo, reemplaza cada apoyo por sus reacciones, descompón cada carga y luego escribe las tres ecuaciones, eligiendo un punto para los momentos que elimine tantas incógnitas como pueda.</p>
      <p>Esta viga lleva una carga de ${SB.P} kN en una pendiente 3-4-5 a ${SB.xP} m (<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN, <i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN) y ${SB.w} kN/m en sus últimos 3 m, que actúan como ${f(SB.W, 0)} kN a ${SB.xW} m (3.6).</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN hacia arriba`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN hacia arriba`], ["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN hacia la derecha`]])}
      <p>Comprueba con una cuarta ecuación, momentos respecto a B: −11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0. Se equilibra.</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "Una viga liberada y sus reacciones",
  },
  {
    kicker: '4.3', title: "Elementos de dos fuerzas", sub: "iguales, opuestas, a lo largo del elemento",
    body: `
      <p class="lede">Un elemento cargado solo en dos puntos, sin carga entre ellos, es un <b>elemento de dos fuerzas</b>. Para que esté en equilibrio, las dos fuerzas deben ser iguales, opuestas y estar a lo largo de la línea que une los dos puntos.</p>
      <p>Así que su dirección se conoce sin hacer ninguna cuenta y solo queda una incógnita: su magnitud. Los puntales, los eslabones y las barras de las armaduras son elementos de dos fuerzas.</p>
      <p>El puntal CD apuntala una viga de ménsula de ${BR.L} m que lleva ${BR.P} kN en su extremo. El puntal va a 45°, así que empuja la viga en D a lo largo de esa línea. Momentos respecto al pasador A de la viga:</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>da <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN, en compresión. El puntal soporta más del doble de la carga porque está sujeto más cerca de la pared que la carga.</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "Una ménsula apuntalada por un puntal de dos fuerzas",
  },
  {
    kicker: '4.4', title: "Elementos de tres fuerzas", sub: "tres fuerzas concurren en un punto",
    body: `
      <p class="lede">Si un cuerpo está en equilibrio bajo exactamente tres fuerzas, sus líneas de acción deben pasar todas por un mismo punto (o ser todas paralelas). De lo contrario, la tercera fuerza tendría un momento respecto al punto de concurrencia de las otras dos.</p>
      <p>La viga de ménsula AB es un elemento de tres fuerzas: la carga de ${BR.P} kN, la fuerza del puntal en D y la fuerza del pasador en A. La línea de la carga (<i>x</i> = 3 m) y la del puntal (<i>y</i> = <i>x</i> − 2) se cruzan en K (${BR.K.map(v => f(v, 0)).join(', ')}) m. Así que la fuerza del pasador en A debe apuntar a lo largo de AK, una pendiente de 1 en 3.</p>
      <p>Las ecuaciones coinciden: en la viga, Σ<i>F</i><sub>x</sub> = 0 da <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN y Σ<i>F</i><sub>y</sub> = 0 da <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN. Eso son ${f(BR.A, 2)} kN, que jalan A hacia adentro y hacia abajo, a lo largo de la línea de 3 a 1 que pasa por K.</p>
      <p>El pasador jala hacia abajo porque el puntal empuja hacia arriba con más fuerza que la carga hacia abajo.</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "Tres líneas de acción que se cruzan en K",
  },
  {
    kicker: '4.5', title: "Equilibrio en tres dimensiones", sub: "seis ecuaciones",
    body: `
      <p class="lede">En el espacio, ΣF = 0 y ΣM = 0 son tres ecuaciones cada una: seis en total. Un cuerpo sostenido por apoyos más generales (rótulas, cojinetes, bisagras) puede necesitar las seis.</p>
      <p>Una losa de ${PT.a} m × ${PT.b} m descansa sobre columnas en A (0, 0), B (${PT.a}, 0) y C (0, ${PT.b}) m, y lleva ${PT.P} kN en (${PT.x}, ${PT.y}) m. Todas las fuerzas son verticales, así que solo tres ecuaciones son útiles: Σ<i>F</i><sub>z</sub> y los momentos respecto a los ejes <i>x</i> y <i>y</i>, que pasan por A.</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>Si mueves la carga más allá de la línea BC, <i>A</i><sub>z</sub> saldría negativa: la columna A tendría que jalar la losa hacia abajo, y una columna que solo empuja dejaría que se volcara.</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "Una losa sobre tres columnas",
  },
  {
    kicker: '4.6', title: "Restricciones y determinación", sub: "suficientes apoyos, y los correctos",
    body: `
      <p class="lede">Tres ecuaciones pueden hallar tres incógnitas. Que las reacciones puedan hallarse solo con estática depende de cuántas sean y de cómo estén dispuestas.</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>Estáticamente indeterminada</b>: más reacciones que ecuaciones. Los apoyos adicionales son <b>redundantes</b>; hallar su parte requiere la rigidez de la viga (mecánica de materiales), no la estática.</p>
      <p><b>Con restricción impropia</b>: hay reacciones suficientes, pero todas son paralelas (o todas pasan por un punto), así que no pueden resistir todos los movimientos. Tres rodillos sobre una superficie plana dan tres fuerzas verticales y nada que impida que la viga ruede de lado, como muestra el empujoncito de la figura.</p>
      <p>Antes de resolver, cuenta las incógnitas y revisa que sus líneas puedan resistir el deslizamiento en ambos sentidos y el giro.</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "Tres vigas, tres tipos de apoyo",
  },
];

export const PLATES = {
  beam: { text: "La viga liberada: la carga y las dos reacciones de los apoyos. Sus fuerzas y sus momentos se equilibran.",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["carga en", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "Rodillo, pasador, empotramiento y cable, cada uno con las reacciones que puede dar.",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "Los apoyos reemplazados por sus reacciones: tres incógnitas, tres ecuaciones.",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "El puntal extraído: una fuerza en cada pasador, igual y opuesta, a lo largo de CD.",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN (compresión)`], ['angle', '45°']] },
  threeforce: { text: "Las tres fuerzas de la viga: la carga, el empuje del puntal y el jalón del pasador pasan todos por K.",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "Una losa con una carga y tres reacciones de las columnas, todas verticales.",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "Tres vigas: tres reacciones bien dispuestas, cinco reacciones y tres reacciones que son todas paralelas.",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
