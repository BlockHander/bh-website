// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const [dRe, dIm] = M.eig2(M.jac(0))[0], [sU, sS] = M.eig2(M.jac(Math.PI)).map(e => e[0]).sort((a, b) => b - a);
const nodeEv = M.eig2(M.compJ(0.5, 0.5)).map(e => e[0]).sort((a, b) => b - a);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Sistemas no lineales", sub: "equilibrios, linealización y ciclos",
    body: `
      <p class="lede">Un péndulo obedece ${t(String.raw`\theta'' = -\sin\theta`)} (con longitud igual a <i>g</i>, en cualquier unidad). Como sistema, con ω = θ′:</p>
      <div class="eq">${tex(String.raw`\theta' = \omega, \qquad \omega' = -\sin\theta`)}</div>
      <p>El seno lo hace <b>no lineal</b>: no hay fórmula para θ(<i>t</i>) en funciones elementales. Pero el plano de fase aún lo muestra todo. Multiplica ${t(String.raw`\omega' = -\sin\theta`)} por ω e integra: la energía</p>
      <div class="eq">${tex(String.raw`E = \tfrac12\omega^2 - \cos\theta`)}</div>
      <p>es constante a lo largo de cada trayectoria, así que las trayectorias son sus curvas de nivel. Las oscilaciones pequeñas (<i>E</i> &lt; 1) son lazos cerrados alrededor del reposo colgante. Las grandes (<i>E</i> &gt; 1) pasan por arriba y se van hacia un lado: el péndulo da vueltas. Entre ellas, en azul, está la <b>separatriz</b> <i>E</i> = 1, la oscilación que apenas llega arriba.</p>
      <p>Soltado desde 2 rad, el péndulo tarda ${f(M.PEND_PER)} en volver, no los ${f(M.SMALL_PER)} de una oscilación pequeña: las oscilaciones grandes son más lentas. Este capítulo lee esas imágenes sin resolver: equilibrios (7.1), depredadores (7.2), competidores (7.3) y ciclos límite (7.4).</p>`,
    cam: cam('pend', 31, { az: 10, el: 8, dx: -2.3 }), lit: 'pendRun', look: {}, scene: 'pend',
    fig: "El péndulo en su plano de fase",
  },
  {
    kicker: '7.1', title: "Equilibrios y linealización", sub: "acercarse a un punto fijo",
    body: `
      <p class="lede">Añade fricción: ${t(String.raw`\theta'' + 0.5\theta' + \sin\theta = 0`)}. El sistema ${t(String.raw`\theta' = \omega,\ \omega' = -0.5\omega - \sin\theta`)} tiene <b>equilibrios</b>, puntos donde ambas tasas se anulan, en ω = 0 y ${t(String.raw`\sin\theta = 0`)}: colgando hacia abajo (θ = 0, 2π) y en equilibrio arriba (θ = π).</p>
      <p>Cerca de un equilibrio, un sistema no lineal se comporta como uno lineal. Sustituye cada tasa por su plano tangente, sus términos de Taylor de primer orden. La matriz de derivadas parciales es el <b>jacobiano</b>:</p>
      <div class="eq">${tex(String.raw`J = \begin{pmatrix} \partial_\theta\theta' & \partial_\omega\theta' \\ \partial_\theta\omega' & \partial_\omega\omega' \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -\cos\theta & -0.5 \end{pmatrix}`)}</div>
      <ul>
        <li>En (0, 0): ${t(String.raw`\lambda^2 + 0.5\lambda + 1 = 0`)}, ${t(String.raw`\lambda = ${f(dRe)} \pm ${f(Math.abs(dIm), 3)}i`)}. Un <b>sumidero espiral</b>: la oscilación se apaga.</li>
        <li>En (π, 0): ${t(String.raw`\lambda^2 + 0.5\lambda - 1 = 0`)}, ${t(String.raw`\lambda = ${f(sU, 3)},\ ${f(sS, 3).replace('−', '-')}`)}. Un <b>punto silla</b>: en equilibrio arriba, cae.</li>
      </ul>
      <p>El tipo lineal se conserva cuando los valores propios tienen parte real distinta de cero (Hartman–Grobman); un centro no, ya que un pequeño término no lineal puede convertirlo en una espiral lenta. El péndulo rojo da una vuelta por arriba y se estabiliza en 2π, un giro después.</p>`,
    cam: cam('damped', 23, { az: -8 }), lit: 'dEq', look: {}, scene: 'damped',
    fig: "El péndulo amortiguado",
  },
  {
    kicker: '7.2', title: "Depredador y presa", sub: "las ecuaciones de Lotka–Volterra",
    body: `
      <p class="lede">Las presas <i>x</i> crecen cuando están solas; los depredadores <i>y</i> se extinguen cuando están solos; los encuentros, a una tasa proporcional a <i>xy</i>, alimentan a los depredadores y cuestan presas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - 0.5y) \\ y' &= y(-0.75 + 0.25x) \end{aligned}`)}</div>
      <p>Los equilibrios son (0, 0), un punto silla, y (${M.LV_EQ.join(', ')}), donde cada población mantiene estable a la otra. Ahí el jacobiano es ${t(String.raw`\begin{pmatrix} 0 & -1.5 \\ 0.5 & 0 \end{pmatrix}`)}, ${t(String.raw`\lambda = \pm ${f(Math.sqrt(0.75), 3)}i`)}: un centro, en el que la linealización por sí sola no es confiable.</p>
      <p>Dividir las ecuaciones y separar variables lo resuelve. La cantidad</p>
      <div class="eq">${tex(String.raw`V = 0.25x - 0.75\ln x + 0.5y - \ln y`)}</div>
      <p>es constante en cada solución, así que las órbitas son sus curvas de nivel cerradas. Las poblaciones ciclan para siempre: las presas se disparan, los depredadores las siguen, las presas se desploman, los depredadores pasan hambre. A la derecha, las presas (azul) alcanzan su máximo primero y los depredadores (rojo) después de ellas.</p>
      <p>La órbita roja desde (3, 4.5) tarda ${f(M.LV_PER)} en dar la vuelta; las órbitas pequeñas tardan ${t(String.raw`2\pi/\sqrt{0.75}`)} ≈ ${f(M.LV_SMALL_PER)}. Promediadas sobre cualquier ciclo, las poblaciones son iguales al equilibrio (3, 2).</p>`,
    cam: { ...pair('lv', 'lvT', 34), target: [(CENTER.lv[0] + CENTER.lvT[0]) / 2 - 0.6, CENTER.lv[1], 0] }, lit: 'lvRun', look: {}, scene: 'lv',
    fig: "Depredador y presa",
  },
  {
    kicker: '7.3', title: "Especies en competencia", sub: "coexistencia o exclusión",
    body: `
      <p class="lede">Dos especies que comen el mismo alimento crecen cada una de forma logística y se estorban entre sí:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x' &= x(1 - x - y) \\ y' &= y(0.75 - y - 0.5x) \end{aligned}`)}</div>
      <p>Al igualar ambas tasas a cero salen cuatro equilibrios. Sus jacobianos:</p>
      <ul>
        <li>(0, 0): λ = 1, 0.75, una fuente. Las poblaciones pequeñas crecen.</li>
        <li>(1, 0) y (0, 0.75): puntos silla (λ = −1, 0.25 y 0.25, −0.75). Cualquiera de las especies sola puede ser invadida por la otra.</li>
        <li>(0.5, 0.5): λ = ${f(nodeEv[0], 3)}, ${f(nodeEv[1], 3)}, un <b>nodo estable</b>.</li>
      </ul>
      <p>Toda trayectoria con ambas especies presentes termina en (0.5, 0.5): <b>coexisten</b>. La roja empieza con <i>x</i> cerca de su capacidad de carga y unos pocos de <i>y</i>; <i>y</i> invade y las dos se estabilizan juntas.</p>
      <p>El resultado depende de cuánto presiona cada especie a la otra. Aquí cualquiera de las especies, en su propia capacidad de carga, aún deja espacio para que la otra invada (los dos puntos de una sola especie son puntos silla), así que coexisten. Con una rivalidad más fuerte esos puntos se vuelven estables, el punto del medio se vuelve un punto silla y gana una especie, cuál depende del inicio: <b>exclusión competitiva</b>.</p>`,
    cam: cam('compete', 23, { az: 6 }), lit: 'cEq', look: {}, scene: 'compete',
    fig: "Dos especies se estabilizan juntas",
  },
  {
    kicker: '7.4', title: "Ciclos límite", sub: "una órbita cerrada aislada",
    body: `
      <p class="lede">El oscilador de van der Pol, al principio un modelo de un circuito de tubos de vacío, tiene un amortiguamiento que cambia de signo:</p>
      <div class="eq">${tex(String.raw`x'' - (1 - x^2)x' + x = 0 \qquad\text{or}\qquad x' = y,\quad y' = (1 - x^2)y - x`)}</div>
      <p>Para |<i>x</i>| &lt; 1 el amortiguamiento es negativo e inyecta energía; para |<i>x</i>| &gt; 1 es positivo y la drena. El único equilibrio, el origen, tiene ${t(String.raw`J = \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}`)} y ${t(String.raw`\lambda = \tfrac12 \pm ${f(Math.sqrt(0.75), 3)}i`)}: una fuente espiral.</p>
      <p>Las oscilaciones pequeñas crecen y las grandes se reducen, así que ambas se acercan a una órbita cerrada entre ellas, el <b>ciclo límite</b> azul. A diferencia de las órbitas de un centro, está aislada: las trayectorias cercanas se enroscan hacia ella, desde dentro y desde fuera. Hace oscilar a <i>x</i> entre ±${f(M.VDP_AMP)} con periodo ${f(M.VDP_PER)}, sea cual sea el inicio.</p>
      <p>El <b>teorema de Poincaré–Bendixson</b> dice que esto es lo único nuevo en el plano: una trayectoria acotada que se mantiene lejos de los equilibrios debe acercarse a una órbita cerrada. En tres dimensiones hay espacio para más, incluido el caos.</p>`,
    cam: cam('cycle', 23, { az: -6 }), lit: 'limitCycle', look: {}, scene: 'cycle',
    fig: "El ciclo límite de van der Pol",
  },
];

const run = (tab, key, T, n = ['x', 'y']) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [[n[0], f(p[0])], [n[1], f(p[1])]]; };
export const PLATES = {
  pendField: { text: "En cada estado (θ, ω), la dirección en que se mueve: (ω, −sin θ).", facts: () => [['equilibria', "θ = 0, ±π, ±2π"]] },
  pendFamily: { text: "Las trayectorias son curvas de nivel de la energía ω²/2 − cos θ: lazos cerrados debajo de la energía 1, curvas que siguen de largo arriba.", facts: () => [["energías dibujadas", M.PEND_E.filter(e => e !== 1).map(e => f(e, 1)).join(', ')]] },
  separatrix: { text: "Energía exactamente 1: ω = ±2cos(θ/2). Tarda una eternidad en llegar arriba.", facts: () => [["arriba en", "θ = ±π"]] },
  pendEq: { text: "Colgando hacia abajo, θ = 0 y ±2π: centros. En equilibrio arriba, θ = ±π: puntos silla.", facts: () => [['stable', 'hanging'], ['unstable', "arriba"]] },
  pendRun: { text: "Soltado desde 2 rad en reposo: energía −cos 2, un lazo cerrado.", facts: s => { const p = M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER)); return [['θ', f(p[0])], ['ω', f(p[1])], ['period', f(M.PEND_PER)]]; } },
  pendulum: { text: "El péndulo mismo, oscilando con el punto rojo.", facts: s => [['θ', f(M.pos(M.PEND_TAB, M.loopT(M.clk(s, 'pend'), M.PEND_PER))[0])]] },
  dField: { text: "El campo amortiguado: la fricción inclina cada flecha hacia ω = 0.", facts: () => [['damping', '0.5']] },
  dFamily: { text: "Toda trayectoria se enrosca hacia un reposo colgante, algunas después de dar vueltas por arriba.", facts: () => [['sinks', "θ = 0, 2π"]] },
  dEq: { text: "Sumideros espirales en (0, 0) y (2π, 0); un punto silla en (π, 0).", facts: () => [["λ en 0", `${f(dRe)} ± ${f(Math.abs(dIm), 3)}i`], ["λ en π", `${f(sU, 3)}, ${f(sS, 3)}`]] },
  dRun: { text: "Desde (0.8, 2.8): pasa una vez por arriba y luego se estabiliza en 2π.", facts: run(M.D_TAB, 'damped', M.D_T, ['θ', 'ω']) },
  lvField: { text: "Las presas crecen cuando los depredadores están debajo de 2; los depredadores crecen cuando las presas están arriba de 3.", facts: () => [['equilibrium', '(3, 2)']] },
  lvFamily: { text: "Órbitas cerradas alrededor de (3, 2), curvas de nivel de V = 0.25x − 0.75 ln x + 0.5y − ln y.", facts: () => [["periodo de la órbita pequeña", f(M.LV_SMALL_PER)]] },
  lvEq: { text: "(3, 2): un centro, ambas poblaciones estables. (0, 0): un punto silla.", facts: () => [["λ en (3, 2)", `±${f(Math.sqrt(0.75), 3)}i`]] },
  lvRun: { text: "Un ciclo desde (3, 4.5); V se mantiene igual en toda la vuelta.", facts: s => { const p = M.pos(M.LV_TAB, M.loopT(M.clk(s, 'lv'), M.LV_PER)); return [['prey', f(p[0])], ['predators', f(p[1])], ['V', f(M.lvV(...p), 3)]]; } },
  lvTime: { text: "El mismo ciclo contra el tiempo: las presas (azul) suben y bajan primero, los depredadores (rojo) las siguen.", facts: () => [['period', f(M.LV_PER)]] },
  cField: { text: "El campo de dos especies en competencia.", facts: () => [['equilibria', '4']] },
  cFamily: { text: "Con ambas especies presentes, toda trayectoria termina en (0.5, 0.5).", facts: () => [['outcome', 'coexistence']] },
  cEq: { text: "(0, 0) una fuente; (1, 0) y (0, 0.75) puntos silla (abiertos); (0.5, 0.5) un nodo estable (relleno).", facts: () => [["λ en (0.5, 0.5)", nodeEv.map(v => f(v, 3)).join(', ')]] },
  cRun: { text: "Desde (1.3, 0.05): y invade y ambas se estabilizan en (0.5, 0.5).", facts: run(M.C_TAB, 'compete', M.C_T) },
  vField: { text: "El campo de van der Pol: x′ = y, y′ = (1 − x²)y − x.", facts: () => [["λ en 0", `0.50 ± ${f(Math.sqrt(0.75), 3)}i`]] },
  limitCycle: { text: "El ciclo límite: la única órbita cerrada, a la que se llega desde ambos lados.", facts: () => [['amplitude', f(M.VDP_AMP)], ['period', f(M.VDP_PER)]] },
  vIn: { text: "Desde (0.1, 0), cerca del origen inestable: se enrosca hacia afuera hasta el ciclo.", facts: run(M.VDP_TAB_IN, 'cycle', M.VDP_T) },
  vOut: { text: "Desde (−0.5, 3.4), afuera: se enrosca hacia adentro hasta el ciclo.", facts: run(M.VDP_TAB_OUT, 'cycle', M.VDP_T) },
};
