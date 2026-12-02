// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>femur (cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>ketinggian (cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>jumlah</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>jumlah</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>semua</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Meneroka data dua pemboleh ubah", sub: "plot serakan dan garis kuasa dua terkecil",
    body: `
      <p class="lede">Dua perkara diukur pada setiap individu: adakah satu memberitahu anda tentang yang lain, dan sejauh mana?</p>
      <p>Ahli sains forensik menganggar ketinggian seseorang daripada satu tulang. Rajah memplot panjang femur (tulang paha) melawan ketinggian bagi ${F.n} orang dewasa. Orang yang lebih tinggi mempunyai femur yang lebih panjang, dan titik-titiknya terletak hampir pada satu garis lurus.</p>
      <p>Garis yang mana? Garis cuba yang dilukis melalui titik-titik itu tersasar daripada setiap titik sebanyak satu <b>baki</b>, berwarna merah. Kuasa duakan setiap baki (petak merah) dan jumlahkan luasnya. Apabila garis cuba berputar, jumlah luas berubah; <b>garis kuasa dua terkecil</b> ialah garis yang menjadikannya paling kecil: di sini <i>ŷ</i> = ${A1} + ${B2}<i>x</i>, dengan jumlah luas ${M.SSE.toFixed(0)} cm².</p>
      <p>Bab ini bermula dengan pemboleh ubah kategori (jadual dua hala, graf bar, peratusan bersyarat), kemudian memerihalkan plot serakan, mengukur perkaitan linear dengan <b>korelasi</b> <i>r</i>, menyuaikan dan menyemak garis kuasa dua terkecil, dan bertanya apakah kesan satu titik luar biasa, atau satu lengkung, terhadapnya.</p>
    `,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "Garis kuasa dua terkecil",
  },
  {
    kicker: '2.1', title: "Adakah pemboleh ubah berkaitan?", sub: "corak, atau kebetulan?",
    body: `
      <p class="lede">Dua pemboleh ubah <b>berkait</b> apabila mengetahui nilai satu memberitahu anda sesuatu tentang nilai yang lain.</p>
      <p>Statistik bermula dengan soalan tentang variasi. Adakah orang dewasa yang femurnya lebih panjang cenderung lebih tinggi? Adakah cara seorang pelajar pergi ke sekolah bergantung pada tempat tinggalnya? Setiap soalan memasangkan dua pemboleh ubah yang diukur pada individu yang sama.</p>
      <p>Data sentiasa berubah-ubah, jadi sesetengah corak boleh muncul secara kebetulan sahaja. Rajah ini menguji perkara itu. Di sebelah kiri ialah pasangan sebenar, <i>r</i> = ${R2}. Di sebelah kanan, ${F.n} ketinggian yang sama dikocok secara rawak di antara ${F.n} femur yang sama, berulang kali. Pengocokan memutuskan sebarang kaitan sebenar, jadi apa-apa corak yang tinggal ialah kebetulan.</p>
      <p>Di bawah ialah korelasi bagi setiap satu daripada ${M.SHUF.k} kocokan. Ia bertaburan di sekitar 0, dan yang paling jauh ialah ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}. ${R2} yang sebenar melebihi kesemuanya: kebetulan sahaja bukan penjelasan yang boleh dipercayai bagi corak sekuat ini.</p>
      <p>Itulah penaakulan seluruh kursus ini secara ringkas: tanya apa yang akan dihasilkan oleh kebetulan sahaja, dan lihat sama ada data kelihatan seperti itu. Unit-unit kemudian menjadikannya tepat.</p>
    `,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "Pasangan sebenar, dan yang diadun",
  },
  {
    kicker: '2.2', title: "Dua pemboleh ubah kategori", sub: "jadual dua hala dan graf bar",
    body: `
      <p class="lede"><b>Jadual dua hala</b> mengira individu dalam setiap gabungan dua pemboleh ubah kategori.</p>
      <p>${M.TOT} pelajar ditanya di mana mereka tinggal dan bagaimana mereka biasanya pergi ke sekolah:</p>
      ${twoWay}
      <p>Jumlah di tepi ialah kiraan <b>marginal</b>: setiap pemboleh ubah secara bersendirian. ${M.COLT[2]} daripada ${M.TOT} pelajar datang dengan kereta, walau di mana pun tempatnya.</p>
      <p><b>Bar bersebelahan</b> (kiri) melukis kiraan. Ia mudah dibaca tetapi sukar dibandingkan apabila saiz kumpulan berbeza: ada ${M.ROWT[1]} pelajar pinggir bandar tetapi hanya ${M.ROWT[2]} pelajar luar bandar, jadi kiraan mengelirukan.</p>
      <p><b>Bar tersegmen</b> (kanan) mengatasi masalah itu: setiap kumpulan ialah satu bar setinggi 100%, dipotong mengikut bahagian pelajarnya sendiri. Pelajar luar bandar datang dengan kereta pada ${pc(M.COND[2][2])} masa, pelajar bandar ${pc(M.COND[0][2])}. <b>Plot mozek</b> (2.3) juga menjadikan lebar setiap bar sepadan dengan saiz kumpulannya.</p>
      <p>Pilih pemboleh ubah yang membahagikan bar mengikut soalan. Untuk membandingkan cara tempat-tempat berulang-alik, buat satu bar bagi setiap tempat.</p>
    `,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "Kiraan, dan bahagian",
  },
  {
    kicker: '2.3', title: "Tercantum, marginal dan bersyarat", sub: "tiga jenis frekuensi relatif",
    body: `
      <p class="lede">Frekuensi relatif membahagikan suatu kiraan dengan suatu jumlah. Jumlah yang anda gunakan sebagai pembahagi menentukan maknanya.</p>
      <ul>
        <li><b>Tercantum</b>: satu sel dibahagi dengan jumlah jadual. ${C.n[2][2]} daripada ${M.TOT} murid tinggal di luar bandar dan datang dengan kereta: ${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}.</li>
        <li><b>Sut</b>: jumlah satu baris atau lajur dibahagi dengan jumlah jadual. ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])} daripada semua murid datang dengan kereta.</li>
        <li><b>Bersyarat</b>: satu sel dibahagi dengan jumlah baris atau lajurnya sendiri. Daripada murid luar bandar, ${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])} datang dengan kereta. Daripada penumpang kereta, ${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)} tinggal di luar bandar.</li>
      </ul>
      <p>Dua yang terakhir berbeza: ‘daripada murid luar bandar, bahagian yang menaiki kereta’ dan ‘daripada penumpang kereta, bahagian yang tinggal di luar bandar’ dibahagi dengan jumlah yang berbeza. Baca ayat itu untuk kumpulan yang disebut selepas <i>daripada</i>, atau selepas <i>diberi</i>: jumlah itulah penyebutnya.</p>
      <p><b>Plot mozek</b> menunjukkan ketiga-tiganya sekali gus. Lebar setiap lajur ialah bahagian sut tempat itu; tinggi setiap blok ialah bahagian bersyarat dalam tempat itu; maka luas setiap blok ialah bahagian tercantum. Blok kereta di luar bandar ialah ${pc(M.JOINT[2][2], 1)} daripada keseluruhan mozek.</p>`,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "Luas ialah bahagian tercantum",
  },
  {
    kicker: '2.3', title: "Kaitan antara pemboleh ubah kategori", sub: "bandingkan taburan bersyarat",
    body: `
      <p class="lede">Dua pemboleh ubah kategori berkaitan apabila taburan bersyarat satu pemboleh ubah berbeza merentasi kategori pemboleh ubah yang lain.</p>
      <p>Taburan bersyarat cara perjalanan, bagi setiap tempat, dan bagi semua murid bersama:</p>
      ${condTable}
      <p>Jika cara perjalanan tidak bergantung pada tempat, setiap baris akan sepadan dengan baris ‘semua’, dan bar bersegmen akan terpotong pada ketinggian yang sama. Ia tidak begitu: bahagian kereta meningkat daripada ${pc(M.COND[0][2])} di bandar kepada ${pc(M.COND[1][2])} di pinggir bandar dan ${pc(M.COND[2][2])} di luar bandar, manakala berjalan kaki atau berbasikal menurun daripada ${pc(M.COND[0][0])} kepada ${pc(M.COND[2][0])}. Terdapat kaitan antara tempat tinggal murid dengan cara mereka ke sekolah.</p>
      <p>Bandingkan <b>peratusan</b>, bukan kiraan. ${C.n[1][2]} penumpang kereta di pinggir bandar melebihi ${C.n[2][2]} di luar bandar, tetapi bahagian murid pinggir bandar yang datang dengan kereta lebih kecil.</p>
      <p>Kaitan dalam data bukan bukti sebab. Tinggal di luar bandar tidak semestinya menyebabkan pemanduan: jarak ke sekolah, pemboleh ubah yang tiada dalam jadual, mungkin menjelaskan sebahagian besarnya. Bab 8 menguji sama ada perbezaan sedemikian boleh berlaku secara kebetulan (ujian χ²).</p>`,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "Adakah bar dipotong sama?",
  },
  {
    kicker: '2.4', title: "Plot serakan", sub: "arah, bentuk, kekuatan dan ciri luar biasa",
    body: `
      <p class="lede"><b>Plot serakan</b> menunjukkan dua pemboleh ubah kuantitatif yang diukur pada individu yang sama, satu titik bagi setiap individu.</p>
      <p>Pemboleh ubah <b>penerang</b> diletakkan pada paksi-<i>x</i>: pemboleh ubah yang boleh menerangkan atau meramalkan. Pemboleh ubah <b>sambutan</b> diletakkan pada paksi-<i>y</i>: hasilnya. Di sini panjang femur menerangkan tinggi.</p>
      ${femurTable}
      <p>Huraikan plot serakan melalui empat ciri, dalam konteks:</p>
      <ul>
        <li><b>Arah</b>: positif (<i>x</i> lebih besar bersama <i>y</i> lebih besar), negatif, atau tiada.</li>
        <li><b>Bentuk</b>: linear, melengkung, atau berkelompok.</li>
        <li><b>Kekuatan</b>: sejauh mana titik mengikuti bentuk itu: kuat, sederhana atau lemah.</li>
        <li><b>Ciri luar biasa</b>: titik terpencil, jurang, kelompok.</li>
      </ul>
      <p>Di sini: terdapat kaitan linear yang kuat dan positif antara panjang femur dengan tinggi bagi orang dewasa ini, tanpa titik terpencil yang jelas. Plot kecil menunjukkan corak lain: satu yang negatif dan lebih lemah, satu lengkung yang kuat, dan satu tanpa kaitan.</p>`,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "Empat ciri untuk diperihalkan",
  },
  {
    kicker: '2.5', title: "Korelasi", sub: "kekuatan kaitan linear, sebagai satu nombor",
    body: `
      <p class="lede"><b>Korelasi</b> <i>r</i> mengukur arah dan kekuatan kaitan linear antara dua pemboleh ubah kuantitatif.</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>Piawaikan setiap pemboleh ubah: <i>z<sub>x</sub></i> dan <i>z<sub>y</sub></i> menunjukkan berapa sisihan piawai suatu nilai dari minnya. Garis pada min membahagikan plot kepada empat sukuan. Titik di atas dan kanan (atau bawah dan kiri) mempunyai hasil darab <i>z<sub>x</sub>z<sub>y</sub></i> positif, segi empat merah; atas dan kiri atau bawah dan kanan, negatif, biru.</p>
      <p>Tambah luas bertanda dan bahagikan dengan <i>n</i> − 1. Bagi femur, ${F.n} hasil darab berjumlah ${M.PROD_SUM.toFixed(3)}, dan ${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}. Hampir semua luas berwarna merah: kaitan positif yang kuat.</p>
      <p><i>r</i> terletak antara −1 dengan 1. Tandanya ialah arah; saiznya ialah kekuatan: hampir ±1 titik terletak dekat dengan garis, hampir 0 tiada corak <i>linear</i>. Tafsirkan dalam konteks: <i>r</i> = ${R2} bermakna terdapat kaitan linear yang kuat dan positif antara panjang femur dengan tinggi.</p>
      <p>Dalam peperiksaan, cari <i>r</i> dengan kalkulator; fahami maknanya.</p>`,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "Menjumlahkan hasil darab",
  },
  {
    kicker: '2.5', title: "Apa yang r tidak menyatakan", sub: "hanya linear, sensitif kepada titik terpencil, bukan sebab-akibat",
    body: `
      <p class="lede"><i>r</i> ialah ringkasan corak garis lurus. Sentiasa lihat plot serakan dahulu.</p>
      <ul>
        <li><b>Linear sahaja.</b> Plot merah mempunyai hubungan melengkung yang kuat, namun <i>r</i> = ${f(K.curved.r)}. <i>r</i> hampir 0 bermakna tiada kaitan <i>linear</i>, bukan tiada kaitan. <i>r</i> yang tinggi juga tidak membuktikan garis ialah bentuk yang betul.</li>
        <li><b>Tiada unit.</b> <i>r</i> kekal sama jika unit mana-mana pemboleh ubah berubah: dengan femur dalam inci, <i>r</i> masih ${M.R_IN.toFixed(3)}. Menukar <i>x</i> dan <i>y</i> tidak mengubahnya.</li>
        <li><b>Tidak rintang.</b> Seperti min, <i>r</i> boleh banyak berubah akibat satu titik terpencil (2.9).</li>
        <li><b>Bukan sebab-akibat.</b> Korelasi yang kuat tidak bermakna mengubah <i>x</i> mengubah <i>y</i>. <b>Pemboleh ubah pendam</b> mungkin mempengaruhi kedua-duanya (jualan ais krim dan kes lemas sama-sama meningkat dalam cuaca panas musim panas), atau hubungan itu mungkin berlaku sebaliknya. Hanya eksperimen yang direka bentuk dengan baik (Bab 3) menunjukkan sebab.</li>
      </ul>
      <p>Empat plot kecil: ${K.pos.name}, <i>r</i> = ${f(K.pos.r)}; ${K.neg.name}, <i>r</i> = ${f(K.neg.r)}; ${K.curved.name}, <i>r</i> = ${f(K.curved.r)}; ${K.none.name}, <i>r</i> = ${f(K.none.r)}.</p>`,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "Kuat, namun r hampir 0",
  },
  {
    kicker: '2.6', title: "Model regresi linear", sub: "garis untuk meramal y daripada x",
    body: `
      <p class="lede"><b>Garis regresi</b> memodelkan bagaimana sambutan <i>y</i> berubah dengan penerang <i>x</i>, dan meramalkan <i>y</i> bagi suatu <i>x</i>.</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i> (y-topi) ialah nilai <b>ramalan</b>, bukan nilai cerapan: tulis topinya. <i>b</i> ialah kecerunan dan <i>a</i> pintasan-<i>y</i>. Tulis model dalam konteks: tinggi ramalan = ${A1} + ${B2} (panjang femur).</p>
      <p><b>Meramal.</b> Bagi femur ${M.PRED.x.toFixed(1)} cm, <i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm. Itulah purata tinggi yang diberikan model bagi orang dewasa dengan panjang femur itu; mana-mana seorang daripada mereka mungkin lebih tinggi atau lebih rendah.</p>
      <p><b>Ekstrapolasi</b> ialah meramal di luar julat <i>x</i> dalam data, di sini ${M.XR[0].toFixed(1)} hingga ${M.XR[1].toFixed(1)} cm. Garis itu tiada bukti di sana: bentuknya mungkin berubah. Femur kanak-kanak ${M.PRED.far.toFixed(0)} cm memberikan <i>ŷ</i> = ${FAR.toFixed(1)} cm, daripada model yang dibina hanya untuk orang dewasa. Dalam rajah, titik menjadi kelabu apabila keluar daripada julat data.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "Naik ke garis, melintang ke ŷ",
  },
  {
    kicker: '2.7', title: "Reja", sub: "apa yang terlepas oleh garis, dan plot reja",
    body: `
      <p class="lede"><b>Reja</b> ialah nilai cerapan tolak nilai ramalannya: sejauh mana titik terletak di atas atau di bawah garis.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>Orang dewasa dengan femur ${RX.toFixed(1)} cm itu setinggi ${RY.toFixed(1)} cm. Garis meramalkan ${RYH.toFixed(1)} cm, maka rejanya ialah ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm: ${f(RY - RYH, 1)} cm lebih tinggi daripada ramalan. Reja negatif bermakna garis terlebih anggar. Bagi garis kuasa dua terkecil, jumlah reja ialah 0.</p>
      <p><b>Plot reja</b> memplot setiap reja terhadap <i>x</i> (atau terhadap <i>ŷ</i>). Dalam rajah, setiap reja jatuh dari plot serakan ke plot di bawah: garis dibaringkan rata pada 0.</p>
      <ul>
        <li><b>Tiada corak</b>, serakan sekata di sekitar 0: model linear sesuai. Itulah yang ditunjukkan oleh femur.</li>
        <li><b>Lengkung</b> dalam reja: hubungan itu tidak linear; bentuk lain akan lebih sesuai (2.9).</li>
        <li><b>Kipas</b>, serakan bertambah dengan <i>x</i>: ramalan kurang jitu bagi <i>x</i> yang lebih besar.</li>
      </ul>
      <p>Plot reja menunjukkan corak yang tertinggal dengan lebih jelas daripada plot serakan, kerana arah aliran garis telah dikeluarkan.</p>`,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Garis dibaringkan",
  },
  {
    kicker: '2.8', title: "Regresi kuasa dua terkecil", sub: "garis yang menjadikan kuasa dua reja paling kecil",
    body: `
      <p class="lede"><b>Garis regresi kuasa dua terkecil</b> ialah garis yang menjadikan hasil tambah kuasa dua reja sekecil mungkin.</p>
      <p>Di sebelah kanan, hasil tambah kuasa dua reja bagi setiap kecerunan (setiap garis melalui titik min): sebuah parabola, paling rendah pada <i>b</i> = ${B2}. Mana-mana kecerunan lain memberikan jumlah yang lebih besar.</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>Maka garis itu sentiasa melalui (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}), dan kecerunannya mempunyai tanda <i>r</i>. Pertambahan satu sisihan piawai dalam <i>x</i> meramalkan pertambahan <i>r</i> sisihan piawai dalam <i>y</i>: kurang daripada satu, iaitu ‘regresi ke arah min’.</p>
      <p><b>Mentafsir.</b> Kecerunan: bagi setiap penambahan 1 cm panjang femur, tinggi ramalan bertambah kira-kira ${B2} cm. Pintasan: orang dewasa dengan femur 0 cm akan mempunyai tinggi ramalan ${A1} cm; itu ekstrapolasi dan tidak bermakna di sini, seperti selalunya bagi pintasan.</p>
      <p>Meregresikan <i>x</i> atas <i>y</i> memberikan garis yang berbeza. Ramalkan sambutan daripada pemboleh ubah penerang, bukan sebaliknya.</p>`,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "Terkecil pada cerun kuasa dua terkecil",
  },
  {
    kicker: '2.8', title: "r² dan s", sub: "sejauh mana garis itu sesuai, dan sejauh mana ia biasanya tersasar",
    body: `
      <p class="lede">Dua nombor menunjukkan sejauh mana baiknya ramalan garis itu: <b>pekali penentuan</b> <i>r</i><sup>2</sup> dan <b>sisihan piawai reja</b> <i>s</i>.</p>
      <p>Perisian mencetak garis itu seperti ini:</p>
      <table class="data"><tr><th>Peramal</th><th>Pekali</th><th>SE Pekali</th></tr><tr><td>Pemalar</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Femur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>Baca <i>a</i> di sebelah Pemalar dan <i>b</i> di sebelah pemboleh ubah penerang: <i>ŷ</i> = ${A1} + ${B2}<i>x</i>. (SE Pekali untuk Bab 9.)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}: tanpa garis itu, jumlah kuasa dua sisihan tinggi daripada <i>ȳ</i> ialah ${M.SST.toFixed(0)} cm²; pada garis itu, ${M.SSE.toFixed(0)}. Garis itu menghapuskan 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)} daripadanya. Dalam konteks: kira-kira ${pc(L.r2, 1)} variasi tinggi diterangkan oleh model linear dengan panjang femur.</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm, daripada reja (bahagikan dengan <i>n</i> − 2):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>Dalam konteks: tinggi sebenar biasanya berbeza daripada tinggi yang diramalkan oleh garis itu sebanyak kira-kira ${L.s.toFixed(1)} cm. Jalur biru ialah <i>ŷ</i> ± <i>s</i>.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "Lazimnya dalam lingkungan s daripada garis",
  },
  {
    kicker: '2.9', title: "Data terpencil, leveraj dan pengaruh", sub: "apa yang boleh dilakukan satu titik pada garis",
    body: `
      <p class="lede">Satu titik luar biasa boleh mengubah regresi dengan banyak, atau hampir tidak langsung. Kedudukannya menentukan yang mana.</p>
      <ul>
        <li><b>Titik terpencil</b> dalam regresi ialah titik dengan reja yang besar: jauh di atas atau di bawah garis.</li>
        <li>Titik <b>leverej tinggi</b> mempunyai nilai <i>x</i> yang jauh daripada <i>x̄</i>. Ia berupaya mencondongkan garis.</li>
        <li>Titik <b>berpengaruh</b> ialah titik yang apabila dibuang, mengubah kecerunan, pintasan atau korelasi dengan ketara. Titik leverej tinggi selalunya begitu.</li>
      </ul>
      <p>Titik merah ditambah kepada ${F.n} orang dewasa dan digerakkan. Garis kelabu ialah tanpa titik itu:</p>
      <table class="data"><tr><th>titik ke-15</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>tiada</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>Jauh di kanan dan pada garis: leverej tinggi tetapi tidak berpengaruh pada kecerunan; malah ia menaikkan <i>r</i>. Jauh di kanan dan di bawah garis: ia menarik kecerunan daripada ${L.b.toFixed(2)} kepada ${XF[1].b.toFixed(2)}, berpengaruh. Dekat <i>x̄</i> dan jauh di atas: titik terpencil yang menurunkan <i>r</i> kepada ${XF[2].r.toFixed(3)} tetapi hampir tidak menggerakkan kecerunan.</p>
      <p>Jangan sekadar memadam titik yang luar biasa. Semak sama ada ia ralat; jika ia sebenar, laporkan penyuaian dengan dan tanpa titik itu.</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "Satu titik, dialihkan",
  },
  {
    kicker: '2.9', title: "Menjelmakan kepada garis", sub: "logaritma meluruskan pertumbuhan eksponen",
    body: `
      <p class="lede">Apabila plot serakan melengkung, penjelmaan pemboleh ubah boleh menjadikannya linear; kemudian garis kuasa dua terkecil boleh memodelkannya.</p>
      <p>Satu kultur bakteria dikira setiap jam selama ${M.BACT.t.length - 1} jam. Bilangan itu melengkung ke atas: setiap jam mendarabkan bilangan, bukan menambahnya. Garis menyuai dengan buruk walaupun <i>r</i> = ${M.FIT_RAW.r.toFixed(3)}: plot rejanya jelas melengkung.</p>
      <p>Ambil logaritma bagi bilangan itu. Pertumbuhan eksponen menjadi linear: rajah bergerak antara kedua-duanya. Terhadap <i>t</i>, log<sub>10</sub>(bilangan) lurus, <i>r</i> = ${LG.r.toFixed(3)}, dan rejanya tidak menunjukkan corak.</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>Meramal</b> memerlukan penjelmaan dibatalkan. Pada <i>t</i> = ${M.LOGT.at} jam: log<sub>10</sub>(bilangan) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)}, jadi bilangan ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}. Kecerunan menunjukkan bilangan yang diramalkan didarab dengan 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)} setiap jam.</p>
      <p>Lengkung lain memerlukan penjelmaan lain: log <i>y</i> terhadap log <i>x</i> meluruskan model <b>kuasa</b>, <i>y</i> = <i>ax<sup>b</sup></i>; punca kuasa dua atau salingan boleh meluruskan yang lain. Pilih penjelmaan yang plot rejanya tidak menunjukkan corak.</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "Daripada lengkung kepada garis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} orang dewasa: panjang femur pada x, pemboleh ubah penerang; tinggi pada y, sambutan. Corak linear yang kuat dan positif.`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "Satu garis cuba melalui titik min (x̄, ȳ), berputar. Setiap garis melalui titik itu menghasilkan reja yang berjumlah 0; kuasa dua terkecil memilih antaranya mengikut jumlah kuasa dua reja.", facts: s => [["cerun sekarang", f(slope(s), 3)], ["cerun kuasa dua terkecil", L.b.toFixed(3)]] },
  squares: { text: "Setiap petak merah mempunyai reja sebagai sisinya, jadi luasnya ialah reja kuasa dua. Kuasa dua terkecil menjadikan jumlah luas paling kecil. Pengkuasaduaan melayan titik di atas dan di bawah sama rata dan paling menghukum sisihan besar.", facts: s => [["jumlah luas sekarang", `${M.sse(slope(s)).toFixed(1)} cm²`], ["paling kecil", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "Jumlah kuasa dua reja bagi setiap kecerunan garis melalui (x̄, ȳ). Ia ialah parabola; titik terendahnya ialah kecerunan kuasa dua terkecil, b = r·s_y/s_x.", facts: s => [["cerun sekarang", f(slope(s), 3)], ["jumlah sekarang", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `${M.SSE.toFixed(1)} cm² pada b = ${L.b.toFixed(3)}`]] },
  real: { text: "Pasangan sebenar: femur setiap orang dewasa dengan tinggi orang dewasa itu.", facts: () => [['r', R3]] },
  shuffled: { text: "Tinggi yang sama, diberikan kepada femur dalam susunan rawak. Sebarang kaitan sebenar terputus, jadi corak yang tinggal hanyalah kebetulan.", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["r bagi adunan ini", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "Korelasi bagi setiap kocokan, satu titik setiap satu. Kebetulan sahaja memberikan nilai bertaburan sekitar 0; r sebenar, dalam warna merah, terletak di luar semuanya.", facts: () => [['shuffles', `${M.SHUF.k}`], ["|r| terbesar secara kebetulan", M.SHUF_MAX.toFixed(2)], ["r sebenar", R3]] },
  sideby: { text: "Bilangan di setiap tempat, satu bar bagi setiap cara perjalanan. Bar kumpulan berbeza sukar dibandingkan apabila saiz kumpulan berbeza.", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "Setiap tempat sebagai 100%, dibahagikan kepada bahagian pelajarnya yang berjalan kaki atau berbasikal (kelabu), menaiki bas (biru) dan datang dengan kereta (merah); bar terakhir ialah semua pelajar. Pembahagian pada ketinggian berbeza: satu perkaitan.", facts: () => [...C.rows.map((r, i) => [`${r}, dengan kereta`, pc(M.COND[i][2])]), ["semua, dengan kereta", pc(M.MARG[2])]] },
  mosaic: { text: "Setiap lajur selebar bahagian tempatnya daripada semua pelajar; setiap blok setinggi bahagian bersyarat dalam tempat itu. Jadi luas setiap blok ialah bahagian cantuman daripada kesemua 300.", facts: () => [["luar bandar (lebar)", pc(M.ROWT[2] / M.TOT, 1)], ["dengan kereta, daripada luar bandar (tinggi)", pc(M.COND[2][2], 1)], ["luar bandar dan kereta (luas)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "Panjang femur (penerang) terhadap tinggi (sambutan): perkaitan linear yang kuat dan positif tanpa titik terpencil yang jelas.", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "Kuat, positif dan linear: titik terletak dekat dengan garis yang menaik.", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "Sederhana, negatif dan linear: titik menurun dari kiri ke kanan, dengan banyak serakan.", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "Hubungan melengkung yang kuat dengan r hampir 0. r hanya mengukur perkaitan linear: sentiasa lihat plotnya.", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "Tiada perkaitan: mengetahui x tidak memberitahu apa-apa tentang y.", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "Setiap orang dewasa dalam skor-z: (x − x̄)/s_x melintang, (y − ȳ)/s_y ke atas. Paksi kini ialah min.", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "Bagi setiap titik, segi empat tepat dari (0, 0) ke (z_x, z_y): luasnya ialah hasil darab z_x·z_y, merah apabila positif (kanan atas, kiri bawah), biru apabila negatif.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["hasil darab dijumlahkan", `${n}`], ["jumlahnya", f(M.partSum(n), 3)], ["semua 14", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "Hasil darab yang ditambah setakat ini, dibahagikan dengan n − 1. Apabila semuanya dimasukkan, bar berhenti pada r.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["setakat ini", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "14 orang dewasa itu, pada papan yang lebih luas: ruang untuk melihat di mana data berhenti.", facts: () => [["julat femur", `${M.XR[0].toFixed(1)} hingga ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "Garis kuasa dua terkecil. Padu pada julat x data; putus-putus di luarnya, di mana ramalan ialah ekstrapolasi.", facts: lineFacts },
  band: { text: "Garis tambah dan tolak s, sisihan piawai reja: ramalan lazimnya tersasar kira-kira s.", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "Ke atas dari x ke garis dan melintang: tinggi yang diramalkan ŷ. Kelabu apabila x di luar data, di mana ramalan ialah ekstrapolasi.", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "dalam data" : 'extrapolation']]; } },
  rpoints: { text: "Data dan garis kuasa dua terkecil. Reja setiap titik ialah jarak mencancangnya dari garis, y − ŷ.", facts: lineFacts },
  rods: { text: "Setiap reja sebagai batang merah dari ŷ ke atas atau ke bawah hingga y. Batang di atas garis dan di bawahnya seimbang: reja berjumlah 0.", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["jumlah reja", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "Setiap reja terhadap x. Serakan sekata tanpa corak sekitar 0: model linear sesuai untuk data ini.", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "14 orang dewasa, tidak berubah.", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "Garis kuasa dua terkecil bagi 14 orang dewasa sahaja, sebagai perbandingan.", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "Garis kuasa dua terkecil bagi kesemua 15 titik, disuai semula apabila titik baharu bergerak. Sejauh mana ia beralih daripada garis kelabu mengukur pengaruh titik itu.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "Satu titik tambahan. Jauh di kanan ia berleverej tinggi; di bawah garis di situ ia berpengaruh; dekat x̄ dan tinggi ia titik terpencil dengan sedikit tarikan pada kecerunan.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["b dengannya", w.b.toFixed(3)], ["b tanpanya", L.b.toFixed(3)]]; } },
  bact: { text: "Bilangan setiap jam: pertumbuhan mengikut satu faktor setiap jam, jadi lengkung melentur ke atas. Logaritmanya terletak pada satu garis.", facts: () => [['hours', `0 hingga ${M.BACT.t.length - 1}`], ["kiraan pertama", `${M.BACT.y[0]}`], ["kiraan terakhir", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "Garis kuasa dua terkecil yang disuai pada apa-apa yang diplot sekarang: bilangan, logaritmanya, atau campuran semasa rajah bergerak antara keduanya.", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["r sekarang", w.r.toFixed(3)], ["r, kiraan", M.FIT_RAW.r.toFixed(3)], ["r, kiraan log", LG.r.toFixed(3)]]; } },
  bactres: { text: "Reja bagi garis itu. Bagi bilangan, lengkung berbentuk U: garis ialah bentuk yang salah. Bagi logaritma, tiada corak.", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};
