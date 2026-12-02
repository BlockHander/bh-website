// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Valores, nomes e tipos", sub: "o que um programa manipula",
    body: `
      <p class="lede">Um programa trabalha com <b>valores</b>: números, texto, verdadeiro e falso. Em Python, todo valor é um <b>objeto</b> com um tipo, e um <b>nome</b> (uma variável) se refere a um objeto.</p>
      ${pre(T.names.code, ['', "best se refere ao mesmo 42", "um novo objeto, 43; best não mudou", '', "dois nomes, uma string"])}
      <p>A figura executa estas linhas. ${code("score = 42")} cria um objeto int 42 e associa o nome ${code('score')} a ele. ${code("best = score")} associa um segundo nome ao <i>mesmo</i> objeto: nada é copiado. ${code("score = score + 1")} calcula um novo objeto, ${val(T.names, 'score')}, e aponta ${code('score')} para ele; ${code('best')} ainda se refere a ${val(T.names, 'best')}.</p>
      <p>É isso que <code>=</code> significa em Python: a <b>atribuição associa um nome a um objeto</b>. Ela nunca muda o objeto. Ints e strings não podem ser alterados de jeito nenhum (são <b>imutáveis</b>), então para eles a diferença raramente aparece. Ela importa para listas (Capítulo 4), em que dois nomes para uma mesma lista enxergam as mudanças um do outro.</p>
      <p>Um nome é formado por letras, dígitos e sublinhados, sem começar com um dígito, e maiúsculas e minúsculas importam (${code('score')} e ${code("Nota")} são nomes diferentes). As palavras-chave do Python (${code('if')}, ${code('for')}, ${code('def')}, ${code("Verdadeiro")} …) não podem ser nomes. Por convenção, os nomes são em minúsculas com sublinhados: ${code('next_year')}.</p>
      <p>Este é o primeiro de sete capítulos de um primeiro curso universitário de programação (muitas vezes chamado de CS1), em Python 3: valores e tipos, decisões e laços, funções, listas, dicionários e arquivos, classes e exceções, e busca e ordenação. Todo programa destas páginas foi executado no Python ${PYTHON}, e as figuras reproduzem o que ele fez.</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "Nomes e objetos",
  },
  {
    kicker: '1.1', title: "Programas e erros", sub: "o interpretador executa uma linha de cada vez",
    body: `
      <p class="lede">Um programa Python é um arquivo de texto com <b>instruções</b>. O <b>interpretador</b> (o CPython, o padrão) lê o arquivo inteiro, o traduz para bytecode e executa as instruções em ordem, de cima para baixo.</p>
      <p>O código pode ser digitado no interpretador uma linha de cada vez (o <b>shell interativo</b>, com o seu prompt <code>&gt;&gt;&gt;</code>), ou salvo como um arquivo <code>.py</code> e executado por inteiro. Tudo o que vem depois de um <code>#</code> em uma linha é um <b>comentário</b>, para as pessoas; o Python o ignora.</p>
      <p>Os programas dão errado de três maneiras.</p>
      ${pre(T.syntax.code, ['', "falta :"])}
      <p>Um <b>erro de sintaxe</b> quebra as regras da linguagem. O Python o encontra ao ler o arquivo, antes de qualquer coisa ser executada: este programa para com um ${code(T.syntax.err.type)} na linha ${T.syntax.err.line + 1}, e nem a sua primeira linha chega a ser impressa.</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p>Um <b>erro em tempo de execução</b> (uma <b>exceção</b>) acontece enquanto o programa é executado. A figura executa este: as linhas antes da linha ${T.crash.err.line + 1} são executadas e impressas, depois a divisão por zero levanta ${code(T.crash.err.type)}, e o programa para com um <b>traceback</b> que indica a linha e o erro. A linha ${T.crash.code.length} nunca é executada. (O Capítulo 6 mostra como capturar uma exceção em vez disso.)</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p>Um <b>erro de lógica</b> é executado sem reclamar e dá a resposta errada: a média de 7 e 8 é 7.5, não ${outLines(T.logic)[0]}. A divisão vem antes da adição (página 1.3), então isto calculou 7 + 4.0. Só o <b>teste</b>, executar o programa com entradas cujas respostas são conhecidas, encontra um erro de lógica.</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "Uma exceção interrompe a execução",
  },
  {
    kicker: '1.2', title: "Tipos", sub: "int, float, str, bool e None",
    body: `
      <p class="lede">Todo objeto tem um <b>tipo</b>, que decide que valores ele pode guardar e o que se pode fazer com ele. <code>type(x)</code> o nomeia.</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "números inteiros, de qualquer tamanho", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "números com parte fracionária", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "texto: uma sequência de caracteres", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "valores de verdade", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "um único valor que significa “nada”", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>Um nome não tem tipo próprio; o objeto a que ele se refere tem. O Python tem <b>tipagem dinâmica</b>: o mesmo nome pode se referir a um int agora e a uma string depois, e um erro de tipo só aparece quando é executada uma linha que não consegue trabalhar com o tipo que recebe.</p>
      <p><code>n == x</code> compara valores: o int 7 é igual ao float 7.0, então <code>ok</code> é ${val(T.types, 'ok')}. Mas uma string nunca é igual a um número, então <code>s == n</code> é ${outLines(T.types)[2]}: <code>"7"</code> é um texto que por acaso parece um número.</p>
      <p>Daqui em diante, a figura escreve os valores pequenos (números, strings, <code>True</code>, <code>None</code>) direto na caixa do nome que se refere a eles, como a maioria dos diagramas faz; listas e outros objetos que podem mudar ganham caixas e setas próprias.</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "Cinco valores, quatro tipos",
  },
  {
    kicker: '1.3', title: "Aritmética", sub: '/, //, % and **',
    body: `
      <p class="lede">O Python tem sete operadores aritméticos: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (divisão), <code>//</code> (divisão inteira), <code>%</code> (resto) e <code>**</code> (potência).</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> sempre dá um float, mesmo para <code>6 / 3</code> (${ar6}). <code>//</code> conta saltos inteiros: ${code(`17 // 5`)} é ${a17.q}, e <code>%</code> dá o que sobra, ${a17.r}. Juntos, eles sempre satisfazem <code>(a // b) * b + a % b == a</code>.</p>
      <p>A figura salta ao longo da reta numérica. A divisão inteira arredonda <b>para baixo</b>, em direção ao infinito negativo, e não em direção a zero: ${code('-17 // 5')} é ${m17.q} (quatro saltos de 5 para a esquerda chegam a −20, passando de −17), e o resto é ${m17.r}, o caminho de volta até −17. Java e C dariam ${F.trunc} aqui; o Python mantém o sinal do resto igual ao do divisor.</p>
      <p><b>Precedência</b>: primeiro <code>**</code>, depois <code>*</code> <code>/</code> <code>//</code> <code>%</code>, depois <code>+</code> <code>-</code>; os de mesma precedência vão da esquerda para a direita, exceto <code>**</code>, que vai da direita para a esquerda (<code>2 ** 3 ** 2</code> é 2<sup>9</sup> = ${tower}). Assim, ${code('2 + 3 * 4 ** 2')} é 2 + 3 × 16 = ${arPrec}. Os parênteses se sobrepõem a tudo isso. Um sinal <code>-</code> tem precedência menor que <code>**</code>: <code>-2 ** 2</code> é ${neg.replace('-', '−')}.</p>
      <p>Um int e um float juntos dão um float (<code>1 + 2.0</code> é ${ar1}). <code>x += 1</code> é abreviação de <code>x = x + 1</code>, e o mesmo vale para <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code> e <code>**=</code>.</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "Divisão inteira",
  },
  {
    kicker: '1.4', title: "Floats e ints", sub: "quase, e exato",
    body: `
      <p class="lede">Um <b>float</b> é guardado em 64 bits como uma fração binária (um double IEEE 754): cerca de 15 a 17 dígitos significativos. A maioria das frações decimais, como 0.1, não tem forma binária exata, então um float é a mais próxima que existe.</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>A figura soma 0.1 e 0.2 na reta numérica e depois amplia o ponto onde a soma cai. Perto de 0.3, os doubles estão distantes 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)} um do outro. O número real 0.3 cai entre dois deles e é guardado como o menor, ${M.exact(L.near, 20)}…; os erros de arredondamento de 0.1 e 0.2 levam a soma ao ${L.isNext ? "o seguinte" : 'other'}, ${M.exact(L.sum, 20)}…, que é impresso como ${flSum}.</p>
      <p>Então ${code('0.1 + 0.2 == 0.3')} é ${flEq}. Nunca teste floats com <code>==</code>: teste se eles são próximos (${code("abs(total - 0.3) < 1e-9")} é ${flClose}, assim como <code>math.isclose(total, 0.3)</code>), e arredonde só para exibir: ${code('round(total, 2)')} dá ${flRound}. (<code>round</code> manda uma metade exata para o vizinho par: <code>round(2.5)</code>, <code>round(3.5)</code> e <code>round(-2.5)</code> são ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}.)</p>
      <p>Os ints não têm esse limite: o Python guarda todos os dígitos, por mais que sejam. ${code('2 ** 100')} é ${flBig}, exatamente. (Um float só consegue chegar perto: <code>2.0 ** 100</code> é impresso como ${code(flApprox)}, ${flApprox.split('e')[0].replace('.', '').length} desses ${flBig.length} dígitos.)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2, ampliado",
  },
  {
    kicker: '1.5', title: "Fios", sub: "caracteres em ordem, indexados dos dois lados",
    body: `
      <p class="lede">Uma <b>string</b> (<code>str</code>) é uma sequência de caracteres, escrita entre aspas simples ou duplas: <code>'Ada'</code> e <code>"Ada"</code> são a mesma string.</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> é o número de caracteres, ${stLen}. Cada caractere tem um <b>índice</b>, contado a partir de 0 na frente, então o último está em <code>len(word) - 1</code>. Um índice negativo conta a partir de trás: <code>word[-1]</code> é o último caractere. <code>word[i]</code> dá uma nova string de um caractere (o Python não tem um tipo caractere separado).</p>
      <p><code>+</code> junta duas strings (<b>concatenação</b>) e <code>*</code> repete uma: ${code("word + \"!\" * 3")} é ${stCat} (<code>*</code> primeiro, como na aritmética). Misturar uma string e um número com <code>+</code> é um erro: <code>"Age: " + 16</code> levanta um <code>TypeError</code>; converta antes, com <code>str(16)</code>.</p>
      <p>As strings são <b>imutáveis</b>: nenhuma operação altera um objeto string. A última linha tenta, e o Python se recusa: <i>${esc(errText(T.strings))}</i>. Toda operação com strings (o Capítulo 4 tem muitas outras) cria uma nova string. Um índice além do fim, como <code>word[6]</code>, levanta um <code>IndexError</code>.</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "Índices dos dois lados",
  },
  {
    kicker: '1.6', title: "Entrada e conversão", sub: "input() sempre dá uma string",
    body: `
      <p class="lede"><code>input(prompt)</code> imprime o prompt, espera o usuário digitar uma linha e apertar Enter, e devolve o que foi digitado, como uma <b>string</b>, sem a quebra de linha.</p>
      ${pre(T.input.code)}
      <p>O usuário digitou ${code(typed)}:</p>
      ${outPre(T.input)}
      <p><code>age</code> se refere à string ${val(T.input, 'age')}, não ao número, então <code>age + "1"</code> junta duas strings: ${inCat}. Para fazer aritmética, converta antes: <code>int(age)</code> é o int ${typed}, e ${code("int(age) + 1")} é ${inAdd}.</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "um int", `<code>int("16")</code> é ${cv16}; <code>int(16.9)</code> é ${cv169} e <code>int(-16.9)</code> é ${cvNeg.replace('-', '−')} (ele descarta a fração)`], ["<code>float(x)</code>", "um float", `<code>float("2.5")</code> é ${cvF}`], ["<code>str(x)</code>", "uma string", `<code>str(16)</code> é <code>${esc(cvS)}</code>`]])}
      <p>Uma string que não parece o número pedido não pode ser convertida: <code>int("16.5")</code> e <code>int("sixteen")</code> levantam um <code>ValueError</code>. Um programa de verdade verifica o que o usuário digitou, ou captura o erro (Capítulo 6).</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "O que input() devolve",
  },
  {
    kicker: '1.7', title: "Impressão e f-strings", sub: "sep, end e especificadores de formato",
    body: `
      <p class="lede"><code>print</code> escreve seus argumentos no console, separados por um espaço e seguidos de uma quebra de linha. <code>sep=</code> e <code>end=</code> mudam esses dois.</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} coloca um espaço entre eles. Com ${code("sep=\" | \"")}, essa string fica entre eles no lugar. ${code("end=\" \"")} termina a linha com um espaço em vez de uma quebra de linha, então o próximo <code>print</code> continua na mesma linha: ${fmt[2]}.</p>
      <p>Uma <b>f-string</b>, uma string com um <code>f</code> antes das aspas de abertura, coloca no texto o valor de cada expressão entre chaves. Depois de dois-pontos vem um <b>especificador de formato</b>: <code>.1f</code> mostra um float com um dígito depois do ponto, arredondado, então ${val(T.format, 'score')} aparece como ${fmt[3].split(' ').at(-1)}.</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>: três dígitos depois do ponto. <code>,</code>: vírgulas entre os milhares. <code>.0%</code>: multiplica por 100, como porcentagem. <code>5d</code>: um int, com 5 caracteres de largura, alinhado à direita.</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "O console",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "Os inteiros em uma reta numérica, um a cada cinco numerado.", facts: () => [['b', F.b]] },
  hops: { text: `a // b conta saltos inteiros de b a partir de 0 em direção a a, e para no último que não passa de a. Para um a negativo, isso é um salto além da parte inteira: a divisão inteira arredonda para baixo.`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "O salto sendo contado.", facts: s => [["saltos até agora", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b: a distância do último salto inteiro até a. Nunca é negativo quando b é positivo.", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a, o número dividido.", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "A reta numérica de 0 a 0.5.", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 e 0.2, cada um guardado como o double mais próximo dele, nenhum exatamente.", facts: () => [["0.1 é guardado como", M.exact(L.a, 22) + '…'], ["0.2 é guardado como", M.exact(L.b, 22) + '…']] },
  grid: { text: `Doubles perto de 0.3, ampliados. Cada um é um número inteiro sobre uma potência de 2; aqui eles estão distantes 2^${L.gapExp} um do outro, e nada fica entre eles.`, facts: () => L.grid.map((v, i) => [['below', "0.3 é guardado como", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `O número real 0.3, a cerca de ${Math.round(L.truthAt * 100)}% do caminho entre o double abaixo dele e o de cima, então ele é arredondado para o de baixo.`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "ainda não"]] },
  chars: { text: `A string "${M.WORD}": ${M.WORD.length} caracteres, índices de 0 a ${M.WORD.length - 1} a partir da frente e de −1 a −${M.WORD.length} a partir de trás.`, facts: () => [...M.WORD].map((c, i) => [`[${i}] or [${i - M.WORD.length}]`, c]) },
  pointer: { text: "A indexação lê um caractere e o devolve como uma nova string de comprimento 1.", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "As strings são imutáveis: atribuir a um índice é um TypeError. Crie uma nova string, como \"J\" + word[1:].", facts: () => [['error', esc(errText(T.strings))]] },
};
