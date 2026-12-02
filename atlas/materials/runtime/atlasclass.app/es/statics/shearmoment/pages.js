// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Fuerzas internas", sub: "lo que mantiene unida una viga por dentro",
    body: `
      <p class="lede">Las reacciones en los apoyos mantienen una viga en su lugar. Para diseñarla necesitamos saber qué le hace cada parte de la viga a la siguiente: las <b>cargas internas</b>.</p>
      <p>Corta la viga en cualquier sección. Cada segmento es un cuerpo en equilibrio, así que la cara del corte debe soportar lo que lo equilibra: una <b>fuerza normal</b> <i>N</i> a lo largo de la viga, una <b>fuerza cortante</b> <i>V</i> transversal a ella y un <b>momento flector</b> <i>M</i>. En la otra cara son iguales y opuestas (tercera ley de Newton).</p>
      <p>Esta es la viga del capítulo 4: ${PB.P} kN a ${PB.a} m, así que <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN y <i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN. Córtala en <i>x</i>, a la izquierda de la carga, y el segmento izquierdo da</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>No hay cargas horizontales, así que <i>N</i> = 0. La <b>convención de signos</b> habitual: en la cara derecha del segmento izquierdo, <i>V</i> positiva apunta hacia abajo y <i>M</i> positivo gira en sentido antihorario. Un momento positivo hace que la viga se curve hacia abajo, comprimiendo su parte superior y estirando la inferior.</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "Una viga cortada en una sección móvil",
  },
  {
    kicker: '6.1', title: "Diagramas de fuerza cortante y de momento", sub: "V(x) y M(x), dibujados",
    body: `
      <p class="lede">Repite el corte en cada <i>x</i> y grafica las respuestas. El <b>diagrama de fuerza cortante</b> y el <b>diagrama de momento</b> muestran de un vistazo dónde trabaja más la viga.</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>Una carga puntual hace que la fuerza cortante <b>salte</b> el valor de la carga: de +${f(PB.Ay, 0)} a ${f(PB.Ay - PB.P, 0)} kN. El momento sube en línea recta hasta su máximo, ${f(PB.Mmax, 0)} kN·m, justo bajo la carga, y vuelve a cero en el rodillo.</p>
      <p>El máximo está donde la fuerza cortante cambia de signo. No es casualidad; la página siguiente muestra por qué.</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "La viga sobre sus diagramas de V y M",
  },
  {
    kicker: '6.2', title: "Carga, fuerza cortante y momento", sub: "cada diagrama es la pendiente del siguiente",
    body: `
      <p class="lede">Equilibra una rebanada delgada d<i>x</i> de viga bajo una carga distribuida <i>w</i> (positiva hacia abajo) y salen dos relaciones:</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>La pendiente del diagrama de fuerza cortante es menos la carga; la pendiente del diagrama de momento es la fuerza cortante. Integrando: el cambio de <i>M</i> entre dos puntos es el área bajo el diagrama de <i>V</i> entre ellos.</p>
      <p>Una carga de ${UB.w} kN/m sobre la viga de ${UB.L} m: cada apoyo toma ${f(UB.R, 0)} kN, y</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>La fuerza cortante baja en línea recta y cruza el cero a la mitad del claro, así que ahí la pendiente del momento es cero: el máximo, <i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m. Compruébalo con el área: el triángulo de <i>V</i> de 0 a 3 m es ½(12)(3) = 18. Las cargas uniformes producen diagramas de momento parabólicos.</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "Una viga con carga uniforme y sus diagramas",
  },
  {
    kicker: '6.3', title: "Vigas en voladizo", sub: "curvatura negativa y un extremo empotrado",
    body: `
      <p class="lede">Una viga en <b>voladizo</b> está sostenida solo en un extremo, por un empotramiento (4.1). Los trampolines, los balcones y las alas de los aviones son voladizos.</p>
      <p>Corta este voladizo de ${CB.L} m en <i>x</i> y quédate con el segmento <i>derecho</i>: así las reacciones de la pared nunca intervienen. Solo actúa sobre él la carga de ${CB.P} kN en la punta:</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>El momento es negativo en toda la viga: la viga se <b>arquea hacia arriba</b>, estirando su parte superior. Es máximo en la pared, ${f(-CB.MA, 0)} kN·m, que es exactamente el momento que la pared debe aportar, y cero en la punta libre.</p>
      <p>Por eso los voladizos son más peraltados en su raíz, y por eso un ala es más gruesa donde se une al fuselaje.</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "Un voladizo y sus diagramas",
  },
  {
    kicker: '6.4', title: "Cables", sub: "solo tensión, así que la forma soporta la carga",
    body: `
      <p class="lede">Un cable no puede soportar fuerza cortante ni momento. Adopta la forma que permite que la tensión pura equilibre la carga. Bajo una carga repartida uniformemente a lo largo del claro, esa forma es una <b>parábola</b>.</p>
      <p>Corta el cable en su punto más bajo: ahí la tensión es horizontal, <i>T</i><sub>0</sub>. Los momentos respecto a una torre para la mitad del claro dan</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>La parte horizontal de la tensión es la misma en todo el cable; la parte vertical crece hacia las torres, donde cada una soporta la mitad del tablero.</p>
      ${tbl(['', 'value'], [["claro <i>L</i>, flecha <i>h</i>", `${CL.L} m, ${CL.h} m`], ["carga del tablero <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["vertical en cada torre, <i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>Si reduces la flecha a la mitad, el jalón horizontal se duplica: un cable estirado casi recto necesita una tensión enorme, como mostró el anillo del capítulo 2.</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Un cable de suspensión que carga un tablero",
  },
];

export const PLATES = {
  cut: { text: "Los dos segmentos y la fuerza cortante y el momento en sus caras de corte: iguales y opuestos.",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "La fuerza cortante salta en la carga puntual; el momento alcanza su máximo ahí.",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> máximo", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "Una línea recta de fuerza cortante y un momento parabólico, con su máximo donde la fuerza cortante es cero.",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["<i>M</i> máximo", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "Fuerza cortante constante; un momento que crece desde la punta hasta la pared.",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "El cable principal, sus péndolas y el tablero. El jalón horizontal es el mismo en todo el cable.",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["ángulo en la torre", `${f(CL.ang)}°`]] },
};
