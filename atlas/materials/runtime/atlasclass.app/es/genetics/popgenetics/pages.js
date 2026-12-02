// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Genética de poblaciones y cuantitativa", sub: "genes en las poblaciones y rasgos que varían por grados",
    body: `
      <p class="lede">Mendel siguió un cruce a la vez. La genética de poblaciones sigue todas las copias de un gen en una población y pregunta qué hace cambiar sus frecuencias de una generación a la siguiente.</p>
      <p>Cuatro fuerzas las cambian: la mutación, la migración, la selección natural y la deriva génica. Sin ellas, mostraron Hardy y Weinberg, las frecuencias se mantienen. Este capítulo cuenta alelos, prueba ese equilibrio y luego añade la endogamia, la selección y la deriva una por una, y termina con rasgos como la estatura, determinados por muchos genes y por el ambiente juntos.</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "De genotipos a alelos",
  },
  {
    kicker: '7.1', title: "Frecuencias alélicas", sub: "contar las copias",
    body: `
      <p class="lede">Una <b>población</b>, en genética, es un grupo de individuos que se reproducen entre sí. Su <b>acervo génico</b> es el conjunto de todos los alelos que portan. El grupo sanguíneo MN se presta bien a contar: los alelos <i>M</i> y <i>N</i> son codominantes, así que cada genotipo se puede leer directamente.</p>
      <table class="data">
        <tr><th>genotipo</th><th>personas</th><th>frecuencia genotípica</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>En esta muestra hipotética de ${M.N_PEOPLE.toLocaleString('en-US')} personas hay ${(2 * M.N_PEOPLE).toLocaleString('en-US')} alelos. Cada persona <i>MM</i> lleva dos <i>M</i>, y cada persona <i>MN</i> uno:</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>De forma equivalente, p es la frecuencia de <i>MM</i> más la mitad de la de <i>MN</i>. En la figura cada persona es una barra con dos mitades, una por alelo; luego las mitades se ordenan por alelo. Las frecuencias alélicas son lo que pasa a la siguiente generación, pues cada gameto lleva un alelo.</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "Contar alelos",
  },
  {
    kicker: '7.2', title: "La ley de Hardy–Weinberg", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">En 1908, G. H. Hardy y Wilhelm Weinberg mostraron por separado que con apareamiento aleatorio las frecuencias alélicas no cambian por sí solas, y que las frecuencias genotípicas se estabilizan en proporciones fijas después de una generación.</p>
      <p>Si los gametos se encuentran al azar, un óvulo <i>A</i> se encuentra con un espermatozoide <i>A</i> con probabilidad p × p. Así que los genotipos son <b>p²</b> <i>AA</i>, <b>2pq</b> <i>Aa</i> y <b>q²</b> <i>aa</i>, y estos dan gametos con <i>A</i> en p² + pq = p otra vez. Eso se cumple cuando la población es grande, el apareamiento es aleatorio y no hay mutación, migración ni selección. Cada supuesto que se rompe es una fuerza que cambia las frecuencias, y eso es lo que convierte a la ley en una línea base.</p>
      <p>La figura grafica las tres proporciones frente a p. Los heterocigotos son más comunes en p = ½. Cuando un alelo es raro, casi todas sus copias están en heterocigotos. La fibrosis quística afecta a cerca de 1 de cada ${M.CF.births.toLocaleString('en-US')} nacimientos en personas de ascendencia del norte de Europa, así que q² = 1/${M.CF.births.toLocaleString('en-US')}, q = ${M.CF_Q}, y los portadores son 2pq = ${pct(M.CF_CARRIER)}, cerca de 1 de cada ${Math.round(1 / M.CF_CARRIER)}: unas ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} veces más portadores que personas afectadas.</p>
      <p><b>Genes ligados al X.</b> Los hombres tienen un solo X, así que la proporción de hombres afectados es q misma. El daltonismo rojo–verde afecta a cerca de ${pct(M.XL.q, 0)} de los hombres de ascendencia europea; las mujeres necesitan dos copias, así que están afectadas alrededor de q² = ${pct(M.XL.q ** 2, 2)}.</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "Frecuencias genotípicas frente a p",
  },
  {
    kicker: '7.3', title: "Probar Hardy–Weinberg", sub: "la prueba χ², un grado de libertad",
    body: `
      <p class="lede">¿Una muestra se ajusta a las proporciones de Hardy–Weinberg? Estima p a partir de la muestra, calcula los conteos esperados y compáralos con χ².</p>
      <table class="data">
        <tr><th>genotipo</th><th>observado</th><th>esperado</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}. Hay tres clases, pero los grados de libertad son 3 − 1 − 1 = ${M.DF}: se pierde uno porque los conteos deben sumar N, y otro más porque p se estimó con los mismos datos. El valor crítico al 5% para 1 df es ${M.CRIT}, así que la muestra se ajusta.</p>
      <p>Un mal ajuste apunta a un supuesto roto. Muy pocos heterocigotos sugieren endogamia, o una muestra que mezcla poblaciones con frecuencias distintas (el <b>efecto Wahlund</b>). Muy pocos de un homocigoto pueden significar selección en su contra antes de tomar la muestra.</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "Observado y esperado",
  },
  {
    kicker: '7.4', title: "Endogamia", sub: "apareamiento entre parientes",
    body: `
      <p class="lede">Los parientes comparten alelos heredados de ancestros comunes, así que sus hijos son homocigotos con más frecuencia. El <b>coeficiente de endogamia</b> F es la probabilidad de que los dos alelos de un individuo en un locus sean idénticos por descendencia, copias de un mismo alelo ancestral.</p>
      <p>Para hallar F, sigue cada bucle desde un progenitor hasta un ancestro común y de ahí hasta el otro progenitor. Si hay n personas en el bucle (sin contar al hijo), la probabilidad de que un alelo recorra todo el camino es (½)<sup>n</sup>. En unos primos hermanos cada bucle tiene ${M.LOOP} personas y hay dos abuelos:</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(Si el ancestro común es a su vez endogámico, cada término se multiplica por 1 + F<sub>A</sub>.) La endogamia traslada genotipos de heterocigotos a homocigotos sin cambiar las frecuencias alélicas:</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>Para un alelo recesivo con q = ${M.INB.q}, el hijo de una pareja al azar es <i>aa</i> con probabilidad ${M.pAA(M.INB.q, 0).toFixed(4)}; el hijo de unos primos hermanos, ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}, unas ${M.INB_RATIO.toFixed(1)} veces más a menudo. Cuanto más raro es el alelo, mayor es el cociente, y por eso los trastornos recesivos raros aparecen de manera desproporcionada entre los hijos de parientes. La pérdida de aptitud que sigue es la <b>depresión endogámica</b>. La autofecundación reduce a la mitad los heterocigotos en cada generación.</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "Dos bucles, F = 1/16",
  },
  {
    kicker: '7.5', title: "Selección natural", sub: "aptitud y cambio en q",
    body: `
      <p class="lede">La <b>aptitud</b> w de un genotipo es su contribución relativa a la siguiente generación. Si <i>AA</i>, <i>Aa</i> y <i>aa</i> tienen aptitudes w<sub>AA</sub>, w<sub>Aa</sub>, w<sub>aa</sub>, una generación de selección da</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>Un letal recesivo</b> (w<sub>aa</sub> = 0) disminuye como q<sub>t</sub> = q₀/(1 + tq₀). Desde ${M.LETHAL.q0} es ${M.qLethal(10).toFixed(3)} tras 10 generaciones, pero reducirse a la mitad a partir de q toma 1/q generaciones, así que un alelo raro se esconde en los heterocigotos y declina muy despacio. Un letal dominante, en cambio, desaparece en una generación. Los alelos dañinos raros persisten en un equilibrio entre la mutación nueva y la selección, de aproximadamente q̂ = √(μ/s) para un recesivo: ${M.Q_MUTSEL} para μ = 10<sup>−6</sup> y un letal.</p>
      <p>La <b>ventaja del heterocigoto</b> (sobredominancia) conserva ambos alelos. Con aptitudes 1 − s, 1, 1 − t, q se estabiliza en q̂ = s/(s + t); en la figura s = ${M.HETADV.s}, t = ${M.HETADV.t}, q̂ = ${M.Q_HAT}. El caso de libro de texto es la anemia falciforme: en regiones con paludismo, los portadores <i>Hb<sup>A</sup>Hb<sup>S</sup></i> están protegidos del paludismo grave, mientras que las personas <i>Hb<sup>S</sup>Hb<sup>S</sup></i> tienen anemia falciforme, y el alelo <i>Hb<sup>S</sup></i> sigue siendo común.</p>
      <p>La <b>migración</b> (flujo génico) mezcla poblaciones: si una fracción m de cada generación llega de una población con frecuencia Q, q′ = (1 − m)q + mQ, y la diferencia se reduce por un factor de 1 − m en cada generación.</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "Dos tipos de selección",
  },
  {
    kicker: '7.6', title: "Deriva génica", sub: "el azar en poblaciones pequeñas",
    body: `
      <p class="lede">Los alelos de cada generación son una muestra de los de la anterior. En una población pequeña la muestra puede alejarse mucho, así que las frecuencias vagan al azar: es la <b>deriva génica</b>.</p>
      <p>La figura corre ${M.DRIFT.pops} poblaciones de ${M.DRIFT.N} individuos (${2 * M.DRIFT.N} alelos cada una), todas con p = ${M.DRIFT.p0} al inicio, durante ${M.DRIFT.gens} generaciones. Cada una deriva hasta que el alelo queda <b>fijado</b> (p = 1) o <b>perdido</b> (p = 0), y después nada cambia. Al final ${M.FIXED} están fijadas, ${M.LOST} perdidas y ${M.DRIFT.pops - M.FIXED - M.LOST} siguen segregando. Las poblaciones se alejan unas de otras y cada una pierde variación, pero el promedio entre ellas se mantiene cerca de ${M.DRIFT.p0}: la probabilidad de que un alelo acabe fijado es su frecuencia actual. Una mutación neutra nueva empieza en 1/(2N), así que casi siempre se pierde; la rara que se fija tarda cerca de 4N generaciones.</p>
      <p>Lo que cuenta es el <b>tamaño efectivo de la población</b> N<sub>e</sub>, por lo general menor que el número de individuos. Con números desiguales de machos y hembras reproductores, N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>): ${M.NE_EX.m} machos y ${M.NE_EX.f} hembras dan N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}, no ${M.NE_EX.m + M.NE_EX.f}.</p>
      <p>Un <b>efecto fundador</b> es la deriva cuando unas pocas personas inician una población nueva: el síndrome de Ellis–van Creveld, una forma rara y recesiva de enanismo, es mucho más común entre los amish de la Antigua Orden del condado de Lancaster, descendientes de un grupo pequeño de fundadores. Un <b>cuello de botella</b> es una caída brusca del número de individuos: los elefantes marinos del norte fueron cazados hasta quedar quizá unos 20 animales en la década de 1890, y la gran población actual tiene muy poca variación genética.</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "Diez poblaciones a la deriva",
  },
  {
    kicker: '7.7', title: "Rasgos cuantitativos", sub: "muchos genes, heredabilidad y respuesta a la selección",
    body: `
      <p class="lede">La estatura, el rendimiento y la presión arterial varían de forma continua. Son rasgos <b>cuantitativos</b> (poligénicos): muchos genes, cada uno con un efecto pequeño, más el ambiente.</p>
      <p>En 1909, Herman Nilsson-Ehle cruzó trigo rojo y blanco. El color del grano siguió a tres genes con alelos aditivos: n genes así dan ${M.classes(3)} = 2n + 1 clases de color en la F₂, y cada extremo (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}. Con más genes y algo de ruido ambiental, las clases se difuminan en una campana de Gauss.</p>
      <p>La varianza del rasgo se divide como V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>, y V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub> (aditiva, de dominancia, de interacción). La <b>heredabilidad en sentido amplio</b> es H² = V<sub>G</sub>/V<sub>P</sub>; la <b>de sentido estricto</b>, h² = V<sub>A</sub>/V<sub>P</sub>, es la parte que hace que la descendencia se parezca a sus progenitores. Se estima a partir del parecido entre parientes, por ejemplo gemelos: h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>). La heredabilidad pertenece a una población en un ambiente. No dice nada sobre por qué difieren dos grupos.</p>
      <p>Los criadores predicen la <b>respuesta a la selección</b> con</p>
      <p class="eq">R = h²S</p>
      <p>donde S, el diferencial de selección, es cuánto está por encima de la media de la población la media de los progenitores elegidos. En la figura (hipotética) la población tiene media ${M.QT.mean}, se cruza al ${Math.round(M.SHARE * 100)}% superior, con media ${M.QT.sel}, así que S = ${M.S_DIFF}; con h² = ${M.QT.h2}, la descendencia promedia ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}. Los genes detrás de estos rasgos se encuentran como <b>QTL</b> (loci de rasgos cuantitativos) mediante mapeo y, en humanos, mediante estudios de asociación del genoma completo (8.5).</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "Las personas de la muestra, como barras con tamaño según el conteo: MM, MN y NN. Las dos mitades de cada barra son los dos alelos.", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "Los mismos alelos ordenados: M (rojo) y N (azul).", facts: () => [['M', `${2 * M.MN.MM + M.MN.MN} de ${2 * M.N_PEOPLE}, p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}, q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "Los homocigotos en equilibrio de Hardy–Weinberg: p² y q².", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "Los heterocigotos, 2pq: máximo, ½, cuando p = ½.", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "Los conteos de genotipos en la muestra.", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "Los conteos que predice Hardy–Weinberg a partir de la propia p de la muestra.", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)} (df ${M.DF})`]] },
  family: { text: "Un matrimonio entre primos hermanos: los padres de los primos son hermano y hermana.", facts: () => [["F de su hijo", '1/16']] },
  loopA: { text: "Un camino de primo a primo a través del abuelo: cinco personas, así que (½)⁵.", facts: () => [["personas en el bucle", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "El segundo camino, a través de la abuela: otro (½)⁵.", facts: () => [["personas en el bucle", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "Un alelo letal recesivo: aa nunca se reproduce, pero los portadores lo esconden.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "Un alelo mantenido por la ventaja del heterocigoto, que sube de raro hasta su punto de equilibrio.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "Cada línea es la frecuencia alélica de una población: roja si termina fijada, azul si se pierde, gris si sigue segregando.", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["sigue segregando", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "El promedio de las diez poblaciones, que la deriva no mueve en promedio.", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "El rasgo en la población: una campana de Gauss.", facts: () => [['mean', `${M.QT.mean}`], ["desviación estándar", `${M.QT.sd}`]] },
  selected: { text: "Los progenitores elegidos para la cría: todos los que están por encima del punto de corte.", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["su media", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "Su descendencia: desplazada solo h² de la ventaja de los progenitores.", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};
