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
    kicker: "Bab 6", title: "Sistem berkas", sub: "penyimpanan yang bertahan lebih lama daripada program dan mesinnya",
    body: `
      <p class="lede">Memori melupakan segalanya saat daya mati. <b>Sistem berkas</b> menyimpan data di disk, diatur sebagai berkas bernama di dalam folder, sehingga data bertahan saat crash dan reboot.</p>
      <p>Masalah utamanya adalah disk itu lambat, dan hard disk yang berputar lambat dengan cara yang khas. Untuk membaca satu blok, lengan harus melakukan <b>seek</b> ke track yang tepat, lalu menunggu piringan <b>berputar</b> hingga blok berada di bawah kepala baca, lalu <b>mentransfer</b> datanya.</p>
      <p>Pada ${n(M.RPM)} RPM satu putaran memakan 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms, jadi rata-rata waktu tunggunya setengah putaran, ${ms(M.HALF)} ms. Untuk drive biasa (seek ${M.SEEK} ms, ${M.RATE} MB/s saat membaca):</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`satu blok acak ${M.BLOCK / M.KB} KB`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`${M.SEQ} MB dalam satu rangkaian`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>Membaca blok kecil yang tersebar kira-kira ${Math.round(M.SEQ_RATE / M.RAND_RATE)} kali lebih lambat daripada membaca satu rangkaian panjang. Hampir setiap keputusan desain di bab ini bertujuan menjaga data yang berkaitan tetap berdekatan dan menulisnya dalam potongan besar.</p>
      <p>Solid-state drive (SSD) tidak punya bagian yang bergerak, sehingga pembacaan acak hanya memakan puluhan mikrodetik, bukan milidetik. Akses sekuensial di sana pun tetap lebih cepat, dan desain sistem berkas di bawah ini dipakai pada keduanya.</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "Pembacaan hard disk",
  },
  {
    kicker: "6.1 · Berkas dan direktori", title: "Berkas, direktori, dan path", sub: "nama untuk angka",
    body: `
      <p class="lede">Di dalam sistem berkas, sebuah berkas tidak punya nama. Berkas adalah sebuah <b>inode</b> (index node) yang dikenali dari nomornya: catatan tentang ukuran, pemilik, izin, waktu, dan letak blok berkas itu di disk.</p>
      <p>Sebuah <b>direktori</b> adalah berkas yang isinya daftar pasangan (nama, nomor inode). Direktori bersarang, mulai dari <b>root</b>, <code>/</code>, yaitu inode ${M.INUM[0]} pada sistem berkas ext di Linux. Berikut tiga di antaranya:</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inode ${M.INUM[i]})</p>${tbl(["nama berkas", 'inode'], d)}`).join('')}
      <p>Untuk membuka <code>/home/ana/notes.txt</code>, kernel menelusuri path satu nama demi satu nama: baca inode root untuk menemukan datanya, baca data itu untuk menemukan <code>home</code>, dan seterusnya. Sebelum byte pertama berkas dibaca, ada ${M.READS.length} pembacaan disk:</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "data direktori"][k]} ${num} (<code>${p}</code>)`]))}
      <p>Itulah sebabnya <code>open()</code> mengembalikan <b>file descriptor</b>, angka kecil untuk inode yang sudah ditemukan, sehingga pemanggilan <code>read()</code> berikutnya tidak perlu mencari lagi, dan itu pula sebabnya kernel menyimpan entri direktori yang baru dipakai di cache.</p>
      <p>Karena nama hanyalah sebuah entri, satu berkas dapat punya beberapa nama: <code>ln old new</code> menambahkan <b>hard link</b> kedua ke inode yang sama. Inode menghitung jumlah link-nya, dan berkas baru dihapus saat hitungan mencapai 0 (itulah sebabnya panggilan sistem yang menghapus sebuah nama bernama <code>unlink</code>).</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "Mencari sebuah path",
  },
  {
    kicker: "6.2 · Inode", title: "Di mana blok-blok berkas berada", sub: "penunjuk langsung dan tidak langsung",
    body: `
      <p class="lede">Sebuah berkas disimpan dalam blok berukuran tetap, di sini ${M.BLOCK / M.KB} KB, yang tersebar di mana pun ada ruang. Inode harus mencatat letak setiap blok, untuk berkas dari beberapa byte sampai terabyte.</p>
      <p>Sistem berkas ext2 (dan ext3) memakai 15 penunjuk pada setiap inode, masing-masing ${M.PTR} byte:</p>
      <ul>
        <li><b>${M.DIRECT} penunjuk langsung</b>, ke ${M.DIRECT} blok pertama berkas;</li>
        <li>satu <b>penunjuk tidak langsung tunggal</b>, ke blok yang isinya hanya penunjuk: ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} penunjuk;</li>
        <li>satu <b>penunjuk tidak langsung ganda</b>, ke blok berisi penunjuk ke blok-blok berisi penunjuk;</li>
        <li>satu <b>penunjuk tidak langsung tripel</b>, satu tingkat lebih dalam lagi.</li>
      </ul>
      ${tbl(["pointer mana", "blok yang terjangkau", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["tak langsung tunggal", n(M.PER), size(M.REACH[1])], ["tak langsung ganda", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["tak langsung rangkap tiga", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(Di sini 1 KB = 1,024 byte.) Berkas kecil, yang merupakan sebagian besar berkas, hanya butuh penunjuk langsung; berkas raksasa yang jarang ada membayar dengan tingkat tambahan. Penunjuk-penunjuk itu saja sudah bisa menjangkau sekitar ${size(M.REACH[3])}; ext2 membatasi berkas sampai 2 TB karena alasan lain.</p>
      <p>Untuk menemukan byte <i>x</i>, bagi dengan ukuran blok untuk mendapat nomor blok berkas, lalu telusuri:</p>
      ${tbl(['byte', "blok berkas", "pointer mana", 'index', "pembacaan disk"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>Misalnya ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)} (dibulatkan ke bawah). Kurangi ${M.DIRECT} blok langsung dan ${n(M.PER)} blok tidak langsung tunggal: ${n(M.LOCS[2].block - M.DIRECT - M.PER)}, entri ${M.LOCS[2].idx[0]} dari blok tidak langsung ganda, lalu entri ${M.LOCS[2].idx[1]} dari blok yang ditunjuknya. (ext4 yang lebih baru mencatat <b>extent</b>: “${M.BLOCK / M.KB} KB blok 5,000 sampai 5,999”, satu entri untuk seluruh rangkaian yang berurutan.)</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "Penunjuk sebuah inode",
  },
  {
    kicker: "6.3 · Tata letak di disk", title: "Sistem berkas di disk", sub: "superblock, bitmap, inode, data",
    body: `
      <p class="lede">Berikut sebuah sistem berkas utuh (mini): disk berisi ${M.NBLK} blok masing-masing ${M.BLOCK / M.KB} KB, ditata seperti kebanyakan sistem berkas Unix.</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "ukuran sistem berkas dan letak segala hal lainnya", 'inode bitmap': "satu bit per inode: terpakai atau kosong", 'data bitmap': "satu bit per blok data: terpakai atau kosong", 'inode table': `inode itu sendiri: inode ${M.ISIZE} byte, ${M.BLOCK / M.ISIZE} per blok, ${M.NINODES} seluruhnya`, 'data region': `${M.NDATA} blok isi berkas dan direktori` }[name]]))}
      <p>Nomor sebuah inode menunjukkan letaknya: inode <i>n</i> berada di byte <i>n</i> × ${M.ISIZE} pada tabel. Inode ${M.FILE_INUM} dimulai di byte ${n(M.FILE_INUM * M.ISIZE)}, yaitu di blok ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)} tabel, blok disk ${M.inodeBlock(M.FILE_INUM)}.</p>
      <p>Gambar ini menambahkan satu blok ke berkas itu. Ini memerlukan tiga penulisan ke tiga tempat di disk:</p>
      ${tbl(['write', "ke blok", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["tandai blok data " + M.NEW_BLOCK + ' used', "tambahkan penunjuk ke blok baru; perbesar ukuran", "data barunya sendiri"][i]]))}
      <p>Sistem berkas sungguhan membagi disk menjadi beberapa grup seperti ini (<b>grup blok</b> pada ext4), masing-masing dengan bitmap dan inode sendiri, dan berusaha menaruh inode serta data sebuah berkas dalam grup yang sama, berdekatan, sehingga seek tetap pendek.</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "Enam puluh empat blok",
  },
  {
    kicker: "6.4 · Konsistensi saat crash", title: "Crash dan jurnal", sub: "tulis di depan, lalu di tempatnya",
    body: `
      <p class="lede">Append pada halaman terakhir menulis tiga blok. Disk menulisnya satu per satu, dan daya bisa mati di antara dua penulisan mana pun.</p>
      ${tbl(["hanya ini yang sampai ke disk", "yang tersisa"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>Unix awal menjalankan <code>fsck</code> setelah crash: memindai setiap inode, bitmap, dan direktori lalu memperbaiki yang tidak cocok. Cara ini berhasil, tetapi membaca seluruh disk, yang memakan waktu berjam-jam pada disk besar.</p>
      <p>Sistem berkas modern (ext3, ext4, NTFS, XFS) memakai <b>jurnal</b>, gagasan yang sama dengan write-ahead log pada basis data. Sebelum menyentuh blok yang sebenarnya, tulis catatan tentang apa yang akan dilakukan ke area khusus, yaitu jurnal:</p>
      <ol>
        <li><b>Penulisan jurnal:</b> blok awal transaksi, lalu salinan inode baru, bitmap, dan data: ${M.TX.slice(0, 4).join(', ')}.</li>
        <li><b>Commit jurnal:</b> setelah semuanya aman di disk, tulis blok akhir transaksi, ${M.TX[4]}. Ini satu sektor, sehingga disk menulisnya seluruhnya atau tidak sama sekali.</li>
        <li><b>Checkpoint:</b> tulis blok-blok ke tempat sebenarnya.</li>
        <li><b>Bebaskan:</b> tandai transaksi selesai, sehingga ruang jurnalnya bisa dipakai lagi.</li>
      </ol>
      <p>Setelah crash, pemulihan memutar ulang setiap transaksi yang sudah di-commit dalam jurnal (redo logging) dan mengabaikan yang tidak punya ${M.TX[4]}. Hanya ujung jurnal yang dibaca, sehingga pemulihan hanya makan waktu beberapa detik.</p>
      <p>Menyalin setiap blok data dua kali itu mahal, sehingga ext3 dan ext4 secara bawaan hanya menjurnal metadata, dalam mode <b>ordered</b>: tulis blok data ke tempatnya lebih dulu, baru jurnalkan inode dan bitmap. Dengan begitu penunjuk tidak pernah di-commit sebelum data yang ditunjuknya.</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "Penulisan berjurnal",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "banyak disk menjadi satu, lebih cepat dan lebih aman",
    body: `
      <p class="lede">Disk bisa rusak. <b>RAID</b> (redundant array of inexpensive disks, Patterson, Gibson, dan Katz, 1988) menggabungkan beberapa disk menjadi satu disk yang lebih besar, lebih cepat, atau lebih andal. Dengan ${M.NDISK} disk masing-masing ${M.DISKTB} TB:</p>
      ${tbl(['level', 'how', 'usable', "disk yang boleh hilang"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1 (salah satu dari tiap pasangan)" : f]))}
      <ul>
        <li><b>RAID 0</b> menyebarkan blok berurutan ke seluruh disk, sehingga pembacaan besar memakai ke-${M.NDISK} disk sekaligus. Tanpa salinan: kehilangan satu disk berarti seluruh array hilang.</li>
        <li><b>RAID 1</b> menulis setiap blok ke dua disk. Separuh ruang terpakai untuk salinan.</li>
        <li><b>RAID 5</b> menyimpan satu blok <b>paritas</b> per stripe, yaitu XOR bitwise dari blok lainnya. Ruang seukuran satu disk membeli perlindungan terhadap satu kerusakan disk mana pun.</li>
      </ul>
      <p>XOR-lah yang membuatnya bekerja. Untuk satu stripe berisi tiga blok data (masing-masing 4 bit, agar singkat):</p>
      ${tbl(['', "disk 0", "disk 1", "disk 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>Jika disk 1 mati, XOR-kan blok yang selamat: ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}, yaitu blok yang hilang. Paritas berpindah dari disk ke disk, stripe demi stripe (pada gambar), sehingga tidak ada satu disk pun yang menerima semua penulisan paritas.</p>
      <p>Harganya adalah penulisan kecil: mengubah satu blok berarti membaca nilai lama dan paritas lama, lalu menulis keduanya, 4 operasi disk untuk 1. Dan RAID bukan cadangan: berkas yang dihapus terhapus di semua disk sekaligus.</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "RAID 5 kehilangan satu disk",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "Piringan berputar dengan kecepatan tetap; sektor yang dicari (merah) harus berputar ke bawah kepala baca.", facts: () => [['speed', `${n(M.RPM)} RPM`], ["satu putaran", `${ms(M.ROT)} ms`], ["waktu tunggu rata-rata", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "Satu pembacaan acak: seek, waktu tunggu rotasi, lalu transfer, yang sangat kecil dibandingkan keduanya.", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["seek tipikal", `${M.SEEK} ms`]] },
  p_dirs: { text: "Setiap direktori adalah tabel berisi nama dan nomor inode.", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "Sebuah inode: ukuran, pemilik, waktu, dan penunjuk blok berkas, tetapi bukan namanya.", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["pembacaan sejauh ini", k], ["untuk mencapai berkas", M.READS.length]]; } },
  p_ptrs: { text: "15 penunjuk inode: 12 langsung, lalu tidak langsung tunggal, ganda, dan tripel.", facts: () => [['direct', M.DIRECT], ["penunjuk per blok", n(M.PER)]] },
  p_iblocks: { text: "Blok tidak langsung: blok yang penuh penunjuk.", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["pointer mana", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "64 blok disk: superblock, dua bitmap, tabel inode, lalu data.", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "Sebuah append menyentuh tiga tempat: bitmap data, inode, dan blok data baru.", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "Jurnal: transaksi ditulis di sini lebih dulu, dan di-commit dengan TxE.", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "Tempat sebenarnya blok-blok itu, ditulis hanya setelah commit (checkpoint).", facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} dari 3`]] },
  p_disks: { text: "Empat disk dalam RAID 5: data di-stripe ke semuanya, satu blok paritas per stripe.", facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB dari ${M.NDISK * M.DISKTB} TB`], ["boleh hilang", "1 disk"]] },
  p_parity: { text: "Paritas: XOR dari blok data stripe. XOR-kan blok yang selamat untuk membangun kembali blok yang hilang.", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
