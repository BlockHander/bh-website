// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>hak</th><th>kasus</th><th>tahun</th></tr>${M.INC.filter(r => ['speech', 'press', "kebebasan menjalankan agama", 'establishment', "aturan pengecualian", 'counsel', 'self-incrimination', "memiliki dan membawa senjata", "denda yang berlebihan"].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>kasus</th><th>tindakan pemerintah</th><th>putusan</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Kebebasan sipil dan hak sipil", sub: "Bill of Rights dan perlindungan yang setara",
    body: `
      <p class="lede">Kebebasan adalah batas atas apa yang boleh dilakukan pemerintah terhadapmu. Hak adalah jaminan bahwa pemerintah akan memperlakukanmu seperti memperlakukan orang lain.</p>
      <p>Pada gambar, pemerintah nasional mendorong ke arah rakyat, satu tindakan demi satu tindakan. Setiap dorongan dihentikan oleh salah satu dari sepuluh lempeng: sepuluh amendemen pertama, yaitu <b>Bill of Rights</b>, yang diratifikasi ${M.RATIFIED}.</p>
      <p><b>Kebebasan sipil</b> adalah perlindungan individu terhadap pemerintah: untuk berbicara, beribadah, menerbitkan, memiliki senjata, dan diperlakukan secara adil saat dituduh melakukan kejahatan. <b>Hak sipil</b> adalah perlindungan terhadap diskriminasi: jaminan, terutama dalam <b>Klausul Perlindungan yang Setara</b> pada Amendemen Keempat Belas, bahwa hukum memperlakukan semua orang sama apa pun ras, jenis kelamin, atau kelompok lainnya.</p>
      <p>Keduanya tidak mutlak. Mahkamah Agung menimbang setiap kebebasan terhadap ketertiban dan keselamatan umum, kasus demi kasus, dan batasnya bergeser dari waktu ke waktu. Bab ini membahas Amendemen Pertama dan Kedua, bagaimana Bill of Rights mengikat negara bagian, hak orang yang dituduh dan privasi, lalu gerakan yang memenangkan hak sipil, undang-undang yang mereka menangkan, serta kasus-kasus tentang perlindungan yang setara dan tindakan afirmatif.</p>
    `,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: "Sepuluh batasan bagi pemerintah",
  },
  {
    kicker: '3.1', title: "Bill of Rights", sub: "kebebasan yang dimiliki terhadap pemerintah",
    body: `
      <p class="lede">Bill of Rights mencantumkan apa yang tidak boleh dilakukan pemerintah nasional terhadap individu.</p>
      <p>Kaum Anti-Federalis menolak menerima Konstitusi tanpa dokumen itu, dan kaum Federalis menjanjikannya. Kongres Pertama mengusulkan amendemen-amendemen itu; negara bagian meratifikasi sepuluh di antaranya pada ${M.RATIFIED}. Klik sebuah lempeng untuk membaca apa yang dilindunginya.</p>
      <ul>
        <li><b>I–IV</b>: ekspresi dan agama, senjata, rumah, dan pribadi seseorang (tidak ada penggeledahan dan penyitaan yang tidak wajar).</li>
        <li><b>V–VIII</b>: hak orang yang dituduh: proses hukum yang semestinya, tidak ada penuntutan ganda atau pemaksaan memberatkan diri sendiri, pengadilan juri yang cepat dan terbuka dengan pengacara, tidak ada hukuman yang kejam dan tidak biasa.</li>
        <li><b>IX</b>: penyebutan beberapa hak tidak berarti menolak hak lain yang dimiliki rakyat. <b>X</b>: kekuasaan yang tidak didelegasikan kepada negara menjadi milik negara bagian atau rakyat.</li>
      </ul>
      <p>Sebagaimana tertulis, Bill of Rights hanya membatasi pemerintah nasional: “<i>Kongres</i> tidak boleh membuat undang-undang …”. Mahkamah Agung memutuskan demikian dalam <i>Barron v. Baltimore</i> (1833). Baru setelah Amendemen Keempat Belas (1868) Mahkamah mulai, hak demi hak, mengikat negara bagian padanya (3.7).</p>
      <p>Pengadilan melindungi kebebasan ini melalui <b>peninjauan yudisial</b>: undang-undang yang melanggarnya dibatalkan. Ujian meminta kamu menyebutkan amendemen yang terkait dengan suatu skenario dan menjelaskan bagaimana sebuah kasus menerapkannya.</p>
    `,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: "Sepuluh amandemen pertama",
  },
  {
    kicker: '3.2', title: "Kebebasan beragama", sub: "pendirian agama dan kebebasan menjalankan agama",
    body: `
      <p class="lede">“Kongres tidak boleh membuat undang-undang yang berkenaan dengan penetapan suatu agama, atau yang melarang pelaksanaannya secara bebas.”</p>
      <p>Dua klausul, yang saling menarik ke arah berlawanan. <b>Klausul Pendirian (Establishment Clause)</b> mencegah pemerintah mensponsori atau mengutamakan agama (“tembok pemisah” menurut Jefferson). <b>Klausul Pelaksanaan Bebas (Free Exercise Clause)</b> mencegah pemerintah menghukum praktik keagamaan. Pemerintah harus tetap berada di jalur di antara keduanya: gambar membawa tiap kasus ke tempat yang ditetapkan Mahkamah.</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b> (wajib): bahkan doa sukarela yang non-denominasi, jika ditulis oleh negara dan dipimpin di sekolah negeri, melanggar Klausul Pendirian. <b><i>Wisconsin v. Yoder</i></b> (wajib): Wisconsin tidak boleh memaksa orang tua Amish menyekolahkan anak mereka setelah kelas delapan; cara hidup Amish lebih berat daripada kepentingan negara atas satu atau dua tahun sekolah tambahan.</p>
      <p>Mahkamah lama menguji penetapan agama dengan tiga unsur <i>Lemon</i> (tujuan sekuler, dampak utama yang tidak memajukan maupun menghambat agama, tidak ada keterlibatan yang berlebihan). Dalam <i>Kennedy v. Bremerton School District</i> (2022) Mahkamah menyatakan telah “lama meninggalkan <i>Lemon</i>”: klausul itu kini dibaca dengan “merujuk pada praktik dan pemahaman sejarah.” Buku persiapan mungkin masih mengajarkan <i>Lemon</i>; ketahuilah itu, dan ketahuilah bahwa itu bukan lagi ujiannya.</p>
    `,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: "Di antara dua dinding",
  },
  {
    kicker: '3.3', title: "Kebebasan berbicara", sub: "ujaran simbolis, dan ujaran di sekolah",
    body: `
      <p class="lede">Amendemen Pertama melindungi ekspresi, bukan hanya kata-kata: mengenakan, membakar, atau memperlihatkan sesuatu untuk menyampaikan pendapat disebut <b>ujaran simbolis</b>.</p>
      <p>Pada Desember 1965, tiga siswa di Des Moines, Iowa, mengenakan ban lengan hitam ke sekolah untuk memprotes Perang Vietnam, lalu diskors. Dalam <b><i>Tinker v. Des Moines Independent Community School District</i></b> (${M.TINKER.year}, ${M.TINKER.vote}, wajib) Mahkamah menyatakan skorsing itu inkonstitusional: “It can hardly be argued that either students or teachers shed their constitutional rights to freedom of speech or expression at the schoolhouse gate.”</p>
      <p>Para siswa dalam gambar membawa ban lengan mereka melewati gerbang tanpa berubah. Sekolah boleh membatasi ujaran siswa hanya jika ujaran itu menyebabkan <b>gangguan substansial</b> terhadap sekolah atau melanggar hak orang lain; ban lengan yang diam tidak melakukan keduanya.</p>
      <p>Kasus-kasus berikutnya menetapkan batasan. Sekolah boleh menghukum ujaran cabul dalam sebuah majelis (<i>Bethel v. Fraser</i>, 1986), mengendalikan koran yang disponsori sekolah (<i>Hazelwood v. Kuhlmeier</i>, 1988), dan menghukum ujaran dalam acara sekolah yang mempromosikan penggunaan narkoba ilegal (<i>Morse v. Frederick</i>, 2007). Di luar kampus, kekuasaan sekolah lebih lemah (<i>Mahanoy Area School District v. B.L.</i>, 2021).</p>
      <p>Di luar sekolah, membakar bendera sebagai protes dilindungi (<i>Texas v. Johnson</i>, 1989, 5–4), begitu pula aksi unjuk rasa penuh kebencian tentang isu publik (<i>Snyder v. Phelps</i>, 2011).</p>
    `,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: "Melewati gerbang sekolah",
  },
  {
    kicker: '3.3', title: "Kapan ujaran dapat dihukum", sub: "dari bahaya nyata dan sekarang menjadi tindakan melanggar hukum yang akan segera terjadi",
    body: `
      <p class="lede">Ujaran tidak dilindungi secara mutlak. Pertanyaannya adalah di mana garis batasnya, dan Mahkamah telah menggesernya.</p>
      <p>Pada 1917, Charles Schenck mengirimkan selebaran lewat pos yang mendesak para pria menolak wajib militer dan dihukum berdasarkan Espionage Act of 1917. Dalam <b><i>Schenck v. United States</i></b> (1919, wajib), Mahkamah dengan suara bulat menguatkan hukuman itu: “The question in every case is whether the words used are used in such circumstances and are of such a nature as to create a <b>clear and present danger</b> that they will bring about the substantive evils that Congress has a right to prevent.” Dan: “The most stringent protection of free speech would not protect a man in falsely shouting fire in a theatre and causing a panic.”</p>
      <p>Ujian itu memungkinkan pemerintah menghukum ujaran dalam zona yang luas, berwarna merah pada gambar. Lima puluh tahun kemudian, <b><i>Brandenburg v. Ohio</i></b> (1969) mempersempitnya: menganjurkan kekerasan atau pelanggaran hukum dilindungi “except where such advocacy is directed to inciting or producing <b>imminent lawless action</b> and is likely to incite or produce such action.” Brandenburg adalah ujian yang berlaku sekarang; ujian <i>Schenck</i> adalah sejarah yang diminta ujian untuk kamu jelaskan.</p>
      <p>Ujaran lain tidak pernah dilindungi, atau perlindungannya lebih kecil: ancaman nyata, kecabulan, pencemaran nama baik, tertulis (libel) atau lisan (slander) (untuk pejabat publik, hanya pernyataan palsu yang dibuat dengan “actual malice”, <i>New York Times v. Sullivan</i>, 1964), dan fighting words. Pemerintah juga boleh menetapkan aturan <b>waktu, tempat, dan cara</b> yang netral terhadap isi, seperti izin untuk pawai.</p>
    `,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: "Zonanya menyempit",
  },
  {
    kicker: '3.4', title: "Kebebasan pers", sub: "tanpa pembatasan sebelumnya",
    body: `
      <p class="lede">Pemerintah boleh menghukum hal-hal tertentu setelah diterbitkan. Menghentikan penerbitan sebelumnya, yaitu <b>pembatasan sebelum terbit</b> (prior restraint), hampir tidak pernah diizinkan.</p>
      <p>Pada ${M.PRESS.dates[0]}, <i>New York Times</i> mulai menerbitkan <b>Pentagon Papers</b>, sejarah rahasia Perang Vietnam yang disusun Departemen Pertahanan. Pada ${M.PRESS.dates[1]}, pemerintahan Nixon memperoleh perintah pengadilan federal yang menghentikan serial itu, dengan alasan membahayakan keamanan nasional. <i>Washington Post</i> juga dibawa ke pengadilan.</p>
      <p>Dalam <b><i>New York Times Co. v. United States</i></b> (${M.PRESS.dates[2]}, ${M.PRESS.vote}, wajib), Mahkamah memenangkan surat kabar dalam putusan singkat tanpa tanda tangan: “Any system of prior restraints of expression comes to this Court bearing a heavy presumption against its constitutional validity,” dan pemerintah tidak memenuhi beban pembuktiannya yang berat. Dalam gambar, perintah merah turun di antara pers dan pembaca, lalu dicabut.</p>
      <p>Kasus ini berlandaskan <i>Near v. Minnesota</i> (1931), yang pertama kali menyatakan pembatasan sebelum terbit terhadap pers oleh negara bagian itu inkonstitusional. Pers bebas menginformasikan pemilih dan mengawasi pemerintah (<b>pengawas</b>), sehingga Mahkamah menetapkan syarat yang sangat tinggi untuk menghentikannya; pencemaran nama baik dan kerugian lain dapat ditangani setelahnya.</p>
    `,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: "Pembatasan yang dicabut",
  },
  {
    kicker: '3.5', title: "Hak untuk memiliki dan membawa senjata", sub: "Heller, McDonald, Bruen, Rahimi",
    body: `
      <p class="lede">“A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed.”</p>
      <p>Selama sebagian besar sejarah AS, Mahkamah hanya sedikit membahas Amendemen Kedua. Kini empat kasus mendefinisikannya; gambar menyalakan setiap kotak pada kisi saat kasusnya tiba.</p>
      <ul>
        <li><i>District of Columbia v. Heller</i> (2008, 5–4): hak <b>individu</b> untuk menyimpan pistol di rumah demi membela diri, bukan hanya untuk dinas milisi. D.C. berada di bawah pemerintah federal, sehingga putusan ini mengikat pemerintah nasional.</li>
        <li><b><i>McDonald v. Chicago</i></b> (2010, 5–4, wajib): hak itu diinkorporasi melalui Amendemen Keempat Belas dan mengikat negara bagian dan kota. Larangan pistol di Chicago dibatalkan.</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i> (2022, 6–3): hak itu mencakup membawa pistol di tempat umum; New York tidak boleh mensyaratkan “proper cause” untuk izin. Undang-undang senjata api harus sesuai dengan tradisi historis bangsa dalam pengaturan senjata api.</li>
        <li><i>United States v. Rahimi</i> (2024, 8–1): menguatkan undang-undang federal yang melucuti senjata orang yang berada di bawah perintah penahanan karena kekerasan dalam rumah tangga. Hak itu tidak tanpa batas; batasan yang punya analogi historis tetap berlaku (biru pada gambar).</li>
      </ul>
      <p>Perdebatan ini adalah tema bab ini dalam bentuk kecil: kebebasan individu melawan keselamatan publik, dengan Mahkamah menentukan di mana sejarah menarik garisnya.</p>
    `,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: "Sejauh mana hak ini berlaku",
  },
  {
    kicker: '3.6', title: "Kebebasan dan ketertiban", sub: "menyeimbangkan kebebasan dengan keselamatan publik",
    body: `
      <p class="lede">Setiap kasus tentang kebebasan sipil menimbang kebebasan individu terhadap kepentingan pemerintah akan ketertiban dan keselamatan.</p>
      <p>Gambar menjatuhkan kasus ke atas timbangan, satu per satu, di sisi yang menang:</p>
      <table class="data"><tr><th>kasus</th><th>yang dipertaruhkan</th><th>yang menang</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>Seberapa besar bobot yang dibutuhkan pemerintah bergantung pada haknya. Undang-undang yang membatasi ujaran berdasarkan isinya, atau hak fundamental, mendapat <b>pengawasan ketat</b> (strict scrutiny): harus melayani kepentingan yang mendesak dengan cara paling sempit. Aturan waktu, tempat, dan cara yang netral terhadap isi mendapat pengawasan yang lebih longgar. Untuk Amendemen Kedua, <i>Bruen</i> mengganti penimbangan semacam itu dengan ujian sejarah dan tradisi.</p>
      <p>Dua perdebatan yang disebut dalam ujian: <b>Amendemen Kedelapan</b> dan hukuman mati (dibatalkan sebagaimana diterapkan saat itu dalam <i>Furman v. Georgia</i>, 1972; diizinkan kembali berdasarkan undang-undang baru dalam <i>Gregg v. Georgia</i>, 1976), serta apakah pengaturan senjata api dan pengumpulan <b>metadata digital</b> oleh pemerintah (Amendemen Kedua dan Keempat) meningkatkan keselamatan publik atau melanggar hak individu.</p>
      <p>Masa perang dan keadaan darurat telah menggeser keseimbangan ke arah ketertiban (<i>Schenck</i>; penahanan warga Amerika keturunan Jepang yang dikuatkan dalam <i>Korematsu v. United States</i>, 1944). Pada masa yang lebih tenang, Mahkamah sering kembali condong ke kebebasan. Ujian meminta kamu menjelaskan, untuk sebuah skenario, kepentingan mana yang dimenangkan oleh suatu putusan dan mengapa.</p>
    `,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: "Keseimbangan bergeser",
  },
  {
    kicker: '3.7', title: "Inkorporasi selektif", sub: "Bill of Rights, diterapkan pada negara bagian",
    body: `
      <p class="lede">Amendemen Keempat Belas (1868) menyatakan bahwa tidak ada negara bagian yang boleh “deprive any person of life, liberty, or property, without due process of law.” Melalui klausul itu, Mahkamah telah menerapkan sebagian besar Bill of Rights pada negara bagian, satu hak demi satu hak.</p>
      <p>Proses itu disebut <b>inkorporasi selektif</b>: selektif karena Mahkamah menangani setiap hak satu per satu, ketika sebuah kasus mengajukannya, dan menilai apakah hak itu mendasar bagi sistem keadilan Amerika. Gambar menjalankan satu tahun di atas papan; setiap hak menyala saat kasusnya tiba.</p>
      ${incTable}
      <p><i>Gitlow v. New York</i> (1925) memulainya dengan kebebasan berbicara. Sebagian besar hak dalam acara pidana menyusul pada 1960-an di bawah Warren Court. <b><i>McDonald v. Chicago</i></b> (2010) menambahkan hak memanggul senjata; <i>Timbs v. Indiana</i> (2019, 9–0) larangan denda berlebihan; <i>Ramos v. Louisiana</i> (2020) juri yang bulat untuk kejahatan serius.</p>
      <p>Beberapa hak belum pernah diinkorporasi: Amendemen Ketiga (belum ada kasus yang muncul), dakwaan grand jury dalam Amendemen Kelima (<i>Hurtado v. California</i>, 1884), dan juri perdata dalam Amendemen Ketujuh. Negara bagian boleh mendakwa tanpa grand jury dan mengadili perkara perdata tanpa juri.</p>
      <p>Inkorporasi adalah pergeseran dalam federalisme: ia memungkinkan pengadilan federal membatalkan undang-undang negara bagian yang melanggar suatu kebebasan.</p>
    `,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: "Hak demi hak, terhadap negara bagian",
  },
  {
    kicker: '3.8', title: "Hak orang yang dituduh", sub: "proses hukum yang adil dari penggeledahan hingga hukuman",
    body: `
      <p class="lede">Proses hukum yang semestinya (due process) berarti pemerintah harus mengikuti prosedur yang adil sebelum mengambil nyawa, kebebasan, atau harta seseorang. Bagi orang yang dituduh melakukan kejahatan, empat amendemen menjabarkan prosedur tersebut.</p>
      <ul>
        <li><b>Keempat</b>: tidak boleh ada penggeledahan dan penyitaan yang tidak wajar. Menurut <b>aturan pengecualian (exclusionary rule)</b>, bukti yang diperoleh secara ilegal tidak boleh dipakai di persidangan; <i>Mapp v. Ohio</i> (1961) menerapkannya pada negara bagian. Pada gambar, bukti itu berguguran.</li>
        <li><b>Kelima</b>: tidak seorang pun “dapat dipaksa dalam perkara pidana apa pun untuk menjadi saksi yang memberatkan dirinya sendiri.” <i>Miranda v. Arizona</i> (1966, 5–4): sebelum menginterogasi orang dalam tahanan, polisi harus memperingatkan tersangka tentang hak untuk tetap diam dan hak atas pengacara (kartu biru).</li>
        <li><b>Keenam</b>: “bantuan penasihat hukum.” <b><i>Gideon v. Wainwright</i></b> (1963, 9–0, wajib): Clarence Gideon, yang terlalu miskin untuk menyewa pengacara, diadili di Florida atas kejahatan berat tanpa pengacara. Mahkamah memutuskan bahwa negara bagian harus menyediakan pengacara bagi terdakwa kejahatan berat yang tidak mampu membayarnya, dan membatalkan <i>Betts v. Brady</i> (1942). Seorang pengacara mendampingi terdakwa di persidangan.</li>
        <li><b>Kedelapan</b>: tidak boleh ada uang jaminan atau denda yang berlebihan, dan tidak boleh ada hukuman yang kejam dan tidak biasa.</li>
      </ul>
      <p>Pengecualiannya juga penting dalam ujian: Mahkamah telah mengizinkan pengecualian “itikad baik” terhadap aturan pengecualian (<i>United States v. Leon</i>, 1984) dan pengecualian keselamatan publik terhadap <i>Miranda</i> (<i>New York v. Quarles</i>, 1984). Masing-masing menyeimbangkan hak terdakwa dengan keselamatan publik.</p>
      <p>Amendemen Keempat kini menjangkau kehidupan digital: polisi umumnya memerlukan surat perintah untuk menggeledah ponsel yang disita saat penangkapan (<i>Riley v. California</i>, 2014), dan setelah Patriot Act (2001) mengizinkan National Security Agency mengumpulkan metadata telepon secara massal, USA Freedom Act (2015) mengakhiri pengumpulan massal itu.</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: "Penggeledahan, pemeriksaan, pengadilan, hukuman",
  },
  {
    kicker: '3.9', title: "Hak atas privasi", sub: "Griswold, Roe, Casey, dan Dobbs",
    body: `
      <p class="lede">Kata “privasi” tidak ada dalam Konstitusi. Apakah hak atas privasi terdapat dalam Klausul Proses Hukum yang Semestinya (Due Process Clause) adalah salah satu pertanyaan yang paling diperdebatkan di Mahkamah Agung.</p>
      <p>Dalam <i>Griswold v. Connecticut</i> (1965), Mahkamah membatalkan larangan alat kontrasepsi bagi pasangan menikah, dengan menemukan hak atas privasi dalam “penumbra” dari beberapa amandemen (I, III, IV, V, IX).</p>
      <p>Hak-hak seperti ini <b>tidak disebutkan secara eksplisit</b>. Sebagian hakim menganggapnya tersirat dalam amandemen-amandemen yang mengandaikannya; yang lain menunjuk <b>Amandemen Kesembilan</b>, yang menyatakan bahwa penyebutan sebagian hak tidak menyangkal hak lain yang dimiliki rakyat. Menggunakan Klausul Proses Hukum yang Semestinya untuk melindungi hak-hak semacam itu dari undang-undang yang sewenang-wenang disebut <b>substantive due process</b>.</p>
      <p><b><i>Roe v. Wade</i></b> (1973, 7–2) memutuskan bahwa hak atas privasi, bagian dari “kebebasan” yang dilindungi Klausul Proses Hukum yang Semestinya dalam Amandemen Keempat Belas, mencakup keputusan seorang perempuan untuk menggugurkan kandungan, dan menetapkan kerangka trimester tentang kapan negara bagian boleh mengatur hal itu. <i>Planned Parenthood v. Casey</i> (1992) mempertahankan inti Roe tetapi mengganti trimester dengan standar <b>beban yang tidak semestinya</b> (undue burden).</p>
      <p><b>Hukum saat ini</b>: <i>Dobbs v. Jackson Women’s Health Organization</i> (24 Juni 2022) membatalkan <i>Roe</i> dan <i>Casey</i>, dengan suara 5–4 pada pertanyaan itu (6–3 untuk menguatkan undang-undang Mississippi). Konstitusi tidak memberikan hak atas aborsi; pertanyaan itu dikembalikan kepada rakyat dan wakil-wakil yang mereka pilih. Dalam gambar, perlindungan merah berakhir pada 2022 dan lima puluh negara bagian mengambil alih pertanyaan itu.</p>
      <p>Mulai Musim Gugur 2026, <i>Roe</i> tidak lagi termasuk dalam daftar kasus wajib, tetapi kursus ini masih menyebut <i>Griswold</i>, <i>Roe</i>, dan <i>Dobbs</i>: ketahuilah apa yang diputuskan masing-masing, penalarannya (substantive due process dan privasi), dan bahwa <i>Dobbs</i> membatalkan <i>Roe</i>.</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: "Hak yang diakui, lalu dibatalkan",
  },
  {
    kicker: '3.10', title: "Perlindungan yang setara", sub: "Brown v. Board of Education",
    body: `
      <p class="lede">Amendemen Keempat Belas melarang negara bagian mana pun untuk “menyangkal perlindungan hukum yang setara kepada siapa pun dalam yurisdiksinya.” Selama puluhan tahun, Mahkamah menafsirkan janji itu secara sempit.</p>
      <p>Dalam <i>Plessy v. Ferguson</i> (${B.plessy}, 7–1), Mahkamah menguatkan undang-undang Louisiana yang memisahkan gerbong kereta: fasilitas terpisah konstitusional jika setara. “Terpisah tetapi setara” menjadi landasan hukum segregasi, yang berwarna merah pada gambar.</p>
      <p>NAACP menggugatnya di pengadilan selama puluhan tahun, dipimpin oleh Thurgood Marshall. Dalam <b><i>Brown v. Board of Education</i></b> (${B.year}, ${B.vote}, wajib), Ketua Mahkamah Warren menulis atas nama Mahkamah yang bulat: “Fasilitas pendidikan yang terpisah pada dasarnya tidak setara.” Sekolah negeri yang tersegregasi melanggar Klausul Perlindungan yang Setara; <i>Plessy</i> dibatalkan untuk pendidikan publik.</p>
      <p>Temboknya runtuh, tetapi bangku-bangkunya bergeser perlahan. Setahun kemudian (<i>Brown II</i>, ${B.ii}), Mahkamah memerintahkan desegregasi “dengan kecepatan yang sewajarnya,” dan banyak negara bagian Selatan melawannya selama bertahun-tahun. Penegakannya membutuhkan Presiden (pasukan di Little Rock pada 1957), Kongres (Civil Rights Act 1964 memotong dana federal untuk sekolah yang tersegregasi), dan lebih banyak gugatan.</p>
      <p>Perlindungan yang setara kini menjangkau lebih dari ras: klasifikasi berdasarkan ras mendapat pengujian ketat (strict scrutiny), berdasarkan jenis kelamin mendapat pengujian menengah (intermediate scrutiny), dan sebagian besar lainnya hanya memerlukan dasar yang rasional.</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: "Terpisah, lalu satu ruangan",
  },
  {
    kicker: '3.10', title: "Letter from a Birmingham Jail", sub: "alasan sebuah gerakan untuk aksi langsung",
    body: `
      <p class="lede">Gerakan sosial menggunakan kebebasan dalam Amendemen Pertama (berbicara, berkumpul, mengajukan petisi) untuk menuntut perlindungan yang setara.</p>
      <p>Pada April 1963, Martin Luther King Jr. dipenjara karena memimpin pawai di Birmingham, Alabama, yang melanggar perintah pengadilan. Para pendeta kulit putih menerbitkan surat yang menyebut demonstrasi itu “tidak bijaksana dan tidak tepat waktu.” King menjawab dengan <b>Letter from a Birmingham Jail</b>, bertanggal 16 April 1963 (dokumen wajib):</p>
      <ul>
        <li>“Ketidakadilan di mana pun adalah ancaman bagi keadilan di mana-mana.”</li>
        <li>“Aksi langsung tanpa kekerasan berusaha menciptakan krisis dan menumbuhkan ketegangan sedemikian rupa sehingga komunitas yang terus-menerus menolak berunding terpaksa menghadapi persoalan itu.”</li>
        <li>“Kami tahu dari pengalaman yang menyakitkan bahwa kebebasan tidak pernah diberikan secara sukarela oleh penindas; kebebasan harus dituntut oleh yang tertindas.”</li>
        <li>“Seseorang tidak hanya memiliki tanggung jawab hukum, tetapi juga tanggung jawab moral untuk menaati hukum yang adil. Sebaliknya, seseorang memiliki tanggung jawab moral untuk tidak menaati hukum yang tidak adil.”</li>
      </ul>
      <p>Argumennya: undang-undang segregasi tidak adil, menunggu telah gagal, sehingga <b>pembangkangan sipil</b> yang damai, dengan menerima hukumannya secara terbuka, dapat dibenarkan. Dalam ujian, hubungkan surat ini dengan janji Amendemen Keempat Belas, dengan perlindungan Amendemen Pertama atas protes, dan dengan undang-undang yang menyusul (3.11).</p>
      <p>Gambar mengikuti rantai prosesnya: tuntutan gerakan (merah) sampai ke Kongres, menjadi undang-undang (biru), dan diuji di Mahkamah. Gerakan lain menempuh jalur yang sama: gerakan perempuan (National Organization for Women, didirikan 1966), gerakan pro-kehidupan dan pro-pilihan, gerakan hak penyandang disabilitas, gerakan hak LGBTQ.</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: "Gerakan, hukum, pengadilan",
  },
  {
    kicker: '3.11', title: "Pemerintah menanggapi", sub: "undang-undang hak sipil, dan pengadilan",
    body: `      <p class="lede">Ketiga cabang pemerintahan menjawab gerakan hak sipil: Kongres dengan undang-undang, presiden dengan penegakannya, dan pengadilan dengan menguatkannya.</p>
      <ul>
        <li><b>Civil Rights Act of 1964</b> (ditandatangani 2 Juli 1964): melarang diskriminasi di tempat-tempat akomodasi umum (Title II), dalam program yang menerima dana federal, dan dalam pekerjaan berdasarkan ras, warna kulit, agama, jenis kelamin, atau asal kebangsaan (Title VII). Kongres menggunakan <b>kekuasaan perdagangan</b> (commerce power); Mahkamah Agung menguatkan Title II dalam <i>Heart of Atlanta Motel v. United States</i> (1964).</li>
        <li><b>Voting Rights Act of 1965</b> (6 Agustus 1965), setelah pawai Selma: menangguhkan tes baca-tulis di negara bagian yang tercakup (larangan nasional menyusul pada 1970 dan dibuat permanen pada 1975) dan mengirim pemeriksa federal untuk mendaftarkan pemilih. Section 5 mewajibkan negara bagian dengan riwayat diskriminasi memperoleh <b>pra-persetujuan</b> (preclearance) federal sebelum mengubah aturan pemungutan suara; Section 4(b) menetapkan rumus untuk menentukan negara bagian mana. Dikuatkan dalam <i>South Carolina v. Katzenbach</i> (1966).</li>
        <li><b>Twenty-fourth Amendment</b> (1964): tidak ada pajak pemilih (poll tax) dalam pemilu federal.</li>
        <li><b>Title IX</b> dari Education Amendments of 1972: “No person in the United States shall, on the basis of sex, be excluded from participation in, be denied the benefits of, or be subjected to discrimination under any education program or activity receiving Federal financial assistance.”</li>
      </ul>
      <p><b>Hukum saat ini</b>: dalam <i>Shelby County v. Holder</i> (2013, 5–4) Mahkamah Agung membatalkan rumus cakupan Section 4(b) karena sudah usang. Section 5 tetap berlaku, tetapi tidak mencakup negara bagian mana pun sampai Kongres menulis rumus baru, sehingga preclearance telah berhenti.</p>
      <p>Presiden juga bertindak: Eisenhower mengirim pasukan untuk mengintegrasikan Little Rock Central High (1957), dan perintah eksekutif telah melarang diskriminasi oleh kontraktor federal.</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: "Tuntutan menjadi hukum",
  },
  {
    kicker: '3.12', title: "Hak mayoritas dan minoritas", sub: "Proklamasi Emansipasi, dan sesudahnya",
    body: `      <p class="lede">Mayoritas berkuasa, tetapi Konstitusi dan pengadilan melindungi minoritas dari mayoritas. Ujian terpanjang atas hal itu adalah soal ras.</p>
      <p>Pada 1 Januari 1863, di tengah Perang Saudara, Presiden Lincoln mengeluarkan <b>Emancipation Proclamation</b> (dokumen wajib). Dengan memakai kekuasaan perangnya sebagai panglima tertinggi, ia menyatakan bahwa semua orang yang diperbudak di negara-negara bagian yang saat itu memberontak “are, and henceforward shall be free.” Proklamasi itu hanya berlaku di wilayah yang masih memberontak, tidak di negara bagian budak yang setia pada Uni atau Tennessee yang dikuasai Uni, dan hanya dapat ditegakkan seiring majunya pasukan Uni.</p>
      <p>Untuk menjadikan kebebasan permanen di mana-mana diperlukan <b>Amendemen Ketiga Belas</b> (1865): “Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States.” Amendemen Keempat Belas (1868) menjanjikan kewarganegaraan, proses hukum yang adil, dan perlindungan yang setara; Amendemen Kelima Belas (1870) menjanjikan hak pilih tanpa memandang ras.</p>
      <p>Gambar menjalankan lini masanya. Janji-janji itu diikuti oleh <i>Plessy</i> (1896) dan hampir satu abad segregasi sebelum <i>Brown</i> (1954) dan undang-undang tahun 1964 dan 1965. Hak yang tertulis memerlukan gerakan, Kongres, dan Mahkamah untuk menegakkannya.</p>
      <p>Ketegangan antara kekuasaan mayoritas dan hak minoritas mengalir sepanjang unit ini: <i>Brown</i> membatalkan undang-undang segregasi yang disahkan mayoritas; <i>Yoder</i> melindungi minoritas agama; <i>Tinker</i> melindungi beberapa siswa terhadap dewan sekolah.</p>`,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: "Dari emansipasi hingga undang-undang hak sipil",
  },
  {
    kicker: '3.12', title: "Ras dan daerah pemilihan", sub: "Shaw v. Reno",
    body: `
      <p class="lede">Menarik batas distrik agar kelompok minoritas dapat memilih kandidatnya melindungi hak minoritas, tetapi memilah pemilih berdasarkan ras juga menimbulkan masalah perlindungan yang setara.</p>
      <p>Setelah sensus 1990, North Carolina membentuk distrik kedua dengan mayoritas kulit hitam, yaitu distrik ke-12: panjangnya sekitar 160 mil dan di beberapa tempat tidak lebih lebar daripada jalan raya yang diikutinya. Pemilih kulit putih menggugat. Dalam <b><i>Shaw v. Reno</i></b> (${M.SHAW.year}, ${M.SHAW.vote}, wajib dibaca) Mahkamah memutuskan bahwa distrik yang bentuknya begitu aneh sehingga hanya bisa dijelaskan oleh ras adalah <b>gerrymander rasial</b>, yang tunduk pada penelitian ketat (strict scrutiny) berdasarkan Klausul Perlindungan yang Setara (Equal Protection Clause).</p>
      <p>Gambar ini menunjukkan sebuah negara bagian hipotetis dengan ${M.GRID.w * M.GRID.h} precinct, ${pc(M.SH_ALL)} di antaranya sebagian besar dihuni kelompok minoritas (biru). Distrik yang kompak berwarna biru sebesar ${pc(M.SH_COMPACT)}; distrik yang ditarik mengikuti jalur tempat kelompok itu tinggal sebesar ${pc(M.SH_SNAKE)}. Bentuk dan ras bersama-sama inilah yang dipersoalkan dalam <i>Shaw</i>.</p>
      <p>Ketegangannya: Voting Rights Act melarang pengenceran suara minoritas, yang bisa mengharuskan adanya distrik seperti itu, sedangkan Klausul Perlindungan yang Setara membatasi penggunaan ras untuk membentuknya. <b>Hukum saat ini</b>: dalam <i>Louisiana v. Callais</i> (29 April ${M.SHAW.callais}, 6–3) Mahkamah memutuskan bahwa distrik kedua Louisiana yang mayoritas kulit hitam merupakan gerrymander rasial yang inkonstitusional, karena Pasal 2 VRA tidak mewajibkannya, dan menetapkan syarat yang lebih ketat untuk kapan Pasal 2 mewajibkan distrik semacam itu.</p>`,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: "Daerah pemilihan yang digambar berdasarkan ras",
  },
  {
    kicker: '3.13', title: "Tindakan afirmatif", sub: "dari Bakke hingga Students for Fair Admissions",
    body: `
      <p class="lede"><b>Tindakan afirmatif</b> adalah kebijakan yang mempertimbangkan ras, asal etnis, jenis kelamin, atau ciri lain untuk memperbaiki diskriminasi atau kesenjangan di masa lalu, atau untuk membuat sekolah atau tempat kerja lebih beragam. Berdasarkan perlindungan yang setara, Mahkamah telah mempersempitnya dan, untuk penerimaan perguruan tinggi, mengakhirinya.</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i> (${S.bakke}): sekolah kedokteran University of California, Davis, menyediakan ${S.reserved} dari ${S.n} kursinya untuk program penerimaan khusus. <b>Kuota</b> rasial yang kaku melanggar perlindungan yang setara; tetapi ras boleh menjadi salah satu faktor di antara banyak faktor (irisan merah pada setiap kursi).</li>
        <li><i>Grutter v. Bollinger</i> (${S.grutter}, 5–4): mengesahkan peninjauan individual oleh University of Michigan Law School, yang memakai ras sebagai nilai “tambah” demi keberagaman. Pada hari yang sama, <i>Gratz v. Bollinger</i> membatalkan poin otomatis untuk ras pada program sarjana universitas itu.</li>
        <li><b>Hukum saat ini</b>: <i>Students for Fair Admissions v. Harvard</i> dan <i>v. University of North Carolina</i> (29 Juni ${S.sffa}; 6–2 dan 6–3) memutuskan bahwa program penerimaan yang mempertimbangkan ras melanggar Klausul Perlindungan yang Setara (dan Title VI). Universitas tetap boleh mempertimbangkan cerita pelamar sendiri tentang bagaimana ras memengaruhi hidupnya.</li>
      </ul>
      <p>Pada gambar, kursi yang dicadangkan tenggelam pada ${S.bakke}, dan irisan pada setiap kursi hilang pada ${S.sffa}. Perdebatan ini mempertemukan kesetaraan kesempatan, perbaikan atas diskriminasi masa lalu, dan keberagaman dengan prinsip bahwa pemerintah tidak boleh mengklasifikasikan orang berdasarkan ras.</p>`,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: "Satu angkatan berisi 100 orang",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: "Pemerintah nasional. Setiap dorongan biru adalah salah satu tindakannya; masing-masing dihentikan oleh amendemen yang akan dilanggarnya. Kebebasan adalah batasan bagi pemerintah.", facts: s => [["sedang rapat", `Amendemen ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]}`]] },
  people: { text: "Individu yang dilindungi Bill of Rights. Melalui Amendemen Keempat Belas, sebagian besar perlindungannya kini berlaku juga terhadap negara bagian.", facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: "Pemerintah tidak boleh mensponsori, mendanai, atau mengistimewakan agama. Tindakan pemerintah yang melewati tembok ini dibatalkan.", facts: () => [["kasus yang dibatalkan di sini", R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ["ujian saat ini", "sejarah dan tradisi (Kennedy, 2022)"]] },
  freeex: { text: "Pemerintah tidak boleh melarang pelaksanaan agama. Hukum netral yang berlaku bagi semua orang biasanya diizinkan (Smith); hukum yang menyasar suatu keyakinan, atau membebaninya tanpa alasan yang cukup kuat, tidak diizinkan.", facts: () => [["kasus yang dibatalkan di sini", R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: "Setiap kasus di tempat yang ditentukan Mahkamah: di tembok jika dibatalkan, di jalur jika tindakannya diizinkan.", facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: "Gerbang sekolah: siswa tidak “shed their constitutional rights” (melepaskan hak konstitusionalnya) saat melewatinya, tetapi di dalam, sekolah boleh membatasi ucapan yang secara substansial mengganggu sekolah.", facts: () => [['case', `Tinker v. Des Moines, ${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: "Siswa, sebagian mengenakan ban lengan hitam untuk memprotes Perang Vietnam. Ban lengan itu adalah ucapan simbolik, diam dan pasif: dilindungi.", facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', "gangguan yang substansial"]] },
  allspeech: { text: "Semua ucapan, dilindungi secara default. Di luar zona merah, pemerintah tidak boleh menghukum ucapan karena pesannya, seberapa pun menyinggungnya.", facts: () => [["juga tidak dilindungi", "ancaman nyata, kecabulan, pencemaran nama baik, kata-kata yang memancing perkelahian"]] },
  zone: { text: "Ucapan yang boleh dihukum pemerintah karena bahaya yang ditimbulkannya. Menurut uji clear-and-present-danger dalam Schenck, zonanya luas; menurut Brandenburg, zonanya hanya mencakup ucapan yang ditujukan untuk dan berpeluang menimbulkan tindakan melanggar hukum yang segera terjadi.", facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: "Empat jenis ucapan, ditempatkan menurut seberapa dekat dengan tindakan melanggar hukum saat ini. Seiring zona menyempit, tiga menjadi terlindungi; hanya menghasut massa untuk menyerang yang masih berada di dalam.", facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: "Publikasi: dari pers kepada pembaca.", facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: "Pembatasan terdahulu (prior restraint): perintah yang melarang penerbitan sebelumnya. Hal ini membawa praduga kuat bahwa perintah itu tidak sah secara konstitusional, dan pemerintah harus memikul beban berat untuk membenarkannya.", facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: "New York Times Co. v. United States: opini per curiam singkat Mahkamah memutuskan bahwa pemerintah tidak memenuhi beban pembuktiannya; penerbitan dilanjutkan.", facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: "Siapa yang diikat oleh hak itu (baris) dan di mana (kolom).", facts: () => [['rows', "federal; negara bagian dan lokal"], ['columns', "di rumah; di tempat umum"]] },
  gunright: { text: "Tempat Mahkamah menyatakan Amendemen Kedua berlaku, setiap blok naik pada tahun kasusnya.", facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : "belum ada"]]; } },
  gunlimits: { text: "Rahimi (2024) menguatkan undang-undang federal yang melucuti senjata orang yang berada di bawah perintah pembatasan kekerasan dalam rumah tangga: peraturan yang memiliki analogi historis tetap berlaku.", facts: () => [['case', "United States v. Rahimi, 2024"], ['vote', '8–1']] },
  guntime: { text: "Empat kasus yang menentukan Amendemen Kedua modern.", facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: "Mahkamah menimbang suatu kebebasan terhadap ketertiban dan keselamatan umum. Ke arah mana timbangan condong bergantung pada haknya, faktanya, dan zamannya.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: "Kebebasan individu.", facts: () => [["kasus yang dimenangkan di sini", M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: "Ketertiban dan keselamatan publik.", facts: () => [["kasus yang dimenangkan di sini", M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: "Kasus yang kini ada di timbangan, dijatuhkan ke sisi yang menang.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ["dipertaruhkan", k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: "Amendemen Keempat Belas, diratifikasi 1868: “nor shall any State deprive any person of life, liberty, or property, without due process of law.” Klausul yang menjadi jalan penerapan Bill of Rights kepada negara bagian.", facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: "Setiap hak dari tahun kasus yang menyatakannya mengikat negara bagian. Selektif: satu hak pada satu waktu, seiring munculnya kasus.", facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ["diinkorporasi (ditampilkan)", `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: "Hak yang tidak pernah diinkorporasi: hanya mengikat pemerintah nasional.", facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: "Sebuah perkara pidana, dari penggeledahan hingga hukuman. Pada setiap tahap, sebuah amendemen menjamin proses hukum yang semestinya.", facts: () => M.STAGES.map(st => [st.at, `Amendemen ${st.am}`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: "Tersangka, dengan bukti yang disita secara ilegal (dibuang: aturan pengecualian), peringatan Miranda (kartu biru) dan, saat persidangan, pengacara yang disediakan negara.", facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: "Hak konstitusional atas aborsi, dari Roe (1973) hingga Dobbs (2022): lebih tinggi di bawah kerangka trimester Roe, lebih rendah di bawah standar beban berlebihan (undue burden) Casey, yang memungkinkan lebih banyak regulasi.", facts: () => [['recognised', "Roe v. Wade, 1973, 7–2"], ['overruled', "Dobbs, 24 Juni 2022"]] },
  griswold: { text: "Griswold v. Connecticut (1965): hak privasi, yang melindungi penggunaan alat kontrasepsi oleh pasangan menikah. Dobbs tidak membatalkannya.", facts: () => [['year', '1965']] },
  privcases: { text: "Keempat kasus, berurutan.", facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: "Sejak Dobbs, setiap negara bagian memutuskan melalui undang-undang dan konstitusinya sendiri.", facts: () => [['states', '50']] },
  wall: { text: "“Separate but equal” (terpisah tetapi setara): segregasi menurut hukum, dikuatkan dalam Plessy v. Ferguson (1896) dan dibatalkan untuk sekolah negeri oleh Brown (1954).", facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ["Putusan Brown", B.vote]]; } },
  rooms: { text: "Dua sekolah untuk dua kelompok murid; setelah Brown, satu. Desegregasi berjalan lambat: “with all deliberate speed” (Brown II, 1955).", facts: () => [['pupils', '24'], ["Brown II", `${B.ii}`]] },
  movement: { text: "Sebuah gerakan sosial: pawai, boikot, aksi duduk, dan surat, yang memakai Amendemen Pertama untuk menuntut perlindungan yang setara.", facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: "Kongres mengubah tuntutan itu menjadi undang-undang: Civil Rights Act (1964), Voting Rights Act (1965), Title IX (1972).", facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: "Mahkamah Agung memutuskan apakah undang-undang itu konstitusional, dan sejauh mana jangkauannya.", facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: "Tuntutan (merah) bergerak ke Kongres dan keluar sebagai undang-undang (biru), untuk diuji di pengadilan.", facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: "Tonggak dari Bill of Rights hingga undang-undang hak sipil. Plessy, berwarna abu-abu, adalah langkah mundur.", facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: "Proklamasi Emansipasi (1 Januari 1863) membebaskan orang-orang yang diperbudak di negara-negara bagian yang memberontak; Amendemen Ketiga Belas (diratifikasi 6 Desember 1865) menghapus perbudakan di seluruh Amerika Serikat.", facts: () => [['proclamation', "1 Januari 1863"], ["Amandemen ke-13", "6 Desember 1865"]] },
  voters: { text: `Sebuah negara bagian hipotetis dengan ${M.GRID.w * M.GRID.h} daerah pemilihan kecil (precinct); precinct biru sebagian besar dihuni kelompok minoritas yang tinggal di sepanjang pita yang berkelok.`, facts: () => [["distrik biru", `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: "Satu distrik berisi 24 precinct: mula-mula kompak, lalu digambar mengikuti pita itu. Bentuk yang hanya dapat dijelaskan oleh ras adalah gerrymander rasial menurut Shaw v. Reno.", facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ["digambar berdasarkan ras", `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: "100 kursi dalam angkatan masuk sebuah fakultas kedokteran.", facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `UC Davis menyisihkan ${S.reserved} dari ${S.n} kursi untuk program penerimaan khusus. Bakke (1978) membatalkan kuota itu.`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ["dibatalkan", `${S.bakke}`]] },
  plus: { text: "Ras sebagai salah satu faktor di antara banyak faktor dalam penilaian tiap pelamar, yang diizinkan oleh Bakke dan Grutter, diakhiri untuk penerimaan perguruan tinggi oleh SFFA v. Harvard (2023).", facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `29 Juni ${S.sffa}`]] },
};
