// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `coluna ${R.goal[0] + 1}, linha ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Algoritmos e programação", sub: "o pseudocódigo da prova, executado linha por linha",
    body: `
<p class="lede">Um <b>algoritmo</b> é um conjunto finito de instruções que realizam uma tarefa específica. Um programa é um algoritmo escrito em uma linguagem de programação, para que um computador possa executá-lo.</p>
<p>A figura executa um programa no próprio pseudocódigo da prova. O robô (o triângulo vermelho) começa no quadrado do canto inferior esquerdo voltado para a direita e precisa chegar ao quadrado azul do objetivo em ${goalSq}. <code>GoalReached()</code> é um procedimento que devolve <code>true</code> quando o robô está no objetivo, como as questões da prova definem esses procedimentos.</p>
${pre(M.MAZE.lines)}
<p>A cada volta do laço, o robô avança se o quadrado à frente estiver livre e, caso contrário, vira à esquerda. Ele verifica o objetivo ${M.MAZE_CHECKS} vezes, avança ${M.MAZE_MOVES} quadrados e vira ${M.MAZE_TURNS} vezes. A linha vermelha no cartão é a instrução em execução.</p>
<p>Três coisas formam todo algoritmo: <b>sequência</b> (passos em ordem), <b>seleção</b> (o <code>IF</code>: quais passos executam depende de uma condição) e <b>iteração</b> (o <code>REPEAT</code>: os passos executam de novo). O mesmo algoritmo pode ser escrito em linguagem natural, em um diagrama, em pseudocódigo ou em uma linguagem de programação.</p>
<p>Os comandos do robô estão na folha de referência da prova: <code>MOVE_FORWARD()</code>, <code>ROTATE_LEFT()</code> e <code>ROTATE_RIGHT()</code> (90° no lugar) e <code>CAN_MOVE(direction)</code>, que é true se o quadrado nessa direção (esquerda, direita, frente ou trás, a partir de onde o robô está voltado) estiver livre. Um robô mandado para um quadrado bloqueado ou para fora da grade fica onde está, e o programa para.</p>
<p>Este capítulo corresponde à Grande Ideia 3 de AP Computer Science Principles, a maior da prova: <b>30–35%</b> das questões de múltipla escolha. A folha de referência, com todas as instruções usadas aqui, é fornecida na prova.</p>`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "O robô, conduzido por um laço",
  },
  {
    kicker: '3.1', title: "Variáveis e atribuição", sub: "um nome para um valor",
    body: `
<p class="lede">Uma <b>variável</b> é uma abstração dentro de um programa que guarda um valor. Ela tem espaço para um valor por vez, embora esse valor possa ser uma lista com muitos valores.</p>
<p>O <b>operador de atribuição</b> ${c('←')} muda o valor que uma variável representa. ${c("a ← expression")} avalia a expressão e depois coloca uma cópia do resultado em <code>a</code>. Uma variável guarda o valor atribuído a ela mais recentemente:</p>
${pre(M.VARS.lines.slice(0, 4), [1])}
<p>exibe ${c(M.VARS.out[0])}: a linha 2 copiou o valor 1 para <code>b</code>, e mudar <code>a</code> depois não afeta <code>b</code>.</p>
<p>O resto do programa troca <code>a</code> e <code>b</code>. Para isso é preciso uma terceira variável: ${c("a ← b")} sozinho sobrescreveria <code>a</code> antes de o valor ser salvo. Então <code>temp</code> guarda uma cópia primeiro. O programa inteiro exibe ${out(M.VARS)}.</p>
<p>As linguagens de programação oferecem <b>tipos</b> de dados: números, Booleanos, strings e listas. Alguns valores combinam mais com um tipo do que com outro: uma contagem como número, uma opção de sim ou não como Booleano, um CEP como string (nunca é somado e pode começar com 0).</p>
<p><b>Nomes significativos</b>, como <code>score</code> ou <code>canVote</code> em vez de <code>x</code>, tornam o código mais fácil de ler e dizem o que cada valor representa.</p>`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "A atribuição copia um valor",
  },
  {
    kicker: '3.2', title: "Listas e abstração de dados", sub: "muitos valores sob um só nome",
    body: `
<p class="lede">Uma <b>lista</b> é uma sequência ordenada de <b>elementos</b>. Cada elemento tem um <b>índice</b> único: na prova, o primeiro elemento está no índice 1.</p>
${pre(M.LIST.lines)}
<p>${c(M.LIST.lines[0])} cria uma lista de quatro elementos; ${c("aList ← []")} criaria uma lista vazia. ${c(M.LIST.lines[1])} atribui uma <b>cópia</b> da lista, então mudar <code>scores[1]</code> depois não afeta <code>copy</code>: o programa exibe ${out(M.LIST)}.</p>
<p>Os índices vão de 1 até o tamanho da lista. Usar qualquer outro índice, como <code>scores[5]</code> aqui, é um erro: o programa exibe uma mensagem de erro e para.</p>
<p>A <b>abstração de dados</b> dá um nome a uma coleção de dados, separando o que ela é (uma lista de notas de provas) dos detalhes concretos de como é armazenada. Um programa escrito com a lista <code>scores</code> funciona igual com quatro notas ou com quatrocentas: é mais fácil de desenvolver e manter do que um com uma variável separada para cada nota.</p>
<p>Uma lista permite tratar muitos itens relacionados como um único valor, e seus elementos podem ser de tipos diferentes. As linguagens dão nomes diferentes às listas, como <b>array</b>.</p>
<p>Uma <b>string</b> é uma sequência ordenada de caracteres, indexada do mesmo modo: em <code>"data"</code>, o caractere no índice 1 é <code>d</code>.</p>`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "Uma lista e sua cópia",
  },
  {
    kicker: '3.3', title: "Expressões matemáticas", sub: "sequência, aritmética e MOD",
    body: `
<p class="lede"><b>Sequência</b> é executar cada passo de um algoritmo na ordem em que as instruções são dadas. Uma <b>instrução de código</b> é uma parte do código de um programa que expressa uma ação a ser executada.</p>
<p>Uma <b>expressão</b> é um valor, uma variável, um operador aplicado a valores ou uma chamada a um procedimento que devolve um valor. Cada expressão é avaliada como um único valor, seguindo uma ordem de operações definida pela linguagem.</p>
<p>Os operadores aritméticos da prova são <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> e <code>MOD</code>. A divisão dá o resultado exato: ${c(M.EXPR.lines[0].slice(8, -1))} é ${c(M.EXPR.out[0])}. <code>a MOD b</code> é o <b>resto</b> da divisão de <code>a</code> por <code>b</code> (para inteiros <code>a</code> ≥ 0 e <code>b</code> &gt; 0).</p>
<p>A figura conta ${CL.a} passos em um relógio de ${CL.b} posições. Ele dá ${Math.floor(CL.a / CL.b)} voltas completas e mais ${CL.a % CL.b} passos: ${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]} voltas, e o ponteiro para em ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}.</p>
${pre(M.EXPR.lines)}
<p>A ordem das operações é a da matemática, com <code>MOD</code> no mesmo nível de <code>*</code> e <code>/</code>, calculados da esquerda para a direita. Assim, a linha 3 é 3 * 4 = 12, depois 12 MOD 5 = 2, depois 2 + 2: exibe ${c(M.EXPR.out[2])}. Os parênteses na linha 4 mudam isso para 20 MOD 5, que é ${c(M.EXPR.out[3])}. O programa exibe ${out(M.EXPR)}.</p>
<p>O código é lido por pessoas, além de computadores: nomes claros, boa organização e parênteses facilitam acompanhar os passos de um algoritmo.</p>`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `${CL.a} passos em ${CL.b} posições`,
  },
  {
    kicker: '3.4', title: "Fios", sub: "concatenação e substrings",
    body: `
<p class="lede"><b>Concatenação de strings</b> junta duas ou mais strings, uma após a outra, para formar uma nova string. Uma <b>substring</b> é uma parte de uma string existente.</p>
<p>A folha de referência da prova não tem procedimentos próprios para strings, então uma questão que usa strings descreve os que utiliza. Esta página usa dois, definidos como uma questão os definiria:</p>
<ul><li><code>concat(str1, str2)</code> devolve uma única string: <code>str1</code> seguida de <code>str2</code>.</li>
<li><code>substring(str, start, length)</code> devolve os <code>length</code> caracteres de <code>str</code> a partir do índice <code>start</code> (o primeiro caractere está no índice 1).</li></ul>
${pre(M.STR.lines)}
<p><code>word</code> passa a ser ${c(val(M.STR.vars.word))}. Seus caracteres de ${M.SUB.start} a ${M.SUB.start + M.SUB.len - 1} formam a substring: o programa exibe ${out(M.STR)}.</p>
<p>A concatenação mantém a ordem de suas entradas: <code>concat(second, first)</code> seria ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}. E nenhum dos dois procedimentos altera <code>first</code>, <code>second</code> ou <code>word</code>: cada um devolve uma nova string.</p>`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "Juntar e depois separar",
  },
  {
    kicker: '3.5', title: "Expressões booleanas", sub: "verdadeiro ou falso",
    body: `
<p class="lede">Um valor <b>Booleano</b> é <code>true</code> ou <code>false</code>.</p>
<p>Os <b>operadores relacionais</b> <code>=</code>, <code>≠</code>, <code>&gt;</code>, <code>&lt;</code>, <code>≥</code> e <code>≤</code> comparam duas variáveis, expressões ou valores e resultam em um Booleano: <code>a = b</code> é <code>true</code> se <code>a</code> e <code>b</code> são iguais e <code>false</code> caso contrário.</p>
<p>Os <b>operadores lógicos</b> combinam Booleanos. <code>NOT condition</code> é true se a condição é false. <code>condition1 AND condition2</code> é true somente se as duas são true. <code>condition1 OR condition2</code> é true se uma delas é, ou as duas. Cada operando é uma expressão Booleana ou um único valor Booleano.</p>
${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
<p>Em um país hipotético, é preciso ter pelo menos 16 anos para dirigir e pelo menos 18 para votar. A figura testa as idades ${M.AGES.join(', ')}:</p>
${pre(M.BOOL_LINES)}
<p>O programa exibe ${B0.map(b => c(b.out)).join(', ')} para elas: só ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')} pode dirigir, mas ainda não pode votar. <code>INPUT()</code> recebe um valor do usuário.</p>`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "Comparações em uma expressão lógica",
  },
  {
    kicker: '3.6–3.7', title: "Condicionais", sub: "IF, ELSE e um dentro do outro",
    body: `
<p class="lede"><b>Seleção</b> decide quais partes de um algoritmo executam, conforme uma condição seja verdadeira ou falsa.</p>
<p>Uma <b>instrução condicional</b> (um if) muda o fluxo sequencial de controle. ${c('IF(condition)')} executa seu bloco quando a condição é <code>true</code> e não faz nada quando é <code>false</code>. Com um <code>ELSE</code>, o primeiro bloco executa quando a condição é verdadeira e o segundo bloco caso contrário: exatamente um dos dois.</p>
<p><b>Condicionais aninhadas</b> são instruções condicionais dentro de instruções condicionais. Aqui, o segundo <code>IF</code> só é alcançado quando a primeira condição é falsa:</p>
${pre(M.COND_LINES)}
<p>A figura recebe ${CN.map(x => x.temp).join(', ')}. ${CN[0].temp} é maior que 30: ${c('"' + CN[0].out + '"')}, e o <code>ELSE</code> nunca executa. ${CN[1].temp} não passa no primeiro teste e passa no segundo: ${c('"' + CN[1].out + '"')}. ${CN[2].temp} não passa em nenhum: ${c('"' + CN[2].out + '"')}.</p>
<p>A ordem dos testes importa. Cada entrada segue um caminho e exibe uma palavra; ler as condições de cima para baixo, como o computador faz, dá o resultado.</p>`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "Um valor, um caminho",
  },
  {
    kicker: '3.8', title: "Iteração", sub: "REPEAT n TIMES e REPEAT UNTIL",
    body: `
<p class="lede"><b>Iteração</b> é uma parte repetida de um algoritmo. Ela se repete um número fixo de vezes ou até que uma condição seja atendida.</p>
<p>As instruções de iteração mudam o fluxo sequencial de controle ao repetir um bloco de instruções zero ou mais vezes. ${c("REPEAT n TIMES")} executa seu bloco <code>n</code> vezes. ${c("REPEAT UNTIL(condition)")} executa seu bloco repetidamente até a condição ser <code>true</code>:</p>
${pre(M.ITER.lines)}
<p>O primeiro laço dobra <code>n</code> três vezes e o programa exibe ${c(M.ITER.out[0])}. O segundo continua dobrando até <code>n</code> &gt; ${M.ITER_LIMIT}: ele verifica a condição antes de cada passagem, executa mais ${M.ITER.steps.filter(s => s.line === 8).length} passagens e exibe ${c(M.ITER.out[1])}.</p>
<p>Em <code>REPEAT UNTIL</code>, a condição é verificada <b>antes</b> de cada passagem. Se for verdadeira no início, o bloco não executa nenhuma vez. Se ela nunca puder se tornar verdadeira (aqui, se o laço multiplicasse <code>n</code> por 1), o laço nunca termina: um <b>laço infinito</b>.</p>`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n dobrando, em relação à linha de parada",
  },
  {
    kicker: '3.9', title: "Desenvolvimento de algoritmos", sub: "jeitos diferentes, mesma tarefa",
    body: `
<p class="lede">Algoritmos podem ser escritos de maneiras diferentes e ainda realizar a mesma tarefa. E algoritmos parecidos podem dar resultados diferentes.</p>
<p>A figura executa dois algoritmos lado a lado. Eles têm as mesmas instruções, com duas linhas trocadas. O A soma antes de exibir, o B exibe antes de somar: A exibe ${out(M.DEV_A)}, B exibe ${out(M.DEV_B)}.</p>
<p>Algumas instruções condicionais podem ser escritas como expressões Booleanas equivalentes, e vice-versa. Estas duas definem <code>even</code> como o resultado de <code>n</code> ser par:</p>
${pre(EVEN_IF)}
${pre(EVEN_B)}
<p>(Para <code>n</code> = ${evens.map(([n, a, b]) => `${n}, ambos dão <code>${a}</code>${a === b ? '' : " e <code>" + b + '</code>'}`).join('; for ')}.)</p>
<p>Algoritmos diferentes podem ser desenvolvidos para resolver o mesmo problema. Um novo algoritmo pode vir de uma ideia, da combinação de algoritmos existentes ou da modificação de um deles. Alguns algoritmos existentes que vale conhecer: encontrar o máximo ou o mínimo de dois ou mais números; calcular uma soma ou média; decidir se um inteiro é divisível por outro (<code>a MOD b = 0</code>); e encontrar o caminho de um robô em um labirinto.</p>
<p>Construir a partir de algoritmos corretos já existentes economiza tempo de desenvolvimento e de testes e facilita encontrar erros: as partes já são conhecidas por funcionar.</p>`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "Duas linhas trocadas, saída diferente",
  },
  {
    kicker: '3.10', title: "Operações com listas", sub: "INSERT, APPEND, REMOVE, LENGTH",
    body: `
<p class="lede">A folha de referência da prova traz um pequeno conjunto de operações com listas. INSERT e REMOVE deslocam os elementos seguintes, de modo que os índices sempre sigam 1, 2, 3 … sem lacunas.</p>
${tbl(['operation', "o que faz"], [
        [c('aList[i]'), "o elemento no índice <code>i</code>"],
        [c("x ← aList[i]"), "atribui o elemento no índice <code>i</code> a <code>x</code>"],
        [c("aList[i] ← x"), "atribui <code>x</code> ao elemento no índice <code>i</code>"],
        [c('INSERT(aList, i, value)'), "desloca para a direita os elementos nos índices ≥ <code>i</code> e coloca <code>value</code> em <code>i</code>; tamanho + 1"],
        [c('APPEND(aList, value)'), "coloca <code>value</code> no fim; tamanho + 1"],
        [c('REMOVE(aList, i)'), "remove o elemento em <code>i</code> e desloca os seguintes para a esquerda; tamanho − 1"],
        [c('LENGTH(aList)'), "o número de elementos que há agora na lista"],
      ])}
${pre(M.OPS.lines)}
<p>Depois da linha 2, a lista é ${c(val(M.OPS.steps[2].vars.pets))}; depois da linha 3, ${c(val(M.OPS.steps[3].vars.pets))}; depois da linha 4, ${c(val(M.OPS.steps[4].vars.pets))}. O programa exibe ${out(M.OPS)}: <code>"bird"</code> passou do índice 2 para o índice 1 quando <code>"cat"</code> foi removido.</p>
<p>Cada linguagem implementa os procedimentos de lista com suas próprias regras de sintaxe; na prova, são estes.</p>`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "Elementos se deslocando ao longo da lista",
  },
  {
    kicker: '3.10', title: "Percorrer uma lista", sub: "FOR EACH e busca linear",
    body: `
<p class="lede">Um <b>percurso</b> acessa os elementos de uma lista um a um. Um <b>percurso completo</b> acessa todos os elementos; um <b>percurso parcial</b>, apenas alguns.</p>
<p>${c("FOR EACH item IN aList")} atribui cada elemento da lista a <code>item</code>, em ordem, do primeiro ao último, e executa seu bloco uma vez para cada um. Este encontra o maior valor:</p>
${pre(M.MAX.lines)}
<p>O ponteiro da figura é <code>n</code>; <code>max</code> (azul) guarda o maior até agora e só é substituído quando <code>n</code> é maior. O programa exibe ${out(M.MAX)}. O mesmo padrão encontra um mínimo (com <code>&lt;</code>), uma soma (adicionando cada <code>n</code> a um total) e uma média (a soma dividida por <code>LENGTH</code>).</p>
<p>A <b>busca linear</b> (busca sequencial) verifica cada elemento em ordem até encontrar o valor desejado ou ter verificado todos. Esta está escrita como um percurso completo, então verifica todos de qualquer maneira:</p>
${pre(SEARCH)}
<p>Qualquer instrução de iteração pode percorrer uma lista: <code>REPEAT</code> com um índice que conta de 1 até <code>LENGTH(aList)</code> também funciona e pode parar no meio.</p>`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "Todos os elementos visitados, o maior guardado",
  },
  {
    kicker: '3.11', title: "Busca binária", sub: "dividir ao meio, e de novo",
    body: `
<p class="lede">A <b>busca binária</b> começa no meio de um conjunto de dados <b>ordenado</b> e elimina metade dele, depois repete na metade que sobrou, até encontrar o valor ou ter eliminado tudo.</p>
<p>A figura procura ${M.TARGET} entre ${M.SORTED.length} números ordenados. ${M.BIN.map((b, i) => `Verificação ${i + 1}: o meio do que sobrou é ${b.v}${b.v === M.TARGET ? ", encontrado" : b.v < M.TARGET ? `, pequeno demais, então tudo até ele é descartado` : `, grande demais, então ele e tudo depois dele são descartados`}`).join('. ')}. ${M.BIN.length} verificações; uma busca linear, desde o início, teria levado ${M.LINEAR}.</p>
<p>Ela só funciona porque os dados estão <b>ordenados</b>: saber que o valor do meio é pequeno demais diz que toda a metade da esquerda é pequena demais. Em dados não ordenados, a busca binária não pode ser usada.</p>
<p>Cada verificação divide o que resta ao meio, então dobrar os dados acrescenta apenas uma verificação. O máximo de verificações de que uma busca pode precisar:</p>
${tbl(["elementos ordenados", "máximo de verificações, busca binária", "máximo de verificações, busca linear"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
<p>Assim, a busca binária costuma ser muito mais eficiente que a busca linear em dados ordenados. (Como um programa específico a implementa está fora do curso; a ideia, o requisito e a contagem das verificações fazem parte dele.)</p>`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `Procurando ${M.TARGET}`,
  },
  {
    kicker: '3.12', title: "Chamar procedimentos", sub: "argumentos entram, um valor volta",
    body: `
<p class="lede">Um <b>procedimento</b> é um grupo nomeado de instruções de programação que pode ter parâmetros e valores de retorno. Outras linguagens também os chamam de métodos ou funções.</p>
<p><b>Parâmetros</b> são as variáveis de entrada de um procedimento. <b>Argumentos</b> são os valores dados a eles quando o procedimento é chamado: em ${c('rectArea(3, 4)')}, 3 é atribuído a <code>w</code> e 4 a <code>h</code>.</p>
${pre(M.CALL.lines)}
<p>Uma chamada <b>interrompe</b> a sequência: o programa executa as instruções do procedimento e depois o controle volta ao ponto logo após a chamada. ${c('RETURN(expression)')} devolve o controle imediatamente, com o valor da expressão; ${c("result ← procName(arg1, arg2)")} atribui esse valor. Aqui <code>a</code> passa a ser ${val(M.CALL.vars.a)}, <code>b</code> passa a ser ${val(M.CALL.vars.b)} e o programa exibe ${out(M.CALL)}.</p>
<p>Um procedimento pode receber zero ou mais argumentos. A folha de referência também traz dois: ${c('DISPLAY(expression)')} mostra o valor seguido de um espaço, e ${c('INPUT()')} recebe um valor do usuário e o devolve.</p>`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "Para dentro do procedimento e de volta",
  },
  {
    kicker: '3.13', title: "Desenvolver procedimentos", sub: "abstração procedural",
    body: `
<p class="lede">A <b>abstração procedural</b> dá um nome a um processo, para que ele possa ser usado sabendo apenas o que faz, não como faz.</p>
${pre(M.MOVEN.lines)}
<p>${c('moveN(n)')} move o robô <code>n</code> quadrados para a frente. Com um <b>parâmetro</b>, um só procedimento serve para qualquer distância: o mesmo código move o robô 3 quadrados e depois 2. Sem ele, o programa repetiria o laço a cada vez, mudando apenas a contagem. Uma abstração procedural extrai as características comuns desse código para generalizá-lo, e reutilizar em vez de duplicar ajuda a lidar com a complexidade. O robô termina na coluna ${M.MOVEN.robot.x + 1}, linha ${M.MOVEN.robot.y + 1}, voltado para ${M.DIRNAME[M.MOVEN.robot.dir]}.</p>
<p>Um problema grande pode ser resolvido resolvendo subproblemas menores, cada um com seu próprio procedimento. Dividir um programa em subprogramas separados chama-se <b>modularidade</b>, e procedimentos bem nomeados deixam o código mais fácil de ler.</p>
<p>Como quem chama depende apenas do que um procedimento faz, o interior dele pode ser mudado (para ficar mais rápido, mais eficiente ou usar menos memória) sem avisar ninguém que o utiliza, desde que o que ele faz continue igual.</p>
<p>Um procedimento é definido com ${c("PROCEDURE procName(parameter1, parameter2, …)")} e um bloco; com ${c('RETURN(expression)')} dentro, ele devolve um valor. <code>RETURN</code> pode aparecer em qualquer ponto do procedimento e retorna imediatamente.</p>`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "Um procedimento, duas distâncias",
  },
  {
    kicker: '3.14', title: "Bibliotecas e APIs", sub: "código que já está escrito",
    body: `
<p class="lede">Uma <b>biblioteca de software</b> contém procedimentos que podem ser usados na criação de novos programas. As bibliotecas tornam programas complexos mais simples de escrever.</p>
<p>O código existente pode vir de dentro de um projeto (código escrito antes) ou de fora dele (uma biblioteca que outra pessoa escreveu). Uma <b>API (interface de programação de aplicações)</b> é a especificação de como os procedimentos de uma biblioteca se comportam e podem ser usados: seus nomes, o que recebem e o que devolvem. Sua <b>documentação</b> é como um programador aprende esse comportamento.</p>
<p>Na figura, uma biblioteca hipotética documenta três procedimentos:</p>
${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
${pre(M.LIB_PROG)}
<p>O programa nunca vê o código deles, apenas a documentação, e exibe ${out(M.LIB)}. Quando chama um deles, o controle passa a executar dentro da biblioteca (o livro se levanta) e volta com um valor.</p>
<p>Escolher o procedimento de biblioteca certo (um cujo comportamento documentado atenda à tarefa) poupa escrever e testar o código por conta própria.</p>`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "Um programa e sua biblioteca",
  },
  {
    kicker: '3.15–3.16', title: "Valores aleatórios e simulações", sub: "RANDOM e modelos do mundo",
    body: `
<p class="lede">${c('RANDOM(a, b)')} devolve um inteiro aleatório de <code>a</code> a <code>b</code>, incluindo os dois, todos igualmente prováveis: <code>RANDOM(1, 3)</code> pode devolver 1, 2 ou 3. Assim, cada execução de um programa que a usa pode dar um resultado diferente.</p>
${pre(M.DICE.lines)}
<p>A figura lança um dado ${M.ROLLS} vezes e conta cada resultado. Uma execução deu ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}: perto de ${M.ROLLS / 6} cada, mas não exatamente, e uma segunda execução seria diferente.</p>
<p>Uma <b>simulação</b> é uma abstração de um objeto ou fenômeno mais complexo, feita com um propósito específico. Ela representa o estado variável do fenômeno com conjuntos variados de valores, e geradores de números aleatórios podem modelar a variabilidade do mundo real.</p>
<p>Construir uma significa remover detalhes e simplificar: um dado simulado nunca lasca, não cai de lado nem rola da mesa. Essas escolhas do que incluir ou deixar de fora podem dar <b>viés</b> a uma simulação.</p>
<p>As simulações imitam eventos reais para tirar conclusões, sem as restrições do mundo real. São mais úteis quando um experimento real é impraticável: grande demais, pequeno demais, rápido demais, lento demais, caro demais ou perigoso demais. Elas ajudam a formular e refinar hipóteses sobre aquilo que modelam.</p>`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `${M.ROLLS} lançamentos de RANDOM(1, 6)`,
  },
  {
    kicker: '3.17', title: "Eficiência algorítmica", sub: "tempo razoável e não razoável",
    body: `
<p class="lede">Um <b>problema</b> é uma descrição geral de uma tarefa; uma <b>instância</b> acrescenta uma entrada específica. Ordenar é um problema; ordenar a lista (2, 3, 1, 7) é uma instância.</p>
<p>Um <b>problema de decisão</b> tem resposta sim ou não (existe um caminho de A até B?). Um <b>problema de otimização</b> pede a melhor entre muitas soluções (qual é o caminho mais curto de A até B?).</p>
<p>A <b>eficiência</b> estima os recursos computacionais que um algoritmo usa, em função do tamanho de sua entrada. De modo informal, conte quantas vezes uma instrução ou grupo de instruções executa. Algoritmos corretos diferentes para o mesmo problema podem ter eficiências diferentes, como a busca linear e a binária.</p>
${tbl(["tamanho da entrada <i>n</i>", ...M.GROW.map(g => `${g.name}: ${g.tex} passos`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
<p>Algoritmos cuja contagem de passos cresce como um polinômio (constante, <i>n</i>, <i>n</i><sup>2</sup>, <i>n</i><sup>3</sup> …) executam em um tempo <b>razoável</b>. O crescimento exponencial (2<sup><i>n</i></sup>) ou fatorial é <b>não razoável</b>: cada item acrescentado dobra o trabalho, ou pior.</p>
<p>Alguns problemas não podem ser resolvidos em tempo razoável, porque não se conhece um algoritmo eficiente para eles. Achar a rota mais curta por muitas cidades, visitando cada uma uma vez, é um deles: verificar todas as rotas leva um tempo não razoável. Então se busca uma solução aproximada, usando uma <b>heurística</b>: uma abordagem que dá uma solução sem garantia de ser ótima, usada quando encontrar a solução ótima é impraticável.</p>`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "Passos em relação ao tamanho da entrada",
  },
  {
    kicker: '3.18', title: "Problemas indecidíveis", sub: "o que nenhum algoritmo consegue responder",
    body: `
<p class="lede">Um <b>problema decidível</b> é um problema de decisão para o qual um algoritmo pode dar uma resposta correta para toda entrada: “o número é par?” é um deles (<code>n MOD 2 = 0</code>).</p>
<p>Um <b>problema indecidível</b> é aquele para o qual não é possível construir um algoritmo que sempre dê uma resposta correta de sim ou não. Algumas de suas instâncias podem ser resolvidas por um algoritmo, mas nenhum algoritmo resolve todas.</p>
<p>O mais conhecido é o <b>problema da parada</b>: dados um programa qualquer e sua entrada, o programa vai terminar ou executar para sempre? Para muitas instâncias a resposta é fácil: ${c(M.HALT[0].name)} termina, e ${c("REPEAT UNTIL(false)")} sem nada que possa mudá-lo nunca termina.</p>
<p>Mas suponha que algum procedimento <code>halts(prog, input)</code> sempre respondesse corretamente. Então este procedimento poderia ser escrito:</p>
${pre(CONTRARY)}
<p>Dê a <code>contrary</code> ele mesmo como entrada. Se <code>halts</code> diz que ele termina, ele entra em laço para sempre; se <code>halts</code> diz que ele executa para sempre, ele para na hora. Qualquer resposta está errada, então não pode existir um <code>halts</code> assim. O decisor da figura acerta os três primeiros programas e não consegue responder o quarto.</p>
<p>(Dizer se um dado problema é indecidível está fora do curso; saber que esses problemas existem faz parte dele.)</p>`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "Um decisor que não pode existir",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["saída até agora", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "O programa: um laço REPEAT UNTIL em volta de um IF/ELSE. Sequência, seleção e iteração em onze linhas.", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["verificações do objetivo", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["giros à esquerda", M.MAZE_TURNS]]; } },
  grid: { text: `Uma grade ${R.w} × ${R.h}: quadrados livres, quadrados bloqueados (cinza) em que o robô não pode entrar e o objetivo (azul).`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "O robô: ele fica voltado para onde sua ponta aponta, avança um quadrado ou gira 90° no lugar.", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `coluna ${r.x + 1}, linha ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "Nove instruções, executadas em ordem: o exemplo do próprio CED, depois uma troca usando temp.", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "Cada variável guarda um valor por vez: o atribuído mais recentemente. A atribuição copia um valor para dentro dela.", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY mostra um valor seguido de um espaço.", facts: () => [["saída final", M.VARS.text]] },
  listcode: { text: "Uma lista, uma cópia dela, um elemento alterado e depois três valores exibidos.", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "A lista scores: quatro elementos nos índices 1 a 4.", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores recebeu uma cópia, então mudar scores[1] não a alterou.", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "O que os três DISPLAY mostraram.", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "Quatro expressões, cada uma exibida. MOD tem a mesma precedência que * e /.", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `Um relógio de ${CL.b} posições, de 0 a ${CL.b - 1}. Contar ${CL.a} passos a partir de 0 deixa o ponteiro em ${CL.a} MOD ${CL.b}.`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["voltas completas", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "O ponteiro: uma posição por passo, voltando a 0 depois de cada volta.", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "Duas strings unidas por concat e quatro caracteres extraídos por substring.", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "Uma string é uma sequência ordenada de caracteres, indexada a partir de 1.", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "O que DISPLAY mostrou.", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "Duas expressões relacionais, cada uma um Booleano, combinadas com NOT e AND.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "A expressão como portas lógicas: cada comparação dá true ou false; NOT inverte uma; AND exige as duas.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "Acende quando a expressão inteira é verdadeira.", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "Um IF/ELSE com um segundo IF/ELSE aninhado no seu ELSE.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "O mesmo programa como fluxograma: cada losango é uma condição, cada caixa um resultado.", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "O valor de entrada, seguindo o único caminho que suas condições escolhem.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "Exatamente uma das três instruções DISPLAY executa.", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "Um laço que executa três vezes e depois outro que executa até sua condição ser verdadeira.", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "A variável n, como uma coluna: ela dobra a cada passagem.", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `A condição de parada: o segundo laço termina quando n > ${M.ITER_LIMIT}, verificado antes de cada passagem.`, facts: () => [["passagens do segundo laço", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "n depois de cada laço.", facts: () => [['output', M.ITER.text]] },
  deva: { text: "O algoritmo A soma 2 a x e depois o exibe.", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "O algoritmo B exibe x e depois soma 2. As mesmas instruções, em outra ordem.", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "x no algoritmo A.", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "x no algoritmo B.", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "Saída de A.", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "Saída de B.", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "Uma lista construída, alterada por INSERT, APPEND e REMOVE e depois lida.", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "Os elementos se deslocam para que os índices sempre vão de 1 a LENGTH(pets).", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "O que DISPLAY mostrou.", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "Um percurso completo: cada elemento comparado com o maior até agora.", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "A lista sendo percorrida, do primeiro elemento ao último.", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n assume cada elemento em turno; max guarda o maior visto.", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums: o elemento que n guarda agora.", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "O maior valor.", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "A busca binária exige dados ordenados: assim, uma comparação descarta metade.", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["encontrado no índice", lastBin.mid]] },
  middle: { text: "O meio do que sobrou, comparado com o alvo.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["índice do meio", b.mid], ['value', b.v]]; } },
  inplay: { text: "A parte da lista que ainda pode conter o alvo.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["elementos restantes", b.hi - b.lo + 1]]; } },
  callcode: { text: "Um procedimento definido uma vez e chamado duas vezes; o valor de cada chamada é atribuído a uma variável.", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "Dentro do procedimento: os parâmetros w e h guardam os argumentos; RETURN devolve result.", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "agora não"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n): REPEAT n TIMES MOVE_FORWARD(). Chamado com 3 e depois com 2.", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `Uma grade ${R2.w} × ${R2.h}; quadrados bloqueados em cinza.`, facts: () => [['start', `coluna ${R2.x + 1}, linha ${R2.y + 1}, voltado para ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "O robô, movido por duas chamadas do mesmo procedimento.", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `coluna ${r.x + 1}, linha ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "O programa: uma lista, duas chamadas à biblioteca.", facts: () => [['output', M.LIB.text]] },
  temps: { text: "A lista passada a cada procedimento da biblioteca como argumento.", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "A biblioteca: procedimentos conhecidos por sua API (nomes, entradas, o que devolvem), com o código fora de vista.", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "Os valores que a biblioteca devolveu, exibidos.", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `Uma lista de seis contagens e ${M.ROLLS} lançamentos, cada um somando 1 à sua contagem.`, facts: s => [["lançamentos até agora", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6): um inteiro de 1 a 6, todos igualmente prováveis.", facts: s => [["este lançamento", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k] é quantas vezes k saiu.", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `A longo prazo, cada número sai cerca de ${M.ROLLS} ÷ 6 vezes em ${M.ROLLS} lançamentos; qualquer execução isolada varia.`, facts: () => [["esperado de cada", M.ROLLS / 6]] },
  grow0: { text: "Verificar cada item uma vez: os passos crescem em proporção a n. Polinomial: razoável.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "Comparar cada item com todos os itens: n² passos. Polinomial: razoável.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "Testar todos os subconjuntos: 2ⁿ passos, dobrando a cada item acrescentado. Exponencial: não razoável.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "Um procedimento que responderia “este programa termina com esta entrada?” para todo programa. Nenhum pode existir.", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "nenhum está correto" : h.halts ? 'halts' : "executa para sempre"]]; } },
  belt: { text: "Instâncias do problema da parada: algumas decidíveis isoladamente, mas nenhum algoritmo único decide todas.", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "nenhuma resposta correta" : h.halts ? 'halts' : "executa para sempre"]) },
};
