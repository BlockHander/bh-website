// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)} miliar`;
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
    kicker: "Bab 5", title: "Konsekuensi jangka panjang kebijakan stabilisasi", sub: "apa yang dilakukan kebijakan sekarang, dan apa yang ditinggalkannya",
    body: `
      <p class="lede">Kebijakan fiskal dan moneter dapat mengeluarkan perekonomian dari resesi atau mendinginkan ledakan ekonomi. Bab ini mengikuti setiap kebijakan melampaui jangka pendek, hingga dampaknya pada inflasi, utang nasional, dan pertumbuhan jangka panjang.</p>
      <p>Gambar ini memainkan satu kebijakan sebagai rantai grafik yang terhubung: pasar uang dan investasi di atas, permintaan dan penawaran agregat di bawah. Sebuah perekonomian hipotetis sedang resesi: PDB riil sebesar ${d(R.y)}, di bawah output pada kesempatan kerja penuh sebesar ${d(EC.yf)}. Bank sentral membeli obligasi, sehingga penawaran uang naik (merah) dan suku bunga turun (biru). Pinjaman yang lebih murah menaikkan investasi, dan permintaan agregat bergeser ke kanan sampai celahnya tertutup.</p>
      <p>Setiap soal ujian di unit ini berupa rantai seperti ini: sebuah penyebab, sebuah kurva yang bergeser, dan efeknya pada grafik berikutnya. Gambarlah setiap grafik, beri label sumbu dan kurvanya, lalu tunjukkan arah setiap perubahan.</p>
      <p>Lalu jangka panjang. <b>Kurva Phillips</b> menukar inflasi dengan pengangguran hanya sampai ekspektasi menyusul. Pertumbuhan uang, dalam jangka panjang, hanya menaikkan harga. Defisit menambah <b>utang nasional</b> dan dapat <b>menggeser (crowd out)</b> investasi swasta yang membangun modal, dan bersamanya pertumbuhan masa depan. Halaman-halaman terakhir bertanya apa yang membuat perekonomian tumbuh, dan apa yang dapat dilakukan kebijakan.</p>
    `,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "Satu kebijakan, tiga grafik",
  },
  {
    kicker: '5.1', title: "Tindakan kebijakan dalam jangka pendek", sub: "dari alat kebijakan hingga output dan tingkat harga",
    body: `
      <p class="lede">Dalam jangka pendek, kebijakan fiskal maupun moneter bekerja dengan menggeser <b>permintaan agregat</b>.</p>
      <p><b>Kebijakan moneter ekspansif</b>, langkah demi langkah, pada gambar:</p>
      <ol>
        <li>Bank sentral membeli obligasi pemerintah (<b>operasi pasar terbuka</b> berupa pembelian). Cadangan bank naik dan jumlah uang beredar tumbuh dari ${d(CH.m0)} menjadi ${d(CH.m1)}: <i>MS</i> bergeser ke kanan.</li>
        <li>Di pasar uang, suku bunga nominal turun dari ${pc(CH.i0)} menjadi ${pc(M.I1)}.</li>
        <li>Investasi, yang peka terhadap suku bunga, naik dari ${d(CH.inv0)} menjadi ${d(M.INV1)}.</li>
        <li>Dengan kecenderungan mengonsumsi marginal sebesar ${CH.mpc}, pengganda pengeluaran adalah 1/(1 − ${CH.mpc}) = ${M.MULT}, sehingga AD bergeser ke kanan sebesar ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}.</li>
        <li>PDB riil naik dari ${d(R.y)} menjadi ${d(EC.yf)}, pengangguran turun, dan tingkat harga naik dari ${R.p} menjadi ${EC.p0}.</li>
      </ol>
      <p>Output naik lebih kecil daripada pergeseran AD (${n0(EC.yf - R.y)}, bukan ${n0(M.AD_SHIFT)}) karena SRAS miring ke atas: sebagian pengeluaran tambahan masuk ke kenaikan harga.</p>
      <p>Alat lainnya menghasilkan rantai yang sama: <b>suku bunga diskonto</b> yang lebih rendah, atau <b>suku bunga atas cadangan</b> yang lebih rendah. Federal Reserve membayar bunga atas cadangan sejak 2008, dan sejak 2019 menjalankan kerangka <b>cadangan melimpah (ample reserves)</b>: ia mengarahkan suku bunga jangka pendek terutama lewat suku bunga yang ditetapkannya sendiri, terutama suku bunga atas saldo cadangan, bukan dengan mengubah jumlah cadangan. <b>Rasio cadangan wajib</b> sebesar 0% sejak 26 Maret 2020. Kebijakan <b>kontraktif</b> (menjual obligasi, menaikkan suku bunga tersebut) menjalankan setiap panah ke arah sebaliknya.</p>
      <p><b>Kebijakan fiskal</b> menggeser AD secara langsung: pembelian pemerintah (<i>G</i>) yang lebih besar, pajak yang lebih rendah, atau transfer yang lebih banyak menaikkannya; kebalikannya menurunkannya.</p>
    `,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "Uang, suku bunga, investasi, output",
  },
  {
    kicker: '5.1', title: "Menutup kesenjangan", sub: "kebijakan apa, seberapa besar, dan seberapa cepat",
    body: `
      <p class="lede">Kebijakan dipilih menurut celahnya: ekspansif untuk celah resesi, kontraktif untuk celah inflasi.</p>
      <p>Di sebelah kiri, output sebesar ${d(R.y)}, di bawah kesempatan kerja penuh sebesar ${d(EC.yf)}: sebuah <b>celah resesi</b> sebesar ${d(EC.yf - R.y)}, dengan pengangguran di atas tingkat alaminya. Menutupnya memerlukan pergeseran AD sebesar ${d(M.AD_SHIFT)}, lebih besar daripada celahnya, karena tingkat harga naik di sepanjang jalan. Dengan MPC ${CH.mpc}, itu berarti pembelian pemerintah bertambah ${d(DG)} (× ${M.MULT}), atau pemotongan pajak sebesar ${d(DT)} (× ${TAXM}, pengganda pajak, yang lebih kecil karena sebagian pemotongan pajak ditabung).</p>
      <p>Di sebelah kanan, output sebesar ${d(B.y)}: sebuah <b>celah inflasi</b>. Kebijakan kontraktif (<i>G</i> lebih rendah, pajak lebih tinggi, operasi pasar terbuka berupa penjualan) menggeser AD ke kiri, dan tingkat harga turun dari ${B.p} menjadi ${EC.p0}.</p>
      <p><b>Bauran kebijakan.</b> Keduanya dapat digabungkan. Keduanya ekspansif: AD pasti naik, tetapi suku bunganya tidak pasti (ekspansi fiskal menaikkan permintaan uang dan suku bunga; ekspansi moneter menurunkannya). Fiskal ekspansif dengan moneter kontraktif: suku bunga pasti naik, dan perubahan AD tidak pasti.</p>
      <p><b>Jeda waktu (lag).</b> Kebijakan bekerja terlambat. Butuh waktu untuk melihat masalah pada data (<b>jeda pengenalan</b>), untuk memutuskan dan mengesahkan kebijakan (Kongres lambat; Federal Open Market Committee bertemu delapan kali setahun), dan agar pengeluaran merespons. Stimulus yang tiba setelah perekonomian pulih mendorongnya ke celah inflasi. <b>Penstabil otomatis</b> (pajak penghasilan, asuransi pengangguran) bekerja tanpa jeda keputusan.</p>
    `,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "Menggeser AD ke kondisi kesempatan kerja penuh",
  },
  {
    kicker: '5.2', title: "Kurva Phillips", sub: "pertukaran jangka pendek antara inflasi dan pengangguran",
    body: `
      <p class="lede"><b>Kurva Phillips jangka pendek</b> (SRPC) menunjukkan hubungan negatif antara tingkat inflasi dan tingkat pengangguran.</p>
      <p>Ini adalah model AD–AS yang dilihat dengan cara lain. Di sebelah kiri, AD berayun ke kanan dan ke kiri sepanjang SRAS yang tidak bergeser. Di sebelah kanan, perekonomian yang sama digambarkan sebagai pengangguran terhadap inflasi.</p>
      <ul>
        <li>AD bergeser ke kanan: PDB riil naik menjadi ${d(ph.y)}, perusahaan merekrut, pengangguran turun menjadi ${pc(ph.u, 1)}, dan harga naik lebih cepat: inflasi ${pc(ph.pi, 1)}. Ini pergerakan <b>ke atas dan ke kiri sepanjang</b> SRPC.</li>
        <li>AD bergeser ke kiri: output ${d(pl.y)}, pengangguran ${pc(pl.u, 1)}, inflasi ${pc(pl.pi, 1)}. Ini pergerakan <b>ke bawah dan ke kanan sepanjang</b> kurva itu.</li>
      </ul>
      <p>Jadi <b>perubahan AD adalah pergerakan sepanjang SRPC</b>. Kebijakan ekspansif membeli pengangguran yang lebih rendah dengan inflasi yang lebih tinggi, dalam jangka pendek.</p>
      <p><b>Kurva Phillips jangka panjang</b> (LRPC) vertikal pada <b>tingkat pengangguran alamiah</b>, di sini ${pc(EC.un)}: pengangguran friksional ditambah struktural, yaitu tingkat pada output kesempatan kerja penuh. Ini adalah LRAS dari grafik ini. Di titik SRPC memotongnya, inflasi sama dengan inflasi yang diharapkan orang (${pc(EC.pe)} di sini).</p>
      <p>Pada ujian, beri label sumbu (tingkat pengangguran, tingkat inflasi), kurva (SRPC, LRPC), dan tingkat alamiah pada sumbu horizontal.</p>
    `,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "AD bergeser; perekonomian bergerak sepanjang SRPC",
  },
  {
    kicker: '5.2', title: "Ekspektasi dan jangka panjang", sub: "mengapa trade-off ini tidak bertahan",
    body: `
      <p class="lede">SRPC bergeser ketika <b>inflasi yang diharapkan</b> berubah, atau ketika penawaran agregat mengalami guncangan. Dalam jangka panjang, perekonomian kembali ke tingkat alamiah, pada inflasi berapa pun yang telah diharapkan orang.</p>
      <p>Gambar ini memutar empat langkah, sama pada kedua grafik:</p>
      ${tbl(['', "PDB riil", "tingkat harga", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>: kebijakan ekspansif menggeser AD ke kanan. Sepanjang SRPC<sub>1</sub>, pengangguran turun menjadi ${pc(P.B.u)} dan inflasi naik menjadi ${pc(P.B.pi)}.</li>
        <li><b>B → C</b>: pekerja mulai mengharapkan inflasi ${pc(M.EXP.pe1)} dan memperoleh upah nominal yang lebih tinggi. SRAS bergeser ke kiri, kembali ke kesempatan kerja penuh pada tingkat harga yang lebih tinggi; SRPC bergeser naik (ke kanan) menjadi SRPC<sub>2</sub>. Pengangguran kembali ke ${pc(EC.un)}, inflasi tetap ${pc(P.C.pi)}.</li>
        <li><b>C → D</b>: kebijakan kontraktif menggeser AD kembali. Sepanjang SRPC<sub>2</sub>, pengangguran naik menjadi ${pc(P.D.u)} sementara inflasi turun menjadi ${pc(P.D.pi)}: <b>disinflasi</b> menimbulkan biaya berupa resesi.</li>
        <li><b>D → A</b>: ekspektasi turun, SRAS bergeser ke kanan, SRPC bergeser turun kembali.</li>
      </ul>
      <p>Jadi LRPC vertikal: dalam jangka panjang, kebijakan yang menggeser AD hanya mengubah inflasi, bukan pengangguran.</p>
      <p><b>Guncangan penawaran negatif</b> (lonjakan harga minyak) menggeser SRAS ke kiri dan SRPC ke kanan: inflasi yang lebih tinggi dan pengangguran yang lebih tinggi sekaligus, yaitu <b>stagflasi</b>, seperti pada guncangan minyak 1973–74 dan 1978–79. Perubahan pada tingkat alamiah itu sendiri (misalnya pencocokan kerja yang lebih baik) menggeser LRPC.</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "Pertumbuhan uang dan inflasi", sub: "teori kuantitas uang",
    body: `
      <p class="lede">Dalam jangka panjang, inflasi disebabkan oleh pertumbuhan jumlah uang beredar yang lebih cepat daripada output riil.</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> adalah jumlah uang beredar; <i>V</i>, yaitu <b>velositas uang</b>, adalah berapa kali dalam setahun tiap dolar dibelanjakan untuk barang akhir; <i>P</i> adalah tingkat harga; <i>Q</i> adalah output riil, sehingga <i>P</i> × <i>Q</i> adalah PDB nominal. Persamaan ini benar menurut definisi: velositas diukur sebagai PDB nominal ÷ <i>M</i>. Pada suatu perekonomian hipotetis, uang sebesar ${d(Q.m0)} dan PDB nominal sebesar ${d(Q.m0 * Q.v)} menghasilkan <i>V</i> = ${Q.v}.</p>
      <p><b>Teori kuantitas uang</b> menambahkan dua asumsi: velositas stabil, dan dalam jangka panjang output riil ditentukan oleh faktor riil (tenaga kerja, modal, teknologi) pada kesempatan kerja penuh, bukan oleh uang. Maka <i>P</i> harus bergerak searah <i>M</i>.</p>
      <p>Pada gambar, jumlah uang beredar menjadi dua kali lipat, yaitu ${d(2 * Q.m0)}. Balok biru (<i>M</i> × <i>V</i>) luasnya berlipat dua, sehingga balok merah (<i>P</i> × <i>Q</i>) juga harus demikian. Untuk sementara output naik di atas potensial (${d(QS.q)}, tingkat harga ${QS.p.toFixed(2)}): uang tidak netral dalam jangka pendek. Kemudian output kembali ke ${d(Q.q0)} dan hanya tingkat harga yang berubah: dari ${Q.p0.toFixed(2)} menjadi ${(2 * Q.p0).toFixed(2)}.</p>
      <p>Itulah <b>netralitas uang jangka panjang</b>: perubahan jumlah uang beredar mengubah variabel nominal (harga, upah nominal, PDB nominal) tetapi tidak variabel riil (PDB riil, pengangguran, suku bunga riil).</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "M berlipat dua, dan dalam jangka panjang P berlipat dua",
  },
  {
    kicker: '5.3', title: "Pertumbuhan uang, dalam persentase", sub: "dari teori kuantitas ke tingkat inflasi",
    body: `
      <p class="lede">Jika ditulis dalam laju pertumbuhan, persamaan kuantitas menunjukkan inflasi yang akan timbul dari laju pertumbuhan uang tertentu.</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>Batang di sebelah kanan: jika jumlah uang beredar tumbuh ${pc(M.RATES.m)} per tahun, velositas konstan (${pc(M.RATES.v)}) dan PDB riil tumbuh ${pc(M.RATES.y)}, maka inflasi sekitar ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}. Pertumbuhan uang yang sejalan dengan pertumbuhan riil menjaga harga tetap stabil; pertumbuhan uang yang melampauinya adalah inflasi.</p>
      <p><b>Hiperinflasi</b>, yaitu inflasi ratusan atau ribuan persen per tahun, selalu disertai pemerintah yang mencetak uang untuk membiayai pengeluarannya ketika tidak dapat memungut pajak atau meminjam cukup banyak.</p>
      <p>Inflasi yang diharapkan juga masuk ke suku bunga: suku bunga nominal kira-kira sama dengan suku bunga riil ditambah inflasi yang diharapkan. Dalam jangka panjang, pertumbuhan uang yang lebih cepat berarti suku bunga nominal yang lebih tinggi, bukan lebih rendah; penurunan suku bunga jangka pendek (5.1) tidak bertahan lama.</p>
      <p>Dua catatan. Dalam praktiknya velositas tidak tetap; ia berubah menurut teknologi keuangan dan suku bunga, sehingga hubungan antara uang dan harga longgar dari tahun ke tahun. Teori ini berbicara tentang jangka panjang.</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "Pertumbuhan uang dikurangi pertumbuhan output",
  },
  {
    kicker: '5.4', title: "Defisit pemerintah dan utang nasional", sub: "sebuah aliran, dan stok yang diisinya",
    body: `
      <p class="lede"><b>Defisit anggaran</b> adalah jumlah pengeluaran pemerintah yang melebihi penerimaan pajaknya dalam satu tahun. <b>Utang nasional</b> adalah total yang terutang: semua defisit masa lalu, dikurangi surplus yang ada.</p>
      ${tbl(['', "satu tahun", "dari waktu ke waktu"], [["defisit atau surplus", "sebuah <b>aliran</b>: per tahun", "menambah atau mengurangi utang"], ["utang nasional", "sebuah <b>stok</b>: pada suatu saat", "akumulasi pinjaman"]])}
      <p>Pada gambar, pemerintah hipotetis memulai dengan utang sebesar ${d(D.d0)}. Defisit tiap tahun adalah balok merah yang dituangkan ke dalam tangki; pada tahun ${SUR + 1} pemerintah mengalami <b>surplus</b> sebesar ${d(-D.def[SUR])} (biru), dan utang turun. Setelah ${D.def.length} tahun, utangnya ${d(M.DEBT_END)}: ${d(D.d0)} ditambah jumlah defisit dikurangi surplus.</p>
      <p>Defisit dibiayai dengan pinjaman: Departemen Keuangan menjual obligasi (surat berharga Treasury) kepada masyarakat, bank, dan pembeli asing. Utang adalah obligasi-obligasi yang beredar itu, dan utang menanggung <b>bunga</b>, yang sendiri merupakan pengeluaran pemerintah. Catatan: pemerintah federal AS terakhir kali mengalami surplus pada 2001 dan mengalami defisit setiap tahun sejak itu.</p>
      <p>Defisit melebar saat resesi tanpa undang-undang baru: penerimaan pajak turun dan transfer naik (penstabil otomatis). Defisit <b>struktural</b>, yaitu defisit yang tetap ada pada kesempatan kerja penuh, adalah jenis yang membuat utang naik lebih cepat daripada perekonomian. Yang penting bagi beban utang adalah utang dibandingkan dengan perekonomian yang harus menanggungnya, yaitu rasio utang terhadap PDB, dan apa yang dibiayai oleh pinjaman itu.</p>`,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "Defisit mengisi utang",
  },
  {
    kicker: '5.5', title: "Efek pengusiran (crowding out)", sub: "pinjaman pemerintah dan suku bunga riil",
    body: `
      <p class="lede"><b>Efek penyisihan (crowding out)</b>: pinjaman pemerintah menaikkan suku bunga riil, dan investasi swasta turun.</p>
      <p>Pemerintah membiayai defisitnya di <b>pasar dana pinjaman</b>. Pada gambar, pemerintah meminjam ${d(M.LF.bMax)}:</p>
      <ol>
        <li>Permintaan dana pinjaman bergeser ke kanan sebesar ${d(M.LF.bMax)} (kiri atas).</li>
        <li>Suku bunga riil naik dari ${pc(LF0.r, 1)} menjadi ${pc(LF1.r, 1)} (biru).</li>
        <li>Jumlah dana yang dipinjamkan naik dari ${d(LF0.q)} menjadi ${d(LF1.q)}: suku bunga yang lebih tinggi menarik lebih banyak tabungan.</li>
        <li>Namun peminjam swasta, yang menghadapi suku bunga lebih tinggi, mengurangi pinjaman: investasi swasta turun dari ${d(LF0.inv)} menjadi ${d(LF1.inv)} (kanan atas). ${d(LF0.inv - LF1.inv)} investasi tersisih.</li>
      </ol>
      <p>Hasil yang sama sering digambarkan dengan cara lain: defisit adalah tabungan publik negatif, sehingga tabungan nasional turun dan <b>penawaran</b> dana pinjaman bergeser ke kiri. Kedua grafik menunjukkan suku bunga riil yang lebih tinggi dan investasi swasta yang lebih rendah; gambarlah yang dinyatakan dalam soal dan tetaplah konsisten.</p>
      <p>Kenaikan suku bunga riil juga menarik dana asing masuk, yang mengapresiasi mata uang dan mengurangi ekspor neto (Bab 6).</p>
      <p>Efek penyisihan mengimbangi sebagian kebijakan fiskal ekspansif: pergeseran AD lebih kecil daripada yang diberikan pengganda saja. Efeknya kecil saat resesi dalam, ketika pinjaman swasta lemah dan tabungan menganggur; efeknya terbesar mendekati kesempatan kerja penuh.</p>`,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "Pinjaman menaikkan suku bunga riil",
  },
  {
    kicker: '5.5', title: "Biaya jangka panjang dari efek crowding out", sub: "modal lebih sedikit, pertumbuhan lebih lambat",
    body: `
      <p class="lede">Investasi adalah yang membangun stok modal. Efek penyisihan hari ini berarti modal yang lebih sedikit, dan output yang lebih rendah, di kemudian hari.</p>
      <p>Ikuti rantainya sampai akhir: defisit → suku bunga riil lebih tinggi → investasi swasta lebih sedikit → stok modal fisik lebih kecil → pertumbuhan output potensial lebih lambat: LRAS bergeser ke kanan lebih lambat daripada seharusnya.</p>
      <p>Grafik bawah bersifat ilustrasi. Tanpa defisit, output potensial tumbuh ${pc(G1, 1)} per tahun dan mencapai ${d(Y20a)} setelah ${M.LF.years} tahun. Jika ${d(LF0.inv - LF1.inv)} investasi yang tersisih memperlambat pertumbuhan menjadi ${pc(G2, 1)}, output mencapai ${d(Y20b)}: ${d(Y20a - Y20b)} lebih rendah, setiap tahun sejak saat itu. Perbedaan kecil dalam laju pertumbuhan berlipat ganda (5.6).</p>
      <p>Tiga hal dapat mengubah kesimpulan itu:</p>
      <ul>
        <li><b>Apa yang dibeli dengan pinjaman.</b> Belanja untuk modal publik (jalan, riset) atau modal manusia (pendidikan) dapat menaikkan produktivitas cukup besar untuk mengimbangi modal swasta yang hilang.</li>
        <li><b>Keadaan perekonomian.</b> Dengan sumber daya yang menganggur, efek penyisihan kecil; pinjaman dapat menaikkan output tanpa menggeser banyak investasi.</li>
        <li><b>Beban bunga.</b> Utang yang lebih besar berarti pembayaran bunga yang lebih besar, yang dibiayai oleh pembayar pajak masa depan, dan yang menyisakan ruang lebih sempit dalam anggaran mendatang.</li>
      </ul>`,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "Investasi lebih sedikit, lintasan lebih rendah",
  },
  {
    kicker: '5.6', title: "Pertumbuhan ekonomi", sub: "kapasitas lebih besar: PPC dan LRAS bergeser ke luar",
    body: `
      <p class="lede"><b>Pertumbuhan ekonomi</b> adalah kenaikan PDB riil per kapita yang berkelanjutan, seiring meningkatnya kapasitas produksi perekonomian.</p>
      <p>Sumbernya adalah sumber daya perekonomian dan seberapa baik sumber daya itu dimanfaatkan:</p>
      <ul>
        <li><b>Modal fisik</b>: mesin, bangunan, jalan, dan peralatan yang dipakai pekerja.</li>
        <li><b>Modal manusia</b>: pengetahuan dan keterampilan pekerja, yang berasal dari pendidikan dan pelatihan.</li>
        <li><b>Teknologi</b>: cara yang lebih baik untuk memadukan input, hasil riset dan penemuan.</li>
        <li>Juga sumber daya alam dan jumlah angkatan kerja.</li>
      </ul>
      <p><b>Produktivitas</b>, yaitu output per pekerja (atau per jam kerja), adalah kuncinya: lebih banyak modal per pekerja, keterampilan yang lebih tinggi, dan teknologi yang lebih baik sama-sama menaikkannya, dan produktivitaslah yang membuat PDB riil per kapita tumbuh.</p>
      <p>Pertumbuhan tampak pada dua grafik. <b>Kurva kemungkinan produksi</b> bergeser ke luar. <b>LRAS bergeser ke kanan</b>: pada gambar, masing-masing dari tiga sumber menambah ${pc(100 * M.GR.each)} kapasitas, dan output potensial naik dari ${d(EC.yf)} menjadi ${d(EC.yf * KMAX)}.</p>
      <p>Bedakan pertumbuhan dari siklus bisnis. Pemulihan dari resesi memindahkan perekonomian dari dalam PPC ke tepinya, dan kembali mendekati LRAS; pertumbuhan menggeser PPC dan LRAS itu sendiri.</p>
      <p>Pilihan yang dibuat sekarang mendorong pertumbuhan: perekonomian yang hari ini memproduksi lebih banyak barang modal (titik yang lebih tinggi pada PPC-nya) mengorbankan konsumsi sekarang dan memiliki PPC yang lebih jauh ke luar kelak.</p>`,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "PPC dan LRAS bergeser ke luar",
  },
  {
    kicker: '5.6', title: "Laju pertumbuhan berbunga majemuk", sub: "aturan 70",
    body: `
      <p class="lede">Pertumbuhan berlipat ganda: pertumbuhan tiap tahun diterapkan pada dasar yang lebih besar. Selisih kecil pada laju pertumbuhan menjadi selisih besar pada standar hidup.</p>
      <p><b>Laju pertumbuhan</b> PDB riil per kapita adalah perubahan persentasenya dari satu tahun ke tahun berikutnya. PDB riil per kapita tumbuh kira-kira sebesar laju pertumbuhan PDB riil dikurangi laju pertumbuhan penduduk.</p>
      <p><b>Aturan 70</b> memperkirakan berapa lama suatu besaran menjadi dua kali lipat:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["pertumbuhan per tahun", "aturan 70", 'exactly', `setelah ${M.R70.years} tahun`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>Gambar menampilkan ketiganya selama ${M.R70.years} tahun, dengan bola pada setiap penggandaan. Pada ${pc(M.R70.g[0])}, PDB riil per kapita berlipat dua sekali dalam satu masa hidup; pada ${pc(M.R70.g[2], 1)}, berlipat dua tiga kali atau lebih.</p>
      <p>Aturan ini juga berlaku untuk hal lain yang tumbuh dengan laju tetap: harga pada laju inflasi tetap (pada 7%, tingkat harga berlipat dua dalam sekitar ${M.rule70(7).toFixed(0)} tahun), atau tabungan pada suku bunga tetap.</p>`,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "Berlipat dua, lalu berlipat dua lagi",
  },
  {
    kicker: '5.7', title: "Kebijakan publik dan pertumbuhan ekonomi", sub: "kebijakan yang meningkatkan kapasitas",
    body: `
      <p class="lede">Kebijakan yang meningkatkan produktivitas, atau insentif untuk bekerja, menabung, dan berinvestasi, menggeser LRAS ke kanan. Kebijakan ini sering disebut kebijakan <b>sisi penawaran</b>.</p>
      <ul>
        <li><b>Investasi modal manusia</b>: pendidikan publik, pelatihan kerja, bantuan biaya pendidikan.</li>
        <li><b>Infrastruktur</b>: jalan, pelabuhan, internet pita lebar, jaringan listrik: modal publik yang membuat modal swasta lebih produktif.</li>
        <li><b>Penelitian dan pengembangan</b>: penelitian publik, serta subsidi atau kredit pajak untuk penelitian swasta.</li>
        <li><b>Insentif untuk menabung dan berinvestasi</b>: pajak yang lebih rendah atas tabungan atau investasi, <b>kredit pajak investasi</b>; tarif pajak marginal yang lebih rendah atas pendapatan, untuk menaikkan imbalan bekerja (seberapa besar efeknya masih diperdebatkan).</li>
        <li><b>Institusi</b>: hak milik yang terjamin, kontrak yang dapat ditegakkan, dan aturan yang stabil, yang membuat investasi jangka panjang layak dilakukan.</li>
      </ul>
      <p>Kebijakan seperti ini bekerja pada kedua sisi model. Pada gambar, pengeluaran itu sendiri lebih dulu menaikkan AD (biru): output naik ke ${d(M.POL1.y)} dan tingkat harga ke ${M.POL1.p}, di atas kesempatan kerja penuh. Saat modal, keterampilan, dan teknologi baru mulai dipakai, LRAS dan SRAS bergeser ke kanan sebesar ${d(M.POL.dyf)}, dan perekonomian menetap di ${d(M.POL2.y)} dengan tingkat harga kembali ke ${M.POL2.p}.</p>
      <p>Itulah perbedaannya dengan kebijakan sisi permintaan: menggeser AD saja menaikkan output dalam jangka pendek dan hanya menaikkan harga dalam jangka panjang. Menggeser LRAS menaikkan output untuk selamanya, dan bisa tanpa inflasi.</p>
      <p>Kebijakan ada biayanya: pajak untuk membayarnya sekarang, atau pinjaman yang dapat menggusur investasi swasta (5.5). Apakah suatu kebijakan secara keseluruhan menaikkan pertumbuhan bergantung pada seberapa produktif hal yang dibiayainya.</p>`,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "Permintaan dulu, lalu kapasitas",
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
const eqFacts = q => [["PDB riil", d(q.y)], ["tingkat harga", q.p.toFixed(1)], ["kesenjangan output", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["inflasi yang diharapkan", pc(p.pe, 1)]];
const asText = "SRAS miring ke atas: dengan upah nominal tetap untuk sementara waktu, harga yang lebih tinggi membuat lebih banyak output menguntungkan. LRAS vertikal pada output kesempatan kerja penuh: dalam jangka panjang, output ditentukan oleh sumber daya dan teknologi.";
export const PLATES = {
  ms: { text: "Jumlah uang beredar, ditetapkan oleh bank sentral. Pembelian obligasi di pasar terbuka menambah cadangan bank, dan jumlah uang beredar naik: MS bergeser ke kanan.", facts: s => { const c = ch(s); return [["jumlah uang beredar", d(c.m)], ["suku bunga", pc(c.i, 2)]]; } },
  md: { text: "Permintaan uang: jumlah uang yang ingin dipegang orang. Suku bunga nominal yang lebih tinggi membuat memegang uang lebih mahal, sehingga uang yang dipegang lebih sedikit.", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "Permintaan investasi: perusahaan berinvestasi pada proyek yang menghasilkan lebih dari suku bunga. Suku bunga yang lebih rendah membuat lebih banyak proyek layak dijalankan.", facts: s => { const c = ch(s); return [["tarif yang dihadapi", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "Suku bunga yang terbentuk di pasar uang adalah suku bunga yang dihadapi perusahaan saat meminjam untuk berinvestasi: inilah yang membawa kebijakan moneter ke pengeluaran.", facts: s => [["suku bunga", pc(ch(s).i, 2)]] },
  ad: { text: "Permintaan agregat. Investasi yang lebih besar, dilipatgandakan melalui konsumsi, menggeser AD ke kanan sebesar perubahan pengeluaran dikali pengganda.", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["pergeseran penuh", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["output pada kesempatan kerja penuh", d(EC.yf)]] },
  gapL: { text: "Kesenjangan resesi: output di bawah kesempatan kerja penuh. Kebijakan fiskal atau moneter ekspansif menggeser AD ke kanan.", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["output pada kesempatan kerja penuh", d(EC.yf)]] },
  gapR: { text: "Kesenjangan inflasi: output di atas kesempatan kerja penuh, harga naik. Kebijakan kontraktif menggeser AD ke kiri.", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["output pada kesempatan kerja penuh", d(EC.yf)]] },
  philAD: { text: "AD bergeser ke kanan dan ke kiri: apa yang dilakukan kebijakan ekspansif dan kontraktif dalam jangka pendek.", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["output pada kesempatan kerja penuh", d(EC.yf)]] },
  philSRPC: { text: "Kurva Phillips jangka pendek, untuk laju inflasi ekspektasi tertentu. Perubahan AD menggerakkan perekonomian di sepanjang kurva ini.", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "Kurva Phillips jangka panjang: vertikal pada tingkat pengangguran alamiah, saat perekonomian berada pada output kesempatan kerja penuh.", facts: () => [["tingkat alamiah", pc(EC.un)]] },
  expectAD: { text: "AD: ke kanan dari A ke B, kembali dari C ke D.", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "SRAS bergeser ke kiri saat pekerja dan perusahaan mulai mengharapkan harga yang lebih tinggi (B → C), dan kembali ke kanan saat ekspektasi turun (D → A). Garis abu-abu menunjukkan posisi awalnya.", facts: s => [['point', ex(s).at], ["tingkat harga", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "SRPC bergeser ke atas saat inflasi ekspektasi naik dan ke bawah saat turun. Kurva ini memotong LRPC pada tingkat inflasi ekspektasi.", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "Vertikal pada tingkat pengangguran alamiah: dalam jangka panjang, pengangguran kembali ke sini berapa pun laju inflasinya.", facts: () => [["tingkat alamiah", pc(EC.un)]] },
  mv: { text: "Uang dikali velositas: total yang dibelanjakan untuk barang akhir dalam setahun. Lebar M, tinggi V.", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "Tingkat harga dikali output riil: PDB nominal. Lebar Q, tinggi P. Luasnya selalu sama dengan M × V.", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "Persamaan kuantitas dalam laju pertumbuhan: %ΔM + %ΔV ≈ %ΔP + %ΔY.", facts: () => [["pertumbuhan uang", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["pertumbuhan riil", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "Saldo anggaran tiap tahun: defisit (pengeluaran melebihi penerimaan) atau, pada satu tahun, surplus. Berupa aliran, diukur per tahun.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["defisit, semua tahun", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "Utang nasional: stok obligasi pemerintah yang beredar, jumlah defisit masa lalu dikurangi surplus.", facts: s => [["utang saat ini", d(db(s).debt)], ["di awal", d(D.d0)], ["setelah 8 tahun", d(M.DEBT_END)]] },
  year: { text: "Pinjaman tahun ini, yang ditambahkan ke utang. Surplus melunasi sebagian darinya.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "semua tahun termasuk"]]; } },
  lf: { text: "Permintaan dana pinjaman: peminjam swasta, ditambah pemerintah saat mengalami defisit. Pinjaman pemerintah menggeser permintaan ke kanan.", facts: s => { const c = cr(s); return [["pinjaman pemerintah", d(c.b)], ["suku bunga riil", pc(c.r, 2)], ["dana yang dipinjamkan", d(c.q)]]; } },
  lfS: { text: "Penawaran dana pinjaman: tabungan. Lebih banyak ditabung dan dipinjamkan pada suku bunga riil yang lebih tinggi.", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "Permintaan investasi swasta. Pada suku bunga riil yang lebih tinggi, perusahaan meminjam lebih sedikit: investasi tergusur.", facts: s => { const c = cr(s); return [["investasi swasta", d(c.inv)], ["tergeser (crowding out)", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "Suku bunga riil, sama untuk setiap peminjam di pasar.", facts: s => [["suku bunga riil", pc(cr(s).r, 2)]] },
  paths: { text: "Output potensial selama 20 tahun, ilustrasi: abu-abu tanpa defisit, merah dengan investasi yang tergusur olehnya.", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`setelah ${M.LF.years} tahun`, d(M.pathY(c.b, M.LF.years))], ["tanpa defisit", d(Y20a)]]; } },
  ppc: { text: "Kurva kemungkinan produksi: jumlah terbanyak barang modal dan barang konsumsi yang dapat dibuat perekonomian. Pertumbuhan mendorongnya ke luar.", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "Tiga sumber pertumbuhan, ditambahkan satu per satu: modal fisik, modal manusia, teknologi.", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "Penawaran agregat jangka panjang, vertikal pada output potensial. Pertumbuhan menggesernya ke kanan.", facts: s => [["output potensial", d(EC.yf * gr(s).k)]] },
  slow: { text: `Pertumbuhan ${M.R70.g[0]}% per tahun: berlipat dua dalam sekitar ${M.rule70(M.R70.g[0]).toFixed(0)} tahun.`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `Pertumbuhan ${M.R70.g[1]}% per tahun: berlipat dua dalam sekitar ${M.rule70(M.R70.g[1]).toFixed(0)} tahun.`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `Pertumbuhan ${M.R70.g[2]}% per tahun: berlipat dua dalam sekitar ${M.rule70(M.R70.g[2]).toFixed(0)} tahun.`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "Tahun-tahun yang telah berlalu: tiap kurva adalah PDB riil per kapita, sebagai kelipatan dari nilai awalnya.", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "AD, dinaikkan lebih dulu oleh pengeluaran untuk jalan, sekolah, dan penelitian.", facts: s => eqFacts(po(s)) },
  polAS: { text: "LRAS dan SRAS, bergeser ke kanan saat modal, keterampilan, dan teknologi baru menaikkan kapasitas. Garis abu-abu menunjukkan posisi awalnya.", facts: s => { const p = po(s); return [["output potensial", d(p.yf)], ["PDB riil", d(p.y)], ["tingkat harga", p.p.toFixed(1)]]; } },
};
