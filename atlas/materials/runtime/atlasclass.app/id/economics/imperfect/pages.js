// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} ribu`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(["<i>Q</i> (ribu)", ...T.map(r => r.Q)], [["<i>P</i> ($)", ...T.map(r => r.P)], ["TR ($ ribu)", ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', "laba jangka panjang"], [
  ["persaingan sempurna", 'many', 'identical', 'free', 'zero'], ["persaingan monopolistik", 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', "beberapa", "identik atau terdiferensiasi", "hambatan tinggi", "dapat bertahan"], ['monopoly', 'one', "tanpa substitusi dekat", 'blocked', "dapat bertahan"]]);
const welTable = tbl(["$ ribu", 'competitive', 'monopoly'], [
  ["<i>Q</i>, <i>P</i>", `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ["surplus konsumen", g(M.CS_C), g(M.CS_M)], ["surplus produsen", g(M.PS_C), g(M.PS_M)],
  ["kerugian bobot mati", 0, g(M.DWL)], ["surplus total", g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', "<i>Q</i>", "<i>P</i>", 'ATC', "laba ($ ribu)"], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(["$ ribu", "satu harga", "diskriminasi sempurna"], [
  ["<i>Q</i>", M.QM, M.QC], ["surplus konsumen", g(M.CS_M), 0], ["kerugian bobot mati", g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', "B berkolusi", "B curang"], [["<b>A berkolusi</b>", pay(0, 0), pay(0, 1)], ["<b>A curang</b>", pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Persaingan tidak sempurna", sub: "monopoli, oligopoli, dan permainan",
    body: `
      <p class="lede">Sebagian besar perusahaan bukan penerima harga. Perusahaan yang dapat menetapkan harganya menjual lebih sedikit, menetapkan harga lebih tinggi, dan meninggalkan selisih antara apa yang bersedia dibayar pembeli dan biaya unit terakhir.</p>
      <p>Gambar ini adalah obat hipotetis yang dipatenkan. Pasar kompetitif akan menjual di titik harga sama dengan biaya marjinal: ${M.QC} ribu dosis pada ${usd(M.PC)}. Satu-satunya perusahaan yang diizinkan menjualnya memilih ${M.QM} ribu dosis pada ${usd(M.PM)}. Pembeli kehilangan surplus, perusahaan memperoleh sebagian darinya, dan segitiga merah, senilai ${k(M.DWL)} sebulan, tidak jatuh ke siapa pun: dosis yang dihargai pembeli di atas biayanya, tidak pernah dibuat.</p>
      <p>Segitiga itu adalah tema bab ini. Setiap struktur pasar di sini, <b>monopoli</b>, <b>persaingan monopolistik</b>, dan <b>oligopoli</b>, memaksimalkan laba di titik penerimaan marjinal sama dengan biaya marjinal, seperti perusahaan kompetitif. Tetapi karena masing-masing menghadapi kurva permintaan yang miring ke bawah, harganya berakhir di atas biaya marjinal, dan pasarnya <b>tidak efisien</b>.</p>
      <p>Ini adalah Unit 4 AP Microeconomics, 15–22% dari bagian pilihan ganda, dan menu tetap bagian soal uraian: bersiaplah menggambar monopoli atau pesaing monopolistik, mengarsir laba dan kerugian bobot mati, dan membaca matriks hasil.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: "Surplus yang dihancurkan monopoli",
  },
  {
    kicker: '4.1', title: "Pasar persaingan tidak sempurna", sub: "sedikit penjual, dan hambatan masuk",
    body: `
      <p class="lede">Pasar bersifat <b>persaingan tidak sempurna</b> ketika perusahaan memiliki sedikit kekuasaan atas harga. Dalam pasar produk ada tiga struktur seperti itu: <b>monopoli</b>, <b>oligopoli</b>, dan <b>persaingan monopolistik</b>. Dalam pasar faktor produksi ada <b>monopsoni</b>, satu pembeli tenaga kerja (Bab 5).</p>
      ${structTable}
      <p>Yang menopang kekuatan pasar adalah <b>hambatan masuk</b>, yang menghalangi perusahaan baru bahkan ketika laba tinggi:</p>
      <ul>
        <li><b>Biaya tetap atau biaya awal yang tinggi</b>: pabrik baja, jaringan listrik, atau pesawat jet baru berbiaya miliaran sebelum penjualan pertama.</li>
        <li><b>Hambatan hukum</b>: paten, hak cipta, lisensi, dan waralaba pemerintah. Paten AS berlaku 20 tahun sejak pengajuan.</li>
        <li><b>Kepemilikan eksklusif atas sumber daya kunci</b>: perusahaan yang memiliki satu-satunya tambang suatu mineral.</li>
      </ul>
      <p>Pada gambar perusahaan baru (merah) mencoba setiap pasar secara bergantian. Ia masuk ke dua yang pertama; hambatan menolaknya dari dua yang terakhir. Di tempat ia masuk, masuknya perusahaan menghabiskan laba dalam persaingan dalam jangka panjang; di tempat ia dihalangi, laba dapat bertahan.</p>
      <p>Dua konsekuensi berlaku di sisa bab ini. Masing-masing perusahaan ini harus <b>menurunkan harganya untuk menjual lebih banyak</b> (4.1, berikutnya). Dan ia berakhir menetapkan <b>harga di atas biaya marjinal</b>: pembeli yang menghargai suatu unit lebih dari biaya pembuatannya tidak mendapatkannya, sehingga pasar tidak efisien secara alokatif.</p>`,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: "Empat struktur pasar",
  },
  {
    kicker: '4.1', title: "Penerimaan marjinal", sub: "mengapa ia berada di bawah permintaan",
    body: `
      <p class="lede">Perusahaan yang menghadapi kurva permintaan miring ke bawah harus menurunkan harganya untuk menjual satu unit lagi, dan (menetapkan satu harga untuk semua orang) ia menurunkannya pada setiap unit. Jadi tambahan penerimaan dari satu unit lagi, <b>penerimaan marjinal</b>, lebih kecil daripada harganya.</p>
      <p>Permintaan obat itu adalah <i>P</i> = ${M.D.a} − <i>Q</i> (ribu dosis, dolar per dosis):</p>
      ${mrTable}
      <p>Dari 5 ke 6 ribu dosis, harga turun dari ${usd(M.pd(5))} menjadi ${usd(M.pd(6))}. Perusahaan memperoleh ${k(S5.gain)} dari seribu dosis baru, tetapi kehilangan $1 pada masing-masing dari 5 ribu dosis yang sudah dijualnya, ${k(S5.loss)}: MR = ${S5.gain} − ${S5.loss} = ${S5.mr} ribu dolar untuk seribu dosis itu, ${usd(S5.mr)} per dosis, dibanding harga ${usd(M.pd(6))}. Gambar ini menambahkan unit satu per satu: biru penerimaan unit baru, merah penurunan harga pada semua yang lain.</p>
      <p>Untuk kurva permintaan garis lurus <i>P</i> = <i>a</i> − <i>bQ</i>, kurva MR dimulai dari harga yang sama dan turun <b>dua kali lebih curam</b>: MR = <i>a</i> − 2<i>bQ</i>, di sini ${M.D.a} − 2<i>Q</i>. Ia memotong sumbu kuantitas di tengah jalan menuju titik potong permintaan. (Dalam tabel, setiap MR terletak di antara dua kuantitas: MR unit ke-6 sebesar ${S5.mr} adalah nilai garis pada 5.5.)</p>
      <p>Perusahaan persaingan sempurna adalah pengecualian: ia dapat menjual sebanyak yang ia mau pada harga pasar, sehingga kurva permintaannya datar dan MR = <i>P</i>.</p>`,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: "Penurunan harga pada setiap unit",
  },
  {
    kicker: '4.2', title: "Monopoli", sub: "output di titik MR = MC, harga dari permintaan",
    body: `
      <p class="lede"><b>Monopoli</b> adalah satu-satunya penjual suatu barang tanpa substitusi dekat, dilindungi oleh hambatan masuk. Ia adalah pasar itu sendiri, sehingga menghadapi seluruh kurva permintaan pasar.</p>
      <p>Seperti setiap perusahaan, ia memaksimalkan laba pada kuantitas di titik <b>MR = MC</b>. Di bawah kuantitas itu, satu unit lagi menambah penerimaan lebih besar daripada biaya (MR &gt; MC): buatlah. Di atasnya, unit terakhir berbiaya lebih besar daripada yang dibawanya (MR &lt; MC): jangan. Gambar ini mencoba kuantitas di kedua sisi dan menetap di titik selisih merah menutup.</p>
      <p>Untuk obat itu, MC = ${M.COST.c} + <i>Q</i>. Menetapkan ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i> menghasilkan <i>Q</i> = ${M.QM} ribu dosis. Lalu, langkah yang terlewat oleh siswa: <b>harga berasal dari kurva permintaan</b>, lurus ke atas dari kuantitas itu, bukan dari titik MR = MC. Pembeli akan membayar <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)} untuk ${M.QM} ribu dosis.</p>
      <p>Jadi untuk monopoli <b><i>P</i> &gt; MR = MC</b>: di sini ${usd(M.PM)} dibanding ${usd(M.MCM)}. Monopoli tidak memiliki kurva penawaran: ia tidak menerima harga lalu memilih kuantitas, ia memilih titik pada permintaan yang paling disukainya.</p>
      <p>Pada grafik ujian: beri label D, MR, MC, dan ATC; tandai <i>Q</i><sub>m</sub> di titik MR memotong MC; naik ke D dan menyeberang ke sumbu harga untuk <i>P</i><sub>m</sub>.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: "MR = MC, lalu naik ke permintaan",
  },
  {
    kicker: '4.2', title: "Laba monopoli", sub: "persegi panjang (P − ATC) × Q",
    body: `
      <p class="lede">Laba adalah harga dikurangi biaya total rata-rata, dikali kuantitas: pada grafik, sebuah <b>persegi panjang</b> dari ATC naik ke <i>P</i>, selebar <i>Q</i>.</p>
      <p>Pada ${M.QM} ribu dosis, ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = ${usd(M.ATCM)} per dosis. Laba adalah (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} ribu = ${k(M.PROFIT)} sebulan. Atau, dengan cara panjang: penerimaan total ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}, biaya total ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}.</p>
      <p>Karena hambatan menjauhkan pesaing, <b>laba ekonomi ini dapat bertahan dalam jangka panjang</b>, tidak seperti dalam persaingan sempurna atau monopolistik.</p>
      <p>Monopoli tidak dijamin memperoleh laba. Jika permintaan cukup lemah sehingga ATC berada di atas permintaan pada setiap kuantitas, yang terbaik yang dapat dilakukannya tetap merugi; kerugiannya adalah persegi panjang yang sama, dengan ATC di atas <i>P</i>. Dalam jangka pendek ia terus berproduksi selama harga menutup biaya variabel rata-rata, persis seperti perusahaan kompetitif, dan tutup jika tidak.</p>
      <p>Waspadai dua jebakan. Laba per unit adalah <i>P</i> − ATC, dibaca pada kuantitas yang dipilih, bukan di dasar kurva ATC. Dan monopoli tidak menetapkan harga tertinggi yang mungkin: ia dapat menjual 1 ribu dosis pada ${usd(M.pd(1))}, tetapi labanya tertinggi pada ${usd(M.PM)}.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: "Laba: (P − ATC) × Q",
  },
  {
    kicker: '4.2', title: "Monopoli dan efisiensi", sub: "surplus konsumen, surplus produsen, dan kerugian bobot mati",
    body: `
      <p class="lede">Dibandingkan pasar kompetitif dengan biaya yang sama, monopoli memproduksi lebih sedikit, menetapkan harga lebih tinggi, dan menimbulkan <b>kerugian bobot mati</b>.</p>
      <p>Jika obat itu dibuat oleh banyak perusahaan kompetitif, kurva MC akan menjadi penawaran pasar dan pasar akan menetap di titik <i>P</i> = MC: ${M.QC} ribu dosis pada ${usd(M.PC)}. Gambar ini bergerak dari sana ke ${M.QM} pada ${usd(M.PM)} milik monopoli:</p>
      ${welTable}
      <ul>
        <li><b>Surplus konsumen</b> (biru), segitiga di bawah permintaan dan di atas harga, menyusut dari ${g(M.CS_C)} menjadi ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}.</li>
        <li><b>Surplus produsen</b> (abu-abu), di atas MC dan di bawah harga, tumbuh dari ${g(M.PS_C)} menjadi ${g(M.PS_M)}: sebagian diambil dari pembeli oleh harga yang lebih tinggi.</li>
        <li><b>Kerugian bobot mati</b> (merah) adalah segitiga di antara permintaan dan MC dari ${M.QM} sampai ${M.QC}: ½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}. Dosis-dosis itu bernilai lebih besar bagi pembeli daripada biaya pembuatannya, tetapi monopoli tidak membuatnya.</li>
      </ul>
      <p>Monopoli <b>tidak efisien secara alokatif</b> (<i>P</i> &gt; MC) dan umumnya juga <b>tidak efisien secara produktif</b>: ia tidak perlu berproduksi di titik minimum ATC. Inilah sebabnya pemerintah membatasi monopoli dengan hukum antitrust (di AS, dimulai dengan Sherman Act 1890), dan mengapa paten, yang sengaja menciptakan monopoli untuk menghargai penemuan, berakhir masa berlakunya.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: "Surplus, sebelum dan sesudah",
  },
  {
    kicker: '4.2', title: "Rentang yang elastis", sub: "di bagian permintaan mana monopoli menjual",
    body: `
      <p class="lede">Monopoli yang memaksimalkan laba selalu berproduksi di tempat permintaan <b>elastis</b>, karena hanya di sana penerimaan marjinal positif.</p>
      <p>Susuri kurva permintaan obat itu dan perhatikan penerimaan total di bawahnya. Di bagian atas, penurunan harga menaikkan kuantitas dengan persentase yang lebih besar: permintaan elastis, penerimaan total naik, MR &gt; 0. Di titik tengah, <i>Q</i> = ${M.QU}, <i>P</i> = ${usd(M.PU)}, permintaan elastis uniter, MR = 0, dan penerimaan total mencapai puncaknya, ${k(M.TRMAX)}. Di bawah titik tengah permintaan inelastis: penurunan harga menurunkan penerimaan total dan MR &lt; 0.</p>
      <p>Ini adalah uji penerimaan total lagi: sepanjang kurva permintaan garis lurus, elastisitas turun saat kamu bergerak ke bawah, meskipun kemiringannya tetap sama.</p>
      <p>Biaya marjinal tidak pernah negatif, sehingga MR = MC hanya dapat terjadi di tempat MR &gt; 0: pada rentang elastis. Monopoli obat menjual ${M.QM} ribu dosis, jauh sebelum ${M.QU}, di mana |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}. Menjual pada rentang inelastis akan keliru: menaikkan harga di sana akan menambah penerimaan dan menghemat biaya, karena lebih sedikit unit yang dibuat.</p>
      <p>Perusahaan yang menginginkan <i>penerimaan</i> terbanyak, bukan laba, akan menjual di titik MR = 0. Hanya perusahaan dengan biaya marjinal nol yang akan memilih titik yang sama.</p>`,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: "Penerimaan sepanjang permintaan",
  },
  {
    kicker: '4.2', title: "Monopoli alamiah", sub: "satu perusahaan paling murah, dan cara mengaturnya",
    body: `
      <p class="lede">Dalam <b>monopoli alamiah</b>, skala ekonomi jangka panjang bagi satu perusahaan bertahan di seluruh rentang permintaan pasar: biaya total rata-rata masih menurun di tempat permintaan bertemu sumbu kuantitas, sehingga satu perusahaan dapat memasok pasar lebih murah daripada dua atau lebih.</p>
      <p>Air, distribusi listrik, dan pipa gas adalah kasus klasik: jaringannya adalah biaya tetap yang sangat besar, dan setiap pelanggan tambahan berbiaya kecil. Untuk perusahaan air hipotetis, MC = ${usd(M.NAT.c)} dan ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}. Satu perusahaan yang membuat ${g(NF.Q)} memiliki ATC ${usd(NF.ATC)}; dua perusahaan yang masing-masing membuat ${g(NF.Q / 2)} akan memiliki ATC ${usd(M.NTWO)}.</p>
      ${natTable}
      <p>Gambar ini mengunjungi tiga harga:</p>
      <ul>
        <li><b>Tanpa regulasi</b>: MR = MC pada ${g(NU.Q)}, dengan harga pada permintaan, ${usd(NU.P)}: laba ${k(NU.profit)} sehari, dan kerugian bobot mati.</li>
        <li><b>Harga imbal hasil wajar</b>, <i>P</i> = ATC: ${usd(NF.P)} untuk ${g(NF.Q)}. Laba ekonomi nol (imbal hasil normal), output lebih banyak, harga lebih rendah, tetapi masih <i>P</i> &gt; MC.</li>
        <li><b>Harga optimal secara sosial</b>, <i>P</i> = MC: ${usd(NO.P)} untuk ${g(NO.Q)}. Efisien secara alokatif, tetapi ATC di sana adalah ${usd(NO.ATC)}, di atas harga: rugi ${k(-NO.profit)}. Perusahaan akan pergi kecuali pemerintah membayar <b>subsidi</b> untuk menutupnya.</li>
      </ul>
      <p>Karena MC berada di bawah ATC di mana pun ATC menurun, menetapkan harga di MC selalu berarti kerugian bagi monopoli alamiah. Regulator biasanya memilih imbal hasil wajar.</p>`,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: "Tiga harga yang diatur",
  },
  {
    kicker: '4.3', title: "Diskriminasi harga", sub: "harga berbeda untuk barang yang sama",
    body: `
      <p class="lede"><b>Diskriminasi harga</b> adalah mengenakan harga berbeda kepada pembeli berbeda untuk barang yang sama, dengan alasan yang tidak terkait biaya. Perusahaan dengan kekuatan pasar memakainya untuk menaikkan laba dengan menangkap surplus konsumen.</p>
      <p>Hal ini hanya berhasil dengan tiga syarat:</p>
      <ul>
        <li>Perusahaan memiliki <b>kekuatan pasar</b>: kurva permintaan yang miring ke bawah. Penerima harga tidak dapat mengenakan siapa pun lebih dari harga pasar.</li>
        <li>Ia dapat <b>mengenali dan memisahkan pembeli</b> dengan kesediaan membayar yang berbeda (elastisitas yang berbeda): menurut usia, menurut kapan mereka memesan, menurut berapa banyak yang mereka beli.</li>
        <li>Ia dapat <b>mencegah penjualan kembali</b>. Jika pembeli murah dapat menjual kembali kepada pembeli mahal, semua orang akan membeli pada harga rendah.</li>
      </ul>
      <p>Contoh: tiket pelajar dan lansia, tarif pesawat yang naik mendekati keberangkatan, kupon, dan diskon jumlah. Jasa, yang tidak dapat dijual kembali, paling mudah diberi harga seperti ini. Kelompok pembeli dengan permintaan yang lebih elastis mendapat harga yang lebih rendah.</p>
      <p>Pada gambar, monopoli satu harga mengenakan ${usd(M.PM)} kepada semua orang. Anak tangga merah menggantikannya dengan satu harga untuk setiap blok pembeli, masing-masing sebesar jumlah maksimum yang mau dibayar blok itu. Setiap anak tangga menambah penerimaan yang pada satu harga tertinggal pada pembeli sebagai surplus konsumen, dan anak tangga melewati ${M.QM} ribu dosis menjual kepada pembeli yang tersisih oleh satu harga.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: "Satu harga untuk setiap pembeli",
  },
  {
    kicker: '4.3', title: "Diskriminasi harga sempurna", sub: "setiap unit pada harga tertinggi pembelinya",
    body: `
      <p class="lede">Monopoli yang <b>melakukan diskriminasi harga sempurna</b> mengenakan kepada setiap pembeli tepat jumlah maksimum yang mau mereka bayar. Ia berproduksi di titik harga sama dengan biaya marjinal, seperti pasar kompetitif, tetapi mengambil seluruh surplus.</p>
      <p>Menjual satu unit lagi tidak lagi berarti menurunkan harga pada yang lain, sehingga harga setiap unit baru adalah penerimaan marjinalnya: <b>kurva MR adalah kurva permintaan</b>. Perusahaan menetapkan MR = MC di titik permintaan bertemu MC: ${M.QC} ribu dosis, kuantitas kompetitif, dengan dosis terakhir dijual pada ${usd(M.PC)}.</p>
      ${pdTable}
      <ul>
        <li><b>Surplus konsumen nol</b>: setiap pembeli membayar seluruh kesediaannya membayar.</li>
        <li><b>Kerugian bobot mati nol</b>: setiap dosis yang bernilai lebih besar daripada biayanya dibuat. Hasilnya efisien secara alokatif.</li>
        <li>Seluruh surplus, ${k(M.TS)} di atas biaya marjinal, jatuh ke perusahaan: labanya naik dari ${k(M.PROFIT)} menjadi ${k(M.PROFIT_PD)}.</li>
      </ul>
      <p>Efisien tidak sama dengan adil: pasar membuat kuantitas yang efisien, tetapi pembeli tidak mendapat bagian dari keuntungan. Perusahaan nyata hanya mendekati diskriminasi sempurna, dengan memilah pembeli ke dalam beberapa kelompok.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: "MR adalah kurva permintaan",
  },
  {
    kicker: '4.4', title: "Persaingan monopolistik", sub: "banyak perusahaan, produk terdiferensiasi",
    body: `
      <p class="lede">Dalam <b>persaingan monopolistik</b>, banyak perusahaan menjual <b>produk terdiferensiasi</b>, dan masuk serta keluar mudah. Restoran, salon rambut, merek pakaian, dan kedai kopi adalah contohnya.</p>
      <p>Produk setiap perusahaan sedikit berbeda, dalam kualitas, lokasi, gaya, atau citra merek, sehingga masing-masing memiliki monopoli kecil atas versinya sendiri dan kurva permintaan yang miring ke bawah. Substitusi dekat membuat permintaan itu cukup elastis. Perusahaan bersaing dalam lebih dari sekadar harga: <b>iklan</b> dan branding berusaha membuat produk tampak lebih berbeda, menaikkan permintaan dan membuatnya kurang elastis.</p>
      <p>Dalam jangka pendek perusahaan dapat memperoleh laba, rugi, atau nol. Ia menetapkan MR = MC dan menetapkan harga pada kurva permintaannya, persis seperti monopoli. Kedai kopi hipotetis, dengan permintaan <i>P</i> = ${SR.A} − <i>Q</i>, menjual ${g(SR.Q)} ratus cangkir sehari pada ${usd(SR.P)}; ATC di sana ${usd(SR.ATC)}, sehingga labanya (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = $${g(SR.profit)} ratus sehari.</p>
      <p>Lalu masuknya pesaing. Laba menarik kedai baru ke kota; masing-masing mengambil sebagian pelanggan kedai ini, dan permintaannya bergeser ke kiri sampai laba hilang. Jika sebaliknya permintaan turun menjadi <i>P</i> = ${L.A} − <i>Q</i>, ia akan rugi $${g(-L.profit)} ratus sehari; beberapa kedai akan tutup, dan permintaan yang bertahan akan bergeser ke kanan. Gambar ini menjalankan keduanya.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: "Masuk dan keluar menggeser permintaan",
  },
  {
    kicker: '4.4', title: "Jangka panjang", sub: "laba nol dan kapasitas berlebih",
    body: `
      <p class="lede">Masuk dan keluar bebas mendorong laba ekonomi perusahaan persaingan monopolistik menjadi <b>nol dalam jangka panjang</b>, di mana kurva permintaannya <b>bersinggungan</b> dengan kurva ATC-nya.</p>
      <p>Kedai kopi itu berakhir dengan permintaan <i>P</i> = ${LR.A} − <i>Q</i>. MR = MC pada ${LR.Q} ratus cangkir (keduanya ${usd(LR.MC)}), harganya ${usd(LR.P)}, dan ATC di sana juga ${usd(LR.ATC)}: kurva permintaan hanya menyentuh ATC, dan pada setiap kuantitas lain ATC berada di atas permintaan. <i>P</i> = ATC: laba ekonomi nol, imbal hasil normal.</p>
      <p>Tetapi persinggungan itu berada pada bagian ATC yang <b>menurun</b>, sehingga dua inefisiensi tersisa:</p>
      <ul>
        <li><b>Kapasitas berlebih</b>: kedai membuat ${LR.Q} ratus cangkir, sedangkan ATC terendah, ${usd(M.ATCMIN)}, pada ${g(M.QMIN)} ratus. Ia dapat memotong biaya rata-ratanya dengan berproduksi lebih banyak, sehingga <b>tidak efisien secara produktif</b>. Selisihnya, ${g(M.QMIN - LR.Q)} ratus cangkir, adalah kapasitas berlebih (merah).</li>
        <li><b>Harga di atas biaya marjinal</b>: ${usd(LR.P)} dibanding ${usd(LR.MC)}, sehingga <b>tidak efisien secara alokatif</b>.</li>
      </ul>
      <p>Bandingkan jangka panjang dalam persaingan sempurna: <i>P</i> = MC = ATC minimum, keduanya efisien. Kapasitas berlebih adalah harga dari keragaman: banyak kedai kopi yang sedikit berbeda, masing-masing sedikit terlalu kecil.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: "Persinggungan dan kapasitas berlebih",
  },
  {
    kicker: '4.5', title: "Oligopoli", sub: "beberapa perusahaan yang saling bergantung, dan kartel",
    body: `
      <p class="lede"><b>Oligopoli</b> adalah pasar dengan beberapa perusahaan di balik hambatan masuk yang tinggi, yang pilihannya <b>saling bergantung</b>: harga atau output terbaik setiap perusahaan bergantung pada apa yang dilakukan pesaingnya. Pasar dengan dua perusahaan adalah <b>duopoli</b>.</p>
      <p>Pembuat pesawat jet komersial, operator seluler, dan minuman ringan adalah oligopoli. Produk mereka mungkin identik (baja, minyak) atau terdiferensiasi (mobil).</p>
      <p>Perusahaan-perusahaan itu memiliki insentif untuk <b>berkolusi</b>: bersepakat membatasi output dan menaikkan harga, bertindak bersama sebagai satu monopoli. Kesepakatan resmi adalah <b>kartel</b>; OPEC, yang menetapkan kuota produksi minyak bagi anggotanya, adalah yang paling terkenal. Di AS, kolusi harga atau output ilegal menurut hukum antitrust.</p>
      <p>Dalam duopoli hipotetis, dua perusahaan menjual minyak dengan MC = ATC = ${usd(M.OL.c)}. Sebagai kartel mereka bertindak sebagai monopoli: MR = MC pada ${M.CARTEL.Q} ribu barel, ${M.OL.collude} masing-masing, pada ${usd(M.CARTEL.P)}. Tetapi setiap perusahaan memperoleh keuntungan dengan diam-diam berproduksi lebih banyak. Jika A membuat ${M.OL.cheat}, harga turun menjadi ${usd(OS[1].P)}; jika keduanya melakukannya, menjadi ${usd(OS[2].P)}.</p>
      <p>Jadi kartel cenderung bubar, dan hasil oligopoli jatuh di antara monopoli dan persaingan (biru): <b>harga lebih tinggi dan output lebih rendah daripada dalam persaingan sempurna</b> (${usd(M.COMP.P)} dan ${M.COMP.Q} di sini), tetapi sering kali harga lebih rendah daripada yang akan ditetapkan monopoli. Halaman berikutnya menjelaskan keruntuhan itu dengan teori permainan.</p>`,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: "Di antara monopoli dan persaingan",
  },
  {
    kicker: '4.5', title: "Permainan", sub: "matriks hasil, strategi dominan, dan ekuilibrium Nash",
    body: `
      <p class="lede"><b>Permainan</b> (game) adalah situasi di mana hasil setiap pemain bergantung pada pilihannya sendiri dan pilihan orang lain. Para oligopolis adalah pemain dalam sebuah permainan.</p>
      <p><b>Strategi</b> adalah rencana tindakan yang lengkap. <b>Bentuk normal</b> suatu permainan adalah <b>matriks hasil</b>: satu baris per strategi satu pemain, satu kolom per strategi pemain lain, dan di setiap sel hasil bagi keduanya, hasil pemain baris lebih dulu. Milik duopoli itu, dalam ribuan dolar laba sehari, dari harga di halaman terakhir:</p>
      ${gameTable}
      <p>Untuk menyelesaikannya, ambil satu pemain pada satu waktu dan tahan pilihan pemain lain tetap. Jika B berkolusi, A memperoleh ${P[0][0][0]} jika berkolusi atau ${P[1][0][0]} jika curang: curang. Jika B curang, A memperoleh ${P[0][1][0]} atau ${P[1][1][0]}: curang lagi. Curang lebih baik bagi A <i>apa pun yang dilakukan B</i>: <b>strategi dominan</b>. Permainan ini simetris, sehingga curang juga strategi dominan B. Gambar ini menandai setiap respons terbaik dengan token: merah untuk A, biru untuk B.</p>
      <p><b>Ekuilibrium Nash</b> adalah himpunan pilihan di mana tidak ada pemain yang dapat menaikkan hasilnya dengan mengubah pilihannya sendiri saja, mengingat pilihan yang lain. Temukan dengan menandai setiap respons terbaik: sel di mana hasil kedua pemain ditandai adalah ekuilibrium Nash. Di sini itu adalah (curang, curang), ${pay(1, 1)}. Ketika kedua pemain memiliki strategi dominan, memainkannya adalah ekuilibrium Nash; tetapi permainan dapat memiliki ekuilibrium Nash meskipun seorang pemain tidak memiliki strategi dominan.</p>
      <p>Ujian AP hanya memakai permainan dua pemain dengan dua strategi masing-masing, dipilih pada saat yang sama.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: "Matriks hasil",
  },
  {
    kicker: '4.5', title: "Dilema tahanan", sub: "mengapa kartel bubar",
    body: `
      <p class="lede">Dalam <b>dilema tahanan</b> (prisoner’s dilemma), strategi dominan setiap pemain menghasilkan hasil yang lebih buruk bagi keduanya daripada jika mereka bekerja sama.</p>
      <p>Namanya berasal dari dua tersangka yang diperiksa secara terpisah. Masing-masing ditawari hukuman lebih ringan karena mengaku; apa pun yang dilakukan yang lain, mengaku lebih baik; jadi keduanya mengaku, dan keduanya menjalani hukuman lebih lama daripada jika keduanya diam.</p>
      <p>Duopoli adalah permainan yang sama. Jika keduanya berkolusi, masing-masing memperoleh ${P[0][0][0]}. Tetapi curang itu dominan, sehingga keduanya curang dan masing-masing memperoleh ${P[1][1][0]}. Setiap pemain melakukan yang terbaik yang dapat dilakukannya mengingat yang lain, dan keduanya berakhir lebih buruk: ekuilibrium Nash (terangkat pada gambar) bukan hasil yang kooperatif.</p>
      <p>Mengapa mereka tidak bisa sekadar bersepakat? Karena pada (kolusi, kolusi) masing-masing memiliki insentif untuk melanggar kesepakatan: curang sendirian memperoleh ${P[1][0][0]}, lebih dari ${P[0][0][0]}. Janji berkolusi tidak kredibel ketika melanggarnya menguntungkan, dan kesepakatan kartel tidak dapat ditegakkan di pengadilan. Inilah sebabnya oligopolis sulit mencapai hasil monopoli, dan mengapa harga dalam oligopoli biasanya di bawah harga monopoli, meskipun di atas harga kompetitif.</p>
      <p>Logika yang sama muncul di luar pasar: perang iklan di mana kedua perusahaan beriklan dan tidak ada yang mendapat pelanggan, perlombaan senjata, atau penangkapan ikan berlebihan di danau bersama.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: "Keduanya curang, keduanya rugi",
  },
  {
    kicker: '4.5', title: "Mengubah insentif", sub: "seberapa besar hasil yang diperlukan untuk mengubah strategi dominan",
    body: `
      <p class="lede">Strategi dominan berubah ketika hasilnya berubah cukup besar. Insentif yang diperlukan adalah sebesar selisih yang harus ditutupnya, di <i>setiap</i> kolom.</p>
      <p>Misalkan perusahaan-perusahaan duopoli dapat mendenda anggota yang tertangkap curang (atau pelaku kecurangan memperkirakan akan dihukum kelak). Denda <i>x</i> menurunkan hasil setiap perusahaan dari berbuat curang sebesar <i>x</i> dan tidak menyentuh berkolusi. Untuk A:</p>
      <ul>
        <li>Jika B berkolusi, curang mengalahkan berkolusi sebesar ${P[1][0][0]} − ${P[0][0][0]} = ${N0}. Berkolusi menjadi respons yang lebih baik bagi A begitu <i>x</i> &gt; ${N0}.</li>
        <li>Jika B curang, curang mengalahkan berkolusi sebesar ${P[1][1][0]} − ${P[0][1][0]} = ${N1}. Berkolusi lebih baik begitu <i>x</i> &gt; ${N1}.</li>
      </ul>
      <p>Agar berkolusi menjadi strategi <b>dominan</b> A, ia harus menang di kedua kolom: denda harus melebihi selisih yang lebih besar, $${g(M.FINE.need)} ribu. Gambar ini menaikkan denda sampai $${M.FINE.max} ribu dan kembali. Di antara ${N1} dan ${N0}, tidak ada perusahaan yang memiliki strategi dominan (masing-masing paling baik melakukan kebalikan dari yang lain), dan ada dua ekuilibrium Nash. Di atas ${N0}, berkolusi dominan bagi keduanya, dan (kolusi, kolusi) menjadi satu-satunya ekuilibrium Nash.</p>
      <p>Dalam ujian, ‘berapa denda (atau bonus) minimum yang akan mengubah strategi dominan’ adalah perhitungan ini: cari selisih yang harus ditutup insentif untuk setiap pilihan pemain lain, dan ambil yang lebih besar. Bonus untuk berkolusi bekerja dengan cara yang sama, ditambahkan pada hasil berkolusi.</p>`,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: "Denda atas kecurangan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A berkolusi, B berkolusi`, pay(0, 0)], ["A berkolusi, B curang", pay(0, 1)], ["A curang, B berkolusi", pay(1, 0)], ["A curang, B curang", pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `Pasar obat. Permintaan P = ${M.D.a} − Q; penerimaan marjinal turun dua kali lebih cepat; biaya marjinal MC = ${M.COST.c} + Q.`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: "Surplus konsumen: apa yang bersedia dibayar pembeli untuk setiap dosis, dikurangi harga yang mereka bayar. Menyusut seiring harga naik.", facts: s => { const w = wel(s); return [['price', usd(w.P)], ["surplus konsumen", k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: "Surplus produsen: harga, dikurangi biaya marjinal setiap dosis. Monopoli mengambil sebagian surplus konsumen di sini.", facts: s => { const w = wel(s); return [["surplus produsen", k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: "Kerugian bobot mati: dosis yang dihargai pembeli di atas biaya marjinalnya yang tidak dibuat oleh monopoli. Surplus yang tidak diperoleh siapa pun.", facts: () => [["pada output monopoli", k(M.DWL)], ["unit yang tidak dibuat", `${M.QC - M.QM} thousand`]] },
  wpoint: { text: "Hasil pasar: kompetitif di titik P = MC (abu-abu), milik monopoli di titik MR = MC dengan harga pada permintaan (merah).", facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: "Empat struktur pasar, dari banyak perusahaan penerima harga sampai satu.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: "Perusahaan di setiap pasar: banyak yang kecil dan identik, banyak dengan variasinya sendiri, beberapa yang besar, satu.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: "Hambatan masuk: biaya tetap atau biaya awal yang tinggi, hambatan hukum (paten, lisensi), penguasaan eksklusif atas sumber daya kunci. Hambatan ini membuat laba bertahan.", facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: "Calon pendatang baru, tertarik oleh laba. Di tempat ia masuk, masuknya perusahaan menekan laba hingga nol dalam jangka panjang.", facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ["masuk", K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `Permintaan P = ${M.D.a} − Q dan penerimaan marjinal MR = ${M.D.a} − 2Q: titik potong yang sama, kemiringan dua kali lipat.`, facts: () => [["MR = 0 di", `Q = ${M.QU}`], ["permintaan memotong sumbu Q di", `${M.D.a / M.D.b}`]] },
  revenue: { text: "Penerimaan total pada unit yang sudah terjual: harga × kuantitas.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: "Diperoleh dengan menjual satu unit lagi: harganya.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["unit baru dijual seharga", usd(M.step(q).gain)]]; } },
  loss: { text: "Hilang karena menjual satu unit lagi: penurunan harga, pada setiap unit yang sudah terjual.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["unit yang sudah terjual", q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: "Penerimaan marjinal: perolehan dikurangi kehilangan. Digambar di tengah unit, ia berada pada garis MR.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: "Permintaan monopoli, yaitu permintaan seluruh pasar, dan penerimaan marjinalnya, di bawahnya.", facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `Biaya marjinal MC = ${M.COST.c} + Q memotong biaya total rata-rata di titik minimumnya. Biaya tetap $${M.COST.F} ribu sebulan.`, facts: () => [[`ATC pada Q = ${M.QM}`, usd(M.ATCM)], [`MC pada Q = ${M.QM}`, usd(M.MCM)]] },
  tryq: { text: "Mencoba suatu output. MR di atas MC: satu unit lagi menambah laba. Di bawah: satu unit lebih sedikit menambah laba. Selisih merah menutup di MR = MC.", facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: "Pilihan monopoli: kuantitas di titik MR = MC, dan harga pada kurva permintaan tepat di atasnya.", facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: "Laba: (P − ATC) × Q. Hambatan masuk membuatnya bertahan dalam jangka panjang.", facts: () => [["P − ATC", usd(M.PM - M.ATCM)], ["× Q", M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: "Permintaan elastis di atas titik tengahnya (merah), elastis uniter di titik itu, inelastis di bawahnya. MR positif hanya pada rentang elastis.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: "Penerimaan total P × Q. Naik selama permintaan elastis dan turun begitu permintaan inelastis.", facts: () => [['highest', `${k(M.TRMAX)} pada Q = ${M.QU}`]] },
  ewalk: { text: "Sebuah titik yang bergerak turun sepanjang permintaan, dan penerimaan total pada harga itu.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: "Tempat monopoli menjual: pada rentang elastis, karena di sana MR = MC > 0.", facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `Pasar air: permintaan P = ${M.NAT.a} − Q dan penerimaan marjinalnya.`, facts: () => [["MR = MC di", `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} menurun sepanjang permintaan: skala ekonomi untuk satu perusahaan di seluruh pasar. MC datar di ${usd(M.NAT.c)}.`, facts: () => [["satu perusahaan, Q = " + g(NF.Q), usd(NF.ATC)], ["dua perusahaan, " + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: "Harga yang dipungut: tanpa regulasi (MR = MC), imbal hasil wajar (P = ATC), harga optimal secara sosial (P = MC).", facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: "Laba atau rugi, (P − ATC) × Q. Pada P = MC perusahaan air merugi dan memerlukan subsidi untuk bertahan.", facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: "Pasar obat: permintaan, biaya marjinal, dan (abu-abu) MR yang dihadapi monopoli dengan satu harga.", facts: () => [["satu harga", `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `Satu harga untuk semua orang: pembeli mempertahankan surplus konsumen (biru); dosis di atas ${M.QM} ribu merupakan kerugian bobot mati (abu-abu).`, facts: () => [["surplus konsumen", k(M.CS_M)], ["kerugian bobot mati", k(M.DWL)]] },
  stairs: { text: "Satu harga untuk setiap blok pembeli, sebesar jumlah maksimum yang mau mereka bayar. Setiap anak tangga adalah penerimaan yang diambil perusahaan.", facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [["unit yang diberi harga", `${g(n)} thousand`]]; } },
  pdend: { text: "Diskriminasi harga sempurna berakhir di titik permintaan bertemu MC: kuantitas kompetitif, tanpa surplus konsumen, tanpa kerugian bobot mati.", facts: () => [['Q', `${M.QC} thousand`], ["harga terakhir", usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `Biaya kedai kopi: MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q, dan ATC, terendah pada Q = ${g(M.QMIN)}.`, facts: () => [["ATC minimum", usd(M.ATCMIN)], ["pada Q", g(M.QMIN)]] },
  cdemand: { text: "Permintaan kedai itu sendiri. Masuknya pesaing menggesernya ke kiri; keluarnya pesaing menggesernya ke kanan; ia berhenti saat menyentuh ATC.", facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: "Output kedai (MR = MC) dan harganya (pada permintaannya).", facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: "Laba (biru) atau rugi (merah): (P − ATC) × Q. Salah satunya memicu masuk atau keluarnya pesaing.", facts: s => { const f = comp(s); return [['profit', `$${g(f.profit)} ratus sehari`]]; } },
  excess: { text: "Kapasitas berlebih: output jangka panjang, kurang dari output di titik ATC terendah.", facts: () => [["Q jangka panjang", g(M.LR.Q)], ["Q dengan ATC minimum", g(M.QMIN)], ["kapasitas berlebih", g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `Permintaan pasar untuk minyak duopoli, P = ${M.OL.a} − Q, dengan MC = ATC = ${usd(M.OL.c)}. MR abu-abu: milik kartel, bertindak sebagai satu monopoli.`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: "Tempat hasil oligopoli jatuh: harga di atas tingkat kompetitif, sering kali di bawah tingkat monopoli.", facts: () => [["harga monopoli (kartel)", usd(M.CARTEL.P)], ["harga kompetitif", usd(M.COMP.P)]] },
  opoint: { text: "Harga, ditentukan oleh output gabungan kedua perusahaan.", facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `Output setiap perusahaan: ${M.OL.collude} jika menaati kesepakatan, ${M.OL.cheat} jika berbuat curang (merah).`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: "Matriks hasil: laba dalam $ ribu per hari untuk setiap pasangan pilihan, Perusahaan A lebih dulu.", facts: gfacts },
  gnash: { text: "Ekuilibrium Nash: keduanya curang. Tidak ada yang dapat memperoleh keuntungan dengan berubah sendirian, namun keduanya akan lebih baik jika berkolusi.", facts: () => [["masing-masing memperoleh", k(P[1][1][0])], ["berkolusi akan memberi", k(P[0][0][0])]] },
  gbest: { text: "Respons terbaik: merah, pilihan terbaik A untuk setiap pilihan B; biru, pilihan terbaik B untuk setiap pilihan A. Berbuat curang selalu menang: strategi dominan.", facts: () => [["strategi dominan A", M.ACTS[M.bestA(0)]], ["strategi dominan B", M.ACTS[M.bestB(0)]]] },
  gfocus: { text: "Pilihan perusahaan lain, ditahan tetap sementara satu perusahaan membandingkan kedua hasilnya.", facts: () => [] },
  ccells: { text: "Matriks yang sama, dikurangi denda pada hasil setiap perusahaan dari berbuat curang.", facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}, B ${M.ACTS[b]}`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: "Sel yang terangkat adalah ekuilibrium Nash untuk denda yang ditampilkan.", facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: "Respons terbaik setiap perusahaan terhadap setiap pilihan perusahaan lain, dengan denda.", facts: s => { const x = fine(s); return [["A jika B berkolusi", M.ACTS[M.bestA(0, x)]], ["A jika B curang", M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `Denda bagi pelaku kecurangan. Di atas $${N1} ribu, berkolusi adalah respons yang lebih baik ketika yang lain curang; di atas $${N0} ribu, berkolusi lebih baik dalam kedua kasus: dominan.`, facts: s => [['fine', k(fine(s))], ['needed', `lebih dari ${k(M.FINE.need)}`]] },
};
