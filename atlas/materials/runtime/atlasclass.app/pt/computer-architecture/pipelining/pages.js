// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Pipeline", sub: "instruções que se sobrepõem",
    body: `
      <p class="lede">Uma lavanderia tem uma lavadora, uma secadora e uma mesa de dobrar. Se você faz uma carga de cada vez, do começo ao fim, a lavadora fica parada enquanto você seca e dobra. Comece a próxima lavagem assim que a primeira carga for para a secadora, e todas as máquinas ficam ocupadas.</p>
      <p>O processador de ciclo único do Capítulo 5 executa uma instrução de cada vez. Enquanto a memória de dados cuida de um load, a memória de instruções, o banco de registradores e a ALU ficam parados.</p>
      <p>Um processador com <b>pipeline</b> divide o caminho de dados em cinco estágios, com um registrador entre cada par, e começa uma nova instrução a cada ciclo. Cada instrução ainda passa por todos os estágios, mas cinco estão em andamento ao mesmo tempo, uma por estágio, como as cargas de roupa.</p>
      <p>Cada instrução leva tanto tempo quanto antes (na verdade, um pouco mais). O que melhora é a <b>vazão</b> (throughput): quantas instruções terminam por segundo.</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "Uma linha de montagem para instruções",
  },
  {
    kicker: '6.1', title: "Os cinco estágios", sub: "e o clock que eles permitem",
    body: `
      <p class="lede">O pipeline clássico do RISC divide cada instrução em cinco passos, cada um uma fatia do caminho de dados do Capítulo 5.</p>
      ${tbl(['stage', "o que faz", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>Os atrasos usam os mesmos tempos hipotéticos dos elementos do Capítulo 5. Os registradores de pipeline entre os estágios guardam os valores de cada instrução para o estágio seguinte, e cada um custa clock-para-Q mais setup: ${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps.</p>
      <p>O clock precisa caber no <b>estágio mais lento</b>: T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>, contra ${M.TC_SC} ps do projeto de ciclo único. Assim, o pipeline termina as instruções ${M.SPEED_IDEAL} vezes mais rápido, não 5 vezes: os estágios são desiguais (os rápidos esperam) e os registradores acrescentam custo.</p>
      <p>Agora uma instrução leva 5 × ${M.TC_P} = ${M.LAT_P} ps da busca até a escrita de volta, mais que ${M.TC_SC} ps. O pipeline troca latência por vazão.</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Cinco ciclos mais curtos",
  },
  {
    kicker: '6.2', title: "O diagrama de pipeline", sub: "k + n − 1 ciclos",
    body: `
      <p class="lede">Um <b>diagrama de pipeline</b> desenha uma linha por instrução e uma coluna por ciclo de clock. Cada instrução entra um ciclo depois da anterior, então sua linha fica deslocada uma coluna para a direita.</p>
      <p>Leia uma coluna para ver o que o processador faz naquele ciclo: no ciclo 5, a primeira instrução escreve de volta enquanto a quinta é buscada. A primeira instrução termina no ciclo 5; depois disso, uma termina a cada ciclo.</p>
      <p>Com <i>k</i> estágios, <i>n</i> instruções levam <b><i>k</i> + <i>n</i> − 1</b> ciclos: <i>k</i> para encher o pipeline, depois um por instrução restante. Aqui, ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}.</p>
      <p>Para ${big(M.N_BIG)} instruções: ${big(M.CYC_BIG)} ciclos × ${M.TC_P} ps = ${M.NS_P} ns, contra ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns no ciclo único, um ganho de ${M.SPEED_BIG} vezes. Em programas longos, o tempo de enchimento deixa de importar, e o CPI se aproxima de 1.</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "Uma linha por instrução",
  },
  {
    kicker: '6.3', title: "Hazards de dados", sub: "um valor necessário antes de ser escrito",
    body: `
      <p class="lede">O diagrama supôs que toda instrução é independente. O código real não é:</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} precisa do ${c('x5')} que ${c('add')} calcula. Mas ${c('add')} só escreve ${c('x5')} no banco de registradores em WB, no ciclo 5, enquanto ${c('sub')} o leria em ID, no ciclo 3. A leitura pega o valor antigo. Esse é um <b>hazard de leitura após escrita (RAW)</b>.</p>
      <p>A solução mais simples é a <b>parada</b> (stall): segurar ${c('sub')} em ID até o valor ser escrito. O banco de registradores é escrito na primeira metade de um ciclo e lido na segunda, então ${c('sub')} pode ler no ciclo 5, o mesmo em que ${c('add')} escreve. Isso custa ${M.HAZ_STALLS} ciclos perdidos, e instruções dependentes estão por toda parte.</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub espera add",
  },
  {
    kicker: '6.4', title: "Encaminhamento", sub: "usar um resultado antes de ele ser escrito de volta",
    body: `
      <p class="lede">O valor de que ${c('sub')} precisa existe muito antes de WB: a ALU o calcula no fim do ciclo 3, e ele fica no registrador de pipeline depois de EX.</p>
      <p>O <b>encaminhamento</b> (forwarding, ou bypass) acrescenta fios dos registradores de pipeline depois de EX e depois de MEM de volta às entradas da ALU, com multiplexadores para escolher. Uma <b>unidade de hazards</b> compara números de registradores: se uma instrução em EX lê um registrador que uma instrução uma ou duas à frente está para escrever, ela seleciona o valor encaminhado em vez do valor desatualizado do banco de registradores.</p>
      <p>Na figura, ${c('sub')} recebe ${c('x5')} direto do estágio EX de ${c('add')} (vermelho), e ${c('or')}, duas instruções atrás, recebe do estágio MEM (azul). Sem paradas: essas três ainda terminam uma por ciclo.</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "Valores enviados adiante",
  },
  {
    kicker: '6.5', title: "O hazard de uso após load", sub: "a única parada que o encaminhamento não elimina",
    body: `
      <p class="lede">Um load é diferente. Seu valor sai da memória de dados no fim de MEM, não de EX:</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} precisa de ${c('x5')} no início de seu EX, ciclo 4, mas o load só o tem no fim do ciclo 4. Nenhum fio consegue mandar um valor de volta a tempo. A unidade de hazards precisa parar ${c('add')} por <b>um ciclo</b> (uma <b>bolha</b> desce pelo pipeline em seu lugar) e depois encaminhar a partir do estágio MEM.</p>
      <p>Os compiladores ajudam com o <b>escalonamento</b>: movem uma instrução independente para entre o load e seu uso, de modo que o espaço faça trabalho útil em vez de parar.</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "Uma bolha",
  },
  {
    kicker: '6.6', title: "Hazards de controle", sub: "qual instrução vem a seguir?",
    body: `
      <p class="lede">O pipeline busca uma nova instrução a cada ciclo, mas depois de um desvio ele não sabe qual: o desvio só é decidido em EX.</p>
      <p>A política mais simples é <b>prever que não será tomado</b>: continuar buscando as instruções seguintes em ordem. Se o desvio não for tomado, nada se perde. Se for tomado, as duas instruções buscadas depois dele estão erradas; elas são <b>descartadas</b> (viram bolhas antes de escrever qualquer coisa) e a busca recomeça no destino.</p>
      <p>Um desvio tomado custa, portanto, ${M.BR_PENALTY} ciclos aqui. Antecipar a decisão do desvio (para ID) reduz isso a 1, ao custo de mais hardware em ID. Pipelines mais profundos decidem mais tarde e perdem mais: o Pentium 4 da Intel tinha um pipeline de 20 estágios, depois 31.</p>
      <p>Como os desvios são cerca de uma instrução em seis ou sete, esses ciclos perdidos se acumulam, e por isso os processadores tentam adivinhar melhor do que “não tomado”.</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "Duas instruções descartadas",
  },
  {
    kicker: '6.7', title: "Previsão de desvios", sub: "adivinhar a partir do histórico",
    body: `
      <p class="lede">Um <b>previsor dinâmico de desvios</b> lembra o que cada desvio fez antes, em uma pequena tabela indexada pelo endereço do desvio.</p>
      <p>Um previsor de <b>1 bit</b> adivinha o que o desvio fez da última vez. Pense em um laço que roda ${M.LOOP_N} vezes: seu desvio é tomado ${M.LOOP_N - 1} vezes e depois não é tomado uma vez, para sair. O previsor de 1 bit erra na saída e erra de novo na próxima vez que o laço começa, porque da última vez viu “não tomado”: ${M.MISS1} erros em ${M.LOOP_N}, ${M.ACC1 * 100}% de acertos.</p>
      <p>Um previsor de <b>2 bits</b> é um contador saturante com quatro estados. “Tomado” o sobe, “não tomado” o desce; ele prevê “tomado” nos dois estados de cima. Precisa de dois palpites errados seguidos para mudar de ideia, então a única saída só o enfraquece: ${M.MISS2} erro em ${M.LOOP_N}, ${M.ACC2 * 100}% de acertos.</p>
      <p>Os previsores modernos combinam os históricos de muitos desvios e acertam bem mais de 95% das vezes em código típico.</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "Erros: 1 bit contra 2 bits",
  },
  {
    kicker: '6.8', title: "CPI com paradas", sub: "o ganho real",
    body: `
      <p class="lede">Cada parada e cada descarte acrescenta ciclos, então o CPI de um pipeline real fica um pouco acima de 1. Considere um programa hipotético:</p>
      ${tbl(['', 'share', 'cost'], [["loads seguidos de um uso", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1 ciclo"], ["desvios previstos errado", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>.</p>
      <p>Pela equação de desempenho, tempo por instrução = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps, contra ${M.TC_SC} ps no ciclo único: <b>${M.SPEED_REAL}×</b> mais rápido. Os hazards custam parte dos ${M.SPEED_IDEAL}× ideais, mas o pipeline ainda ganha por larga margem, e por isso todo processador moderno tem pipeline.</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "Para onde vão os ciclos",
  },
  {
    kicker: '6.9', title: "Além do pipeline simples", sub: "superescalar e fora de ordem",
    body: `
      <p class="lede">Um pipeline termina no máximo uma instrução por ciclo. Para ir mais rápido, os processadores iniciam várias ao mesmo tempo.</p>
      <p>Um processador <b>superescalar</b> tem várias cópias do caminho de dados. O de largura dois da figura busca, decodifica e executa duas instruções por ciclo: ${M.WIDE_N} instruções independentes em ${M.WIDE_CYCLES} ciclos e, em regime estável, ${M.WIDE_IPC} instruções por ciclo (IPC), um CPI de 1/${M.WIDE_IPC}. Os núcleos de ponta de hoje têm largura de quatro a oito ou mais.</p>
      <p>A largura só ajuda se houver instruções independentes disponíveis. Um processador <b>fora de ordem</b> olha adiante, por uma janela de instruções futuras, e inicia qualquer uma cujas entradas estejam prontas, em vez de esperar a ordem do programa. A <b>renomeação de registradores</b> elimina as falsas dependências que vêm de reutilizar nomes de registradores, e um buffer de reordenação confirma os resultados na ordem do programa, de modo que o programa não percebe a diferença.</p>
      <p>Junto com a previsão de desvios, isso permite que um único núcleo mantenha centenas de instruções em andamento.</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "Duas instruções por ciclo",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "O pipeline de cinco estágios: uma instrução entra por ciclo.", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "Ciclo único: toda instrução paga pela mais lenta.", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "Cada estágio recebe um período de clock; os rápidos esperam.", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "Cinco instruções em um pipeline de cinco estágios.", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "Sem encaminhamento, sub espera em ID até add escrever x5.", facts: () => [['stalls', M.HAZ_STALLS], ["x5 escrito", "ciclo 5"]] },
  d_forward: { text: "Encaminhamento: os resultados vão dos registradores de pipeline direto para a ALU.", facts: () => [['stalls', 0], ["para sub", "de EX"], ["para or", "de MEM"]] },
  d_loaduse: { text: "O valor de um load só fica pronto depois de MEM: uma bolha.", facts: () => [['stalls', 1]] },
  d_branch: { text: "Um desvio tomado descarta as instruções buscadas depois dele.", facts: () => [["decidido em", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "Os resultados do desvio do laço e os erros de cada previsor (em vermelho).", facts: () => [['1-bit', `${M.ACC1 * 100}% de acertos`], ['2-bit', `${M.ACC2 * 100}% de acertos`]] },
  counter: { text: "O contador saturante de 2 bits.", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "não tomado"], ['actual', x.y ? 'taken' : "não tomado"]]; } },
  cpibar: { text: "CPI: um ciclo para cada uma, mais as paradas e os descartes.", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "Tempo por instrução, pela equação de desempenho.", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "Um superescalar de largura dois: duas instruções por estágio.", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
