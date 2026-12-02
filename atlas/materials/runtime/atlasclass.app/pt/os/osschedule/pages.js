// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "começa a executar", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Escalonamento de CPU", sub: "quem executa a seguir e como avaliar a escolha",
    body: `
      <p class="lede">Muitos processos estão prontos; um núcleo está livre. O <b>escalonador</b> escolhe qual executa. Toda escolha favorece alguém, então primeiro decida o que significa “bom”.</p>
      <p>Duas medidas, para uma tarefa (uma rajada de trabalho de um processo) que chega, espera, executa e termina:</p>
      <ul>
        <li><b>Tempo de turnaround</b> = o instante em que ela termina − o instante em que chegou. Bom para trabalho em lote: quanto falta para o resultado?</li>
        <li><b>Tempo de resposta</b> = o instante em que ela executa pela primeira vez − o instante em que chegou. Bom para trabalho interativo: quanto falta para algo acontecer?</li>
      </ul>
      <p>Comece pela política mais simples, <b>primeiro a entrar, primeiro a sair</b> (FIFO, também chamada de primeiro a chegar, primeiro a ser servido). Na figura, três tarefas chegam no instante 0, na ordem A, B, C (tempos em ms, hipotéticos):</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>Turnaround médio: (${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms. B e C precisam de só ${M.CONVOY[1].len} ms cada, mas esperam ${M.CONVOY[0].len} ms atrás de A. Esse é o <b>efeito comboio</b>: tarefas curtas presas atrás de uma longa, como carros atrás de um caminhão em uma estrada de mão única.</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO e o comboio",
  },
  {
    kicker: "3.1 · SJF", title: "Tarefa mais curta primeiro", sub: "as mesmas tarefas, uma ordem melhor",
    body: `
      <p class="lede">Se o escalonador soubesse quanto tempo cada tarefa precisa, poderia executar as curtas primeiro.</p>
      <p>A <b>tarefa mais curta primeiro</b> (SJF) executa, entre as tarefas que já chegaram, a que precisa de menos tempo. Nas mesmas três tarefas, ela executa B, C e depois A:</p>
      ${per(M.CONVOY, M.SJF)}
      <p>Turnaround médio: (${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms, contra ${f1(M.FIFO_T)} ms do FIFO. A termina no mesmo instante nos dois casos; B e C não esperam mais por ela.</p>
      <p>Quando todas as tarefas chegam juntas, o SJF dá o menor turnaround médio possível: colocar uma tarefa curta na frente de uma longa sempre ajuda mais a curta do que prejudica a longa.</p>
      <p>Dois problemas. Um escalonador real não sabe quanto tempo uma tarefa vai executar (só pode adivinhar pelo passado). E as tarefas não chegam todas de uma vez, como mostra a próxima página.</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO contra SJF",
  },
  {
    kicker: "3.2 · STCF", title: "Preempção", sub: "menor tempo restante primeiro",
    body: `
      <p class="lede">Agora A chega em 0, e B e C chegam em ${M.LATE[1].arrive} ms, logo depois de A começar.</p>
      ${jobs(M.LATE)}
      <p>O SJF não faz <b>preempção</b>: quando A já está executando, ele vai até o fim, então B e C esperam do mesmo jeito.</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>Turnaround médio de ${f1(M.SJF_LATE_T)} ms: o comboio voltou.</p>
      <p>O <b>menor tempo restante primeiro</b> (STCF, também chamado de shortest remaining time first) decide de novo sempre que uma tarefa chega. Em ${M.LATE[1].arrive} ms, A ainda precisa de ${M.LATE[0].len - M.LATE[1].arrive} ms; B e C precisam de ${M.LATE[1].len}. Então ele interrompe A, executa B e C e depois termina A:</p>
      ${per(M.LATE, M.STCF)}
      <p>Turnaround médio de ${f1(M.STCF_T)} ms. A preempção é o que a interrupção de timer do capítulo 1 torna possível: o escalonador pode retomar a CPU no meio de uma tarefa.</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF contra STCF",
  },
  {
    kicker: "3.3 · Round robin", title: "Round robin", sub: "o tempo de resposta e o seu preço",
    body: `
      <p class="lede">O STCF é excelente para o turnaround e fraco para a resposta: uma tarefa que chega atrás de tarefas curtas espera até todas terminarem. Diante de um teclado, isso parece defeito.</p>
      <p>O <b>round robin</b> (RR) executa cada tarefa pronta por uma <b>fatia de tempo</b> (também chamada de quantum) e passa para a seguinte, percorrendo todas em ciclo. Na figura, três tarefas iguais de ${M.EQUAL[0].len} ms chegam em 0:</p>
      ${tbl(['', "resposta média", "turnaround médio"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR, fatias de ${M.RR_Q} ms`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>O round robin faz todas as tarefas começarem quase de imediato (resposta de ${f1(M.RR_R)} ms contra ${f1(M.SJF_EQ_R)}). Mas, ao dividir a CPU por igual, ele estica cada tarefa até quase o fim, então o turnaround é pior (${f1(M.RR_T)} ms contra ${f1(M.SJF_EQ_T)}).</p>
      <p>Essa troca é geral: uma política justa em períodos curtos é ruim para o turnaround, e uma boa para o turnaround é injusta.</p>
      <p>O tamanho da fatia também importa. Fatias menores significam resposta melhor, mas mais trocas de contexto, cada uma puro custo extra (capítulo 2). As fatias reais vão de alguns milissegundos a dezenas de milissegundos, longas o bastante para que a troca custe uma pequena fração do tempo.</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF contra round robin",
  },
  {
    kicker: "3.4 · MLFQ", title: "Aprendendo com o passado", sub: "a fila multinível com retroalimentação",
    body: `
      <p class="lede">O escalonador quer o turnaround do SJF e a resposta do round robin, sem saber quanto tempo algo vai executar. Ele pode observar como as tarefas se comportam e se ajustar.</p>
      <p>A <b>fila multinível com retroalimentação</b> (MLFQ), descrita pela primeira vez por Corbató e colegas em 1962 para o sistema de tempo compartilhado CTSS, mantém várias filas, cada uma um nível de prioridade. Suas regras:</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>Na figura (fatias hipotéticas: ${M.LEVELS.map(l => l.q + ' ms').join(', ')} do nível mais alto para baixo), uma tarefa longa, limitada pela CPU, usa toda a sua cota em cada nível e afunda até o fundo, onde as fatias são mais longas. Uma tarefa interativa executa por um instante e depois espera por entrada, então nunca esgota a cota e fica no topo: executa logo sempre que está pronta.</p>
      <p>A regra 4 conta o tempo total usado em um nível, e não se a tarefa largou a CPU mais cedo. Caso contrário, um programa poderia enganar o escalonador cedendo a CPU um pouco antes de a fatia acabar. A regra 5, o <b>reforço</b> (aqui a cada ${M.BOOST} ms), impede que tarefas longas sofram <b>inanição</b> diante de um fluxo de tarefas interativas e deixa uma tarefa cujo comportamento mudou voltar a subir.</p>
      <p>O Windows e o macOS escalonam com projetos de filas de prioridade dessa família.</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "Uma fila multinível com retroalimentação",
  },
  {
    kicker: "3.5 · Divisão justa", title: "Divisão proporcional", sub: "bilhetes de loteria e os pesos do Linux",
    body: `
      <p class="lede">Um objetivo diferente: não é turnaround nem resposta rápidos, mas dar a cada tarefa uma <b>parcela</b> definida da CPU.</p>
      <p>O <b>escalonamento por loteria</b> (Waldspurger e Weihl, 1994) dá bilhetes a cada tarefa. A cada fatia de tempo, o escalonador sorteia um bilhete aleatório, e o dono dele executa. Na figura, A tem ${M.TICKETS.A} bilhetes e B tem ${M.TICKETS.B}, então A deveria receber ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% das fatias.</p>
      <p>Nos ${M.DRAWS} sorteios da figura, A ganha ${M.winsA(M.DRAWS)} (${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%), e não exatamente ${M.TICKETS.A}%: a aleatoriedade só é justa no longo prazo. Mesmo assim, é simples: não há histórico a guardar, e uma tarefa nova só recebe bilhetes.</p>
      <p>O Linux elimina a aleatoriedade. Seu escalonador para processos comuns (o Completely Fair Scheduler, de 2007, substituído pelo EEVDF no Linux 6.6, em 2023) acompanha quanto tempo de CPU cada processo já teve, ponderado por um <b>peso</b>, e executa o que está mais atrasado. O peso vem do valor <b>nice</b> do processo, de −20 (mais CPU) a 19 (menos):</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>Cada passo de nice muda o peso em cerca de 1.25×. A parcela de um processo é o peso dele sobre o total: dois processos ocupados com nice 0 e nice 5 recebem ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} e ${pct(1 - M.cpuShare(0, 5))} de um núcleo, perto dos 75 para 25 da loteria, sem sorte nenhuma.</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "Uma loteria",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "O FIFO executa as tarefas na ordem em que chegam. Uma tarefa longa na frente faz as curtas esperarem.", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["turnaround médio", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "Turnaround: fim − chegada. Resposta: primeira execução − chegada.", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "FIFO no comboio: B e C esperam atrás de A.", facts: () => [["turnaround médio", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "O SJF executa primeiro a tarefa que chegou e é mais curta: B, C e depois A.", facts: () => [["turnaround médio", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "O SJF nunca faz preempção: A, já em execução, termina primeiro, mesmo que B e C sejam mais curtas.", facts: () => [["turnaround médio", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "O STCF decide de novo a cada chegada e interrompe A em favor das tarefas mais curtas.", facts: () => [["turnaround médio", `${f1(M.STCF_T)} ms`], ["A interrompido em", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B e C chegam enquanto A executa.", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "SJF em tarefas iguais: cada uma executa até o fim, na sua vez.", facts: () => [["resposta média", `${f1(M.SJF_EQ_R)} ms`], ["turnaround médio", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `Round robin com fatias de ${M.RR_Q} ms: todas as tarefas começam de imediato, todas terminam tarde.`, facts: () => [["resposta média", `${f1(M.RR_R)} ms`], ["turnaround médio", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "Níveis de prioridade: os níveis mais altos executam primeiro; os mais baixos recebem fatias mais longas.", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "Uma tarefa limitada pela CPU usa toda a sua cota em cada nível e desce.", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "Uma tarefa interativa larga a CPU para esperar por entrada antes de usar toda a cota, então fica no topo.", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "O reforço de prioridade: toda tarefa volta ao topo, para que nenhuma sofra inanição.", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "Bilhetes: cada fatia vai para o dono de um bilhete sorteado ao acaso.", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "Os sorteios até agora. A parcela só se aproxima de 75% no longo prazo.", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["vitórias de A", p.a]]; } },
};
