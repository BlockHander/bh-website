// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Classes e exceções", sub: "criando seus próprios tipos",
    body: `
      <p class="lede">Uma <b>classe</b> define um novo tipo de objeto: que dados cada um guarda e o que ele pode fazer. Cada objeto criado a partir dela é uma <b>instância</b>, com seus próprios <b>atributos</b>.</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> cria um novo objeto Account vazio e chama o seu método <code>__init__</code> nele, com <code>self</code> se referindo ao novo objeto e <code>owner</code> a "Ada". <code>self.owner = owner</code> guarda um atributo nesse objeto. A figura desenha cada objeto como uma placa com seus atributos.</p>
      <p><code>a</code> e <code>b</code> são objetos separados de uma mesma classe, então <code>a.deposit(50)</code> muda apenas o saldo de <code>a</code>: o programa imprime ${aBal} e ${bBal}.</p>
      <p>Uma classe reúne dados e as funções que trabalham com eles (seus <b>métodos</b>), de modo que o código que usa uma Account chama <code>deposit</code> sem precisar saber como o saldo é guardado. Isso é o <b>encapsulamento</b>, o início da <b>programação orientada a objetos</b>.</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "Duas contas, uma classe",
  },
  {
    kicker: '6.1', title: "self e métodos", sub: "o objeto em que um método trabalha",
    body: `
      <p class="lede">Um <b>método</b> é uma função definida em uma classe. Chamá-lo em um objeto, <code>c.tick()</code>, passa esse objeto como o primeiro parâmetro, chamado <code>self</code> por convenção.</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> e <code>Counter.tick(c)</code> são a mesma chamada: o Python encontra <code>tick</code> na classe de <code>c</code> e passa <code>c</code> como <code>self</code>. A figura mostra o quadro da chamada com a seta de <code>self</code> para o objeto, de modo que <code>self.n += 1</code> muda o atributo de <code>c</code>. Duas chamadas o levam a ${outLines(T.counter)[0]}.</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>Esquecer <code>self</code> nos parâmetros de um método é um erro comum: a chamada ainda passa o objeto, e não há onde colocá-lo. Dentro de um método, acesse os atributos do objeto e seus outros métodos por meio de <code>self</code>: um simples <code>n</code> seria um nome local.</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self é o objeto",
  },
  {
    kicker: '6.2', title: "Métodos especiais", sub: "imprimindo e comparando seus objetos",
    body: `
      <p class="lede">Métodos cujos nomes começam e terminam com dois sublinhados são <b>métodos especiais</b> (métodos “dunder”). O Python os chama por você: <code>__init__</code> quando um objeto é criado, <code>__str__</code> quando ele é impresso, <code>__eq__</code> para <code>==</code>.</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> chama <code>p.__str__()</code> e imprime ${ptStr}. <code>p == q</code> chama <code>p.__eq__(q)</code>, que compara as coordenadas: ${ptEq}. Mas <code>p is q</code> é ${ptIs}: a figura mostra dois objetos, iguais em valor, mas não o mesmo objeto.</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p>Sem <code>__eq__</code>, <code>==</code> recorre a <code>is</code>, então dois objetos de aparência igual são comparados como False; sem <code>__str__</code>, um objeto é impresso como <code>&lt;__main__.Plain object at 0x…&gt;</code>. Outros incluem <code>__len__</code> para <code>len()</code>, <code>__lt__</code> para <code>&lt;</code> (e portanto para ordenar) e <code>__add__</code> para <code>+</code>.</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "Iguais, mas não o mesmo",
  },
  {
    kicker: '6.3', title: "Atributos de classe e de instância", sub: "compartilhado, ou cada um com o seu",
    body: `
      <p class="lede">Um nome atribuído no corpo da classe, fora de qualquer método, é um <b>atributo de classe</b>, compartilhado por todas as instâncias. Os atributos definidos por meio de <code>self</code> são <b>atributos de instância</b>, um conjunto por objeto.</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p>Consultar <code>a.kind</code> verifica primeiro os atributos do próprio <code>a</code>, não encontra <code>kind</code> e segue para a classe: ${dA}. <code>b.kind = "robot"</code> não muda a classe; ele dá a <code>b</code> um atributo de instância próprio, que esconde o da classe. Assim, <code>b.kind</code> é ${dB}, e <code>Dog.kind</code> continua sendo ${dC}. A figura desenha a classe com seu atributo acima dos dois cachorros.</p>
      <p>Use atributos de classe para constantes compartilhadas por todas as instâncias. Um atributo de classe que é uma lista também é compartilhado, então <code>self.items.append(x)</code> nele mudaria a lista de todas as instâncias: dê a cada instância a sua própria lista em <code>__init__</code>.</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "A classe e dois cachorros",
  },
  {
    kicker: '6.4', title: "Herança", sub: "uma classe construída sobre outra",
    body: `
      <p class="lede">Uma classe pode <b>herdar</b> de outra: <code>class Square(Shape)</code> recebe todos os métodos de Shape, e pode acrescentar os seus próprios ou <b>sobrescrevê-los</b> com novas versões.</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> chama <code>super().__init__("square")</code> para executar a inicialização de Shape no mesmo objeto, e depois acrescenta <code>side</code>. A figura captura esse momento: dois quadros de <code>__init__</code> na pilha, ambos com <code>self</code> apontando para o único objeto novo.</p>
      <p><code>s.describe()</code> não está em Square, então o Python o encontra em Shape. Dentro dele, <code>self.area()</code> procura <code>area</code> no objeto de novo, começando pela sua própria classe, Square, e encontra a sobrescrita: ${outLines(T.shapes)[0]}. O método de Shape chamar a versão certa para cada tipo de figura é o <b>polimorfismo</b>.</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>Um B é um A: <code>isinstance(B(), A)</code> é ${mro[1]}. O inverso é ${mro[3]}. Use herança para relações “é um”; para “tem um” (um carro tem um motor), guarde o outro objeto como atributo.</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "super().__init__ no mesmo objeto",
  },
  {
    kicker: '6.5', title: "Tratando exceções", sub: "try e except",
    body: `
      <p class="lede">Um erro em tempo de execução levanta uma <b>exceção</b>, que encerra o programa a menos que algo a capture. O código que pode falhar vai em um bloco <code>try</code>; um bloco <code>except</code> para aquele tipo de exceção é executado se ela ocorrer.</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> levanta um <code>ValueError</code>. O resto do bloco <code>try</code> é pulado, o <code>except</code> correspondente é executado e o laço continua, então o total é ${outLines(T.catch).at(-1)}. A linha iluminada da figura salta da linha que falhou direto para o <code>except</code>.</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p>Um bloco <code>finally</code> sempre é executado, mesmo quando o <code>try</code> faz return: cada chamada imprime “checked” antes de o seu valor voltar, então as duas linhas vêm antes de ${fin.at(-1)}. (Um bloco <code>else</code>, depois dos excepts, só é executado se nada foi levantado.)</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>Capture apenas as exceções que você espera e sabe tratar, pelo nome: aqui o erro é um <code>IndexError</code>, que <code>except KeyError</code> não captura, então ele fica sem tratamento. Um <code>except:</code> sem tipo também esconderia bugs de verdade.</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "Pulando o que falha",
  },
  {
    kicker: '6.6', title: "Levantando exceções", sub: "recusando entradas inválidas",
    body: `
      <p class="lede">Seu próprio código pode sinalizar um erro com <code>raise</code>, informando um tipo de exceção e uma mensagem. Ele encerra a função de imediato, como <code>return</code>, mas quem chamou recebe uma exceção em vez de um valor.</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>A primeira chamada devolve 7. A segunda pede mais do que o saldo, então <code>withdraw</code> levanta um <code>ValueError</code>: seu quadro desaparece, a atribuição a <code>left</code> nunca acontece e o <code>except</code> de quem chamou a captura. <code>as e</code> associa a exceção a um nome, e imprimi-la mostra a sua mensagem. <code>left</code> continua sendo ${outLines(T.raise).at(-1)}.</p>
      <p>Levantar uma exceção é melhor do que devolver um valor especial como −1, que quem chama pode esquecer de verificar. Escolha o tipo que combina: <code>ValueError</code> para um valor inválido, <code>TypeError</code> para um tipo errado. Um programa pode definir os seus próprios, como uma classe que herda de <code>Exception</code>.</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "Uma exceção, capturada por quem chamou",
  },
  {
    kicker: '6.7', title: "Tudo é um objeto", sub: "inclusive funções e classes",
    body: `
      <p class="lede">Em Python, todo valor é um objeto com um tipo: ints e strings, e também funções e classes. É por isso que uma única imagem, nomes com setas para objetos, descreveu todos os programas deste livro.</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p>O tipo de <code>p</code> é a classe ${ty0}. Um atributo pode ser acrescentado a um objeto depois de ele ser criado, como <code>p.name</code> aqui (é possível, embora definir todos os atributos em <code>__init__</code> seja mais claro). <code>f = len</code> cria outro nome para a função embutida, cujo tipo é ${ty1}; <code>f(p.name)</code> a chama e dá ${ln}. A classe <code>Pet</code> é, ela mesma, um objeto, do tipo ${ty2}.</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>Até um int tem métodos. <code>dir(x)</code> lista os atributos de um objeto, e <code>help(x)</code> os explica: a forma mais rápida de aprender o que um objeto desconhecido pode fazer.</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "Um objeto, uma função, uma classe",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
