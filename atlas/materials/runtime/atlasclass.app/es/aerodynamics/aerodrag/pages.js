// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Resistencia del aire", sub: "resistencia de presión y fricción superficial",
    body: `
      <p class="lede">El flujo ideal, sin viscosidad, no da ninguna resistencia a un cuerpo. El aire real es un poco pegajoso, y esa pegajosidad produce resistencia de dos maneras.</p>
      <p><b>Fricción superficial</b>: el aire roza a lo largo de la superficie. <b>Resistencia de presión</b> (o resistencia de forma): el flujo se desprende detrás del cuerpo y deja una estela donde la presión se mantiene baja, así que el empuje en el frente no se equilibra con el empuje en la parte trasera.</p>
      <p>La misma placa cuadrada de 1 m en un viento de ${P.V} m/s al nivel del mar (<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>sobre todo</th><th>resistencia</th></tr>
        <tr><td>de frente</td><td>presión, <i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>de canto</td><td>fricción, en ambas caras</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>Unas ${Math.round(P.ratio / 10) * 10} veces menos de canto. La resistencia se escribe como la sustentación: un coeficiente por la presión dinámica y por un área:</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">Flechas de resistencia: de frente, 8 cm por newton; de canto, diez veces más largas para que se alcancen a ver.</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "La misma placa, de frente y de canto",
  },
  {
    kicker: '3.1', title: "La capa límite", sub: "donde vive la viscosidad",
    body: `
      <p class="lede">El aire que toca una superficie se pega a ella: su rapidez ahí es cero (la <b>condición de no deslizamiento</b>). Un poco más lejos se mueve a la rapidez total de la corriente. La capa delgada intermedia, donde la rapidez sube desde cero, es la <b>capa límite</b>, y casi toda la fricción ocurre en ella.</p>
      <p>En una placa plana empieza en cero en el borde de ataque y se engrosa corriente abajo. Si es laminar, su espesor (hasta el 99% de la rapidez de la corriente) es, según Blasius,</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>así que crece como √<i>x</i>. A lo largo de la placa de 1 m a ${P.V} m/s llega apenas a ${f(M.deltaLam(1) * 1000, 1)} mm en el borde de salida (<i>Re</i> = ${e(P.Re)}). La figura la dibuja 40 veces más gruesa.</p>
      <p>Fuera de la capa el flujo es casi ideal, por eso la teoría no viscosa del capítulo anterior acertó con la sustentación. Dentro de ella, el esfuerzo cortante en la pared τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) es la fricción superficial.</p>
      <p class="hintline">Flechas azules: la rapidez a cada altura. La sonda roja se desliza y mide δ.</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "La capa límite a lo largo de una placa",
  },
  {
    kicker: '3.2', title: "Laminar y turbulenta", sub: "capas suaves y luego remolinos",
    body: `
      <p class="lede">Cerca del borde de ataque la capa límite es <b>laminar</b>: láminas suaves de aire que se deslizan unas sobre otras. Más adelante, pequeñas perturbaciones crecen y se vuelve <b>turbulenta</b>, llena de remolinos. En una placa lisa el cambio, la <b>transición</b>, ocurre en torno a <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}; la rugosidad o una corriente perturbada la adelantan.</p>
      <p>Una capa turbulenta es más gruesa, y sus remolinos llevan aire rápido hacia la pared, así que su perfil es más lleno ahí y roza con más fuerza. El coeficiente de fricción en toda una placa de longitud <i>L</i>:</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>Con <i>Re<sub>L</sub></i> = 10⁶: ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³ laminar contra ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³ turbulenta, ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} veces más. Una placa lisa real es laminar hasta el punto de transición y turbulenta después (el punto rojo).</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "Fricción contra número de Reynolds",
  },
  {
    kicker: '3.3', title: "Separación", sub: "cuando el flujo se desprende",
    body: `
      <p class="lede">En la parte trasera de un cuerpo la presión vuelve a subir: un <b>gradiente de presión adverso</b>. La corriente libre tiene la cantidad de movimiento para subirlo; el aire lento del fondo de la capa límite no. Se detiene, retrocede y el flujo se <b>separa</b> de la superficie, dejando una estela ancha y revuelta.</p>
      <p>En flujo ideal (izquierda) la presión alrededor de un cilindro es <i>C<sub>p</sub></i> = 1 − 4 sin²θ, igual adelante y atrás, así que los empujes se cancelan: <i>c<sub>d</sub></i> = 0.</p>
      <p>En flujo real con números de Reynolds ordinarios (derecha) la capa se separa cerca de θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° y toda la parte trasera queda en la estela con <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}. El frente aún empuja y la parte trasera ahora jala. Al integrar esta presión simplificada se obtiene <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}, cercano al ≈ ${M.CD_CYL_MEASURED} medido para cilindros largos:</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>La separación también es lo que provoca la pérdida de sustentación de un ala: pasado el ángulo de pérdida, la capa se despega de la superficie superior.</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "Flujo ideal y flujo separado alrededor de un cilindro",
  },
  {
    kicker: '3.4', title: "Forma aerodinámica", sub: "dejar que la presión se recupere",
    body: `
      <p class="lede">El remedio contra la resistencia de presión es una cola larga y de afinamiento suave. Así la presión puede subir con la lentitud suficiente para que la capa límite siga adherida casi hasta el final, y la parte trasera es empujada hacia adelante casi con la misma fuerza con que el frente es empujado hacia atrás.</p>
      <p>El costo es más superficie, y por tanto más fricción; pero la fricción es mucho menor. Un soporte bien aerodinámico termina con casi la resistencia de un alambre redondo de más o menos una décima parte de su grosor, por eso los soportes y alambres de los primeros aviones llevaban carenado, y por eso los perfiles alares tienen la forma que tienen.</p>
      <p>En una sección de ala, ambos tipos se juntan como <b>resistencia de perfil</b>, <i>c<sub>d</sub></i>: fricción más la resistencia de presión por la separación. La sustentación trae un tipo más en un ala real, finita (Capítulo 4).</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "Un soporte y un alambre, con casi la misma resistencia",
  },
  {
    kicker: '3.5', title: "La crisis de resistencia", sub: "por qué las pelotas de golf tienen hoyuelos",
    body: `
      <p class="lede">El coeficiente de resistencia de una esfera lisa se mantiene cerca de ${f(M.cdSmooth(1e5), 2)} en un amplio intervalo de números de Reynolds y luego, en torno a <i>Re</i> = 3 × 10⁵, baja a más o menos una cuarta parte. Es la <b>crisis de resistencia</b>.</p>
      <p>Por debajo, la capa límite laminar se separa pronto, antes del punto más ancho de la esfera, y deja una estela ancha. Por encima, la capa se vuelve turbulenta primero. Los remolinos de una capa turbulenta siguen aportando cantidad de movimiento a la pared, así que se pega a la superficie mucho más allá del punto más ancho; la estela se estrecha y la resistencia de presión baja, aunque la fricción aumente.</p>
      <p>Los hoyuelos hacen que la capa se vuelva turbulenta antes. Una pelota de golf (${f(M.GOLF.d * 1000, 1)} mm) lanzada a ${M.GOLF.V} m/s tiene <i>Re</i> = ${e(M.GOLF.Re)}, por debajo de la crisis de una esfera lisa pero por encima de la de una pelota con hoyuelos, así que sus hoyuelos reducen su resistencia casi a la mitad y vuela mucho más lejos.</p>
      <p class="hintline">Las curvas son bosquejos de las tendencias medidas, no datos. La estela gris se estrecha después de la crisis.</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "La resistencia de una esfera contra el número de Reynolds",
  },
];

export const PLATES = {
  kinds: { text: `De frente, el aire se acumula delante (alta presión) y gira en una estela detrás (baja presión). De canto, solo roza a lo largo de las dos caras. Misma placa, mismo viento, resistencias que difieren cientos de veces.`,
    facts: () => [["q a 5 m/s", `${f(P.q, 2)} Pa`], ["de frente: C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["de canto: 2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `Cada grupo de flechas es el perfil de velocidad en un lugar: cero en la pared, los 5 m/s completos en el borde rojo. La capa se engrosa conforme avanza porque la resistencia de la pared se reparte hacia afuera por más y más aire.`,
    facts: s => { const x = M.probeX(s.c); return [["sonda en x", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["esfuerzo cortante en la pared τ_w", `${f(M.tauW(x), 4)} Pa`]]; } },
  cf: { text: `La curva azul es una placa laminar; la de tinta, una placa turbulenta desde su borde de ataque. Una placa lisa real empieza laminar; después de la transición corre justo por debajo de la curva turbulenta, por 1700/Re.`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["C_f laminar", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["C_f turbulento", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["una placa lisa", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `Las flechas muestran C_p alrededor de cada cilindro, en rojo donde hay succión. A la izquierda el patrón es simétrico de adelante hacia atrás: no hay resistencia. A la derecha la mitad trasera está en la estela con succión casi uniforme, y el cilindro es jalado corriente abajo.`,
    facts: () => [["c_d ideal", f(Math.abs(M.CD_IDEAL), 3)], ["ángulo de separación", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["presión de base C_p", f(M.CYL.cpBase, 1)], ["c_d simplificado", f(M.CD_REAL, 2)], ["medido, cilindro largo", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `El aire del soporte sale por su cola con suavidad y casi sin perturbarse; el alambre, aunque pequeño, deja una estela tan ancha como él mismo. Flechas rojas iguales: casi la misma resistencia.`,
    facts: () => [['strut', "adherido casi hasta la cola; sobre todo fricción"], ['wire', "separado; sobre todo resistencia de presión"], ["relación de grosor para igual resistencia", `cerca de ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `La flecha de resistencia y la estela siguen la curva de la esfera lisa. Pasada la crisis, la capa turbulenta se mantiene pegada por la parte trasera, la estela se reduce y la resistencia baja unas tres cuartas partes.`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re", e(Re)], ["C_D lisa (bosquejo)", f(M.cdSmooth(Re), 2)], ["C_D con hoyuelos (bosquejo)", f(M.cdDimpled(Re), 2)], ["Re del tiro de golf", e(M.GOLF.Re)]]; } },
};
