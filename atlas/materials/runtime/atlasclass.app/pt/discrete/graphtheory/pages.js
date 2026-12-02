// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every degree, path, tree and distance comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const W = M.WN, nm = k => `${W[M.WE[k][0]]}–${W[M.WE[k][1]]}`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Grafos e árvores", sub: "pontos e linhas, e o que eles modelam",
    body: `
      <p class="lede">Em 1736, a cidade de Königsberg tinha sete pontes ligando duas margens de um rio, uma ilha e uma porção de terra a leste. Seria possível fazer um percurso que atravessasse cada ponte exatamente uma vez?</p>
      <p>Leonhard Euler percebeu que a forma da cidade não importava, apenas quais terras tocavam quais pontes. Ele desenhou cada porção de terra como um ponto e cada ponte como uma linha entre dois pontos: um <b>grafo</b>.</p>
      <p>Depois, ele contou. Um percurso que entra em uma porção de terra tem de sair dela, usando duas pontes a cada passagem, então toda porção de terra, exceto a de partida e a de chegada, precisa de um número <b>par</b> de pontes. Em Königsberg as contagens são ${M.KDEG.join(', ')}: todas as ${M.KODD} são ímpares. Esse percurso não existe.</p>
      <p>Esse argumento deu início à teoria dos grafos. Um grafo ${t("G = (V, E)")} é um conjunto de <b>vértices</b> e um conjunto de <b>arestas</b>, cada uma ligando dois vértices. Grafos modelam mapas de estradas, redes sociais, os links da web, circuitos, moléculas e as dependências entre tarefas.</p>
      <p>Este capítulo trata dos graus (6.1), dos caminhos eulerianos (6.2), das árvores (6.3), das árvores geradoras mínimas (6.4), dos caminhos mínimos (6.5) e da coloração e dos grafos planares (6.6).</p>`,
    cam: cam('open'), lit: 'land', look: {}, scene: 'open',
    fig: "As pontes de Königsberg",
  },
  {
    kicker: '6.1', title: "Graus e o lema do aperto de mão", sub: "toda aresta tem duas pontas",
    body: `
      <p class="lede">O <b>grau</b> de um vértice, ${t('\\deg(v)')}, é o número de arestas que chegam a ele. Dois vértices ligados por uma aresta são <b>adjacentes</b>.</p>
      <p><b>O lema do aperto de mão.</b> Em qualquer grafo,</p>
      <div class="eq">${tex("\\sum_{v \\in V} \\deg(v) = 2|E|")}</div>
      <p>pois cada aresta acrescenta 1 ao grau de cada uma de suas duas pontas. Na figura, as arestas chegam uma de cada vez; o total dos graus é sempre igual ao dobro do número de arestas, terminando em ${M.HSUM} = 2 × ${M.HE.length}.</p>
      <p>Uma consequência: o número de vértices de grau ímpar é sempre <b>par</b> (aqui, ${M.HDEG.filter(d => d % 2).length}). Assim, em uma festa, o número de pessoas que apertaram um número ímpar de mãos é par.</p>
      <p>Um pouco de vocabulário. Um <b>caminho</b> é uma sequência de arestas que liga uma sequência de vértices distintos; um <b>ciclo</b> é um caminho que volta ao ponto de partida. Um grafo é <b>conexo</b> se quaisquer dois vértices estão ligados por um caminho. O <b>grafo completo</b> ${t('K_n')} tem uma aresta entre cada par: ${t('\\binom{n}{2}')} arestas (os apertos de mão do Capítulo 4). Um grafo é <b>bipartido</b> se seus vértices se dividem em dois grupos com toda aresta indo de um grupo ao outro; isso acontece exatamente quando ele não tem ciclo ímpar.</p>
      <p>Um computador guarda um grafo como uma <b>lista de adjacência</b> (os vizinhos de cada vértice) ou como uma <b>matriz de adjacência</b> (uma tabela com 1 onde dois vértices são adjacentes).</p>`,
    cam: cam('degree'), lit: 'hVerts', look: {}, scene: 'degree',
    fig: "Os graus somam o dobro das arestas",
  },
  {
    kicker: '6.2', title: "Caminhos e circuitos eulerianos", sub: "toda aresta exatamente uma vez",
    body: `
      <p class="lede">Um <b>caminho euleriano</b> usa cada aresta de um grafo exatamente uma vez. Um <b>circuito euleriano</b> faz isso e termina onde começou.</p>
      <p><b>Teorema de Euler.</b> Um grafo conexo tem um circuito euleriano se e somente se todo vértice tem grau par. Ele tem um caminho euleriano (mas não um circuito) se e somente se exatamente dois vértices têm grau ímpar, e então o caminho deve começar em um deles e terminar no outro.</p>
      <p>A “casa” da figura é um quadrado com as duas diagonais e um telhado. Seus graus são ${M.EDEG.join(', ')}: exatamente dois ímpares, os cantos de baixo. Portanto ela pode ser desenhada de um só traço, começando em um canto de baixo e terminando no outro. A caneta traça um desses caminhos:</p>
      <p>${M.WALK.map(([v]) => v).join(' → ')}</p>
      <p>A demonstração é construtiva. O <b>algoritmo de Hierholzer</b> (1873) avança até travar, o que só pode acontecer no vértice final, e então costura desvios por quaisquer arestas ainda não usadas. Ele executa em tempo proporcional ao número de arestas.</p>
      <p>Um <b>caminho hamiltoniano</b>, em vez disso, visita cada <i>vértice</i> exatamente uma vez. Parece semelhante, mas não se conhece um teste simples como o de Euler: decidir se um grafo tem um é NP-completo, e achar o ciclo hamiltoniano mais curto é o problema do caixeiro-viajante.</p>`,
    cam: cam('euler', { dy: 0.5 }), lit: 'house', look: {}, scene: 'euler',
    fig: "Um só traço",
  },
  {
    kicker: '6.3', title: "Árvores", sub: "conexo e sem ciclos",
    body: `
      <p class="lede">Uma <b>árvore</b> é um grafo conexo sem ciclos. Árvores genealógicas, sistemas de arquivos, o HTML de uma página da web e as árvores de decisão do Capítulo 4 são todas árvores.</p>
      <p>Para um grafo com <i>n</i> vértices, as afirmações a seguir são equivalentes:</p>
      <ul>
        <li>ele é uma árvore;</li>
        <li>quaisquer dois vértices estão ligados por exatamente um caminho;</li>
        <li>ele é conexo e tem exatamente ${t("n - 1")} arestas;</li>
        <li>ele não tem ciclos e tem exatamente ${t("n - 1")} arestas.</li>
      </ul>
      <p>A árvore da figura tem ${M.TN} vértices e ${M.TE.length} arestas. Acrescentar qualquer aresta entre dois de seus vértices cria um ciclo, porque os dois já estavam ligados por um caminho: a aresta vermelha 3–4 fecha 3 – 1 – 4. Remover qualquer aresta a desconecta.</p>
      <p>Por que ${t("n - 1")}: uma árvore com pelo menos dois vértices tem uma <b>folha</b> (um vértice de grau 1; siga um caminho mais longo até a sua ponta). Remova a folha e sua aresta, e o que sobra é uma árvore menor, de modo que a indução em <i>n</i> dá a contagem.</p>
      <p>Uma <b>árvore enraizada</b> escolhe um vértice como raiz, o que dá a todos os outros vértices um pai e transforma a árvore em uma hierarquia. Uma <b>árvore binária</b> deixa cada vértice ter no máximo dois filhos; uma de altura <i>h</i> comporta no máximo ${t("2^{h+1} - 1")} vértices, e é por isso que árvores de busca balanceadas encontram um item entre um milhão em cerca de 20 passos.</p>`,
    cam: cam('trees'), lit: 'extra', look: {}, scene: 'trees',
    fig: "Uma árvore, e uma aresta a mais",
  },
  {
    kicker: '6.4', title: "Árvores geradoras", sub: "Algoritmo de Kruskal",
    body: `
      <p class="lede">Uma <b>árvore geradora</b> de um grafo conexo é uma árvore que usa todos os vértices e algumas das arestas. Se as arestas têm <b>pesos</b> (custos, comprimentos), uma <b>árvore geradora mínima</b> é uma de peso total mínimo: a maneira mais barata de conectar tudo, como ao passar cabos entre cidades.</p>
      <p>O <b>algoritmo de Kruskal</b> (1956) é guloso: ordene as arestas da mais leve para a mais pesada e pegue cada uma, a menos que ela feche um ciclo com as arestas já escolhidas. Pare depois de ${t("n - 1")} arestas.</p>
      ${tbl(['edge', 'weight', 'decision'], M.KRUSKAL.map(([k, ok]) => [nm(k), M.WE[k][2], ok ? 'take' : "descartar: fecha um ciclo"]))}
      <p>A árvore usa ${M.MST.map(nm).join(', ')}, com peso total ${M.MST_W}. Depois que cinco arestas entram, toda aresta seguinte liga dois vértices que já estão conectados, e por isso é descartada.</p>
      <p>Por que o método guloso funciona aqui: para qualquer divisão dos vértices em dois grupos, a aresta mais leve entre os grupos pertence a alguma árvore geradora mínima (se uma árvore usasse uma aresta mais pesada entre os grupos, trocá-la pela mais leve custaria menos). Kruskal só escolhe arestas assim. O <b>algoritmo de Prim</b> faz crescer uma única árvore a partir de um vértice inicial, sempre acrescentando a aresta mais leve que sai dela, e chega ao mesmo total.</p>`,
    cam: cam('mst'), lit: 'mstGraph', look: {}, scene: 'mst',
    fig: "Algoritmo de Kruskal",
  },
  {
    kicker: '6.5', title: "Caminhos mínimos", sub: "Algoritmo de Dijkstra",
    body: `
      <p class="lede">No mesmo grafo ponderado, qual é o caminho mais curto de A até cada um dos outros vértices? O <b>algoritmo de Dijkstra</b> (1959) responde isso para qualquer grafo com pesos não negativos.</p>
      <p>Mantenha uma distância provisória para cada vértice, 0 para A e ∞ para os demais. Repetidamente, <b>fixe</b> o vértice não fixado de menor distância provisória e atualize seus vizinhos: se passar por ele é mais curto, diminua as distâncias deles.</p>
      ${tbl(['settled', "distância a partir de A", "caminho mínimo"], M.DIJK.order.map(v => [W[v], M.DIJK.dist[v], M.pathTo(v).map(j => W[j]).join(' → ')]))}
      <p>Por que é seguro fixar o vértice mais próximo: qualquer outro caminho até ele sairia da região já fixada por um vértice pelo menos tão distante, e os pesos não podem ser negativos, então esse caminho não é mais curto.</p>
      <p>A árvore de caminhos mínimos <b>não</b> é a árvore geradora mínima. Ela usa A–B (peso 4) para chegar direto a B, enquanto a árvore geradora usou B–C (3), que é mais barata para a rede, mas deixa B a ${M.DIJK.dist[2] + 3} de A em vez de ${M.DIJK.dist[1]}. Minimizar o total e minimizar cada distância são objetivos diferentes.</p>
      <p>Aplicativos de mapas, o roteamento da internet (o protocolo OSPF executa Dijkstra em cada roteador) e a busca de caminhos em jogos se apoiam nessa ideia.</p>`,
    cam: cam('dijkstra'), lit: 'dijGraph', look: {}, scene: 'dijkstra',
    fig: "Algoritmo de Dijkstra",
  },
  {
    kicker: '6.6', title: "Coloração e grafos planares", sub: "V − E + F = 2",
    body: `
      <p class="lede">Uma <b>coloração</b> dá uma cor a cada vértice de modo que vértices adjacentes tenham cores diferentes. O menor número de cores que funciona é o <b>número cromático</b> ${t('\\chi(G)')}.</p>
      <p>A coloração modela conflitos: provas que têm um aluno em comum precisam ficar em horários diferentes, e torres de rádio próximas precisam usar frequências diferentes. O número cromático é o menor número de horários ou frequências necessário.</p>
      <p>A figura colore uma <b>roda</b>: uma borda de 5 vértices formando um ciclo e um centro ligado a todos eles. Um ciclo ímpar não pode alternar duas cores, então a borda precisa de 3; o centro toca todos os vértices da borda, então precisa de uma 4ª cor. ${t(`\\chi = ${M.CHROMATIC}`)}. Colorir um vértice de cada vez com a primeira cor que serve (o método <b>guloso</b>) acaba encontrando isso aqui, mas, em geral, pode usar mais cores do que o necessário.</p>
      <p>Um grafo é <b>planar</b> se pode ser desenhado sem que arestas se cruzem. Então ele divide o plano em <b>faces</b> (contando a externa), e, para um grafo planar conexo, vale a <b>fórmula de Euler</b>:</p>
      <div class="eq">${tex("V - E + F = 2")}</div>
      <p>Para a roda: ${M.CV} − ${M.CEN} + ${M.CF} = ${M.CV - M.CEN + M.CF} (cinco triângulos e a face externa). As arestas de um cubo dão 8 − 12 + 6 = 2.</p>
      <p>A fórmula de Euler mostra que ${t('K_5')} e ${t('K_{3,3}')} não são planares. E o <b>teorema das quatro cores</b> (Appel e Haken, 1976, a primeira grande demonstração a depender de um computador) diz que todo grafo planar pode ser colorido com no máximo quatro cores: todo mapa, colorido de modo que países vizinhos tenham cores diferentes.</p>`,
    cam: cam('color'), lit: 'colors', look: {}, scene: 'color',
    fig: "Quatro cores para uma roda",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bridges: { text: "As sete pontes, uma aresta para cada. Dois pares de pontes ligam as mesmas porções de terra.", facts: () => [['bridges', M.BRIDGES.length]] },
  land: { text: "As quatro porções de terra, um vértice para cada, marcadas com seus graus.", facts: () => M.LAND.map((l, i) => [l, M.KDEG[i]]) },
  hEdges: { text: "As arestas, acrescentadas uma de cada vez. Cada uma soma 1 a dois graus.", facts: s => [['edges', M.reveal(at(s, 'degree'), 'degree', M.HE.length).k]] },
  hVerts: { text: "Os vértices, marcados com seus graus. Os ímpares (vermelhos) sempre aparecem em quantidade par.", facts: () => [["soma dos graus", M.HSUM], ['edges', M.HE.length]] },
  house: { text: "A casa: um quadrado, as duas diagonais e um telhado. Traçada de um só traço.", facts: () => [['edges', M.EE.length], ['path', M.WALK.map(([v]) => v).join('→')]] },
  houseVerts: { text: "Seus vértices. Exatamente dois têm grau ímpar, então um caminho euleriano vai de um ao outro.", facts: () => [['degrees', M.EDEG.join(', ')]] },
  tree: { text: `Uma árvore com ${M.TN} vértices e ${M.TE.length} arestas: conexa, sem ciclos, com um caminho entre quaisquer dois vértices.`, facts: () => [['edges', `${M.TN} − 1 = ${M.TE.length}`]] },
  extra: { text: "Uma aresta a mais: suas pontas já estavam ligadas por um caminho, então ela fecha um ciclo.", facts: () => [['cycle', '3 – 1 – 4 – 3']] },
  mstGraph: { text: "O algoritmo de Kruskal: as arestas azuis são escolhidas; uma aresta vermelha foi descartada porque fecharia um ciclo.", facts: s => { const k = M.mstAt(at(s, 'mst')).k; return [["arestas examinadas", k], ["peso da árvore", M.KRUSKAL.slice(0, k).filter(([, ok]) => ok).reduce((t2, [e]) => t2 + M.WE[e][2], 0)]]; } },
  dijGraph: { text: "O algoritmo de Dijkstra a partir de A: os vértices azuis estão fixados, com suas distâncias finais; as arestas azuis formam a árvore de caminhos mínimos.", facts: s => { const k = M.dijkAt(at(s, 'dijkstra')).k; return M.DIJK.order.slice(0, k).map(v => [W[v], M.DIJK.dist[v]]); } },
  wheel: { text: "Uma roda: um ciclo de 5 vértices e um centro ligado a todos os vértices da borda. Ela é planar.", facts: () => [["V, E, F", `${M.CV}, ${M.CEN}, ${M.CF}`]] },
  colors: { text: "Uma coloração própria com vermelho, azul, cinza e preto: nenhuma aresta liga dois vértices da mesma cor.", facts: () => [['colors', M.CHROMATIC]] },
};
