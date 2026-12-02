// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Logika sekuensial", sub: "rangkaian yang mengingat",
    body: `
      <p class="lede">Rangkaian di Bab 2 itu lupa: ubah masukannya dan keluaran lama hilang. Komputer harus mengingat, dari alamat instruksi berikutnya sampai setiap variabel. Memori berasal dari satu trik: <b>umpan balik</b> (feedback).</p>
      <p>Sambungkan dua inverter dalam cincin. Jika Q adalah 1, inverter bawah membuat Q̄ menjadi 0, dan inverter atas mengubah 0 itu kembali menjadi 1. Cincin itu menahan dirinya sendiri: ia <b>bistabil</b>, dengan dua keadaan stabil, dan bertahan di salah satunya selama masih ada daya.</p>
      <p>Untuk menyimpan bit baru, sesuatu harus memaksa cincin ke keadaan lainnya, yaitu dorongan merah pada gambar. Setelah itu ia menahan nilai baru dengan sama kuatnya.</p>
      <p>Rangkaian dengan memori bersifat <b>sekuensial</b>: keluarannya bergantung pada apa yang terjadi sebelumnya, bukan hanya pada masukan saat ini. Bab ini membangun latch dan flip-flop dari cincin itu, lalu register, penghitung, dan mesin keadaan, dan diakhiri dengan kecepatan clock yang diizinkannya serta larik sel yang membentuk memori.</p>
    `,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "Dua inverter menahan satu bit",
  },
  {
    kicker: '3.1', title: "Latch SR", sub: "set, reset, dan tahan",
    body: `
      <p class="lede">Ganti inverter dengan gerbang NOR dan cincin mendapat dua masukan yang dapat mendorongnya: S (set) dan R (reset).</p>
      <p>Gerbang NOR mengeluarkan 1 hanya ketika kedua masukannya 0. Jadi 1 pada R memaksa Q menjadi 0, dan 1 pada S memaksa Q̄ menjadi 0, yang membuat Q menjadi 1. Dengan keduanya 0, tiap NOR hanya membalik keluaran yang lain dan latch <b>menahan</b> nilainya.</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q (tidak berubah)", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0 (dan Q̄ 0)", "tidak diizinkan"]])}
      <p>Gambar menjalankan tahan, set, tahan, reset, tahan. Perhatikan langkah ketiga: S sudah kembali ke 0, tetapi Q masih 1. Itulah memori.</p>
      <p>S = R = 1 dihindari: keadaan itu membuat kedua keluaran 0, sehingga Q dan Q̄ tidak lagi berlawanan, dan ketika kedua masukan lalu turun ke 0 bersamaan, latch dapat menetap ke salah satu keadaan. Latch D di halaman berikutnya dibuat agar kasus itu tidak pernah terjadi.</p>
    `,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "Sebuah latch SR",
  },
  {
    kicker: '3.2', title: "Latch D", sub: "transparan selama clock tinggi",
    body: `
      <p class="lede">Latch SR bertanya “set atau reset?”. Kebanyakan rangkaian ingin bertanya sesuatu yang lebih sederhana: “simpan bit ini sekarang.” <b>Latch D</b> melakukannya.</p>
      <p>Latch ini punya masukan data D dan masukan clock CLK. Dua gerbang di depan latch SR membuat S = D dan R = NOT D, tetapi hanya ketika CLK adalah 1. Jadi:</p>
      <ul><li>selama CLK adalah 1, latch bersifat <b>transparan</b>: Q mengikuti D;</li><li>selama CLK adalah 0, ia <b>buram</b>: Q menahan nilai yang dimiliki D ketika CLK turun.</li></ul>
      <p>Pita berbayang pada gambar adalah saat CLK adalah 1. Di dalamnya Q merah menyalin D, termasuk lonjakan singkat pada fase tinggi kedua; di luarnya Q datar.</p>
      <p>Transparansi adalah masalahnya. Jika keluaran latch masuk ke logika yang memberi masukan ke latch itu sendiri, sebuah nilai dapat berputar di dalam lingkaran beberapa kali selama satu fase tinggi. Perancang ingin setiap nilai bergerak tepat satu langkah per siklus clock, dan itu disediakan flip-flop.</p>
    `,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "Bentuk gelombang latch D",
  },
  {
    kicker: '3.3', title: "Flip-flop D", sub: "satu cuplikan per tepi naik",
    body: `
      <p class="lede">Letakkan dua latch D berurutan dengan clock yang berlawanan dan kamu mendapatkan <b>flip-flop D</b>: ia menyalin D ke Q hanya pada saat CLK naik dari 0 ke 1.</p>
      <p>Latch pertama (master) transparan selama CLK adalah 0; yang kedua (slave) selama CLK adalah 1. Keduanya tidak pernah transparan bersamaan, jadi data hanya dapat lewat pada saat clock naik dan master menutup ketika slave membuka. Pada waktu lain Q menahan nilainya.</p>
      <p>Bandingkan kedua jejak Q pada gambar. Flip-flop berubah hanya pada ${M.EDGES.length} tepi naik (garis merah). Lonjakan pada D selama siklus kedua, yang diloloskan latch, tidak pernah mencapai Q flip-flop, karena D adalah 0 pada kedua tepi di sekitarnya.</p>
      <p>Inilah dasar rancangan <b>sinkron</b>, yang dipakai hampir semua chip digital: semua keadaan berada di flip-flop pada satu clock, dan di antara tepi, logika kombinasional menghitung keadaan berikutnya. Semuanya maju tepat satu langkah per siklus. Segitiga kecil pada simbol flip-flop menandai masukan clock yang dipicu tepi.</p>
    `,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "Flip-flop D dibandingkan latch",
  },
  {
    kicker: '3.4', title: "Register dan register file", sub: "flip-flop berderet",
    body: `
      <p class="lede"><b>Register</b> adalah <i>n</i> flip-flop yang berbagi satu clock, menyimpan nilai <i>n</i> bit. Register 32 bit adalah 32 flip-flop.</p>
      <p>Prosesor menyimpan nilai kerjanya dalam <b>register file</b>: sekumpulan register dengan port untuk membaca dan menulisnya. RISC-V punya 32 register berukuran 32 bit (dalam bentuk 32 bit), bernama ${c('x0')} sampai ${c('x31')}. Gambar menampilkan ${M.NREG} dengan isi karangan.</p>
      <ul><li><b>Port baca</b> bersifat kombinasional: berikan nomor register dan nilainya keluar, melalui sebuah multiplexer. Dua port baca memungkinkan instruksi seperti ${c('add')} membaca kedua operannya sekaligus. Di sini keduanya membaca ${c(`x${M.READ[0]}`)} dan ${c(`x${M.READ[1]}`)}.</li>
      <li><b>Port tulis</b> mengubah register hanya pada tepi clock. Sebuah dekoder mengubah nomor register menjadi sinyal enable one-hot, sehingga hanya register itu yang memuat data tulis. Di sini ${M.WRITE.value} masuk ke ${c(`x${M.WRITE.reg}`)}.</li></ul>
      <p>Karena penulisan terjadi pada tepi dan pembacaan kapan saja, sebuah instruksi dapat membaca register dan menulis register yang sama dalam satu siklus, dan ia membaca nilai lama. Di RISC-V ${c('x0')} dikabelkan ke 0: penulisan ke sana dibuang.</p>
    `,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "Sebuah register file",
  },
  {
    kicker: '3.5', title: "Penghitung", sub: "sebuah register dan penjumlah dalam lingkaran",
    body: `
      <p class="lede">Rangkaian sekuensial berguna yang paling sederhana menghitung: sebuah register yang keluarannya melewati penjumlah yang menambah 1, lalu kembali ke masukan register.</p>
      <p>Di antara tepi clock, penjumlah menghitung count + 1. Pada setiap tepi naik, register memuatnya. Jadi register melangkah 0, 1, 2, … , ${M.CMAX - 1}, lalu kembali ke 0, karena ${M.CB} bit menampung ${M.CMAX} nilai (overflow dari Bab 1, kini berguna).</p>
      <p>Setiap prosesor punya satu penghitung seperti ini di pusatnya: <b>program counter</b> (PC), yang menyimpan alamat instruksi berikutnya dan biasanya menambah 4 (satu instruksi 32 bit) setiap siklus. Bab 5 menambahkan multiplexer yang memungkinkan percabangan memuat nilai lain.</p>
      <p>Prosesor juga menghitung siklus untuk mengukur waktu kode. RISC-V punya penghitung siklus 64 bit; pada ${M.GHZ} GHz penghitung 32 bit akan berputar kembali setelah ${M.WRAP32.toFixed(2)} detik, tetapi yang 64 bit bertahan sekitar ${Math.round(M.WRAP64)} tahun.</p>
    `,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "Penghitung 3 bit",
  },
  {
    kicker: '3.6', title: "Mesin keadaan hingga", sub: "keadaan, masukan, keadaan berikutnya",
    body: `
      <p class="lede">Setiap rangkaian sekuensial adalah <b>mesin keadaan hingga</b> (finite state machine, FSM): sebuah register yang menyimpan keadaan saat ini, logika yang menghitung keadaan berikutnya dari keadaan dan masukan, dan logika yang menghitung keluaran.</p>
      <p>Gambar ini klasik: pengendali lampu lalu lintas untuk dua jalan bersilangan, A dan B, dengan sensor TA dan TB yang melaporkan lalu lintas. Ia punya ${M.STATES.length} keadaan, jadi ${M.NBITS} flip-flop:</p>
      ${tbl(['state', "lampu A", "lampu B", "keadaan berikutnya"], [['S0', 'green', 'red', "S0 selama TA, jika tidak S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "S2 selama TB, jika tidak S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>Pada setiap detak clock, mesin membaca sensor dan bergerak sepanjang satu panah. Keluarannya, dua lampu, hanya bergantung pada keadaan: mesin <b>Moore</b>. Pada mesin <b>Mealy</b>, keluaran dapat juga bergantung langsung pada masukan, yang dapat menghemat keadaan tetapi membuat keluaran berubah di antara tepi clock.</p>
      <p>Merancangnya bersifat mekanis: gambar diagramnya, beri nomor biner pada keadaan, tulis tabel kebenaran keadaan berikutnya dan keluaran, lalu bangun seperti di Bab 2. Unit kendali prosesor adalah mesin keadaan sejenis ini, hanya lebih besar.</p>
    `,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "Pengendali lampu lalu lintas",
  },
  {
    kicker: '3.7', title: "Pewaktuan dan periode clock", sub: "seberapa cepat clock dapat berdetak",
    body: `
      <p class="lede">Pada tepi clock, register 1 meluncurkan nilai baru. Nilai itu harus melewati logika dan tiba di register 2 sedikit sebelum tepi berikutnya. Balapan itu menentukan periode clock.</p>
      <p>Tiga penundaan, dengan nilai hipotetis:</p>
      <ul><li><b>t<sub>pcq</sub></b>, clock ke Q: berapa lama setelah tepi keluaran register 1 berubah (${T.pcq} ps);</li><li><b>t<sub>pd</sub></b>: jalur kritis melalui logika (${T.pd} ps);</li><li><b>t<sub>setup</sub></b>: berapa lama sebelum tepi masukan register 2 harus stabil (${T.setup} ps).</li></ul>
      <p>Periode clock harus mencakup ketiganya:</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>jadi clock dapat berjalan hingga 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz. Agar lebih cepat, perpendek logika di antara register (Bab 6 membaginya menjadi tahap pipeline).</p>
      <p>Ada aturan kedua. Masukan register 2 juga harus tetap stabil selama <b>waktu hold</b> setelah tepi (${T.hold} ps), jadi jalur tercepat tidak boleh terlalu cepat: t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>, dengan t<sub>ccq</sub> dan t<sub>cd</sub> adalah penundaan terpendek. Di sini ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps, jadi terpenuhi. Pelanggaran hold tidak dapat diperbaiki dengan memperlambat clock, itulah sebabnya ia bug yang lebih ditakuti.</p>
    `,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "Anggaran waktu satu siklus",
  },
  {
    kicker: '3.8', title: "Larik memori", sub: "SRAM dan DRAM",
    body: `
      <p class="lede">Register cepat tetapi besar. Untuk menyimpan jutaan atau miliaran bit, chip memakai <b>larik memori</b>: kisi sel-sel kecil, satu bit per sel.</p>
      <p>Setiap baris kisi adalah satu kata. Alamat masuk ke sebuah <b>dekoder</b>, yang menaikkan satu <b>word line</b>; setiap sel di baris itu terhubung ke <b>bit line</b> kolomnya; dan sebuah <b>sense amplifier</b> di dasar setiap kolom mengubah sinyal lemah menjadi 0 atau 1 yang bersih. Gambar membaca ${M.ROWS} barisnya satu alamat sekali waktu.</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["sebuah sel adalah", `${M.SRAM_T} transistor: dua inverter bersilang dan dua transistor akses`, `${M.DRAM_T} transistor dan sebuah kapasitor`], ["menahan bit-nya", "selama masih ada daya", `sebagai muatan yang bocor: setiap baris ditulis ulang (di-refresh) dalam hitungan milidetik, ${M.REFRESH_MS} ms pada standar DDR4`], ['speed', 'fast', 'slower'], ["kepadatan dan biaya per bit", "kepadatan rendah, mahal", "kepadatan tinggi, murah"], ["dipakai untuk", "cache, register file", "memori utama"]])}
      <p>Sel SRAM adalah cincin inverter dari awal bab ditambah dua sakelar. Sel DRAM jauh lebih kecil, itulah sebabnya memori utama adalah DRAM, dan mengapa membacanya lambat: muatan pada kapasitor harus dideteksi lalu ditulis kembali. Keduanya kehilangan isinya ketika daya mati; penyimpanan yang menjaga data (flash, disk) adalah teknologi lain. Bab 7 menata memori-memori ini menjadi sebuah hierarki.</p>
    `,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "Larik memori 4 × 4",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "Dua inverter dalam cincin: keluaran masing-masing menahan masukan yang lain. Bistabil.", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "Menulis berarti mengalahkan cincin itu sesaat.", facts: () => [['after', "cincin menahan nilai baru"]] },
  srl: { text: "Dua gerbang NOR bersilang: S membuat Q menjadi 1, R mereset menjadi 0, keduanya 0 menahan.", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "Latch D: Q mengikuti D selama CLK adalah 1 dan menahan selama CLK adalah 0.", facts: () => [["transparan saat", "CLK = 1"]] },
  latchwave: { text: "CLK, D, dan Q latch selama empat siklus clock.", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `Flip-flop D: ${M.FF_LATCHES} latch, master dan slave, pada fase clock yang berlawanan.`, facts: () => [["diperbarui pada", "hanya tepi naik"]] },
  ffwave: { text: "Q flip-flop berubah hanya pada tepi naik; Q latch ditampilkan di bawah sebagai pembanding.", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q (flip-flop)", M.QF[i]], ["Q (latch)", M.QL[i]]]; } },
  regs: { text: `Register file: ${M.NREG} register masing-masing ${M.RW} bit di sini (isi hipotetis).`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "Port tulis: dekoder mengaktifkan satu register; register memuat pada tepi clock.", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]} (sebelum tepi)`]] },
  rports: { text: "Dua port baca: kombinasional, jadi nilai keluar seketika.", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `Register ${M.CB} bit: flip-flop-nya menyimpan hitungan.`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "Penjumlah menghitung count + 1 di antara tepi.", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "Pada setiap tepi naik, register memuat count + 1.", facts: () => [["berputar kembali setelah", M.CMAX - 1]] },
  states: { text: "Diagram keadaan: empat keadaan, satu panah untuk tiap transisi.", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "Keluaran hanya bergantung pada keadaan (mesin Moore).", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["lampu A", st[1]], ["lampu B", st[2]]]; } },
  path: { text: "Register 1 meluncurkan pada satu tepi; register 2 menangkap pada tepi berikutnya.", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup (nilai hipotetis).", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "Kisi sel bit; setiap baris adalah satu kata.", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "Dekoder menaikkan tepat satu word line.", facts: s => [["word line", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "Bit line membawa bit baris terpilih ke sense amplifier.", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
