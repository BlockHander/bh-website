// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Distribuciones conjuntas", sub: "dos variables a la vez",
    body: `
      <p class="lede">En 1888, Francis Galton, al medir antebrazos y estaturas, describió un solo número para saber qué tan juntas se mueven dos medidas. Lo llamó “co-relation”; nosotros lo llamamos <b>correlación</b>.</p>
      <p>Cada punto rojo de la figura es una extracción de un par (X, Y). X y Y son cada una normal estándar; lo que cambia es cómo están ligadas. Con ρ = 0.9 la nube es una franja ascendente y estrecha; con 0 es redonda; con −0.9 desciende.</p>
      <p>Una variable a la vez no puede distinguirlas: X sola y Y sola tienen la misma distribución en cada cuadro. Lo que difiere es su <b>distribución conjunta</b>.</p>
      <p>Este capítulo describe pares de variables aleatorias con sus distribuciones conjunta, marginales y condicionales, mide cómo se mueven juntas con la covarianza y la correlación, las suma por convolución y calcula medias y varianzas condicionando primero sobre una de ellas.</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "Correlación, de −0.9 a 0.9",
  },
  {
    kicker: '5.1', title: "Distribuciones conjuntas y marginales", sub: "una tabla de todos los pares",
    body: `
      <p class="lede">La <b>FMP conjunta</b> de dos variables aleatorias discretas es <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>), para cada par de valores. Nunca es negativa y suma 1 sobre todos los pares.</p>
      <p>Lanza dos dados. Sea L el número menor y H el mayor. Un par con L = H, como (3, 3), viene de un solo resultado, así que su probabilidad es 1/36. Un par con L &lt; H, como (2, 5), viene de dos, (2, 5) y (5, 2), así que 2/36. Un par con L &gt; H es imposible. La figura levanta una barra en cada celda de esa tabla.</p>
      <p>La FMP <b>marginal</b> de una variable se obtiene sumando la FMP conjunta sobre la otra:</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>Sumar hacia abajo cada columna da las barras azules del fondo; sumar a lo largo de cada fila, las barras azules del costado. El dado mayor se inclina hacia arriba: E(H) = 161/36 = ${f(M.EH, 3)}; el menor se inclina hacia abajo, E(L) = 91/36 = ${f(M.EL, 3)}. Suman 7, porque L + H es la suma de los dados.</p>
      <p>Para X y Y continuas, la FDP conjunta <i>f</i>(<i>x</i>, <i>y</i>) da la probabilidad como volumen bajo una superficie, y una FDP marginal integra la otra variable: <i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>.</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "El menor y el mayor de dos dados",
  },
  {
    kicker: '5.2', title: "Distribuciones condicionales e independencia", sub: "una variable, dada la otra",
    body: `
      <p class="lede">Fija el valor de una variable y observa la otra. La <b>FMP condicional</b> de H dado L = <i>i</i> es un corte de la tabla conjunta, reescalado para sumar 1:</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>El corte rojo de la figura recorre L = 1 a 6, y el tablero de la derecha lo muestra dividido entre P(L = <i>i</i>). Dado L = 2, H es 2 con probabilidad 1/9 y cada valor de 3 a 6 con probabilidad 2/9, así que E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}. Dado L = 6, H debe ser 6.</p>
      <p>X y Y son <b>independientes</b> si la FMP conjunta es el producto de las marginales para cada par:</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>De manera equivalente, cada distribución condicional de Y dada X es igual a la marginal de Y: enterarte de X no te dice nada sobre Y. L y H no cumplen esto. P(L = 6, H = 1) = 0, pero P(L = 6) P(H = 1) = (1/36)(1/36) no es 0. Los dos dados son independientes; su menor y su mayor no.</p>
      <p>Para revisar la independencia, basta un par de valores donde falle la regla del producto para descartarla. Para demostrarla, la regla debe cumplirse en todas partes, o seguirse de cómo se generaron las variables, como dados separados o personas distintas.</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "Un corte de la FMP conjunta, reescalado",
  },
  {
    kicker: '5.3', title: "Covarianza y correlación", sub: "cómo se mueven juntas dos variables",
    body: `
      <p class="lede">La <b>covarianza</b> de X y Y mide si tienden a estar por encima de sus medias a la vez:</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>Su tamaño depende de las unidades, así que se escala para obtener la <b>correlación</b>, Corr(X, Y) = Cov(X, Y)/(DE(X) DE(Y)), que siempre queda entre −1 y 1. Es ±1 solo cuando Y es una función lineal exacta de X.</p>
      <p>Para el menor y el mayor de dos dados, L·H es el producto de los dos dados, así que E(LH) = 3.5² = ${f(M.ELH, 2)}. Entonces Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}, y con Var(L) = Var(H) = ${f(M.VL, 4)}, Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}.</p>
      <p>La covarianza es lo que necesitan las varianzas de sumas:</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>Para el par normal estándar de la figura es 2 + 2ρ, la recta de la derecha. Las estaturas de dos hermanos, cada una con DE de ${HT.sx} pulgadas y correlación ${HT.r} (números hipotéticos), dan Var(X + Y) = ${M.VAR_SUM_HT} y Var(X − Y) = ${M.VAR_DIFF_HT}: la diferencia varía menos, porque se mueven juntas.</p>
      <p>Las variables independientes tienen covarianza 0, pero no al revés. Si Z ~ N(0, 1), entonces Cov(Z, Z²) = E(Z³) = 0, y sin embargo Z² es una función de Z.</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "La nube y la varianza de la suma",
  },
  {
    kicker: '5.4', title: "Sumas y convolución", sub: "la distribución de X + Y",
    body: `
      <p class="lede">Si X y Y son independientes, la distribución de su suma T = X + Y es una <b>convolución</b>: para cada manera de partir <i>t</i> en <i>x</i> + (<i>t</i> − <i>x</i>), multiplica las dos probabilidades y suma.</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>Toma dos Unif(0, 1) independientes. El par (U<sub>1</sub>, U<sub>2</sub>) se reparte parejo sobre el cuadrado unitario, así que P(T ≤ <i>t</i>) es el área del cuadrado bajo la recta <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i>. Para <i>t</i> ≤ 1 es un triángulo de área <i>t</i>²/2; para <i>t</i> ≥ 1 es todo menos una esquina, 1 − (2 − <i>t</i>)²/2.</p>
      <p>Su derivada es la densidad <b>triangular</b>, que sube hasta un pico en 1. Dos densidades planas sumadas dan una carpa. P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)} y P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}. En la figura, la recta barre el cuadrado y los pares rojos bajo ella cuentan para el área de la derecha.</p>
      <p>Algunas familias son cerradas bajo la suma de miembros independientes: Pois(λ) + Pois(μ) es Pois(λ + μ), Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) es Bin(<i>n</i> + <i>m</i>, <i>p</i>), y N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) es N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²). Suma una tercera uniforme y la carpa se redondea en tres trozos cuadráticos; sigue sumando y la forma se acerca a la normal (capítulo 6).</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "Dos uniformes hacen un triángulo",
  },
  {
    kicker: '5.5', title: "Esperanza condicional", sub: "La ley de Adam y la ley de Eva",
    body: `
      <p class="lede">E(Y | X) es el promedio de Y una vez que se conoce X. Es en sí misma una variable aleatoria, una función de X. Promediarla sobre X devuelve la media global: la <b>ley de Adam</b>, E(Y) = E(E(Y | X)).</p>
      <p>Lanza un dado, X, y lanza X monedas justas. Sea Y el número de caras. Dado X = <i>x</i>, Y es Bin(<i>x</i>, 1/2), así que E(Y | X) = X/2, las marcas rojas de la figura. Entonces</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>La varianza se parte en dos, la <b>ley de Eva</b>: la dispersión promedio dentro de cada valor de X, más la dispersión de las medias entre ellos.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 es la varianza binomial <i>np</i>(1 − <i>p</i>), y Var(X/2) = (35/12)/4. Los puntos azules son los ensayos hasta ahora, y la línea azul su promedio, que se asienta hacia el nivel punteado de ${f(M.E_Y, 2)}.</p>
      <p>Hallar la FMP de Y con la ley de la probabilidad total da las mismas respuestas, con siete sumas de seis términos. Condicionar sobre lo que más quisieras saber suele ser el camino más corto a una media.</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "Un dado, luego ese número de monedas",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "Los 36 resultados igualmente probables de dos dados, agrupados por su número menor y mayor.", facts: () => [["celdas con L = H", '6'], ["celdas con L < H", '15']] },
  joint: { text: "La FMP conjunta de L y H. Las barras suman 1.", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "Una fila de la FMP conjunta: los pares con L = i.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "La FMP marginal de H, el dado mayor: cada columna sumada.", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "La FMP marginal de L, el dado menor: cada fila sumada.", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "La FMP condicional de H dado L = i: el corte dividido entre P(L = i). Suma 1.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "Extracciones de un par normal bivariado estándar: X = Z₁, Y = ρZ₁ + √(1 − ρ²) Z₂.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["r muestral", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "La recta y = ρx. Para este par, E(Y | X = x) = ρx: una recta de regresión.", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ. La correlación positiva suma varianza; la negativa la quita.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "400 pares independientes de Unif(0, 1): rojo si U₁ + U₂ ≤ t.", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["proporción bajo la recta", f(M.belowShare(t), 3)]]; } },
  tline: { text: "La recta u₁ + u₂ = t. El área del cuadrado bajo ella es P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["área abajo", f(M.triCdf(t), 3)]]; } },
  tri: { text: "La densidad de T = U₁ + U₂: t para t ≤ 1, luego 2 − t.", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "El área bajo el triángulo hasta t: P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "Cada ensayo: lanza el dado, lanza esa cantidad de monedas y cuenta las caras.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["promedio de Y", f(M.meanY(k), 3)]]; } },
  condmean: { text: "Dado X = x, Y es Bin(x, 1/2), con media x/2.", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "E(Y) = E(X/2) = 1.75, por la ley de Adam.", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "El número promedio de caras en los ensayos hasta ahora.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "Este ensayo: el dado y ese número de monedas. Las monedas rojas cayeron cara.", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
