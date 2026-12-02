// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "miss compulsory" : "miss conflict"));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Cache dan memori", sub: "hierarki memori",
    body: `
      <p class="lede">Pipeline pada Bab 6 menginginkan satu instruksi baru dan mungkin satu kata data setiap siklus, jauh di bawah satu nanodetik. Memori utama membutuhkan waktu sekitar seratus kali lebih lama untuk menjawab.</p>
      <p>Tidak ada satu teknologi pun yang sekaligus besar dan cepat. Memori kecil yang dibangun di dalam chip prosesor (SRAM) cepat; yang besar (DRAM, flash) lambat dan murah per byte. Karena itu komputer memakai sebuah <b>hierarki</b>: beberapa register, lalu beberapa tingkat <b>cache</b>, lalu memori utama, lalu penyimpanan.</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>Ini adalah angka bulat yang lazim untuk prosesor desktop saat ini; komponen nyata bervariasi. Tujuannya membuat memori tampak sebesar tingkat paling bawah dan hampir secepat tingkat paling atas. Ini berhasil karena program tidak mengakses memori secara acak.</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "Dari kecil dan cepat ke besar dan lambat",
  },
  {
    kicker: '7.1', title: "Lokalitas", sub: "mengapa cache bekerja",
    body: `
      <p class="lede">Program menunjukkan dua jenis <b>lokalitas</b>:</p>
      <ul><li><b>Temporal</b>: sesuatu yang dipakai sekarang kemungkinan besar dipakai lagi tidak lama kemudian (instruksi dalam sebuah loop, sebuah total berjalan).</li>
      <li><b>Spasial</b>: sesuatu yang berdekatan dengannya kemungkinan besar dipakai tidak lama lagi (instruksi berikutnya, elemen berikutnya dari sebuah array).</li></ul>
      <p>Sebuah cache memanfaatkan keduanya. Ia menyimpan data yang baru dipakai (temporal), dan saat terjadi miss ia mengambil satu <b>blok</b> (atau line) utuh berisi byte-byte di sekitarnya, bukan hanya satu kata (spasial).</p>
      <p>Gambar ini menjumlahkan sebuah array berisi ${M.ARR_N} kata melalui cache dengan blok ${M.WORDS_PER_BLOCK} kata. Membaca ${c('a[0]')} menghasilkan miss dan membawa masuk ${c('a[0..3]')}; tiga pembacaan berikutnya hit. Secara keseluruhan, ${M.LOC_MISSES} miss dalam ${M.ARR_N} pembacaan, hit rate ${pct(M.LOC_HIT)}, padahal program tidak pernah membaca satu kata pun dua kali. Cache nyata memakai blok 64 byte, yaitu 16 kata.</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "Satu miss per blok",
  },
  {
    kicker: '7.2', title: "Menemukan data dalam cache", sub: "tag, indeks, offset",
    body: `
      <p class="lede">Sebuah cache menyimpan salinan beberapa blok memori. Jika diberi sebuah alamat, bagaimana ia tahu ke mana harus mencari dan apakah data itu ada?</p>
      <p>Cache <b>direct-mapped</b> memberi setiap blok tepat satu tempat, yaitu <b>set</b>-nya. Alamat dipotong menjadi tiga field:</p>
      <ul><li><b>offset</b>: byte yang mana di dalam blok. Blok ${M.BLOCK} byte memerlukan log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} bit.</li>
      <li><b>indeks</b>: set yang mana. ${M.SETS} set memerlukan ${M.IDX_BITS} bit.</li>
      <li><b>tag</b>: ${M.TAG_BITS} bit sisanya, disimpan bersama blok, untuk membedakan semua alamat yang berbagi satu set.</li></ul>
      <p>Untuk ${c(M.hex(M.ADDR))}: offset ${M.SPLIT.off}, indeks ${M.SPLIT.idx}, tag ${M.SPLIT.tag}. Cache membaca set ${M.SPLIT.idx}; jika <b>valid bit</b>-nya 1 dan tag yang tersimpan sama dengan ${M.SPLIT.tag}, terjadi <b>hit</b> dan byte ${M.SPLIT.off} dari blok itu adalah datanya. Jika tidak, terjadi <b>miss</b>: ambil blok dari tingkat berikutnya, simpan dengan tag baru, lalu lanjutkan.</p>
      <p>Cache ini menyimpan ${M.SETS} × ${M.BLOCK} = ${M.CAP} byte. Cache L1 nyata ratusan kali lebih besar, tetapi menemukan data dengan cara yang sama.</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "Ke mana alamat itu menunjuk",
  },
  {
    kicker: '7.3', title: "Hit dan miss", sub: "cache direct-mapped bekerja",
    body: `
      <p class="lede">Ikuti sebuah cache direct-mapped mungil dengan empat blok satu kata melalui delapan load. Dengan blok 4 byte dan 4 set, set-nya adalah (alamat ÷ 4) mod 4.</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>Miss ada beberapa jenis. Miss <b>compulsory</b> adalah sentuhan pertama pada sebuah blok: tak terhindarkan. Miss <b>conflict</b> terjadi karena dua blok bersaing untuk satu set: ${c('0x00')} dan ${c('0x10')} sama-sama dipetakan ke set 0 dan terus saling mengeluarkan, padahal set 2 dan 3 hampir kosong. (Jenis ketiga, miss <b>capacity</b>, berasal dari working set yang lebih besar daripada seluruh cache.)</p>
      <p>Hasil: ${M.DM.hits} hit dari ${M.TRACE.length}, dengan ${M.DM.conflicts} miss conflict.</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "Delapan load, empat set",
  },
  {
    kicker: '7.4', title: "Asosiativitas", sub: "lebih dari satu tempat untuk sebuah blok",
    body: `
      <p class="lede">Cache <b>set-associative</b> membolehkan sebuah blok masuk ke salah satu dari beberapa <b>way</b> pada set-nya. Keempat blok yang sama disusun sebagai dua set dengan dua way: sekarang set-nya adalah (alamat ÷ 4) mod 2.</p>
      <p>Ketika sebuah set penuh, cache harus memilih korban. <b>LRU</b> (least recently used) mengeluarkan blok yang paling lama tidak disentuh, dengan bertaruh pada lokalitas temporal.</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>Sekarang ${c('0x00')} dan ${c('0x10')} berbagi set 0 dengan damai: ${M.SA.hits} hit, bukan ${M.DM.hits}, dan tidak ada miss conflict. Hanya load terakhir, ke blok keempat di set 0, yang mengeluarkan sesuatu.</p>
      <p>Harganya: setiap pencarian membandingkan tag dengan setiap way secara paralel, yang memerlukan lebih banyak perangkat keras dan sedikit waktu. Cache <b>fully associative</b>, satu set yang menampung semuanya, sama sekali tidak punya miss conflict tetapi hanya praktis jika kecil. Cache L1 biasanya 4 sampai 12 way.</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "Load yang sama, dua way",
  },
  {
    kicker: '7.5', title: "Waktu akses memori rata-rata", sub: "harga dari miss",
    body: `
      <p class="lede">Seberapa cepat memori tampak melalui sebuah cache? Setiap akses membayar hit time, dan miss juga membayar <b>miss penalty</b>:</p>
      <p><b>AMAT = hit time + miss rate × miss penalty</b></p>
      <p>Dengan angka hipotetis, L1 1 siklus, miss rate ${pct(M.A1.miss)}, dan perjalanan ${M.A1.penalty} siklus ke memori utama: AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} siklus</b>. Hit rate 95% tetap membuat memori enam kali lebih lambat daripada cache.</p>
      <p>Solusinya adalah satu tingkat lagi. Tambahkan L2 dengan hit time ${M.A2.l2hit} siklus yang miss pada ${pct(M.A2.l2miss)} akses yang sampai kepadanya. Miss penalty L1 menjadi AMAT milik L2 sendiri: ${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} siklus. Jadi</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} siklus</b>.</p>
      <p>Setiap tingkat menangkap sebagian besar yang luput dari tingkat di atasnya, itulah sebabnya prosesor memiliki tiga tingkat.</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "Satu tingkat melawan dua",
  },
  {
    kicker: '7.6', title: "Menulis", sub: "write-through dan write-back",
    body: `
      <p class="lede">Sebuah store mengubah salinan blok di cache. Kapan memori utama mengetahuinya?</p>
      <p><b>Write-through</b>: setiap store juga menulis ke memori. Sederhana, dan memori selalu mutakhir, tetapi ${M.STORES} store ke satu blok berarti ${M.WT_WRITES} penulisan memori yang lambat. Sebuah <b>write buffer</b> kecil membiarkan prosesor melanjutkan sementara tulisan itu dikosongkan.</p>
      <p><b>Write-back</b>: store hanya mengubah cache dan menyetel <b>dirty bit</b> pada blok. Memori ditulis sekali, ketika blok yang dirty dikeluarkan: ${M.WB_WRITES} penulisan untuk semua ${M.STORES} store. Hampir semua cache modern adalah write-back.</p>
      <p>Dengan beberapa core, masing-masing punya cache sendiri, cache write-back memunculkan masalah baru: core lain mungkin memegang salinan yang usang. Protokol <b>koherensi cache</b> (seperti MESI) melacak cache mana yang menyimpan setiap blok dan membatalkan salinan di cache lain sebelum penulisan.</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "Sepuluh store",
  },
  {
    kicker: '7.7', title: "Memori virtual", sub: "setiap program punya ruang alamat sendiri",
    body: `
      <p class="lede">Setiap program dikompilasi seolah-olah memiliki seluruh memori untuk dirinya sendiri. <b>Memori virtual</b> mewujudkannya: alamat <b>virtual</b> setiap program diterjemahkan menjadi alamat <b>fisik</b> di memori utama.</p>
      <p>Memori dibagi menjadi <b>halaman</b> (page), masing-masing ${M.PAGE / 1024} KiB pada skema Sv32 milik RISC-V. ${M.PO_BITS} bit rendah dari sebuah alamat (2<sup>${M.PO_BITS}</sup> = ${M.PAGE}) adalah offset di dalam halaman dan diteruskan tanpa diubah; ${M.VPN_BITS} bit atas adalah <b>nomor halaman virtual</b>, yang dipetakan oleh <b>tabel halaman</b> ke nomor halaman fisik.</p>
      <p>${c(M.hex(M.VA))}: halaman ${c(M.hex(M.VPN, 5))}, offset ${c(M.hex(M.PO, 3))}. Tabel memetakan halaman itu ke ${c(M.hex(M.PPN, 5))} (hipotetis), menghasilkan ${c(M.hex(M.PA))}.</p>
      <p>Sistem operasi mengisi tabel-tabel itu, sehingga program terisolasi: satu program bahkan tidak dapat menyebut memori program lain. Halaman yang tidak ada di memori memicu <b>page fault</b>, dan OS memuatnya dari penyimpanan. Tabel datar akan memerlukan 2<sup>${M.VPN_BITS}</sup> entri × ${M.PTE_BYTES} byte = ${M.FLAT_BYTES / 2 ** 20} MiB per program, jadi Sv32 memakai ${M.PT_LEVELS} tingkat tabel berisi ${M.PT_ENTRIES} entri, yang dibangun hanya di tempat yang diperlukan.</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "Dari virtual ke fisik",
  },
  {
    kicker: '7.8', title: "TLB", sub: "cache untuk terjemahan alamat",
    body: `
      <p class="lede">Tabel halaman berada di memori utama, sehingga menerjemahkan setiap alamat akan menambah ${M.PT_LEVELS} pembacaan memori pada setiap load, store, dan fetch. Itu akan membuat cache tidak berguna.</p>
      <p>Solusinya adalah cache lain. <b>Translation lookaside buffer</b> (TLB) menyimpan terjemahan terbaru, dari nomor halaman ke nomor halaman. Ukurannya kecil (puluhan sampai beberapa ribu entri) dan diperiksa pada setiap akses, bersamaan dengan cache L1.</p>
      <p>Karena satu halaman berukuran ${M.PAGE} byte, lokalitas pada halaman bahkan lebih kuat daripada pada blok cache: sebuah loop atas array menyentuh halaman yang sama seribu kali. Pada gambar, TLB ${M.TLB_N} entri melayani rangkaian ${M.PAGES_TRACE.length} akses ke empat halaman: ${M.TLB.hits} hit, dan ${M.PAGES_TRACE.length - M.TLB.hits} miss adalah penggunaan pertama tiap halaman. Program nyata memiliki hit rate TLB di atas 99%.</p>
      <p>Pada miss TLB, perangkat keras (atau OS) menelusuri tabel halaman dan mengisi ulang TLB. Gagasan bab ini, menyimpan dalam cache dan menerjemahkan, memungkinkan prosesor berpipeline berjalan dengan kecepatan penuh terhadap memori yang seratus kali lebih lambat.</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "Empat entri, dua belas akses",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "Hierarki memori (angka tipikal).", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "Sebuah array dijumlahkan kata demi kata.", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["hit rate", pct(M.LOC_HIT)]] },
  blocks: { text: "Setiap miss membawa satu blok utuh ke dalam cache.", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "Sebuah alamat yang dibagi untuk cache.", facts: () => [['tag', `${M.TAG_BITS} bit = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} bit = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} bit = ${M.SPLIT.off}`]] },
  dmcache: { text: "Cache direct-mapped: valid bit, tag, dan data di setiap set.", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "Direct-mapped: satu tempat per blok.", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "Set-associative dua way dengan LRU.", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "Satu tingkat cache.", facts: () => [["hit time", M.A1.hit], ["miss rate", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "Dua tingkat: penalti L1 adalah waktu akses L2.", facts: () => [["waktu L2", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "Write-through: memori ditulis pada setiap store.", facts: () => [['stores', M.STORES], ["penulisan memori", M.WT_WRITES]] },
  wb: { text: "Write-back: memori ditulis ketika blok yang dirty dikeluarkan.", facts: () => [['stores', M.STORES], ["penulisan memori", M.WB_WRITES]] },
  va: { text: "Sebuah alamat virtual: nomor halaman dan offset.", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "Tabel halaman memetakan halaman virtual ke halaman fisik.", facts: () => [["halaman virtual", M.hex(M.VPN, 5)], ["halaman fisik", M.hex(M.PPN, 5)]] },
  pa: { text: "Alamat fisik: nomor halaman baru, offset yang sama.", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "Nomor halaman yang dipakai sebuah program, berurutan.", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "TLB: terjemahan terbaru.", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
