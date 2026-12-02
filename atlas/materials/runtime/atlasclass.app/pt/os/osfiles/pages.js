// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');
const ms = (x, d = 2) => x.toFixed(d);
const size = b => (b >= M.TB ? `${b / M.TB} TB` : b >= M.GB ? `${b / M.GB} GB` : b >= M.MB ? `${b / M.MB} MB` : `${b / M.KB} KB`);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Sistemas de arquivos", sub: "armazenamento que sobrevive ao programa e à máquina",
    body: `
      <p class="lede">A memória esquece tudo quando a energia acaba. Um <b>sistema de arquivos</b> guarda dados em um disco, organizados em arquivos com nome dentro de pastas, para que sobrevivam a falhas e reinicializações.</p>
      <p>O principal problema é que discos são lentos, e um disco rígido giratório é lento de um jeito peculiar. Para ler um bloco, o braço precisa fazer o <b>seek</b> até a trilha certa, depois esperar o prato <b>girar</b> o bloco até debaixo da cabeça e, só então, <b>transferi-lo</b>.</p>
      <p>A ${n(M.RPM)} RPM, uma volta leva 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms, então, em média, a espera é meia volta, ${ms(M.HALF)} ms. Para um disco típico (seek de ${M.SEEK} ms, ${M.RATE} MB/s depois que começa a ler):</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`um bloco aleatório de ${M.BLOCK / M.KB} KB`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`${M.SEQ} MB em uma sequência`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>Ler pequenos blocos espalhados é cerca de ${Math.round(M.SEQ_RATE / M.RAND_RATE)} vezes mais lento do que ler uma sequência longa. Quase toda decisão de projeto neste capítulo tem a ver com manter dados relacionados próximos e escrevê-los em pedaços grandes.</p>
      <p>Um SSD (unidade de estado sólido) não tem partes móveis, então uma leitura aleatória leva dezenas de microssegundos em vez de milissegundos. O acesso sequencial continua mais rápido também ali, e os projetos de sistemas de arquivos a seguir são usados nos dois.</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "A leitura de um disco rígido",
  },
  {
    kicker: "6.1 · Arquivos e diretórios", title: "Arquivos, diretórios e caminhos", sub: "nomes para números",
    body: `
      <p class="lede">Dentro do sistema de arquivos, um arquivo não tem nome. Ele é um <b>inode</b> (nó de índice), conhecido pelo seu número: um registro com o tamanho do arquivo, o dono, as permissões, os horários e onde ficam os blocos dele no disco.</p>
      <p>Um <b>diretório</b> é um arquivo cujo conteúdo é uma lista de pares (nome, número do inode). Os diretórios se aninham a partir da <b>raiz</b>, <code>/</code>, que é o inode ${M.INUM[0]} nos sistemas de arquivos ext do Linux. Aqui estão três deles:</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inode ${M.INUM[i]})</p>${tbl(["nome do arquivo", 'inode'], d)}`).join('')}
      <p>Para abrir <code>/home/ana/notes.txt</code>, o kernel percorre o caminho um nome por vez: lê o inode da raiz para achar seus dados, lê esses dados para achar <code>home</code>, e assim por diante. Antes do primeiro byte do arquivo, são ${M.READS.length} leituras de disco:</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "dados do diretório"][k]} ${num} (<code>${p}</code>)`]))}
      <p>É por isso que <code>open()</code> devolve um <b>descritor de arquivo</b>, um número pequeno para o inode já encontrado, de modo que as chamadas <code>read()</code> seguintes pulam a busca, e é por isso que o kernel guarda em cache as entradas de diretório usadas recentemente.</p>
      <p>Como um nome é apenas uma entrada, um arquivo pode ter vários: <code>ln old new</code> adiciona um segundo <b>link físico (hard link)</b> para o mesmo inode. O inode conta seus links, e o arquivo só é apagado quando a contagem chega a 0 (por isso a chamada de sistema que remove um nome é <code>unlink</code>).</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "Procurando um caminho",
  },
  {
    kicker: "6.2 · Inodes", title: "Onde ficam os blocos de um arquivo", sub: "ponteiros diretos e indiretos",
    body: `
      <p class="lede">Um arquivo é guardado em blocos de tamanho fixo, aqui de ${M.BLOCK / M.KB} KB, espalhados onde houver espaço. O inode precisa dizer onde está cada um, para arquivos de poucos bytes a terabytes.</p>
      <p>O sistema de arquivos ext2 (e o ext3) usa 15 ponteiros em cada inode, cada um com ${M.PTR} bytes:</p>
      <ul>
        <li><b>${M.DIRECT} ponteiros diretos</b>, para os primeiros ${M.DIRECT} blocos do arquivo;</li>
        <li>um ponteiro <b>indireto simples</b>, para um bloco que contém só ponteiros: ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} deles;</li>
        <li>um ponteiro <b>indireto duplo</b>, para um bloco de ponteiros para blocos de ponteiros;</li>
        <li>um ponteiro <b>indireto triplo</b>, mais um nível de profundidade.</li>
      </ul>
      ${tbl(["qual ponteiro", "blocos alcançados", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["indireto simples", n(M.PER), size(M.REACH[1])], ["indireto duplo", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["indireto triplo", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(Aqui 1 KB = 1,024 bytes.) Arquivos pequenos, que são a maioria, precisam só dos ponteiros diretos; o raro arquivo enorme paga por níveis extras. Só os ponteiros poderiam alcançar cerca de ${size(M.REACH[3])}; o ext2 limita um arquivo a 2 TB por outros motivos.</p>
      <p>Para achar o byte <i>x</i>, divida pelo tamanho do bloco para obter o número do bloco do arquivo e depois percorra:</p>
      ${tbl(['byte', "bloco do arquivo", "qual ponteiro", 'index', "leituras de disco"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>Por exemplo, ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)} (arredondado para baixo). Tire os ${M.DIRECT} blocos diretos e os ${n(M.PER)} blocos indiretos simples: ${n(M.LOCS[2].block - M.DIRECT - M.PER)}, entrada ${M.LOCS[2].idx[0]} do bloco indireto duplo e, depois, entrada ${M.LOCS[2].idx[1]} do bloco para o qual ela aponta. (O ext4, mais novo, registra <b>extents</b>: “blocos de ${M.BLOCK / M.KB} KB, de 5,000 a 5,999”, uma entrada para uma sequência contígua inteira.)</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "Os ponteiros de um inode",
  },
  {
    kicker: "6.3 · Layout no disco", title: "Um sistema de arquivos no disco", sub: "superbloco, bitmaps, inodes, dados",
    body: `
      <p class="lede">Aqui está um sistema de arquivos inteiro (minúsculo): um disco de ${M.NBLK} blocos de ${M.BLOCK / M.KB} KB, organizado como a maioria dos sistemas de arquivos Unix.</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "o tamanho do sistema de arquivos e onde está todo o resto", 'inode bitmap': "um bit por inode: usado ou livre", 'data bitmap': "um bit por bloco de dados: usado ou livre", 'inode table': `os próprios inodes: inodes de ${M.ISIZE} bytes, ${M.BLOCK / M.ISIZE} por bloco, ${M.NINODES} no total`, 'data region': `${M.NDATA} blocos de conteúdo de arquivos e diretórios` }[name]]))}
      <p>O número de um inode diz onde ele está: o inode <i>n</i> fica no byte <i>n</i> × ${M.ISIZE} da tabela. O inode ${M.FILE_INUM} começa no byte ${n(M.FILE_INUM * M.ISIZE)}, que está no bloco ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)} da tabela, bloco ${M.inodeBlock(M.FILE_INUM)} do disco.</p>
      <p>A figura acrescenta um bloco a esse arquivo. São três escritas em três lugares do disco:</p>
      ${tbl(['write', "para o bloco", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["marcar o bloco de dados " + M.NEW_BLOCK + ' used', "adicionar um ponteiro para o novo bloco; aumentar o tamanho", "os próprios dados novos"][i]]))}
      <p>Os sistemas de arquivos reais dividem o disco em vários grupos assim (os <b>grupos de blocos</b> do ext4), cada um com seus próprios bitmaps e inodes, e tentam manter o inode de um arquivo e seus dados no mesmo grupo, perto um do outro, o que mantém os seeks curtos.</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "Sessenta e quatro blocos",
  },
  {
    kicker: "6.4 · Consistência após falhas", title: "Falhas e journaling", sub: "escrever antes, depois no lugar",
    body: `
      <p class="lede">O append da última página escreve três blocos. O disco os escreve um de cada vez, e a energia pode acabar entre quaisquer dois.</p>
      ${tbl(["só estes chegaram ao disco", "o que sobrou"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>O Unix antigo executava <code>fsck</code> depois de uma falha: varria todos os inodes, bitmaps e diretórios e consertava o que estivesse em desacordo. Funciona, mas lê o disco inteiro, o que leva horas em um disco grande.</p>
      <p>Os sistemas de arquivos modernos (ext3, ext4, NTFS, XFS) fazem <b>journaling</b>, a mesma ideia do log de escrita antecipada (write-ahead log) de um banco de dados. Antes de mexer nos blocos reais, escreva uma nota do que você vai fazer em uma área reservada, o journal:</p>
      <ol>
        <li><b>Escrita no journal:</b> um bloco de início de transação e, depois, cópias do novo inode, do bitmap e dos dados: ${M.TX.slice(0, 4).join(', ')}.</li>
        <li><b>Commit do journal:</b> quando tudo isso estiver seguro no disco, escreva o bloco de fim de transação, ${M.TX[4]}. Ele ocupa um setor, então o disco o escreve inteiro ou não escreve.</li>
        <li><b>Checkpoint:</b> escreva os blocos em seus lugares reais.</li>
        <li><b>Liberação:</b> marque a transação como concluída, para que o espaço dela no journal possa ser reutilizado.</li>
      </ol>
      <p>Depois de uma falha, a recuperação refaz toda transação confirmada no journal (redo logging) e ignora as que não têm o ${M.TX[4]}. Só o final do journal é lido, então a recuperação leva segundos.</p>
      <p>Copiar cada bloco de dados duas vezes é caro, então o ext3 e o ext4 por padrão fazem journaling só dos metadados, no modo <b>ordered</b>: escrevem primeiro o bloco de dados no lugar dele e depois registram no journal o inode e o bitmap. Assim, um ponteiro nunca é confirmado antes dos dados para os quais aponta.</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "Uma escrita com journaling",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "vários discos como um só, mais rápido e mais seguro",
    body: `
      <p class="lede">Discos falham. Um <b>RAID</b> (matriz redundante de discos baratos, Patterson, Gibson e Katz, 1988) combina vários em um só disco maior, mais rápido ou mais confiável. Com ${M.NDISK} discos de ${M.DISKTB} TB cada:</p>
      ${tbl(['level', 'how', 'usable', "discos que pode perder"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1 (um de cada par)" : f]))}
      <ul>
        <li>O <b>RAID 0</b> espalha blocos consecutivos pelos discos, então uma leitura grande usa todos os ${M.NDISK} ao mesmo tempo. Sem cópias: se qualquer disco falhar, a matriz inteira é perdida.</li>
        <li>O <b>RAID 1</b> escreve cada bloco em dois discos. Metade do espaço vai para cópias.</li>
        <li>O <b>RAID 5</b> mantém um bloco de <b>paridade</b> por faixa, o XOR bit a bit dos outros. O espaço de um disco compra proteção contra qualquer falha de um disco.</li>
      </ul>
      <p>O XOR é o que faz isso funcionar. Para uma faixa de três blocos de dados (de 4 bits cada, para abreviar):</p>
      ${tbl(['', "disco 0", "disco 1", "disco 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>Se o disco 1 morrer, faça o XOR dos sobreviventes: ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}, o bloco perdido. A paridade vai passando de disco em disco, faixa por faixa (na figura), para que nenhum disco receba todas as escritas de paridade.</p>
      <p>O preço são as escritas pequenas: mudar um bloco significa ler o valor antigo e a paridade antiga e depois escrever os dois, 4 operações de disco para 1. E RAID não é backup: um arquivo apagado é apagado em todos os discos de uma vez.</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "RAID 5 perdendo um disco",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "O prato gira a velocidade constante; o setor desejado (em vermelho) precisa passar por debaixo da cabeça.", facts: () => [['speed', `${n(M.RPM)} RPM`], ["uma volta", `${ms(M.ROT)} ms`], ["espera média", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "Uma leitura aleatória: o seek, a espera da rotação e, depois, a transferência, que é minúscula em comparação.", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["seek típico", `${M.SEEK} ms`]] },
  p_dirs: { text: "Cada diretório é uma tabela de nomes e números de inode.", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "Um inode: o tamanho, o dono, os horários e os ponteiros de bloco do arquivo, mas não o nome dele.", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["leituras até agora", k], ["para chegar ao arquivo", M.READS.length]]; } },
  p_ptrs: { text: "Os 15 ponteiros do inode: 12 diretos e depois indireto simples, duplo e triplo.", facts: () => [['direct', M.DIRECT], ["ponteiros por bloco", n(M.PER)]] },
  p_iblocks: { text: "Blocos indiretos: blocos cheios de ponteiros.", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["qual ponteiro", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "Os 64 blocos do disco: superbloco, dois bitmaps, a tabela de inodes e, depois, os dados.", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "Um append mexe em três lugares: o bitmap de dados, o inode e o novo bloco de dados.", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "O journal: a transação é escrita aqui primeiro e confirmada com TxE.", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "Os lugares reais dos blocos, escritos só depois do commit (o checkpoint).", facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} de 3`]] },
  p_disks: { text: "Quatro discos em RAID 5: dados distribuídos entre eles, um bloco de paridade por faixa.", facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB de ${M.NDISK * M.DISKTB} TB`], ["pode perder", "1 disco"]] },
  p_parity: { text: "Paridade: o XOR dos blocos de dados da faixa. Faça o XOR dos sobreviventes para reconstruir um bloco perdido.", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
