// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const arrow = a => a.join(' → ') + " → None";
const RING_DESC = M.RING_OPS.map(o => o === 'd' ? 'dequeue' : `enqueue ${o}`).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Listas, pilhas e filas", sub: "vetores, listas encadeadas e duas disciplinas de acesso",
    body: `
      <p class="lede">Uma <b>estrutura de dados</b> é uma forma de organizar os dados na memória para que algumas operações sejam baratas. Os dois arranjos básicos de uma sequência são o <b>vetor</b>, um bloco contíguo, e a <b>lista encadeada</b>, nós separados que apontam cada um para o seguinte.</p>
      <p>A figura é uma lista encadeada, ${arrow(M.COVER_VALS)}. Para inserir ${M.COVER_NEW} depois de ${M.COVER_VALS[M.COVER_AFTER]}, crie um nó, faça-o apontar para o sucessor de ${M.COVER_VALS[M.COVER_AFTER]} e depois faça ${M.COVER_VALS[M.COVER_AFTER]} apontar para ele:</p>
      ${pre(M.SPLICE)}
      <p>Dois ponteiros mudam, por maior que seja a lista: <b>O(1)</b>. A ordem das duas atribuições importa: feitas ao contrário, prev.next já apontaria para o novo nó e o resto da lista se perderia.</p>
      <p>O capítulo compara os dois arranjos (2.1–2.3), depois constrói duas sequências restritas sobre eles: a <b>pilha</b> (2.4) e a <b>fila</b> (2.5), e termina com como escolher (2.6).</p>`,
    cam: cam([ST.cover - 0.5, -0.9, 0], 30), lit: 'cvNew', look: { p: 0 }, scene: 'cover',
    fig: "Inserindo um nó em uma lista encadeada",
  },
  {
    kicker: '2.1', title: "Vetores", sub: "um bloco: rápido para indexar, lento para inserir",
    body: `
      <p class="lede">Um <b>vetor</b> guarda seus elementos lado a lado em um bloco de memória. O elemento i fica no endereço <b>base + i × tamanho</b>, então chegar a qualquer índice é uma multiplicação e uma adição: <b>acesso aleatório em O(1)</b>.</p>
      <p>Na figura, cada valor ocupa ${M.ADDR.size} bytes e o bloco começa em um endereço hipotético ${M.ADDR.base}, então a[${M.ARR_AT}] está em ${M.addr(M.ARR_AT)} e a[${M.ARR.length - 1}] em ${M.addr(M.ARR.length - 1)}. Ser contíguo também torna os vetores rápidos na prática: vizinhos compartilham linhas de cache.</p>
      ${pre(M.INSERT)}
      <p>O preço é a inserção. Para colocar ${M.ARR_V} no índice ${M.ARR_AT}, todo elemento dali até o fim anda uma posição para a direita, o último primeiro para que nada seja sobrescrito: ${M.ARR_RUN.moves} movimentos aqui, resultando em ${list(M.ARR_RUN.a)}. Inserir no índice i de n elementos move n − i deles, então inserir ou excluir perto do início é <b>Θ(n)</b>. Acrescentar no fim não move nada.</p>
      <p>Quando o bloco está cheio, um <b>vetor dinâmico</b> aloca um bloco com o dobro do tamanho e copia (1.7), o que mantém o append em O(1) amortizado.</p>`,
    cam: cam([ST.array, 0, 0], 26), lit: 'arBlock', look: { p: 1 }, scene: 'array',
    fig: "Inserir em um vetor desloca o resto",
  },
  {
    kicker: '2.2', title: "Listas simplesmente encadeadas", sub: "nós e ponteiros next",
    body: `
      <p class="lede">Uma <b>lista simplesmente encadeada</b> é uma cadeia de <b>nós</b>. Cada nó guarda um valor e um ponteiro <b>next</b> para o nó seguinte; o último aponta para None. A lista em si é apenas um ponteiro para o primeiro nó, a <b>cabeça</b> (head).</p>
      ${pre(M.FIND)}
      <p>Não há aritmética de endereços: o único caminho até o k-ésimo nó é seguir k ponteiros a partir da cabeça. Achar ${M.LL_FIND} em ${arrow(M.LL)} visita ${M.FIND_STEPS} nós. O acesso por posição e a busca são <b>Θ(n)</b> no pior caso.</p>
      ${pre(M.PUSH_FRONT)}
      <p>O que a lista encadeada faz bem é mudar de forma. Empilhar ${M.LL_PUSH} na frente cria um nó e move a cabeça: <b>O(1)</b>, sem deslocar nada. Inserir depois de um nó que você já tem também é O(1), como na primeira página deste capítulo. Cada nó gasta memória com seu ponteiro, e nós espalhados pela memória são mais lentos de percorrer que o bloco de um vetor.</p>`,
    cam: cam([ST.walk + 1.0, -1.2, 0], 38), lit: 'wkList', look: { p: 2 }, scene: 'walk',
    fig: "Percorrendo uma lista encadeada e depois inserindo na frente",
  },
  {
    kicker: '2.3', title: "Excluindo, e listas duplamente encadeadas", sub: "o nó anterior é o que muda",
    body: `
      <p class="lede">Para excluir um nó de uma lista simplesmente encadeada, mude o ponteiro <b>next</b> do nó <b>anterior</b> a ele para que o pule.</p>
      ${pre(M.REMOVE)}
      <p>Removendo ${M.DEL_V} de ${arrow(M.DEL)}: prev anda até prev.next guardar ${M.DEL_V}, depois prev.next = prev.next.next. Nada mais aponta para o nó removido, e o coletor de lixo do Python o recupera. Excluir a cabeça é um caso especial: a nova cabeça é head.next.</p>
      <p>Dois refinamentos eliminam a maioria dos casos especiais:</p>
      <p><b>Listas duplamente encadeadas.</b> Cada nó também tem um ponteiro <b>prev</b>. Dado um nó, ele pode se desligar em O(1): node.prev.next = node.next e node.next.prev = node.prev, sem percorrer a lista para achar o nó anterior. Um ponteiro para o fim também torna o append O(1). O collections.deque do Python e o LinkedList do Java são duplamente encadeados.</p>
      <p><b>Sentinelas.</b> Um nó fictício antes do primeiro nó real (e, em uma lista duplamente encadeada, depois do último) faz com que todo nó real tenha um vizinho de cada lado, então inserir ou excluir nas pontas não exige código especial.</p>`,
    cam: cam([ST.del + 0.2, -2.6, 0], 31), lit: 'dlList', look: { p: 3 }, scene: 'del',
    fig: "Desligando um nó",
  },
  {
    kicker: '2.4', title: "Pilhas", sub: "o último a entrar é o primeiro a sair",
    body: `
      <p class="lede">Uma <b>pilha</b> permite mudanças em apenas uma ponta, o <b>topo</b>: <b>push</b> (empilhar) adiciona um elemento ali e <b>pop</b> (desempilhar) remove o empilhado mais recentemente. O último a entrar é o primeiro a sair (<b>LIFO</b>). Ambos são O(1) em um vetor dinâmico (push e pop no fim) ou em uma lista encadeada (na cabeça).</p>
      ${pre(M.MATCH)}
      <p>Verificar parênteses é o trabalho clássico de uma pilha: um abre-parêntese deve ser fechado pelo fecha-parêntese correspondente, o mais recente primeiro. Para ${C(`"${M.BRACKETS}"`)}, cada abertura é empilhada e cada fechamento desempilha seu par; a pilha nunca fica mais funda que ${M.BAL.maxDepth} e termina vazia, então está balanceada. ${C(`"${M.BRACKETS_BAD}"`)} falha: ${C(')')} chega enquanto ${C('[')} está no topo.</p>
      <p>As pilhas movem todo programa: cada chamada de função empilha um <b>quadro</b> com suas variáveis locais e o ponto de retorno, e retornar o desempilha. Essa <b>pilha de chamadas</b> é o motivo de a recursão se desfazer em ordem inversa. Os históricos de desfazer e a busca em profundidade (Capítulo 6) também são pilhas.</p>`,
    cam: cam([ST.stack - 0.8, -1.8, 0], 32), lit: 'skStack', look: { p: 4 }, scene: 'stack',
    fig: "Uma pilha casando parênteses",
  },
  {
    kicker: '2.5', title: "Filas", sub: "o primeiro a entrar é o primeiro a sair, em um buffer circular",
    body: `
      <p class="lede">Uma <b>fila</b> adiciona no fim (<b>enqueue</b>, enfileirar) e remove do início (<b>dequeue</b>, desenfileirar): o primeiro a entrar é o primeiro a sair (<b>FIFO</b>), como uma fila em um guichê.</p>
      <p>Em um vetor simples, desenfileirar do índice 0 deslocaria tudo para a esquerda: Θ(n). Um <b>buffer circular</b> (vetor circular), em vez disso, mantém um índice <b>head</b> e um tamanho, e deixa os índices darem a volta com %:</p>
      ${pre(M.RING)}
      <p>A figura executa ${RING_DESC} com capacidade ${M.RING_CAP}. Os valores saem na ordem em que chegaram, ${M.RING_RUN.out.join(', ')}, e o enqueue de 6 dá a volta para a posição 0 enquanto as posições 4 e 5 estão em uso. Ambas as operações são <b>O(1)</b>; quando o buffer está cheio, ele pode dobrar, como um vetor dinâmico.</p>
      <p>Uma lista encadeada com ponteiros para a cabeça e para a cauda também é uma fila O(1). Um <b>deque</b> (fila de duas pontas) permite as duas operações nas duas pontas. As filas organizam trabalhos de impressão e pacotes de rede, e conduzem a busca em largura (Capítulo 6).</p>`,
    cam: cam([ST.ring + 0.2, -2.3, 0], 30), lit: 'rgBuf', look: { p: 5 }, scene: 'ring',
    fig: "Uma fila em um buffer circular",
  },
  {
    kicker: '2.6', title: "Escolhendo uma estrutura", sub: "as operações decidem",
    body: `
      <p class="lede">Um <b>tipo abstrato de dados</b> (TAD) diz quais operações uma estrutura oferece (uma lista, uma pilha, uma fila); uma <b>estrutura de dados</b> diz como elas são realizadas. O mesmo TAD pode ser construído sobre qualquer um dos arranjos, e os custos diferem:</p>
      <table class="data"><tr><th>operação</th><th>vetor dinâmico</th><th>lista encadeada</th></tr>
        <tr><td>obter o i-ésimo elemento</td><td>O(1)</td><td>O(i)</td></tr>
        <tr><td>buscar um valor</td><td>O(n)</td><td>O(n)</td></tr>
        <tr><td>inserir ou excluir no início</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>inserir ou excluir no fim</td><td>O(1) amortizado</td><td>O(1) com ponteiro para o fim (excluir exige lista duplamente encadeada)</td></tr>
        <tr><td>inserir ou excluir ao lado de um nó que você tem</td><td>O(n)</td><td>O(1)</td></tr>
        <tr><td>memória por elemento</td><td>o valor (mais capacidade de reserva)</td><td>o valor e um ou dois ponteiros</td></tr></table>
      <p>A figura insere 1 até ${M.PRE.length} no início de cada um. O vetor move 0, 1, 2, … elementos a cada vez, ${M.preMoves(M.PRE.length)} no total (n(n − 1)/2 para n inserções no início: quadrático). A lista encadeada não move nenhum.</p>
      <p>Na prática, os vetores dinâmicos vencem com mais frequência do que a tabela sugere: seus elementos ficam juntos na memória, o que o cache recompensa. Escolha uma lista encadeada quando o trabalho é sobretudo inserir em posições conhecidas.</p>`,
    cam: cam([ST.choose - 0.6, -0.4, 0], 28), lit: 'chList', look: { p: 6 }, scene: 'choose',
    fig: "Inserindo no início: vetor contra lista encadeada",
  },
];
const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvList: { text: "Uma lista simplesmente encadeada: cada nó de papel guarda um valor; cada seta é seu ponteiro next. head (azul) aponta para o primeiro.", facts: nowFacts('cover') },
  cvNew: { text: `O novo nó. Ele primeiro aponta para o sucessor, depois o predecessor passa a apontar para ele.`, facts: () => [['before', M.COVER_VALS.join(', ')], ['after', M.COVER_AFTER_LIST.join(', ')], ["ponteiros alterados", 2]] },
  arBlock: { text: `Um vetor: um bloco, elemento i em ${M.ADDR.base} + ${M.ADDR.size}·i. Inserir desloca todos os elementos seguintes para a direita.`, facts: nowFacts('array') },
  arNew: { text: `${M.ARR_V}, escrito no buraco depois que o deslocamento abriu um.`, facts: () => [['moves', M.ARR_RUN.moves], ['result', list(M.ARR_RUN.a)]] },
  wkList: { text: "cur (vermelho) segue os ponteiros next a partir de head; os nós percorridos escurecem. Sem atalho até o meio.", facts: nowFacts('walk') },
  wkNew: { text: "push_front: o novo nó aponta para a antiga cabeça, e head passa para ele.", facts: () => [['cost', 'O(1)']] },
  dlList: { text: `prev para no nó antes de ${M.DEL_V}; seu ponteiro next é movido para além dele.`, facts: nowFacts('del') },
  skStr: { text: "A string, lida um caractere por vez (vermelho); os caracteres lidos escurecem.", facts: nowFacts('stack') },
  skStack: { text: "A pilha de aberturas sem par. Um fechamento deve casar com o topo, ou a string não está balanceada.", facts: () => [["profundidade máxima", M.BAL.maxDepth], [`"${M.BRACKETS}"`, M.BAL.ok ? 'balanced' : "não balanceada"], [`"${M.BRACKETS_BAD}"`, M.BAD.ok ? 'balanced' : "não balanceada"]] },
  rgBuf: { text: "Um buffer circular: head é o início da fila, tail a próxima posição livre; ambos voltam da última posição para 0.", facts: nowFacts('ring') },
  chArr: { text: "Inserir no início de um vetor desloca todos os elementos para a direita a cada vez.", facts: () => [["movimentos para 5 inserções no início", M.preMoves(M.PRE.length)]] },
  chList: { text: "Inserir no início de uma lista encadeada adiciona um nó e um ponteiro; nada se move.", facts: () => [['moves', 0]] },
};
