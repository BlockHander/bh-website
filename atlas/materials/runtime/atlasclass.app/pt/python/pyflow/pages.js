// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Decisões e laços", sub: "if, while e for",
    body: `
      <p class="lede">As linhas de um programa são executadas em ordem, uma depois da outra, até que algo mude o fluxo: uma <b>condição</b> que decide se um bloco é executado, ou um <b>laço</b> que executa um bloco várias vezes.</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>A figura o executa. Enquanto <code>n</code> é maior que 0, o corpo do laço é executado: <code>n % 10</code> é o último dígito, somado a <code>total</code>, e <code>n //= 10</code> descarta esse dígito. Depois de ${passes(T.digits, 3)} passadas, <code>n</code> é 0, a condição é False, e o programa segue adiante, depois do laço, para imprimir ${outLines(T.digits)[0]}, a soma dos dígitos de ${n0}.</p>
      ${tbl(['pass', "n depois dela", "total depois dela"], digitRows)}
      <p>Uma tabela como esta, uma linha por passada com o valor de cada nome, é um <b>rastreamento</b> (trace): a forma mais segura de ver o que um laço faz e de encontrar onde ele dá errado.</p>
      <p>As linhas dentro do laço são o seu <b>corpo</b>, marcado pela <b>indentação</b>: o Python não tem chaves, então a própria indentação diz quais linhas pertencem ao <code>while</code>. Quatro espaços por nível é a convenção. A linha que abre um bloco termina com dois-pontos.</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "Um laço, passada a passada",
  },
  {
    kicker: '2.1', title: "Condições", sub: "comparações, and, or, not",
    body: `
      <p class="lede">Uma <b>condição</b> é uma expressão cujo valor é <code>True</code> ou <code>False</code>. As comparações <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> e <code>&gt;=</code> dão, cada uma, um desses valores.</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> atribui e <code>==</code> compara: <code>age == 16</code> faz uma pergunta, <code>age = 16</code> associa um nome. <code>and</code> é True quando os dois lados são, <code>or</code> quando pelo menos um é, e <code>not</code> inverte um valor. <code>not</code> tem a precedência mais alta, depois <code>and</code>, depois <code>or</code>. O Python também permite comparações <b>encadeadas</b>: <code>13 &lt;= age &lt;= 19</code> significa <code>13 &lt;= age and age &lt;= 19</code>.</p>
      <p><code>and</code> e <code>or</code> fazem <b>curto-circuito</b>: param assim que a resposta é conhecida. Na linha 5, <code>age == 16</code> já é True, então <code>or</code> nunca avalia <code>age / 0</code>, e não há ZeroDivisionError: ele imprime ${bl[3]}. Colocar o teste seguro primeiro (<code>x != 0 and 10 / x &gt; 1</code>) é uma proteção comum. Eles também devolvem o operando que decidiu, nem sempre True ou False: <code>"" or "guest"</code> e <code>0 and 5</code> são ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}.</p>
      <p>Qualquer valor pode servir de condição. Os valores <b>falsy</b> contam como False: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, a string vazia e os contêineres vazios. Todo o resto é <b>truthy</b>, até a string <code>"0"</code>: a última linha imprime ${bl[4]}.</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "Condições",
  },
  {
    kicker: '2.2', title: "if, elif e else", sub: "a primeira condição verdadeira vence",
    body: `
      <p class="lede"><code>if</code> executa o seu bloco só quando a sua condição é verdadeira. <code>elif</code> (“else if”, ou “senão se”) acrescenta outro teste, feito só se todos os testes acima foram falsos, e <code>else</code> pega o que sobrar.</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>Os testes são feitos de cima para baixo, e o <b>primeiro</b> verdadeiro vence: o seu bloco é executado, e o resto da cadeia é pulado. Uma nota ${val(T.grade, 'score')} não passa em <code>score &gt;= 90</code>, passa em <code>score &gt;= 80</code> e recebe ${val(T.grade, 'grade')}; ela também é pelo menos 70, mas esse teste nunca é feito. A figura faz quatro notas descerem a escada.</p>
      ${tbl(['score', "primeiro teste verdadeiro", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>Portanto a ordem dos testes importa: com <code>score &gt;= 70</code> primeiro, toda nota aprovada receberia C. Um <code>if</code> não precisa de <code>elif</code> nem de <code>else</code>; sem <code>else</code>, nada é executado quando todos os testes são falsos. Instruções <code>if</code> separadas, ao contrário de uma cadeia <code>elif</code>, são testadas cada uma por conta própria.</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "Uma cadeia if / elif / else",
  },
  {
    kicker: '2.3', title: "Laços while", sub: "repetir até a condição ser falsa",
    body: `
      <p class="lede">Um laço <code>while</code> testa a sua condição, executa o seu corpo se a condição é verdadeira e volta a testar. Quando o teste é falso, o programa continua depois do laço.</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code> dobra a cada passada: ${dbSeq.join(', ')}. Depois de ${dbSteps} passadas ele é ${dbN}, o teste <code>n &lt;= 20</code> é falso e o laço termina. O corpo nunca é executado com <code>n</code> acima de 20, mas <code>n</code> pode acabar acima disso: o teste só acontece no início de cada passada.</p>
      <p>Cada passada deve aproximar a condição de ficar falsa. Se nada no corpo muda <code>n</code>, o laço nunca termina: um <b>laço infinito</b> (interrompa um programa em execução com Ctrl-C). Se a condição é falsa desde o início, o corpo é executado zero vezes.</p>
      <p>Use <code>while</code> quando o número de passadas não é conhecido de antemão: até o usuário digitar “quit”, até um valor ficar próximo o bastante, até os dígitos acabarem.</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "Dobrando até passar de 20",
  },
  {
    kicker: '2.4', title: "laços for e range", sub: "uma passada por item",
    body: `
      <p class="lede">Um laço <code>for</code> executa o seu corpo uma vez para cada item de uma sequência, associando a variável do laço a cada um em sequência. <code>range</code> cria uma sequência de inteiros para percorrer.</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … até stop, sem incluí-lo"], ["<code>range(start, stop)</code>", "start, start + 1, … sem incluir stop"], ["<code>range(start, stop, step)</code>", "start, start + step, …, parando antes de stop; um step negativo conta para baixo"]])}
      <p>A figura salta pelos inteiros. <code>stop</code> nunca é incluído, então <code>range(5)</code> tem exatamente 5 valores, de 0 a 4, e <code>range(a, b)</code> tem <code>b - a</code>. ${code('range(2, 11, 3)')} para em 8, pois o passo seguinte, 11, não é menor que 11. Com um passo negativo, <code>range(10, 0, -3)</code> conta para baixo enquanto estiver acima de 0.</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>Uma string também é uma sequência: <code>for ch in "abc"</code> pega os seus caracteres em ordem. Use <code>for</code> quando as passadas são conhecidas (cada item, ou <i>n</i> vezes), e <code>while</code> quando não são.</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "Acumulando", sub: "um total e uma contagem, construídos passada a passada",
    body: `
      <p class="lede">Muitos laços constroem uma resposta: um nome definido antes do laço (o <b>acumulador</b>), atualizado a cada passada e usado depois dele.</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> e <code>count</code> começam em 0. O laço visita <code>k</code> = 1 a 5; o <code>if</code> deixa passar só os ímpares, então <code>total</code> passa a ${acSeq.slice(0, -1).join(', ')}, depois ${acTotal} (${acKs.join(' + ')}) e <code>count</code> a ${acCount}. A figura mostra cada mudança de nome conforme acontece.</p>
      <p>O padrão tem três partes, e cada erro tem um sintoma clássico. Esqueça de definir o acumulador antes do laço e o primeiro <code>+=</code> levanta um NameError. Defina-o <i>dentro</i> do laço e ele recomeça a cada passada. Imprima-o dentro do laço e você obtém todos os totais parciais em vez da resposta.</p>
      <p>O valor inicial combina com a operação: 0 para uma soma ou uma contagem, 1 para um produto, <code>""</code> para montar uma string e o primeiro item (ou <code>None</code>) para um máximo.</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "Uma soma e uma contagem de números ímpares",
  },
  {
    kicker: '2.6', title: "Laços aninhados", sub: "um laço dentro de um laço",
    body: `
      <p class="lede">O corpo de um laço pode conter outro laço. O laço interno executa todas as suas passadas a cada passada do externo.</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>O laço externo define <code>row</code> como 1, 2 e 3. Para cada valor, <code>line</code> começa vazia e o laço interno acrescenta uma estrela por passada, <code>row</code> passadas no total, antes de a linha ser impressa. O range interno depende da variável externa, o que forma o triângulo; o corpo interno é executado ${rows.join(' + ')} = ${passes(T.nested, 3)} vezes no total.</p>
      <p>Com intervalos fixos a contagem se multiplica: um laço externo de 10 passadas em volta de um interno de 10 executa o corpo interno 100 vezes. Esse produto é o que torna os laços aninhados lentos em dados grandes (Capítulo 7).</p>
      <p>A indentação mostra a qual laço uma linha pertence: <code>print(line)</code> está no corpo do laço externo, mas não no do interno, então é executada uma vez por linha.</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "Um laço interno para cada linha",
  },
  {
    kicker: '2.7', title: "break e continue", sub: "saindo de um laço mais cedo",
    body: `
      <p class="lede"><code>continue</code> pula o resto da passada atual e vai para a próxima. <code>break</code> sai do laço de imediato.</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> nunca para sozinho: o <code>break</code> é a única saída. ${j0 + 1} é ímpar, mas não é múltiplo de 7; ${j0 + 2} é par, então <code>continue</code> pula o teste logo abaixo; ${outLines(T.jump)[0]} é ímpar e múltiplo de 7, então <code>break</code> encerra o laço. O Python vai para a primeira linha depois do laço.</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>Um laço pode ter um bloco <code>else</code>, que é executado só se o laço terminou sem um <code>break</code>. Aqui nenhum divisor de 2 a 6 divide 7, o laço se esgota e o <code>else</code> informa que 7 é primo. <code>break</code> e <code>continue</code> afetam apenas o laço mais interno em que estão.</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "Pulando, depois parando",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "As condições, testadas em ordem. A primeira que é verdadeira decide; as demais nunca são testadas.", facts: s => [['score', la(s).s], ["primeira verdadeira", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "nenhuma: else"]] },
  links: { text: "Se um teste é falso, passa-se ao próximo; se é verdadeiro, o seu bloco é executado e a cadeia termina.", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "Os quatro blocos. Exatamente um é executado para qualquer nota.", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "A nota sendo avaliada, descendo até a primeira condição verdadeira.", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "Os inteiros de 0 a 12, ao longo dos quais range conta.", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "Cada passo soma step ao último valor: para frente se step é positivo, para trás se é negativo.", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop: range termina antes de chegar nele, então ele nunca é um dos valores.", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
