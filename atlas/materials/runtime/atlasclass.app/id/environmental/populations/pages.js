// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country("Amerika Serikat"), JP = country("Jepang");
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Populasi", sub: "bagaimana populasi tumbuh, mendatar, runtuh, dan berubah",
    body: `
      <p class="lede">Populasi adalah semua individu satu spesies yang hidup di satu area. Ukurannya berubah melalui kelahiran, kematian, dan perpindahan masuk dan keluar, dan lingkungan menentukan seberapa jauh ia dapat tumbuh.</p>
      <p>Bab ini dimulai dengan strategi: spesies dengan relung sempit atau luas, spesies yang menghasilkan banyak anak atau sedikit, dan kurva kelangsungan hidup yang menyertainya. Kemudian beralih ke batasan: daya dukung, kelebihan populasi dan penyusutan, serta kurva pertumbuhan berbentuk J dan S dengan sumber daya melimpah atau langka.</p>
      <p>Paruh kedua menerapkan gagasan yang sama pada manusia. Gambar menunjukkan tiga diagram struktur umur model, tiap kelompok umur naik satu pita sekali waktu: dasar yang lebar berarti populasi bertumbuh, dasar yang sempit berarti populasi menyusut. Halaman terakhir mengukur kesuburan, angka kelahiran dan kematian, laju pertambahan alami, dan waktu penggandaan, serta mengikuti sebuah negara melalui transisi demografi.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Tiga populasi, tiga masa depan",
  },
  {
    kicker: '3.1', title: "Spesies generalis dan spesialis", sub: "relung luas, relung sempit, dan dunia yang berubah",
    body: `
      <p class="lede"><b>Relung</b> suatu spesies adalah perannya dan kondisi yang dibutuhkannya: apa yang dimakan, di mana ia tinggal, suhu yang ditoleransinya. Sebagian relung luas, sebagian sempit.</p>
      <p><b>Spesies spesialis</b> memiliki relung sempit. Mereka membutuhkan makanan atau habitat tertentu, dan memanfaatkannya dengan baik. Panda raksasa hampir hanya makan bambu; koala makan daun eukaliptus. Di lingkungan yang stabil spesialis berhasil, karena sedikit yang bersaing dengannya untuk hal yang paling dikuasainya.</p>
      <p><b>Spesies generalis</b> memiliki relung luas. Rakun, tikus, koyote, dan kecoak makan banyak jenis makanan dan hidup di banyak habitat, termasuk kota. Tidak ada satu kehilangan pun yang membuat mereka kelaparan.</p>
      <p><b>Gambar.</b> Dua spesies model berbagi sepuluh jenis makanan. Spesialis (merah) mendapat ${pct(Math.max(...M.DIET.spec))} makanannya dari satu jenis; generalis menyebarkan makanannya ke kesepuluh jenis. Lalu kematian massal menghabiskan sebagian besar makanan yang diandalkan spesialis (balok biru turun). Pada saat terburuk spesialis hanya dapat menemukan ${pct(M.FOOD_LOW.spec)} dari makanan biasanya dan jumlahnya turun bersamanya; generalis masih menemukan ${pct(M.FOOD_LOW.gen)}.</p>
      <p><b>Mana yang lebih berhasil?</b> Spesialis diuntungkan ketika kondisi tetap sama; generalis diuntungkan ketika lingkungan berubah, entah karena kekeringan, penyakit baru, atau manusia membuka hutan. Itulah sebabnya spesialis lebih mungkin menjadi terancam punah, dan generalis lebih mungkin menjadi spesies invasif yang berhasil.</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: "Spesies spesialis dan generalis",
  },
  {
    kicker: '3.2', title: "Spesies terseleksi-K dan terseleksi-r", sub: "banyak anak diserahkan pada nasib, atau sedikit yang dibesarkan dengan perawatan",
    body: `
      <p class="lede">Strategi reproduksi suatu spesies adalah pertukaran: energi untuk reproduksi dapat menghasilkan banyak keturunan kecil atau sedikit keturunan besar.</p>
      <p><b>Spesies terseleksi-r</b> (r untuk laju pertumbuhan) menghasilkan banyak keturunan kecil, matang lebih awal, dan memberi sedikit atau tanpa pengasuhan induk, sehingga sebagian besar keturunan mati muda. Banyak yang bereproduksi hanya sekali. Populasinya tumbuh cepat setelah gangguan dan sering melampaui daya dukung lalu runtuh. Serangga, tikus, gulma, tiram, dan banyak ikan terseleksi-r.</p>
      <p><b>Spesies terseleksi-K</b> (K untuk daya dukung) menghasilkan sedikit keturunan besar, matang lambat, bereproduksi beberapa kali seumur hidup, dan menanamkan banyak upaya dalam pengasuhan induk. Populasinya tetap dekat daya dukung dan mereka pesaing yang kuat ketika sumber daya terbatas. Gajah, paus, kera besar, dan manusia terseleksi-K.</p>
      <p><b>Gambar.</b> Dalam satu musim model, induk terseleksi-r melepaskan ${M.RK.r.young} anak dan meninggalkannya; sebagian besar dimakan atau kelaparan, dan ${M.RK.r.live} hidup. Induk terseleksi-K membesarkan ${M.RK.K.young} anak di sisinya, dan keduanya bertahan.</p>
      <p><b>Gangguan.</b> Populasi spesies terseleksi-K pulih lambat dari kehilangan, sehingga spesies terseleksi-K lebih berisiko akibat perubahan habitat, perburuan berlebihan, dan spesies invasif. Spesies terseleksi-r pulih dengan cepat, dan banyak spesies invasif terseleksi-r. Sebagian besar spesies berada di antara kedua ekstrem itu.</p>
      <table class="data">
        <tr><th></th><th>terseleksi-r</th><th>terseleksi-K</th></tr>
        <tr><td>keturunan</td><td>banyak, kecil</td><td>sedikit, besar</td></tr>
        <tr><td>pengasuhan induk</td><td>sedikit atau tidak ada</td><td>banyak</td></tr>
        <tr><td>kematangan</td><td>awal</td><td>lambat</td></tr>
        <tr><td>populasi</td><td>meledak dan runtuh</td><td>tetap dekat K</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: "Satu musim berkembang biak, dua strategi",
  },
  {
    kicker: '3.3', title: "Kurva kelangsungan hidup", sub: "berapa banyak anggota satu kohort yang masih hidup pada setiap umur",
    body: `
      <p class="lede"><b>Kurva kelangsungan hidup</b> mengikuti sebuah kohort, kelompok yang lahir pada waktu yang sama, dan memplot berapa banyak yang masih hidup pada setiap umur. Jumlah yang hidup digambar pada skala logaritmik, sehingga langkah turun yang sama berarti pecahan yang hilang sama.</p>
      <p>Setiap kurva model dimulai dengan ${k(M.SURV.born)} lahir dan berakhir dengan 1 pada rentang hidup maksimum.</p>
      <p><b>Tipe I</b> (biru): sebagian besar bertahan sampai usia tua, lalu mati dalam rentang pendek. Kematian datang terlambat, seperti pada manusia dan gajah, spesies dengan sedikit anak dan banyak pengasuhan induk.</p>
      <p><b>Tipe II</b> (hitam): pecahan yang tetap mati pada setiap umur, sehingga pada skala logaritmik garisnya lurus. Banyak burung penyanyi dan beberapa kadal mendekati ini.</p>
      <p><b>Tipe III</b> (merah): sebagian besar mati sangat muda, dan yang sedikit mencapai dewasa hidup lama. Tiram, penyu laut, dan sebagian besar ikan melepaskan telur atau anak dalam jumlah sangat besar tanpa pengasuhan.</p>
      <p>Pada 10% rentang hidup, ${M.HALF[0]} kohort Tipe I masih hidup, ${M.HALF[1]} dari Tipe II, dan hanya ${M.HALF[2]} dari Tipe III.</p>
      <p><b>Menghubungkan gagasan.</b> Spesies terseleksi-K cenderung memiliki kurva Tipe I dan spesies terseleksi-r kurva Tipe III. Kurva nyata berubah menurut kondisi: kelangsungan hidup manusia bergerak menuju Tipe I seiring membaiknya layanan kesehatan, sanitasi, dan gizi.</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: "Kurva kelangsungan hidup",
  },
  {
    kicker: '3.4', title: "Daya dukung", sub: "kelebihan populasi, penipisan sumber daya, dan penyusutan",
    body: `
      <p class="lede"><b>Daya dukung</b> (<i>K</i>) suatu lingkungan adalah populasi terbesar suatu spesies yang dapat ditopangnya, ditentukan oleh makanan, air, ruang, dan sumber daya lainnya.</p>
      <p>Ketika populasi tumbuh melampaui <i>K</i>, ia berada dalam <b>kelebihan populasi</b> (overshoot). Ia memakai sumber daya lebih cepat daripada pembaruannya, yang merusak lingkungan: makanan digembalai berlebihan, air tercemar, tanah tererosi.</p>
      <p>Akibat utama kelebihan populasi adalah <b>penyusutan</b> (dieback): penurunan populasi yang tajam, sering parah, ketika kekurangan sumber daya membawa kelaparan, penyakit, atau konflik.</p>
      <p><b>Gambar.</b> Populasi model mulai dari ${O.N0} dengan <i>K</i> = ${k(O.K)}. Kelahirannya menanggapi kepadatan beberapa tahun terlambat, sehingga ia terus tumbuh melampaui <i>K</i> hingga sekitar ${k(Math.round(M.PEAK.N / 10) * 10)} pada tahun ${Math.round(M.PEAK.t)}. Persediaan makanannya (biru) dirumput habis hingga ${pct(M.FOOD_MIN)} dari yang utuh. Lalu ia menyusut sampai sekitar ${Math.round(M.TROUGH.N / 10) * 10} pada tahun ${Math.round(M.TROUGH.t)}, dan berayun dalam siklus yang makin kecil di sekitar <i>K</i> selagi makanan tumbuh kembali.</p>
      <p><b>Kasus nyata.</b> Pada ${M.MATTHEW[0][0]}, ${M.MATTHEW[0][1]} rusa kutub dilepas di Pulau St. Matthew, Alaska, yang tidak memiliki serigala. Jumlahnya sekitar ${k(M.MATTHEW[1][1])} pada ${M.MATTHEW[1][0]} dan sekitar ${k(M.MATTHEW[2][1])} pada ${M.MATTHEW[2][0]}, saat mereka telah menghabiskan lumut kerak tempat mereka bertahan hidup di musim dingin. Setelah musim dingin yang berat pada 1963–64 hanya tersisa ${M.MATTHEW[3][1]} pada ${M.MATTHEW[3][0]}. Dengan lumut kerak yang hilang, pulau itu kemudian hanya dapat menopang jauh lebih sedikit rusa kutub daripada sebelumnya.</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: "Kelebihan populasi dan penyusutan",
  },
  {
    kicker: '3.5', title: "Pertumbuhan populasi dan ketersediaan sumber daya", sub: "kurva J, kurva S, dan ketergantungan pada kepadatan",
    body: `
      <p class="lede">Pertumbuhan populasi dibatasi oleh faktor lingkungan, terutama oleh sumber daya dan ruang yang tersedia. Sumber daya terbatas pada setiap skala.</p>
      <p><b>Pertumbuhan eksponensial.</b> Ketika sumber daya melimpah, setiap individu menambah keturunan dengan laju yang sama, sehingga makin banyak jumlahnya, makin cepat populasi tumbuh. Jika diplot terhadap waktu, populasi membentuk <b>kurva J</b>. Tidak ada populasi nyata yang dapat mempertahankannya lama.</p>
      <p><b>Pertumbuhan logistik.</b> Saat populasi tumbuh, setiap individu mendapat bagian makanan, air, dan ruang yang lebih kecil. Kelahiran turun dan kematian naik, dan pertumbuhan melambat sampai populasi mendatar pada daya dukung. Jika diplot terhadap waktu, ia membentuk <b>kurva S</b>:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>dengan <i>r</i> adalah laju pertumbuhan per kapita tanpa kepadatan. Pada gambar <i>r</i> = ${G.r} per tahun dan <i>K</i> = ${G.K}. Pada <i>N</i> = ${GROW_N}, populasi bertambah ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} individu per tahun. Grafik sebelah kanan menunjukkan pertumbuhan per individu turun secara garis lurus dari ${G.r} ke nol pada <i>K</i>.</p>
      <p><b>Faktor yang bergantung pada kepadatan</b> bekerja makin keras saat populasi makin padat: persaingan untuk makanan, air, dan wilayah, penyebaran penyakit, pemangsa. <b>Faktor yang tidak bergantung pada kepadatan</b> menghantam tanpa memandang kepadatan: badai, kebakaran, gelombang panas, kekeringan, banjir.</p>
      <p><b>Basis sumber daya yang menyusut.</b> Ketika sumber daya menyusut, ia cenderung dibagi lebih tidak merata, dan hasilnya adalah lebih banyak kematian, lebih sedikit kelahiran, atau keduanya.</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: "Kurva J dan kurva S",
  },
  {
    kicker: '3.6', title: "Diagram struktur umur", sub: "kelahiran masa lalu suatu populasi, dan masa depannya",
    body: `
      <p class="lede"><b>Diagram struktur umur</b> (piramida penduduk) menunjukkan berapa banyak orang di setiap kelompok umur, laki-laki di kiri dan perempuan di kanan. Bentuknya memberi tahu apakah populasi bertumbuh, stabil, atau menyusut.</p>
      <p><b>Pertumbuhan pesat</b> (piramida dengan dasar lebar): setiap kelompok anak baru lebih besar daripada sebelumnya. Banyak negara di Afrika sub-Sahara dan Asia Selatan memiliki bentuk ini.</p>
      <p><b>Pertumbuhan lambat atau stabil</b> (sisi lurus): setiap kelompok anak kira-kira sebesar sebelumnya; sisinya menyempit hanya pada usia tua.</p>
      <p><b>Menurun</b> (dasar lebih sempit daripada bagian tengah): lebih sedikit anak lahir dibanding masa lalu. Jepang dan Italia memiliki bentuk ini.</p>
      <p><b>Gambar.</b> Tiga populasi model dengan kelangsungan hidup sama tetapi kelahiran berbeda. Batang-batangnya naik satu pita 5 tahun per putaran: pita merah adalah anak terbaru, pita biru adalah usia 15–44, orang yang akan memiliki anak berikutnya. Pada model pertumbuhan pesat ${pct(M.YOUNG[0])} penduduk berusia di bawah 15 dan ${pct(M.OLD[0])} berusia 65 atau lebih; pada model yang menurun, ${pct(M.YOUNG[2])} dan ${pct(M.OLD[2])}.</p>
      <p><b>Momentum.</b> Dasar yang lebar berarti kelompok besar yang segera mencapai usia melahirkan, sehingga populasi dengan pertumbuhan pesat terus tumbuh selama puluhan tahun walaupun setiap perempuan memiliki lebih sedikit anak. Dasar yang sempit berarti angkatan kerja yang menyusut menopang jumlah lansia yang bertambah.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Tiga diagram struktur umur",
  },
  {
    kicker: '3.7', title: "Angka fertilitas total", sub: "rata-rata jumlah anak per perempuan",
    body: `
      <p class="lede"><b>Angka fertilitas total</b> (TFR) adalah rata-rata jumlah anak yang akan dimiliki seorang perempuan dalam suatu populasi sepanjang hidupnya pada angka kelahiran saat ini.</p>
      <p><b>Fertilitas tingkat pengganti</b> adalah TFR yang membuat setiap generasi persis menggantikan dirinya. Nilainya sekitar ${M.REPLACE} di tempat angka kematian anak rendah: dua anak untuk menggantikan orang tua, ditambah sedikit karena sebagian anak meninggal sebelum memiliki anak sendiri dan sedikit lebih banyak anak laki-laki lahir daripada perempuan. Nilainya lebih tinggi di tempat angka kematian anak tinggi.</p>
      <p><b>Gambar.</b> Setiap titik adalah seorang perempuan, dan setiap baris satu generasi, mulai dari ${M.TFR.start} perempuan. Pada TFR ${M.REPLACE} setiap generasi sama besar. Pada TFR ${M.TFR.cases[0].tfr} ia menyusut menjadi ${Math.round(M.women(M.TFR.cases[0].tfr, 2))} dalam dua generasi; pada TFR ${M.TFR.cases[2].tfr} ia bertambah menjadi ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}.</p>
      <table class="data">
        <tr><th>negara</th><th>TFR</th><th>sumber</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Yang menurunkan TFR:</b> akses pendidikan bagi perempuan, keluarga berencana dan kontrasepsi, usia kehamilan pertama yang lebih lambat, perempuan bekerja di luar rumah, dan kebijakan pemerintah (kebijakan satu anak di Tiongkok, 1980–2015). <b>Yang menaikkannya:</b> anak yang bekerja di ladang atau merawat orang tua di usia lanjut, norma budaya atau agama, dan angka kematian bayi yang tinggi.</p>
      <p><b>Angka kematian bayi</b> adalah jumlah bayi yang meninggal sebelum ulang tahun pertamanya per 1,000 kelahiran hidup. Di tempat angka ini tinggi, keluarga cenderung memiliki lebih banyak anak; saat angkanya turun, TFR biasanya ikut turun.</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: "Generasi pada tiga tingkat fertilitas",
  },
  {
    kicker: '3.8', title: "Dinamika penduduk manusia", sub: "angka kelahiran dan kematian, pertambahan alami, dan waktu penggandaan",
    body: `
      <p class="lede">Pertumbuhan dan penurunan penduduk manusia ditentukan oleh empat laju: kelahiran, kematian, imigrasi, dan emigrasi. Angka kelahiran dan kematian bergantung pada akses pendidikan, keluarga berencana, layanan kesehatan, dan gizi.</p>
      <p><b>Angka kelahiran kasar</b> (CBR) dan <b>angka kematian kasar</b> (CDR) adalah kelahiran dan kematian per 1,000 orang per tahun. <b>Laju pertambahan alami</b> (RNI) mengurangkan yang satu dari yang lain dan ditulis sebagai persentase:</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>Laju pertumbuhan keseluruhan juga menghitung migrasi: (kelahiran + imigran) − (kematian + emigran), dibagi jumlah penduduk.</p>
      <p><b>Waktu penggandaan.</b> Populasi yang tumbuh dengan persentase tetap berlipat dua dalam sekitar 70 dibagi persentase itu, yaitu <b>aturan 70</b>:</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>CBR</th><th>CDR</th><th>RNI</th><th>waktu penggandaan</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>Contoh.</b> Niger: (${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%, dan 70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} tahun. Gambar mengisi populasi pada laju itu: kelahiran (merah) jauh melebihi kematian, dan ia berlipat dua tiga kali dalam ${Math.round(3 * M.NIGER_DBL)} tahun. RNI Amerika Serikat hanya ${F(R(US), 2)}%; penduduknya tumbuh lebih cepat daripada itu karena imigrasi. RNI Jepang ${F(R(JP), 2)}%: kematian lebih banyak daripada kelahiran, sehingga tanpa migrasi ia menyusut.</p>
      <p><b>Batasan.</b> Pertumbuhan penduduk manusia dipengaruhi <b>faktor yang tidak bergantung pada kepadatan</b> (badai besar, kebakaran, gelombang panas, kekeringan) dan <b>faktor yang bergantung pada kepadatan</b> (akses air dan udara bersih, pangan, penularan penyakit, wilayah). Thomas Malthus berpendapat pada 1798 bahwa penduduk akan melampaui pasokan pangannya. Dunia melewati 8 miliar orang pada 2022, dan berapa banyak orang yang dapat ditopang Bumi bergantung pada seberapa banyak yang dipakai tiap orang.</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: "Kelahiran, kematian, dan waktu penggandaan",
  },
  {
    kicker: '3.9', title: "Transisi demografi", sub: "angka kematian turun lebih dulu, angka kelahiran menyusul",
    body: `
      <p class="lede"><b>Model transisi demografi</b> menjelaskan bagaimana angka kelahiran dan kematian berubah seiring perkembangan ekonomi suatu negara, dalam empat tahap.</p>
      <p><b>Tahap 1, pra-industri.</b> Angka kelahiran dan kematian sama-sama tinggi (sekitar ${Math.round(M.cbr(0))} dan ${Math.round(M.cdr(0))} per 1,000 dalam model). Penyakit, kelaparan, dan sanitasi buruk menjaga kematian tetap tinggi; penduduk tumbuh lambat.</p>
      <p><b>Tahap 2, transisi.</b> Pasokan pangan, air bersih, sanitasi, dan obat-obatan yang lebih baik memangkas angka kematian, tetapi angka kelahiran tetap tinggi. Selisih di antara keduanya (merah) paling lebar di sini, sekitar ${Math.round(M.GAP_MAX.gap)} per 1,000, laju pertumbuhan ${F(M.GAP_MAX.gap / 10, 1)}% per tahun, dan penduduk tumbuh paling cepat.</p>
      <p><b>Tahap 3, industri.</b> Angka kelahiran turun: orang pindah ke kota, anak bersekolah alih-alih bekerja, perempuan memperoleh pendidikan dan pekerjaan, dan kontrasepsi menyebar. Pertumbuhan melambat.</p>
      <p><b>Tahap 4, pasca-industri.</b> Angka kelahiran dan kematian sama-sama rendah (sekitar ${Math.round(M.cbr(4))} dan ${Math.round(M.cdr(4))} per 1,000). Penduduk stabil atau menurun perlahan, dan banyak orang berusia lanjut. Beberapa negara, seperti Jepang, memiliki angka kelahiran di bawah angka kematian.</p>
      <p>Penduduk (biru) naik tajam melalui tahap 2 dan 3; negara model berakhir sekitar ${Math.round(M.dtmPop(4))} kali lebih besar daripada saat mulai. Negara berkembang, yang sebagian besar berada di tahap 2 dan 3, cenderung tumbuh lebih cepat daripada negara maju di tahap 4.</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "Transisi demografi",
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: "Makanan spesialis: sebagian besar dari satu jenis makanan. Ia efisien memakai makanan itu, dan tak berdaya tanpanya.", facts: s => [["porsi makanan utama", pct(Math.max(...M.DIET.spec))], ["makanan biasa yang kini dapat ditemukan", pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: "Makanan generalis: tersebar pada banyak makanan, sehingga kehilangan satu jenis hanya sedikit merugikannya.", facts: s => [["porsi makanan utama", pct(Math.max(...M.DIET.gen))], ["makanan biasa yang kini dapat ditemukan", pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: "Sepuluh jenis makanan. Kematian massal menghantam makanan yang diandalkan spesialis, lalu tumbuh kembali.", facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: "Para spesialis, sebanyak yang dapat ditopang makanan mereka.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: "Para generalis, sebanyak yang dapat ditopang makanan mereka.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: "Induk terseleksi-r: matang lebih awal, menghasilkan banyak anak kecil dan meninggalkannya.", facts: () => [["anak per musim", `${M.RK.r.young}`]] },
  kpar: { text: "Induk terseleksi-K: matang lambat, menghasilkan sedikit anak besar dan membesarkannya.", facts: () => [["anak per musim", `${M.RK.K.young}`]] },
  ryoung: { text: "Banyak anak kecil tanpa pengasuhan: sebagian besar dimakan atau kelaparan.", facts: s => [["hidup saat ini", `${M.rAlive(s.c)} of ${M.RK.r.young}`], ["bertahan dari musim itu", `${M.RK.r.live}`]] },
  kyoung: { text: "Beberapa anak besar, diberi makan dan dijaga: sebagian besar bertahan.", facts: () => [["bertahan dari musim itu", `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}: ${["sebagian besar hidup sampai tua dan mati belakangan", "pecahan yang tetap mati pada setiap umur", "sebagian besar mati muda; yang sedikit bertahan hidup lama"][i]}. Contoh: ${T.eg}.`, facts: s => { const a = M.survAge(s.c); return [['age', `${Math.round(a)}% dari rentang hidup`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: "Daya dukung: populasi terbesar yang dapat ditopang habitat.", facts: () => [['K', k(O.K)]] },
  overN: { text: "Populasi melampaui K karena kelahirannya menanggapi kepadatan terlambat, lalu menyusut saat makanannya habis.", facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `${k(Math.round(M.PEAK.N))} pada tahun ${F(M.PEAK.t, 1)}`]]; } },
  overF: { text: "Persediaan makanan, sebagai bagian dari yang utuh. Populasi di atas K memakannya lebih cepat daripada ia tumbuh kembali: degradasi lingkungan.", facts: s => [["persediaan makanan", pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `Pertumbuhan eksponensial dari ${G.N0} pada r = ${G.r} per tahun: kurva J populasi dengan sumber daya tak terbatas.`, facts: () => [] },
  growK: { text: `Daya dukung, K = ${G.K}.`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: "Pertumbuhan logistik: hampir eksponensial selagi sumber daya melimpah, melambat saat sumber daya menipis, mendatar pada K.", facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: "Pertumbuhan per individu turun saat populasi makin padat: ketergantungan pada kepadatan.", facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ["laju per kapita", `${F(M.perCap(n), 3)} per tahun`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}: ${["setiap kelompok anak baru lebih besar daripada sebelumnya", "setiap kelompok anak baru kira-kira sama besar", "setiap kelompok anak baru lebih kecil daripada sebelumnya"][i]}. Merah: anak terbaru; biru: usia 15–44.`, facts: () => [["di bawah 15", pct(M.YOUNG[pyr(p.key)])], ["65 tahun ke atas", pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `Angka fertilitas total ${tfrCase(key).tfr}. Setiap titik adalah seorang perempuan; setiap baris satu generasi.`, facts: () => [["perempuan per generasi", gens(tfrCase(key).tfr)]] }])),
  tank: { text: "Populasi sebagai persediaan: kelahiran mengalir masuk, kematian mengalir keluar. Tingkatnya naik pada laju pertambahan alami.", facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × awal`]] },
  births: { text: `Kelahiran pada angka kelahiran kasar Niger 2023, ${N.cbr} per 1,000 orang per tahun.`, facts: () => [['CBR', `${N.cbr} per 1,000`]] },
  deaths: { text: `Kematian pada angka kematian kasar Niger 2023, ${N.cdr} per 1,000 orang per tahun.`, facts: () => [['CDR', `${N.cdr} per 1,000`]] },
  dcurve: { text: `Pertumbuhan ${M.NIGER_RNI}% per tahun menggandakan populasi sekitar setiap ${Math.round(M.NIGER_DBL)} tahun: ×2, ×4, ×8.`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × awal`]]; } },
  cbr: { text: "Angka kelahiran kasar: tinggi sampai orang pindah ke kota, mendidik anak-anaknya, dan memakai keluarga berencana.", facts: s => [['now', `${F(M.cbr(M.dtmX(s.c)), 1)} per 1,000`]] },
  cdr: { text: "Angka kematian kasar: turun lebih dulu, dengan pangan yang lebih baik, air bersih, sanitasi, dan obat-obatan.", facts: s => [['now', `${F(M.cdr(M.dtmX(s.c)), 1)} per 1,000`]] },
  gap: { text: "Angka kelahiran dikurangi angka kematian: laju pertambahan alami. Paling lebar pada tahap 2.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: "Populasi, dalam skalanya sendiri: tumbuh paling cepat selama selisihnya masih lebar.", facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × awal`]] },
};
