// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const big = n => n >= 1e6 ? `10<sup>${Math.round(Math.log10(n))}</sup>` : n.toLocaleString('en-US');
const growthTable = `<table class="data"><tr><th>crescimento</th>${M.TABLE_N.map(n => `<th>n = ${big(n)}</th>`).join('')}</tr>${M.GROWTH.map(G => `<tr><td>${G.big}</td>${M.TABLE_N.map(n => `<td>${M.dur(M.secs(G.f, n))}</td>`).join('')}</tr>`).join('')}</table>`;
const R = M.MASTER;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Análise de algoritmos", sub: "contando passos e como eles crescem",
    body: `
      <p class="lede">Um <b>algoritmo</b> é uma sequência finita de passos precisos que resolve um problema. Dois algoritmos podem resolver o mesmo problema com custos muito diferentes, e a <b>análise</b> prevê esse custo antes de qualquer código rodar.</p>
      <p>A figura procura ${M.COVER_T} duas vezes na mesma lista ordenada de ${M.COVER_A.length} números. A <b>busca linear</b> (em cima) verifica um elemento por vez a partir do início e precisa de ${M.COVER_LIN.cmp} comparações. A <b>busca binária</b> (embaixo) verifica o meio do que sobrou e descarta a metade que não pode conter o alvo: ${M.COVER_BIN.cmp} comparações.</p>
      <p>A diferença aumenta conforme a lista cresce. No pior caso, a busca linear precisa de n comparações e a busca binária de ⌊log₂ n⌋ + 1:</p>
      <table class="data"><tr><th>n</th><th>linear</th><th>binária</th></tr>${M.SIZES.map(n => `<tr><td>${big(n)}</td><td>${M.worstLinear(n).toLocaleString('en-US')}</td><td>${M.worstBinary(n)}</td></tr>`).join('')}</table>
      <p>Este capítulo é a linguagem dessa comparação: contar passos (1.1), taxas de crescimento (1.2), Big-O, Ω e Θ (1.3), melhor, pior e caso médio (1.4), recorrências para algoritmos recursivos (1.5–1.6) e custo amortizado (1.7). O código em todo o livro é em Python.</p>`,
    cam: cam([ST.cover, -0.4, 0], 42), lit: 'cBin', look: { p: 0 }, scene: 'cover',
    fig: "Busca linear contra busca binária",
  },
  {
    kicker: '1.1', title: "Contando passos", sub: "o modelo de custo e T(n)",
    body: `
      <p class="lede">Para analisar um algoritmo, conte seus <b>passos básicos</b> (uma operação aritmética, uma comparação, uma atribuição, um acesso por índice a uma lista) em função do <b>tamanho da entrada n</b>. Considera-se que cada passo básico custa o mesmo tempo constante. Essa função é o tempo de execução, <b>T(n)</b>.</p>
      ${pre(M.PAIRS, i => i === 5 ? "o passo contado" : '')}
      <p>O laço interno roda n − 1 vezes quando i = 0, n − 2 vezes quando i = 1, e assim por diante até 0, então o passo contado roda</p>
      <p class="eq">(n − 1) + (n − 2) + … + 1 + 0 = n(n − 1)/2</p>
      <p>vezes. Para os ${M.PAIRS_N} elementos da figura, isso dá ${M.PAIRS_COUNT}: uma peça para cada par (i, j) com i &lt; j, preenchendo um triângulo que é metade de um quadrado n × n.</p>
      <p>A contagem exata depende do que se considera um passo, mas toda escolha razoável dá n²/2 mais termos que crescem mais devagar. A <b>forma</b> do crescimento, quadrática aqui, é o que sobrevive a qualquer escolha de passo e a qualquer máquina. Um laço que roda n vezes com trabalho constante dentro é <b>linear</b>; dois laços aninhados sobre n são <b>quadráticos</b>; um laço que divide seu intervalo ao meio a cada vez roda cerca de log₂ n vezes.</p>`,
    cam: cam([ST.count + 2.1, 0.1, 0], 38), lit: 'ctPairs', look: { p: 1 }, scene: 'count',
    fig: "Cada par uma vez: n(n − 1)/2",
  },
  {
    kicker: '1.2', title: "Taxas de crescimento", sub: "log n, n, n log n, n², 2ⁿ",
    body: `
      <p class="lede">Para entradas grandes, o termo que cresce mais rápido decide o tempo de execução. As taxas de crescimento comuns, da mais lenta à mais rápida: <b>constante</b> 1, <b>logarítmica</b> log n, <b>linear</b> n, <b>linearítmica</b> n log n, <b>quadrática</b> n², <b>cúbica</b> n³, <b>exponencial</b> 2ⁿ e <b>fatorial</b> n!.</p>
      <p>Na figura, n varia de 1 a 20. Em n = 20, log₂ n é ${M.GROWTH[0].f(20).toFixed(1)}, n log₂ n é ${Math.round(M.GROWTH[2].f(20))}, n² é ${M.GROWTH[3].f(20)}, e 2ⁿ já saiu há muito da folha: vale ${M.GROWTH[4].f(20).toLocaleString('en-US')}.</p>
      <p>A um bilhão de passos por segundo, o tempo que cada uma exige:</p>
      ${growthTable}
      <p>Um computador mais rápido multiplica toda linha pela mesma constante. Ele não consegue levar um algoritmo para uma linha melhor; só um algoritmo melhor consegue. Por isso a análise descarta os fatores constantes e mantém a taxa de crescimento.</p>`,
    cam: cam([ST.growth + 0.3, 0.2, 0], 28), lit: 'gBoard', look: { p: 2 }, scene: 'growth',
    fig: "Cinco taxas de crescimento em uma folha",
  },
  {
    kicker: '1.3', title: "Big-O, Ω e Θ", sub: "limites que valem a partir de algum n₀",
    body: `
      <p class="lede">A <b>notação assintótica</b> expressa uma taxa de crescimento ignorando fatores constantes e entradas pequenas.</p>
      <p><b>f(n) é O(g(n))</b> (um limite superior) se existem constantes positivas c e n₀ com f(n) ≤ c·g(n) para todo n ≥ n₀.</p>
      <p><b>f(n) é Ω(g(n))</b> (um limite inferior) se existem constantes positivas c e n₀ com f(n) ≥ c·g(n) para todo n ≥ n₀.</p>
      <p><b>f(n) é Θ(g(n))</b> (um limite justo) se for ao mesmo tempo O(g(n)) e Ω(g(n)).</p>
      <p>A figura prova que f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} é Θ(n²). <b>Superior:</b> tome c = ${M.BIG.hi}. ${M.BIG.hi}n² ≥ ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} significa n² − ${M.BIG.b}n − ${M.BIG.c} ≥ 0, verdadeiro a partir de n = ${M.BIG_N0} (em n = ${M.BIG_N0 - 1}, f vale ${M.bigF(M.BIG_N0 - 1)} e ${M.BIG.hi}n² apenas ${M.BIG.hi * (M.BIG_N0 - 1) ** 2}; em n = ${M.BIG_N0}, f vale ${M.bigF(M.BIG_N0)} e ${M.BIG.hi}n² vale ${M.BIG.hi * M.BIG_N0 ** 2}). <b>Inferior:</b> tome c = ${M.BIG.lo}: ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c} ≥ ${M.BIG.lo}n² para todo n ≥ 1.</p>
      <p>Os mesmos passos mostram que qualquer polinômio de grau d é Θ(n<sup>d</sup>). Regras que decorrem das definições: os fatores constantes caem (5n² é Θ(n²)); em uma soma, o termo de crescimento mais rápido vence (n² + n log n é Θ(n²)); a base de um logaritmo não importa (log₂ n e log₁₀ n diferem pelo fator constante log₂ 10).</p>
      <p>Big-O é apenas um limite superior: n também é O(n²), verdadeiro, mas folgado. Quando o limite é justo, o Θ diz isso.</p>`,
    cam: cam([ST.bigo + 0.3, 0.2, 0], 27), lit: 'bHi', look: { p: 3 }, scene: 'bigo',
    fig: "f(n) mantida entre 3n² e 4n²",
  },
  {
    kicker: '1.4', title: "Melhor, pior e caso médio", sub: "o mesmo tamanho de entrada, entradas diferentes",
    body: `
      <p class="lede">Entradas do mesmo tamanho podem custar quantidades diferentes. O <b>pior caso</b> é o maior número de passos entre todas as entradas de tamanho n, o <b>melhor caso</b> o menor, e o <b>caso médio</b> o número esperado sob alguma distribuição de entradas assumida.</p>
      ${pre(M.LINEAR)}
      <p>Busca linear nos ${M.CASE_A.length} valores da figura: procurar ${M.CASES[0].t}, o primeiro elemento, leva ${M.CASES[0].cmp} comparação (melhor caso, Θ(1)). Procurar ${M.CASES[1].t}, o último, leva ${M.CASES[1].cmp}, e procurar ${M.CASES[2].t}, que está ausente, também leva ${M.CASES[2].cmp} (pior caso, Θ(n)).</p>
      <p>Se o alvo está presente e é igualmente provável que esteja em cada uma das n posições, o número esperado de comparações é (1 + 2 + … + n)/n = (n + 1)/2: ${M.AVG_HIT} aqui. O caso médio é Θ(n), apenas metade do pior.</p>
      <p>O pior caso é a garantia usual: limita toda entrada, não exige nenhuma suposição sobre quais entradas chegam e, para muitos algoritmos, também é o caso comum.</p>`,
    cam: cam([ST.cases - 0.4, -0.4, 0], 29), lit: 'csList', look: { p: 4 }, scene: 'cases',
    fig: "Busca linear: melhor, pior, ausente",
  },
  {
    kicker: '1.5', title: "Recorrências", sub: "o custo de um algoritmo recursivo",
    body: `
      <p class="lede">O tempo de execução de um algoritmo recursivo é uma <b>recorrência</b>: T(n) definido em termos de T em entradas menores.</p>
      ${pre(M.MERGE)}
      <p>O merge sort faz duas chamadas recursivas sobre as metades e intercala em cerca de n passos, então</p>
      <p class="eq">T(n) = 2T(n/2) + n,   T(1) = 1</p>
      <p>A <b>árvore de recursão</b> desenha cada chamada como um nó com o tamanho de sua entrada. O nível 0 é uma chamada sobre ${M.REC_N}; o nível 1, duas chamadas sobre ${M.REC_N / 2}; o nível ℓ tem 2<sup>ℓ</sup> chamadas sobre n/2<sup>ℓ</sup>. Cada nível, portanto, faz 2<sup>ℓ</sup> · n/2<sup>ℓ</sup> = n de trabalho, e dividir ao meio chega ao tamanho 1 após log₂ n níveis, então há log₂ n + 1 níveis.</p>
      <p>Para n = ${M.REC_N}: ${M.REC_LEVELS} níveis × ${M.REC_N} = ${M.REC_TOTAL}, o que bate com T(${M.REC_N}) calculado pela recorrência. Em geral, T(n) = n(log₂ n + 1), que é <b>Θ(n log n)</b>.</p>
      <p>Um palpite lido de uma árvore pode ser provado por <b>indução</b> (o método da substituição): suponha o limite para entradas menores e mostre que a recorrência o mantém.</p>`,
    cam: cam([ST.recur + 0.6, 0, 0], 33), lit: 'rcTree', look: { p: 5 }, scene: 'recur',
    fig: "A árvore de recursão do merge sort, nível por nível",
  },
  {
    kicker: '1.6', title: "O teorema mestre", sub: 'T(n) = aT(n/b) + f(n)',
    body: `
      <p class="lede">Muitos algoritmos de divisão e conquista dividem um problema em <b>a</b> subproblemas de tamanho <b>n/b</b> e fazem <b>Θ(n<sup>d</sup>)</b> de trabalho para dividir e combinar. O <b>teorema mestre</b> resolve essa recorrência perguntando onde está o trabalho na árvore de recursão.</p>
      <p>O nível ℓ tem a<sup>ℓ</sup> subproblemas de tamanho n/b<sup>ℓ</sup>, então faz a<sup>ℓ</sup>(n/b<sup>ℓ</sup>)<sup>d</sup> = n<sup>d</sup>(a/b<sup>d</sup>)<sup>ℓ</sup> de trabalho: uma série geométrica de razão a/b<sup>d</sup>.</p>
      <table class="data"><tr><th>caso</th><th>trabalho por nível</th><th>T(n)</th></tr>
        <tr><td>a &lt; b<sup>d</sup></td><td>diminui: a raiz domina</td><td>Θ(n<sup>d</sup>)</td></tr>
        <tr><td>a = b<sup>d</sup></td><td>igual em todos os níveis</td><td>Θ(n<sup>d</sup> log n)</td></tr>
        <tr><td>a &gt; b<sup>d</sup></td><td>cresce: as folhas dominam</td><td>Θ(n<sup>log_b a</sup>)</td></tr></table>
      <p>A figura desenha o trabalho em cada nível para n = ${M.MASTER_N}, cada recorrência em sua própria escala: ${R.map(r => `${r.src} does ${r.levels.join(', ')}`).join('; ')}.</p>
      <p>A busca binária, T(n) = T(n/2) + 1, tem a = 1 = 2⁰: Θ(log n). A multiplicação de Karatsuba, T(n) = 3T(n/2) + n, tem 3 &gt; 2: Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>).</p>
      <p>O teorema exige subproblemas de tamanho igual. T(n) = T(n − 1) + n (o pior caso do insertion sort) diminui por subtração, não por divisão: desenrolando-a, obtém-se n + (n − 1) + … + 1 = Θ(n²).</p>`,
    cam: cam([ST.master, 0.3, 0], 40), lit: 'msEven', look: { p: 6 }, scene: 'master',
    fig: "Trabalho por nível, três recorrências",
  },
  {
    kicker: '1.7', title: "Análise amortizada", sub: "o custo médio ao longo de uma sequência",
    body: `
      <p class="lede">Algumas operações costumam ser baratas e, de vez em quando, caras. A <b>análise amortizada</b> limita o custo total de qualquer sequência de n operações e divide por n. Ao contrário do caso médio, ela não supõe nada sobre as entradas: é uma garantia de pior caso para a sequência inteira.</p>
      ${pre(M.APPEND)}
      <p>Um <b>vetor dinâmico</b> (a list do Python, o ArrayList do Java) guarda seus elementos em um bloco de tamanho fixo. Quando o bloco está cheio, o append aloca um bloco com o <b>dobro</b> do tamanho e copia tudo para ele. Esse único append custa Θ(n).</p>
      <p>A figura faz append de 1 até ${M.AM_N} começando com capacidade 1. As redimensões copiam ${M.AM.steps.filter(s => s.copy).map(s => s.copy).join(' + ')} = ${M.AM.copies} elementos; com as ${M.AM_N} escritas, o custo total é ${M.AM.cost}, cerca de ${(M.AM.cost / M.AM_N).toFixed(1)} por append.</p>
      <p><b>Método agregado:</b> ao longo de n appends, as cópias são 1 + 2 + 4 + … + 2ᵏ com 2ᵏ &lt; n, o que soma menos de 2n. Somando as n escritas, o total fica abaixo de 3n, então cada append é <b>O(1) amortizado</b>.</p>
      <p>Crescer por uma quantidade constante (digamos, 10 posições por vez) copia cerca de n²/20 elementos ao longo de n appends: Θ(n) amortizado. É o dobro que torna o custo constante.</p>`,
    cam: cam([ST.amort + 0.9, -2.4, 0], 44), lit: 'amArr', look: { p: 7 }, scene: 'amort',
    fig: "Um vetor dinâmico dobrando de tamanho conforme se enche",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cLin: { text: "A busca linear verifica cada elemento a partir do início até achar o alvo: até n comparações.", facts: () => [["comparações para " + M.COVER_T, M.COVER_LIN.cmp], ["pior caso", `${M.COVER_A.length}`]] },
  cBin: { text: "A busca binária precisa de uma lista ordenada. Cada comparação com o meio descarta metade do que resta (escurecida).", facts: () => [["comparações para " + M.COVER_T, M.COVER_BIN.cmp], ["meios sondados", M.COVER_BIN.mids.join(', ')], ["pior caso", M.worstBinary(M.COVER_A.length)]] },
  ctList: { text: "A lista: i (vermelho) escolhe o primeiro elemento de um par, j (azul) cada um dos seguintes.", facts: nowFacts('count') },
  ctPairs: { text: "Uma peça por par contado. A linha i contém os pares (i, j) para j > i: um triângulo, metade de n × n.", facts: () => [['n', M.PAIRS_N], ['pairs', M.PAIRS_COUNT], ['n²/2', M.PAIRS_N ** 2 / 2]] },
  gBoard: { text: "Passos contra o tamanho da entrada para cinco taxas de crescimento. Fatores constantes sobem ou descem uma curva; nunca mudam qual delas vence para n grande.", facts: s => { const n = M.growthN(s); return M.GROWTH.map(G => [G.name, (+G.f(n).toFixed(1)).toLocaleString('en-US')]); } },
  gN: { text: "O tamanho atual da entrada e o valor de cada função nele.", facts: s => [['n', M.growthN(s).toFixed(1)]] },
  bF: { text: `f(n) = ${M.BIG.a}n² + ${M.BIG.b}n + ${M.BIG.c}: Θ(n²).`, facts: s => { const n = M.bigN(s); return [['n', n.toFixed(1)], ['f(n)', M.bigF(n).toFixed(0)]]; } },
  bHi: { text: `c·g(n) com c = ${M.BIG.hi}, g(n) = n². Ela fica acima de f a partir de n₀ = ${M.BIG_N0}, que é o que O(n²) exige.`, facts: () => [[`f(${M.BIG_N0 - 1})`, M.bigF(M.BIG_N0 - 1)], [`${M.BIG.hi}·${M.BIG_N0 - 1}²`, M.BIG.hi * (M.BIG_N0 - 1) ** 2], [`f(${M.BIG_N0})`, M.bigF(M.BIG_N0)], [`${M.BIG.hi}·${M.BIG_N0}²`, M.BIG.hi * M.BIG_N0 ** 2]] },
  bLo: { text: `c·g(n) com c = ${M.BIG.lo}: abaixo de f para todo n ≥ 1, então f é Ω(n²). Os dois juntos: Θ(n²).`, facts: () => [['c', M.BIG.lo], ['n₀', 1]] },
  bN0: { text: "n₀: o limite só precisa valer daqui em diante. Entradas pequenas não contam.", facts: () => [['n₀', M.BIG_N0]] },
  csList: { text: "Busca linear em seis valores. Quantas comparações dependem de onde está o alvo, não só de n.", facts: nowFacts('cases') },
  csT: { text: "Três alvos: o primeiro elemento (melhor caso), o último e um ausente (ambos pior caso).", facts: () => M.CASES.map(c => [`${c.t}`, c.cmp > 1 ? `${c.cmp} comparisons` : "1 comparação"]) },
  rcTree: { text: "Cada chamada do merge sort para n = 8, com o tamanho de sua entrada. Cada nível faz n de trabalho ao todo; há log₂ n + 1 níveis.", facts: () => [['levels', M.REC_LEVELS], ["trabalho por nível", M.REC_N], ['total', M.REC_TOTAL]] },
  msLeaf: { text: `${R[0].src}: cada nível faz o dobro do trabalho do de cima, então os ${MAX(R[0])} das folhas pesam mais que o resto.`, facts: () => [["por nível", R[0].levels.join(', ')], ['total', R[0].total], ['solution', R[0].ans]] },
  msEven: { text: `${R[1].src}: todo nível faz o mesmo trabalho, n, em log n + 1 níveis.`, facts: () => [["por nível", R[1].levels.join(', ')], ['total', R[1].total], ['solution', R[1].ans]] },
  msRoot: { text: `${R[2].src}: cada nível faz metade do trabalho do de cima, então o n² da raiz domina.`, facts: () => [["por nível", R[2].levels.join(', ')], ['total', R[2].total], ['solution', R[2].ans]] },
  amArr: { text: "Um vetor dinâmico: quando está cheio, ele dobra e copia. O append caro e raro é pago pelos muitos baratos.", facts: nowFacts('amort') },
};
function MAX(r) { return Math.max(...r.levels); }
