// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>ukuran sampel <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>margin kesalahan</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = "Bukan dari kebaikan hati tukang daging, pembuat bir, atau tukang roti kita mengharapkan makan malam kita, melainkan dari perhatian mereka pada kepentingan mereka sendiri.";
const SMITH2 = "ia hanya bermaksud mencari keuntungannya sendiri; dan dalam hal ini, seperti dalam banyak hal lain, ia dituntun oleh tangan tak terlihat untuk memajukan suatu tujuan yang bukan bagian dari niatnya.";

export const PAGES = [
  {
    kicker: "Bab 4", title: "Ideologi dan keyakinan politik Amerika", sub: "apa yang diyakini orang Amerika, bagaimana mereka sampai pada keyakinan itu, dan bagaimana kita mengetahuinya",
    body: `
      <p class="lede">Opini publik adalah apa yang dipikirkan masyarakat tentang pemerintahan dan politik. Ideologi politik adalah seperangkat keyakinan yang konsisten tentang apa yang seharusnya dilakukan pemerintah.</p>
      <p>Tidak ada yang bisa bertanya kepada setiap pemilih, jadi opini diukur dengan bertanya kepada sebagian kecil. Gambar ini menunjukkan sebuah elektorat hipotetis dengan ${M.N_POP.toLocaleString('en-US')} pemilih, satu bola untuk setiap pemilih; bola merah menyetujui kinerja presiden, berjumlah ${pc(T)} seluruhnya. Seorang pengumpul pendapat memilih ${M.POLL.n} di antaranya secara acak, memilahnya di nampan, lalu melaporkan persentase yang setuju.</p>
      <p>Setiap sampel meleset sedikit dari nilai sebenarnya, hanya karena kebetulan. Jika diambil berulang kali, taksirannya menumpuk di sekitar ${pc(T)}, dan ${M.HITS.sample} dari ${M.POLL.k} jatuh dalam ±${f1(E)} poin darinya, yaitu pita yang diarsir biru. ±${f1(E)} itulah <b>margin kesalahan</b> jajak pendapat.</p>
      <p>Bab ini dimulai dengan nilai-nilai yang dianut sebagian besar orang Amerika (4.1), serta gagasan ekonomi Adam Smith di balik salah satunya. Selanjutnya dibahas bagaimana orang memperoleh keyakinannya (4.2 sampai 4.4), bagaimana jajak pendapat mengukur opini dan cara menilainya (4.5, 4.6), serta bagaimana ideologi liberal, konservatif, dan libertarian membentuk partai dan kebijakan ekonomi serta sosial mereka (4.7 sampai 4.10).</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: "Sampel acak dan margin kesalahannya",
  },
  {
    kicker: '4.1', title: "Sikap orang Amerika terhadap pemerintah", sub: "nilai-nilai inti bersama, ditafsirkan secara berbeda",
    body: `
      <p class="lede">Sebagian besar orang Amerika menganut seperangkat <b>nilai inti</b>. Mereka berbeda pendapat tentang apa yang diminta nilai-nilai itu dari pemerintah.</p>
      <p>Kerangka AP menyebut empat:</p>
      <ul>
        <li><b>Individualisme</b>: setiap orang dapat membentuk hidup dan nasibnya melalui pilihan yang ia buat.</li>
        <li><b>Kesetaraan kesempatan</b>: semua orang diberi kesempatan yang sama untuk bersaing. Ini bukan kesetaraan <i>hasil</i>: perlombaan dimulai dengan adil, tetapi tidak harus berakhir seri.</li>
        <li><b>Perusahaan bebas</b>: mengejar kepentingan pribadi, persaingan, alokasi sumber daya yang efisien, dan regulasi pemerintah yang terbatas atas pasar, seperti yang dikemukakan Adam Smith dalam <i>The Wealth of Nations</i> (halaman berikutnya).</li>
        <li><b>Supremasi hukum</b>: setiap orang, bahkan mereka yang berkuasa, wajib menaati hukum yang sama dan bertanggung jawab kepadanya. Dalam <i>United States v. Nixon</i> (1974), Mahkamah Agung dengan suara bulat memerintahkan presiden menyerahkan rekaman Watergate.</li>
      </ul>
      <p>Nilai-nilai ini bertumpu pada gagasan <b>pemerintahan terbatas</b> yang tertanam dalam Konstitusi (Bab 1): kekuasaan pemerintah dirinci, dibagi, dan diawasi.</p>
      <p><b>Penafsiran</b> yang berbeda atas nilai yang sama menghasilkan pandangan yang berbeda tentang pemerintah. Bagi seorang warga, kesetaraan kesempatan berarti pemerintah harus mendanai sekolah dan pelatihan kerja agar semua orang memulai dari posisi yang sama; bagi warga lain, artinya pemerintah hanya perlu menghapus hambatan hukum lalu menyingkir. Keduanya mengklaim nilai yang sama. Soal ujian sering menggambarkan skenario seperti ini dan menanyakan nilai mana yang tercermin.</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: "Empat nilai inti",
  },
  {
    kicker: '4.1', title: "Adam Smith dan usaha bebas", sub: "kepentingan pribadi dan persaingan, dituntun oleh tangan tak terlihat",
    body: `
      <p class="lede">Dalam <i>The Wealth of Nations</i> (1776), filsuf Skotlandia Adam Smith berpendapat bahwa pasar bebas, bukan arahan pemerintah, yang membuat suatu bangsa kaya.</p>
      <p>Pertukaran digerakkan oleh <b>kepentingan pribadi</b>. Dari Buku I, Bab II:</p>
      <blockquote>“${SMITH1}”</blockquote>
      <p><b>Persaingan</b> menjaga kepentingan pribadi tetap jujur. Pada gambar (harga hipotetis), Toko Roti A mencoba harga $${M.MKT.pHigh.toFixed(2)} per roti sementara Toko Roti B menetapkan $${M.MKT.pB.toFixed(2)}. Pembeli pergi ke B. Untuk merebut mereka kembali, A harus menurunkan harganya menjadi $${M.MKT.pB.toFixed(2)}. Tidak ada pejabat yang menetapkan harga: setiap pembuat roti, yang mengejar laba, akhirnya melayani pembeli dengan baik. Tenaga kerja, tepung, dan oven mengalir ke pihak yang paling baik memanfaatkannya: sebuah <b>alokasi sumber daya yang efisien</b>.</p>
      <p>Dari Buku IV, Bab II, tentang seorang pedagang yang menanamkan modalnya: “${SMITH2}”</p>
      <p>Smith tidak menginginkan ketiadaan pemerintah. Dalam Buku IV, Bab IX ia memberikan tiga tugas kepada penguasa: pertahanan terhadap bangsa lain, “penyelenggaraan keadilan yang tepat” (pengadilan dan supremasi hukum), serta pekerjaan umum dan lembaga tertentu yang tidak akan dibangun oleh perorangan. Selebihnya, ia menganjurkan <b>regulasi pemerintah yang terbatas atas pasar</b>.</p>
      <p>Prinsip-prinsip Smith mendefinisikan <b>perusahaan bebas</b>, salah satu nilai inti. Kaum konservatif dan libertarian paling banyak bersandar padanya; kaum liberal menerima pasar tetapi lebih menyukai regulasi yang lebih banyak untuk memperbaiki kegagalannya (4.9).</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: "Persaingan menentukan harga",
  },
  {
    kicker: '4.2', title: "Sosialisasi politik", sub: "bagaimana orang memperoleh keyakinan politiknya",
    body: `
      <p class="lede"><b>Sosialisasi politik</b> adalah proses ketika individu mengembangkan keyakinan, nilai, opini, dan perilaku politik.</p>
      <p>Tidak ada orang yang lahir dengan sebuah ideologi. Ideologi dipelajari dari <b>agen sosialisasi</b> di sekitar seseorang, yaitu lingkaran-lingkaran pada gambar:</p>
      <ul>
        <li><b>Keluarga</b>: yang pertama dan biasanya paling kuat, terutama untuk identifikasi partai. Anak-anak sering tumbuh dengan memiliki partai yang sama dengan orang tuanya.</li>
        <li><b>Sekolah</b>: pendidikan kewarganegaraan, Pledge, pemerintahan siswa, dan kebiasaan pada aturan serta pemilihan.</li>
        <li><b>Teman sebaya</b>: teman dan rekan kerja, lebih penting pada masa remaja dan dewasa.</li>
        <li><b>Media</b>: berita, hiburan, dan media sosial; seseorang semakin memilih sumber yang sesuai dengan pandangannya.</li>
        <li><b>Lingkungan sosial</b>, termasuk organisasi sipil dan keagamaan: gereja, pramuka, serikat pekerja, klub.</li>
      </ul>
      <p>Gambar ini mengikuti satu orang dari usia ${M.SOC.a0} sampai ${M.SOC.a1}. Ukuran setiap pesan biru menunjukkan seberapa kuat agen itu berbicara pada usia tersebut: keluarga paling keras di awal, teman sebaya dan media kemudian, dan lonjakan pada usia 20 dari sebuah <b>peristiwa</b> besar (4.4).</p>
      <p>Sosialisasi juga bekerja pada skala sebuah negara. Budaya politik AS ditentukan oleh cita-cita, prinsip, dan nilai inti demokratisnya, dan melalui <b>globalisasi</b> (perdagangan, perjalanan, migrasi, internet) budaya itu memengaruhi sekaligus dipengaruhi oleh nilai-nilai negara lain.</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: "Agen sosialisasi",
  },
  {
    kicker: '4.3', title: "Perubahan ideologi", sub: "efek generasi dan siklus hidup",
    body: `
      <p class="lede">Dua faktor sosial membentuk perkembangan ideologi seseorang: kapan ia lahir, dan di tahap mana ia berada dalam hidup.</p>
      <ul>
        <li><b>Efek generasi</b>: pengalaman bersama orang-orang seusia. Peristiwa yang dialami saat muda dapat menandai satu generasi seumur hidup. Orang Amerika yang beranjak dewasa pada masa Depresi Besar dan New Deal cenderung memilih Demokrat selama beberapa dekade sesudahnya.</li>
        <li><b>Efek siklus hidup</b>: pengalaman yang dijumpai seseorang pada tahap kehidupan yang berbeda: pekerjaan pertama, membayar pajak, membeli rumah, membesarkan anak, pensiun dengan Social Security dan Medicare. Perhatian bergeser sesuai tahapnya, apa pun generasinya.</li>
      </ul>
      <p>Gambar ini hipotetis. Persentase yang menyebut dirinya konservatif naik perlahan seiring usia pada semua orang: efek siklus hidup. Pada ${M.COH.event} terjadi sebuah peristiwa besar. Bagi mereka yang lahir pada ${M.COH.A}, berusia ${M.COH.event - M.COH.A}, itu hanya penurunan sesaat dan pandangan mereka pulih. Bagi mereka yang lahir pada ${M.COH.B}, berusia ${M.COH.event - M.COH.B}, kurva merah tetap lebih rendah ${M.COH.shift} poin selama sisa hidup mereka: efek generasi.</p>
      <p>Untuk membedakan keduanya, bandingkan kohor pada <i>usia yang sama</i>. Jika suatu kelompok berbeda hanya saat muda dan kemudian menyatu, itu siklus hidup. Jika satu generasi tetap berbeda pada setiap usia, itu efek generasi. Soal data pada ujian sering menampilkan grafik seperti ini: jelaskan tren, lalu sebutkan efek mana yang diilustrasikannya.</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: "Dua kohort yang menua",
  },
  {
    kicker: '4.4', title: "Peristiwa politik dan ideologi", sub: "perang, skandal, serangan, dan krisis",
    body: `
      <p class="lede">Peristiwa politik besar memengaruhi sikap politik individu, itulah sosialisasi politik yang sedang bekerja; sosialisasi, pada gilirannya, membentuk ideologi.</p>
      <p>Angkanya nyata. Sejak 1958, survei menanyakan kepada warga Amerika seberapa sering mereka percaya bahwa pemerintah di Washington melakukan hal yang benar. Garis merah menunjukkan persentase yang menjawab “hampir selalu” atau “sebagian besar waktu”.</p>
      <ul>
        <li>${trust(1958)}% pada ${M.TRUST_FIRST.year}, ${M.TRUST_PEAK.v}% pada ${M.TRUST_PEAK.year}. Lalu Perang Vietnam, kerusuhan perkotaan, dan <b>Watergate</b>: ${trust(1974)}% pada 1974, ${trust(1980)}% pada 1980.</li>
        <li>Pemulihan sebagian menjadi ${trust(1984)}% pada 1984 dan ${trust(2000)}% pada 2000.</li>
        <li>Setelah <b>serangan 11 September</b>, muncul solidaritas di bawah bendera: Gallup menemukan ${M.GALLUP_2001.v}% pada ${M.GALLUP_2001.when}, dan survei pemilu 2002 menemukan ${trust(2002)}%.</li>
        <li>Turun melalui Perang Irak dan <b>krisis keuangan</b> 2008: ${trust(2008)}% pada 2008. Sejak 2012 angkanya bertahan di sekitar 20%; ${M.TRUST_LAST.v}% pada ${M.TRUST_LAST.when}.</li>
      </ul>
      <p>Peristiwa memengaruhi orang secara tidak merata. Satu generasi yang beranjak dewasa saat Watergate belajar tidak percaya sejak dini (efek generasi, 4.3). Skandal atau perang juga bisa menggeser seluruh partai: Vietnam memecah Partai Demokrat pada 1968.</p>
      <p>Perhatikan keterbatasan data. Angka-angka itu berasal dari lembaga yang berbeda: American National Election Studies hingga 2012 dan Pew Research Center sesudahnya, yang menyurvei secara daring sejak 2020. Sumber: Pew Research Center, “Public Trust in Government: 1958–2025” (Desember 2025).</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: "Kepercayaan pada pemerintah sejak 1958",
  },
  {
    kicker: '4.5', title: "Mengukur opini publik", sub: "jajak pendapat ilmiah",
    body: `
      <p class="lede"><b>Jajak pendapat ilmiah</b> mengajukan pertanyaan yang dirumuskan dengan cermat kepada sampel yang dipilih dengan cermat, dan melaporkan apa yang dapat didukung datanya.</p>
      <p>Kerangka AP menyebut empat jenis:</p>
      <ul>
        <li><b>Jajak pendapat opini</b> mengukur opini tentang isu: persetujuan terhadap presiden, dukungan untuk sebuah rancangan undang-undang.</li>
        <li><b>Jajak pendapat tolok ukur</b> membuat gambaran dasar tentang seorang kandidat, biasanya di awal kampanye.</li>
        <li><b>Jajak pendapat pelacakan</b> mengikuti perubahan pandangan tentang seorang kandidat selama kampanye, dengan menanyai sampel baru setiap beberapa hari.</li>
        <li><b>Exit poll</b> menanyai pemilih saat mereka meninggalkan tempat pemungutan suara, untuk mengetahui mengapa mereka memilih seperti itu. (Entrance poll melakukan hal yang sama saat pemilih tiba, seperti pada kaukus Iowa.)</li>
      </ul>
      <p>Inti dari semuanya adalah <b>sampel acak</b>: setiap anggota populasi memiliki peluang yang sama untuk terpilih, sehingga sampel itu <b>representatif</b>. Sebuah <b>survei massal</b> terhadap sekitar 1,000 orang dewasa yang dipilih secara acak dapat menggambarkan sebuah negara dengan lebih dari 250 juta orang dewasa. Sebuah <b>diskusi kelompok terarah</b>, selusin orang yang berbincang dengan seorang moderator, menunjukkan mengapa orang berpikir demikian, tetapi terlalu kecil dan terlalu dipilih sendiri untuk mengukur berapa banyak yang berpikir demikian.</p>
      <p>Bahkan sampel acak yang sempurna meleset sedikit: <b>galat sampling</b>. Gambar ini menarik ${M.POLL.k} sampel acak berukuran ${M.POLL.n}; hasilnya berkisar dari ${pc(Math.min(...PS))} sampai ${pc(Math.max(...PS))} di sekitar ${pc(T)} yang sebenarnya. Sampel ${miss + 1} (${pc(PS[miss])}) jatuh di luar pita: sekitar 1 dari 20 sampel begitu.</p>
`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: "Setiap sampel meleset sedikit",
  },
  {
    kicker: '4.5', title: "Margin kesalahan", sub: "seberapa jauh sampel acak kemungkinan meleset",
    body: `
      <p class="lede"><b>Margin kesalahan</b> menunjukkan seberapa jauh hasil sebuah jajak pendapat kemungkinan menyimpang dari kebenaran akibat sampling saja.</p>
      <p>Lembaga survei melaporkan margin 95%: dalam 95 dari 100 sampel, hasilnya berada dalam margin itu. Untuk persentase dari sampel acak berisi <i>n</i> orang, nilai terbesarnya adalah</p>
      <div class="eq">margin kesalahan = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>Sebuah jajak pendapat nasional dengan 1,000 responden melaporkan ±${f1(M.moe(1000))} poin. Sampel yang lebih besar membantu, tetapi lambat: untuk membuat margin separuhnya, sampel harus empat kali lipat. Pada gambar, saat menara sampel bertambah dari ${M.MOEN.lo} menjadi ${M.MOEN.hi.toLocaleString('en-US')} responden, interval di sekitar hasil ${M.MOEN.phat}% menyusut dari ±${f1(M.moe(M.MOEN.lo))} menjadi ±${f1(M.moe(M.MOEN.hi))}. Ukuran populasi hampir tidak berpengaruh: 1,000 orang menggambarkan sebuah kota atau sebuah negara sama baiknya.</p>
      <p>Bacalah hasil bersama margin ini. Jika dalam jajak pendapat 1,000 responden Kandidat A meraih 48% dan B 46%, selisih 2 poin itu lebih kecil daripada margin: persaingannya adalah <b>seri secara statistik</b>, terlalu ketat untuk ditentukan. (Margin untuk <i>selisih</i> antara dua kandidat bahkan lebih besar daripada margin untuk masing-masing perolehan.)</p>
      <p>Margin kesalahan hanya mencakup galat sampling. Margin ini tidak mengatakan apa-apa tentang sampel yang bias, pertanyaan yang menggiring, atau jawaban yang tidak jujur: itu dibahas di dua halaman berikutnya.</p>
`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: "Sampel empat kali lipat, margin separuhnya",
  },
  {
    kicker: '4.6', title: "Mengevaluasi data jajak pendapat: siapa yang ditanya", sub: "sampel bias",
    body: `
      <p class="lede">Sebuah jajak pendapat hanya sebaik sampelnya. Sampel yang secara sistematis mengabaikan sebagian orang bersifat <b>bias</b>, dan ukuran sampel yang besar tidak memperbaikinya.</p>
      <p>Gambar ini menunjukkan elektorat hipotetis yang sama, dijajak dengan cara murah: jajak pendapat daring <b>opt-in</b> yang hanya dilihat dan dijawab sebagian orang, yaitu pita biru. Para pemilih itu kurang menyetujui: ${pc(M.OPTIN_P)} dibandingkan ${pc(T)} secara keseluruhan. Dua puluh sampel opt-in berukuran ${M.POLL.n} mengelompok rapat di sekitar ${pc(M.OPTIN_P)}. Semua ${M.POLL.k} meleset dari nilai sebenarnya jauh melebihi margin kesalahan, dan ${M.HITS.bias} jatuh dalam pita. Presisi, tetapi salah.</p>
      <p>Kasus klasiknya adalah tahun 1936. <i>Literary Digest</i> mengirim sekitar 10 juta surat suara lewat pos, yang sebagian besar diambil dari daftar pemilik mobil, pelanggan telepon, dan pembacanya sendiri, dan menerima kembali sekitar 2.4 juta. Majalah itu memprediksi bahwa Alf Landon akan mengalahkan Franklin Roosevelt. Roosevelt menang dengan 60.8% suara rakyat dan 46 dari 48 negara bagian. Sampelnya sangat besar, tetapi daftarnya condong ke warga Amerika yang lebih mampu pada masa Depresi, dan mereka yang memilih menjawab tidaklah tipikal.</p>
      <p>Waspadai:</p>
      <ul>
        <li><b>Sampel swapilih</b>: jajak pendapat telepon, situs web, dan media sosial hanya mendengar mereka yang memilih menjawab, biasanya yang paling termotivasi.</li>
        <li><b>Nonrespons</b>: jika orang yang menolak berbeda dari yang menjawab, sampel acak menjadi sampel yang bias. Lembaga survei yang baik membobot hasilnya agar sesuai dengan komposisi populasi yang diketahui.</li>
        <li><b>Siapa populasinya?</b> Semua orang dewasa, pemilih terdaftar, dan pemilih yang kemungkinan memilih dapat memberi jawaban yang berbeda.</li>
      </ul>
`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Jajak pendapat sukarela melewatkan",
  },
  {
    kicker: '4.5–4.6', title: "Mengevaluasi data jajak pendapat: apa yang ditanyakan, dan apa yang diklaim", sub: "redaksi, reliabilitas, dan veracity",
    body: `
      <p class="lede">Jajak pendapat lebih presisi dengan <b>pembingkaian netral</b>: kata-kata yang spesifik dan tidak bias. Perubahan kecil pada kata dapat menggeser banyak jawaban.</p>
      <p>General Social Survey sejak lama menanyakan separuh sampelnya tentang pengeluaran untuk “kesejahteraan” (welfare) dan separuh lagi tentang “bantuan bagi orang miskin”. Jauh lebih banyak yang menjawab terlalu sedikit dibelanjakan untuk bantuan bagi orang miskin. Pada gambar (jumlah hipotetis), ${W.yesA} dari ${W.n} menjawab terlalu sedikit untuk rumusan pertama dan ${W.yesB} untuk rumusan kedua, dengan orang yang sama berpindah di antara menara. <b>Pertanyaan menggiring</b> (“Bukankah Anda setuju bahwa…?”) atau informasi yang berat sebelah melakukan hal yang sama dengan sengaja; <b>push poll</b> adalah iklan kampanye yang menyamar sebagai jajak pendapat.</p>
      <p>Nilailah klaim jajak pendapat dari:</p>
      <ul>
        <li><b>Reliabilitas</b>: apakah metode yang sama memberi hasil yang konsisten? Periksa jajak pendapat lain untuk pertanyaan yang sama.</li>
        <li><b>Kejujuran</b>: apakah responden mengatakan yang sebenarnya? Orang melaporkan berlebihan tindakan yang disetujui masyarakat, seperti memilih.</li>
        <li><b>Pelaporan yang akurat</b>: apakah judulnya sesuai dengan data, dengan margin kesalahan dan sampel yang dicantumkan?</li>
      </ul>
      <p>Jajak pendapat penting karena opini adalah sumber pengaruh politik: kandidat memakainya untuk merencanakan strategi, anggota Kongres untuk menilai dukungan terhadap suatu isu. Jajak pendapat juga bisa menyesatkan. Pada 1980, jajak pendapat menunjukkan persaingan ketat; Ronald Reagan mengalahkan Jimmy Carter dengan selisih sekitar 10 poin. Pada 2016, jajak pendapat nasional mendekati kemenangan suara rakyat Hillary Clinton sebesar 2 poin, tetapi jajak pendapat negara bagian di Michigan, Pennsylvania, dan Wisconsin meleset dari kemenangan tipis Donald Trump di sana, dan bersamanya Electoral College.</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: "Orang yang sama, kata-kata berbeda",
  },
  {
    kicker: '4.7', title: "Ideologi partai politik", sub: "liberal, konservatif, dan libertarian",
    body: `
      <p class="lede"><b>Ideologi politik</b> menjawab satu pertanyaan berulang kali: seberapa banyak yang harus dilakukan pemerintah, dan di bidang apa?</p>
      <p>Dua dimensi memilah sebagian besar warga Amerika. Melintang, peran pemerintah dalam <b>ekonomi</b>; dari depan ke belakang, perannya dalam <b>kehidupan pribadi dan sosial</b>.</p>
      <ul>
        <li><b>Kaum liberal</b> menginginkan lebih banyak tindakan pemerintah dalam ekonomi (regulasi, program sosial, pajak bagi berpenghasilan tinggi) untuk mendorong kesetaraan, dan lebih sedikit regulasi pemerintah atas perilaku pribadi.</li>
        <li><b>Kaum konservatif</b> menginginkan pemerintah yang lebih kecil dalam ekonomi (pajak lebih rendah, regulasi lebih sedikit, pasar bebas) dan lebih banyak dukungan bagi nilai-nilai tradisional dan ketertiban sosial.</li>
        <li><b>Kaum libertarian</b> menginginkan pemerintah yang kecil di keduanya: pasar bebas dan kebebasan pribadi yang maksimal, dengan pemerintah dibatasi pada perlindungan properti dan hak individu.</li>
      </ul>
      <p>Platform <b>Partai Demokrat</b> umumnya lebih dekat dengan posisi liberal, platform <b>Partai Republik</b> dengan posisi konservatif. Kaum libertarian punya partai kecil sendiri, meski banyak yang memilih Republik. Platform partai membentuk perdebatan kebijakan: platform memaparkan isu dan solusi yang akan diperjuangkan tiap partai.</p>
      <p>Pada gambar, setiap isu mengangkat para pemilih yang menjawab ya. “${M.ISSUES[0].q}” mengangkat sisi kiri, “${M.ISSUES[1].q}” sisi belakang, “${M.ISSUES[2].q}” sisi kanan. Kaum liberal dan libertarian sepakat dalam beberapa soal sosial, kaum konservatif dan libertarian dalam banyak soal ekonomi. Petanya disederhanakan; pemilih sebenarnya tidak serapi itu, dan banyak yang moderat tanpa ideologi yang konsisten.</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: "Dua dimensi ideologi",
  },
  {
    kicker: '4.8', title: "Ideologi dan pembuatan kebijakan", sub: "siapa yang berpartisipasi, dan kebebasan melawan ketertiban",
    body: `
      <p class="lede">Karena AS adalah negara demokrasi dengan masyarakat yang beragam, kebijakan publik pada waktu tertentu mencerminkan sikap dan keyakinan warga yang <b>memilih untuk berpartisipasi</b>.</p>
      <p>Pada gambar (hipotetis), warga yang lebih muda cenderung liberal dan yang lebih tua konservatif. Warga Amerika yang lebih tua memilih dengan tingkat jauh lebih tinggi, sehingga elektorat, yaitu rak atas, lebih condong konservatif daripada seluruh warga. Kebijakan, penunjuk merah, mengikuti para pemilih. Saat partisipasi pemilih muda bergeser antara ${Math.round(100 * M.TO.youngLo)}% dan ${Math.round(100 * M.TO.youngHi)}%, penunjuk itu bergerak. Kelompok yang memilih mendapat kebijakan; program untuk warga lanjut usia seperti Social Security sulit dipangkas, sebagian karena alasan itu.</p>
      <p>Dinamika kedua mewarnai kebijakan Amerika: menyeimbangkan <b>kebebasan individu</b> dengan upaya pemerintah untuk mendorong <b>stabilitas dan ketertiban</b>.</p>
      <ul>
        <li>Setelah serangan 11 September, <b>USA PATRIOT Act</b> (2001) memperluas kewenangan pengawasan pemerintah atas nama keamanan. <b>USA FREEDOM Act</b> (2015) mengakhiri pengumpulan massal catatan telepon warga Amerika oleh National Security Agency, menggeser keseimbangan kembali ke arah kebebasan.</li>
        <li><b>Personal Responsibility and Work Opportunity Reconciliation Act</b> (1996) mengganti hak atas bantuan kesejahteraan dengan hibah blok kepada negara bagian dan persyaratan bekerja: disahkan oleh Kongres Republik, ditandatangani presiden Demokrat.</li>
        <li>Perdebatan tentang DREAM Act, bahasa nasional resmi, serta multikulturalisme versus asimilasi berkisar pada apa yang mempersatukan masyarakat yang beragam.</li>
      </ul>
      <p>Kebijakan berubah seiring waktu karena nilai-nilai ini ditimbang secara berbeda, dan karena warga yang berpartisipasi berbeda.</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: "Kebijakan mengikuti pemilih",
  },
  {
    kicker: '4.9', title: "Ideologi dan kebijakan ekonomi", sub: "regulasi, dan kebijakan fiskal Keynesian melawan sisi penawaran",
    body: `
      <p class="lede">Ideologi berbeda dalam hal peran pemerintah dalam <b>mengatur pasar</b>: kaum liberal menginginkan lebih banyak regulasi, kaum konservatif lebih sedikit, kaum libertarian sedikit atau tidak sama sekali selain melindungi hak milik dan perdagangan sukarela.</p>
      <p>Upah minimum adalah contoh yang umum. Kaum liberal cenderung mendukung kenaikannya untuk mengangkat pekerja berupah rendah; kaum konservatif dan libertarian cenderung menentangnya karena biaya itu membuat pemberi kerja mempekerjakan lebih sedikit orang. Demikian pula pajak warisan: kaum liberal membelanya karena membatasi ketimpangan warisan; kaum konservatif menyebutnya “pajak kematian” atas tabungan dan bisnis keluarga.</p>
      <p><b>Kebijakan fiskal</b>, yaitu perpajakan dan belanja, dibuat oleh Kongres dan presiden. Ada dua posisi:</p>
      <ul>
        <li><b>Keynesian</b> (menurut John Maynard Keynes): saat ekonomi lesu, pemerintah harus menaikkan belanja atau memotong pajak untuk mendorong permintaan, bahkan dengan berutang. Setiap dolar yang dibelanjakan menjadi pendapatan seseorang, dan sebagian dibelanjakan lagi. Pada gambar (hipotetis), ${f1(R[0])} belanja menjadi ${R.slice(1).map(f1).join(', then ')}: putarannya mengecil tetapi menjumlah, menuju ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}. American Recovery and Reinvestment Act 2009, belanja dan pemotongan pajak yang diperkirakan $787 miliar saat disahkan (Congressional Budget Office kemudian memperkirakan sekitar $830 miliar), bersifat Keynesian. Kaum liberal biasanya mendukung pendekatan ini.</li>
        <li><b>Sisi penawaran</b>: memotong tarif pajak, terutama atas penghasilan dan investasi, serta regulasi, agar orang bekerja, menabung, dan berinvestasi lebih banyak; kapasitas ekonomi tumbuh (tumpukan merah). Pendukungnya berpendapat pertumbuhan dapat menggantikan sebagian besar penerimaan yang hilang. Economic Recovery Tax Act 1981 era Ronald Reagan memangkas tarif pajak penghasilan tertinggi dari 70% menjadi 50%. Kaum konservatif biasanya mendukung pendekatan ini.</li>
      </ul>
      <p>Keduanya adalah kebijakan fiskal: bedanya, apakah bekerja lewat <i>permintaan</i> atau lewat <i>insentif untuk berproduksi</i>.</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: "Dua teori kebijakan fiskal",
  },
  {
    kicker: '4.9', title: "Kebijakan moneter dan The Fed", sub: "suku bunga, ditetapkan oleh lembaga independen",
    body: `
      <p class="lede"><b>Kebijakan moneter</b> adalah tindakan Federal Reserve untuk memengaruhi suku bunga, yang berdampak pada kondisi ekonomi yang lebih luas.</p>
      <p><b>Federal Reserve</b> (the Fed) adalah bank sentral negara, dibentuk oleh Kongres melalui Federal Reserve Act 1913. Ia adalah <b>lembaga independen</b>: tujuh gubernurnya ditunjuk presiden dan dikonfirmasi Senat untuk masa jabatan 14 tahun, dan keputusannya tidak memerlukan persetujuan Kongres atau presiden. Menurut undang-undang, ia mengejar <b>lapangan kerja maksimum</b> dan <b>harga yang stabil</b> (undang-undang menambahkan suku bunga jangka panjang yang moderat).</p>
      <p>Federal Open Market Committee-nya menetapkan target untuk <b>federal funds rate</b>, suku bunga yang dikenakan bank satu sama lain untuk pinjaman semalam; suku bunga lain mengikutinya.</p>
      <ul>
        <li><b>Menurunkan target</b> (saat resesi): pinjaman untuk rumah, mobil, dan mesin menjadi lebih murah, pinjaman dan belanja naik, begitu pula lapangan kerja. Pada gambar (hipotetis), target turun dari ${M.FED.hi}% menjadi ${M.FED.lo}% dan pinjaman mengalir lebih cepat.</li>
        <li><b>Menaikkan target</b> (saat inflasi terlalu tinggi): pinjaman melambat, begitu pula belanja dan harga.</li>
      </ul>
      <p>Kini the Fed mengarahkan suku bunga terutama lewat bunga yang dibayarkannya atas cadangan bank, dengan operasi pasar terbuka (membeli dan menjual obligasi pemerintah) dan suku bunga diskonto. Giro wajib minimum, alat dalam buku teks lama, bernilai 0% sejak Maret 2020.</p>
      <p>Bedakan keduanya dalam ujian: kebijakan <b>fiskal</b> adalah Kongres dan presiden, perpajakan dan belanja; kebijakan <b>moneter</b> adalah the Fed, suku bunga. Memisahkan the Fed dari pemilu memungkinkannya membuat pilihan tidak populer, seperti menaikkan suku bunga sebelum pemilu, tetapi para pengkritik bertanya apakah pejabat yang tidak dipilih layak memegang kekuasaan sebesar itu.</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: "The Fed menggerakkan suku bunga; pinjaman mengikuti",
  },
  {
    kicker: '4.10', title: "Ideologi dan kebijakan sosial", sub: "pemerintah mana, jika ada, yang harus bertindak?",
    body: `
      <p class="lede">Pada isu sosial seperti pendidikan dan kesehatan masyarakat, ideologi berbeda dalam hal seberapa banyak pemerintah harus bertindak, dan pemerintah <i>yang mana</i>.</p>
      <ul>
        <li>Ideologi <b>liberal</b> umumnya menginginkan keterlibatan pemerintah nasional yang lebih besar, dengan lebih sedikit diserahkan kepada negara bagian: standar nasional dan pendanaan nasional.</li>
        <li>Ideologi <b>konservatif</b> umumnya menginginkan keterlibatan nasional yang lebih kecil, dengan lebih banyak diserahkan kepada negara bagian, yang lebih dekat dengan rakyat dan dapat mencoba berbagai pendekatan.</li>
        <li>Ideologi <b>libertarian</b> umumnya menginginkan keterlibatan nasional maupun negara bagian yang kecil, kecuali untuk melindungi hak milik pribadi atau kebebasan individu.</li>
      </ul>
      <p>Gambar membagi ${M.LV.tokens} porsi tanggung jawab atas pendidikan dan kesehatan masyarakat di antara ketiga pandangan (pembagian yang disederhanakan):</p>
      ${splitTable}
      <p>Tren kebijakan mencerminkan perspektif mana yang menang di dalam partai-partai. No Child Left Behind Act (2002) memperluas peran federal di sekolah dengan aturan ujian nasional; Every Student Succeeds Act (2015) mengembalikan sebagian besar wewenang itu kepada negara bagian. Affordable Care Act (2010) memperluas peran nasional dalam asuransi kesehatan.</p>
      <p>Pengadilan sering menentukan tingkat pemerintahan yang bertindak. <i>Zelman v. Simmons-Harris</i> (2002) menguatkan voucher sekolah di Cleveland, yang dapat dipakai di sekolah keagamaan. <i>Obergefell v. Hodges</i> (2015) menggantikan beragam undang-undang pernikahan negara bagian dengan hak nasional atas pernikahan sesama jenis. <b>Privasi dan kebebasan individu</b>: <i>Roe v. Wade</i> (1973) menafsirkan hak privasi ke dalam kebebasan dalam Amendemen Keempat Belas untuk melindungi aborsi, dan <i>Planned Parenthood v. Casey</i> (1992) mempertahankan intinya. Keduanya dibatalkan oleh <i>Dobbs v. Jackson Women’s Health Organization</i> (2022), yang mengembalikan kebijakan aborsi kepada negara bagian dan wakil-wakil rakyat terpilihnya.</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: "Nasional, negara bagian, atau tidak keduanya",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} sampai ${f1(p + E)}%`], ["proporsi sebenarnya", pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ["pengaruh saat ini", `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% ya`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `Sebuah elektorat hipotetis berisi ${M.N_POP.toLocaleString('en-US')} pemilih, satu bola untuk tiap pemilih (dalam jajak pendapat sungguhan, setiap pemilih mewakili puluhan ribu orang). Merah berarti setuju. Tingkat persetujuan lebih tinggi di kiri daripada di kanan.`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `Sampel acak sederhana: ${M.POLL.n} pemilih, setiap pemilih memiliki peluang yang sama untuk terpilih setiap kali. Di baki, bola diurutkan dengan yang setuju lebih dulu, sehingga lebar bagian merah adalah proporsi sampel.`, facts: pollFacts('sample') },
  estimates: { text: `Estimasi dari tiap sampel, satu titik per sampel. Pita biru adalah proporsi sebenarnya ± margin kesalahan; sekitar 95% sampel acak jatuh di dalamnya.`, facts: () => [['samples', `${M.POLL.k}`], ["dalam rentang", `${M.HITS.sample}`], ['margin', `±${f1(E)} poin`]] },
  optin_pop: { text: "Elektorat yang sama. Tingkat persetujuan lebih rendah di antara pemilih di kanan, yaitu kelompok yang dijangkau oleh jajak pendapat opt-in.", facts: () => [["setuju, semua", pc(T)], ["setuju, terjangkau", pc(M.OPTIN_P)]] },
  reach: { text: `Pemilih yang dijangkau jajak pendapat online opt-in: ${M.POP.reach} kolom paling kanan. Semua orang lainnya tidak punya peluang untuk ditanya.`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ["persetujuan mereka", pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} jawaban, semuanya dari kolom yang dijangkau. Sampel besar dari tempat yang salah.`, facts: pollFacts('bias') },
  optin_est: { text: "Estimasi opt-in mengumpul rapat, jauh dari nilai sebenarnya: bias. Sebarannya kecil, sehingga margin kesalahan tampak meyakinkan, tetapi margin itu hanya mengukur kebetulan, bukan siapa yang tidak terjangkau.", facts: () => [["perkiraan rata-rata", pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ["dalam rentang", `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: "Pandangan tentang peran pemerintah bertumpu pada nilai-nilai inti bersama; penafsiran yang berbeda atas nilai yang sama menghasilkan pandangan yang berbeda.", facts: () => [["nilai-nilai inti", M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: "Toko roti A, demi kepentingannya sendiri, mencoba harga yang lebih tinggi. Pembeli pindah ke B, sehingga A menurunkan harganya agar sama: persaingan, bukan perintah pemerintah, yang menentukan harga.", facts: s => [["harga A", `$${mkt(s).pA.toFixed(2)}`], ["pembeli di A", `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: "Toko roti B menjual pada harga yang berlaku. Persaingannya itulah yang mendisiplinkan A.", facts: s => [["harga B", `$${mkt(s).pB.toFixed(2)}`], ["pembeli di B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: "Setiap pembeli, demi kepentingannya sendiri, pergi ke tempat roti lebih murah. Bersama-sama, mereka menggerakkan para pembuat roti lebih pasti daripada sebuah aturan.", facts: s => [["di A", `${Math.round(mkt(s).nA)}`], ["di B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: "Satu orang yang tumbuh dewasa. Pesan-pesan yang sampai kepadanya adalah bahan mentah keyakinan politiknya.", facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: "Keluarga: agen sosialisasi pertama dan biasanya yang terkuat, terutama untuk identifikasi partai.", facts: socW('family') },
  school: { text: "Sekolah: pelajaran kewarganegaraan, Pledge, pemilihan pengurus kelas; paling kuat pada masa sekolah.", facts: socW('school') },
  peers: { text: "Teman sebaya: teman dan rekan kerja, makin berpengaruh pada masa remaja dan dewasa.", facts: socW('peers') },
  civic: { text: "Lingkungan sosial, termasuk organisasi sipil dan keagamaan: jemaat, pramuka, serikat pekerja, klub.", facts: socW('civic') },
  media: { text: "Media: berita, hiburan, dan media sosial, yang makin sering dipilih agar sesuai dengan pandangan sendiri.", facts: socW('media') },
  events: { text: "Peristiwa besar dan dunia yang lebih luas: perang, serangan, skandal; dan lewat globalisasi, nilai-nilai negara lain.", facts: socW('events') },
  cohortA: { text: `Generasi yang lahir pada ${M.COH.A} (hipotetis). Peristiwa itu terjadi saat mereka berusia ${M.COH.event - M.COH.A}: pandangan mereka turun lalu pulih. Kenaikan perlahan seiring usia adalah efek siklus hidup.`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `Generasi yang lahir pada ${M.COH.B} (hipotetis). Peristiwa itu terjadi saat mereka berusia ${M.COH.event - M.COH.B} dan membuat mereka ${M.COH.shift} poin lebih rendah seumur hidup: efek generasi.`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + " pada usia itu", pc(M.cohA(a))]]; } },
  trustline: { text: "Persentase yang percaya bahwa pemerintah di Washington melakukan hal yang benar hampir selalu atau sebagian besar waktu. American National Election Studies 1958–2012; Pew Research Center 2013–2025.", facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.v}% pada ${M.TRUST_PEAK.year}`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: "Peristiwa yang menggerakkan kepercayaan: Perang Vietnam, Watergate, serangan 11 September, krisis keuangan 2008.", facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: "Rally around the flag: beberapa minggu setelah serangan 11 September, kepercayaan melonjak ke level tertinggi dalam beberapa dekade.", facts: () => [["Gallup", `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ["NES, 2000", `${trust(2000)}%`], ["NES, 2002", `${trust(2002)}%`]] },
  moecurve: { text: "Margin kesalahan 95% untuk persentase dari sampel acak, pada nilai terbesarnya (pembagian 50–50): 1.96·√(0.25/n), mendekati 1/√n.", facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} poin`]]; } },
  tower: { text: "Sampel, satu lempeng untuk setiap 100 responden.", facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `Hasil hipotetis ${M.MOEN.phat}%, plus minus margin kesalahan: rentang tempat nilai sebenarnya kemungkinan berada.`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% sampai ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: "Dua susunan kata untuk satu pertanyaan tentang belanja. Kata-kata yang spesifik dan netral membuat jajak pendapat lebih tepat; kata-kata bermuatan menggeser jawaban.", facts: s => [["sedang ditanya", M.wordAt(M.clk(s, 'wording')) < 0.5 ? "“bantuan bagi orang miskin”" : '“welfare”']] },
  toolittle: { text: "Mereka yang mengatakan dana yang dikeluarkan terlalu sedikit.", facts: s => [["terlalu sedikit", `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: "Mereka yang mengatakan sudah tepat, atau terlalu banyak.", facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: "Liberal: pemerintah lebih berperan dalam ekonomi, kurang dalam kehidupan pribadi.", facts: ideoFacts('lib') },
  conservative: { text: "Konservatif: pemerintah kurang berperan dalam ekonomi, lebih mendukung nilai tradisional dan ketertiban.", facts: ideoFacts('con') },
  libertarian: { text: "Libertarian: pemerintah berperan kecil dalam ekonomi maupun kehidupan pribadi.", facts: ideoFacts('lbt') },
  moderate: { text: "Moderat, di dekat tengah pada keduanya, dan mereka yang menginginkan pemerintah lebih berperan di keduanya (kadang disebut komunitarian atau populis).", facts: ideoFacts('mod') },
  dem: { text: "Platform Partai Demokrat umumnya lebih sejalan dengan posisi liberal.", facts: () => [] },
  rep: { text: "Platform Partai Republik umumnya lebih sejalan dengan posisi konservatif.", facts: () => [] },
  young: { text: "Warga di bawah 30 tahun (hipotetis), cenderung liberal. Tingkat partisipasi mereka naik turun; ketika mereka tidak memilih, kebijakan bergeser menjauh dari mereka.", facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: "Warga berusia 65 tahun ke atas (hipotetis), cenderung konservatif, memilih dengan tingkat tinggi yang stabil.", facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: "Kebijakan mengikuti posisi rata-rata mereka yang memilih, bukan seluruh warga.", facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ["semua warga negara", M.ALL_MEAN.toFixed(2)], ['scale', "−1 liberal … 1 konservatif"]] },
  keynes: { text: `Kebijakan fiskal Keynesian: belanja pemerintah (atau pemotongan pajak bagi konsumen) memulai putaran belanja. Dengan ${M.FIS.mpc * 100}% dari tiap putaran dibelanjakan kembali, putaran-putaran itu berjumlah ${M.MULT} kali putaran pertama.`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ["putaran ini", f1(R[a.lap])], ["total sejauh ini", f1(M.spentBy(a.t))], ["pada akhirnya", `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: "Kebijakan fiskal sisi penawaran: tarif pajak yang lebih rendah menyisakan lebih banyak untuk ditabung dan diinvestasikan; modal baru meningkatkan apa yang dapat dihasilkan ekonomi.", facts: s => [["putaran investasi", `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: "Federal Reserve, sebuah lembaga independen. Federal Open Market Committee-nya menetapkan target suku bunga dana federal, dengan tujuan lapangan kerja maksimum dan harga yang stabil.", facts: () => [['created', "Federal Reserve Act, 1913"], ['governors', "7, dengan masa jabatan 14 tahun"]] },
  rate: { text: "Suku bunga target (nilai hipotetis). Diturunkan untuk melawan resesi, dinaikkan untuk melawan inflasi.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: "Bank meminjam dan meminjamkan dengan suku bunga yang mengikuti target Fed.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: "Rumah tangga dan perusahaan meminjam untuk membeli rumah, mobil, dan peralatan. Kredit lebih murah, pinjaman dan belanja lebih banyak.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% dari yang tercepat`]] },
  loans: { text: "Pinjaman mengalir keluar: tebal saat suku bunga rendah, tipis saat tinggi.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% dari yang tercepat`]] },
  national: { text: "Pemerintah nasional: Kongres, presiden, lembaga federal seperti Department of Education.", facts: s => [["pangsa saat ini", `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: "Ke-50 negara bagian, yang mengelola sebagian besar sekolah dan dinas kesehatan masyarakat.", facts: s => [["pangsa saat ini", `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: "Individu, keluarga, dan pasar: diserahkan pada pilihan pribadi, dengan pemerintah melindungi properti dan kebebasan.", facts: s => [["pangsa saat ini", `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: "Pembagian tanggung jawab atas pendidikan dan kesehatan masyarakat, bergeser seiring perubahan pandangan (pembagian yang disederhanakan).", facts: s => [['view', lv(s).name], ["nasional · negara bagian · swasta", lv(s).n.join(' · ')]] },
};
