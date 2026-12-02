// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Momentos", sub: "el efecto de giro de una fuerza",
    body: `
      <p class="lede">Una fuerza puede empujar un cuerpo y también puede hacerlo girar. Su tendencia a hacer girar el cuerpo respecto a un punto O es su <b>momento</b> respecto a O.</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> es el <b>brazo de momento</b>: la distancia perpendicular de O a la <i>línea de acción</i> de la fuerza, no la distancia al punto donde se aplica la fuerza. Los momentos se miden en N·m, y en estática el sentido antihorario se cuenta como positivo.</p>
      <p>Un jalón de ${M.WR.F} N sobre una llave a ${M.WR.r} m del tornillo da ${f(M.WR.M90, 0)} N·m cuando es perpendicular al mango. Si se gira a 30° del mango, su línea de acción pasa más cerca del tornillo: <i>d</i> = ${M.WR.r} sen 30° = ${f(M.WR.r * 0.5, 3)} m y <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m.</p>
      <p>Una fuerza cuya línea pasa por O no tiene ningún momento respecto a O, por grande que sea.</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "Una fuerza sobre una llave y su brazo de momento",
  },
  {
    kicker: '3.1', title: "Teorema de Varignon", sub: "momentos por componentes",
    body: `
      <p class="lede">El momento de una fuerza respecto a un punto es igual a la suma de los momentos de sus componentes respecto a ese punto. Encontrar <i>d</i> suele ser difícil; encontrar las componentes casi nunca lo es.</p>
      <p>Una fuerza de ${VR.F} N actúa sobre una ménsula en A, a ${VR.x} m a la derecha y ${VR.y} m arriba del pasador O, a lo largo de una pendiente 3-4-5: <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N.</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N hacia arriba", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N hacia la derecha", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>total</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>La parte hacia arriba hace girar la ménsula en sentido antihorario; la parte hacia la derecha, en sentido horario. El total es ${f(VR.M, 0)} N·m en sentido antihorario, así que el brazo de momento de la fuerza misma debe ser ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m.</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "Una fuerza sobre una ménsula y sus dos componentes",
  },
  {
    kicker: '3.2', title: "El producto cruz", sub: "M = r × F en tres dimensiones",
    body: `
      <p class="lede">En 3D el momento es un vector: <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>, donde <b>r</b> va de O a cualquier punto de la línea de la fuerza. Apunta a lo largo del eje respecto al cual la fuerza tiende a hacer girar el cuerpo, según la regla de la mano derecha.</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>Una fuerza <b>F</b> = ${vec(CR.F)} N actúa en el extremo de un tubo doblado, <b>r</b> = (${CR.r.join(', ')}) m desde la pared en O:</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>Así, <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m, con magnitud de ${f(CR.Mm)} N·m. La pared debe resistir ese momento: tuerce el tubo respecto a <i>x</i> y lo flexiona respecto a <i>y</i> y <i>z</i>. El orden importa: <b>F</b> × <b>r</b> da el vector opuesto.</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "Una fuerza sobre un tubo doblado y su momento r × F",
  },
  {
    kicker: '3.3', title: "Momento respecto a un eje", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">Una puerta solo puede girar respecto a la línea de sus bisagras. Lo que importa no es el momento completo respecto a un punto, sino su parte a lo largo de ese eje.</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>Un empujón <b>F</b> = ${vec(AX.F)} N actúa sobre la manija en <b>r</b> = (${AX.r.join(', ')}) m desde la bisagra inferior; la línea de las bisagras es el eje <i>z</i>, <b>u</b> = <b>k</b>. El momento completo respecto al punto de la bisagra es <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m, pero solo su parte en <i>z</i> hace girar la puerta:</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>Esa es la parte <i>F</i><sub>y</sub> del empujón, perpendicular a la puerta, por los 0.9 m de la manija a las bisagras. <i>F</i><sub>x</sub> apunta directo a la línea de las bisagras y <i>F</i><sub>z</sub> corre paralela a ella: ninguna puede hacer girar la puerta. Las otras dos partes de <b>r</b> × <b>F</b> solo cargan las bisagras.</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "Un empujón sobre una puerta y su momento respecto a las bisagras",
  },
  {
    kicker: '3.4', title: "Pares", sub: "un efecto de giro puro",
    body: `
      <p class="lede">Un <b>par</b> son dos fuerzas de igual magnitud, sentido opuesto y líneas paralelas, separadas una distancia <i>d</i>. Suman fuerza cero, así que un par no puede empujar un cuerpo; solo puede hacerlo girar.</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>Dos manos empujan ${M.CPL.F} N cada una, en sentidos opuestos, sobre un volante de ${M.CPL.D} m de diámetro: <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m.</p>
      <p>Toma momentos respecto a cualquier punto y la respuesta es la misma: el momento de un par no depende de dónde lo midas. Es un <b>vector libre</b>. En la figura las manos dan toda la vuelta al aro, y el momento nunca cambia.</p>
      <p>Por eso un par puede moverse a cualquier lugar de un cuerpo sin cambiar su efecto, lo que usa la página siguiente.</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "Dos manos en un volante: un par",
  },
  {
    kicker: '3.5', title: "Sistemas equivalentes", sub: "muchas fuerzas, una resultante",
    body: `
      <p class="lede">Cualquier conjunto de fuerzas sobre un cuerpo puede reemplazarse por una fuerza <b>F</b><sub>R</sub> en un punto O más un par <b>M</b><sub>O</sub>, sin cambiar lo que siente el cuerpo:</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "momento respecto a O"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>suma</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>Así, <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN (${f(-EQ.FR, 0)} kN hacia abajo) y <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m (sentido horario).</p>
      <p>Con fuerzas paralelas el par puede eliminarse: desliza <b>F</b><sub>R</sub> a lo largo de la viga hasta que su propio momento respecto a O sea igual a <i>M</i><sub>O</sub>. Eso ocurre a <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m de O. Una sola fuerza de ${f(-EQ.FR, 0)} kN ahí hace exactamente lo mismo que las tres cargas.</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "Tres cargas reducidas a una sola fuerza",
  },
  {
    kicker: '3.6', title: "Cargas distribuidas", sub: "área y centroide",
    body: `
      <p class="lede">La nieve sobre un techo, el agua contra una presa, el peso propio de un piso: cargas repartidas a lo largo de una viga, descritas por una intensidad <i>w</i>(<i>x</i>) en kN/m.</p>
      <p>Su resultante es la carga total, el <b>área</b> bajo la curva de carga, y actúa a través del <b>centroide</b> de esa área:</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>Esta carga crece de cero hasta <i>w</i><sub>0</sub> = ${DL.w0} kN/m a lo largo de la viga de ${DL.L} m: un triángulo. Su área es ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN, y el centroide de un triángulo queda a dos tercios del camino hacia su extremo alto, a ${f(DL.xbar, 0)} m.</p>
      <p>Para hallar las reacciones en los apoyos, esa única fuerza de ${f(DL.F)} kN es todo lo que necesitas. (Para lo que sucede dentro de la viga, el capítulo 6 mantiene la carga distribuida.)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "Una carga triangular y su resultante",
  },
];

export const PLATES = {
  wrench: { text: "El brazo de momento se mide perpendicular a la línea de acción de la fuerza. Al girar la fuerza hacia el mango, el brazo y el momento disminuyen.",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["ángulo con el mango", `${f(w.th, 0)}°`], ["brazo <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "La fuerza y sus dos componentes. El brazo de momento de cada componente es simplemente una coordenada de A.",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "El vector de momento es perpendicular a r y a F, a lo largo del eje respecto al cual la fuerza haría girar el tubo.",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "Solo la parte del empujón perpendicular a la puerta, a cierta distancia de la línea de las bisagras, hace girar la puerta.",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["respecto a la línea de las bisagras", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "Fuerzas iguales y opuestas con líneas paralelas. Estén donde estén las manos, el momento es F por la distancia entre ellas.",
    facts: () => [["cada mano", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "Tres cargas, una resultante: la misma fuerza total y el mismo momento respecto a O.",
    facts: () => [["<i>F</i><sub>R</sub>", `${f(-EQ.FR, 0)} kN hacia abajo`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["actúa en", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "Una carga repartida a lo largo de la viga. Su resultante es el área bajo ella, a través del centroide del área.",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
