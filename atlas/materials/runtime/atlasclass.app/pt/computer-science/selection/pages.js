// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Seleção e iteração", sub: "if, while e for",
    body: `
      <p class="lede">Um programa executa suas instruções uma após a outra, em ordem. Duas coisas mudam essa ordem: a <b>seleção</b> escolhe quais instruções são executadas, e a <b>iteração</b> executa instruções de novo.</p>
      <p>O programa da figura começa com ${c(`n = ${M.FLOW.n0}`)}. Enquanto ${c('n')} não for 1, ele divide ${c('n')} ao meio se for par, ou o triplica e soma 1 se for ímpar, e conta um passo. O losango de cima é a pergunta do laço; o losango abaixo dele é a do if. A ficha vermelha é o ponto de execução, e o código ao lado acende a linha em execução.</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')} passa por ${M.FLOW_SEQ.join(', ')}. A condição do laço é verificada ${M.FLOW_TESTS} vezes: verdadeira ${M.FLOW_STEPS} vezes, depois falsa uma vez, e o programa imprime ${c(M.FLOW_STEPS)}.</p>
      <p>Este capítulo é a Unidade 2 do AP Computer Science A, 25–35% da nota de múltipla escolha: expressões booleanas e instruções if (2.1–2.6), laços while e for (2.7–2.8), os algoritmos padrão construídos com eles (2.9–2.10), laços dentro de laços (2.11) e a contagem de quantas vezes uma instrução é executada (2.12).</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "Um fluxograma e seu código",
  },
  {
    kicker: '2.1', title: "Algoritmos com seleção e repetição", sub: "os três blocos de construção",
    body: `
      <p class="lede">Todo algoritmo é construído com três coisas: <b>sequenciação</b> (passos em ordem), <b>seleção</b> (uma decisão) e <b>repetição</b> (um laço).</p>
      <p>A <b>seleção</b> acontece quando o rumo de um algoritmo depende de uma decisão verdadeira ou falsa. A <b>repetição</b> é um processo que se repete até se chegar ao resultado desejado. As duas aparecem em instruções do dia a dia: “se estiver chovendo, leve um guarda-chuva” é seleção; “mexa até o açúcar dissolver” é repetição.</p>
      <p>Os algoritmos podem ser escritos em palavras ou desenhados como um fluxograma: uma caixa para cada passo, um losango para cada decisão de verdadeiro ou falso e uma seta voltando para cima para a repetição. A figura agora escreve o mesmo algoritmo em palavras: “n é par?”, “reduza à metade”, “conte um passo”. O código diz exatamente a mesma coisa em Java.</p>
      <p>A <b>ordem</b> dos passos muda o resultado. Estes dois trechos têm as mesmas instruções:</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>O primeiro deixa ${c('x')} em ${M.ORDER.a}; o segundo, em ${M.ORDER.b}. Na figura, contar um passo depois do laço em vez de dentro dele imprimiria 1, por mais que o laço rodasse.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "O mesmo algoritmo, em palavras",
  },
  {
    kicker: '2.2', title: "Expressões booleanas", sub: "operadores relacionais",
    body: `
      <p class="lede">Uma <b>expressão booleana</b> resulta em um de dois valores, ${c('true')} ou ${c('false')}. As mais simples comparam dois valores com um <b>operador relacional</b>.</p>
      <p>${c('==')} e ${c('!=')} testam se dois valores são iguais ou diferentes. ${c('<')}, ${c('>')}, ${c('<=')} e ${c('>=')} comparam números. Com tipos primitivos como ${c('int')}, ${c('double')} e ${c('boolean')}, ${c('==')} compara os valores em si. Com tipos de referência, compara as referências: se duas variáveis se referem ao mesmo objeto (2.6).</p>
      <p>Na figura, ${c(`a`)} guarda ${R.a} e ${c('b')} assume os valores ${R.bs.join(', ')}. Cada comparação produz um bloco, vermelho para verdadeiro:</p>
      ${relTable}
      <p>${c('=')} atribui; ${c('==')} compara. Um resultado booleano pode ser guardado como qualquer outro valor: ${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "Seis comparações entre a e b",
  },
  {
    kicker: '2.3', title: "Instruções if", sub: "seleção unilateral e bilateral",
    body: `
      <p class="lede">As <b>instruções de seleção</b> mudam a execução sequencial das instruções. Uma <b>instrução if</b> executa trechos de código diferentes conforme o valor de uma expressão booleana.</p>
      <p>Uma <b>seleção unilateral</b> (um if) tem um trecho, executado só quando a condição é verdadeira:</p>
      ${pre(M.ONEWAY_CODE)}
      <p>Com ${c(`temp`)} em ${M.IFE.temps[0]}, ela imprime ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}; em ${M.IFE.temps[1]}, só ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}. A última linha vem depois do if, então sempre é executada.</p>
      <p>Uma <b>seleção bilateral</b> (um if-else) tem dois trechos: o corpo do if quando a condição é verdadeira, o corpo do else quando é falsa. Exatamente um deles é executado.</p>
      ${pre(M.IFE_CODE)}
      <p>A figura envia duas temperaturas por ele. Em ${M.IFE.temps[0]}, a ficha segue a pista verdadeira e imprime ${M.IFE_T[0][1].out.map(c).join(' ')}; em ${M.IFE.temps[1]}, a pista falsa, ${M.IFE_T[1][1].out.map(c).join(' ')}. Depois as duas imprimem ${c('done')}.</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "Um if-else: uma pista ou a outra",
  },
  {
    kicker: '2.4', title: "Seleção múltipla", sub: "if, else if, else",
    body: `
      <p class="lede">Uma <b>seleção múltipla</b> (if-else-if) testa uma série de condições em ordem. A primeira que é verdadeira executa seu trecho, e <b>no máximo um</b> trecho é executado.</p>
      ${pre(M.LADDER_CODE)}
      <p>A figura solta três notas pela cadeia. ${L.scores[0]} não passa em ${c(`score >= ${L.cuts[0]}`)}, passa em ${c(`score >= ${L.cuts[1]}`)} e é capturada: conceito ${c(`"${M.grade(L.scores[0])}"`)}. As condições abaixo nunca são verificadas. ${L.scores[1]} é capturada pelo primeiro portão, ${c(`"${M.grade(L.scores[1])}"`)}. ${L.scores[2]} não passa em nenhuma das três, então o <b>else</b> final é executado: ${c(`"${M.grade(L.scores[2])}"`)}. Sem um else final, um valor que falha em todas as condições não executa trecho nenhum.</p>
      <p>Como a primeira condição verdadeira vence, <b>a ordem importa</b>. Teste ${c(`score >= ${L.cuts[2]}`)} primeiro e ${L.scores[1]} recebe ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}: toda nota de ${L.cuts[2]} ou mais para no primeiro portão. Coloque primeiro o teste mais exigente.</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "Uma escada de condições",
  },
  {
    kicker: '2.4', title: "Instruções if aninhadas", sub: "um if dentro de um if",
    body: `
      <p class="lede">As <b>instruções if aninhadas</b> são instruções if, if-else ou if-else-if dentro de outra instrução if, if-else ou if-else-if.</p>
      ${pre(M.NEST_CODE)}
      <p>A condição interna é avaliada <b>somente se a externa for verdadeira</b>. A figura passa três pessoas por ela. Idade ${M.NEST.cases[0][0]} com habilitação passa nas duas e imprime ${c(M.NEST_T[0].at(-2).out[0])}. Idade ${M.NEST.cases[1][0]} sem ela passa no teste externo e falha no interno: ${c(M.NEST_T[1].at(-2).out[0])}. Idade ${M.NEST.cases[2][0]} falha no teste externo, então a ficha contorna a caixa inteira: ${c('hasPermit')} nem chega a ser olhado, e só ${c('done')} é impresso.</p>
      <p>As chaves decidem a qual if um else pertence. Aqui o else está dentro das chaves externas, então forma par com ${c("if (hasPermit)")}: quem tem menos de ${M.NEST.age} não recebe mensagem nenhuma sobre habilitação.</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "Um if dentro de um if",
  },
  {
    kicker: '2.5', title: "Expressões booleanas compostas", sub: "!, && and ||",
    body: `
      <p class="lede">Os <b>operadores lógicos</b> ${c('!')} (não), ${c('&&')} (e) e ${c('||')} (ou) combinam expressões booleanas em uma que também é verdadeira ou falsa.</p>
      <p>${c('!a')} é verdadeira quando ${c('a')} é falsa, e falsa caso contrário. ${c("a && b")} é verdadeira só quando as duas são verdadeiras. ${c("a || b")} é verdadeira quando ${c('a')} é verdadeira, ${c('b')} é verdadeira, ou as duas. A figura percorre todas as combinações, uma linha de cada vez:</p>
      ${truthTable}
      <p>A ordem de precedência é ${c('!')} primeiro, depois ${c('&&')}, depois ${c('||')}. Então, com ${c(`a = ${M.PREC.a}`)}, ${c(`b = ${M.PREC.b}`)}, ${c(`c = ${M.PREC.c}`)}, a expressão ${c("!a || b && c")} significa ${c("(!a) || (b && c)")}: ${c(M.PREC.val)}. Agrupá-la como ${c("(!a || b) && c")} dá ${c(M.PREC.wrong)}. Parênteses deixam a ordem clara.</p>
      <p>Os operadores relacionais vêm antes dos lógicos, então ${c("x > 0 && x < 10")} compara primeiro e combina depois: é verdadeira para todo ${c('x')} estritamente entre 0 e 10.</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "A tabela-verdade",
  },
  {
    kicker: '2.5', title: "Avaliação em curto-circuito", sub: "o lado direito pode nunca ser executado",
    body: `
      <p class="lede">Quando o operando esquerdo de ${c('&&')} ou ${c('||')} já decide o resultado, o Java não avalia o direito. Isso é a <b>avaliação em curto-circuito</b>.</p>
      <p>${c("false && anything")} é falsa, e ${c("true || anything")} é verdadeira, seja qual for o lado direito. Então o lado direito é ignorado. A figura avalia duas expressões, primeiro com ${c(`x = ${M.SHORT.xs[0]}`)}, depois com ${c(`x = ${M.SHORT.xs[1]}`)}:</p>
      ${pre(M.SHORT_EXPR)}
      <p>Com ${c(`x = ${M.SHORT.xs[0]}`)}, os dois lados das duas são executados. ${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)} é ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])} (divisão inteira), não mais que ${M.SHORT.cut}, então a primeira é ${c(M.SHORT_T[0][0].val)} e a segunda também.</p>
      <p>Com ${c(`x = ${M.SHORT.xs[1]}`)}, ${c("x != 0")} é falsa, então a primeira é ${c(M.SHORT_T[1][0].val)} de imediato; e ${c("x == 0")} é verdadeira, então a segunda é ${c(M.SHORT_T[1][1].val)} de imediato. Em nenhuma delas ${c(`${M.SHORT.k} / x`)} é executada, o que é bom: dividir um ${c('int')} por zero lança uma ${c('ArithmeticException')}.</p>
      <p>Isso faz do operando esquerdo uma proteção. Escrita ao contrário, ${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)} divide primeiro e quebra quando ${c('x')} é 0.</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "O lado direito, ignorado",
  },
  {
    kicker: '2.6', title: "Expressões booleanas equivalentes", sub: "tabelas-verdade e leis de De Morgan",
    body: `
      <p class="lede">Duas expressões booleanas são <b>equivalentes</b> se resultam no mesmo valor em todos os casos. Uma tabela-verdade, com uma linha para cada combinação de entradas, pode provar isso.</p>
      <p>As <b>leis de De Morgan</b> dão duas equivalências:</p>
      ${pre(M.DEM.map(d => `${d.l}  é equivalente a  ${d.r}`))}
      <p>Para levar um ${c('!')} para dentro de parênteses, negue cada parte e troque ${c('&&')} por ${c('||')}, ou ${c('||')} por ${c('&&')}. Na figura, cada coluna da segunda expressão desliza sobre a primeira: as cores coincidem em todas as linhas.</p>
      ${demTable}
      <p>Esquecer de trocar o operador quebra a equivalência: ${c("!(a && b)")} e ${c("!a && !b")} diferem em ${M.DEM_WRONG} das 4 linhas. Uma comparação negada inverte o operador: ${c("!(x > 5)")} é ${c("x <= 5")}. Então ${c("!(x >= 1 && x <= 10)")} é equivalente a ${c("x < 1 || x > 10")}.</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "Leis de De Morgan, empilhadas",
  },
  {
    kicker: '2.6', title: "Comparando objetos", sub: "== contra equals",
    body: `
      <p class="lede">Duas variáveis diferentes podem guardar referências ao mesmo objeto. ${c('==')} e ${c('!=')} em referências perguntam se elas se referem ao <b>mesmo objeto</b>, não se dois objetos têm o mesmo conteúdo.</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")} copia a referência, então ${c('s1')} e ${c('s2')} apontam para um objeto: ${c("s1 == s2")} é ${c(tf(M.REFS_CMP[0].v))}. ${c('s3')} se refere a um segundo objeto com as mesmas letras: ${c("s1 == s3")} é ${c(tf(M.REFS_CMP[1].v))}.</p>
      <p>As classes costumam definir um método ${c('equals')} que diz quando dois objetos contam como iguais, geralmente comparando seus atributos. O de ${c("Fio")} compara os caracteres, então ${c('s1.equals(s3)')} é ${c(tf(M.REFS_CMP[2].v))}. Compare strings com ${c('equals')}, nunca com ${c('==')}.</p>
      <p>Uma referência pode ser comparada com ${c('null')} usando ${c('==')} ou ${c('!=')}, para saber se ela se refere a algum objeto: ${c("s4 == null")} é ${c(tf(M.REFS_CMP[3].v))}. (Sobrescrever o método ${c('equals')} está fora do escopo do curso.)</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "Duas referências para um objeto",
  },
  {
    kicker: '2.7', title: "Laços while", sub: "verificar, executar, verificar de novo",
    body: `
      <p class="lede">A <b>iteração</b> é uma forma de repetição: uma instrução de iteração repete um trecho de código zero ou mais vezes, enquanto sua expressão booleana for verdadeira.</p>
      <p>Em um <b>laço while</b>, a expressão booleana é avaliada antes de cada passagem pelo corpo, inclusive a primeira. Enquanto ela for verdadeira, o corpo é executado; quando for falsa, o laço termina e o programa continua depois dele.</p>
      ${pre(M.WHILE_CODE)}
      <p>Uma <b>tabela de rastreio</b> registra as variáveis a cada vez que a condição é verificada. A figura a preenche linha por linha:</p>
      ${whileTable}
      <p>A condição é verificada ${M.WHILE_TESTS} vezes e o corpo é executado ${M.WHILE_BODY} vezes: a última verificação é a que dá falso. O laço termina com ${c(`k = ${M.WHILE_T.at(-1).k}`)}, e ${c(M.WHILE_SUM)} é impresso.</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "Um laço while, rastreado",
  },
  {
    kicker: '2.7', title: "Laços que dão errado", sub: "nunca, para sempre, um a menos",
    body: `
      <p class="lede">A maioria dos bugs de laço é de um de três tipos: o laço nunca executa, nunca para, ou executa uma vez a mais ou a menos.</p>
      <p>Se a expressão booleana for falsa na primeira vez, <b>o corpo nunca é executado</b>. ${c(M.ERR[0].code[1])} com ${c('k')} em ${M.ERR[0].k0} verifica uma vez e segue em frente (linha de cima).</p>
      <p>Um <b>laço infinito</b> acontece quando a expressão booleana sempre resulta em verdadeiro. Na linha do meio, ${c('k')} passa por ${M.ERR_R[1].ks.slice(0, 5).join(', ')}, … e nunca é 6, então ${c(M.ERR[1].code[1])} nunca se torna falsa. Um laço cujo corpo nunca altera as variáveis da sua condição faz o mesmo.</p>
      <p>Um <b>erro de off-by-one</b> é um laço que executa uma vez a mais ou uma vez a menos. Feito para imprimir de 1 a ${M.ERR[2].want}, o laço de baixo imprime ${c(M.ERR_PRINT)}: ${c(M.ERR[2].code[1])} para antes de ${M.ERR[2].want}. ${c(`k <= ${M.ERR[2].want}`)} resolve.</p>
      ${pre(M.ERR[2].code)}
      <p>Verifique um laço nas suas bordas: a primeira passagem, a última passagem e a verificação que o encerra.</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "Nunca, para sempre, um a menos",
  },
  {
    kicker: '2.8', title: "Laços for", sub: "inicialização, expressão booleana, atualização",
    body: `
      <p class="lede">Um <b>laço for</b> coloca as três partes de um laço de contagem no cabeçalho: a <b>inicialização</b>, a <b>expressão booleana</b> e a <b>atualização</b>.</p>
      ${pre(M.FOR_CODE)}
      <p>A inicialização é executada <b>uma vez</b>, antes da primeira verificação. A variável que ela define é a <b>variável de controle do laço</b>. A expressão booleana é avaliada logo depois da inicialização e de novo depois de cada atualização, até ser falsa. Em cada passagem, a atualização é executada depois do corpo inteiro e antes da próxima verificação.</p>
      <p>A ficha da figura segue inicialização → verificação → corpo → atualização → verificação …. As contagens sob cada estação: inicialização ${forCount('init')}, verificação ${forCount('test')}, corpo ${forCount('body')}, atualização ${forCount('update')}. Ele imprime ${M.FOR_T.at(-1).out.map(c).join(', ')}, cada um em sua própria linha.</p>
      <p>Um laço for pode ser reescrito como um laço while equivalente, e vice-versa:</p>
      ${pre(M.FOR_WHILE)}
      <p>Uma diferença: ${c('i')} declarada no cabeçalho do for existe só dentro do laço; declarada antes de um laço while, ainda existe depois dele.</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "Inicializar, verificar, corpo, atualizar",
  },
  {
    kicker: '2.9', title: "Dígitos e divisibilidade", sub: "% 10, / 10 and % k",
    body: `
      <p class="lede">Dois algoritmos padrão usam o operador resto: <b>desmontar um inteiro dígito por dígito</b> e testar se um inteiro é <b>divisível exatamente</b> por outro.</p>
      <p>Para um ${c("int n")} positivo, ${c("n % 10")} é o seu último dígito e ${c("n / 10")} (divisão inteira) é ${c('n')} sem esse dígito. Repita até ${c('n')} ser 0:</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>A figura descasca os dígitos de ${M.DIG.n0} da direita para a esquerda, ${M.DIG_DIGITS.slice().reverse().join(', ')}, e cada um passa por ${c('d')}.</p>
      <p>${c("a % b == 0")} é verdadeira exatamente quando ${c('a')} é divisível por ${c('b')}. ${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)} é ${M.DIV.rem[1]}, então ${M.DIV.n} é divisível por ${M.DIV.ks[1]}; ${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)} é ${M.DIV.rem[0]}, então não é divisível por ${M.DIV.ks[0]}. O mesmo teste com 2 separa pares de ímpares, como ${c("d % 2 == 1")} faz no laço.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "Separando os dígitos",
  },
  {
    kicker: '2.9', title: "Somas, médias, extremos e contagens", sub: "acumulando enquanto o laço roda",
    body: `
<p class="lede">Mais três algoritmos padrão guardam um valor acumulado em uma variável declarada <b>antes</b> do laço e atualizada <b>dentro</b> dele: uma soma, um mínimo ou máximo e uma contagem.</p>
<p>Uma <b>soma</b> começa em 0 e adiciona cada valor: ${c("sum += d")}. Para ${M.DIG.n0}, ${c('sum')} termina em ${D.sum}.</p>
<p>Uma <b>média</b> é a soma dividida pela quantidade de valores. Cuidado com a divisão inteira:</p>
${pre(M.AVG_CODE)}
<p>${c('avg')} é ${M.DIG_AVG}; ${c('avgInt')} é ${M.DIG_AVG_INT}, com a parte fracionária descartada. Faça a conversão de tipo antes de dividir, não depois.</p>
<p>Um <b>máximo</b> guarda o maior valor até agora e o substitui sempre que aparece um maior: ${c("if (d > max)")}. Aqui ${c('max')} termina em ${D.max}. Comece com o primeiro valor, ou com um valor abaixo do qual nenhum valor real pode estar: 0 funciona só porque os dígitos nunca são negativos; em geral, use ${c('Integer.MIN_VALUE')}. Um <b>mínimo</b> é a imagem espelhada: começa em ${c('Integer.MAX_VALUE')} e testa ${c('<')}; o menor dígito é ${M.DIG_MIN}.</p>
<p>Uma <b>contagem</b> de quantas vezes um critério é atendido começa em 0 e soma 1 dentro de um if: ${c("if (d % 2 == 1)")} conta os dígitos ímpares, ${D.odd} deles.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "Soma, máximo e contagem",
  },
  {
    kicker: '2.10', title: "Algoritmos com strings", sub: "inverter e contar substrings",
    body: `
<p class="lede">Algoritmos com strings percorrem um índice ao longo de uma string e pegam uma substring em cada posição: para <b>construir uma nova string</b> ou para <b>testar ou contar substrings</b> com alguma propriedade.</p>
<p>Para <b>inverter</b> uma string, coloque cada caractere na frente do que já foi construído. ${c('substring(i, i + 1)')} é o único caractere no índice ${c('i')}:</p>
${pre(M.REV_CODE)}
<p>${c('rev')} cresce ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')}. (${c("rev = rev + word.substring(i, i + 1)")} copiaria a palavra sem mudá-la.)</p>
<p>Para <b>contar</b> substrings que atendem a um critério, deslize uma janela ao longo da string e teste cada uma:</p>
${pre(M.CNT_CODE)}
<p>A janela ${c(`substring(i, i + ${M.STR.find.length})`)} olha para ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}: ${M.CNT} coincidem, então ${c('count')} é ${M.CNT}. A última janela começa no índice ${M.CNT_T.at(-1).i}, então ${c('i')} deve parar abaixo de ${c(`s.length() - ${M.STR.find.length - 1}`)}; um passo além, ${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)} ultrapassa o fim e lança uma ${c('StringIndexOutOfBoundsException')}.</p>
<p>Compare substrings com ${c('equals')}. Para <b>descobrir se</b> alguma substring tem a propriedade, o mesmo laço pode parar na primeira encontrada, ou ${c('indexOf')} devolve onde uma dada substring aparece pela primeira vez, −1 se não aparecer em lugar nenhum.</p>`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "Inverter e contar",
  },
  {
    kicker: '2.11', title: "Iteração aninhada", sub: "um laço dentro de um laço",
    body: `
<p class="lede"><b>Iteração aninhada</b> é um laço no corpo de outro laço. O laço interno executa todas as suas iterações antes de o laço externo passar para a próxima.</p>
${pre(M.GRID_CODE)}
<p>Para ${c("r = 0")}, o laço interno executa ${c('c')} de 0 até ${G.cols - 1}; depois ${c('println')} termina a linha, e só então ${c('r')} passa a 1. A figura acende a grade célula por célula, linha após linha: o corpo interno executa ${G.rows} × ${G.cols} = ${M.GRID_INNER} vezes e imprime</p>
<pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
<p>Os limites do laço interno podem depender da variável externa. Aqui o laço interno executa ${c("r + 1")} vezes, então as passagens são ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}:</p>
${pre(M.TRI.code)}
<p>${c('count')} termina em ${M.TRI.count}, um triângulo em vez de um retângulo.</p>`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "Uma grade, linha por linha",
  },
  {
    kicker: '2.12', title: "Análise informal do tempo de execução", sub: "contar quantas vezes uma instrução executa",
    body: `
<p class="lede">A <b>contagem de execuções de uma instrução</b> é o número de vezes que ela executa. Costuma-se encontrá-la de modo informal, rastreando algumas passagens e raciocinando sobre os laços.</p>
${pre(M.RT_ONE)}
<p>Com ${c('i')} de 0 até ${c("n − 1")}, ${c('count++')} executa ${c('n')} vezes. A verificação ${c("i < n")} executa ${c("n + 1")} vezes: uma a mais, para encerrar o laço.</p>
${pre(M.RT_TWO)}
<p>Em laços aninhados, cada uma das ${c('n')} passagens externas executa o laço interno ${c('n')} vezes: ${c('count++')} executa ${c("n × n")} vezes. Para ${c(`n = ${nRT}`)} isso dá ${M.countOne(nRT)} contra ${M.countTwo(nRT)}; para ${c(`n = ${M.RT.nMax}`)}, ${M.countOne(M.RT.nMax)} contra ${M.countTwo(M.RT.nMax)}. A figura cresce nos dois casos conforme ${c('n')} sobe: dobrar ${c('n')} dobra um e quadruplica o outro.</p>
<p>Conte a partir dos limites do laço. ${c("for (int i = 1; i <= n; i++)")} também executa ${c('n')} vezes; ${c("i < n")} começando em 1 executa ${c("n − 1")}; um triângulo como o da última página executa 1 + 2 + … + ${c('n')} vezes. Comparar essas contagens é a maneira de dizer que um laço é mais rápido que outro sem usar cronômetro.</p>`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n contra n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "O algoritmo como fluxograma: as caixas são passos, os losangos são decisões de verdadeiro ou falso, e a seta que volta para cima à esquerda é a repetição.", facts: () => [['decisions', "2 (laço, if)"], ["verificações de condição", M.FLOW_TESTS], ["passos contados", M.FLOW_STEPS]] },
  token: { text: "O ponto de execução: uma instrução por vez, em ordem, exceto onde uma decisão o leva por um caminho ou de volta ao topo do laço.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "As variáveis, como caixas que guardam valores. Um valor só muda quando uma instrução faz uma atribuição a ele.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n vai", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "Duas variáveis int. Compará-las lê seus valores e não muda nenhum deles.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "Cada expressão relacional resulta em um boolean: vermelho para true, sem cor para false.", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "Onde a (vermelho) e b (azul) ficam na reta numérica: < e > perguntam qual está mais à esquerda.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "Um if-else: a condição é verificada uma vez, depois exatamente um dos dois corpos executa, e os dois caminhos se encontram de novo no final.", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "A variável que a condição lê e o que já foi impresso até agora.", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "As condições, verificadas de cima para baixo. A primeira verdadeira captura o valor; as de baixo são puladas, nunca verificadas.", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "Os quatro blocos. No máximo um executa; o else só executa se nenhuma condição foi verdadeira.", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "A nota sendo avaliada e o conceito que a cadeia atribui.", facts: () => [['scores', L.scores.join(', ')], [`na ordem errada, ${L.scores[1]} recebe`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "O if externo. Quando sua condição é falsa, o token contorna tudo o que está dentro dele.", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "O if-else interno, dentro do corpo do externo. Sua condição só é avaliada quando a condição externa é verdadeira.", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "As duas variáveis e a saída.", facts: () => M.NEST.cases.map((cs, i) => [`idade ${cs[0]}, ${cs[1] ? 'permit' : "sem habilitação"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "Dois booleanos têm quatro combinações, então a tabela tem quatro linhas.", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp; é true só quando ambos são; || quando um dos dois é; ! inverte. Vermelho é true.", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "O operando da esquerda é sempre avaliado primeiro.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "O operando da direita só executa quando o da esquerda não consegue decidir a resposta. Pulá-lo aqui evita a divisão por zero.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["avaliados em &amp;&amp;", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["avaliados em ||", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "O valor da expressão inteira.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "A variável que as duas expressões testam.", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "Todas as combinações de a e b: uma tabela-verdade precisa das quatro.", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)} e ${esc(M.DEM[0].r)}: iguais em todas as linhas, portanto são equivalentes.`, facts: () => [["linhas que coincidem", `${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length} de 4`]] },
  dem2: { text: `${esc(M.DEM[1].l)} e ${esc(M.DEM[1].r)}: iguais em todas as linhas, portanto são equivalentes.`, facts: () => [["linhas que coincidem", `${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length} de 4`]] },
  vars: { text: "Cada variável guarda uma referência (a seta) ou null. s1 e s2 guardam a mesma referência.", facts: () => [["s1, s2", "objeto 1"], ['s3', "objeto 2"], ['s4', 'null']] },
  objs: { text: `Dois objetos String separados, ambos "${M.REFS.word}". == os distingue; equals não.`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "== em referências: o mesmo objeto? equals: o mesmo conteúdo?", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "As variáveis do laço: sum acumula, k conta e controla o laço.", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "O println depois do laço executa uma vez, quando a condição finalmente é falsa.", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "Uma linha a cada vez que a condição é verificada. A última linha é false: o laço termina ali.", facts: () => [['checks', M.WHILE_TESTS], ["corpo executa", M.WHILE_BODY]] },
  never: { text: "A condição é falsa na primeira verificação, então o corpo executa zero vezes.", facts: () => [["k no início", M.ERR[0].k0], ["corpo executa", 0]] },
  forever: { text: "k aumenta de 2 em 2 a partir de 1, então nunca é 6: k != 6 é sempre true e o laço nunca termina.", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k &lt; 5 é falso quando k é 5, então 5 nunca é impresso: uma passagem a menos.", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "A inicialização executa uma vez, antes de tudo, e declara a variável de controle do laço.", facts: () => [['runs', forCount('init')]] },
  forring: { text: "O laço: verificar, corpo, atualização, verificar de novo. A atualização vem depois do corpo inteiro.", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "A variável de controle do laço e a saída.", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10 é o último dígito; n / 10 o descarta. Repita até n ser 0.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "Declaradas antes do laço e atualizadas dentro dele: uma soma, um máximo e uma contagem de dígitos ímpares.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "Cada caractere vai na frente do que já foi construído: o último acaba em primeiro.", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "Uma janela de duas letras desliza; cada vez que sua substring é igual ao alvo, count aumenta.", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "Cada linha é uma passagem do laço externo; cada célula, uma passagem do interno. O laço interno termina antes de o externo avançar.", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["corpo interno executa", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print fica na mesma linha; println a termina depois de cada linha.", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "Um laço: o corpo executa n vezes.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ executa", M.countOne(n)], ["i < n verificado", M.testsOne(n)]]; } },
  rttwo: { text: "Laços aninhados: n passagens de um laço de n passagens, n × n ao todo.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ executa", M.countTwo(n)]]; } },
};
