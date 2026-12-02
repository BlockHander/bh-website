// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)} bilion`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Akibat jangka panjang dasar penstabilan", sub: "apa yang dilakukan dasar sekarang, dan apa yang ditinggalkannya",
    body: `
      <p class="lede">Dasar fiskal dan monetari boleh mengeluarkan ekonomi daripada kemelesetan atau menyejukkan ledakan. Bab ini mengikuti setiap dasar melepasi jangka pendek, kepada kesannya terhadap inflasi, hutang negara dan pertumbuhan jangka panjang.</p>
      <p>Rajah ini memainkan satu dasar sebagai rantaian graf berkaitan: pasaran wang dan pelaburan di atas, permintaan dan penawaran agregat di bawah. Ekonomi hipotetik berada dalam kemelesetan: KDNK benar ialah ${d(R.y)}, di bawah keluaran guna tenaga penuhnya iaitu ${d(EC.yf)}. Bank pusat membeli bon, jadi bekalan wang meningkat (merah) dan kadar faedah jatuh (biru). Pinjaman yang lebih murah menaikkan pelaburan, dan permintaan agregat beralih ke kanan sehingga jurang tertutup.</p>
      <p>Setiap soalan peperiksaan dalam unit ini ialah rantaian seperti ini: satu punca, satu lengkung yang beralih, dan kesannya pada graf seterusnya. Lukis setiap graf, labelkan paksi dan lengkung, dan tunjukkan arah setiap perubahan.</p>
      <p>Kemudian jangka panjang. <b>Lengkung Phillips</b> hanya menukar inflasi dengan pengangguran sehingga jangkaan mengejar. Pertumbuhan wang, dalam jangka panjang, hanya menaikkan harga. Defisit menambah <b>hutang negara</b> dan boleh <b>melesapkan</b> pelaburan swasta yang membina modal, dan bersamanya pertumbuhan masa depan. Halaman terakhir bertanya apa yang membuat ekonomi berkembang, dan apa yang boleh dilakukan oleh dasar.</p>
    `,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "Satu dasar, tiga graf",
  },
  {
    kicker: '5.1', title: "Tindakan dasar dalam jangka pendek", sub: "daripada alat dasar kepada keluaran dan tahap harga",
    body: `
      <p class="lede">Dalam jangka pendek, dasar fiskal dan dasar monetari berfungsi dengan menganjakkan <b>permintaan agregat</b>.</p>
      <p><b>Dasar monetari ekspansif</b>, langkah demi langkah, dalam rajah:</p>
      <ol>
        <li>Bank pusat membeli bon kerajaan (<b>pembelian pasaran terbuka</b>). Rizab bank meningkat dan bekalan wang bertambah daripada ${d(CH.m0)} kepada ${d(CH.m1)}: <i>MS</i> beralih ke kanan.</li>
        <li>Dalam pasaran wang, kadar faedah nominal jatuh daripada ${pc(CH.i0)} kepada ${pc(M.I1)}.</li>
        <li>Pelaburan, yang peka terhadap kadar faedah, meningkat daripada ${d(CH.inv0)} kepada ${d(M.INV1)}.</li>
        <li>Dengan kecenderungan sut menggunakan sebanyak ${CH.mpc}, pengganda perbelanjaan ialah 1/(1 − ${CH.mpc}) = ${M.MULT}, jadi AD beralih ke kanan sebanyak ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}.</li>
        <li>KDNK benar meningkat daripada ${d(R.y)} kepada ${d(EC.yf)}, pengangguran berkurang, dan aras harga naik daripada ${R.p} kepada ${EC.p0}.</li>
      </ol>
      <p>Output meningkat kurang daripada anjakan AD (${n0(EC.yf - R.y)}, bukan ${n0(M.AD_SHIFT)}) kerana SRAS curam ke atas: sebahagian daripada perbelanjaan tambahan menjadi harga yang lebih tinggi.</p>
      <p>Alat lain memberikan rantaian yang sama: <b>kadar diskaun</b> yang lebih rendah, atau <b>kadar faedah ke atas rizab</b> yang lebih rendah. Federal Reserve telah membayar faedah ke atas rizab sejak 2008, dan sejak 2019 ia menjalankan rangka kerja <b>rizab mencukupi</b>: ia mengawal kadar jangka pendek terutamanya melalui kadar yang ditetapkannya sendiri, khususnya kadar faedah ke atas baki rizab, dan bukan dengan mengubah kuantiti rizab. <b>Keperluan rizab</b> ialah 0% sejak 26 Mac 2020. Dasar <b>kontraktif</b> (menjual bon, menaikkan kadar tersebut) menjalankan setiap anak panah ke arah sebaliknya.</p>
      <p><b>Dasar fiskal</b> menganjakkan AD secara langsung: perbelanjaan kerajaan (<i>G</i>) yang lebih banyak, cukai yang lebih rendah atau lebih banyak pindahan menaikkannya; sebaliknya menurunkannya.</p>
`,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "Wang, faedah, pelaburan, output",
  },
  {
    kicker: '5.1', title: "Menutup jurang", sub: "dasar yang mana, berapa banyak, dan berapa pantas",
    body: `
      <p class="lede">Dasar dipilih berdasarkan jurang: ekspansif untuk jurang kemelesetan, kontraktif untuk jurang inflasi.</p>
      <p>Di sebelah kiri, output ialah ${d(R.y)}, di bawah guna tenaga penuh pada ${d(EC.yf)}: <b>jurang kemelesetan</b> sebanyak ${d(EC.yf - R.y)}, dengan pengangguran melebihi kadar semula jadinya. Untuk menutupnya diperlukan anjakan AD sebanyak ${d(M.AD_SHIFT)}, lebih besar daripada jurang, kerana aras harga naik sepanjang proses itu. Dengan MPC ${CH.mpc}, itu bermakna ${d(DG)} lebih banyak perbelanjaan kerajaan (× ${M.MULT}), atau pemotongan cukai sebanyak ${d(DT)} (× ${TAXM}, pengganda cukai, yang lebih kecil kerana sebahagian daripada pemotongan cukai disimpan).</p>
      <p>Di sebelah kanan, output ialah ${d(B.y)}: <b>jurang inflasi</b>. Dasar kontraktif (<i>G</i> lebih rendah, cukai lebih tinggi, jualan pasaran terbuka) menggerakkan AD ke kiri, dan aras harga jatuh daripada ${B.p} kepada ${EC.p0}.</p>
      <p><b>Campuran dasar.</b> Kedua-duanya boleh digabungkan. Kedua-duanya ekspansif: AD pasti meningkat, tetapi kadar faedah tidak pasti (pengembangan fiskal menaikkan permintaan wang dan kadar faedah; pengembangan monetari menurunkannya). Fiskal ekspansif dengan monetari kontraktif: kadar faedah pasti meningkat, dan perubahan AD tidak pasti.</p>
      <p><b>Lengah masa.</b> Dasar bertindak lewat. Ia mengambil masa untuk melihat masalah dalam data (<b>lengah pengecaman</b>), untuk memutuskan dan meluluskan dasar (Kongres perlahan; Federal Open Market Committee bermesyuarat lapan kali setahun), dan untuk perbelanjaan bertindak balas. Rangsangan yang tiba selepas ekonomi pulih menolaknya ke dalam jurang inflasi. <b>Penstabil automatik</b> (cukai pendapatan, insurans pengangguran) bertindak tanpa lengah keputusan.</p>
`,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "Menggerakkan AD ke guna tenaga penuh",
  },
  {
    kicker: '5.2', title: "Lengkung Phillips", sub: "keseimbangan jangka pendek antara inflasi dan pengangguran",
    body: `
      <p class="lede"><b>Lengkung Phillips jangka pendek</b> (SRPC) menunjukkan hubungan negatif antara kadar inflasi dengan kadar pengangguran.</p>
      <p>Ia ialah model AD–AS yang dilihat dengan cara lain. Di sebelah kiri, AD berayun ke kanan dan ke kiri sepanjang SRAS yang tidak beralih. Di sebelah kanan, ekonomi yang sama diplot sebagai pengangguran melawan inflasi.</p>
      <ul>
        <li>AD bergerak ke kanan: KDNK benar meningkat kepada ${d(ph.y)}, firma mengambil pekerja, pengangguran jatuh kepada ${pc(ph.u, 1)}, dan harga naik lebih pantas: inflasi ${pc(ph.pi, 1)}. Satu pergerakan <b>ke atas dan ke kiri sepanjang</b> SRPC.</li>
        <li>AD bergerak ke kiri: output ${d(pl.y)}, pengangguran ${pc(pl.u, 1)}, inflasi ${pc(pl.pi, 1)}. Satu pergerakan <b>ke bawah dan ke kanan sepanjang</b>nya.</li>
      </ul>
      <p>Jadi <b>perubahan dalam AD ialah pergerakan sepanjang SRPC</b>. Dasar ekspansif membeli pengangguran yang lebih rendah dengan inflasi yang lebih tinggi, dalam jangka pendek.</p>
      <p><b>Lengkung Phillips jangka panjang</b> (LRPC) adalah menegak pada <b>kadar pengangguran semula jadi</b>, di sini ${pc(EC.un)}: pengangguran geseran campur struktur, iaitu kadar pada output guna tenaga penuh. Ia ialah LRAS bagi graf ini. Di tempat SRPC bersilang dengannya, inflasi sama dengan inflasi yang dijangka orang (${pc(EC.pe)} di sini).</p>
      <p>Dalam peperiksaan, labelkan paksi (kadar pengangguran, kadar inflasi), lengkung (SRPC, LRPC) dan kadar semula jadi pada paksi mengufuk.</p>
`,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "AD bergerak; ekonomi menyusur sepanjang SRPC",
  },
  {
    kicker: '5.2', title: "Jangkaan dan jangka panjang", sub: "mengapa pertukaran ganti ini tidak kekal",
    body: `
      <p class="lede">SRPC beralih apabila <b>inflasi jangkaan</b> berubah, atau apabila penawaran agregat mengalami kejutan. Dalam jangka panjang ekonomi kembali ke kadar semula jadi, pada inflasi apa pun yang telah dijangka orang.</p>
      <p>Rajah memaparkan empat langkah, sama pada kedua-dua graf:</p>
      ${tbl(['', "KDNK benar", "tahap harga", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>: dasar ekspansif menggerakkan AD ke kanan. Sepanjang SRPC<sub>1</sub> pengangguran jatuh kepada ${pc(P.B.u)} dan inflasi naik kepada ${pc(P.B.pi)}.</li>
        <li><b>B → C</b>: pekerja mula menjangka inflasi ${pc(M.EXP.pe1)} dan memperoleh upah nominal yang lebih tinggi. SRAS beralih ke kiri, kembali ke guna tenaga penuh pada aras harga yang lebih tinggi; SRPC beralih ke atas (kanan) kepada SRPC<sub>2</sub>. Pengangguran kembali pada ${pc(EC.un)}, inflasi kekal ${pc(P.C.pi)}.</li>
        <li><b>C → D</b>: dasar kontraktif menggerakkan AD kembali. Sepanjang SRPC<sub>2</sub> pengangguran naik kepada ${pc(P.D.u)} manakala inflasi jatuh kepada ${pc(P.D.pi)}: <b>nyahinflasi</b> memerlukan kos kemelesetan.</li>
        <li><b>D → A</b>: jangkaan jatuh, SRAS beralih ke kanan, SRPC beralih kembali ke bawah.</li>
      </ul>
      <p>Jadi LRPC adalah menegak: dalam jangka panjang, dasar yang menganjakkan AD hanya mengubah inflasi, bukan pengangguran.</p>
      <p><b>Kejutan penawaran negatif</b> (lonjakan harga minyak) menganjakkan SRAS ke kiri dan SRPC ke kanan: inflasi lebih tinggi dan pengangguran lebih tinggi serentak, iaitu <b>stagflasi</b>, seperti dalam kejutan minyak 1973–74 dan 1978–79. Perubahan pada kadar semula jadi itu sendiri (padanan kerja yang lebih baik, misalnya) menganjakkan LRPC.</p>
`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "Pertumbuhan wang dan inflasi", sub: "teori kuantiti wang",
    body: `
      <p class="lede">Dalam jangka panjang, inflasi disebabkan oleh bekalan wang yang tumbuh lebih pantas daripada output benar.</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> ialah bekalan wang; <i>V</i>, <b>halaju edaran wang</b>, ialah berapa kali setahun setiap dolar dibelanjakan untuk barangan akhir; <i>P</i> ialah aras harga; <i>Q</i> ialah output benar, jadi <i>P</i> × <i>Q</i> ialah KDNK nominal. Persamaan ini benar mengikut definisi: halaju diukur sebagai KDNK nominal ÷ <i>M</i>. Dalam ekonomi hipotesis, ${d(Q.m0)} wang dan KDNK nominal sebanyak ${d(Q.m0 * Q.v)} memberikan <i>V</i> = ${Q.v}.</p>
      <p><b>Teori kuantiti wang</b> menambah dua andaian: halaju adalah stabil, dan dalam jangka panjang output benar ditentukan oleh perkara benar (buruh, modal, teknologi) pada guna tenaga penuh, bukan oleh wang. Maka <i>P</i> mesti bergerak bersama <i>M</i>.</p>
      <p>Dalam rajah, bekalan wang berganda kepada ${d(2 * Q.m0)}. Papak biru (<i>M</i> × <i>V</i>) berganda luasnya, jadi papak merah (<i>P</i> × <i>Q</i>) mesti juga. Untuk seketika output meningkat melebihi keupayaan (${d(QS.q)}, aras harga ${QS.p.toFixed(2)}): wang tidak neutral dalam jangka pendek. Kemudian output kembali kepada ${d(Q.q0)} dan hanya aras harga yang berubah: daripada ${Q.p0.toFixed(2)} kepada ${(2 * Q.p0).toFixed(2)}.</p>
      <p>Itulah <b>kenetralan wang jangka panjang</b>: perubahan dalam bekalan wang mengubah pemboleh ubah nominal (harga, upah nominal, KDNK nominal) tetapi bukan pemboleh ubah benar (KDNK benar, pengangguran, kadar faedah benar).</p>
`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "Gandakan M, dan dalam jangka panjang P berganda",
  },
  {
    kicker: '5.3', title: "Pertumbuhan wang, dalam kadar", sub: "daripada teori kuantiti kepada kadar inflasi",
    body: `
      <p class="lede">Apabila ditulis dalam kadar pertumbuhan, persamaan kuantiti menyatakan inflasi yang akan dibawa oleh kadar pertumbuhan wang tertentu.</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>Bar di sebelah kanan: jika bekalan wang tumbuh ${pc(M.RATES.m)} setahun, halaju tetap (${pc(M.RATES.v)}) dan KDNK benar tumbuh ${pc(M.RATES.y)}, maka inflasi ialah kira-kira ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}. Pertumbuhan wang selaras dengan pertumbuhan benar mengekalkan harga agak stabil; pertumbuhan wang melebihinya ialah inflasi.</p>
      <p><b>Hiperinflasi</b>, inflasi beratus-ratus atau beribu-ribu peratus setahun, sentiasa berlaku bersama kerajaan mencetak wang untuk membiayai perbelanjaannya apabila ia tidak dapat mencukai atau meminjam secukupnya.</p>
      <p>Inflasi jangkaan turut masuk ke dalam kadar faedah: kadar faedah nominal ialah kira-kira kadar benar campur inflasi jangkaan. Dalam jangka panjang, pertumbuhan wang yang lebih pantas bermakna kadar faedah nominal yang lebih tinggi, bukan lebih rendah; kejatuhan kadar dalam jangka pendek (5.1) tidak berkekalan.</p>
      <p>Dua perkara perlu diberi perhatian. Halaju tidak tetap dalam praktik; ia berubah mengikut teknologi kewangan dan kadar faedah, jadi kaitan antara wang dengan harga longgar dari tahun ke tahun. Teori ini mengenai jangka panjang.</p>
`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "Pertumbuhan wang tolak pertumbuhan output",
  },
  {
    kicker: '5.4', title: "Defisit kerajaan dan hutang negara", sub: "satu aliran, dan stok yang diisinya",
    body: `
      <p class="lede"><b>Defisit belanjawan</b> ialah jumlah perbelanjaan kerajaan yang melebihi hasil cukainya dalam satu tahun. <b>Hutang negara</b> ialah jumlah keseluruhan yang terhutang: semua defisit lalu, ditolak sebarang lebihan.</p>
      ${tbl(['', "satu tahun", "dari semasa ke semasa"], [["defisit atau lebihan", "suatu <b>aliran</b>: setiap tahun", "menambah atau mengurangkan hutang"], ["hutang negara", "suatu <b>stok</b>: pada satu ketika", "pengumpulan pinjaman"]])}
      <p>Dalam rajah, sebuah kerajaan hipotetikal bermula dengan hutang sebanyak ${d(D.d0)}. Defisit setiap tahun ialah blok merah yang dituang ke dalam tangki; pada tahun ${SUR + 1} kerajaan mencatat <b>lebihan</b> sebanyak ${d(-D.def[SUR])} (biru), dan hutang berkurang. Selepas ${D.def.length} tahun, hutang ialah ${d(M.DEBT_END)}: ${d(D.d0)} campur jumlah defisit ditolak lebihan.</p>
      <p>Defisit dibiayai melalui pinjaman: Perbendaharaan menjual bon (sekuriti Perbendaharaan) kepada orang ramai, bank dan pembeli asing. Hutang ialah bon-bon yang belum ditebus itu, dan ia menanggung <b>faedah</b>, yang itu sendiri merupakan perbelanjaan kerajaan. Perhatikan: kerajaan persekutuan AS kali terakhir mencatat lebihan pada tahun 2001 dan mengalami defisit setiap tahun sejak itu.</p>
      <p>Defisit melebar semasa kemelesetan tanpa sebarang undang-undang baharu: hasil cukai jatuh dan pindahan meningkat (penstabil automatik). Defisit <b>struktur</b>, iaitu defisit yang kekal pada guna tenaga penuh, ialah jenis yang menyebabkan hutang meningkat lebih pantas daripada ekonomi. Yang penting bagi beban ialah hutang berbanding ekonomi yang perlu menanggungnya, iaitu nisbah hutang kepada KDNK, dan apa yang dibiayai oleh pinjaman itu.</p>
      `,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "Defisit mengisi hutang",
  },
  {
    kicker: '5.5', title: "Kesan penyisihan", sub: "pinjaman kerajaan dan kadar faedah benar",
    body: `
      <p class="lede"><b>Kesan penyingkiran</b> (crowding out): pinjaman kerajaan menaikkan kadar faedah benar, dan pelaburan swasta jatuh.</p>
      <p>Kerajaan membiayai defisitnya dalam <b>pasaran dana boleh pinjam</b>. Dalam rajah, kerajaan meminjam ${d(M.LF.bMax)}:</p>
      <ol>
        <li>Permintaan untuk dana boleh pinjam beralih ke kanan sebanyak ${d(M.LF.bMax)} (kiri atas).</li>
        <li>Kadar faedah benar naik daripada ${pc(LF0.r, 1)} kepada ${pc(LF1.r, 1)} (biru).</li>
        <li>Kuantiti dana yang dipinjamkan naik daripada ${d(LF0.q)} kepada ${d(LF1.q)}: kadar yang lebih tinggi menarik lebih banyak simpanan.</li>
        <li>Tetapi peminjam swasta, yang berdepan kadar lebih tinggi, mengurangkan pinjaman: pelaburan swasta jatuh daripada ${d(LF0.inv)} kepada ${d(LF1.inv)} (kanan atas). ${d(LF0.inv - LF1.inv)} pelaburan disingkirkan.</li>
      </ol>
      <p>Hasil yang sama sering dilukis dengan cara lain: defisit ialah simpanan awam negatif, maka simpanan negara jatuh dan <b>penawaran</b> dana boleh pinjam beralih ke kiri. Kedua-dua graf menunjukkan kadar faedah benar yang lebih tinggi dan pelaburan swasta yang lebih rendah; lukis yang diterangkan oleh soalan dan kekal konsisten.</p>
      <p>Kenaikan kadar faedah benar juga menarik masuk dana asing, yang menaikkan nilai mata wang dan mengurangkan eksport bersih (Bab 6).</p>
      <p>Kesan penyingkiran mengimbangi sebahagian daripada dasar fiskal pengembangan: anjakan AD lebih kecil daripada yang diberikan oleh pengganda sahaja. Ia kecil dalam kemelesetan yang teruk, apabila pinjaman swasta lemah dan simpanan terbiar; ia paling besar menghampiri guna tenaga penuh.</p>
      `,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "Pinjaman menaikkan kadar faedah benar",
  },
  {
    kicker: '5.5', title: "Kos jangka panjang kesan penyingkiran", sub: "modal lebih sedikit, pertumbuhan lebih perlahan",
    body: `
      <p class="lede">Pelaburan ialah yang membina stok modal. Kesan penyingkiran hari ini bermakna modal yang kurang, dan output yang kurang, pada masa depan.</p>
      <p>Ikuti rantaian itu hingga akhir: defisit → kadar faedah benar lebih tinggi → pelaburan swasta lebih rendah → stok modal fizikal lebih kecil → pertumbuhan output potensi lebih perlahan: LRAS beralih ke kanan lebih perlahan daripada sepatutnya.</p>
      <p>Graf bawah hanyalah ilustrasi. Tanpa defisit, output potensi tumbuh ${pc(G1, 1)} setahun dan mencapai ${d(Y20a)} selepas ${M.LF.years} tahun. Jika ${d(LF0.inv - LF1.inv)} pelaburan yang disingkirkan memperlahankan pertumbuhan kepada ${pc(G2, 1)}, ia mencapai ${d(Y20b)}: ${d(Y20a - Y20b)} lebih rendah, setiap tahun sejak itu. Perbezaan kecil dalam kadar pertumbuhan berganda (5.6).</p>
      <p>Tiga perkara boleh mengubah kesimpulan itu:</p>
      <ul>
        <li><b>Apa yang dibeli oleh pinjaman itu.</b> Perbelanjaan untuk modal awam (jalan raya, penyelidikan) atau modal insan (pendidikan) boleh menaikkan produktiviti cukup untuk mengatasi modal swasta yang hilang.</li>
        <li><b>Keadaan ekonomi.</b> Apabila sumber terbiar, kesan penyingkiran adalah kecil; pinjaman boleh menaikkan output tanpa menyingkirkan banyak pelaburan.</li>
        <li><b>Beban faedah.</b> Hutang yang lebih besar bermakna bayaran faedah yang lebih besar, yang dibiayai oleh pembayar cukai masa depan, dan yang meninggalkan ruang lebih kecil dalam belanjawan akan datang.</li>
      </ul>
      `,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "Pelaburan lebih rendah, lintasan lebih rendah",
  },
  {
    kicker: '5.6', title: "Pertumbuhan ekonomi", sub: "lebih banyak kapasiti: PPC dan LRAS bergerak keluar",
    body: `
      <p class="lede"><b>Pertumbuhan ekonomi</b> ialah kenaikan berterusan dalam KDNK benar per kapita, apabila keupayaan ekonomi untuk mengeluarkan meningkat.</p>
      <p>Sumbernya ialah sumber ekonomi dan betapa baik ia digunakan:</p>
      <ul>
        <li><b>Modal fizikal</b>: mesin, bangunan, jalan raya, alat yang digunakan pekerja.</li>
        <li><b>Modal insan</b>: pengetahuan dan kemahiran pekerja, hasil pendidikan dan latihan.</li>
        <li><b>Teknologi</b>: cara yang lebih baik menggabungkan input, hasil penyelidikan dan ciptaan.</li>
        <li>Juga sumber asli, dan saiz tenaga buruh.</li>
      </ul>
      <p><b>Produktiviti</b>, iaitu output per pekerja (atau per jam bekerja), adalah kuncinya: lebih banyak modal per pekerja, lebih banyak kemahiran dan teknologi yang lebih baik semuanya menaikkannya, dan itulah yang membolehkan KDNK benar per kapita tumbuh.</p>
      <p>Pertumbuhan ditunjukkan pada dua graf. <b>Lengkung kemungkinan pengeluaran</b> beralih ke luar. <b>LRAS beralih ke kanan</b>: dalam rajah, setiap satu daripada tiga sumber menambah ${pc(100 * M.GR.each)} kapasiti, dan output potensi meningkat daripada ${d(EC.yf)} kepada ${d(EC.yf * KMAX)}.</p>
      <p>Asingkan pertumbuhan daripada kitaran perniagaan. Pemulihan daripada kemelesetan menggerakkan ekonomi dari dalam PPC ke tepinya, dan kembali ke arah LRAS; pertumbuhan menggerakkan PPC dan LRAS itu sendiri.</p>
      <p>Pilihan yang dibuat sekarang mendorong pertumbuhan: ekonomi yang mengeluarkan lebih banyak barang modal hari ini (titik yang lebih tinggi pada PPC-nya) mengorbankan penggunaan sekarang dan mempunyai PPC yang lebih jauh ke luar kemudian.</p>
      `,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "PPC dan LRAS bergerak ke luar",
  },
  {
    kicker: '5.6', title: "Kadar pertumbuhan berkompaun", sub: "petua 70",
    body: `
      <p class="lede">Pertumbuhan berganda: pertumbuhan setiap tahun dikenakan pada asas yang lebih besar. Perbezaan kecil dalam kadar pertumbuhan menjadi perbezaan besar dalam taraf hidup.</p>
      <p><b>Kadar pertumbuhan</b> KDNK benar per kapita ialah perubahan peratusnya dari satu tahun ke tahun berikutnya. KDNK benar per kapita tumbuh pada kira-kira kadar pertumbuhan KDNK benar ditolak kadar pertumbuhan penduduk.</p>
      <p><b>Petua 70</b> menganggarkan berapa lama sesuatu kuantiti mengambil masa untuk berganda:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["pertumbuhan setahun", "petua 70", 'exactly', `selepas ${M.R70.years} tahun`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>Rajah melukis ketiga-tiganya selama ${M.R70.years} tahun, dengan sebiji bola pada setiap gandaan. Pada ${pc(M.R70.g[0])}, KDNK benar per kapita berganda sekali dalam seumur hidup; pada ${pc(M.R70.g[2], 1)}, ia berganda tiga kali dan lebih.</p>
      <p>Petua ini juga berfungsi untuk apa-apa sahaja yang tumbuh pada kadar tetap: harga pada kadar inflasi tetap (pada 7%, paras harga berganda dalam kira-kira ${M.rule70(7).toFixed(0)} tahun), atau simpanan pada kadar faedah tetap.</p>
      `,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "Berganda, dan berganda lagi",
  },
  {
    kicker: '5.7', title: "Dasar awam dan pertumbuhan ekonomi", sub: "dasar yang meningkatkan kapasiti",
    body: `
      <p class="lede">Dasar yang menaikkan produktiviti, atau insentif untuk bekerja, menyimpan dan melabur, mengalihkan LRAS ke kanan. Ia sering dipanggil dasar <b>sisi penawaran</b>.</p>
      <ul>
        <li><b>Pelaburan dalam modal insan</b>: pendidikan awam, latihan kerja, bantuan pelajar.</li>
        <li><b>Infrastruktur</b>: jalan raya, pelabuhan, jalur lebar, grid kuasa: modal awam yang menjadikan modal swasta lebih produktif.</li>
        <li><b>Penyelidikan dan pembangunan</b>: penyelidikan awam, serta subsidi atau kredit cukai untuk penyelidikan swasta.</li>
        <li><b>Insentif untuk menyimpan dan melabur</b>: cukai yang lebih rendah ke atas simpanan atau pelaburan, <b>kredit cukai pelaburan</b>; kadar cukai sut yang lebih rendah ke atas pendapatan, untuk menaikkan ganjaran bekerja (betapa besar kesan ini masih dibahaskan).</li>
        <li><b>Institusi</b>: hak harta yang terjamin, kontrak yang boleh dikuatkuasakan dan peraturan yang stabil, yang menjadikan pelaburan jangka panjang berbaloi.</li>
      </ul>
      <p>Dasar sebegini bertindak pada kedua-dua sisi model. Dalam rajah, perbelanjaan itu sendiri menaikkan AD dahulu (biru): output naik kepada ${d(M.POL1.y)} dan paras harga kepada ${M.POL1.p}, melebihi guna tenaga penuh. Apabila modal, kemahiran dan teknologi baharu mula digunakan, LRAS dan SRAS beralih ke kanan sebanyak ${d(M.POL.dyf)}, dan ekonomi menetap pada ${d(M.POL2.y)} dengan paras harga kembali kepada ${M.POL2.p}.</p>
      <p>Itulah perbezaannya dengan dasar sisi permintaan: menganjak AD sahaja menaikkan output dalam jangka pendek dan hanya harga dalam jangka panjang. Menganjak LRAS menaikkan output untuk selama-lamanya, dan boleh melakukannya tanpa inflasi.</p>
      <p>Dasar mempunyai kos: cukai untuk membayarnya sekarang, atau pinjaman yang mungkin menyingkirkan pelaburan swasta (5.5). Sama ada sesuatu dasar menaikkan pertumbuhan secara keseluruhan bergantung pada betapa produktifnya perkara yang dibiayainya.</p>
      `,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "Permintaan dahulu, kemudian kapasiti",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [["KDNK benar", d(q.y)], ["tahap harga", q.p.toFixed(1)], ["jurang output", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["inflasi dijangka", pc(p.pe, 1)]];
const asText = "SRAS mencerun ke atas: dengan upah nominal tetap untuk seketika, harga yang lebih tinggi menjadikan lebih banyak output menguntungkan. LRAS menegak pada output guna tenaga penuh: dalam jangka panjang, output ditentukan oleh sumber dan teknologi.";
export const PLATES = {
  ms: { text: "Bekalan wang, ditetapkan oleh bank pusat. Pembelian bon dalam pasaran terbuka menambah rizab bank, dan bekalan wang meningkat: MS beralih ke kanan.", facts: s => { const c = ch(s); return [["penawaran wang", d(c.m)], ["kadar faedah", pc(c.i, 2)]]; } },
  md: { text: "Permintaan wang: kuantiti wang yang orang mahu pegang. Kadar faedah nominal yang lebih tinggi menjadikan memegang wang lebih mahal, maka kurang wang dipegang.", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "Permintaan pelaburan: firma melabur dalam projek yang memberi pulangan lebih tinggi daripada kadar faedah. Kadar yang lebih rendah menjadikan lebih banyak projek berbaloi.", facts: s => { const c = ch(s); return [["kadar yang dihadapi", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "Kadar faedah yang ditetapkan dalam pasaran wang ialah kadar yang dihadapi firma apabila meminjam untuk melabur: ia menyalurkan dasar monetari kepada perbelanjaan.", facts: s => [["kadar faedah", pc(ch(s).i, 2)]] },
  ad: { text: "Permintaan agregat. Lebih banyak pelaburan, didarabkan melalui penggunaan, mengalihkan AD ke kanan sebanyak perubahan perbelanjaan didarab pengganda.", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["peralihan penuh", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["output guna tenaga penuh", d(EC.yf)]] },
  gapL: { text: "Jurang kemelesetan: output di bawah guna tenaga penuh. Dasar fiskal atau monetari mengembang mengalihkan AD ke kanan.", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["output guna tenaga penuh", d(EC.yf)]] },
  gapR: { text: "Jurang inflasi: output di atas guna tenaga penuh, harga meningkat. Dasar mengecut mengalihkan AD ke kiri.", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["output guna tenaga penuh", d(EC.yf)]] },
  philAD: { text: "AD beralih ke kanan dan ke kiri: apa yang dilakukan oleh dasar mengembang dan dasar mengecut dalam jangka pendek.", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["output guna tenaga penuh", d(EC.yf)]] },
  philSRPC: { text: "Lengkung Phillips jangka pendek, bagi kadar inflasi jangkaan tertentu. Perubahan dalam AD menggerakkan ekonomi di sepanjangnya.", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "Lengkung Phillips jangka panjang: menegak pada kadar pengangguran semula jadi, iaitu apabila ekonomi berada pada output guna tenaga penuh.", facts: () => [["kadar semula jadi", pc(EC.un)]] },
  expectAD: { text: "AD: ke kanan dari A ke B, kembali dari C ke D.", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "SRAS beralih ke kiri apabila pekerja dan firma menjangka harga yang lebih tinggi (B → C), dan kembali ke kanan apabila jangkaan menurun (D → A). Garis kelabu ialah kedudukan asalnya.", facts: s => [['point', ex(s).at], ["tahap harga", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "SRPC beralih ke atas apabila inflasi jangkaan meningkat dan ke bawah apabila ia menurun. Ia bersilang dengan LRPC pada kadar inflasi jangkaan.", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "Menegak pada kadar semula jadi: dalam jangka panjang, pengangguran kembali ke sini walau apa pun kadar inflasi.", facts: () => [["kadar semula jadi", pc(EC.un)]] },
  mv: { text: "Wang didarab halaju: jumlah yang dibelanjakan untuk barangan akhir dalam setahun. Lebar M, tinggi V.", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "Paras harga didarab output benar: KDNK nominal. Lebar Q, tinggi P. Luasnya sentiasa sama dengan M × V.", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "Persamaan kuantiti dalam kadar pertumbuhan: %ΔM + %ΔV ≈ %ΔP + %ΔY.", facts: () => [["pertumbuhan wang", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["pertumbuhan benar", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "Baki belanjawan setiap tahun: defisit (perbelanjaan melebihi hasil) atau, dalam satu tahun, lebihan. Satu aliran, diukur setahun.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["defisit, semua tahun", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "Hutang negara: stok bon kerajaan yang belum dibayar, jumlah defisit lepas ditolak lebihan.", facts: s => [["hutang sekarang", d(db(s).debt)], ["pada permulaan", d(D.d0)], ["selepas 8 tahun", d(M.DEBT_END)]] },
  year: { text: "Pinjaman tahun ini, ditambah kepada hutang. Lebihan membayar balik sebahagiannya.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "semua tahun termasuk"]]; } },
  lf: { text: "Permintaan untuk dana boleh pinjam: peminjam swasta, ditambah kerajaan apabila ia mengalami defisit. Pinjaman kerajaan mengalihkan permintaan ke kanan.", facts: s => { const c = cr(s); return [["pinjaman kerajaan", d(c.b)], ["kadar faedah benar", pc(c.r, 2)], ["dana yang dipinjamkan", d(c.q)]]; } },
  lfS: { text: "Penawaran dana boleh pinjam: simpanan. Lebih banyak disimpan dan dipinjamkan pada kadar faedah benar yang lebih tinggi.", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "Permintaan pelaburan swasta. Pada kadar benar yang lebih tinggi, firma meminjam kurang: pelaburan tersisih.", facts: s => { const c = cr(s); return [["pelaburan swasta", d(c.inv)], ["tersisih", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "Kadar faedah benar, sama untuk setiap peminjam dalam pasaran.", facts: s => [["kadar benar", pc(cr(s).r, 2)]] },
  paths: { text: "Output potensi selama 20 tahun, sebagai gambaran: kelabu tanpa defisit, merah dengan pelaburan yang tersisih olehnya.", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`selepas ${M.LF.years} tahun`, d(M.pathY(c.b, M.LF.years))], ["tanpa defisit", d(Y20a)]]; } },
  ppc: { text: "Lengkung kemungkinan pengeluaran: jumlah terbanyak barangan modal dan barangan pengguna yang dapat dihasilkan ekonomi. Pertumbuhan menolaknya ke luar.", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "Tiga sumber pertumbuhan, ditambah satu demi satu: modal fizikal, modal insan, teknologi.", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "Penawaran agregat jangka panjang, menegak pada output potensi. Pertumbuhan mengalihkannya ke kanan.", facts: s => [["output berpotensi", d(EC.yf * gr(s).k)]] },
  slow: { text: `Pertumbuhan ${M.R70.g[0]}% setahun: berganda dalam kira-kira ${M.rule70(M.R70.g[0]).toFixed(0)} tahun.`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `Pertumbuhan ${M.R70.g[1]}% setahun: berganda dalam kira-kira ${M.rule70(M.R70.g[1]).toFixed(0)} tahun.`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `Pertumbuhan ${M.R70.g[2]}% setahun: berganda dalam kira-kira ${M.rule70(M.R70.g[2]).toFixed(0)} tahun.`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "Tahun-tahun setakat ini: setiap lengkung ialah KDNK benar per kapita, sebagai gandaan daripada nilai awalnya.", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "AD, dinaikkan dahulu oleh perbelanjaan untuk jalan raya, sekolah dan penyelidikan.", facts: s => eqFacts(po(s)) },
  polAS: { text: "LRAS dan SRAS, beralih ke kanan apabila modal, kemahiran dan teknologi baharu meningkatkan kapasiti. Garis kelabu ialah kedudukan asalnya.", facts: s => { const p = po(s); return [["output berpotensi", d(p.yf)], ["KDNK benar", d(p.y)], ["tahap harga", p.p.toFixed(1)]]; } },
};
