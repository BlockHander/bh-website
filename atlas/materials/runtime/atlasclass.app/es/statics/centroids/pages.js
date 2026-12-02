// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Centroides", sub: "donde un cuerpo se equilibra",
    body: `
      <p class="lede">Cada parte de un cuerpo tiene peso, pero para el equilibrio podemos reemplazarlo todo con una sola fuerza: el peso total, que actúa en el <b>centro de gravedad</b> <i>G</i>.</p>
      <p>En una placa plana de espesor y material uniformes, <i>G</i> es el <b>centroide</b> de su área, la posición promedio del área:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>Si cuelgas una placa de un pasador, gira hasta que <i>G</i> queda justo debajo del pasador, porque en cualquier otra posición su peso tendría un momento respecto a él. Traza la línea vertical, cuélgala de un segundo orificio y las dos líneas se cruzan en <i>G</i>.</p>
      <p>Esta placa en L tiene brazos de ${LP.a} m y ${LP.t} m de ancho. Divídela en la parte vertical (${f(LP.parts[0].A, 2)} m²) y la base (${f(LP.parts[1].A, 2)} m²):</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>y <i>ȳ</i> = ${f(LP.y, 3)} m por simetría. Ese punto está en el hueco de la esquina, fuera del metal: un centroide no tiene que estar dentro del cuerpo.</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "Una placa en L colgada de dos orificios",
  },
  {
    kicker: '8.1', title: "Centroides por integración", sub: "sumar franjas delgadas",
    body: `
      <p class="lede">Cuando el borde es curvo o inclinado, corta el área en franjas delgadas y deja que las sumas se vuelvan integrales:</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>Para un triángulo de base <i>b</i> y altura <i>h</i>, una franja a la altura <i>y</i> mide <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i> de ancho, así que d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>A un tercio de la altura, sea cual sea la forma del triángulo: las franjas anchas cerca de la base bajan el promedio.</p>
      <p>La misma integral para un semicírculo de radio <i>r</i> da <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> por encima de su diámetro. Los ingenieros rara vez integran dos veces: las tablas dan los centroides de las formas estándar y con ellos se construyen las áreas compuestas.</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "Un triángulo recorrido por una franja delgada",
  },
  {
    kicker: '8.2', title: "Áreas compuestas", sub: "figuras que ya conoces",
    body: `
      <p class="lede">La mayoría de las secciones se arman con rectángulos, triángulos y círculos. Encuentra el área y el centroide de cada uno, y luego calcula el promedio ponderado. Un hueco cuenta como un <b>área negativa</b>.</p>
      <p>Esta sección en T es un patín de ${TS.fw} × ${TS.ft} mm sobre un alma de ${TS.ww} × ${TS.wh} mm. Mide <i>ỹ</i> desde la base:</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>La simetría coloca a <i>x̄</i> en el eje central del alma. Las dos partes tienen áreas iguales, así que el centroide queda a la mitad entre los de ellas.</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "Una sección en T desarmada",
  },
  {
    kicker: '8.3', title: "Momento de inercia de un área", sub: "qué tan lejos está el área de un eje",
    body: `
      <p class="lede">Una viga resiste la flexión estirando y comprimiendo su material, y el material que está lejos del eje de flexión contribuye mucho más. La medida de eso es el <b>segundo momento de área</b>, o momento de inercia de área:</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>Cada franja cuenta con el cuadrado de su distancia <i>y</i> al eje. Para un rectángulo de <i>b</i> de ancho y <i>h</i> de alto, respecto al eje que pasa por su centroide:</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>Si pones un tablón de ${PK.b} × ${PK.h} mm acostado, <i>Ī</i> = ${e6(PK.flat)} mm⁴. Si lo paras sobre su canto, <i>Ī</i> = ${e6(PK.edge)} mm⁴: ${f(PK.edge / PK.flat, 0)} veces más, el cuadrado de 200/50. Por eso las viguetas de los pisos se colocan de canto.</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "Un tablón girado de plano a de canto",
  },
  {
    kicker: '8.4', title: "El teorema de los ejes paralelos", sub: "cómo trasladar un momento de inercia",
    body: `
      <p class="lede">Las tablas dan la <i>Ī</i> de cada figura respecto a su propio eje centroidal. Para trasladarla a un eje paralelo a una distancia <i>d</i>:</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p>El término <i>Ad</i>² nunca es negativo, así que <i>I</i> es la menor respecto al eje centroidal.</p>
      <p>La sección en T de 8.2, respecto a su propio eje centroidal a 80 mm de altura: cada parte está a ${f(Math.abs(WEB.d), 0)} mm de él.</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>La <i>Ī</i> propia del patín es pequeña, pero está lejos del eje: el término <i>Ad</i>² hace casi todo el trabajo.</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "La sección en T, parte por parte",
  },
  {
    kicker: '8.5', title: "Radio de giro", sub: "y por qué las vigas tienen forma de I",
    body: `
      <p class="lede">El <b>radio de giro</b> resume una sección en un solo número: la distancia a la que toda su área, reunida en una franja delgada, tendría la misma <i>I</i>.</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>Toma ${IB.A} mm² de acero. Como barra cuadrada maciza (${f(SQ.s)} mm por lado), <i>I</i> = ${e6(SQ.I)} mm⁴ y <i>k</i> = ${f(SQ.k)} mm. Con forma de viga I de ${IB.hw + 2 * IB.tf} mm de peralte, con patines de ${IB.bf} × ${IB.tf} mm y un alma de ${IB.tw} mm:</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>El mismo acero resiste ${f(IB.ratio)} veces más a la flexión, con <i>k</i> = ${f(IB.k)} mm. Los patines están donde el esfuerzo de flexión es mayor; el alma solo los mantiene separados.</p>
      <p>En mecánica de materiales, <i>k</i> también determina qué tan esbelta es una columna y, por tanto, qué tan fácil se pandea.</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "Una barra cuadrada transformada en una viga I",
  },
];

export const PLATES = {
  cg: { text: "Colgada de cualquiera de los dos orificios, la placa gira hasta que el centroide G queda bajo el pasador.",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "Una franja dA a la altura y; sumadas desde la base hasta la punta, su altura promedio es h/3.",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["ancho de la franja", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "La T como un alma y un patín, cada uno con su propio centroide; juntos, a 80 mm de altura.",
    facts: () => [['web', `${WEB.A} mm² a ${WEB.y} mm`], ['flange', `${FL.A} mm² a ${FL.y} mm`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "El eje no se mueve; al girar el tablón, su área se aleja de él.",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["de canto", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "El eje centroidal de cada parte y su distancia d al de la T.",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "La misma área de acero, con sus patines alejados del eje.",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
