// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (v, n = 1) => `${v.toFixed(n)}%`;
const $ = v => `$${v.toLocaleString('en-US')}`;
const S = M.SMD, SH = M.SMD_SHARE.map(v => pc(100 * v, 0));
const seats = s => s.map((v, j) => `${S.parties[j]} ${v}`).join(', ');
const smdTable = `<table class="data"><tr><th></th>${S.votes.map((_, i) => `<th>daerah ${i + 1}</th>`).join('')}<th>semua</th></tr>
  ${S.parties.map((p, j) => `<tr><th>parti ${p}</th>${S.votes.map(d => `<td>${d[j]}%</td>`).join('')}<td>${SH[j]}</td></tr>`).join('')}
  <tr><th>pemenang</th>${M.SMD_WIN.map(w => `<td>${S.parties[w]}</td>`).join('')}<td></td></tr></table>`;
const ageTable = `<table class="data"><tr><th>umur</th>${M.AGE.map(([g]) => `<th>${g}</th>`).join('')}</tr><tr><th>mengundi</th>${M.AGE.map(([, v]) => `<td>${v.toFixed(1)}%</td>`).join('')}</tr></table>`;
const big = M.UNITS.filter(u => u.n >= 28).map(u => `${u.s} ${u.n}`).join(', ');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Penyertaan politik", sub: "bagaimana rakyat sampai kepada kerajaan mereka",
    body: `
      <p class="lede">Warganegara membentuk tindakan kerajaan dengan mengundi, menyertai parti dan kumpulan, menderma wang, serta mengikuti dan membuat berita.</p>
      <p>Rajah ini ialah pilihan raya presiden 2024 seperti yang dikira oleh Perlembagaan. Setiap papak ialah elektor satu negeri, sebanyak bilangan ahli Kongres negeri itu; yang terbesar jatuh dahulu (${big}). Jumlahnya ${M.EV_TOTAL} semuanya, dan seorang calon memerlukan majoriti, <b>${M.EV_WIN}</b>. Tindanan Donald Trump (merah) melepasi garisan dan berakhir pada ${M.EV_R}; tindanan Kamala Harris (biru) pada ${M.EV_D}.</p>
      <p>Pilihan raya ialah satu daripada empat <b>institusi hubungan</b>, saluran yang menghubungkan rakyat dengan pembuat dasar: pilihan raya, parti politik, kumpulan berkepentingan dan media.</p>
      <p>Bab ini mengikuti semuanya mengikut urutan kursus: siapa yang boleh mengundi dan mengapa orang mengundi sedemikian; siapa yang keluar mengundi; parti, bagaimana ia berubah, dan mengapa parti ketiga sukar berjaya; kumpulan berkepentingan; bagaimana presiden dan ahli Kongres dipilih; kempen dan wang yang membiayainya; serta media, lama dan baharu.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -14, el: 12, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "538 elektor, 270 untuk menang",
  },
  {
    kicker: '5.1', title: "Hak mengundi", sub: "pindaan dan undang-undang yang meluaskan pengundi",
    body: `
      <p class="lede">Perlembagaan asal menyerahkan kelayakan mengundi kepada negeri. Sejak itu, pindaan dan undang-undang persekutuan telah melarang satu demi satu halangan.</p>
      <p>Pada 1789 kebanyakan negeri mengehadkan undi kepada lelaki kulit putih yang memiliki harta atau membayar cukai. Rajah ini menaiki anak tangga yang meluaskan pengundi itu:</p>
      <ul>
        <li><b>Pindaan ke-14</b> (1868): kewarganegaraan untuk “semua orang yang dilahirkan atau diwarganegarakan di Amerika Syarikat”, termasuk bekas hamba, dan “perlindungan undang-undang yang sama”. Ia tidak menamakan pengundi, tetapi keputusan kemudian menggunakannya terhadap halangan mengundi.</li>
        <li><b>Pindaan ke-15</b> (1870): “Hak warganegara Amerika Syarikat untuk mengundi tidak boleh dinafikan atau dikurangkan oleh Amerika Syarikat atau mana-mana Negeri atas alasan kaum, warna kulit, atau status perhambaan terdahulu.” Negeri-negeri Selatan mengelaknya selama hampir seabad dengan cukai undi, ujian literasi, pemilihan peringkat awal untuk kulit putih sahaja dan keganasan.</li>
        <li><b>Pindaan ke-17</b> (1913): senator “dipilih oleh rakyatnya”, bukan dipilih oleh badan perundangan negeri. Ia tidak menambah pengundi, tetapi memberi pengundi satu jawatan baharu untuk dipilih.</li>
        <li><b>Pindaan ke-19</b> (1920): kata-kata yang sama seperti pindaan ke-15, “atas alasan jantina”: hak mengundi wanita di seluruh negara.</li>
        <li><b>Pindaan ke-24</b> (1964): tiada cukai undi “atau cukai lain” dalam pilihan raya persekutuan. <i>Harper v. Virginia Board of Elections</i> (1966) membatalkan cukai undi dalam pilihan raya negeri juga.</li>
        <li><b>Voting Rights Act of 1965</b>: menggantung ujian literasi di tempat yang dilindunginya dan menghantar pemeriksa persekutuan untuk mendaftarkan pengundi; Seksyen 5 mewajibkan negeri yang dilindungi, kebanyakannya di Selatan, mendapat <b>pra-pelepasan</b> persekutuan sebelum mengubah peraturan mengundi.</li>
        <li><b>Pindaan ke-26</b> (1971): warganegara yang “berumur lapan belas tahun atau lebih” tidak boleh dinafikan hak mengundi “atas alasan umur”.</li>
      </ul>
      <p>Sejak itu Mahkamah telah mengecilkan Voting Rights Act. <i>Shelby County v. Holder</i> (2013) membatalkan formula yang menentukan tempat mana memerlukan pra-pelepasan, jadi pra-pelepasan tidak lagi berjalan. <i>Louisiana v. Callais</i> (2026) mentafsirkan Seksyen 2, larangan peraturan mengundi diskriminasi di seluruh negara, sebagai dilanggar oleh peta pembahagian daerah hanya apabila bukti menyokong inferens kuat bahawa negeri itu sengaja melukis daerahnya untuk memberi pengundi minoriti peluang yang kurang. Negeri masih menetapkan kebanyakan peraturan: tarikh akhir pendaftaran, ID pengundi, mengundi awal dan mengundi pos.</p>`,
    cam: { target: [ST.steps, 1.8, 0], az: -10, el: 12, dist: 34 }, lit: 'newvoters', look: {}, scene: 'steps',
    fig: "Pengundi, langkah demi langkah",
  },
  {
    kicker: '5.1', title: "Model tingkah laku mengundi", sub: "mengapa orang mengundi sedemikian",
    body: `
      <p class="lede">Saintis politik menerangkan sesuatu undi dengan beberapa model mudah. Peperiksaan meminta anda menamakan model yang diterangkan oleh sesuatu senario.</p>
      <ul>
        <li><b>Mengundi pilihan rasional</b>: pengundi menimbang apa yang akan dilakukan setiap calon untuk kepentingannya sendiri dan mengundi tawaran terbaik. Seorang pesara mengundi calon yang berjanji melindungi faedah Social Security.</li>
        <li><b>Mengundi retrospektif</b>: pengundi menoleh ke belakang dan menilai penyandang atau partinya berdasarkan rekodnya. Zaman sukar, maka mereka mengundi keluar parti yang berkuasa.</li>
        <li><b>Mengundi prospektif</b>: pengundi melihat ke hadapan dan menilai apa yang mungkin dilakukan setiap calon, daripada janji dan rancangannya.</li>
        <li><b>Mengundi tiket lurus</b> (mengundi mengikut garis parti): pengundi menyokong calon satu parti bagi setiap jawatan pada kertas undi. Pengenalan parti ialah peramal tunggal terkuat bagaimana rakyat Amerika mengundi.</li>
      </ul>
      <p>Rajah ini menghantar satu kertas undi melalui setiap sebab secara bergilir: undi itu dikira sama sahaja apa pun yang membawanya.</p>
      <p>Perkara lain turut mempengaruhi pilihan: ideologi pengundi, ciri calon (pengalaman, watak, penampilan), isu semasa, dan demografi seperti agama, kaum dan wilayah, yang membentuk pengenalan parti sejak awal lagi.</p>`,
    cam: { target: [ST.models, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'reasons', look: {}, scene: 'models',
    fig: "Satu undi, empat sebab",
  },
  {
    kicker: '5.2', title: "Kadar keluar mengundi", sub: "siapa yang mengundi, dan bila",
    body: `
      <p class="lede"><b>Jumlah keluar mengundi</b> ialah bahagian mereka yang layak yang benar-benar mengundi. Di Amerika Syarikat, jumlah ini meningkat pada tahun pilihan raya presiden dan menurun pada pilihan raya pertengahan penggal.</p>
      <p>Rajah ini memplot setiap pilihan raya umum persekutuan dari 1980 hingga 2024, sebagai bahagian daripada <b>populasi layak mengundi</b> (warganegara berumur 18 tahun atau lebih, tolak mereka yang dilarang kerana sabitan jenayah berat). Dari 1980 hingga 2024, tahun pilihan raya presiden purata ${pc(M.VEP_PRES)} dan pilihan raya pertengahan penggal (merah) ${pc(M.VEP_MID)}. Jumlah keluar mengundi ialah ${pc(M.VEP_2020)} pada 2020, ${pc(M.VEP_2022)} dalam pilihan raya pertengahan penggal 2022 dan ${pc(M.VEP_2024)} pada 2024. (Sumber: University of Florida Election Lab.)</p>
      <p>Mengapa jumlah keluar mengundi berbeza:</p>
      <ul>
        <li><b>Halangan dan bantuan struktur.</b> Kebanyakan negeri menghendaki pengundi mendaftar terlebih dahulu, secara bersemuka, dalam talian atau secara automatik (North Dakota tidak mempunyai pendaftaran langsung); pilihan raya diadakan pada hari Selasa bekerja; waktu mengundi, ID pengundi, pembiayaan tempat dan petugas mengundi, pengundian awal, undi ketidakhadiran dan undi pos, serta pendaftaran pada hari yang sama menaikkan atau menurunkan kos mengundi.</li>
        <li><b>Jenis pilihan raya.</b> Pilihan raya pertengahan penggal dan pilihan raya tempatan menarik kurang perhatian, wang dan liputan berbanding perlumbaan presiden.</li>
        <li><b>Keberkesanan politik.</b> Orang yang percaya undi mereka penting lebih kerap mengundi.</li>
        <li><b>Mengundi wajib.</b> Sesetengah demokrasi mewajibkannya: Australia mewajibkan mengundi dalam pilihan raya persekutuan sejak 1924 dan mengenakan denda kepada mereka yang tidak mengundi, dan jumlah keluar mengundinya pada 2025 kira-kira 91 peratus.</li>
      </ul>`,
    cam: { target: [ST.turnout - 1.0, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'turnbars', look: {}, scene: 'turnout',
    fig: "Tahun presiden dan pilihan raya pertengahan penggal",
  },
  {
    kicker: '5.2', title: "Siapa yang keluar mengundi", sub: "umur, pendidikan, pendapatan",
    body: `
      <p class="lede">Demografi meramalkan jumlah keluar mengundi: warganegara yang lebih tua, lebih berpendidikan dan lebih kaya mengundi pada kadar yang lebih tinggi.</p>
      <p>Dalam tinjauan Biro Banci selepas pilihan raya 2024, ${pc(M.CPS_REG)} warganegara berumur 18 tahun ke atas berkata mereka berdaftar dan ${pc(M.CPS_ALL)} berkata mereka mengundi. Mengikut umur:</p>
      ${ageTable}
      <p>Warganegara termuda mengundi pada kadar ${pc(M.AGE[0][1])}; mereka yang berumur 65 hingga 74 tahun pada ${pc(M.AGE[5][1])}. Umur, pendidikan dan pendapatan semuanya meningkat bersama jumlah keluar mengundi kerana setiap satu membawa lebih banyak pengetahuan tentang politik, lebih banyak kepentingan dalam hasilnya, alamat tetap dan lebih banyak tabiat yang menjadikan mengundi mudah.</p>
      <p>Dua perkara perlu diberi perhatian apabila membaca data jumlah keluar mengundi. Tinjauan ini dilaporkan sendiri, dan orang melebih-lebihkan pengundian mereka, jadi angkanya lebih tinggi daripada kiraan undi yang dibuang. Dan kadar bergantung pada penyebutnya: populasi umur mengundi termasuk bukan warganegara; populasi layak mengundi tidak.</p>
      <p>Faktor lain: <b>pengerahan parti</b> dan hubungan kempen; perlumbaan yang sengit; dan identiti kumpulan, seperti calon yang berkongsi bangsa, agama atau wilayah dengan pengundi.</p>`,
    cam: { target: [ST.turnout + 11.2, -0.4, 0], az: 6, el: 4, dist: 28 }, lit: 'agebars', look: {}, scene: 'turnout',
    fig: "Kadar keluar mengundi mengikut umur, 2024",
  },
  {
    kicker: '5.3', title: "Parti politik", sub: "institusi penghubung",
    body: `
      <p class="lede"><b>Institusi pautan</b> ialah saluran yang digunakan orang untuk menyampaikan keutamaan mereka kepada penggubal dasar: pilihan raya, parti, kumpulan berkepentingan dan media.</p>
      <p>Dalam rajah, tuntutan dan undi rakyat naik kepada kerajaan melalui setiap tiang (merah), dan maklumat tentang apa yang kerajaan lakukan kembali ke bawah (biru). <b>Parti politik</b> ialah kumpulan yang berusaha memenangi pilihan raya dan menguasai kerajaan di bawah satu label. Parti menghubungkan rakyat dengan kerajaan dengan:</p>
      <ul>
        <li><b>menggerakkan dan mendidik pengundi</b>, mendaftarkan penyokong dan membawa mereka ke tempat mengundi;</li>
        <li><b>menulis platform</b>, kenyataan parti tentang pendiriannya;</li>
        <li><b>merekrut dan mencalonkan calon</b> serta menjalankan kempen untuk mereka;</li>
        <li><b>menyusun kerajaan</b>: parti majoriti memilih pemimpin dan pengerusi jawatankuasa Kongres, dan ahli parti menyelaras dasar merentasi cabang kerajaan;</li>
        <li><b>mengumpul wang</b> dan membekalkan data serta kepakaran.</li>
      </ul>
      <p>Sesebuah parti berfungsi pada tiga peringkat: <b>parti dalam pengundi</b> (pengundi yang mengenal pasti dengannya), <b>organisasi parti</b> (jawatankuasa kebangsaan dan negeri, kakitangan, konvensyen) dan <b>parti dalam kerajaan</b> (pemegang jawatannya).</p>`,
    cam: { target: [ST.link, 0.2, 0], az: -8, el: 8, dist: 37 }, lit: 'parties', look: {}, scene: 'link',
    fig: "Empat saluran kepada kerajaan",
  },
  {
    kicker: '5.4', title: "Bagaimana parti berubah dan menyesuaikan diri", sub: "pilihan raya kritikal, penjajaran semula, penyahjajaran",
    body: `
      <p class="lede">Parti bertahan dengan berubah: gabungan mereka beralih, peraturan mereka berubah, dan mereka menerima pakai cara baharu untuk menjangkau pengundi.</p>
      <p><b>Pilihan raya kritikal</b> membentuk semula gabungan parti untuk satu generasi, iaitu <b>penjajaran semula</b>. Ahli sains politik lazimnya menarikhkan sistem parti dari 1800, 1828, 1860, 1896 dan 1932. Dalam rajah, pada setiap pilihan raya kritikal beberapa pengundi (merah) berpindah ke parti lain. Pada 1932 gabungan New Deal yang terdiri daripada pekerja bandar, ahli kesatuan sekerja, Katolik, Yahudi, orang kulit putih Selatan dan, semakin meningkat, pengundi kulit hitam menjadikan Demokrat parti majoriti selama beberapa dekad.</p>
      <p>Sejak kira-kira 1968 coraknya ialah <b>penyahjajaran</b>: ikatan yang lebih lemah dengan mana-mana parti. Lebih ramai pengundi menggelar diri mereka bebas (biru) dan sebahagiannya mengundi calon daripada parti berbeza. Dalam tinjauan Gallup, ${M.GALLUP.ind}% rakyat Amerika menggelar diri mereka bebas pada ${M.GALLUP.yr}, berbanding ${M.GALLUP.dem}% Demokrat dan ${M.GALLUP.rep}% Republikan. Sama ada dekad-dekad sejak itu merupakan sistem parti keenam masih dipertikaikan.</p>
      <p>Gabungan juga beralih secara beransur-ansur. Selepas Akta Hak Sivil 1964, Selatan kulit putih beralih daripada Demokrat kepada Republikan selama beberapa dekad.</p>
      <p>Parti menyesuaikan peraturan dan alat mereka: selepas 1968 pembaharuan McGovern–Fraser Demokrat memindahkan pemilihan calon daripada pemimpin parti kepada pengundi utama; kedua-dua parti kini menggunakan data pengundi, penyasaran mikro dan media sosial. Kempen berpusatkan calon, dibiayai oleh penderma mereka sendiri dan kumpulan luar, telah melemahkan kawalan parti, dan undang-undang pembiayaan kempen turut membentuk parti. Parti juga menyesuaikan dasar dan mesej mereka untuk memenangi gabungan demografi.</p>`,
    cam: { target: [ST.realign, 0.2, 0], az: -8, el: 16, dist: 32 }, lit: 'switchers', look: {}, scene: 'realign',
    fig: "Pengundi menyusun semula kesetiaan antara parti",
  },
  {
    kicker: '5.5', title: "Politik parti ketiga", sub: "mengapa dua parti mendominasi",
    body: `
      <p class="lede">Pilihan raya Amerika menggunakan <b>kawasan ahli tunggal</b> yang dimenangi secara <b>pluraliti</b>: satu kerusi bagi setiap kawasan, kepada sesiapa yang mendapat undi terbanyak. Peraturan itu menguntungkan dua parti.</p>
      <p>Rajah ini ialah sebuah negeri hipotetikal dengan lima kawasan. Parti ketiga C memenangi kira-kira satu perlima undi di mana-mana:</p>
      ${smdTable}
      <p>Mengikut kawasan, C tidak memenangi apa-apa: kerusi itu terbahagi ${seats(M.SMD_SEATS)}. Jika dibahagikan dalam <b>perwakilan berkadar</b>, seperti yang dilakukan banyak demokrasi, undi yang sama memberikan ${seats(M.PR_SEATS)}. Oleh sebab undi untuk parti ketiga jarang memilih sesiapa, pengundi beralih kepada dua parti utama dan ahli politik yang bercita-cita tinggi bertanding sebagai salah satu daripadanya: kecenderungan yang dipanggil <b>hukum Duverger</b>.</p>
      <p>Halangan lain: peraturan <b>akses undi</b> negeri (tandatangan petisyen), peraturan debat (Commission on Presidential Debates menetapkan ambang tinjauan 15 peratus pada 2000), dan pemilih menang-ambil-semua. Pada 1992 Ross Perot memenangi 19,741,065 undi popular dan tiada undi elektoral.</p>
      <p>Parti ketiga tetap penting. Mereka membangkitkan isu yang kemudian diterima pakai oleh parti utama, dan mereka boleh menentukan perlumbaan yang sengit sebagai <b>perosak undi</b> dengan menarik undi daripada seorang calon utama. Tetapi penerimaan itu sendiri ialah halangan: apabila parti utama mengambil isu parti ketiga, pengundinya kurang sebab untuk kekal.</p>`,
    cam: { target: [ST.smd, 0, 0], az: -8, el: 10, dist: 36 }, lit: 'smdseats', look: {}, scene: 'smd',
    fig: "Satu perlima undi, tiada kerusi",
  },
  {
    kicker: '5.6', title: "Kumpulan berkepentingan", sub: "dianjurkan untuk mempengaruhi dasar",
    body: `
      <p class="lede"><b>Kumpulan berkepentingan</b> ialah organisasi orang yang berkongsi matlamat dan cuba mempengaruhi dasar. Tidak seperti parti, ia tidak mencalonkan calon atau berusaha memerintah.</p>
      <p>Kumpulan mempengaruhi dasar dengan:</p>
      <ul>
        <li><b>melobi</b>: bertemu penggubal undang-undang dan kakitangan mereka, memberi keterangan di pendengaran, membekalkan penyelidikan dan draf rang undang-undang;</li>
        <li><b>kerja pilihan raya</b>: menyokong calon dan menderma wang melalui <b>jawatankuasa tindakan politik</b> (PAC);</li>
        <li><b>pengerahan akar umbi</b>: meminta ahli menelefon, menulis, berarak;</li>
        <li><b>litigasi</b>: menyaman, dan memfailkan lapuran <b>amicus curiae</b> (“sahabat mahkamah”) dalam kes orang lain.</li>
      </ul>
      <p>Rajah ini menunjukkan <b>segi tiga besi</b>: jawatankuasa kongres, agensi birokrasi dan kumpulan berkepentingan dalam satu bidang dasar, masing-masing memberi yang lain apa yang diperlukan. Kumpulan memberi jawatankuasa sokongan pilihan raya dan maklumat melobi; jawatankuasa memberi agensi pembiayaan dan kuasa; agensi memberi kumpulan peraturan yang menguntungkan. Segi tiga yang stabil boleh membuat dasar tanpa perhatian luar.</p>
      <p>Kumpulan menghadapi <b>masalah penunggang percuma</b>: orang menikmati faedah kumpulan (sungai yang lebih bersih, pelepasan cukai untuk industri mereka) sama ada mereka menyertainya atau tidak. Kumpulan menjawabnya dengan <b>insentif terpilih</b>, faedah yang hanya diperoleh ahli, seperti majalah, diskaun dan insurans. Sumber tidak sama rata: sesetengah kumpulan, seperti AARP, mempunyai keahlian besar yang boleh digerakkan dan rizab kewangan yang besar; sesetengahnya mempunyai akses yang lebih langsung dan kerap kepada penggubal dasar; dan kumpulan dengan kepentingan tertumpu lebih mudah berorganisasi daripada orang ramai yang besar dan tersebar.</p>`,
    cam: { target: [ST.groups - 4.6, 0, 0], az: -6, el: 6, dist: 32 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Segi tiga besi",
  },
  {
    kicker: '5.7', title: "Kumpulan yang mempengaruhi hasil dasar", sub: "rangkaian isu, gerakan, mahkamah",
    body: `
      <p class="lede">Dasar dibentuk oleh banyak pihak pada masa yang sama, bukan hanya oleh segi tiga besi.</p>
      <p>Sebuah <b>rangkaian isu</b> (di sebelah kanan dalam rajah) ialah jaringan yang lebih longgar bagi kumpulan berkepentingan, kumpulan pemikir, kakitangan Kongres, pakar agensi, sarjana dan wartawan yang berkongsi kepakaran dalam satu bidang dasar. Tidak seperti segi tiga besi, rangkaian ini terbuka: ahli datang dan pergi, dan mereka sering tidak sependapat.</p>
      <p>Kumpulan yang berbeza menggunakan laluan yang berbeza:</p>
      <ul>
        <li><b>Kumpulan satu isu</b> menumpukan pada satu dasar (hak memiliki senjata api, pengguguran) dan sering menilai atau menyasarkan calon berdasarkan isu itu sahaja.</li>
        <li><b>Kumpulan ideologi</b> memperjuangkan agenda liberal atau konservatif yang luas.</li>
        <li><b>Kumpulan kepentingan awam</b> mengejar kebaikan yang memanfaatkan semua orang, seperti udara bersih atau kerajaan terbuka.</li>
        <li><b>Kumpulan ekonomi</b>, seperti persatuan perniagaan, kesatuan sekerja dan kumpulan profesional, memperjuangkan kepentingan material ahli mereka.</li>
      </ul>
      <p><b>Gerakan sosial</b> bertindak apabila saluran biasa tertutup. Gerakan hak sivil menggunakan protes, boikot dan tindakan undang-undang untuk memenangi Civil Rights Act of 1964 dan Voting Rights Act of 1965. Kumpulan juga beralih kepada mahkamah: NAACP Legal Defense Fund membawa kes <i>Brown v. Board of Education</i> (1954).</p>
      <p>Kumpulan berkepentingan, pertubuhan profesional, gerakan sosial, tentera dan agensi birokrasi semuanya bersaing membentuk dasar, seperti belanjawan persekutuan, pada peringkat dan tahap yang berbeza. Pilihan raya dan parti mendorong perubahan dasar terbesar, kadangkala dengan penjajaran semula pengundi (5.4). Hasil dasar mencerminkan siapa yang menyusun diri, siapa yang mempunyai sumber, dan cabang mana yang boleh dicapai oleh sesuatu kumpulan.</p>`,
    cam: { target: [ST.groups + 5.2, 0, 0], az: 6, el: 6, dist: 30 }, lit: 'network', look: {}, scene: 'groups',
    fig: "Sebuah rangkaian isu",
  },
  {
    kicker: '5.8', title: "Memenangi pencalonan", sub: "pemilihan utama, kaukus dan konvensyen",
    body: `
      <p class="lede">Sebelum pilihan raya umum, setiap parti memilih calonnya melalui pertandingan panjang negeri demi negeri untuk mendapatkan perwakilan konvensyen.</p>
      <ul>
        <li>Dalam <b>pilihan raya utama</b> (primary), pengundi parti mengundi calon; perwakilan diberikan mengikut keputusan. <b>Primary tertutup</b> hanya membenarkan ahli parti berdaftar; <b>primary terbuka</b> membenarkan mana-mana pengundi memilih kertas undi parti mana pun.</li>
        <li>Dalam <b>kaukus</b>, ahli parti bertemu secara bersemuka, berbincang dan memilih. Kaukus menarik orang ramai yang lebih kecil, lebih komited dan lebih ideologi.</li>
        <li>Negeri-negeri telah memajukan pertandingan mereka untuk mendapat pengaruh, yang dipanggil <b>front-loading</b>, maka negeri awal (lazimnya Iowa dan New Hampshire) dan momentum awal sangat penting.</li>
        <li>Pada <b>konvensyen kebangsaan</b> pada musim panas, perwakilan secara rasmi mencalonkan calon, meluluskan platform dan melancarkan kempen pilihan raya umum.</li>
        <li>Presiden yang sedang berkhidmat dan mencari penggal kedua menikmati <b>kelebihan penyandang</b>: pengenalan nama, rekod, perhatian yang datang bersama jawatan, dan biasanya tiada cabaran primary yang serius.</li>
      </ul>
      <p>Peraturan berubah selepas 1968, apabila McGovern–Fraser Commission daripada Demokrat memindahkan pilihan daripada pemimpin parti kepada pengundi; kedua-dua parti kini memilih kebanyakan perwakilan melalui primary. Hasilnya ialah proses yang lebih terbuka, lebih panjang dan lebih mahal, yang dikritik kerana memberi kuasa berlebihan kepada pemilih awal yang kecil dan tidak mewakili, serta memihak kepada calon yang berduit dan terkenal.</p>
      <p>Kemudian pilihan raya umum ditentukan bukan oleh undi popular kebangsaan tetapi oleh pemilih elektoral, negeri demi negeri (halaman seterusnya).</p>`,
    cam: { target: [ST.ec, 4.0, 0], az: 14, el: 10, dist: 30 }, lit: 'rule', look: {}, scene: 'ec',
    fig: "Matlamat: 270 pemilih elektoral",
  },
  {
    kicker: '5.8', title: "Kolej Pilihan Raya", sub: "538 elektor, 270 untuk menang",
    body: `
      <p class="lede">Pengundi memilih <b>pemilih elektoral</b>, dan pemilih elektoral memilih presiden. Seorang calon memerlukan majoriti daripada mereka.</p>
      <p>Setiap negeri mempunyai pemilih elektoral sebanyak bilangan ahli Kongresnya: ${M.HOUSE} kerusi Dewan Perwakilan campur ${M.SENATE} senator, dan Pindaan ke-23 memberi District of Columbia ${M.DC_EV}, untuk jumlah <b>${M.EV_TOTAL}</b>. Majoriti ialah <b>${M.EV_WIN}</b>. Banci mengagihkan semula kerusi Dewan setiap sepuluh tahun; banci 2020 menetapkan bilangan yang digunakan pada 2024 dan 2028, daripada ${M.EV.CA} bagi California hingga ${M.EV.WY} bagi negeri terkecil.</p>
      <p>Perlembagaan membenarkan setiap negeri memilih cara pemilih elektoralnya dilantik (Artikel II). <b>Pemenang mengambil semua</b>: ${M.WTA} negeri dan DC memberikan semua pemilih elektoral mereka kepada sesiapa yang memenangi undi popular negeri itu, walaupun dengan satu undi. Maine dan Nebraska memberikan dua kepada pemenang seluruh negeri dan satu kepada pemenang setiap daerah kongres. Pada 2024 kedua-duanya berpecah: Maine 3 lawan 1 untuk Harris, Nebraska 4 lawan 1 untuk Trump.</p>
      <p>Akibat yang ditanya dalam peperiksaan:</p>
      <ul>
        <li>Kempen tertumpu pada beberapa <b>negeri ayunan</b> yang kompetitif dan mengabaikan negeri yang selamat.</li>
        <li>Seorang calon boleh memenangi jawatan presiden walaupun kalah dalam undi popular kebangsaan, seperti pada 2000 dan 2016.</li>
        <li>Negeri kecil terlebih wakil: setiap negeri bermula dengan dua pemilih elektoral untuk senatornya.</li>
        <li>Jika tiada siapa memenangi majoriti, Dewan Perwakilan memilih daripada tiga teratas, dengan setiap delegasi negeri memberi satu undi (Pindaan ke-12).</li>
      </ul>
      <p>Pembela berkata ia melindungi federalisme dan negeri kecil; pengkritik berkata ia melanggar prinsip “satu orang, satu undi”.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -8, el: 10, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "Undi elektoral 2024",
  },
  {
    kicker: '5.9', title: "Pilihan raya Kongres", sub: "kelebihan penyandang",
    body: `
      <p class="lede">Ahli Kongres yang bertanding semula hampir selalu menang: <b>kelebihan penyandang</b>.</p>
      <p>Rajah menunjukkan peratusan ahli Dewan Perwakilan yang mencari pemilihan semula dan menang, 1980 hingga 2022 (Brookings, <i>Vital Statistics on Congress</i>). Puratanya ${pc(M.INC_AVG)}, dan yang terendah ialah ${pc(M.INC_MIN.v)} dalam pilihan raya gelombang ${M.INC_MIN.y}. Pada 2022, ${M.INC_2022.seek} penyandang mencari pemilihan semula; ${M.INC_2022.primary} kalah dalam primary, ${M.INC_2022.general} kalah dalam pilihan raya umum dan ${M.INC_2022.won} menang.</p>
      <p>Sebab penyandang menang:</p>
      <ul>
        <li><b>pengenalan nama</b> dan rekod perkhidmatan;</li>
        <li><b>kerja khidmat</b> untuk konstituen dan projek <b>pork-barrel</b> untuk daerah;</li>
        <li><b>hak franking</b>, pos rasmi percuma kepada konstituen;</li>
        <li><b>pengumpulan dana</b>: penderma dan PAC memberi kepada bakal pemenang, yang menakutkan pencabar yang kuat;</li>
        <li><b>persempadanan semula</b> yang melukis kerusi selamat.</li>
      </ul>
      <p>Seluruh Dewan dipilih setiap dua tahun; senator berkhidmat penggal enam tahun, satu pertiga dipilih setiap dua tahun, di seluruh negeri, jadi perlumbaan Senat biasanya lebih kompetitif. Dalam <b>pilihan raya pertengahan penggal</b>, parti presiden biasanya kehilangan kerusi Dewan, dan jumlah keluar mengundi lebih rendah serta pengundi lebih tua.</p>`,
    cam: { target: [ST.house - 0.6, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'incbars', look: {}, scene: 'house',
    fig: "Penyandang Dewan Rakyat dipilih semula",
  },
  {
    kicker: '5.10', title: "Kempen moden", sub: "berpusatkan calon, dipacu data, mahal",
    body: `
      <p class="lede">Kempen moden diuruskan oleh calon dan kakitangan profesional mereka lebih daripada oleh parti, dan ia hampir tidak pernah berhenti.</p>
      <ul>
        <li><b>Perunding profesional</b> menguruskan strategi, tinjauan pendapat, pengiklanan dan pengumpulan dana.</li>
        <li><b>Tinjauan pendapat dan data</b>: kempen menggabungkan fail pengundi, data pengguna dan tinjauan untuk <b>menyasar secara mikro</b> mesej dan usaha menggerakkan pengundi kepada pengundi individu.</li>
        <li><b>Media sosial</b> membolehkan calon mencapai pengundi secara langsung, mengumpul derma kecil dalam talian, dan memintas akhbar.</li>
        <li><b>Pengiklanan televisyen dan digital</b> kekal sebagai kos terbesar, kebanyakannya di beberapa negeri yang kompetitif.</li>
        <li><b>Kempen berterusan</b>: pemegang jawatan terus mengumpul wang dan mencari liputan antara pilihan raya.</li>
      </ul>
      <p>Kempen panjang dan mahal, maka calon menghabiskan banyak masa untuk mengumpul wang. Dalam rajah, sesebuah kempen hanya menerima sumbangan terhad daripada individu dan PAC (biru), manakala wang lain memintasnya, dibelanjakan secara bebas (merah). Halaman seterusnya menerangkan peraturannya.</p>
      <p>Pengkritik berkata kos itu menguntungkan penyandang dan golongan kaya serta menjadikan calon sentiasa fokus pada penderma; pembela berkata perbelanjaan memaklumkan pengundi dan dilindungi sebagai kebebasan bersuara.</p>`,
    cam: { target: [ST.money - 0.6, 0.6, 0], az: 6, el: 6, dist: 36 }, lit: 'campaign', look: {}, scene: 'money',
    fig: "Sebuah kempen dan wangnya",
  },
  {
    kicker: '5.11', title: "Pembiayaan kempen", sub: "Citizens United, PAC dan super PAC",
    body: `      <p class="lede">Undang-undang pembiayaan kempen menghadkan apa yang boleh <b>disumbangkan</b> kepada calon; Mahkamah telah melindungi apa yang boleh <b>dibelanjakan secara bebas</b> sebagai kebebasan bersuara.</p>
      <ul>
        <li><b>FECA</b> (1971, dipinda 1974) menetapkan had sumbangan, pendedahan dan Federal Election Commission. <i>Buckley v. Valeo</i> (1976) mengekalkan had sumbangan tetapi membatalkan had perbelanjaan: membelanjakan wang untuk ucapan politik dilindungi oleh Pindaan Pertama.</li>
        <li><b>Bipartisan Campaign Reform Act</b> 2002 (<b>McCain–Feingold</b>) mengharamkan <b>soft money</b> (derma tanpa had) kepada parti peringkat kebangsaan, menghadkan “electioneering communications” oleh syarikat dan kesatuan sekerja dalam tempoh 30 hari sebelum pemilihan utama atau 60 hari sebelum pilihan raya umum, dan menghendaki calon menyatakan bahawa mereka meluluskan iklan mereka.</li>
        <li><b><i>Citizens United v. FEC</i></b> (2010, 5–4): kerajaan tidak boleh mengharamkan perbelanjaan politik bebas oleh syarikat dan kesatuan sekerja. Mahkamah membatalkan larangan BCRA ke atas komunikasi pilihan raya mereka tetapi mengekalkan peraturan penafian dan pendedahannya.</li>
        <li><b><i>SpeechNow.org v. FEC</i></b> (D.C. Circuit, 2010): jika perbelanjaan bebas tidak boleh merosakkan, sumbangan kepada kumpulan yang hanya berbelanja secara bebas tidak boleh dihadkan. Inilah <b>super PAC</b>: wang masuk tanpa had, perbelanjaan tanpa had, tiada penyelarasan dengan calon.</li>
      </ul>
      <p>Bagi 2025–26, seseorang boleh memberi calon ${$(M.LIM.toCand)} setiap pemilihan dan PAC ${$(M.LIM.toPAC)} setahun; sebuah PAC boleh memberi calon ${$(M.LIM.pacToCand)} setiap pemilihan. Syarikat dan kesatuan sekerja masih tidak boleh memberi terus kepada calon. Pada 2026, <i>NRSC v. FEC</i> membatalkan had ke atas perbelanjaan parti yang diselaraskan dengan calon mereka.</p>
      <p>Perdebatannya: kebebasan bersuara berbanding pencegahan rasuah dan tanggapan rasuah, serta kesaksamaan politik antara penderma dengan bukan penderma.</p>`,
    cam: { target: [ST.money - 0.6, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'superpac', look: {}, scene: 'money',
    fig: "Wang terhad dan wang tanpa had",
  },
  {
    kicker: '5.12', title: "Media", sub: "penapis maklumat, pencatat markah, pemerhati",
    body: `      <p class="lede">Media berita menghubungkan rakyat dengan kerajaan dengan memilih apa yang dilaporkan dan bagaimana. Pilihan itu ialah kuasa.</p>
      <ul>
        <li>Sebagai <b>penjaga pintu</b>, editor dan penerbit menentukan antara peristiwa yang tidak terkira banyaknya, yang mana menjadi berita, lalu menetapkan agenda orang ramai: <b>penetapan agenda</b>. Dalam rajah, hanya beberapa peristiwa (merah) yang melepasi pintu.</li>
        <li>Sebagai <b>pencatat skor</b>, mereka menjejaki siapa yang mendahului. <b>Kewartawanan lumba kuda</b> melaporkan kempen sebagai pertandingan tinjauan pendapat, strategi dan kesilapan, bukannya dasar.</li>
        <li>Sebagai <b>pengawas</b>, mereka menyiasat pegawai dan mendedahkan salah laku.</li>
      </ul>
      <p>Liputan juga <b>membingkaikan</b> sesuatu isu, dengan memilih sudut yang membentuk cara orang menilainya, dan tinjauan pendapat itu sendiri menjadi berita. Membaca tinjauan pendapat dengan baik bermakna menyemak sampelnya, perkataannya, margin ralatnya, dan sama ada ia sampel rawak pengundi yang berkemungkinan mengundi.</p>
      <p>Kebebasan akhbar melindungi peranan ini: Mahkamah enggan menghalang penerbitan Pentagon Papers dalam <i>New York Times Co. v. United States</i> (1971).</p>`,
    cam: { target: [ST.media - 5.0, 0.2, 0], az: -6, el: 8, dist: 27 }, lit: 'gate', look: {}, scene: 'media',
    fig: "Penapis maklumat",
  },
  {
    kicker: '5.13', title: "Media yang berubah", sub: "banyak saluran, khalayak pilihan",
    body: `      <p class="lede">Dengan kabel, internet dan media sosial, orang memilih berita mereka, dan ramai memilih sumber yang sependapat dengan mereka.</p>
      <ul>
        <li><b>Pengaturcaraan berorientasikan ideologi</b>: saluran kabel, laman web dan podcast yang menyasarkan khalayak liberal atau konservatif.</li>
        <li><b>Media sosial</b> membolehkan sesiapa sahaja menerbitkan, dan algoritma menunjukkan kepada pengguna lebih banyak perkara yang sudah mereka layari.</li>
        <li><b>Kebuk gema</b>: dalam rajah, setiap kelompok pengguna kebanyakannya mendengar daripada sumber satu pihak. Pendedahan terpilih boleh memperdalam <b>polarisasi</b>.</li>
        <li><b>Kredibiliti</b>: lebih banyak sumber bermakna lebih banyak pilihan tetapi juga lebih banyak maklumat salah, dan kepercayaan terhadap media massa telah menurun.</li>
        <li><b>Berat sebelah dan pemilikan</b>: khalayak yang pelbagai ideologi telah mencetuskan perdebatan tentang berat sebelah media, laman berita partisan dan siapa yang memiliki saluran tersebut.</li>
        <li>Calon dan pegawai bercakap terus kepada pengundi, memintas penjaga pintu tradisional.</li>
      </ul>
      <p>Peperiksaan meminta anda menerangkan bagaimana perubahan ini menjejaskan pautan: lebih banyak cara untuk mengambil bahagian dan didengari, tetapi orang ramai yang berkongsi lebih sedikit fakta dan mempercayai lebih sedikit institusi.</p>`,
    cam: { target: [ST.media + 5.0, 0.0, 0], az: 6, el: 10, dist: 27 }, lit: 'users', look: {}, scene: 'media',
    fig: "Banyak sumber, dua dewan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tally = s => M.ecTally(M.clk(s, 'ec'));
const era = s => M.ERAS[M.realAt(M.clk(s, 'realign')).e];
export const PLATES = {
  stackR: { text: `Elektor yang dimenangi Donald Trump pada 2024, satu papak bagi setiap negeri (dan daerah ke-2 Maine), yang terbesar dahulu. Tindanan ini melepasi ${M.EV_WIN}, majoriti bagi ${M.EV_TOTAL}.`, facts: s => [['now', `${tally(s).R}`], ['final', `${M.EV_R}`], ['needed', `${M.EV_WIN}`]] },
  stackD: { text: "Elektor yang dimenangi Kamala Harris pada 2024, satu papak bagi setiap negeri (DC, dan daerah ke-2 Nebraska).", facts: s => [['now', `${tally(s).D}`], ['final', `${M.EV_D}`]] },
  rule: { text: `Majoriti bagi ${M.EV_TOTAL} elektor: ${M.EV_WIN}. Jika tiada majoriti, Dewan Perwakilan memilih presiden, satu undi bagi setiap delegasi negeri.`, facts: () => [["Kerusi Dewan Perwakilan", `${M.HOUSE}`], ['senators', `${M.SENATE}`], ['DC', `${M.DC_EV}`], ['total', `${M.EV_TOTAL}`]] },
  stairs: { text: "Setiap langkah ialah pindaan atau undang-undang yang menghapuskan halangan untuk mengundi. Ketinggian menunjukkan urutan, bukan bilangan pengundi.", facts: () => M.STEPS.map(p => [`${p.k}`, `${p.yr}: ${p.who}`]) },
  newvoters: { text: "Pengundi yang ditambah pada setiap langkah; merah ialah yang terbaharu. Sekadar ilustrasi, tidak mengikut skala.", facts: s => { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1); return [['step', `${M.STEPS[k].k}, ${M.STEPS[k].yr}`], ['', M.STEPS[k].who]]; } },
  voter: { text: "Seorang pengundi. Pengenalan parti, ideologi, isu, calon dan demografi semuanya mempengaruhi pilihan.", facts: () => [] },
  ballotbox: { text: "Setiap undi dikira sama, apa pun alasan yang menghasilkannya.", facts: () => [] },
  reasons: { text: "Empat model tingkah laku mengundi: pilihan rasional (kepentingan diri), retrospektif (menilai rekod), prospektif (menilai janji), tiket lurus (satu parti untuk setiap jawatan).", facts: s => { const a = M.modAt(M.clk(s, 'models')); return [['now', M.MODELS[a.k].k], ["soalan", M.MODELS[a.k].how]]; } },
  ballot: { text: "Satu undi, didorong oleh satu sebab pada satu masa.", facts: s => [['model', M.MODELS[M.modAt(M.clk(s, 'models')).k].k]] },
  turnbars: { text: "Kehadiran mengundi penduduk layak mengundi dalam setiap pilihan raya umum persekutuan, 1980–2024 (University of Florida Election Lab). Kelabu: tahun presiden; merah: pilihan raya pertengahan penggal.", facts: s => { const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)]; return [['year', `${e.y}`], ['turnout', pc(e.v)], ['type', e.pres ? 'presidential' : 'midterm']]; } },
  averages: { text: "Purata bagi setiap jenis pilihan raya, 1980–2024. Pilihan raya pertengahan penggal kira-kira tujuh belas mata lebih rendah.", facts: () => [['presidential', pc(M.VEP_PRES)], ['midterm', pc(M.VEP_MID)]] },
  agebars: { text: "Warganegara yang melaporkan mengundi pada November 2024, mengikut umur (Census Bureau, Current Population Survey). Kehadiran mengundi meningkat dengan umur.", facts: () => M.AGE.map(([g, v]) => [g, pc(v)]) },
  people: { text: "Orang ramai: pengundi, ahli parti, ahli kumpulan, khalayak.", facts: () => [] },
  gov: { text: "Pembuat dasar: Kongres, presiden, birokrasi dan mahkamah.", facts: () => [] },
  elections: { text: "Pilihan raya memilih siapa yang memerintah, dan membolehkan pengundi memberi ganjaran atau menghukum mereka.", facts: () => [] },
  parties: { text: "Parti merekrut dan mencalonkan calon, menulis platform, menggerakkan pengundi, dan menyusun kerajaan.", facts: () => [] },
  igroups: { text: "Kumpulan kepentingan memperjuangkan kepentingan tertentu melalui pelobian, berkempen, menggerakkan dan mendakwa di mahkamah.", facts: () => [] },
  media: { text: "Media membawa maklumat dua hala: apa yang dilakukan kerajaan ke bawah kepada orang ramai, apa yang dikehendaki orang ramai ke atas kepada kerajaan.", facts: () => [] },
  platforms: { text: "Dua parti utama bagi setiap era, dengan calon bebas di tengah. Platform kiri membawa garis Jeffersonian yang menjadi Demokrat.", facts: s => { const e = era(s); return [["sistem parti", e.sys], ['from', `${e.yr}`], ['parties', `${e.a} · ${e.b}`]]; } },
  switchers: { text: "Pengundi, sekadar ilustrasi. Pada setiap pilihan raya genting, sebahagian beralih ke parti lain (merah); pada era terakhir sebahagian meninggalkan kedua-duanya (biru), iaitu dealignment.", facts: s => { const a = M.realAt(M.clk(s, 'realign')), sd = M.SIDES[a.e]; return [["parti kiri", `${sd.filter(v => v === 0).length}`], ["parti kanan", `${sd.filter(v => v === 1).length}`], ['independent', `${sd.filter(v => v === 2).length}`]]; } },
  timeline: { text: "Pilihan raya genting, lazimnya bertarikh 1800, 1828, 1860, 1896 dan 1932; sama ada 1968 memulakan sistem keenam masih dipertikaikan.", facts: () => M.ERAS.map(e => [`${e.yr}`, e.sys]) },
  now: { text: "Pilihan raya yang sedang dilalui oleh rajah.", facts: s => [['year', `${era(s).yr}`]] },
  districts: { text: "Lima daerah ahli tunggal di sebuah negeri hipotetikal, masing-masing dimenangi dengan pluraliti.", facts: () => S.votes.map((d, i) => [`district ${i + 1}`, d.map((v, j) => `${S.parties[j]} ${v}`).join(' · ')]) },
  smdseats: { text: "Pemenang mengambil semua, daerah demi daerah: C memenangi kira-kira satu perlima undi dan tiada kerusi.", facts: () => [['votes', S.parties.map((p, j) => `${p} ${SH[j]}`).join(' · ')], ['seats', seats(M.SMD_SEATS)]] },
  prseats: { text: "Undi yang sama dibahagikan mengikut nisbah jumlah setiap parti (baki terbesar).", facts: () => [['seats', seats(M.PR_SEATS)]] },
  triangle: { text: "Segi tiga besi: hubungan yang stabil dan saling menguntungkan antara jawatankuasa, agensi dan kumpulan kepentingan dalam satu bidang dasar.", facts: () => M.TRI_EDGES.map(([f, t, w]) => [`${M.TRI[f]} → ${M.TRI[t]}`, w]) },
  committee: { text: "Jawatankuasa kongres: menulis undang-undang dalam bidangnya, membiayai agensi, dan mengawasinya.", facts: () => [] },
  agency: { text: "Agensi birokrasi: melaksanakan undang-undang, menulis peraturan.", facts: () => [] },
  group: { text: "Kumpulan kepentingan: memberi jawatankuasa sokongan pilihan raya dan maklumat; mencari peraturan yang menguntungkan daripada agensi.", facts: () => [] },
  network: { text: "Rangkaian isu: jaringan terbuka pakar dan penyokong sekitar satu dasar, termasuk kumpulan yang memfailkan amicus brief di mahkamah.", facts: () => M.NET.map(n => ['', n]) },
  incbars: { text: "Ahli Dewan Perwakilan yang mencari pemilihan semula dan menang, 1980–2022 (Brookings, Vital Statistics on Congress, Table 2-7).", facts: s => { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return [['year', `${e.y}`], ['re-elected', pc(e.v)], ['average', pc(M.INC_AVG)], ['lowest', `${pc(M.INC_MIN.v)} (${M.INC_MIN.y})`]]; } },
  donors: { text: "Individu boleh memberi kepada calon, PAC dan super PAC. Syarikat dan kesatuan sekerja tidak boleh memberi kepada calon, tetapi boleh memberi kepada super PAC dan berbelanja secara bebas.", facts: () => [["kepada calon", `${$(M.LIM.toCand)} setiap pemilihan`], ["kepada PAC", `${$(M.LIM.toPAC)} setahun`], ["kepada super PAC", "tanpa had"]] },
  pac: { text: "Jawatankuasa tindakan politik: mengumpul sumbangan terhad dan memberi jumlah terhad kepada calon.", facts: () => [["masuk, bagi setiap orang", `${$(M.LIM.toPAC)} setahun`], ["keluar, bagi setiap calon", `${$(M.LIM.pacToCand)} setiap pemilihan`]] },
  superpac: { text: "Jawatankuasa perbelanjaan bebas sahaja (SpeechNow.org v. FEC, 2010, selepas Citizens United): sumbangan tanpa had, termasuk daripada syarikat dan kesatuan sekerja; ia mesti mendedahkan penderma dan tidak boleh menyelaras dengan calon.", facts: () => [['in', 'unlimited'], ['out', "tanpa had, bebas"], ["kepada calon", 'none']] },
  campaign: { text: "Jawatankuasa calon sendiri: ia hanya menerima sumbangan terhad, dan mengawal cara membelanjakannya.", facts: () => [["daripada individu", `${$(M.LIM.toCand)} setiap pemilihan`], ["daripada PAC", `${$(M.LIM.pacToCand)} setiap pemilihan`]] },
  ads: { text: "Perbelanjaan bebas: iklan menyokong atau menentang calon, dibayar oleh super PAC.", facts: () => [] },
  wall: { text: "Peraturan penyelarasan: perbelanjaan “bebas” hanya jika tidak diselaraskan dengan calon. Perbelanjaan yang diselaraskan dikira sebagai sumbangan dan dihadkan.", facts: () => [] },
  coins: { text: "Wang bergerak. Biru: sumbangan terhad (hard money). Merah: wang tanpa had untuk perbelanjaan bebas.", facts: () => [] },
  gate: { text: "Penjaga pintu: editor dan penerbit yang memilih peristiwa yang menjadi berita.", facts: () => [["peristiwa masuk", `${M.MEDIA.events}`], ["berita keluar", `${M.MEDIA.through}`]] },
  agenda: { text: "Agenda berita: apa yang diliputi menjadi apa yang difikirkan orang ramai (penetapan agenda).", facts: () => [] },
  events: { text: "Peristiwa: jauh lebih banyak daripada yang mampu diliputi oleh mana-mana saluran.", facts: () => [] },
  sources: { text: "Banyak sumber, masing-masing dengan khalayaknya sendiri: kabel, laman web, podcast, pempengaruh.", facts: () => [] },
  users: { text: "Pengguna berkelompok mengikut sumber yang mereka ikuti: kebuk gema.", facts: () => [] },
};
