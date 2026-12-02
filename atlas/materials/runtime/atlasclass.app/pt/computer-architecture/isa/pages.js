// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "O conjunto de instruções", sub: "o vocabulário do processador, RISC-V",
    body: `
      <p class="lede">Um processador entende uma lista curta de comandos: somar estes registradores, carregar esta palavra, saltar para lá. Essa lista, com as regras para escrever cada comando em bits, é a sua <b>arquitetura de conjunto de instruções</b> (ISA).</p>
      <p>A ISA é o contrato entre o software e o hardware. Um compilador transforma ${c(M.C_LINE)} em instruções, um montador transforma cada instrução em um número de 32 bits, e qualquer processador que implemente a ISA, rápido ou lento, executa esse número do mesmo jeito.</p>
      <p>A figura acompanha um comando de cima a baixo. Com ${c('b')} no registrador ${c('x6')}, ${c('c')} em ${c('x7')} e ${c('a')} em ${c('x5')}, o compilador gera ${c(M.ASM_LINE)}, e o montador o codifica como ${c(M.hex(M.ADD_W))}.</p>
      <p>Este livro usa o <b>RISC-V</b> (“risque cinco”), uma ISA aberta iniciada na UC Berkeley em 2010 e hoje usada de microcontroladores a chips de data centers. Qualquer pessoa pode construí-la sem licença, e seu conjunto base é pequeno o bastante para ser aprendido por inteiro: este capítulo cobre a maior parte do conjunto base de inteiros de 32 bits, o RV32I. As ideias valem também para Arm e x86.</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "Um comando, compilado",
  },
  {
    kicker: '4.1', title: "O programa armazenado", sub: "instruções são dados na memória",
    body: `
      <p class="lede">A ideia por trás de todo computador moderno: o programa fica guardado na mesma memória que os dados, como números. Para rodar outro programa, basta carregar outros números.</p>
      <p>Um registrador especial, o <b>contador de programa</b> (PC), guarda o endereço da próxima instrução. O processador repete um ciclo para sempre:</p>
      <ol><li><b>busca</b> a palavra de 32 bits no endereço do PC;</li><li><b>decodifica</b>: qual operação, quais registradores;</li><li><b>executa</b>;</li><li>soma 4 ao PC (uma instrução tem 4 bytes), a menos que a instrução fosse um desvio ou salto que definiu o PC por conta própria.</li></ol>
      <p>As quatro instruções da figura ficam em endereços de palavra consecutivos:</p>
      ${tbl(['address', 'instruction', "código de máquina"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>Nada marca essas palavras como código. Se o PC apontasse para os dados do programa, o processador decodificaria os dados como instruções. Os sistemas operacionais marcam páginas de memória como executáveis ou não para impedir que invasores usem exatamente isso.</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "Busca na memória",
  },
  {
    kicker: '4.2', title: "Registradores", sub: "são 32, e as convenções para usá-los",
    body: `
      <p class="lede">A aritmética do RISC-V acontece apenas entre registradores. São 32, de ${c('x0')} a ${c('x31')}, cada um com 32 bits de largura no RV32I.</p>
      <p>Por que tão poucos? Os registradores são lidos a cada ciclo, então precisam ser pequenos e rápidos, e uma instrução precisa citar até três deles em seus 32 bits: com 32 registradores, cada nome ocupa 5 bits. Os valores que não cabem ficam na memória.</p>
      <p>${c('x0')} sempre vale 0 e ignora escritas. Esse único registrador torna muitas instruções gratuitas: copiar é ${c("addi x5, x6, 0")}, e carregar uma constante pequena é ${c("addi x5, x0, 42")}.</p>
      <p>O hardware trata os outros 31 do mesmo jeito, mas o software combina papéis, a <b>convenção de chamada</b>, para que funções compiladas separadamente possam chamar umas às outras. O código assembly usa os nomes dos papéis:</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "Trinta e dois registradores",
  },
  {
    kicker: '4.3', title: "Instruções aritméticas", sub: "três registradores, ou dois e uma constante",
    body: `
      <p class="lede">Uma instrução aritmética indica um destino e duas fontes: ${c("add rd, rs1, rs2")} significa rd = rs1 + rs2.</p>
      <p>A figura executa três, começando com ${c('x6')} = ${M.ARITH0.t1} e ${c('x7')} = ${M.ARITH0.t2}:</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>A última é uma instrução com <b>imediato</b>: o segundo operando é uma constante escrita dentro da instrução. Ela tem 12 bits, então vai de ${M.IMM_RANGE[0]} a ${M.IMM_RANGE[1]}. Não existe ${c('subi')}: ${c('addi')} com uma constante negativa resolve. Constantes maiores são montadas em dois passos, ${c('lui')} (carrega os 20 bits superiores) e depois ${c('addi')}; o ${c('li')} do montador faz isso por você.</p>
      <p>O mesmo padrão vale para as operações lógicas e de deslocamento: ${c('and')}, ${c('or')}, ${c('xor')}, ${c('sll')}, ${c('srl')}, ${c('sra')}, ${c('slt')}, cada uma com uma forma com imediato (${c('andi')}, ${c('slli')}, …). A multiplicação e a divisão estão na extensão M (${c('mul')}, ${c('div')}), que quase todo processador RISC-V inclui.</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "Operandos entram, resultado volta",
  },
  {
    kicker: '4.4', title: "Memória: loads e stores", sub: "as únicas instruções que tocam a memória",
    body: `
      <p class="lede">O RISC-V é uma arquitetura <b>load-store</b>: a aritmética trabalha só com registradores, e apenas loads e stores movem dados entre registradores e memória.</p>
      <p>A memória é um enorme vetor de bytes, cada um com um endereço. Uma palavra de 32 bits ocupa 4 bytes consecutivos, então os elementos de um vetor ${c('int')} ficam a 4 endereços de distância: A[<i>i</i>] está em base + 4<i>i</i>.</p>
      <p>Um load indica um registrador base e um deslocamento constante: ${c(`lw x9, ${M.LW.imm}(x10)`)} carrega a palavra no endereço x10 + ${M.LW.imm}. Com o vetor em ${c(h4(M.BASE))} em x10, isso dá ${c(h4(M.LW_ADDR))}, elemento A[${M.LW_INDEX}], e x9 passa a valer ${M.LW_VAL}. Um store faz o inverso: depois de ${c("addi x9, x9, 1")}, ${c(`sw x9, ${M.SW.imm}(x10)`)} escreve ${M.STORE_VAL} em A[3].</p>
      <p>Qual byte de uma palavra vem primeiro? O RISC-V é <b>little-endian</b>: o byte menos significativo fica no endereço mais baixo. A palavra ${c(M.hex(M.ENDIAN.word))} guardada em ${c(h4(M.ENDIAN.at))} fica assim: ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}. O x86 e a maioria dos sistemas Arm também são little-endian; os protocolos de rede enviam em big-endian.</p>
      <p>Os outros tamanhos têm seus próprios loads: ${c('lb')} e ${c('lbu')} (um byte, estendido com sinal ou com zeros), ${c('lh')} e ${c('lhu')} (2 bytes), e os stores ${c('sb')}, ${c('sh')}.</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "Um load e um store",
  },
  {
    kicker: '4.5', title: "Desvios e laços", sub: "mudando o contador de programa",
    body: `
      <p class="lede">As decisões e os laços vêm dos <b>desvios</b>: instruções que comparam dois registradores e, se o teste for verdadeiro, colocam no PC outro endereço em vez de PC + 4.</p>
      ${tbl(['branch', "salta se"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2 (com sinal)"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2 (com sinal)"], [c("bltu, bgeu"), "o mesmo, sem sinal"]])}
      <p>${c("j L")} salta sempre (é ${c("jal x0, L")}). Não existe “desvia se maior que”: troque os operandos de ${c('blt')}.</p>
      <p>A figura executa um laço que soma o vetor de ${M.N_ARR} elementos em ${c(h4(M.BASE))} (seu endereço está em ${c('a0')}):</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>Ele executa ${M.LOOP_STEPS} instruções e deixa soma = ${M.LOOP_SUM} em ${c('t1')}. Cada volta custa 7 instruções, e um compilador reduziria isso, por exemplo avançando um ponteiro em vez de recalcular ${c("i × 4")}. O teste no topo roda ${M.N_ARR + 1} vezes: na última, ele salta para fora.</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "Um laço que soma um vetor",
  },
  {
    kicker: '4.6', title: "Código de máquina", sub: "formatos de instrução",
    body: `
      <p class="lede">Toda instrução RISC-V tem 32 bits, divididos em campos. Poucos layouts fixos, os <b>formatos</b>, cobrem todas elas.</p>
      <ul><li><b>Tipo R</b> (três registradores): ${fieldRow(M.fieldsR(M.ADD_W))}. Essa é ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}.</li>
      <li><b>Tipo I</b> (um registrador e uma constante de 12 bits; também os loads): ${fieldRow(M.fieldsI(M.ADDI.w))}, que é ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}. A constante está em complemento de dois.</li>
      <li><b>Tipo S</b> (stores): a constante é dividida em torno de rs2 para que rs1 e rs2 fiquem onde o tipo R os tem: ${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}.</li></ul>
      <p>O <b>opcode</b> (os 7 bits menos significativos) indica o formato e a família; <b>funct3</b> e <b>funct7</b> escolhem a operação dentro dela: ${c('add')} e ${c('sub')} diferem apenas em um bit de funct7. Os tipos B (desvios), U (${c('lui')}) e J (${c('jal')}) embaralham suas constantes da mesma forma.</p>
      <p>Por que tanto cuidado? Com os campos de registrador no mesmo lugar em todos os formatos, o hardware pode começar a ler os registradores antes de descobrir qual é a instrução, e o bit de sinal de toda constante é sempre o bit 31. Regularidade é velocidade.</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "Três formatos",
  },
  {
    kicker: '4.7', title: "Chamadas de procedimento e a pilha", sub: "jal, ret e o salvamento de registradores",
    body: `
      <p class="lede">Uma chamada de função precisa saltar para a função e depois voltar. ${c("jal ra, square")} faz a primeira parte: guarda o endereço da próxima instrução (PC + 4) em ${c('ra')} e salta.</p>
      <p>A função retorna com ${c("jalr x0, 0(ra)")}, escrito ${c('ret')}: salta para o endereço em ${c('ra')}. Os argumentos vão em ${c('a0')}–${c('a7')} e o resultado volta em ${c('a0')}. A figura eleva ${M.ARG} ao quadrado: ${c('a0')} entra com ${M.ARG} e volta com ${M.RET}.</p>
      <p>Uma função que chama outra sobrescreve ${c('ra')}, então precisa salvá-lo antes, na memória, na <b>pilha</b>. A pilha cresce para baixo, a partir dos endereços altos, e ${c('sp')} aponta para o seu topo. A função cria um <b>quadro</b> subtraindo de ${c('sp')} (${M.FRAME} bytes, mantendo ${c('sp')} múltiplo de 16), guarda o que precisa manter e restaura tudo antes de retornar:</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>(Esta ${c('square')} não chama ninguém, então salvar ${c('ra')} não é necessário aqui; ele aparece porque toda função que chama outra precisa fazer isso.) O mesmo quadro guarda os registradores ${c('s')} salvos e as variáveis locais. Como cada chamada tem seu próprio quadro, a recursão simplesmente funciona.</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "Uma chamada, um quadro, um retorno",
  },
  {
    kicker: '4.8', title: "RISC e CISC", sub: "duas formas de projetar um conjunto de instruções",
    body: `
      <p class="lede">RISC-V é um <b>RISC</b> (computador com conjunto reduzido de instruções): instruções simples, de um só tamanho, com aritmética apenas em registradores. O x86, na maioria dos PCs, é um <b>CISC</b> (computador com conjunto complexo de instruções).</p>
      ${tbl(['', "RISC (RISC-V, Arm)", "CISC (x86)"], [["tamanho da instrução", `fixo: ${M.RV_LEN} bytes`, `de 1 a ${M.X86_MAX} bytes`], ["operandos na memória", "apenas loads e stores", "a maioria das instruções pode usar a memória"], ['registers', "31 de uso geral + zero", "16 de uso geral (x86-64)"], ['decoding', "simples e paralela", "precisa descobrir onde cada instrução termina"]])}
      <p>A figura coloca quatro instruções x86 em fila, com o comprimento de cada uma em bytes: ${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}. Um decodificador não sabe onde começa a próxima instrução até descobrir o tamanho desta. As palavras do RISC-V sempre começam a cada 4 bytes.</p>
      <p>O CISC fazia sentido quando a memória era escassa e o código era escrito à mão: código compacto e instruções poderosas. Hoje os processadores x86 traduzem internamente suas instruções em operações simples, parecidas com as do RISC, e a diferença fica quase toda no decodificador. O RISC-V também tem uma extensão opcional comprimida, de instruções de 2 bytes, para código compacto, ainda com só dois tamanhos.</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "Tamanhos fixos e variáveis",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "Um comando em uma linguagem de alto nível.", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "A saída do compilador: uma instrução RISC-V.", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "A saída do montador: uma palavra de 32 bits.", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "As instruções são palavras na memória, a 4 bytes de distância.", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "O PC guarda o endereço da instrução que está sendo buscada; em geral avança de 4 em 4.", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "Buscar, decodificar, executar, atualizar o PC: para sempre.", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "32 registradores; x0 vale sempre 0. Nomes pela convenção de chamada.", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "Os registradores que as instruções leem e escrevem.", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "A ALU faz a operação.", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "Palavras do vetor, a 4 bytes de distância (valores hipotéticos).", facts: () => M.ARR.map((v, i) => [`A[${i}] em ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "Um load ou store soma um deslocamento constante a um registrador base.", facts: () => [["base x10", h4(M.BASE)], ["deslocamento do load", M.LW.imm], ["deslocamento do store", M.SW.imm]] },
  addr: { text: "O endereço efetivo: base + deslocamento.", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "Little-endian: o byte menos significativo primeiro.", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "Os registradores do laço depois de cada instrução.", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "O vetor que está sendo somado (valores hipotéticos).", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "Tipo R: funct7, rs2, rs1, funct3, rd, opcode.", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "Tipo I: uma constante de 12 bits em complemento de dois substitui funct7 e rs2.", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "Tipo S: a constante é dividida para que rs1 e rs2 fiquem no lugar.", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "A pilha cresce para baixo; um quadro guarda registradores salvos e variáveis locais.", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["ra salvo", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp desce ${M.FRAME} bytes para criar um quadro e sobe de volta para liberá-lo.`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra guarda o endereço de retorno; a0, o argumento e depois o resultado.", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V: toda instrução tem 4 bytes, alinhada.", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86: instruções de 1 a ${M.X86_MAX} bytes.`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
