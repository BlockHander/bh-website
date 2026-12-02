// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "O processador de ciclo único", sub: "um caminho de dados e seu controle",
    body: `
      <p class="lede">Os capítulos 2 e 3 nos deram as peças: somadores, uma ALU, multiplexadores, registradores, memórias. O capítulo 4 nos deu as instruções. Agora ligamos as peças para que executem as instruções.</p>
      <p>A figura é um processador RISC-V completo para quatro tipos de instrução: ${c('lw')}, ${c('sw')}, as aritméticas do tipo R, como ${c('add')}, e ${c('beq')}. É o projeto ensinado no livro de Harris e Harris, um pouco simplificado.</p>
      <p>Ele é de <b>ciclo único</b>: cada instrução começa em uma borda do clock e termina na seguinte. Na borda, o PC carrega o próximo endereço; durante o ciclo, a instrução flui da esquerda para a direita pela lógica combinacional; na borda seguinte, o resultado é escrito em um registrador ou na memória.</p>
      <p>As duas metades de qualquer processador estão visíveis aqui. O <b>caminho de dados</b> move e transforma os dados: os barramentos largos na parte de baixo. A <b>unidade de controle</b>, em cima, lê o opcode da instrução e ajusta os multiplexadores e os sinais de habilitação de escrita para que o caminho de dados faça a coisa certa. Veja as quatro instruções acendendo, cada uma, um trajeto diferente.</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "Quatro instruções, quatro caminhos",
  },
  {
    kicker: '5.1', title: "Os elementos do caminho de dados", sub: "o que cada bloco faz",
    body: `
      <p class="lede">Cada bloco do caminho de dados é um dos circuitos dos capítulos anteriores.</p>
      ${tbl(['element', "o que faz"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>O estado fica em apenas três lugares: o PC, o banco de registradores e a memória de dados. Cada um é escrito na borda do clock (e só quando sua habilitação de escrita está ligada). Todo o resto, inclusive a leitura das memórias, é tratado como combinacional: dê um endereço e o dado sai após um atraso.</p>
      <p>O projeto mantém instruções e dados em memórias separadas, então um ciclo pode buscar uma instrução e carregar uma palavra. Os processadores reais têm uma memória principal, mas <b>caches</b> separadas de instruções e de dados (capítulo 7), que cumprem o mesmo papel.</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "Os elementos",
  },
  {
    kicker: '5.2', title: "Executando um load", sub: E.lw.asm,
    body: `
      <p class="lede">Um load usa quase todos os blocos, o que o torna o melhor para acompanhar primeiro: ${c(E.lw.asm)}.</p>
      <ol><li>O PC envia o endereço à memória de instruções, que devolve a instrução.</li>
      <li>O campo rs1 (${c('x9')}) vai à primeira porta de leitura do banco de registradores: ${c('x9')} = ${c(M.hex(E.lw.regs.x9))}. Ao mesmo tempo, o extensor extrai a constante 8 e a estende com sinal.</li>
      <li>O multiplexador ALUSrc escolhe a constante, e a ALU soma: ${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}.</li>
      <li>A memória de dados lê esse endereço: ${E.lw.val} (conteúdo hipotético).</li>
      <li>O multiplexador de resultado escolhe a saída da memória, que vai à porta de escrita do banco de registradores com rd (${c('x6')}) como endereço. Na borda do clock, ${c('x6')} passa a valer ${E.lw.val}.</li></ol>
      <p>Enquanto isso, o somador PC + 4 (azul) calculou o próximo endereço, e o PC o carrega na mesma borda. A figura acende cada fio quando o sinal chega a ele.</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "O caminho de um load",
  },
  {
    kicker: '5.3', title: "Executando um store", sub: E.sw.asm,
    body: `
      <p class="lede">Um store forma seu endereço exatamente como um load, mas escreve em vez de ler: ${c(E.sw.asm)}.</p>
      <p>A ALU calcula ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)} a partir de ${c('x9')} e da constante estendida com sinal. A segunda porta de leitura fornece o dado, ${c('x7')} = ${E.sw.regs.x7}, que vai direto à entrada de dados de escrita da memória.</p>
      <p>Dois sinais de controle diferem do load. <b>MemWrite</b> é 1, então a memória guarda ${E.sw.regs.x7} em ${M.hex(E.sw.addr)} na borda do clock. <b>RegWrite</b> é 0, então o que chegar à porta de escrita do banco de registradores é ignorado: um store não altera nenhum registrador.</p>
      <p>O extensor de imediato também funciona de outro modo: a constante do store está dividida em dois campos (o formato do tipo S do capítulo 4), então a unidade de controle ajusta <b>ImmSrc</b> para dizer quais bits reunir.</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "O caminho de um store",
  },
  {
    kicker: '5.4', title: "Executando uma instrução do tipo R", sub: E.rtype.asm,
    body: `
      <p class="lede">Uma instrução do tipo R lê dois registradores, opera sobre eles na ALU e escreve o resultado: ${c(E.rtype.asm)}.</p>
      <p>As duas portas de leitura são usadas: ${c('x6')} = ${E.rtype.regs.x6} e ${c('x7')} = ${E.rtype.regs.x7}. <b>ALUSrc</b> é 0, então o multiplexador passa o segundo registrador em vez de uma constante. O controle da ALU, ajustado pelos campos funct3 e funct7 da instrução, seleciona a soma: ${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}.</p>
      <p>A memória de dados não é necessária. <b>ResultSrc</b> é 0, então o multiplexador de resultado pega a saída da ALU e, com <b>RegWrite</b> ligado, ${c('x5')} passa a valer ${E.rtype.val} na borda do clock.</p>
      <p>Os mesmos fios servem ${c('sub')}, ${c('and')}, ${c('or')} e ${c('slt')}: só o controle da ALU muda. Acrescentar ${c('addi')} também custa quase nada: é o caminho do tipo R com ALUSrc apontando para a constante, como um load sem a memória.</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "O caminho de um add",
  },
  {
    kicker: '5.5', title: "Executando um desvio", sub: E.beq.asm,
    body: `
      <p class="lede">Um desvio decide de onde vem a próxima instrução: ${c(E.beq.asm)} salta 16 bytes adiante se ${c('x5')} for igual a ${c('x6')}.</p>
      <p>A ALU subtrai os dois registradores (${E.beq.regs.x5} − ${E.beq.regs.x6} = 0) e levanta sua flag <b>zero</b>. Em paralelo, o somador de desvio calcula o destino: o PC, ${M.hex(E.beq.pc)}, mais o deslocamento estendido com sinal, 16, dá ${M.hex(E.beq.target)}.</p>
      <p>O multiplexador do PC então escolhe: se a instrução é um desvio <i>e</i> zero é 1, o destino; caso contrário, PC + 4. Esse sinal de seleção é <b>PCSrc</b> = Branch AND Zero. Aqui os registradores são iguais, então o próximo PC é ${M.hex(E.beq.next)}.</p>
      <p>O deslocamento é relativo ao endereço do próprio desvio, então o código pode ser carregado em qualquer lugar da memória e seus desvios continuam funcionando. Os deslocamentos de desvio do RISC-V são sempre pares (as instruções ficam em endereços pares), então o formato do tipo B não guarda o bit mais baixo, dobrando o alcance para ±4 KiB.</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "O caminho de um desvio tomado",
  },
  {
    kicker: '5.6', title: "A unidade de controle", sub: "do opcode aos sinais de controle",
    body: `
      <p class="lede">A unidade de controle é lógica combinacional com o opcode como entrada e os sinais de controle como saída. Todo o seu trabalho é uma tabela-verdade:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>: escreve no banco de registradores na borda. <b>MemWrite</b>: escreve na memória de dados.</li><li><b>ALUSrc</b>: o segundo operando da ALU vem de um registrador (0) ou da constante (1).</li><li><b>ResultSrc</b>: escreve de volta o resultado da ALU (0) ou a palavra carregada (1).</li><li><b>ImmSrc</b>: a constante de qual formato estender. <b>Branch</b>: isto é um desvio.</li><li><b>ALUOp</b>: soma (00), subtração (01) ou olhar funct3 e funct7 (10). Um segundo decodificador, pequeno, a transforma no controle da ALU do capítulo 2.</li></ul>
      <p>Um x é um “don’t care” (tanto faz): nenhuma parte do caminho de dados usa esse sinal para essa instrução (um store não escreve em registrador, então a origem do resultado não importa). Os “tanto faz” permitem simplificar ainda mais a lógica.</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "Os sinais de controle",
  },
  {
    kicker: '5.7', title: "Desempenho", sub: "a instrução mais lenta define o clock",
    body: `
      <p class="lede">Quanto tempo um programa leva? Três fatores, a <b>equação clássica</b> do desempenho de um processador:</p>
      <p><b>Tempo de CPU = número de instruções × ciclos por instrução (CPI) × período do clock</b></p>
      <p>Em um processador de ciclo único, o CPI é exatamente 1, mas o período do clock precisa caber a instrução mais lenta. Com estes atrasos hipotéticos dos elementos (${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}), o caminho crítico de cada instrução é:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>O load é o mais lento: passa pelas duas memórias. Assim, T<sub>c</sub> = ${M.TC} ps (${M.GHZ.toFixed(2)} GHz), e toda instrução paga esse tempo, até um add que precisa de ${M.pathPs('rtype')} ps. Um programa de ${big(M.IC)} instruções leva ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s.</p>
      <p>Esse desperdício é a falha do projeto de ciclo único. Os processadores reais dividem cada instrução em etapas, uma por ciclo mais curto, e sobrepõem as etapas de instruções diferentes: é o pipeline, capítulo 6.</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "O caminho de cada instrução",
  },
  {
    kicker: '5.8', title: "Lei de Amdahl", sub: "acelerar uma parte do trabalho",
    body: `
      <p class="lede">Torne uma parte do computador mais rápida e o todo acelera menos do que você espera, porque o resto continua tão lento quanto antes. Gene Amdahl pôs um número nisso em 1967.</p>
      <p>Se uma fração <i>f</i> do tempo é gasta na parte que você melhora, e você a torna <i>s</i> vezes mais rápida, o ganho total é</p>
      <p><b>ganho = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>A figura toma <i>f</i> = ${M.AM.f} e acelera a parte vermelha para ${M.AM.s}×. No total: 1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>, não ${M.AM.s}×. Mesmo uma parte infinitamente rápida só remove a barra vermelha: o limite é 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×.</p>
      <p>Duas lições que os projetistas aplicam em toda parte: <b>faça o caso comum ser rápido</b>, pois só um <i>f</i> grande compensa; e, na computação paralela, a parte que não pode rodar em paralelo limita o ganho, por mais processadores que você some. Com 95% de trabalho paralelo, mil núcleos dão menos de 20×.</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "Acelerando 80% do trabalho",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "O caminho de dados de ciclo único: cada instrução em um ciclo de clock.", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "Barramentos: 32 fios cada, desenhados como uma só linha.", facts: () => [['width', "32 bits"]] },
  dp_lw: { text: "Um load: registrador + constante → endereço → memória → registrador.", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} em x6`]] },
  dp_sw: { text: "Um store: registrador + constante → endereço; o segundo registrador é escrito na memória.", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "Uma instrução do tipo R: dois registradores pela ALU, de volta a um registrador.", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "Um desvio: subtrair para comparar; PC + deslocamento se for zero.", facts: () => [["Galho", 1], ['zero', +M.EX.beq.taken], ["próximo PC", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "O caminho de dados, ajustado pela unidade de controle.", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "A tabela-verdade do decodificador principal.", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "O caminho crítico de cada instrução, somado a partir dos atrasos dos elementos (hipotéticos).", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "O período do clock precisa caber a instrução mais lenta.", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "Antes: a parte a melhorar e o resto.", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "Depois: só a parte melhorada encolhe.", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["parte acelerada", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
