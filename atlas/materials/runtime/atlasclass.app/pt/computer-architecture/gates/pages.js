// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lógica combinacional", sub: "circuitos cuja saída depende apenas das entradas de agora",
    body: `
      <p class="lede">O capítulo 1 somou números no papel. Um processador os soma com circuitos feitos de um punhado de peças simples chamadas portas lógicas.</p>
      <p>A figura é um <b>somador completo</b>: cinco portas que somam três bits, os dois bits de uma coluna e o vai-um que chega, e produzem um bit de soma e um vai-um de saída. Ele percorre as oito combinações de entradas. Fios vermelhos levam um 1, os cinzas levam um 0.</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>A saída depende só das entradas neste momento: ele não tem memória. Circuitos assim são <b>combinacionais</b>. Este capítulo os constrói a partir de transistores: portas, álgebra booleana, o multiplexador, somadores e, por fim, a <b>ALU</b>, o coração aritmético de um processador. O capítulo 3 acrescenta memória.</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "Um somador completo, linha por linha",
  },
  {
    kicker: '2.1', title: "Transistores como chaves", sub: "CMOS: uma chave em cima, uma chave embaixo",
    body: `
      <p class="lede">Um transistor em um chip digital é usado como uma chave que um fio liga e desliga. Um processador moderno tem bilhões deles.</p>
      <p>Os chips usam dois tipos, chamados juntos de <b>CMOS</b> (complementary metal-oxide-semiconductor):</p>
      <ul><li>um transistor <b>nMOS</b> conduz quando sua porta é 1;</li><li>um transistor <b>pMOS</b> conduz quando sua porta é 0 (a bolinha no símbolo).</li></ul>
      <p>A porta mais simples, o inversor (NOT), tem um de cada. O pMOS liga a saída à alimentação, o nMOS ao terra, e a entrada comanda os dois. Quando A é 0, o pMOS conduz e puxa Y para 1. Quando A é 1, o nMOS conduz e puxa Y para 0. Exatamente um conduz de cada vez, então a saída é sempre acionada e quase nenhuma corrente passa entre a alimentação e o terra, e por isso o CMOS gasta tão pouca energia parado.</p>
      <p>A mesma ideia constrói todas as portas. Um NAND põe dois pMOS em paralelo acima da saída e dois nMOS em série abaixo dela: ${M.NAND_T} transistores. Um AND é um NAND seguido de um inversor, ${M.AND_T} transistores, e por isso os projetistas pensam em NANDs e NORs.</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "Um inversor CMOS",
  },
  {
    kicker: '2.2', title: "Portas lógicas", sub: "seis funções e suas tabelas-verdade",
    body: `
      <p class="lede">Uma porta recebe bits e devolve um bit. Sua <b>tabela-verdade</b> lista a saída para cada combinação de entradas: com <i>n</i> entradas, 2${sup('n')} linhas.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>: 1 quando ${d}.</li>`).join('')}</ul>
      <p>Na notação booleana, o AND se escreve como produto (<i>AB</i>), o OR como soma (<i>A</i> + <i>B</i>), o XOR como <i>A</i> ⊕ <i>B</i> e o NOT com uma barra (${ov("<i>A</i>")}) ou um apóstrofo.</p>
      <p>Só o NAND constrói todas as outras portas: NOT A é A NAND A, AND é NAND seguido de NOT, e OR é o NAND das entradas invertidas (próxima página). O NOR também faz isso. Portas com essa propriedade são chamadas <b>universais</b>.</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "Seis portas, quatro linhas",
  },
  {
    kicker: '2.3', title: "Álgebra booleana", sub: "regras para reescrever circuitos",
    body: `
      <p class="lede">A álgebra booleana permite reescrever um circuito em outro menor ou mais rápido que calcula a mesma função.</p>
      <p>A maioria das regras parece álgebra comum: <i>A</i>·1 = <i>A</i>, <i>A</i> + 0 = <i>A</i> e <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>. Algumas não: <i>A</i> + <i>A</i> = <i>A</i>, <i>A</i> + 1 = 1, <i>A</i> + ${ov("<i>A</i>")} = 1, <i>A</i>${ov("<i>A</i>")} = 0 e <i>A</i> + <i>AB</i> = <i>A</i>.</p>
      <p>O par mais útil são as <b>leis de De Morgan</b>:</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;e&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>Em palavras: o NAND é um OR com entradas invertidas, e o NOR é um AND com entradas invertidas. A figura confere a primeira lei do único jeito que uma tabela-verdade permite, linha por linha:</p>
      ${tbl(['A', 'B', 'NAND', "NOT A ou NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>“Empurrar a bolinha” é como os projetistas usam isso: um inversor pode atravessar uma porta se a porta mudar de AND para OR (ou o contrário) e todos os outros fios que passam por ela forem invertidos.</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "Dois circuitos, uma função",
  },
  {
    kicker: '2.4', title: "Da tabela-verdade ao circuito", sub: "soma de produtos",
    body: `
      <p class="lede">Qualquer tabela-verdade pode ser transformada em um circuito de forma mecânica: um AND para cada linha em que a saída é 1 e um OR para combiná-los.</p>
      <p>A função da figura é a <b>maioria</b>: Y é 1 quando pelo menos duas entre A, B, C são 1. Ela vale 1 em ${M.MINTERMS.length} linhas:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>Cada uma dessas linhas é um produto (um <b>mintermo</b>): ${ov("<i>A</i>")}<i>BC</i>, <i>A</i>${ov("<i>B</i>")}<i>C</i>, <i>AB</i>${ov("<i>C</i>")}, <i>ABC</i>. O OR deles é a <b>soma de produtos</b>, correta mas grande: quatro ANDs de 3 entradas e um OR.</p>
      <p>Simplifique. <i>ABC</i> pode se juntar a cada um dos outros: ${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>, e do mesmo modo para <i>AC</i> e <i>AB</i> (a regra <i>X</i> + <i>X</i> = <i>X</i> permite usar <i>ABC</i> três vezes). O resultado é o circuito da figura:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p>Um <b>mapa de Karnaugh</b> faz o mesmo agrupamento a olho para até quatro entradas, mais ou menos; as ferramentas de projeto o fazem por algoritmo para milhares. O vai-um de saída do somador completo é essa mesma função maioria.</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "Maioria de três",
  },
  {
    kicker: '2.5', title: "Multiplexadores e decodificadores", sub: "escolher e selecionar",
    body: `
      <p class="lede">Um processador está cheio de escolhas: qual registrador ler, qual valor escrever de volta, qual endereço vem em seguida. A peça que faz uma escolha é o <b>multiplexador</b>.</p>
      <p>Um multiplexador 2 para 1 (um <b>mux</b>) tem duas entradas de dados, D0 e D1, e uma entrada de seleção S. Quando S é 0, a saída é D0; quando S é 1, é D1:</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>Cada AND deixa passar sua entrada de dados só quando a seleção permite, e o OR pega a que passou. Um mux com 2${sup('k')} entradas precisa de <i>k</i> bits de seleção. Dados mais largos apenas repetem o circuito: um mux 2 para 1 de 32 bits são 32 deles compartilhando um único S.</p>
      <p>Um <b>decodificador</b> faz o trabalho inverso: <i>n</i> bits de entrada ligam exatamente uma de 2${sup('n')} saídas. Um decodificador 2 para 4 que recebe ${c('10')} levanta a saída ${M.DEC(1, 0).indexOf(1)}. Os decodificadores escolhem um registrador no banco de registradores ou uma linha em uma memória.</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "Um multiplexador 2 para 1",
  },
  {
    kicker: '2.6', title: "Somadores", sub: "o meio somador e o somador completo",
    body: `
      <p class="lede">Somar dois bits dá uma resposta de 2 bits: 1 + 1 = ${c('10')}. O bit baixo é A XOR B, o alto é A AND B.</p>
      ${tbl(['A', 'B', "C (vai-um)", "S (soma)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>Esse é o <b>meio somador</b>: um XOR e um AND. É “meio” porque não tem vai-um de entrada, então só consegue somar a coluna da direita.</p>
      <p>Toda outra coluna tem três bits para somar. O <b>somador completo</b> da primeira página do capítulo são dois meios somadores e um OR:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>Leia o vai-um em palavras: uma coluna gera vai-um se <b>gera</b> um por conta própria (<i>AB</i>: os dois bits são 1) ou se <b>propaga</b> o vai-um que chega (exatamente um bit é 1 e C<sub>in</sub> é 1). Essas duas ideias, gerar e propagar, são a base dos somadores mais rápidos.</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "Um meio somador",
  },
  {
    kicker: '2.7', title: "O somador com propagação de vai-um (ripple-carry)", sub: "um somador completo por bit, e uma espera",
    body: `
      <p class="lede">Para somar números de <i>n</i> bits, coloque <i>n</i> somadores completos lado a lado e ligue cada vai-um de saída ao vai-um de entrada seguinte.</p>
      <p>A figura soma ${M.RA} + ${M.RB} (${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))}) com ${M.RW} somadores completos. O bit 0 fica à direita, com vai-um de entrada 0. A resposta, ${M.RSUM}, precisa de um quinto bit: o vai-um de saída do último estágio.</p>
      <p>O problema é o tempo. O bit 3 não pode saber sua soma até que seu vai-um de entrada se estabilize, e isso espera pelo bit 2, que espera pelo bit 1. O vai-um <b>se propaga</b> (ripple) por todos os estágios. Se um estágio leva ${M.T_FA} ps do vai-um de entrada ao de saída (hipotético), um somador ripple de ${M.W32} bits pode levar ${M.W32} × ${M.T_FA} = ${M.T32} ps, ${M.T32 / 1000} ns. Com uma soma por ciclo de clock, só isso limitaria o clock a cerca de ${(1000 / M.T32).toFixed(2)} GHz.</p>
      <p>Somadores mais rápidos calculam os vai-uns em paralelo. Um somador <b>carry-lookahead</b> descobre, a partir dos sinais de geração e propagação de um grupo inteiro de bits de uma vez, se um vai-um sai do grupo. Os somadores de prefixo levam isso a um atraso que cresce com log₂ <i>n</i> em vez de <i>n</i>, ao custo de mais portas. A subtração não precisa de um novo somador: A − B = A + ${ov('B')} + 1, ou seja, B invertido com o vai-um de entrada igual a 1 (o complemento de dois do capítulo 1).</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "Um somador ripple-carry de 4 bits",
  },
  {
    kicker: '2.8', title: "A ALU", sub: "um bloco, várias operações",
    body: `
      <p class="lede">A <b>unidade lógica e aritmética</b> (ALU) calcula o que a instrução pedir: somar, subtrair, AND, OR, comparar. É um somador com algumas portas e um multiplexador escolhendo o resultado.</p>
      <p>Alguns bits de controle escolhem a operação. Em um projeto de livro didático comum para RISC-V (Harris e Harris), três bits fazem isso:</p>
      ${tbl(["controle da ALU", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>A subtração reaproveita o somador: inverta B e ponha o vai-um de entrada em 1, dando ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX} (8 bits). O <b>set less than</b> (slt) dá 1 se A &lt; B e 0 caso contrário; ele é calculado a partir do sinal de A − B (com uma correção para overflow).</p>
      <p>A ALU também informa a <b>flag zero</b>, que vale 1 quando todos os bits do resultado são 0. Um desvio como “se A é igual a B” subtrai e verifica o zero; o capítulo 5 a liga ao contador de programa.</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "A ALU, cinco operações",
  },
  {
    kicker: '2.9', title: "Atraso de propagação", sub: "o caminho crítico define a velocidade",
    body: `
      <p class="lede">Uma porta não responde instantaneamente. Seu <b>atraso de propagação</b> é o tempo desde a mudança de uma entrada até a saída se estabilizar, dezenas de picossegundos em um chip moderno.</p>
      <p>O atraso de um circuito é o do seu caminho mais lento de qualquer entrada a qualquer saída, o <b>caminho crítico</b>. Com estes atrasos hipotéticos de portas:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>os caminhos pelo somador completo são:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>O caminho crítico é <b>${M.CRIT[0]}</b>, ${M.pathDelay(M.CRIT)} ps. A soma fica pronta antes, mas nenhuma saída é confiável até ${M.pathDelay(M.CRIT)} ps depois que as entradas mudam.</p>
      <p>É daqui que vem a velocidade do clock. O capítulo 3 põe registradores antes e depois de um bloco de lógica; o clock não pode bater mais rápido do que o caminho mais lento entre eles leva para se estabilizar. Os projetistas encurtam os caminhos críticos com estruturas mais rápidas (somadores lookahead), menos portas em série ou dividindo o trabalho em estágios, que é o pipeline (capítulo 6).</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "O caminho crítico",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "Um somador completo: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "A tensão de alimentação é o 1 lógico, o terra é o 0 lógico.", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "O pMOS conduz quando sua porta é 0; o nMOS, quando é 1. Exatamente um está ligado.", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "A saída está ligada à alimentação ou ao terra, nunca aos dois.", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "A entrada comanda as duas portas ao mesmo tempo.", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "As seis portas básicas, todas com as mesmas entradas.", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND: 0 somente quando as duas entradas são 1.", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "Inverta cada entrada e depois faça OR: a mesma tabela do NAND (De Morgan).", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "Maioria: 1 quando duas ou mais entradas são 1.", facts: () => [["linhas com Y = 1", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC: três ANDs, depois OR.", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1.", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "O símbolo do multiplexador: entradas no lado largo, seleção na borda inclinada.", facts: () => [['inputs', "2ᵏ dados, k seleção"]] },
  ha: { text: "Meio somador: S = A ⊕ B, C = AB.", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} somadores completos, bit 0 à direita.`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `O vai-um passa por todos os estágios: ${M.T_FA} ps cada (hipotético).`, facts: s => [["estágios estabilizados", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["pior caso de 32 bits", `${M.T32} ps`]] },
  sums: { text: "Cada bit de soma só é definitivo depois que seu vai-um de entrada chega.", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "A ALU: um somador, portas lógicas e um multiplexador escolhendo o resultado.", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "Dois operandos de 8 bits.", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "O resultado e a flag zero (1 quando o resultado é 0).", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "Bits de controle vindos da instrução escolhem a operação.", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "Todos os caminhos de uma entrada a uma saída; o mais lento é o caminho crítico.", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
