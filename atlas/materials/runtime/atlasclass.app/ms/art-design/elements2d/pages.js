// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: "Bab 1", title: "Unsur reka bentuk 2-D", sub: "bahagian yang membentuk setiap karya yang rata",
    body: `
      <p class="lede">Karya 2-D wujud pada permukaan rata: sehelai kertas, kanvas, cetakan, skrin, gambar foto, reka letak halaman. Segala-galanya di dalamnya dibina daripada senarai ringkas bahagian, iaitu <b>unsur</b>.</p>
      <p>Rajah membina beberapa yang pertama daripada kosong. <b>Titik</b> menandakan satu kedudukan. Apabila digerakkan, ia meninggalkan <b>garisan</b>. Apabila ditutup, garisan itu membatasi <b>rupa</b>. Apabila diisi, rupa itu mengambil <b>nilai</b>, tahap cerah atau gelap (di sini langkah ${M.INTRO.valueStep} pada skala ${M.STEPS} langkah). Unsur lain mengikut cara yang sama: satah dan lapisan, bentuk tersirat, tekstur, ruang, kelegapan dan lut sinar, serta masa.</p>
      <p>Portfolio AP 2-D Art and Design tiada peperiksaan bertulis. Pembaca memberi skor pada imej anda, dan satu perkara yang mereka cari dalam setiap imej ialah <b>bukti visual kemahiran 2-D</b>: unsur dan prinsip yang digunakan dengan kawalan dan dengan sengaja. Bab ini membincangkan unsur; Bab 2 ialah prinsip yang menyusunnya, dan warna mempunyai babnya sendiri.</p>
      <p>Matlamat bab ini ialah kosa kata yang boleh digunakan: melihat setiap unsur dalam sesebuah karya, menamakannya dengan tepat, dan menyatakan apa yang dilakukannya di situ, yang juga diminta daripada anda oleh pernyataan bertulis anda dan kritikan guru anda.</p>
    `,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: "Titik, garisan, rupa, nilai",
  },
  {
    kicker: '1.1', title: "Apa yang diberi skor oleh pembaca", sub: "kemahiran 2-D: unsur, prinsip dan empat tahap",
    body: `
      <p class="lede">College Board mentakrifkan kemahiran 2-D sebagai “the application of two-dimensional elements and principles.” Senarainya ialah kosa kata seluruh kursus.</p>
      <ul>
        <li><b>Unsur</b> (${M.ELEMENTS.length}): ${M.ELEMENTS.map(e => e.name).join(', ')}.</li>
        <li><b>Prinsip</b> (${M.PRINCIPLES.length}): kesatuan, kepelbagaian, irama, gerakan, kadar banding, skala, keseimbangan, penekanan, kontras, pengulangan, hubungan figura/latar, perhubungan, jukstaposisi, hierarki.</li>
      </ul>
      <p>Unsur ialah bahagian; prinsip ialah cara bahagian itu disusun. Garisan pepenjuru ialah unsur; gerakan yang dihantarnya merentasi halaman ialah prinsip yang sedang bekerja.</p>
      <p>Kedua-dua bahagian portfolio memberi skor pada kemahiran ini. Dalam Sustained Investigation (${pc(M.PORTFOLIO.si)} daripada skor, ${M.PORTFOLIO.siImages} imej), ia ialah baris D rubrik, diberi skor 1 hingga 3; dalam Selected Works (${pc(M.PORTFOLIO.sw)}, ${M.PORTFOLIO.swWorks} karya), ia ialah kriteria B satu skor holistik daripada 1 hingga 5. Rubrik memerihalkan kemahiran dengan empat perkataan, dan senarai istilahnya mentakrifkan setiap satu:</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>Peraturan keputusan baris D: jika tiada karya yang menunjukkan kemahiran baik (mahir), 1 mata; jika sesetengah menunjukkan kemahiran baik tetapi tiada yang lanjutan, 2 mata; jika sesetengah menunjukkan kemahiran lanjutan, 3 mata hanya apabila karya merentasi seluruh bahagian menunjukkan julat kemahiran baik hingga lanjutan, dan 2 jika tidak. Kemahiran dinilai daripada imej sahaja: pembaca mencari bukti visual, jadi ia mesti kelihatan dalam karya, bukan sekadar diperihalkan.</p>
    `,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: "Kosa kata kemahiran 2-D",
  },
  {
    kicker: '1.2', title: "Titik", sub: "satu kedudukan; sebaris titik; titik berkumpul menjadi ton",
    body: `
      <p class="lede"><b>Titik</b> ialah unsur paling mudah: satu kedudukan pada satah gambar, biasanya dijadikan kelihatan sebagai titik atau tanda kecil.</p>
      <p>Bersendirian, titik ialah fokus. Tempat ia berada penting: berhampiran pusat format ia terasa mantap; berhampiran tepi atau sudut ia menarik mata ke situ dan mewujudkan ketegangan dengan tepi. Titik merah dalam rajah mengembara dalam bingkainya untuk menunjukkan bahawa kedudukan, bukan saiz, yang menjadikan sesuatu itu titik.</p>
      <p>Titik juga berfungsi dalam kumpulan:</p>
      <ul>
        <li><b>Titik sebaris</b> membayangkan garisan. ${M.ROW_N} titik dalam bingkai tengah tidak pernah bersentuhan, namun mata menyambungkannya menjadi lengkung. Itulah garisan tersirat (halaman 1.3).</li>
        <li><b>Titik yang berkumpul</b> membentuk ton. Dalam <b>stipple</b>, nilai datang daripada ketumpatan titik: semakin rapat, semakin gelap kawasan itu dibaca. Bingkai kanan dipenuhi ${M.STIP.n} titik, jarang di kiri dan padat di kanan, dan kecerunan daripada cerah ke gelap muncul tanpa satu tanda kelabu pun.</li>
      </ul>
      <p>Idea yang sama terdapat dalam percetakan dan skrin. Cetakan separuh ton membina imej daripada titik yang saiznya berbeza, dan imej digital ialah grid piksel, masing-masing satu titik dengan satu nilai. Dilihat dari cukup jauh, titik tidak lagi menjadi titik dan menjadi kawasan, nilai dan tekstur.</p>
    `,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: "Satu titik, satu baris, satu ton",
  },
  {
    kicker: '1.3', title: "Garis", sub: "sebenar, tersirat, kontur dan gestur",
    body: `
      <p class="lede"><b>Garisan</b> ialah titik yang bergerak: lintasan yang mempunyai panjang dan arah, jauh lebih panjang daripada lebarnya. Garisan memerihalkan tepi, memimpin mata, dan membawa perasaan.</p>
      <ul>
        <li><b>Garisan sebenar</b> memang ada: tanda berterusan pensel, dakwat, benang, coretan vektor, tepi potongan.</li>
        <li><b>Garisan tersirat</b> tidak dilukis tetapi dibaca. Sengkang dengan jurang, sebaris titik, tepi rupa berasingan yang sejajar, atau arah pandangan figura atau tangan yang menunjuk: mata menutup jurang itu dan tetap mengikut garisan. Dalam rajah, sengkang muncul, kemudian garisan yang dilengkapkan mata muncul perlahan-lahan.</li>
        <li><b>Garisan kontur</b> mengikut tepi bentuk, luar dan dalam, dengan perlahan dan tepat. Kontur buta dilukis tanpa memandang kertas; garisan kontur silang berjalan merentasi permukaan untuk memerihalkan lengkungnya.</li>
        <li><b>Garisan gestur</b> pantas dan longgar. Ia menangkap gerakan, berat dan postur dan bukan tepi yang tepat, selalunya dalam beberapa saat.</li>
      </ul>
      <p>Jenis-jenis ini boleh bertindih: garisan sebenar juga boleh menjadi kontur. Untuk portfolio, yang penting ialah kawalan: garisan dipilih untuk apa yang dilakukannya, dan melakukannya secara konsisten merentasi karya.</p>
    `,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: "Empat jenis garisan",
  },
  {
    kicker: '1.3', title: "Berat, kualiti dan arah garisan", sub: "tebal dan nipis, licin dan bergerigi, mendatar dan pepenjuru",
    body: `
      <p class="lede">Dua garisan di sepanjang lintasan yang sama boleh menyampaikan perkara berbeza. Berat, kualiti dan arahnya membawa perbezaan itu.</p>
      <p><b>Berat garisan</b> ialah betapa tebal dan gelapnya garisan. Dengan pensel, berus atau stilus peka tekanan, ia mengikut tekanan: dalam rajah, pen menekan ringan di hujung dan sepenuhnya di tengah, dan coretan membengkak daripada separuh lebar ${M.W.min} kepada ${M.W.max} (unit dalam rajah). Berat yang berbeza-beza boleh membayangkan cahaya dan bayang (lebih nipis di tempat cahaya mengenai tepi, lebih tebal di sisi bayang dan di tempat bentuk bertindih) dan boleh menolak garisan ke hadapan atau ke belakang.</p>
      <p><b>Kualiti garisan</b> ialah watak garisan: licin atau bergerigi, berterusan atau terputus, yakin atau teragak-agak, mekanikal atau lukisan tangan. Garisan bergerigi dibaca sebagai tegang, garisan licin sebagai tenang.</p>
      <p><b>Arah</b> membawa perasaannya sendiri:</p>
      ${tbl(['direction', "cenderung dibaca sebagai"], Object.entries(M.DIR))}
      <p>Garisan merah dalam rajah berputar setengah pusingan: mendatar, melalui pepenjuru, tegak, dan kembali. Pepenjuru ialah sebab komposisi dengan bentuk yang condong terasa aktif; Bab 2 menyambung perkara ini sebagai gerakan.</p>
    `,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: "Tekanan menjadi berat",
  },
  {
    kicker: '1.4', title: "Rupa", sub: "geometri dan organik",
    body: `
      <p class="lede"><b>Rupa</b> ialah kawasan rata yang tertutup: ia mempunyai tinggi dan lebar tetapi tiada kedalaman. Garisan boleh membatasinya, atau perubahan nilai, warna atau tekstur.</p>
      <ul>
        <li><b>Rupa geometri</b> sekata dan boleh diukur: bulatan, segi empat sama, segi tiga, segi empat tepat. Ia dibaca sebagai buatan, tersusun dan tepat, dan memenuhi logo, papan tanda dan seni bina.</li>
        <li><b>Rupa organik</b> tidak sekata dan mengalir bebas, seperti daun, awan, lopak atau badan. Ia dibaca sebagai semula jadi, lembut atau hidup.</li>
      </ul>
      <p>Rajah melonggarkan satu petak menjadi garis luar bebas dan kembali. Tiada apa-apa berubah kecuali tepi, namun watak rupa itu berubah sepenuhnya. Rupa juga boleh <b>abstrak</b> (dipermudah daripada sesuatu yang nyata) atau <b>bukan objektif</b> (berasaskan sesuatu yang tidak pernah dilihat).</p>
      <p>Mengontraskan kedua-dua jenis dalam satu karya ialah strategi biasa: bingkai geometri yang tajam mengelilingi bentuk organik, atau satu rupa organik dalam grid segi empat tepat, tempat yang ganjil itu menjadi titik fokus.</p>
    `,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: "Daripada geometri ke organik",
  },
  {
    kicker: '1.4', title: "Rupa positif dan negatif", sub: "rupa itu, dan rupa di sekelilingnya",
    body: `
      <p class="lede">Setiap rupa dalam format menghasilkan dua rupa: <b>rupa positif</b> (figura, benda itu) dan <b>rupa negatif</b> (kawasan di sekelilingnya, hingga ke tepi).</p>
      <p>Dalam rajah, rupa positif merah terangkat keluar daripada formatnya. Apa yang tinggal, dalam biru, bukan kosong: ia rupa yang mempunyai tepi tersendiri, dan tepi itu tepat sama dengan tepi rupa positif. Kedua-duanya sentiasa berkongsi sempadan, jadi mengubah satu mengubah yang lain.</p>
      <p>Pereka yang mahir membentuk kawasan negatif dengan sengaja. Biarkan bentuk menyentuh atau terpangkas pada tepi format dan ruang negatif terbelah menjadi rupa berasingan; tinggalkan jidar terlalu sekata dan ruang negatif menjadi hambar. Satu semakan berguna semasa menyemak semula: kecilkan mata, atau terbalikkan karya, dan lihat rupa negatif sahaja. Adakah ia pelbagai dan menarik, atau sekadar sisa?</p>
      <p>Apabila positif dan negatif diimbangi begitu sekata sehingga kedua-duanya boleh dibaca sebagai figura, hasilnya ialah hubungan figura/latar yang samar, salah satu prinsip dalam Bab 2.</p>
    `,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: "Positif terangkat daripada negatif",
  },
  {
    kicker: '1.5', title: "Satah dan lapisan", sub: "permukaan rata, disusun bertindan",
    body: `
      <p class="lede"><b>Satah</b> ialah permukaan rata. Yang paling penting ialah <b>satah gambar</b>, permukaan karya itu sendiri; setiap satah lain dalam karya 2-D ditunjukkan padanya atau dibina di atasnya.</p>
      <p><b>Lapisan</b> ialah satah di atas satah lain. Karya 2-D penuh dengannya:</p>
      <ul>
        <li><b>Kolaj</b>: kertas dan gambar foto yang dilekatkan satu di atas yang lain.</li>
        <li><b>Lapisan digital</b>: imej, taip dan pelarasan yang disusun dalam perisian penyuntingan, masing-masing diubah tanpa menyentuh yang lain.</li>
        <li><b>Cetakan</b>: satu warna atau blok dicetak di atas yang lain.</li>
        <li><b>Cat</b>: glaze dan wash di atas lukisan asas.</li>
      </ul>
      <p>Rajah menarik ${M.LAYERS.length} satah berasingan, kemudian menekannya rata. Susunan menentukan apa yang kelihatan: satah hadapan menutup apa sahaja di bawahnya, dan lubang yang dipotong pada satah tengah membiarkan satah belakang kelihatan. Apabila ditekan rata, timbunan itu ialah satu gambar, tetapi susunannya masih dibaca sebagai dekat dan jauh.</p>
      <p>Sustained Investigation anda boleh menunjukkan proses dengan cara ini: imej karya sebelum dan selepas lapisan ditambah ialah bukti visual latihan dan semakan semula.</p>
    `,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: "Tiga satah, ditarik berasingan",
  },
  {
    kicker: '1.6', title: "Bentuk", sub: "isi padu tersirat pada permukaan rata",
    body: `
      <p class="lede"><b>Bentuk</b> mempunyai tiga dimensi: tinggi, lebar dan kedalaman. Karya 2-D tidak boleh mempunyai kedalaman sebenar, jadi ia <b>membayangkan</b> bentuk, kebanyakannya dengan nilai.</p>
      <p>Rajah meletakkan bulatan rata (rupa) di sebelah bulatan yang sama yang dimodelkan dengan enam nilai. Yang kedua dibaca sebagai sfera, namun ia serata yang pertama: seret rajah untuk memutarkannya dan lihat.</p>
      ${tbl(['part', 'step', "tempat ia jatuh"], [
        ['highlight', M.SPHERE.highlight, "tompok paling terang, menghadap cahaya"],
        ['light', M.SPHERE.light, "sisi yang menghadap cahaya"],
        ['halftone', M.SPHERE.halftone, "tempat permukaan berpaling menjauh"],
        ['core shadow', M.SPHERE['core shadow'], "jalur paling gelap pada bentuk, tempat ia menghadap menjauh"],
        ['reflected light', M.SPHERE['reflected light'], "cahaya yang dipantulkan dari tanah, pada tepi bayang"],
        ['cast shadow', M.SPHERE['cast shadow'], "di atas tanah, jauh dari cahaya"],
      ])}
      <p>Langkahnya berada pada skala nilai 1 hingga ${M.STEPS} (halaman 1.7), dipilih untuk rajah. Dua kesilapan lazim: menjadikan cahaya pantulan sama terang dengan sisi yang disinari (ia milik bayang: di sini langkah ${M.SPHERE['reflected light']}, lebih cerah daripada bayang teras iaitu ${M.SPHERE['core shadow']} tetapi jauh lebih gelap daripada cahaya iaitu ${M.SPHERE.light}), dan melukis garis luar gelap sepenuhnya di sekeliling, yang meratakan bentuk kembali menjadi rupa.</p>
      <p>Apabila cahaya berayun, setiap nilai bergerak bersamanya: sorotan ke arah cahaya, bayang jatuh menjauhinya. Cahaya yang konsisten merentasi seluruh karya ialah bukti visual kemahiran.</p>
    `,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: "Bulatan menjadi sfera",
  },
  {
    kicker: '1.7', title: "Nilai dan kontras nilai", sub: "skala nilai; kontras menjadikan benda kelihatan",
    body: `
      <p class="lede"><b>Nilai</b> ialah betapa cerah atau gelap sesuatu, daripada putih hingga hitam. Setiap warna juga mempunyai nilai (Bab 3), sebab itu gambar foto yang ditukar kepada skala kelabu masih boleh dibaca.</p>
      <p><b>Skala nilai</b> membahagi julat kepada langkah sekata. Skala dalam rajah ada ${M.STEPS}: langkah 1 putih, langkah ${M.STEPS} hitam, langkah ${(M.STEPS + 1) / 2} kelabu pertengahan. Membuatnya dengan tangan, dengan setiap langkah kelihatan berjarak sama daripada yang seterusnya, ialah latihan kawalan yang piawai.</p>
      <p><b>Kontras nilai</b> ialah perbezaan antara nilai yang berjiran. Rajah menetapkan petak pada langkah ${M.CONTRAST.fig} dan menyapu latar di bawahnya daripada 1 hingga ${M.STEPS}. Pada kedua-dua hujung skala petak itu paling jelas, dengan kontras ${M.CONTRAST.fig - 1} langkah; apabila latar menghampiri langkah ${M.CONTRAST.fig} tepinya pudar, dan apabila sepadan, petak itu hilang.</p>
      <ul>
        <li><b>Kontras tinggi</b> (nilai berjauhan) menjadikan tepi tajam dan menarik mata: kontras terkuat dalam karya selalunya titik fokusnya.</li>
        <li><b>Kontras rendah</b> (nilai berdekatan) menjadikan tepi lembut, senyap dan beratmosfera, dan membiarkan rupa bercantum.</li>
      </ul>
      <p>Satu semakan pantas untuk mana-mana karya: ambil gambarnya dalam skala kelabu. Jika bahagian penting tidak menonjol, nilainya terlalu dekat, apa pun warnanya.</p>
    `,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: "Satu figura, latar yang disapu",
  },
  {
    kicker: '1.7', title: "Kunci tinggi, kunci rendah, chiaroscuro", sub: "julat nilai yang digunakan sesebuah karya",
    body: `
      <p class="lede"><b>Kunci</b> sesebuah karya ialah bahagian skala nilai tempat ia berada. Subjek yang sama dalam kunci yang berbeza terasa berbeza.</p>
      <ul>
        <li><b>Kunci tinggi</b>: kebanyakannya nilai cerah. Dalam rajah, langkah ${rng('high')} sahaja. Ia dibaca sebagai lapang, terang, lembut atau tenang.</li>
        <li><b>Kunci rendah</b>: kebanyakannya nilai gelap, langkah ${rng('low')} di sini. Ia dibaca sebagai muram, misteri atau akrab.</li>
        <li><b>Chiaroscuro</b> (bahasa Itali untuk “cerah-gelap”): kontras cahaya dan bayang yang kuat yang memodelkan bentuk secara dramatik, di sini seluruh julat, langkah ${rng('chiaro')}, dengan cahaya jatuh daripada langkah ${K('chiaro').tones.light} ke ${K('chiaro').tones['core shadow']} merentasi bentuk dan latar yang gelap. Bentuknya yang paling melampau, kebanyakannya kegelapan dengan beberapa kawasan bercahaya, dipanggil tenebrisme, dikaitkan dengan Caravaggio.</li>
      </ul>
      <p>Rajah mengekalkan susunan sfera dan hanya mengubah nilainya; kurungan merah menandakan langkah yang digunakan oleh setiap kunci.</p>
      <p>Memilih kunci ialah keputusan tentang suasana, dan ia boleh menjadi sebahagian daripada inkuiri: pelajar yang menyiasat ingatan mungkin mengekalkan siri dalam kunci tinggi dan pudar, kemudian beralih ke kunci rendah untuk ingatan yang lebih sukar dihadapi. Menulis pilihan itu ialah bukti bahawa kemahiran berkhidmat kepada idea.</p>
    `,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: "Satu sfera, tiga kunci",
  },
  {
    kicker: '1.8', title: "Tekstur", sub: "sebenar, tiruan dan rekaan",
    body: `
      <p class="lede"><b>Tekstur</b> ialah kualiti permukaan: kasar, licin, lembut, berbutir, licin berkilat. Dalam karya 2-D, ia terdapat dalam tiga jenis.</p>
      ${tbl(['kind', "apa itu", 'examples'], [
        ['actual', "wujud secara fizikal: ia boleh dirasa", "cat tebal (impasto), kolaj, pasir dalam cat, sulaman, kertas timbul"],
        ['simulated', "dilukis atau difoto supaya kelihatan seperti permukaan sebenar", "urat kayu yang dilukis dengan pensel, bulu yang dicat, gambar foto karat"],
        ['invented', "corak tanda yang tidak meniru permukaan sebenar", "pengarsiran, simbol berulang, corak digital"],
      ])}
      <p>Rajah menjalankan hujung jari merentasi ketiga-tiga panel. Pada tekstur sebenar ia naik dan turun mengikut rabung; pada dua yang lain ia kekal rata, kerana kedua-duanya rata. Tekstur tiruan dan rekaan bersifat <b>visual</b>: dilihat, tidak dirasa.</p>
      <p>Dalam portfolio, pembaca hanya melihat imej digital, jadi tekstur sebenar mesti difoto supaya kelihatan: cahaya dari sudut rendah merentasi permukaan menjadikan bahagian yang timbul menonjol, dan imej perincian boleh menunjukkannya dari dekat. Tekstur juga mengubah nilai: kawasan kasar menangkap bayang kecil dan dibaca lebih gelap daripada kawasan licin daripada bahan yang sama.</p>
    `,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: "Dirasa dan dilihat",
  },
  {
    kicker: '1.9', title: "Ruang", sub: "positif dan negatif; cetek dan dalam; kedalaman tersirat",
    body: `
      <p class="lede"><b>Ruang</b> ialah kawasan di sekeliling, di antara dan di dalam sesuatu. Dalam karya 2-D, ruang mempunyai dua makna: ruang rata pada permukaan, dan ilusi kedalaman.</p>
      <p><b>Ruang positif dan ruang negatif</b> berfungsi seperti rupa positif dan rupa negatif (halaman 1.4): kawasan yang diduduki objek, dan kawasan di sekelilingnya. Ruang negatif yang luas boleh mengasingkan dan menonjolkan subjek; ruang yang sesak boleh terasa sibuk atau tegang.</p>
      <p><b>Ruang cetek dan ruang dalam.</b> Dalam ruang cetek, semuanya terletak dekat dengan satah gambar, seperti rupa pada dinding; dalam ruang dalam, gambar seolah-olah terbuka ke belakang seperti tingkap. Rajah menggerakkan tiga rupa di antara kedua-duanya. Rata: satu saiz, satu garis asas, satu nilai tona. Dalam, rupa-rupa itu menggunakan empat petunjuk kedalaman:</p>
      <ul>
        <li><b>Pertindihan</b>: rupa yang menutup rupa lain kelihatan berada di hadapan.</li>
        <li><b>Saiz</b>: benda yang sama dilukis lebih kecil kelihatan lebih jauh.</li>
        <li><b>Kedudukan</b>: lebih tinggi pada satah gambar (lebih dekat dengan ufuk) kelihatan lebih jauh.</li>
        <li><b>Nilai tona dan perincian</b>: benda yang jauh lebih cerah, kurang kontras dan kurang terperinci (perspektif atmosfera).</li>
      </ul>
      <p>Tiada satu pun daripada ini ialah kedalaman sebenar; ruang itu hanya <b>tersirat</b>. Perspektif linear, petunjuk yang paling kuat, ada halamannya sendiri dalam Bab 4.</p>
`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: "Cetek ke dalam",
  },
  {
    kicker: '1.10', title: "Kelegapan dan kelutsinaran", sub: "apa yang disorokkan oleh satah, dan apa yang dibiarkan menembusinya",
    body: `
      <p class="lede"><b>Kelegapan</b> ialah sejauh mana satah menyembunyikan apa yang ada di belakangnya; <b>kelutsinaran</b> ialah sejauh mana satah membiarkan cahaya menembusinya. Keduanya ialah satu skala yang dilihat dari dua hujung: 100% legap bermakna langsung tidak lutsinar.</p>
      <p>Rajah memutarkan satah merah daripada ${pc(M.OP.max)} legap kepada ${pc(M.OP.min)} dan kembali semula. Apabila legap, satah itu hanya menutup satah biru, dan kelihatan sebagai dua rupa, satu di hadapan. Apabila lutsinar, kawasan pertindihan muncul sebagai <b>rupa ketiga</b> dengan nilai tona dan warnanya sendiri, dan kedua-dua satah seolah-olah menembusi satu sama lain.</p>
      <p>Lapisan lutsinar juga bertambah. Di sebelah kanan, helaian filem berwarna yang sama masing-masing membiarkan ${pc(1 - M.FILM.a)} daripada apa yang ada di belakangnya menembusi. Satu helaian menggelapkan kertas sebanyak ${pc(M.cover(1))}; di mana dua helaian bertindih, ${pc(M.cover(2))} (bukan ${pc(2 * M.FILM.a)}); di mana tiga helaian bertindih, ${pc(M.cover(3))}. Setiap helaian meloloskan ${pc(1 - M.FILM.a)} daripada apa yang sampai kepadanya, jadi cahaya yang tinggal ialah ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × … dan kegelapannya ialah 1 tolak nilai itu.</p>
      <p>Dalam amalan: lapisan cat air, kertas surih dan kertas tisu, kelegapan lapisan dalam perisian digital, dedahan berganda dalam fotografi, dakwat pada asetat. Satah lutsinar yang bertindih ialah cara untuk menunjukkan dua perkara serentak, atau satu perkara melalui perkara lain, yang sering sesuai dengan idea tentang ingatan, identiti atau masa.</p>
`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: "Legap ke lutsinar",
  },
  {
    kicker: '1.11', title: "Masa", sub: "urutan, gerakan tersirat, siri",
    body: `
      <p class="lede">Imej pegun hanyalah satu detik, tetapi karya 2-D masih boleh menunjukkan <b>masa</b>: perubahan, susunan dan gerakan.</p>
      <ul>
        <li><b>Urutan</b>: bingkai berasingan yang dibaca mengikut susunan, seperti dalam komik, papan cerita dan urutan foto. Masa berlalu dalam jurang antara bingkai. Dalam rajah, mata membaca ${M.FRAMES} bingkai dari kiri ke kanan, dan sebiji bola naik dan turun merentasinya. Foto kuda berlari Eadweard Muybridge (${M.MUYBRIDGE}) memecahkan satu gerakan kepada satu urutan.</li>
        <li><b>Gerakan tersirat</b>: satu bingkai mencadangkan pergerakan, dengan imej berulang dan pudar (${M.GHOSTS} bayang di belakang bola), kabur, garisan kelajuan, pepenjuru atau figura yang ditangkap di pertengahan langkah. <i>Nude Descending a Staircase, No. 2</i> (${M.DUCHAMP}) oleh Marcel Duchamp menindihkan banyak kedudukan satu figura.</li>
        <li><b>Siri</b>: beberapa karya yang dibuat untuk dilihat bersama, setiap satu ialah variasi, supaya perubahan antara karya-karya itu menjadi sebahagian daripada maknanya. Claude Monet melukis siri timbunan jerami dalam cahaya dan musim yang berubah-ubah (1890–91).</li>
      </ul>
      <p>Masa juga terbina dalam portfolio. Imej pegun daripada video dan animasi diterima, dan Sustained Investigation itu sendiri ialah urutan sepanjang masa: ${M.PORTFOLIO.siImages} imej yang menunjukkan bagaimana sesuatu inkuiri berkembang melalui latihan, eksperimen dan semakan semula. Susunan anda mempersembahkan imej-imej itu menceritakan kisah tersebut.</p>
`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: "Satu urutan dan satu bingkai",
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: "Titik: satu kedudukan pada satah gambar. Apabila digerakkan, ia melukis garisan.", facts: () => [['dimensions', "tiada: hanya satu kedudukan"]] },
  line0: { text: "Garisan yang ditinggalkan oleh titik yang bergerak. Apabila tertutup, ia membatasi satu rupa.", facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: "Rupa yang dibatasi oleh garisan tertutup, kemudian diisi dengan satu nilai tona.", facts: () => [['value', `langkah ${M.INTRO.valueStep} daripada ${M.STEPS}`]] },
  elements: { text: "Tiga belas unsur kemahiran 2-D dalam CED: bahagian yang membentuk karya 2-D.", facts: () => [['count', `${M.ELEMENTS.length}`], ['color', "bab tersendiri, Bab 3"]] },
  principles: { text: "Prinsip: bagaimana unsur-unsur disusun. Bab 2.", facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: "Satu unsur pada satu masa, beserta maksudnya.", facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: "Empat perkataan dalam rubrik untuk tahap kemahiran yang ditunjukkan oleh bukti visual, seperti yang ditakrifkan oleh istilahnya.", facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: "Satu titik tunggal: kedudukannya, berhampiran pusat atau berhampiran tepi, mewujudkan ketegangannya dengan format.", facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [["dari pusat", `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: "Titik dalam satu baris: tidak bersentuhan, tetapi mata menyambungkannya menjadi garisan tersirat.", facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: "Stipling: titik yang dirapatkan supaya ketumatannya menghasilkan nilai tona. Lebih banyak titik, lebih gelap tona.", facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', "naik dari kiri ke kanan"]] },
  actual: { text: "Garisan sebenar: tanda berterusan yang benar-benar dilukis.", facts: () => [['examples', "pensel, dakwat, benang, sapuan vektor"]] },
  implied: { text: "Garisan tersirat: sengkang dengan jurang. Mata menutupnya dan membaca satu garisan.", facts: () => [['also', "tepi yang sejajar, satu baris titik, satu pandangan"]] },
  contour: { text: "Garisan kontur: tepi sesuatu bentuk, diikuti dengan perlahan dan tepat.", facts: () => [['variants', "kontur buta, kontur silang"]] },
  gesture: { text: "Garisan gestur: pantas dan bebas, untuk gerakan, berat dan aksi.", facts: () => [['speed', "saat, bukan minit"]] },
  stroke: { text: "Satu sapuan yang ketebalannya mengikut tekanan pen.", facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: "Tekanan sepanjang sapuan (nombor rajah itu sendiri): ringan di hujung, penuh di tengah.", facts: () => [["julat separuh lebar", `${M.W.min} to ${M.W.max}`]] },
  quality: { text: "Kualiti garisan: sifat sesuatu garisan, tanpa mengira lorongnya.", facts: () => M.QUALITY.map((q, i) => [q, ["tenang, mengalir", "tegang, gelisah", "ragu-ragu, tersirat"][i]]) },
  dir: { text: "Garisan yang berpusing separuh pusingan, dan apa yang cenderung dicadangkan oleh setiap arah.", facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: "Satu rupa, daripada segi empat sama (geometri) kepada garis luar bebas (organik). Hanya tepinya yang berubah.", facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: "Rupa geometri: sekata, boleh diukur, buatan manusia.", facts: () => [['shapes', "bulatan, segi tiga, segi empat sama"]] },
  org: { text: "Rupa organik: tidak sekata dan bebas, seperti benda hidup.", facts: () => [["kelihatan sebagai", "semula jadi, lembut, hidup"]] },
  format: { text: "Format: tepi karya. Di dalamnya, segala-galanya positif atau negatif.", facts: () => [["saiz di sini", `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: "Rupa positif: figura, perkara yang diambil oleh mata sebagai subjek.", facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? "diangkat keluar" : "di tempatnya"]] },
  negative: { text: "Rupa negatif: kawasan di sekeliling rupa positif. Ia berkongsi setiap tepi dengannya.", facts: () => [["semak dengan", "melihatnya bersendirian: adakah ia menarik?"]] },
  back: { text: "Satah belakang: latar yang menjadi tapak lapisan lain.", facts: () => [['order', "1 daripada 3, paling jauh"]] },
  middle: { text: "Satah tengah: jalur yang berlubang, supaya satah belakang kelihatan melaluinya.", facts: () => [['order', "2 daripada 3"]] },
  front: { text: "Satah hadapan: paling dekat, dan menutup apa yang ada di bawahnya.", facts: () => [['order', "3 daripada 3, paling dekat"]] },
  flat: { text: "Satu bulatan: sebuah rupa, satu nilai tona rata, tiada isi padu.", facts: () => [['values', '1']] },
  sphere: { text: "Bulatan yang sama dimodelkan dengan enam nilai tona: ia kelihatan sebagai sfera, walaupun rata.", facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: "Cahaya: arahnya menentukan di mana setiap nilai tona jatuh.", facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}° (90° ialah tegak di atas)`]] },
  legend: { text: "Enam nilai tona yang digunakan untuk memodelkan sfera itu, pada skala 1 hingga 9.", facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `Skala nilai tona dengan ${M.STEPS} langkah sekata, putih ke hitam.`, facts: () => [["langkah 1", 'white'], [`step ${(M.STEPS + 1) / 2}`, "kelabu sederhana"], [`step ${M.STEPS}`, 'black']] },
  ground: { text: "Latar di bawah figura, menyapu skala itu.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `Figura, tetap pada langkah ${M.CONTRAST.fig}. Kejelasannya bergantung hanya pada kontras dengan latarnya.`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: "Di mana latar berada pada skala nilai tona sekarang.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: "Latar: nilai tona latar belakang, ditetapkan oleh kunci.", facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: "Sfera yang sama dimodelkan dalam setiap kunci: hanya nilai tona yang berubah.", facts: s => [['key', tones(s).name]] },
  keyscale: { text: "Skala nilai tona yang digunakan oleh kunci itu.", facts: () => [['steps', `1 hingga ${M.STEPS}`]] },
  bracket: { text: "Julat langkah yang digunakan oleh kunci ini.", facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: "Tekstur sebenar: rabung timbul, benar-benar ada. Hujung jari dapat merasainya.", facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: "Tekstur simulasi: bunga kayu, dilukis. Ia kelihatan seperti permukaan tetapi rata.", facts: () => [['felt', "tidak: visual sahaja"]] },
  tinvented: { text: "Tekstur rekaan: corak tanda yang tidak meniru apa-apa yang nyata.", facts: () => [['felt', "tidak: visual sahaja"]] },
  tip: { text: "Hujung jari bergerak merentasi tiga panel: ia hanya naik di atas tekstur sebenar.", facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: "Satah gambar. Kawasan di sekeliling rupa ialah ruang negatif.", facts: () => [["petunjuk kedalaman", M.CUES.join(', ')]] },
  snear: { text: "Rupa hampir: dalam ruang dalam, paling besar, paling rendah, paling gelap, dan menindih rupa tengah.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: "Rupa tengah: ditutup oleh rupa hampir, jadi ia kelihatan berada di belakangnya.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: "Rupa jauh: paling kecil, paling tinggi dan paling cerah.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: "Garis ufuk: rupa yang diletakkan lebih dekat dengannya kelihatan lebih jauh.", facts: () => [['cue', 'placement']] },
  behind: { text: "Satah di belakang: legap, sentiasa.", facts: () => [['opacity', '100%']] },
  frontop: { text: "Satah hadapan: kelegapannya berubah. Apabila legap, ia menyembunyikan kawasan pertindihan; apabila lutsinar, kawasan pertindihan menjadi rupa ketiga.", facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `Helaian filem berwarna yang sama. Setiap satu membiarkan ${pc(1 - M.FILM.a)} daripada apa yang ada di belakangnya menembusi, jadi kawasan pertindihan menjadi gelap sebanyak 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ.`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `Satu urutan ${M.FRAMES} bingkai: satu detik setiap satu, dibaca mengikut susunan.`, facts: () => [["masa berlalu", "di antara bingkai"]] },
  playhead: { text: "Bingkai yang sedang dibaca sekarang.", facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: "Gerakan tersirat dalam satu bingkai: bola dan tempat ia berada tadi.", facts: () => [['devices', "imej berulang, kabur, garisan kelajuan"]] },
  ghosts: { text: "Imej bola yang berulang dan pudar: mata membacanya sebagai laluan bola.", facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
