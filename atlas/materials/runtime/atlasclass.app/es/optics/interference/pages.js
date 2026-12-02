// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Interferencia", sub: "dos ondas, franjas y películas delgadas",
    body: `
      <p class="lede">Si haces pasar un láser por dos rendijas angostas, la luz en una pantalla más allá no son dos líneas brillantes, sino una fila de franjas brillantes y oscuras. Donde las ondas de las dos rendijas llegan en fase, se refuerzan; donde llegan con media longitud de onda de diferencia, se anulan.</p>
      <p>En la figura las crestas se abren desde cada rendija como semicircunferencias, rojas de una y azules de la otra. Un punto se desliza por la pantalla mientras se comparan sus dos longitudes de camino: brillante donde difieren en un número entero de longitudes de onda, oscuro a la mitad entre ellas.</p>
      <p>Los rayos no pueden explicar esto; hace falta tratar la luz como onda. Este capítulo expone cuándo las ondas se suman y se anulan, y luego sigue esa única regla a través de las rendijas de Young, las películas delgadas y los recubrimientos, el interferómetro de Michelson y los anillos de Newton.</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "Dos rendijas",
  },
  {
    kicker: '5.1', title: "Superposición y coherencia", sub: "las ondas se suman; las intensidades no necesariamente",
    body: `
      <p class="lede">Donde dos ondas de luz se superponen, sus campos eléctricos se suman. Es el <b>principio de superposición</b>, y se cumple porque las ecuaciones de Maxwell son lineales.</p>
      <p>Dos ondas de igual amplitud <i>A</i> y la misma frecuencia, desfasadas por una fase δ, se suman en una onda de amplitud 2<i>A</i>|cos(δ/2)|. La intensidad es proporcional al cuadrado de la amplitud, así que</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>donde <i>I</i><sub>0</sub> es la intensidad de una onda sola. En fase (δ = 0, 2π, …) la intensidad es 4<i>I</i><sub>0</sub>, no 2<i>I</i><sub>0</sub>: interferencia <b>constructiva</b>. Con medio ciclo de desfase (δ = π, 3π, …) es cero: <b>destructiva</b>. La energía no se pierde, sino que se redistribuye: promediada sobre δ, la intensidad es 2<i>I</i><sub>0</sub>. En la figura δ da una vuelta completa y la suma crece y se anula.</p>
      <p>Una diferencia de camino Δ entre las dos ondas produce una diferencia de fase</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>así que para que haya brillo se necesita Δ = <i>m</i>λ, y para que haya oscuridad, Δ = (<i>m</i> + ½)λ. Esto solo se observa si la fase entre las ondas se mantiene estable: las ondas deben ser <b>coherentes</b>. Dos lámparas separadas no lo son; sus fases cambian muchas veces por nanosegundo y las franjas se borran. Los experimentos de interferencia dividen un solo haz en dos. Aun así, la diferencia de camino debe quedar dentro de la <b>longitud de coherencia</b> de la luz: cerca de un micrómetro para luz blanca, y por eso las películas de jabón muestran color solo cuando son delgadas, y hasta cientos de metros para un láser estabilizado.</p>
    `,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "Dos ondas y su suma",
  },
  {
    kicker: '5.2', title: "La doble rendija de Young", sub: "brillante donde los caminos difieren en longitudes de onda enteras",
    body: `
      <p class="lede">El experimento de Thomas Young, de los primeros años de 1800, fue la primera evidencia convincente de que la luz es una onda. La luz de una fuente pasa por dos rendijas separadas una distancia <i>d</i>; las dos rendijas actúan como dos fuentes coherentes.</p>
      <p>Para un punto de una pantalla lejana a un ángulo θ, el camino desde una rendija es más largo en <i>d</i> sen θ. Las franjas brillantes y oscuras caen en</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>En una pantalla a una distancia <i>L</i>, con ángulos pequeños (sen θ ≈ tan θ = <i>y</i>/<i>L</i>), las franjas brillantes están espaciadas uniformemente:</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>Un láser de helio-neón (λ = ${Y.lam} nm) que pasa por rendijas separadas ${Y.d} mm sobre una pantalla a ${Y.L.toFixed(2)} m da franjas separadas ${M.Y_DY.toFixed(2)} mm; la primera franja brillante queda a solo ${M.Y_TH1.toFixed(3)}° del centro. Medir Δ<i>y</i>, <i>L</i> y <i>d</i> permite medir λ, y así fue como Young halló por primera vez las longitudes de onda de la luz.</p>
      <p>En la figura, dibujada en longitudes de onda, las rendijas están a ${M.YF.d}λ y la pantalla a ${M.YF.L}λ, así que las franjas quedan a unos ${M.YF_DY}λ de distancia. La curva junto a la pantalla es la intensidad, cos²(πΔ/λ). (Las rendijas reales también tienen ancho; el capítulo 6 muestra cómo eso atenúa las franjas exteriores.)</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "La doble rendija de Young",
  },
  {
    kicker: '5.3', title: "Películas delgadas", sub: "burbujas de jabón y lentes con recubrimiento",
    body: `
      <p class="lede">Una película delgada refleja la luz en sus dos superficies. Las dos reflexiones se superponen, y el espesor de la película fija el camino entre ellas.</p>
      <p>La segunda reflexión recorre 2<i>t</i> más, a través de una película de índice <i>n</i>, así que el camino óptico extra es 2<i>nt</i> (con incidencia casi normal). Una regla más: una reflexión en un medio de índice <b>mayor</b> invierte la fase de la onda en π (media longitud de onda); una reflexión en un índice menor no lo hace.</p>
      <p>Un <b>recubrimiento antirreflejante</b> de MgF<sub>2</sub> (<i>n</i> = ${M.N_MGF2}) sobre vidrio (<i>n</i> = ${M.N_GLASS}): ambas reflexiones son en un índice mayor, así que ambas se invierten, y solo importa 2<i>nt</i>. Se anulan cuando 2<i>nt</i> = λ/2, una capa de cuarto de onda:</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>El vidrio sin recubrir refleja ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} de la luz en cada superficie; este recubrimiento lo reduce a cerca de ${pct(M.R_COATED)} a ${M.AR.lam} nm. La cancelación es incompleta porque las dos reflexiones no son iguales, y se debilita hacia los extremos del espectro, por eso las lentes con recubrimiento se ven ligeramente moradas. En la figura el recubrimiento se engrosa de ${M.FILM.lo} a ${M.FILM.hi} nm y el valle de reflectancia se desliza por el espectro, ubicado en λ = 4<i>nt</i>.</p>
      <p>Una <b>película de jabón</b> en el aire tiene una sola inversión (en su cara frontal), así que refleja con más fuerza una longitud de onda cuando 2<i>nt</i> = (<i>m</i> + ½)λ. La película más delgada que refleja con fuerza ${M.AR.lam} nm mide ${M.SOAP_T.toFixed(0)} nm de espesor. Cuando una película se adelgaza por drenaje a menos de un cuarto de la longitud de onda visible más corta, todos los colores se anulan y la película se ve negra justo antes de reventar.</p>
    `,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "Un recubrimiento antirreflejante",
  },
  {
    kicker: '5.4', title: "El interferómetro de Michelson", sub: "medir con longitudes de onda",
    body: `
      <p class="lede">El interferómetro de Albert Michelson (1881) divide un haz en dos con un espejo semiplateado, envía las mitades por dos brazos hasta unos espejos y las vuelve a juntar en un detector.</p>
      <p>Mover un espejo una distancia <i>d</i> alarga el viaje de ida y vuelta de ese haz en 2<i>d</i>. Cada vez que 2<i>d</i> crece una longitud de onda, el detector pasa por un ciclo de brillo y oscuridad, una franja:</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>Contar ${M.MICH.N} franjas de luz de helio-neón (${M.MICH.lam} nm) significa que el espejo se movió</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>En la figura el espejo recorre ${M.MF.hi} longitudes de onda (dibujadas muy ampliadas) y regresa, y el brillo del detector sube y baja ${2 * M.MF.hi} veces en cada sentido.</p>
      <p>Michelson y Morley lo usaron en 1887 para buscar el movimiento de la Tierra a través de un éter que transportara la luz, y no hallaron ninguno. El mismo diseño, con brazos de ${M.LIGO.arm} km de largo, es LIGO, que detectó por primera vez ondas gravitacionales en 2015: una onda con deformación de aproximadamente 10<sup>−21</sup> cambia la longitud de un brazo en cerca de ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m, aproximadamente 1/400 del ancho de un protón.</p>
    `,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "Un interferómetro de Michelson",
  },
  {
    kicker: '5.5', title: "Los anillos de Newton", sub: "probar una lente con sus propios reflejos",
    body: `
      <p class="lede">Apoya una lente ligeramente curva sobre una placa plana de vidrio. Entre ellas hay una cuña de aire, de espesor cero en el centro, que se engrosa hacia afuera como <i>t</i> = <i>r</i>²/2<i>R</i> para una superficie de lente de radio <i>R</i>.</p>
      <p>La luz se refleja en la parte inferior de la lente y en la parte superior de la placa. La segunda reflexión (en vidrio, desde el aire) se invierte; la primera no. Así que las dos se anulan donde el camino extra 2<i>t</i> es un número entero de longitudes de onda, incluido el centro, que es oscuro. Los anillos oscuros caen en</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>Para luz de sodio (${M.NR.lam} nm) y <i>R</i> = ${M.NR.R.toFixed(2)} m, los primeros tres anillos oscuros tienen radios de ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm. Se van juntando hacia afuera, pues <i>r</i> crece solo como √<i>m</i>, y crecen con √λ: en la figura la longitud de onda recorre de ${M.NR.lo} a ${M.NR.hi} nm y los anillos se expanden y se contraen.</p>
      <p>Newton describió estos anillos en su <i>Opticks</i> (1704) sin aceptar que la luz fuera una onda. Los ópticos aún usan este efecto: una lente colocada sobre una superficie patrón de la forma correcta muestra unos pocos anillos uniformes, o ninguno, cuando es buena, y anillos desiguales donde no lo es.</p>
    `,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "Los anillos de Newton",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "Una onda, de amplitud 1.", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "Una segunda onda de la misma frecuencia y amplitud, desplazada por la fase δ.", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "Las dos sumadas punto por punto. Su amplitud es 2|cos(δ/2)|, y su intensidad es 4 cos²(δ/2) veces la de una onda.", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "Una barrera con dos rendijas angostas. La luz de una fuente pasa por ambas, así que actúan como fuentes coherentes.", facts: () => [["d (dibujada)", `${M.YF.d} λ`]] },
  screen: { text: "La pantalla, con la intensidad dibujada a un lado: brillante donde los dos caminos difieren en un número entero de longitudes de onda.", facts: () => [["L (dibujada)", `${M.YF.L} λ`], ["separación ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "Crestas separadas una longitud de onda: ondas planas que llegan desde la izquierda y semicircunferencias que se abren desde cada rendija. Donde una cresta se encuentra con otra, la luz es brillante.", facts: () => [] },
  paths: { text: "Los dos caminos hasta un punto de la pantalla. Su diferencia Δ, en longitudes de onda, decide qué tan brillante es el punto.", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `Vidrio, de índice ${M.N_GLASS}. Sin recubrir, refleja ${pct(M.R_BARE)} de la luz con incidencia normal.`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `Un recubrimiento de fluoruro de magnesio, de índice ${M.N_MGF2}, entre el aire y el vidrio.`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["cuarto de onda a 550 nm", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "Luz que llega casi vertical (dibujada inclinada para distinguir los rayos reflejados).", facts: () => [] },
  coatRefl: { text: "La reflexión en la parte superior del recubrimiento (roja) y la del vidrio debajo (azul). Ambas invierten la fase; la azul recorre 2nt más.", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["se anula mejor en", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "La reflectancia de la superficie recubierta a lo largo del espectro visible, frente al vidrio sin recubrir (línea gris).", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["mínima en", `${lm.toFixed(0)} nm`], ["R a 550 nm", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "Un espejo semiplateado a 45°: deja pasar la mitad de la luz y refleja la otra mitad.", facts: () => [] },
  mirror1: { text: "El espejo fijo, al final de un brazo.", facts: () => [] },
  mirror2: { text: "El espejo móvil. Cada λ/2 que se mueve añade λ al viaje de ida y vuelta y hace pasar una franja por el detector.", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["franjas pasadas", (2 * d).toFixed(2)]]; }) },
  laser: { text: `Un láser de helio-neón, ${M.MICH.lam} nm: coherente en mucho más que la diferencia entre los brazos.`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "El detector, donde los dos haces se recombinan. Su brillo es cos²(2πd/λ).", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "El haz láser, dividido en dos brazos y recombinado.", facts: () => [] },
  ringsTop: { text: "Los anillos vistos desde arriba, en luz reflejada. Oscuro en el centro, donde la lente toca la placa.", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "El brillo reflejado a lo largo de un diámetro: sen²(2πt/λ), cero donde el espesor del hueco es múltiplo de λ/2.", facts: () => [] },
  gapPlot: { text: `El espesor de la capa de aire bajo una superficie de lente de radio ${M.NR.R.toFixed(2)} m: t = r²/2R, unos pocos cientos de nanómetros en los anillos.`, facts: () => [["t en r = 1 mm", `${M.gap(1).toFixed(0)} nm`]] },
};
