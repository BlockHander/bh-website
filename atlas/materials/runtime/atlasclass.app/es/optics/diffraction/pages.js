// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Difracción", sub: "rendijas, aberturas y redes",
    body: `
      <p class="lede">La luz que pasa por un borde o por una abertura se abre hacia la sombra. Es la misma interferencia del capítulo 5, ahora entre las ondas de cada punto de una abertura, y pone un límite estricto a qué tan nítida puede ser una imagen.</p>
      <p>En la figura, una red de cientos de rendijas por milímetro descompone la luz blanca: en línea recta, todos los colores siguen juntos; a cada lado, cada color sale con su propio ángulo, el azul se desvía menos y el rojo más, orden tras orden. Al juntarse las rendijas, los abanicos se abren más.</p>
      <p>Este capítulo parte de la imagen de Huygens sobre cómo se propaga una onda, obtiene el patrón de una rendija y de una lente circular, y termina con las redes de difracción y la difracción de rayos X, que revela la separación entre los átomos.</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "Una red separa la luz en órdenes",
  },
  {
    kicker: '6.1', title: "Principio de Huygens", sub: "cada punto es una fuente nueva",
    body: `
      <p class="lede">Christiaan Huygens (1678): cada punto de un frente de onda actúa como fuente de pequeñas ondas esféricas, y el frente de onda un instante después es la superficie que toca a todas ellas.</p>
      <p>En una onda libre, eso solo reconstruye la misma cresta plana. En una abertura de una barrera, las ondas de los bordes no tienen nada a su lado que las enderece, así que las crestas después de la abertura se curvan hacia la sombra: <b>difracción</b>. Después, Fresnel añadió que las ondas interfieren, lo que da las direcciones brillantes y oscuras de la página siguiente.</p>
      <p>Cuánto se abre la onda depende de la abertura <i>a</i> comparada con la longitud de onda. La primera dirección de oscuridad está en</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>En la figura la abertura se estrecha de ${M.HUY.hi}λ a ${M.HUY.lo}λ y las líneas punteadas pasan de ±${M.spreadOf(M.HUY.hi).toFixed(0)}° a ±${M.spreadOf(M.HUY.lo).toFixed(0)}°. Una puerta (de cerca de un metro) mide 2 millones de longitudes de onda de luz de ancho, así que la luz la cruza casi sin abrirse y proyecta una sombra nítida; el sonido, con longitudes de onda cercanas a un metro, se abre al pasar por la puerta. Esa diferencia explica por qué la óptica geométrica funciona para la luz en tamaños cotidianos.</p>
    `,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "Una onda que se abre al pasar por una abertura",
  },
  {
    kicker: '6.2', title: "La rendija simple", sub: "oscuridad donde las dos mitades de la rendija se anulan",
    body: `
      <p class="lede">Divide una rendija de ancho <i>a</i> en dos mitades. En el ángulo en que un rayo del borde superior recorre λ más que uno del borde inferior, cada onda de la mitad superior tiene una pareja en la mitad inferior media longitud de onda atrás, y se anulan por pares: oscuridad.</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>Al sumar todas las ondas se obtiene la intensidad:</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>La banda brillante central llega hasta la primera franja oscura a cada lado, así que en una pantalla a una distancia <i>L</i> mide <b>2λ<i>L</i>/<i>a</i></b> de ancho, el doble que las bandas laterales; la primera banda lateral es solo ${(M.SIDE1 * 100).toFixed(1)}% tan brillante como el centro. Con luz de helio-neón (${S.lam} nm), una rendija de ${S.ex.toFixed(2)} mm y una pantalla a ${S.L.toFixed(2)} m, el centro mide ${M.SS_W.toFixed(1)} mm de ancho.</p>
      <p>En la figura la rendija se estrecha de ${S.hi} mm a ${S.lo} mm y el patrón se abre: cuanto más angosta la abertura, más ancha la luz. Esa relación inversa entre el tamaño de una abertura y el ángulo al que se abre su luz es el corazón de la difracción. Las franjas de una doble rendija (capítulo 5) son la fina graduación de este patrón: el ancho de la rendija fija la envolvente, la separación fija las franjas dentro de ella.</p>
    `,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "El patrón de una sola rendija",
  },
  {
    kicker: '6.3', title: "Aberturas circulares y resolución", sub: "el criterio de Rayleigh",
    body: `
      <p class="lede">Una lente o un espejo es una abertura circular. Una fuente puntual lejana vista a través de ella no forma una imagen puntual, sino un <b>patrón de Airy</b>: un disco brillante con anillos tenues, cuyo primer anillo oscuro está en</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>El 1.22 viene de la forma circular: es el primer cero de la función de Bessel <i>J</i><sub>1</sub>, ${M.FIRST_ZERO}, dividido entre π.</p>
      <p>Dos fuentes puntuales, como dos estrellas o dos puntos en una página, solo se distinguen si sus discos de Airy no se funden. Criterio de Lord Rayleigh: están <b>apenas resueltas</b> cuando el centro de una cae sobre el primer anillo oscuro de la otra. Entonces la suma baja a cerca de ${(73.5).toFixed(1)}% entre los picos. En la figura la separación recorre de ${M.AI.lo} a ${M.AI.hi} veces ese límite.</p>
      <p>La pupila del ojo, de ${M.EYE.D * 1000} mm de diámetro, con luz verde (${M.EYE.lam * 1e9} nm):</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>unos ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} minutos de arco, cerca de la agudeza real del ojo. El espejo de ${M.HUBBLE.D} m del Telescopio Espacial Hubble alcanza ${sci(M.HUBBLE_TH)} rad, ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} segundos de arco: los telescopios más grandes ven más detalle y también luz más tenue. El mismo límite acota a los microscopios en aproximadamente media longitud de onda, y fija el tamaño del punto láser que lee un disco Blu-ray.</p>
    `,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "El criterio de Rayleigh",
  },
  {
    kicker: '6.4', title: "Redes de difracción", sub: "muchas rendijas, direcciones nítidas",
    body: `
      <p class="lede">Una <b>red</b> es un gran número de rendijas (o surcos) igualmente espaciadas, a una distancia <i>d</i> entre sí. Las ondas de todas ellas están en fase solo donde las vecinas difieren en un número entero de longitudes de onda:</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>es la misma condición que en dos rendijas, pero con miles de fuentes las líneas brillantes se vuelven muy angostas y la luz entre ellas casi se anula por completo. Una red de ${M.GR.lpmm} líneas por mm tiene <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm. La luz de un láser verde (532 nm) sale a ${g532[0].toFixed(1)}° en primer orden, ${g532[1].toFixed(1)}° en segundo y ${g532[2].toFixed(1)}° en tercero; un cuarto requeriría sen θ > 1, así que no existe.</p>
      <p>Cada longitud de onda tiene su propio ángulo, así que una red es un espectrómetro, más lineal y más dispersivo que un prisma. En la figura el trazado se aprieta de ${M.GR.lo} a ${M.GR.hi} líneas por mm y los órdenes de colores se abren hacia afuera.</p>
      <p>Qué tan cercanas pueden estar dos longitudes de onda y aun así separarse es el <b>poder de resolución</b>: el número de líneas iluminadas, <i>N</i>, por el orden:</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>Separar las dos líneas amarillas del sodio, ${M.NA_D[0]} y ${M.NA_D[1]} nm, requiere <i>R</i> ≈ ${M.NA_R.toFixed(0)}: al menos ${M.linesNeeded(1)} líneas en primer orden. El brillo de arcoíris de un CD o un DVD es la separación entre sus pistas actuando como una red de reflexión.</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "Una red de difracción",
  },
  {
    kicker: '6.5', title: "Difracción de rayos X", sub: "un cristal como red",
    body: `
      <p class="lede">Los rayos X tienen longitudes de onda cercanas a 0.1 nm, la separación entre los átomos de un sólido. Los planos de átomos de un cristal reflejan cada uno un poco del haz de rayos X, y las reflexiones se suman solo en los ángulos donde están en fase.</p>
      <p>El rayo que se refleja en el siguiente plano hacia abajo recorre un tramo extra de 2<i>d</i> sen θ, donde θ es el ángulo rasante medido desde los planos. Para una reflexión fuerte, ese tramo debe ser un número entero de longitudes de onda: la <b>condición de Bragg</b> (W. H. y W. L. Bragg, 1913):</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>La sal de roca tiene una celda cúbica de ${M.NACL.a.toFixed(3)} nm por lado, con una familia de planos separados ${M.NACL.d.toFixed(3)} nm. Los rayos X Kα del cobre (λ = ${M.CU_KA} nm) se reflejan en ellos a</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>En la figura el ángulo del haz recorre de ${M.BR.lo}° a ${M.BR.hi}°, y el desvío (rojo) crece hasta una longitud de onda completa a ${M.braggAngle(1).toFixed(1)}°. A la inversa, los ángulos medidos dan las separaciones, y las separaciones dan la estructura: así se descubrió la disposición de los átomos en la sal, en los metales y, en 1953, la doble hélice del ADN.</p>
    `,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Reflexión de Bragg",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "Una abertura en una barrera, de unas pocas longitudes de onda de ancho. Se estrecha y se ensancha durante el ciclo.", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "Llega una onda plana: crestas rectas, separadas una longitud de onda.", facts: () => [] },
  spread: { text: "Las crestas después de la abertura: rectas en el centro, curvándose en cada borde hacia la sombra.", facts: s => fx(s, 'huygens', c => [["primer mínimo en", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "Ondas de Huygens desde puntos a lo largo de la abertura. Cada una se abre como una semicircunferencia; la nueva cresta las toca a todas.", facts: () => [] },
  slitPattern: { text: "La intensidad en una pantalla a 1 m, para luz de helio-neón que pasa por una rendija.", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "Las primeras franjas oscuras, donde a sen θ = ±λ: las dos mitades de la rendija se anulan.", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "La banda brillante central, de 2λL/a de ancho: el doble que cada banda lateral.", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "La imagen de la primera fuente puntual: un disco de Airy y sus anillos tenues.", facts: () => [["primer anillo oscuro", "sen θ = 1.22 λ/D"]] },
  starB: { text: "La imagen de la segunda fuente, de la misma forma, desplazada por su separación angular.", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "Las dos intensidades sumadas: lo que recibe un detector o la retina. Por debajo del límite de Rayleigh, el valle entre los picos desaparece.", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["valle entre los picos", `${(mid / peak * 100).toFixed(0)}% del máximo`]]; }) },
  grating: { text: "Una red de difracción: muchas rendijas paralelas, igualmente espaciadas.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["líneas por mm", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "Luz blanca, aquí con tres colores: azul de 450 nm, verde de 532 nm, rojo de 650 nm.", facts: () => [] },
  orders: { text: "Los órdenes. Todos los colores pasan directo en el orden 0; en cada orden superior, cada color sale con su propio ángulo.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm, m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "El ángulo de primer orden para la luz verde, donde sen θ = λ/d.", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `Sal de roca, planos de átomos separados ${M.NACL.d.toFixed(3)} nm (el sodio y el cloro se alternan).`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `Rayos X Kα del cobre, λ = ${M.CU_KA} nm.`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "Las reflexiones en planos sucesivos. Se suman con fuerza solo cuando están en fase.", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sen θ", `${p.toFixed(2)} λ`], ["en fase", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "El camino extra del rayo inferior: d sen θ de entrada y d sen θ de salida.", facts: s => fx(s, 'bragg', c => [["2d sen θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "El ángulo rasante θ, medido desde los planos (no desde la normal, como en el resto de la óptica).", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 en", deg(M.braggAngle(1))]]) },
};
