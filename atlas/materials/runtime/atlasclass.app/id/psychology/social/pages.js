// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; made-up examples are labelled as such.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const pc1 = x => `${(100 * x).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = x => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(2)}`;
const A = M.ASCH, L = M.MIL, F = M.FC;
const fc = k => F.rows.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Psikologi sosial dan kepribadian", sub: "situasi, sikap, kepribadian, motivasi, dan emosi",
    body: `
      <p class="lede">Psikologi sosial mempelajari bagaimana kita menjelaskan, menilai, dan memengaruhi satu sama lain, dan bagaimana situasi yang kita alami membentuk apa yang kita lakukan. Psikologi kepribadian mengajukan pertanyaan sebaliknya: apa yang tetap sama pada seseorang dari satu situasi ke situasi berikutnya?</p>
      <p>Gambar menunjukkan benturan paling terkenal dari keduanya. Tujuh orang menilai garis mana dari tiga garis yang cocok dengan garis keempat. Enam di antaranya aktor, yang diminta memberikan jawaban salah yang sama; satu-satunya partisipan sungguhan menjawab pada urutan keenam. Sendirian, orang hampir selalu menjawab dengan benar. Bersama kelompok, sekitar sepertiga jawaban mengikuti kelompok.</p>
      <p>Bab ini mencakup, berurutan: bagaimana kita menjelaskan perilaku (atribusi) dan mempersepsikan orang; bagaimana sikap terbentuk dan berubah; konformitas, kepatuhan, dan perilaku dalam kelompok; teori kepribadian psikodinamik, humanistik, kognitif-sosial, dan sifat; motivasi; dan emosi.</p>
      <p>Ujian AP memberi unit ini bobot 15–25%. Sebagian besar soal menggambarkan sebuah skenario dan menanyakan konsep apa yang ditunjukkannya, atau menggambarkan sebuah studi dan menanyakan desain serta hasilnya.</p>`,
    cam: { target: [ST.asch - 0.4, 2.6, 0], az: -18, el: 12, dist: 51 }, lit: 'subject', look: {}, scene: 'asch',
    fig: "Satu melawan kelompok",
  },
  {
    kicker: '4.1', title: "Atribusi: pribadi atau situasi?", sub: "penyebab disposisional dan situasional, serta bias dalam memilihnya",
    body: `
      <p class="lede"><b>Teori atribusi</b> (Fritz Heider) menjelaskan bagaimana kita menerangkan perilaku: lewat pribadi, atau lewat situasi.</p>
      <ul>
        <li>Atribusi <b>disposisional</b> (internal) menempatkan penyebab pada diri orangnya: sifat, kemampuan, usaha, sikap.</li>
        <li>Atribusi <b>situasional</b> (eksternal) menempatkannya pada keadaan: keberuntungan, orang lain, tugas, lingkungan.</li>
      </ul>
      <p>Kita tidak menimbang keduanya dengan adil. Dalam gambar, tersandungnya orang yang sama dijelaskan dua kali. Saat mengamati orang lain, pengamat membebani sisi pribadi pada timbangan; saat menjelaskan tersandungnya sendiri, pelaku membebani sisi situasi.</p>
      <ul>
        <li><b>Kesalahan atribusi mendasar</b>: saat menjelaskan perilaku orang lain, kita melebih-lebihkan disposisi dan meremehkan situasi. Dalam studi klasik (Jones dan Harris, 1967), pembaca menilai bahwa penulis esai pro-Castro memang mendukung Castro, bahkan ketika diberi tahu bahwa posisi para penulis itu ditentukan untuk mereka.</li>
        <li><b>Bias aktor–pengamat</b>: kita menjelaskan tindakan sendiri lewat situasi (karena kita melihatnya) dan tindakan orang lain lewat disposisi mereka (kita melihat mereka, bukan situasi mereka).</li>
        <li><b>Bias melayani diri</b>: kita mengambil pujian atas keberhasilan (‘aku belajar keras’) dan menyalahkan situasi atas kegagalan (‘soalnya tidak adil’), serta cenderung menganggap diri lebih baik daripada rata-rata.</li>
      </ul>
      <p>Kesalahan atribusi mendasar cenderung lebih kuat dalam budaya individualis yang menekankan pribadi; orang dalam budaya kolektivis lebih memperhatikan situasi dan peran.</p>`,
    cam: { target: [ST.attrib, 2.8, 0], az: -8, el: 10, dist: 40 }, lit: 'person', look: {}, scene: 'attrib',
    fig: "Menimbang pribadi dan situasi",
  },
  {
    kicker: '4.1', title: "Gaya penjelasan dan locus of control", sub: "cara orang biasa menjelaskan apa yang terjadi pada mereka",
    body: `
      <p class="lede">Orang menunjukkan pola yang dapat diprediksi dalam menjelaskan peristiwa baik dan buruk dalam hidupnya sendiri dan hidup orang lain: <b>gaya penjelasan</b> mereka, optimis atau pesimis. Perbedaan itu memprediksi cara mereka mengatasi masalah.</p>
      <p><b>Gaya penjelasan</b> (Martin Seligman) mengelompokkan penjelasan atas peristiwa buruk dalam tiga dimensi, seperti pada gambar:</p>
      ${tbl(['dimension', 'pessimistic', 'optimistic'], M.STYLE.map(d => [d.key, d.bad, d.good]))}
      <p>Siswa yang gagal dalam ujian dan berkata ‘Aku bodoh, aku tidak akan pernah bisa, dan aku buruk di sekolah pada umumnya’ memiliki <b>gaya penjelasan pesimis</b>: internal, stabil, global. Siswa yang berkata ‘Aku kurang belajar untuk ujian ini, pada unit ini’ memiliki gaya yang <b>optimis</b>. Gaya pesimis dikaitkan dengan menyerah (ketidakberdayaan yang dipelajari) dan depresi; gaya optimis dengan ketekunan dan kesehatan yang lebih baik.</p>
      <p><b>Lokus kendali</b> (Julian Rotter) adalah keyakinan tentang siapa yang mengendalikan hasil:</p>
      <ul>
        <li><b>lokus internal</b>: hasil bergantung pada usaha dan pilihanku sendiri;</li>
        <li><b>lokus eksternal</b>: hasil bergantung pada keberuntungan, takdir, atau orang berkuasa.</li>
      </ul>
      <p>Orang dengan lokus internal cenderung berprestasi lebih tinggi, mengatasi stres lebih baik, dan merawat kesehatan lebih baik. Perhatikan bedanya: lokus kendali adalah keyakinan umum tentang kendali; gaya penjelasan adalah cara seseorang menjelaskan peristiwa tertentu, terutama yang buruk.</p>`,
    cam: { target: [ST.locus + 0.6, 2.9, 0], az: 0, el: 6, dist: 43 }, lit: 'explain', look: {}, scene: 'locus',
    fig: "Tiga cara menjelaskan kegagalan",
  },
  {
    kicker: '4.1', title: "Persepsi terhadap orang", sub: "keterpaparan semata, ramalan yang terpenuhi dengan sendirinya, perbandingan sosial",
    body: `
      <p class="lede">Cara kita memersepsikan orang, termasuk diri sendiri, bergantung pada keakraban, pada harapan, dan pada siapa yang kita jadikan pembanding.</p>
      <ul>
        <li><b>Efek keterpaparan semata</b> (Robert Zajonc): paparan berulang pada suatu stimulus meningkatkan rasa suka terhadapnya. Wajah, kata, dan lagu yang tidak dikenal dinilai lebih menyenangkan setelah dilihat atau didengar beberapa kali.</li>
        <li><b>Ramalan yang terpenuhi dengan sendirinya</b>: harapan mendorong perilaku yang membuatnya menjadi kenyataan. Rosenthal dan Jacobson (1968) memberi tahu guru bahwa beberapa siswa, yang sebenarnya dipilih secara acak, akan segera berkembang pesat secara intelektual; siswa-siswa itu, terutama di kelas awal, mengalami peningkatan lebih besar pada tes IQ di akhir tahun. Harapan guru mengubah cara mereka memperlakukan siswa.</li>
        <li><b>Perbandingan sosial</b> (Leon Festinger): kita menilai kemampuan dan pendapat kita dengan membandingkannya dengan orang lain. <b>Perbandingan sosial ke atas</b> (dengan yang lebih baik keadaannya) bisa memotivasi atau mengecilkan hati; <b>perbandingan sosial ke bawah</b> (dengan yang lebih buruk keadaannya) melindungi harga diri.</li>
        <li><b>Deprivasi relatif</b>: perasaan lebih buruk keadaannya daripada orang yang kita jadikan pembanding, apa pun keadaan kita sebenarnya.</li>
      </ul>
      <p>Dalam gambar (angka rekaan), gajimu tetap $${M.COMP.you}k setahun sepanjang waktu. Dibandingkan dengan kelompok yang rata-ratanya $${M.mean(M.COMP.down)}k kamu merasa berkecukupan; dibandingkan dengan kelompok yang rata-ratanya $${Math.round(M.mean(M.COMP.up))}k gaji yang sama terasa seperti kerugian.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -16, el: 14, dist: 43 }, lit: 'others', look: {}, scene: 'compare',
    fig: "Gaji yang sama, dua pembanding",
  },
  {
    kicker: '4.2', title: "Stereotip, prasangka, dan diskriminasi", sub: "berpikir, merasa, dan bertindak terhadap kelompok",
    body: `
      <p class="lede">Sikap terhadap kelompok memiliki tiga bagian: apa yang kita yakini, apa yang kita rasakan, dan apa yang kita lakukan.</p>
      <ul>
        <li><b>Stereotip</b> adalah keyakinan yang digeneralisasi tentang sekelompok orang (kognitif). Stereotip dapat mengurangi beban kognitif saat membuat penilaian; stereotip dapat menjadi sebab atau akibat dari persepsi dan pengalaman yang bias, dan sering menjadi dasar prasangka dan diskriminasi.</li>
        <li><b>Prasangka</b> adalah sikap yang tidak beralasan, biasanya negatif, terhadap suatu kelompok dan anggotanya (afektif).</li>
        <li><b>Diskriminasi</b> adalah perilaku negatif yang tidak beralasan terhadap suatu kelompok atau anggotanya (perilaku).</li>
      </ul>
      <p>Sikap dapat bersifat <b>eksplisit</b> (sadar, dapat dilaporkan) atau <b>implisit</b>: dipegang tanpa disadari, atau tanpa diakui. Bias di bawah ini dipelajari sebagai evaluasi negatif implisit terhadap orang lain. Sikap implisit diukur secara tidak langsung, misalnya dari seberapa cepat orang memasangkan kelompok dengan kata baik atau buruk (Implicit Association Test).</p>
      <p>Beberapa bias mempertahankan prasangka:</p>
      <ul>
        <li><b>Bias dalam-kelompok</b>: menguntungkan kelompok sendiri (‘kita’) dibandingkan yang lain (‘mereka’), bahkan ketika kelompok dibentuk secara sembarang.</li>
        <li><b>Bias homogenitas luar-kelompok</b>: melihat anggota kelompok lain lebih mirip satu sama lain daripada anggota kelompok kita sendiri. Pada gambar, kelompok luar sama beragamnya dengan kelompok dalam, tetapi dilihat seolah semuanya sama.</li>
        <li><b>Etnosentrisme</b>: menilai budaya lain dengan standar budaya sendiri, dan menganggap budaya sendiri lebih unggul.</li>
        <li><b>Fenomena dunia yang adil</b> (just-world phenomenon): keyakinan bahwa dunia ini adil, sehingga orang mendapatkan apa yang pantas mereka terima; keyakinan ini mengarah pada menyalahkan korban atas kemalangannya.</li>
      </ul>
      <p>Stereotip juga bertahan melalui <b>bias konfirmasi</b> (memperhatikan hal yang cocok) dan <b>ketekunan keyakinan</b> (mempertahankan keyakinan setelah dasarnya terbantahkan).</p>`,
    cam: { target: [ST.groups, 1.2, 0], az: -6, el: 28, dist: 40 }, lit: 'outgroup', look: {}, scene: 'groups',
    fig: "“Mereka semua sama”",
  },
  {
    kicker: '4.2', title: "Disonansi kognitif", sub: "ketika tindakan dan sikap bertentangan, sikap sering bergeser",
    body: `
      <p class="lede">Sikap memandu perilaku, tetapi perilaku juga membentuk sikap. <b>Teori disonansi kognitif</b> (Leon Festinger) mengatakan kita merasakan ketegangan ketika dua pikiran kita, atau pikiran dan tindakan, tidak konsisten, dan kita bertindak untuk menguranginya, sering kali dengan mengubah sikap.</p>
      <p><b>Festinger dan Carlsmith (1959).</b> Mahasiswa pria Stanford menghabiskan satu jam mengerjakan tugas membosankan: memasang gulungan benang ke baki, memutar pasak seperempat putaran setiap kali. Lalu sebagian besar dibayar $1 atau $20 untuk mengatakan kepada partisipan berikutnya (seorang konfederasi) bahwa tugas itu menyenangkan. Kelompok kontrol mengerjakan tugas itu tetapi tidak mengatakan apa pun kepada siapa pun. Sesudahnya, semua orang menilai seberapa menyenangkan tugas itu, dari −5 sampai +5:</p>
      ${tbl(['condition', 'rating'], F.rows.map(r => [r.paid ? `dibayar ${r.name} untuk berbohong` : "kontrol (tanpa berbohong)", sg(r.rating)]))}
      <p>Kelompok $20 memiliki <b>pembenaran eksternal</b> yang cukup untuk kebohongan itu: ‘Aku melakukannya demi uang.’ Peringkat mereka (${sg(fc('twenty').rating)}) tetap dekat dengan peringkat kelompok kontrol (${sg(fc('control').rating)}). Kelompok $1 tidak punya cukup alasan: agar ucapan dan keyakinan mereka selaras, mereka jadi percaya bahwa tugas itu cukup menyenangkan (${sg(fc('one').rating)}). <b>Imbalan yang lebih kecil menghasilkan perubahan sikap yang lebih besar.</b></p>
      <p>Disonansi dikurangi dengan mengubah sikap, mengubah perilaku, atau menambahkan pembenaran (‘semua orang melakukannya’). Ini menjelaskan mengapa orang menghargai sesuatu yang diperoleh dengan penderitaan, dan mengapa setelah pilihan yang sulit mereka menilai pilihan yang diambil lebih tinggi.</p>`,
    cam: { target: [ST.dissonance, 3.9, 0], az: -8, el: 6, dist: 34 }, lit: 'one', look: {}, scene: 'dissonance',
    fig: "Imbalan kecil, perubahan besar",
  },
  {
    kicker: '4.3', title: "Persuasi", sub: "model kemungkinan elaborasi, dan cara mendapat jawaban ya",
    body: `
      <p class="lede"><b>Persuasi</b> adalah penggunaan teknik untuk meyakinkan diri sendiri atau orang lain akan gagasan, tindakan, atau keyakinan tertentu. Persuasi bergantung pada jalur yang ditempuh pesan dan cara penyajiannya.</p>
      <p><b>Model kemungkinan elaborasi</b> (Richard Petty dan John Cacioppo) menyatakan bahwa pesan membujuk melalui salah satu dari dua jalur, bergantung pada seberapa banyak audiens memikirkannya.</p>
      <ul>
        <li><b>Jalur sentral</b>: ketika orang termotivasi dan mampu memikirkan pesan, mereka menimbang argumennya. Argumen yang kuat menghasilkan perubahan sikap yang bertahan lama, tahan terhadap bantahan, dan memprediksi perilaku.</li>
        <li><b>Jalur periferal</b>: ketika mereka teralihkan, tidak tertarik, atau tidak mampu, mereka menanggapi petunjuk: pembicara yang menarik atau terkenal, nada yang yakin, banyaknya argumen. Perubahannya lebih cepat tetapi lebih sementara.</li>
      </ul>
      <p>Pada gambar, pesan merah berhenti di setiap gerbang (apakah audiens termotivasi? mampu? apakah argumennya kuat?) dan membangun perubahan yang bertahan; pesan biru melewati petunjuk-petunjuk itu dan perubahannya memudar.</p>
      <p><b>Efek halo</b> adalah contoh jalur periferal: satu sifat baik, seperti daya tarik, mewarnai penilaian kita terhadap orang lain, seperti kejujuran atau kompetensi.</p>
      <p>Dua teknik untuk memperoleh kepatuhan:</p>
      <ul>
        <li><b>Foot-in-the-door</b>: dapatkan persetujuan atas permintaan kecil dahulu; permintaan yang lebih besar kemudian lebih mungkin diterima.</li>
        <li><b>Door-in-the-face</b>: ajukan permintaan besar yang akan ditolak, lalu permintaan yang lebih kecil, yang kini tampak seperti konsesi yang harus dibalas.</li>
      </ul>`,
    cam: { target: [ST.elm, 1.0, 0], az: -10, el: 32, dist: 46 }, lit: 'arg', look: {}, scene: 'elm',
    fig: "Dua rute persuasi",
  },
  {
    kicker: '4.3', title: "Konformitas", sub: "garis Asch, dan mengapa orang ikut-ikutan",
    body: `
      <p class="lede"><b>Konformitas</b> adalah menyesuaikan perilaku atau pemikiran kita dengan standar kelompok.</p>
      <p><b>Solomon Asch</b> (1950-an) mendudukkan seorang partisipan di meja bersama orang lain yang ia kira juga partisipan; semuanya kecuali dia adalah konfederat. Pada setiap percobaan semua orang menyebutkan dengan lantang yang mana dari tiga garis yang sama dengan garis standar. Pada ${A.critical} dari ${A.trials} percobaan, para konfederat semuanya memberikan jawaban salah yang sama.</p>
      <ul>
        <li>Sendirian, orang membuat kesalahan pada kurang dari ${pc(A.alone)} penilaian ini.</li>
        <li>Bersama kelompok, ${pc1(A.conform)} jawaban pada percobaan kritis mengikuti mayoritas yang salah.</li>
        <li>Sekitar ${pc(A.once)} partisipan menyesuaikan diri setidaknya satu kali; sekitar ${pc(A.never)} tidak pernah.</li>
      </ul>
      <p>Konformitas meningkat seiring ukuran mayoritas bulat hingga sekitar tiga atau empat orang, lalu mendatar; satu orang lain yang memberikan jawaban benar memangkasnya tajam. Konformitas lebih tinggi ketika jawaban diberikan dengan lantang daripada secara tertulis.</p>
      <p><b>Teori pengaruh sosial</b> mengemukakan bahwa tekanan sosial untuk berperilaku atau berpikir dengan cara tertentu ada dua jenis:</p>
      <ul>
        <li><b>Pengaruh sosial normatif</b>: ikut-ikutan agar disukai dan diterima, atau agar tidak ditolak. Partisipan Asch kebanyakan tahu jawaban yang benar.</li>
        <li><b>Pengaruh sosial informasional</b>: menerima pendapat orang lain sebagai bukti tentang kenyataan. Pengaruh ini paling kuat ketika situasinya ambigu, seperti dalam penelitian Muzafer Sherif, ketika kelompok-kelompok bersepakat pada satu perkiraan bersama tentang seberapa jauh titik cahaya yang diam di ruangan gelap tampak bergerak.</li>
      </ul>
      <p><b>Norma sosial</b>, aturan bersama tentang perilaku yang diharapkan, membimbing keduanya. Konformitas dalam studi bergaya Asch cenderung lebih tinggi di budaya kolektivis daripada di budaya individualis.</p>`,
    cam: { target: [ST.asch, 2.8, 0], az: 10, el: 10, dist: 42 }, lit: 'group', look: {}, scene: 'asch',
    fig: "Garis mana yang sama?",
  },
  {
    kicker: '4.3', title: "Ketaatan", sub: "mesin kejut Milgram",
    body: `
      <p class="lede"><b>Ketaatan</b> adalah mengikuti perintah dari otoritas. Stanley Milgram bertanya sejauh mana orang biasa akan bertindak.</p>
      <p><b>Milgram (1963).</b> ${L.n} pria berusia 20 sampai 50 tahun dari daerah New Haven menjawab iklan untuk studi tentang memori di Yale. Undian yang direkayasa menjadikan masing-masing ‘guru’; ‘murid’ adalah seorang konfederasi yang diikat di kursi di ruang sebelah. Untuk setiap jawaban salah, guru harus memberi kejutan yang makin kuat dari generator dengan ${M.MIL_SW} saklar, dari ${L.step} sampai ${L.max} volt dengan selang ${L.step} volt, berlabel dari ‘${L.bands[0]}’ sampai ‘${L.bands[L.bands.length - 2]}’ dan ‘${L.bands[L.bands.length - 1]}’. Tidak ada kejutan sungguhan yang diberikan. Ketika guru ragu, pelaksana eksperimen menggunakan serangkaian dorongan baku agar ia melanjutkan.</p>
      ${tbl(['volts', "berhenti di sini", "masih patuh"], L.stops.map(([v, k]) => [v, k, M.milLeft(v)]).concat([[`${L.max}`, '—', M.MIL_FULL]]))}
      <p>Seluruh ${L.n} orang sampai setidaknya ${L.stops[0][0]} volt, ketika murid menggedor dinding. ${M.MIL_DEFY} berhenti antara ${L.stops[0][0]} dan ${L.stops[L.stops.length - 1][0]} volt; ${M.MIL_FULL} dari ${L.n} (${pc(M.MIL_FULL / L.n)}) patuh sampai saklar terakhir, ${L.max} volt. Banyak yang berkeringat, gemetar, dan memprotes, tetapi tetap melanjutkan.</p>
      <p>Pada variasi selanjutnya, ketaatan menurun ketika murid berada di ruangan yang sama, ketika pelaksana memberi perintah lewat telepon, dan ketika ‘guru’ lain menolak; ketaatan tetap tinggi ketika otoritas berada dekat dan tampak sah.</p>
      <p>Penipuan dalam studi itu dan stres yang ditimbulkannya ikut membentuk aturan etika saat ini: persetujuan setelah penjelasan, hak untuk mengundurkan diri, debriefing, dan peninjauan oleh komite etik penelitian (institutional review board).</p>`,
    cam: { target: [ST.milgram, 2.6, 0], az: -6, el: 6, dist: 53 }, lit: 'obey', look: {}, scene: 'milgram',
    fig: "Sejauh mana mereka pergi",
  },
  {
    kicker: '4.3', title: "Orang lain di ruangan", sub: "fasilitasi sosial, kemalasan sosial, deindividuasi, dan efek pengamat",
    body: `
      <p class="lede">Kehadiran orang lain saja mengubah seberapa keras kita berusaha, bagaimana kita berperilaku, dan apakah kita menolong.</p>
      <ul>
        <li><b>Fasilitasi sosial</b>: kehadiran orang lain meningkatkan gairah, yang memperbaiki kinerja pada tugas sederhana atau yang sudah dikuasai dan mengganggunya pada tugas sulit atau baru (Robert Zajonc). Norman Triplett (1898) menemukan pembalap sepeda melaju lebih cepat bersama orang lain daripada sendirian.</li>
        <li><b>Kemalasan sosial</b>: orang mengeluarkan usaha lebih sedikit saat bekerja dalam kelompok menuju tujuan bersama daripada sendirian, ketika sumbangan mereka sendiri tidak dapat diidentifikasi.</li>
        <li><b>Deindividuasi</b>: hilangnya kesadaran diri dan pengendalian diri dalam kelompok yang membawa gairah dan anonimitas, seperti dalam kerumunan dan di dunia maya.</li>
      </ul>
      <p><b>Efek pengamat</b>: seseorang kurang mungkin menolong dalam keadaan darurat ketika ada orang lain. Penyebabnya adalah <b>difusi tanggung jawab</b>: masing-masing mengira orang lain yang akan bertindak.</p>
      <p><b>Darley dan Latané (1968)</b> meminta mahasiswa berbincang lewat interkom, masing-masing di ruangan terpisah. Satu suara, sebuah rekaman, mulai mengalami kejang. Partisipan mengira kelompok diskusi terdiri atas dua orang (partisipan dan korban), tiga, atau enam:</p>
      ${tbl(["orang lain yang mendengarkan", "menolong sebelum kejang berakhir"], M.BYS.map(b => [b.others ? `${b.others}` : 'none', pc(b.helped)]))}
      <p>Untuk menolong, seorang pengamat harus menyadari kejadiannya, menafsirkannya sebagai keadaan darurat, mengambil tanggung jawab, lalu memutuskan cara menolong dan bertindak. Ketenangan orang lain dapat menghambat langkah kedua dan kehadiran mereka menghambat langkah ketiga.</p>`,
    cam: { target: [ST.bystander, 1.7, 0], az: -8, el: 8, dist: 40 }, lit: 'help', look: {}, scene: 'bystander',
    fig: "Makin banyak pendengar, makin sedikit yang menolong",
  },
  {
    kicker: '4.3', title: "Keputusan kelompok dan budaya", sub: "polarisasi kelompok, groupthink, konsensus palsu",
    body: `
      <p class="lede">Kelompok tidak sekadar merata-ratakan pandangan anggotanya.</p>
      <ul>
        <li><b>Polarisasi kelompok</b>: diskusi di antara orang-orang yang sepaham memperkuat pandangan yang sudah condong dianut kelompok. Pada gambar (sikap rekaan pada skala −3 hingga +3), kelompok yang condong mendukung berakhir lebih mendukung, dan yang condong menolak berakhir lebih menolak, sehingga kedua kelompok bergerak saling menjauh.</li>
        <li><b>Groupthink</b> (Irving Janis): keinginan akan keharmonisan dalam kelompok pengambil keputusan mengalahkan penilaian realistis terhadap alternatif. Tandanya: ilusi kekebalan dan kebulatan suara, sensor diri, tekanan pada yang berbeda pendapat. Contoh Janis mencakup invasi Teluk Babi yang gagal (1961). Penangkalnya: pemimpin yang menahan pendapat pada awalnya, advokat setan (devil’s advocate), pakar dari luar.</li>
        <li><b>Efek konsensus palsu</b>: melebih-lebihkan seberapa banyak orang lain berbagi pendapat dan perilaku kita.</li>
      </ul>
      <p>Budaya menetapkan norma yang diberlakukan kelompok:</p>
      <ul>
        <li><b>Individualisme</b> mengutamakan tujuan pribadi dan mendefinisikan identitas lewat sifat pribadi.</li>
        <li><b>Kolektivisme</b> mengutamakan tujuan kelompok (keluarga, komunitas, tempat kerja) dan mendefinisikan identitas lewat rasa memiliki.</li>
        <li><b>Multikulturalisme</b> adalah menghargai dan mempertahankan beberapa identitas budaya dalam satu masyarakat.</li>
      </ul>
      <p>Kelompok di tempat kerja menjadi pokok bahasan <b>psikologi industri-organisasi (I/O)</b>: bagaimana orang berkinerja di tempat kerja, praktik terbaik dalam mengelola pekerjaan, hubungan antarorang yang bekerja bersama, dan bagaimana perasaan orang tentang pekerjaan, termasuk <b>kelelahan kerja</b> (burnout).</p>`,
    cam: { target: [ST.polar, 1.5, 0], az: -4, el: 6, dist: 34 }, lit: 'pro', look: {}, scene: 'polar',
    fig: "Berbincang, lalu menjauh",
  },
  {
    kicker: '4.3', title: "Konflik dan menolong", sub: "jebakan sosial, tujuan superordinat, altruisme",
    body: `
      <p class="lede"><b>Jebakan sosial</b> adalah situasi ketika setiap pihak, yang secara rasional mengejar kepentingannya sendiri, menghasilkan hasil yang lebih buruk bagi semua.</p>
      <p>Dalam <b>dilema narapidana</b> (kalimat rekaan pada gambar: tahun untukmu, tahun untuk yang lain), dua tersangka diinterogasi terpisah. Apa pun yang dilakukan yang lain, mengaku memberimu hukuman lebih singkat: ${M.PD.dc[0]} dan bukan ${M.PD.cc[0]} jika mereka diam, ${M.PD.dd[0]} dan bukan ${M.PD.cd[0]} jika mereka mengaku. Maka keduanya mengaku dan masing-masing mendapat ${M.PD.dd[0]} tahun, padahal jika keduanya diam masing-masing akan mendapat ${M.PD.cc[0]}. <b>Tragedi barang milik bersama</b> (tragedy of the commons) adalah jebakan yang sama dengan sumber daya bersama: tangkapan tambahan setiap nelayan menguras laut.</p>
      <p><b>Tujuan superordinat</b> adalah tujuan bersama yang mengatasi perbedaan dan memerlukan kerja sama. Dalam penelitian <b>Robbers Cave</b> Muzafer Sherif (1954), 22 anak laki-laki berusia sebelas tahun di perkemahan musim panas dibagi menjadi dua kelompok, Eagles dan Rattlers. Pertandingan mengubah mereka menjadi musuh, dan sekadar mempertemukan mereka tidak membantu. Masalah yang membutuhkan kedua kelompok, seperti memulihkan pasokan air perkemahan, mengurangi permusuhan.</p>
      <p><b>Perilaku prososial</b> adalah perilaku yang menguntungkan orang lain:</p>
      <ul>
        <li><b>Altruisme</b>: kepedulian tanpa pamrih terhadap kesejahteraan orang lain. Sebagian peneliti menyarankan bahwa orang bertindak prososial karena mereka menanggung utang sosial, seperti yang dijelaskan dua norma di bawah.</li>
        <li><b>Teori pertukaran sosial</b>: kita menolong ketika manfaat bagi kita melebihi biayanya.</li>
        <li><b>Norma timbal balik</b>: kita harus menolong orang yang telah menolong kita.</li>
        <li><b>Norma tanggung jawab sosial</b>: kita harus menolong orang yang bergantung pada kita, entah mereka dapat membalas atau tidak.</li>
      </ul>`,
    cam: { target: [ST.matrix, 1.0, 0.4], az: -20, el: 34, dist: 37 }, lit: 'pdnow', look: {}, scene: 'matrix',
    fig: "Jebakan mementingkan diri sendiri",
  },
  {
    kicker: '4.4', title: "Teori psikodinamik", sub: "ketidaksadaran, id, ego, dan superego, serta mekanisme pertahanan",
    body: `
      <p class="lede">Pandangan <b>psikodinamik</b> Sigmund Freud: kepribadian dibentuk oleh motif dan konflik tak sadar, banyak di antaranya berakar pada masa kanak-kanak. Pikiran seperti gunung es, sebagian besar berada di bawah permukaan kesadaran.</p>
      <ul>
        <li><b>Id</b>: dorongan tak sadar yang mencari kepuasan segera (prinsip kesenangan).</li>
        <li><b>Ego</b>: eksekutif yang sebagian besar sadar, memenuhi tuntutan id dengan cara yang realistis (prinsip realitas).</li>
        <li><b>Superego</b>: cita-cita dan standar yang diinternalisasi, hati nurani.</li>
      </ul>
      <p>Ketika dorongan id bertentangan dengan superego atau kenyataan, timbul kecemasan. Ego melindungi dirinya dengan <b>mekanisme pertahanan</b>, distorsi realitas yang tak sadar:</p>
      <ul>
        <li><b>Represi</b>: mendorong pikiran yang mengancam keluar dari kesadaran (dasar bagi yang lain).</li>
        <li><b>Penyangkalan</b>: menolak menerima kenyataan yang menyakitkan.</li>
        <li><b>Pengalihan</b> (displacement): memindahkan dorongan ke sasaran yang lebih aman (marah pada atasan, membentak anjing).</li>
        <li><b>Proyeksi</b>: melihat dorongan sendiri yang tak dapat diterima pada orang lain.</li>
        <li><b>Rasionalisasi</b>: dalih yang membenarkan diri atas perilakunya.</li>
        <li><b>Pembentukan reaksi</b>: mengungkapkan kebalikan dari perasaan yang tak dapat diterima.</li>
        <li><b>Regresi</b>: mundur ke tahap yang lebih awal dan lebih kekanak-kanakan.</li>
        <li><b>Sublimasi</b>: menyalurkan dorongan ke kegiatan yang dihargai masyarakat.</li>
      </ul>
      <p><b>Tes proyektif</b> berusaha menyelidiki pikiran prasadar dan tak sadar lewat tanggapan terhadap rangsangan yang ambigu: bercak tinta <b>Rorschach</b>, <b>Thematic Apperception Test</b> (cerita tentang gambar yang ambigu). Para pengkritik menunjuk pada reliabilitas dan validitasnya yang lemah, dan pada sulitnya menguji teori Freud sama sekali. Penelitian lebih lanjut mendukung beberapa temanya dalam bentuk modern: banyak kehidupan mental yang tak sadar, dan orang memang mempertahankan harga dirinya.</p>`,
    cam: { target: [ST.iceberg + 0.6, -1.4, 0], az: -10, el: 6, dist: 40 }, lit: 'impulse', look: {}, scene: 'iceberg',
    fig: "Di bawah permukaan",
  },
  {
    kicker: '4.4', title: "Teori humanistik", sub: "Maslow, Rogers, dan diri",
    body: `
      <p class="lede">Psikolog humanistik beralih dari apa yang salah ke bagaimana orang sehat bertumbuh. Mereka menekankan kehendak bebas, diri, dan dorongan menuju <b>aktualisasi diri</b>: mewujudkan potensi diri.</p>
      <p><b>Abraham Maslow</b> (hierarkinya di luar cakupan ujian AP, tetapi menjadi kerangka bagi kecenderungan aktualisasi diri yang tercakup dalam ujian) menyusun kebutuhan dalam sebuah <b>hierarki</b>: ${M.MASLOW.join(', ')}. Pada umumnya, kebutuhan yang lebih rendah harus terpenuhi sebelum yang lebih tinggi memotivasi kita; gambar mengisinya dari bawah. Orang yang beraktualisasi diri, dalam penelitiannya, menerima diri, berpusat pada masalah, dan terbuka, dengan beberapa hubungan yang mendalam.</p>
      <p>Pandangan berpusat pada pribadi dari <b>Carl Rogers</b>: orang bertumbuh menuju potensinya dalam suasana</p>
      <ul>
        <li><b>penghargaan positif tanpa syarat</b>: penerimaan apa pun kekurangan seseorang;</li>
        <li><b>ketulusan</b>: keterbukaan tentang perasaan sendiri;</li>
        <li><b>empati</b>: memahami dan mencerminkan perasaan orang lain.</li>
      </ul>
      <p>Pusat kepribadian adalah <b>konsep diri</b>, jawaban kita atas ‘siapa aku?’. Ketika penerimaan hanya datang dengan syarat-syarat kelayakan, konsep diri dan pengalaman sebenarnya menyimpang, dan kecemasan menyusul; ketika konsep diri sesuai dengan pengalaman, orang itu <b>kongruen</b>.</p>
      <p>Asesmen memakai kuesioner dan wawancara tentang diri, seperti membandingkan diri yang sebenarnya dengan diri yang ideal. Para pengkritik menyebut konsep-konsepnya kabur dan sulit diuji, dan pandangannya terlalu optimis tentang sifat manusia.</p>`,
    cam: { target: [ST.pyramid + 1.2, 2.4, 0], az: -14, el: 14, dist: 34 }, lit: 'met', look: {}, scene: 'pyramid',
    fig: "Dari bawah ke atas",
  },
  {
    kicker: '4.5', title: "Teori kognitif-sosial", sub: "determinisme resiprokal dan efikasi diri",
    body: `
      <p class="lede">Pandangan <b>kognitif-sosial</b> (Albert Bandura) melihat perilaku sebagai sesuatu yang dipelajari lewat pengondisian dan pengamatan, dan dibentuk oleh cara kita memikirkan situasi kita.</p>
      <p><b>Determinisme timbal balik</b>: perilaku, faktor pribadi (pikiran, keyakinan, perasaan, sifat), dan lingkungan semuanya saling memengaruhi. Pada gambar, pengaruh berjalan dua arah di setiap sisi. Seorang siswi yang percaya dirinya pandai matematika (pribadi) bergabung dengan klub matematika (perilaku), tempat ia bertemu teman-teman yang menantangnya (lingkungan), yang memperkuat keyakinannya.</p>
      <ul>
        <li><b>Efikasi diri</b>: keyakinan akan kemampuan sendiri untuk berhasil pada tugas tertentu. Efikasi diri yang tinggi menghasilkan lebih banyak usaha dan ketekunan; efikasi tumbuh dengan keberhasilan masa lalu, menyaksikan orang seperti kita berhasil, dorongan semangat, dan ketenangan.</li>
        <li><b>Konsep diri</b>: bagaimana kita memandang diri sendiri, dan diri kita dalam hubungannya dengan orang lain. Efikasi diri dan <b>harga diri</b> (perasaan berharga) sama-sama menyumbang padanya.</li>
        <li>Lokus kendali (halaman 4.1) juga gagasan kognitif-sosial.</li>
      </ul>
      <p>Peneliti kognitif-sosial menilai orang dalam situasi yang realistis, berdasarkan prinsip bahwa prediktor terbaik perilaku di masa depan adalah perilaku masa lalu dalam situasi yang serupa. Para pengkritik mengatakan teori ini kurang memperhatikan emosi dan pengaruh biologis pada kepribadian.</p>`,
    cam: { target: [ST.triad, 2.6, 0], az: -6, el: 8, dist: 34 }, lit: 'influence', look: {}, scene: 'triad',
    fig: "Saling memengaruhi",
  },
  {
    kicker: '4.5', title: "Teori sifat", sub: "Lima Besar dan inventori kepribadian",
    body: `
      <p class="lede">Teori sifat menggambarkan kepribadian sebagai kumpulan ciri yang bertahan, <b>sifat</b> (trait), yang mengarah pada respons khas terhadap rangsangan.</p>
      <p><b>Analisis faktor</b>, metode statistik, menemukan kelompok butir tes yang berjalan bersama, mereduksi ratusan kata sifat menjadi beberapa dimensi dasar. Yang paling didukung adalah <b>Big Five</b> (model lima faktor, Robert McCrae dan Paul Costa):</p>
      <ul>
        <li><b>Keterbukaan terhadap pengalaman</b>: imajinatif, ingin tahu, menyukai variasi;</li>
        <li><b>Kehati-hatian</b> (conscientiousness): teratur, cermat, disiplin;</li>
        <li><b>Ekstraversi</b>: mudah bergaul, terbuka, mendapat energi dari orang lain;</li>
        <li><b>Keramahan</b> (agreeableness): lembut hati, mudah percaya, suka menolong;</li>
        <li><b>Neurotisisme</b> (stabilitas emosi rendah): cemas, tidak aman, mengasihani diri.</li>
      </ul>
      <p>Masing-masing adalah dimensi, bukan tipe: setiap orang berada di suatu titik pada kelimanya. Pada gambar, dua profil rekaan dalam persentil: ${M.PROF.map(p => `${p.name.toLowerCase()} tinggi dalam ${M.BIG5.filter((_, i) => p.p[i] >= 70).map(n => n.toLowerCase()).join(' and ')}`).join('; ')}.</p>
      <p><b>Inventori kepribadian</b> adalah kuesioner panjang tempat orang melaporkan perasaan dan perilaku khasnya, diberi skor secara objektif; Minnesota Multiphasic Personality Inventory (MMPI) adalah yang paling banyak diteliti. Inventori yang baik harus <b>reliabel</b> (hasil konsisten) dan <b>valid</b> (mengukur apa yang diklaimnya).</p>
      <p>Sifat cukup stabil pada masa dewasa dan dipengaruhi oleh gen serta lingkungan. Sifat memprediksi perilaku rata-rata di banyak situasi lebih baik daripada satu tindakan tunggal, suatu poin dalam perdebatan panjang tentang pribadi versus situasi.</p>`,
    cam: { target: [ST.big5, 2.6, 0], az: -6, el: 6, dist: 34 }, lit: 'profile', look: {}, scene: 'big5',
    fig: "Lima dimensi seseorang",
  },
  {
    kicker: '4.6', title: "Teori motivasi", sub: "dorongan, gairah, insentif, dan kebutuhan",
    body: `
      <p class="lede"><b>Motivasi</b> adalah kebutuhan atau keinginan yang menggerakkan dan mengarahkan perilaku. Setiap teori menjelaskan beberapa motif lebih baik daripada yang lain.</p>
      <ul>
        <li><b>Teori insting</b>: perilaku yang didorong oleh <b>insting</b>, pola perilaku bawaan yang biasanya tetap sebagai respons terhadap rangsangan tertentu. Banyak hewan nonmanusia dimotivasi oleh insting; manusia tampaknya tidak menunjukkan perilaku instingtif.</li>
        <li><b>Teori reduksi dorongan</b>: kebutuhan fisiologis (akan makanan, air) menciptakan keadaan terangsang, sebuah <b>dorongan</b> (drive), yang mendesak kita menguranginya, menjaga keadaan internal yang stabil, <b>homeostasis</b>.</li>
        <li><b>Teori gairah</b> (arousal): kita mencari tingkat gairah yang optimal, sehingga kita juga bertindak untuk menaikkannya (rasa ingin tahu, bermain) ketika bosan. <b>Teori pencarian sensasi</b> (Marvin Zuckerman): tingkat kebutuhan seseorang akan pengalaman yang beragam dan baru adalah dasar motivasi. Jenisnya adalah pencarian pengalaman, pencarian sensasi atau petualangan, disinhibisi, dan kerentanan terhadap kebosanan.</li>
        <li><b>Teori insentif</b>: rangsangan positif atau negatif di lingkungan menarik perilaku. <b>Motivasi ekstrinsik</b> adalah melakukan sesuatu demi imbalan dari luar atau untuk menghindari hukuman; <b>motivasi intrinsik</b> adalah melakukannya demi kegiatan itu sendiri. Memberi imbalan pada kegiatan yang sudah dinikmati dapat melemahkan motivasi intrinsik (<b>efek pembenaran berlebihan</b>).</li>
        <li><b>Teori determinasi diri</b> (Edward Deci dan Richard Ryan): orang dimotivasi oleh motivasi intrinsik (internal) atau ekstrinsik (eksternal), dan paling termotivasi dari dalam diri ketika tiga kebutuhan terpenuhi: <b>otonomi</b>, <b>kompetensi</b>, dan <b>keterhubungan</b>.</li>
      </ul>
      <p><b>Hukum Yerkes–Dodson</b>: kinerja naik seiring gairah hingga tingkat optimal, lalu turun. Tingkat terbaik lebih rendah untuk tugas sulit dan lebih tinggi untuk tugas mudah atau yang sudah terlatih. Gambar menggambar hukum itu secara skematis: dua huruf U terbalik, tugas sulit yang merah memuncak pada gairah yang lebih rendah daripada tugas mudah yang biru.</p>`,
    cam: { target: [ST.yd, 2.8, 0], az: -4, el: 6, dist: 43 }, lit: 'hard', look: {}, scene: 'yd',
    fig: "Gairah dan kinerja",
  },
  {
    kicker: '4.6', title: "Rasa lapar dan konflik motivasi", sub: "sinyal tubuh, dan pilihan yang menarik ke dua arah",
    body: `
      <p class="lede">Rasa lapar menunjukkan bagaimana biologi, pikiran, dan budaya berpadu dalam satu motif.</p>
      <ul>
        <li><b>Ghrelin</b>, hormon yang dikeluarkan lambung yang kosong, memberi sinyal lapar ke otak.</li>
        <li><b>Leptin</b>, dikeluarkan oleh sel lemak, memberi sinyal ke otak untuk mengurangi nafsu makan dan meningkatkan metabolisme; leptin mengikuti cadangan lemak tubuh jangka panjang.</li>
        <li><b>Insulin</b>, dari pankreas, mengendalikan glukosa darah.</li>
        <li><b>Hipotalamus</b> memadukan sinyal-sinyal ini dan mengatur rasa lapar dan berat badan.</li>
      </ul>
      <p>Faktor eksternal juga penting: adanya makanan, waktu dalam sehari, dan pertemuan sosial di sekitar makan semuanya memengaruhi makan, dan kita mempelajari selera dari budaya kita.</p>
      <p><b>Rasa memiliki</b> (belongingness), kebutuhan untuk membentuk dan menjaga hubungan dekat dengan orang lain, juga memotivasi perilaku: orang mencari penerimaan dan merasa tertekan ketika dikucilkan.</p>
      <p>Kurt Lewin menggambarkan <b>konflik motivasi</b> dalam memilih:</p>
      <ul>
        <li><b>Mendekat–mendekat</b>: memilih di antara dua pilihan yang menarik (dua perguruan tinggi yang bagus). Biasanya diselesaikan dengan cukup mudah.</li>
        <li><b>Menghindar–menghindar</b>: memilih di antara dua pilihan yang tidak menarik (belajar untuk ujian yang kamu takuti atau gagal). Orang ragu-ragu, terjebak di antara keduanya.</li>
        <li><b>Mendekat–menghindar</b>: satu tujuan dengan ciri yang menarik sekaligus tidak menarik (pekerjaan bergaji tinggi di kota yang tidak kamu sukai). Dari dekat, kekurangannya tampak lebih besar, sehingga orang mendekat lalu mundur.</li>
      </ul>
      <p>Gambar menjalankan ketiganya bergantian: panah merah menarik ke tujuan yang menarik, panah biru mendorong menjauh dari yang tidak menarik.</p>`,
    cam: { target: [ST.lewin, 1.6, 0], az: -8, el: 14, dist: 34 }, lit: 'forces', look: {}, scene: 'lewin',
    fig: "Ditarik dan didorong",
  },
  {
    kicker: '4.7', title: "Emosi", sub: "teori, ekspresi, dan budaya",
    body: `
      <p class="lede"><b>Emosi</b>, atau afek, adalah proses psikologis yang kompleks, berbeda dari penalaran atau pengetahuan, yang mencerminkan faktor internal dan eksternal. Emosi menggabungkan gairah fisiologis, perilaku ekspresif, dan pengalaman sadar. Teori-teori awal abad ke-20 berbeda pendapat tentang urutan bagian fisiologis dan kognitif: berurutan, bersamaan, atau memerlukan label kognitif. Pada gambar, masing-masing bergantian (ujian menanyakan gagasannya, bukan nama teorinya):</p>
      <ul>
        <li><b>Teori James–Lange</b>: kita merasakan emosi karena kita menyadari respons tubuh kita. Rangsangan menyebabkan gairah; kesadaran akan gairah itulah emosi (‘aku gemetar, jadi aku takut’).</li>
        <li><b>Teori Cannon–Bard</b>: rangsangan memicu gairah dan emosi yang dirasakan pada saat yang sama, secara independen.</li>
        <li><b>Teori dua faktor Schachter–Singer</b>: emosi memerlukan gairah fisiologis ditambah label kognitif untuknya. Dalam penelitian mereka tahun 1962, partisipan yang disuntik epinefrin tanpa diberi tahu efeknya cenderung mengambil suasana hati konfederat yang gembira atau marah.</li>
        <li><b>Teori penilaian kognitif Lazarus</b>: pertama-tama kita menilai apa arti suatu peristiwa bagi kita; penilaian itu menghasilkan gairah dan emosi. Peneliti lain (Robert Zajonc, Joseph LeDoux) menunjukkan bahwa beberapa reaksi emosional datang sebelum pemikiran sadar apa pun, melalui jalur cepat ke amigdala.</li>
      </ul>
      <p>Mengungkapkan emosi:</p>
      <ul>
        <li><b>Ekspresi wajah</b> beberapa emosi dasar (bahagia, sedih, takut, marah, terkejut, jijik) dikenali lintas budaya (Paul Ekman), meskipun penelitian tentang seberapa universal emosi itu memberi hasil yang beragam.</li>
        <li><b>Aturan tampilan</b> (display rules) adalah norma tentang kapan dan seberapa banyak menunjukkan emosi. Aturan itu dan <b>pemicu</b> emosi (apa yang membangkitkannya) berbeda antarbudaya, dan dalam satu budaya dapat berbeda menurut gender, usia, dan kelas sosial ekonomi.</li>
        <li><b>Hipotesis umpan balik wajah</b>: membuat suatu ekspresi dapat memperkuat perasaan yang sesuai, yang mendukung teori di mana pengalaman fisiologis mendahului yang kognitif; penelitian yang mengujinya memberi hasil yang beragam.</li>
        <li><b>Teori memperluas-dan-membangun</b> (broaden-and-build; Barbara Fredrickson): emosi positif memperluas kesadaran dan mendorong pikiran dan tindakan baru, dan seiring waktu membangun sumber daya yang bertahan seperti keterampilan dan hubungan; emosi negatif mempersempit kesadaran, pemikiran, dan tindakan.</li>
      </ul>`,
    cam: { target: [ST.emotion - 0.4, 2.4, 0], az: -6, el: 6, dist: 43 }, lit: 'path', look: {}, scene: 'emotion',
    fig: "Mana yang lebih dulu?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const asch = s => M.U(s, 'asch');
const milV = s => M.milV(M.U(s, 'milgram'));
export const PLATES = {
  table: { text: "Meja: tujuh orang, enam di antaranya konfederasi, menjawab dengan lantang satu demi satu.", facts: () => [['seated', `${A.n}`], ["partisipan sungguhan", '1']] },
  standard: { text: "Garis standar. Setiap percobaan menanyakan garis pembanding mana yang sama dengannya.", facts: () => [['trials', `${A.trials}`], ["percobaan kritis", `${A.critical}`]] },
  comparison: { text: "Garis-garis pembanding. Satu jelas sama; yang lain tampak berbeda. Panjang di sini hanya ilustrasi.", facts: () => [["jawaban benar", A.right], ["jawaban kelompok", A.wrong], ["kesalahan saat sendirian", `under ${pc(A.alone)}`]] },
  group: { text: "Para konfederasi: aktor yang diinstruksikan memberi jawaban salah yang sama pada percobaan kritis.", facts: s => [["sudah menjawab", `${Math.min([...Array(A.n).keys()].filter(i => i !== A.subject && M.aschSays(i, asch(s))).length, A.n - 1)} of ${A.n - 1}`]] },
  subject: { text: "Satu-satunya partisipan sungguhan, menjawab keenam. Apakah ia akan percaya matanya atau kelompok?", facts: () => [["berkonformitas (jawaban kritis)", pc1(A.conform)], ["setidaknya sekali", `about ${pc(A.once)}`], ['never', `about ${pc(A.never)}`]] },
  balance: { text: "Penjelasan atas perilaku, menimbang pribadi melawan situasi.", facts: s => [['now', M.U(s, 'attrib') < 0.5 ? `the ${M.ATTR[0].who}` : `the ${M.ATTR[1].who}`]] },
  person: { text: "Atribusi disposisional (internal): penyebabnya ada pada pribadi. Pengamat condong ke sini: kesalahan atribusi mendasar.", facts: () => [['examples', "sifat, kemampuan, usaha"]] },
  situation: { text: "Atribusi situasional (eksternal): penyebabnya ada pada keadaan. Pelaku yang menjelaskan dirinya sendiri condong ke sini.", facts: () => [['examples', "keberuntungan, tugas, orang lain"]] },
  tracks: { text: "Tiga dimensi gaya penjelasan (Seligman).", facts: () => M.STYLE.map(d => [d.key, `${d.bad.split(':')[0]} or ${d.good.split(':')[0]}`]) },
  explain: { text: "Penjelasan untuk peristiwa buruk, bergerak antara gaya pesimistis dan optimistis.", facts: s => [['style', M.styleW(M.clk(s, 'locus')) < 0.5 ? 'pessimistic' : 'optimistic']] },
  you: { text: "Gajimu, sama sepanjang waktu (angka rekaan).", facts: () => [['pay', `$${M.COMP.you}k setahun`]] },
  others: { text: "Kelompok pembanding. Jika diukur dengan mereka, gaji yang sama terasa lebih baik atau lebih buruk.", facts: s => { const w = M.compW(M.clk(s, 'compare')); return [["rata-rata mereka", `$${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`], ['comparison', w < 0.5 ? 'downward' : 'upward']]; } },
  ingroup: { text: "Kelompok dalam, ‘kita’: dilihat sebagai kumpulan individu yang beragam.", facts: () => [['bias', "bias kelompok dalam: menyukai kita"]] },
  outgroup: { text: "Kelompok luar, ‘mereka’: sama beragamnya dengan kelompok dalam, tetapi dianggap serupa semua.", facts: () => [['bias', "homogenitas kelompok luar"]] },
  control: { text: "Kelompok kontrol mengerjakan tugas membosankan dan tidak memberi tahu siapa pun bahwa itu menyenangkan.", facts: () => [['rating', sg(fc('control').rating)]] },
  one: { text: "Dibayar $1 untuk mengatakan tugas membosankan itu menyenangkan: terlalu sedikit untuk membenarkan kebohongan, sehingga mereka mengubah sikapnya.", facts: () => [['rating', sg(fc('one').rating)], ['scale', "−5 sampai +5"]] },
  twenty: { text: "Dibayar $20 untuk mengatakan tugas itu menyenangkan: uang membenarkan kebohongan, sehingga sikap mereka tidak berubah.", facts: () => [['rating', sg(fc('twenty').rating)]] },
  message: { text: "Pesan yang persuasif.", facts: () => [['model', "kemungkinan elaborasi (Petty dan Cacioppo)"]] },
  routes: { text: "Rute sentral membutuhkan motivasi dan kemampuan berpikir; rute periferal berjalan dengan isyarat.", facts: () => [['central', M.ELM.central.join('; ')], ["isyarat periferal", M.ELM.peripheral.join('; ')]] },
  attitude: { text: "Perubahan sikap yang dihasilkan: bertahan lama lewat rute sentral, singkat lewat rute periferal.", facts: () => [['central', "tahan lama, memprediksi perilaku"], ['peripheral', 'temporary']] },
  arg: { text: "Pesan dalam perjalanannya, lewat salah satu rute.", facts: s => [['now', M.U(s, 'elm') < 0.48 ? "rute sentral" : "rute periferal"]] },
  obey: { text: `Partisipan yang masih patuh pada setiap voltase: semua ${L.n} sampai ${L.stops[0][0]} V, lalu ${M.MIL_DEFY} menolak, menyisakan ${M.MIL_FULL}.`, facts: s => [['volts', `${Math.round(milV(s) / L.step) * L.step}`], ["masih patuh", `${M.milLeft(milV(s))} of ${L.n}`]] },
  generator: { text: `Generator kejut: ${M.MIL_SW} saklar dengan selang ${L.step} volt. Murid adalah seorang konfederasi dan tidak menerima kejutan.`, facts: s => { const k = Math.max(Math.floor(milV(s) / L.step) - 1, 0); return [['pressed', `${Math.floor(milV(s) / L.step)} of ${M.MIL_SW}`], ['label', L.bands[M.milBand(k)]]]; } },
  help: { text: "Persentase yang mencari bantuan sebelum kejang berakhir, menurut jumlah orang lain yang mereka kira mendengarkan.", facts: () => M.BYS.map(b => [b.others ? (b.others > 1 ? `${b.others} others` : `${b.others} other`) : 'alone', pc(b.helped)]) },
  crowd: { text: "Partisipan (merah) dan orang lain yang ia kira mendengarkan (biru, sebenarnya rekaman).", facts: () => [['cause', "difusi tanggung jawab"]] },
  pro: { text: "Kelompok yang condong setuju: setelah berdiskusi di antara mereka, makin kuat setuju (sikap rekaan).", facts: s => [['average', `+${M.mean(M.POL.pro.map(x => M.polAt(x, M.polW(M.clk(s, 'polar'))))).toFixed(1)}`]] },
  con: { text: "Kelompok yang condong menolak: setelah berdiskusi, makin kuat menolak (sikap rekaan).", facts: s => [['average', `−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, M.polW(M.clk(s, 'polar')))))).toFixed(1)}`]] },
  payoffs: { text: "Matriks hasil: setiap pasangan pilihan, dan tahun hukuman yang dijalani tiap tersangka (rekaan).", facts: () => [["keduanya diam", `${M.PD.cc[0]} and ${M.PD.cc[1]}`], ["keduanya mengaku", `${M.PD.dd[0]} and ${M.PD.dd[1]}`]] },
  pdyou: { text: "Tahun penjaramu untuk setiap hasil.", facts: () => [["terbaik untukmu", `${M.PD.dc[0]}: kamu mengaku, dia diam`]] },
  pdother: { text: "Tahun hukuman tersangka lain untuk setiap hasil.", facts: () => [["terbaik untuknya", `${M.PD.cd[1]}: dia mengaku, kamu diam`]] },
  pdnow: { text: "Ke mana pilihan berujung, langkah demi langkah: langkah terbaik tiap tersangka membawa keduanya ke hasil yang lebih buruk.", facts: s => { const [k, t] = M.PD_PATH[M.pdAt(s).k]; return [['now', t], ['years', `${M.PD[k][0]} and ${M.PD[k][1]}`]]; } },
  water: { text: "Permukaan kesadaran. Dalam gambaran Freud, sebagian besar pikiran berada di bawahnya.", facts: () => [['above', 'conscious'], ['below', "prasadar, tak sadar"]] },
  mind: { text: "Tingkat kesadaran: sadar, prasadar (dapat dipanggil kembali), tak sadar.", facts: () => [['largest', "ketidaksadaran"]] },
  ego: { text: "Ego, yang bekerja dengan prinsip realitas, membelokkan dorongan dengan mekanisme pertahanan.", facts: s => [["bertahan sekarang", M.DEF[M.defAt(s).k].name]] },
  outlet: { text: "Saluran yang diterima masyarakat, seperti seni, olahraga, atau pekerjaan: tempat sublimasi mengarahkan dorongan.", facts: () => [['defense', 'sublimation']] },
  impulse: { text: "Dorongan dari id, yang bekerja dengan prinsip kesenangan dan mencari pemuasan sekarang juga.", facts: s => [['meets', `${M.DEF[M.defAt(s).k].name}: ${M.DEF[M.defAt(s).k].text}`]] },
  needs: { text: "Hierarki kebutuhan Maslow, dari fisiologis di dasar sampai aktualisasi diri di puncak.", facts: () => [['levels', `${M.MASLOW.length}`]] },
  met: { text: "Kebutuhan yang sudah terpenuhi sejauh ini: suatu tingkat memotivasi setelah yang di bawahnya terpenuhi.", facts: s => { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return [['met', f ? M.MASLOW.slice(0, f).join(', ') : "belum ada"]]; } },
  rd0: { text: "Faktor pribadi: pikiran, keyakinan, harapan, efikasi diri, sifat.", facts: () => [["memengaruhi", "perilaku dan lingkungan"]] },
  rd1: { text: "Perilaku: apa yang sebenarnya dilakukan orang itu.", facts: () => [["memengaruhi", "pribadi dan lingkungan"]] },
  rd2: { text: "Lingkungan: situasi, orang lain, imbalan dan hukuman.", facts: () => [["memengaruhi", "pribadi dan perilaku"]] },
  influence: { text: "Determinisme resiprokal (Bandura): masing-masing dari ketiganya memengaruhi dua yang lain, ke dua arah.", facts: () => [['theory', 'social-cognitive']] },
  profile: { text: "Profil Lima Besar, dalam persentil (orang rekaan).", facts: s => { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => [n, `${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`]); } },
  average: { text: "Persentil ke-50: separuh orang mendapat skor di bawahnya.", facts: () => [['percentile', '50']] },
  hard: { text: "Tugas sulit: kinerja memuncak pada tingkat gairah yang lebih rendah (skematis).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.hard))} dari terbaik`]]; } },
  easy: { text: "Tugas mudah atau yang sudah terlatih: kinerja memuncak pada tingkat gairah yang lebih tinggi (skematis).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.easy))} dari terbaik`]]; } },
  chooser: { text: "Seseorang yang menghadapi pilihan.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  goals: { text: "Pilihan: merah untuk yang menarik, biru untuk yang menolak.", facts: s => [['now', M.LEWIN[M.lewinAt(s).k].text]] },
  forces: { text: "Pendekatan (merah) menarik ke suatu tujuan; penghindaran (biru) mendorong menjauh darinya.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  stim: { text: "Stimulus: suatu peristiwa, seperti anjing yang menggeram.", facts: () => [['example', "anjing yang menggeram"]] },
  arousal: { text: "Gairah fisiologis: jantung berdebar kencang, napas cepat, dan berkeringat akibat sistem saraf simpatik.", facts: () => [['system', "sistem saraf simpatik"]] },
  cognition: { text: "Kognisi: menilai peristiwa dan melabeli gairah.", facts: () => [["kunci pada", "Schachter–Singer, Lazarus"]] },
  emotion: { text: "Emosi, yang dirasakan secara sadar.", facts: () => [['example', 'fear']] },
  path: { text: "Urutan kejadian, menurut tiap teori.", facts: s => { const t = M.EMO[M.emoAt(s).k]; return [['theory', t.name], ['', t.text]]; } },
};
