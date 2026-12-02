// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Polarización", sub: "la dirección en que oscila la luz",
    body: `
      <p class="lede">La luz es una onda transversal: su campo eléctrico oscila en ángulo recto respecto a la dirección en que viaja. La dirección en que oscila es su polarización, invisible al ojo y presente en toda la tecnología, desde los lentes de sol hasta cada pantalla LCD.</p>
      <p>En la figura la luz no polarizada, que oscila en todas direcciones, encuentra dos polarizadores. El primero deja pasar la mitad, que ahora oscila en una sola dirección. El segundo, girado un ángulo θ, deja pasar una fracción cos² θ de ella; a 90° no pasa nada.</p>
      <p>Este capítulo da nombre a los estados de polarización, y luego sigue cómo la luz se polariza: al pasar por un polarizador, por reflexión en el ángulo de Brewster, en un cristal que frena una dirección, y por dispersión en el cielo.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "Luz que pasa por dos polarizadores",
  },
  {
    kicker: '7.1', title: "Estados de polarización", sub: "lineal, circular, elíptica",
    body: `
      <p class="lede">Cualquier campo a través del haz es una componente <i>y</i> más una componente <i>z</i>. Cada una oscila a la frecuencia de la luz; lo que importa es cuánto va una detrás de la otra: la fase φ.</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 o π:</b> las componentes suben y bajan juntas, y el campo oscila de un lado a otro a lo largo de una línea: polarización <b>lineal</b>, aquí a ±45°.</li>
        <li><b>φ = ±π/2</b> con componentes iguales: una está en su máximo cuando la otra es cero, y el campo gira con longitud constante: polarización <b>circular</b>, con la punta trazando una hélice a lo largo del haz.</li>
        <li>Cualquier otro caso: <b>elíptica</b>, el caso general.</li>
      </ul>
      <p>En la figura φ da una vuelta completa y la vista de frente, a la derecha, pasa por los tres casos. La luz del Sol o de un foco está <b>no polarizada</b>: su dirección cambia al azar, demasiado rápido para seguirla, así que en promedio no tiene dirección preferida.</p>
    `,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "El campo a lo largo del haz",
  },
  {
    kicker: '7.2', title: "Polarizadores y la ley de Malus", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">Un polarizador deja pasar la componente del campo a lo largo de su eje de transmisión y absorbe el resto. Los polarizadores de lámina de plástico de Edwin Land (desde 1929) lo hacen con moléculas largas alineadas en una sola dirección.</p>
      <p>La luz polarizada linealmente a un ángulo θ del eje conserva la componente <i>E</i> cos θ, y la intensidad es proporcional al cuadrado del campo, así que</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>Esta es la ley de Malus (Étienne-Louis Malus, 1809). La luz no polarizada, promediada sobre todas las direcciones, pierde exactamente la mitad en el primer polarizador, porque el promedio de cos² θ es ½.</p>
      <p>Dos polarizadores a 90° no dejan pasar nada. Si metes un tercero entre ellos a 45°, la luz vuelve a pasar: ½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}, un octavo de la original. Cada polarizador no solo bloquea; también fija una nueva dirección. Una pantalla LCD funciona así: un cristal líquido entre polarizadores cruzados gira la dirección de la luz, o no, píxel por píxel.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "La ley de Malus",
  },
  {
    kicker: '7.3', title: "Polarización por reflexión", sub: "El ángulo de Brewster",
    body: `
      <p class="lede">La luz que se refleja en vidrio o en agua se refleja de forma distinta para sus dos componentes: <b>s</b>, el campo perpendicular al plano de incidencia, y <b>p</b>, el campo dentro de él.</p>
      <p>En un ángulo la componente p no se refleja en absoluto, y la luz reflejada está polarizada puramente en s. David Brewster lo descubrió en 1815:</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>Para vidrio (<i>n</i> = ${M.BR.n2.toFixed(2)}), θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°; para agua, ${M.TH_B_WATER.toFixed(1)}°. En ese ángulo, el rayo reflejado y el refractado forman exactamente 90°: el campo p en el vidrio tendría que radiar justo en la dirección del rayo reflejado, y una carga que oscila no puede hacerlo.</p>
      <p>En la figura el ángulo recorre de ${M.BR.lo}° a ${M.BR.hi}°. De frente, ambas componentes reflejan ${(M.R0 * 100).toFixed(0)}%; en θ<sub>B</sub> la p cae a 0 mientras la s es ${(f.Rs * 100).toFixed(1)}%. Por eso el reflejo en una carretera o en un lago está polarizado sobre todo horizontalmente, y los lentes de sol polarizados tienen el eje de transmisión vertical.</p>
    `,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "El ángulo de Brewster",
  },
  {
    kicker: '7.4', title: "Birrefringencia y láminas de onda", sub: "una dirección más lenta que la otra",
    body: `
      <p class="lede">En algunos cristales, la luz polarizada a lo largo de un eje viaja más lenta que a lo largo del otro: el cristal tiene dos índices de refracción. Los de la calcita son ${M.CC.no.toFixed(3)} y ${M.CC.ne.toFixed(3)}, tan distintos que un bloque de calcita muestra dos imágenes de todo lo que se ve a través de él.</p>
      <p>Una lámina delgada cortada con ambos ejes atravesando el haz hace que la componente lenta se retrase una fase</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>Si envías luz polarizada a 45° de los ejes, para que las dos componentes sean iguales, una <b>lámina de cuarto de onda</b> (Γ = π/2) la vuelve circular; una <b>lámina de media onda</b> (Γ = π) la vuelve lineal otra vez, volteada hacia la otra diagonal. La figura recorre Γ de 0 a π y de regreso.</p>
      <p>El cuarzo difiere en solo Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}, así que una lámina de cuarto de onda para luz de sodio (${M.QZ.lam} nm) mide ${M.QUARTER.toFixed(1)} µm de espesor; en calcita sería de ${M.QUARTER_CALCITE.toFixed(2)} µm, demasiado delgada para fabricarla. La polarización circular es como muchos lentes de cine 3D envían una imagen distinta a cada ojo.</p>
    `,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "Una lámina de onda",
  },
  {
    kicker: '7.5', title: "Polarización por dispersión", sub: "cielos azules, atardeceres rojos",
    body: `
      <p class="lede">La luz del Sol hace que los electrones de cada molécula de aire oscilen a lo largo de su campo. Una carga que oscila irradia en todas direcciones excepto a lo largo de su propia línea de movimiento.</p>
      <p>Las moléculas son mucho más pequeñas que una longitud de onda, así que dispersan en proporción a 1/λ⁴ (Lord Rayleigh, 1871). La luz azul de 450 nm se dispersa ${M.BLUE_RED.toFixed(2)} veces más que la roja de 700 nm, y el cielo brilla azul. (La luz solar tiene menos violeta, y nuestros ojos son menos sensibles a él, por eso el cielo no es violeta.) Al atardecer la luz cruza tanto aire que casi todo el azul se dispersa por el camino y queda el rojo.</p>
      <p>Mira el cielo a 90° del Sol: la luz que te llega solo puede venir de la oscilación transversal a tu línea de visión, así que está fuertemente polarizada. En la figura la luz dispersada hacia arriba oscila solo a lo largo de <i>z</i>. Gira unos lentes de sol polarizados mientras miras ahí y el cielo se oscurece; las abejas leen este patrón para orientarse.</p>
    `,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "Dispersión de Rayleigh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "La componente y del campo eléctrico, una onda coseno a lo largo del haz.", facts: () => [] },
  eZ: { text: "La componente z, la misma onda atrasada por la fase φ.", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "El campo total en cada punto del haz: las componentes y y z sumadas como flechas.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "El haz visto de frente: la trayectoria que traza la punta del campo en un ciclo. Una línea, un círculo o una elipse.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "Luz no polarizada, con su campo oscilando en direcciones que cambian al azar.", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "El primer polarizador, con su eje de transmisión vertical. Deja pasar la mitad de la luz no polarizada.", facts: () => [['passes', "½ I₀"]] },
  between: { text: "Luz entre los polarizadores: polarizada linealmente a lo largo del primer eje.", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "El segundo polarizador (el analizador), girado θ respecto al primero.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "La luz que pasa por ambos: polarizada a lo largo del segundo eje, con intensidad ½ I₀ cos² θ.", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "La ley de Malus: la intensidad a través de ambos polarizadores contra el ángulo entre ellos.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `Vidrio, n = ${M.BR.n2.toFixed(2)}.`, facts: () => [["El ángulo de Brewster", deg(M.TH_B)]] },
  incident: { text: "Llega luz no polarizada: componentes s (perpendicular a la página) y p (en la página) iguales.", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "La luz reflejada. Su componente p desaparece en el ángulo de Brewster y queda polarizada puramente en s.", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s reflejada", pct(r.Rs)], ["p reflejada", pct(r.Rp)]]; }) },
  refracted: { text: "La luz que entra al vidrio, desviada hacia la normal por la ley de Snell.", facts: s => fx(s, 'brewster', c => [["ángulo de refracción", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "La fracción de luz s y p reflejada del aire al vidrio en cada ángulo (las ecuaciones de Fresnel). La curva p toca cero en el ángulo de Brewster.", facts: () => [['head-on', pct(M.R0)], ["p es cero en", deg(M.TH_B)]] },
  plate: { text: "Una lámina de onda: un corte de cristal birrefringente con sus dos ejes atravesando el haz.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["espesor del cuarzo", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "El eje rápido (rojo) y el eje lento (azul). La luz polarizada a lo largo del eje lento se retrasa.", facts: () => [["cuarzo, rápido", `n = ${M.QZ.no}`], ["cuarzo, lento", `n = ${M.QZ.ne}`]] },
  inLight: { text: "Luz que llega, polarizada linealmente a 45° de los ejes.", facts: () => [] },
  outLight: { text: "Luz que sale: su componente lenta retrasada Γ.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "La luz que sale, vista de frente: una línea con Γ = 0, un círculo con un cuarto de onda, la otra diagonal con media onda.", facts: () => [["cuarzo de cuarto de onda", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "Luz solar, no polarizada: su campo a lo largo de y y de z en partes iguales.", facts: () => [] },
  molecule: { text: "Una molécula de aire, unas mil veces más pequeña que la longitud de onda. Sus electrones oscilan con el campo e irradian.", facts: () => [] },
  scatterUp: { text: "La luz dispersada hacia arriba. La oscilación en y no puede irradiar a lo largo de su propia línea, así que solo la componente z viene por aquí: polarizada.", facts: () => [] },
  forward: { text: "El haz que sigue, con un poco de su azul dispersado.", facts: () => [] },
  scatterPlot: { text: "La dispersión de Rayleigh contra la longitud de onda, comparada con la luz roja de 700 nm.", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
