// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>entradas</th><th>total depois do laço</th><th>exibido</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age (entrada)</th><th>esperado</th><th>real</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>falha</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>max depois</th><th>DISPLAY mostra</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Desenvolvimento criativo", sub: "colaboração, projeto e depuração",
    body: `
<p class="lede">Programas não são escritos de uma só vez. Eles são investigados, projetados, construídos de forma preliminar, testados e revistos, volta após volta, até fazerem o que seus usuários precisam.</p>
<p>A figura executa um processo de desenvolvimento comum: <b>${list(M.PHASES)}</b>. A bola vermelha é o trabalho em mãos; em cada estação ele pode mandar a equipe de volta a uma fase anterior. Cada volta deixa o programa (azul) mais completo: versão ${M.LAPS} depois de ${M.LAPS} voltas.</p>
<p>Um processo pode ser ordenado e intencional, seguindo fases de um plano, ou exploratório, testando ideias e ficando com o que funciona. Há muitos processos; estas quatro fases são comuns à maioria deles.</p>
<p>Este capítulo é a Grande Ideia 1 de AP Computer Science Principles, <b>Desenvolvimento Criativo</b>: ${M.EXAM.weight} da prova de múltipla escolha. Ele abrange o trabalho em conjunto (1.1), o que um programa faz e com quais entradas e saídas (1.2), como os programas são projetados, construídos e documentados (1.3) e como os erros são encontrados e corrigidos (1.4). É também o trabalho da <b>tarefa de desempenho Create</b>, a última página do capítulo.</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "O processo de desenvolvimento, volta por volta",
  },
  {
    kicker: '1.1', title: "Inovações computacionais", sub: "e as perspectivas que as melhoram",
    body: `
<p class="lede">Uma <b>inovação computacional</b> inclui um programa como parte integral de sua função.</p>
<p>Ela pode ser <b>física</b>, como um carro autônomo; <b>um software computacional não físico</b>, como um software de edição de imagens; ou <b>um conceito computacional não físico</b>, como o comércio eletrônico.</p>
<p>As inovações são aprimoradas por meio da <b>colaboração</b>. Uma colaboração eficaz produz uma inovação que reflete a diversidade de talentos e perspectivas das pessoas que a projetaram, e <b>perspectivas diversas ajudam a evitar o viés</b>: uma equipe cujos membros compartilham todos uma só experiência tende a construir para essa experiência.</p>
<p>A figura é uma equipe hipotética listando os casos que seu aplicativo deve tratar. ${M.PEOPLE[0].name} sozinho pensa em ${M.ALONE} dos ${M.CASES}. Três desenvolvedores juntos pensam em ${M.TEAM}. O restante vem de <b>consultar os usuários</b>: ${M.ALL} de ${M.CASES}.</p>
<p>É por isso que a consulta e a comunicação com os usuários importam. As informações coletadas de usuários em potencial ajudam os desenvolvedores a entender o propósito do programa a partir de perspectivas diversas e a construir um programa que as incorpore plenamente.</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "Perspectivas, somadas",
  },
  {
    kicker: '1.1', title: "Trabalhando em conjunto", sub: "programação em pares, ferramentas on-line, habilidades interpessoais",
    body: `
<p class="lede">Grupos desenvolvem inovações com modelos comuns de colaboração. Um deles é a <b>programação em pares</b>.</p>
<p>Dois programadores compartilham um computador. O <b>piloto</b> (vermelho) digita o código; o <b>navegador</b> (azul) revisa cada linha conforme ela é escrita, percebe erros e pensa adiante. No meio da figura eles trocam: o papel acompanha o teclado, não a pessoa. O programa que estão escrevendo é o da próxima página.</p>
<p>As <b>ferramentas on-line</b> apoiam a colaboração ao permitir que programadores compartilhem ideias e documentos e deem feedback sobre eles, estejam ou não na mesma sala.</p>
<p>Equipes eficazes praticam <b>habilidades interpessoais</b>, incluindo, entre outras:</p>
<ul><li><b>comunicação</b>: dizer com clareza o que você está fazendo e por quê, e ouvir;</li>
<li><b>construção de consenso</b>: chegar a uma decisão que toda a equipe possa apoiar;</li>
<li><b>resolução de conflitos</b>: resolver divergências sobre o trabalho sem prejudicar a equipe;</li>
<li><b>negociação</b>: equilibrar o que os diferentes membros querem para chegar a um acordo.</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "Piloto e navegador",
  },
  {
    kicker: '1.2', title: "Programas e trechos de código", sub: "o que um programa faz e como",
    body: `
<p class="lede">Um <b>programa</b> é uma coleção de instruções que realiza uma tarefa específica quando executada por um computador. Um programa costuma ser chamado de <b>software</b>.</p>
${pre(M.AVG)}
<p>Um <b>trecho de código</b> é uma coleção de instruções que faz parte de um programa: aqui, o laço das linhas ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1} (azul na figura).</p>
<p>Um programa pode ser descrito <b>em linhas gerais</b>, pelo que faz: “ele exibe a média de três números digitados pelo usuário”. Ou <b>com mais detalhes</b>, pelo que faz e como suas instruções fazem isso: “ele atribui 0 a <code>total</code>; três vezes, lê um número para <code>n</code> e o soma a <code>total</code>; depois exibe <code>total / 3</code>.”</p>
<p>Um programa precisa <b>funcionar com uma variedade de entradas</b> e situações. A figura o executa duas vezes:</p>
${avgTable}
<p>Seu <b>comportamento</b> é como ele funciona durante a execução, muitas vezes descrito pela forma como o usuário interage com ele: o usuário digita três números e um número aparece.</p>
<p>Toda inovação tem um <b>propósito</b>: resolver um problema ou perseguir um interesse por meio da expressão criativa. Desenvolvedores que entendem o propósito têm mais facilidade para desenvolver o programa.</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "Um programa, executado com dois conjuntos de entradas",
  },
  {
    kicker: '1.2', title: "Entradas e saídas", sub: "dados entram, dados saem, de muitas formas",
    body: `
<p class="lede"><b>Entradas do programa</b> são dados enviados a um computador para serem processados por um programa. <b>Saídas do programa</b> são quaisquer dados enviados de um programa para um dispositivo.</p>
<p>Ambas vêm de várias formas: <b>tátil</b> (um toque, uma vibração), <b>áudio</b> (uma palavra falada, um som), <b>visual</b> (uma imagem de câmera, a tela) ou <b>texto</b>. A figura envia uma entrada de cada forma, em sequência, para um programa, e uma saída de cada forma para fora dele.</p>
<p>A entrada pode vir de um <b>usuário</b> ou de <b>outros programas</b>; a saída de texto no canto inferior direito vai para outro programa, para o qual ela é entrada.</p>
<p>As entradas geralmente afetam a saída que um programa produz. E a saída geralmente se baseia na entrada do programa <b>ou em seu estado anterior</b>: valores que ele guardou. Este programa mantém uma contagem (azul) das entradas que recebeu, então o mesmo toque na tela pode produzir uma saída diferente na segunda vez.</p>
<p>No programa da média da última página, as três chamadas a <code>INPUT()</code> eram suas entradas, e <code>DISPLAY</code> enviava sua saída para a tela.</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "Entradas entram, saídas saem",
  },
  {
    kicker: '1.2', title: "Eventos", sub: "instruções executam quando acionadas",
    body: `
<p class="lede">Um <b>evento</b> está associado a uma ação e fornece dados de entrada a um programa.</p>
<p>Eventos são gerados quando uma tecla é pressionada, um mouse é clicado, um programa é iniciado ou qualquer outra ação definida ocorre e afeta o fluxo de execução.</p>
<p>Na <b>programação orientada a eventos</b>, as instruções do programa são executadas quando acionadas, e não pelo fluxo sequencial de controle. Nada executa linha após linha a partir do topo: cada evento executa o procedimento que o trata, e o programa espera pelo próximo.</p>
${pre(M.EV_LINES)}
<p>A folha de referência da prova não tem sintaxe de eventos, então aqui cada tratador é um procedimento e um ambiente hipotético o chama quando seu evento acontece. Na figura, o programa é iniciado, o botão é clicado três vezes, uma tecla é pressionada e o botão é clicado mais uma vez. Os valores exibidos são ${M.EV_TRACE.at(-1).out.join(', ')}.</p>
<p><code>count</code> pertence ao programa inteiro, então a saída de cada clique depende dos eventos anteriores.</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "Eventos e seus tratadores",
  },
  {
    kicker: '1.3', title: "Processos de desenvolvimento", sub: "iterativo e incremental",
    body: `
<p class="lede">Um processo de desenvolvimento pode ser ordenado e intencional, ou exploratório por natureza. Existem muitos; a maioria usa fases de <b>investigação e reflexão</b>, <b>projeto</b>, <b>prototipagem</b> e <b>testes</b>.</p>
<p>Um processo <b>iterativo</b> exige refinamento e revisão com base em feedback, testes ou reflexão ao longo de todo o processo. Isso pode exigir voltar a fases anteriores. Na linha de baixo, o programa inteiro existe desde a primeira passagem, de forma preliminar; cada rodada de feedback (vermelho) o manda de volta, e todas as partes saem mais completas.</p>
<p>Um processo <b>incremental</b> divide o problema em partes menores e garante que cada parte funcione antes de acrescentá-la ao todo. Na linha de cima, uma parte é construída e testada por vez e só se junta ao todo quando passa no teste.</p>
<p>Os dois não são opostos. A maioria das equipes faz ambos: constrói parte por parte e revisa cada parte, e o todo, conforme chega o feedback.</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "Incremental e iterativo",
  },
  {
    kicker: '1.3', title: "Investigação e projeto", sub: "requisitos, especificação, storyboard, módulos",
    body: `
<p class="lede">O projeto de um programa começa com a <b>investigação</b>, para determinar seus <b>requisitos</b>.</p>
<p>A investigação identifica as restrições do programa e as preocupações e interesses das pessoas que vão usá-lo. Ela pode ser feita por ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))}.</p>
<p>Os <b>requisitos do programa</b> descrevem como um programa funciona e podem incluir uma descrição das interações com o usuário que ele deve oferecer. A <b>especificação</b> de um programa define seus requisitos. Para um aplicativo hipotético que reserva salas de estudo de uma biblioteca: ${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}.</p>
<p>A <b>fase de projeto</b> descreve como cumprir a especificação. Ela pode incluir:</p>
<ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
<p>A figura desenha duas delas: um <b>storyboard</b> da interface, uma tela por etapa, com o toque do usuário levando de uma tela à outra; e o programa organizado em <b>módulos</b>, um por requisito.</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "Da investigação ao projeto",
  },
  {
    kicker: '1.3', title: "Documentação", sub: "e o reconhecimento de código de outras pessoas",
    body: `
<p class="lede">A <b>documentação do programa</b> é uma descrição escrita da função de um trecho de código, evento, procedimento ou programa e de como ele foi desenvolvido.</p>
<p>Os <b>comentários</b> são uma forma de documentação escrita no programa para ser lida por pessoas; eles não afetam como o programa executa. Nem todos os ambientes de programação aceitam comentários, e a folha de referência da prova não tem nenhum, então na figura a documentação de cada procedimento fica ao lado dele.</p>
${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
<p><code>average([${M.DOC_EX.join(', ')}])</code> devolve ${M.average(M.DOC_EX)}. A documentação é escrita <b>durante todo o desenvolvimento</b>: o cartão de <code>average</code> cresce junto com seu código. Ela ajuda a desenvolver e manter programas corretos, sozinho ou em equipe, porque o próximo leitor (muitas vezes quem escreveu, mais tarde) consegue ver para que serve cada parte.</p>
<p>É importante <b>reconhecer</b> qualquer trecho de código desenvolvido em colaboração ou por outra fonte. O reconhecimento pode estar na documentação do programa e deve incluir a <b>origem ou o nome do autor original</b>. Na figura, <code>isEven</code> (azul) vem de outra fonte, e seu cartão diz isso.</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "Documentação e um reconhecimento de autoria",
  },
  {
    kicker: '1.4', title: "Erros de sintaxe, de execução e de lógica", sub: "quando cada um se manifesta",
    body: `
      <p class="lede">Três programas, cada um feito para exibir todas as notas em <code>[${M.SCORES.join(', ')}]</code>; cada um tem um erro.</p>
      <p>Um <b>erro de sintaxe</b> é um erro no programa em que as regras da linguagem de programação não são seguidas. No primeiro programa, falta o parêntese de fechamento na linha ${M.LANES[0].bad + 1}. O programa não executa de forma alguma: nenhuma linha roda e nada é exibido.</p>
      <p>Um <b>erro em tempo de execução</b> é um erro que ocorre durante a execução de um programa; cada linguagem de programação define seus próprios erros em tempo de execução. O segundo programa soma 1 a <code>i</code> antes de exibir, então exibe ${L1.out.join(' and ')} e depois pede <code>scores[${M.SCORES.length + 1}]</code>. Na folha de referência, um índice menor que 1 ou maior que o tamanho da lista é um erro, e o programa termina.</p>
      <p>Um <b>erro de lógica</b> é um erro no algoritmo ou programa que o faz se comportar de forma incorreta ou inesperada. O terceiro programa repete uma vez a menos. Nada o interrompe: ele executou até o fim, mas exibiu ${L2.out.length} de ${M.SCORES.length} notas. Só comparar a saída com a saída esperada revela o erro.</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>Corrigida, a linha 3 é <code>REPEAT LENGTH(scores) TIMES</code>.</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "Três tipos de erro",
  },
  {
    kicker: '1.4', title: "Erros de estouro (overflow)", sub: "um número fora do intervalo",
    body: `
<p class="lede">Um <b>erro de estouro (overflow)</b> ocorre quando um computador tenta tratar um número que está fora do intervalo de valores definido.</p>
<p>Muitas linguagens de programação armazenam inteiros em um número fixo de bits, o que limita o intervalo de valores. Considere uma linguagem hipotética que armazena números inteiros em ${M.BITS} bits: o maior que ela comporta é ${M.bits(M.BIG)}, que é ${M.BIG}.</p>
<p>A figura conta a partir de ${M.OV_FROM}. Cada passo inverte os bits que mudam. Em ${M.BIG}, somar 1 exige um quinto bit (${M.BIG + 1} é ${(M.BIG + 1).toString(2)}), e o armazenamento tem apenas ${M.BITS}: um estouro. O que acontece depois depende da linguagem: algumas param com um erro, outras guardam os bits que cabem e seguem com um valor errado (aqui, 0).</p>
<p>As linguagens reais usam mais bits, então seus limites são bem maiores, mas continuam sendo limites. A linguagem da folha de referência da prova é diferente: nela, o tamanho de um inteiro é limitado apenas pela memória do computador.</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "Um armazenamento de 4 bits estoura",
  },
  {
    kicker: '1.4', title: "Testes", sub: "entradas definidas, saídas esperadas",
    body: `
      <p class="lede">O <b>teste</b> usa entradas definidas para garantir que um algoritmo ou programa produza os resultados esperados. Quem programa usa os resultados para revisá-lo.</p>
      <p>O <b>requisito</b> de um teatro hipotético: abaixo de ${T.child}, ou de ${T.senior} em diante, o ingresso custa $${T.low}; todas as outras pessoas pagam $${T.full}. O requisito é o que diz a quem testa quais entradas tentar e o que esperar de cada uma.</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>Boas entradas de teste mostram os <b>diferentes resultados esperados</b> e ficam <b>nos extremos ou logo além deles</b> (o mínimo e o máximo) dos dados de entrada, onde os erros se concentram: aqui, ${T.child - 1} e ${T.child} de cada lado de um limite, ${T.senior - 1} e ${T.senior} de cada lado do outro, e a menor idade, 0.</p>
      ${testTable}
      <p>O teste em ${M.FAILS.join(', ')} falha: o código diz <code>age ≥ ${T.senior - 1}</code> onde o requisito quer dizer <code>age ≥ ${T.senior}</code>, um erro de lógica. Um teste com uma idade típica, como 40, nunca o teria encontrado.</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "Casos de teste para price(age)",
  },
  {
    kicker: '1.4', title: "Encontrar e corrigir erros", sub: "teste de mesa, visualização, depuração, exibição",
    body: `
      <p class="lede">Maneiras eficazes de encontrar e corrigir erros: <b>casos de teste</b>, <b>teste de mesa</b>, <b>visualizações</b>, <b>depuradores</b> e <b>instruções de saída extras</b>.</p>
      <p><code>findMax</code> deve devolver o maior número de uma lista. Testada com <code>[${M.MAX_IN.join(', ')}]</code>, ela devolve ${num(M.MAX_RET[0])}, e não ${num(M.MAX_WANT)}. Para ver por quê, quem programa acrescenta <code>DISPLAY(max)</code> dentro do laço (azul): uma instrução de saída extra.</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p>Fazendo o <b>teste de mesa</b>, uma linha por elemento:</p>
      ${traceTable}
      <p><code>max</code> nunca muda: nenhum elemento é maior que 0. Um <b>depurador</b> mostra a mesma coisa pausando o programa e exibindo suas variáveis (as células da figura, uma <b>visualização</b> do estado dele). O erro está na linha ${M.MAX_BAD + 1}: <code>max</code> começa em 0, que é maior que todos os elementos de uma lista só com números negativos.</p>
      <p>A correção é <code>${esc(M.MAX_FIX.trim())}</code>: começar de um elemento da lista. Executando de novo, a saída extra mostra ${M.MAX_TR[1].at(-1).out.map(num).join(', ')} e ela devolve ${num(M.MAX_RET[1])}. Então o <code>DISPLAY</code> extra é removido.</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "Depurando findMax",
  },
  {
    kicker: '1.1–1.4', title: "A tarefa de desempenho Create", sub: "seu próprio programa e perguntas sobre ele",
    body: `
      <p class="lede">A <b>tarefa de desempenho Create</b> é este capítulo posto em prática: um programa de sua escolha, desenvolvido com o processo, a documentação e os testes de 1.1–1.4.</p>
      <p>Você entrega três coisas no <b>AP Digital Portfolio</b>: o <b>código do programa</b>, um <b>vídeo</b> dele em execução e uma <b>Referência Personalizada do Projeto (PPR)</b>. Você recebe pelo menos ${M.EXAM.ptHours} horas de aula para ela. Seu programa deve incluir certos elementos, como listas e procedimentos.</p>
      <p>No dia da prova vem a <b>resposta escrita</b>: ${M.EXAM.wrMin} minutos, ${M.EXAM.wrQs} questões sobre o código da sua própria PPR, que você pode ver enquanto responde.</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>A tarefa e a resposta escrita juntas valem ${M.EXAM.ptShare} da nota AP; a prova de múltipla escolha (${M.EXAM.mcq} questões em ${M.EXAM.mcqMin} minutos) vale os outros ${M.EXAM.mcqShare}.</p>
      <p>Assim, as questões deste capítulo voltam a aparecer sobre o seu próprio programa: qual é o propósito e a função dele, quais são suas entradas e saídas, o que você testou e com quais entradas, e que erro você encontrou e corrigiu.</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "Entregue e depois respondida",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `Um processo de desenvolvimento comum: ${list(M.PHASES)}. Qualquer fase pode devolver o trabalho a uma fase anterior.`, facts: s => [["fase atual", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "O trabalho em andamento, passando de fase em fase. O feedback dos testes e da reflexão o faz dar mais uma volta.", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "O programa, mais completo a cada ciclo: primeiro um protótipo bruto, refinado pelo que os testes e a reflexão descobrem.", facts: s => [["versões criadas", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `${M.CASES} necessidades e situações que um aplicativo hipotético precisa tratar (em azul quando alguém pensa nelas).`, facts: () => [["uma pessoa desenvolvedora", `${M.ALONE} of ${M.CASES}`], ["três pessoas desenvolvedoras", `${M.TEAM} of ${M.CASES}`], ["com usuários consultados", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "Três pessoas desenvolvedoras com experiências diferentes e os usuários que elas consultaram. Cada uma acrescenta casos que as outras não viram: perspectivas diversas ajudam a evitar o viés.", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "Um computador, um teclado, compartilhados pela dupla.", facts: s => [["linhas escritas", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "Programação em pares: o piloto escreve, o navegador revisa cada linha e pensa à frente. Os dois trocam de papel com frequência.", facts: s => [["no teclado agora", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "Um programa: instruções que executam uma tarefa específica quando rodam. Este exibe a média de três números digitados pelo usuário.", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "Um trecho de código: instruções que fazem parte de um programa. Este é o laço que lê três entradas e mantém um total acumulado.", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "As variáveis enquanto o programa roda: total, a soma acumulada, e n, a entrada que acabou de ser lida.", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "Suas entradas, digitadas pelo usuário e lidas por INPUT(); sua saída, exibida na tela.", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "Um programa que recebe entradas e envia saídas. Ele mantém a contagem das entradas recebidas: a saída depende desse estado armazenado, e não apenas da entrada.", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "Entradas, em suas formas: tátil, áudio, visual e texto. A entrada pode vir de um usuário ou de outro programa.", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "Saídas: dados enviados do programa a um dispositivo, nas mesmas formas.", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "Dados em trânsito: entrada para o programa processar, saída dele para um dispositivo.", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "Três procedimentos, cada um executado quando o seu evento acontece, e não em ordem, de cima para baixo: programação orientada a eventos.", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "Ações que geram eventos: o início do programa, um clique do mouse, o toque em uma tecla.", facts: () => [["eventos no laço", `${M.EVENTS.length}`]] },
  event: { text: "Um evento: associado a uma ação, ele fornece entrada ao programa e dispara o seu tratador.", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "count, que todos os tratadores compartilham, e os valores exibidos até agora.", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "Incremental: o problema é dividido em partes; cada uma é feita para funcionar e testada antes de entrar no todo.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "Iterativo: o programa inteiro, refinado e revisado a cada passada após feedback, teste ou reflexão.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} de 4` : '—']]; } },
  feedback: { text: "Feedback: o que os testes, os usuários e a reflexão descobrem, devolvendo o trabalho a uma fase anterior.", facts: () => [] },
  investigate: { text: "Investigação: descobrir os requisitos, as restrições e as preocupações e interesses das pessoas que vão usar o programa.", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "A especificação: ela define os requisitos, que descrevem como o programa deve funcionar e as interações que deve oferecer.", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "Um storyboard: a interface do usuário desenhada tela por tela, na ordem em que o usuário a encontra.", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "O programa organizado em módulos: componentes funcionais, um para cada requisito.", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "Dois procedimentos. O primeiro escrito pela equipe; o segundo (azul) adaptado de outra fonte.", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "Documentação: o que cada procedimento faz e como foi desenvolvido, escrita enquanto o código é escrito.", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "Código de outra fonte. Usá-lo é permitido; reconhecê-lo, com a origem ou o autor original, é obrigatório.", facts: () => [["reconhecido em", "a documentação"]] },
  syntax: { text: "Um erro de sintaxe: as regras da linguagem são violadas (um parêntese faltando). O programa não roda de jeito nenhum.", facts: () => [['displays', 'nothing']] },
  runtime: { text: "Um erro em tempo de execução: acontece enquanto o programa roda. Aqui, um índice da lista além do fim da lista interrompe o programa.", facts: () => [["exibido antes de parar", L1.out.join(' ')]] },
  expect: { text: "O que os três programas deviam exibir: todas as notas, em ordem.", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "Um erro de lógica: o programa roda até o fim, mas se comporta de forma incorreta. Só comparar com a saída esperada o revela.", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `Um armazenamento de ${M.BITS} bits guarda os números inteiros de 0 a ${M.BIG}. Os blocos azuis são 1s.`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1} (não cabe)` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}, que precisa de ${M.BITS + 1} bits: fora do intervalo que o armazenamento comporta.`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "O procedimento em teste. A linha 3 tem um erro de lógica no limite da idade de pessoa idosa.", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["deveria ser", M.PRICE_FIX.trim()]] },
  tests: { text: "Casos de teste: entradas definidas, cada uma com a saída que o requisito espera. Azul passa; vermelho falha.", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax, com um DISPLAY extra (azul) acrescentado para acompanhar a mudança de max. Na segunda execução, a linha 3 está corrigida.", facts: s => [["linha 3", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "A entrada do teste. O elemento que está sendo examinado é vermelho.", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "num e max enquanto o procedimento roda: o que um depurador mostra quando pausa um programa.", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "O que o DISPLAY(max) extra mostra após cada elemento: o erro tornado visível.", facts: () => [["como escrito", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "A tarefa de desempenho Create: o código do seu programa, um vídeo dele em execução e a sua Referência Personalizada do Projeto.", facts: () => [["tempo de aula", `pelo menos ${M.EXAM.ptHours} horas`]] },
  portfolio: { text: "O AP Digital Portfolio, onde a tarefa é entregue.", facts: () => [["tarefa + resposta escrita", `${M.EXAM.ptShare} da nota`]] },
  written: { text: "A resposta escrita de fim de curso: questões sobre o código da sua própria PPR, que você vê enquanto responde.", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
