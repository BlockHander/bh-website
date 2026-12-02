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
    kicker: "Bab 6", title: "Perpaipan", sub: "arahan yang bertindih",
    body: `
      <p class="lede">Sebuah dobi mempunyai mesin basuh, mesin pengering dan meja lipat. Melakukan satu bakul pada satu masa, dari awal hingga akhir, membiarkan mesin basuh menganggur semasa anda mengeringkan dan melipat. Mulakan basuhan seterusnya sebaik sahaja bakul pertama berpindah ke mesin pengering, dan setiap mesin sentiasa sibuk.</p>
      <p>Pemproses kitaran tunggal dalam Bab 5 melaksanakan satu arahan pada satu masa. Semasa memori data mengendalikan satu muatan, memori arahan, fail register dan ALU menganggur.</p>
      <p>Pemproses <b>berpaip</b> memotong laluan data kepada lima peringkat, dengan satu register antara setiap pasangan, dan memulakan satu arahan baharu setiap kitaran. Setiap arahan masih melalui setiap peringkat, tetapi lima sedang berjalan serentak, satu pada setiap peringkat, seperti bakul-bakul dobi.</p>
      <p>Setiap arahan mengambil masa sama lama seperti dahulu (malah sedikit lebih lama). Yang bertambah baik ialah <b>daya pemprosesan</b>: berapa banyak arahan siap setiap saat.</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "Barisan pemasangan untuk arahan",
  },
  {
    kicker: '6.1', title: "Lima peringkat", sub: "dan jam yang dibenarkannya",
    body: `
      <p class="lede">Paip RISC klasik membahagikan setiap arahan kepada lima langkah, setiap satu ialah sekeping laluan data Bab 5.</p>
      ${tbl(['stage', "apa yang dilakukannya", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>Kelewatan menggunakan masa unsur andaian yang sama seperti Bab 5. Register paip antara peringkat memegang nilai setiap arahan untuk peringkat seterusnya, dan setiap satu memakan kos jam-ke-Q tambah penyediaan: ${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps.</p>
      <p>Jam mesti muat <b>peringkat paling perlahan</b>: T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>, berbanding ${M.TC_SC} ps bagi reka bentuk kitaran tunggal. Jadi paip menyiapkan arahan ${M.SPEED_IDEAL} kali lebih laju, bukan 5 kali: peringkatnya tidak sama (yang pantas menunggu), dan register menambah overhed.</p>
      <p>Satu arahan kini mengambil 5 × ${M.TC_P} = ${M.LAT_P} ps daripada pengambilan hingga tulis balik, lebih lama daripada ${M.TC_SC} ps. Pemaipan menukar kependaman dengan daya pemprosesan.</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Lima kitaran yang lebih pendek",
  },
  {
    kicker: '6.2', title: "Gambar rajah paip", sub: "k + n − 1 kitaran",
    body: `
      <p class="lede"><b>Gambar rajah paip</b> melukis satu baris bagi setiap arahan dan satu lajur bagi setiap kitaran jam. Setiap arahan masuk satu kitaran selepas yang sebelumnya, jadi barisnya beralih satu lajur ke kanan.</p>
      <p>Baca satu lajur untuk melihat apa yang pemproses lakukan dalam kitaran itu: dalam kitaran 5, arahan pertama menulis balik sementara yang kelima sedang diambil. Arahan pertama siap pada kitaran 5; selepas itu, satu siap setiap kitaran.</p>
      <p>Dengan <i>k</i> peringkat, <i>n</i> arahan mengambil <b><i>k</i> + <i>n</i> − 1</b> kitaran: <i>k</i> untuk mengisi paip, kemudian satu bagi setiap arahan yang tinggal. Di sini ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}.</p>
      <p>Bagi ${big(M.N_BIG)} arahan: ${big(M.CYC_BIG)} kitaran × ${M.TC_P} ps = ${M.NS_P} ns, berbanding ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns kitaran tunggal, iaitu pecutan ${M.SPEED_BIG}. Bagi atur cara panjang, masa pengisian tidak lagi penting, dan CPI menghampiri 1.</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "Satu baris bagi setiap arahan",
  },
  {
    kicker: '6.3', title: "Bahaya data", sub: "nilai diperlukan sebelum ditulis",
    body: `
      <p class="lede">Gambar rajah itu menganggap setiap arahan berdiri sendiri. Kod sebenar tidak begitu:</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} memerlukan ${c('x5')} yang dikira oleh ${c('add')}. Tetapi ${c('add')} menulis ${c('x5')} ke dalam fail register hanya dalam WB, kitaran 5, sedangkan ${c('sub')} akan membacanya dalam ID, kitaran 3. Bacaan itu mendapat nilai lama. Ini ialah <b>bahaya baca-selepas-tulis (RAW)</b>.</p>
      <p>Pembetulan paling mudah ialah <b>menahan</b>: tahan ${c('sub')} dalam ID sehingga nilai itu ditulis. Fail register ditulis pada separuh pertama kitaran dan dibaca pada separuh kedua, jadi ${c('sub')} boleh membaca dalam kitaran 5, kitaran yang sama ${c('add')} menulis. Itu membazirkan ${M.HAZ_STALLS} kitaran, dan arahan bersandar ada di mana-mana.</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub menunggu add",
  },
  {
    kicker: '6.4', title: "Pemajuan", sub: "menggunakan hasil sebelum ditulis balik",
    body: `
      <p class="lede">Nilai yang diperlukan ${c('sub')} wujud jauh sebelum WB: ALU mengiranya pada penghujung kitaran 3, dan ia berada dalam register paip selepas EX.</p>
      <p><b>Pemajuan</b> (atau pintasan) menambah wayar daripada register paip selepas EX dan selepas MEM kembali ke input ALU, dengan multipleks untuk memilih. <b>Unit bahaya</b> membandingkan nombor register: jika arahan dalam EX membaca register yang akan ditulis oleh arahan satu atau dua langkah di hadapan, ia memilih nilai yang dimajukan dan bukan nilai lapuk daripada fail register.</p>
      <p>Dalam rajah, ${c('sub')} mendapat ${c('x5')} terus daripada peringkat EX ${c('add')} (merah), dan ${c('or')}, dua arahan di belakang, mendapatnya daripada peringkat MEM (biru). Tiada penahanan: ketiga-tiganya masih siap satu setiap kitaran.</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "Nilai dihantar ke hadapan",
  },
  {
    kicker: '6.5', title: "Bahaya muat-guna", sub: "satu penahanan yang tidak dapat dihapuskan oleh pemajuan",
    body: `
      <p class="lede">Muatan berbeza. Nilainya keluar daripada memori data pada penghujung MEM, bukan EX:</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} memerlukan ${c('x5')} pada permulaan EX-nya, kitaran 4, tetapi muatan hanya memilikinya pada penghujung kitaran 4. Tiada wayar yang dapat menghantar nilai kembali tepat pada masanya. Unit bahaya mesti menahan ${c('add')} selama <b>satu kitaran</b> (satu <b>gelembung</b> turun dalam paip sebagai gantinya), dan kemudian memajukan daripada peringkat MEM.</p>
      <p>Pengompil membantu dengan <b>penjadualan</b>: ia memindahkan satu arahan yang tidak bersandar antara muatan dan penggunaannya, supaya slot itu melakukan kerja berguna dan bukan menahan.</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "Satu gelembung",
  },
  {
    kicker: '6.6', title: "Bahaya kawalan", sub: "arahan mana yang seterusnya?",
    body: `
      <p class="lede">Paip mengambil arahan baharu setiap kitaran, tetapi selepas cabang ia tidak tahu yang mana satu: cabang hanya diputuskan dalam EX.</p>
      <p>Dasar paling mudah ialah <b>meramal tidak diambil</b>: terus mengambil arahan seterusnya mengikut urutan. Jika cabang tidak diambil, tiada apa yang hilang. Jika cabang diambil, dua arahan yang diambil di belakangnya adalah salah; ia <b>dibuang</b> (dijadikan gelembung sebelum menulis apa-apa), dan pengambilan bermula semula pada sasaran.</p>
      <p>Cabang yang diambil oleh itu memakan ${M.BR_PENALTY} kitaran di sini. Memajukan keputusan cabang (ke ID) mengurangkannya kepada 1, dengan kos perkakasan tambahan dalam ID. Paip yang lebih dalam membuat keputusan lebih lewat dan kehilangan lebih banyak: Pentium 4 Intel mempunyai paip 20 peringkat, kemudian 31.</p>
      <p>Dengan cabang membentuk kira-kira satu daripada enam atau tujuh arahan, kitaran yang hilang ini bertambah, jadi pemproses cuba meneka dengan lebih baik daripada “tidak diambil”.</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "Dua arahan dibuang",
  },
  {
    kicker: '6.7', title: "Ramalan cabang", sub: "meneka daripada sejarah",
    body: `
      <p class="lede"><b>Peramal cabang dinamik</b> mengingati apa yang dilakukan setiap cabang sebelum ini, dalam jadual kecil yang diindeks mengikut alamat cabang.</p>
      <p>Peramal <b>1 bit</b> meneka apa sahaja yang cabang lakukan kali terakhir. Ambil gelung yang berjalan ${M.LOOP_N} kali: cabangnya diambil ${M.LOOP_N - 1} kali, kemudian tidak diambil sekali untuk keluar. Peramal 1 bit tersilap pada keluar, dan sekali lagi apabila gelung bermula semula, kerana kali terakhir ia melihat “tidak diambil”: ${M.MISS1} kesilapan dalam ${M.LOOP_N}, ${M.ACC1 * 100}% betul.</p>
      <p>Peramal <b>2 bit</b> ialah pembilang tepu dengan empat keadaan. Diambil menaikkannya, tidak diambil menurunkannya; ia meramal diambil pada dua keadaan atas. Ia memerlukan dua tekaan salah berturut-turut untuk mengubah fikirannya, jadi satu keluar itu hanya melemahkannya: ${M.MISS2} kesilapan dalam ${M.LOOP_N}, ${M.ACC2 * 100}% betul.</p>
      <p>Peramal moden menggabungkan sejarah banyak cabang dan betul jauh melebihi 95% masa pada kod biasa.</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "Kesilapan: 1 bit berbanding 2 bit",
  },
  {
    kicker: '6.8', title: "CPI dengan penahanan", sub: "pecutan sebenar",
    body: `
      <p class="lede">Setiap penahanan dan pembuangan menambah kitaran, jadi CPI paip sebenar sedikit lebih daripada 1. Ambil satu atur cara andaian:</p>
      ${tbl(['', 'share', 'cost'], [["muatan diikuti penggunaan", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1 kitaran"], ["cabang salah ramal", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>.</p>
      <p>Mengikut hukum besi, masa bagi setiap arahan = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps, berbanding ${M.TC_SC} ps kitaran tunggal: <b>${M.SPEED_REAL}×</b> lebih laju. Bahaya menghabiskan sebahagian daripada ${M.SPEED_IDEAL}× yang ideal, tetapi pemaipan masih menang dengan jauh, itulah sebabnya setiap pemproses moden berpaip.</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "Ke mana kitaran pergi",
  },
  {
    kicker: '6.9', title: "Melangkaui paip ringkas", sub: "superskalar dan luar tertib",
    body: `
      <p class="lede">Paip menyiapkan paling banyak satu arahan setiap kitaran. Untuk lebih laju, pemproses memulakan beberapa arahan serentak.</p>
      <p>Pemproses <b>superskalar</b> mempunyai beberapa salinan laluan data. Yang lebar dua dalam rajah mengambil, menyahkod dan melaksanakan dua arahan setiap kitaran: ${M.WIDE_N} arahan bebas dalam ${M.WIDE_CYCLES} kitaran, dan dalam keadaan mantap ${M.WIDE_IPC} arahan setiap kitaran (IPC), CPI 1/${M.WIDE_IPC}. Teras mewah hari ini selebar empat hingga lapan atau lebih.</p>
      <p>Kelebaran hanya membantu jika ada arahan bebas. Pemproses <b>luar tertib</b> melihat ke hadapan melalui tetingkap arahan yang akan datang dan memulakan mana-mana yang inputnya sedia, dan bukan menunggu mengikut tertib atur cara. <b>Penamaan semula register</b> menghapuskan kebergantungan palsu yang datang daripada menggunakan semula nama register, dan penimbal susun semula mengesahkan hasil mengikut tertib atur cara, supaya atur cara tidak dapat membezakannya.</p>
      <p>Bersama ramalan cabang, ini membolehkan satu teras mengekalkan ratusan arahan sedang berjalan.</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "Dua arahan setiap kitaran",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "Paip lima peringkat: satu arahan masuk setiap kitaran.", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "Kitaran tunggal: setiap arahan menanggung kos yang paling perlahan.", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "Setiap peringkat mendapat satu tempoh jam; yang pantas menunggu.", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "Lima arahan dalam paip lima peringkat.", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "Tanpa pemajuan, sub menunggu dalam ID sehingga add menulis x5.", facts: () => [['stalls', M.HAZ_STALLS], ["x5 ditulis", "kitaran 5"]] },
  d_forward: { text: "Pemajuan: hasil pergi dari register paip terus ke ALU.", facts: () => [['stalls', 0], ["kepada sub", "dari EX"], ["kepada or", "dari MEM"]] },
  d_loaduse: { text: "Nilai muatan siap hanya selepas MEM: satu gelembung.", facts: () => [['stalls', 1]] },
  d_branch: { text: "Cabang yang diambil membuang arahan yang diambil di belakangnya.", facts: () => [["diputuskan dalam", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "Hasil cabang gelung dan kesilapan setiap peramal (merah).", facts: () => [['1-bit', `${M.ACC1 * 100}% betul`], ['2-bit', `${M.ACC2 * 100}% betul`]] },
  counter: { text: "Pembilang tepu 2 bit.", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "tidak diambil"], ['actual', x.y ? 'taken' : "tidak diambil"]]; } },
  cpibar: { text: "CPI: satu kitaran setiap arahan, ditambah penahanan dan pembuangan.", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "Masa bagi setiap arahan, mengikut hukum besi.", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "Superskalar lebar dua: dua arahan pada setiap peringkat.", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
