// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Ordenação", sub: "colocando n itens em ordem",
    body: `
      <p class="lede">A <b>ordenação</b> coloca uma sequência em ordem. É o problema mais estudado da computação, porque muita coisa fica fácil depois que os dados estão ordenados: busca binária, achar duplicatas, a mediana, intercalar duas listas.</p>
      <p>A figura é o coração do <b>quicksort</b>: uma <b>partição</b>. O último elemento, ${M.PART.at(-1)}, é o <b>pivô</b>. Uma passada com dois índices move todo elemento menor que ele para a parte esquerda (azul) e depois coloca o pivô entre as duas partes:</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)} se torna ${list(M.PART_RUN.a)} após ${M.PART_RUN.cmp} comparações. O pivô agora está no índice ${M.PART_RUN.at}, seu lugar final, e nenhum dos lados precisa olhar para o outro de novo.</p>
      <p>Este capítulo ordena por comparações, com o insertion sort (5.1), o merge sort (5.2), o quicksort (5.3–5.4) e o heapsort (5.5); prova que nenhuma ordenação por comparação supera n log n (5.6); depois a supera sem comparar (5.7) e compara todas (5.8).</p>`,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "Uma partição em torno de um pivô",
  },
  {
    kicker: '5.1', title: "Ordenação por inserção", sub: "simples, estável e quadrática",
    body: `
      <p class="lede">O <b>insertion sort</b> faz crescer uma parte ordenada à esquerda. Cada passo pega o próximo elemento, a <b>chave</b> (key), e desloca os elementos ordenados maiores uma posição para a direita até abrir o lugar da chave.</p>
      ${pre(M.INSERTION)}
      <p>Ordenar ${list(M.INS)} leva ${M.INS_RUN.cmp} comparações e ${M.INS_RUN.shifts} deslocamentos. Cada deslocamento corrige uma <b>inversão</b>, um par fora de ordem, e esta lista tem exatamente ${M.INS_INV} delas.</p>
      <p>Uma lista em ordem inversa tem n(n − 1)/2 inversões, então o pior caso é <b>Θ(n²)</b>; uma lista aleatória tem cerca de n²/4 em média, ainda Θ(n²). Uma lista já ordenada não tem nenhuma: Θ(n). O insertion sort é rápido em entradas pequenas ou quase ordenadas, e por isso as ordenações das bibliotecas o usam para trechos curtos.</p>
      <p>Ele ordena <b>no próprio lugar</b> (O(1) de memória extra) e é <b>estável</b>: chaves iguais mantêm a ordem original, porque uma chave só passa por chaves estritamente maiores. A estabilidade importa ao ordenar registros por um campo depois de outro, digamos por nome e depois por nota.</p>`,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "Insertion sort, chave por chave",
  },
  {
    kicker: '5.2', title: "Ordenação por intercalação", sub: "dividir, ordenar, intercalar",
    body: `
      <p class="lede">O <b>merge sort</b> divide a lista ao meio, ordena cada metade recursivamente e <b>intercala</b> as duas metades ordenadas. Uma lista de um elemento já está ordenada.</p>
      ${pre(M.MERGE)}
      <p>Intercalar exige só os dois elementos da frente: pegue o menor, avance aquele lado, repita. Intercalar ${list(M.ML)} com ${list(M.MR)} dá ${list(M.MERGED.out)} em ${M.MERGED.cmp} comparações; nunca mais que n − 1, já que cada comparação produz um elemento. Usar ≤ (pegar da esquerda em caso de empate) torna o merge sort <b>estável</b>.</p>
      <p>A árvore de recursão (1.5) tem log₂ n níveis, cada um fazendo n de trabalho: <b>Θ(n log n) em todos os casos</b>, melhor, pior e médio. O preço é a memória: intercalar em uma nova lista exige <b>Θ(n)</b> de espaço extra.</p>
      <p>O merge sort também é a ordenação natural para listas encadeadas e para dados grandes demais para a memória (<b>ordenação externa</b>): ele só lê cada trecho do início ao fim. O sort do Python (Timsort) e o sort do Java para objetos são merge sorts que aproveitam trechos já em ordem.</p>`,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "Intercalando duas metades ordenadas",
  },
  {
    kicker: '5.3', title: "Quicksort", sub: "particionar, depois recursão",
    body: `
      <p class="lede">O <b>quicksort</b> particiona em torno de um pivô, o que coloca o pivô em seu lugar final, e depois ordena os dois lados recursivamente. Não é preciso intercalar: quando os dois lados estão ordenados, o todo também está.</p>
      ${pre(M.QUICK)}
      <p>A figura ordena ${list(M.QS)}: cada partição (uma por vez, com seu intervalo indicado) fixa um pivô em azul, e intervalos de um elemento já estão prontos. A ordenação inteira leva ${M.QS_RUN.cmp} comparações.</p>
      <p>Quando os pivôs dividem aproximadamente ao meio, a recursão tem log₂ n níveis de profundidade, com cerca de n comparações por nível: <b>Θ(n log n)</b>. Em entrada aleatória, esse é o caso esperado: cerca de 2n ln n ≈ 1.39 n log₂ n comparações.</p>
      <p>O quicksort ordena no próprio lugar (só a pilha de recursão, O(log n) quando as divisões são balanceadas), e seu laço interno é uma varredura enxuta, então na prática costuma ser a ordenação por comparação mais rápida. Ele <b>não é estável</b>: as trocas levam elementos para além de iguais. O sort do Java para tipos primitivos é um quicksort (com dois pivôs).</p>`,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "Quicksort, partição por partição",
  },
  {
    kicker: '5.4', title: "O pior caso do quicksort", sub: "pivôs ruins e aleatórios",
    body: `
      <p class="lede">O quicksort só é tão bom quanto seus pivôs. Se o pivô é sempre o maior (ou o menor) elemento, um lado recebe n − 1 elementos e o outro nenhum.</p>
      <p>Tomar o último elemento como pivô faz exatamente isso em uma <b>entrada já ordenada</b>. Em ${list(M.SORTED)}, cada partição remove apenas o seu pivô: ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp} comparações, n(n − 1)/2, contra ${M.TYPICAL.cmp} para os ${list(M.QS)} embaralhados. A recursão desce n − 1 níveis.</p>
      <p>Com n = ${M.BIG_N.toLocaleString('en-US')}: a entrada ordenada custa ${M.BIG_SORTED.cmp.toLocaleString('en-US')} comparações e uma recursão de ${M.BIG_SORTED.depth} níveis (o bastante para atingir o limite padrão de recursão do Python, de 1,000), enquanto uma entrada embaralhada custa ${M.BIG_SHUF.cmp.toLocaleString('en-US')}.</p>
      <p>As correções escolhem o pivô de modo que nenhuma entrada fixa seja ruim: um <b>pivô aleatório</b> (Θ(n log n) esperado em <b>toda</b> entrada; é preciso azar, não dados ruins, para o pior caso) ou a <b>mediana de três</b> (primeiro, do meio, último). Fazer a recursão primeiro no lado menor mantém a pilha em O(log n). O <b>introsort</b> (a implementação usual do std::sort do C++) muda para o heapsort se a recursão ficar funda demais, garantindo O(n log n).</p>`,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "Quicksort em entrada ordenada",
  },
  {
    kicker: '5.5', title: "Heapsort", sub: "um heap, esvaziado pelo topo",
    body: `
      <p class="lede">O <b>heapsort</b> transforma o vetor em um <b>max-heap</b> (4.6) no próprio lugar, depois troca repetidamente o máximo da raiz para o fim do vetor, encolhe o heap em um e faz a nova raiz descer.</p>
      ${pre(M.HEAPSORT)}
      <p>A figura ordena ${list(M.HS)}. Construir o heap é O(n) (4.7). Cada uma das n − 1 extrações desce no máximo log₂ n níveis, então o heapsort é <b>Θ(n log n) no pior caso</b>, ordena <b>no próprio lugar</b> com O(1) de memória extra e não precisa de recursão. Aqui ele faz ${M.HS_RUN.cmp} comparações.</p>
      <p>Ele tem as garantias do merge sort sem a memória extra, e é usado onde essas garantias importam (o plano de reserva do introsort, sistemas embarcados). Na prática é mais lento que o quicksort, porque a descida salta entre partes distantes do vetor, o que os caches tratam mal. Não é estável.</p>`,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "Heapsort: construir, depois extrair",
  },
  {
    kicker: '5.6', title: "O limite inferior", sub: "por que as ordenações por comparação precisam de n log n",
    body: `
      <p class="lede">Alguma ordenação que apenas compara elementos pode superar n log n? Não. Toda ordenação por comparação, em entradas de tamanho n, pode ser desenhada como uma <b>árvore de decisão</b>: cada nó interno é uma comparação, cada ramo uma resposta, cada folha uma ordenação.</p>
      <p>A figura é uma árvore de decisão para três elementos a, b, c. Para a = ${M.DT_IN.a}, b = ${M.DT_IN.b}, c = ${M.DT_IN.c}, as respostas levam à folha c &lt; a &lt; b após ${M.DT.out.length} comparações. Executar a ordenação sobre uma entrada é seguir um caminho da raiz a uma folha, então o número de comparações no pior caso é a altura da árvore.</p>
      <p>Uma ordenação correta deve poder produzir cada uma das n! ordenações, então sua árvore tem pelo menos n! folhas. Uma árvore binária de altura h tem no máximo 2<sup>h</sup> folhas, então</p>
      <p class="eq">2<sup>h</sup> ≥ n!   logo   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>já que a metade maior dos fatores de n! é de pelo menos n/2 cada um, n! ≥ (n/2)<sup>n/2</sup>.</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉: comparações necessárias</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>Portanto, o merge sort e o heapsort são <b>assintoticamente ótimos</b> entre as ordenações por comparação. O limite não diz nada sobre ordenações que olham dentro das chaves.</p>`,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "Uma árvore de decisão para três elementos",
  },
  {
    kicker: '5.7', title: "Ordenando sem comparar", sub: "counting sort e radix sort",
    body: `
      <p class="lede">Se as chaves são inteiros pequenos, uma ordenação pode usá-los como índices em vez de compará-los, e superar n log n.</p>
      ${pre(M.COUNTING)}
      <p>O <b>counting sort</b> conta quantas vezes cada valor 0 … k − 1 ocorre e depois os escreve em ordem: <b>Θ(n + k)</b>. É linear quando k é O(n) e inútil quando k é enorme (inteiros de 32 bits precisariam de 2³² contadores). Uma versão que coloca registros inteiros por totais acumulados é estável.</p>
      ${pre(M.RADIX_CODE)}
      <p>O <b>radix sort</b> ordena um dígito por vez, <b>do menos significativo ao mais significativo</b>, com uma ordenação estável para cada dígito. A figura ordena ${list(M.RADIX)}: pelas unidades vira ${list(M.RADIX_RUN[0].a)}, pelas dezenas ${list(M.RADIX_RUN[1].a)}, pelas centenas ${list(M.RADIX_RUN[2].a)}. Cada passada mantém a ordem da anterior entre dígitos iguais, e é por isso que as passadas somam uma ordenação completa.</p>
      <p>Com d dígitos na base b, o radix sort custa <b>Θ(d(n + b))</b>: linear em n para chaves de comprimento fixo. Ele ordena inteiros, strings de comprimento fixo e datas; não consegue ordenar por uma comparação arbitrária.</p>`,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "Radix sort, dígito por dígito",
  },
  {
    kicker: '5.8', title: "Escolhendo uma ordenação", sub: "cada algoritmo sobre a mesma entrada",
    body: `
      <p class="lede">A figura ordena os mesmos ${M.RACE_N} valores embaralhados com cada algoritmo deste capítulo, contando comparações: insertion sort ${R.ins.cmp}, merge sort ${R.mrg.cmp}, quicksort ${R.qck.cmp}, heapsort ${R.hp.cmp}. Quicksort sobre os mesmos valores já ordenados: ${R.qsw.cmp}. Como referência, n log₂ n = ${M.RACE_NLOGN} e o limite inferior ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}.</p>
      <table class="data"><tr><th>ordenação</th><th>melhor</th><th>médio</th><th>pior</th><th>memória extra</th><th>estável</th></tr>
        <tr><td>insertion</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>sim</td></tr>
        <tr><td>merge</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>sim</td></tr>
        <tr><td>quick</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) de pilha</td><td>não</td></tr>
        <tr><td>heap</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>não</td></tr>
        <tr><td>counting / radix</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>sim</td></tr></table>
      <p>As comparações não são o custo todo (as movimentações do quicksort são baratas e amigáveis ao cache), mas a forma está certa: as ordenações quadráticas perdem feio conforme n cresce. Na prática, use a ordenação embutida da linguagem; saiba que garantias ela dá (o sorted do Python é estável e O(n log n)) e recorra a uma ordenação de tempo linear só quando as chaves forem inteiros pequenos.</p>`,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "Comparações, todas as ordenações, uma entrada",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "Partição de Lomuto: i (azul) marca o fim da parte menor, j (vermelho) varre. Os elementos menores são trocados para i.", facts: nowFacts('cover') },
  isArr: { text: "Insertion sort: a chave (vermelho) sai, os elementos ordenados maiores se deslocam para a direita e ela cai no buraco.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "Duas metades ordenadas. i e j apontam para seus primeiros elementos; só esses dois são comparados.", facts: nowFacts('merge') },
  mgOut: { text: "A saída intercalada, construída da esquerda para a direita.", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "Quicksort: cada partição fixa seu pivô (azul) e divide o intervalo em dois.", facts: nowFacts('quick') },
  wsArr: { text: "Entrada ordenada com o último elemento como pivô: cada partição descasca um elemento.", facts: () => [["comparações, ordenada", M.WORST.cmp], ["comparações, embaralhada", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "A parte do vetor que é heap, desenhada como árvore. Sua raiz é sempre o maior elemento restante.", facts: nowFacts('heapsort') },
  hsArr: { text: "O próprio vetor. A parte ordenada (azul) cresce a partir da ponta direita.", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "Cada oval é uma comparação; cada folha uma ordenação. Uma execução da ordenação é um caminho; 3! = 6 folhas forçam altura ≥ 3.", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "A lista, coletada dos baldes em ordem após cada passada.", facts: nowFacts('radix') },
  rxBk: { text: "Dez baldes, um por valor de dígito. Os elementos entram em ordem, então cada passada é estável.", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `Comparações que cada algoritmo fez ordenando os mesmos ${M.RACE_N} valores embaralhados.`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
