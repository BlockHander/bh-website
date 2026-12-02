// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Lógica sequencial", sub: "circuitos que lembram",
    body: `
      <p class="lede">Os circuitos do Capítulo 2 esquecem: mude as entradas e a saída antiga se perde. Um computador precisa lembrar, desde o endereço da próxima instrução até cada variável. A memória nasce de um só truque: a <b>realimentação</b>.</p>
      <p>Ligue dois inversores em anel. Se Q é 1, o inversor de baixo faz Q̄ valer 0, e o de cima transforma esse 0 de volta em 1. O anel se mantém sozinho: ele é <b>biestável</b>, com dois estados estáveis, e fica em qualquer um deles enquanto houver energia.</p>
      <p>Para guardar um novo bit, algo precisa forçar o anel para o outro estado, o empurrão vermelho na figura. Depois ele mantém o novo valor com a mesma firmeza.</p>
      <p>Circuitos com memória são <b>sequenciais</b>: suas saídas dependem do que aconteceu antes, não só das entradas de agora. Este capítulo constrói o latch e o flip-flop a partir desse anel, depois os registradores, os contadores e as máquinas de estados, e termina com a velocidade de clock que eles permitem e as matrizes de células que formam uma memória.</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "Dois inversores guardando um bit",
  },
  {
    kicker: '3.1', title: "O latch SR", sub: "set, reset e manutenção",
    body: `
      <p class="lede">Troque os inversores por portas NOR e o anel ganha duas entradas que podem empurrá-lo: S (set) e R (reset).</p>
      <p>Uma NOR dá 1 só quando as duas entradas são 0. Assim, um 1 em R força Q a 0, e um 1 em S força Q̄ a 0, o que faz Q valer 1. Com as duas em 0, cada NOR apenas inverte a saída da outra e o latch <b>mantém</b> o valor.</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q (inalterado)", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0 (e Q̄ 0)", "não permitido"]])}
      <p>A figura executa manter, set, manter, reset, manter. Note o terceiro passo: S voltou a 0, mas Q continua 1. Isso é memória.</p>
      <p>S = R = 1 é evitado: faz as duas saídas valerem 0, então Q e Q̄ deixam de ser opostos, e quando as duas entradas caem juntas para 0 o latch pode se acomodar para qualquer lado. O latch D da próxima página é construído para que esse caso nunca aconteça.</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "Um latch SR",
  },
  {
    kicker: '3.2', title: "O latch D", sub: "transparente enquanto o clock está alto",
    body: `
      <p class="lede">Um latch SR pergunta “set ou reset?”. A maioria dos circuitos quer perguntar algo mais simples: “guarde este bit agora.” O <b>latch D</b> faz isso.</p>
      <p>Ele tem uma entrada de dados D e uma entrada de clock CLK. Duas portas na frente de um latch SR fazem S = D e R = NOT D, mas só enquanto CLK é 1. Então:</p>
      <ul><li>enquanto CLK é 1, o latch é <b>transparente</b>: Q segue D;</li><li>enquanto CLK é 0, ele é <b>opaco</b>: Q mantém o valor que D tinha quando CLK caiu.</li></ul>
      <p>As faixas sombreadas da figura são os momentos em que CLK é 1. Dentro delas, o Q vermelho copia D, inclusive o pulso curto na segunda fase alta; fora delas, Q fica plano.</p>
      <p>A transparência é o problema. Se a saída de um latch alimenta uma lógica que alimenta a própria entrada, um valor pode correr pelo laço várias vezes durante uma fase alta. Os projetistas querem que cada valor avance exatamente um passo por ciclo de clock, e é isso que o flip-flop oferece.</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "Formas de onda de um latch D",
  },
  {
    kicker: '3.3', title: "O flip-flop D", sub: "uma amostra por borda de subida",
    body: `
      <p class="lede">Coloque dois latches D em sequência com clocks opostos e você tem um <b>flip-flop D</b>: ele copia D para Q só no instante em que CLK sobe de 0 para 1.</p>
      <p>O primeiro latch (o mestre) é transparente enquanto CLK é 0; o segundo (o escravo), enquanto CLK é 1. Eles nunca são transparentes ao mesmo tempo, então os dados só passam no momento em que o clock sobe e o mestre fecha enquanto o escravo abre. Em qualquer outro momento, Q se mantém.</p>
      <p>Compare os dois traços de Q da figura. O flip-flop muda apenas nas ${M.EDGES.length} bordas de subida (as linhas vermelhas). O pulso curto em D no segundo ciclo, que o latch deixou passar, nunca chega ao Q do flip-flop, porque D era 0 nas duas bordas ao redor dele.</p>
      <p>Essa é a base do projeto <b>síncrono</b>, usado por quase todo chip digital: todo o estado vive em flip-flops com um único clock, e entre as bordas a lógica combinacional calcula o próximo estado. Tudo avança exatamente um passo por ciclo. O pequeno triângulo no símbolo de um flip-flop marca sua entrada de clock sensível à borda.</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "Um flip-flop D contra um latch",
  },
  {
    kicker: '3.4', title: "Registradores e o banco de registradores", sub: "flip-flops em fileira",
    body: `
      <p class="lede">Um <b>registrador</b> é um conjunto de <i>n</i> flip-flops que compartilham um clock e guardam um valor de <i>n</i> bits. Um registrador de 32 bits são 32 flip-flops.</p>
      <p>Um processador guarda seus valores de trabalho em um <b>banco de registradores</b>: um conjunto de registradores com portas para lê-los e escrevê-los. O RISC-V tem 32 registradores de 32 bits (na versão de 32 bits), chamados ${c('x0')} a ${c('x31')}. A figura mostra ${M.NREG} com conteúdos inventados.</p>
      <ul><li>As <b>portas de leitura</b> são combinacionais: dê o número de um registrador e seu valor sai, por um multiplexador. Duas portas de leitura permitem que uma instrução como ${c('add')} leia os dois operandos de uma vez. Aqui elas leem ${c(`x${M.READ[0]}`)} e ${c(`x${M.READ[1]}`)}.</li>
      <li>A <b>porta de escrita</b> só altera um registrador na borda do clock. Um decodificador transforma o número do registrador em uma habilitação one-hot, de modo que só esse registrador carrega o dado de escrita. Aqui ${M.WRITE.value} vai para ${c(`x${M.WRITE.reg}`)}.</li></ul>
      <p>Como as escritas acontecem na borda e as leituras a qualquer momento, uma instrução pode ler um registrador e escrever no mesmo em um ciclo, e ela lê o valor antigo. No RISC-V, ${c('x0')} é ligado ao 0: as escritas nele são descartadas.</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "Um banco de registradores",
  },
  {
    kicker: '3.5', title: "Contadores", sub: "um registrador e um somador em laço",
    body: `
      <p class="lede">O circuito sequencial útil mais simples conta: um registrador cuja saída passa por um somador que soma 1 e volta à entrada do registrador.</p>
      <p>Entre as bordas do clock, o somador calcula contagem + 1. A cada borda de subida, o registrador o carrega. Assim, o registrador passa por 0, 1, 2, … , ${M.CMAX - 1} e volta a 0, porque ${M.CB} bits guardam ${M.CMAX} valores (o overflow do Capítulo 1, agora útil).</p>
      <p>Todo processador tem um desses no centro: o <b>contador de programa</b> (PC), que guarda o endereço da próxima instrução e em geral soma 4 (uma instrução de 32 bits) a cada ciclo. O Capítulo 5 acrescenta o multiplexador que permite a um desvio carregar outra coisa.</p>
      <p>Os processadores também contam ciclos para medir o tempo do código. O RISC-V tem um contador de ciclos de 64 bits; a ${M.GHZ} GHz, um contador de 32 bits voltaria a zero depois de ${M.WRAP32.toFixed(2)} segundos, mas um de 64 bits dura cerca de ${Math.round(M.WRAP64)} anos.</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "Um contador de 3 bits",
  },
  {
    kicker: '3.6', title: "Máquinas de estados finitos", sub: "estado, entradas, próximo estado",
    body: `
      <p class="lede">Todo circuito sequencial é uma <b>máquina de estados finitos</b> (FSM): um registrador com o estado atual, uma lógica que calcula o próximo estado a partir do estado e das entradas, e uma lógica que calcula as saídas.</p>
      <p>A figura é um clássico: o controlador de semáforo de duas ruas que se cruzam, A e B, com sensores TA e TB que informam o tráfego. Ele tem ${M.STATES.length} estados, portanto ${M.NBITS} flip-flops:</p>
      ${tbl(['state', "luz A", "luz B", "próximo estado"], [['S0', 'green', 'red', "S0 enquanto TA, senão S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "S2 enquanto TB, senão S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>A cada pulso do clock, a máquina lê os sensores e segue uma seta. As saídas, as duas luzes, dependem só do estado: é uma máquina de <b>Moore</b>. Em uma máquina de <b>Mealy</b>, as saídas também podem depender diretamente das entradas, o que pode economizar estados, mas permite que uma saída mude entre as bordas do clock.</p>
      <p>Projetar uma é um trabalho mecânico: desenhe o diagrama, numere os estados em binário, escreva as tabelas-verdade do próximo estado e das saídas, e construa-as como no Capítulo 2. A unidade de controle de um processador é uma máquina de estados desse mesmo tipo, só que maior.</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "Um controlador de semáforo",
  },
  {
    kicker: '3.7', title: "Temporização e o período do clock", sub: "com que rapidez o clock pode pulsar",
    body: `
      <p class="lede">Em uma borda do clock, o registrador 1 lança um novo valor. Ele precisa atravessar a lógica e chegar ao registrador 2 um pouco antes da borda seguinte. Essa corrida define o período do clock.</p>
      <p>Três atrasos, com valores hipotéticos:</p>
      <ul><li><b>t<sub>pcq</sub></b>, clock para Q: quanto tempo depois da borda a saída do registrador 1 muda (${T.pcq} ps);</li><li><b>t<sub>pd</sub></b>: o caminho crítico pela lógica (${T.pd} ps);</li><li><b>t<sub>setup</sub></b>: quanto tempo antes da borda a entrada do registrador 2 precisa estar estável (${T.setup} ps).</li></ul>
      <p>O período do clock precisa cobrir os três:</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>portanto o clock pode chegar a 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz. Para ir mais rápido, encurte a lógica entre os registradores (o Capítulo 6 a divide em estágios de pipeline).</p>
      <p>Existe uma segunda regra. A entrada do registrador 2 também precisa ficar estável por um <b>tempo de hold</b> depois da borda (${T.hold} ps), então o caminho mais rápido não pode ser rápido demais: t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>, em que t<sub>ccq</sub> e t<sub>cd</sub> são os menores atrasos. Aqui ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps, então a regra é cumprida. Uma violação de hold não se corrige reduzindo o clock, e por isso é o defeito mais temido.</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "O orçamento de tempo de um ciclo",
  },
  {
    kicker: '3.8', title: "Matrizes de memória", sub: "SRAM e DRAM",
    body: `
      <p class="lede">Os registradores são rápidos, mas grandes. Para guardar milhões ou bilhões de bits, os chips usam <b>matrizes de memória</b>: uma grade de minúsculas células, de um bit cada.</p>
      <p>Cada linha da grade é uma palavra. O endereço vai a um <b>decodificador</b>, que ativa uma <b>linha de palavra</b>; cada célula dessa linha se liga à <b>linha de bit</b> de sua coluna; e um <b>amplificador de sensor</b> na base de cada coluna transforma o sinal fraco em um 0 ou 1 limpo. A figura lê suas ${M.ROWS} linhas, um endereço de cada vez.</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["uma célula é", `${M.SRAM_T} transistores: dois inversores com realimentação cruzada e dois transistores de acesso`, `${M.DRAM_T} transistor e um capacitor`], ["guarda seu bit", "enquanto houver energia", `como carga que vaza: cada linha é reescrita (refrescada) em milissegundos, ${M.REFRESH_MS} ms no padrão DDR4`], ['speed', 'fast', 'slower'], ["densidade e custo por bit", "baixa densidade, cara", "alta densidade, barata"], ["usada para", "caches, bancos de registradores", "memória principal"]])}
      <p>Uma célula SRAM é o anel de inversores do início do capítulo com duas chaves a mais. Uma célula DRAM é bem menor, e por isso a memória principal é DRAM, e por isso lê-la é lento: a carga de um capacitor precisa ser detectada e depois reescrita. As duas perdem o conteúdo quando a energia acaba; o armazenamento que guarda dados (flash, discos) é outra tecnologia. O Capítulo 7 organiza essas memórias em uma hierarquia.</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "Uma matriz de memória 4 × 4",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "Dois inversores em anel: cada saída mantém a entrada do outro. Biestável.", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "Escrever significa dominar o anel por um instante.", facts: () => [['after', "o anel mantém o novo valor"]] },
  srl: { text: "Duas portas NOR com realimentação cruzada: S leva Q a 1, R o leva a 0, as duas em 0 mantêm.", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "Um latch D: Q segue D enquanto CLK é 1 e se mantém enquanto CLK é 0.", facts: () => [["transparente quando", "CLK = 1"]] },
  latchwave: { text: "CLK, D e o Q do latch ao longo de quatro ciclos de clock.", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `Um flip-flop D: ${M.FF_LATCHES} latches, mestre e escravo, em fases de clock opostas.`, facts: () => [["atualiza em", "apenas na borda de subida"]] },
  ffwave: { text: "O Q do flip-flop muda apenas nas bordas de subida; o Q do latch aparece abaixo para comparação.", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q (flip-flop)", M.QF[i]], ["Q (latch)", M.QL[i]]]; } },
  regs: { text: `Um banco de registradores: aqui, ${M.NREG} registradores de ${M.RW} bits (conteúdos hipotéticos).`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "A porta de escrita: o decodificador habilita um registrador; ele carrega na borda do clock.", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]} (antes da borda)`]] },
  rports: { text: "Duas portas de leitura: combinacionais, então os valores saem na hora.", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `Um registrador de ${M.CB} bits: seus flip-flops guardam a contagem.`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "Um somador calcula contagem + 1 entre as bordas.", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "A cada borda de subida, o registrador carrega contagem + 1.", facts: () => [["volta a zero depois de", M.CMAX - 1]] },
  states: { text: "O diagrama de estados: quatro estados, uma seta para cada transição.", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "As saídas dependem só do estado (uma máquina de Moore).", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["luz A", st[1]], ["luz B", st[2]]]; } },
  path: { text: "O registrador 1 lança em uma borda; o registrador 2 captura na seguinte.", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup (valores hipotéticos).", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "Uma grade de células de bit; cada linha é uma palavra.", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "O decodificador ativa exatamente uma linha de palavra.", facts: s => [["linha de palavra", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "As linhas de bit levam os bits da linha selecionada aos amplificadores de sensor.", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
