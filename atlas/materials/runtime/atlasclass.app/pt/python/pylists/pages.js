// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Listas, tuplas e strings", sub: "sequências, e dois nomes para uma mesma lista",
    body: `
      <p class="lede">Uma <b>lista</b> guarda uma sequência de valores em ordem, escrita entre colchetes. Ao contrário de um int ou de uma string, uma lista pode <b>mudar</b>: itens podem ser acrescentados, removidos e substituídos, e ela continua sendo a mesma lista.</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> não copia a lista. Faz <code>b</code> se referir ao mesmo objeto lista que <code>a</code>, então <code>b.append(4)</code> muda a única lista que os dois nomes veem: a figura desenha duas setas para dentro dela. Dois nomes para um mesmo objeto são <b>aliases</b> (apelidos).</p>
      <p><code>a[:]</code> é uma fatia da lista inteira (página 4.1), que cria uma nova lista com os mesmos itens. <code>c</code> se refere a essa cópia, então acrescentar 5 a ela deixa <code>a</code> em paz. <code>list(a)</code> e <code>a.copy()</code> fazem o mesmo tipo de cópia.</p>
      <p>Uma <b>tupla</b> (página 4.4) é uma sequência que não pode mudar, e uma <b>string</b> é uma sequência de caracteres que também não pode mudar. As três compartilham indexação, fatiamento, <code>len</code>, <code>in</code> e <code>for</code>.</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "Dois nomes, uma lista",
  },
  {
    kicker: '4.1', title: "Indexação e fatiamento", sub: "posições a partir de 0, janelas entre elas",
    body: `
      <p class="lede">Cada item tem um <b>índice</b>, a sua posição contada a partir de 0. <code>nums[0]</code> é o primeiro item e <code>nums[len(nums) - 1]</code> o último; índices negativos contam a partir do fim, então <code>nums[-1]</code> também é o último.</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p>Uma <b>fatia</b> (slice) <code>nums[start:stop]</code> é uma nova lista com os itens do índice <code>start</code> até <code>stop</code>, sem incluí-lo, como em <code>range</code>. Imagine os índices como postes de cerca entre os itens: a figura os desenha em azul, e a fatia pega o que está entre eles. Assim, ${sl(0)}, ${M.SLICES[0].idx.length} itens.</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "desde o início"], ["<code>s[start:]</code>", "até o fim"], ["<code>s[-k:]</code>", "os últimos k itens"], ["<code>s[::step]</code>", "um item a cada step"], ["<code>s[::-1]</code>", "todos os itens, em ordem inversa"]])}
      <p>Um terceiro número é o <b>passo</b> (step): ${sl(4)}. Com um passo negativo a fatia anda para trás, e ${code('nums[::-1]')} é a lista invertida. A figura numera os itens na ordem em que a fatia os pega.</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>Uma fatia corta seus limites para caberem na lista, então ${code('nums[1:10]')} simplesmente para no fim. Um índice além do fim é um erro: uma lista de 3 tem os índices 0, 1 e 2.</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "Uma fatia entre postes de cerca",
  },
  {
    kicker: '4.2', title: "Alterando uma lista", sub: "métodos que a alteram no lugar",
    body: `
      <p class="lede">Um <b>método</b> é uma função que pertence a um objeto, chamada com um ponto: <code>xs.append(5)</code>. Os métodos de uma lista alteram essa lista <b>no lugar</b>; nenhuma nova lista é criada.</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "xs depois"], methodRows)}
      <p><code>append</code> acrescenta no fim e <code>insert(i, x)</code> no índice i, deslocando o resto. Atribuir a um índice substitui um item. <code>pop()</code> remove o último item e o devolve, então <code>last</code> é ${val(T.methods, 'last')}; <code>remove(x)</code> remove o primeiro item igual a x. <code>sort()</code> coloca os itens em ordem.</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>Os métodos que alteram uma lista devolvem <code>None</code>, então <code>print(ys.sort())</code> imprime ${so[0]}, e <code>ys = ys.sort()</code> perderia a lista. A função embutida <code>sorted</code> deixa o argumento em paz e devolve uma nova lista ordenada.</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code> e <code>max</code> funcionam com qualquer lista de números; <code>+</code> e <code>*</code> criam novas listas; <code>index(x)</code> encontra onde x aparece primeiro.</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "Uma lista, alterada no lugar",
  },
  {
    kicker: '4.3', title: "Percorrendo uma lista", sub: "cada item em sequência",
    body: `
      <p class="lede"><code>for t in temps</code> associa <code>t</code> a cada item da lista, em ordem. Com um acumulador (página 2.5), um laço pode encontrar um total, uma contagem ou o maior valor.</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> começa como o primeiro item, ${bests[0]}. Cada passada compara a próxima temperatura com a melhor até agora e fica com a maior: <code>best</code> vai ${bests.join(', then ')}. A função embutida <code>max(temps)</code> dá a mesma resposta; o laço é como ela funciona.</p>
      <p>Começar <code>best</code> no primeiro item, e não em 0, mantém o laço correto para uma lista de números negativos.</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> dá cada item com o seu índice, para quando a posição também importa. Para alterar os itens de uma lista, percorra seus índices, <code>for i in range(len(xs))</code>, e atribua a <code>xs[i]</code>: atribuir à variável do laço só reassocia esse nome.</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "O maior até agora",
  },
  {
    kicker: '4.4', title: "Tuplas", sub: "sequências fixas, e desempacotamento",
    body: `
      <p class="lede">Uma <b>tupla</b> é uma sequência entre parênteses que não pode mudar depois de criada. Serve para valores que andam juntos, como as duas coordenadas de um ponto.</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p>O <b>desempacotamento</b> atribui os itens de uma sequência a vários nomes de uma vez: <code>x, y = point</code> dá a x ${val(T.tuples, 'x')} e a y ${val(T.tuples, 'y')}. O lado direito de <code>a, b = b, a</code> é uma tupla montada antes de qualquer nome mudar, então ela os troca, sem nome temporário. A última linha tenta alterar a tupla e falha.</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>A vírgula é que faz a tupla, não os parênteses: <code>(5)</code> é só 5, e uma tupla de um item é <code>(5,)</code>. As strings também são sequências, com <code>len</code>, <code>in</code> e fatiamento: <code>"Ada"[::-1]</code> é ${code(sg[1].split(' ')[2])}.</p>
      <p>Como uma tupla não pode mudar, ela pode ser chave de um dicionário (Capítulo 5), e uma função pode devolver uma para dar vários valores de volta: <code>return lo, hi</code>.</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "Uma tupla, desempacotada",
  },
  {
    kicker: '4.5', title: "Métodos de String", sub: "cada uma cria uma nova string",
    body: `
      <p class="lede">As strings não podem mudar, então um método de string nunca altera a sua string: ele devolve uma nova. Os métodos se encadeiam, cada um trabalhando com o resultado do anterior.</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> remove os espaços das duas pontas. <code>split(",")</code> corta uma string em cada vírgula em uma lista de strings, e <code>" ".join(...)</code> faz o contrário, colando uma lista de strings com um espaço entre elas. A própria <code>line</code> nunca é alterada; a figura a mantém, e o resultado de cada método é um novo objeto.</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "a string em maiúsculas ou em minúsculas"], ["<code>s.strip()</code>", "sem os espaços das pontas"], ["<code>s.split(sep)</code>", "uma lista das partes entre cada sep"], ["<code>sep.join(parts)</code>", "as partes, coladas com sep"], ["<code>s.replace(a, b)</code>", "cada a substituído por b"], ["<code>s.find(t)</code>", "o índice em que t começa pela primeira vez, ou −1"], ["<code>s.count(t)</code>", "quantas vezes t aparece"]])}
      <p><code>clean.find("Love")</code> é ${fnd}: “Love” começa no índice ${fnd}. <code>count("a")</code> é ${cnt}, porque o A maiúsculo de “Ada” é um caractere diferente de a.</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "Novas strings, uma a uma",
  },
  {
    kicker: '4.6', title: "Compreensões de lista", sub: "uma lista construída em uma só expressão",
    body: `
      <p class="lede">Uma <b>compreensão de lista</b> (list comprehension) constrói uma lista a partir de um laço em uma linha: <code>[expression for name in sequence if condition]</code>.</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> mantém cada <code>n</code> de <code>nums</code> para o qual <code>n % 2 == 0</code>: ${outLines(T.comp)[0]}. <code>squares</code> não tem condição e transforma cada valor. A primeira compreensão faz o que este laço faz:</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>Use uma compreensão quando cada item é construído por uma única expressão; quando o corpo precisa de vários passos, um laço é mais claro.</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "Filtrar, depois transformar",
  },
  {
    kicker: '4.7', title: "Listas de listas", sub: "uma grade, e uma linha compartilhada",
    body: `
      <p class="lede">Uma lista pode conter listas. Uma grade de linhas é uma lista de listas-linha, e <code>grid[r][c]</code> é o item da linha r na coluna c.</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>A compreensão executa <code>[0] * 3</code> uma vez por linha, então <code>grid</code> contém duas listas-linha separadas, e <code>grid[0][1] = 5</code> muda só a primeira.</p>
      <p><code>[[0] * 3] * 2</code> é diferente: cria uma linha e repete uma <i>referência</i> a ela. Os dois compartimentos de <code>bad</code> se referem à mesma lista (as duas setas da figura se encontram), então definir <code>bad[0][1]</code> muda “as duas linhas”. É o aliasing de novo, da primeira página do capítulo.</p>
      <p>Para percorrer uma grade, aninhe os laços: <code>for row in grid:</code> e dentro dele <code>for x in row:</code>.</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "Duas linhas, ou uma linha duas vezes",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "A lista nums: seis itens, cada um em um índice contado a partir de 0 (abaixo dele), ou a partir do fim com um índice negativo (embaixo desse). Os itens que uma fatia pega sobem, numerados na ordem em que ela os pega.", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "Start e stop ficam entre os itens, como postes de cerca: a fatia pega tudo o que está entre eles, então tem stop − start itens.", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "com um step, os itens são numerados"]] },
};
