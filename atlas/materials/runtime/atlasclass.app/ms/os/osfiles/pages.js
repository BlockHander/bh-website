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
    kicker: "Bab 6", title: "Sistem fail", sub: "storan yang bertahan lebih lama daripada program, dan mesin",
    body: `
      <p class="lede">Memori melupakan segalanya apabila kuasa dimatikan. <b>Sistem fail</b> menyimpan data pada cakera, disusun sebagai fail bernama dalam folder, supaya ia bertahan daripada nahas dan but semula.</p>
      <p>Masalah utamanya ialah cakera perlahan, dan cakera keras yang berputar perlahan dengan cara yang khusus. Untuk membaca sebuah blok, lengan mesti <b>mencari</b> (seek) trek yang betul, kemudian menunggu pinggan <b>berputar</b> membawa blok itu ke bawah kepala, kemudian <b>memindahkannya</b>.</p>
      <p>Pada ${n(M.RPM)} RPM satu putaran mengambil 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms, jadi secara purata tunggu itu setengah putaran, ${ms(M.HALF)} ms. Bagi pemacu biasa (carian ${M.SEEK} ms, ${M.RATE} MB/s apabila sedang membaca):</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`satu blok ${M.BLOCK / M.KB} KB rawak`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`${M.SEQ} MB dalam satu larian`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>Membaca blok kecil yang bertaburan kira-kira ${Math.round(M.SEQ_RATE / M.RAND_RATE)} kali lebih perlahan daripada membaca satu larian panjang. Hampir setiap pilihan reka bentuk dalam bab ini ialah tentang memastikan data berkaitan dekat bersama dan menulisnya dalam ketulan besar.</p>
      <p>Pemacu keadaan pepejal (SSD) tiada bahagian bergerak, jadi bacaan rawak mengambil puluhan mikrosaat dan bukannya milisaat. Capaian berjujukan masih lebih pantas di situ juga, dan reka bentuk sistem fail di bawah digunakan pada kedua-duanya.</p>
    `,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "Bacaan cakera keras",
  },
  {
    kicker: "6.1 · Fail dan direktori", title: "Fail, direktori dan laluan", sub: "nama untuk nombor",
    body: `
      <p class="lede">Di dalam sistem fail, fail tidak mempunyai nama. Ia ialah <b>inode</b> (nod indeks), dikenali melalui nombornya: rekod saiz, pemilik, kebenaran dan masa fail, serta di mana blok-bloknya berada pada cakera.</p>
      <p><b>Direktori</b> ialah fail yang kandungannya senarai pasangan (nama, nombor inode). Direktori bersarang, bermula daripada <b>akar</b>, <code>/</code>, iaitu inode ${M.INUM[0]} pada sistem fail ext Linux. Berikut tiga daripadanya:</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inode ${M.INUM[i]})</p>${tbl(["nama fail", 'inode'], d)}`).join('')}
      <p>Untuk membuka <code>/home/ana/notes.txt</code>, kernel melalui laluan itu satu nama pada satu masa: baca inode akar untuk mencari datanya, baca data itu untuk mencari <code>home</code>, dan seterusnya. Sebelum bait pertama fail, itu ialah ${M.READS.length} bacaan cakera:</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "data direktori"][k]} ${num} (<code>${p}</code>)`]))}
      <p>Itulah sebabnya <code>open()</code> memulangkan <b>deskriptor fail</b>, nombor kecil bagi inode yang sudah ditemui, supaya panggilan <code>read()</code> seterusnya melangkau carian, dan sebabnya kernel menyimpan cache entri direktori yang baru digunakan.</p>
      <p>Memandangkan nama hanyalah satu entri, sebuah fail boleh mempunyai beberapa: <code>ln old new</code> menambah <b>pautan keras</b> kedua ke inode yang sama. Inode mengira pautannya, dan fail dipadam hanya apabila kiraan mencapai 0 (sebab itulah panggilan sistem yang membuang nama ialah <code>unlink</code>).</p>
    `,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "Mencari laluan",
  },
  {
    kicker: "6.2 · Inode", title: "Di mana blok sesebuah fail", sub: "penuding langsung dan tidak langsung",
    body: `
      <p class="lede">Fail disimpan dalam blok bersaiz tetap, ${M.BLOCK / M.KB} KB di sini, bertaburan di mana-mana sahaja ada ruang. Inode mesti menyatakan di mana setiap satu berada, bagi fail daripada beberapa bait hingga terabait.</p>
      <p>Sistem fail ext2 (dan ext3) menggunakan 15 penuding dalam setiap inode, masing-masing ${M.PTR} bait:</p>
      <ul>
        <li><b>${M.DIRECT} penuding langsung</b>, ke ${M.DIRECT} blok pertama fail;</li>
        <li>satu penuding <b>tidak langsung tunggal</b>, ke blok yang hanya berisi penuding: ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} daripadanya;</li>
        <li>satu penuding <b>tidak langsung berganda</b>, ke blok penuding kepada blok penuding;</li>
        <li>satu penuding <b>tidak langsung tiga kali ganda</b>, satu aras lebih dalam lagi.</li>
      </ul>
      ${tbl(["penuding mana", "blok yang dicapai", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["tak langsung tunggal", n(M.PER), size(M.REACH[1])], ["tak langsung berganda", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["tak langsung tiga lapis", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(Di sini 1 KB = 1,024 bait.) Fail kecil, yang merupakan kebanyakan fail, hanya memerlukan penuding langsung; fail besar yang jarang itu membayar untuk aras tambahan. Penuding sahaja boleh mencapai kira-kira ${size(M.REACH[3])}; ext2 menghadkan fail kepada 2 TB atas sebab lain.</p>
      <p>Untuk mencari bait <i>x</i>, bahagikan dengan saiz blok untuk mendapat nombor blok fail, kemudian lalui:</p>
      ${tbl(['byte', "blok fail", "penuding mana", 'index', "bacaan cakera"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>Sebagai contoh ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)} (dibundarkan ke bawah). Tolak ${M.DIRECT} blok langsung dan ${n(M.PER)} blok tidak langsung tunggal: ${n(M.LOCS[2].block - M.DIRECT - M.PER)}, entri ${M.LOCS[2].idx[0]} bagi blok tidak langsung berganda, kemudian entri ${M.LOCS[2].idx[1]} bagi blok yang ditunjuknya. (ext4 yang lebih baharu sebaliknya merekodkan <b>extent</b>: “${M.BLOCK / M.KB} KB blok 5,000 hingga 5,999”, satu entri bagi seluruh larian bersebelahan.)</p>
    `,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "Penuding sebuah inode",
  },
  {
    kicker: "6.3 · Susun atur pada cakera", title: "Sistem fail pada cakera", sub: "superblok, bitmap, inode, data",
    body: `
      <p class="lede">Berikut sistem fail (kecil) yang lengkap: cakera berisi ${M.NBLK} blok ${M.BLOCK / M.KB} KB, disusun seperti kebanyakan sistem fail Unix.</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "saiz sistem fail dan di mana segala-galanya yang lain", 'inode bitmap': "satu bit setiap inode: digunakan atau bebas", 'data bitmap': "satu bit setiap blok data: digunakan atau bebas", 'inode table': `inode itu sendiri: inode ${M.ISIZE} bait, ${M.BLOCK / M.ISIZE} setiap blok, ${M.NINODES} semuanya`, 'data region': `${M.NDATA} blok kandungan fail dan direktori` }[name]]))}
      <p>Nombor inode menyatakan di mana ia berada: inode <i>n</i> berada pada bait <i>n</i> × ${M.ISIZE} jadual itu. Inode ${M.FILE_INUM} bermula pada bait ${n(M.FILE_INUM * M.ISIZE)}, iaitu dalam blok ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)} jadual itu, blok cakera ${M.inodeBlock(M.FILE_INUM)}.</p>
      <p>Rajah itu menambah satu blok pada fail tersebut. Ia memerlukan tiga penulisan ke tiga tempat pada cakera:</p>
      ${tbl(['write', "ke blok", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["tandakan blok data " + M.NEW_BLOCK + ' used', "tambah penuding ke blok baharu; besarkan saiz", "data baharu itu sendiri"][i]]))}
      <p>Sistem fail sebenar membahagikan cakera kepada beberapa kumpulan sebegini (<b>kumpulan blok</b> ext4), masing-masing dengan bitmap dan inode sendiri, dan cuba memastikan inode sesebuah fail dan datanya berada dalam kumpulan yang sama, berdekatan antara satu sama lain, yang memendekkan carian.</p>
    `,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "Enam puluh empat blok",
  },
  {
    kicker: "6.4 · Konsistensi semasa nahas", title: "Nahas dan penjurnalan", sub: "tulis dahulu, kemudian di tempat",
    body: `
      <p class="lede">Penambahan pada halaman terakhir menulis tiga blok. Cakera menulisnya satu demi satu, dan kuasa boleh terputus antara mana-mana dua.</p>
      ${tbl(["hanya ini yang sampai ke cakera", "apa yang tinggal"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>Unix awal menjalankan <code>fsck</code> selepas nahas: mengimbas setiap inode, bitmap dan direktori serta membaiki apa yang tidak sepadan. Ia berkesan, tetapi ia membaca seluruh cakera, yang mengambil masa berjam-jam pada cakera besar.</p>
      <p>Sistem fail moden (ext3, ext4, NTFS, XFS) <b>menjurnal</b> sebaliknya, idea yang sama seperti log tulis-dahulu pangkalan data. Sebelum menyentuh blok sebenar, tulis nota tentang apa yang anda akan lakukan ke kawasan terpelihara, iaitu jurnal:</p>
      <ol>
        <li><b>Tulis jurnal:</b> blok mula transaksi, kemudian salinan inode, bitmap dan data baharu: ${M.TX.slice(0, 4).join(', ')}.</li>
        <li><b>Komit jurnal:</b> sebaik sahaja semua itu selamat pada cakera, tulis blok tamat transaksi, ${M.TX[4]}. Ia satu sektor, jadi cakera menulisnya sepenuhnya atau tidak langsung.</li>
        <li><b>Titik semak:</b> tulis blok ke tempat sebenarnya.</li>
        <li><b>Bebas:</b> tandakan transaksi selesai, supaya ruang jurnalnya boleh digunakan semula.</li>
      </ol>
      <p>Selepas nahas, pemulihan memainkan semula setiap transaksi yang dikomit dalam jurnal (redo logging) dan mengabaikan yang tiada ${M.TX[4]}. Hanya hujung jurnal dibaca, jadi pemulihan mengambil masa beberapa saat.</p>
      <p>Menyalin setiap blok data dua kali adalah mahal, jadi ext3 dan ext4 secara lalai menjurnal metadata sahaja, dalam mod <b>tertib</b>: tulis blok data ke tempatnya dahulu, kemudian jurnalkan inode dan bitmap. Penuding itu tidak pernah dikomit sebelum data yang ditunjuknya.</p>
    `,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "Penulisan berjurnal",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "banyak cakera sebagai satu, lebih pantas dan lebih selamat",
    body: `
      <p class="lede">Cakera gagal. <b>RAID</b> (redundant array of inexpensive disks, Patterson, Gibson dan Katz, 1988) menggabungkan beberapa cakera menjadi satu cakera yang lebih besar, lebih pantas atau lebih boleh dipercayai. Dengan ${M.NDISK} cakera, setiap satu ${M.DISKTB} TB:</p>
      ${tbl(['level', 'how', 'usable', "cakera yang boleh hilang"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1 (satu daripada setiap pasangan)" : f]))}
      <ul>
        <li><b>RAID 0</b> menyebarkan blok berturutan merentasi cakera, jadi bacaan besar menggunakan kesemua ${M.NDISK} serentak. Tiada salinan: kehilangan mana-mana cakera bermakna tatasusunan hilang.</li>
        <li><b>RAID 1</b> menulis setiap blok ke dua cakera. Separuh ruang dihabiskan untuk salinan.</li>
        <li><b>RAID 5</b> menyimpan satu blok <b>pariti</b> setiap jalur, XOR bitwise bagi yang lain. Ruang sebanyak satu cakera membeli perlindungan terhadap mana-mana satu kegagalan.</li>
      </ul>
      <p>XOR yang menjadikannya berfungsi. Bagi satu jalur tiga blok data (4 bit setiap satu, supaya ringkas):</p>
      ${tbl(['', "cakera 0", "cakera 1", "cakera 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>Jika cakera 1 rosak, XOR yang masih hidup: ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}, blok yang hilang. Pariti berpindah dari cakera ke cakera jalur demi jalur (dalam rajah) supaya tiada satu cakera pun menanggung setiap penulisan pariti.</p>
      <p>Harganya ialah penulisan kecil: menukar satu blok bermakna membaca nilai lamanya dan pariti lama, kemudian menulis kedua-duanya, 4 operasi cakera untuk 1. Dan RAID bukan sandaran: fail yang dipadam dipadam pada setiap cakera serentak.</p>
    `,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "RAID 5 kehilangan satu cakera",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "Pinggan berputar pada kelajuan tetap; sektor yang dikehendaki (merah) mesti datang ke bawah kepala.", facts: () => [['speed', `${n(M.RPM)} RPM`], ["satu pusingan", `${ms(M.ROT)} ms`], ["purata menunggu", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "Satu bacaan rawak: carian, tunggu putaran, kemudian pemindahan, yang sangat kecil berbanding.", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["carian biasa", `${M.SEEK} ms`]] },
  p_dirs: { text: "Setiap direktori ialah jadual nama dan nombor inode.", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "Sebuah inode: saiz, pemilik, masa dan penuding blok fail, tetapi bukan namanya.", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["bacaan setakat ini", k], ["untuk sampai ke fail", M.READS.length]]; } },
  p_ptrs: { text: "15 penuding inode: 12 langsung, kemudian tidak langsung tunggal, berganda dan tiga kali ganda.", facts: () => [['direct', M.DIRECT], ["penuding setiap blok", n(M.PER)]] },
  p_iblocks: { text: "Blok tidak langsung: blok yang penuh dengan penuding.", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["penuding mana", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "64 blok cakera: superblok, dua bitmap, jadual inode, kemudian data.", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "Satu penambahan menyentuh tiga tempat: bitmap data, inode dan blok data baharu.", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "Jurnal: transaksi ditulis di sini dahulu, dan dikomit dengan TxE.", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "Tempat sebenar blok, ditulis hanya selepas komit (titik semak).", facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} daripada 3`]] },
  p_disks: { text: "Empat cakera dalam RAID 5: data dijalurkan merentasinya, satu blok pariti setiap jalur.", facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB daripada ${M.NDISK * M.DISKTB} TB`], ["boleh hilang", "1 cakera"]] },
  p_parity: { text: "Pariti: XOR blok data jalur itu. XOR yang masih hidup untuk membina semula blok yang hilang.", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
