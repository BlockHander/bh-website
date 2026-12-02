// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Curvas en el espacio", sub: "un punto que se mueve en tres dimensiones",
    body: `
      <p class="lede">Una curva en el plano necesitaba dos funciones de <i>t</i>. Una curva en el espacio necesita tres, una para cada coordenada, y el cálculo trabaja con cada una por separado.</p>
      <p>La figura traza una <b>hélice</b>, la forma de un resorte o de una escalera de caracol. Da vueltas en un círculo mientras sube a un ritmo constante, así que su sombra en el piso es una circunferencia y su altura es un reloj.</p>
      <p>Este capítulo le hace a una curva en el espacio las preguntas que importan para el movimiento. ¿Hacia dónde va? ¿Cuánto mide? ¿Qué tan fuerte se curva? Y para un objeto en movimiento: ¿cuáles son su velocidad y su aceleración?</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "Una hélice y su sombra",
  },
  {
    kicker: '2.1', title: "Funciones vectoriales", sub: "tres coordenadas, un parámetro",
    body: `
      <p class="lede">Una <b>función vectorial</b> da un vector para cada valor de <i>t</i>. Dibujadas desde el origen, las puntas de los vectores trazan una <b>curva en el espacio</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>Solo las dos primeras componentes cumplen <i>x</i>² + <i>y</i>² = 4. Por lo tanto, todo punto está sobre el cilindro de radio 2 alrededor del eje <i>z</i>, y la sombra en el piso es esa circunferencia. La tercera componente sube de manera uniforme, π/2 ≈ ${f(M.PITCH, 3)} por vuelta.</p>
      <p>Los límites, la continuidad, las derivadas y las integrales de <b>r</b>(<i>t</i>) se toman todos <b>componente por componente</b>:</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>Así, <b>r</b> es continua donde lo sean las tres componentes. La hélice es continua para todo <i>t</i>.</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sen t, t/4⟩",
  },
  {
    kicker: '2.2', title: "Derivadas y rectas tangentes", sub: "el límite de los vectores secantes",
    body: `
      <p class="lede">La derivada es el límite de un vector secante, la cuerda de <b>r</b>(<i>t</i>) a <b>r</b>(<i>t</i> + <i>h</i>) dividida entre <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>Para la hélice, <b>r</b>′(<i>t</i>) = ⟨−2 sen <i>t</i>, 2 cos <i>t</i>, 1/4⟩. En <i>t</i> = π/3 el punto es (1, √3, π/12) y <b>r</b>′ = ⟨−√3, 1, 1/4⟩. La secante azul, dibujada a medida que <i>h</i> se reduce, se acerca girando al vector tangente rojo:</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["parte en <i>x</i>", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>El límite es −√3 ≈ −1.732. La <b>recta tangente</b> en el punto va a lo largo de <b>r</b>′: (1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩. Al dividir entre la longitud se obtiene la <b>tangente unitaria</b>, <b>T</b> = <b>r</b>′/|<b>r</b>′|.</p>
      <p>Las reglas habituales siguen valiendo, con dos productos que hay que cuidar: (<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′, y el mismo patrón para ×, conservando el orden.</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "Secantes que se acercan a r′",
  },
  {
    kicker: '2.3', title: "Longitud de arco", sub: "sumando la rapidez",
    body: `
      <p class="lede">En un tiempo corto <i>dt</i> el punto recorre una distancia |<b>r</b>′(<i>t</i>)| <i>dt</i>. Al sumarlas se obtiene la <b>longitud</b> de la curva:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>Para la hélice la rapidez nunca cambia: |<b>r</b>′| = √(4 sen² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)}. Por lo tanto, una vuelta mide</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>Eso es un poco más que la circunferencia de la sombra, 4π ≈ ${f(4 * Math.PI, 3)}, porque la curva además sube. Las cuerdas rojas se acercan a la longitud por debajo:</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>Medir a lo largo de la curva da el <b>parámetro de longitud de arco</b> <i>s</i> = (√65/4)<i>t</i>. Una curva escrita en términos de <i>s</i> se mueve con rapidez 1.</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "Cuerdas que se acercan a una vuelta",
  },
  {
    kicker: '2.4', title: "Curvatura", sub: "qué tan fuerte se curva una curva",
    body: `
      <p class="lede">La <b>curvatura</b> κ es qué tan rápido gira la tangente unitaria por unidad de distancia a lo largo de la curva. Una recta tiene κ = 0, y una circunferencia de radio <i>ρ</i> tiene κ = 1/<i>ρ</i>:</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>Para la hélice, <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sen <i>t</i>, 0⟩, y la fórmula da una constante:</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>Eso es un poco menos que el 1/2 de su sombra de radio 2. Subir endereza la curva.</p>
      <p>La <b>circunferencia osculatriz</b> azul (la circunferencia que “besa” a la curva) tiene radio 1/κ = 65/32 ≈ ${f(M.RHO, 3)} y es la circunferencia que mejor se ajusta a la curva en el punto. Para una gráfica <i>y</i> = <i>f</i>(<i>x</i>), κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup>. La parábola <i>y</i> = <i>x</i>² tiene κ = 2 en su vértice, y la curvatura disminuye hacia 0 a medida que la parábola se endereza.</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "La circunferencia que mejor se ajusta",
  },
  {
    kicker: '2.5', title: "El sistema móvil", sub: "T, N y B",
    body: `
      <p class="lede">En cada punto, tres vectores unitarios perpendiculares viajan con la curva:</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> apunta hacia donde va la curva. <b>N</b> apunta hacia donde está girando, hacia el centro de la circunferencia osculatriz. <b>B</b>, la <b>binormal</b>, es perpendicular al plano en el que se curva la curva.</p>
      <p>Para la hélice, <b>N</b> = ⟨−cos <i>t</i>, −sen <i>t</i>, 0⟩ siempre apunta directo hacia el eje, a nivel del piso. La binormal es ⟨sen <i>t</i>, −cos <i>t</i>, 8⟩/√65, que se mantiene inclinada ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° respecto de la vertical y gira con la hélice.</p>
      <p>La rapidez con que gira <b>B</b> mide la <b>torsión</b>, el alabeo fuera del plano. Una curva plana tiene torsión cero. La hélice tiene torsión constante 4/65.</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "T, N y B recorriendo la hélice",
  },
  {
    kicker: '2.6', title: "Movimiento en el espacio", sub: "velocidad y aceleración",
    body: `
      <p class="lede">Para un objeto en movimiento, <b>r</b>′ es la <b>velocidad</b> <b>v</b>, |<b>v</b>| es la <b>rapidez</b> y <b>v</b>′ es la <b>aceleración</b> <b>a</b>. En sentido inverso, se integra la aceleración y se usan los valores iniciales.</p>
      <p>Una pelota sale del suelo con <b>v</b>(0) = ⟨3, 2, 8⟩ m/s, y la gravedad da <b>a</b> = ⟨0, 0, −9.8⟩ m/s². Al integrar dos veces desde <b>r</b>(0) = <b>0</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p>Alcanza su punto más alto cuando <i>z</i>′ = 0, en <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s y a una altura de ${f(M.ZTOP, 3)} m. Aterriza en <i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s, a ${f(M.RANGE, 2)} m del punto de lanzamiento a lo largo del suelo.</p>
      <p>La aceleración se descompone en una parte a lo largo de la trayectoria y otra transversal a ella, <b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b>:</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>En el lanzamiento <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s², así que la pelota va frenándose. En el punto más alto <i>a</i><sub>T</sub> = 0 y los 9.8 m/s² completos curvan la trayectoria.</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "Un proyectil en el espacio",
  },
];

export const PLATES = {
  hCurve: { text: "La hélice r(t) = ⟨2 cos t, 2 sen t, t/4⟩ para 0 ≤ t ≤ 4π: dos vueltas alrededor del eje z, subiendo π/2 por vuelta.", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "Si se proyecta cada punto al piso, la hélice se convierte en la circunferencia x² + y² = 4. La altura que se olvida es t/4.", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["altura perdida", f(M.R(s.helix)[2])]] },
  hPoint: { text: "El punto en la punta del vector de posición r(t), dibujado desde el origen.", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "La hélice y el punto donde t = π/3: (2 cos π/3, 2 sen π/3, π/12) = (1, √3, π/12).", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "La cuerda a r(t + h), dividida entre h. Al reducirse h, gira hasta quedar sobre la tangente y su longitud se acerca a la rapidez.", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "La derivada r′(π/3) = ⟨−√3, 1, 1/4⟩, dibujada desde el punto, y la recta tangente que pasa por él.", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "Una vuelta de la hélice, 0 ≤ t ≤ 2π. Su rapidez es constante, así que su longitud es rapidez × tiempo.", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["circunferencia de la sombra", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "Cuerdas rectas entre puntos igualmente espaciados en t. Cada una es más corta que el arco que corta, así que el total sube hasta la longitud por debajo.", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["se queda corta por", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "Todo punto de una hélice es como cualquier otro, así que su curvatura es la misma en todas partes.", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["κ de la circunferencia de la sombra", '1/2']] },
  kCircle: { text: "La circunferencia osculatriz está en el plano de T y N, tiene radio 1/κ y su centro está a una distancia 1/κ a lo largo de N. Coincide con la posición, la dirección y la curvatura de la curva en el punto.", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "El punto donde la circunferencia toca la curva. Su centro queda apenas más allá del eje z, a 65/32 − 2 = 1/32 de él.", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "La hélice, con el sistema móvil dibujado donde está ahora el punto.", facts: s => [['t', f(s.frame)]] },
  fT: { text: "La tangente unitaria T = r′/|r′|. Sube con el mismo ángulo en todas partes: su parte en z siempre es 1/√65 ≈ 0.124.", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "La normal principal N = T′/|T′|, hacia el centro de curvatura. Para la hélice apunta a nivel del piso y directo hacia el eje.", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "La binormal B = T × N, perpendicular al plano de curvatura. Para la hélice se inclina lo mismo en todos los puntos y gira con ella.", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["ángulo respecto de la vertical", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "La trayectoria de la pelota, una parábola en el plano vertical que pasa por el punto de lanzamiento en la dirección ⟨3, 2⟩. La línea tenue debajo es su sombra.", facts: () => [['top', `${f(M.ZTOP, 3)} m a los ${f(M.TTOP, 3)} s`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "La pelota en el tiempo t, y su sombra en el suelo moviéndose con una rapidez constante de √13 ≈ 3.606 m/s.", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "La velocidad, tangente a la trayectoria, dibujada a 0.25 m por m/s. Solo cambia su parte en z.", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "La aceleración de la gravedad, 9.8 m/s² directo hacia abajo en todo instante, dibujada a 0.1 m por m/s². Su parte a lo largo de v frena la pelota al subir y la acelera al bajar.", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};
