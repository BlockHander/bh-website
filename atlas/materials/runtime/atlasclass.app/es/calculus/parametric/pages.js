// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Paramétricas, polares y vectoriales", sub: "curvas trazadas en el tiempo",
    body: `
      <p class="lede">Hasta ahora una curva era una gráfica, <i>y</i> como función de <i>x</i>. En este capítulo un punto se mueve, y su <i>x</i> y su <i>y</i> son cada una función del tiempo.</p>
      <p>Toda esta unidad es <b>solo de BC</b>: la Unidad 9 de AP Calculus BC.</p>
      <p>La figura levanta cada punto de la trayectoria <i>x</i> = <i>t</i>², <i>y</i> = <i>t</i>³ − 3<i>t</i> del papel según su tiempo <i>t</i>. La trayectoria en el papel es la sombra de una curva en el espacio, y la altura que la sombra olvida es el tiempo.</p>
      <p>Tres lenguajes recorren el capítulo: las <b>ecuaciones paramétricas</b> (<i>x</i> y <i>y</i> en términos de <i>t</i>), los <b>vectores</b> (posición, velocidad y aceleración como flechas) y las <b>coordenadas polares</b> (una distancia <i>r</i> con un ángulo θ). Las preguntas son las de siempre (pendiente, concavidad, longitud, área), hechas en los lenguajes nuevos.</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "Una trayectoria y su temporización",
  },
  {
    kicker: '9.1', title: "Ecuaciones paramétricas", sub: "x y y, cada una determinada por t",
    body: `
      <p class="lede">Un par de ecuaciones <i>x</i> = <i>f</i>(<i>t</i>), <i>y</i> = <i>g</i>(<i>t</i>) da un punto para cada valor del parámetro <i>t</i>. Al variar <i>t</i>, el punto traza una curva, con un sentido. Aquí −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>El punto parte de (4, −2), sube a (1, 2), pasa por el origen en <i>t</i> = 0, baja a (1, −2) y vuelve a subir hasta (4, 2). Pasa dos veces por (3, 0), en <i>t</i> = −√3 y <i>t</i> = √3: una curva paramétrica puede cruzarse a sí misma, algo que ninguna gráfica de una función puede hacer.</p>
      <p><b>Eliminación del parámetro</b>: <i>y</i> = <i>t</i>(<i>t</i>² − 3), así que <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)². Esa ecuación tiene los mismos puntos, pero perdió el sentido y el tiempo; los conos sobre el papel conservan el sentido, y la curva levantada conserva el tiempo.</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t², y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "La pendiente de una curva paramétrica", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">En un tiempo corto <i>dt</i> el punto avanza <i>dx</i> en horizontal y <i>dy</i> hacia arriba. La pendiente es su cociente, y <i>dt</i> se cancela:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>Para el lazo, <i>dx</i>/<i>dt</i> = 2<i>t</i> y <i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3. En <i>t</i> = ${M.TS} el punto es (${M.X(M.TS)}, ${M.Y(M.TS)}), con <i>dx</i>/<i>dt</i> = ${M.DX(M.TS)} y <i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>Recta tangente: <i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)}). Las flechas azules son el avance horizontal <i>dx</i>/<i>dt</i> y el ascenso <i>dy</i>/<i>dt</i> por unidad de tiempo.</p>
      <p><b>Tangente horizontal</b>: <i>dy</i>/<i>dt</i> = 0 con <i>dx</i>/<i>dt</i> ≠ 0, en <i>t</i> = ±${M.TH}, los puntos (1, −2) y (1, 2). <b>Tangente vertical</b>: <i>dx</i>/<i>dt</i> = 0 con <i>dy</i>/<i>dt</i> ≠ 0, en <i>t</i> = 0, el origen. En (3, 0) hay dos tangentes, con pendientes ±√3 ≈ ±${f(M.slope(M.TC))}, una por cada paso.</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "Cambio vertical entre cambio horizontal, por unidad de tiempo",
  },
  {
    kicker: '9.3', title: "La segunda derivada", sub: "deriva la pendiente y luego divide otra vez entre dx/dt",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² es qué tan rápido cambia la pendiente por unidad de <i>x</i>. Deriva la pendiente respecto de <i>t</i> y luego divide una vez más entre <i>dx</i>/<i>dt</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>Para el lazo, ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)}, con derivada respecto de <i>t</i> igual a ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)}; divide entre 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p>En <i>t</i> = ${M.TS} vale 15/32 ≈ ${f(M.d2(M.TS), 3)}, positivo: cóncava hacia arriba. Su signo es el de <i>t</i>: la mitad roja (<i>t</i> &gt; 0) se curva hacia arriba y la mitad azul (<i>t</i> &lt; 0) se curva hacia abajo.</p>
      <p><b>La trampa</b>: (<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())} en <i>t</i> = ${M.TS}. Eso no es <i>d</i>²<i>y</i>/<i>dx</i>².</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "Cóncava hacia arriba, cóncava hacia abajo",
  },
  {
    kicker: '9.4', title: "Longitud de arco", sub: "sumando la rapidez",
    body: `
      <p class="lede">En un tiempo <i>dt</i> el punto recorre una distancia ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)}. Súmalas:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>Esto cuenta la curva una sola vez solo si se recorre una vez cuando <i>t</i> va de <i>a</i> a <i>b</i>. El lazo se recorre una vez para −√3 ≤ <i>t</i> ≤ √3:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>que es ${f(M.LOOP_L, 3)}. No se ve ninguna antiderivada: como la mayoría de las longitudes de arco en AP, esta es una integral para calculadora. Las cuerdas rojas muestran de dónde viene la fórmula: cada una mide ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)}, cerca de ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)}, y su suma se acerca a la longitud desde abajo.</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "Cuerdas que se acercan a la longitud",
  },
  {
    kicker: '9.5', title: "Funciones vectoriales", sub: "posición, velocidad, aceleración",
    body: `
      <p class="lede">Escribe el punto en movimiento como un solo objeto, su vector de posición <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩. Sus derivadas se calculan componente por componente:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p>En <i>t</i> = ${M.TS}: <b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩, <b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩, <b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩. La <b>rapidez</b> es la longitud de la velocidad:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>La velocidad es tangente a la trayectoria y apunta hacia donde va la partícula; su pendiente ${M.DY(M.TS)}/${M.DX(M.TS)} es la <i>dy</i>/<i>dx</i> de 9.2. La aceleración apunta hacia el interior de la curva, del lado cóncavo; la parte de ella a lo largo de <b>v</b> cambia la rapidez.</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r, v y a",
  },
  {
    kicker: '9.6', title: "Integración de funciones vectoriales", sub: "de la velocidad de vuelta a la posición",
    body: `
      <p class="lede">Una función vectorial se integra componente por componente. Para pasar de la velocidad a la posición también hace falta un punto de partida, que hace el papel de +<i>C</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>Un punto en el borde de una rueda que rueda tiene <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sen <i>t</i>⟩ y parte de <b>r</b>(0) = ⟨0, 0⟩. ¿Dónde está en <i>t</i> = π?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>Así, <b>r</b>(π) = ⟨π, 2⟩, y para cualquier <i>t</i>, <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sen <i>t</i>, 1 − cos <i>t</i>⟩.</p>
      <p>La figura hace la misma integral como una suma: ${M.STEPS} pasos cortos <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> colocados punta con cola. Después de ${M.STEPS / 2} pasos la suma es ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩, frente al valor exacto ⟨π, 2⟩; después de ${M.STEPS} llega a ⟨2π, 0⟩. Otro punto de partida desplazaría toda la trayectoria: la integral da solo el desplazamiento.</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "Velocidad acumulada",
  },
  {
    kicker: '9.7', title: "Movimiento en el plano", sub: "rapidez, distancia y desplazamiento",
    body: `
      <p class="lede">El punto del borde de 9.6 es una partícula en movimiento: una rueda de radio 1 rueda hacia la derecha a un radián por segundo, y el punto traza una cicloide.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p>La rapidez es 0 en <i>t</i> = 0 y 2π, donde el punto toca el suelo: se detiene un instante y luego sube en vertical. Alcanza su máximo, ${f(M.cspeed(M.CTM), 0)}, en la parte superior, <i>t</i> = π, el doble de la rapidez del centro. Sube mientras <i>dy</i>/<i>dt</i> = sen <i>t</i> &gt; 0, y nunca va hacia la izquierda: <i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0.</p>
      ${rows(["un arco, 0 ≤ <i>t</i> ≤ 2π", "integral de", 'value'], [["distancia recorrida", "rapidez |<b>v</b>|", `∫ 2 sen(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "velocidad <b>v</b>", `⟨2π, 0⟩, longitud ${f(M.CT1, 3)}`]])}
      <p>La distancia integra la rapidez; el desplazamiento integra la velocidad. La aceleración <b>a</b> = ⟨sen <i>t</i>, cos <i>t</i>⟩ tiene longitud 1 en todo instante y apunta del punto del borde al centro de la rueda.</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "Un punto del borde de una rueda que rueda",
  },
  {
    kicker: '9.8', title: "Coordenadas polares", sub: "una distancia con un ángulo",
    body: `
      <p class="lede">Un punto se puede nombrar por su distancia <i>r</i> al polo (el origen) y el ángulo θ que forma su rayo con el eje <i>x</i> positivo.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>Una curva polar da <i>r</i> como función de θ. La cardioide <i>r</i> = 2 + 2 cos θ:</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>Lee la curva en la gráfica de <i>r</i> contra θ que está debajo: cada altura ahí es la longitud del rayo azul de arriba. Cuando θ va de 0 a π, <i>r</i> baja de 4 a 0 y el punto se desliza hacia el polo; de π a 2π vuelve a crecer hasta 4 y traza la mitad inferior.</p>
      <p>Un <i>r</i> negativo significa retroceder a lo largo del rayo, hacia el cuadrante opuesto: (−2, π/3) es el punto (−1, −√3). Esta cardioide nunca tiene uno.</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "Pendientes de curvas polares", sub: "θ es el parámetro",
    body: `
      <p class="lede">Una curva polar es una curva paramétrica en θ: <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sen θ. Así, <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ), cada una con la regla del producto:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>En θ = π/2 sobre la cardioide, <i>r</i> = ${f(M.R(M.THS), 0)} y <i>dr</i>/<i>d</i>θ = −2 sen θ = ${f(M.DR(M.THS), 0)}:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ no es la pendiente.</b> Su signo dice si el punto se aleja del polo (<i>dr</i>/<i>d</i>θ &gt; 0) o se acerca a él (&lt; 0): la flecha azul sobre el rayo. En θ = π/2 se acerca a 2 unidades por radián.</p>
      <p>Una tangente horizontal requiere <i>dy</i>/<i>d</i>θ = 0. En θ = π/3, <i>r</i> = 3 y <i>dr</i>/<i>d</i>θ = −√3, así que <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0: la parte superior de la cardioide, (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}).</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "Tangente, rayo y dr/dθ",
  },
  {
    kicker: '9.10', title: "Área en coordenadas polares", sub: "sectores, no rectángulos",
    body: `
      <p class="lede">El área polar se corta en sectores delgados desde el polo. Un sector de radio <i>r</i> y ángulo Δθ es un sector circular de área ½<i>r</i>²Δθ. Súmalos:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>La región de la cardioide en el primer cuadrante, 0 ≤ θ ≤ π/2, usando (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>La cardioide completa, de 0 a 2π, tiene área 6π ≈ ${f(M.AFULL)}. Los límites son ángulos y deben recorrer la región exactamente una vez: la circunferencia <i>r</i> = 3 cos θ se traza una vez con 0 ≤ θ ≤ π, así que de 0 a 2π la contaría dos veces.</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "Sectores que llenan el cuadrante",
  },
  {
    kicker: '9.11', title: "Área entre curvas polares", sub: "la exterior al cuadrado menos la interior al cuadrado",
    body: `
      <p class="lede">Entre dos curvas polares, cada sector es un sector de la curva exterior al que se le quita un sector de la curva interior:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>Toma la región dentro de la cardioide <i>R</i> = 2 + 2 cos θ y fuera de la circunferencia <i>r</i> = 3. Se cortan donde 2 + 2 cos θ = 3, es decir, cos θ = ½ y θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>Primero eleva al cuadrado y luego resta. ½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ da ${f(WRONG_SQ, 3)}, demasiado pequeño: el área de un sector crece con el cuadrado de su radio. Siempre: haz un bosquejo, resuelve dónde se cortan las curvas, decide cuál es la exterior e integra.</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "Dentro de una, fuera de la otra",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "La trayectoria en el papel: cada punto (t², t³ − 3t) para −2 ≤ t ≤ 2. Los conos muestran el sentido del recorrido, algo que una ecuación cartesiana no puede mostrar.", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["Forma cartesiana", "y² = x(x − 3)²"]] },
  lifted: { text: "Cada punto elevado sobre el papel a una altura proporcional a su t. Vista desde arriba, esta curva espacial es la trayectoria; vista de lado, su altura es el reloj. La cortina une ambas.", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)} (0.75 por unidad de t)`]] },
  particle: { text: "El punto en movimiento, sobre el papel y sobre la curva elevada. Pasa por (3, 0) dos veces, en t = ±√3, a alturas distintas: el mismo lugar en dos tiempos distintos.", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "El lazo otra vez. Su pendiente en un punto sale de qué tan rápido cambian x y y en el tiempo, no de una fórmula y = f(x), que esta curva no tiene.", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "La recta tangente en el punto en movimiento. Su pendiente es (dy/dt)/(dx/dt); es horizontal donde dy/dt = 0 y vertical donde dx/dt = 0.", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "indefinida (vertical)" : f(M.slope(s.slope))]] },
  sRates: { text: "El avance dx/dt y la subida dy/dt, ambos por unidad de tiempo, dibujados a escala. Su cociente es la pendiente; la unidad de tiempo se cancela.", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "Tangentes horizontales en (1, 2) y (1, −2), donde dy/dt = 0 (t = ∓1) y dx/dt ≠ 0. Una tangente vertical en el origen, donde dx/dt = 0 (t = 0) y dy/dt = −3 ≠ 0.", facts: () => [["t = −1", "dy/dt = 0, dx/dt = −2"], ["t = 1", "dy/dt = 0, dx/dt = 2"], ["t = 0", "dx/dt = 0, dy/dt = −3"]] },
  // concave
  cUp: { text: "La mitad que se recorre para 0 < t ≤ 2. Aquí d²y/dx² = 3(t² + 1)/(4t³) > 0: la curva se curva hacia arriba y queda por encima de sus rectas tangentes.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(punto en la otra mitad)"]] },
  cDown: { text: "La mitad que se recorre para −2 ≤ t < 0, la imagen especular de la mitad roja respecto del eje x. Aquí t³ < 0, así que d²y/dx² < 0: cóncava hacia abajo.", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(punto en la otra mitad)"]] },
  cTangent: { text: "La tangente gira conforme se mueve el punto. d²y/dx² mide qué tan rápido cambia su pendiente por unidad de x: la tasa de cambio de la pendiente respecto de t, dividida entre dx/dt.", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "El lazo de t = −√3 a t = √3: empieza y termina en (3, 0) y se recorre exactamente una vez entre ambos. Su longitud es una integral de la rapidez para calculadora.", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "Cuerdas rectas entre puntos igualmente espaciados en t. Cada una es √(Δx² + Δy²); una recta es el camino más corto, así que el total siempre queda un poco por debajo de la longitud y se acerca a ella conforme las cuerdas se acortan.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["se queda corta por", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "La partícula que se mueve a lo largo de r(t) = ⟨t², t³ − 3t⟩ para −2 ≤ t ≤ 2.", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "El vector de posición, del origen a la partícula. Sus componentes son x(t) y y(t).", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["distancia al origen", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "La velocidad r′(t), dibujada desde la partícula. Siempre es tangente a la trayectoria; su longitud es la rapidez.", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["rapidez |v|", f(M.speed(s.vec))], ["pendiente de v", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "La aceleración v′(t). Apunta hacia el interior de la curva de la trayectoria. Donde tiene una parte a lo largo de v (a · v > 0) la partícula acelera; en sentido contrario a v, frena.", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["la rapidez es", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "constante por un instante"]]; } },
  // integ
  iPath: { text: "La posición exacta r(t) = ⟨t − sen t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt, con r(0) = ⟨0, 0⟩.", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `Cada flecha es v(tₖ)·Δt: la velocidad en la mitad de un paso de tiempo corto multiplicada por el paso. Colocadas punta con cola, suman el desplazamiento: una suma de Riemann para cada componente a la vez.`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["pasos dados", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["r(t) exacta", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "El inicio r(0) es la condición inicial: la integral de v solo da el cambio de posición. Los círculos vacíos marcan r(π) = ⟨π, 2⟩ y r(2π) = ⟨2π, 0⟩.", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "Una rueda de radio 1 que rueda sin deslizar: su centro se mueve a la derecha a 1 unidad por segundo mientras gira 1 radián por segundo. El centro está en (t, 1).", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "La cicloide trazada hasta ahora. Un arco, 0 ≤ t ≤ 2π, mide 8 de largo, mientras que sus extremos están separados solo 2π ≈ 6.283.", facts: s => [["distancia recorrida hasta ahora", f(M.cdist(s.wheel), 3)], ["desplazamiento hasta ahora", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "El punto del borde. Donde toca el suelo su velocidad es cero: la parte de abajo de una rueda que rueda está momentáneamente en reposo.", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "La velocidad ⟨1 − cos t, sin t⟩. Su longitud, 2|sin(t/2)|, es 0 en el suelo y 2 en la parte superior.", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "hacia arriba y a la derecha" : M.CVY(s.wheel) < -1e-3 ? "hacia abajo y a la derecha" : M.cspeed(s.wheel) > 1e-3 ? "a la derecha, horizontal" : "en reposo"]] },
  wAcc: { text: "La aceleración ⟨sin t, cos t⟩: siempre de longitud 1, siempre apuntando al centro de la rueda. Dibujada a tres cuartos de la escala de la velocidad.", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "La cardioide r = 2 + 2 cos θ, trazada mientras θ va de 0 a 2π. Toca el polo una vez, en θ = π, donde r = 0.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "El rayo con ángulo θ respecto al eje x positivo, con el punto a distancia r sobre él: x = r cos θ, y = r sin θ.", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "La misma función r = 2 + 2 cos θ en ejes ordinarios: θ horizontal, r vertical. Cada altura es la longitud del rayo en la imagen polar.", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "La cardioide, con x = (2 + 2 cos θ) cos θ y y = (2 + 2 cos θ) sin θ: una curva paramétrica en θ.", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "La tangente en el punto móvil, con pendiente (dy/dθ)/(dx/dθ). En el polo (θ = π) ambas son 0: con esta fórmula la cúspide no tiene pendiente tangente.", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "El rayo al punto, y dr/dθ como una flecha sobre él: hacia afuera cuando r crece, hacia adentro cuando disminuye. No dice nada sobre hacia dónde apunta la tangente.", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["por lo que el punto está", M.DR(s.pslope) > 1e-6 ? "alejándose del polo" : M.DR(s.pslope) < -1e-6 ? "acercándose al polo" : "momentáneamente a distancia constante"]] },
  qSpecial: { text: "θ = π/3: r = 3, dy/dθ = 0, una tangente horizontal en la parte superior. θ = π/2: r = 2, pendiente (−2)/(−2) = 1.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}), pendiente 0`], ["θ = π/2", "(0, 2), pendiente 1"]] },
  // parea
  rCurve: { text: "La cardioide completa: ½∫₀^2π (2 + 2 cos θ)² dθ = 6π.", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "La región barrida por los rayos de θ = 0 a θ = π/2, hasta la cardioide.", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "Cada cuña es un sector circular cuyo radio es r en el ángulo medio de su rebanada: área ½r²Δθ. La suma de las cuñas es una suma de Riemann para ½∫r² dθ.", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "La cardioide es la curva exterior para −π/3 < θ < π/3, donde 2 + 2 cos θ > 3.", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "La circunferencia r = 3, el borde interior de la región.", facts: () => [['r', '3']] },
  bMeet: { text: "Iguala las dos: 2 + 2 cos θ = 3, cos θ = ½, θ = ±π/3. Estos son los límites de la integral.", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "Barrida por el rayo desde θ = −π/3: cada cuña delgada es ½(R² − r²)Δθ, el sector exterior menos el interior.", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["área acumulada", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
