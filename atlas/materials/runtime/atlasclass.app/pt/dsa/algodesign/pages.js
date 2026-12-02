// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Projeto de algoritmos", sub: "divisão e conquista, algoritmos gulosos, programação dinâmica",
    body: `
      <p class="lede">Os capítulos anteriores apresentaram os algoritmos um problema por vez. A maioria deles vem de um punhado de <b>estratégias de projeto</b>, e conhecer essas estratégias é o que permite inventar um algoritmo para um problema que ninguém resolveu por você.</p>
      <p>A <b>divisão e conquista</b> divide um problema em cópias menores de si mesmo (merge sort, busca binária). Um algoritmo <b>guloso</b> faz a escolha que parece melhor agora e nunca volta atrás (Dijkstra, Kruskal). A <b>programação dinâmica</b> resolve cada subproblema menor uma única vez, guarda as respostas em uma tabela e constrói a resposta grande a partir delas.</p>
      <p>A figura preenche uma tabela de programação dinâmica linha a linha: o comprimento da maior sequência de letras que aparece, na mesma ordem, em ${M.LX} e em ${M.LY}. A resposta, ${M.LC.str}, é lida de volta da tabela.</p>
      <p>Este capítulo percorre a divisão e conquista (7.1), os algoritmos gulosos e onde eles falham (7.2–7.3), a programação dinâmica (7.4–7.6) e termina com os problemas que nenhuma estratégia conhecida resolve rapidamente (7.7).</p>`,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "Uma tabela de programação dinâmica",
  },
  {
    kicker: '7.1', title: "Divisão e conquista", sub: "dividir, resolver as partes, combinar",
    body: `
      <p class="lede">A <b>divisão e conquista</b> tem três passos: <b>dividir</b> o problema em instâncias menores, <b>conquistar</b> cada uma recursivamente e <b>combinar</b> as respostas. O merge sort (5.2) e a busca binária (1.1) são os casos clássicos.</p>
      <p>Calcular x<sup>n</sup> multiplicando n cópias leva n − 1 multiplicações. Mas x<sup>n</sup> = (x<sup>n/2</sup>)² quando n é par, e x · (x<sup>(n−1)/2</sup>)² quando é ímpar, então basta uma resposta de metade do tamanho, elevada ao quadrado:</p>
      ${pre(M.POWER)}
      <p>A figura calcula ${M.PX}<sup>${M.PN}</sup>: as chamadas descem ${M.PW.calls.map(c => c.n).join(', ')} níveis, depois as respostas voltam, elevadas ao quadrado a cada vez. ${M.PW.mults} multiplicações em vez de ${M.PN - 1}; para n = ${n0(BIG)}, ${PB.mults} em vez de ${n0(BIG - 1)}.</p>
      <p>O custo é T(n) = T(n/2) + O(1), que o teorema mestre (1.6) resolve como <b>Θ(log n)</b>. É assim que a criptografia (RSA) eleva números de centenas de dígitos a potências enormes. A mesma ideia multiplica mais rápido que a aritmética escolar: o algoritmo de <b>Karatsuba</b> multiplica dois números de n dígitos com três produtos de metade do tamanho em vez de quatro, Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>), e o de <b>Strassen</b> multiplica matrizes em Θ(n<sup>2.807</sup>).</p>`,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "Exponenciação por quadrados",
  },
  {
    kicker: '7.2', title: "Algoritmos gulosos", sub: "a melhor escolha agora, nunca desfeita",
    body: `
      <p class="lede">Um algoritmo <b>guloso</b> constrói a resposta uma escolha por vez, sempre pegando o que parece melhor agora. É rápido e simples, e para alguns problemas é comprovadamente ótimo.</p>
      <p><b>Escalonamento de intervalos:</b> uma sala e ${M.IVS.length} pedidos de reunião, cada um com horário de início e de término. Reserve o maior número possível. A regra que funciona: <b>pegue a reunião que termina primeiro</b>, descarte tudo o que se sobrepõe a ela e repita.</p>
      ${pre(M.GREEDY)}
      <p>A figura reserva ${M.SCH.chosen.map(iv).join(', ')}: ${M.SCH.chosen.length} reuniões, o máximo possível. Por quê? Pegue qualquer escalonamento ótimo. Sua primeira reunião termina no mesmo horário ou depois da escolhida pelo guloso, então trocá-la pela escolha gulosa mantém o escalonamento válido e do mesmo tamanho; repita para cada reunião (um <b>argumento de troca</b>).</p>
      <p>Outras regras que parecem tão boas estão erradas. <b>O mais curto primeiro</b> falha em 0–5, 4–6, 5–10: ele pega 4–6, que bloqueia os outros dois, enquanto 0–5 e 5–10 caberiam. <b>O que começa primeiro</b> falha quando uma reunião longa começa antes. A ordenação domina o custo: <b>O(n log n)</b>. Dijkstra (6.5), Kruskal (6.7) e a codificação de Huffman também são gulosos.</p>`,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "Escalonamento de intervalos, o que termina primeiro",
  },
  {
    kicker: '7.3', title: "Quando o guloso falha", sub: "o problema do troco e uma tabela que não falha",
    body: `
      <p class="lede">Forme ${M.AMT} centavos com o menor número possível de moedas, usando moedas de ${M.COINS.join(', ')}. O guloso pega a maior moeda que cabe: ${M.GC.join(' + ')}, ${M.GC.length} moedas. Mas ${M.MC.used.join(' + ')} usa ${M.MC.used.length}. A primeira escolha estava errada, e o guloso nunca volta atrás.</p>
      <p>(Com as moedas dos EUA, 1, 5, 10 e 25, o guloso por acaso é ótimo; com estas, não é.)</p>
      <p>A solução é considerar toda primeira moeda possível. Se uma moeda c está na melhor resposta para a, o resto é uma melhor resposta para a − c, então</p>
      <p class="eq">best[a] = 1 + mínimo, sobre as moedas c ≤ a, de best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>A figura preenche best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}, cada uma a partir de células já preenchidas (azul), e depois volta de ${M.AMT} para ler as moedas. Custo: <b>O(valor × número de moedas)</b>.</p>
      <p>Isso é <b>programação dinâmica</b>. Ela se aplica quando um problema tem <b>subestrutura ótima</b> (uma melhor resposta é construída a partir de melhores respostas de subproblemas) e <b>subproblemas sobrepostos</b> (os mesmos subproblemas aparecem várias vezes, então guardá-los compensa).</p>`,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "Troco: primeiro o guloso, depois uma tabela",
  },
  {
    kicker: '7.4', title: "Subproblemas sobrepostos", sub: "lembrar as respostas em vez de recalculá-las",
    body: `
      <p class="lede">Os números de Fibonacci 0, 1, 1, 2, 3, 5, 8, … somam cada um os dois anteriores. A definição se transforma direto em uma função recursiva:</p>
      ${pre(M.FIB)}
      <p>Ela é correta, mas inviável. A figura desenha todas as chamadas que fib(${M.FN}) faz: ${M.FT.nodes.length} chamadas, e as escuras refazem um trabalho já feito. O número de chamadas é 2F(n + 1) − 1, crescendo como 1.618<sup>n</sup>: fib(40) = ${n0(M.fibVal(40))} exige ${n0(M.naiveCalls(40))} chamadas.</p>
      ${pre(M.FIB_MEMO)}
      <p>A <b>memoização</b> guarda cada resposta na primeira vez em que é calculada. Agora fib(${M.FN}) faz ${M.FT.memo.size} chamadas (${M.FT.hits.size} respondidas direto do cache) e fib(40) faz ${M.memoCalls(40)}: <b>Θ(n)</b>, em vez de exponencial.</p>
      <p>A memoização funciona de forma <b>top-down</b> (de cima para baixo): recursão como antes, mas consultando primeiro. A <b>tabulação</b> funciona de forma <b>bottom-up</b> (de baixo para cima): preenche uma tabela a partir do menor caso (7.3, 7.5), sem recursão. Ambas calculam cada subproblema uma só vez; isso é programação dinâmica.</p>`,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "Todas as chamadas de fib(5), depois com cache",
  },
  {
    kicker: '7.5', title: "Uma tabela de subproblemas", sub: "a subsequência comum mais longa",
    body: `
      <p class="lede">Uma <b>subsequência</b> mantém algumas letras de uma string na mesma ordem, não necessariamente lado a lado. A <b>subsequência comum mais longa</b> (LCS) de duas strings mede o quanto elas se parecem: é o núcleo das ferramentas de diff e do alinhamento de sequências de DNA.</p>
      <p>Seja L[i][j] o comprimento da LCS das i primeiras letras de x e das j primeiras de y. Se as últimas letras são iguais, elas estendem a LCS do que vem antes; se não, uma delas não é usada:</p>
      ${pre(M.LCS)}
      <p>A figura preenche a tabela ${M.LX.length} × ${M.LY.length} para ${M.LX} e ${M.LY}, uma célula por vez. Cada célula lê as células de que depende (azul), que estão sempre acima ou à sua esquerda, então preencher linha a linha funciona. L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}.</p>
      <p>Voltar a partir do canto (na diagonal quando há correspondência, senão para o vizinho maior) soletra uma LCS: <b>${M.LC.str}</b>. Testar todas as subsequências significaria 2<sup>${M.LX.length}</sup> só para x; a tabela é <b>Θ(mn)</b> em tempo e espaço.</p>`,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "Preenchendo a tabela da LCS",
  },
  {
    kicker: '7.6', title: "O problema da mochila", sub: "levar ou deixar",
    body: `
      <p class="lede">Uma mochila comporta ${M.CAP} kg. Cada item tem um peso e um valor, e cada um pode ser levado inteiro ou deixado (a <b>mochila 0/1</b>). Quais itens dão o maior valor?</p>
      <p>O guloso por valor por kg leva ${M.KG.out.join(' and ')} (${M.KG.w} kg, $${M.KG.v}). O melhor é ${M.KS.take.join(' and ')}: ${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg, <b>$${M.KS.best}</b>.</p>
      <p>A programação dinâmica decide item por item. K[i][c] é o melhor valor com os i primeiros itens na capacidade c: ou se deixa o item i, K[i − 1][c], ou se leva, K[i − 1][c − w] + v.</p>
      ${pre(M.KNAP)}
      <p>A figura preenche a tabela ${M.ITEMS.length + 1} × ${M.CAP + 1} e depois volta: onde uma célula difere da de cima, o item dela foi levado. O custo é <b>Θ(n · W)</b> para n itens e capacidade W, contra 2<sup>n</sup> subconjuntos a testar por força bruta.</p>
      <p>Θ(nW) parece polinomial, mas W é um número, escrito com apenas cerca de log₂ W dígitos: uma capacidade de um bilhão torna a tabela um bilhão de colunas mais larga. Esse tipo de algoritmo é chamado <b>pseudopolinomial</b>, e não se conhece nenhum algoritmo verdadeiramente polinomial para a mochila.</p>`,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "A tabela da mochila 0/1",
  },
  {
    kicker: '7.7', title: "P e NP", sub: "fácil de verificar, difícil de resolver?",
    body: `
      <p class="lede">Todo algoritmo deste livro roda em <b>tempo polinomial</b>, O(n<sup>k</sup>) para algum k fixo. Os problemas que têm um algoritmo assim formam a classe <b>P</b>. Alguns problemas resistiram a todas as tentativas.</p>
      <p><b>3-coloração:</b> colorir os vértices de um grafo com três cores de modo que nenhuma aresta ligue duas da mesma cor. Ninguém conhece um jeito rápido de encontrar uma. Testar todas as colorações significa 3<sup>n</sup>: ${n0(M.tries(M.NV))} para estes ${M.NV} vértices, cerca de ${lead(M.tries(100))} para 100.</p>
      <p>Mas uma coloração proposta é fácil de <b>verificar</b>: olhe cada aresta uma vez. A figura verifica as ${M.CE.length} arestas.</p>
      ${pre(M.VERIFY)}
      <p>Os problemas cujas respostas podem ser verificadas em tempo polinomial formam a classe <b>NP</b>. Todo problema em P está em NP. Os problemas <b>NP-completos</b> são os mais difíceis de NP: um algoritmo rápido para qualquer um deles daria um para todos. Stephen Cook provou o primeiro em 1971 (satisfatibilidade booleana), e Richard Karp mostrou mais 21 em 1972, incluindo a coloração de grafos; as versões de decisão da mochila e do caixeiro-viajante também são NP-completas.</p>
      <p>Saber se <b>P = NP</b>, isto é, se todo problema fácil de verificar também é fácil de resolver, é a maior questão em aberto da ciência da computação, com um Prêmio do Milênio do Instituto Clay de $1,000,000. A maioria acredita que P ≠ NP. Na prática, os problemas NP-completos são atacados com algoritmos exponenciais que são rápidos em entradas típicas, com aproximações ou com heurísticas.</p>`,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "Verificando uma 3-coloração",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `A tabela da LCS para ${M.LX} e ${M.LY}. As células azuis são correspondências; a resposta é a célula do canto inferior direito.`, facts: () => [['length', M.LC.len], ["uma LCS", M.LC.str]] },
  pwCalls: { text: "Cada chamada pede a potência com n dividido pela metade (arredondado para baixo).", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "As respostas na volta: elevadas ao quadrado, vezes x mais uma vez quando n é ímpar.", facts: nowFacts('power') },
  grIv: { text: "Pedidos de reunião em uma linha do tempo, ordenados pelo término. Em azul as reservadas; em escuro as que se sobrepõem a uma reservada. A linha vermelha é quando a sala fica livre de novo.", facts: nowFacts('greedy') },
  coBest: { text: "best[a]: o menor número de moedas que formam a. Cada célula lê as células uma moeda atrás (azul).", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "Troco guloso: sempre a maior moeda que cabe.", facts: () => [['greedy', `${M.GC.join(' + ')}: ${M.GC.length} moedas`], ['best', `${M.MC.used.join(' + ')}: ${M.MC.used.length} moedas`]] },
  fbTree: { text: "Todas as chamadas que fib(5) faz, cada disco rotulado com k para fib(k). Escuro: trabalho já feito em outro lugar da árvore.", facts: () => [['calls', M.FT.nodes.length], ["com cache", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]: o comprimento da LCS das i primeiras letras (descendo) e das j primeiras (na horizontal).", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]: o melhor valor usando os i primeiros itens com capacidade c.", facts: nowFacts('knap') },
  npGraph: { text: "Uma 3-coloração proposta (vermelho, azul, escuro). Verificá-la leva um olhar por aresta.", facts: () => [['vertices', M.NV], ["arestas verificadas", M.CE.length], ["colorações a testar", n0(M.tries(M.NV))], ["válidas", M.colorings(M.CV, M.CE)]] },
};
