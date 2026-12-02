// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "falha compulsória" : "falha de conflito"));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Caches e memória", sub: "a hierarquia de memória",
    body: `
      <p class="lede">O pipeline do capítulo 6 quer uma nova instrução e, possivelmente, uma palavra de dados a cada ciclo, bem abaixo de um nanossegundo. A memória principal leva cerca de cem vezes mais para responder.</p>
      <p>Nenhuma tecnologia é ao mesmo tempo grande e rápida. Memórias pequenas, construídas no chip do processador (SRAM), são rápidas; as grandes (DRAM, flash) são lentas e baratas por byte. Por isso os computadores usam uma <b>hierarquia</b>: alguns registradores, depois vários níveis de <b>cache</b>, depois a memória principal e, por fim, o armazenamento.</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>Esses são números redondos típicos de um processador de desktop atual; os componentes reais variam. O objetivo é fazer a memória parecer tão grande quanto o nível mais baixo e quase tão rápida quanto o mais alto. Isso funciona porque os programas não acessam a memória ao acaso.</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "De pequena e rápida a grande e lenta",
  },
  {
    kicker: '7.1', title: "Localidade", sub: "por que as caches funcionam",
    body: `
      <p class="lede">Os programas mostram dois tipos de <b>localidade</b>:</p>
      <ul><li><b>Temporal</b>: o que é usado agora provavelmente será usado de novo em breve (as instruções de um laço, um total acumulado).</li>
      <li><b>Espacial</b>: o que está perto provavelmente será usado em breve (a próxima instrução, o próximo elemento de um vetor).</li></ul>
      <p>Uma cache aproveita os dois. Ela guarda os dados usados recentemente (temporal) e, em uma falha, busca um <b>bloco</b> (ou linha) inteiro de bytes vizinhos, não só a palavra pedida (espacial).</p>
      <p>A figura soma um vetor de ${M.ARR_N} palavras por uma cache com blocos de ${M.WORDS_PER_BLOCK} palavras. Ler ${c('a[0]')} dá falha e traz ${c('a[0..3]')}; as três leituras seguintes acertam. No total, ${M.LOC_MISSES} falhas em ${M.ARR_N} leituras, uma taxa de acertos de ${pct(M.LOC_HIT)}, embora o programa nunca tenha lido nenhuma palavra duas vezes. As caches reais usam blocos de 64 bytes, 16 palavras.</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "Uma falha por bloco",
  },
  {
    kicker: '7.2', title: "Encontrando dados em uma cache", sub: "tag, índice, deslocamento",
    body: `
      <p class="lede">Uma cache guarda cópias de alguns blocos da memória. Dado um endereço, como ela sabe onde procurar e se tem o dado?</p>
      <p>Uma cache de <b>mapeamento direto</b> dá a cada bloco exatamente um lugar, seu <b>conjunto</b>. O endereço é cortado em três campos:</p>
      <ul><li><b>deslocamento</b> (offset): qual byte dentro do bloco. Blocos de ${M.BLOCK} bytes precisam de log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} bits.</li>
      <li><b>índice</b>: qual conjunto. ${M.SETS} conjuntos precisam de ${M.IDX_BITS} bits.</li>
      <li><b>tag</b>: os ${M.TAG_BITS} bits restantes, guardados com o bloco, para distinguir todos os endereços que compartilham um conjunto.</li></ul>
      <p>Para ${c(M.hex(M.ADDR))}: deslocamento ${M.SPLIT.off}, índice ${M.SPLIT.idx}, tag ${M.SPLIT.tag}. A cache lê o conjunto ${M.SPLIT.idx}; se o seu <b>bit de validade</b> é 1 e a tag guardada é igual a ${M.SPLIT.tag}, é um <b>acerto</b> e o byte ${M.SPLIT.off} do bloco é o dado. Caso contrário, é uma <b>falha</b>: busca o bloco no nível seguinte, guarda-o com a nova tag e segue em frente.</p>
      <p>Essa cache guarda ${M.SETS} × ${M.BLOCK} = ${M.CAP} bytes. As caches L1 reais são centenas de vezes maiores, mas encontram os dados do mesmo jeito.</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "Para onde o endereço aponta",
  },
  {
    kicker: '7.3', title: "Acertos e falhas", sub: "uma cache de mapeamento direto em ação",
    body: `
      <p class="lede">Acompanhe uma cache minúscula de mapeamento direto, com quatro blocos de uma palavra, em oito loads. Com blocos de 4 bytes e 4 conjuntos, o conjunto é (endereço ÷ 4) mod 4.</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>As falhas vêm em tipos. Uma falha <b>compulsória</b> é o primeiro acesso a um bloco: inevitável. Uma falha de <b>conflito</b> acontece porque dois blocos disputam um conjunto: ${c('0x00')} e ${c('0x10')} vão os dois para o conjunto 0 e ficam se expulsando, embora os conjuntos 2 e 3 estejam quase vazios. (Um terceiro tipo, a falha de <b>capacidade</b>, vem de um conjunto de trabalho maior que a cache inteira.)</p>
      <p>Resultado: ${M.DM.hits} acertos em ${M.TRACE.length}, com ${M.DM.conflicts} falhas de conflito.</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "Oito loads, quatro conjuntos",
  },
  {
    kicker: '7.4', title: "Associatividade", sub: "mais de um lugar para um bloco",
    body: `
      <p class="lede">Uma cache <b>associativa por conjunto</b> deixa um bloco ir para qualquer uma das várias <b>vias</b> do seu conjunto. Os mesmos quatro blocos como dois conjuntos de duas vias: agora o conjunto é (endereço ÷ 4) mod 2.</p>
      <p>Quando um conjunto está cheio, a cache precisa escolher uma vítima. O <b>LRU</b> (o menos recentemente usado) expulsa o bloco que ficou mais tempo sem ser tocado, apostando na localidade temporal.</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>Agora ${c('0x00')} e ${c('0x10')} dividem o conjunto 0 em paz: ${M.SA.hits} acertos em vez de ${M.DM.hits}, e nenhuma falha de conflito. Só o último load, a um quarto bloco no conjunto 0, expulsa algo.</p>
      <p>O custo: cada busca compara a tag com todas as vias em paralelo, o que exige mais hardware e um pouco de tempo. Uma cache <b>totalmente associativa</b>, com um único conjunto guardando tudo, não tem falhas de conflito, mas só é prática quando é pequena. As caches L1 costumam ter de 4 a 12 vias.</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "Os mesmos loads, duas vias",
  },
  {
    kicker: '7.5', title: "Tempo médio de acesso à memória", sub: "o custo das falhas",
    body: `
      <p class="lede">Quão rápida a memória parece através de uma cache? Todo acesso paga o tempo de acerto, e as falhas pagam também a <b>penalidade de falha</b>:</p>
      <p><b>AMAT = tempo de acerto + taxa de falhas × penalidade de falha</b></p>
      <p>Com números hipotéticos, uma L1 de 1 ciclo, uma taxa de falhas de ${pct(M.A1.miss)} e uma ida de ${M.A1.penalty} ciclos à memória principal: AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} ciclos</b>. Uma taxa de acertos de 95% ainda deixa a memória seis vezes mais lenta que a cache.</p>
      <p>A solução é outro nível. Acrescente uma L2 com tempo de acerto de ${M.A2.l2hit} ciclos que falha em ${pct(M.A2.l2miss)} dos acessos que chegam a ela. A penalidade de falha da L1 passa a ser o próprio AMAT da L2: ${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} ciclos. Assim,</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} ciclos</b>.</p>
      <p>Cada nível pega a maior parte do que o nível acima perde, e por isso os processadores têm três.</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "Um nível contra dois",
  },
  {
    kicker: '7.6', title: "Escrita", sub: "write-through e write-back",
    body: `
      <p class="lede">Um store muda a cópia do bloco na cache. Quando a memória principal fica sabendo?</p>
      <p><b>Write-through</b>: todo store também escreve na memória. É simples e a memória está sempre atualizada, mas ${M.STORES} stores no mesmo bloco significam ${M.WT_WRITES} escritas lentas na memória. Um pequeno <b>buffer de escrita</b> deixa o processador continuar enquanto elas são esvaziadas.</p>
      <p><b>Write-back</b>: os stores mudam só a cache e ligam o <b>bit de sujo</b> (dirty) do bloco. A memória é escrita uma vez, quando o bloco sujo é expulso: ${M.WB_WRITES} escrita para todos os ${M.STORES} stores. Quase todas as caches modernas são write-back.</p>
      <p>Com vários núcleos, cada um com sua cache, uma cache write-back cria um novo problema: outro núcleo pode ter uma cópia desatualizada. Os protocolos de <b>coerência de cache</b> (como o MESI) controlam quais caches têm cada bloco e invalidam as cópias dos outros antes de uma escrita.</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "Dez stores",
  },
  {
    kicker: '7.7', title: "Memória virtual", sub: "cada programa com seu próprio espaço de endereços",
    body: `
      <p class="lede">Todo programa é compilado como se tivesse a memória inteira só para si. A <b>memória virtual</b> torna isso verdade: os endereços <b>virtuais</b> de cada programa são traduzidos para endereços <b>físicos</b> na memória principal.</p>
      <p>A memória é dividida em <b>páginas</b>, de ${M.PAGE / 1024} KiB cada no esquema Sv32 do RISC-V. Os ${M.PO_BITS} bits baixos de um endereço (2<sup>${M.PO_BITS}</sup> = ${M.PAGE}) são o deslocamento dentro da página e passam sem mudança; os ${M.VPN_BITS} bits altos são o <b>número da página virtual</b>, que a <b>tabela de páginas</b> mapeia para um número de página física.</p>
      <p>${c(M.hex(M.VA))}: página ${c(M.hex(M.VPN, 5))}, deslocamento ${c(M.hex(M.PO, 3))}. A tabela mapeia essa página para ${c(M.hex(M.PPN, 5))} (hipotético), dando ${c(M.hex(M.PA))}.</p>
      <p>O sistema operacional preenche as tabelas, então os programas ficam isolados: um não consegue sequer nomear a memória de outro. Uma página que não está na memória causa uma <b>falta de página</b> (page fault), e o SO a carrega do armazenamento. Uma tabela plana precisaria de 2<sup>${M.VPN_BITS}</sup> entradas × ${M.PTE_BYTES} bytes = ${M.FLAT_BYTES / 2 ** 20} MiB por programa, então o Sv32 usa ${M.PT_LEVELS} níveis de tabelas de ${M.PT_ENTRIES} entradas, criadas só onde são necessárias.</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "Do virtual ao físico",
  },
  {
    kicker: '7.8', title: "A TLB", sub: "uma cache para traduções",
    body: `
      <p class="lede">A tabela de páginas fica na memória principal, então traduzir todo endereço acrescentaria ${M.PT_LEVELS} leituras de memória a cada load, store e busca de instrução. Isso tornaria a cache inútil.</p>
      <p>A solução é outra cache. O <b>translation lookaside buffer</b> (TLB) guarda as traduções recentes, de número de página para número de página. Ele é pequeno (de dezenas a alguns milhares de entradas) e é consultado em todo acesso, junto com a cache L1.</p>
      <p>Como uma página tem ${M.PAGE} bytes, a localidade é ainda mais forte para páginas do que para blocos de cache: um laço sobre um vetor acessa a mesma página mil vezes. Na figura, uma TLB de ${M.TLB_N} entradas atende uma sequência de ${M.PAGES_TRACE.length} acessos a quatro páginas: ${M.TLB.hits} acertos, e as ${M.PAGES_TRACE.length - M.TLB.hits} falhas são o primeiro uso de cada página. Programas reais têm taxas de acerto da TLB acima de 99%.</p>
      <p>Em uma falha da TLB, o hardware (ou o SO) percorre a tabela de páginas e reabastece a TLB. As ideias deste capítulo, guardar em cache e traduzir, é o que permite a um processador com pipeline rodar a toda velocidade diante de uma memória cem vezes mais lenta.</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "Quatro entradas, doze acessos",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "A hierarquia de memória (números típicos).", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "Um vetor somado palavra por palavra.", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["taxa de acertos", pct(M.LOC_HIT)]] },
  blocks: { text: "Cada falha traz um bloco inteiro para a cache.", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "Um endereço dividido para a cache.", facts: () => [['tag', `${M.TAG_BITS} bits = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} bits = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} bits = ${M.SPLIT.off}`]] },
  dmcache: { text: "Uma cache de mapeamento direto: bit de validade, tag e dados em cada conjunto.", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "Mapeamento direto: um lugar por bloco.", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "Associativa por conjunto de duas vias, com LRU.", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "Um nível de cache.", facts: () => [["tempo de acerto", M.A1.hit], ["taxa de falhas", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "Dois níveis: a penalidade da L1 é o tempo de acesso da L2.", facts: () => [["tempo da L2", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "Write-through: a memória é escrita a cada store.", facts: () => [['stores', M.STORES], ["escritas na memória", M.WT_WRITES]] },
  wb: { text: "Write-back: a memória é escrita quando um bloco sujo sai.", facts: () => [['stores', M.STORES], ["escritas na memória", M.WB_WRITES]] },
  va: { text: "Um endereço virtual: número da página e deslocamento.", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "A tabela de páginas mapeia páginas virtuais em páginas físicas.", facts: () => [["página virtual", M.hex(M.VPN, 5)], ["página física", M.hex(M.PPN, 5)]] },
  pa: { text: "O endereço físico: novo número de página, mesmo deslocamento.", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "Os números de página que um programa usa, em ordem.", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "A TLB: traduções recentes.", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
