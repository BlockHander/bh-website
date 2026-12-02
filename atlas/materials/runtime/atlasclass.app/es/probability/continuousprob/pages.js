// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Variables aleatorias continuas", sub: "densidad, área y cambio de variable",
    body: `
      <p class="lede">En 1733, Abraham de Moivre descubrió que la binomial, para muchos ensayos, se parece mucho a una curva suave en forma de campana. Más tarde Gauss usó la misma curva para los errores en mediciones astronómicas, y se convirtió en la <b>distribución normal</b>.</p>
      <p>Una variable aleatoria continua puede tomar cualquier valor en un intervalo: una estatura, un tiempo de espera, un error. La probabilidad de cualquier valor exacto es 0, así que se describe con una <b>densidad</b>, y la probabilidad es el <b>área</b> bajo ella.</p>
      <p>La figura es la densidad normal estándar. La banda roja es el área a 1, 2 y 3 desviaciones estándar de la media: ${f(100 * M.WITHIN[0], 1)}%, ${f(100 * M.WITHIN[1], 1)}% y ${f(100 * M.WITHIN[2], 1)}% del total.</p>
      <p>Este capítulo construye las FDP y las FDA, la esperanza por integración, la uniforme y por qué puede generar cualquier otra distribución, la exponencial y su falta de memoria, la normal, las funciones de una variable aleatoria y el proceso de Poisson, que une la exponencial con el conteo de Poisson.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "La curva de campana",
  },
  {
    kicker: '4.1', title: "FDP y FDA", sub: "la probabilidad como área bajo una curva",
    body: `
      <p class="lede">Una variable aleatoria X es <b>continua</b> si tiene una <b>función de densidad de probabilidad</b> (FDP) <i>f</i>: una función con <i>f</i>(<i>x</i>) ≥ 0 y área total 1, tal que</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>Una densidad no es una probabilidad. Puede ser mayor que 1; solo las áreas bajo ella son probabilidades. Cualquier punto aislado tiene área 0, así que P(X = <i>a</i>) = 0, y &lt; y ≤ dan la misma respuesta.</p>
      <p>Toma <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>) en [0, 2]. Su área es ¾ (4 − 8/3) = 1. La <b>FDA</b> F(<i>x</i>) = P(X ≤ <i>x</i>) es el área desde la izquierda hasta <i>x</i>:</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>En la figura, el área roja barre la FDP y el punto de la derecha sube por la FDA hasta el mismo número. Al regresar, la FDP es la pendiente de la FDA: <i>f</i> = F′. Así, P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}.</p>
      <p>La esperanza es una suma convertida en integral, y LOTUS funciona igual:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "Área bajo la FDP, altura en la FDA",
  },
  {
    kicker: '4.2', title: "La uniforme y la universalidad", sub: "una uniforme genera cualquier distribución",
    body: `
      <p class="lede">X es <b>uniforme</b> en (<i>a</i>, <i>b</i>) si su densidad es plana: <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>) en el intervalo. La probabilidad es proporcional a la longitud. Su media es el punto medio, (<i>a</i> + <i>b</i>)/2, y su varianza (<i>b</i> − <i>a</i>)²/12.</p>
      <p>La uniforme en (0, 1) es la materia prima de todas las demás distribuciones. <b>Universalidad de la uniforme:</b> si F es una FDA continua y creciente y U ~ Unif(0, 1), entonces</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>También vale el sentido contrario: si X tiene FDA F, entonces F(X) es Unif(0, 1).</p>
      <p>La figura lo hace para la exponencial con FDA F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>. Al despejar <i>u</i> = 1 − e<sup>−<i>x</i></sup> se obtiene <i>x</i> = −ln(1 − <i>u</i>). Cada bola roja parte de una altura uniforme <i>u</i> a la izquierda, corre hasta la curva y cae hasta la <i>x</i> de abajo. ${M.UNI.n} valores uniformes se amontonan en un histograma con la forma de e<sup>−<i>x</i></sup>.</p>
      <p>Así simulan las computadoras: un generador de números aleatorios da uniformes, y la FDA inversa los convierte en cualquier otra cosa. La mediana de Expo(1) es F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}.</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "Alturas uniformes a través de la FDA inversa",
  },
  {
    kicker: '4.3', title: "La exponencial", sub: "tiempos de espera sin memoria",
    body: `
      <p class="lede">X ~ Expo(λ) tiene densidad λe<sup>−λ<i>x</i></sup> para <i>x</i> &gt; 0, así que P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>. Su media es 1/λ y su varianza 1/λ². Modela tiempos de espera: de una llamada, un decaimiento, una falla.</p>
      <p>Toma un autobús cuya espera es exponencial con media de ${B.mean} minutos, λ = 1/${B.mean}. La probabilidad de esperar más de ${B.s} minutos es e<sup>−1</sup> = ${f(M.P_GT10, 4)}, y la mediana de la espera es ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} minutos, menor que la media.</p>
      <p>Ahora supón que ya esperaste ${B.s} minutos. La exponencial es <b>sin memoria</b>:</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>El tiempo que ya esperaste no cambia nada. La figura muestra por qué: toma la cola roja de la densidad después de ${B.s}, deslízala hacia atrás ${B.s} minutos y estírala por 1/P(X &gt; ${B.s}) = e. Cae exactamente sobre la curva completa. Dado que ya esperaste, el resto de la espera es una Expo(1/${B.mean}) nueva.</p>
      <p>La exponencial es la única distribución continua con esta propiedad. La vida útil de los focos y de las personas no carece de memoria (se desgastan), pero el tiempo hasta el siguiente decaimiento radiactivo sí.</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "La cola es otra vez la curva completa",
  },
  {
    kicker: '4.4', title: "La distribución normal", sub: "la curva de campana y la regla 68–95–99.7",
    body: `
      <p class="lede">La <b>normal estándar</b> Z ~ N(0, 1) tiene densidad φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π). Su FDA Φ no tiene fórmula en funciones elementales; se consulta en tablas o se calcula.</p>
      <p>La normal con media μ y desviación estándar σ es X = μ + σZ, y se escribe N(μ, σ²). Para hallar una probabilidad, <b>estandariza</b>: resta la media y divide entre σ.</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>Los puntajes de CI están escalados a N(${IQ.mu}, ${IQ.sd}²). Un puntaje mayor que ${IQ.cut} está a <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} desviaciones estándar por encima, así que P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}: más o menos 1 persona de cada ${Math.round(1 / M.P_IQ)}.</p>
      <p>La banda de la figura recorre ±1σ, ±2σ y ±3σ: ${f(100 * M.WITHIN[0], 2)}%, ${f(100 * M.WITHIN[1], 2)}% y ${f(100 * M.WITHIN[2], 2)}%. El punto exacto de 95% es Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}.</p>
      <p>La normal es simétrica, así que Φ(−<i>z</i>) = 1 − Φ(<i>z</i>). Una suma de normales independientes es normal, con las medias y las varianzas sumadas. Y por el teorema del límite central (capítulo 6), una suma de muchas piezas independientes de casi cualquier forma es casi normal, y por eso la curva de campana está en todas partes.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "A 1, 2 y 3 desviaciones estándar",
  },
  {
    kicker: '4.5', title: "Funciones de una variable aleatoria", sub: "el método de la FDA y el cambio de variable",
    body: `
      <p class="lede">Si X es continua y Y = <i>g</i>(X), la densidad de Y no es <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>)). La forma segura de hallarla es a través de la FDA.</p>
      <p>Sea X ~ Unif(0, 1) y Y = X². Para 0 &lt; <i>y</i> &lt; 1,</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>Así, P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}: la mitad de los cuadrados cae en el cuarto inferior. Elevar al cuadrado un número menor que 1 lo hace más pequeño, y más aún cerca de 0, así que los valores se amontonan ahí. En la figura, cada bola roja sube desde una <i>x</i> uniforme hasta la curva y gira a la izquierda hasta su <i>y</i> = <i>x</i>²; las barras azules de la izquierda son el histograma de Y, bajo la curva 1/(2√<i>y</i>).</p>
      <p>Para una <i>g</i> creciente (o decreciente) con inversa <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>), esto da la fórmula del <b>cambio de variable</b>:</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>Aquí <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>). Para una media sola no hace falta la densidad: LOTUS da E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}. Eso no es (EX)² = 1/4: en general E(<i>g</i>(X)) ≠ <i>g</i>(E X).</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "Elevar al cuadrado valores uniformes",
  },
  {
    kicker: '4.6', title: "El proceso de Poisson", sub: "tiempos entre llegadas exponenciales y conteos de Poisson",
    body: `
      <p class="lede">Un <b>proceso de Poisson</b> con tasa λ es un flujo de llegadas en el tiempo en el que el número en cualquier intervalo de longitud <i>t</i> es Pois(λ<i>t</i>), y los conteos en intervalos disjuntos son independientes.</p>
      <p>El mismo proceso se puede describir por sus tiempos entre llegadas. El tiempo hasta la primera llegada es mayor que <i>t</i> exactamente cuando no hay llegadas en [0, <i>t</i>], así que</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>La primera espera es Expo(λ), y por la falta de memoria cada tiempo posterior entre llegadas es una Expo(λ) nueva e independiente. El tiempo de la <i>n</i>-ésima llegada es la suma de <i>n</i> de ellos, una Gamma(<i>n</i>, λ).</p>
      <p>La figura simula una hora con λ = ${PP.rate} por minuto: ${M.ARRIVALS.length} llegadas (el conteo esperado es ${PP.rate * PP.minutes}), con tiempo medio entre llegadas de ${f(M.MEAN_GAP, 3)} minutos frente a 1/${PP.rate} = ${f(1 / PP.rate, 3)}. A la derecha, las barras azules cuentan los minutos con 0, 1, 2, … llegadas, y las marcas rojas son lo que se espera de 60 conteos independientes Pois(${PP.rate}).</p>
      <p>P(ninguna llegada en un minuto dado) = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}, y P(un tiempo entre llegadas mayor que medio minuto) = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}. Las llamadas a una línea de ayuda, los clics de un contador Geiger y los goles en un partido suelen modelarse así.</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "Una hora de llegadas",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "La FDP f(x) = ¾ x(2 − x) en [0, 2]. Su área total es 1; su altura es una densidad, no una probabilidad.", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "El área bajo f hasta x: P(X ≤ x).", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "La FDA, F(x) = (3x² − x³)/4. Sube de 0 a 1, y su pendiente en cada x es f(x).", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "La FDA de Expo(1), F(x) = 1 − e^(−x). Leída al revés, convierte una altura u en x = −ln(1 − u).", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "El histograma de x = −ln(1 − u) con los valores obtenidos hasta ahora, escalado como densidad, frente a e^(−x).", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["media hasta ahora", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "Valores uniformes u en (0, 1): cada uno corre hasta la FDA a la altura u y luego cae hasta su x.", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `La densidad de una espera con media de ${B.mean} minutos: λe^(−λx), λ = 1/${B.mean}.`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `La parte de la densidad después de ${B.s} minutos. Deslizada hacia atrás y estirada por e, es la curva completa: la espera no tiene memoria.`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "La densidad normal estándar, φ(z) = e^(−z²/2)/√(2π). Abajo del eje, los mismos puntos en la escala de CI N(100, 15²).", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "El área a menos de k desviaciones estándar de la media.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["rango de CI", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²: cada x en (0, 1) pasa a una y menor.", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "El histograma de Y = X² con los valores obtenidos hasta ahora, como densidad, frente a 1/(2√y).", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["media hasta ahora", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "Valores uniformes de X en (0, 1).", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "Una hora, en filas de diez minutos, con una marca por minuto.", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `Llegadas con tasa de ${PP.rate} por minuto. Los tiempos entre ellas son Expo(${PP.rate}) independientes.`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["llegadas hasta ahora", `${M.ARRIVALS.filter(t => t < T).length}`], ["tiempo medio entre llegadas", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "El número de minutos con 0, 1, 2, … llegadas, sobre los minutos transcurridos.", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `Lo que se espera de 60 conteos independientes Pois(${PP.rate}).`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};
