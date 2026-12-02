// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Variables aleatorias discretas", sub: "conteos y qué esperar de ellos",
    body: `
      <p class="lede">En 1898, el estadístico Ladislaus von Bortkiewicz publicó una tabla de soldados de la caballería prusiana muertos por coces de sus caballos. Se volvió el ejemplo más famoso de una ley de los eventos raros.</p>
      <p>Durante 20 años en 10 cuerpos de ejército, hay ${M.CY} cuerpos-año. En ${K.years[0]} de ellos no murió nadie; en ${K.years[1]}, un soldado; en ${K.years[2]}, dos; en ${K.years[3]}, tres; en ${K.years[4]}, cuatro. Son ${M.TOTAL} muertes, ${f(M.LAMBDA)} por cuerpo-año.</p>
      <p>Las marcas rojas de la figura son lo que predice la <b>distribución de Poisson</b> con media ${f(M.LAMBDA)}. Se calcularon a partir de un solo número, el promedio, y coinciden casi exactamente con las barras azules: ${M.EXPECT.map(e => f(e, 1)).join(', ')} frente a ${K.years.join(', ')}.</p>
      <p>Una <b>variable aleatoria</b> convierte cada resultado de un experimento en un número, como el conteo de muertes en un cuerpo-año. Este capítulo describe las variables aleatorias discretas con sus FMP y FDA, presenta las distribuciones con nombre que aparecen una y otra vez (Bernoulli, binomial, hipergeométrica, geométrica, binomial negativa, Poisson) y construye los dos números que resumen una variable: su <b>valor esperado</b> y su <b>varianza</b>.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "Muerto por una coz de caballo",
  },
  {
    kicker: '3.1', title: "Variables aleatorias, FMP y FDA", sub: "resultados convertidos en números",
    body: `
      <p class="lede">Una <b>variable aleatoria</b> X es una función del espacio muestral a los números reales. Es <b>discreta</b> si sus valores posibles se pueden listar: <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, ….</p>
      <p>Lanza dos dados y sea X su suma. El resultado (3, 5) da X = 8, y también lo hacen (2, 6), (4, 4), (5, 3) y (6, 2).</p>
      <p>La <b>función de masa de probabilidad</b> (FMP) de X es <i>p</i>(<i>x</i>) = P(X = <i>x</i>). Nunca es negativa y suma 1 sobre los valores posibles. Para la suma de dos dados, contando los 36 resultados igualmente probables:</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p>La <b>función de distribución acumulada</b> (FDA) es F(<i>x</i>) = P(X ≤ <i>x</i>). Para una X discreta es una escalera: plana entre valores y con un salto de <i>p</i>(<i>x</i>) en cada uno. Sube de 0 a 1 y nunca decrece. F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}.</p>
      <p>Los puntos rojos son la proporción de lanzamientos que cae en cada suma hasta ahora. Conforme se acumulan lanzamientos, se asientan sobre las barras: una FMP es el patrón a largo plazo de los valores de una variable aleatoria.</p>
      <p>Dos variables aleatorias pueden tener la misma distribución sin ser iguales. Si X es el primer dado y Y el segundo, X y Y tienen la misma FMP, pero X = Y solo 1/6 de las veces.</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "La suma de dos dados",
  },
  {
    kicker: '3.2', title: "Bernoulli y binomial", sub: "contar éxitos en n ensayos",
    body: `
      <p class="lede">Una variable aleatoria de <b>Bernoulli</b> vale 1 (un éxito) con probabilidad <i>p</i> y 0 en otro caso. Suma <i>n</i> ensayos de Bernoulli(<i>p</i>) independientes y el conteo de éxitos es <b>binomial</b>, X ~ Bin(<i>n</i>, <i>p</i>).</p>
      <p>Cualquier secuencia particular con <i>k</i> éxitos tiene probabilidad <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>, y hay C(<i>n</i>, <i>k</i>) secuencias así:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>La figura mantiene <i>n</i> = ${M.BIN.n} y desliza <i>p</i> de ${M.BIN.pLo} a ${M.BIN.pHi}. Con <i>p</i> pequeña las barras se amontonan cerca de 0 y se inclinan a la derecha; con <i>p</i> = 1/2 son simétricas; con <i>p</i> grande se reflejan. La cuña roja es la media, <i>np</i> (se demuestra en 3.6).</p>
      <p><b>Ejemplo: adivinar.</b> Un examen tiene ${G.n} preguntas de opción múltiple con 4 opciones cada una. Un estudiante adivina todas, así que X ~ Bin(${G.n}, ${G.p}). La calificación más probable es ${G.n * G.p}, con P(X = 5) = ${f(M.GUESS_5, 3)}. Para aprobar se necesita ${G.pass}:</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>Alrededor de 1 de cada ${Math.round(1 / M.GUESS_PASS)}. Si X ~ Bin(<i>n</i>, <i>p</i>), entonces <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>): cuenta los fracasos en su lugar. Y la suma de Bin(<i>n</i>, <i>p</i>) y Bin(<i>m</i>, <i>p</i>) independientes es Bin(<i>n</i> + <i>m</i>, <i>p</i>).</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "Veinte ensayos, p deslizándose",
  },
  {
    kicker: '3.3', title: "La hipergeométrica", sub: "extraer sin reemplazo",
    body: `
      <p class="lede">Una urna contiene <i>w</i> bolas blancas (aquí rojas) y <i>b</i> negras. Se extraen <i>n</i> sin reemplazo, con todos los subconjuntos igualmente probables. El número X de bolas rojas extraídas es <b>hipergeométrico</b>, X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>):</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>Se eligen <i>k</i> de las rojas y <i>n</i> − <i>k</i> de las negras, entre todas las maneras de elegir <i>n</i>. La figura extrae ${U.n} de ${U.w} rojas y ${U.b} negras, una y otra vez.</p>
      <p>Las extracciones no son independientes: cada bola roja extraída hace menos probable que la siguiente sea roja. Así que X no es binomial, aunque su media es la misma, <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}. Sin reemplazo hay menos dispersión: varianza ${f(M.H_VAR, 3)} frente a ${f(M.B_VAR, 3)} para Bin(${U.n}, 0.4).</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["Intervalo", ...M.BPMF.map(p => f(p, 3))]])}
      <p>Cuando la urna es grande comparada con la muestra, extraer sin reemplazo es casi lo mismo que con reemplazo, y la hipergeométrica se acerca a la binomial. Por eso una encuesta de 1000 personas entre millones se puede tratar como binomial.</p>
      <p><b>Ases.</b> El número de ases en una mano de póquer de 5 cartas es HGeom(4, 48, 5). P(ningún as) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}, así que P(al menos uno) = ${f(1 - M.ACES[0], 4)}. La misma fórmula cuenta peces marcados en una muestra de recaptura y piezas defectuosas en un lote inspeccionado.</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "Seis de la urna",
  },
  {
    kicker: '3.4', title: "Geométrica y binomial negativa", sub: "esperar éxitos",
    body: `
      <p class="lede">Realiza ensayos de Bernoulli(<i>p</i>) independientes. El número de <b>fracasos antes del primer éxito</b> es <b>geométrico</b>, X ~ Geom(<i>p</i>): P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>, para <i>k</i> = 0, 1, 2, ….</p>
      <p>Algunos libros cuentan en cambio los ensayos hasta el primer éxito inclusive; eso es X + 1, con media 1/<i>p</i>. Lee la definición antes de usar una fórmula.</p>
      <p>Los fracasos antes del <i>r</i>-ésimo éxito son <b>binomial negativa</b>, X ~ NBin(<i>r</i>, <i>p</i>). El último ensayo debe ser el <i>r</i>-ésimo éxito, y los otros <i>r</i> − 1 éxitos pueden estar en cualquier lugar entre los primeros <i>k</i> + <i>r</i> − 1 ensayos:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>La figura muestra <i>r</i> = ${NB.r}, <i>p</i> = ${NB.p}. Cada serie despliega sus ensayos hasta el tercer éxito y luego deja caer una bola en su valor de X.</p>
      <p>Una binomial negativa es una suma de <i>r</i> geométricas independientes: los fracasos antes del primer éxito, luego antes del segundo, y así sucesivamente. Cada una tiene media (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}, así que</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>Falta de memoria.</b> P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>) para una geométrica: tras <i>j</i> fracasos, la espera que falta tiene la misma distribución que al principio. Entre las distribuciones discretas en 0, 1, 2, … solo la geométrica tiene esta propiedad.</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "Hasta el tercer éxito",
  },
  {
    kicker: '3.5', title: "La distribución de Poisson", sub: "eventos raros en muchas oportunidades",
    body: `
      <p class="lede">X ~ Pois(λ) si</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>Estas suman 1 porque Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>. Tanto la media como la varianza de una Poisson son λ.</p>
      <p><b>El paradigma de Poisson.</b> Cuando hay muchas oportunidades para un evento, cada una poco probable y más o menos independiente de las demás, el número de las que ocurren es aproximadamente Poisson con λ igual al número esperado. Correos en una hora, erratas en una página, muertes por coces de caballo.</p>
      <p>En la figura, λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} muertes por cuerpo-año, y el conteo esperado para <i>k</i> muertes es ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!.</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["Poisson", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>Una comprobación de que es Poisson: la varianza de los datos es ${f(M.K_VAR, 3)}, cercana a su media ${f(M.LAMBDA)}.</p>
      <p><b>Aproximación de la binomial.</b> Si <i>n</i> es grande y <i>p</i> pequeña, Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>). Con <i>n</i> = ${M.APPROX.n}, <i>p</i> = ${M.APPROX.p}: P(X = ${M.APPROX.k}) es ${f(M.APPROX_BIN, 4)} exactamente y ${f(M.APPROX_POIS, 4)} con Poisson.</p>
      <p><b>Otra vez los cumpleaños.</b> 23 personas tienen C(23, 2) = 253 pares, cada uno coincide con probabilidad 1/365, así que el número esperado de pares que coinciden es 253/365 = ${f(M.BDAY_L, 3)}. Los pares no son del todo independientes, pero Poisson dice que P(ninguna coincidencia) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>, lo que da P(coincidencia) ≈ ${f(M.BDAY_APPROX, 3)}. La respuesta exacta de 1.4 es ${f(M.BDAY_EXACT, 3)}.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "Una ley de los números pequeños",
  },
  {
    kicker: '3.6', title: "Esperanza y linealidad", sub: "el promedio, y por qué las sumas son fáciles",
    body: `
      <p class="lede">El <b>valor esperado</b> de una X discreta es el promedio de sus valores, cada uno ponderado por su probabilidad:</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>Es el punto de equilibrio de la FMP y el promedio a largo plazo de muchas copias independientes de X.</p>
      <p><b>Linealidad.</b> Para cualesquiera variables aleatorias X y Y y una constante <i>c</i>,</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>Esto vale aun cuando X y Y son dependientes, y es el hecho más útil sobre la esperanza.</p>
      <p><b>Indicadoras.</b> La indicadora I<sub>A</sub> vale 1 si A ocurre y 0 si no, así que E(I<sub>A</sub>) = P(A). Para hallar la media de un conteo, escríbelo como una suma de indicadoras y suma sus probabilidades. Una binomial es una suma de <i>n</i> indicadoras de Bernoulli(<i>p</i>), así que E(X) = <i>np</i>. Una hipergeométrica es una suma de <i>n</i> indicadoras, una por extracción, cada una roja con probabilidad <i>w</i>/(<i>w</i> + <i>b</i>); por eso su media es la misma.</p>
      <p><b>El problema del guardarropa.</b> ${M.HATS.n} personas dejan sus sombreros, que regresan en orden aleatorio. Sea I<sub><i>j</i></sub> la indicadora de que la persona <i>j</i> recibe su propio sombrero; P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}. El número de coincidencias es la suma de las ${M.HATS.n} indicadoras, así que</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>para cualquier número de personas. Las indicadoras son dependientes (si 9 personas coinciden, la 10.ª también debe), pero a la linealidad no le importa. El promedio de la figura en ${M.HATS.rounds} rondas es ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}.</p>
      <p>El número esperado de cumpleaños distintos entre 23 personas, con una indicadora por cada día del año: 365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}.</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "Sombreros devueltos",
  },
  {
    kicker: '3.7', title: "Varianza y LOTUS", sub: "qué tan lejos de la media, en promedio",
    body: `
      <p class="lede">La <b>varianza</b> de X es la distancia esperada al cuadrado a su media, μ = E(X). Su raíz cuadrada es la <b>desviación estándar</b>, en las unidades de X.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p>El <b>LOTUS</b> (la ley del estadístico inconsciente) halla E(<i>g</i>(X)) sin hallar la distribución de <i>g</i>(X): pondera cada <i>g</i>(<i>x</i>) por P(X = <i>x</i>).</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>Un dado.</b> μ = 3.5 y, por LOTUS, E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. Así, Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)} y σ ≈ ${f(M.D_SD, 3)}. En la figura, cada cara lleva un cuadrado de área (<i>x</i> − 3.5)<sup>2</sup>; la varianza es su área promedio.</p>
      <p><b>Reglas.</b> Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X): desplazar no cambia nada, y escalar por <i>a</i> escala las distancias por |<i>a</i>|. A diferencia de la esperanza, la varianza se suma solo para variables <b>independientes</b>: Var(X + Y) = Var(X) + Var(Y). La suma de dos dados tiene varianza 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}.</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>La varianza de la binomial es la suma de <i>n</i> varianzas de Bernoulli independientes. La de la geométrica sale de LOTUS y de una serie geométrica derivada.</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "Distancias al cuadrado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "La FMP de la suma de dos dados: el número de los 36 resultados con cada suma, entre 36.", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "La proporción de lanzamientos con cada suma, hasta ahora.", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["proporción de 7", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "La FDA, F(x) = P(X ≤ x): una escalera que sube de 0 a 1.", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "La FMP binomial para n = 20 con la p actual.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["media np", f(20 * p, 2)]]; } },
  binmean: { text: "La media de Bin(n, p) es np.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["varianza np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p, la probabilidad de éxito en cada ensayo.", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} bolas rojas y ${U.b} negras. Cada extracción saca una, así que las siguientes dependen de las anteriores.`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["rojas hasta ahora", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "La FMP hipergeométrica: k rojas entre 6 extraídas sin reemplazo.", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "La binomial con la misma media: las mismas extracciones con reemplazo. Tiene más dispersión.", facts: () => [['mean', f(M.H_MU, 2)], ["varianza, binomial", f(M.B_VAR, 3)], ["varianza, hipergeométrica", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "La FMP binomial negativa: fracasos antes del 3.er éxito con p = 0.4.", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "La media, r(1 − p)/p: tres esperas geométricas de (1 − p)/p cada una.", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "Una serie de ensayos hasta el tercer éxito.", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["ensayos hasta ahora", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "Los datos de Bortkiewicz: cuerpos-año con 0, 1, 2, 3 y 4 muertes, mostrados uno por uno.", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "Lo que espera un modelo de Poisson con λ = 0.61 en 200 cuerpos-año.", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "Los 200 cuerpos-año, un mosaico cada uno.", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "Diez personas, cada una esperando su propio sombrero.", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "Los sombreros devueltos en orden aleatorio. Rojo: de vuelta con su dueño.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "El número promedio de coincidencias en las rondas hasta ahora. Su esperanza es 1.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "Un dado justo: cada cara tiene probabilidad 1/6.", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "La media, 3.5: un valor que el dado no puede mostrar.", facts: () => [['μ', '3.5']] },
  dsd: { text: "Una desviación estándar a cada lado de la media.", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "Un cuadrado de lado |x − 3.5| para cada cara. Ponderadas con 1/6 cada una, su área promedio es la varianza.", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
