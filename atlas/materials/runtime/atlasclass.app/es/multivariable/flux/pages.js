// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Flujo, Stokes y divergencia", sub: "lo que fluye a través de una superficie",
    body: `
      <p class="lede">El capítulo 6 sumó un campo <i>a lo largo</i> de una curva. Este capítulo lo suma <i>a través</i> de una superficie: cuánta agua cruza una red cada segundo, cuánto campo eléctrico sale de una caja cerrada. Ese total es el <b>flujo</b>.</p>
      <p>La figura muestra <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ saliendo de una esfera de radio 2. En cada punto cruza la superficie de frente.</p>
      <p>Dos nuevas derivadas de un campo, la <b>divergencia</b> y el <b>rotacional</b>, llevan a los dos últimos grandes teoremas. El <b>teorema de Stokes</b> relaciona el rotacional a través de una superficie con la circulación alrededor de su borde. El <b>teorema de la divergencia</b> relaciona el flujo que sale de una superficie cerrada con la divergencia en su interior.</p>`,
    cam: cam('flux', [0, 0, 0], 140, 22, 15), lit: 'xArrows', look: {}, scene: 'flux',
    fig: "F = ⟨x, y, z⟩ saliendo de una esfera",
  },
  {
    kicker: '7.1', title: "Rotacional y divergencia", sub: "cómo un campo gira y se expande",
    body: `
      <p class="lede">Para <b>F</b> = ⟨<i>P</i>, <i>Q</i>, <i>R</i>⟩, trata ∇ = ⟨∂/∂<i>x</i>, ∂/∂<i>y</i>, ∂/∂<i>z</i>⟩ como un vector. Su producto punto con <b>F</b> es la <b>divergencia</b>, y su producto cruz es el <b>rotacional</b>:</p>
      <div class="eq">${tex(String.raw`\operatorname{div}\mathbf F = \nabla\cdot\mathbf F = P_x + Q_y + R_z`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}\nabla\times\mathbf F = \langle &R_y - Q_z,\\ &P_z - R_x,\ Q_x - P_y\rangle\end{aligned}`)}</div>
      <p>La divergencia es un número: qué tan rápido el flujo se expande desde un punto. El rotacional es un vector: su dirección es el eje alrededor del cual gira una diminuta rueda de paletas, y su longitud es el doble de la rapidez de giro de la rueda.</p>
      <p>La espiral <b>S</b> = ⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩ tiene div <b>S</b> = 1 + 1 = 2 y rot <b>S</b> = ⟨0, 0, 1 − (−1)⟩ = ⟨0, 0, 2⟩. Sus partículas se alejan en espiral, y la rueda gira a 1 radián por segundo.</p>
      ${rows(['field', 'div', 'curl'], [["⟨<i>x</i>, <i>y</i>, <i>z</i>⟩", '3', '<b>0</b>'], ["⟨−<i>y</i>, <i>x</i>, 0⟩", '0', '⟨0, 0, 2⟩'], ["⟨<i>x</i> − <i>y</i>, <i>x</i> + <i>y</i>, 0⟩", '2', '⟨0, 0, 2⟩']])}
      <p>Dos identidades se cumplen para cualquier <i>f</i> y <b>F</b> suaves: rot(∇<i>f</i>) = <b>0</b>, por lo que los campos gradiente nunca giran, y div(rot <b>F</b>) = 0.</p>`,
    cam: cam('spiral', [0, 0, 0.3], 150, 50, 15), lit: 'dWheel', look: {}, scene: 'spiral',
    fig: "Expandiéndose y girando a la vez",
  },
  {
    kicker: '7.2', title: "Superficies paramétricas y área", sub: "una superficie a partir de un rectángulo",
    body: `
      <p class="lede">Una curva necesita un parámetro; una superficie necesita dos. <b>r</b>(<i>u</i>, <i>v</i>) lleva una región del plano <i>uv</i> a una superficie en el espacio. El paraboloide <i>z</i> = <i>x</i>² + <i>y</i>² para <i>x</i>² + <i>y</i>² ≤ 1 es</p>
      <div class="eq">${tex(String.raw`\mathbf r(u, \theta) = \langle u\cos\theta,\ u\sin\theta,\ u^2\rangle`)}</div>
      <p>con 0 ≤ <i>u</i> ≤ 1 y 0 ≤ θ ≤ 2π. Un pequeño rectángulo de Δ<i>u</i> por Δθ se transforma en un trozo casi paralelogramo con lados <b>r</b><sub><i>u</i></sub>Δ<i>u</i> y <b>r</b><sub>θ</sub>Δθ. Su área es |<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>| Δ<i>u</i> Δθ, así que</p>
      <div class="eq">${tex(String.raw`\text{Area} = \iint_D |\mathbf r_u \times \mathbf r_\theta|\,du\,d\theta`)}</div>
      <p>Aquí <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> = ⟨−2<i>u</i>² cos θ, −2<i>u</i>² sen θ, <i>u</i>⟩, con longitud <i>u</i>√(1 + 4<i>u</i>²):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^{2\pi}\!\!\int_0^1 u\sqrt{1+4u^2}\,du\,d\theta\\ &\quad= \frac{\pi(5\sqrt5 - 1)}{6} \approx ${f(M.PAR_AREA, 3)}\end{aligned}`)}</div>
      <p>El vector <b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub> también es <b>normal</b> a la superficie, lo cual se necesita en 7.3. Para una gráfica <i>z</i> = <i>g</i>(<i>x</i>, <i>y</i>) la fórmula se convierte en ∬ √(1 + <i>g<sub>x</sub></i>² + <i>g<sub>y</sub></i>²) <i>dA</i>.</p>`,
    cam: cam('surf', [0, 0, 0.7], 150, 46, 14), lit: 'pVecs', look: {}, scene: 'surf',
    fig: "Un trozo: |r_u × r_θ| Δu Δθ",
  },
  {
    kicker: '7.3', title: "Flujo a través de una superficie", sub: "la integral de superficie de F · n",
    body: `
      <p class="lede">Si <b>F</b> es la velocidad de un fluido, la cantidad que cruza un pequeño trozo por segundo es la parte de <b>F</b> a lo largo de la normal unitaria <b>n</b>, multiplicada por el área del trozo. Al sumarlas se obtiene el <b>flujo</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= \iint_D \mathbf F(\mathbf r)\cdot(\mathbf r_u\times\mathbf r_v)\\ &\qquad du\,dv\end{aligned}`)}</div>
      <p>La segunda forma no necesita vectores unitarios: <b>r</b><sub><i>u</i></sub> × <b>r</b><sub><i>v</i></sub> lleva tanto la dirección como el área. Una superficie debe estar <b>orientada</b>, con un lado elegido; en una superficie cerrada es el exterior. Invertir <b>n</b> invierte el signo.</p>
      <p><b>Saliendo de una esfera.</b> En la esfera de radio 2, <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩ apunta hacia afuera con longitud 2, así que <b>F</b> · <b>n</b> = 2. El flujo es 2 por el área 16π:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\iint_S \mathbf F\cdot\mathbf n\,dS &= 2\cdot 16\pi = 32\pi\\ &\approx ${f(M.SPH_FLUX, 2)}\end{aligned}`)}</div>
      <p><b>Hacia arriba a través del paraboloide.</b> Para <b>F</b> = ⟨0, 0, 1⟩, <b>F</b> · (<b>r</b><sub><i>u</i></sub> × <b>r</b><sub>θ</sub>) = <i>u</i>, y ∬ <i>u du d</i>θ = π. Un flujo vertical constante cruza el tazón exactamente lo mismo que cruza el disco plano que está debajo.</p>`,
    cam: cam('flux', [0, 0, 0], 150, 28, 14), lit: 'xPatch', look: {}, scene: 'flux',
    fig: "Flujo = 2 × 16π",
  },
  {
    kicker: '7.4', title: "Teorema de Stokes", sub: "el rotacional a través de una superficie, a partir de su borde",
    body: `
      <p class="lede">Sea <i>S</i> una superficie orientada cuyo borde es la curva cerrada <i>C</i>, recorrida de modo que <i>S</i> quede a tu izquierda cuando caminas a lo largo de <i>C</i> con la cabeza en la dirección de <b>n</b>. Entonces</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = \iint_S (\nabla\times\mathbf F)\cdot\mathbf n\,dS`)}</div>
      <p>Este es el teorema de Green con la región plana elevada al espacio. El giro de cada pequeño trozo cancela el de sus vecinos a lo largo de los bordes comunes, y solo queda el borde exterior.</p>
      <p>Toma el remolino <b>F</b> = ⟨−<i>y</i>, <i>x</i>, 0⟩ y <i>C</i> la circunferencia de radio 2 en el plano <i>xy</i>, en sentido antihorario visto desde arriba. En <i>C</i>, <b>F</b> · <b>r</b>′ = 4, así que la circulación es 4 · 2π = 8π ≈ ${f(M.EDGE_WORK, 3)}.</p>
      <p>A la derecha, rot <b>F</b> = ⟨0, 0, 2⟩ atraviesa una superficie que se abomba desde un disco plano hasta un hemisferio completo. Cada trozo deja pasar 2 veces su sombra sobre el piso. Las sombras siempre suman 4π, así que el flujo del rotacional es 8π cada vez.</p>
      <p>Por lo tanto, dos superficies cualesquiera con el mismo borde tienen el mismo flujo de un rotacional. Un campo sin rotacional en una región sin agujeros tiene circulación cero alrededor de todo lazo, que es otra vez la prueba de campo conservativo de 6.4.</p>`,
    cam: cam('stokes', [0, 0, 0.8], 135, 22, 15), lit: 'kCap', look: {}, scene: 'stokes',
    fig: "Cualquier tapa, el mismo 8π",
  },
  {
    kicker: '7.5', title: "El teorema de la divergencia", sub: "el flujo que sale es igual a lo que se produce adentro",
    body: `
      <p class="lede">Sea <i>E</i> un sólido cuya frontera <i>S</i> es una superficie cerrada, con <b>n</b> apuntando hacia afuera. Entonces</p>
      <div class="eq">${tex(String.raw`\iint_S \mathbf F\cdot\mathbf n\,dS = \iiint_E \operatorname{div}\mathbf F\,dV`)}</div>
      <p>La divergencia es la tasa a la que se produce fluido en un punto. Todo lo que se produce adentro debe salir por la superficie.</p>
      <p><b>La bola.</b> Para <b>F</b> = ⟨<i>x</i>, <i>y</i>, <i>z</i>⟩, div <b>F</b> = 3. En la bola de radio 2, 3 veces el volumen 32π/3 es 32π, el flujo que se halló en 7.3 sin tocar la esfera.</p>
      <p><b>El cubo.</b> Para <b>F</b> = ⟨<i>x</i>², <i>y</i>², <i>z</i>²⟩ en [0, 1]³, ∭ (2<i>x</i> + 2<i>y</i> + 2<i>z</i>) <i>dV</i> = 1 + 1 + 1 = ${M.CUBE}. Cara por cara: las caras en <i>x</i>, <i>y</i>, <i>z</i> = 1 dejan salir 1 cada una, y las caras en 0 no dejan salir nada.</p>
      <p>Todos los teoremas de este libro tienen una misma forma: la integral de una derivada sobre una región es igual a la función en su frontera.</p>
      ${rows(['theorem', 'inside', 'boundary'], [['FTC', "∫ <i>f</i> ′ <i>dx</i>", "<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)"], ["integrales de línea", "∫ ∇φ · <i>d</i><b>r</b>", "φ(final) − φ(inicio)"], ["Green, Stokes", "∬ rot <b>F</b> · <b>n</b> <i>dS</i>", "∮ <b>F</b> · <i>d</i><b>r</b>"], ['divergence', "∭ div <b>F</b> <i>dV</i>", "∯ <b>F</b> · <b>n</b> <i>dS</i>"]])}`,
    cam: cam('div', [0, 0, 0], 140, 22, 15), lit: 'vFlow', look: {}, scene: 'div',
    fig: "Producido adentro, saliendo",
  },
];

export const PLATES = {
  dArrows: { text: "S = ⟨x − y, x + y, 0⟩, dibujado a 0.15 de su longitud. Cada flecha apunta en parte alejándose del origen y en parte alrededor de él.", facts: () => [["div S", '2'], ["rot S", '⟨0, 0, 2⟩']] },
  dFlow: { text: "Partículas que se mueven con velocidad S. Cada una se aleja en espiral como r = r₀eᵗ mientras gira a 1 radián por segundo. Un trozo de ellas crece en área a razón de div S = 2 por unidad de área.", facts: () => [['r(t)', 'r₀eᵗ'], ['θ(t)', "θ₀ + t"]] },
  dWheel: { text: "Una rueda de paletas en el flujo gira a la mitad del rotacional, 1 radián por segundo, alrededor del vector rotacional.", facts: s => [['angle', `${f(s.spiral, 2)} rad`], ["rot S", '⟨0, 0, 2⟩']] },
  pSurf: { text: "El paraboloide z = x² + y² para x² + y² ≤ 1, como r(u, θ). Las líneas de la malla son u = constante y θ = constante.", facts: () => [['area', `π(5√5 − 1)/6 ≈ ${f(M.PAR_AREA, 3)}`]] },
  pPatch: { text: "La imagen de un pequeño rectángulo del plano uθ, de 1/5 por π/6. Es casi un paralelogramo.", facts: s => { const u = s.surfU + 0.1; return [['u', f(u)], ["área ≈", f(u * Math.sqrt(1 + 4 * u * u) * 0.2 * Math.PI / 6, 4)]]; } },
  pVecs: { text: "r_u y r_θ (tinta) generan el trozo. Su producto cruz (rojo) es normal a la superficie, y su longitud es el área por unidad de u θ.", facts: s => { const u = s.surfU + 0.1; return [["|r_u × r_θ|", f(u * Math.sqrt(1 + 4 * u * u), 3)]]; } },
  xSphere: { text: "La esfera de radio 2, orientada hacia afuera.", facts: () => [['area', `16π ≈ ${f(M.SPH_AREA, 2)}`]] },
  xArrows: { text: "F = ⟨x, y, z⟩ en puntos de la esfera. Allí es igual a 2n, así que F · n = 2 en cada punto.", facts: () => [["F · n", '2'], ['flux', `32π ≈ ${f(M.SPH_FLUX, 2)}`]] },
  xPatch: { text: "Un trozo de la esfera y su normal. El flujo a través de él es F · n = 2 veces su área.", facts: s => [["área del trozo", f(4 * 0.4 * (Math.cos(s.fluxP) - Math.cos(s.fluxP + 0.32)), 3)]] },
  kCap: { text: "Una superficie cuyo borde es la circunferencia de radio 2. Su altura cambia de 0 (el disco) a 2 (el hemisferio).", facts: s => [['top', f(M.RC * s.stokes)], ["∬ rot F · n dS", `8π ≈ ${f(M.CAP_FLUX, 3)}`]] },
  kCurl: { text: "rot F = ⟨0, 0, 2⟩ en puntos de la superficie. A través de cada trozo lleva 2 veces la sombra del trozo sobre el piso.", facts: () => [["área de la sombra", '4π']] },
  kEdge: { text: "El borde, en sentido antihorario visto desde arriba. F · r′ = 4 en todo el recorrido.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.EDGE_WORK, 3)}`]] },
  vBall: { text: "La bola de radio 2 y su esfera frontera.", facts: () => [['volume', `32π/3 ≈ ${f(32 * Math.PI / 3, 3)}`]] },
  vFlow: { text: "Las partículas arrastradas por F = ⟨x, y, z⟩ salen en chorro desde el centro. div F = 3 en todas partes, así que la bola produce 3 × 32π/3 = 32π por segundo, y todo ello cruza la esfera.", facts: () => [["∭ div F dV", `32π ≈ ${f(M.BALL, 2)}`]] },
};
