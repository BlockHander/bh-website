// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>após a passada</th><th>ordenação por seleção</th><th>ordenação por inserção</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>método</th><th>o que faz</th></tr>
  <tr><td>${C("int size()")}</td><td>o número de elementos</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>acrescenta obj ao final; retorna true</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>insere obj em index (0 ≤ index ≤ size), deslocando para a direita os elementos de index em diante; size aumenta em 1</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>retorna o elemento em index</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>substitui o elemento em index por obj; retorna o elemento que estava ali</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>remove o elemento em index, deslocando para a esquerda os elementos acima dele; size diminui em 1; retorna o elemento removido</td></tr></table>`;
const scanner = `<table class="data"><tr><th>membro</th><th>o que faz</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>um File para o arquivo indicado</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>um Scanner que lê o arquivo</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>o próximo int, double ou boolean; um ${C('InputMismatchException')} se o próximo token não for de um desses tipos</td></tr>
  <tr><td>${C("String next()")}</td><td>o próximo token, como String</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>o resto da linha atual (pode ser a string vazia logo depois de outro método de Scanner)</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>true se houver outro token para ler</td></tr>
  <tr><td>${C("void close()")}</td><td>fecha o scanner e o arquivo</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Coleções de dados", sub: "arrays, ArrayLists, busca e ordenação",
    body: `
      <p class="lede">Uma <b>coleção</b> guarda muitos valores relacionados sob um só nome: um <b>array 1D</b>, um <b>ArrayList</b> ou um <b>array 2D</b>. Cada valor, um <b>elemento</b>, é alcançado pelo seu <b>índice</b>, contando a partir de 0.</p>
      <p>A figura é um ${C(`int[] a = ${list(M.COVER)};`)} sendo ordenado por <b>ordenação por inserção</b>: o próximo elemento (vermelho) é retirado, a parte ordenada (azul) se desloca para a direita para abrir um espaço, e ele se encaixa. Ordenar estes ${M.COVER.length} valores exige ${M.COVER_SORT.cmp} comparações e ${M.COVER_SORT.shifts} deslocamentos, e termina ${C(list(M.COVER_SORT.a))}.</p>
      <p>Esta é a Unidade 4 de AP Computer Science A, a maior unidade: <b>30–40%</b> da seção de múltipla escolha, e o tema de duas das quatro questões dissertativas (Data Analysis with ArrayList e 2D Array).</p>
      <p>A sequência é: dados e sua ética (4.1–4.2); arrays: criação, percurso, algoritmos padrão (4.3–4.5); leitura de um arquivo de texto (4.6); classes wrapper (4.7); ArrayLists (4.8–4.10); arrays 2D (4.11–4.13); busca e ordenação (4.14–4.15); e recursão, com busca binária e ordenação por intercalação (4.16–4.17).</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "Ordenação por inserção em um array",
  },
  {
    kicker: '4.1–4.2', title: "Conjuntos de dados e as pessoas neles", sub: "privacidade, viés e qualidade dos dados",
    body: `
      <p class="lede">Um <b>conjunto de dados</b> é uma coleção de informações específicas. Para responder a uma pergunta com ele, um programa lê seus valores um de cada vez e processa cada um conforme o resultado que deseja.</p>
      <p>A figura é um conjunto de dados hipotético: um dia de registros de um aplicativo contador de passos, mostrado como tabela e como gráfico (um gráfico ou uma tabela é uma boa forma de planejar o algoritmo). Para achar a média, o programa lê um registro por vez: se o valor de passos existe, soma-o ao total e soma 1 à contagem; no final, divide. ${DR.count} dos ${M.DATA.length} registros têm valor, somando ${DR.total}, então a média é de ${DR.avg} passos.</p>
      <p><b>Qualidade dos dados.</b> Alguns conjuntos de dados são <b>incompletos</b> ou contêm dados <b>imprecisos</b>, e um programa que os usa pode funcionar de forma incorreta ou ineficiente. Aqui um registro está sem valor; um programa que o contasse como 0 informaria uma média menor.</p>
      <p><b>Viés.</b> Quem programa deve saber como um conjunto de dados foi coletado, e o potencial de viés desse método, antes de usá-lo para tirar conclusões ou extrapolar. Este veio apenas de pessoas que usam o aplicativo e não inclui ninguém na faixa etária ${M.DATA_MISSING_AGE}; ele não diz nada sobre elas. O <b>viés algorítmico</b> são erros sistemáticos e repetidos em um programa que criam resultados injustos para um grupo específico de usuários.</p>
      <p><b>Adequação.</b> Um conjunto de dados coletado para uma pergunta pode não dar respostas corretas para outra. Os passos registrados por usuários do aplicativo podem descrever o dia dessas pessoas; não dizem o quanto uma cidade inteira é ativa.</p>
      <p><b>Privacidade.</b> Coletar e armazenar dados pessoais em sistemas computacionais coloca a privacidade pessoal em risco. Ao desenvolver programas, os programadores devem tentar protegê-la: os nomes aqui foram omitidos, e o programa não precisa de mais do que os passos de que ele tira a média.</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "Um conjunto de dados, lido um registro por vez",
  },
  {
    kicker: '4.3', title: "Criando um array", sub: "new, length e índices de 0 a length − 1",
    body: `
      <p class="lede">Um <b>array</b> armazena vários valores do <b>mesmo tipo</b>, sejam valores primitivos ou referências a objetos. Seu <b>tamanho</b> (length) é fixado quando ele é criado e não pode mudar.</p>
      ${pre(M.CREATE, i => [`${R.scores.length} elementos, todos 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p>Criado com <b>new</b>, cada elemento começa com o valor padrão do seu tipo: <b>0</b> para int, <b>0.0</b> para double, <b>false</b> para boolean e <b>null</b> para um tipo de referência como String. ${C('scores.length')} é o tamanho, um atributo (sem parênteses).</p>
      <p>Os <b>colchetes</b> acessam e modificam um elemento pelo índice. Os índices válidos vão de <b>0 até length − 1</b>, inclusive: aqui, de 0 a ${R.n - 1}. ${C(`scores[${R.n}]`)} está além do fim e lança uma <b>${R.error}</b>, assim como os índices negativos.</p>
      <p>Uma <b>lista de inicialização</b> cria e preenche um array em um só passo; seu tamanho é o número de valores:</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5], depois um índice além do fim",
  },
  {
    kicker: '4.4', title: "Percorrendo um array", sub: "for com índice, while e for aprimorado",
    body: `
      <p class="lede">Um <b>percurso</b> usa um laço para acessar todos os elementos de um array, ou uma sequência ordenada deles.</p>
      <p>Um laço <b>for</b> com índice ou um laço <b>while</b> alcança cada elemento pelo seu índice, e por isso pode alterar o array. A linha de cima da figura dobra cada elemento de ${C(`a = ${list(M.TRAV_A)}`)}, que passa a ser ${C(list(M.TRAV_RUN.a))}. Um percurso com laço <b>while</b>, imprimindo cada elemento:</p>
      ${pre(M.SNIP.whileT)}
      <p>Um laço <b>for aprimorado</b> (enhanced for), ${C("for (int v : b)")}, não tem índice. A cada volta, sua <b>variável do for aprimorado</b> v recebe uma <b>cópia</b> do próximo elemento. Atribuir um novo valor a v altera a cópia, <b>não o array</b>: depois do laço de baixo, b continua ${C(list(M.TRAV_RUN.b))}.</p>
      <p>Quando um array guarda <b>referências a objetos</b>, a variável é uma cópia da referência, então chamar um método nela pode alterar os atributos do objeto. Atribuir um novo objeto a ela continua sem mudar nada no array. Com uma classe Score cujo ${C('addBonus')} soma aos seus pontos, e ${C(`scores`)} guardando Scores de ${M.SCORE_PTS.join(' and ')} pontos:</p>
      ${pre(M.SNIP.objects, i => ['', `os Scores agora têm ${SCORE_AFTER} pontos`, '', "o array não mudou"][i])}
      <p>Todo laço for aprimorado pode ser reescrito como um laço for com índice ou um laço while; nem todo laço com índice pode ser reescrito como for aprimorado (ele não pode atribuir a elementos, nem visitar apenas alguns índices).</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "O for com índice altera o array; o for aprimorado copia",
  },
  {
    kicker: '4.5', title: "Algoritmos com arrays", sub: "os percursos padrão",
    body: `
      <p class="lede">Um punhado de algoritmos padrão, cada um um percurso, resolve a maioria dos problemas com arrays. Em ${C(`int[] a = ${list(M.ALGO_A)};`)}:</p>
      <p><b>Mínimo ou máximo.</b> Comece com o primeiro elemento e substitua-o sempre que aparecer um maior (ou menor): a figura encontra ${M.ALGO_RUN.max}. Começar de a[0], e não de 0, mantém o resultado correto para dados todos negativos.</p>
      <p><b>Soma ou média.</b> Faça a conversão de tipo antes de dividir, ou a divisão inteira descarta a fração:</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p><b>Pelo menos um</b>, <b>todos</b> e <b>quantos</b> têm uma propriedade:</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>Pares consecutivos</b> (pare uma posição antes, para que a[i + 1] exista) e <b>duplicatas</b> (compare cada elemento com todos os seguintes):</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>Deslocar ou rotacionar</b>: guarde o elemento que sai, mova o resto uma posição e coloque-o de volta na outra ponta. Rotacionar para a esquerda dá ${C(list(S.rotL))}:</p>
      ${pre(M.SNIP.rotate)}
      <p><b>Inverter</b>: troque as pontas e avance para dentro, em a.length / 2 trocas (${M.ALGO_RUN.swaps} aqui; o elemento do meio fica onde está). Uma troca precisa de temp, ou a primeira atribuição sobrescreve um valor antes que ele seja copiado. A figura termina em ${C(list(M.ALGO_RUN.reversed))}.</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "Encontrar o máximo e depois inverter",
  },
  {
    kicker: '4.6', title: "Lendo um arquivo de texto", sub: "File, Scanner, and throws IOException",
    body: `
      <p class="lede">Um <b>arquivo</b> é um armazenamento de dados que persiste quando o programa não está em execução; um programa pode lê-lo enquanto executa.</p>
      <p>Um arquivo é conectado a um programa com as classes <b>File</b> e <b>Scanner</b>: crie um File com o nome do arquivo e depois um Scanner a partir do File. A figura lê ${C(M.FILE_NAME)}, cujas ${M.FILE_LINES.length} linhas guardam ${M.FILE_TOKENS.length} números, em um array:</p>
      ${pre(M.SNIP.fileMethod)}
      <p>Um arquivo pode não abrir (o nome pode estar errado), e Java exige que o programa diga o que fazer nesse caso. Uma maneira é acrescentar <b>throws IOException</b> ao cabeçalho do método; se o arquivo não puder ser aberto, o programa termina. File e IOException estão no pacote <b>java.io</b> (Scanner está em java.util), então precisam de instruções import.</p>
      <p><b>hasNext</b> como condição do laço lê até os dados acabarem. Use <b>close</b> no arquivo quando terminar.</p>
      ${scanner}
      <p>Uma linha pode ser lida inteira e cortada com ${C('split')}, que retorna um array de String com os pedaços entre as ocorrências do seu argumento; ${C('Integer.parseInt')} transforma um pedaço em um int (4.7):</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>Fora do curso e da prova: entrada pelo teclado; código que usa nextLine e os outros métodos de Scanner na mesma fonte de entrada (o tratamento diferente que dão aos espaços em branco exige ajustes); e as propriedades especiais das expressões regulares que split aceita.</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "Tokens de um arquivo para um array",
  },
  {
    kicker: '4.7', title: "Classes wrapper", sub: "Integer, Double, autoboxing e unboxing",
    body: `
      <p class="lede"><b>Integer</b> e <b>Double</b> são classes cujos objetos guardam, cada um, um int ou um double. Elas estão em <b>java.lang</b>, então não precisam de import.</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `um novo Integer, ${M.WRAP_RUN.x}`][i])}
      <p>O <b>autoboxing</b> é a conversão automática, feita pelo compilador, de um int em um Integer, ou de um double em um Double. Acontece quando um primitivo é atribuído a uma variável da classe wrapper, ou passado a um método que espera a classe wrapper. O <b>unboxing</b> é o inverso, quando um objeto wrapper é atribuído a uma variável primitiva ou passado a um método que espera o primitivo.</p>
      <p>Objetos Integer e Double são <b>imutáveis</b>: depois de criados, não podem ser alterados. ${C("x = x + 1")} não altera o objeto a que x se refere. Ele faz o unboxing de ${M.WRAP_RUN.y}, soma 1 e faz o boxing de um Integer <b>novo</b> ${M.WRAP_RUN.x}; x agora se refere a ele, e o objeto antigo (cinza) fica intacto. y era uma cópia do valor e continua ${M.WRAP_RUN.y}.</p>
      <p>Coleções como ArrayList guardam apenas referências a objetos, e é por isso que as classes wrapper importam: um ${C("ArrayList<Integer>")} aceita ints por autoboxing e os devolve por unboxing. Dois métodos de classe transformam Strings em números:</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "desempacotado: 42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "Boxing, unboxing e um novo Integer",
  },
  {
    kicker: '4.8', title: "Métodos de ArrayList", sub: "uma lista que cresce e encolhe",
    body: `
      <p class="lede">Um <b>ArrayList</b> tem tamanho mutável: elementos podem ser adicionados e removidos, e ele cresce e encolhe conforme preciso. Ele guarda <b>referências a objetos</b>, nunca primitivos.</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old é "${M.ALIST_RUN.old}"`, `gone é "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')} constrói uma lista vazia. O <b>parâmetro de tipo</b> em ${C("ArrayList<E>")} define o tipo dos elementos e, portanto, dos parâmetros e dos valores de retorno dos métodos: ${C("ArrayList<String>")} permite que o compilador pegue, em tempo de compilação, erros que um ${C('ArrayList')} simples deixaria para o tempo de execução. ArrayList está em <b>java.util</b>: ${C("import java.util.ArrayList;")}</p>
      <p>Os índices vão de <b>0 a size() − 1</b>. Na figura, ${C('add(1, "Bo")')} move Lin e Raj para a direita para abrir espaço; ${C('set')} substitui sem mover nada e retorna o elemento substituído; ${C('remove(0)')} fecha o espaço movendo tudo para a esquerda e retorna o que removeu. A lista termina ${C(brk(M.ALIST_RUN.list))}, com size ${M.ALIST_RUN.size}.</p>
      ${methods}
      <p>O tamanho de um array é ${C('a.length')}, o de uma String é ${C('s.length()')} e o de um ArrayList é ${C('list.size()')}.</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "Adicionar, inserir, definir e remover",
  },
  {
    kicker: '4.9', title: "Percorrendo um ArrayList", sub: "e removendo sem pular elementos",
    body: `
      <p class="lede">Um ArrayList é percorrido como um array, com ${C('size()')} para o tamanho e ${C('get(i)')} para o elemento. Um percurso pode usar iteração (um laço) ou recursão (4.16).</p>
      <p>Remover durante um percurso exige cuidado. ${C('remove(i)')} move todos os elementos seguintes uma posição para a esquerda, então o próximo elemento cai no índice i, e o ${C('i++')} do laço passa por cima dele sem verificá-lo. A linha de cima remove os números pares de ${C(brk(M.SKIP_A))} indo para a frente: ${M.SKIP_F.skipped.join(' and ')} desliza para o lugar que acabou de ser verificado e nunca é examinado, e a lista termina ${C(brk(M.SKIP_F.list))}, ainda com um número par.</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `pula o próximo elemento` : '')}
      <p>Duas correções. Percorrer <b>de trás para a frente</b>: remover move apenas elementos já verificados (linha de baixo, terminando em ${C(brk(M.SKIP_B.list))}). Ou seguir para a frente, mas <b>só avançar i quando nada foi removido</b>:</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>Um índice fora do intervalo de 0 a size() − 1 lança uma <b>IndexOutOfBoundsException</b>. E mudar o tamanho de um ArrayList enquanto ele é percorrido com um laço <b>for aprimorado</b> pode lançar uma <b>ConcurrentModificationException</b>: em um laço for aprimorado, não adicione nem remova elementos.</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "Remover para a frente pula; para trás não",
  },
  {
    kicker: '4.10', title: "Algoritmos com ArrayList", sub: "inserir, excluir e duas coleções ao mesmo tempo",
    body: `
      <p class="lede">Todo algoritmo padrão com arrays (4.5) funciona em um ArrayList, com get, set e size(). Duas operações são naturais para uma lista: <b>inserir</b> e <b>excluir</b> elementos.</p>
      ${pre(M.INSERT_CODE)}
      <p>A figura mantém uma lista em ordem. Para inserir ${M.INSERT_VALS[0]} em ${C(brk(M.INSERT_START))}, i passa por todos os elementos menores que ele e para em ${M.INSERT_RUN.at[0]}; ${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)} move os maiores para a direita. ${M.INSERT_VALS[1]} é maior que tudo, então i chega a size() e ele é adicionado no final: ${C('add(size(), val)')} é permitido, já que o índice de add pode ir de 0 a size. A lista termina ${C(brk(M.INSERT_RUN.list))}.</p>
      <p>A ordem do teste importa: ${C("i < list.size()")} é verificado primeiro, então ${C('list.get(i)')} nunca é chamado com i igual a size() (avaliação em curto-circuito).</p>
      <p>Alguns algoritmos percorrem <b>várias coleções ao mesmo tempo</b>, com um índice para todas. Aqui dois arrays paralelos, ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)} e ${C(`scores = ${list(M.PAR_SCORES)}`)}, montam uma lista de quem passou:</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>Este é o formato da questão dissertativa sobre análise de dados com um ArrayList: percorrer, testar e montar ou alterar uma lista.</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "Inserir em ordem",
  },
  {
    kicker: '4.11', title: "Arrays 2D", sub: "um array de arrays",
    body: `
      <p class="lede">Um <b>array 2D</b> é armazenado como um <b>array de arrays</b>: um array externo cujos elementos são referências a arrays de linhas. Ele é criado e indexado de forma muito parecida com um array 1D, seu tamanho é fixado quando é criado e pode guardar primitivos ou referências a objetos.</p>
      ${pre(M.GRID_CODE, i => ["3 linhas de 4 zeros", '', "a mesma linha, não uma cópia", "grid[1][0] também é 5", `${G.r}`, `${G.c}`][i])}
      <p><b>[linha][coluna]</b> acessa e modifica um elemento: na prova, o primeiro índice é a linha e o segundo é a coluna. Um só par de colchetes, ${C('grid[1]')}, é uma linha inteira, um array 1D. Como é uma referência a essa linha, alterar ${C('row[0]')} altera ${C('grid[1][0]')}.</p>
      <p><b>grid.length</b> é o número de linhas, ${G.r}; <b>grid[0].length</b> é o número de colunas, ${G.c}. Os índices de linha válidos vão de 0 a ${G.r - 1}, os de coluna de 0 a ${G.c - 1}; qualquer outro lança uma ArrayIndexOutOfBoundsException. Elementos criados com new recebem os mesmos valores padrão de um array 1D.</p>
      <p>Uma lista de inicialização é uma lista de listas de linhas:</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>Só arrays 2D retangulares (todas as linhas com o mesmo tamanho) fazem parte do curso.</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "Linhas referenciadas a partir de um array externo",
  },
  {
    kicker: '4.12', title: "Percorrendo um array 2D", sub: "ordem por linhas e ordem por colunas",
    body: `
      <p class="lede">Os <b>laços aninhados</b> percorrem um array 2D: um laço escolhe uma linha ou coluna, o outro caminha ao longo dela.</p>
      <p>Na <b>ordem por linhas</b> (row-major), percorre-se cada linha por vez: o laço externo escolhe a linha. Na <b>ordem por colunas</b> (column-major), desce-se por cada coluna: o laço externo escolhe a coluna. Na grade de 1 a ${M.ORDER_RUN.row.length} da figura:</p>
      <table class="data"><tr><th>ordem</th><th>imprime</th></tr><tr><td>por linhas</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>por colunas</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>Em ambas, o índice de linha vai com ${C('g.length')} e o de coluna com ${C('g[0].length')}, e o acesso continua ${C('g[r][c]')}; muda apenas qual laço fica por fora. Outras ordens, definidas de modo único (uma coluna só, a diagonal, a borda), são laços aninhados ou simples do mesmo tipo.</p>
      <p>Com laços <b>for aprimorados</b>, a variável externa é uma linha, então seu tipo é ${C('int[]')}; a variável interna é um elemento, um ${C('int')}. Isto é sempre por linhas:</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>Como em 1D, atribuir à variável do laço for aprimorado não altera o array.</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "Ordem por linhas e por colunas",
  },
  {
    kicker: '4.13', title: "Algoritmos com arrays 2D", sub: "uma linha, uma coluna ou a grade inteira",
    body: `
      <p class="lede">Todos os algoritmos padrão se aplicam também ao 2D, sobre o array inteiro ou sobre uma linha, uma coluna ou outra parte designada dele: mínimo ou máximo, soma ou média, pelo menos um, todos, quantos, pares consecutivos, duplicatas, deslocar ou rotacionar uma linha ou coluna, e invertê-la.</p>
      <p>A figura soma cada coluna, em ordem por colunas. O array sums tem uma posição por coluna, então é criado com ${C('grid[0].length')}:</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums é ${list(M.GSUM_RUN)}` : '')}
      <p>Para uma linha, fixe o índice da linha e percorra as colunas. O máximo da linha ${C('r')} (aqui a linha 1, ${C(list(M.GSUM_G[1]))}):</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>Para uma coluna, fixe a coluna e percorra as linhas, até ${C('grid.length')}. Confundir os dois limites é o bug clássico dos arrays 2D: lança ArrayIndexOutOfBoundsException em uma grade que não é quadrada, e se esconde em uma que é, onde os dois comprimentos são iguais.</p>
      <p>Esta é a questão dissertativa sobre arrays 2D: percorrer toda ou parte de uma grade e calcular, verificar ou reorganizar.</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "A soma de cada coluna",
  },
  {
    kicker: '4.14', title: "Busca linear", sub: "verificar cada elemento em sequência",
    body: `
      <p class="lede">A <b>busca linear</b> verifica cada elemento em ordem até encontrar o valor desejado ou ter verificado todos. Funciona em um array ou em um ArrayList, ordenado ou não, e pode começar por qualquer uma das pontas.</p>
      ${pre(M.LINEAR_CODE)}
      <p>Na figura, ${C(`arr = ${list(M.LIN_A)}`)}. Procurar ${M.LIN_T[0]} retorna ${LIN[0].at} após ${LIN[0].cmp} comparações. Procurar ${M.LIN_T[1]}, que não está lá, verifica todos os ${LIN[1].cmp} elementos e retorna −1.</p>
      <p>O ${C("return -1")} fica depois do laço: uma busca só pode dizer “não encontrado” depois de verificar todos os elementos. Colocá-lo em um else dentro do laço retorna −1 já na primeira diferença.</p>
      <p>Em um <b>array 2D</b>, acesse cada linha e depois procure nessa linha:</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "Busca linear: encontrado e depois não encontrado",
  },
  {
    kicker: '4.15', title: "Ordenação por seleção e ordenação por inserção", sub: "duas maneiras de colocar uma lista em ordem",
    body: `
      <p class="lede">A ordenação por seleção e a ordenação por inserção são algoritmos de ordenação iterativos para um array ou um ArrayList. Ambas fazem crescer uma parte ordenada a partir da esquerda, um elemento por passada.</p>
      <p>A <b>ordenação por seleção</b> <b>seleciona repetidamente o menor</b> elemento da parte não ordenada e o troca para a sua posição correta e <b>final</b>, no fim da parte ordenada (ou seleciona o maior, preenchendo a partir da direita).</p>
      ${pre(M.SELECTION)}
      <p>A <b>ordenação por inserção</b> pega o próximo elemento da parte não ordenada e o <b>insere</b> na sua posição correta, mas não necessariamente final, na parte ordenada, deslocando elementos ordenados para a direita para abrir espaço (o código está na primeira página).</p>
      <p>A figura executa as duas em ${C(list(M.SORT_A))}. A ordenação por seleção sempre faz n(n − 1)/2 comparações, ${M.SEL_RUN.cmp} para ${M.SORT_A.length} elementos, seja qual for o estado inicial dos dados. A ordenação por inserção fez ${M.INS_RUN.cmp}: ela para de comparar assim que encontra o lugar da chave, então em dados já quase em ordem faz muito menos trabalho.</p>
      ${passTable}
      <p>Questões de prova costumam mostrar o array depois de algumas passadas e perguntar de qual ordenação se trata. Depois das passadas da ordenação por seleção, a parte ordenada guarda os menores valores de todo o array; depois das da ordenação por inserção, guarda os primeiros valores, em ordem.</p>
      <p>Apenas a ordenação por seleção, a ordenação por inserção e a ordenação por intercalação (4.17) fazem parte do curso.</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "Ordenação por seleção acima, ordenação por inserção abaixo",
  },
  {
    kicker: '4.16', title: "Recursão", sub: "um método que chama a si mesmo",
    body: `
      <p class="lede">Um <b>método recursivo</b> chama a si mesmo. Ele tem pelo menos um <b>caso base</b>, que encerra a recursão, e pelo menos uma <b>chamada recursiva</b>. A recursão é outra forma de repetição.</p>
      ${pre(M.SUMTO)}
      <p>Cada chamada tem <b>seu próprio conjunto de variáveis locais</b>, incluindo seus parâmetros. A figura empilha um quadro por chamada: ${C(`sumTo(${M.SUM_N})`)} chama ${C(`sumTo(${M.SUM_N - 1})`)} e espera, e assim por diante até ${C('sumTo(0)')}, o caso base, que devolve 0 sem chamar de novo. Então cada quadro à espera termina na sua vez, somando o próprio n ao que voltou: ${C(`sumTo(${M.SUM_N})`)} é ${M.SUM_RES}.</p>
      <p>Os valores dos parâmetros registram o progresso da recursão, assim como a variável de controle de um laço registra o progresso do laço. Aqui n vai ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}: cada chamada fica um passo mais perto do caso base. Uma chamada que nunca chega a um caso base recorre até o programa ficar sem memória para os quadros.</p>
      <p>Toda solução recursiva pode ser escrita de forma iterativa, e vice-versa. A mesma soma como um laço:</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES} quando n é ${M.SUM_N}` : '')}
      <p>Na prova, a recursão é lida e rastreada, não escrita: <b>escrever código recursivo está fora do curso e da prova</b>. Para rastrear uma, anote cada chamada com seus parâmetros, encontre o caso base e depois volte subindo.</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "A pilha de chamadas de sumTo(4)",
  },
  {
    kicker: '4.17', title: "Busca binária", sub: "divide um array ordenado ao meio a cada chamada",
    body: `
      <p class="lede">A <b>busca binária</b> precisa dos dados em <b>ordem</b>. Ela começa pelo elemento do meio e elimina metade do array ou ArrayList a cada chamada recursiva, até achar o valor ou ter eliminado tudo.</p>
      ${pre(M.BINARY)}
      <p>Chamada como ${C('search(a, target, 0, a.length - 1)')} sobre os ${M.BIN_A.length} valores ordenados da figura. Para ${M.BIN_T[0]}: mid é ${BIN[0].calls.map(c => c.mid).join(', then ')}, e ela devolve ${BIN[0].at} após ${BIN[0].calls.length} chamadas. Para ${M.BIN_T[1]}, que não está lá: mid é ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}, depois low passa de high e a ${BIN[1].calls.length}ª chamada devolve −1. A busca linear teria verificado ${LIN_ALL} elementos para dizer “não encontrado”.</p>
      <p>${C("(low + high) / 2")} é divisão inteira, então mid arredonda para baixo. A busca binária costuma ser mais eficiente que a busca linear: cada comparação reduz à metade o que resta. Ela pode ser escrita de forma iterativa ou recursiva:</p>
      ${pre(M.SNIP.binIter)}
      <p>A recursão pode percorrer <b>Strings, arrays e ArrayLists</b>: trate a primeira parte e deixe uma chamada recursiva tratar o resto. Este método conta os x de uma String; ${C(`countX("${M.COUNTX_S}")`)} devolve ${M.COUNTX_RUN}:</p>
      ${pre(M.SNIP.countX)}
      <p>Só a busca linear e a busca binária fazem parte do curso.</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "Busca binária, chamada por chamada",
  },
  {
    kicker: '4.17', title: "Ordenação por intercalação", sub: "dividir e depois intercalar",
    body: `
      <p class="lede">A <b>ordenação por intercalação</b> (merge sort) é um algoritmo de ordenação recursivo para um array ou ArrayList. Ela divide o array repetidamente em subarrays menores até cada um ter um elemento e depois intercala os subarrays ordenados, em ordem, no array final ordenado.</p>
      <p>Um subarray de um elemento já está ordenado: esse é o caso base. Intercalar dois subarrays ordenados só exige os elementos da frente: pegue o menor, avance e repita. A figura ordena ${C(list(M.MERGE_A))}:</p>
      <table class="data"><tr><th>etapa</th><th>subarrays</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `intercalados em grupos de ${L[0].length}` : "dividido em grupos de 1"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>Uma forma de escrevê-la (a etapa de intercalação usa um array temporário):</p>
      ${pre(M.SNIP.mergeSort)}
      <p>As questões da prova pedem o resultado de uma etapa: quais subarrays existem após a divisão, ou o que o array contém após uma dada intercalação. A ordenação por intercalação costuma ser bem mais rápida que a ordenação por seleção ou por inserção em dados grandes, ao custo do array extra. Algoritmos de ordenação além da seleção, da inserção e da intercalação estão fora do curso.</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "Ordenação por intercalação: dividir e depois intercalar",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `Um array int de ${M.COVER.length}, ordenado no próprio array por ordenação por inserção: o vermelho é a chave sendo colocada, o azul a parte ordenada.`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["comparações no total", M.COVER_SORT.cmp], ["deslocamentos no total", M.COVER_SORT.shifts]] },
  dTable: { text: "Um conjunto de dados hipotético: um registro por usuário, sem os nomes. Cada linha é um dado que o programa lê.", facts: () => [['records', M.DATA.length], ["com um valor de steps", DR.count]] },
  dBars: { text: "Os mesmos valores em um gráfico. Um gráfico ou uma tabela ajuda a planejar o algoritmo antes de escrevê-lo.", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `Ninguém com ${M.DATA_MISSING_AGE} está nos dados: não dá para tirar conclusões sobre essas pessoas, nem sobre todo mundo, a partir deles.`, facts: () => [["registros deste grupo", 0]] },
  dRead: { text: "O registro sendo lido. Os valores são acessados um de cada vez e processados: somados ao total e contados, ou ignorados se faltarem.", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["média no final", DR.avg]]; } },
  crArr: { text: "new int[5]: cinco elementos, cada um 0 até receber um valor. Índices válidos de 0 a 4.", facts: nowFacts('create') },
  crN: { text: "n = scores.length: o atributo length, fixado quando o array foi criado.", facts: () => [['scores.length', R.n], ["último índice válido", R.n - 1]] },
  crDef: { text: "Os valores padrão que new dá a cada tipo de elemento.", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "O laço com índice chega a a[i], o próprio elemento, então a[i] = a[i] * 2 altera o array.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "O laço for aprimorado dá a v uma cópia de cada elemento; b nunca muda.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "A variável do laço for aprimorado: uma cópia do elemento atual. Dobrá-la dobra só a cópia.", facts: nowFacts('trav') },
  agArr: { text: "O array a, percorrido por índice: uma vez para achar o máximo, outra para invertê-lo.", facts: nowFacts('algo') },
  agMax: { text: "max começa como a[0] e é substituído sempre que aparece um elemento maior.", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp guarda um valor durante a troca, para que a primeira atribuição não o perca.", facts: () => [["trocas para inverter", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores, preenchido a partir do arquivo com um nextInt() de cada vez.", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}: um arquivo de texto com tokens separados por espaço em branco, lidos em ordem.`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Uma variável Integer guarda uma referência a um objeto Integer (a seta), não o número em si.", facts: () => [["x no final", M.WRAP_RUN.x]] },
  wpY: { text: "Uma variável int guarda o próprio valor. O unboxing copiou 5 para ela.", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Objetos Integer. Imutáveis: x + 1 cria um novo objeto, e o antigo não muda.", facts: nowFacts('wrap') },
  alList: { text: "Um ArrayList<String>: seu tamanho muda conforme elementos são adicionados e removidos, e os elementos seguintes se deslocam.", facts: nowFacts('alist') },
  alVars: { text: "set e remove devolvem o elemento que estava no índice.", facts: () => [["set devolveu", `"${M.ALIST_RUN.old}"`], ["remove devolveu", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "Para frente: após remove(i), o próximo elemento fica em i, e i++ passa por ele sem verificar.", facts: () => [['result', brk(M.SKIP_F.list)], ["nunca verificado", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "Para trás: remove(i) só move elementos já verificados, então nenhum é pulado.", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "Uma lista mantida em ordem crescente: cada valor é adicionado no primeiro índice cujo elemento não é menor.", facts: nowFacts('insert') },
  inVal: { text: "O valor sendo inserido.", facts: () => M.INSERT_VALS.map((v, k) => [`${v} adicionado em`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "O array externo: grid.length elementos, cada um uma referência a uma linha.", facts: () => [['grid.length', G.r]] },
  grRows: { text: "Cada linha é um int[] de tamanho grid[0].length.", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1] copia a referência, então row e grid[1] são o mesmo array.", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "Ordem por linhas: o laço externo escolhe a linha; percorre cada linha da esquerda para a direita, uma após a outra.", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "Ordem por colunas: o laço externo escolhe a coluna; desce por cada coluna, uma após a outra.", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "Uma grade 3 × 4, lida descendo cada coluna.", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c] soma a coluna c.", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "Verificados um a um a partir do índice 0; os elementos descartados escurecem.", facts: nowFacts('linear') },
  lnT: { text: "O valor procurado.", facts: () => M.LIN_T.map((t, k) => [`${t}`, `devolve ${LIN[k].at} após ${LIN[k].cmp} comparações`]) },
  soSel: { text: "Ordenação por seleção: o menor elemento restante (vermelho) é trocado para o seu lugar final.", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "Ordenação por inserção: a chave (vermelho) é levantada, os elementos ordenados maiores se deslocam para a direita e ela cai no lugar.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "Um quadro por chamada, cada um com seu próprio n. As chamadas se empilham até o caso base e depois retornam na ordem inversa.", facts: nowFacts('stack') },
  stRet: { text: "O valor que uma chamada concluída devolve, entregue à chamada que espera abaixo dela.", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "Ordenado. Cada chamada compara a[mid] e descarta metade do que resta (escurecida).", facts: nowFacts('bsearch') },
  bsT: { text: "O valor procurado.", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "Ordenação por intercalação: divide até elementos isolados e depois intercala pares de trechos ordenados, subindo.", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};
