// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Funções", sub: "chamadas, quadros e recursão",
    body: `
      <p class="lede">Uma <b>função</b> é um bloco de código com nome que é executado quando é <b>chamada</b>. Ela recebe valores por meio de seus <b>parâmetros</b> e devolve um com <code>return</code>.</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> não executa o corpo. Ele cria um objeto função e associa o nome <code>area</code> a ele, como faria <code>=</code>: o primeiro passo da figura desenha essa seta.</p>
      <p>Uma <b>chamada</b>, <code>area(3, 4)</code>, cria um novo <b>quadro</b> para a chamada, associa os parâmetros <code>w</code> e <code>h</code> aos argumentos 3 e 4 e executa o corpo nele. <code>return w * h</code> encerra a chamada; o seu valor, 12, toma o lugar da chamada, então <code>a</code> passa a ser ${aA}. O quadro então desaparece. A segunda chamada recebe um quadro novo, só dela, com <code>w</code> associado ao valor de <code>a</code>, e dá ${aB}.</p>
      <p>As funções permitem que um programa seja escrito, testado e lido em pequenos pedaços, e que um pedaço seja usado de novo sem ser copiado: a <b>decomposição</b>. Uma boa função faz uma coisa só, e o seu nome diz qual.</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "Uma chamada recebe um quadro",
  },
  {
    kicker: '3.1', title: "Parâmetros e argumentos", sub: "por posição, por palavra-chave e com valores padrão",
    body: `
      <p class="lede"><b>Parâmetros</b> são os nomes na definição de uma função; <b>argumentos</b> são os valores que uma chamada passa. Cada chamada associa os parâmetros aos seus argumentos, em um quadro próprio.</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>Os argumentos correspondem aos parâmetros <b>por posição</b>, o primeiro ao primeiro. Um parâmetro com <b>valor padrão</b> (<code>greeting="Hello"</code>) pode ser omitido: a primeira chamada passa um argumento, e <code>greeting</code> é <code>"Hello"</code>. Um <b>argumento nomeado</b> (keyword) indica o seu parâmetro, então a ordem deixa de importar: a terceira chamada passa <code>greeting</code> primeiro.</p>
      <p>Os parâmetros com valores padrão vêm depois dos que não têm. Uma chamada deve dar todo parâmetro que não tem valor padrão:</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Um valor padrão é calculado uma só vez, quando <code>def</code> é executado, e não a cada chamada. Para um número ou uma string isso nunca importa; já uma lista como valor padrão seria uma única lista compartilhada por todas as chamadas, então escreva <code>items=None</code> e crie a lista dentro da função.</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "Três chamadas, três quadros",
  },
  {
    kicker: '3.2', title: "return e print", sub: "devolver um valor não é mostrá-lo",
    body: `
      <p class="lede"><code>print</code> mostra um valor no console. <code>return</code> entrega um valor ao código que chamou a função. É fácil confundi-los, porque no shell os dois fazem um valor aparecer.</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> imprime 10, mas não devolve nada, e uma função que termina sem <code>return</code> devolve <code>None</code>. Assim, <code>a</code> é ${val(T.ret, 'a')}, que a última linha imprime. <code>double(5)</code> não imprime nada e devolve 10, então <code>b</code> é ${val(T.ret, 'b')}, um valor que o programa pode continuar usando.</p>
      <p>Prefira funções que devolvem seus resultados: um valor devolvido pode ser impresso, guardado, comparado ou passado a outra função; um valor impresso só pode ser lido. <code>return</code> também encerra a chamada de imediato, até de dentro de um laço, então uma função pode devolver assim que souber a resposta.</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print, ou return",
  },
  {
    kicker: '3.3', title: "Nomes locais e globais", sub: "cada chamada tem os seus",
    body: `
      <p class="lede">Um nome atribuído dentro de uma função é <b>local</b>: ele vive no quadro dessa chamada e desaparece quando a chamada retorna. Os nomes atribuídos fora de qualquer função são <b>globais</b>.</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>A figura mostra dois <code>count</code>. Atribuir <code>count = 99</code> dentro de <code>bump</code> cria um novo nome local no quadro de <code>bump</code>; o <code>count</code> global não é tocado, então o programa imprime ${scCount} e ${scResult}.</p>
      <p>Para encontrar um nome, o Python procura no quadro local, depois no de qualquer função que a envolva, depois nos nomes globais e depois nos embutidos, como <code>print</code> e <code>len</code> (a regra “LEGB”). Assim, uma função pode <i>ler</i> um global que nunca atribui. Mas se uma função atribui um nome em qualquer lugar do seu corpo, esse nome é local em todo ele:</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> declara que <code>total</code> significa o nome global. Funciona, mas uma função que muda globais é mais difícil de testar e reutilizar do que uma que recebe argumentos e devolve um resultado; use-o com moderação.</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "Dois nomes chamados count",
  },
  {
    kicker: '3.4', title: "Passando objetos", sub: "um parâmetro se refere ao objeto de quem chamou",
    body: `
      <p class="lede">Chamar uma função associa cada parâmetro ao <i>mesmo objeto</i> a que o argumento se refere. Nada é copiado. Assim, uma função pode alterar um objeto que recebeu, se o objeto puder mudar.</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p>Uma <b>lista</b> (Capítulo 4) é um objeto que pode mudar. Em <code>add_item</code>, <code>items</code> e <code>nums</code> se referem a uma única lista, e <code>items.append(4)</code> a altera: quem chamou vê o 4.</p>
      <p><code>replace</code> é diferente: <code>items = [0]</code> cria uma nova lista e reassocia o nome local <code>items</code> a ela. A lista de quem chamou não é tocada, e a nova desaparece quando a chamada retorna. A figura mostra as duas setas a partir do quadro da chamada.</p>
      <p>É assim que o Python passa todo argumento (“por referência de objeto”). Para ints, floats, strings e tuplas, que não podem ser alterados, parece a passagem de uma cópia. Para listas, dicts e objetos de classes suas, as mudanças feitas por uma função aparecem fora dela, o que é útil, e uma fonte de bugs quando não é intencional.</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "Alterá-lo, ou reassociar o nome",
  },
  {
    kicker: '3.5', title: "A pilha de chamadas", sub: "funções chamando funções",
    body: `
      <p class="lede">Uma função pode chamar outra. Quem chamou espera, com o seu quadro mantido, até que a chamada que fez retorne. Os quadros que esperam assim formam a <b>pilha de chamadas</b>.</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>A figura mostra a pilha crescendo e diminuindo. <code>print(sum_sq(3, 4))</code> chama <code>sum_sq</code>, cujo quadro guarda <code>a</code> e <code>b</code>. Ela chama <code>square(3)</code>: um terceiro quadro, no topo, que devolve ${sq3} e desaparece. Depois <code>square(4)</code> recebe um quadro novo e devolve ${sq4}. <code>sum_sq</code> os soma e devolve ${outLines(T.stack)[0]}.</p>
      <p>No ponto mais fundo, há ${maxDepth(T.stack)} quadros na pilha: o quadro global, <code>sum_sq</code> e <code>square</code>. Só o quadro do topo está em execução. Um traceback (página 1.1) é essa pilha impressa, do quadro global até a chamada em que o erro aconteceu.</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "Quadros na pilha",
  },
  {
    kicker: '3.6', title: "Recursão", sub: "uma função que chama a si mesma",
    body: `
      <p class="lede">Uma função <b>recursiva</b> chama a si mesma com uma versão menor do seu problema. Ela precisa de um <b>caso base</b>, pequeno o bastante para ser respondido diretamente, para que as chamadas parem.</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>! (<i>n</i> fatorial) é 1 × 2 × … × <i>n</i>, e <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!. A figura executa <code>fact(3)</code>. Ela ainda não consegue responder: precisa de <code>fact(2)</code>, que precisa de <code>fact(1)</code>, o caso base, que devolve 1. Cada chamada em espera tem o seu próprio quadro com o seu próprio <code>n</code>: ${maxDepth(T.fact) - 1} quadros de <code>fact</code> estão na pilha ao mesmo tempo.</p>
      <p>Depois os retornos se desfazem: <code>fact(1)</code> dá ${returns(T.fact, 'fact')[0]}, <code>fact(2)</code> dá 2 × 1 = ${returns(T.fact, 'fact')[1]}, e <code>fact(3)</code> dá 3 × 2 = ${outLines(T.fact)[0]}.</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>Sem um caso base, as chamadas nunca param. O Python permite ${limit} quadros na pilha por padrão (<code>sys.getrecursionlimit()</code>) e depois levanta um <code>${T.deep.err.type}</code>. Toda função recursiva também pode ser escrita com um laço; a recursão é mais clara quando o próprio problema é feito de cópias menores do problema (ordenar as metades de uma lista, Capítulo 7).</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3), três quadros de profundidade",
  },
  {
    kicker: '3.7', title: "Funções como valores", sub: "e testando-as",
    body: `
      <p class="lede">Uma função é um objeto como qualquer outro: um nome se refere a ela, e ela pode ser passada a outra função, guardada ou devolvida. Sem parênteses, <code>inc</code> é a função; com eles, <code>inc(5)</code> a chama.</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> recebe uma função <code>f</code> e a chama duas vezes: com <code>inc</code> ela soma 2, dando ${outLines(T.higher)[0]}; com a função embutida <code>abs</code>, dá ${outLines(T.higher)[1]}. A figura mostra <code>f</code> se referindo ao mesmo objeto função que <code>inc</code>.</p>
      <p>A string logo abaixo da linha <code>def</code> é uma <b>docstring</b>: ela documenta o que a função faz, e <code>help(apply_twice)</code> a mostra.</p>
      <p><code>assert</code> verifica uma condição e levanta um <code>AssertionError</code> se ela é falsa. Alguns asserts sobre entradas cujas respostas são conhecidas são os <b>testes</b> mais simples; a última linha passa em silêncio. Uma função errada falha com estardalhaço:</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>Teste os casos comuns e os extremos: zero, vazio, um item, números negativos.</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "Uma função passada como argumento",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
