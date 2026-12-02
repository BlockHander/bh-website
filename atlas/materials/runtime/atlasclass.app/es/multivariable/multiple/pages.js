// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Integrales múltiples", sub: "el volumen, una columna a la vez",
    body: `
      <p class="lede">Una integral simple suma franjas delgadas para obtener un área. Una <b>integral doble</b> suma columnas delgadas para obtener un volumen, y una <b>integral triple</b> suma cajitas diminutas que llenan un sólido.</p>
      <p>La figura levanta columnas sobre una cuadrícula cuadrada bajo un techo curvo, cada una tan alta como el techo en su centro. A medida que la cuadrícula se hace más fina, su volumen total se acerca al volumen bajo la superficie.</p>
      <p>El capítulo muestra cómo calcular estas sumas de forma exacta. Se anida una integral simple dentro de otra. Se cambia a coordenadas polares, cilíndricas o esféricas cuando la región es redonda. Se cambian las variables en general con el jacobiano. En el camino, las mismas integrales dan la masa y los centros de masa.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 135, 24, 20), lit: 'bCols', look: {}, scene: 'boxes',
    fig: "Columnas bajo una superficie",
  },
  {
    kicker: '5.1', title: "Integrales dobles sobre rectángulos", sub: "Sumas de Riemann y el teorema de Fubini",
    body: `
      <p class="lede">Corta el rectángulo <i>R</i> en cuadritos de área Δ<i>A</i>, levanta sobre cada uno una columna de altura <i>f</i>(<i>x</i>, <i>y</i>) y suma. El límite es la <b>integral doble</b>, el volumen bajo la superficie:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dA = \lim \sum f(x_i, y_j)\,\Delta A`)}</div>
      <p>Para <i>f</i> = 4 − <i>x</i>²/2 − <i>y</i>²/4 en [0, 2] × [0, 2], con cada columna medida en su centro:</p>
      ${rows(['grid', ...M.NS.slice(0, 4).map(n => `${n} × ${n}`)], [['sum', ...M.NS.slice(0, 4).map(n => f(M.mid(n), 4))]])}
      <p>El <b>teorema de Fubini</b> da el valor exacto. Integra en <i>y</i> con <i>x</i> fija, y luego integra el resultado en <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int_0^2 f\,dy &= \tfrac{22}{3} - x^2 \\ \int_0^2 \left(\tfrac{22}{3} - x^2\right) dx &= \tfrac{44}{3} - \tfrac83 = ${M.V1} \end{aligned}`)}</div>
      <p>En un rectángulo, cualquiera de los dos órdenes da la misma respuesta.</p>`,
    cam: cam('boxes', [1, 1, 1.7], 120, 22, 19), lit: 'bSurf', look: {}, scene: 'boxes',
    fig: "n × n columnas, acercándose a 12",
  },
  {
    kicker: '5.2', title: "Integrales dobles sobre regiones generales", sub: "los límites siguen la frontera",
    body: `
      <p class="lede">Cuando la región <i>D</i> no es un rectángulo, los límites interiores se vuelven funciones. Aquí <i>D</i> está entre la parábola <i>y</i> = <i>x</i>²/2 y la recta <i>y</i> = <i>x</i>, que se cortan en <i>x</i> = 0 y <i>x</i> = 2.</p>
      <p>Fija <i>x</i>. El corte a través de <i>D</i> va de <i>y</i> = <i>x</i>²/2 hasta <i>y</i> = <i>x</i>, y su área bajo el techo <i>z</i> = 1 + <i>y</i> es</p>
      <div class="eq">${tex(String.raw`A(x) = \int_{x^2/2}^{x} (1 + y)\,dy = x - \frac{x^4}{8}`)}</div>
      <p>Al barrer <i>D</i> con el corte rojo se suma el volumen:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \left(x - \frac{x^4}{8}\right) dx = 2 - \frac{32}{40} = ${M.V2}`)}</div>
      <p>La misma región leída en el otro sentido es 0 ≤ <i>y</i> ≤ 2 con <i>y</i> ≤ <i>x</i> ≤ √(2<i>y</i>). Invertir el orden de integración significa volver a dibujar los límites a partir de la gráfica. Copiarlos no funciona. Con <i>f</i> = 1 la integral es simplemente el área de <i>D</i>, aquí 2/3.</p>`,
    cam: cam('iter', [1, 1, 0.8], 150, 26, 13), lit: 'iSlice', look: {}, scene: 'iter',
    fig: "Un corte que barre D",
  },
  {
    kicker: '5.3', title: "Integrales dobles en coordenadas polares", sub: "dA = r dr dθ",
    body: `
      <p class="lede">Una región redonda es más fácil de cortar con circunferencias y rayos. Una caja polar de <i>r</i> a <i>r</i> + Δ<i>r</i> y de θ a θ + Δθ tiene un área cercana a <i>r</i> Δ<i>r</i> Δθ. Es más ancha mientras más lejos está, y de ahí viene la <i>r</i> extra:</p>
      <div class="eq">${tex(String.raw`\iint_D f\,dA = \int_\alpha^\beta \int_a^b f(r\cos\theta,\ r\sin\theta)\,r\,dr\,d\theta`)}</div>
      <p>El volumen bajo <i>z</i> = 2 − <i>r</i>²/2 sobre el disco <i>r</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^2 \left(2 - \frac{r^2}{2}\right) r\,dr\,d\theta \\ &= 2\pi\Big[r^2 - \frac{r^4}{8}\Big]_0^2 = 4\pi \end{aligned}`)}</div>
      ${rows(["cajas polares", ...M.WEDGES.map(([a, b]) => `${a * b}`)], [['sum', ...M.WEDGES.map(w => f(M.wedgeSum(w), 3))]])}
      <p>El valor exacto es 4π ≈ ${f(M.V3, 3)}. Las coordenadas polares también resuelven una integral famosa. ∬ e<sup>−(<i>x</i>²+<i>y</i>²)</sup> <i>dA</i> sobre todo el plano es π, así que ∫ e<sup>−<i>x</i>²</sup> <i>dx</i> sobre toda la recta es √π.</p>`,
    cam: cam('polar', [0, 0, 0.6], 135, 34, 15), lit: 'pWedges', look: {}, scene: 'polar',
    fig: "Cajas polares bajo un paraboloide",
  },
  {
    kicker: '5.4', title: "Masa y centro de masa", sub: "integrales con una densidad",
    body: `
      <p class="lede">Una placa delgada con densidad ρ(<i>x</i>, <i>y</i>) (masa por unidad de área) tiene masa ∬ ρ <i>dA</i>. Su <b>centro de masa</b>, el punto sobre el que se equilibra, promedia <i>x</i> y <i>y</i> ponderadas por la densidad:</p>
      <div class="eq">${tex(String.raw`\bar x = \frac{1}{m}\iint_D x\,\rho\,dA, \qquad \bar y = \frac{1}{m}\iint_D y\,\rho\,dA`)}</div>
      <p>El triángulo 0 ≤ <i>y</i> ≤ 2 − <i>x</i>, con ρ = 1 + <i>x</i>, es más denso hacia la derecha. En la figura eso se ve como grosor:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m &= \int_0^2 (1 + x)(2 - x)\,dx = \tfrac{10}{3} \\ \iint x\rho\,dA &= \tfrac83, \qquad \iint y\rho\,dA = 2 \end{aligned}`)}</div>
      <p>Así, (<i>x̄</i>, <i>ȳ</i>) = (8/10, 6/10) = (${M.XBAR}, ${M.YBAR}). Con densidad uniforme se equilibraría en el centroide (2/3, 2/3). La masa extra de la derecha jala el punto de equilibrio hacia la derecha y, como el lado derecho es angosto, un poco hacia abajo.</p>`,
    cam: cam('mass', [0.9, 0.9, 0.7], 140, 26, 11), lit: 'mBal', look: {}, scene: 'mass',
    fig: "Una placa sobre un alfiler",
  },
  {
    kicker: '5.5', title: "Integrales triples", sub: "sumar un sólido",
    body: `
      <p class="lede">Una <b>integral triple</b> suma <i>f</i>(<i>x</i>, <i>y</i>, <i>z</i>) Δ<i>V</i> sobre cajitas diminutas que llenan un sólido <i>E</i>. Con <i>f</i> = 1 es el volumen de <i>E</i>, y con una densidad es la masa. Se calcula como tres integrales simples anidadas, con los límites tomados del sólido.</p>
      <p>El tetraedro que recorta del primer octante el plano <i>x</i> + <i>y</i> + <i>z</i> = 2:</p>
      <div class="eq">${tex(String.raw`V = \int_0^2\!\!\int_0^{2-x}\!\!\int_0^{2-x-y} dz\,dy\,dx = \frac43`)}</div>
      <p>La figura toma el orden con <i>dz</i> al final. A la altura <i>z</i>, la sección transversal es el triángulo <i>x</i> + <i>y</i> ≤ 2 − <i>z</i>, con área (2 − <i>z</i>)²/2. Al apilar los cortes se obtiene</p>
      <div class="eq">${tex(String.raw`V = \int_0^2 \frac{(2 - z)^2}{2}\,dz = \frac{8}{6} = \frac43`)}</div>
      <p>Una integral triple tiene seis órdenes posibles, y todos dan la misma respuesta. Elige el que tenga los límites más sencillos.</p>`,
    cam: cam('triple', [0.8, 0.8, 0.8], 135, 24, 13), lit: 'tSlice', look: {}, scene: 'triple',
    fig: "Un corte a través del tetraedro",
  },
  {
    kicker: '5.6', title: "Coordenadas cilíndricas y esféricas", sub: "sólidos redondos, cajas redondas",
    body: `
      <p class="lede">Las coordenadas <b>cilíndricas</b> son las coordenadas polares más una altura: (<i>r</i>, θ, <i>z</i>), con <i>dV</i> = <i>r</i> <i>dz</i> <i>dr</i> <i>d</i>θ. Las coordenadas <b>esféricas</b> usan la distancia ρ desde el origen, el ángulo φ medido desde el eje <i>z</i> positivo y el mismo θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x &= \rho\sin\varphi\cos\theta \\ y &= \rho\sin\varphi\sin\theta \\ z &= \rho\cos\varphi \\ dV &= \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \end{aligned}`)}</div>
      <p>La caja esférica roja muestra de dónde sale ρ² sen φ. Sus lados miden aproximadamente Δρ, ρ Δφ y ρ sen φ Δθ.</p>
      <p>El cono de helado dentro de la esfera ρ = 2 y arriba del cono φ = π/4 es una caja en coordenadas esféricas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} V &= \int_0^{2\pi}\!\!\int_0^{\pi/4}\!\!\int_0^2 \rho^2\sin\varphi\,d\rho\,d\varphi\,d\theta \\ &= \frac{16\pi}{3}\left(1 - \frac{\sqrt2}{2}\right) \end{aligned}`)}</div>
      <p>Eso es aproximadamente ${f(M.V6, 3)}. Si φ llega hasta π, la misma integral da la bola completa, 32π/3 ≈ ${f(M.BALL, 2)}.</p>`,
    cam: cam('sph', [0, 0, 1.1], 135, 22, 14), lit: 'sBox', look: {}, scene: 'sph',
    fig: "Un cono de helado y una caja esférica",
  },
  {
    kicker: '5.7', title: "Cambio de variables", sub: "el jacobiano",
    body: `
      <p class="lede">Una sustitución <i>x</i> = <i>x</i>(<i>u</i>, <i>v</i>), <i>y</i> = <i>y</i>(<i>u</i>, <i>v</i>) estira las áreas pequeñas por el valor absoluto del <b>jacobiano</b>:</p>
      <div class="eq">${tex(String.raw`\iint_R f\,dx\,dy = \iint_S f\,\left|\frac{\partial(x,y)}{\partial(u,v)}\right| du\,dv`)}</div>
      <p>Para <i>x</i> = 2<i>u</i> + <i>v</i>, <i>y</i> = <i>u</i> − <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{\partial(x,y)}{\partial(u,v)} = \begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix} = -3`)}</div>
      <p>El cuadrado unitario del plano <i>u</i>, <i>v</i> se transforma en el paralelogramo con vértices (0, 0), (2, 1), (3, 0) y (1, −1). Su área es 3, y cada celda azul de área 1/16 cae sobre una celda roja de área 3/16. Por lo tanto</p>
      <div class="eq">${tex(String.raw`\iint_R x\,dA = \int_0^1\!\!\int_0^1 (2u + v)\cdot 3\,du\,dv = ${M.XINT}`)}</div>
      <p>Las coordenadas polares también son un cambio de variables. Para <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sen θ, el jacobiano es <i>r</i>, que es la <i>r</i> de <i>r</i> <i>dr</i> <i>d</i>θ.</p>`,
    cam: cam('jac', [1.4, 0, 0.5], 165, 40, 11), lit: 'jCell', look: {}, scene: 'jac',
    fig: "El cuadrado unitario, con su área multiplicada por el jacobiano",
  },
];

export const PLATES = {
  bSurf: { text: "El techo z = 4 − x²/2 − y²/4 sobre el cuadrado [0, 2] × [0, 2]. El volumen bajo él es 12.", facts: () => [['f(0, 0)', '4'], ['f(2, 2)', '1']] },
  bCols: { text: "Una columna por cuadrito, tan alta como el techo en el centro del cuadrito. Su total es una suma de Riemann.", facts: s => { const n = M.NS[s.boxes]; return [['grid', `${n} × ${n}`], ['sum', f(M.mid(n), 4)], ['error', f(M.mid(n) - M.V1, 4)]]; } },
  iRegion: { text: "D: entre la parábola y = x²/2 abajo y la recta y = x arriba, para 0 ≤ x ≤ 2.", facts: () => [['area', '2/3']] },
  iSurf: { text: "El techo z = 1 + y, solo sobre D.", facts: () => [['volume', '6/5 = 1.2']] },
  iSlice: { text: "El corte a una x fija: y va de x²/2 a x. Su área A(x) es la integral interior, y el volumen es ∫ A(x) dx.", facts: s => [['x', f(s.iter)], ["y desde", `${f(M.LO(s.iter))} to ${f(M.HI(s.iter))}`], ['A(x)', f(M.A2(s.iter), 4)]] },
  pSurf: { text: "z = 2 − r²/2, un casquete de paraboloide que toca el piso en r = 2.", facts: () => [['volume', `4π ≈ ${f(M.V3, 4)}`]] },
  pWedges: { text: "Cajas polares: anillos cortados en cuñas. Cada una tiene área r Δr Δθ en su radio medio, así que las exteriores son mayores.", facts: s => { const w = M.WEDGES[s.polar]; return [["cuñas × anillos", `${w[0]} × ${w[1]}`], ['sum', f(M.wedgeSum(w), 4)]]; } },
  mPlate: { text: "La placa triangular, dibujada con 0.25 de grosor por unidad de densidad: densidad 1 en el borde izquierdo, 3 en la punta derecha.", facts: () => [['mass', `10/3 ≈ ${f(M.MASS, 3)}`]] },
  mBal: { text: "El centro de masa, donde un alfiler sostiene la placa horizontal. Se mece un poco y se mantiene arriba.", facts: () => [['x̄', '(8/3)/(10/3) = 0.8'], ['ȳ', '2/(10/3) = 0.6']] },
  mCen: { text: "El centroide, el punto de equilibrio con densidad uniforme: el promedio de los vértices, (2/3, 2/3).", facts: () => [['centroid', '(0.667, 0.667)']] },
  tTet: { text: "El tetraedro con vértices (0, 0, 0), (2, 0, 0), (0, 2, 0) y (0, 0, 2).", facts: () => [['volume', '(1/6)·2³ = 4/3']] },
  tSlice: { text: "El corte a la altura z: el triángulo x + y ≤ 2 − z en el primer cuadrante.", facts: s => [['z', f(s.triple)], ['area', f(M.slice5(s.triple), 4)]] },
  sCone: { text: "El cono de helado: el cono φ = π/4 abajo, cubierto por la esfera ρ = 2.", facts: () => [['volume', f(M.V6, 4)], ["fracción de la bola", f(M.V6 / M.BALL, 4)]] },
  sBox: { text: "Una caja limitada por dos esferas, dos conos y dos semiplanos. Su volumen es aproximadamente ρ² sen φ Δρ Δφ Δθ.", facts: () => [["ρ desde", "1.3 a 1.7"], ["φ desde", "0.42 a 0.67"]] },
  sRho: { text: "La recta del origen a la esquina lejana de la caja: su longitud es ρ, su ángulo medido desde +z es φ, y el ángulo de su sombra sobre el piso es θ.", facts: s => [['θ', f(s.sph % (2 * Math.PI))]] },
  jSquare: { text: "El cuadrado unitario del plano u, v, dibujado sobre el plano x, y para distinguir uno del otro.", facts: () => [['area', '1']] },
  jImage: { text: "La imagen del cuadrado bajo x = 2u + v, y = u − v: un paralelogramo con área 3 = |J| veces la del cuadrado.", facts: () => [['corners', '(0, 0), (2, 1), (3, 0), (1, −1)'], ['area', '3']] },
  jCell: { text: "Una celda pequeña y su imagen. Una transformación lineal estira todas las celdas por el mismo factor, |J| = 3.", facts: s => [['cell', `${s.jac + 1} de 16`], ['area', '1/16 → 3/16']] },
};
