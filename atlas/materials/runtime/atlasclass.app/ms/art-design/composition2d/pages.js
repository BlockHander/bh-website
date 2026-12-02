// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const f = M.f;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sq = M.SQUARES.map(q => f(q.s, 3));
const neg = M.NEG.gap.map(g => pc(M.posShare(g)));
const view = k => M.VIEWS.find(v => v.key === k);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Komposisi dan ruang", sub: "satah gambar, strukturnya, laluan mata dan ilusi kedalaman",
    body: `
      <p class="lede">Komposisi ialah susunan segala-galanya di dalam tepi sesebuah karya: di mana setiap benda diletakkan, betapa besarnya, apa yang dibiarkan kosong, dan urutan mata penonton menemui semuanya.</p>
      <p>Rajah menunjukkan keputusan asas. <b>Satah gambar</b> yang rata (${M.PLANE.w} × ${M.PLANE.h}, format 3:2) memuatkan satu <b>titik fokus</b> merah dan satu ufuk. Titik fokus berpindah dari pusat tepat ke setiap satu daripada empat tempat garis yang membahagi satah kepada sepertiga bersilang, dan ufuk bergerak bersamanya. Tiada apa-apa lain yang berubah, namun setiap susunan terasa berbeza: tenang atau gelisah, sesak atau lapang.</p>
      <p><b>Ruang</b> bermaksud dua perkara dalam karya 2-D. Ia ialah luas sebenar satah gambar, dikongsi antara rupa dan ruang di sekelilingnya (<b>hubungan figura/latar</b>). Dan ia ialah <i>ilusi</i> kedalaman: permukaan rata yang dibuat kelihatan seperti terbuka ke belakang menjadi jarak.</p>
      <p>Bab ini mengikut urutan itu: satah gambar, format dan pangkasannya; struktur yang menyusunnya (sepertiga, nisbah emas, grid reka letak); berat visual dan laluan mata; ruang negatif; kemudian petunjuk yang mencipta kedalaman, perspektif linear, pemendekan perspektif dan sudut pandangan; dan akhirnya lakaran kecil, tempat komposisi dirancang.</p>
      <p>Portfolio AP 2-D Art and Design tiada peperiksaan bertulis. Komposisi diberi skor sebagai sebahagian daripada <b>kemahiran 2-D</b>: baris D rubrik Sustained Investigation dan kriteria B skor Selected Works. Senarai kemahiran 2-D College Board menamakan ruang, satah, keseimbangan, gerakan, penekanan, kadar banding, skala, hierarki dan hubungan figura/latar, yang kesemuanya digunakan dalam bab ini.</p>
    `,
    cam: { target: [ST.thirds, 4.4, 0], az: -8, el: 10, dist: 52 }, lit: 'focal', look: {}, scene: 'thirds',
    fig: "Titik fokus menemui tempatnya",
  },
  {
    kicker: '4.1', title: "Satah gambar dan formatnya", sub: "permukaan rata, bentuknya dan nisbah aspeknya",
    body: `
      <p class="lede">Setiap karya 2-D bermula sebagai permukaan rata yang bertepi: kertas, kanvas, cetakan, skrin. Permukaan itu ialah <b>satah gambar</b>, dan tepinya ialah garisan pertama dalam komposisi.</p>
      <p>Ada dua cara untuk memikirkannya, dan pelukis menggunakan kedua-duanya. Sebagai <b>permukaan rata</b>, ia ialah medan untuk dibahagi dengan rupa, garisan dan satah, dan segala-galanya padanya berkait dengan tepi. Sebagai <b>tingkap</b>, ia ialah kaca yang kita lihat melaluinya ke ruang yang dibayangkan; Leon Battista Alberti memerihalkan lukisan sebagai tingkap terbuka dalam <i>On Painting</i> (1435).</p>
      <p><b>Format</b> ialah bentuk dan saiz satah gambar. <b>Nisbah aspek</b>nya ialah lebar kepada tinggi, sering ditulis sebagai nisbah (3:2) atau perpuluhan (lebar ÷ tinggi). Rajah mengekalkan satu luas dan mengubah bentuknya:</p>
      ${tbl(['format', "lebar ÷ tinggi", "terdapat dalam"], M.FORMATS.map(F => [F.name, f(M.ratioOf(F), 3), F.where]))}
      <ul>
        <li>Format <b>mengufuk</b> (landskap) menekankan lebar: panorama, ketenangan, gerakan dari sisi ke sisi.</li>
        <li>Format <b>menegak</b> (potret) menekankan tinggi: figura berdiri, menara, kejatuhan dari atas ke bawah.</li>
        <li>Format <b>segi empat sama</b> menarik ke arah pusat dan ketenangan, kerana tiada arah yang mendominasi.</li>
      </ul>
      <p>Kertas ISO ialah 1:√2 supaya helaian yang dipotong separuh mempunyai bentuk yang sama: separuh A4 ialah A5. Pilih format sebelum menyusun, kerana rupa yang sama yang disusun untuk format lebar jarang bertahan apabila dihimpit ke dalam format tinggi.</p>
    `,
    cam: { target: [ST.format, 4.8, 0], az: -6, el: 8, dist: 50 }, lit: 'format', look: {}, scene: 'format',
    fig: "Satu luas, lima format",
  },
  {
    kicker: '4.2', title: "Pemangkasan dan pembingkaian", sub: "memilih tepi dan apa yang dipotongnya",
    body: `
      <p class="lede"><b>Pangkasan</b> menentukan apa yang ada dalam gambar dan apa yang ditinggalkan. Menggerakkan tepi mengubah saiz subjek, tempatnya, dan apa yang kelihatan menjadi isi gambar, tanpa mengubah subjek itu langsung.</p>
      <p>Rajah memangkas satu medan ${M.FIELD.w} × ${M.FIELD.h} dengan empat cara. Dalam seluruh medan, subjek merah memenuhi ${pc(M.subjShare(M.CROPS[0]))} gambar dan ialah satu rupa di antara banyak. Petak rapat ${M.CROPS[1].w} × ${M.CROPS[1].h} menjadikannya ${pc(M.subjShare(M.CROPS[1]))} gambar: tiada keraguan tentang isinya. Pangkasan menegak ${M.CROPS[2].w} × ${M.CROPS[2].h} (4:5) meletakkannya pada persilangan dua garis sepertiga. Pangkasan terakhir menjalankan tepinya terus melalui subjek.</p>
      <ul>
        <li><b>Pangkasan rapat</b> meningkatkan penekanan, skala dan keakraban, dan boleh menjadikan benda yang biasa sukar dikenali. <b>Pangkasan longgar</b> memberi konteks dan ruang.</li>
        <li>Komposisi <b>tertutup</b> mengekalkan segala-galanya di dalam tepi. Komposisi <b>terbuka</b> membiarkan rupa melepasi tepi, membayangkan gambar bersambung melepasi bingkai.</li>
        <li>Pangkasan melalui sesuatu rupa mencipta ketegangan. Jika dibuat dengan sengaja, ia pilihan yang kuat; jika tidak sengaja (kepala terpotong di dagu, rupa yang hanya menyentuh tepi dalam satu <b>tangen</b>) ia dibaca sebagai kesilapan.</li>
      </ul>
      <p><b>Pembingkaian</b> ialah menyusun benda di dalam tepi, termasuk bingkai dalam gambar, seperti ambang pintu, tingkap atau jurang antara rupa, yang mengelilingi subjek dan menunjuk kepadanya.</p>
      <p>Pemangkasan berfungsi dalam setiap medium: kad pembidik yang diangkat semasa melukis daripada pemerhatian, bingkai kamera, atau pangkasan dalam perisian. Pemangkasan juga mengubah format, jadi keputusan 4.1 dibuat semula.</p>
    `,
    cam: { target: [ST.crop, 5.2, 0], az: -6, el: 8, dist: 58 }, lit: 'cropFrame', look: {}, scene: 'crop',
    fig: "Empat gambar dalam satu medan",
  },
  {
    kicker: '4.3', title: "Petua sepertiga", sub: "grid sembilan dan empat persilangannya",
    body: `
      <p class="lede">Bahagikan satah gambar kepada sepertiga dengan dua garis menegak dan dua garis mengufuk. <b>Petua sepertiga</b> mencadangkan meletakkan titik fokus berhampiran salah satu daripada empat persilangan, dan ufuk pada salah satu garis dan bukan melintasi tengah.</p>
      <p>Pada satah ${M.PLANE.w} × ${M.PLANE.h} dalam rajah, garis jatuh pada ${f(M.PLANE.w / 3, 0)} dan ${f(2 * M.PLANE.w / 3, 0)} melintang serta ${f(M.PLANE.h / 3, 2)} dan ${f(2 * M.PLANE.h / 3, 2)} ke atas. Setiap persilangan membahagi kedua-dua arah kepada bahagian tidak sama, satu kepada dua. Titik fokus di tengah dan ufuk melalui tengah membahagi satah kepada dua bahagian sama: simetri dan tenang. Apabila tidak di tengah, bahagian ruang yang lebih besar menjadi aktif, dan mata mempunyai tempat untuk bergerak.</p>
      <p>Namanya datang daripada <i>Remarks on Rural Scenery</i> (1797) oleh John Thomas Smith, tetapi ia panduan, bukan hukum. Meletakkan di tengah juga ialah pilihan: untuk keformalan, simetri, konfrontasi, atau subjek yang merenung terus ke hadapan. Pembaca tidak memberi skor portfolio dengan menyemak sepertiga; mereka mencari keputusan yang jelas berfaedah untuk karya itu.</p>
      <p>Gunakannya sebagai titik permulaan. Letakkan titik fokus, kemudian nilai keseimbangan, ruang yang tinggal dan laluan yang diambil mata, yang dibincangkan satu demi satu pada halaman seterusnya.</p>
    `,
    cam: { target: [ST.thirds, 4.2, 0], az: -4, el: 6, dist: 44 }, lit: 'thirdsGrid', look: {}, scene: 'thirds',
    fig: "Sepertiga dan empat persilangan",
  },
  {
    kicker: '4.4', title: "Nisbah emas", sub: "φ ≈ 1.618: apa itu dan apa yang bukan",
    body: `
      <p class="lede">Bahagikan satu garisan supaya keseluruhan kepada bahagian yang lebih panjang sama seperti bahagian yang lebih panjang kepada yang lebih pendek. Nisbah yang melakukannya ialah <b>nisbah emas</b>, φ (phi) = (1 + √5) ÷ 2 = ${f(M.PHI, 6)}…</p>
      <p>Euclid memerihalkan pembahagian ini, sebagai “extreme and mean ratio,” dalam <i>Elements</i> sekitar 300 BCE. Nombornya berkait: 1 ÷ φ = φ − 1 = ${f(1 / M.PHI, 3)}, dan φ² = φ + 1 = ${f(M.PHI ** 2, 3)}. <b>Segi empat tepat emas</b> mempunyai sisi dalam nisbah φ. Potong satu petak daripada satu hujung dan bahagian yang tinggal ialah segi empat tepat emas lagi, yang dilakukan rajah ${M.GOLD.n} kali: daripada sisi pendek ${sq[0]}, petaknya ialah ${sq.slice(1, 5).join(', ')} dan seterusnya, setiap segi empat tepat yang tinggal masih ${f(M.PHI, 3)} kepada 1.</p>
      <p>Nisbah <b>nombor Fibonacci</b> yang bersebelahan (${M.FIB.join(', ')}…) menghampiri φ: 8 ÷ 5 = ${f(8 / 5, 3)}, 13 ÷ 8 = ${f(13 / 8, 3)}, 21 ÷ 13 = ${f(21 / 13, 3)}.</p>
      <p><b>Keratan emas</b> bagi satu lebar jatuh ${f(M.GOLDEN_CUT, 3)} sepanjang jalan melintang (${f(1 - M.GOLDEN_CUT, 3)} dari sisi lain), hampir dengan garis dua pertiga pada ${f(2 / 3, 3)}. “Grid phi” ialah grid sepertiga yang ditarik sedikit ke arah pusat. Sesetengah pereka menggunakannya dengan sengaja: Le Corbusier membina sistem kadar banding Modulornya (1948) berdasarkannya.</p>
      <p>Berhati-hati dengan mitos. Dakwaan bahawa Parthenon, Piramid Besar, <i>Mona Lisa</i> atau cengkerang nautilus dibina berdasarkan φ tidak bertahan terhadap ukuran yang teliti; kebanyakannya bergantung pada pilihan titik yang diukur. Eksperimen sejak yang dilakukan Gustav Fechner pada 1870-an tidak menunjukkan dengan meyakinkan bahawa orang lebih suka segi empat tepat emas. Ia satu sistem kadar banding di antara yang lain (√2 pada kertas, nisbah mudah seperti 2:3), bukan formula untuk keindahan.</p>
    `,
    cam: { target: [ST.golden, 4.6, 0], az: -4, el: 6, dist: 46 }, lit: 'squares', look: {}, scene: 'golden',
    fig: "Segi empat tepat emas dalam segi empat tepat emas",
  },
  {
    kicker: '4.5', title: "Grid reka letak", sub: "jidar, lajur, alur dan baris",
    body: `
      <p class="lede"><b>Grid</b> ialah set panduan tidak kelihatan yang membahagi satah gambar kepada bahagian sekata. Unsur yang diletakkan padanya berkongsi tepi dan lebar, jadi halaman, poster atau siri karya bersatu.</p>
      <ul>
        <li><b>Jidar</b>: ruang antara tepi halaman dengan kawasan aktif tempat kandungan diletakkan.</li>
        <li><b>Lajur</b>: pembahagian menegak kawasan aktif. <b>Baris</b> membahaginya secara mengufuk; lajur dan baris bersama membentuk <b>modul</b>.</li>
        <li><b>Alur</b> (gutter): jurang antara lajur dan baris.</li>
      </ul>
      <p>Grid dalam rajah ialah halaman ${M.PAGE.w} × ${M.PAGE.h} in dengan jidar ${M.PAGE.m} in, meninggalkan kawasan aktif ${M.LIVE.w} × ${M.LIVE.h} in. Empat lajur dengan alur ${M.PAGE.gut} in masing-masing lebarnya (${M.LIVE.w} − 3 × ${M.PAGE.gut}) ÷ 4 = ${M.COL} in; lima baris masing-masing tingginya ${M.ROW} in. Blok yang merentasi <i>n</i> lajur ialah <i>n</i> lebar lajur campur <i>n</i> − 1 alur: dua lajur ${M.spanW(2)} in, tiga ${M.spanW(3)} in, keempat-empatnya ${M.spanW(4)} in.</p>
      <p>Enam blok yang sama melompat ke dalam tiga reka letak. Setiap satu bermula dan berakhir pada tepi lajur, jadi imej, tajuk dan teks sejajar walau ke mana ia bergerak. Penjajaran itu mencipta <b>kesatuan</b>; perbezaan saiz di sepanjang grid mencipta <b>hierarki</b>, memberitahu penonton apa yang perlu dibaca dahulu.</p>
      <p><i>Grid Systems in Graphic Design</i> (1981) oleh Josef Müller-Brockmann menggariskan kaedahnya untuk pereka. Grid juga berguna di luar reka letak: siri gambar foto modular, panel dalam urutan, atau struktur asas pelukis. Melanggar grid sekali, dengan sengaja, ialah cara yang kuat untuk memberi penekanan kepada satu unsur.</p>
    `,
    cam: { target: [ST.grid + 0.6, 4.8, 0], az: -4, el: 6, dist: 46 }, lit: 'img', look: {}, scene: 'grid',
    fig: "Satu grid, tiga reka letak",
  },
  {
    kicker: '4.6', title: "Berat visual", sub: "apa yang menjadikan sebahagian gambar terasa berat",
    body: `
      <p class="lede">Sesetengah bahagian komposisi menarik mata lebih kuat daripada yang lain dan kelihatan lebih berat. Tarikan itu ialah <b>berat visual</b>, dan mengimbanginya menghalang komposisi daripada terasa seperti akan terbalik.</p>
      <p>Berat bertambah dengan:</p>
      <ul>
        <li><b>Saiz</b>: rupa yang lebih besar lebih berat.</li>
        <li><b>Nilai dan kontras</b>: rupa gelap pada latar cerah (atau cerah pada gelap) mengatasi berat rupa yang nilainya dekat dengan latarnya.</li>
        <li><b>Warna</b>: warna tepu dan panas mengatasi berat warna kusam dan sejuk (bab 3).</li>
        <li><b>Pengasingan</b>: rupa yang bersendirian lebih berat daripada rupa yang sama dalam kumpulan.</li>
        <li><b>Kedudukan</b>: rupa yang jauh dari pusat, dan tinggi dalam gambar, lebih berat.</li>
        <li><b>Perincian dan tekstur</b>: kawasan yang sibuk lebih berat daripada yang polos; muka dan perkataan menarik mata dahulu.</li>
      </ul>
      <p>Rajah menjadikan ini peraturan praktis hipotesis: berat = luas × faktor nilai (${M.VW.light} untuk cerah, ${M.VW.dark} untuk gelap), dan kesan putarannya = berat × jarak dari pusat, seperti jongkang-jongket. Petak cerah besar (sisi ${M.LEFT.side}, berat ${M.weightOf(M.LEFT)}) terletak ${M.LEFT.d} dari pusat: ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}. Petak gelap kecil (sisi ${M.RIGHT.side}, berat ${M.weightOf(M.RIGHT)}) mengimbanginya hanya pada ${f(M.D_EVEN, 2)} dari pusat, kerana ${M.weightOf(M.RIGHT)} × ${f(M.D_EVEN, 2)} = ${M.MOM_L}.</p>
      <p>Tiada sesiapa mengukur berat dengan cara ini; mata yang menilainya. Namun idea itu benar: rupa kecil, gelap dan terasing yang jauh boleh mengimbangi rupa besar dan pucat berhampiran tengah. Itulah keseimbangan tak simetri, yang diletakkan bab 2 di sebelah simetri dan keseimbangan jejarian.</p>
    `,
    cam: { target: [ST.weight, 4.4, 0], az: -4, el: 6, dist: 48 }, lit: 'dense', look: {}, scene: 'weight',
    fig: "Berat melawan jarak",
  },
  {
    kicker: '4.7', title: "Laluan mata", sub: "kemasukan, titik fokus dan gerakan melalui komposisi",
    body: `
      <p class="lede">Penonton tidak menyerap gambar sekaligus. Mata mendarat di suatu tempat, biasanya titik yang paling ditekankan, kemudian bergerak dari satu kawasan ke kawasan lain. Mereka bentuk laluan itu ialah mereka bentuk <b>gerakan</b>.</p>
      <p>Laluan mata dalam rajah ialah laluan yang berkemungkinan bagi gambarnya, perhentian demi perhentian:</p>
      <ol>${M.STOPS.map(q => `<li><b>${q.name[0].toUpperCase() + q.name.slice(1)}</b>: ${q.why}.</li>`).join('')}</ol>
      <p>Dari baris, laluan berpatah kembali ke titik fokus, jadi mata beredar di dalam gambar dan bukan meninggalkannya.</p>
      <p>Apa yang menggerakkan mata:</p>
      <ul>
        <li><b>Kontras</b>: mata pergi dahulu ke perbezaan terkuat dalam nilai, warna, saiz atau perincian.</li>
        <li><b>Garisan dan tepi</b>, sebenar atau <b>tersirat</b>: garis pandangan, gerak isyarat menunjuk, tepi yang sejajar.</li>
        <li><b>Pepenjuru</b> terasa aktif dan membawa mata sepanjangnya; garis mengufuk dan menegak terasa stabil.</li>
        <li><b>Pengulangan</b> menetapkan irama yang diikuti mata.</li>
        <li><b>Hierarki</b>: pertama, kedua dan ketiga yang jelas, supaya mata tahu ke mana untuk pergi seterusnya.</li>
      </ul>
      <p>Perhatikan jalan keluar. Garis kuat yang terus menuju ke sudut membawa mata keluar daripada gambar; rupa berhampiran tepi yang berpaling ke dalam menghantarnya kembali. Kajian penjejakan mata pada skrin yang penuh teks mendapati pembaca bahasa yang ditulis dari kiri ke kanan cenderung bermula di kiri atas, jadi jika teks penting, itulah kemasukan yang semula jadi.</p>
    `,
    cam: { target: [ST.path, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'eyepath', look: {}, scene: 'path',
    fig: "Laluan untuk mata",
  },
  {
    kicker: '4.8', title: "Ruang negatif", sub: "hubungan figura/latar; ruang sebagai rupa",
    body: `
      <p class="lede">Setiap bahagian satah gambar ialah sama ada <b>ruang positif</b> (rupa, figura) atau <b>ruang negatif</b> (ruang di sekeliling dan antara rupa, latar). Ruang negatif bukan sisa: ia mempunyai rupa tersendiri, dan rupa itu sebahagian daripada komposisi.</p>
      <p>Rajah meletakkan empat petak gelap di sudut satah ${M.NEG.side} × ${M.NEG.side}. Lihat petak-petak itu dan ruang hanyalah latar belakang; lihat ruang itu dan ia menjadi tanda silang. Apabila jurang melebar daripada ${M.NEG.gap[0]} kepada ${M.NEG.gap[1]}, bahagian satah yang diduduki petak jatuh daripada ${neg[0]} kepada ${neg[1]}, dan tanda silang membesar daripada retakan menjadi rupa yang lebih kuat.</p>
      <ul>
        <li><b>Hubungan figura/latar</b>: bagaimana rupa positif dan negatif berkait. Apabila kedua-duanya dibaca sebagai rupa, hubungan itu <b>samar</b> dan boleh bertukar-tukar, seperti dalam rajah pasu-atau-dua-muka yang diterbitkan oleh ahli psikologi Edgar Rubin pada 1915.</li>
        <li>Ruang negatif <b>aktif</b> mempunyai rupa yang disengajakan dan melakukan kerja: ia memisahkan, membingkai atau menunjuk. Ruang negatif <b>pasif</b> ialah apa yang tinggal selepas rupa diletakkan.</li>
        <li><b>Ruang untuk memandang atau bergerak</b>: meninggalkan lebih banyak ruang di hadapan subjek yang menghadap atau bergerak ke satu arah memberinya tempat untuk pergi.</li>
      </ul>
      <p><i>Composition</i> (1899) oleh Arthur Wesley Dow mengajar idea Jepun tentang <b>notan</b>, keseimbangan jisim cerah dan gelap, sebagai latihan asas dalam hal ini. Melukis rupa negatif dan bukan objeknya juga ialah cara piawai untuk mendapatkan kadar banding yang betul, kerana rupa yang tidak biasa dilukis seperti yang dilihat, bukan seperti yang diandaikan.</p>
    `,
    cam: { target: [ST.negative - 0.8, 5.6, 0], az: -4, el: 6, dist: 48 }, lit: 'cross', look: {}, scene: 'negative',
    fig: "Ruang di antara ialah satu rupa",
  },
  {
    kicker: '4.9', title: "Tindihan, saiz dan penempatan", sub: "menjadikan permukaan rata kelihatan dalam",
    body: `
      <p class="lede">Satah gambar itu rata, tetapi beberapa petunjuk menjadikannya dibaca sebagai ruang yang dalam. Setiap satu ialah sesuatu yang sudah digunakan mata untuk menilai jarak di dunia.</p>
      <p>Rajah bermula dengan lima rupa serupa bersebelahan, kemudian menambah petunjuk satu demi satu:</p>
      <ul>
        <li><b>Tindihan</b>: rupa yang menutup sebahagian daripada rupa lain berada di hadapannya. Ia petunjuk tunggal yang paling kuat, dan berfungsi walaupun tiada apa-apa lagi.</li>
        <li><b>Saiz relatif</b>: bagi benda yang serupa, yang lebih kecil kelihatan lebih jauh. Di sini setiap rupa ialah ${f(M.DEPTH.shrink, 2)} saiz yang sebelumnya, jadi yang kelima ialah ${f(M.scaleOf(M.DEPTH.n - 1), 2)} saiz yang pertama.</li>
        <li><b>Penempatan menegak</b>: di atas tanah, benda yang lebih jauh terletak lebih tinggi dalam gambar, lebih dekat dengan ufuk. (Di atas aras mata ia terbalik: awan yang lebih jauh terletak lebih rendah, lebih dekat dengan ufuk.)</li>
      </ul>
      <p>Dua lagi petunjuk menceritakan perkara yang sama: <b>perincian dan tekstur</b> menjadi lebih halus dan padat dengan jarak, dan <b>perspektif atmosfera</b>, petunjuk terakhir yang ditambah rajah, ada pada halaman seterusnya.</p>
      <p>Bersama-sama, ia membahagi gambar kepada <b>latar depan</b>, <b>latar tengah</b> dan <b>latar belakang</b>. Sedikit petunjuk memberi <b>ruang cetek</b>, seperti lapisan kertas yang berdekatan; banyak petunjuk memberi <b>ruang dalam</b>. Tiada satu pun yang lebih baik. Satah rata yang bertindih juga ialah kemahiran 2-D (satah dan lapisan kedua-duanya ada dalam senarai College Board), dan petunjuk yang bercanggah antara satu sama lain, seperti rupa kecil yang menindih rupa besar, boleh mencipta kesamaran dengan sengaja.</p>
    `,
    cam: { target: [ST.depth, 4.6, 0], az: -4, el: 6, dist: 56 }, lit: 'shapes5', look: {}, scene: 'depth',
    fig: "Petunjuk kedalaman ditambah satu demi satu",
  },
  {
    kicker: '4.10', title: "Perspektif atmosfera", sub: "jarak dalam nilai, kontras dan warna",
    body: `
      <p class="lede">Udara tidak jernih sepenuhnya. Kelembapan dan habuk menyerakkan cahaya, jadi semakin jauh sesuatu, semakin banyak udara antaranya dengan mata, dan semakin ia pudar. Inilah <b>perspektif</b> <b>atmosfera</b> (atau <b>udara</b>).</p>
      <p>Dengan jarak, benda menjadi:</p>
      <ul>
        <li><b>Lebih cerah dalam nilai</b> dan <b>lebih rendah dalam kontras</b>: bahagian gelap naik ke arah nilai langit.</li>
        <li><b>Kurang terperinci</b>, dengan tepi yang lebih lembut.</li>
        <li><b>Kurang tepu</b> dan <b>lebih sejuk</b>, beralih ke arah biru.</li>
      </ul>
      <p>Dalam rajah, setiap rupa menggunakan dakwat yang sama, dipudarkan lebih banyak apabila ia berdiri lebih jauh ke belakang: yang paling jauh sebanyak ${pc(M.hazeOf(M.DEPTH.n - 1))}. Dengan tindihan, saiz dan penempatan sudah ada, jerebu melengkapkan kedalaman. Leonardo da Vinci memerihalkan kesan ini dalam nota lukisannya, dan pelukis landskap telah menggunakannya sejak itu.</p>
      <p>Ia berfungsi dalam mana-mana medium. Dalam lukisan, tekan lebih kuat dan kekalkan tepi tajam di hadapan, lebih ringan dan lebih lembut di belakang. Dalam gambar foto, jerebu atau kabus melakukannya; dalam kerja digital, lapisan ditetapkan pada <b>kelegapan</b> yang lebih rendah atau dilapisi satah pucat yang <b>lut sinar</b>. Membalikkannya (kejauhan gelap dan tajam di belakang latar depan yang pucat) meratakan ruang atau menjadikannya ganjil, yang juga boleh menjadi tujuannya.</p>
    `,
    cam: { target: [ST.depth - 2.4, 4, 0], az: -4, el: 6, dist: 40 }, lit: 'far', look: {}, scene: 'depth',
    fig: "Lebih pucat dengan jarak",
  },
  {
    kicker: '4.11', title: "Perspektif linear: satu titik", sub: "garis ufuk, titik lenyap, ortogonal",
    body: `
      <p class="lede"><b>Perspektif linear</b> ialah sistem geometri untuk melukis kedalaman: garis selari yang menjauhi penonton dilukis menumpu, sehingga bertemu pada <b>titik lenyap</b> di <b>garis ufuk</b>.</p>
      <p>Filippo Brunelleschi mempamerkannya di Florence pada awal 1400-an, dan Alberti menulis kaedahnya pada 1435. Istilahnya:</p>
      <ul>
        <li><b>Garis ufuk</b>: <b>aras mata</b> penonton. Ia tempat ufuk berada, sama ada kelihatan atau tidak.</li>
        <li><b>Titik lenyap</b> (TL): tempat garis selari yang menjauh bertemu, pada ufuk.</li>
        <li><b>Ortogonal</b>: garis menjauh yang dilukis ke arah TL. Tepi mengufuk dan menegak yang selari dengan satah gambar kekal mengufuk dan menegak.</li>
      </ul>
      <p>Dalam <b>perspektif satu titik</b>, objek menghadap kita secara tepat, jadi muka hadapannya dilukis dalam bentuk sebenar dan setiap tepi yang menuju ke belakang menuju ke satu TL. Kotak dalam rajah mengekalkan muka hadapan ${M.ONE.box[0]} × ${M.ONE.box[1]} semasa ia mengelilingi TL; muka belakangnya ialah muka hadapan yang diskalakan ${M.ONE.k} jalan ke arah TL.</p>
      <p>Kedudukannya berbanding aras mata menentukan apa yang kelihatan. <b>Di bawah</b> ufuk kita memandang ke bawah padanya dan melihat bahagian atasnya; <b>di atas</b>, kita melihat bahagian bawahnya; <b>pada</b> ufuk, tiada satu pun. Di kiri TL, sisi kanannya kelihatan, di kanan, sisi kirinya. Koridor, jalan dan bilik yang dilihat lurus sepanjangnya ialah pemandangan satu titik.</p>
    `,
    cam: { target: [ST.onept, 4.6, 0], az: -4, el: 6, dist: 50 }, lit: 'orth1', look: {}, scene: 'onept',
    fig: "Satu titik lenyap",
  },
  {
    kicker: '4.11', title: "Perspektif linear: dua titik", sub: "sudut menghala ke arah penonton",
    body: `
      <p class="lede">Putar kotak supaya satu sudut menghala ke penonton, dan tiada muka yang tegak lurus dengan satah gambar. Kini tepi mengufuknya menjauh dalam dua arah, masing-masing ke titik lenyap tersendiri pada garis ufuk yang sama: <b>perspektif dua titik</b>.</p>
      <p>Untuk membinanya, seperti yang dilakukan rajah:</p>
      <ol>
        <li>Lukis garis ufuk dan dua titik lenyap padanya (di sini berjarak ${2 * M.TWO.vp} unit).</li>
        <li>Lukis <b>tepi hadapan</b>, sudut menegak yang paling dekat dengan penonton (tingginya ${M.TWO.edge} unit).</li>
        <li>Tarik garis dari bahagian atas dan bawahnya ke setiap titik lenyap.</li>
        <li>Pilih tempat sisi berakhir dan lukis tepi menegak belakangnya antara garis-garis itu.</li>
        <li>Dari setiap tepi belakang, tarik garis ke titik lenyap yang <i>bertentangan</i>. Tempat ia bersilang ialah sudut jauh bahagian atas (atau bawah).</li>
      </ol>
      <p>Tepi menegak kekal menegak. Peraturan yang sama berlaku seperti dalam satu titik: di bawah aras mata bahagian atas kelihatan, di atasnya bahagian bawah. Titik lenyap yang jauh terpisah memberi pandangan yang tenang dan semula jadi; yang berdekatan melebih-lebihkan kedalaman dan memesongkan kotak.</p>
      <p>Apabila dilihat dari jauh di atas atau bawah, tepi menegak objek tinggi juga menumpu, ke arah titik lenyap ketiga di atas atau di bawah gambar: <b>perspektif tiga titik</b>, pandangan dalam 4.13. Perspektif ialah alat untuk ruang yang meyakinkan, tetapi banyak karya 2-D yang kuat membengkokkan atau mengabaikannya, meratakan ruang atau mencampurkan sudut pandangan dengan sengaja.</p>
    `,
    cam: { target: [ST.twopt, 4.6, 0], az: -4, el: 6, dist: 54 }, lit: 'vp2', look: {}, scene: 'twopt',
    fig: "Dua titik lenyap",
  },
  {
    kicker: '4.12', title: "Pemendekan perspektif", sub: "panjang yang hilang kerana kedalaman",
    body: `
      <p class="lede">Bentuk yang menghala ke arah atau menjauhi penonton kelihatan lebih pendek daripada panjang sebenarnya, dan hujung yang lebih dekat kelihatan lebih besar. Melukis itu ialah <b>pemendekan perspektif</b> (foreshortening).</p>
      <p>Rajah mencondongkan kad ke belakang daripada keadaan tegak. Mengabaikan penumpuan perspektif, panjang yang dicondongkan θ menjauhi satah gambar dilukis kos θ kali panjangnya: pada 60° kad ${M.CARD.h} unit dilukis ${f(M.CARD.h * M.shortOf(60), 0)} unit tinggi (kos 60° = ${f(M.shortOf(60), 2)}); pada ${M.CARD.tilt[1]}° ia ialah ${f(M.CARD.h * M.shortOf(M.CARD.tilt[1]), 2)} (× ${f(M.shortOf(M.CARD.tilt[1]), 2)}). Lebarnya, yang tidak condong, kekal sama. Bulatan padanya menjadi <b>elips</b> yang paksi pendeknya ialah kos θ daripada paksi panjangnya.</p>
      <ul>
        <li>Lengan yang menghala ke penonton: tangan kelihatan membesar, lengan bawah hampir hilang, dan bentuk-bentuk itu <b>bertindih</b> antara satu sama lain.</li>
        <li>Permukaan meja yang dilihat dari kerusi: jauh lebih dalam pada hakikatnya berbanding di atas kertas.</li>
        <li>Bahagian atas cawan atau roda yang dipalingkan: elips, semakin leper apabila semakin dekat dengan aras mata.</li>
      </ul>
      <p>Kesilapan lazim ialah melukis apa yang anda tahu (lengan itu panjang) dan bukan apa yang anda lihat. <b>Membidik</b> membantu: pegang pensel sepanjang lengan, ukur satu bahagian berbanding bahagian lain, dan pindahkan perbandingan itu. Pemendekan perspektif yang dilebihkan, dengan bahagian dekat dibuat lebih besar lagi, ialah cara untuk menjadikan bentuk seolah-olah meluru ke arah penonton.</p>
    `,
    cam: { target: [ST.fore, 4.6, 0], az: -14, el: 12, dist: 48 }, lit: 'drawn', look: {}, scene: 'fore',
    fig: "Dicondongkan, dilukis lebih pendek",
  },
  {
    kicker: '4.13', title: "Sudut pandangan", sub: "aras mata, mata burung dan mata cacing",
    body: `
      <p class="lede">Tempat penonton berdiri ialah keputusan komposisi. Naikkan atau turunkan mata dan ufuk bergerak, muka benda yang berbeza muncul, dan watak subjek berubah.</p>
      <p>Rajah mengekalkan satu blok ${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m dan menggerakkan mata; helaian di sebelahnya ialah gambar yang akan dibuat oleh mata itu.</p>
      <ul>
        <li><b>Aras mata</b> (${view('level').eye} m, orang dewasa berdiri): biasa dan neutral. Ufuk melintasi blok tepat pada ${view('level').eye} m, kerana apa-apa pada ketinggian mata terletak pada garis ufuk. Atas sebab yang sama, di tanah yang rata, kepala orang dewasa yang berdiri setinggi penonton sejajar di sepanjang ufuk, dekat atau jauh.</li>
        <li><b>Pandangan mata burung</b> (${view('bird').eye} m): dari atas. Bahagian atas kelihatan, ufuk naik tinggi atau meninggalkan gambar, dan subjek boleh kelihatan kecil, terpeta atau lemah.</li>
        <li><b>Pandangan mata cacing</b> (${view('worm').eye} m): dari dekat tanah. Ufuk jatuh rendah, blok menjulang, dan tepi menegak mula menumpu ke atas. Subjek kelihatan megah atau mengancam.</li>
      </ul>
      <p>Sudut pandangan yang tidak dijangka ialah salah satu cara paling mudah untuk menjadikan subjek yang biasa kelihatan baharu. Mencuba subjek dari beberapa sudut pandangan ialah bentuk langsung <b>eksperimen</b>, dan siri karya boleh berpusat pada cara sudut pandangan mengubah makna.</p>
    `,
    cam: { target: [ST.view - 1.8, 4.4, 0], az: -6, el: 8, dist: 66 }, lit: 'eye', look: {}, scene: 'view',
    fig: "Tiga ketinggian mata",
  },
  {
    kicker: '4.14', title: "Lakaran kecil dan kajian", sub: "merancang komposisi sebelum membuatnya",
    body: `
      <p class="lede">Komposisi jarang betul pada kali pertama. <b>Lakaran kecil</b> (thumbnail) ialah lakaran kecil yang pantas bagi rupa besar sesuatu komposisi, dibuat untuk membandingkan pilihan sebelum memilih satu.</p>
      <p>Rajah mencuba ${M.THUMBS.length} susunan bagi tiga benda yang sama (subjek, palang gelap dan ufuk), kemudian mengolah setiap satu pada saiz kajian secara bergilir:</p>
      <ol>${M.THUMBS.map(t => `<li>${t.name}</li>`).join('')}</ol>
      <ul>
        <li>Lukis lakaran kecil dalam <b>nisbah aspek yang sama</b> dengan karya akhir, dengan bingkai dilukis dahulu, atau rancangan itu tidak akan dapat dipindahkan.</li>
        <li>Pastikan ia kecil dan mudah: rupa besar dan tiga atau empat nilai, tanpa perincian. Tujuannya ialah struktur.</li>
        <li>Ubah satu perkara pada satu masa: pangkasan, sudut pandangan, ufuk, saiz subjek, corak cerah dan gelap.</li>
      </ul>
      <p><b>Kajian komposisi</b> membawa lakaran kecil yang terkuat lebih jauh: lebih besar, dengan nilai diolah, kadang-kadang warna, dalam bahan karya akhir. Kajian menunjukkan masalah ketika ia masih murah untuk dibetulkan.</p>
      <p>Inilah <b>latihan, eksperimen dan semakan semula</b> dalam erti kata College Board, dan ia boleh ditunjukkan. 15 imej Sustained Investigation boleh termasuk perincian dan imej proses, jadi halaman lakaran kecil di sebelah karya siap ialah bukti visual tentang bagaimana komposisi itu ditemui.</p>
    `,
    cam: { target: [ST.thumbs - 0.6, 5, 0], az: -4, el: 6, dist: 64 }, lit: 'pick', look: {}, scene: 'thumbs',
    fig: "Enam rancangan dan satu kajian",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const foc = s => { const q = M.cycle(s, 'thirds', M.FOCAL.length); return M.FOCAL[q.go > 0.5 ? q.next : q.k]; };
const fmt = s => { const q = M.cycle(s, 'format', M.FORMATS.length, 0.7); return M.FORMATS[q.go > 0.5 ? q.next : q.k]; };
const crop = s => { const q = M.cycle(s, 'crop', M.CROPS.length); return M.CROPS[q.go > 0.5 ? q.next : q.k]; };
const gold = s => M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k];
const lay = s => { const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7); return M.LAYOUTS[q.go > 0.5 ? q.next : q.k]; };
const dW = s => M.dAt(M.clk(s, 'weight'));
const stop = s => { const p = M.pathAt(M.clk(s, 'path')); return M.STOPS[p.move > 0.5 ? p.next : p.k]; };
const gap = s => M.gapAt(M.clk(s, 'negative'));
const cues = s => { const on = M.cuesAt(M.U(s, 'depth')); return M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name).join(', ') || 'none'; };
const one = s => { const c = M.oneAt(M.clk(s, 'onept')); return M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); };
const two = s => { const c = M.twoAt(M.clk(s, 'twopt')); return c.y + M.TWO.edge < M.TWO.hz ? 'top' : c.y > M.TWO.hz ? 'underside' : "bukan bahagian atas mahupun bahagian bawah"; };
const tilt = s => M.tiltOf(M.clk(s, 'fore'));
const vw = s => { const v = M.viewAt(s); return { ...v, name: M.VIEWS[v.go > 0.5 ? v.next : v.k].name }; };
const thumb = s => { const q = M.thumbAt(s); return q.go > 0.5 ? q.next : q.k; };
const shows = o => ['top', 'bottom', 'left', 'right'].filter(k => o[k]).map(k => k === 'bottom' ? 'underside' : `${k}${k === 'top' ? '' : ' side'}`).join(' and ') || "hanya bahagian hadapannya";
export const PLATES = {
  plane: { text: "Satah gambar: permukaan rata karya itu. Di sini segi empat tepat 3:2, format bingkai filem 35 mm.", facts: () => [['size', `${M.PLANE.w} × ${M.PLANE.h}`], ["nisbah aspek", f(M.PLANE.w / M.PLANE.h, 2)]] },
  horizon: { text: "Garis ufuk: tempat tanah bertemu langit. Melalui tengah, ia membahagi satah kepada dua bahagian sama; pada garis sepertiga, ia memberi lebih ruang kepada langit atau tanah.", facts: s => [['height', `${f(M.horizonOf(foc(s)), 2)} ke atas`]] },
  thirdsGrid: { text: "Grid sepertiga: dua garis menegak dan dua garis mengufuk yang membahagi satah kepada sembilan bahagian sama. Empat persilangannya ialah tempat lazim untuk titik fokus.", facts: () => [["garis menegak pada", `${f(M.PLANE.w / 3, 0)} dan ${f(2 * M.PLANE.w / 3, 0)} melintang`], ["garis mengufuk pada", `${f(M.PLANE.h / 3, 2)} dan ${f(2 * M.PLANE.h / 3, 2)} ke atas`]] },
  focal: { text: "Titik fokus: kawasan penekanan terbesar, tempat mata mendarat dahulu. Menggerakkannya mengubah keseimbangan dan ruang seluruh gambar.", facts: s => { const p = foc(s); return [["kini pada", p.name], ['effect', p.note]]; } },
  format: { text: "Format: bentuk dan saiz satah gambar. Nisbah aspeknya ialah lebar ÷ tinggi.", facts: s => { const F = fmt(s), z = M.sizeOf(F); return [['format', F.name], ["lebar ÷ tinggi", f(M.ratioOf(F), 3)], ["dilukis pada", `${f(z.w, 2)} × ${f(z.h, 2)}`]]; } },
  ghosts: { text: "Lima format piawai digariskan pada luas yang sama, jadi hanya bentuknya yang berbeza.", facts: () => [['area', `${M.FMT_AREA} unit persegi setiap satu`]] },
  subject: { text: "Satu subjek di tengah setiap format. Dalam format lebar, ruang di sebelahnya mendominasi; dalam format tinggi, ruang di atas dan bawah.", facts: s => [['format', fmt(s).name]] },
  field: { text: "Medan: segala-galanya yang boleh dimasukkan pelukis, sebelum sebarang pangkasan.", facts: () => [['size', `${M.FIELD.w} × ${M.FIELD.h}`]] },
  subjectC: { text: "Subjek: satu cakera, tidak pernah dialihkan. Hanya pangkasan yang mengubah betapa besar dan betapa di tengahnya ia kelihatan.", facts: s => [["bahagian pangkasan", pc(M.subjShare(crop(s)))]] },
  cropFrame: { text: "Pangkasan: bingkai yang menentukan apa yang ada dalam gambar. Segala-galanya di luarnya dipotong.", facts: s => { const C = crop(s); return [['crop', C.name], ['size', `${C.w} × ${C.h}`], ["subjek memenuhi", pc(M.subjShare(C))], ['effect', C.note]]; } },
  gold: { text: "Segi empat tepat emas: sisi panjangnya φ ≈ 1.618 kali sisi pendeknya.", facts: () => [['sides', `${f(M.PHI * M.GOLD.h, 3)} × ${M.GOLD.h}`], ['φ', f(M.PHI, 6)]] },
  squares: { text: "Petak dipotong daripada segi empat tepat emas secara bergilir. Sisi setiap petak ialah sisi pendek segi empat tepat yang daripadanya ia dipotong; setiap satu ialah 1 ÷ φ saiz yang sebelumnya.", facts: s => { const q = gold(s); return [["sisi petak", f(q.s, 3)], ["mengecil sebanyak", `× ${f(1 / M.PHI, 3)} setiap kali`]]; } },
  rest: { text: "Segi empat tepat yang tinggal selepas setiap potongan: emas semula, kerana φ − 1 = 1 ÷ φ.", facts: s => { const r = gold(s).rest; return [['sides', `${f(Math.max(r.w, r.h), 3)} × ${f(Math.min(r.w, r.h), 3)}`], ['ratio', f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)]]; } },
  thirdsLine: { text: "Keratan emas bagi lebar (merah, 0.618 melintang) berbanding garis dua pertiga (kelabu, 0.667): dekat, tetapi tidak sama.", facts: () => [["keratan emas", f(M.GOLDEN_CUT, 3)], ["dua pertiga", f(2 / 3, 3)], ['difference', `${f((2 / 3 - M.GOLDEN_CUT) * M.PHI * M.GOLD.h, 2)} unit pada segi empat tepat ini`]] },
  page: { text: "Halaman saiz surat dengan jidar sama rata di sekeliling.", facts: () => [['page', `${M.PAGE.w} × ${M.PAGE.h} in`], ['margins', `${M.PAGE.m} in`], ["kawasan aktif", `${M.LIVE.w} × ${M.LIVE.h} in`]] },
  columns: { text: "Grid: empat lajur dan lima baris di dalam jidar, dipisahkan oleh alur. Lajur dan baris bersama membentuk modul.", facts: () => [['column', `${M.COL} in`], ['row', `${M.ROW} in`], ['gutter', `${M.PAGE.gut} in`]] },
  img: { text: "Blok imej: sentiasa selebar bilangan penuh lajur dan baris, jadi ia sejajar dengan teks walau bagaimana reka letak berubah.", facts: s => { const L = lay(s), [, cs, , rs] = L.img; return [['layout', L.name], ['spans', `${cs} lajur × ${rs} baris`], ['size', `${M.spanW(cs)} × ${M.spanH(rs)} in`]]; } },
  blocks: { text: "Blok tajuk dan teks: setiap satu bermula dan berakhir pada grid, yang mengekalkan tepinya sejajar.", facts: s => [["tajuk merentasi", `${lay(s).head[1]} column${lay(s).head[1] > 1 ? 's' : ''}`]] },
  fulcrum: { text: "Pusat satah gambar: berat visual berputar mengelilinginya, seperti pada jongkang-jongket.", facts: () => [] },
  wplane: { text: "Satah gambar, diseimbangkan pada pusatnya. Ia condong ke arah sisi yang berat × jaraknya lebih besar (peraturan praktis hipotesis).", facts: s => [['left', f(M.MOM_L, 1)], ['right', f(M.weightOf(M.RIGHT) * dW(s), 1)]] },
  heavy: { text: "Petak besar yang cerah: besar, tetapi nilainya dekat dengan latarnya dan berhampiran pusat.", facts: () => [['area', `${M.LEFT.side ** 2}`], ["faktor nilai", `${M.LEFT.value}`], ['distance', `${M.LEFT.d}`], ["berat × jarak", `${M.MOM_L}`]] },
  dense: { text: "Petak kecil yang gelap: satu perempat luasnya, tetapi gelap berbanding latar yang pucat. Cukup jauh ke luar, ia mengimbangi yang besar.", facts: s => [['area', `${M.RIGHT.side ** 2}`], ["faktor nilai", `${M.RIGHT.value}`], ["jarak kini", f(dW(s), 2)], ["seimbang pada", f(M.D_EVEN, 2)]] },
  pplane: { text: "Satah gambar yang disusun untuk menggerakkan mata dalam gelung. Blok pucat di kanan bawah senyap: laluan melangkauinya.", facts: () => [] },
  focal2: { text: "Titik fokus: kontras terkuat dalam gambar, dan perhentian pertama.", facts: () => [['stop', '1']] },
  diag: { text: "Garis pepenjuru: aktif dan berarah, ia membawa mata dari titik fokus ke bawah dan ke kiri.", facts: () => [['stop', '2']] },
  bar: { text: "Palang gelap yang tinggi berhampiran tepi kiri: ia menangkap mata sebelum meninggalkan gambar dan memalingkannya ke atas.", facts: () => [['stop', '3']] },
  row: { text: "Tiga cakera berulang: pengulangan menetapkan irama yang membawa mata merentas dan kembali ke permulaan.", facts: () => [['stop', '4']] },
  eyepath: { text: "Laluan mata: laluan yang berkemungkinan, dari titik fokus mengelilingi gambar dan kembali. Laluan tertutup mengekalkan mata di dalam bingkai.", facts: s => { const q = stop(s); return [['now', q.name], ['why', q.why]]; } },
  negplane: { text: "Satah gambar: setiap bahagiannya ialah rupa positif atau ruang negatif.", facts: () => [['size', `${M.NEG.side} × ${M.NEG.side}`]] },
  shapes: { text: "Rupa positif: empat petak gelap di sudut.", facts: s => [['side', f(M.squareOf(gap(s)), 2)], ["bahagian satah", pc(M.posShare(gap(s)))]] },
  cross: { text: "Ruang negatif: jurang antara petak, yang dibaca sebagai tanda silang apabila anda memerhatikannya.", facts: s => [['width', f(gap(s), 2)], ["bahagian satah", pc(1 - M.posShare(gap(s)))]] },
  depthPlane: { text: "Satah gambar yang rata dengan tanah di bawah ufuk. Kedalamannya semuanya ilusi.", facts: () => [] },
  horizon2: { text: "Ufuk: rupa di atas tanah terletak lebih tinggi, lebih dekat dengannya, semakin jauh ia dimaksudkan berada.", facts: () => [] },
  shapes5: { text: "Rupa yang serupa. Hanya petunjuk tindihan, saiz, penempatan dan jerebu yang menjadikan sesetengahnya kelihatan lebih jauh.", facts: s => [["petunjuk aktif", cues(s)], ["langkah saiz", `× ${M.DEPTH.shrink}`]] },
  far: { text: "Rupa terjauh: paling kecil, paling tinggi, di belakang yang lain, dan paling pucat.", facts: () => [['size', `${f(M.scaleOf(M.DEPTH.n - 1), 2)} daripada yang terdekat`], ['faded', pc(M.hazeOf(M.DEPTH.n - 1))]] },
  onePlane: { text: "Satah gambar: kotak dilukis padanya, secara rata.", facts: () => [] },
  horizon1: { text: "Garis ufuk, pada aras mata penonton. Di atasnya kita melihat bahagian bawah; di bawahnya, bahagian atas.", facts: () => [['height', `${M.ONE.hz}`]] },
  vp1: { text: "Titik lenyap: tempat semua tepi yang menuju lurus ke belakang dari penonton bertemu.", facts: () => [['on', "garis ufuk"]] },
  orth1: { text: "Ortogonal: garis menjauh, dilukis dari setiap sudut muka hadapan ke titik lenyap.", facts: () => [["semuanya bertemu pada", "titik lenyap"]] },
  box1: { text: "Kotak dalam perspektif satu titik: muka hadapan mengekalkan bentuk sebenar; muka belakang ialah muka hadapan yang diskalakan ke arah titik lenyap.", facts: s => [["muka hadapan", `${M.ONE.box[0]} × ${M.ONE.box[1]}`], ["skala muka belakang", `${M.ONE.k}`], ["kita lihat", shows(one(s))]] },
  twoPlane: { text: "Satah gambar untuk lukisan dua titik.", facts: () => [] },
  horizon3: { text: "Garis ufuk pada aras mata: kedua-dua titik lenyap terletak padanya.", facts: () => [['height', `${M.TWO.hz}`]] },
  vp2: { text: "Dua titik lenyap: satu bagi setiap set tepi mengufuk kotak.", facts: () => [['apart', `${2 * M.TWO.vp} units`]] },
  lines2: { text: "Garis binaan dari tepi kotak ke titik lenyap. Sudut jauh ialah tempat garis ke titik lenyap yang bertentangan bersilang.", facts: () => [] },
  box2: { text: "Kotak dari sudut: tepi menegak kekal menegak; tepi mengufuk menjauh ke dua titik lenyap.", facts: s => [["tepi hadapan", `${M.TWO.edge} units`], ["kita lihat", `dua sisi dan ${two(s)}`]] },
  table: { text: "Permukaan meja tempat kad berdiri.", facts: () => [] },
  card: { text: "Kad, berengsel pada tepi bawahnya dan condong ke belakang menjauhi satah gambar.", facts: s => [["tinggi sebenar", `${M.CARD.h}`], ['tipped', `${Math.round(tilt(s))}°`]] },
  drawn: { text: "Lukisan kad: tingginya mengecil kepada kos θ daripada tinggi sebenar; lebarnya tidak berubah; bulatan menjadi elips.", facts: s => [["tinggi lukisan", f(M.CARD.h * M.shortOf(tilt(s)), 2)], ["cos θ", f(M.shortOf(tilt(s)), 2)]] },
  ruler: { text: "Tinggi sebenar (kelabu) berbanding tinggi lukisan (merah).", facts: s => [['true', `${M.CARD.h}`], ['drawn', f(M.CARD.h * M.shortOf(tilt(s)), 2)]] },
  ground5: { text: "Tanah rata, dikongsi oleh mata dan blok.", facts: () => [] },
  block: { text: "Blok, diputar supaya dua sisinya menghadap mata.", facts: () => [['size', `${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m`]] },
  eye: { text: "Mata: ketinggiannya menentukan sudut pandangan. Ia kekal pada jarak yang sama dari pusat blok dan memandangnya.", facts: s => { const v = vw(s); return [["ketinggian mata", `${f(v.eye, 1)} m`], ['view', v.name]]; } },
  level: { text: "Aras mata: garis mendatar dari mata. Dalam lukisan, ia ialah garis ufuk.", facts: s => [['height', `${f(vw(s).eye, 1)} m`]] },
  drawing: { text: "Gambar yang akan dibuat oleh mata ini, dengan memproyeksikan setiap sudut blok ke arah mata ke atas satah gambar.", facts: s => [['view', vw(s).name]] },
  thumbsA: { text: "Enam lakaran kecil: subjek, palang dan ufuk yang sama disusun dengan enam cara.", facts: () => [['format', "3:2, sama seperti kajian"]] },
  pick: { text: "Lakaran kecil yang sedang ditimbang. Setiap satu dicuba pada saiz lebih besar sebelum satu dipilih.", facts: s => [['thumbnail', `${thumb(s) + 1} of ${M.THUMBS.length}`], ['plan', M.THUMBS[thumb(s)].name]] },
  study: { text: "Kajian komposisi: rancangan yang diolah lebih besar, supaya keseimbangan dan ruangnya dapat dinilai.", facts: s => [["daripada lakaran kecil", `${thumb(s) + 1}`]] },
};
