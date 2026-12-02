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
    kicker: "Bab 5", title: "Prosesor siklus tunggal", sub: "sebuah datapath dan kontrolnya",
    body: `
      <p class="lede">Bab 2 dan 3 memberi kita komponen-komponennya: adder, ALU, multiplexer, register, memori. Bab 4 memberi kita instruksinya. Sekarang kita menghubungkan komponen itu agar menjalankan instruksi.</p>
      <p>Gambar ini adalah prosesor RISC-V lengkap untuk empat jenis instruksi: ${c('lw')}, ${c('sw')}, instruksi aritmetika tipe R seperti ${c('add')}, dan ${c('beq')}. Rancangan ini diajarkan dalam buku teks Harris dan Harris, dengan sedikit penyederhanaan.</p>
      <p>Prosesor ini <b>siklus tunggal</b>: setiap instruksi dimulai pada satu tepi clock dan selesai pada tepi berikutnya. Pada tepi itu PC memuat alamat berikutnya; selama siklus, instruksi mengalir dari kiri ke kanan melalui logika kombinasional; pada tepi berikutnya hasilnya ditulis ke sebuah register atau ke memori.</p>
      <p>Kedua bagian dari setiap prosesor terlihat di sini. <b>Datapath</b> memindahkan dan mengolah data: bus-bus lebar di sepanjang bagian bawah. <b>Unit kontrol</b> di atas membaca opcode instruksi dan menyetel multiplexer dan write enable agar datapath melakukan hal yang benar. Perhatikan keempat instruksi menyalakan jalur yang berbeda.</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "Empat instruksi, empat jalur",
  },
  {
    kicker: '5.1', title: "Elemen-elemen datapath", sub: "apa yang dilakukan setiap blok",
    body: `
      <p class="lede">Setiap blok dalam datapath adalah salah satu rangkaian dari bab-bab sebelumnya.</p>
      ${tbl(['element', "fungsinya"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>Keadaan (state) hanya berada di tiga tempat: PC, register file, dan memori data. Masing-masing ditulis pada tepi clock (dan hanya ketika write enable-nya menyala). Yang lain, termasuk pembacaan memori, diperlakukan sebagai kombinasional: beri sebuah alamat, data keluar setelah jeda.</p>
      <p>Rancangan ini menyimpan instruksi dan data dalam memori yang terpisah, sehingga satu siklus dapat mengambil sebuah instruksi dan me-load sebuah kata. Prosesor nyata memiliki satu memori utama tetapi <b>cache</b> instruksi dan data yang terpisah (Bab 7), yang berfungsi sama.</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "Unsur-unsur",
  },
  {
    kicker: '5.2', title: "Mengeksekusi sebuah load", sub: E.lw.asm,
    body: `
      <p class="lede">Sebuah load memakai hampir setiap blok, sehingga paling cocok ditelusuri lebih dulu: ${c(E.lw.asm)}.</p>
      <ol><li>PC mengirim alamat ke memori instruksi, yang mengeluarkan instruksi itu.</li>
      <li>Field rs1-nya (${c('x9')}) masuk ke port baca pertama register file: ${c('x9')} = ${c(M.hex(E.lw.regs.x9))}. Pada saat yang sama pemerluas mengambil konstanta 8 dan memperluas tandanya.</li>
      <li>Multiplexer ALUSrc memilih konstanta, dan ALU menjumlahkan: ${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}.</li>
      <li>Memori data membaca alamat itu: ${E.lw.val} (isi hipotetis).</li>
      <li>Multiplexer hasil memilih keluaran memori, yang masuk ke port tulis register file dengan rd (${c('x6')}) sebagai alamatnya. Pada tepi clock, ${c('x6')} menjadi ${E.lw.val}.</li></ol>
      <p>Sementara itu adder PC + 4 (biru) sudah menghitung alamat berikutnya, dan PC memuatnya pada tepi yang sama. Gambar ini menyalakan setiap kabel saat sinyal mencapainya.</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "Jalur sebuah load",
  },
  {
    kicker: '5.3', title: "Mengeksekusi sebuah store", sub: E.sw.asm,
    body: `
      <p class="lede">Sebuah store membentuk alamatnya persis seperti load, lalu menulis, bukan membaca: ${c(E.sw.asm)}.</p>
      <p>ALU menghitung ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)} dari ${c('x9')} dan konstanta yang tandanya sudah diperluas. Port baca kedua menyediakan data, ${c('x7')} = ${E.sw.regs.x7}, yang langsung masuk ke input write-data memori.</p>
      <p>Dua sinyal kontrol berbeda dari load. <b>MemWrite</b> bernilai 1, sehingga memori menyimpan ${E.sw.regs.x7} di ${M.hex(E.sw.addr)} pada tepi clock. <b>RegWrite</b> bernilai 0, sehingga apa pun yang sampai ke port tulis register file diabaikan: sebuah store tidak mengubah register apa pun.</p>
      <p>Pemerluas immediate juga bekerja berbeda: konstanta pada store terpecah di dua field (format tipe S pada Bab 4), sehingga unit kontrol menyetel <b>ImmSrc</b> untuk memberi tahu bit mana yang harus dikumpulkan.</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "Jalur sebuah store",
  },
  {
    kicker: '5.4', title: "Mengeksekusi instruksi tipe R", sub: E.rtype.asm,
    body: `
      <p class="lede">Instruksi tipe R membaca dua register, mengoperasikannya di ALU, dan menulis hasilnya: ${c(E.rtype.asm)}.</p>
      <p>Kedua port baca dipakai: ${c('x6')} = ${E.rtype.regs.x6} dan ${c('x7')} = ${E.rtype.regs.x7}. <b>ALUSrc</b> bernilai 0, sehingga multiplexer meneruskan register kedua, bukan konstanta. Kontrol ALU, yang disetel dari field funct3 dan funct7 instruksi, memilih add: ${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}.</p>
      <p>Memori data tidak diperlukan. <b>ResultSrc</b> bernilai 0, sehingga multiplexer hasil mengambil keluaran ALU, dan dengan <b>RegWrite</b> menyala, ${c('x5')} menjadi ${E.rtype.val} pada tepi clock.</p>
      <p>Kabel yang sama melayani ${c('sub')}, ${c('and')}, ${c('or')}, dan ${c('slt')}: hanya kontrol ALU yang berubah. Menambahkan ${c('addi')} pun hampir tidak menambah biaya: ia adalah jalur tipe R dengan ALUSrc disetel ke konstanta, seperti load tanpa memori.</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "Jalur sebuah add",
  },
  {
    kicker: '5.5', title: "Mengeksekusi sebuah branch", sub: E.beq.asm,
    body: `
      <p class="lede">Sebuah branch menentukan dari mana instruksi berikutnya datang: ${c(E.beq.asm)} melompat 16 byte ke depan jika ${c('x5')} sama dengan ${c('x6')}.</p>
      <p>ALU mengurangkan kedua register (${E.beq.regs.x5} − ${E.beq.regs.x6} = 0) dan menaikkan flag <b>zero</b>-nya. Secara paralel adder branch menghitung target: PC, ${M.hex(E.beq.pc)}, ditambah offset yang tandanya diperluas, 16, menghasilkan ${M.hex(E.beq.target)}.</p>
      <p>Multiplexer PC lalu memilih: jika instruksinya sebuah branch <i>dan</i> zero bernilai 1, targetnya; jika tidak, PC + 4. Sinyal pemilih itu adalah <b>PCSrc</b> = Branch AND Zero. Di sini register-register itu sama, jadi PC berikutnya adalah ${M.hex(E.beq.next)}.</p>
      <p>Offset bersifat relatif terhadap alamat branch itu sendiri, sehingga kode dapat dimuat di mana saja dalam memori dan branch-nya tetap bekerja. Offset branch RISC-V selalu genap (instruksi berada di alamat genap), jadi format tipe B tidak menyimpan bit terendah, sehingga jangkauannya menjadi dua kali lipat, ±4 KiB.</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "Jalur sebuah branch yang diambil",
  },
  {
    kicker: '5.6', title: "Unit kontrol", sub: "dari opcode ke sinyal kontrol",
    body: `
      <p class="lede">Unit kontrol adalah logika kombinasional dengan opcode sebagai masukan dan sinyal kontrol sebagai keluaran. Seluruh tugasnya adalah sebuah tabel kebenaran:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>: tulis register file pada tepi clock. <b>MemWrite</b>: tulis memori data.</li><li><b>ALUSrc</b>: operand kedua ALU berasal dari register (0) atau konstanta (1).</li><li><b>ResultSrc</b>: tulis balik hasil ALU (0) atau kata yang di-load (1).</li><li><b>ImmSrc</b>: konstanta dari format mana yang diperluas. <b>Branch</b>: ini sebuah branch.</li><li><b>ALUOp</b>: tambah (00), kurang (01), atau lihat funct3 dan funct7 (10). Sebuah dekoder kedua yang kecil mengubahnya menjadi kontrol ALU dari Bab 2.</li></ul>
      <p>Tanda x berarti “don’t care”: tidak ada bagian datapath yang memakai sinyal itu untuk instruksi tersebut (sebuah store tidak menulis register, jadi sumber hasil tidak penting). Don’t care memungkinkan logikanya disederhanakan lebih lanjut.</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "Sinyal-sinyal kontrol",
  },
  {
    kicker: '5.7', title: "Kinerja", sub: "instruksi paling lambat menentukan clock",
    body: `
      <p class="lede">Berapa lama sebuah program berjalan? Tiga faktor, yaitu <b>hukum besi</b> (iron law) kinerja prosesor:</p>
      <p><b>Waktu CPU = jumlah instruksi × siklus per instruksi (CPI) × periode clock</b></p>
      <p>Pada prosesor siklus tunggal, CPI tepat 1, tetapi periode clock harus muat untuk instruksi paling lambat. Dengan jeda elemen hipotetis berikut (${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}), jalur kritis setiap instruksi adalah:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>Load paling lambat: ia melewati kedua memori. Jadi T<sub>c</sub> = ${M.TC} ps (${M.GHZ.toFixed(2)} GHz), dan setiap instruksi membayarnya, bahkan sebuah add yang hanya butuh ${M.pathPs('rtype')} ps. Program dengan ${big(M.IC)} instruksi memakan ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s.</p>
      <p>Pemborosan itu adalah kelemahan rancangan siklus tunggal. Prosesor nyata memecah setiap instruksi menjadi langkah-langkah, satu langkah per siklus yang lebih pendek, dan menumpang-tindihkan langkah dari instruksi yang berbeda: pipelining, Bab 6.</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "Jalur setiap instruksi",
  },
  {
    kicker: '5.8', title: "Hukum Amdahl", sub: "mempercepat sebagian pekerjaan",
    body: `
      <p class="lede">Jika satu bagian komputer dibuat lebih cepat, keseluruhannya menjadi lebih cepat tidak sebanyak yang kamu harapkan, karena sisanya tetap lambat. Gene Amdahl memberi angkanya pada 1967.</p>
      <p>Jika sebagian <i>f</i> dari waktu dihabiskan pada bagian yang kamu perbaiki, dan kamu membuat bagian itu <i>s</i> kali lebih cepat, percepatan keseluruhannya adalah</p>
      <p><b>percepatan = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>Gambar ini mengambil <i>f</i> = ${M.AM.f} dan mempercepat bagian merah menjadi ${M.AM.s}×. Keseluruhan: 1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>, bukan ${M.AM.s}×. Bahkan bagian yang sangat cepat tak terhingga hanya menghilangkan batang merah: batasnya adalah 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×.</p>
      <p>Dua pelajaran yang diterapkan perancang di mana-mana: <b>buat kasus yang umum menjadi cepat</b>, karena hanya <i>f</i> yang besar yang berguna; dan pada komputasi paralel, bagian yang tidak dapat berjalan paralel membatasi percepatan berapa pun prosesor yang kamu tambahkan. Dengan 95% pekerjaan paralel, seribu core menghasilkan kurang dari 20×.</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "Mempercepat 80% dari pekerjaan",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "Datapath siklus tunggal: setiap instruksi dalam satu siklus clock.", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "Bus: masing-masing 32 kabel, digambar sebagai satu garis.", facts: () => [['width', "32 bit"]] },
  dp_lw: { text: "Sebuah load: register + konstanta → alamat → memori → register.", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} ke x6`]] },
  dp_sw: { text: "Sebuah store: register + konstanta → alamat; register kedua ditulis ke memori.", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "Tipe R: dua register melalui ALU, kembali ke sebuah register.", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "Sebuah branch: kurangkan untuk membandingkan; PC + offset jika zero.", facts: () => [["Dahan", 1], ['zero', +M.EX.beq.taken], ["PC berikutnya", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "Datapath, disetel oleh unit kontrol.", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "Tabel kebenaran dekoder utama.", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "Jalur kritis setiap instruksi, dijumlahkan dari jeda elemen (hipotetis).", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "Periode clock harus muat untuk instruksi paling lambat.", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "Sebelum: bagian yang diperbaiki dan sisanya.", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "Sesudah: hanya bagian yang diperbaiki yang menyusut.", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["bagian dipercepat", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
