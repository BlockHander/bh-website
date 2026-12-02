// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 8", title: "Pembuatan dan pengeluaran", sub: "bagaimana reka bentuk menjadi produk",
    body: `
      <p class="lede">Setiap produk dibuat melalui gabungan tiga perkara: membuang bahan, menambahnya, atau membentuknya, dan kemudian menyambung bahagian-bahagiannya.</p>
      <p>Bab ini melihat <b>teknik pembuatan</b> itu: <b>pembuangan</b> (melarik, mengisar, menggerudi), <b>penambahan</b> (pencetakan 3D), <b>pembentukan</b> (penuangan, pengacuan suntikan, pembentukan vakum, penyemperitan) dan <b>penyambungan</b>, serta cara mesin <b>CNC</b> dan <b>CAD/CAM</b> menghubungkan model komputer dengan mesin.</p>
      <p>Kemudian ia beralih kepada <b>sistem pengeluaran</b>: pengeluaran satu-satu, kelompok, besar-besaran dan berterusan; cara kos seunit jatuh dengan isi padu, dengan <b>pulang modal</b> yang dikira; pengeluaran <b>lean</b>, <b>just-in-time</b> dan <b>automasi</b>. Ia berakhir dengan <b>reka bentuk untuk pembuatan</b>: mereka bentuk produk supaya mudah dan murah dibuat dan dipasang.</p>`,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "Sebatang bar dilarik pada mesin larik",
  },
  {
    kicker: "A4.1 · IB Teknologi Reka Bentuk HL", title: "Pembuangan", sub: "memotong bahan",
    body: `
      <p class="lede">Proses <b>pembuangan</b> (penolakan) membuat bentuk dengan membuang bahan: menggergaji, menggerudi, <b>melarik</b> pada mesin larik, <b>mengisar</b>, menghala, memotong dengan laser.</p>
      ${tbl(['process', "cara ia memotong", 'makes'], [["<b>melarik</b>", "bahan kerja berputar; sebuah alat bergerak di sepanjangnya", "bahagian bulat: syaf, pin, tombol"], ["<b>mengisar</b>", "pemotong berbilang gigi yang berputar bergerak di atas bahan kerja yang tetap", "permukaan rata, alur, poket"], ["<b>menggerudi</b>", "mata gerudi yang berputar menusuk masuk", 'holes'], ["<b>pemotongan laser</b>", "pancaran terfokus melebur atau membakar satu garisan", "profil rata daripada kepingan"]])}
      <p>Bar aluminium ${Tn.D0} mm yang dilarik kepada ${Tn.D1} mm sepanjang ${Tn.L} mm kehilangan</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>${r0(Tn.frac * 100)}% daripada panjang bar itu, sebagai <b>tatal</b>. Pada ${Tn.n} rpm permukaannya melalui alat pada π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/min, iaitu kelajuan memotong.</p>
      <p>Pembuangan adalah tepat, memberi kemasan halus dan berfungsi pada hampir semua bahan pepejal, daripada stok yang mudah dibeli. Tetapi ia perlahan untuk bentuk yang rumit dan membazirkan bahan (tatal logam sekurang-kurangnya boleh dikitar semula).</p>`,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "Melarik sebatang bar sehingga mengecil",
  },
  {
    kicker: "A4.1 · IB Teknologi Reka Bentuk HL", title: "Penambahan", sub: "membina lapisan demi lapisan",
    body: `
      <p class="lede"><b>Pembuatan tambahan</b> (pencetakan 3D) membina bahagian satu lapisan nipis pada satu masa daripada model CAD, meletakkan bahan hanya di tempat yang diperlukan bahagian itu.</p>
      ${tbl(['process', "cara ia berfungsi", 'materials'], [["<b>FDM</b>", "muncung yang dipanaskan mengekstrud benang plastik", "PLA, ABS, PETG"], ["<b>SLA</b>", "laser atau cahaya mengeraskan resin cecair", "resin fotopolimer"], ["<b>SLS</b>", "laser mencantumkan serbuk yang terhampar", "nilon, serbuk logam"]])}
      <p>Masa mencetak ditentukan terutamanya oleh bilangan lapisan. Bahagian setinggi ${P.h} mm dengan lapisan ${P.layer} mm memerlukan ${P.h} ÷ ${P.layer} = ${P.layers} lapisan; pada kira-kira ${P.perLayer} s setiap lapisan</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>Mengurangkan separuh ketinggian lapisan menggandakan masa tetapi melicinkan anak tangga pada permukaan melengkung.</p>
      <p>Penambahan tidak memerlukan perkakas, jadi setiap bahagian boleh berbeza: sesuai untuk prototaip, satu-satu dan bentuk dalaman rumit yang tidak boleh dipotong atau diacu. Ia perlahan bagi setiap bahagian, lapisannya menjadikan bahagian lebih lemah merentasinya, dan kemasannya lebih kasar daripada pemesinan atau pengacuan.</p>`,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "Satu bahagian dicetak lapisan demi lapisan",
  },
  {
    kicker: "A4.1 · IB Teknologi Reka Bentuk HL", title: "Penuangan dan pengacuanan", sub: "bahan cecair yang dibentuk dan mengeras",
    body: `
      <p class="lede">Proses <b>pembentukan</b> membentuk bahan tanpa membuang apa-apa: ia melebur bahan dan membiarkannya mengeras dalam acuan, atau melembutkannya dan menekan, meniup atau menariknya menjadi bentuk.</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>Rajah menjalankan satu kitar <b>pengacuan suntikan</b>: acuan diapit tertutup, skru menolak plastik lebur masuk, bahagian menyejuk dan mengeras, acuan terbuka dan pin menolak keluar bahagian itu. Kitar ${I.cycle} s dengan acuan ${I.cavities} rongga menghasilkan</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>Acuan keluli itu tepat dan mahal (ribuan hingga ratusan ribu dolar), jadi pengacuan suntikan hanya berbaloi pada isi padu tinggi; selepas itu, bahagian murah, tepat, siap terus daripada acuan, dan tidak memerlukan pemasangan ciri seperti klip dan bos.</p>`,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "Satu kitar pengacuanan suntikan",
  },
  {
    kicker: "A4.1 · IB Teknologi Reka Bentuk HL", title: "Pembentukan vakum dan penyemperitan", sub: "kepingan dan profil",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>Pembentukan vakum</b>: kepingan termoplastik (HIPS, PETG, akrilik) diapit, dipanaskan sehingga lembut, dan <b>pembentuk</b> naik ke dalamnya; udara disedut keluar di bawahnya, menarik kepingan itu ketat di atasnya. Pembentuk memerlukan <b>sudut serong</b> (sisi yang meruncing) dan penjuru membulat supaya bahagian dapat diangkat, dan bentuk yang dalam menipiskan kepingan. Perkakasnya murah (kayu atau MDF pun boleh), jadi ia sesuai untuk kelompok kecil dulang, pembungkusan dan penutup.</p>
      <p><b>Penyemperitan</b> menekan bahan melalui <b>die</b> berbentuk, seperti ubat gigi daripada tiub, menghasilkan bahagian panjang dengan keratan rentas yang sama sepanjangnya. Paip plastik, bingkai tingkap, keratan aluminium dan gasket getah disemperit, kemudian dipotong mengikut panjang. Ia berterusan: pada ${M.EXT.speed} m seminit sebuah barisan menghasilkan ${M.EXT.perHour} m sejam.</p>
      <p><b>Melenturkan</b> dan <b>menekan</b> juga membentuk kepingan tanpa haba (logam) atau dengannya (melenturkan akrilik mengikut garisan).</p>`,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "Pembentukan vakum dan penyemperitan",
  },
  {
    kicker: "A4.1 · IB Teknologi Reka Bentuk HL", title: "Penyambungan", sub: "kekal dan sementara",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p>Sambungan <b>kekal</b> tidak boleh dibuka tanpa kerosakan; yang <b>sementara</b> boleh, untuk penyelenggaraan, naik taraf atau kitar semula pada akhir hayat produk, itulah sebabnya pereka bentuk semakin memilih skru dan klip berbanding gam.</p>
      <p>Sambungan pelekat direka supaya gam berfungsi dalam <b>ricih</b> pada kawasan yang besar. Sambungan lap dengan pertindihan ${G.w} × ${G.l} mm dan epoksi yang kukuh kira-kira ${G.tau} MPa dalam ricih menahan</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>Menggandakan pertindihan menggandakannya. Gam lemah dalam <b>kupasan</b>, jadi sambungan dibentuk untuk mengelakkannya.</p>`,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "Satu rivet, satu bolt dan satu sambungan bergam",
  },
  {
    kicker: "A4.1 · IB Teknologi Reka Bentuk HL", title: "CNC dan CAD/CAM", sub: "daripada model kepada mesin",
    body: `
      <p class="lede"><b>CAD</b> (reka bentuk dibantu komputer) memodelkan bahagian. Perisian <b>CAM</b> (pembuatan dibantu komputer) menukar model kepada <b>laluan alat</b> dan menulisnya sebagai <b>kod G</b>, gerakan bernombor yang diikuti mesin <b>CNC</b> (kawalan berangka komputer): penghala, pengisar, mesin larik, pemotong laser dan pencetak 3D.</p>
      <p>Baris seperti <code>G01 X200 Y0 Z−2 F${C.feed}</code> bermaksud: bergerak dalam garis lurus ke X = 200, Y = 0 mm, pada kedalaman 2 mm, pada suapan ${C.feed} mm seminit.</p>
      <p>Rajah menghala segi empat tepat ${C.w} × ${C.h} mm sedalam ${C.depth} mm dalam laluan ${C.step} mm. Setiap laluan menjalani perimeter ${C.per} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC adalah tepat dan <b>boleh diulang</b>: bahagian keseratus sepadan dengan yang pertama. Atur cara boleh disunting dan digunakan semula, seorang operator boleh menjalankan beberapa mesin, dan bentuk rumit tidak memerlukan kemahiran tambahan. Mesinnya mahal, dan penyediaan serta pengaturcaraan memerlukan masa, jadi larian yang sangat pendek bagi bahagian ringkas mungkin masih dibuat dengan tangan.</p>`,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "Satu router CNC memotong dalam beberapa laluan",
  },
  {
    kicker: "B4.1 · IB Teknologi Reka Bentuk HL", title: "Skala pengeluaran", sub: "sekali-sekala, kelompok, jisim, berterusan",
    body: `
      ${tbl(['scale', "apa itu", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Apabila skala meningkat, kos setiap item jatuh, kerana kos tetap perkakas, mesin dan penyediaan dikongsi oleh lebih banyak item; tetapi sistem menjadi kurang fleksibel.</p>
      <ul>
      <li><b>Satu-satu</b>: tenaga kerja mahir, perkakas serba guna, kos tinggi bagi setiap item, tepat seperti yang dikehendaki pelanggan.</li>
      <li><b>Kelompok</b>: jig, templat dan acuan menjadikan setiap kelompok lebih pantas; barisan ditetapkan semula antara kelompok, yang menyebabkan masa henti.</li>
      <li><b>Besar-besaran</b>: mesin khusus, barisan pengeluaran dan kerja separa mahir atau automatik; pelaburan besar, kos yang sangat rendah bagi setiap item.</li>
      <li><b>Berterusan</b>: loji beroperasi tanpa henti, kerana menghentikan dan memulakan semula relau atau mesin kertas sangat mahal.</li>
      </ul>`,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "Empat skala pengeluaran",
  },
  {
    kicker: "B4.1 · IB Teknologi Reka Bentuk HL", title: "Kos dan isi padu", sub: "graf pulang modal",
    body: `
      <p class="lede">Setiap proses mempunyai <b>kos tetap</b> (perkakas, penyediaan) yang dibayar sekali, dan <b>kos berubah</b> (bahan, masa mesin, tenaga kerja) yang dibayar bagi setiap bahagian. Kos bagi setiap bahagian ialah</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>Ambil sebuah perumah plastik (angka hipotetik). <b>Pencetakan 3D</b>: kira-kira $${Co.fdm[0]} untuk menyediakan, $${Co.fdm[1]} sebahagian. <b>Pengacuan suntikan</b>: acuan $${k(Co.inj[0])}, kemudian $${f(Co.inj[1], 2)} sebahagian. Pada 100 bahagian, kosnya $${f(M.perUnit(Co.fdm, 100), 2)} dan $${f(M.perUnit(Co.inj, 100), 2)} setiap satu; pada 5,000, $${f(M.perUnit(Co.fdm, 5000), 2)} dan $${f(M.perUnit(Co.inj, 5000), 2)}. Kedua-duanya mencapai pulang modal apabila jumlahnya sama:</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>pada kira-kira $${f(Co.c, 2)} sebahagian. Di bawah kira-kira ${k(Co.n)} bahagian, pencetakan lebih murah; di atasnya, pengacuan menang, dan terus menjadi lebih murah apabila kos acuannya dibahagikan dengan lebih banyak bahagian. Inilah sebabnya prototaip dan kelompok kecil dicetak atau dimesin, dan bahagian yang dikeluarkan secara besar-besaran diacu.</p>`,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "Kos bagi setiap bahagian melawan isi padu",
  },
  {
    kicker: "B4.1 · IB Teknologi Reka Bentuk HL", title: "Lean, JIT dan automasi", sub: "menjadikan pengeluaran cekap",
    body: `
      <p class="lede"><b>Pengeluaran lean</b>, daripada Sistem Pengeluaran Toyota, membuang segala yang menambah kos tanpa menambah nilai. Ia menamakan tujuh pembaziran: ${M.WASTES.join(', ')}.</p>
      <p><b>Just-in-time</b> (JIT) menghantar bahagian apabila diperlukan, bukan ke gudang: sedikit wang terikat dalam stok dan kerosakan dilihat serta-merta, tetapi penghantaran yang lewat menghentikan barisan. Kad <b>kanban</b> memberi isyarat apabila lebih banyak bahagian diperlukan. <b>Masa takt</b> menetapkan rentak barisan mengikut permintaan:</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>Automasi</b> menggunakan mesin dan <b>robot</b> untuk kerja yang berulang, tepat, berat atau berbahaya: mengimpal badan kereta, mengecat, menyusun atas palet. Robot bekerja sepanjang masa dengan kualiti yang konsisten, tetapi mahal untuk dibeli dan diprogramkan dan menggantikan sesetengah pekerjaan; <b>kobot</b> bekerja dengan selamat di sebelah manusia. Dalam rajah, robot memungut setiap bahagian daripada penghantar yang membawa satu tepat apabila diperlukan, dan meletakkannya di atas palet.</p>`,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "Satu robot mengambil dan meletak",
  },
  {
    kicker: "C4.1 · IB Teknologi Reka Bentuk HL", title: "Reka bentuk untuk pembuatan", sub: "bahagian lebih sedikit, pemasangan lebih mudah",
    body: `
      <p class="lede"><b>Reka bentuk untuk pembuatan</b> (DfM) membentuk produk supaya mudah dan murah dibuat; <b>reka bentuk untuk pemasangan</b> (DfA) supaya cepat dipasang. Kebanyakan kos produk ditetapkan oleh keputusan yang dibuat pada peringkat reka bentuk.</p>
      <ul>
      <li><b>Kurangkan bilangan bahagian</b>: gabungkan bahagian; acu klip dan bukannya menambah skru.</li>
      <li><b>Reka untuk proses</b>: sudut serong dan ketebalan dinding yang sekata untuk pengacuan; saiz lubang piawai untuk menggerudi; bentuk yang dapat dibuat oleh proses yang dipilih.</li>
      <li><b>Reka untuk bahan</b>: saiz stok piawai; lebih sedikit bahan yang berbeza, yang juga memudahkan kitar semula.</li>
      <li><b>Reka untuk pemasangan</b>: bahagian yang simetri atau berpasak jelas yang hanya muat dengan satu cara, ciri penempatan sendiri, pemasangan dari satu arah (dari atas ke bawah).</li>
      </ul>
      <p>Kotak dalam rajah (masa ialah anggaran lazim) mempunyai ${D.nBefore} bahagian yang mengambil ${D.tBefore} s untuk dipasang. Selepas direka semula dengan cangkuk tekan yang diacu, ia mempunyai ${D.nAfter}, mengambil ${D.tAfter} s. Bagi ${k(D.units)} unit setahun itu menjimatkan</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>Padanan tekan menelan kos acuan yang lebih rumit, dibayar sekali. Reka bentuk untuk penyahpasangan menanyakan soalan yang bertentangan juga: bolehkah ia dibuka untuk pembaikan dan kitar semula?</p>`,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "Lapan bahagian direka semula menjadi dua",
  },
];

export const PLATES = {
  lathe: { text: "Mesin larik: cok mencengkam dan memutar bahan kerja.", facts: () => [['speed', `${Tn.n} rpm`], ["kelajuan pemotongan", `${r0(Tn.v)} m/min`]] },
  bar: { text: `Bar aluminium ${Tn.D0} mm.`, facts: s => [['turned', `${r0(100 * M.cutAt(M.U(s, 'wasting')))}% daripada ${Tn.L} mm`]] },
  tool: { text: "Alat pemotong, disuap di sepanjang bar yang berputar.", facts: () => [["kedalaman pemotongan", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "Tatal: bahan yang dipotong, sebagai serpihan. Sisa pembuangan.", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "Sebuah pencetak 3D FDM.", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "Kepala cetak menjejak setiap lapisan.", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "Bahagian itu, dibina lapisan demi lapisan.", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["masa cetakan", `${f(P.time, 1)} h`]] },
  barrel: { text: "Tong dan skru yang dipanaskan: melebur dan menyuntik.", facts: () => [] },
  mold: { text: "Acuan keluli: dua separuh.", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "Acuan: plastik lebur yang mengeras dalam rongga.", facts: () => [['cycle', `${I.cycle} s`], ["bahagian sejam", k(I.perHour)]] },
  ejector: { text: "Pin penolak menolak bahagian itu keluar.", facts: () => [] },
  former: { text: "Pembentuk, dengan sisi yang bercerun.", facts: () => [] },
  sheet: { text: "Kepingan termoplastik: dipanaskan, kemudian ditarik ke atas pembentuk oleh vakum.", facts: () => [] },
  heater: { text: "Pemanas.", facts: () => [] },
  extrusion: { text: "Saluran-U yang disemperit: satu profil sepanjangnya.", facts: () => [['speed', `${M.EXT.speed} m/min`], ["sejam", `${M.EXT.perHour} m`]] },
  rivet: { text: "Satu rivet: sambungan kekal.", facts: () => [] },
  bolt: { text: "Satu nat dan bolt: sambungan sementara.", facts: () => [] },
  glue: { text: "Satu sambungan tindih bergam, dalam ricih.", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "Bahan mentah, diapit pada meja.", facts: () => [] },
  groove: { text: "Potongan, diperdalam laluan demi laluan.", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "Gelendong dan pemotong, digerakkan oleh kod G.", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `Pengeluaran ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "Pencetakan 3D: kos tetap rendah, kos tinggi bagi setiap bahagian.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "Pengacuan suntikan: kos tetap tinggi, kos rendah bagi setiap bahagian.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "Pulang modal: kedua-duanya sama kosnya bagi setiap bahagian.", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "Isi padu yang sedang dipertimbangkan.", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "Lengan robot industri.", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "Penghantar yang menghantar bahagian tepat pada masanya.", facts: () => [] },
  pallet: { text: "Palet yang dimuatkan oleh robot.", facts: () => [] },
  before: { text: "Penutup asal.", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "Direka semula untuk pemasangan: cangkuk tekan diacu pada tapak.", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["jimat setahun", `${k(D.hours)} h`]] },
};
