// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n = x => x.toLocaleString('en-US');
const MB = x => x / M.KB / M.KB;
const { vpn, off } = M.split(M.VA), pfn = M.PTABLE[M.split(M.VA).vpn];
const levelsBits = Array(M.X64.levels).fill(M.X64.bits).join(' + ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Memória virtual", sub: "cada processo tem seus próprios endereços",
    body: `
      <p class="lede">Dois programas guardam algo no endereço 1000. Eles não colidem, porque nenhum dos endereços é real: cada um é traduzido para um lugar diferente da memória física, a cada acesso.</p>
      <p>Um endereço que um programa usa é um <b>endereço virtual</b>. A <b>unidade de gerenciamento de memória</b> (MMU) do hardware o transforma em um <b>endereço físico</b> a cada instrução executada. O kernel monta a tradução; o hardware a executa, porque fazê-la em software a cada acesso seria devagar demais.</p>
      <p>A tradução mais simples é a de <b>base e limite</b>: dois registradores por processo. Na figura (hipotética), um processo de ${M.BOUNDS / M.KB} KB fica em ${M.BASE / M.KB} KB em uma memória de ${M.PHYS_KB} KB:</p>
      ${tbl(["endereço virtual", 'check', "endereço físico"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "nenhum: uma falha, o kernel é chamado"]])}
      <p>Isso dá as três coisas para as quais a memória virtual serve: <b>isolamento</b> (um processo não consegue nomear a memória de outro), <b>transparência</b> (o programa não precisa saber onde realmente está) e <b>eficiência</b> (o hardware faz o trabalho).</p>
      <p>Mas base e limite colocam o espaço de endereçamento inteiro em um único pedaço contíguo, incluindo o espaço não usado entre o heap e a pilha. O resto do capítulo o substitui por páginas.</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "Base e limite",
  },
  {
    kicker: "4.1 · Paginação", title: "Paginação", sub: "páginas de tamanho fixo, uma tabela para encontrá-las",
    body: `
      <p class="lede">Corte o espaço de endereçamento virtual em <b>páginas</b> de tamanho fixo e a memória física em <b>quadros</b> do mesmo tamanho. Qualquer página pode ir para qualquer quadro.</p>
      <p>Então um endereço virtual tem duas partes. Os bits altos são o <b>número da página virtual</b> (VPN); os bits baixos são o <b>deslocamento</b> (offset) dentro da página. Só a VPN é traduzida, pela <b>tabela de páginas</b> do processo, em um <b>número de quadro físico</b> (PFN); o deslocamento é mantido.</p>
      <p>A máquina de brinquedo da figura: um espaço de endereçamento de ${2 ** M.VA_BITS} bytes (endereços de ${M.VA_BITS} bits) e páginas de ${M.PAGE_B} bytes, então ${M.OFF_BITS} bits de deslocamento e ${M.VPN_BITS} bits de VPN.</p>
      ${tbl(['step', 'value'], [["endereço virtual", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN (alto " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["deslocamento (baixo " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["tabela de páginas: VPN " + vpn, `PFN ${pfn}`], ["endereço físico", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>Cada entrada da tabela de páginas também leva bits que o hardware verifica: <b>válido</b> (esta página faz parte do espaço de endereçamento?), <b>presente</b> (está na memória agora?), <b>proteção</b> (pode ser escrita? executada?), além dos bits <b>referenciado</b> e <b>sujo</b> (dirty), que o hardware liga quando a página é usada ou escrita.</p>
      <p>As páginas acabam com a fragmentação externa: a memória livre é uma lista de quadros iguais, e qualquer quadro livre serve.</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "Traduzindo com uma tabela de páginas",
  },
  {
    kicker: "4.2 · Tabelas de páginas", title: "Qual o tamanho de uma tabela de páginas?", sub: "grande demais, até virar uma árvore",
    body: `
      <p class="lede">Espaços de endereçamento reais não têm 64 bytes. Em uma máquina de 32 bits com páginas de ${M.PAGE4K / M.KB} KB, o deslocamento ocupa ${M.OFF32} bits, sobrando ${M.VPN32} bits de VPN.</p>
      <p>Uma tabela de páginas <b>linear</b> precisa de uma entrada para cada página virtual possível: 2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} entradas. Com ${M.PTE} bytes cada, são ${MB(M.LINEAR)} MB, para cada processo. Com ${M.PROCS} processos, ${MB(M.LINEAR) * M.PROCS} MB de memória guardariam só tabelas de páginas, e quase todas as entradas diriam “inválida”: um processo típico usa um pouco de código, um heap e uma pilha, com um vasto vão sem uso entre eles.</p>
      <p>Uma <b>tabela de páginas de vários níveis</b> pula as partes vazias. Divida a VPN de ${M.VPN32} bits em ${M.DIR_BITS} bits que indexam um <b>diretório de páginas</b> e ${M.VPN32 - M.DIR_BITS} bits que indexam uma tabela de páginas. Cada tabela de páginas passa a cobrir ${MB(M.REGION)} MB de espaço de endereçamento e só é criada se algo naquela região for usado.</p>
      <p>Na figura, um pequeno processo usa ${M.USED_REGIONS} regiões (código, heap, pilha): uma página de diretório mais ${M.USED_REGIONS} páginas de tabela, ${M.TWO_LEVEL / M.KB} KB em vez de ${MB(M.LINEAR)} MB.</p>
      <p>O preço é o tempo: agora uma tradução lê o diretório e depois a tabela. O x86 de 64 bits vai além, com endereços virtuais de ${M.X64.va} bits divididos em ${levelsBits} + ${M.X64.off}: ${M.X64.levels} níveis de tabelas de 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} entradas, então uma tradução completa pode levar ${M.X64.levels} leituras de memória. A próxima página mostra como isso é evitado quase sempre.</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "Uma tabela linear e uma árvore",
  },
  {
    kicker: "4.3 · A TLB", title: "A TLB", sub: "lembrando as traduções recentes",
    body: `
      <p class="lede">Se todo acesso tivesse primeiro de ler a tabela de páginas na memória, cada load e cada store custaria pelo menos dois acessos à memória. O <b>translation lookaside buffer</b> (TLB) evita isso.</p>
      <p>A TLB é um cache pequeno e rápido dentro da MMU que guarda traduções recentes de VPN → PFN. A cada acesso, o hardware olha primeiro ali. Um <b>hit</b> não precisa ler a tabela de páginas. Um <b>miss</b> percorre a tabela de páginas (em hardware no x86 e no Arm) e depois adiciona a tradução à TLB.</p>
      <p>A figura percorre um vetor de ${M.ARR.n} ints de quatro bytes começando no endereço ${M.ARR.at}, nas páginas de ${M.PAGE_B} bytes da máquina de brinquedo. O vetor ocupa as páginas ${M.PAGES_TOUCHED.join(', ')}:</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>miss</b>"))]])}
      <p>${M.HITS} hits de ${M.ARR.n}, uma taxa de acertos de ${M.HIT_RATE * 100}%: só o primeiro acesso a cada página dá miss. Isso é <b>localidade espacial</b>. Percorra o vetor de novo logo em seguida e todo acesso dá hit: <b>localidade temporal</b>. Páginas reais têm 4,096 bytes, então a taxa de acertos de um laço assim é muito maior.</p>
      <p>Custo médio com uma tabela de páginas de um nível, se a memória leva ${M.MEM_NS} ns e ${M.TLB_HIT * 100}% dos acessos dão hit: ${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns, perto dos ${M.MEM_NS} ns de nenhuma tradução.</p>
      <p>Em uma troca de contexto, as traduções da TLB pertencem ao processo antigo. Ou elas são descartadas, ou cada entrada recebe uma etiqueta com um identificador de espaço de endereçamento, para que as dos dois possam ficar.</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "Um percurso de vetor pela TLB",
  },
  {
    kicker: "4.4 · Faltas de página", title: "Faltas de página", sub: "memória apoiada pelo disco",
    body: `
      <p class="lede">Uma página não precisa estar na memória para fazer parte do espaço de endereçamento. A entrada dela na tabela de páginas pode dizer “não presente”, e a página pode esperar no disco.</p>
      <p>Quando o programa acessa uma página assim:</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>O programa nunca percebe, exceto pelo tempo. Se a memória está cheia, o passo 3 primeiro precisa <b>expulsar</b> alguma página para abrir espaço (escrevendo-a antes no disco se estiver suja); qual delas é a pergunta da próxima página.</p>
      <p>É assim que um programa começa antes de estar todo carregado (<b>paginação por demanda</b>: as páginas entram no primeiro acesso) e que a máquina executa programas cujo tamanho total excede a memória.</p>
      <p>O custo é enorme. Considere um acesso à memória de ${M.MEM_NS} ns e uma leitura de disco de ${M.DISK_NS / 1e6} ms (um disco rígido; números redondos hipotéticos). Se uma fração <i>p</i> dos acessos causa falta, o acesso médio custa (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns. Para ficar dentro de 10% de ${M.MEM_NS} ns, <i>p</i> precisa ficar abaixo de cerca de ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}: uma falta a cada um milhão de acessos. Uma máquina que causa muito mais faltas que isso está em <b>thrashing</b>: ocupada movendo páginas, fazendo pouco trabalho útil.</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "Uma falta de página",
  },
  {
    kicker: "4.5 · Substituição", title: "Qual página expulsar", sub: "FIFO, LRU e o ótimo",
    body: `
      <p class="lede">A memória está cheia e uma página precisa entrar. Se você expulsar uma página que será necessária de novo em breve, isso custa outra falta.</p>
      <p>Três políticas sobre as mesmas ${M.REFS.length} referências com ${M.NF} quadros (a figura mostra as duas primeiras; uma célula vermelha é um miss):</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "a página carregada há mais tempo", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "a página usada há mais tempo", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["ótimo (OPT)", "a página necessária mais adiante no futuro", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>Os primeiros ${M.NF} misses acontecem em qualquer política: a memória começa vazia (misses de <b>partida a frio</b>).</p>
      <p>O <b>OPT</b> (Bélády, 1966) é o melhor possível, mas precisa do futuro, então é uma régua de comparação, não uma política. O <b>LRU</b> usa o passado como um palpite sobre o futuro e, em programas com localidade, esse palpite é bom: aqui ele empata com o OPT. O <b>FIFO</b> ignora o uso; ele expulsou a página 0 na sexta referência, pouco antes de a página 0 ser necessária de novo.</p>
      <p>O FIFO tem uma falha mais estranha, a <b>anomalia de Bélády</b>: mais memória pode significar mais faltas. Em <code>${M.BELADY.join(' ')}</code>, o FIFO dá miss ${M.B3} vezes com 3 quadros e ${M.B4} vezes com 4. O LRU nunca faz isso: com mais quadros, a memória dele sempre guarda tudo o que guardava com menos.</p>
      <p>O LRU exato exigiria atualizar um carimbo de tempo a cada acesso, então kernels reais o aproximam com o bit de referência do hardware, por exemplo o <b>algoritmo do relógio</b>: percorra os quadros em círculo, limpe os bits ligados e expulse a primeira página cujo bit já esteja limpo.</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO contra LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "A visão do processo: endereços de 0 até o tamanho dele. Ele nunca vê onde realmente está.", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "A memória física, com o processo colocado no endereço base.", facts: () => [['size', `${M.PHYS_KB} KB`], ["processo em", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "Os registradores de base e limite: o hardware verifica va < limite e depois soma a base. Só o kernel pode alterá-los.", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "Um endereço virtual: os bits altos nomeiam a página, os bits baixos o byte dentro dela.", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "A tabela de páginas: a entrada VPN guarda o quadro físico daquela página, com os bits de válido, presente e proteção.", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "Quadros físicos, do mesmo tamanho das páginas. Qualquer página pode ir para qualquer quadro livre.", facts: () => [['frames', M.FRAMES], ["tamanho do quadro", `${M.PAGE_B} B`]] },
  p_linear: { text: "Uma tabela linear: uma entrada para cada página possível, usada ou não.", facts: () => [['entries', n(M.ENTRIES)], ['size', `${MB(M.LINEAR)} MB por processo`]] },
  p_twolevel: { text: "Dois níveis: um diretório e uma tabela de páginas só para as regiões em uso.", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "Um vetor percorrido em ordem: vizinhos compartilham uma página, então só o primeiro acesso a cada página dá miss.", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "As páginas que o vetor ocupa.", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "A TLB guarda traduções recentes. Um hit pula a tabela de páginas por inteiro.", facts: () => [["taxa de acertos aqui", `${M.HIT_RATE * 100}%`], ["acesso médio", `${M.EAT} ns com ${M.TLB_HIT * 100}% de hits`]] },
  p_fmem: { text: "Memória física. Um quadro livre recebe a página com falta.", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "O disco guarda as páginas que não estão na memória.", facts: () => [["tempo de leitura", `${M.DISK_NS / 1e6} ms (hipotético)`]] },
  p_present: { text: "O bit de presença: 0 manda o acesso ao kernel como uma falta de página; depois da leitura, vale 1.", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "O FIFO expulsa a página mais antiga, por mais recentemente que tenha sido usada.", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "O LRU expulsa a página sem uso há mais tempo. Aqui ele empata com o ótimo.", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "A cadeia de referências: as páginas que o programa acessa, em ordem.", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
