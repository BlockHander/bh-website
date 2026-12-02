// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>chamada</th><th>esperado</th><th>retornado</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>campo</th><th>tipo</th><th>valor padrão</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Criação de classes", sub: "moldes e os objetos que eles criam",
    body: `
      <p class="lede">Uma <b>classe</b> é um molde: os dados que cada objeto guarda e o que ele sabe fazer. Todo objeto criado a partir dela é uma <b>instância</b> da classe, com valores próprios.</p>
      <p>Aqui está uma classe pequena para um jogador de um jogo (o exemplo ao longo do capítulo). Ela guarda dois dados, uma pontuação e um número de vidas, e tem um construtor e dois métodos:</p>
      ${pre(M.BLUEPRINT)}
      <p>A figura executa três chamadas ao construtor, uma após a outra:</p>
      ${pre(M.STAMP_CALLS)}
      <p>Cada ${c('new')} cria um objeto separado, com seu próprio ${c('score')} e seu próprio ${c('lives')}. ${c(M.STAMP[0].v)}, ${c(M.STAMP[1].v)} e ${c(M.STAMP[2].v)} não guardam os objetos em si: cada uma guarda uma <b>referência</b> a um deles (a seta). Uma classe, três objetos, três estados diferentes.</p>
      <p>As Unidades 1 e 2 usaram classes escritas por outras pessoas (${c("Fio")}, ${c("Math")}). Este capítulo é a Unidade 3 de AP Computer Science A, <b>Criação de classes</b>, 10–18% da nota de múltipla escolha: projetar uma classe com abstração (3.1) e pensar nos efeitos de um programa (3.2); depois, escrevê-la: sua anatomia (3.3), construtores (3.4), métodos (3.5–3.6), variáveis e métodos de classe (3.7), escopo (3.8) e ${c('this')} (3.9). A questão dissertativa 2, Class Design, pede que você escreva uma classe inteira como esta.</p>
      <p>Classes em Java também podem herdar umas das outras; projetar e escrever herança está fora do curso AP, e este capítulo não a usa.</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "Uma classe, três objetos",
  },
  {
    kicker: '3.1', title: "Abstração", sub: "o que faz, não como faz",
    body: `
      <p class="lede">A <b>abstração</b> reduz a complexidade ao focar na ideia principal: esconde os detalhes que não importam para a questão em questão e reúne os que importam.</p>
      <p>A <b>abstração de dados</b> separa o que um dado significa de como ele é representado. ${c('score')} dá nome a um número; o código que usa um ${c("Player")} trabalha com “a pontuação” e nunca com a forma como ela é armazenada. Um dado pode ser uma única variável ou uma coleção de dados, como os campos de uma classe.</p>
      <p>A <b>abstração procedural</b> dá nome a um processo, de modo que um método pode ser usado sabendo-se apenas <i>o que</i> ele faz, e não <i>como</i>. Quem chama este método só precisa da assinatura e do que ele retorna:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)} atribui ${c('t')} a ${M.SUM_T}. Depois, o programador troca o laço, que soma ${M.SUM_ADDS(M.SUM.n)} números um a um, por uma fórmula que usa as mesmas três operações (uma adição, uma multiplicação e uma divisão), seja qual for o valor de ${c('n')}:</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)} continua retornando ${M.sumFormula(M.SUM.n)}. Como a assinatura e o que o método faz são mantidos, o interior pode mudar (mais rápido, mais eficiente, menos armazenamento) <b>sem avisar quem usa o método</b>: nenhuma chamada precisa mudar. A figura executa as duas versões, trocando o corpo com a tampa fechada.</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "Uma assinatura, dois corpos",
  },
  {
    kicker: '3.1', title: "Projetando uma classe", sub: "atributos e comportamentos, antes do código",
    body: `
      <p class="lede">Antes de escrever uma classe, projete-a: seus <b>atributos</b> (os dados) e seus <b>comportamentos</b> (os métodos). Um projeto pode ser escrito em linguagem natural ou desenhado como um diagrama.</p>
      <p>Em linguagem natural: <i>um jogador tem uma pontuação, um número de vidas e uma posição no tabuleiro; todos os jogadores compartilham uma contagem de quantos foram criados. Um jogador pode informar sua pontuação, ganhar pontos e jogar uma rodada: lançar um dado, andar e verificar se venceu.</i> O diagrama da figura diz o mesmo, listando cada atributo e cada comportamento.</p>
      <p>Um <b>atributo</b> é uma abstração de dados definida na classe, fora de qualquer método ou construtor. Uma <b>variável de instância</b> é um atributo cujo valor é único para cada instância (o ${c('score')} de cada jogador). Uma <b>variável de classe</b> é um atributo compartilhado por todas as instâncias (o único ${c('count')}, 3.7).</p>
      <p>A <b>decomposição em métodos</b> divide um comportamento maior em outros menores, um método para cada um:</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>Cada parte é curta e tem nome, e pode ser reutilizada: qualquer outra coisa que movimente o jogador chama ${c('move')} em vez de repetir o código. Uma abstração procedural também pode extrair o que vários comportamentos têm em comum, para generalizar em vez de duplicar código. Reutilizar controla a complexidade.</p>
      <p><b>Parâmetros generalizam</b> um método. ${c('addPoints(int pts)')} soma qualquer quantidade de pontos; sem um parâmetro, você precisaria de ${c('addTen()')}, ${c('addFifty()')} e assim por diante. Um único método atende a toda uma faixa de argumentos.</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "Um projeto e um comportamento decomposto",
  },
  {
    kicker: '3.2', title: "Impacto do projeto de programas", sub: "confiabilidade, efeitos e a lei",
    body: `
      <p class="lede">A <b>confiabilidade de um sistema</b> é o programa cumprir suas tarefas como esperado, sob condições declaradas, sem falhar. Programadores a tornam o mais confiável possível testando o programa sob uma variedade de condições.</p>
      <p>Este método deve dar uma parte como porcentagem de um todo (condição declarada: ${c('whole')} é maior que 0):</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>Os primeiros ${M.TEST_RES.findIndex(t => !t.pass)} testes passam, e quem testasse só até aí o daria por pronto. Os outros falham: ${c("part / whole")} é divisão inteira, que dá 0 sempre que a parte é menor que o todo. ${M.TESTS_FAILED} de ${M.TESTS.length} falham. Multiplicando primeiro, ${c(M.PCT_FIX)}, passam todos os ${M.TESTS.length}.</p>
      <p>Programas têm impactos na <b>sociedade, na economia e na cultura</b>, benéficos e prejudiciais. Um programa escrito para atender a uma necessidade ou resolver um problema pode ter <b>efeitos prejudiciais não intencionais</b> além do uso pretendido: um aplicativo hipotético de rotas, criado para poupar tempo dos motoristas, manda trânsito pesado para ruas residenciais tranquilas.</p>
      <p><b>Questões legais e propriedade intelectual</b>: programadores costumam reutilizar código publicado por outros como <b>código aberto</b>, de uso livre (nos termos da sua licença). O código que não é publicado como código aberto pertence ao seu dono: usá-lo exige a <b>permissão</b> do dono, e muitas vezes comprá-lo, antes de colocá-lo no seu programa.</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "Testado sob uma variedade de condições",
  },
  {
    kicker: '3.3', title: "Anatomia de uma classe", sub: "public, private e encapsulamento",
    body: `
      <p class="lede">O <b>encapsulamento de dados</b> mantém os detalhes de implementação de uma classe escondidos das outras classes. As palavras-chave ${c('public')} e ${c('private')} definem quem pode acessar uma classe, seus dados, seus construtores e seus métodos.</p>
      <p>${c('private')} restringe o acesso à classe que o declara; ${c('public')} permite o acesso a partir de classes de fora. Neste curso, <b>as classes são sempre ${c('public')}</b> e declaradas com a palavra-chave ${c('class')}, e <b>os construtores são sempre ${c('public')}</b>.</p>
      <p><b>Variáveis de instância</b> pertencem ao objeto: cada objeto tem a sua própria cópia. Para encapsulá-las, mantenha o acesso dentro da classe: declare-as ${c('private')}, a menos que a especificação da classe diga o contrário.</p>
      <p>Os métodos podem ser de qualquer um dos dois tipos. Um método ${c('public')} pode ser chamado de dentro ou de fora da classe; um método ${c('private')} (como ${c('rollDie')} na página anterior) só de dentro dela.</p>
      <p>Na figura, o código de outra classe tenta entrar das duas formas:</p>
      ${pre(M.ANAT_CALLS)}
      <p>A segunda linha não compila: <i>${M.ANAT_ERR}</i>. A terceira passa por um método public, uma porta na parede, e ${c('score')} passa a ser ${P.s + M.ANAT.add}. Só os métodos de ${c("Player")} tocam em seus campos, então ela pode verificar ou mudar a forma como são guardados sem quebrar nenhuma outra classe.</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "Campos private, portas public",
  },
  {
    kicker: '3.4', title: "Construtores", sub: "definindo o primeiro estado de um objeto",
    body: `
      <p class="lede">O <b>estado</b> de um objeto é o conjunto de seus atributos e valores em dado momento, definido por suas variáveis de instância. Um jogador <i>tem uma</i> pontuação e <i>tem</i> vidas: uma relação de <b>tem-um</b> (has-a).</p>
      <p>Um <b>construtor</b> define o estado inicial de um objeto, o que deve incluir um valor inicial para cada variável de instância. Ele tem o nome da classe e não tem tipo de retorno:</p>
      ${pre(M.CTOR)}
      <p>Quando ${c(M.CTOR_CALL)} é executado, a figura mostra cada passo:</p>
      <ol><li>${c('new')} aloca memória para um novo objeto ${c("Player")} (seus campos começam em 0).</li>
      <li>Os parâmetros do construtor recebem os argumentos: ${c('s')} é ${P.s}, ${c('l')} é ${P.l}.</li>
      <li>O corpo os copia para os campos: ${c('score')} passa a ser ${P.s}, ${c('lives')} ${P.l}.</li>
      <li>Os parâmetros desaparecem, e a referência ao novo objeto é retornada e guardada em ${c('p')}.</li></ol>
      <p>Os parâmetros de um construtor, quando existem, fornecem os dados para inicializar as variáveis de instância.</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3), passo a passo",
  },
  {
    kicker: '3.4', title: "O construtor padrão", sub: "quando nenhum construtor é escrito",
    body: `
      <p class="lede">Se uma classe não tem nenhum construtor, Java fornece um sem parâmetros, o <b>construtor padrão</b>, e cada variável de instância recebe o <b>valor padrão</b> do seu tipo.</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>Números começam em zero, booleanos em ${c('false')}, e todo tipo de referência (${c("Fio")}, ou qualquer classe) em ${c('null')}: ${c('m.room')} ainda não se refere a nenhum objeto.</p>
      <p>Java fornece o construtor padrão apenas quando a classe não tem nenhum. ${c("Player")} tem um construtor próprio, então ${c(M.NO_DEFAULT.code)} não compila (<i>${M.NO_DEFAULT.err}</i>).</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "Valores padrão",
  },
  {
    kicker: '3.5', title: "Métodos que retornam", sub: "void e não void",
    body: `
      <p class="lede">Um método <b>void</b> não retorna valor: seu cabeçalho tem ${c('void')} antes do nome do método. Um método <b>não void</b> retorna um único valor: seu cabeçalho tem o tipo de retorno no lugar de ${c('void')}.</p>
      <p>Em um método não void, uma expressão ${c('return')} compatível com o tipo de retorno é avaliada e esse valor é retornado: <b>retorno por valor</b>.</p>
      ${pre(M.LEVEL)}
      <p>A palavra-chave ${c('return')} devolve o fluxo de controle ao ponto onde o método (ou construtor) foi chamado. Um ${c('return')} dentro de uma instrução de seleção ou iteração interrompe essa instrução e sai do método imediatamente. Acompanhe ${c(M.LEVEL_CALL)}:</p>
      <ul>${lvSteps.map(t => `<li>${c('level')} é ${t.level}: ${M.LV.points} &lt; ${t.level * M.LV.step} é ${t.test}${t.test ? `, então ${c("return level;")} devolve ${t.level}` : ''}.</li>`).join('')}</ul>
      <p>${c('lv')} é ${M.LV_RET}. O laço nunca mais verifica sua condição, e ${c(`return ${M.LV.top};`)} não é executado nesta chamada.</p>
      <p>Um código colocado em sequência depois de um ${c('return')} nunca seria executado. Java se recusa a compilar uma instrução logo após um ${c('return')} no mesmo bloco (<i>${M.UNREACH.err}</i>):</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return, saindo de um laço",
  },
  {
    kicker: '3.5', title: "Métodos de acesso e modificadores", sub: "ler um campo, alterar um campo",
    body: `
      <p class="lede">Um método de <b>acesso</b> (accessor) permite que objetos de outras classes obtenham uma cópia do valor de uma variável de instância ou de classe. Ele é não void.</p>
      <p>Um método <b>modificador</b> (mutator) altera os valores de variáveis de instância ou de classe. Em geral é void.</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>A figura executa:</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)} é um modificador: ${c('score')} vai de ${M.AM_TRACE[0].score} para ${M.AM_TRACE[1].score}. ${c('getScore()')} é um método de acesso: ${c('s')} recebe uma cópia, ${M.AM_TRACE[2].s}, e alterar ${c('s')} depois não afetaria o objeto. ${c('loseLife()')} é um modificador: ${c('lives')} vai de ${M.AM_TRACE[2].lives} para ${M.AM_TRACE[3].lives}.</p>
      <p>Campos private mais métodos de acesso e modificadores é o encapsulamento em ação: outras classes só podem ler e alterar um jogador das maneiras que a classe permite (${c('lives')} só pode diminuir, de um em um, por meio de ${c('loseLife()')}).</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "Um modificador, um método de acesso, um modificador",
  },
  {
    kicker: '3.5', title: "Parâmetros primitivos", sub: "o parâmetro recebe uma cópia",
    body: `
      <p class="lede">Um método com parâmetros recebe valores por meio deles e usa esses valores para cumprir sua tarefa. Quando um argumento é um valor primitivo, o parâmetro é inicializado com uma <b>cópia</b> desse valor.</p>
      <p>Suponha que ${c('addPoints')} fosse escrito assim, zerando seu parâmetro no final:</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>A chamada copia ${M.PR.bonus} de ${c('bonus')} para ${c('pts')}. ${c("score += pts;")} faz a pontuação ser ${M.PR_SCORE}. ${c("pts = 0;")} altera apenas a cópia: <b>mudanças no parâmetro não têm efeito sobre o argumento</b>. Quando o método retorna, ${c('pts')} deixa de existir, e a última linha imprime ${M.PR_PRINT}.</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "Uma cópia do valor",
  },
  {
    kicker: '3.6', title: "Passando uma referência", sub: "uma segunda seta para o mesmo objeto",
    body: `
      <p class="lede">Quando um argumento é uma referência a objeto, o parâmetro é inicializado com uma <b>cópia dessa referência</b>. Nenhuma cópia nova e independente do objeto é feita: o parâmetro e o argumento se referem ao mesmo objeto.</p>
      <p>Se esse objeto é mutável, o método pode usar a referência para alterar seu estado. Em uma classe ${c("Coach")}:</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>A chamada copia a referência de ${c('p')} para ${c('q')}: duas setas, um objeto.</li>
      <li>${c(`q.addPoints(${M.REF.add});`)} altera esse objeto. ${c('p')} vê a mudança: sua pontuação agora é ${M.REF_PRINT}.</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)} move apenas a seta de ${c('q')}, para um objeto novo. ${c('p')} não é tocado.</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)} altera o novo objeto (pontuação ${M.REF_B}), não o de ${c('p')}.</li>
      <li>${c('train')} retorna, ${c('q')} desaparece, e nada mais se refere ao segundo jogador. O programa imprime ${M.REF_PRINT}.</li></ul>
      <p>Alterar o objeto por meio do parâmetro é visível para quem chamou; reatribuir o parâmetro não é. É uma boa prática não modificar um objeto mutável passado como parâmetro, a menos que a especificação exija.</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "Duas setas, um objeto",
  },
  {
    kicker: '3.6', title: "Retornando uma referência", sub: "e copiando o que entra",
    body: `
      <p class="lede">Quando a expressão de retorno de um método resulta em uma referência a objeto, é a <b>referência</b> que é retornada, e não uma referência a uma nova cópia do objeto.</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')} retorna a referência guardada em ${c('captain')}, então ${c('c')} se refere ao próprio capitão do time. ${c(`c.addPoints(${M.RR.add});`)} altera esse jogador, e a última linha imprime ${M.RR_PRINT}.</p>
      <p>O mesmo cuidado vale para o que entra (3.4). Quando um <b>objeto mutável é parâmetro de um construtor</b>, a variável de instância deve ser inicializada com uma <b>cópia</b> dele, para não guardar uma referência ao objeto de quem chamou e para que os métodos da classe não possam alterar o original. Dado um método de acesso ${c('getLives')} em ${c("Player")}:</p>
      ${pre(M.TEAM_COPY)}
      <p>Um método só pode usar os campos e métodos private do objeto de um parâmetro quando o parâmetro é do mesmo tipo que a classe do próprio método. Dentro de ${c("Player")} isto compila:</p>
      ${pre(M.BEATS)}
      <p>Dentro de ${c("Team")}, ${c("return captain.score;")} não compila (<i>${M.PEEK.err}</i>): ${c("Team")} precisa chamar ${c('captain.getScore()')}.</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "Uma referência retornada",
  },
  {
    kicker: '3.7', title: "Variáveis de classe", sub: "static: uma cópia, compartilhada",
    body: `
      <p class="lede">Uma <b>variável de classe</b> pertence à classe: todos os objetos da classe compartilham uma <b>única cópia</b>. Ela é declarada com a palavra-chave ${c('static')} antes do seu tipo.</p>
      ${pre(M.COUNT_CLASS)}
      <p>Cada objeto tem o seu próprio ${c('score')} e o seu próprio ${c('lives')}, mas há um só ${c('count')}, guardado com a classe. Cada chamada ao construtor soma 1 a ele, então depois das três chamadas da figura ele vale ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STAMP_CALLS)}
      <p>Uma variável de classe ${c('public')} é acessada de fora da classe com o <b>nome da classe</b> e o operador ponto, já que pertence à classe, e não a um objeto. Uma variável declarada ${c('final')} não pode ser modificada:</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>Qualquer classe pode ler ${c(`Player.${M.COUNT_FINAL.name}`)} (ela é ${M.COUNT_FINAL.v}); nenhum código pode alterá-la. ${c('count')} é private, então as outras classes a leem por meio de um método de classe (na próxima página).</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "Uma contagem para todos os Players",
  },
  {
    kicker: '3.7', title: "Métodos de classe", sub: "métodos static e o que eles alcançam",
    body: `
      <p class="lede">Um <b>método de classe</b> (declarado ${c('static')}) também pertence à classe e é chamado com o nome da classe: ${c('Player.getCount()')} retorna ${M.countAfter(M.STAMP.length)}.</p>
      ${pre(M.STATM)}
      <p>Métodos de classe <b>podem</b> acessar e alterar variáveis de classe e chamar outros métodos de classe: ${c('getCount')} retorna ${c('count')}.</p>
      <p>Métodos de classe <b>não podem</b> acessar nem alterar variáveis de instância, nem chamar métodos de instância, a menos que recebam uma instância da classe por um parâmetro. ${c('reset')} não compila (<i>${M.STATM_ERR}</i>): há três ${c('score')}s, e um método de classe não tem um objeto próprio para dizer de qual deles se trata.</p>
      <p>${c('doubled')} recebe um: por meio de ${c('q')}, ele chama ${c('getScore()')} nesse jogador. ${c(`Player.doubled(${M.STAMP[1].v})`)} retorna 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}.</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "O que um método de classe alcança",
  },
  {
    kicker: '3.8', title: "Escopo", sub: "onde uma variável pode ser usada",
    body: `
      <p class="lede">As <b>variáveis locais</b> são declaradas no cabeçalho ou no corpo de um bloco de código e só podem ser usadas no bloco em que foram declaradas.</p>
      <p>Construtores e métodos são blocos, então seus <b>parâmetros também são variáveis locais</b>: só podem ser usados dentro desse construtor ou método. Variáveis locais não podem ser declaradas ${c('public')} nem ${c('private')}.</p>
      ${pre(M.BONUS)}
      <p>A figura executa ${c(M.SC_CALL)} em um jogador com pontuação ${P.s}:</p>
      <ul><li>${c('level')} (um parâmetro) aparece quando a chamada começa, guardando ${M.SC.level}.</li>
      <li>${c('bonus')} aparece na sua declaração e vive até o fim do método.</li>
      <li>${c('k')}, declarada no cabeçalho do ${c('for')}, existe só dentro do laço. ${c('bonus')} passa a ser ${bonusSteps.join(', then ')}; então ${c(`k <= level`)} é falso e ${c('k')} desaparece. Um ${c(M.K_AFTER.line)} depois do laço não compilaria (<i>${M.K_AFTER.err}</i>).</li>
      <li>${c("score += bonus;")} faz a pontuação ser ${M.SC_SCORE}. Quando o método termina, ${c('level')} e ${c('bonus')} somem; o campo ${c('score')}, parte do objeto, permanece.</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "Variáveis locais, que existem enquanto o seu bloco executa",
  },
  {
    kicker: '3.8', title: "Sombreamento", sub: "um parâmetro com o nome de um campo",
    body: `
      <p class="lede">Quando uma variável local ou um parâmetro tem o mesmo nome de uma variável de instância, dentro desse método ou construtor o nome se refere à <b>variável local</b>, e não à variável de instância.</p>
      <p>Dar aos parâmetros de um construtor os nomes dos campos fica legível, mas:</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>Dentro do construtor, ${c('score')} significa o parâmetro. ${c("score = score;")} atribui o parâmetro a ele mesmo; o campo nunca é definido e fica com o valor padrão. O programa imprime ${M.SH_PRINT[0]}.</p>
      <p>O código compila sem reclamação: o erro só aparece quando o programa executa. A próxima página o corrige.</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "A palavra-chave this", sub: "uma referência ao objeto atual",
    body: `
      <p class="lede">Dentro de um método de instância ou de um construtor, a palavra-chave <b>${c('this')}</b> é uma variável especial que guarda uma referência ao <b>objeto atual</b>: o objeto cujo método ou construtor está sendo chamado.</p>
      ${pre(M.THIS)}
      <p>${c('this.score')} é o campo do objeto que está sendo construído; ${c('score')} sozinho continua sendo o parâmetro. Agora os campos recebem ${P.s} e ${P.l}, e o programa imprime ${M.SH_PRINT[1]}. Na figura, ${c('this')} é uma seta de dentro da chamada para o próprio objeto.</p>
      <p>${c('this')} também pode passar o objeto atual como argumento. Um ${c("Player")} pode se entregar a um treinador (página 3.6):</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")} treina o próprio ${c('p')}: sua pontuação passa a ser ${M.REF_PRINT}.</p>
      <p><b>Métodos de classe não têm ${c('this')}</b>: eles não são chamados em um objeto. Usá-lo em um deles não compila (<i>${M.STATIC_THIS.err}</i>).</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "A classe: um molde que nomeia os dados que todo Player guarda (score, lives), o construtor que os define e os métodos que os usam. Ela não guarda nenhum score próprio.", facts: () => [['fields', "score, lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore, addPoints"]] },
  objects: { text: "Cada new cria um objeto separado: seu próprio score e lives, definidos pelo construtor a partir dos argumentos.", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: "Uma variável de um tipo de classe guarda uma referência a um objeto (a seta), e não o objeto.", facts: () => M.STAMP.map(o => [o.v, `→ o Player criado por new Player(${o.s}, ${o.l})`]) },
  blackbox: { text: "O método, visto de fora: sua assinatura e o que ele faz. Seu corpo pode mudar sem que nenhuma chamada mude.", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["corpo agora", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "A chamada: um argumento entra, um valor volta. Quem chama nunca vê como.", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "O projeto: todos os atributos e todos os comportamentos da classe, antes de qualquer código.", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "Decomposição em métodos: playRound é construído a partir de três métodos menores, cada um com uma tarefa.", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound chama", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "O método em teste. part / whole é divisão inteira: 0 sempre que part é menor que whole.", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "Testes sob uma variedade de condições. Os típicos passam; aqueles em que a parte é menor que o todo encontram o bug.", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["falhou em todos", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "Os campos do objeto são private: só o código dentro da classe Player pode usá-los.", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "Os métodos public são as portas: outra classe alcança os campos apenas por meio deles.", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score, lives"]] },
  caller: { text: "Código em outra classe. p.score é recusado na compilação; p.addPoints é permitido.", facts: () => [["p.score += 10", "não compila"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "A memória que new aloca para o objeto. Seus campos começam nos valores padrão; o corpo do construtor os define.", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "Os parâmetros do construtor: variáveis locais que guardam os argumentos, existentes só enquanto ele executa.", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p recebe a referência que a chamada ao construtor retorna.", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ o novo Player" : "ainda não definido"]] },
  lamp: { text: "Nenhum construtor foi escrito, então o construtor padrão de Java criou este objeto: cada campo no valor padrão do seu tipo.", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m se refere ao novo Lamp.", facts: () => [['m', "→ o Lamp"]] },
  lframe: { text: "O parâmetro e a variável local da chamada, avançando junto com o rastreamento.", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return envia o valor de volta à chamada e sai do método, laço e tudo.", facts: () => [['returned', String(M.LV_RET)], ["verificações do laço feitas", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "O objeto: seus campos só mudam por meio de seus modificadores.", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p guarda uma referência; s guarda uma cópia do score, um int só seu.", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "O score do objeto recebe os pontos.", facts: () => [["score depois", String(M.PR_SCORE)]] },
  pcaller: { text: "O bonus de quem chamou: o método recebeu uma cópia do seu valor, então ele não muda.", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts: uma cópia do valor de bonus. Atribuir 0 a ele não muda nada fora do método.", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "O Player de p. Alterado por meio de q, então p vê a mudança.", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "O Player criado dentro de train. Só q se refere a ele; quando train retorna, nada mais se refere.", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p: sua seta nunca se move.", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q: uma cópia da referência de p. Reatribuir q move apenas a seta de q.", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q se refere a", r.k >= 3 ? "o novo Player" : r.k >= 1 ? "o Player de p" : '—']]; } },
  team: { text: "O Team: seu campo captain guarda uma referência a um Player.", facts: () => [['captain', "→ um Player"]] },
  captain: { text: "Um Player, alcançado de dois modos: pelo captain de t e por c. Uma mudança por qualquer um deles é uma mudança nele.", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t se refere ao time; c recebe a referência que getCaptain retorna.", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "A classe, com sua única variável de classe count.", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count: uma cópia, pertencente à classe. Cada chamada ao construtor soma 1.", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["objetos criados", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "Cada objeto tem suas próprias variáveis de instância, e nenhum tem o seu próprio count.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: "A classe: sua variável de classe count e seus métodos de classe.", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "Três objetos, três scores. Um método de classe não sabe de qual deles se trata sem um parâmetro.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "O que um método de classe alcança: variáveis e métodos de classe diretamente; variáveis e métodos de instância apenas por meio de um parâmetro.", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount: count", "reset: recusado", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "O objeto: score é um campo, então sobrevive à chamada.", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "As variáveis locais da chamada. level e bonus vivem durante o método inteiro; k só dentro do laço for.", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "O objeto sendo construído: seus campos só são definidos se o construtor os nomear.", facts: (s, look) => [['printed', `${M.SH_PRINT[0]} com score = score; ${M.SH_PRINT[1]} com this.score = score;`]] },
  shframe: { text: "Os parâmetros score e lives sombreiam os campos; this é uma referência ao objeto sendo construído.", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p recebe a referência ao novo Player.", facts: () => [['p', "→ o novo Player"]] },
};
