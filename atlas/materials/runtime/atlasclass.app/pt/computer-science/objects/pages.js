// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Uso de objetos e métodos", sub: "valores, referências e os métodos que os usam",
    body: `
      <p class="lede">Uma variável é uma caixa com nome na memória. Uma variável <b>primitiva</b> guarda seu valor; uma variável de <b>referência</b> guarda a localização de um <b>objeto</b>.</p>
      ${pre(R.lines, ['', `copy ganha o seu próprio ${R.score}`, `score continua ${R.score}`, "uma referência", "a mesma referência"])}
      <p>A figura executa estas linhas. ${code("copy = score")} copia o valor ${R.score} para uma segunda caixa, então, quando ${code('copy')} vira ${R.later}, ${code('score')} fica intacta. ${code('name')} não guarda nenhum caractere: sua caixa guarda uma seta (vermelha) para um objeto String criado em outro lugar da memória. ${code("other = name")} copia a seta, não o objeto: duas setas, um objeto.</p>
      <p>Essa diferença atravessa todo o Java e este capítulo: o que uma variável guarda, o que um método recebe e devolve, o que ${code('new')} cria e por que uma String nunca muda depois de existir.</p>
      <p>Este capítulo é a Unidade 1 do AP Computer Science A, <b>Usando objetos e métodos</b>, 15–25% da nota de múltipla escolha: compilação e erros (1.1), tipos, expressões e atribuição (1.2–1.6), bibliotecas, documentação e métodos (1.7–1.11), objetos e sua criação (1.12–1.14) e Strings (1.15). As 42 questões de múltipla escolha da prova vêm com a Java Quick Reference, que lista todos os métodos de biblioteca que podem ser usados; a primeira questão dissertativa chama métodos de String.</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "Um primitivo e uma referência",
  },
  {
    kicker: '1.1', title: "Algoritmos, programas e compiladores", sub: "e os três tipos de erro",
    body: `
      <p class="lede">Um <b>algoritmo</b> é um processo passo a passo para realizar uma tarefa ou resolver um problema. Pode ser escrito em palavras, desenhado como um diagrama ou escrito como um programa.</p>
      <p>A <b>sequenciação</b> coloca os passos em ordem, e eles são executados um de cada vez: um método Java executa suas instruções de cima para baixo, a menos que algo mude o fluxo.</p>
      <p>O código pode ser escrito em qualquer editor de texto, mas a maioria dos programadores usa um <b>ambiente de desenvolvimento integrado</b> (IDE), que tem ferramentas para escrever, compilar e executar. O <b>compilador</b> verifica o código-fonte em busca de alguns erros e o traduz; o compilador do Java gera bytecode, que a Máquina Virtual Java (JVM) executa. Os erros que o compilador encontra precisam ser corrigidos antes que o programa possa rodar.</p>
      <p>A figura envia três programas pela linha, cada um com um tipo de erro.</p>
      ${pre(syn.lines, ["falta ;"])}
      <p>Um <b>erro de sintaxe</b> quebra as regras da linguagem. O compilador o encontra (${code(syn.msg)}) e nada é executado.</p>
      ${pre(exc.lines)}
      <p>Um <b>erro em tempo de execução</b> acontece enquanto o programa roda e normalmente o encerra de forma anormal. Este é uma <b>exceção</b>: um erro que o compilador não detectou, que interrompe o fluxo normal de execução (${code(exc.msg)}).</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p>Um <b>erro de lógica</b> compila e executa, mas se comporta de forma incorreta: a média de ${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')} deveria ser ${lgc.want}. Só o <b>teste</b> com dados específicos, comparando com o resultado esperado, o encontra. (Por que imprime ${lgc.out}: página 1.3.)</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "Compilar e depois executar",
  },
  {
    kicker: '1.2', title: "Variáveis e tipos de dados", sub: "int, double, boolean e referências",
    body: `
      <p class="lede">Um <b>tipo de dado</b> é um conjunto de valores e as operações sobre eles. Todo tipo é <b>primitivo</b> ou de <b>referência</b>.</p>
      <p>O curso usa três tipos primitivos, para números e valores booleanos:</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "números reais", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> or <code>false</code>", "<code>true</code>"]])}
      <p>O Java tem outros cinco tipos primitivos (<code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>char</code>); eles estão fora do curso e da prova. Tudo que não é primitivo, como uma String, é um objeto, e seu tipo é um <b>tipo de referência</b>.</p>
      <p>Uma <b>variável</b> é um local de armazenamento que guarda um valor, que pode mudar enquanto o programa roda. Toda variável tem um <b>nome</b> e um <b>tipo</b>, e uma variável de tipo primitivo guarda um valor desse tipo.</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "não compila" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>Um int cabe em um double: ${code("double w = 7;")} armazena ${M.TYPES[3].stored}. Um double não cabe em um int, então ${code("int m = 2.5;")} é um erro de compilação: <i>${M.TYPE_ERR}</i>.</p>
      <p>Escolha o tipo pelo que o valor pode ser: a contagem de alunos é um <code>int</code>, um preço ou uma média um <code>double</code>, se uma luz está acesa um <code>boolean</code>.</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "Variáveis com tipo",
  },
  {
    kicker: '1.3', title: "Saída e literais de string", sub: "print, println e sequências de escape",
    body: `
      <p class="lede"><code>System.out.print</code> e <code>System.out.println</code> exibem informações na tela. <code>println</code> depois move o cursor para uma nova linha; <code>print</code> o deixa onde está.</p>
      <p>Um <b>literal</b> é a representação em código de um valor fixo: <code>7</code>, <code>2.5</code>, <code>true</code>. Um <b>literal de string</b> é uma sequência de caracteres entre aspas duplas: <code>"CSA"</code>.</p>
      <p>Alguns caracteres não podem ser digitados diretamente entre as aspas. Uma <b>sequência de escape</b> começa com uma barra invertida e tem um significado especial. O curso usa três:</p>
      ${tbl(["sequência de escape", 'means'], [['<code>\\"</code>', "aspas duplas"], ['<code>\\\\</code>', "uma barra invertida"], ["<code>\\n</code>", "uma quebra de linha"]])}
      ${pre(M.PRINT)}
      <p>O console então mostra (a figura digita na tela):</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p>O primeiro <code>print</code> deixa o cursor depois de <code>AP </code>, então <code>CSA</code> cai na mesma linha. Na última linha, <code>\\\\</code> imprime uma barra invertida e <code>\\n</code> inicia uma nova linha no meio da string.</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "O console",
  },
  {
    kicker: '1.3', title: "Expressões aritméticas", sub: "divisão inteira, resto e precedência",
    body: `
      <p class="lede">Uma expressão aritmética combina valores numéricos, variáveis e os operadores <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> e <code>%</code>. Dois valores <code>int</code> resultam em um <code>int</code>; pelo menos um <code>double</code> resulta em um <code>double</code>.</p>
      ${pre(A.lines, A.out)}
      <p>Dividir dois ints mantém só a <b>parte inteira</b> do quociente: ${A.a} blocos formam ${A.q} grupos completos de ${A.b}. O <b>operador resto</b> <code>%</code> dá o que sobra: ${A.r}. Com um double na divisão, o resultado é o próprio quociente, ${A.out[2]}. (O curso usa <code>%</code> só com <code>a ≥ 0</code> e <code>b &gt; 0</code>.)</p>
      <p><b>Precedência</b>: <code>*</code>, <code>/</code> e <code>%</code> são aplicados antes de <code>+</code> e <code>-</code>; operadores de mesma precedência vão da esquerda para a direita; parênteses mudam o agrupamento. O compilador agrupa os valores com seus operadores assim, em tempo de compilação.</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p>Em <code>1 / 2 * 4.0</code>, <code>1 / 2</code> é uma divisão inteira e já vale ${M.idiv(1, 2)} antes de o double aparecer.</p>
      <p>Dividir um int pelo int zero lança uma <b>ArithmeticException</b> quando a linha é executada. (Dividir por zero com um double, e os valores especiais de double que isso produz, estão fora do curso.)</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "Dezessete em grupos de cinco",
  },
  {
    kicker: '1.4', title: "Instruções de atribuição e entrada", sub: "o lado direito, armazenado à esquerda",
    body: `
      <p class="lede">O <b>operador de atribuição</b> <code>=</code> avalia a expressão à sua direita até um único valor e o armazena na variável à sua esquerda.</p>
      <p>Uma variável precisa receber um valor antes de ser usada em uma expressão, e o valor deve ser de um tipo compatível. A primeira atribuição a <b>inicializa</b>. Cada atribuição seguinte substitui o valor: o antigo se perde.</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>É por isso que trocar duas variáveis exige uma terceira. Sem <code>temp</code>, <code>a = b</code> destruiria o ${M.SWAP.a} de a antes de b poder recebê-lo. A figura move cada cópia de caixa em caixa: a origem mantém o seu valor.</p>
      <p>Quando o programa roda, uma expressão é avaliada até um valor, e esse valor tem um tipo: <code>a + b</code> é um <code>int</code>, <code>a + 0.5</code> um <code>double</code>. Uma instrução como <code>count = count + 1</code> não é uma equação; ela lê count, soma 1 e guarda o resultado de volta.</p>
      <p>A uma variável de referência pode ser atribuído um novo objeto ou <code>null</code>. O literal <b><code>null</code></b> significa que a referência não está associada a nenhum objeto.</p>
      <p>Atribuições dentro de expressões, como <code>a = b = 4;</code>, estão fora do curso.</p>
      <p>A <b>entrada</b> pode ser tátil, sonora, visual ou de texto. A classe <code>Scanner</code> é uma forma de ler o texto digitado no teclado; a prova não cobra nenhuma forma específica de entrada do usuário.</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "Uma troca",
  },
  {
    kicker: '1.5', title: "Conversão de tipo (casting)", sub: "truncamento, ampliação e arredondamento",
    body: `
      <p class="lede">Os operadores de conversão <code>(int)</code> e <code>(double)</code> convertem um valor de um tipo primitivo para o outro.</p>
      <p>Converter um double para int <b>trunca</b>: os dígitos depois da vírgula decimal são cortados, então o valor se aproxima de zero, qualquer que seja o sinal.</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>Uma conversão se aplica ao valor logo depois dela. <code>(double) 7 / 2</code> converte o 7 e depois divide como doubles; <code>(double) (7 / 2)</code> faz primeiro a divisão inteira e converte o resultado, ${M.CASTEX[4][1]}.</p>
      <p>Alguns códigos <b>ampliam</b> um int para double automaticamente: em <code>1 + 2.5</code>, e quando um int é guardado em uma variável double (página 1.2).</p>
      <p>Para <b>arredondar</b> um double ao inteiro mais próximo, desloque-o meia unidade para longe de zero e depois trunque: <code>(int) (x + 0.5)</code> para <code>x</code> não negativo, <code>(int) (x - 0.5)</code> para <code>x</code> negativo.</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>A figura converte cada um destes: o vermelho trunca em direção a zero; o azul desloca meia unidade e depois trunca.</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "Truncamento e arredondamento",
  },
  {
    kicker: '1.5', title: "Faixa de valores das variáveis", sub: "estouro de inteiro e erro de arredondamento",
    body: `
      <p class="lede">Um <code>int</code> é armazenado em uma quantidade fixa de memória, ${M.INT.bytes} bytes, então tem uma faixa: de <code>Integer.MIN_VALUE</code> a <code>Integer.MAX_VALUE</code>, inclusive.</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n é ${M.ovfAfter(k)}`))}
      <p>Se uma expressão resultasse em um int fora da faixa, ocorre um <b>estouro de inteiro</b> (integer overflow). O resultado é um int dentro da faixa, mas não o valor esperado: um acima de <code>MAX_VALUE</code> é <code>MIN_VALUE</code>. A figura desenha os ints como um anel (fora de escala) com a emenda no topo. Não há mensagem de erro; o programa segue em frente com o número errado.</p>
      <p>Os doubles têm outro limite. Um double também é armazenado em uma quantidade fixa de memória, então um resultado mais preciso do que ele comporta é arredondado para o valor mais próximo que ele consegue representar: um <b>erro de arredondamento</b>.</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>Nem ${M.ROUNDOFF.a} nem ${M.ROUNDOFF.b} têm forma binária exata, e os pequenos erros aparecem na soma. Para evitar o erro de arredondamento, use valores int sempre que puder: conte dinheiro em centavos, não em reais. (Tipos decimais especiais que o evitam estão fora do curso.)</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "O anel dos ints",
  },
  {
    kicker: '1.6', title: "Operadores de atribuição composta", sub: "+=, −=, *=, /=, %=, ++ e −−",
    body: `
      <p class="lede">Um <b>operador de atribuição composta</b> faz a operação aritmética entre o valor da variável e o valor à direita e depois atribui o resultado à variável.</p>
      <p><code>score += 5</code> faz o mesmo que <code>score = score + 5</code>. O mesmo vale para <code>-=</code>, <code>*=</code>, <code>/=</code> e <code>%=</code>; <code>/=</code> em um int é divisão inteira.</p>
      <p>O operador de <b>pós-incremento</b> <code>++</code> soma 1 a uma variável numérica e a armazena; o operador de <b>pós-decremento</b> <code>--</code> subtrai 1.</p>
      ${pre(C.lines, C.vals.map(v => `score é ${v}`))}
      <p>A figura executa as linhas e guarda cada valor em uma fita. Rastreie no papel do mesmo jeito: uma linha, um novo valor.</p>
      <p>As formas prefixadas (<code>++x</code>) e os incrementos dentro de outras expressões (<code>arr[x++]</code>) estão fora do curso.</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "Uma variável, várias atribuições",
  },
  {
    kicker: '1.7–1.8', title: "Bibliotecas, APIs e comentários", sub: "usando classes que você não escreveu",
    body: `
      <p class="lede">Uma <b>biblioteca</b> é uma coleção de classes. Uma especificação de <b>interface de programação de aplicações</b> (API) diz ao programador como usá-las.</p>
      <p>Uma <b>classe</b> define um tipo de referência. As classes de biblioteca são agrupadas em <b>pacotes</b>: String e Math ficam em <code>java.lang</code>, Scanner e ArrayList em <code>java.util</code>. Classes existentes podem ser usadas para criar objetos sem ver o código delas; a documentação é o que as torna utilizáveis.</p>
      <p>Os <b>atributos</b> de uma classe são os dados relacionados a ela, guardados em variáveis: os caracteres de uma String. Seus <b>comportamentos</b> são o que suas instâncias podem fazer, ou o que pode ser feito com elas, e são definidos por <b>métodos</b>: <code>length()</code>, <code>substring</code>.</p>
      <p>Os <b>comentários</b> explicam o código ao programador original e aos outros. O compilador os ignora e eles nunca são executados. O Java tem três tipos:</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   over several lines */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>A figura tira String da estante e abre a sua documentação de <code>substring</code>.</p>
      <p>Uma <b>pré-condição</b> precisa ser verdadeira logo antes de um método rodar para que ele funcione como esperado. Não se espera que o método a verifique: chamar <code>substring</code> com <code>to</code> além do fim quebra a pré-condição, e o resultado é uma exceção, não uma resposta educada.</p>
      <p>Uma <b>pós-condição</b> precisa ser sempre verdadeira depois que o método roda. Ela descreve o resultado: o que é devolvido, ou os valores dos atributos do objeto depois.</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "A biblioteca e sua documentação",
  },
  {
    kicker: '1.9', title: "Assinaturas de métodos", sub: "parâmetros, argumentos, valores de retorno",
    body: `
      <p class="lede">Um <b>método</b> é um bloco de código com nome que só roda quando é chamado. Um <b>bloco</b> é qualquer código entre chaves.</p>
      <p><b>Abstração procedural</b>: você pode usar um método sabendo o que ele faz, sem saber como foi escrito. O cabeçalho dele diz o que você precisa:</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p>Um <b>parâmetro</b> é uma variável declarada no cabeçalho (<code>base</code>, <code>exponent</code>), usada dentro do método. A <b>assinatura do método</b> é o nome do método e a lista ordenada dos tipos dos parâmetros: <code>pow(double, double)</code>. Um método sem parâmetros tem uma lista vazia: <code>length()</code>.</p>
      <p>Um <b>argumento</b> é um valor passado quando o método é chamado. Os argumentos devem corresponder aos parâmetros em número e ordem. Eles são passados <b>por valor</b>: cada parâmetro começa como uma cópia do seu argumento. Na figura, ${P.base} e ${P.exp} viram as cópias ${P.args[0]} e ${P.args[1]}.</p>
      ${pre(P.lines, ['', P.r])}
      <p>Um método <b>não void</b> devolve um valor do seu tipo de retorno; para usá-lo, guarde-o em uma variável ou use-o em uma expressão. Um método <b>void</b> não devolve nada, então não pode fazer parte de uma expressão: <code>int x = System.out.println(5);</code> não compila.</p>
      <p>Os métodos são <b>sobrecarregados</b> quando vários têm o mesmo nome e assinaturas diferentes: <code>Math.abs(int)</code> e <code>Math.abs(double)</code>. Os argumentos decidem qual é executado.</p>
      <p>Uma chamada interrompe a sequência de instruções: as instruções do método rodam primeiro e, quando a última (ou um <code>return</code>) foi executada, o controle volta para logo depois da chamada.</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "Um método como máquina",
  },
  {
    kicker: '1.10–1.11', title: "Métodos de classe e a classe Math", sub: "métodos static e Math.random()",
    body: `
      <p class="lede">Os <b>métodos de classe</b> pertencem à classe, não a um objeto específico. O cabeçalho deles tem a palavra-chave <code>static</code>, e eles são chamados com o nome da classe e o operador ponto: <code>Math.sqrt(2.0)</code>. Dentro da classe que os define, o nome da classe pode ser omitido.</p>
      <p>A classe <b>Math</b> está em <code>java.lang</code>, então está disponível sem import, e tem só métodos de classe. A Java Quick Reference lista cinco:</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "o valor absoluto de um int"], ["<code>static double abs(double x)</code>", "o valor absoluto de um double"], ["<code>static double pow(double base, double exponent)</code>", "base elevada ao expoente"], ["<code>static double sqrt(double x)</code>", "a raiz quadrada não negativa"], ["<code>static double random()</code>", "um double ≥ 0.0 e &lt; 1.0"]])}
      <p>A faixa de <code>Math.random()</code> inclui 0.0 (um extremo <b>inclusivo</b>) e exclui 1.0 (um extremo <b>exclusivo</b>). Aritmética e conversão de tipo a levam para a faixa que você quer:</p>
      ${pre([RD.line])}
      <p>A figura faz isso em etapas. <code>* ${RD.n}</code> estica [0.0, 1.0) para [0.0, ${RD.n}.0). <code>(int)</code> trunca cada parte para 0, 1, …, ${RD.n - 1}: ${RD.n} partes iguais, portanto ${RD.n} valores igualmente prováveis. <code>+ ${RD.lo}</code> os desloca para ${RD.lo}, …, ${RD.lo + RD.n - 1}. Em geral, <code>(int) (Math.random() * count) + low</code> dá um de <code>count</code> ints começando em <code>low</code>.</p>
      <p>Seus ${RD.k} lançamentos caíram ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}: igualmente provável não significa igualmente frequente em uma execução curta.</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "Math.random(), escalado e deslocado",
  },
  {
    kicker: '1.12', title: "Objetos: instâncias de classes", sub: "o modelo e o que ele cria",
    body: `
      <p class="lede">Uma <b>classe</b> é a implementação formal, ou o modelo, dos atributos e comportamentos de um objeto. Um <b>objeto</b> é uma <b>instância</b> específica de uma classe, com seus próprios valores para esses atributos.</p>
      <p>A figura usa uma classe hipotética, Book, com dois atributos (um título e um número de páginas) e dois comportamentos (<code>getTitle()</code> e <code>getPages()</code>). Cada Book criado a partir dela tem seu próprio título e suas próprias páginas: ${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}.</p>
      <p>Classes relacionadas podem compartilhar atributos e comportamentos comuns colocando-os em uma só classe, uma <b>superclasse</b>. As classes que a estendem, as <b>subclasses</b>, aproveitam esses atributos e comportamentos sem escrevê-los de novo: uma relação de <b>herança</b>. (Projetar e escrever herança está fora do curso.)</p>
      <p>Toda classe em Java é uma subclasse da classe <b>Object</b>, e é por isso que todo objeto tem métodos como <code>toString()</code> e <code>equals</code>.</p>
      <p>Uma variável de tipo de referência guarda uma <b>referência a objeto</b>, que pode ser vista como o endereço de memória do objeto: a seta nas figuras, não o objeto.</p>
      ${pre(["Book b;", "String s;"], ["b pode guardar uma referência a um Book", "s pode guardar uma referência a uma String"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "Uma classe e seus objetos",
  },
  {
    kicker: '1.13', title: "Criação e armazenamento de objetos", sub: "new, construtores e null",
    body: `
      <p class="lede">Um objeto é criado com a palavra-chave <b><code>new</code></b> seguida de uma chamada a um dos <b>construtores</b> da classe.</p>
      <p>Um construtor tem o mesmo nome da sua classe. Sua <b>assinatura</b> é esse nome e a lista ordenada dos tipos dos parâmetros; seu cabeçalho lista os tipos e nomes dos parâmetros. A documentação do Book hipotético lista:</p>
      ${pre(M.BOOK_DOC)}
      <p>Dois construtores com assinaturas diferentes: os construtores estão <b>sobrecarregados</b>, e os argumentos decidem qual é chamado. <code>new Book("${B0.title}")</code> chama o segundo.</p>
      ${pre(M.NEWOBJ)}
      <p>A figura executa a primeira linha em ordem: <code>new</code> reserva memória para um Book; o construtor roda, e seus parâmetros definem os valores iniciais dos atributos; depois a referência ao novo objeto é guardada em <code>b</code>. Como uma chamada de método, uma chamada de construtor interrompe a sequência de instruções, e o controle volta para logo depois da chamada quando a última instrução foi executada.</p>
      <p>Os argumentos do construtor devem ser compatíveis em número e ordem com os tipos dos parâmetros, e são passados por valor: <code>new Book(${B0.pages}, "${B0.title}")</code> não compila, porque nenhum construtor recebe um int e depois uma String.</p>
      <p>Uma variável de tipo de referência guarda uma referência a objeto ou, se não há objeto, <code>null</code>: <code>c</code> não se refere a nada.</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "Chamando métodos de instância", sub: "o operador ponto e null",
    body: `
      <p class="lede">Os <b>métodos de instância</b> são chamados sobre um objeto da classe, com o nome do objeto, o operador ponto e o método: <code>b.getPages()</code>.</p>
      ${pre(M.CALL, [`p é ${B0.pages}`, 'NullPointerException'])}
      <p>A chamada segue a referência em <code>b</code> até o seu objeto, executa <code>getPages()</code> nesse objeto, e o int que ele devolve (${B0.pages}) é guardado em <code>p</code>. Outro objeto Book responderia com as suas próprias páginas.</p>
      <p><code>c</code> é <code>null</code>: não há objeto para onde seguir a seta. Chamar um método em uma referência null lança uma <b>NullPointerException</b> quando a linha é executada. Ela compila: o compilador só verifica se um Book tem um <code>getPages()</code>.</p>
      <p>Compare com o método de classe da página 1.10: <code>Math.sqrt(x)</code> é chamado na classe; <code>s.length()</code> é chamado em um objeto String, e responde só por aquela string.</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "Uma chamada por meio de uma referência",
  },
  {
    kicker: '1.15', title: "Objetos String", sub: "imutáveis; a concatenação cria novos",
    body: `
      <p class="lede">Um objeto <b>String</b> representa uma sequência de caracteres. Ele é criado a partir de um literal de string, <code>"cat"</code>, ou com o construtor, <code>new String("cat")</code>. String está em <code>java.lang</code>, disponível por padrão.</p>
      <p>Um objeto String é <b>imutável</b>: depois de criado, seus caracteres nunca mudam. Os métodos chamados em uma String não a alteram; eles devolvem um novo valor.</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v} é "${r.s}"`))}
      <p><code>+</code> e <code>+=</code> <b>concatenam</b> Strings, criando um <b>novo</b> objeto String. Na figura, <code>s = s + "s"</code> constrói "${M.CONCAT_RUN[1].s}" e faz s apontar para ele; o objeto "${M.CONCAT_RUN[0].s}" continua exatamente "${M.CONCAT_RUN[0].s}".</p>
      <p>Um primitivo concatenado com uma String é convertido em String. O <code>+</code> funciona da esquerda para a direita, então importa onde a String aparece primeiro: em <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code>, cada número é anexado como texto; em <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code>, 1 + 2 é somado primeiro, como ints.</p>
      <p>Qualquer objeto pode ser concatenado com uma String: o Java chama o método <code>toString</code> do objeto, que toda classe herda de Object e que devolve uma string representando o objeto. As subclasses costumam <b>sobrescrever</b> esse método (um método público com a mesma assinatura do da superclasse, com comportamento próprio); escrever essa sobrescrita está fora do curso.</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "A concatenação cria um novo objeto",
  },
  {
    kicker: '1.15', title: "Métodos de String", sub: "índices, length, substring, indexOf",
    body: `
      <p class="lede">Os caracteres de uma String têm <b>índices</b> de 0 até um a menos que o seu tamanho. Usar um índice fora dessa faixa lança uma <b>StringIndexOutOfBoundsException</b>.</p>
      <p>A Java Quick Reference lista estes métodos de String (e o construtor; <code>split</code> vem com os arquivos de texto, no tópico 4.6):</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "o número de caracteres"], ["<code>String substring(int from, int to)</code>", "os caracteres do índice <code>from</code> ao índice <code>to - 1</code>"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "o índice da primeira ocorrência de <code>str</code>; −1 se não for encontrada"], ["<code>boolean equals(Object other)</code>", "próxima página"], ["<code>int compareTo(String other)</code>", "próxima página"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code> é o primeiro índice deixado <b>de fora</b>, então <code>substring(from, to)</code> tem <code>to - from</code> caracteres. <code>indexOf</code> encontra só a primeira ocorrência: "NA" também começa no índice ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}.</p>
      <p>Uma string com o único caractere em <code>index</code> é <code>substring(index, index + 1)</code>.</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Peças sobre os índices",
  },
  {
    kicker: '1.15', title: "Comparando strings", sub: "equals, compareTo e não ==",
    body: `
      <p class="lede"><code>equals</code> pergunta se duas Strings têm a mesma sequência de caracteres. <code>compareTo</code> pergunta qual vem primeiro.</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code> e <code>b</code> se referem a dois objetos diferentes que guardam os mesmos caracteres. <code>a.equals(b)</code> compara os caracteres, par a par: ${CMP.out[3]}. <code>a == b</code> compara as referências, se apontam para o mesmo objeto: ${CMP.out[2]}. Compare Strings com <code>equals</code>. (A comparação de referências com <code>==</code> volta no tópico 2.6.)</p>
      <p><code>a.compareTo(other)</code> devolve um valor menor que 0 se <code>a</code> vem antes de <code>other</code>, 0 se são iguais e maior que 0 se <code>a</code> vem depois. As Strings são ordenadas com base no alfabeto: os primeiros caracteres que diferem decidem. "${CMP.a}" e "${CMP.c}" coincidem até o índice ${CMP.diff}, onde '${CMP.a[CMP.diff]}' vem depois de '${CMP.c[CMP.diff]}', então o resultado é positivo. Confie só no sinal: é só isso que a Quick Reference promete.</p>
      <p>O curso usa <code>equals</code> só para comparar uma String com outra String.</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "Mesmos caracteres, objetos diferentes",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "Cada variável é uma caixa na memória com um nome e um tipo. As caixas int guardam seus valores; as caixas String guardam referências.", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "O objeto String: seus caracteres ficam aqui, não em nenhuma variável.", facts: () => [['characters', `"${R.name}"`], ["referências a ele", "name e other"]] },
  refs: { text: "Uma referência é desenhada como uma seta. other = name copia a seta, então as duas variáveis se referem ao mesmo objeto.", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "Um valor primitivo passando de caixa em caixa: a atribuição o copia, e a caixa de onde ele veio mantém o seu.", facts: () => [['copied', R.score], ["depois copy recebe", R.later]] },
  pipeline: { text: "O código-fonte é compilado em bytecode, que a Máquina Virtual Java executa. Um erro interrompe o programa onde é encontrado.", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "O compilador verifica o código contra as regras da linguagem. Um erro de sintaxe é pego aqui e precisa ser corrigido antes de qualquer execução.", facts: () => [['catches', "erros de sintaxe"], ['message', syn.msg]] },
  jvm: { text: "A JVM executa o programa. Um erro em tempo de execução, como uma exceção, o interrompe aqui, de forma anormal.", facts: () => [['catches', "erros em tempo de execução"], ['message', exc.msg]] },
  program: { text: "Três programas, cada um com um tipo de erro: de sintaxe, em tempo de execução, de lógica.", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `${a.pass + 1} de 3`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "Cinco variáveis de três tipos primitivos. Um tipo é um conjunto de valores: uma caixa int recebe inteiros, uma caixa double números reais, uma caixa boolean true ou false.", facts: () => M.TYPES.map(t => [t.line, t.error ? "erro de compilação" : t.stored]) },
  literal: { text: "Um literal: o valor como escrito no código. Um literal int se amplia para uma variável double; um literal double não cabe em uma variável int.", facts: () => [["7 em um double", M.TYPES[3].stored], ["2.5 em um int", "erro de compilação"]] },
  console: { text: "O console. print deixa o cursor depois do que imprimiu; println o move para uma nova linha. Sequências de escape: \\\" \\\\ \\n.", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `${A.a} blocos distribuídos em grupos de ${A.b}: os grupos completos são ${A.a} / ${A.b}, os blocos que sobram são ${A.a} % ${A.b}.`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `Com um double na divisão, os blocos que sobram contam como uma fração de um grupo: ${A.r} de ${A.b}.`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "Três variáveis int. Cada atribuição substitui o valor de uma caixa; o valor antigo se perde.", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "O valor do lado direito, copiado para a variável da esquerda.", facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: "A reta numérica, com os ints nas marcas.", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}, arredondado ${M.round(x)}`]) },
  double: { text: "O double antes da conversão.", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int) corta os dígitos depois da vírgula decimal: os valores positivos descem, os negativos sobem. Sempre em direção a zero.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "Some 0.5 (subtraia, se x for negativo) e depois trunque: o inteiro mais próximo.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `Todos os ints, em ordem, como um anel (fora de escala): ${M.INT.bytes} bytes guardam os valores de MIN_VALUE a MAX_VALUE. Somar 1 a MAX_VALUE cruza a emenda.`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n, somando um de cada vez. Depois de MAX_VALUE, ele volta para MIN_VALUE: um estouro de inteiro, sem nenhum erro.", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "Uma variável int, alterada por cada atribuição composta.", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "O valor de score depois de cada linha, em ordem.", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y significa x = x op y: a operação aritmética sobre o valor antigo e depois a atribuição.", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "Classes agrupadas em pacotes. As classes de java.lang, como String e Math, estão disponíveis por padrão.", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "Documentação de um comentário Javadoc: o que substring faz, sua pré-condição e sua assinatura. O bastante para usá-la sem ver o código.", facts: () => [['signature', 'substring(int, int)'], ['returns', "uma nova String"]] },
  pow: { text: "Math.pow: dois parâmetros double e um double devolvido. Seus argumentos int são ampliados para os parâmetros double.", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println é void: ela imprime e não devolve nada para guardar.", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r guarda o valor que a chamada devolveu.", facts: () => [['r', P.r]] },
  args: { text: "Os argumentos. Cada parâmetro começa como uma cópia do seu argumento: passagem por valor.", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "O valor de retorno, do tipo de retorno do método, double.", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "A faixa de Math.random(), esticada pela multiplicação, cortada por (int) em números inteiros, deslocada pela soma.", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k} lançamentos. Cada valor ocupa uma parte igual da faixa, então todos são igualmente prováveis.`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "Um lançamento: um double aleatório, levado pela expressão até o seu int.", facts: () => [["chance de cada valor", `1 em ${RD.n}`]] },
  class: { text: "A classe: um modelo que nomeia os atributos que todo Book tem e os comportamentos que todo Book pode ter. Hipotética.", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object, a superclasse de toda classe em Java.", facts: () => [["Book é uma", "subclasse de Object"]] },
  instances: { text: "Objetos: instâncias de Book, cada uma com seus próprios valores de atributos.", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Variáveis de referência do tipo Book: b vai guardar uma referência; c guarda null.", facts: () => [['b', "uma referência"], ['c', 'null']] },
  nobj: { text: "O objeto que new criou. O construtor definiu seus atributos a partir dos parâmetros.", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "A referência ao novo objeto, guardada em b por último.", facts: () => [['b', "→ o objeto Book"]] },
  nargs: { text: "Os argumentos do construtor, copiados para os parâmetros em ordem: uma String e depois um int.", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b se refere a um Book; c é null.", facts: () => [['b', "→ um Book"], ['c', 'null']] },
  cobj: { text: "O objeto a que b se refere. Seu getPages() responde com as suas próprias páginas.", facts: () => [['pages', B0.pages]] },
  cref: { text: "A chamada segue esta seta até o objeto.", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p guarda o int que getPages() devolveu.", facts: () => [['p', B0.pages]] },
  callpt: { text: "A chamada de método viaja pela referência. A partir de c não há por onde viajar: NullPointerException.", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "O int devolvido, copiado para p.", facts: () => [['value', B0.pages]] },
  svars: { text: "As variáveis String guardam referências, não caracteres.", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "Objetos String. Cada concatenação criou um novo; nenhum foi alterado.", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s passou a apontar para o novo objeto; o antigo não mudou, e nenhuma variável aqui se refere mais a ele.", facts: () => [["s antes", `"${M.CONCAT_RUN[0].s}"`], ["s depois", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}": ${M.WORD.length} caracteres nos índices de 0 a ${M.WORD.length - 1}.`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf desliza o texto ao longo da string e para no primeiro lugar em que há correspondência; se nunca houver, −1.", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from é o primeiro índice incluído; to é o primeiro índice deixado de fora.", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "Duas variáveis String que guardam referências a dois objetos diferentes.", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "Dois objetos com os mesmos caracteres. equals compara os caracteres; == compara qual é o objeto.", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo compara caractere por caractere; a primeira diferença decide a ordem.`, facts: () => [["primeira diferença", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "As referências. a == b é true só quando as duas setas apontam para o mesmo objeto.", facts: () => [["mesmo objeto", 'no']] },
};
