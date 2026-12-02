// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (v, n = 1) => `${v.toFixed(n)}%`;
const $ = v => `$${v.toLocaleString('en-US')}`;
const S = M.SMD, SH = M.SMD_SHARE.map(v => pc(100 * v, 0));
const seats = s => s.map((v, j) => `${S.parties[j]} ${v}`).join(', ');
const smdTable = `<table class="data"><tr><th></th>${S.votes.map((_, i) => `<th>distrik ${i + 1}</th>`).join('')}<th>semua</th></tr>
  ${S.parties.map((p, j) => `<tr><th>partai ${p}</th>${S.votes.map(d => `<td>${d[j]}%</td>`).join('')}<td>${SH[j]}</td></tr>`).join('')}
  <tr><th>pemenang</th>${M.SMD_WIN.map(w => `<td>${S.parties[w]}</td>`).join('')}<td></td></tr></table>`;
const ageTable = `<table class="data"><tr><th>usia</th>${M.AGE.map(([g]) => `<th>${g}</th>`).join('')}</tr><tr><th>memilih</th>${M.AGE.map(([, v]) => `<td>${v.toFixed(1)}%</td>`).join('')}</tr></table>`;
const big = M.UNITS.filter(u => u.n >= 28).map(u => `${u.s} ${u.n}`).join(', ');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Partisipasi politik", sub: "bagaimana warga menjangkau pemerintahnya",
    body: `
      <p class="lede">Warga negara membentuk apa yang dilakukan pemerintah dengan memilih, bergabung dengan partai dan kelompok, menyumbangkan uang, serta mengikuti dan membuat berita.</p>
      <p>Gambar ini adalah pemilu presiden 2024 sebagaimana dihitung oleh Konstitusi. Setiap lempengan adalah elektor satu negara bagian, sebanyak jumlah anggota Kongresnya; yang terbesar jatuh lebih dulu (${big}). Totalnya ada ${M.EV_TOTAL}, dan seorang kandidat memerlukan mayoritas, yaitu <b>${M.EV_WIN}</b>. Tumpukan Donald Trump (merah) melewati garis itu dan berakhir di ${M.EV_R}; tumpukan Kamala Harris (biru) di ${M.EV_D}.</p>
      <p>Pemilu adalah salah satu dari empat <b>lembaga penghubung</b> (linkage institutions), yaitu saluran yang menghubungkan rakyat dengan para pembuat kebijakan: pemilu, partai politik, kelompok kepentingan, dan media.</p>
      <p>Bab ini mengikutinya sesuai urutan dalam kursus: siapa yang boleh memilih dan mengapa orang memilih seperti itu; siapa yang hadir memilih; partai, bagaimana mereka berubah, dan mengapa partai ketiga kesulitan; kelompok kepentingan; bagaimana presiden dan anggota Kongres dipilih; kampanye dan uang yang membiayainya; serta media, lama dan baru.</p>
    `,
    cam: { target: [ST.ec, 3.2, 0], az: -14, el: 12, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "538 elektor, 270 untuk menang",
  },
  {
    kicker: '5.1', title: "Hak pilih", sub: "amandemen dan undang-undang yang memperluas jumlah pemilih",
    body: `
      <p class="lede">Konstitusi aslinya menyerahkan syarat memilih kepada negara bagian. Amandemen dan undang-undang federal sejak itu melarang satu demi satu hambatan.</p>
      <p>Pada 1789 sebagian besar negara bagian membatasi hak pilih bagi pria kulit putih yang memiliki properti atau membayar pajak. Gambar ini menaiki anak tangga yang memperluas pemilih itu:</p>
      <ul>
        <li><b>Amandemen ke-14</b> (1868): kewarganegaraan bagi “semua orang yang lahir atau dinaturalisasi di Amerika Serikat”, termasuk mantan budak, dan “perlindungan hukum yang setara”. Amandemen ini tidak menyebut pemilih, tetapi putusan-putusan kemudian memakainya untuk melawan hambatan dalam memilih.</li>
        <li><b>Amandemen ke-15</b> (1870): “Hak warga negara Amerika Serikat untuk memilih tidak boleh ditolak atau dikurangi oleh Amerika Serikat atau oleh negara bagian mana pun atas dasar ras, warna kulit, atau status sebagai budak sebelumnya.” Negara-negara bagian Selatan menghindarinya hampir satu abad dengan pajak pemilih, tes baca-tulis, pemilihan pendahuluan khusus kulit putih, dan kekerasan.</li>
        <li><b>Amandemen ke-17</b> (1913): senator “dipilih oleh rakyatnya”, bukan dipilih oleh legislatif negara bagian. Amandemen ini tidak menambah pemilih, tetapi memberi pemilih satu jabatan baru untuk dipilih.</li>
        <li><b>Amandemen ke-19</b> (1920): kata-kata yang sama dengan amandemen ke-15, “atas dasar jenis kelamin”: hak pilih perempuan di seluruh negeri.</li>
        <li><b>Amandemen ke-24</b> (1964): tidak boleh ada pajak pemilih “atau pajak lain” dalam pemilu federal. <i>Harper v. Virginia Board of Elections</i> (1966) membatalkan pajak pemilih dalam pemilu negara bagian juga.</li>
        <li><b>Voting Rights Act of 1965</b>: menangguhkan tes baca-tulis di wilayah yang dicakupnya dan mengirim pemeriksa federal untuk mendaftarkan pemilih; Pasal 5-nya mewajibkan negara bagian yang tercakup, kebanyakan di Selatan, memperoleh <b>preclearance</b> federal sebelum mengubah aturan pemilihan.</li>
        <li><b>Amandemen ke-26</b> (1971): warga negara yang “berusia delapan belas tahun atau lebih” tidak boleh ditolak hak pilihnya “atas dasar usia”.</li>
      </ul>
      <p>Sejak itu Mahkamah mempersempit Voting Rights Act. <i>Shelby County v. Holder</i> (2013) membatalkan rumus yang menentukan wilayah mana yang memerlukan preclearance, sehingga preclearance tidak lagi berjalan. <i>Louisiana v. Callais</i> (2026) menafsirkan Pasal 2, larangan aturan pemilihan yang diskriminatif di seluruh negeri, hanya dilanggar oleh peta distrik bila bukti mendukung kesimpulan kuat bahwa negara bagian sengaja menggambar distriknya untuk memberi pemilih minoritas lebih sedikit kesempatan. Negara bagian masih menetapkan sebagian besar aturan: batas waktu pendaftaran, identitas pemilih, serta pemungutan suara awal dan lewat pos.</p>
    `,
    cam: { target: [ST.steps, 1.8, 0], az: -10, el: 12, dist: 34 }, lit: 'newvoters', look: {}, scene: 'steps',
    fig: "Pemilih, selangkah demi selangkah",
  },
  {
    kicker: '5.1', title: "Model perilaku memilih", sub: "mengapa orang memilih seperti itu",
    body: `      <p class="lede">Ilmuwan politik menjelaskan pilihan suara dengan beberapa model sederhana. Ujian meminta kamu menyebutkan model yang digambarkan oleh suatu skenario.</p>
      <ul>
        <li><b>Pemilihan rasional</b> (rational-choice voting): pemilih menimbang apa yang akan dilakukan tiap kandidat demi kepentingannya sendiri, lalu memilih yang paling menguntungkan. Seorang pensiunan memilih kandidat yang berjanji melindungi tunjangan Social Security.</li>
        <li><b>Pemilihan retrospektif</b> (retrospective voting): pemilih menengok ke belakang dan menilai petahana atau partai petahana berdasarkan rekam jejaknya. Masa sedang sulit, jadi mereka memilih agar partai yang berkuasa lengser.</li>
        <li><b>Pemilihan prospektif</b> (prospective voting): pemilih memandang ke depan dan menilai apa yang kemungkinan akan dilakukan tiap kandidat, berdasarkan janji dan rencananya.</li>
        <li><b>Pemilihan satu partai</b> (straight-ticket voting, atau party-line voting): pemilih mendukung kandidat dari satu partai untuk setiap jabatan pada surat suara. Identifikasi partai adalah prediktor tunggal terkuat dari cara orang Amerika memilih.</li>
      </ul>
      <p>Gambar ini mengantar satu surat suara melalui tiap alasan secara bergiliran: suara itu tetap bernilai sama, apa pun yang mendorongnya.</p>
      <p>Hal lain juga memengaruhi pilihan: ideologi pemilih, karakteristik kandidat (pengalaman, karakter, penampilan), isu-isu saat itu, dan demografi seperti agama, ras, dan wilayah, yang sejak awal membentuk identifikasi partai.</p>`,
    cam: { target: [ST.models, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'reasons', look: {}, scene: 'models',
    fig: "Satu surat suara, empat alasan",
  },
  {
    kicker: '5.2', title: "Tingkat partisipasi pemilih", sub: "siapa yang memilih, dan kapan",
    body: `      <p class="lede"><b>Tingkat partisipasi pemilih</b> (turnout) adalah bagian dari mereka yang memenuhi syarat yang benar-benar memilih. Di Amerika Serikat angkanya naik pada tahun pemilihan presiden dan turun pada pemilu sela (midterm).</p>
      <p>Gambar ini memplot setiap pemilu umum federal dari 1980 sampai 2024, sebagai bagian dari <b>populasi yang memenuhi syarat memilih</b> (warga negara berusia 18 tahun ke atas, dikurangi mereka yang dilarang karena hukuman pidana berat). Dari 1980 sampai 2024, tahun pemilihan presiden rata-rata ${pc(M.VEP_PRES)} dan pemilu sela (merah) ${pc(M.VEP_MID)}. Partisipasi pemilih adalah ${pc(M.VEP_2020)} pada 2020, ${pc(M.VEP_2022)} pada pemilu sela 2022, dan ${pc(M.VEP_2024)} pada 2024. (Sumber: University of Florida Election Lab.)</p>
      <p>Mengapa partisipasi pemilih bervariasi:</p>
      <ul>
        <li><b>Hambatan dan kemudahan struktural.</b> Sebagian besar negara bagian mewajibkan pemilih mendaftar lebih dulu, secara langsung, daring, atau otomatis (North Dakota tidak memerlukan pendaftaran sama sekali); pemilu jatuh pada hari Selasa yang merupakan hari kerja; jam pemungutan suara, identitas pemilih (voter ID), dana untuk tempat dan petugas pemungutan suara, pemungutan suara awal, surat suara absen dan surat suara pos, serta pendaftaran pada hari yang sama menaikkan atau menurunkan biaya untuk memilih.</li>
        <li><b>Jenis pemilu.</b> Pemilu sela dan pemilu lokal menarik lebih sedikit perhatian, uang, dan liputan dibandingkan pemilihan presiden.</li>
        <li><b>Efikasi politik.</b> Orang yang percaya suaranya berarti lebih sering memilih.</li>
        <li><b>Wajib memilih.</b> Beberapa negara demokrasi mewajibkannya: Australia mewajibkan memilih dalam pemilu federal sejak 1924 dan mendenda yang tidak memilih, dan partisipasinya pada 2025 sekitar 91 persen.</li>
      </ul>`,
    cam: { target: [ST.turnout - 1.0, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'turnbars', look: {}, scene: 'turnout',
    fig: "Tahun pemilu presiden dan pemilu paruh waktu",
  },
  {
    kicker: '5.2', title: "Siapa yang datang memilih", sub: "usia, pendidikan, pendapatan",
    body: `      <p class="lede">Demografi memprediksi partisipasi pemilih: warga yang lebih tua, lebih berpendidikan, dan lebih kaya memilih dengan tingkat lebih tinggi.</p>
      <p>Dalam survei Census Bureau setelah pemilu 2024, ${pc(M.CPS_REG)} warga berusia 18 tahun ke atas mengaku terdaftar dan ${pc(M.CPS_ALL)} mengaku memilih. Menurut usia:</p>
      ${ageTable}
      <p>Warga termuda memilih sebesar ${pc(M.AGE[0][1])}; mereka yang berusia 65 sampai 74 tahun sebesar ${pc(M.AGE[5][1])}. Usia, pendidikan, dan pendapatan semuanya naik bersama partisipasi pemilih karena masing-masing membawa lebih banyak pengetahuan tentang politik, kepentingan yang lebih besar atas hasilnya, alamat tetap, dan lebih banyak kebiasaan yang membuat memilih menjadi mudah.</p>
      <p>Dua kehati-hatian saat membaca data partisipasi pemilih. Survei ini dilaporkan sendiri, dan orang melebih-lebihkan kehadiran memilihnya, sehingga angkanya lebih tinggi daripada jumlah surat suara yang dihitung. Dan sebuah angka persentase bergantung pada penyebutnya: populasi usia memilih mencakup non-warga negara; populasi yang memenuhi syarat memilih tidak.</p>
      <p>Faktor lain: <b>mobilisasi partai</b> dan kontak kampanye; persaingan yang ketat; dan identitas kelompok, misalnya kandidat yang memiliki ras, agama, atau wilayah yang sama dengan pemilih.</p>`,
    cam: { target: [ST.turnout + 11.2, -0.4, 0], az: 6, el: 4, dist: 28 }, lit: 'agebars', look: {}, scene: 'turnout',
    fig: "Partisipasi pemilih menurut usia, 2024",
  },
  {
    kicker: '5.3', title: "Partai politik", sub: "sebuah lembaga penghubung",
    body: `      <p class="lede"><b>Lembaga penghubung</b> (linkage institutions) adalah saluran yang dipakai orang untuk menyampaikan preferensinya kepada pembuat kebijakan: pemilu, partai, kelompok kepentingan, dan media.</p>
      <p>Pada gambar, tuntutan dan suara rakyat naik ke pemerintah melalui tiap pilar (merah), dan informasi tentang apa yang dilakukan pemerintah kembali turun (biru). <b>Partai politik</b> adalah kelompok yang berupaya memenangkan pemilu dan menguasai pemerintahan di bawah satu nama. Partai menghubungkan rakyat dengan pemerintah dengan cara:</p>
      <ul>
        <li><b>memobilisasi dan mendidik pemilih</b>, mendaftarkan pendukung dan membawa mereka ke tempat pemungutan suara;</li>
        <li><b>menyusun platform</b>, pernyataan sikap partai;</li>
        <li><b>merekrut dan menominasikan kandidat</b> serta menjalankan kampanye untuk mereka;</li>
        <li><b>mengorganisasi pemerintahan</b>: partai mayoritas memilih pemimpin dan ketua komite Kongres, dan anggota partai mengoordinasikan kebijakan antarcabang pemerintahan;</li>
        <li><b>menggalang dana</b> serta menyediakan data dan keahlian.</li>
      </ul>
      <p>Sebuah partai bekerja pada tiga tingkat: <b>partai dalam elektorat</b> (pemilih yang mengidentifikasi diri dengannya), <b>organisasi partai</b> (komite nasional dan negara bagian, staf, konvensi), dan <b>partai dalam pemerintahan</b> (para pejabat terpilihnya).</p>`,
    cam: { target: [ST.link, 0.2, 0], az: -8, el: 8, dist: 37 }, lit: 'parties', look: {}, scene: 'link',
    fig: "Empat saluran menuju pemerintah",
  },
  {
    kicker: '5.4', title: "Bagaimana partai berubah dan beradaptasi", sub: "pemilu kritis, realignment, dealignment",
    body: `      <p class="lede">Partai bertahan dengan berubah: koalisinya bergeser, aturannya berubah, dan mereka menggunakan cara baru untuk menjangkau pemilih.</p>
      <p>Sebuah <b>pemilu kritis</b> (critical election) membentuk ulang koalisi partai untuk satu generasi, yang disebut <b>realignment</b>. Ilmuwan politik umumnya menandai sistem kepartaian sejak 1800, 1828, 1860, 1896, dan 1932. Pada gambar, di setiap pemilu kritis, sebagian pemilih (merah) berpindah ke partai lain. Pada 1932, koalisi New Deal yang terdiri dari pekerja kota, anggota serikat pekerja, umat Katolik, orang Yahudi, kulit putih Selatan, dan semakin banyak pemilih kulit hitam menjadikan Demokrat partai mayoritas selama beberapa dekade.</p>
      <p>Sejak sekitar 1968 polanya adalah <b>dealignment</b>: ikatan yang makin lemah dengan kedua partai. Semakin banyak pemilih menyebut diri independen (biru) dan sebagian memilih kandidat dari partai berbeda untuk jabatan berbeda (split ticket). Dalam jajak pendapat Gallup, ${M.GALLUP.ind}% orang Amerika menyebut diri independen pada ${M.GALLUP.yr}, dibandingkan ${M.GALLUP.dem}% Demokrat dan ${M.GALLUP.rep}% Republik. Apakah dekade-dekade sesudahnya merupakan sistem kepartaian keenam masih diperdebatkan.</p>
      <p>Koalisi juga bergeser secara bertahap. Setelah Civil Rights Act of 1964, kulit putih Selatan berpindah dari Demokrat ke Republik selama beberapa dekade.</p>
      <p>Partai menyesuaikan aturan dan alatnya: setelah 1968, reformasi McGovern–Fraser dari Demokrat memindahkan pemilihan calon dari para pemimpin partai ke pemilih primary; kedua partai kini memakai data pemilih, micro-targeting, dan media sosial. Kampanye yang berpusat pada kandidat, yang didanai donornya sendiri dan kelompok luar, telah melemahkan kendali partai, dan hukum pendanaan kampanye juga membentuk partai. Partai juga menyesuaikan kebijakan dan pesan mereka untuk menarik koalisi demografis.</p>`,
    cam: { target: [ST.realign, 0.2, 0], az: -8, el: 16, dist: 32 }, lit: 'switchers', look: {}, scene: 'realign',
    fig: "Pemilih berpindah-pindah antarpartai",
  },
  {
    kicker: '5.5', title: "Politik partai ketiga", sub: "mengapa dua partai mendominasi",
    body: `      <p class="lede">Pemilu Amerika memakai <b>distrik beranggota tunggal</b> (single-member districts) yang dimenangkan dengan <b>pluralitas</b>: satu kursi per distrik, untuk siapa pun yang memperoleh suara terbanyak. Aturan itu menguntungkan dua partai.</p>
      <p>Gambar ini adalah sebuah negara bagian hipotetis dengan lima distrik. Partai ketiga C meraih sekitar seperlima suara di mana-mana:</p>
      ${smdTable}
      <p>Menurut distrik, C tidak memenangkan apa pun: kursi jatuh ${seats(M.SMD_SEATS)}. Jika dibagi secara <b>perwakilan proporsional</b>, seperti di banyak negara demokrasi, suara yang sama menghasilkan ${seats(M.PR_SEATS)}. Karena suara untuk partai ketiga jarang memilih siapa pun, pemilih beralih ke dua partai besar dan politisi yang berambisi mencalonkan diri dari salah satunya: kecenderungan yang disebut <b>hukum Duverger</b>.</p>
      <p>Hambatan lain: aturan <b>akses surat suara</b> (ballot access) negara bagian (tanda tangan petisi), aturan debat (Commission on Presidential Debates menetapkan ambang 15 persen dalam jajak pendapat pada 2000), dan elektor yang diambil semuanya oleh pemenang (winner-take-all). Pada 1992 Ross Perot meraih 19,741,065 suara rakyat dan tidak ada suara elektoral.</p>
      <p>Partai ketiga tetap penting. Mereka mengangkat isu yang kemudian diadopsi partai besar, dan mereka dapat menentukan hasil pemilu yang ketat sebagai <b>spoiler</b> dengan mengambil suara dari salah satu kandidat partai besar. Tetapi adopsi itu sendiri adalah sebuah hambatan: begitu partai besar mengambil isu partai ketiga, pemilihnya punya lebih sedikit alasan untuk bertahan.</p>`,
    cam: { target: [ST.smd, 0, 0], az: -8, el: 10, dist: 36 }, lit: 'smdseats', look: {}, scene: 'smd',
    fig: "Seperlima suara, tanpa kursi",
  },
  {
    kicker: '5.6', title: "Kelompok kepentingan", sub: "terorganisasi untuk memengaruhi kebijakan",
    body: `
      <p class="lede"><b>Kelompok kepentingan</b> adalah organisasi orang-orang yang memiliki tujuan yang sama dan berusaha memengaruhi kebijakan. Berbeda dengan partai, kelompok ini tidak mencalonkan kandidat atau berupaya memerintah.</p>
      <p>Kelompok memengaruhi kebijakan dengan cara:</p>
      <ul>
        <li><b>lobi</b>: bertemu anggota parlemen dan stafnya, bersaksi dalam rapat dengar pendapat, menyediakan riset dan rancangan undang-undang;</li>
        <li><b>keterlibatan dalam pemilu</b>: mendukung kandidat dan memberi dana melalui <b>komite aksi politik</b> (PAC);</li>
        <li><b>mobilisasi akar rumput</b>: meminta anggota menelepon, menulis, berunjuk rasa;</li>
        <li><b>litigasi</b>: menggugat, dan mengajukan <b>amicus curiae</b> (“sahabat pengadilan”) dalam perkara pihak lain.</li>
      </ul>
      <p>Gambar ini menunjukkan <b>segitiga besi</b>: komite kongres, lembaga birokrasi, dan kelompok kepentingan dalam satu bidang kebijakan, yang masing-masing memberi yang lain apa yang dibutuhkan. Kelompok memberi komite dukungan elektoral dan informasi lobi; komite memberi lembaga dana dan kewenangan; lembaga memberi kelompok aturan yang menguntungkan. Segitiga yang stabil dapat membuat kebijakan tanpa banyak diperhatikan pihak luar.</p>
      <p>Kelompok menghadapi <b>masalah penunggang bebas</b>: orang menikmati keuntungan kelompok (sungai yang lebih bersih, keringanan pajak untuk industrinya) baik mereka bergabung maupun tidak. Kelompok menjawabnya dengan <b>insentif selektif</b>, manfaat yang hanya didapat anggota, seperti majalah, diskon, dan asuransi. Sumber dayanya tidak setara: beberapa kelompok, seperti AARP, memiliki keanggotaan besar yang dapat dimobilisasi dan cadangan keuangan besar; sebagian memiliki akses yang lebih langsung dan sering kepada pembuat kebijakan; dan kelompok dengan kepentingan terpusat lebih mudah berorganisasi daripada publik luas yang tersebar.</p>`,
    cam: { target: [ST.groups - 4.6, 0, 0], az: -6, el: 6, dist: 32 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Segitiga besi",
  },
  {
    kicker: '5.7', title: "Kelompok yang memengaruhi hasil kebijakan", sub: "jaringan isu, gerakan, pengadilan",
    body: `
      <p class="lede">Kebijakan dibentuk oleh banyak pemain sekaligus, bukan hanya oleh segitiga besi.</p>
      <p><b>Jaringan isu</b> (kanan pada gambar) adalah jaringan yang lebih longgar dari kelompok kepentingan, lembaga pemikir (think tank), staf kongres, pakar lembaga, akademisi, dan jurnalis yang berbagi keahlian dalam satu bidang kebijakan. Berbeda dengan segitiga besi, jaringan ini terbuka: anggotanya datang dan pergi, dan sering berbeda pendapat.</p>
      <p>Berbagai jenis kelompok memakai jalur yang berbeda:</p>
      <ul>
        <li><b>Kelompok isu tunggal</b> berfokus pada satu kebijakan (hak kepemilikan senjata, aborsi) dan sering menilai atau menyasar kandidat hanya berdasarkan isu itu.</li>
        <li><b>Kelompok ideologis</b> mengejar agenda liberal atau konservatif yang luas.</li>
        <li><b>Kelompok kepentingan publik</b> mencari hal-hal yang bermanfaat bagi semua orang, seperti udara bersih atau pemerintahan terbuka.</li>
        <li><b>Kelompok ekonomi</b>, seperti asosiasi bisnis, serikat pekerja, dan kelompok profesi, mengejar kepentingan material anggotanya.</li>
      </ul>
      <p><b>Gerakan sosial</b> bertindak ketika jalur biasa tertutup. Gerakan hak sipil memakai protes, boikot, dan gugatan hukum untuk memenangkan Civil Rights Act 1964 dan Voting Rights Act 1965. Kelompok juga beralih ke pengadilan: NAACP Legal Defense Fund mengajukan <i>Brown v. Board of Education</i> (1954).</p>
      <p>Kelompok kepentingan, organisasi profesi, gerakan sosial, militer, dan lembaga birokrasi semuanya bersaing membentuk kebijakan, seperti anggaran federal, pada tahap dan tingkat yang berbeda. Pemilu dan partai mendorong pergeseran kebijakan terbesar, kadang disertai realignment pemilih (5.4). Hasil kebijakan mencerminkan siapa yang berorganisasi, siapa yang punya sumber daya, dan cabang pemerintahan mana yang dapat dijangkau suatu kelompok.</p>`,
    cam: { target: [ST.groups + 5.2, 0, 0], az: 6, el: 6, dist: 30 }, lit: 'network', look: {}, scene: 'groups',
    fig: "Sebuah jaringan isu",
  },
  {
    kicker: '5.8', title: "Memenangkan nominasi", sub: "pemilihan pendahuluan, kaukus, dan konvensi",
    body: `
      <p class="lede">Sebelum pemilu umum, setiap partai memilih calonnya melalui kontes panjang per negara bagian untuk memperebutkan delegasi konvensi.</p>
      <ul>
        <li>Dalam <b>pemilu pendahuluan (primary)</b>, pemilih partai memberikan suara untuk para kandidat; delegasi diberikan sesuai hasilnya. <b>Primary tertutup</b> hanya menerima anggota partai yang terdaftar; <b>primary terbuka</b> membiarkan pemilih mana pun memilih surat suara partai mana saja.</li>
        <li>Dalam <b>kaukus</b>, anggota partai bertemu langsung, berdiskusi, dan memilih. Kaukus menarik massa yang lebih kecil, lebih berkomitmen, dan lebih ideologis.</li>
        <li>Negara bagian memajukan jadwal kontesnya untuk mendapat pengaruh, disebut <b>front-loading</b>, sehingga negara bagian awal (biasanya Iowa dan New Hampshire) dan momentum awal sangat penting.</li>
        <li>Pada <b>konvensi nasional</b> di musim panas, para delegasi secara resmi mencalonkan kandidat, menyetujui platform, dan memulai kampanye pemilu umum.</li>
        <li>Presiden petahana yang mencalonkan diri untuk masa jabatan kedua menikmati <b>keuntungan petahana</b>: dikenal luas, punya rekam jejak, mendapat perhatian karena jabatannya, dan biasanya tanpa penantang serius di primary.</li>
      </ul>
      <p>Aturannya berubah setelah 1968, ketika Komisi McGovern–Fraser dari Partai Demokrat memindahkan pilihan dari pemimpin partai ke pemilih; kini kedua partai memilih sebagian besar delegasi lewat primary. Hasilnya proses yang lebih terbuka, lebih panjang, dan lebih mahal, yang dikritik karena memberi kekuasaan besar kepada pemilih awal yang kecil dan tidak representatif, serta menguntungkan kandidat yang punya uang dan nama besar.</p>
      <p>Lalu pemilu umum ditentukan bukan oleh suara populer nasional, melainkan oleh elektor, negara bagian demi negara bagian (halaman berikutnya).</p>`,
    cam: { target: [ST.ec, 4.0, 0], az: 14, el: 10, dist: 30 }, lit: 'rule', look: {}, scene: 'ec',
    fig: "Tujuannya: 270 elektor",
  },
  {
    kicker: '5.8', title: "Electoral College", sub: "538 elektor, 270 untuk menang",
    body: `      <p class="lede">Pemilih memilih <b>elektor</b>, dan para elektor memilih presiden. Seorang kandidat memerlukan mayoritas dari mereka.</p>
      <p>Setiap negara bagian memiliki elektor sebanyak jumlah anggota Kongresnya: ${M.HOUSE} kursi DPR (House) ditambah ${M.SENATE} senator, dan Amendemen ke-23 memberi Distrik Columbia ${M.DC_EV}, sehingga totalnya <b>${M.EV_TOTAL}</b>. Mayoritasnya adalah <b>${M.EV_WIN}</b>. Sensus membagi ulang kursi DPR setiap sepuluh tahun; sensus 2020 menetapkan angka yang dipakai pada 2024 dan 2028, dari ${M.EV.CA} milik California hingga ${M.EV.WY} untuk negara bagian terkecil.</p>
      <p>Konstitusi membiarkan setiap negara bagian menentukan cara elektornya ditunjuk (Pasal II). <b>Pemenang mengambil semua</b>: ${M.WTA} negara bagian dan DC memberikan seluruh elektornya kepada pemenang suara populer di negara bagian itu, bahkan jika menang hanya dengan satu suara. Maine dan Nebraska memberikan dua elektor kepada pemenang di seluruh negara bagian dan satu elektor kepada pemenang di setiap distrik kongres. Pada 2024 keduanya terbagi: Maine 3 untuk 1 bagi Harris, Nebraska 4 untuk 1 bagi Trump.</p>
      <p>Konsekuensi yang ditanyakan dalam ujian:</p>
      <ul>
        <li>Kampanye terpusat pada beberapa <b>swing state</b> yang kompetitif dan mengabaikan negara bagian yang aman.</li>
        <li>Seorang kandidat bisa memenangi kursi presiden meski kalah dalam suara populer nasional, seperti pada 2000 dan 2016.</li>
        <li>Negara bagian kecil terwakili berlebih: setiap negara bagian mulai dengan dua elektor untuk para senatornya.</li>
        <li>Jika tidak ada yang meraih mayoritas, DPR memilih dari tiga teratas, dengan setiap delegasi negara bagian memberikan satu suara (Amendemen ke-12).</li>
      </ul>
      <p>Pendukungnya mengatakan sistem ini melindungi federalisme dan negara bagian kecil; para pengkritik mengatakan sistem ini melanggar prinsip “satu orang, satu suara”.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -8, el: 10, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "Suara elektoral 2024",
  },
  {
    kicker: '5.9', title: "Pemilu Kongres", sub: "keuntungan petahana",
    body: `      <p class="lede">Anggota Kongres yang mencalonkan diri lagi hampir selalu menang: inilah <b>keunggulan petahana</b> (incumbency advantage).</p>
      <p>Gambar menunjukkan persentase anggota DPR (House) yang mencalonkan diri kembali dan menang, 1980 sampai 2022 (Brookings, <i>Vital Statistics on Congress</i>). Rata-ratanya ${pc(M.INC_AVG)}, dan yang terendah ${pc(M.INC_MIN.v)} pada pemilu gelombang tahun ${M.INC_MIN.y}. Pada 2022, ${M.INC_2022.seek} petahana mencalonkan diri kembali; ${M.INC_2022.primary} kalah di pemilu pendahuluan, ${M.INC_2022.general} kalah di pemilu umum, dan ${M.INC_2022.won} menang.</p>
      <p>Mengapa petahana menang:</p>
      <ul>
        <li><b>popularitas nama</b> dan rekam jejak pelayanan;</li>
        <li><b>layanan konstituen</b> (casework) dan proyek <b>pork-barrel</b> untuk daerah pemilihan;</li>
        <li><b>hak bebas pos</b> (franking privilege), surat resmi gratis kepada konstituen;</li>
        <li><b>penggalangan dana</b>: donor dan PAC memberi kepada calon yang mungkin menang, sehingga penantang kuat mundur;</li>
        <li><b>pembagian ulang daerah pemilihan</b> (redistricting) yang menciptakan kursi aman.</li>
      </ul>
      <p>Seluruh anggota DPR dipilih setiap dua tahun; senator menjabat enam tahun, sepertiganya dipilih setiap dua tahun, di seluruh negara bagian, sehingga persaingan di Senat biasanya lebih ketat. Pada <b>pemilu sela</b> (midterm), partai presiden biasanya kehilangan kursi DPR, dan partisipasi pemilih lebih rendah serta lebih tua.</p>`,
    cam: { target: [ST.house - 0.6, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'incbars', look: {}, scene: 'house',
    fig: "Petahana DPR yang terpilih kembali",
  },
  {
    kicker: '5.10', title: "Kampanye modern", sub: "berpusat pada kandidat, berbasis data, mahal",
    body: `      <p class="lede">Kampanye modern lebih banyak dijalankan oleh kandidat dan staf profesionalnya daripada oleh partai, dan kampanye itu hampir tidak pernah berhenti.</p>
      <ul>
        <li><b>Konsultan profesional</b> mengelola strategi, jajak pendapat, iklan, dan penggalangan dana.</li>
        <li><b>Jajak pendapat dan data</b>: kampanye menggabungkan daftar pemilih, data konsumen, dan jajak pendapat untuk <b>menyasar secara mikro</b> pesan dan upaya mengajak pemilih datang ke TPS kepada pemilih secara individu.</li>
        <li><b>Media sosial</b> memungkinkan kandidat menjangkau pemilih secara langsung, menggalang donasi kecil secara daring, dan melewati pers.</li>
        <li><b>Iklan televisi dan digital</b> tetap menjadi biaya terbesar, sebagian besar di beberapa negara bagian yang persaingannya ketat.</li>
        <li><b>Kampanye permanen</b>: para pejabat terus menggalang dana dan mencari liputan di antara pemilu.</li>
      </ul>
      <p>Kampanye itu panjang dan mahal, sehingga kandidat menghabiskan banyak waktu untuk menggalang dana. Pada gambar, sebuah kampanye hanya menerima sumbangan terbatas dari individu dan PAC (biru), sedangkan dana lain mengalir di luarnya, dibelanjakan secara independen (merah). Halaman berikutnya menjelaskan aturannya.</p>
      <p>Para pengkritik berpendapat bahwa biaya ini menguntungkan petahana dan orang kaya serta membuat kandidat terpaku pada donor; para pembelanya berpendapat bahwa pengeluaran itu menginformasikan pemilih dan dilindungi sebagai kebebasan berbicara.</p>`,
    cam: { target: [ST.money - 0.6, 0.6, 0], az: 6, el: 6, dist: 36 }, lit: 'campaign', look: {}, scene: 'money',
    fig: "Sebuah kampanye dan uangnya",
  },
  {
    kicker: '5.11', title: "Pendanaan kampanye", sub: "Citizens United, PAC, dan super PAC",
    body: `      <p class="lede">Undang-undang pendanaan kampanye membatasi apa yang boleh <b>disumbangkan</b> kepada seorang kandidat; Mahkamah telah melindungi apa yang boleh <b>dibelanjakan secara independen</b> sebagai bentuk kebebasan berbicara.</p>
      <ul>
        <li><b>FECA</b> (1971, diubah 1974) menetapkan batas sumbangan, keterbukaan, dan Federal Election Commission. <i>Buckley v. Valeo</i> (1976) menguatkan batas sumbangan tetapi membatalkan batas pengeluaran: membelanjakan uang untuk ucapan politik dilindungi oleh Amendemen Pertama.</li>
        <li><b>Bipartisan Campaign Reform Act</b> tahun 2002 (<b>McCain–Feingold</b>) melarang <b>soft money</b> (donasi tanpa batas) kepada partai nasional, membatasi “komunikasi kampanye” oleh korporasi dan serikat pekerja dalam 30 hari sebelum pemilu pendahuluan atau 60 hari sebelum pemilu umum, dan mewajibkan kandidat menyatakan bahwa mereka menyetujui iklan mereka.</li>
        <li><b><i>Citizens United v. FEC</i></b> (2010, 5–4): pemerintah tidak boleh melarang pengeluaran politik independen oleh korporasi dan serikat pekerja. Mahkamah membatalkan larangan BCRA atas komunikasi kampanye mereka, tetapi menguatkan aturan pernyataan dan keterbukaannya.</li>
        <li><b><i>SpeechNow.org v. FEC</i></b> (D.C. Circuit, 2010): jika pengeluaran independen tidak dapat menimbulkan korupsi, sumbangan kepada kelompok yang hanya berbelanja secara independen tidak dapat dibatasi. Inilah <b>super PAC</b>: dana masuk tanpa batas, pengeluaran tanpa batas, tanpa koordinasi dengan kandidat.</li>
      </ul>
      <p>Untuk 2025–26, seseorang boleh memberi seorang kandidat ${$(M.LIM.toCand)} per pemilu dan sebuah PAC ${$(M.LIM.toPAC)} per tahun; sebuah PAC boleh memberi seorang kandidat ${$(M.LIM.pacToCand)} per pemilu. Korporasi dan serikat pekerja tetap tidak boleh memberi langsung kepada kandidat. Pada 2026, <i>NRSC v. FEC</i> membatalkan batas pengeluaran partai yang dikoordinasikan dengan kandidat mereka.</p>
      <p>Perdebatannya: kebebasan berbicara melawan pencegahan korupsi dan kesan korupsi, serta kesetaraan politik antara donor dan non-donor.</p>`,
    cam: { target: [ST.money - 0.6, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'superpac', look: {}, scene: 'money',
    fig: "Uang terbatas dan uang tak terbatas",
  },
  {
    kicker: '5.12', title: "Media", sub: "penjaga gerbang, pencatat skor, pengawas",
    body: `      <p class="lede">Media berita menghubungkan rakyat dan pemerintah dengan memilih apa yang dilaporkan dan bagaimana melaporkannya. Pilihan itu adalah kekuasaan.</p>
      <ul>
        <li>Sebagai <b>penjaga gerbang</b>, editor dan produser memutuskan dari sekian banyak peristiwa mana yang menjadi berita, yang menentukan agenda publik: <b>penetapan agenda</b>. Pada gambar, hanya beberapa peristiwa (merah) yang lolos melewati gerbang.</li>
        <li>Sebagai <b>pencatat skor</b>, mereka melacak siapa yang unggul. <b>Jurnalisme pacuan kuda</b> meliput kampanye sebagai perlombaan jajak pendapat, strategi, dan kesalahan ucap, bukan kebijakan.</li>
        <li>Sebagai <b>pengawas</b>, mereka menyelidiki pejabat dan membongkar pelanggaran.</li>
      </ul>
      <p>Liputan juga <b>membingkai</b> suatu isu, dengan memilih sudut pandang yang membentuk cara orang menilainya, dan jajak pendapat sendiri menjadi berita. Membaca jajak pendapat dengan baik berarti memeriksa sampelnya, susunan pertanyaannya, margin kesalahannya, dan apakah sampelnya acak dari calon pemilih yang mungkin memilih.</p>
      <p>Kebebasan pers melindungi peran ini: Mahkamah menolak menghentikan penerbitan Pentagon Papers dalam <i>New York Times Co. v. United States</i> (1971).</p>`,
    cam: { target: [ST.media - 5.0, 0.2, 0], az: -6, el: 8, dist: 27 }, lit: 'gate', look: {}, scene: 'media',
    fig: "Penjaga gerbang",
  },
  {
    kicker: '5.13', title: "Media yang berubah", sub: "banyak saluran, audiens pilihan",
    body: `      <p class="lede">Dengan televisi kabel, internet, dan media sosial, orang memilih berita mereka sendiri, dan banyak yang memilih sumber yang sependapat dengan mereka.</p>
      <ul>
        <li><b>Program berorientasi ideologi</b>: saluran kabel, situs web, dan podcast yang ditujukan bagi khalayak liberal atau konservatif.</li>
        <li><b>Media sosial</b> memungkinkan siapa saja menerbitkan, dan algoritma menampilkan lebih banyak hal yang sudah sering diikuti pengguna.</li>
        <li><b>Ruang gema</b>: pada gambar, setiap kelompok pengguna sebagian besar mendengar dari sumber satu pihak. Keterpaparan selektif dapat memperdalam <b>polarisasi</b>.</li>
        <li><b>Kredibilitas</b>: lebih banyak sumber berarti lebih banyak pilihan, tetapi juga lebih banyak misinformasi, dan kepercayaan pada media massa telah menurun.</li>
        <li><b>Bias dan kepemilikan</b>: khalayak yang beragam secara ideologi telah memicu perdebatan tentang bias media, situs berita partisan, dan siapa pemilik media.</li>
        <li>Kandidat dan pejabat berbicara langsung kepada pemilih, melewati para penjaga gerbang tradisional.</li>
      </ul>
      <p>Ujian meminta kamu menjelaskan bagaimana perubahan ini memengaruhi keterkaitan: lebih banyak cara untuk berpartisipasi dan didengar, tetapi publik yang berbagi lebih sedikit fakta dan memercayai lebih sedikit lembaga.</p>`,
    cam: { target: [ST.media + 5.0, 0.0, 0], az: 6, el: 10, dist: 27 }, lit: 'users', look: {}, scene: 'media',
    fig: "Banyak sumber, dua kamar",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tally = s => M.ecTally(M.clk(s, 'ec'));
const era = s => M.ERAS[M.realAt(M.clk(s, 'realign')).e];
export const PLATES = {
  stackR: { text: `Elektor yang dimenangkan Donald Trump pada 2024, satu lempeng per negara bagian (dan distrik ke-2 Maine), dari yang terbesar. Tumpukan ini melewati ${M.EV_WIN}, mayoritas dari ${M.EV_TOTAL}.`, facts: s => [['now', `${tally(s).R}`], ['final', `${M.EV_R}`], ['needed', `${M.EV_WIN}`]] },
  stackD: { text: "Elektor yang dimenangkan Kamala Harris pada 2024, satu lempeng per negara bagian (DC, dan distrik ke-2 Nebraska).", facts: s => [['now', `${tally(s).D}`], ['final', `${M.EV_D}`]] },
  rule: { text: `Mayoritas dari ${M.EV_TOTAL} elektor: ${M.EV_WIN}. Jika tidak ada mayoritas, DPR (House) memilih presiden, satu suara per delegasi negara bagian.`, facts: () => [["Kursi DPR", `${M.HOUSE}`], ['senators', `${M.SENATE}`], ['DC', `${M.DC_EV}`], ['total', `${M.EV_TOTAL}`]] },
  stairs: { text: "Setiap langkah adalah amendemen atau undang-undang yang menghapus hambatan untuk memilih. Tinggi batang menunjukkan urutan, bukan jumlah pemilih.", facts: () => M.STEPS.map(p => [`${p.k}`, `${p.yr}: ${p.who}`]) },
  newvoters: { text: "Pemilih yang ditambahkan pada setiap langkah; merah yang terbaru. Hanya ilustrasi, tidak sesuai skala.", facts: s => { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1); return [['step', `${M.STEPS[k].k}, ${M.STEPS[k].yr}`], ['', M.STEPS[k].who]]; } },
  voter: { text: "Seorang pemilih. Identifikasi partai, ideologi, isu, kandidat, dan demografi semuanya memengaruhi pilihan.", facts: () => [] },
  ballotbox: { text: "Setiap surat suara dihitung sama, apa pun alasan yang melatarbelakanginya.", facts: () => [] },
  reasons: { text: "Empat model perilaku memilih: pilihan rasional (kepentingan pribadi), retrospektif (menilai rekam jejak), prospektif (menilai janji), dan straight-ticket (satu partai untuk setiap jabatan).", facts: s => { const a = M.modAt(M.clk(s, 'models')); return [['now', M.MODELS[a.k].k], ["pertanyaannya", M.MODELS[a.k].how]]; } },
  ballot: { text: "Satu surat suara, didorong oleh satu alasan pada satu waktu.", facts: s => [['model', M.MODELS[M.modAt(M.clk(s, 'models')).k].k]] },
  turnbars: { text: "Tingkat partisipasi penduduk yang memenuhi syarat memilih pada setiap pemilu umum federal, 1980–2024 (University of Florida Election Lab). Abu-abu: tahun pemilu presiden; merah: pemilu sela.", facts: s => { const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)]; return [['year', `${e.y}`], ['turnout', pc(e.v)], ['type', e.pres ? 'presidential' : 'midterm']]; } },
  averages: { text: "Rata-rata setiap jenis pemilu, 1980–2024. Pemilu sela sekitar tujuh belas poin lebih rendah.", facts: () => [['presidential', pc(M.VEP_PRES)], ['midterm', pc(M.VEP_MID)]] },
  agebars: { text: "Warga yang melaporkan memilih pada November 2024, menurut usia (Census Bureau, Current Population Survey). Partisipasi meningkat seiring usia.", facts: () => M.AGE.map(([g, v]) => [g, pc(v)]) },
  people: { text: "Publik: pemilih, anggota partai, anggota kelompok, khalayak.", facts: () => [] },
  gov: { text: "Para pembuat kebijakan: Kongres, presiden, birokrasi, dan pengadilan.", facts: () => [] },
  elections: { text: "Pemilu memilih siapa yang memerintah, dan memungkinkan pemilih memberi ganjaran atau hukuman kepada mereka.", facts: () => [] },
  parties: { text: "Partai merekrut dan mencalonkan kandidat, menyusun platform, memobilisasi pemilih, dan mengorganisasi pemerintahan.", facts: () => [] },
  igroups: { text: "Kelompok kepentingan memperjuangkan kepentingan tertentu dengan melobi, berkampanye, memobilisasi, dan menggugat.", facts: () => [] },
  media: { text: "Media membawa informasi dua arah: apa yang dilakukan pemerintah ke bawah kepada publik, apa yang diinginkan publik ke atas kepada pemerintah.", facts: () => [] },
  platforms: { text: "Dua partai besar pada setiap era, dengan independen di tengah. Platform sebelah kiri membawa garis Jeffersonian yang menjadi Demokrat.", facts: s => { const e = era(s); return [["sistem partai", e.sys], ['from', `${e.yr}`], ['parties', `${e.a} · ${e.b}`]]; } },
  switchers: { text: "Pemilih, hanya ilustrasi. Pada setiap pemilu kritis sebagian berpindah ke partai lain (merah); pada era terakhir sebagian meninggalkan keduanya (biru), yaitu dealignment.", facts: s => { const a = M.realAt(M.clk(s, 'realign')), sd = M.SIDES[a.e]; return [["partai kiri", `${sd.filter(v => v === 0).length}`], ["partai kanan", `${sd.filter(v => v === 1).length}`], ['independent', `${sd.filter(v => v === 2).length}`]]; } },
  timeline: { text: "Pemilu kritis, lazimnya bertahun 1800, 1828, 1860, 1896, dan 1932; apakah 1968 memulai sistem keenam masih diperdebatkan.", facts: () => M.ERAS.map(e => [`${e.yr}`, e.sys]) },
  now: { text: "Pemilu yang sedang dilewati gambar.", facts: s => [['year', `${era(s).yr}`]] },
  districts: { text: "Lima distrik beranggota tunggal di sebuah negara bagian hipotetis, masing-masing dimenangkan dengan suara terbanyak (pluralitas).", facts: () => S.votes.map((d, i) => [`district ${i + 1}`, d.map((v, j) => `${S.parties[j]} ${v}`).join(' · ')]) },
  smdseats: { text: "Pemenang mengambil semuanya, distrik demi distrik: C memperoleh sekitar seperlima suara dan tidak mendapat kursi.", facts: () => [['votes', S.parties.map((p, j) => `${p} ${SH[j]}`).join(' · ')], ['seats', seats(M.SMD_SEATS)]] },
  prseats: { text: "Suara yang sama dibagikan secara proporsional terhadap total setiap partai (sisa terbesar).", facts: () => [['seats', seats(M.PR_SEATS)]] },
  triangle: { text: "Segitiga besi: hubungan yang stabil dan saling menguntungkan antara sebuah komite, sebuah lembaga, dan sebuah kelompok kepentingan dalam satu bidang kebijakan.", facts: () => M.TRI_EDGES.map(([f, t, w]) => [`${M.TRI[f]} → ${M.TRI[t]}`, w]) },
  committee: { text: "Komite kongres: menulis undang-undang di bidangnya, mendanai lembaga, dan mengawasinya.", facts: () => [] },
  agency: { text: "Lembaga birokrasi: melaksanakan undang-undang dan menyusun peraturan.", facts: () => [] },
  group: { text: "Kelompok kepentingan: memberi komite dukungan elektoral dan informasi; mencari aturan yang menguntungkan dari lembaga.", facts: () => [] },
  network: { text: "Jaringan isu: jaringan terbuka para ahli dan advokat di sekitar satu kebijakan, termasuk kelompok yang mengajukan amicus brief di pengadilan.", facts: () => M.NET.map(n => ['', n]) },
  incbars: { text: "Anggota DPR (House) yang mencalonkan diri kembali dan menang, 1980–2022 (Brookings, Vital Statistics on Congress, Tabel 2-7).", facts: s => { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return [['year', `${e.y}`], ['re-elected', pc(e.v)], ['average', pc(M.INC_AVG)], ['lowest', `${pc(M.INC_MIN.v)} (${M.INC_MIN.y})`]]; } },
  donors: { text: "Individu boleh memberi kepada kandidat, PAC, dan super PAC. Korporasi dan serikat pekerja tidak boleh memberi kepada kandidat, tetapi boleh memberi kepada super PAC dan berbelanja secara independen.", facts: () => [["kepada kandidat", `${$(M.LIM.toCand)} per pemilu`], ["kepada PAC", `${$(M.LIM.toPAC)} per tahun`], ["kepada super PAC", "tanpa batas"]] },
  pac: { text: "Political action committee (PAC): menghimpun sumbangan terbatas dan memberikan jumlah terbatas kepada kandidat.", facts: () => [["masuk, per orang", `${$(M.LIM.toPAC)} per tahun`], ["keluar, per kandidat", `${$(M.LIM.pacToCand)} per pemilu`]] },
  superpac: { text: "Komite yang hanya melakukan pengeluaran independen (SpeechNow.org v. FEC, 2010, setelah Citizens United): sumbangan tanpa batas, termasuk dari korporasi dan serikat pekerja; wajib mengungkapkan donor dan tidak boleh berkoordinasi dengan kandidat.", facts: () => [['in', 'unlimited'], ['out', "tak terbatas, independen"], ["kepada kandidat", 'none']] },
  campaign: { text: "Komite milik kandidat sendiri: hanya menerima sumbangan terbatas, dan mengendalikan cara membelanjakannya.", facts: () => [["dari perorangan", `${$(M.LIM.toCand)} per pemilu`], ["dari sebuah PAC", `${$(M.LIM.pacToCand)} per pemilu`]] },
  ads: { text: "Pengeluaran independen: iklan yang mendukung atau menyerang seorang kandidat, dibayar oleh super PAC.", facts: () => [] },
  wall: { text: "Aturan koordinasi: pengeluaran disebut “independen” hanya jika tidak dikoordinasikan dengan kandidat. Pengeluaran yang dikoordinasikan dihitung sebagai sumbangan dan dibatasi.", facts: () => [] },
  coins: { text: "Uang yang bergerak. Biru: sumbangan terbatas (hard money). Merah: uang tanpa batas untuk pengeluaran independen.", facts: () => [] },
  gate: { text: "Penjaga gerbang: editor dan produser yang memilih peristiwa mana yang menjadi berita.", facts: () => [["peristiwa masuk", `${M.MEDIA.events}`], ["berita keluar", `${M.MEDIA.through}`]] },
  agenda: { text: "Agenda berita: apa yang diliput menjadi apa yang dipikirkan publik (penentuan agenda).", facts: () => [] },
  events: { text: "Peristiwa: jauh lebih banyak daripada yang dapat diliput oleh media mana pun.", facts: () => [] },
  sources: { text: "Banyak sumber, masing-masing dengan audiensnya sendiri: televisi kabel, situs web, podcast, influencer.", facts: () => [] },
  users: { text: "Pengguna terkelompok menurut sumber yang mereka ikuti: ruang gema (echo chamber).", facts: () => [] },
};
