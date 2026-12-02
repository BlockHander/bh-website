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
    kicker: "Bab 5", title: "Pemproses kitaran tunggal", sub: "laluan data dan kawalannya",
    body: `
      <p class="lede">Bab 2 dan 3 memberi kita bahagian-bahagiannya: penambah, ALU, pemultipleks, register, memori. Bab 4 memberi kita arahan. Kini kita menyambung bahagian itu supaya ia menjalankan arahan.</p>
      <p>Rajah ini ialah pemproses RISC-V lengkap untuk empat jenis arahan: ${c('lw')}, ${c('sw')}, arahan aritmetik jenis R seperti ${c('add')}, dan ${c('beq')}. Ia ialah reka bentuk yang diajar dalam buku teks Harris dan Harris, dipermudah sedikit.</p>
      <p>Ia <b>kitaran tunggal</b>: setiap arahan bermula pada satu tepi jam dan selesai menjelang tepi seterusnya. Pada tepi itu PC memuatkan alamat seterusnya; sepanjang kitaran arahan mengalir dari kiri ke kanan melalui logik gabungan; pada tepi seterusnya hasilnya ditulis ke dalam register atau memori.</p>
      <p>Kedua-dua separuh mana-mana pemproses kelihatan di sini. <b>Laluan data</b> menggerakkan dan mengubah data: bas lebar di sepanjang bawah. <b>Unit kawalan</b> di atas membaca opcode arahan dan menetapkan pemultipleks dan pendayaan tulis supaya laluan data melakukan perkara yang betul. Perhatikan empat arahan masing-masing menyalakan laluan yang berlainan.</p>
`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "Empat arahan, empat laluan",
  },
  {
    kicker: '5.1', title: "Unsur laluan data", sub: "apa yang dilakukan setiap blok",
    body: `
      <p class="lede">Setiap blok dalam laluan data ialah salah satu litar daripada bab-bab terdahulu.</p>
      ${tbl(['element', "apa yang dilakukannya"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>Keadaan hanya berada di tiga tempat: PC, fail register, dan memori data. Setiap satu ditulis pada tepi jam (dan hanya apabila pendayaan tulisnya hidup). Segala yang lain, termasuk membaca memori, dianggap gabungan: beri alamat, data keluar selepas kelewatan.</p>
      <p>Reka bentuk ini menyimpan arahan dan data dalam memori berasingan, jadi satu kitaran boleh mengambil arahan dan memuatkan satu perkataan. Pemproses sebenar mempunyai satu memori utama tetapi <b>cache</b> arahan dan data yang berasingan (Bab 7), yang berfungsi sama.</p>
`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "Unsur",
  },
  {
    kicker: '5.2', title: "Melaksanakan muatan", sub: E.lw.asm,
    body: `
      <p class="lede">Muatan menggunakan hampir setiap blok, menjadikannya yang terbaik untuk dijejak dahulu: ${c(E.lw.asm)}.</p>
      <ol><li>PC menghantar alamat ke memori arahan, yang mengeluarkan arahan itu.</li>
      <li>Medan rs1-nya (${c('x9')}) pergi ke port baca pertama fail register: ${c('x9')} = ${c(M.hex(E.lw.regs.x9))}. Pada masa yang sama pemanjang mengeluarkan pemalar 8 dan memanjangkan tandanya.</li>
      <li>Pemultipleks ALUSrc memilih pemalar, dan ALU menambah: ${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}.</li>
      <li>Memori data membaca alamat itu: ${E.lw.val} (kandungan andaian).</li>
      <li>Pemultipleks hasil memilih output memori, yang pergi ke port tulis fail register dengan rd (${c('x6')}) sebagai alamat. Pada tepi jam, ${c('x6')} menjadi ${E.lw.val}.</li></ol>
      <p>Sementara itu penambah PC + 4 (biru) telah mengira alamat seterusnya, dan PC memuatkannya pada tepi yang sama. Rajah menyalakan setiap wayar apabila isyarat sampai kepadanya.</p>
`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "Laluan sebuah muatan",
  },
  {
    kicker: '5.3', title: "Melaksanakan simpanan", sub: E.sw.asm,
    body: `
      <p class="lede">Simpanan membentuk alamatnya tepat seperti muatan, kemudian menulis dan bukan membaca: ${c(E.sw.asm)}.</p>
      <p>ALU mengira ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)} daripada ${c('x9')} dan pemalar yang dipanjangkan tandanya. Port baca kedua membekalkan data, ${c('x7')} = ${E.sw.regs.x7}, yang terus pergi ke input data tulis memori.</p>
      <p>Dua isyarat kawalan berbeza daripada muatan. <b>MemWrite</b> ialah 1, jadi memori menyimpan ${E.sw.regs.x7} pada ${M.hex(E.sw.addr)} pada tepi jam. <b>RegWrite</b> ialah 0, jadi apa-apa yang sampai ke port tulis fail register diabaikan: simpanan tidak mengubah mana-mana register.</p>
      <p>Pemanjang segera juga berfungsi secara berbeza: pemalar simpanan dipecahkan kepada dua medan (format jenis S dalam Bab 4), jadi unit kawalan menetapkan <b>ImmSrc</b> untuk memberitahunya bit mana yang hendak dikumpulkan.</p>
`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "Laluan sebuah simpanan",
  },
  {
    kicker: '5.4', title: "Melaksanakan arahan jenis R", sub: E.rtype.asm,
    body: `
      <p class="lede">Arahan jenis R membaca dua register, mengendalikannya dalam ALU dan menulis hasilnya: ${c(E.rtype.asm)}.</p>
      <p>Kedua-dua port baca digunakan: ${c('x6')} = ${E.rtype.regs.x6} dan ${c('x7')} = ${E.rtype.regs.x7}. <b>ALUSrc</b> ialah 0, jadi pemultipleks melepaskan register kedua dan bukan pemalar. Kawalan ALU, yang ditetapkan daripada medan funct3 dan funct7 arahan, memilih tambah: ${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}.</p>
      <p>Memori data tidak diperlukan. <b>ResultSrc</b> ialah 0, jadi pemultipleks hasil mengambil output ALU, dan dengan <b>RegWrite</b> hidup, ${c('x5')} menjadi ${E.rtype.val} pada tepi jam.</p>
      <p>Wayar yang sama melayani ${c('sub')}, ${c('and')}, ${c('or')} dan ${c('slt')}: hanya kawalan ALU yang berubah. Menambah ${c('addi')} pun hampir tidak membebankan: ia ialah laluan jenis R dengan ALUSrc ditetapkan kepada pemalar, seperti muatan tanpa memori.</p>
`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "Laluan sebuah add",
  },
  {
    kicker: '5.5', title: "Melaksanakan cabang", sub: E.beq.asm,
    body: `
      <p class="lede">Cabang menentukan dari mana arahan seterusnya datang: ${c(E.beq.asm)} melompat 16 bait ke hadapan jika ${c('x5')} sama dengan ${c('x6')}.</p>
      <p>ALU menolak dua register itu (${E.beq.regs.x5} − ${E.beq.regs.x6} = 0) dan menaikkan bendera <b>sifar</b>nya. Secara selari penambah cabang mengira sasaran: PC, ${M.hex(E.beq.pc)}, campur ofset yang dipanjangkan tandanya, 16, menghasilkan ${M.hex(E.beq.target)}.</p>
      <p>Pemultipleks PC kemudian memilih: jika arahan itu cabang <i>dan</i> sifar ialah 1, sasaran; jika tidak, PC + 4. Isyarat pilih itu ialah <b>PCSrc</b> = Branch AND Zero. Di sini register sama, jadi PC seterusnya ialah ${M.hex(E.beq.next)}.</p>
      <p>Ofset adalah relatif kepada alamat cabang itu sendiri, jadi kod boleh dimuatkan di mana-mana dalam memori dan cabangnya masih berfungsi. Ofset cabang RISC-V sentiasa genap (arahan terletak pada alamat genap), jadi format jenis B tidak menyimpan bit terendah, menggandakan jangkauan kepada ±4 KiB.</p>
`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "Laluan cabang yang diambil",
  },
  {
    kicker: '5.6', title: "Unit kawalan", sub: "daripada opcode kepada isyarat kawalan",
    body: `
      <p class="lede">Unit kawalan ialah logik gabungan dengan opcode sebagai input dan isyarat kawalan sebagai output. Seluruh tugasnya ialah sebuah jadual kebenaran:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>: tulis fail register pada tepi. <b>MemWrite</b>: tulis memori data.</li><li><b>ALUSrc</b>: operan ALU kedua daripada register (0) atau pemalar (1).</li><li><b>ResultSrc</b>: tulis balik hasil ALU (0) atau perkataan yang dimuatkan (1).</li><li><b>ImmSrc</b>: pemalar format mana yang hendak dipanjangkan. <b>Branch</b>: ini ialah cabang.</li><li><b>ALUOp</b>: tambah (00), tolak (01), atau lihat funct3 dan funct7 (10). Penyahkod kecil kedua menukarnya kepada kawalan ALU dalam Bab 2.</li></ul>
      <p>x ialah “tidak peduli”: tiada bahagian laluan data menggunakan isyarat itu bagi arahan tersebut (simpanan tidak menulis register, jadi sumber hasil tidak penting). Nilai tidak peduli membolehkan logik dipermudah lagi.</p>
`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "Isyarat kawalan",
  },
  {
    kicker: '5.7', title: "Prestasi", sub: "arahan paling perlahan menentukan jam",
    body: `
      <p class="lede">Berapa lama sesuatu atur cara mengambil masa? Tiga faktor, <b>hukum besi</b> prestasi pemproses:</p>
      <p><b>Masa CPU = bilangan arahan × kitaran bagi setiap arahan (CPI) × tempoh jam</b></p>
      <p>Dalam pemproses kitaran tunggal CPI tepat 1, tetapi tempoh jam mesti muat arahan yang paling perlahan. Dengan kelewatan unsur andaian ini (${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}), laluan kritikal setiap arahan ialah:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>Muatan paling perlahan: ia melalui kedua-dua memori. Jadi T<sub>c</sub> = ${M.TC} ps (${M.GHZ.toFixed(2)} GHz), dan setiap arahan membayarnya, walaupun add yang hanya memerlukan ${M.pathPs('rtype')} ps. Atur cara ${big(M.IC)} arahan mengambil masa ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s.</p>
      <p>Pembaziran itu ialah kelemahan reka bentuk kitaran tunggal. Pemproses sebenar memecahkan setiap arahan kepada langkah, satu bagi setiap kitaran yang lebih pendek, dan menindihkan langkah arahan yang berlainan: perpaipan, Bab 6.</p>
`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "Laluan setiap arahan",
  },
  {
    kicker: '5.8', title: "Hukum Amdahl", sub: "mempercepat sebahagian kerja",
    body: `
      <p class="lede">Jadikan satu bahagian komputer lebih laju dan keseluruhannya bertambah laju kurang daripada yang anda harapkan, kerana bahagian lain masih sama perlahan. Gene Amdahl memberikan angkanya pada 1967.</p>
      <p>Jika sebahagian <i>f</i> masa dihabiskan dalam bahagian yang anda baiki, dan anda menjadikan bahagian itu <i>s</i> kali lebih laju, pecutan keseluruhan ialah</p>
      <p><b>pecutan = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>Rajah mengambil <i>f</i> = ${M.AM.f} dan mempercepat bahagian merah kepada ${M.AM.s}×. Keseluruhan: 1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>, bukan ${M.AM.s}×. Malah bahagian yang sangat laju tanpa had hanya membuang palang merah: hadnya ialah 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×.</p>
      <p>Dua pengajaran yang diterapkan pereka di mana-mana: <b>jadikan kes biasa laju</b>, kerana hanya <i>f</i> yang besar memberi pulangan; dan untuk pengkomputeran selari, bahagian yang tidak boleh berjalan selari menghadkan pecutan walau berapa banyak pemproses yang anda tambah. Dengan 95% kerja selari, seribu teras memberi kurang daripada 20×.</p>
`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "Mempercepat 80% kerja",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "Laluan data kitaran tunggal: setiap arahan dalam satu kitaran jam.", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "Bas: setiap satu 32 wayar, dilukis sebagai satu garisan.", facts: () => [['width', "32 bit"]] },
  dp_lw: { text: "Muatan: register + pemalar → alamat → memori → register.", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} ke dalam x6`]] },
  dp_sw: { text: "Simpanan: register + pemalar → alamat; register kedua ditulis ke memori.", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "Jenis R: dua register melalui ALU, kembali ke register.", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "Cabang: tolak untuk membandingkan; PC + ofset jika sifar.", facts: () => [["Dahan", 1], ['zero', +M.EX.beq.taken], ["PC seterusnya", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "Laluan data, ditetapkan oleh unit kawalan.", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "Jadual kebenaran penyahkod utama.", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "Laluan kritikal setiap arahan, dijumlahkan daripada kelewatan unsur (andaian).", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "Tempoh jam mesti muat arahan yang paling perlahan.", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "Sebelum: bahagian yang hendak diperbaiki dan selebihnya.", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "Selepas: hanya bahagian yang diperbaiki mengecut.", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["bahagian dipercepat", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
