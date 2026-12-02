// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>total</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "laba atau surplus"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "jual diam-diam" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>total</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "siapa yang memutuskan", "pemilik menanggung secara pribadi?", "akses ke pendanaan"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "harga per tutup", "tingkat cacat", "waktu tunggu", "risiko utama"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "botol per hari", "sebulan", "biaya per botol"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Bisnis, persaingan, dan ide baru", sub: "dari masalah menjadi usaha",
    body: `
      <p class="lede">Setiap bisnis, dari toko lingkungan sekitar hingga korporasi global, bermula dari sebuah ide dan bertahan hanya dengan menjual produk yang memecahkan masalah pelanggan, memenuhi kebutuhan mereka, atau memuaskan keinginan mereka.</p>
      <p>Bab ini mengikuti jalur itu: apa itu bisnis dan bagaimana ia menciptakan nilai; bagaimana pasar bekerja dan bagaimana bisnis bersaing di dalamnya; kekuatan dari luar yang membuat sebuah pasar menarik atau berisiko; dari mana ide baru berasal dan bagaimana diuji; visi, tujuan, dan etika yang memandu keputusan; bagaimana bisnis diorganisasi; dan bagaimana bisnis membuat serta mengantarkan produknya.</p>
      <p><b>Business Canvas Project</b> dalam kursus ini, yang disusun sepanjang Unit 1–4, meminta Anda mengembangkan ide produk Anda sendiri melalui enam komponen: ${M.CANVAS.slice(0, -1).join(', ').toLowerCase()} dan ${M.CANVAS.at(-1).toLowerCase()}. Gambar menjatuhkan tujuh hasil kerja Unit 1 ke kanvas, satu per satu. Pada hari ujian, soal esai pertama meminta Anda mempresentasikan produk itu dan membelanya dengan bukti Anda sendiri.</p>
      <p>Sebuah contoh berjalan menyertai bab ini: <b>${K}</b>, sebuah startup hipotetis yang membuat botol air isolasi anti bocor untuk pelajar.</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "Business Canvas, Unit 1",
  },
  {
    kicker: '1.1', title: "Apa itu bisnis?", sub: "pelanggan, konsumen, dan kecocokan masalah-solusi",
    body: `
      <p class="lede"><b>Bisnis</b> adalah organisasi yang memproduksi dan mendistribusikan <b>produk</b>: barang, jasa, atau keduanya. Bisnis dapat berukuran berapa pun, diukur dari jangkauan geografisnya, jumlah karyawannya, atau pendapatannya, dan dapat melayani pelanggan secara langsung atau secara virtual.</p>
      <p><b>Pelanggan</b> adalah individu atau bisnis yang membeli barang atau jasa. <b>Konsumen</b> adalah individu yang menggunakannya, terlepas dari apakah ia yang membelinya. Pada gambar, ${M.BUYER.customer} membeli botol ${K} dan ${M.BUYER.consumer} membawanya ke sekolah: orang tua adalah pelanggan, anak adalah konsumen.</p>
      <p>Bisnis mencari masalah, kebutuhan, dan keinginan pelanggan, yang disebut <b>peluang pasar</b>, lalu mengembangkan barang dan jasa untuk menjawabnya. Produk yang menjawab peluang itu mencapai <b>kecocokan masalah-solusi</b>.</p>
      <p>Tidak ada bisnis yang dapat memuaskan setiap calon pelanggan. Bisnis harus memilih masalah, kebutuhan, dan keinginan mana yang menjadi fokus, dan pelanggan mana yang dilayani. ${K} menimbang tiga kelompok:</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? " (kelompok yang dipilihnya)" : ''};</li>`).join('')}</ul>
      <p>Perusahaan memilih yang pertama, yang masalahnya dipecahkan oleh tutup anti bocornya, dan membiarkan yang lain bagi pesaing.</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "Memilih siapa yang dilayani",
  },
  {
    kicker: '1.1', title: "Penciptaan nilai dan penangkapan nilai", sub: "nilai guna, harga, dan biaya",
    body: `
      <p class="lede"><b>Nilai</b> adalah nilai guna atau manfaat sebuah produk bagi pelanggannya. Menciptakannya dan menangkapnya adalah dua hal yang berbeda.</p>
      <p><b>Penciptaan nilai</b> terjadi ketika bisnis menyediakan produk yang menjawab masalah, kebutuhan, dan keinginan pelanggan. Pelajar yang bukunya tetap kering mendapatkan sesuatu yang layak dibayar.</p>
      <p><b>Penangkapan nilai</b> terjadi ketika bisnis dapat membebankan harga yang lebih tinggi kepada pelanggan daripada biaya memproduksi produk itu. Gambar menumpuk satu botol ${K} (angka hipotetis):</p>
      <ul>
        <li>biaya produksinya ${$(M.VAL.cost)} (abu-abu);</li>
        <li>dijual seharga ${$(M.VAL.price)}, sehingga bisnis menangkap ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b> per botol (merah);</li>
        <li>pelanggan tipikal menilainya senilai ${$(M.VAL.worth)}, sehingga pelanggan menyimpan ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)} nilai di atas harganya (biru).</li>
      </ul>
      <p>Bisnis dapat menciptakan nilai namun gagal menangkapnya: produk yang disukai pelanggan tetapi biaya pembuatannya lebih besar daripada yang mau mereka bayar menciptakan nilai tetapi tidak menangkap apa pun. Menaikkan harga menangkap lebih banyak, tetapi hanya selama pelanggan masih menilai produk itu lebih berharga daripada biayanya bagi mereka.</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "Nilai satu botol",
  },
  {
    kicker: '1.2', title: "Pasar dan harga pasar", sub: "pembeli dan penjual dalam pertukaran sukarela",
    body: `
      <p class="lede">Bisnis beroperasi di dalam <b>pasar</b>, yang dapat bersifat lokal, regional, atau global. Pasar adalah ruang fisik atau virtual mana pun tempat bisnis (penjual) berinteraksi dengan pelanggan mereka (pembeli).</p>
      <p>Pertukaran di pasar bersifat <b>sukarela</b>: tak seorang pun harus membeli atau menjual. Setiap transaksi menghasilkan <b>pendapatan</b> bagi penjual dan menciptakan nilai bagi pembeli, yang mendapatkan produk yang mereka butuhkan atau inginkan.</p>
      <p>Penjual mencari harga lebih tinggi, untuk memperoleh laba; pembeli mencari harga lebih rendah, untuk berhemat. Dalam <b>pasar kompetitif</b> kedua tekanan ini bertemu, dan cenderung membentuk <b>harga pasar yang berlaku</b>.</p>
      <p>Gambar ini adalah pasar petani hipotetis untuk keranjang stroberi. Penjual membuka dengan harga ${M.ASKS.map(a => $(a)).join(', ')}; pembeli membuka dengan penawaran ${M.OFFERS.map(a => $(a)).join(', ')}. Penjual yang meminta harga jauh di atas yang lain tidak menjual apa-apa, dan pembeli yang menawar jauh di bawah yang lain tidak membeli apa-apa, sehingga harga tawaran turun dan penawaran naik sampai transaksi terjadi sekitar <b>${$(M.PRICE)}</b>.</p>
      <p>Ilmu ekonomi menggambarkan pertemuan ini sebagai kurva penawaran dan permintaan; menggambar grafik itu di luar cakupan ujian ini, yang meminta Anda menjelaskan interaksinya dengan kata-kata.</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "Sebuah harga terbentuk",
  },
  {
    kicker: '1.2', title: "Keunggulan kompetitif", sub: "seberapa kompetitif pasar, dan bagaimana perusahaan menang di dalamnya",
    body: `
      <p class="lede"><b>Keunggulan kompetitif</b> adalah kemampuan mengungguli <b>pesaing</b> (bisnis lain di pasar yang sama). Keunggulan ini menghasilkan <b>pangsa pasar</b> yang lebih besar dan berpotensi laba yang lebih besar.</p>
      <p>Pasar berbeda dalam seberapa kompetitifnya, bergantung pada jumlah bisnis dan produk pesaing, seberapa jauh bisnis menciptakan <b>produk yang terdiferensiasi</b> (dengan ciri pembeda), dan seberapa mudah pesaing menawarkan produk yang identik atau serupa dengan harga lebih rendah. Tingkat persaingan itu menentukan strategi yang dipakai bisnis. Gambar mengirim sebuah perusahaan baru ke empat pasar:</p>
      <ul>
        <li><b>Komoditas.</b> Pasar untuk banyak barang pertanian dan komoditas lain cenderung sangat kompetitif: gandum ya gandum. Bisnis di sana mencari keunggulan dengan berproduksi seefisien mungkin, agar dapat menetapkan harga serendah mungkin.</li>
        <li><b>Pesaing yang terdiferensiasi.</b> Ketika produk berbeda, bisnis menunjukkan kepada pelanggan bahwa produk mereka lebih unggul: kualitas lebih tinggi, fitur unik, layanan pelanggan lebih baik, harga lebih rendah, atau pemasaran yang lebih efektif.</li>
        <li><b>Hambatan masuk.</b> Bisnis dapat menciptakan atau memperkuat rintangan yang menyulitkan perusahaan baru untuk bersaing: ${M.BARRIERS.slice(0, -1).join(', ')} dan ${M.BARRIERS.at(-1)}. Paten utilitas AS, misalnya, umumnya berlaku ${M.PATENT_YEARS} tahun sejak tanggal pengajuannya.</li>
        <li><b>Monopoli.</b> Pasar dengan hanya satu bisnis yang memproduksi barang atau jasa unik tidak memiliki persaingan. Monopoli tidak perlu bersaing untuk mendapatkan pelanggan, dan dapat mempertahankan posisi itu dengan menjaga hambatan masuknya.</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "Empat pasar, satu pendatang baru",
  },
  {
    kicker: '1.3', title: "Faktor PESTEL", sub: "enam kekuatan luar pada setiap bisnis",
    body: `
      <p class="lede"><b>Faktor PESTEL</b> adalah kekuatan politik, ekonomi, sosial, teknologi, lingkungan, dan hukum yang membentuk lanskap bisnis dan menentukan jenis bisnis apa yang layak di sebuah pasar. Gambar menekan ${K} dengan masing-masing faktor secara bergantian, biru sebagai peluang dan merah sebagai ancaman.</p>
      <ul>
        <li><b>Politik</b>: kebijakan dan dinamika politik seperti kebijakan perdagangan, pajak dan subsidi, mandat, larangan, dan stabilitas politik. Faktor ini mendorong sebagian kegiatan dan menghambat yang lain: subsidi dan mandat mendukung suatu kegiatan, larangan membatasinya, dan pajak membiayai pemerintah serta dapat pula membatasi hal yang dikenai pajak. (${cap(M.PESTEL[0].ex)}.)</li>
        <li><b>Ekonomi</b>: stabilitas ekonomi, pendapatan rumah tangga, inflasi, pengangguran, dan suku bunga. Stabilitas dan kinerja ekonomi menentukan seberapa banyak konsumen, bisnis, dan pemerintah membelanjakan uang, dan untuk apa. Kebanyakan bisnis berjalan paling baik dalam ekonomi yang kuat dan stabil, tetapi sebagian justru berkembang dengan memenuhi kebutuhan di masa ekonomi lemah, seperti toko diskon dan bengkel reparasi. (${cap(M.PESTEL[1].ex)}.)</li>
        <li><b>Sosial</b>: tren dalam masyarakat dan budaya, seperti demografi, norma budaya, tren gaya hidup, dan pertumbuhan penduduk. Bisnis konsumen bertahan dengan memenuhi kebutuhan dan keinginan yang dibentuk oleh tren ini. (${cap(M.PESTEL[2].ex)}.)</li>
        <li><b>Teknologi</b>: akses internet, produksi otomatis, dan kecepatan inovasi. Sistem untuk produksi, distribusi, dan komunikasi dengan pelanggan bergantung pada teknologi yang tersedia. (${cap(M.PESTEL[3].ex)}.)</li>
        <li><b>Lingkungan</b>: geografi, akses ke sumber daya terbarukan dan tak terbarukan, kebijakan pengelolaan limbah, dan pandangan konsumen tentang lingkungan. Iklim, sumber daya, dan bencana alam dapat membatasi produksi dan distribusi, dan pandangan pelanggan membentuk apa yang mereka beli. (${cap(M.PESTEL[4].ex)}.)</li>
        <li><b>Hukum</b>: undang-undang ketenagakerjaan, perlindungan konsumen, kesehatan dan keselamatan, lingkungan, kekayaan intelektual, dan antimonopoli. Hukum mengubah biaya operasional dan menentukan apakah beberapa kegiatan sah sama sekali. (${cap(M.PESTEL[5].ex)}.)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "Enam kekuatan pada satu bisnis",
  },
  {
    kicker: '1.3', title: "Mengevaluasi pasar dengan PESTEL", sub: "daya tarik, risiko, dan karier",
    body: `
      <p class="lede">Bisnis mengevaluasi peluang pasar dengan <b>kerangka PESTEL</b>: bisnis mengidentifikasi faktor yang penting bagi produk atau idenya dan menilai bagaimana masing-masing membuat pasar lebih menarik atau lebih berisiko.</p>
      <p>Bisnis lebih mungkin memasuki pasar yang faktor PESTEL-nya cocok dengan model bisnisnya: sumber daya dan proses produksinya serta calon pelanggannya. Bisnis teknologi mencari internet berkecepatan tinggi yang murah dan listrik; restoran farm-to-table mencari pelanggan yang menghargai pangan hasil tani lokal. Gambar memberi skor pada dua kota hipotetis untuk restoran semacam itu, dari −2 (risiko) sampai +2 (menarik):</p>
      ${scoreTable}
      <p>${M.TOWNS[0]} mencetak ${sgn(M.TOTAL[0])} melawan ${sgn(M.TOTAL[1])} milik ${M.TOWNS[1]}: pelanggan yang lebih kaya di ${M.TOWNS[1]} kurang penting bagi restoran ini daripada pertanian terdekat dan pengunjung yang menginginkan makanan lokal. Bisnis yang berbeda akan menimbang kedua kota yang sama secara berbeda.</p>
      <p>Faktor-faktor itu juga membentuk <b>karier</b>. Pekerjaan yang tersedia di suatu tempat bergantung pada bisnis apa yang layak di sana. Dan ketika faktor PESTEL berubah, lanskap dan pekerjaan ikut berubah: sebagian karyawan diberhentikan saat resesi ekonomi. Perubahan juga dapat menjatuhkan bisnis yang sudah ada di sebuah pasar, dengan mengubah apa yang dibutuhkan, diinginkan, atau mampu dibeli pelanggannya, sistem produksi dan distribusi yang diandalkannya, atau akses ke sumber dayanya.</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "Sebuah kartu skor PESTEL",
  },
  {
    kicker: '1.4', title: "Dari mana ide bisnis berasal", sub: "wirausahawan, risiko, dan imbalan",
    body: `
      <p class="lede"><b>Wirausahawan</b> adalah orang yang mengembangkan bisnis baru dan menanggung risiko serta potensi imbalannya.</p>
      <p>Wirausahawan dan bisnis yang sudah ada menghasilkan ide produk baru dengan beberapa cara: mengamati, mewawancarai, dan menyurvei calon pelanggan untuk menemukan kebutuhan; berinvestasi dalam riset pasar dan teknis untuk menemukan celah di pasar; dan mengembangkan kapabilitas baru lewat eksperimen.</p>
      <p>Membawa produk baru ke pasar itu <b>berisiko</b>. Itu membutuhkan sumber daya keuangan, fisik, dan manusia, yang semuanya memakan biaya, dan tak ada jaminan produk itu akan menghasilkan pendapatan cukup untuk menutup biaya itu, apalagi laba. Peluncuran ${K} (hipotetis) membutuhkan:</p>
      <ul>${M.LAUNCH.map(r => `<li>sumber daya <b>${r.k}</b>: ${r.what}, ${$(r.v)};</li>`).join('')}</ul>
      <p>Itu ${$(M.FIXED)} sebelum penjualan pertama. Setiap botol yang dijual seharga ${$(M.VAL.price)} menyisakan ${$(M.MARGIN)} setelah biaya produksi ${$(M.VAL.cost)}, sehingga ${M.COVER} botol harus terjual hanya untuk menutup biaya peluncuran. Gambar menjalankan dua tahun pertama: menjual ${M.CASES[0].units} botol menghasilkan laba ${$(M.result(M.CASES[0].units))}; menjual ${M.CASES[1].units} membuat bisnis kekurangan ${$(-M.result(M.CASES[1].units))}.</p>
      <p>Mengapa mengambil risiko? Potensi memperoleh ${M.INCENTIVES[0]}, ${M.INCENTIVES[1]}, atau ${M.INCENTIVES[2]}.</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "Biaya peluncuran dibandingkan penjualan",
  },
  {
    kicker: '1.4', title: "Design thinking", sub: "validasi masalahnya, lalu produknya",
    body: `
      <p class="lede"><b>Proses design thinking kewirausahaan</b> dimulai dari pelanggan, bukan dari produk. Token pada gambar mengelilingi lingkaran itu satu kali.</p>
      <ol>
        <li><b>Mengidentifikasi dan memvalidasi masalah.</b> Amati, wawancarai, atau survei calon pelanggan. Validasi di sini berarti mengumpulkan bukti bahwa masalah, kebutuhan, atau keinginan itu ada, dapat didefinisikan dengan jelas, dan dialami oleh banyak calon pelanggan. Pendiri ${K} mewawancarai ${M.INTERVIEW.n} pelajar yang membawa botol di ransel; ${M.INTERVIEW.yes} (${pc(M.share(M.INTERVIEW))}) pernah mengalami satu kali kebocoran dalam sebulan terakhir, lebih dari ${pc(M.INTERVIEW.bar)} yang diminta hipotesisnya.</li>
        <li><b>Mengembangkan solusi.</b> Lakukan brainstorming, buat sketsa, dan buat prototipe ide produk.</li>
        <li><b>Memvalidasi ide</b> dengan mengumpulkan umpan balik awal atas <b>produk minimum yang layak</b> (MVP): versi paling sederhana dari ide itu, hanya dengan fitur intinya. Bisa berupa sketsa, deskripsi, atau model. Kestrel menunjukkan ${M.MVP.what} kepada ${M.MVP.n} pelajar; ${M.MVP.yes} (${pc(M.share(M.MVP))}) mengatakan akan membelinya seharga ${$(M.VAL.price)}, di atas ${pc(M.MVP.bar)} yang diharapkan.</li>
      </ol>
      <p>Setiap langkah adalah <b>uji hipotesis</b>: sebuah klaim, bukti yang dikumpulkan, dan sebuah keputusan. Seandainya kurang dari ${pc(M.INTERVIEW.bar)} melaporkan kebocoran, masalahnya tidak akan tervalidasi, dan sang pendiri akan kembali ke awal lingkaran. Business Canvas Project meminta bukti yang sama, dan ujian meminta Anda menjelaskannya.</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "Lingkaran design thinking",
  },
  {
    kicker: '1.5', title: "Nilai, kompetensi, visi, dan misi", sub: "apa yang memandu pilihan bisnis",
    body: `
      <p class="lede"><b>Nilai inti</b> adalah keyakinan dan prinsip mendasar yang memandu tindakan seseorang atau bisnis: misalnya ${M.VALUES.join(', ')}. Bisnis mengomunikasikannya untuk menyelaraskan karyawan pada tujuan bersama dan mengarahkan para pengambil keputusan ke tindakan yang sesuai dengan keyakinan itu.</p>
      <p><b>Kompetensi inti</b> adalah kapabilitas, keterampilan, dan keahlian yang memungkinkan seseorang atau bisnis mengungguli pesaing dan meraih keunggulan kompetitif: misalnya ${M.COMPETENCIES.join(', ')}. Bisnis mempertimbangkannya ketika memutuskan peluang mana yang dikejar dan bagaimana mengalokasikan sumber daya untuk memenuhi kebutuhan pelanggan. Pada gambar, ${K}, yang kuat dalam ${M.COMPETENCIES[M.OWN[0]]} dan ${M.COMPETENCIES[M.OWN[1]]}, membuka pintu-pintu yang memanfaatkannya dan melewatkan ${M.OPPS[1].k}.</p>
      <p>Orang melakukan hal yang sama: nilai dan kompetensi Anda sendiri membentuk pendidikan, karier, dan pekerjaan yang Anda kejar.</p>
      <p><b>Pernyataan visi</b> adalah deskripsi ringkas tentang nilai inti dan aspirasi bisnis. <b>Pernyataan misi</b> menjelaskan apa yang dilakukan bisnis dan bagaimana ia akan mencapai tujuan jangka panjangnya. Milik Kestrel (hipotetis):</p>
      <ul><li>Visi: “${M.VISION}”</li><li>Misi: “${M.MISSION}”</li></ul>
      <p>Kedua pernyataan itu memberi tahu karyawan dan manajer tujuan jangka panjang dan nilai yang harus memandu keputusan mereka, sehingga mereka memiliki tujuan bersama. Keduanya juga memberi tahu calon pelanggan dan investor apa yang diperjuangkan bisnis itu.</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "Nilai, kompetensi, peluang",
  },
  {
    kicker: '1.5', title: "Tujuan: laba dan misi", sub: "bisnis, perusahaan sosial, nirlaba",
    body: `
      <p class="lede">Bisnis berupaya mencapai dan meningkatkan laba, memenuhi misi dan tujuan yang dinyatakannya, serta tetap kompetitif dan layak dalam jangka panjang. Laba adalah pendapatan dikurangi biaya, sehingga bisnis memperbaikinya dengan menaikkan pendapatan, memangkas biaya, atau keduanya.</p>
      <p>Gambar membandingkan tiga organisasi selama satu tahun (angka hipotetis):</p>
      ${orgTable}
      <ul>
        <li><b>Sebuah bisnis</b> menyimpan labanya untuk para pemiliknya. Ketika ${K} memangkas biayanya sebesar ${$(M.LIFT)}, labanya naik dari ${$(M.PROFIT[0])} menjadi ${$(M.PROFIT[0] + M.LIFT)}; menaikkan pendapatan dengan jumlah yang sama akan memberi hasil yang sama.</li>
        <li><b>Sebuah perusahaan sosial</b> menghasilkan laba sambil mengejar tujuan sosial. Dampaknya pada tantangan sosial dapat datang melalui produknya, operasinya, atau model keuangannya: di sini, ${M.ORGS[1].who}.</li>
        <li><b>Organisasi nirlaba</b> melayani kepentingan publik, bukan mencari laba untuk pemilik. Menurut hukum, setiap surplus (pendapatan di atas biaya) harus diinvestasikan kembali dalam organisasi. Nirlaba sering mengandalkan hibah dan donasi: ${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')} menyusun ${$(M.ORGS[2].rev)} milik bank makanan ini.</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "Tiga jenis tujuan",
  },
  {
    kicker: '1.6', title: "Etika bisnis", sub: "mendorong perilaku etis; menghadapi dilema",
    body: `
      <p class="lede">Perilaku tidak etis, seperti memalsukan atau menyembunyikan informasi, menyalahgunakan properti perusahaan, atau merugikan karyawan atau pelanggan, dapat terjadi di setiap tingkat bisnis. <b>Struktur insentif</b> dapat menggoda orang untuk meraih keuntungan bagi diri sendiri secara tidak etis: bonus yang hanya dibayar untuk penjualan dapat menghargai penyembunyian cacat produk.</p>
      <p>Bisnis mendorong perilaku etis dengan <b>kode etik</b>, pelatihan pedoman etika, konsekuensi internal bagi pelanggaran etika, dan pemimpin yang menjadi teladan perilaku etis. Praktik etis juga menarik pelanggan dan karyawan dan membangun loyalitas merek, dan cara bisnis menanggapi perilaku tidak etis atau sebuah dilema memengaruhi hubungannya dengan pelanggan dan karyawan, citra publiknya, dan labanya.</p>
      <p><b>Dilema etika</b> muncul ketika sebuah nilai inti seperti transparansi, keadilan, atau empati bertentangan dengan nilai lain atau dengan tujuan bisnis. ${K} (hipotetis) menemukan bahwa 1 dari ${1 / M.LIDS.bad} tutup dalam satu batch ${M.LIDS.n.toLocaleString('en-US')} tutup cacat: sekitar ${M.BAD} botol akan bocor. Mengganti setiap tutup akan memakan biaya ${$(M.RECALL)}.</p>
      <p>Para pemimpin menimbang dampak setiap tanggapan pada <b>pemangku kepentingan internal</b> (orang yang terlibat langsung dalam operasi, keputusan, dan hasil bisnis: pemilik, manajer, karyawan) dan <b>pemangku kepentingan eksternal</b> (orang di luarnya yang berkepentingan atas keputusannya: pelanggan, lembaga pemerintah, anggota masyarakat), serta pada reputasi dan budayanya. Salah satu pendekatan adalah menimbang manfaat dan biaya bagi setiap kelompok lalu memilih tanggapan dengan total manfaat terbesar atau total kerugian terkecil:</p>
      ${ethicsTable}
      <p>Pendekatan lain adalah memilih tanggapan yang paling sesuai dengan visi dan tujuan bisnis. Di sini keduanya menunjuk ke penarikan kembali.</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "Menimbang sebuah dilema",
  },
  {
    kicker: '1.7', title: "Bentuk organisasi bisnis", sub: "kendali, tanggung jawab hukum, dan pendanaan",
    body: `
      <p class="lede">Jenis utama organisasi bisnis adalah <b>usaha perseorangan</b>, <b>persekutuan (partnership)</b>, <b>perseroan terbatas</b> (LLC), dan <b>korporasi</b>.</p>
      ${formTable}
      <ul>
        <li>Bila diorganisasi sebagai usaha perseorangan, persekutuan, atau LLC, pemilik tetap memegang kendali atas keputusan dan laba. Namun bisnis-bisnis ini memiliki akses pendanaan yang lebih kecil, yang dapat membatasi seberapa jauh mereka tumbuh.</li>
        <li>Pemilik usaha perseorangan dan mitra persekutuan <b>menanggung secara pribadi</b> semua utang dan kewajiban bisnis: kreditor dapat menuntut tabungan dan harta pribadi mereka. Berorganisasi sebagai LLC menghindari tanggung jawab pribadi itu. Pada gambar, sebuah utang (merah) mencapai para pemilik kecuali perisai tanggung jawab terbatas (biru) menghentikannya.</li>
        <li>Ketika bisnis menjadi korporasi, para pemiliknya menyerahkan kendali atas keputusan kepada <b>pemegang saham</b> dan <b>dewan direksi</b> yang dipilih. Korporasi biasanya memiliki akses pendanaan terbesar dan ruang tumbuh terluas, dan perusahaan itu sendiri, bukan para pemiliknya secara perorangan, yang mengendalikan laba dan bertanggung jawab atas utangnya.</li>
      </ul>
      <p>Pemilik usaha perseorangan, persekutuan, atau LLC memperoleh penghasilan dari laba bisnis, sehingga menanggung risikonya.</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "Siapa yang menanggung",
  },
  {
    kicker: '1.7', title: "Peran dan departemen", sub: "dari serba merangkap menjadi bagan organisasi",
    body: `
      <p class="lede"><b>Pemilik usaha perseorangan</b> memegang tanggung jawab utama atas setiap bagian bisnis dan dapat memainkan banyak peran: ${M.HATS.join(', ')}. <b>Mitra persekutuan</b> berbagi tanggung jawab itu dan juga memainkan banyak peran, biasanya dibagi menurut kekuatan dan minat masing-masing mitra.</p>
      <p>Seiring bisnis tumbuh, ia membutuhkan lebih banyak karyawan dengan keterampilan khusus, dan banyak yang menata peran ke dalam <b>departemen khusus</b> (atau tim). <b>Pemimpin eksekutif</b> seperti CEO bertanggung jawab atas visi, operasi, strategi, dan kinerja secara keseluruhan; <b>manajer</b> memimpin departemen dan melapor kepada mereka; dan dalam korporasi, para eksekutif melapor kepada dewan direksi dan pemegang saham. Departemen mengembangkan keahlian di bidang fungsionalnya, yang membantu bisnis memenuhi kebutuhan pelanggan secara efisien dan efektif:</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>Lebih tepatnya, penjualan dan pemasaran menarik dan mempertahankan pelanggan; penelitian dan pengembangan berinovasi untuk lebih baik memenuhi kebutuhan mereka; operasional menjalankan proses teknis pembuatan barang atau pengembangan jasa dan menyampaikannya kepada pelanggan; akuntansi memantau kesehatan keuangan; keuangan merekomendasikan strategi untuk meningkatkan kinerja; dan sumber daya manusia memastikan tenaga kerja memiliki pengetahuan, keterampilan, dan kemampuan untuk membuat produk, memasarkannya, menjualnya, dan mengelola uangnya.</p>
      <p>Bisnis dapat <b>mengalihdayakan</b> sebuah fungsi kepada bisnis lain bila itu kemungkinan meningkatkan efisiensi atau memangkas biaya, misalnya ketika tidak memiliki karyawan dengan keterampilan yang tepat atau biaya tenaga kerjanya sendiri tinggi. ${K} mengalihdayakan ${M.OUTSOURCE}.</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "Sebuah organisasi tumbuh",
  },
  {
    kicker: '1.8', title: "Proses produksi", sub: "produksi pengrajin atau massal",
    body: `
      <p class="lede">Bisnis menyiapkan proses untuk memproduksi dan mendistribusikan barang dan jasanya. Bisnis yang membuat barang memilih di antara dua jenis besar.</p>
      <ul>
        <li><b>Proses pengrajin</b> membutuhkan tenaga kerja terampil dan perhatian pada detail.</li>
        <li><b>Proses produksi massal</b> biasanya memakai teknologi, lini perakitan, dan mesin untuk membuat barang dalam jumlah lebih besar.</li>
      </ul>
      <p>Gambar menyandingkan keduanya untuk ${K} (angka hipotetis, dengan ${M.DAYS} hari kerja sebulan):</p>
      ${makeTable}
      <p>Dalam memilih proses, bisnis menimbang prioritas pelanggannya (kualitas, harga, kustomisasi), kompetensi intinya sendiri, dan lanskap persaingan. Pelanggan yang menginginkan hadiah berukir yang unik bisa membayar ${$(M.MAKE[0].cost)} atau lebih untuk botol pengrajin; pelajar yang membandingkan harga daring menginginkan botol seharga ${$(M.VAL.price)} yang dimungkinkan produksi massal, dengan biaya ${$(M.MAKE[1].cost)} per botol.</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "Produksi pengrajin dan massal",
  },
  {
    kicker: '1.8', title: "Rantai pasok", sub: "dari bahan mentah sampai pelanggan",
    body: `
      <p class="lede"><b>Rantai pasok</b> menghubungkan semua pihak yang terlibat dalam memproduksi dan mendistribusikan produk, dari memperoleh bahan mentah hingga mengantarkannya kepada pelanggan akhir. Rantai ini dapat bersifat lokal, regional, atau global.</p>
      <p>Untuk sebuah <b>barang</b>, bahan mentah dan komponen (seperti chip komputer, atau baja dan tutup milik Kestrel) diperoleh dan diangkut ke fasilitas manufaktur, tempat pekerja dan peralatan mengolahnya menjadi barang jadi. Barang itu dapat menuju gudang, lalu pusat distribusi atau toko ritel, lalu pelanggan. Pesanan pada gambar memakan waktu ${M.TRANSIT} hari (hipotetis). Untuk sebuah <b>jasa</b>, bisnis memperoleh karyawan, sumber daya, dan sistem penyampaian yang dibutuhkan untuk menyediakannya secara langsung atau virtual.</p>
      <p>Dalam memilih pemasok, bisnis menimbang biaya, kualitas, efisiensi, kenyamanan, dan risiko. Bencana alam, ketidakstabilan politik, kelangkaan sumber daya, kesalahan produksi, dan reputasi pemasok dapat menunda pengiriman atau menaikkan biaya, mengancam keunggulan kompetitif dan laba: pada gambar, ${M.DELAY.what}, menambah ${M.DELAY.days} hari.</p>
      ${supplierTable}
      <p>Strategi keunggulan kompetitif sebuah perusahaan membentuk rantainya:</p>
      <ul>
        <li><b>Harga rendah</b>: produksi massal dan rantai yang dibangun untuk memangkas biaya, dengan sumber daya yang lebih murah dan proses yang lebih efisien. Sebagian bisnis melakukan <b>penskalaan</b>, membangun rantai baru yang berkapasitas lebih besar atau lebih efisien sehingga pendapatan naik lebih banyak daripada biaya. Lini baru Kestrel menaikkan pendapatan dari ${$(SB.rev)} menjadi ${$(SA.rev)} (naik ${$(SA.rev - SB.rev)}) sementara biaya naik ${$(SA.cost - SB.cost)}.</li>
        <li><b>Kualitas tinggi</b>, lewat produksi pengrajin atau massal: sumber daya dan metode produksi berkualitas tinggi, seperti tingkat cacat Pemasok B yang lebih rendah.</li>
        <li><b>Hambatan masuk</b>: perjanjian eksklusif atau pembatas, seperti pemasok yang tidak boleh menjual komponen kepada pesaing, atau pengecer yang tidak boleh menjual produk pesaing.</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "Rantai pasok sebuah barang",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "Enam komponen Business Canvas Project. Unit 1–4 kursus ini mengisinya, unit demi unit.", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "Hasil kerja Unit 1, masing-masing ditempatkan pada komponennya.", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "Calon pelanggan yang tidak dipilih bisnis untuk dilayani, masing-masing dengan masalahnya sendiri.", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "Pelanggan yang dipilih bisnis: masalah mereka adalah yang dipecahkan produknya.", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `Produk ${M.CO}: botol isolasi anti bocor (hipotetis).`, facts: () => [['price', $(M.VAL.price)], ["biaya produksi", $(M.VAL.cost)]] },
  buyer: { text: "Pelanggan membeli; konsumen menggunakan. Di sini keduanya orang yang berbeda.", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "Biaya bagi bisnis untuk memproduksi satu botol.", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "Nilai yang ditangkap: harga di atas biaya produksi.", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "Nilai yang didapat pelanggan di atas yang dibayarnya.", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "Dolar per botol, ditandai pada biaya, harga, dan nilai.", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "Harga satu keranjang stroberi, naik satu dolar tiap langkah (hipotetis).", facts: () => [] },
  sellers: { text: "Penjual mencari harga lebih tinggi, untuk memperoleh laba.", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "Pembeli mencari harga lebih rendah, untuk berhemat.", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "Harga pasar yang berlaku, tempat tekanan pembeli dan penjual bertemu.", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "Empat pasar, dari yang paling hingga yang paling tidak kompetitif.", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "Hambatan masuk: rintangan yang menyulitkan perusahaan baru untuk bersaing.", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "Sebuah perusahaan baru yang mencoba masuk.", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["sang pendatang baru", m.entry], ["bagaimana perusahaan menang", m.how]]; } },
  firm: { text: `${M.CO}, di dalam lingkungan bisnisnya (hipotetis).`, facts: () => [] },
  factors: { text: "Enam faktor PESTEL, masing-masing kekuatan dari luar bisnis.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "sebuah peluang" : "sebuah ancaman"]]; } },
  push: { text: "Dorongan faktor itu: biru peluang, merah ancaman.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "Peringkat PESTEL sebuah restoran farm-to-table untuk dua kota, −2 sampai +2 (hipotetis).", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "Jumlah dari enam peringkat untuk setiap kota.", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "Yang dibutuhkan peluncuran sebelum penjualan pertama: sumber daya keuangan, fisik, dan manusia.", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `Setiap botol yang terjual menyisakan ${$(M.MARGIN)} untuk biaya peluncuran.`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["menghasilkan", $(c.units * M.MARGIN)]]; } },
  gap: { text: "Selisihnya: laba jika penjualan menutup biaya, kekurangan jika tidak.", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "Proses design thinking: validasi masalah, kembangkan solusi, validasi dengan MVP, dan ulangi lagi jika bukti berkata demikian.", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "Ide, bergerak melalui proses.", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "Hasil setiap uji terhadap persentase yang diminta hipotesisnya (hipotetis).", facts: () => [['problem', `${M.INTERVIEW.yes} dari ${M.INTERVIEW.n} (${pc(M.share(M.INTERVIEW))}); batang ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.yes} dari ${M.MVP.n} (${pc(M.share(M.MVP))}); batang ${pc(M.MVP.bar)}`]] },
  values: { text: "Nilai inti: keyakinan dan prinsip yang memandu tindakan.", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "Kompetensi inti: kapabilitas yang memungkinkan bisnis mengungguli pesaing. Biru: milik Kestrel sendiri.", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "Peluang yang ditimbang bisnis.", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["memanfaatkan", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "tak satu pun kompetensinya"]]; } },
  pointer: { text: "Pilihannya: kejar peluang yang memakai hal terbaik yang dilakukan bisnis.", facts: () => [] },
  revenue: { text: "Pendapatan sepanjang tahun (hipotetis).", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "Biaya sepanjang tahun (hipotetis).", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "Pendapatan di atas biaya: laba bagi pemilik, atau surplus nirlaba, diinvestasikan kembali menurut hukum.", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}, menjadi ${o.to}`]) },
  firm2: { text: `${M.CO}, menghadapi batch yang cacat (hipotetis).`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["biaya penarikan kembali", $(M.RECALL)]] },
  internal: { text: "Pemangku kepentingan internal: terlibat langsung dalam operasi, keputusan, dan hasil bisnis.", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "Pemangku kepentingan eksternal: di luar bisnis, dengan kepentingan atas keputusannya.", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "Manfaat atau kerugian setiap tanggapan bagi setiap kelompok pemangku kepentingan: sebuah penilaian, −3 sampai +3.", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "Total di seluruh pemangku kepentingan: total manfaat terbesar, atau total kerugian terkecil, menang menurut pendekatan ini.", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "Empat jenis utama organisasi bisnis.", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "Para pemilik: satu pemilik usaha perseorangan, mitra, anggota LLC, atau banyak pemegang saham.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "Tanggung jawab terbatas: bisnisnya, bukan pemiliknya, yang menjawab utangnya (LLC dan korporasi).", facts: () => M.FORMS.map(f => [f.k, f.shield ? "tanggung jawab terbatas" : "ditanggung secara pribadi"]) },
  funding: { text: "Akses ke pendanaan: korporasi paling banyak (tinggi hanya ilustrasi).", facts: () => [] },
  debt: { text: "Utang yang dimiliki bisnis, dan sejauh mana klaim kreditor menjangkau.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["menjangkau para pemilik", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "Pemilik usaha perseorangan merangkap setiap peran.", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "Kepemimpinan eksekutif: CEO, bertanggung jawab kepada dewan direksi dan pemegang saham.", facts: () => [] },
  depts: { text: "Departemen khusus, masing-masing dipimpin seorang manajer yang melapor kepada eksekutif.", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "Sebuah fungsi yang diserahkan kepada bisnis lain, demi efisiensi atau biaya lebih rendah.", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "Proses pengrajin: tenaga kerja terampil dan perhatian pada detail (angka hipotetis).", facts: () => [["satu hari", `${M.MAKE[0].per}`], ["biaya per botol", $(M.MAKE[0].cost)]] },
  line: { text: "Produksi massal: teknologi, lini perakitan, dan mesin (angka hipotetis).", facts: () => [["satu hari", M.MAKE[1].per.toLocaleString('en-US')], ["biaya per botol", $(M.MAKE[1].cost)]] },
  stations: { text: "Rantai pasok sebuah barang, dari bahan mentah sampai pelanggan (hari hipotetis).", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "Sebuah pesanan menempuh rantai.", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `terganggu: ${M.TRANSIT + M.DELAY.days} hari` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "Risiko rantai pasok: keterlambatan dan biaya.", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
