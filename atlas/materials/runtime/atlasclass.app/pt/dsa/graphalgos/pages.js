// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const G1 = M.G1, D = M.DJ.dist, path = M.pathTo(M.DJ.prev, 'F');
const deg = v => M.ADJ1[v].length, degSum = G1.names.reduce((s, v) => s + deg(v), 0);
const w = (G, u, v) => G.E.find(([a, b]) => (a === u && b === v) || (!G.directed && a === v && b === u))[2];
const sptW = G1.names.filter(v => M.DJ.prev[v]).reduce((s, v) => s + w(G1, M.DJ.prev[v], v), 0);
const times = v => `${M.DF.start[v]}/${M.DF.finish[v]}`;
const skipped = M.MST.log.filter(l => !l.take);
const firstSkip = skipped[0];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Algoritmos em grafos", sub: "vértices, arestas e os caminhos entre eles",
    body: `
      <p class="lede">Um <b>grafo</b> é um conjunto de <b>vértices</b> ligados por <b>arestas</b>. Cidades e estradas, páginas da web e links, pessoas e amizades, tarefas e a ordem em que devem rodar: tudo o que é feito de coisas e das conexões entre elas é um grafo, e os mesmos poucos algoritmos respondem a perguntas sobre todos eles.</p>
      <p>A figura é um grafo <b>ponderado</b>: cada aresta tem um comprimento. O <b>algoritmo de Dijkstra</b> encontra a rota mais curta de ${M.SRC} até cada vértice. A aresta direta ${M.SRC}–B custa ${w(G1, 'A', 'B')}, mas ${M.SRC}–C–B custa ${w(G1, 'A', 'C')} + ${w(G1, 'B', 'C')} = ${D.B}; a rota mais curta até F é ${path.join(' → ')}, de comprimento ${D.F}.</p>
      <p>Escrevemos <b>V</b> para o número de vértices e <b>E</b> para o número de arestas (aqui V = ${G1.names.length}, E = ${G1.E.length}). Os algoritmos em grafos são medidos em ambos: os melhores rodam em Θ(V + E), o tempo necessário apenas para ler o grafo.</p>
      <p>Este capítulo armazena grafos (6.1), os explora em largura e em profundidade (6.2–6.3), ordena tarefas (6.4), encontra caminhos mínimos com e sem pesos negativos (6.5–6.6) e conecta tudo da forma mais barata possível (6.7).</p>`,
    cam: cam([ST.cover - 0.4, -0.2, 0], 25), lit: 'cvGraph', look: { p: 0 }, scene: 'cover',
    fig: "Caminhos mínimos em um grafo ponderado",
  },
  {
    kicker: '6.1', title: "Armazenando um grafo", sub: "listas de adjacência e matriz de adjacência",
    body: `
      <p class="lede">Uma <b>lista de adjacência</b> guarda, para cada vértice, a lista de seus vizinhos. Uma <b>matriz de adjacência</b> é uma tabela V × V cuja célula (u, v) guarda o peso da aresta, ou nada se não há aresta.</p>
      ${pre(["adj = {", ...G1.names.map(u => `    "${u}": [${M.ADJ1[u].map(([v, x]) => `("${v}", ${x})`).join(', ')}],`), '}'])}
      <p>A figura acende um vértice por vez: sua lista, sua linha da matriz e suas arestas. O número de vizinhos é o <b>grau</b> do vértice. Cada aresta não direcionada aparece em duas listas, então os graus somam 2E: aqui ${G1.names.map(deg).join(' + ')} = ${degSum} = 2 × ${G1.E.length}. Pelo mesmo motivo, a matriz de um grafo não direcionado é simétrica.</p>
      <table class="data"><tr><th></th><th>lista de adjacência</th><th>matriz de adjacência</th></tr>
        <tr><td>memória</td><td>Θ(V + E)</td><td>Θ(V²)</td></tr>
        <tr><td>existe uma aresta u–v?</td><td>O(grau de u)</td><td>O(1)</td></tr>
        <tr><td>visitar os vizinhos de u</td><td>O(grau de u)</td><td>Θ(V)</td></tr></table>
      <p>A maioria dos grafos reais é <b>esparsa</b>: E fica muito abaixo de V². Um mapa rodoviário tem poucas estradas por cruzamento; uma rede social com um bilhão de pessoas tem algumas centenas de amigos por pessoa. As listas são o padrão; a matriz só compensa para grafos <b>densos</b>, ou quando importa verificar uma aresta em tempo constante.</p>`,
    cam: cam([ST.repr + 0.2, 0.0, 0], 44), lit: 'rpMat', look: { p: 1 }, scene: 'repr',
    fig: "Um grafo, guardado de duas formas",
  },
  {
    kicker: '6.2', title: "Busca em largura", sub: "explorando em anéis, com uma fila",
    body: `
      <p class="lede">A <b>busca em largura</b> (BFS) visita o início, depois todos os seus vizinhos, depois todos os vizinhos deles, anel por anel. Uma <b>fila</b> (2.6) mantém a ordem: os vértices são visitados na ordem em que foram descobertos.</p>
      ${pre(M.BFS)}
      <p>A figura a executa a partir do 0. Cada vértice é <b>descoberto</b> (azul, adicionado à fila) uma vez, na primeira vez que uma aresta chega a ele, e sua distância é uma a mais que a do vértice de onde veio. As arestas azuis formam a <b>árvore da BFS</b>.</p>
      <p>Como a fila entrega os vértices em ordem de distância, a BFS encontra <b>caminhos mínimos em um grafo não ponderado</b>: o menor número de arestas a partir do início. O vértice 7 está a ${M.BF.dist[7]} arestas, e seguir a árvore de volta a partir do 7 dá um desses caminhos.</p>
      <p>Cada vértice entra na fila no máximo uma vez e cada lista de adjacência é percorrida uma vez, então a BFS roda em <b>Θ(V + E)</b>. Ela encontra o menor número de saltos em uma rede, os graus de separação entre duas pessoas e o menor número de movimentos para resolver um quebra-cabeça cujas posições são vértices.</p>`,
    cam: cam([ST.bfs, -4.4, 0], 34), lit: 'bfGraph', look: { p: 2 }, scene: 'bfs',
    fig: "Busca em largura a partir do 0",
  },
  {
    kicker: '6.3', title: "Busca em profundidade", sub: "ir fundo, depois voltar",
    body: `
      <p class="lede">A <b>busca em profundidade</b> (DFS) segue as arestas o mais longe que pode, depois volta ao último vértice com uma aresta inexplorada. A recursão guarda o caminho, como a pilha de chamadas em 1.5.</p>
      ${pre(M.DFS)}
      <p>A figura é um grafo <b>direcionado</b>: cada aresta tem uma seta. Um relógio avança uma vez quando a DFS <b>descobre</b> um vértice (vermelho) e uma vez quando o <b>termina</b> (azul), com todas as suas arestas exploradas. Cada rótulo é descoberta/término: u ${times('u')}, v ${times('v')}, y ${times('y')}, x ${times('x')}. Nada mais é alcançável a partir de u, então a DFS recomeça em w (${times('w')}).</p>
      <p>Os intervalos se aninham como parênteses: um vértice descoberto enquanto outro está aberto termina antes dele. Uma aresta para um vértice ainda aberto (descoberto, não terminado) é uma <b>aresta de retorno</b>: ela leva a um ancestral no caminho atual, então fecha um <b>ciclo</b>. Aqui x → v fecha v → y → x → v. Um grafo direcionado tem um ciclo exatamente quando a DFS encontra uma aresta de retorno.</p>
      <p>A DFS também roda em <b>Θ(V + E)</b>. Ela encontra ciclos, as partes em que um grafo se divide (suas <b>componentes conexas</b>), resolve labirintos e é a base da ordenação topológica.</p>`,
    cam: cam([ST.dfs, -2.9, 0], 31), lit: 'dfGraph', look: { p: 3 }, scene: 'dfs',
    fig: "Busca em profundidade com tempos de descoberta e de término",
  },
  {
    kicker: '6.4', title: "Ordenação topológica", sub: "uma ordem que respeita toda seta",
    body: `
      <p class="lede">Um <b>grafo acíclico direcionado</b> (DAG) tem setas, mas nenhum ciclo. Uma <b>ordem topológica</b> lista seus vértices de modo que toda seta aponte para a frente: cada disciplina depois de seus pré-requisitos, cada etapa de compilação depois dos arquivos de que precisa.</p>
      ${pre(M.KAHN)}
      <p>O <b>algoritmo de Kahn</b> conta o <b>grau de entrada</b> de cada vértice, ou seja, suas setas de chegada (pré-requisitos ainda não cursados). Qualquer vértice com 0 pode vir em seguida; retirá-lo remove suas setas, o que pode levar outros a 0. A figura pega as disciplinas prontas em ordem alfabética: ${M.TOPO.order.join(', ')}.</p>
      <p>Outras ordens são igualmente válidas (DM poderia vir primeiro); um DAG costuma ter muitas. Se existe um ciclo, seus vértices nunca chegam ao grau de entrada 0, e a ordem sai mais curta que o grafo: é assim que ferramentas de compilação e planilhas relatam uma dependência circular.</p>
      <p>Cada vértice e cada aresta é tratado uma vez: <b>Θ(V + E)</b>. A DFS dá outro caminho: liste os vértices em ordem decrescente de tempo de término (6.3), já que em um DAG toda aresta u → v tem v terminando antes de u.</p>`,
    cam: cam([ST.topo + 0.4, -1.6, 0], 33), lit: 'tpOut', look: { p: 4 }, scene: 'topo',
    fig: "O algoritmo de Kahn em um plano de curso",
  },
  {
    kicker: '6.5', title: "Algoritmo de Dijkstra", sub: "caminhos mínimos com pesos",
    body: `
      <p class="lede">Com pesos, o menor número de arestas não é o caminho mais curto. O <b>algoritmo de Dijkstra</b> mantém uma melhor distância conhecida para cada vértice (∞ no início) e repetidamente <b>fecha</b> o vértice não fechado mais próximo, depois <b>relaxa</b> suas arestas: se passar por ele é mais curto, a distância do vizinho cai.</p>
      ${pre(M.DIJKSTRA)}
      <p>A figura fecha ${M.DJ.order.map(v => `${v} (${D[v]})`).join(', ')}. D recebe primeiro 10 por C, depois 8 por B; F recebe primeiro 14 por D, depois 12 por E: a rota mais curta até F é ${path.join(' → ')}, ${D.F}, usando a aresta longa C–E (${w(G1, 'C', 'E')}).</p>
      <p>Por que o vértice não fechado mais próximo é definitivo? Qualquer outra rota até ele teria de sair do conjunto fechado por um vértice tão distante quanto ele ou mais, e, sem <b>pesos negativos</b>, o resto dessa rota não pode encurtá-la.</p>
      <p>Com um heap binário (4.6) como fila de prioridade, cada vértice sai uma vez e cada aresta empilha no máximo uma vez: <b>O((V + E) log V)</b>. O roteamento em mapas, o roteamento de redes (OSPF) e a busca de caminhos em jogos (A*, que acrescenta uma estimativa de distância) são construídos sobre ele.</p>`,
    cam: cam([ST.dijkstra, -5.4, 0], 40), lit: 'djTab', look: { p: 5 }, scene: 'dijkstra',
    fig: "O algoritmo de Dijkstra com sua tabela de distâncias",
  },
  {
    kicker: '6.6', title: "Pesos negativos", sub: "onde o Dijkstra falha, e o Bellman–Ford",
    body: `
      <p class="lede">Um peso negativo é um ganho, não um custo: um reembolso em um trecho de viagem, energia recuperada ao descer uma ladeira. Ele quebra a prova do Dijkstra.</p>
      <p>Na figura, o Dijkstra a partir de S fecha A em ${M.DJ5.A} (a aresta S → A) antes de fechar B em ${M.DJ5.B}. A aresta B → A custa −3, então S → B → A é ${M.BF5.dist.A}, mas A já estava definitivo: o Dijkstra informa T = ${M.DJ5.T}, enquanto o caminho mais curto S → B → A → T é ${M.BF5.dist.T}.</p>
      ${pre(M.BELLMAN)}
      <p>O <b>Bellman–Ford</b> não fecha nada cedo. Ele relaxa <b>todas</b> as arestas, V − 1 vezes. Um caminho mínimo usa no máximo V − 1 arestas e, após a rodada k, todo caminho de k arestas já foi contabilizado, então as distâncias passam a ser exatas. Aqui a segunda rodada já dá T = ${M.BF5.dist.T}. Custo: <b>O(VE)</b>, mais lento que o Dijkstra.</p>
      <p>Se o peso total de um ciclo é negativo, percorrê-lo de novo sempre ajuda, e não existe caminho mínimo. Uma passada final o detecta: se alguma aresta ainda pode ser relaxada, há um <b>ciclo negativo</b>. No câmbio de moedas, com cada taxa de câmbio r guardada como o peso −log r, um ciclo negativo é uma sequência de trocas que termina com mais dinheiro do que começou.</p>`,
    cam: cam([ST.bellman, -3.0, 0], 31), lit: 'bmGraph', look: { p: 6 }, scene: 'bellman',
    fig: "Bellman–Ford, aresta por aresta",
  },
  {
    kicker: '6.7', title: "Árvores geradoras mínimas", sub: "conectar tudo da forma mais barata possível",
    body: `
      <p class="lede">Uma <b>árvore geradora</b> conecta todos os V vértices com V − 1 arestas e nenhum ciclo. Uma <b>árvore geradora mínima</b> (AGM) tem o menor peso total: a rede mais barata de cabos, tubulações ou estradas que alcança todo mundo.</p>
      ${pre(M.KRUSKAL)}
      <p>O <b>algoritmo de Kruskal</b> pega as arestas da mais leve à mais pesada e mantém cada uma, a menos que feche um ciclo. A figura pega ${M.MST.tree.map(([u, v, x]) => `${u}–${v} (${x})`).join(', ')} e pula ${firstSkip.u}–${firstSkip.v} (${firstSkip.w}), porque A e B já estão ligados por C. Total: <b>${M.MST.total}</b>.</p>
      <p>Por que o guloso é seguro aqui? Divida os vértices em dois grupos quaisquer: a aresta mais leve que cruza entre eles pertence a alguma AGM (a <b>propriedade do corte</b>), e cada aresta que Kruskal pega é a mais leve que une seus dois pedaços.</p>
      <p>Uma estrutura <b>union–find</b> registra em que pedaço cada vértice está; com união por posto e compressão de caminho, suas operações são quase O(1), então a ordenação das arestas domina: <b>O(E log E)</b>. O algoritmo de Prim, em vez disso, faz crescer uma árvore a partir de um vértice, no estilo de Dijkstra.</p>
      <p>A AGM não é a árvore de caminhos mínimos. A árvore de Dijkstra a partir de ${M.SRC} (6.5) usa C–E (${w(G1, 'C', 'E')}) e pesa ${sptW}; a AGM pesa ${M.MST.total}, mas seu caminho de ${M.SRC} até F é mais longo. Uma minimiza a rede inteira, a outra cada viagem a partir de um lugar.</p>`,
    cam: cam([ST.mst, -3.0, 0], 32), lit: 'msGraph', look: { p: 7 }, scene: 'mst',
    fig: "A árvore geradora mínima de Kruskal",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvGraph: { text: `Seis vértices, nove arestas ponderadas. Os vértices fechados são azuis; a aresta vermelha está sendo relaxada.`, facts: nowFacts('cover') },
  rpGraph: { text: "O grafo. As arestas do vértice aceso são sua lista de adjacência.", facts: nowFacts('repr') },
  rpMat: { text: "A matriz de adjacência: a linha u, coluna v guarda o peso de u–v; células vazias significam que não há aresta. Ela é simétrica.", facts: () => [['cells', G1.names.length ** 2], ['filled', 2 * G1.E.length], ["soma dos graus", degSum]] },
  bfGraph: { text: "BFS a partir do 0: cada número é a distância do vértice em arestas; as arestas azuis formam a árvore da BFS.", facts: nowFacts('bfs') },
  bfQueue: { text: "A fila: os vértices descobertos esperam aqui e saem pela frente.", facts: () => [["ordem de visita", M.BF.order.join(', ')]] },
  dfGraph: { text: "Tempos da DFS, descoberta/término. Vermelho: aberto; azul: terminado; escuro: uma aresta de retorno (um ciclo).", facts: () => M.G3.names.map(v => [v, times(v)]) },
  tpGraph: { text: "Disciplinas e pré-requisitos. O número cinza é o grau de entrada de cada disciplina: pré-requisitos ainda não cursados.", facts: nowFacts('topo') },
  tpOut: { text: "A ordem que o algoritmo de Kahn produz.", facts: () => M.TOPO.order.map((v, k) => [k + 1, M.COURSE[v]]) },
  djGraph: { text: "Os vértices fechados e a árvore de caminhos mínimos são azuis; a aresta sendo relaxada é vermelha.", facts: nowFacts('dijkstra') },
  djTab: { text: "A tabela de distâncias: a melhor distância de A encontrada até agora, definitiva quando fica azul.", facts: () => G1.names.map(v => [v, D[v]]) },
  bmGraph: { text: "O Bellman–Ford relaxa todas as arestas em cada rodada. Vermelho: uma aresta que acabou de melhorar uma distância.", facts: nowFacts('bellman') },
  msGraph: { text: "A árvore de Kruskal em azul; as arestas escuras teriam fechado um ciclo.", facts: nowFacts('mst') },
};
