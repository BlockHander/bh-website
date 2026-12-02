// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "Bab 6", title: "Pipelining", sub: "instruksi yang tumpang tindih",
    body: `
      <p class="lede">Sebuah binatu punya mesin cuci, pengering, dan meja lipat. Mengerjakan satu cucian sekali waktu, dari awal sampai akhir, membuat mesin cuci menganggur saat kamu mengeringkan dan melipat. Mulai pencucian berikutnya begitu cucian pertama pindah ke pengering, dan setiap mesin tetap sibuk.</p>
      <p>Prosesor siklus tunggal di Bab 5 mengerjakan satu instruksi sekali waktu. Selagi memori data mengerjakan sebuah load, memori instruksi, register file, dan ALU menganggur.</p>
      <p>Prosesor <b>berpipeline</b> memotong datapath menjadi lima tahap, dengan sebuah register di antara setiap pasangan, dan memulai instruksi baru setiap siklus. Setiap instruksi tetap melewati setiap tahap, tetapi lima instruksi berjalan sekaligus, satu per tahap, seperti cucian tadi.</p>
      <p>Setiap instruksi memakan waktu sama lamanya seperti sebelumnya (bahkan sedikit lebih lama). Yang membaik adalah <b>throughput</b>: berapa banyak instruksi selesai per detik.</p>
    `,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "Lini perakitan untuk instruksi",
  },
  {
    kicker: '6.1', title: "Lima tahap", sub: "dan clock yang diizinkannya",
    body: `
      <p class="lede">Pipeline RISC klasik membagi setiap instruksi menjadi lima langkah, masing-masing sepotong datapath Bab 5.</p>
      ${tbl(['stage', "fungsinya", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>Penundaan memakai waktu elemen hipotetis yang sama seperti di Bab 5. Register pipeline di antara tahap menyimpan nilai setiap instruksi untuk tahap berikutnya, dan masing-masing menambah clock-to-Q plus setup: ${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps.</p>
      <p>Clock harus muat untuk <b>tahap paling lambat</b>: T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>, dibandingkan ${M.TC_SC} ps untuk rancangan siklus tunggal. Jadi pipeline menyelesaikan instruksi ${M.SPEED_IDEAL} kali lebih cepat, bukan 5 kali: tahapnya tidak sama panjang (yang cepat menunggu), dan register menambah beban.</p>
      <p>Satu instruksi kini memakan 5 × ${M.TC_P} = ${M.LAT_P} ps dari fetch sampai write-back, lebih lama dari ${M.TC_SC} ps. Pipelining menukar latensi dengan throughput.</p>
    `,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Lima siklus yang lebih pendek",
  },
  {
    kicker: '6.2', title: "Diagram pipeline", sub: "k + n − 1 siklus",
    body: `
      <p class="lede"><b>Diagram pipeline</b> menggambar satu baris per instruksi dan satu kolom per siklus clock. Setiap instruksi masuk satu siklus setelah instruksi sebelumnya, jadi barisnya bergeser satu kolom ke kanan.</p>
      <p>Baca satu kolom untuk melihat apa yang dikerjakan prosesor pada siklus itu: pada siklus 5, instruksi pertama melakukan write back sementara instruksi kelima sedang di-fetch. Instruksi pertama selesai pada siklus 5; sesudah itu, satu instruksi selesai setiap siklus.</p>
      <p>Dengan <i>k</i> tahap, <i>n</i> instruksi memakan <b><i>k</i> + <i>n</i> − 1</b> siklus: <i>k</i> untuk mengisi pipeline, lalu satu per instruksi yang tersisa. Di sini ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}.</p>
      <p>Untuk ${big(M.N_BIG)} instruksi: ${big(M.CYC_BIG)} siklus × ${M.TC_P} ps = ${M.NS_P} ns, dibandingkan ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns pada siklus tunggal, percepatan ${M.SPEED_BIG}. Untuk program panjang, waktu pengisian tidak lagi berarti, dan CPI mendekati 1.</p>
    `,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "Satu baris per instruksi",
  },
  {
    kicker: '6.3', title: "Hazard data", sub: "nilai dibutuhkan sebelum ditulis",
    body: `
      <p class="lede">Diagram tadi mengandaikan setiap instruksi berdiri sendiri. Kode sebenarnya tidak begitu:</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} butuh ${c('x5')} yang dihitung ${c('add')}. Tetapi ${c('add')} baru menulis ${c('x5')} ke register file pada WB, siklus 5, sedangkan ${c('sub')} akan membacanya pada ID, siklus 3. Pembacaan itu mendapat nilai lama. Inilah <b>hazard read-after-write (RAW)</b>.</p>
      <p>Perbaikan paling sederhana adalah <b>stall</b>: tahan ${c('sub')} di ID sampai nilainya ditulis. Register file ditulis pada paruh pertama siklus dan dibaca pada paruh kedua, jadi ${c('sub')} dapat membaca pada siklus 5, siklus yang sama saat ${c('add')} menulis. Itu menyia-nyiakan ${M.HAZ_STALLS} siklus, dan instruksi yang bergantung ada di mana-mana.</p>
    `,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub menunggu add",
  },
  {
    kicker: '6.4', title: "Forwarding", sub: "memakai hasil sebelum ditulis kembali",
    body: `
      <p class="lede">Nilai yang dibutuhkan ${c('sub')} sudah ada jauh sebelum WB: ALU menghitungnya di akhir siklus 3, dan nilai itu berada di register pipeline setelah EX.</p>
      <p><b>Forwarding</b> (atau bypassing) menambah kabel dari register pipeline setelah EX dan setelah MEM kembali ke masukan ALU, dengan multiplexer untuk memilih. <b>Unit hazard</b> membandingkan nomor register: jika instruksi di EX membaca register yang akan ditulis instruksi satu atau dua tahap di depannya, ia memilih nilai yang diteruskan, bukan nilai basi dari register file.</p>
      <p>Pada gambar, ${c('sub')} mendapat ${c('x5')} langsung dari tahap EX milik ${c('add')} (merah), dan ${c('or')}, dua instruksi di belakang, mendapatkannya dari tahap MEM (biru). Tanpa stall: ketiganya tetap selesai satu per siklus.</p>
    `,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "Nilai yang diteruskan ke depan",
  },
  {
    kicker: '6.5', title: "Hazard load-use", sub: "satu stall yang tak dapat dihilangkan forwarding",
    body: `
      <p class="lede">Load berbeda. Nilainya keluar dari memori data di akhir MEM, bukan EX:</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} butuh ${c('x5')} di awal EX-nya, siklus 4, tetapi load baru memilikinya di akhir siklus 4. Tak ada kabel yang bisa mengirim nilai kembali tepat waktu. Unit hazard harus men-stall ${c('add')} selama <b>satu siklus</b> (sebuah <b>bubble</b> turun di pipeline menggantikannya), lalu meneruskan dari tahap MEM.</p>
      <p>Kompiler membantu lewat <b>penjadwalan</b>: ia memindahkan instruksi independen ke antara load dan pemakaiannya, sehingga slot itu bekerja berguna, bukan stall.</p>
    `,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "Satu bubble",
  },
  {
    kicker: '6.6', title: "Hazard kontrol", sub: "instruksi mana yang berikutnya?",
    body: `
      <p class="lede">Pipeline mem-fetch instruksi baru setiap siklus, tetapi setelah sebuah percabangan ia tidak tahu yang mana: percabangan baru diputuskan di EX.</p>
      <p>Kebijakan paling sederhana adalah <b>memprediksi tidak diambil</b>: terus fetch instruksi berikutnya secara berurutan. Jika percabangan tidak diambil, tidak ada yang hilang. Jika diambil, dua instruksi yang di-fetch di belakangnya salah; keduanya di-<b>flush</b> (diubah menjadi bubble sebelum menulis apa pun), dan fetch dimulai ulang di tujuan.</p>
      <p>Percabangan yang diambil karenanya menghabiskan ${M.BR_PENALTY} siklus di sini. Memindahkan keputusan percabangan lebih awal (ke ID) memangkasnya menjadi 1, dengan tambahan perangkat keras di ID. Pipeline yang lebih dalam memutuskan lebih lambat dan kehilangan lebih banyak: Pentium 4 dari Intel punya pipeline 20 tahap, kemudian 31.</p>
      <p>Karena percabangan kira-kira satu dari enam atau tujuh instruksi, siklus yang hilang ini menumpuk, sehingga prosesor berusaha menebak lebih baik daripada “tidak diambil”.</p>
    `,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "Dua instruksi di-flush",
  },
  {
    kicker: '6.7', title: "Prediksi percabangan", sub: "menebak dari riwayat",
    body: `
      <p class="lede"><b>Prediktor percabangan dinamis</b> mengingat apa yang dilakukan setiap percabangan sebelumnya, dalam tabel kecil yang diindeks oleh alamat percabangan itu.</p>
      <p>Prediktor <b>1 bit</b> menebak apa pun yang dilakukan percabangan terakhir kali. Ambil perulangan yang berjalan ${M.LOOP_N} kali: percabangannya diambil ${M.LOOP_N - 1} kali, lalu tidak diambil sekali untuk keluar. Prediktor 1 bit meleset di titik keluar, lalu meleset lagi saat perulangan dimulai berikutnya, karena terakhir kali ia melihat “tidak diambil”: ${M.MISS1} meleset dari ${M.LOOP_N}, ${M.ACC1 * 100}% benar.</p>
      <p>Prediktor <b>2 bit</b> adalah penghitung jenuh dengan empat keadaan. Diambil menaikkannya, tidak diambil menurunkannya; ia memprediksi diambil di dua keadaan atas. Ia butuh dua tebakan salah berturut-turut untuk berubah pikiran, sehingga satu titik keluar hanya melemahkannya: ${M.MISS2} meleset dari ${M.LOOP_N}, ${M.ACC2 * 100}% benar.</p>
      <p>Prediktor modern menggabungkan riwayat banyak percabangan dan benar jauh di atas 95% pada kode umum.</p>
    `,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "Meleset: 1-bit lawan 2-bit",
  },
  {
    kicker: '6.8', title: "CPI dengan stall", sub: "percepatan yang sebenarnya",
    body: `
      <p class="lede">Setiap stall dan flush menambah siklus, jadi CPI pipeline sebenarnya sedikit di atas 1. Ambil program hipotetis:</p>
      ${tbl(['', 'share', 'cost'], [["load yang diikuti pemakaian", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1 siklus"], ["percabangan yang salah prediksi", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>.</p>
      <p>Menurut iron law, waktu per instruksi = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps, dibandingkan ${M.TC_SC} ps pada siklus tunggal: <b>${M.SPEED_REAL}×</b> lebih cepat. Hazard memakan sebagian dari ${M.SPEED_IDEAL}× yang ideal, tetapi pipelining tetap menang telak, itulah sebabnya setiap prosesor modern berpipeline.</p>
    `,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "Ke mana siklus pergi",
  },
  {
    kicker: '6.9', title: "Melampaui pipeline sederhana", sub: "superskalar dan out of order",
    body: `
      <p class="lede">Pipeline menyelesaikan paling banyak satu instruksi per siklus. Agar lebih cepat, prosesor memulai beberapa instruksi sekaligus.</p>
      <p>Prosesor <b>superskalar</b> punya beberapa salinan datapath. Yang selebar dua pada gambar meng-fetch, men-decode, dan mengeksekusi dua instruksi per siklus: ${M.WIDE_N} instruksi independen dalam ${M.WIDE_CYCLES} siklus, dan pada keadaan mantap ${M.WIDE_IPC} instruksi per siklus (IPC), CPI sebesar 1/${M.WIDE_IPC}. Core kelas atas masa kini selebar empat sampai delapan atau lebih.</p>
      <p>Lebar hanya membantu jika ada instruksi independen. Prosesor <b>out-of-order</b> melihat ke depan melalui jendela instruksi yang akan datang dan memulai yang masukannya sudah siap, bukan menunggu dalam urutan program. <b>Register renaming</b> menghilangkan ketergantungan semu yang muncul dari memakai ulang nama register, dan reorder buffer meng-commit hasil dalam urutan program, sehingga program tidak dapat membedakannya.</p>
      <p>Bersama prediksi percabangan, ini memungkinkan satu core menjaga ratusan instruksi dalam proses.</p>
    `,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "Dua instruksi per siklus",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "Pipeline lima tahap: satu instruksi masuk per siklus.", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "Siklus tunggal: setiap instruksi membayar untuk yang paling lambat.", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "Setiap tahap mendapat satu periode clock; yang cepat menunggu.", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "Lima instruksi dalam pipeline lima tahap.", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "Tanpa forwarding, sub menunggu di ID sampai add menulis x5.", facts: () => [['stalls', M.HAZ_STALLS], ["x5 ditulis", "siklus 5"]] },
  d_forward: { text: "Forwarding: hasil langsung dari register pipeline ke ALU.", facts: () => [['stalls', 0], ["ke sub", "dari EX"], ["ke or", "dari MEM"]] },
  d_loaduse: { text: "Nilai load baru siap setelah MEM: satu bubble.", facts: () => [['stalls', 1]] },
  d_branch: { text: "Percabangan yang diambil mem-flush instruksi yang di-fetch di belakangnya.", facts: () => [["diputuskan di", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "Hasil percabangan perulangan dan kesalahan tiap prediktor (merah).", facts: () => [['1-bit', `${M.ACC1 * 100}% benar`], ['2-bit', `${M.ACC2 * 100}% benar`]] },
  counter: { text: "Penghitung jenuh 2 bit.", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "tidak diambil"], ['actual', x.y ? 'taken' : "tidak diambil"]]; } },
  cpibar: { text: "CPI: satu siklus untuk masing-masing, ditambah stall dan flush.", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "Waktu per instruksi, menurut iron law.", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "Superskalar selebar dua: dua instruksi per tahap.", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
