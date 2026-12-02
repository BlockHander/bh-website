// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Derivadas", sub: "la pendiente en un punto",
    body: `
      <p class="lede">Una derivada mide qué tan rápido cambia una función en una sola entrada: la pendiente de su gráfica en un punto.</p>
      <p>La gráfica de arriba es <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>. La recta roja toca la curva con la misma inclinación que ella: es la <b>recta tangente</b>. La gráfica de abajo traza la pendiente de la tangente en cada <i>x</i>. Es una función nueva, la <b>derivada</b>, <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1.</p>
      <p>Donde <i>f</i> sube, <i>f</i> ′ es positiva. Donde <i>f</i> baja, <i>f</i> ′ es negativa. En el máximo y en el mínimo, <i>x</i> = ±1, la tangente es horizontal y <i>f</i> ′ = 0.</p>
      <p>Este capítulo define la derivada como un límite, la estima a partir de datos, encuentra dónde no existe y construye las reglas que la obtienen sin usar un límite.</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "Una función y su derivada",
  },
  {
    kicker: '2.1', title: "Razones de cambio", sub: "de la secante a la tangente",
    body: `
      <p class="lede">Un carrito está en <i>s</i>(<i>t</i>) = <i>t</i>² metros después de <i>t</i> segundos. ¿Qué tan rápido va en <i>t</i> = ${SA} s?</p>
      <p>La <b>razón de cambio promedio</b> en [${SA}, ${SA} + <i>h</i>] es la pendiente de la <b>recta secante</b> que pasa por <i>P</i> y <i>Q</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>velocidad promedio (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>Cuando <i>h</i> → 0, <i>Q</i> se desliza hacia <i>P</i>, la secante se convierte en la tangente y los promedios se acercan a ${M.ds(SA)}. La <b>razón de cambio instantánea</b> en <i>t</i> = ${SA} es ${M.ds(SA)} m/s, la pendiente de la tangente en <i>P</i>.</p>
      <p>Las unidades de una razón son unidades de salida por unidad de entrada: aquí, metros por segundo.</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "La secante se convierte en la tangente",
  },
  {
    kicker: '2.2', title: "La derivada", sub: "un límite de cocientes de diferencias",
    body: `
      <p class="lede">La derivada de <i>f</i> en <i>x</i> = <i>a</i> es el límite de las pendientes de las secantes, si ese límite existe:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>Las dos formas son el mismo límite, con <i>x</i> = <i>a</i> + <i>h</i>. Cuando existe, <i>f</i> es <b>derivable</b> en <i>a</i>.</p>
      <p>Si dejas variar <i>a</i>, <i>f</i> ′ es una función. Para <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>, desarrolla y cancela la <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>), <i>y</i> ′, <i>dy</i>/<i>dx</i> y (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) la nombran. En <i>x</i> = ${PA}, <i>f</i> ′(${PA}) = ${M.dg(PA)}, así que la recta tangente ahí es ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}.</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ grafica la pendiente de f",
  },
  {
    kicker: '2.3', title: "Estimación de derivadas", sub: "a partir de una tabla de valores",
    body: `
      <p class="lede">A partir de una tabla, una derivada solo se puede estimar, con la pendiente de una secante entre las lecturas más cercanas. Una taza de café se enfría; para estimar <i>T</i> ′(${C.at}), usa las lecturas a cada lado de <i>t</i> = ${C.at}:</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>En contexto: en <i>t</i> = ${C.at} min la temperatura baja a unos ${f(-M.ESTIMATE, 1)} °C por minuto. Unidades: las de <i>T</i> entre las de <i>t</i>.</p>
      <p>En azul, el <b>cociente de diferencias simétrico</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> se acerca a la tangente verdadera, de pendiente ${f(M.dT(C.at))}.</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "Estimación de T′(7)",
  },
  {
    kicker: '2.4', title: "Derivabilidad y continuidad", sub: "donde falla la derivada",
    body: `
      <p class="lede">Si <i>f</i> es derivable en <i>a</i>, entonces <i>f</i> es continua en <i>a</i>. El recíproco es falso.</p>
      <p>Una derivada necesita que las pendientes de las secantes por la izquierda (azul) y por la derecha (rojo) se acerquen al <b>mismo número finito</b>. En <i>x</i> = 0:</p>
      <table class="data">
        <tr><th></th><th>izquierda</th><th>derecha</th></tr>
        <tr><td>esquina, |<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>cúspide, <i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>tangente vertical, <i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>salto</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>Las tres primeras son continuas en 0 pero no derivables ahí; el salto ni siquiera es continuo.</p>
      <p><b>Una unión.</b> <i>g</i>(<i>x</i>) = <i>x</i>² para <i>x</i> ≤ ${M.PIECE.at}, 2<i>x</i> − 1 para <i>x</i> > ${M.PIECE.at}. Ambas partes dan ${M.PIECE.left(M.PIECE.at)} en <i>x</i> = ${M.PIECE.at}, así que <i>g</i> es continua; las pendientes ${M.PIECE.dleft(M.PIECE.at)} y ${M.PIECE.dright(M.PIECE.at)} coinciden, así que <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}. Comprueba primero la continuidad: sin ella, que las pendientes coincidan no significa nada.</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "Secantes izquierda y derecha en x = 0",
  },
  {
    kicker: '2.5', title: "La regla de la potencia", sub: "baja el exponente y réstale uno",
    body: `
      <p class="lede">Para cualquier número real <i>n</i>, ${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}.</p>
      <p><b>Por qué, para <i>n</i> = 3.</b> Aumenta un cubo de lado <i>x</i> en Δ<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>Las tres losas rojas son el 3<i>x</i>²Δ<i>x</i>; las barras azules y la esquina negra se reducen más rápido que Δ<i>x</i>. En <i>x</i> = ${M.CUBE.x} el volumen crece a ${M.cubeSlope} unidades cúbicas por unidad de lado.</p>
      <p>Reescribe primero las raíces y los recíprocos como potencias:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>como potencia</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>El exponente debe ser constante: 2<sup><i>x</i></sup> no es una función potencia.</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³, desarmado",
  },
  {
    kicker: '2.6', title: "Sumas y múltiplos constantes", sub: "deriva término por término",
    body: `
      <p class="lede">Las derivadas pasan a través de sumas, diferencias y factores constantes, y una constante sola tiene derivada 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>En la figura, <i>u</i> = <i>x</i>²/2 (azul) tiene pendiente <i>x</i> y <i>v</i> = 3 − <i>x</i> (gris) tiene pendiente −1. En cada <i>x</i> la pendiente de <i>u</i> + <i>v</i> (negro) es su suma, <i>x</i> − 1. La constante 3 eleva a <i>v</i> sin inclinarla.</p>
      <p><b>Ejemplo.</b> Término por término:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>así que <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}. El −2 no aporta nada.</p>
      <p>Separa primero: (<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup> tiene derivada 1 − 3/<i>x</i>².</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "Las pendientes se suman",
  },
  {
    kicker: '2.7', title: "Seno, coseno, eˣ y ln x", sub: "cuatro derivadas que debes conocer",
    body: `
      <p class="lede">Con <i>x</i> en radianes:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sen <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sen <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>Arriba.</b> El punto azul traza la pendiente de sen <i>x</i> y dibuja cos <i>x</i>: 1 en <i>x</i> = 0, 0 en los máximos, −1 en ±π.</p>
      <p><b>Abajo.</b> <i>e</i><sup><i>x</i></sup> es su propia derivada: su pendiente es igual a su altura (línea discontinua). ln <i>x</i> es su imagen especular respecto a <i>y</i> = <i>x</i>, así que las pendientes son recíprocas: <i>e</i><sup><i>a</i></sup> en (<i>a</i>, <i>e</i><sup><i>a</i></sup>), 1/<i>e</i><sup><i>a</i></sup> en (<i>e</i><sup><i>a</i></sup>, <i>a</i>).</p>
      <p><b>Ejemplo.</b> Con las reglas de 2.6:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p>En <i>x</i> = ${M.MIX.at}: 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}.</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "Pendientes de sen x, eˣ y ln x",
  },
  {
    kicker: '2.8', title: "La regla del producto", sub: "no es el producto de las derivadas",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede">Piensa en <i>f</i>·<i>g</i> como el área de un rectángulo de lados <i>f</i> y <i>g</i>.</p>
      <p>Mueve <i>x</i> una cantidad Δ<i>x</i>. El área gana una franja roja <i>f</i>·Δ<i>g</i>, una franja azul <i>g</i>·Δ<i>f</i> y una esquina negra Δ<i>f</i>·Δ<i>g</i>. Divide entre Δ<i>x</i> y haz que tienda a 0: las franjas dan <i>f g</i> ′ + <i>g f</i> ′, y la esquina desaparece.</p>
      <p><b>A partir de una tabla.</b> <i>f</i>(2) = ${M.PROD.f}, <i>f</i> ′(2) = ${M.PROD.df}, <i>g</i>(2) = ${M.PROD.g}, <i>g</i> ′(2) = ${M.PROD.dg}. Para <i>h</i> = <i>f g</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>no <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}. Eso es la figura: lados ${M.PROD.f} y ${M.PROD.g}, que crecen a ${M.PROD.df} y ${M.PROD.dg} por unidad de <i>x</i>.</p>
      <p><b>A partir de fórmulas.</b> (<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2).</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "El área f·g, creciendo",
  },
  {
    kicker: '2.9', title: "La regla del cociente", sub: "denominador por derivada del numerador menos numerador por derivada del denominador",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">El orden importa: si intercambias los dos términos del numerador, el signo cambia.</p>
      <p><b>Ejemplo.</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1): <i>f</i> = 3<i>x</i> + 1, <i>f</i> ′ = 3, <i>g</i> = <i>x</i>² + 1, <i>g</i> ′ = 2<i>x</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p>En <i>x</i> = ${M.QUOT.at}: <i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}. Dividir las derivadas, 3/(2·1) = 3/2, es incorrecto, incluso en el signo.</p>
      <p>La curva azul es <i>q</i> ′. Cruza el cero donde la tangente es horizontal: en el máximo (<i>x</i> = ${f(M.QPEAK, 3)}) y en el mínimo (<i>x</i> = ${f(M.QLOW, 3)}).</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q y su pendiente q′",
  },
  {
    kicker: '2.10', title: "Tangente, cotangente, secante, cosecante", sub: "a partir del seno, el coseno y la regla del cociente",
    body: `
      <p class="lede">Escribe cada una como cociente de seno y coseno y usa 2.9. Para tan <i>x</i> = sen <i>x</i>/cos <i>x</i>, el numerador es cos <i>x</i> · cos <i>x</i> − sen <i>x</i> · (−sen <i>x</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>Las funciones con “co-” llevan signo menos.</p>
      <p>En la figura, tan <i>x</i> sube entre sus asíntotas en ±π/2 y nunca es plana: su pendiente sec² <i>x</i> (azul) nunca es menor que 1, y vale 1 solo en <i>x</i> = 0. En <i>x</i> = π/4 la pendiente es sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}.</p>
      <p><b>Ejemplo.</b> En <i>x</i> = π/3, (sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}.</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x y su pendiente sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["pendiente de la secante izquierda", F(M.leftSlope(fn, h), 2)], ["pendiente de la secante derecha", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x sube, cambia de sentido en x = −1, baja, cambia de sentido en x = 1 y vuelve a subir.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "La recta tangente toca la curva en un punto y tiene la pendiente de la curva ahí. Su pendiente es la derivada en ese x.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["pendiente f′(x) = x² − 1", F(M.dg(x))], ["así que f es", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "La derivada como función: su altura en cada x es la pendiente de f en ese x. Es cero en x = ±1, donde f cambia de sentido, y negativa entre ambos, donde f decrece.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "La posición del carrito, s(t) = t² metros. Más inclinada significa más rápido. P marca t = 1 s.", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "La secante une P con Q, h segundos después. Su pendiente es la velocidad media en ese intervalo, 2 + h. Al reducirse h, gira hasta convertirse en la tangente.", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["pendiente Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "La tangente en P: el límite de las secantes. Su pendiente, 2 m/s, es la velocidad del carrito en el instante t = 1 s.", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "La tabla salió de T = 22 + 68e^(−t/10), enfriamiento de Newton hacia un cuarto a 22 °C. Con solo la tabla, esta curva se desconoce.", facts: () => [["T′(7) exacta", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "Las cinco lecturas. Entre ellas no se mide nada, así que las pendientes solo se pueden estimar.", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "La secante entre las lecturas en t = 5 y t = 9, las más cercanas a cada lado de 7. Su pendiente es la estimación de T′(7).", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "Una secante centrada en t = 7, de 7 − h a 7 + h. Con h = 2 es la secante de la tabla; al reducirse h se vuelve la tangente.", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|. Es continua, pero la pendiente es −1 a la izquierda y 1 a la derecha. Las secantes nunca coinciden, así que no hay derivada en 0.", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3). Es continua; los dos lados llegan verticalmente desde direcciones opuestas, con pendientes → −∞ y +∞.", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3). Es continua; ambas secantes se vuelven verticales. La tangente existe pero su pendiente es infinita, así que f′(0) no existe.", facts: failFacts('vert') },
  jump: { text: "Un salto: f(0) = 0, pero justo a la izquierda de 0 la gráfica está cerca de 1. No es continua, así que no es derivable; las secantes de la izquierda crecen sin límite.", facts: failFacts('jump') },
  cube: { text: "Un cubo de lado x = 2: volumen x³ = 8.", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "Tres placas, cada una de x por x por Δx: juntas 3x²Δx, la parte del nuevo volumen proporcional a Δx. Al dividir entre Δx: 3x².", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "Tres barras, cada una de x por Δx por Δx. Al dividir entre Δx aún llevan un Δx, así que desaparecen en el límite.", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "El cubo de la esquina, con Δx en cada lado: (Δx)³. Al dividir entre Δx es (Δx)², que desaparece en el límite.", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2: pendiente x.", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x: una recta de pendiente −1 en todas partes. El 3 fija su altura, no su pendiente.", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3. En cada x, la pendiente de su tangente es la suma de las otras dos pendientes.", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "La tangente a y = sen x. Su pendiente es cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sen x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "La altura del punto azul es la pendiente de sen x en el mismo x. Su trayectoria es y = cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ: la pendiente en cada punto es igual a la altura. El segmento vertical gris es la altura; la tangente roja tiene esa pendiente.", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x es el reflejo de y = eˣ respecto a y = x, lo que convierte cada pendiente m en 1/m. Así, la pendiente de ln x en x es 1/x.", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["pendiente 1/x", F(1 / x)]]; } },
  area: { text: `Un rectángulo de lados f(2) = ${M.PROD.f} y g(2) = ${M.PROD.g}: su área es el producto f·g = ${M.PROD.f * M.PROD.g}.`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f se mantiene, g crece Δg = g′Δx: una franja f·Δg. Por cada Δx: f·g′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g se mantiene, f crece Δf = f′Δx: una franja g·Δf. Por cada Δx: g·f′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "La esquina Δf·Δg = f′g′(Δx)². Al dividir entre Δx aún lleva un Δx, así que desaparece en el límite.", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1), con su tangente.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "q′ por la regla del cociente. Positiva donde q sube, cero en su máximo y su mínimo, negativa donde baja.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sen x / cos x, no definida donde cos x = 0. Siempre creciente entre asíntotas.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x, la pendiente de tan x. Nunca menor que 1.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
