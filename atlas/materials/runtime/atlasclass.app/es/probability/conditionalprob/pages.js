// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Probabilidad condicional", sub: "actualizar con lo que aprendes",
    body: `
      <p class="lede">Un auto está detrás de una de tres puertas y hay cabras detrás de las otras dos. Eliges una puerta. El presentador, que sabe dónde está el auto, abre otra puerta y muestra una cabra. ¿Deberías cambiar?</p>
      <p>La mayoría dice que no puede importar: quedan dos puertas, así que debe ser 50–50. Cuando Marilyn vos Savant respondió en una columna de revista, en 1990, que cambiar gana 2/3 de las veces, miles de lectores escribieron para decir que se equivocaba. Tenía razón.</p>
      <p>La figura juega el juego una y otra vez. Quedarse gana solo cuando la primera elección fue la correcta, lo que ocurre 1/3 de las veces. En estas ${MG} partidas, quedarse ganó ${M.winsSoFar(MG - 1, 'stayWins')} y cambiar ganó ${M.winsSoFar(MG - 1, 'switchWins')}.</p>
      <p>La elección del presentador aporta información, y la <b>probabilidad condicional</b> es la forma en que la información cambia las probabilidades. Este capítulo la define y luego construye sus dos grandes herramientas, la <b>ley de la probabilidad total</b> y la <b>regla de Bayes</b>, y las usa en pruebas de detección, en el significado de la independencia y en la probabilidad de que un apostador quede en la ruina.</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "¿Quedarse o cambiar?",
  },
  {
    kicker: '2.1', title: "La definición", sub: "la probabilidad de A, dado B",
    body: `
      <p class="lede">Si P(B) > 0, la <b>probabilidad condicional</b> de A dado B es</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>Saber que B ocurrió descarta todo resultado fuera de B. Lo que queda de A es A ∩ B, y dividir entre P(B) hace que las probabilidades dentro de B vuelvan a sumar 1. P(· | B) es una función de probabilidad por derecho propio: cumple los tres axiomas.</p>
      <p><b>Dos hijos.</b> Una familia tiene dos hijos, cada uno niña o niño con probabilidad 1/2, de forma independiente. Los cuatro resultados (mayor, menor) BB, BG, GB, GG son igualmente probables.</p>
      <p>Dado que <i>al menos una</i> es niña, quedan tres resultados (BG, GB, GG), y</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>Dado que la <i>mayor</i> es niña, solo quedan GB y GG, y la respuesta es 1/2. Las dos noticias suenan parecido, pero condicionan sobre eventos distintos. La figura saca familias al azar y conserva ambas proporciones; se estabilizan cerca de 1/3 y 1/2.</p>
      <p><b>La regla de la multiplicación.</b> Reordenada, la definición dice que P(A ∩ B) = P(B) P(A | B). Para más eventos, P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>). Sacar dos ases de una baraja: (4/52)(3/51) = 1/221.</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "¿Dado qué?",
  },
  {
    kicker: '2.2', title: "La ley de la probabilidad total", sub: "divide el problema en casos",
    body: `
      <p class="lede">Si B<sub>1</sub>, …, B<sub><i>n</i></sub> forman una partición de S (son disjuntos y uno de ellos debe ocurrir), cualquier probabilidad se puede hallar caso por caso:</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>Cada término es P(A ∩ B<sub><i>i</i></sub>), la parte de A en el <i>i</i>-ésimo caso, y los casos no se traslapan.</p>
      <p><b>Ejemplo.</b> En las mañanas de una persona que va al trabajo, el clima es despejado, lluvia o nieve con probabilidades ${W.p.join(', ')}. Llega tarde con probabilidad ${W.late.join(', ')} en cada caso.</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>En la figura, el cuadrado unitario se divide en franjas tan anchas como cada P(clima), y cada bloque rojo es tan alto como P(tarde | clima). Su área es el producto, así que el área roja total es P(tarde). Los días caen en el cuadrado al azar; la proporción que cae en rojo se acerca a ${f(M.P_LATE, 3)}.</p>
      <p>Condicionar es la principal manera de calcular probabilidades difíciles: encuentra lo correcto sobre lo que condicionar, y cada caso se vuelve fácil.</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "Caso por caso",
  },
  {
    kicker: '2.3', title: "Regla de Bayes", sub: "convertir P(B | A) en P(A | B)",
    body: `
      <p class="lede">P(A | B) y P(B | A) son números distintos. La <b>regla de Bayes</b> convierte uno en el otro:</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>El denominador suele salir de la ley de la probabilidad total. En las mañanas de quien llega tarde, P(nieve | tarde) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}: la nieve aparece solo en ${f(100 * W.p[2], 0)}% de las mañanas, pero en ${f(100 * M.POST[2], 0)}% de las tardías.</p>
      <p><b>Una prueba de detección.</b> ${f(100 * T.prev, 0)}% de las personas tiene una enfermedad. Una prueba detecta ${f(100 * T.sens, 0)}% de los casos (su sensibilidad) y descarta correctamente a ${f(100 * T.spec, 0)}% de las personas sanas (su especificidad). Alguien da positivo. ¿Qué tan probable es que esté enfermo?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>Solo alrededor de 1 de cada 6. En las ${T.people.toLocaleString('en-US')} personas de la figura, ${M.SICK} están enfermas y ${M.TP} de ellas dan positivo; pero ${M.FP} de las ${T.people - M.SICK} personas sanas también. Los positivos que están enfermos: ${M.TP}/${M.TP + M.FP}. Cuando una condición es rara, los falsos positivos superan en número a los verdaderos. Confundir P(+ | D) = ${T.sens} con P(D | +) se llama <b>falacia del fiscal</b> cuando ocurre en un juicio.</p>
      <p><b>Forma con momios.</b> Momios a posteriori = momios a priori × razón de verosimilitud. Los momios a priori son 1 : ${Math.round(1 / M.PRIOR_ODDS)}; un positivo tiene razón de verosimilitud ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}, así que los momios pasan a ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}, que es ${f(M.PPV, 3)}. Un segundo positivo en una prueba independiente multiplica por ${Math.round(M.LR)} otra vez: P(D) sube a ${f(M.PPV2, 3)}.</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "Dos mil personas",
  },
  {
    kicker: '2.4', title: "Independencia", sub: "cuando saber B no te dice nada sobre A",
    body: `
      <p class="lede">Los eventos A y B son <b>independientes</b> si P(A ∩ B) = P(A) P(B). Cuando P(B) > 0, esto equivale a P(A | B) = P(A): enterarte de B no cambia la probabilidad de A.</p>
      <p>Independencia no es lo mismo que ser disjuntos. Eventos disjuntos con probabilidades positivas son lo más dependientes posible: si uno ocurre, el otro no puede.</p>
      <p>Si A y B son independientes, también lo son A y B<sup>c</sup>, A<sup>c</sup> y B, y A<sup>c</sup> y B<sup>c</sup>.</p>
      <p><b>Tres eventos</b> son independientes solo si cada par lo es <i>y</i> P(A ∩ B ∩ C) = P(A) P(B) P(C). Los pares no bastan. Lanza una moneda justa dos veces. Sea A “el primero es cara”, B “el segundo es cara” y C “los dos lanzamientos coinciden”. Cada uno tiene probabilidad 1/2, y cada par se intersecta solo en HH, con probabilidad 1/4 = (1/2)(1/2). Así que los eventos son independientes por pares. Pero los tres ocurren solo en HH:</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>Saber A y B juntos determina C. La figura ilumina cada evento por turno.</p>
      <p><b>Independencia condicional.</b> A y B pueden ser independientes dado C pero no incondicionalmente, o al revés. Dos pruebas de detección en la misma persona suelen modelarse como independientes <i>dado</i> si la persona está enferma (ese era el segundo positivo en 2.3). Sin esa condición son dependientes: un positivo en una vuelve más probable un positivo en la otra, porque vuelve más probable la enfermedad.</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "Por pares no basta",
  },
  {
    kicker: '2.5', title: "El problema de Monty Hall", sub: "lo que te dice la elección del presentador",
    body: `
      <p class="lede">Tres puertas, un auto. Eliges la puerta 1. El presentador, que sabe dónde está el auto, siempre abre una puerta que no elegiste con una cabra detrás, y escoge al azar si puede abrir cualquiera de las dos. ¿Deberías cambiar?</p>
      <p><b>Con la ley de la probabilidad total,</b> condicionando sobre dónde está el auto (cada puerta 1/3):</p>
      ${tbl(["auto detrás de", "el presentador abre", 'staying', 'switching'], [["puerta 1 (tu elección)", "2 o 3", 'wins', 'loses'], ["puerta 2", '3', 'loses', 'wins'], ["puerta 3", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>Con la regla de Bayes,</b> digamos que el presentador abre la puerta 3. Si el auto está detrás de la puerta 1, abre la 3 con probabilidad 1/2; si está detrás de la puerta 2, debe abrir la 3. Así que P(el presentador abre la 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2, y</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>Tu primera elección fue correcta con probabilidad 1/3, y nada de lo que haga el presentador lo cambia, porque siempre puede abrir una puerta con cabra. El otro 2/3 se concentra en la única puerta que dejó cerrada.</p>
      <p>La respuesta depende de las reglas. Si el presentador abriera una puerta al azar y por casualidad mostrara una cabra, cambiar ganaría solo 1/2 de las veces. En las ${MG} partidas de la figura, cambiar ganó ${M.winsSoFar(MG - 1, 'switchWins')} (${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}).</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "Tres puertas",
  },
  {
    kicker: '2.6', title: "Análisis del primer paso: la ruina del apostador", sub: "condiciona sobre lo que pasa primero",
    body: `
      <p class="lede">Un apostador con $<i>i</i> apuesta $1 a la vez, gana cada apuesta con probabilidad <i>p</i> y se detiene al llegar a $<i>N</i> o a $0. ¿Cuál es la probabilidad de llegar a $<i>N</i>?</p>
      <p>Llámala <i>p</i><sub><i>i</i></sub>. Condiciona sobre la primera apuesta: se gana (probabilidad <i>p</i>) o se pierde (<i>q</i> = 1 − <i>p</i>), y después el juego empieza de nuevo desde $<i>i</i> + 1 o $<i>i</i> − 1:</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>Esta es una ecuación en diferencias, y su solución es</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>Ruleta.</b> Una apuesta al rojo gana con probabilidad 18/38 en una ruleta estadounidense (18 casillas rojas de 38). Si empiezas con $${R.i} y apuntas a $${R.N}, la probabilidad de llegar a la meta es ${f(M.P_RED, 3)}, frente a ${f(M.P_FAIR, 2)} con una moneda justa. Una pequeña desventaja por apuesta se vuelve grande tras muchas apuestas. En la figura, ${M.WALKS.filter(w => w.at(-1) === R.N).length} de los ${R.paths} apostadores llegan a $${R.N}.</p>
      <p>Incluso un juego justo tarda un poco: el número esperado de apuestas es <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}. Y contra un oponente con dinero ilimitado (<i>N</i> → ∞), un apostador en un juego justo se arruina con probabilidad 1.</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "Rojo en la ruleta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "Ambos hijos niñas: una de las cuatro familias igualmente probables.", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "Dado al menos una niña: se descarta BB, quedan tres familias y GG es una de ellas.", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["familias que lo cumplen", `${b}`], ["GG entre ellas", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "Dado que la mayor es niña: solo quedan GB y GG.", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["familias que lo cumplen", `${b}`], ["GG entre ellas", `${a}`], ['exact', '1/2']]; } },
  family: { text: "Una familia sacada al azar, marcada en ambos paneles.", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "El clima divide las mañanas en una partición: ocurre exactamente uno de despejado, lluvia y nieve.", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "Cada bloque rojo mide P(tarde | clima) de alto y P(clima) de ancho; su área es P(tarde ∩ clima).", facts: () => [...W.names.map((n, i) => [`tarde ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "Mañanas como puntos al azar en el cuadrado. La proporción que cae en rojo estima P(tarde).", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["tarde y nieve", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "Personas enfermas que dan positivo: los verdaderos positivos.", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "Personas enfermas que la prueba no detecta: falsos negativos.", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "Personas sanas que dan positivo. Raro en cada persona, pero hay muchas personas sanas.", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "Personas sanas que dan negativo.", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "Dos lanzamientos de una moneda justa: HH, HT, TH, TT, cada uno 1/4.", facts: () => [['outcomes', '4']] },
  evA: { text: "A: el primer lanzamiento es cara.", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B: el segundo lanzamiento es cara.", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C: los dos lanzamientos coinciden (HH o TT). Independiente de A y de B, pero no de ambos juntos.", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "Tres puertas; detrás de una hay un auto, detrás de las otras, cabras.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["el presentador abre", `door ${g.open + 1}`]]; } },
  car: { text: "El auto se coloca al azar: cada puerta 1/3.", facts: s => [["auto detrás de", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "La primera elección es correcta con probabilidad 1/3. La puerta con cabra del presentador no cambia eso.", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["cambiar a", `door ${g.other + 1}`]]; } },
  tally: { text: "La proporción de partidas ganadas al quedarse y al cambiar, hasta ahora.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["quedarse gana", `${M.winsSoFar(k, 'stayWins')}`], ["cambiar gana", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `El juego termina en $0 (ruina) o en $${R.N} (la meta).`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "La fortuna de cada apostador, apuesta tras apuesta: sube $1 con probabilidad 18/38, baja $1 en caso contrario.", facts: () => [["P(meta), rojo", f(M.P_RED, 4)], ["P(meta), justa", f(M.P_FAIR, 2)], ["llegaron a la meta", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
