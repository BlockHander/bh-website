// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const tw = n => (n - 1) * M.DX;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Árvores e heaps", sub: "hierarquias que mantêm os dados em ordem",
    body: `
      <p class="lede">Uma <b>árvore binária de busca</b> mantém as chaves em ordem para que a busca seja como a busca binária: em cada nó, a chave procurada está aqui, ou é menor (vá para a esquerda), ou é maior (vá para a direita).</p>
      ${pre(M.SEARCH)}
      <p>A figura contém ${list(M.KEYS)}. Buscar ${M.FIND_K} o compara com ${M.FIND.path.join(', ')}: ${M.FIND.path.length} comparações em uma árvore de ${M.KEYS.length} chaves. O custo de uma busca é o comprimento de um caminho da raiz a uma folha, a <b>altura</b> da árvore, não o seu tamanho.</p>
      <p>Ao contrário de uma tabela hash, uma árvore de busca também responde a perguntas sobre ordem: a menor chave, a chave seguinte a x, todas as chaves entre a e b.</p>
      <p>O capítulo cobre o vocabulário das árvores (4.1) e seus percursos (4.2), as árvores binárias de busca (4.3–4.4), como mantê-las balanceadas (4.5) e uma árvore diferente para um trabalho diferente, o <b>heap</b> por trás das filas de prioridade (4.6–4.7).</p>`,
    cam: cam([ST.cover, -1.9, 0], 29), lit: 'tvTree', look: { p: 0 }, scene: 'cover',
    fig: "Buscando em uma árvore binária de busca",
  },
  {
    kicker: '4.1', title: "Árvores", sub: "raiz, filhos, folhas, profundidade e altura",
    body: `
      <p class="lede">Uma <b>árvore</b> é um conjunto de <b>nós</b> ligados por arestas, com um nó, a <b>raiz</b>, no topo, e exatamente um caminho da raiz a cada nó. Em uma <b>árvore binária</b>, cada nó tem no máximo dois <b>filhos</b>, um esquerdo e um direito.</p>
      <p>Um nó sem filhos é uma <b>folha</b>: na figura, ${M.LEAVES.join(', ')}. A <b>profundidade</b> de um nó é o número de arestas da raiz até ele (a raiz tem profundidade 0); a <b>altura</b> da árvore é a maior profundidade, aqui ${M.H}. Um nó com seus descendentes forma uma <b>subárvore</b>.</p>
      <p>A profundidade d comporta no máximo 2<sup>d</sup> nós, então uma árvore binária de altura h tem no máximo 2<sup>h+1</sup> − 1 nós, e uma árvore binária de n nós tem altura de pelo menos ⌊log₂ n⌋. Para estas ${M.N_NODES} chaves, esse mínimo é ${M.minHeight(M.N_NODES)}; esta árvore chega a ${M.H}. No outro extremo, uma árvore pode ser um único caminho, de altura n − 1.</p>
      <p>As árvores modelam toda hierarquia: pastas em um disco, o HTML de uma página da web, uma expressão como (2 + 3) × 4, o organograma de uma empresa. No código, um nó é um objeto com uma chave e dois ponteiros para filhos, exatamente como um nó de lista encadeada tem um.</p>`,
    cam: cam([ST.terms + 0.3, 0.4, 0], 34), lit: 'tmTree', look: { p: 1 }, scene: 'terms',
    fig: "Profundidade por profundidade, depois as folhas",
  },
  {
    kicker: '4.2', title: "Percursos", sub: "visitando cada nó uma vez",
    body: `
      <p class="lede">Um <b>percurso</b> visita cada nó de uma árvore uma vez. As três ordens em profundidade diferem apenas em quando um nó é visitado em relação a suas subárvores:</p>
      <table class="data"><tr><th>ordem</th><th>regra</th><th>na árvore da figura</th></tr>
        <tr><td>pré-ordem</td><td>nó, esquerda, direita</td><td>${M.ORDERS.pre.join(' ')}</td></tr>
        <tr><td>em ordem</td><td>esquerda, nó, direita</td><td>${M.ORDERS.in.join(' ')}</td></tr>
        <tr><td>pós-ordem</td><td>esquerda, direita, nó</td><td>${M.ORDERS.post.join(' ')}</td></tr>
        <tr><td>em nível</td><td>profundidade 0, depois 1, depois 2 …</td><td>${M.ORDERS.level.join(' ')}</td></tr></table>
      ${pre(M.INORDER)}
      <p>A figura executa o percurso em ordem. Em uma árvore binária de busca, ele lista as chaves em <b>ordem crescente</b>: tudo à esquerda de um nó é menor e é visitado primeiro. Cada nó é visitado uma vez e cada chamada faz trabalho constante além de suas duas chamadas recursivas, então todo percurso é <b>Θ(n)</b>.</p>
      <p>A pré-ordem copia uma árvore (um pai antes de seus filhos); a pós-ordem exclui uma ou avalia uma árvore de expressão (filhos antes do pai). O percurso em nível usa uma fila em vez de recursão: é a busca em largura (Capítulo 6) em uma árvore.</p>`,
    cam: cam([ST.trav + 2.2, 0.6, 0], 36), lit: 'trOut', look: { p: 2 }, scene: 'trav',
    fig: "Um percurso em ordem, nó por nó",
  },
  {
    kicker: '4.3', title: "Árvores binárias de busca", sub: "buscar e inserir em O(h)",
    body: `
      <p class="lede">Uma <b>árvore binária de busca</b> (ABB) é uma árvore binária em que, para todo nó, toda chave de sua subárvore esquerda é menor e toda chave de sua subárvore direita é maior. (Chaves iguais vão para um lado fixo, ou não são permitidas.)</p>
      ${pre(M.INSERT)}
      <p>A inserção executa a busca e coloca a nova chave onde a busca saiu da árvore, como uma folha. A figura insere ${M.INS_KEYS.join(', ')} nessa ordem. A última, ${M.INS_KEYS.at(-1)}, é comparada com ${M.INS_PATHS.at(-1).slice(0, -1).join(', ')} e se torna o filho esquerdo de ${M.INS_PATHS.at(-1).at(-2)}.</p>
      <p>Buscar, inserir, o mínimo (continue indo para a esquerda), o máximo (continue indo para a direita) e o sucessor seguem todos um caminho para baixo, então cada um custa <b>O(h)</b> em uma árvore de altura h. Esta árvore tem altura ${M.height(M.INS_TREE)}.</p>
      <p>A forma depende da ordem de inserção. As mesmas chaves inseridas em outra ordem dão uma árvore diferente, e inseridas em ordem crescente dão um único caminho (4.5).</p>`,
    cam: cam([ST.insert, -1.9, 0], 29), lit: 'inTree', look: { p: 3 }, scene: 'insert',
    fig: "Construindo uma ABB, uma inserção por vez",
  },
  {
    kicker: '4.4', title: "Excluindo de uma ABB", sub: "três casos",
    body: `
      <p class="lede">Excluir uma chave deve deixar uma ABB válida. Há três casos, conforme o número de filhos do nó:</p>
      <p><b>Nenhum filho</b> (uma folha): remova-o. <b>Um filho</b>: o filho ocupa o lugar do nó sob o pai.</p>
      <p><b>Dois filhos</b>: substitua a chave do nó por seu <b>sucessor</b>, a menor chave de sua subárvore direita, encontrada indo uma vez para a direita e depois o máximo possível para a esquerda. O sucessor não tem filho esquerdo, então removê-lo de seu lugar antigo é um dos casos fáceis.</p>
      <p>A figura exclui ${M.DEL_K}, a raiz, de ${list(M.DEL_KEYS)}. Seu sucessor é ${M.DEL.succ}. ${M.DEL.succ} sobe para a raiz, e o filho direito de ${M.DEL.succ} ocupa o lugar antigo de ${M.DEL.succ} como filho esquerdo de ${M.DEL.succParent}. Um percurso em ordem continua dando a ordem crescente: ${M.inorder(M.DEL.T).join(', ')}.</p>
      <p>O predecessor (a maior chave da subárvore esquerda) funciona igualmente bem. Todo caso faz O(h) de trabalho: um caminho para baixo para achar o nó e outro para achar seu sucessor.</p>`,
    cam: cam([ST.del, -0.8, 0], 27), lit: 'dlTree', look: { p: 4 }, scene: 'del',
    fig: "Excluindo um nó com dois filhos",
  },
  {
    kicker: '4.5', title: "Árvores balanceadas", sub: "mantendo a altura logarítmica",
    body: `
      <p class="lede">Uma ABB só é tão rápida quanto é baixa. Insira ${M.SORTED.join(', ')} em ordem crescente e toda chave vai para a direita: a árvore é um caminho de altura ${M.height(M.CHAIN)}, e a busca é Θ(n), uma lista encadeada. Inseridas como 4, 2, 6, 1, 3, 5, 7, as mesmas chaves dão altura ${M.height(M.BALANCED)}.</p>
      <p>Uma ABB <b>autobalanceada</b> repara sua forma após cada inserção e exclusão, garantindo altura <b>O(log n)</b>, de modo que toda operação é O(log n) no pior caso. Sua ferramenta é a <b>rotação</b>, que muda um par pai–filho mantendo a ordem em ordem:</p>
      ${pre(M.ROTATE)}
      <p>A figura insere ${M.ROT_KEYS.join(', ')}, formando um caminho; uma rotação à esquerda em 10 leva o 20 à raiz, com 10 e 30 como filhos. A altura cai de 2 para 1, e o percurso em ordem continua 10, 20, 30.</p>
      <p>As <b>árvores AVL</b> mantêm as alturas das duas subárvores de cada nó a no máximo 1 de diferença; sua altura é de no máximo cerca de 1.44 log₂(n + 2). As <b>árvores rubro-negras</b> colorem os nós e mantêm cada caminho da raiz a uma folha dentro de um fator 2 dos demais: altura de no máximo 2 log₂(n + 1). Para um milhão de chaves, esses limites são ${Math.floor(M.avlBound(1e6))} e ${Math.floor(M.rbBound(1e6))} níveis. O TreeMap do Java e o std::map do C++ são árvores rubro-negras. As <b>árvores B</b>, com muitas chaves por nó, mantêm os bancos de dados e os sistemas de arquivos rasos no disco.</p>`,
    cam: cam([ST.balance + 0.6, 0.4, 0], 22), lit: 'blTree', look: { p: 5 }, scene: 'balance',
    fig: "Uma rotação à esquerda restaura o balanceamento",
  },
  {
    kicker: '4.6', title: "Heaps binários", sub: "uma árvore completa guardada em um vetor",
    body: `
      <p class="lede">Um <b>min-heap</b> é uma árvore binária com duas propriedades. <b>Forma:</b> é completa, todo nível cheio, exceto possivelmente o último, que se preenche da esquerda. <b>Ordem:</b> todo pai é menor ou igual a seus filhos, então o mínimo está na raiz. (Um max-heap inverte a ordem.)</p>
      <p>Ser completa permite que um heap viva em um vetor simples, sem ponteiros: a raiz no índice 0, os filhos do índice i em <b>2i + 1</b> e <b>2i + 2</b>, e seu pai em <b>(i − 1) // 2</b>. A figura mostra o heap ${list(M.HEAP)} das duas formas.</p>
      ${pre(M.PUSH_CODE)}
      <p>Para fazer <b>push</b>, acrescente o novo valor no fim (a próxima posição livre do nível de baixo) e depois <b>suba-o</b>: troque com o pai enquanto o pai for maior. Inserir ${M.HEAP_PUSH} leva ${M.PUSHED.swaps.length} trocas, até a raiz, resultando em ${list(M.PUSHED.a)}.</p>
      <p>Uma árvore completa de n nós tem altura ⌊log₂ n⌋, então o push é <b>O(log n)</b>. Um heap não é ordenado, apenas ordenado ao longo de cada caminho: 9 fica acima de 12 e 10, mas é maior que 3 e 4 no outro ramo.</p>`,
    cam: cam([ST.heap, -0.2, 0], 26), lit: 'hpArr', look: { p: 6 }, scene: 'heap',
    fig: "Inserindo em um heap: subir",
  },
  {
    kicker: '4.7', title: "Filas de prioridade", sub: "retirar o mínimo, descer",
    body: `
      <p class="lede">Uma <b>fila de prioridade</b> guarda itens com prioridades e sempre devolve primeiro o mais urgente: push, e pop do mínimo. Um heap binário faz as duas coisas em O(log n), e espiar o mínimo em O(1).</p>
      ${pre(M.POP_CODE)}
      <p>Para fazer <b>pop</b>, retire a raiz, mova o último elemento para o seu lugar e <b>desça-o</b>: troque com o filho menor enquanto esse filho for menor. A partir de ${list(M.PUSHED.a)}, o pop devolve ${M.POPPED.top}; ${M.PUSHED.a.at(-1)} vai para a raiz e desce ${M.POPPED.swaps.length} níveis, deixando ${list(M.POPPED.a)}.</p>
      <p><b>Heapify.</b> Construir um heap com n valores por n pushes custa O(n log n), mas descer todo nó não folha, do último de volta à raiz, custa apenas <b>O(n)</b>: a maioria dos nós está perto do fundo e desce só um nível ou dois. ${list(M.HEAPIFY_IN)} se torna ${list(M.HEAPIFIED.a)} em ${M.HEAPIFIED.swaps} trocas.</p>
      <p>As filas de prioridade escalonam processos, intercalam arquivos ordenados e executam os algoritmos de Dijkstra e de Prim (Capítulo 6). O módulo heapq do Python é exatamente esse min-heap em vetor. Retirar todos os elementos em sequência os ordena: o <b>heapsort</b> (Capítulo 5).</p>`,
    cam: cam([ST.pq, -0.2, 0], 26), lit: 'pqTree', look: { p: 7 }, scene: 'pq',
    fig: "Retirando o mínimo: descer",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  tvTree: { text: `Uma ABB de ${M.KEYS.length} chaves. Uma busca segue um caminho (vermelho) a partir da raiz.`, facts: () => [["buscar", M.FIND_K], ['path', M.FIND.path.join(' → ')], ['height', M.H]] },
  tmTree: { text: "Nós em cada profundidade (vermelho), depois as folhas (azul), que não têm filhos.", facts: () => [['nodes', M.N_NODES], ['height', M.H], ['leaves', M.LEAVES.length], ["menor altura possível", M.minHeight(M.N_NODES)]] },
  trTree: { text: "Em ordem: tudo à esquerda de um nó, depois o nó, depois tudo à direita dele.", facts: nowFacts('trav') },
  trOut: { text: "As chaves na ordem em que são visitadas: crescente, porque a árvore é uma ABB.", facts: () => [['in-order', M.ORDERS.in.join(' ')], ['preorder', M.ORDERS.pre.join(' ')], ['postorder', M.ORDERS.post.join(' ')]] },
  inTree: { text: "Cada nova chave (azul) segue o caminho da busca (vermelho) e vira uma folha onde sai da árvore.", facts: nowFacts('insert') },
  dlTree: { text: `${M.DEL_K} tem dois filhos, então seu sucessor ${M.DEL.succ} ocupa seu lugar.`, facts: nowFacts('del') },
  blTree: { text: "Uma rotação à esquerda: o filho direito sobe, a antiga raiz vira seu filho esquerdo e a ordem em ordem é mantida.", facts: nowFacts('balance') },
  hpTree: { text: "O heap como árvore: todo pai ≤ seus filhos. Uma nova chave sobe até que seu pai seja menor.", facts: nowFacts('heap') },
  hpArr: { text: "O mesmo heap como vetor, nível por nível. Pai de i: (i − 1) // 2.", facts: () => [['before', list(M.HEAP)], ["após o push", list(M.PUSHED.a)]] },
  pqTree: { text: "Pop: a raiz sai, o último elemento a substitui e desce, passando por seus filhos menores.", facts: nowFacts('pq') },
  pqArr: { text: "O vetor após o pop.", facts: () => [['popped', M.POPPED.top], ['after', list(M.POPPED.a)]] },
};
