// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, HX, SX } from './world.js';

const n = x => x.toLocaleString('en-US');
const pc = (x, d = 0) => `${(100 * x).toFixed(d)}%`;
const B = M.BILLS, V0 = M.VOTES[0], V1 = M.VOTES[1];
const H = M.HOUSE, S = M.SENATE, D = M.DISTRICTS;
const q = (text, by) => `<blockquote>“${text}”${by ? ` (${by})` : ''}</blockquote>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Interaksi antarcabang pemerintahan", sub: "Kongres, presiden, pengadilan, dan birokrasi",
    body: `
      <p class="lede">Konstitusi memberi setiap cabang kekuasaannya sendiri dan membuat masing-masing bergantung pada yang lain untuk menggunakannya.</p>
      <p>Gambar ini menunjukkan Kongres bekerja: ${H.seats} kursi House dan ${S.seats} kursi Senat, memberikan suara atas sebuah RUU (suaranya hipotetis). Kursi setiap anggota naik berwarna merah untuk setuju atau menjadi abu-abu untuk tidak setuju saat namanya dipanggil. Papan penghitungan menunjukkan batas yang harus dilampaui setiap pemungutan suara.</p>
      <p>Di House, RUU membutuhkan mayoritas: ${V0.house} suara setuju meloloskannya. Di Senat, ${V0.senate} suara setuju juga merupakan mayoritas, tetapi kurang dari ${S.cloture} yang dibutuhkan untuk mengakhiri debat. Sekelompok senator minoritas yang gigih dapat menghentikannya.</p>
      <p>Itulah isi bab ini secara ringkas: kekuasaan dibagi, dan aturan tiap lembaga menentukan apa yang dapat dilakukan lembaga lain. Bab ini mencakup Kongres (2.1–2.3), kepresidenan (2.4–2.7), pengadilan (2.8–2.11), dan birokrasi (2.12–2.14), lalu bagaimana keempatnya membuat kebijakan bersama (2.15). Ini unit terbesar dalam ujian AP: 25–36% dari nilai.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 32, dist: 56 }, lit: 'house', look: {}, scene: 'ch',
    fig: "Kongres memberikan suara",
  },
  {
    kicker: '2.1', title: "Kongres: Senat dan DPR", sub: "dua majelis, dirancang berbeda",
    body: `
      <p class="lede">Kongres bersifat <b>bikameral</b>: Senat mewakili negara bagian secara setara, House mewakili rakyat.</p>
      <p>Keduanya bertumpu pada <b>republikanisme</b>: kehendak rakyat sampai ke pemerintah melalui debat dan suara wakil-wakil yang mereka pilih.</p>
      <ul>
        <li><b>House of Representatives</b>: ${H.seats} anggota, kursi dibagi di antara negara bagian menurut jumlah penduduk setelah setiap sensus. Masa jabatan dua tahun; berusia minimal ${H.age} tahun dan ${H.cit} tahun menjadi warga negara. Setelah sensus 2020, setiap anggota mewakili rata-rata ${n(H.perSeat)} orang.</li>
        <li><b>Senat</b>: dua senator per negara bagian, total ${S.seats}. Masa jabatan enam tahun, berselang-seling sehingga sepertiganya dipilih setiap dua tahun; berusia minimal ${S.age} dan ${S.cit} tahun menjadi warga negara. Dipilih oleh badan legislatif negara bagian sampai Amendemen Ketujuh Belas (1913) menjadikan mereka dipilih langsung oleh rakyat.</li>
      </ul>
      <p>Setiap kamar memiliki kekuasaan sendiri. <b>House</b> mengajukan RUU pendapatan dan memakzulkan (mendakwa) pejabat dengan suara mayoritas. <b>Senat</b> mengadili pemakzulan (dua pertiga untuk menyatakan bersalah), memberikan <b>nasihat dan persetujuan</b> atas pengangkatan oleh presiden (mayoritas) dan atas perjanjian (dua pertiga senator yang hadir; presiden kemudian meratifikasi).</p>
      <p>Ukuran dan masa jabatan membentuk perilaku. Debat di House yang beranggotakan ${H.seats} orang lebih formal, dijalankan dengan aturan ketat dan kendali mayoritas; di Senat yang beranggotakan ${S.seats} orang lebih longgar, dan setiap senator punya lebih banyak kuasa untuk menunda. Setiap kursi House dipilih setiap dua tahun; hanya sepertiga Senat yang dipilih, sehingga Senat adalah badan yang <b>berkelanjutan</b>. Sistem dua partai membentuk keduanya.</p>
      <p><b>Kekuasaan yang disebutkan secara tegas</b> (enumerated powers) dalam Pasal I, Bagian 8, bersama <b>kekuasaan tersirat</b> dari klausul necessary and proper (<i>McCulloch v. Maryland</i>, Bab 1), memungkinkan Kongres menetapkan anggaran, memungut pajak, meminjam, dan mencetak uang; menyatakan perang dan mendanai angkatan bersenjata; menetapkan aturan naturalisasi; mengatur perdagangan antarnegara bagian; membentuk pengadilan federal di bawah Mahkamah Agung beserta yurisdiksinya; dan mengawasi cabang eksekutif serta lembaga-lembaganya.</p>`,
    cam: { target: [SX, 1.0, -1.6], az: 4, el: 28, dist: 30 }, lit: 'senate', look: {}, scene: 'ch',
    fig: "Senat",
  },
  {
    kicker: '2.2', title: "Komite dan pemimpin", sub: "tempat RUU disusun, dan tempat sebagian besar RUU gugur",
    body: `
      <p class="lede">Kedua kamar sengaja dirancang berbeda, dan perbedaan itu membentuk cara RUU menjadi undang-undang.</p>
      <p>Pemimpin menjalankan setiap kamar. <b>Speaker</b>, dipilih oleh mayoritas House, memimpin pekerjaan legislatifnya, bersama pemimpin mayoritas dan minoritas serta whip. Di Senat, wakil presiden memimpin tetapi hanya memberi suara untuk memutus seri; <b>pemimpin mayoritas</b> menyusun jadwal sidang paripurna.</p>
      <p>Kedua kamar menyerahkan RUU kepada <b>komite</b>, yang menggelar dengar pendapat, berdebat, dan <b>menyempurnakan (mark up)</b> RUU dengan revisi dan tambahan. Partai mayoritas memegang setiap ketua komite dan mayoritas kursi di hampir semua komite (komite etik dibagi sama rata). Jenisnya: <b>tetap</b> (permanen, menurut bidang, seperti Appropriations), <b>khusus</b> (sementara, sering bersifat penyelidikan), <b>gabungan</b> (anggota dari kedua kamar), dan <b>konferensi</b> (untuk menyatukan versi House dan Senat dari sebuah RUU).</p>
      <p>Komite adalah tempat sebagian besar RUU gugur. Pada Kongres ke-118 (2023–24), ${n(B[0].n)} RUU diajukan; komite melaporkan ${n(B[1].n)}; ${n(B[2].n)} lolos di kamar tempat RUU itu bermula; dan ${n(B[3].n)} undang-undang publik disahkan: ${pc(M.lawShare, 1)} dari RUU yang diajukan. (Jumlah berasal dari ringkasan kegiatan Congressional Record. Sebuah RUU bisa melewati satu tahap, jadi ini hanya hitungan, bukan satu kelompok RUU yang diikuti sepanjang proses.)</p>`,
    cam: { target: [ST.bill - 0.4, 1.6, 0.3], az: -4, el: 26, dist: 52 }, lit: 'reported', look: {}, scene: 'bill',
    fig: "Sedikit RUU yang menjadi undang-undang",
  },
  {
    kicker: '2.2', title: "Jalur sebuah RUU", sub: "Rules Committee, filibuster, dan cloture",
    body: `
      <p class="lede">Sebuah RUU harus disetujui kedua kamar dengan kata-kata yang sama persis; aturan tiap kamar menentukan seberapa sulitnya.</p>
      <p><b>Di DPR</b> (House), RUU yang dilaporkan oleh komite biasanya diteruskan ke <b>Komite Aturan</b> (Rules Committee), yang menulis aturan untuk debat di sidang paripurna: berapa lama, dan apakah amendemen diizinkan (aturan tertutup tidak mengizinkan satu pun). Partai mayoritas menguasai Komite Aturan, sehingga menguasai sidang paripurna. Untuk mempercepat debat, DPR dapat bersidang sebagai <b>Komite Seluruh Anggota</b> (Committee of the Whole). Semua RUU pendapatan harus dimulai di DPR. <b>Petisi pembebasan</b> (discharge petition) yang ditandatangani ${M.majority(H.seats)} anggota, yaitu mayoritas, dapat memaksa sebuah RUU keluar dari komite yang menahannya; hal ini jarang dilakukan.</p>
      <p><b>Di Senat</b>, debat tidak dibatasi. Seorang senator dapat terus berbicara untuk menunda pemungutan suara: ini disebut <b>filibuster</b>. Mengakhiri debat membutuhkan <b>kloter</b> (cloture), yang menurut Aturan XXII Senat memerlukan tiga perlima senator: ${S.cloture} dari ${S.seats}. Pada gambar, ${V0.senate} senator akan meloloskan RUU itu, tetapi tidak dapat membawanya ke pemungutan suara.</p>
      <p>RUU biasanya sampai ke sidang paripurna Senat melalui <b>persetujuan bulat</b> (unanimous consent): kesepakatan untuk melewati aturan yang dapat diblokir oleh satu senator mana pun. <b>Hold</b> adalah pemberitahuan seorang senator bahwa ia akan keberatan, yang menunda sebuah RUU atau pencalonan.</p>
      <p>Ambang 60 suara tidak lagi berlaku untuk pencalonan. Pada November 2013 Senat menurunkan kloter untuk pencalonan, kecuali untuk Mahkamah Agung, menjadi mayoritas sederhana; pada April 2017 hal yang sama dilakukan untuk pencalonan Mahkamah Agung. RUU <b>rekonsiliasi</b> anggaran memiliki debat terbatas, sehingga tidak dapat di-filibuster.</p>
      <p>Ketika kedua kamar meloloskan versi yang berbeda, sebuah <b>komite konferensi</b> (atau pertukaran amendemen) menetapkan satu naskah. Setelah itu naskah diserahkan kepada presiden.</p>`,
    cam: { target: [SX + 0.4, 1.4, -2.2], az: 8, el: 20, dist: 30 }, lit: 'stally', look: {}, scene: 'ch',
    fig: "Suara mayoritas, tetapi tanpa cloture",
  },
  {
    kicker: '2.2', title: "Kekuasaan atas anggaran", sub: "belanja wajib dan belanja diskresioner",
    body: `
      <p class="lede">Tidak ada uang yang boleh dibelanjakan kecuali Kongres mengalokasikannya; tetapi sebagian besar belanja tidak dipilih setiap tahun.</p>
      <p>Pada tahun fiskal 2024 pemerintah federal membelanjakan $${M.OUTLAYS.total} triliun (Congressional Budget Office):</p>
      <ul>
        <li><b>Belanja wajib</b>, $${M.OUTLAYS.mandatory} triliun (${pc(M.share('mandatory'))}): hak tunjangan (entitlement) seperti Social Security, Medicare, dan Medicaid, yang dibayarkan otomatis kepada semua orang yang memenuhi syarat menurut hukum yang berlaku. Mengubahnya memerlukan undang-undang baru.</li>
        <li><b>Belanja diskresioner</b>, $${M.OUTLAYS.discretionary} triliun (${pc(M.share('discretionary'))}): pertahanan, pendidikan, riset, dan lainnya, ditetapkan setiap tahun dalam ${M.APPROP.bills} RUU alokasi anggaran reguler.</li>
        <li><b>Bunga bersih</b> atas utang, $${M.OUTLAYS.interest.toFixed(2)} triliun (${pc(M.share('interest'))}).</li>
      </ul>
      <p>Seiring naiknya biaya entitlement, ruang untuk belanja diskresioner menyempit, kecuali pajak naik atau defisit membesar. Gambar ini membangun ulang tumpukan merah belanja diskresioner, seperti yang harus dilakukan Kongres setiap tahun. Jika alokasi anggaran berakhir, lembaga yang tidak didanai akan tutup; Kongres sering meloloskan <b>resolusi lanjutan</b> (continuing resolution) agar lembaga tetap didanai pada tingkat saat ini.</p>
      <p>Anggota Kongres memakai kewenangan anggaran untuk daerah pemilihan mereka. Belanja <b>pork barrel</b> (melalui <b>earmark</b>) mengarahkan dana ke proyek di daerah asal; <b>logrolling</b> adalah tukar-menukar suara: saya mendukung RUU-mu jika kamu mendukung RUU-ku.</p>`,
    cam: { target: [ST.budget, 2.0, 0], az: -8, el: 14, dist: 40 }, lit: 'disc', look: {}, scene: 'budget',
    fig: "Pengeluaran federal, 2024",
  },
  {
    kicker: '2.3', title: "Perilaku anggota Kongres", sub: "peran, partai, dan garis daerah pemilihan",
    body: `
      <p class="lede">Cara anggota Kongres memilih bergantung pada siapa yang mereka anggap diwakili, pada partai, dan pada daerah pemilihan yang memilih mereka.</p>
      <p>Tiga model perwakilan: seorang <b>delegasi</b> memilih sesuai keinginan konstituen; seorang <b>wali</b> (trustee) memakai penilaiannya sendiri tentang kepentingan publik; seorang <b>politico</b> berpindah di antara keduanya, tergantung isu dan seberapa besar para pemilih peduli.</p>
      <p>Kini partai memprediksi sebagian besar suara. <b>Polarisasi</b> yang meningkat menyisakan sedikit anggota di tengah dan membuat kompromi lebih sulit, sehingga <b>kebuntuan</b> (gridlock) umum terjadi, terutama dalam <b>pemerintahan terbelah</b> (divided government), ketika satu partai memegang kursi presiden dan partai lain menguasai setidaknya satu kamar. Pemerintahan terbelah mempertajam sikap partisan: anggota memilih menentang inisiatif dan calon yang diajukan presiden, terutama dari presiden <b>lame duck</b> (yang masa jabatannya akan berakhir).</p>
      <p>Daerah pemilihan DPR digambar ulang setelah setiap sensus, biasanya oleh badan legislatif negara bagian. Menggambarnya demi keuntungan partai disebut <b>gerrymandering</b>. Gambar ini (hipotetis) memiliki 50 pemilih, ${pc(M.RED.filter(Boolean).length / 50)} di antaranya merah, dan lima kursi:</p>
      <ul>
        <li>Daerah pemilihan yang kompak memberi merah ${M.seatsRed(0)} kursi dari 5.</li>
        <li><b>Cracking</b> memecah pemilih merah ke semua daerah, menjadi minoritas di tiap daerah: merah menang ${M.seatsRed(1)}.</li>
        <li><b>Packing</b> menjejalkan pemilih biru ke dua daerah yang mereka menangi dengan telak, sehingga suara mereka terbuang: merah menang ${M.seatsRed(2)} dengan ${pc(M.RED.filter(Boolean).length / 50)} dari seluruh suara.</li>
      </ul>
      <p>Daerah yang aman bagi satu partai membuat anggota bertanggung jawab kepada pemilih pemilihan pendahuluan, yang menambah polarisasi.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'lines', look: {}, scene: 'dist',
    fig: "Suara sama, kursi berbeda",
  },
  {
    kicker: '2.3', title: "Pembagian ulang distrik di pengadilan", sub: "<i>Baker v. Carr</i> (1962) dan <i>Shaw v. Reno</i> (1993)",
    body: `
      <p class="lede">Mahkamah telah memutuskan bahwa daerah pemilihan harus memiliki jumlah penduduk yang sama dan tidak boleh digambar terutama berdasarkan ras.</p>
      <p><b><i>Baker v. Carr</i> (1962).</b> Tennessee belum menggambar ulang daerah pemilihan legislatifnya sejak 1901, padahal penduduk telah pindah ke kota, sehingga satu suara di pedesaan bernilai jauh lebih besar daripada satu suara di perkotaan. Pengadilan sebelumnya menyebut ini <b>pertanyaan politik</b> (political question) yang menjadi urusan legislatif. Mahkamah memutuskan, 6–2, bahwa gugatan itu <b>dapat diadili</b> (justiciable): pengadilan boleh memeriksa gugatan atas pembagian kursi berdasarkan Klausul Perlindungan yang Setara dalam Amendemen Keempat Belas.</p>
      <p>Putusan-putusan berikutnya menetapkan aturan <b>satu orang, satu suara</b>: daerah pemilihan DPR dalam satu negara bagian harus setara jumlah penduduknya (<i>Wesberry v. Sanders</i>, 1964), begitu pula daerah pemilihan legislatif negara bagian (<i>Reynolds v. Sims</i>, 1964). Pada gambar, tinggi sebuah alas menunjukkan bobot satu suara: di daerah dengan ${D[3][4].size} pemilih, satu suara bernilai ${M.weight(3, 4).toFixed(1)} kali suara di daerah setara yang berisi 10 pemilih, dan ${(D[3][0].size / D[3][4].size).toFixed(1)} kali suara di daerah dengan ${D[3][0].size} pemilih.</p>
      <p><b><i>Shaw v. Reno</i> (1993).</b> North Carolina menggambar daerah pemilihan kongres kedua dengan mayoritas kulit hitam, yaitu daerah ke-12, sebuah pita panjang dan sempit di sepanjang jalan antarnegara bagian. Mahkamah memutuskan, 5–4, bahwa daerah yang bentuknya begitu tidak beraturan sehingga hanya dapat dijelaskan oleh ras tunduk pada <b>pengawasan ketat</b> (strict scrutiny) berdasarkan Klausul Perlindungan yang Setara. Rencana terakhir pada gambar membuat daerah-daerah yang setara, tetapi satu daerah berkelok-kelok untuk mengumpulkan kelompok merah: ${D[5][0].red} dari ${D[5][0].size} pemilihnya.</p>
      <p>Gerrymander partisan adalah soal lain: dalam <i>Rucho v. Common Cause</i> (2019) Mahkamah memutuskan, 5–4, bahwa gugatan atas gerrymandering partisan adalah pertanyaan politik di luar jangkauan pengadilan federal.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 6, el: 30, dist: 34 }, lit: 'seats', look: { legal: 1 }, scene: 'dist',
    fig: "Distrik yang setara dan tidak setara",
  },
  {
    kicker: '2.4', title: "Peran dan kekuasaan presiden", sub: "kekuasaan formal dan informal; veto",
    body: `
      <p class="lede">Pasal II memberikan “kekuasaan eksekutif” kepada seorang presiden, dan hanya mencantumkan beberapa kewenangan; sisanya tumbuh dalam praktik.</p>
      <p>Presiden menjalankan agenda kebijakan dengan bantuan wakil presiden, Kabinet, dan <b>Kantor Eksekutif Presiden</b>.</p>
      <p><b>Kewenangan formal</b> berasal dari Konstitusi: panglima tertinggi angkatan bersenjata; <b>veto</b>; pengampunan; membuat perjanjian (dengan persetujuan dua pertiga Senat); menunjuk duta besar, hakim, dan pejabat (dengan persetujuan Senat); menerima duta besar; melaporkan Keadaan Negara (State of the Union).</p>
      <p><b>Kewenangan informal</b> tidak tertulis: <b>perintah eksekutif</b> untuk mengelola cabang eksekutif (tersirat dari kekuasaan eksekutif atau didelegasikan oleh Kongres), <b>perjanjian eksekutif</b> dengan negara lain (kebijakan luar negeri tanpa traktat), <b>pernyataan penandatanganan</b> (signing statements) yang menjelaskan cara presiden menafsirkan suatu undang-undang, dan persuasi: tawar-menawar dengan Kongres dan imbauan kepada publik.</p>
      <p>Gambar ini mengikuti sebuah RUU hingga ke meja presiden. Menurut Pasal I, Bagian 7, presiden punya ${M.DESK.days} hari, tidak termasuk hari Minggu, untuk bertindak:</p>
      <ul>
        <li>Menandatanganinya, dan RUU itu menjadi undang-undang.</li>
        <li><b>Memveto</b>-nya: mengembalikannya ke Kongres disertai keberatan. Kongres dapat membatalkan veto (2.5).</li>
        <li>Tidak berbuat apa-apa selagi Kongres bersidang: setelah ${M.DESK.days} hari RUU itu menjadi undang-undang tanpa tanda tangan.</li>
        <li>Tidak berbuat apa-apa ketika Kongres telah menunda sidang sehingga RUU tidak dapat dikembalikan: RUU itu gugur. Itu disebut <b>veto kantong</b> (pocket veto), dan tidak dapat dibatalkan.</li>
      </ul>`,
    cam: { target: [ST.desk, 1.2, 0], az: 0, el: 20, dist: 38 }, lit: 'calendar', look: {}, scene: 'desk',
    fig: "Empat akhir nasib sebuah RUU",
  },
  {
    kicker: '2.5', title: "Pengawasan terhadap kepresidenan", sub: "pembatalan veto, konfirmasi, pemakzulan",
    body: `
      <p class="lede">Kongres dapat membatalkan veto, menolak calon pejabat atau perjanjian, menahan dana, dan pada akhirnya memberhentikan presiden.</p>
      <p>Untuk <b>mengesampingkan</b> (override) sebuah veto, setiap majelis harus kembali meloloskan RUU itu dengan dua pertiga suara dari anggota yang hadir dan memberikan suara: ${M.OVR.house} anggota DPR dan ${M.OVR.senate} senator jika semuanya memberikan suara. Pada gambar (hipotetis), DPR memenuhi batas itu dengan ${V1.house}, tetapi ${V1.senate} senator belum cukup, sehingga veto tetap berlaku. Override jarang terjadi: kurang dari satu dari dua puluh veto sejak 1789 yang berhasil dikesampingkan.</p>
      <ul>
        <li><b>Konfirmasi Senat</b> atas anggota Kabinet, duta besar, sejumlah jabatan di Kantor Eksekutif, dan hakim federal: pengawasan yang dapat memicu konflik mengenai siapa yang dipilih presiden. Pengaruh presiden yang paling lama bertahan adalah hakim dengan masa jabatan seumur hidup.</li>
        <li>Senat meratifikasi atau menolak perjanjian.</li>
        <li>Kongres mengendalikan anggaran dan menyelidiki cabang eksekutif melalui dengar pendapat pengawasan.</li>
        <li><b>War Powers Resolution</b> (1973) mewajibkan presiden memberi tahu Kongres dalam 48 jam setelah mengirim pasukan ke wilayah pertempuran, dan menarik mereka dalam 60 hari (ditambah 30 hari untuk penarikan) tanpa persetujuan Kongres.</li>
        <li><b>Pemakzulan (impeachment)</b>: DPR memakzulkan dengan suara mayoritas; Senat memvonis dan memberhentikan dengan dua pertiga suara anggota yang hadir. Hingga 2021 DPR memakzulkan tiga presiden (Andrew Johnson, Bill Clinton, Donald Trump dua kali); Senat tidak memvonis satu pun. Richard Nixon mengundurkan diri pada 1974 sebelum DPR memberikan suara.</li>
      </ul>
      <p>Ketika agenda presiden bertentangan dengan Kongres, presiden beralih ke perintah eksekutif dan arahan kepada birokrasi. Pengadilan juga mengawasi hal itu: pengadilan dapat menyatakan tindakan eksekutif inkonstitusional atau melampaui hukum.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 30, dist: 56 }, lit: 'stally', look: { ovr: 1 }, scene: 'ch',
    fig: "Pembatalan veto gagal",
  },
  {
    kicker: '2.6', title: "Perluasan kekuasaan presiden", sub: "Federalist No. 70 dan jalur sepihak",
    body: `
      <p class="lede">Hamilton membela eksekutif tunggal yang bertenaga; para presiden sesudahnya meregangkan tenaga itu.</p>
      ${q("Energy in the Executive is a leading character in the definition of good government.", "Federalist No. 70")}
      ${q("It is essential to the protection of the community against foreign attacks; it is not less essential to the steady administration of the laws; to the protection of property against those irregular and high-handed combinations which sometimes interrupt the ordinary course of justice; to the security of liberty against the enterprises and assaults of ambition, of faction, and of anarchy.", "Federalist No. 70")}
      ${q("The ingredients which constitute energy in the Executive are, first, unity; secondly, duration; thirdly, an adequate provision for its support; fourthly, competent powers.", "Federalist No. 70")}
      <p>Argumen Hamilton: satu orang bertindak dengan “decision, activity, secrecy, and despatch” (keputusan, kegiatan, kerahasiaan, dan kecepatan), dan satu orang dapat dimintai pertanggungjawaban, sedangkan dewan akan “conceal faults and destroy responsibility” (menyembunyikan kesalahan dan menghancurkan tanggung jawab). Kaum Anti-Federalis takut eksekutif tunggal akan menjadi raja.</p>
      <p>Para presiden memperluas jabatan itu lewat jalur yang tidak memerlukan suara Kongres. Gambar ini membandingkan <b>perjanjian (treaty)</b>, yang menunggu di gerbang untuk ${M.TREATY} senator, dengan <b>perjanjian eksekutif</b> dan <b>perintah eksekutif</b>, yang langsung lewat. Perjanjian eksekutif kini jauh lebih banyak daripada treaty. Presiden juga mengklaim kekuasaan perang yang luas dan memakai signing statement.</p>
      <p>Batasannya tetap ada: pengadilan dapat membatalkan perintah; Kongres dapat mengesampingkannya lewat undang-undang atau menolak dana; presiden berikutnya dapat mencabutnya. <b>Amendemen Kedua Puluh Dua</b> (${M.AMEND22.year}) membatasi presiden pada ${M.AMEND22.terms} masa jabatan hasil pemilihan, dan paling lama ${M.AMEND22.years} tahun menjabat: tanda kekhawatiran atas membesarnya jabatan itu. Perdebatan berlanjut antara pandangan terbatas (William Howard Taft: presiden hanya boleh memakai kekuasaan yang diberikan Konstitusi atau undang-undang, secara tegas atau melalui implikasi yang wajar) dan pandangan luas (Theodore Roosevelt: presiden boleh melakukan apa pun yang dibutuhkan kepentingan umum selama tidak dilarang hukum).</p>`,
    cam: { target: [ST.routes, 0.6, 0.3], az: 0, el: 38, dist: 46 }, lit: 'direct', look: {}, scene: 'routes',
    fig: "Melalui Senat, atau melewatinya",
  },
  {
    kicker: '2.7', title: "Komunikasi presiden", sub: "bully pulpit",
    body: `
      <p class="lede">Presiden memimpin dengan membujuk publik, yang kemudian menekan Kongres.</p>
      <p>Theodore Roosevelt menyebut jabatan itu <b>bully pulpit</b>: mimbar tempat presiden dapat berbicara kepada seluruh negeri sekaligus. Melangkahi Kongres dan langsung menuju publik, sehingga para pemilih menelepon dan menulis kepada wakil mereka, disebut <b>going public</b>. Pada gambar, pesan presiden menyebar di tengah publik, dan tekanan mengalir ke Kongres.</p>
      <p>Konstitusi mewajibkan satu pesan: presiden “shall from time to time give to the Congress Information of the State of the Union.” Pidato tahunan <b>State of the Union</b> kini memaparkan agenda presiden di hadapan Kongres dan khalayak nasional.</p>
      <p>Teknologi mengubah mimbar itu: radio (fireside chats Franklin Roosevelt), lalu televisi, lalu internet dan media sosial, yang memungkinkan presiden menanggapi peristiwa dalam hitungan menit dan menjangkau pendukung secara langsung, tanpa pers yang menentukan apa yang diberitakan. State of the Union dan bully pulpit adalah alat <b>penetapan agenda</b>: keduanya memberi tahu publik isu mana yang paling penting.</p>`,
    cam: { target: [ST.pulpit, 1.0, 0], az: 0, el: 32, dist: 40 }, lit: 'public', look: {}, scene: 'pulpit',
    fig: "Going public",
  },
  {
    kicker: '2.8', title: "Cabang yudikatif", sub: "Federalist No. 78 dan <i>Marbury v. Madison</i> (1803)",
    body: `
      <p class="lede">Hakim federal menjabat selama berkelakuan baik dan memutuskan apakah undang-undang sesuai dengan Konstitusi: <b>peninjauan yudisial (judicial review)</b>.</p>
      <p>Pasal III membentuk satu Mahkamah Agung dan pengadilan-pengadilan lebih rendah yang dipilih Kongres untuk dibentuk; para hakim “hold their Offices during good Behaviour,” pada dasarnya seumur hidup. Dalam Federalist No. 78 Hamilton membela keduanya:</p>
      ${q("Whoever attentively considers the different departments of power must perceive, that, in a government in which they are separated from each other, the judiciary, from the nature of its functions, will always be the least dangerous to the political rights of the Constitution; because it will be least in a capacity to annoy or injure them.", "Federalist No. 78")}
      ${q("It may truly be said to have neither FORCE nor WILL, but merely judgment.", "Federalist No. 78")}
      <p>Karena itu pengadilan harus menyatakan tindakan yang bertentangan dengan Konstitusi batal: “No legislative act, therefore, contrary to the Constitution, can be valid.” Independensi, melalui masa jabatan tetap, memungkinkan hakim melakukannya.</p>
      <p><b><i>Marbury v. Madison</i> (1803).</b> Surat pengangkatan William Marbury sebagai hakim perdamaian tidak pernah diserahkan, dan ia meminta Mahkamah Agung memerintahkannya. Ketua Mahkamah John Marshall memutuskan bahwa Marbury berhak atas surat itu, tetapi Section 13 dari Judiciary Act of 1789, yang memungkinkannya menggugat langsung ke Mahkamah Agung, secara inkonstitusional memperluas yurisdiksi asli Mahkamah. Mahkamah membatalkannya: penggunaan pertama peninjauan yudisial terhadap undang-undang Kongres.</p>
      ${q("It is emphatically the province and duty of the judicial department to say what the law is.", "<i>Marbury v. Madison</i>")}`,
    cam: { target: [ST.review, 1.1, 0], az: 24, el: 16, dist: 36 }, lit: 'gauge', look: {}, scene: 'review',
    fig: "Peninjauan yudisial",
  },
  {
    kicker: '2.9', title: "Peran cabang yudikatif", sub: "pengadilan dan peran preseden",
    body: `
      <p class="lede">Pengadilan memutus perkara dengan mengikuti preseden; hakim baru dapat mengubah preseden mana yang tetap berlaku.</p>
      <p>Pengadilan federal membentuk piramida (uscourts.gov): ${M.COURTS.district} <b>pengadilan distrik</b> mengadili perkara (yurisdiksi asli); ${M.COURTS.appeals} <b>pengadilan banding</b>, ${M.COURTS.regional} sirkuit regional dan Federal Circuit, mengadili banding; <b>Mahkamah Agung</b> memiliki yurisdiksi asli dalam beberapa perkara (seperti sengketa antarnegara bagian) dan yurisdiksi banding atas sisanya.</p>
      <p>Sebagian besar perkara sampai ke Mahkamah lewat petisi <b>writ of certiorari</b>. Para hakim menerima ribuan petisi per tahun dan mengabulkan sedikit, belakangan sekitar 60 perkara per masa sidang; menurut <b>rule of four</b>, suara empat hakim mengabulkan peninjauan.</p>
      <p>Berdasarkan <b>stare decisis</b> (“biarkan putusan tetap berlaku”), pengadilan mengikuti <b>preseden</b>, yaitu putusan terdahulu dalam perkara dengan fakta serupa, yang membuat hukum dapat diprediksi dan mendasarkan putusan pada hukum, bukan preferensi. Ketika pengangkatan oleh presiden mengubah komposisi ideologis Mahkamah, Mahkamah menetapkan preseden baru atau menolak yang lama: <i>Brown v. Board of Education</i> (1954) menolak <i>Plessy v. Ferguson</i>; <i>Dobbs v. Jackson</i> (2022) membatalkan <i>Roe v. Wade</i>; <i>Loper Bright</i> (2024) membatalkan <i>Chevron</i> (2.13).</p>`,
    cam: { target: [ST.courts, 1.0, 0.2], az: -4, el: 26, dist: 38 }, lit: 'district', look: {}, scene: 'courts',
    fig: "Pengadilan federal",
  },
  {
    kicker: '2.10', title: "Mahkamah Agung beraksi", sub: "masa jabatan seumur hidup, opini, dan kontroversi",
    body: `
      <p class="lede">Masa jabatan seumur hidup memungkinkan Mahkamah Agung memutus bertentangan dengan suasana politik saat itu, dan independensi itu memicu perdebatan tentang kekuasaannya.</p>
      <p>Gambar ini mengikuti satu kasus menaiki piramida. Di puncak, ${M.COURTS.cert} hakim agung memberikan suara untuk memeriksanya, lalu seluruh ${M.COURTS.justices} hakim memutuskan (hipotetis ${M.DECISION.majority}–${M.DECISION.dissent}).</p>
      <ul>
        <li><b>Pendapat mayoritas</b> menyatakan putusan dan alasannya: pendapat ini mengikat sebagai preseden.</li>
        <li><b>Pendapat sependapat (concurring opinion)</b> setuju dengan hasilnya karena alasan lain atau tambahan.</li>
        <li><b>Pendapat berbeda (dissenting opinion)</b> tidak setuju; pendapat ini dapat meyakinkan Mahkamah di kemudian hari.</li>
      </ul>
      <p>Para hakim agung tidak pernah berhadapan dengan pemilih, sehingga Mahkamah dapat menjatuhkan putusan yang kontroversial atau tidak populer: mengakhiri segregasi sekolah dalam <i>Brown v. Board of Education</i> (1954), atau membatalkan <i>Roe v. Wade</i> dalam <i>Dobbs</i> (2022). Pendukung melihat independensi melindungi hak dari kehendak mayoritas; pengkritik melihat hakim yang tidak dipilih membatalkan cabang-cabang yang dipilih. Bagaimanapun, perdebatannya menyangkut kekuasaan Mahkamah.</p>
      <p>Karena hakim agung menjabat seumur hidup, komposisi Mahkamah berubah hanya ketika ada kursi yang kosong. Setiap pengangkatan dapat menggeser putusan-putusannya selama puluhan tahun, itulah sebabnya pencalonan memicu pertarungan sengit.</p>
`,
    cam: { target: [ST.courts, 1.2, -1.0], az: 0, el: 28, dist: 30 }, lit: 'justices', look: {}, scene: 'courts',
    fig: "Empat untuk menerima perkara, mayoritas untuk memutuskan",
  },
  {
    kicker: '2.11', title: "Pengawasan terhadap cabang yudikatif", sub: "pengangkatan, undang-undang, amendemen, penegakan",
    body: `
      <p class="lede">Peninjauan yudisial memicu perdebatan tentang seberapa jauh pengadilan boleh bertindak, dan cabang-cabang lain dapat membatasinya.</p>
      <p><b>Aktivisme yudisial</b> berpendapat bahwa peninjauan yudisial memungkinkan pengadilan membatalkan preseden dan menyatakan tindakan legislatif atau eksekutif tidak sah. <b>Pengekangan yudisial</b> berpendapat bahwa peninjauan harus tetap dalam batas konstitusi dan preseden perkara yang ada, dengan menghormati cabang-cabang yang dipilih. Kedua sebutan ini dapat cocok untuk putusan dari ideologi apa pun.</p>
      <p>Cabang-cabang lain memengaruhi pengadilan melalui siapa yang duduk di dalamnya, perkara apa yang boleh diperiksa, dan apakah putusan dilaksanakan:</p>
      <ul>
        <li><b>Pengangkatan dan konfirmasi.</b> Presiden mencalonkan; Senat mengonfirmasi dengan suara mayoritas. Sejak 2017, itu termasuk mengakhiri debat atas calon hakim agung.</li>
        <li><b>Legislasi.</b> Ketika Mahkamah menafsirkan suatu undang-undang, Kongres dapat mengubah undang-undang itu. Setelah <i>Ledbetter v. Goodyear</i> (2007) membatasi gugatan diskriminasi upah, Kongres mengesahkan Lilly Ledbetter Fair Pay Act (2009).</li>
        <li><b>Amendemen konstitusi</b> dapat membalikkan putusan konstitusional (Amendemen Keenam Belas membolehkan pajak penghasilan yang dibatalkan Mahkamah pada 1895).</li>
        <li><b>Yurisdiksi dan struktur.</b> Kongres dapat mengesahkan undang-undang yang mencabut yurisdiksi banding Mahkamah atas jenis perkara tertentu; Kongres menetapkan jumlah hakim agung (sembilan sejak 1869; rencana Franklin Roosevelt tahun 1937 untuk menambahnya gagal) dan membentuk pengadilan tingkat bawah.</li>
        <li><b>Pemakzulan</b> hakim oleh DPR (House) dan pemberhentian oleh Senat: jarang terjadi.</li>
        <li><b>Penegakan.</b> Pengadilan bergantung pada eksekutif untuk melaksanakan putusannya; Federalist No. 78 menyatakan bahwa cabang yudikatif “must ultimately depend upon the aid of the executive arm even for the efficacy of its judgments.” Presiden atau negara bagian dapat menunda pelaksanaan suatu putusan.</li>
      </ul>
      <p>Panah yang menyala adalah pengawasan terhadap pengadilan. Panah lainnya dalam gambar menghubungkan Kongres, presiden, pengadilan, dan birokrasi.</p>
`,
    cam: { target: [ST.checks, 0.6, -0.8], az: 0, el: 46, dist: 48 }, lit: 'oncourt', look: { chk: 3 }, scene: 'checks',
    fig: "Pengawasan terhadap pengadilan",
  },
  {
    kicker: '2.12', title: "Birokrasi", sub: "lembaga, pegawai negeri sipil, dan segitiga besi",
    body: `
      <p class="lede">Birokrasi federal melaksanakan undang-undang: menyusun dan menegakkan peraturan, menjatuhkan denda, dan memberi kesaksian di hadapan Kongres.</p>
      <p>Birokrasi terdiri atas ${M.DEPTS} <b>departemen</b> kabinet (Luar Negeri, Pertahanan, Keuangan, dan lainnya), <b>lembaga regulasi independen</b> (seperti Securities and Exchange Commission), <b>korporasi pemerintah</b> (seperti Postal Service) dan lembaga lainnya.</p>
      <p>Sebagian besar pegawai dipekerjakan berdasarkan prestasi, bukan partai. <b>Pendleton Act</b> (1883), yang disahkan setelah seorang pencari jabatan yang kecewa membunuh Presiden Garfield, mulai menggantikan <b>sistem spoils</b> (jabatan sebagai hadiah kesetiaan partai) dengan <b>pegawai negeri sipil</b> yang dipilih lewat ujian. <b>Sistem merit</b> merekrut dan mempromosikan berdasarkan profesionalisme, spesialisasi, dan netralitas, bukan <b>patronase</b> politik.</p>
      <p>Kebijakan sering dibuat dalam sebuah <b>segitiga besi</b>: komite kongres, lembaga, dan kelompok kepentingan yang saling melayani. Komite memberi lembaga dana dan wewenang; lembaga menyusun aturan yang disukai kelompok kepentingan; kelompok memberi anggota Kongres dukungan kampanye. Setiap aliran merah dalam gambar punya aliran biru yang kembali. Untuk kebijakan pertanian, segitiganya adalah komite pertanian, Departemen Pertanian, dan kelompok petani.</p>
      <p><b>Jaringan isu</b> (lingkaran abu-abu) lebih longgar: koalisi sementara yang terdiri atas pakar, pegiat, jurnalis, dan pejabat yang terbentuk untuk memajukan suatu isu bersama.</p>
`,
    cam: { target: [ST.tri, 0.4, 0.4], az: 0, el: 40, dist: 40 }, lit: 'flows', look: {}, scene: 'tri',
    fig: "Segitiga besi",
  },
  {
    kicker: '2.13', title: "Wewenang diskresioner dan penyusunan peraturan", sub: "dari kata-kata undang-undang menjadi aturan; <i>Loper Bright</i> (2024)",
    body: `
      <p class="lede">Kongres menulis undang-undang yang luas dan menyerahkan rinciannya kepada lembaga: <b>wewenang diskresioner</b>.</p>
      <p>Suatu undang-undang dapat meminta lembaga menetapkan batas “aman” atau tarif “wajar”. Lembaga mengubahnya menjadi <b>peraturan</b> yang berkekuatan hukum. Berdasarkan Administrative Procedure Act (1946), sebagian besar aturan mengikuti <b>pemberitahuan dan komentar</b>, seperti dalam gambar:</p>
      <ol>
        <li>Kongres mengesahkan undang-undang yang mendelegasikan wewenang.</li>
        <li>Lembaga menyusun rancangan aturan.</li>
        <li>Lembaga menerbitkan rancangan aturan itu di <b>Federal Register</b>.</li>
        <li>Siapa pun boleh berkomentar: bisnis, kelompok kepentingan, warga.</li>
        <li>Lembaga menerbitkan aturan akhir dan menjawab komentar yang penting.</li>
        <li>Pihak yang terdampak dapat menggugatnya di pengadilan.</li>
      </ol>
      <p>Lembaga yang memakai diskresi yang didelegasikan dengan cara ini mencakup Departemen Keamanan Dalam Negeri, Transportasi, Urusan Veteran, dan Pendidikan, Environmental Protection Agency (standar kualitas udara berdasarkan Clean Air Act), Federal Election Commission, dan Securities and Exchange Commission.</p>
      <p>Selama empat puluh tahun pengadilan menghormati penafsiran wajar suatu lembaga atas undang-undang yang ambigu (<i>Chevron v. NRDC</i>, 1984). Dalam <i>Loper Bright Enterprises v. Raimondo</i> (2024) Mahkamah membatalkan <i>Chevron</i>: hakim harus memakai penilaian independennya sendiri untuk menentukan apakah lembaga bertindak dalam batas wewenang undang-undang, meskipun mereka boleh mempertimbangkan pandangan lembaga. Aturan lembaga kini menghadapi peninjauan yang lebih ketat di pengadilan.</p>
`,
    cam: { target: [ST.rules, 0.6, 0.2], az: 0, el: 28, dist: 48 }, lit: 'court2', look: {}, scene: 'rules',
    fig: "Pemberitahuan dan tanggapan publik",
  },
  {
    kicker: '2.14', title: "Meminta pertanggungjawaban birokrasi", sub: "pengawasan, anggaran, dan presiden",
    body: `
      <p class="lede">Pejabat yang tidak dipilih bertanggung jawab kepada Kongres, presiden, dan pengadilan.</p>
      <p><b>Kongres</b>:</p>
      <ul>
        <li><b>Pengawasan (oversight)</b>, untuk memastikan undang-undang dilaksanakan sebagaimana dimaksud: peninjauan, pemantauan, dan supervisi lembaga, serta penyelidikan dan dengar pendapat komite tempat pejabat memberi kesaksian. Pengawasan juga memeriksa penggunaan kekuasaan eksekutif oleh presiden.</li>
        <li><b>Kekuasaan anggaran</b>: alokasi dana dapat menambah, memotong, atau melarang pengeluaran suatu lembaga.</li>
        <li>Legislasi baru dapat menulis ulang wewenang lembaga; Senat mengonfirmasi pejabat tertingginya; Congressional Review Act (1996) memungkinkan Kongres membatalkan aturan baru melalui resolusi bersama.</li>
      </ul>
      <p><b>Presiden</b> mengangkat kepala lembaga, dapat memberhentikan banyak dari mereka, mengarahkan lembaga melalui perintah eksekutif, dan mengajukan anggaran mereka lewat Office of Management and Budget; ideologi dan pengaruh presiden membentuk cara lembaga mengejar tujuan pemerintahan.</p>
      <p><b>Pemantauan kepatuhan</b> memeriksa bahwa dana dipakai dengan benar dan peraturan ditaati; hal ini juga dapat memperlambat pelaksanaan suatu kebijakan.</p>
      <p><b>Pengadilan</b> memeriksa gugatan terhadap aturan dan tindakan penegakan, dan sejak <i>Loper Bright</i> menentukan sendiri makna undang-undang.</p>
      <p>Pengawasan-pengawasan ini dapat saling bertentangan. Presiden mungkin mendorong lembaga bertindak sementara sebuah komite menentangnya, dan lembaga, yang bertanggung jawab kepada keduanya, mungkin condong pada pihak yang mengendalikan anggarannya.</p>
`,
    cam: { target: [ST.checks, 0.6, 0.6], az: 0, el: 48, dist: 48 }, lit: 'onbureau', look: { chk: 4 }, scene: 'checks',
    fig: "Akuntabilitas",
  },
  {
    kicker: '2.15', title: "Kebijakan dan cabang-cabang pemerintahan", sub: "bagaimana keempatnya menyusun kebijakan bersama",
    body: `      <p class="lede">Tidak ada cabang pemerintahan yang membuat kebijakan sendirian: setiap langkah bisa dihalangi, diubah, atau ditunda oleh cabang lain.</p>
      <p>Sebuah gagasan kebijakan harus lolos di kedua kamar (2.1–2.3), bertahan dari veto presiden (2.4–2.5), dijalankan oleh lembaga yang punya diskresinya sendiri (2.12–2.14), dan tahan terhadap peninjauan di pengadilan (2.8–2.11). Gambar menunjukkan semua pengawasan sekaligus; panah yang menyala adalah pengawasan terhadap Kongres.</p>
      <p>Pembagian kekuasaan di antara cabang-cabang pemerintahan memberi kelompok kepentingan, negara bagian, dan warga <b>banyak titik akses</b> untuk memengaruhi kebijakan (melobi Kongres, mengajukan petisi ke lembaga, menggugat di pengadilan) dan membatasi apa yang dapat dilakukan masing-masing cabang. Meminta pertanggungjawaban birokrasi juga sulit karena alasan yang sama: Kongres, presiden, dan pengadilan masing-masing menariknya ke tujuan mereka sendiri.</p>
      <p>Struktur ini menghasilkan dampak yang dapat diperkirakan:</p>
      <ul>
        <li><b>Pemerintahan terbelah</b> membuat kebuntuan lebih mungkin terjadi: lebih sedikit undang-undang besar, serta perdebatan yang lebih panjang soal pencalonan dan anggaran. Hal ini juga bisa memaksa adanya kompromi.</li>
        <li>Ketika Kongres tidak bisa bertindak, presiden beralih ke perintah eksekutif dan lembaga ke peraturan, yang dapat dibatalkan oleh presiden berikutnya atau pengadilan.</li>
        <li>Masa jabatan yang berbeda memberi cakrawala yang berbeda: DPR menghadapi pemilih setiap 2 tahun, presiden setiap 4 tahun (paling banyak dua kali), senator setiap 6 tahun, dan hakim tidak pernah.</li>
        <li>Pengadilan menyelesaikan konflik antarcabang, tetapi hanya dalam perkara yang diajukan kepadanya.</li>
      </ul>
      <p>Dalam ujian, jelaskan suatu interaksi sebagai sebab dan akibatnya: sebutkan kekuasaannya, cabang yang memegangnya, dan bagaimana kekuasaan itu membatasi cabang lain.</p>`,
    cam: { target: [ST.checks, 0.6, 0], az: 0, el: 52, dist: 52 }, lit: 'oncong', look: { chk: 2 }, scene: 'checks',
    fig: "Semua mekanisme pengawasan sekaligus",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const u = (s, k) => M.uOf(s, k);
const roll = (s, k, m) => { const t = M.tally(k, m, u(s, 'ch')); return [['yeas', `${t.yea}`], ['nays', `${t.nay}`]]; };
const plan = s => { const a = M.distAt(u(s, 'dist'), 0), b = M.distAt(u(s, 'dist'), 1); return [a, b]; };
const desk = s => M.deskAt(u(s, 'desk'));
export const PLATES = {
  house: { text: `DPR: ${H.seats} anggota, kursi dibagi antarnegara bagian menurut jumlah penduduk setelah setiap sensus. Masa jabatan dua tahun; setiap anggota menghadapi pemilih setiap November berselang. Kursi naik berwarna merah untuk setuju, abu-abu untuk menolak, saat pemanggilan suara berlangsung.`, facts: s => [['members', `${H.seats}`], ["mayoritas (semua yang memilih)", `${M.majority(H.seats)}`], ["distrik rata-rata", `${n(H.perSeat)} people`], ...roll(s, 0, 0)] },
  senate: { text: `Senat: dua senator per negara bagian, masa jabatan enam tahun, sepertiganya dipilih setiap dua tahun. Debat tanpa batas: untuk mengakhirinya diperlukan cloture, tiga perlima dari para senator.`, facts: s => [['senators', `${S.seats}`], ['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ...roll(s, 1, 0)] },
  htally: { text: "Suara setuju (merah) dan menolak (abu-abu) di DPR terhadap garis yang harus dicapai: mayoritas untuk sebuah RUU, dua pertiga untuk membatalkan veto.", facts: () => [['majority', `${M.majority(H.seats)}`], ['two-thirds', `${M.OVR.house}`], ["suara hipotetis", `${V0.house} untuk RUU, ${V1.house} untuk membatalkan veto`]] },
  stally: { text: "Suara setuju dan menolak di Senat. Untuk RUU, mayoritas saja tidak cukup: tanpa 60 suara untuk cloture, filibuster menghentikannya. Untuk membatalkan veto, 67.", facts: () => [['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ['two-thirds', `${M.OVR.senate}`], ["suara hipotetis", `${V0.senate} untuk RUU, ${V1.senate} untuk membatalkan veto`]] },
  introduced: { text: "Setiap RUU yang diajukan pada Kongres ke-118 (2023–24), satu blok per seratus. Setiap anggota boleh mengajukan RUU; sebagian besar tidak pernah ditindaklanjuti.", facts: () => [['bills', n(B[0].n)], ['blocks', `${M.BLOCKS[0]}`]] },
  reported: { text: "RUU yang dilaporkan oleh komite: dikirim ke sidang paripurna setelah dengar pendapat dan markup. Komite adalah tempat sebagian besar RUU gugur.", facts: () => [['reported', n(B[1].n)], ["dari yang diajukan", pc(B[1].n / B[0].n, 1)]] },
  passed: { text: "RUU yang disahkan oleh kamar tempat RUU itu bermula. Setelah itu RUU harus lolos di kamar lainnya dengan kata-kata yang sama.", facts: () => [['passed', n(B[2].n)], ["dari yang diajukan", pc(B[2].n / B[0].n, 1)]] },
  law: { text: "Undang-undang publik yang diundangkan oleh Kongres ke-118: ditandatangani presiden, atau lolos setelah veto dibatalkan.", facts: () => [["undang-undang publik", n(B[3].n)], ["dari RUU yang diajukan", pc(M.lawShare, 1)]] },
  path: { text: "Pengajuan, komite, sidang paripurna di setiap kamar, konferensi jika versinya berbeda, lalu presiden.", facts: () => B.map(b => [b.name, n(b.n)]) },
  mand: { text: "Belanja wajib: dibayarkan kepada semua orang yang memenuhi syarat menurut undang-undang yang ada, tanpa pemungutan suara tahunan. Bagian terbesarnya adalah Social Security, Medicare, dan Medicaid.", facts: () => [["tahun fiskal 2024", `$${M.OUTLAYS.mandatory} triliun`], ['share', pc(M.share('mandatory'))]] },
  disc: { text: `Belanja diskresioner: ditetapkan setiap tahun dalam ${M.APPROP.bills} RUU apropriasi reguler. Dibangun ulang dalam gambar sebagaimana Kongres harus membangunnya ulang setiap tahun.`, facts: () => [["tahun fiskal 2024", `$${M.OUTLAYS.discretionary} triliun`], ['share', pc(M.share('discretionary'))]] },
  interest: { text: "Bunga bersih utang federal: harus dibayar apa pun keputusan Kongres.", facts: () => [["tahun fiskal 2024", `$${M.OUTLAYS.interest.toFixed(3)} triliun`], ['share', pc(M.share('interest'))]] },
  voters: { text: "Lima puluh pemilih (hipotetis). Pada halaman gerrymandering, merah dan biru adalah dua partai; pada halaman pengadilan, merah adalah kelompok minoritas.", facts: () => [["partai merah", `${M.RED.filter(Boolean).length} dari 50`], ["kelompok minoritas", `${M.MINOR.filter(Boolean).length} dari 50`]] },
  seats: { text: "Dasar tiap distrik: diberi warna sesuai partai yang memenangkannya; pada halaman pengadilan, ditinggikan menurut bobot satu suara di sana.", facts: s => { const [a, b] = plan(s); return [["rencana partisan", `${M.PLANS[a.v < 0.5 ? a.p : a.q].name}`], ["kursi merah", `${M.seatsRed(a.v < 0.5 ? a.p : a.q)} dari 5`], ["rencana pengadilan", `${M.PLANS[b.v < 0.5 ? b.p : b.q].name}`]]; } },
  lines: { text: "Batas distrik, digambar ulang oleh negara bagian setelah setiap sensus. Pemilih yang sama memilih anggota yang berbeda ketika batasnya bergeser.", facts: () => M.PLANS.slice(0, 3).map((p, k) => [p.name, `merah ${M.seatsRed(k)}, biru ${5 - M.seatsRed(k)}`]) },
  congress: { text: "Kongres menyerahkan RUU yang disahkan kedua kamar dalam bentuk yang identik. Ketika Kongres reses, RUU yang tidak dapat dikembalikan kepadanya gugur tanpa ditandatangani.", facts: s => [['now', desk(s).k === 3 ? 'adjourned' : "sedang bersidang"]] },
  desk: { text: "Presiden: menandatangani, memveto, atau membiarkan hari berlalu.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  calendar: { text: `Sepuluh hari, tidak termasuk hari Minggu. Jika presiden tidak berbuat apa-apa, RUU menjadi undang-undang, kecuali Kongres telah reses: maka itu adalah pocket veto.`, facts: s => [['ending', M.CASES[desk(s).k].name]] },
  lawpile: { text: "Diundangkan: diberi nomor sebagai undang-undang publik dan dimasukkan ke dalam kumpulan undang-undang.", facts: () => [["Kongres ke-118", `${n(B[3].n)} undang-undang publik`]] },
  dbill: { text: "RUU yang telah disahkan (enrolled bill): kata-kata yang sama yang disetujui kedua kamar.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  returns: { text: "RUU yang ditandatangani (atau yang dibiarkan sepuluh hari saat Kongres bersidang) masuk ke kumpulan undang-undang; RUU yang diveto kembali ke kamar tempat RUU itu bermula.", facts: () => [['override', `dua pertiga dari setiap majelis`]] },
  pres: { text: "Presiden: panglima tertinggi, diplomat utama, kepala eksekutif. Pasal II mencantumkan kekuasaannya secara singkat; praktik telah melengkapinya.", facts: () => [['term', "4 tahun"], ['limit', `${M.AMEND22.terms} masa jabatan hasil pemilihan (Amendemen ke-22, ${M.AMEND22.year})`]] },
  treaty: { text: `Sebuah perjanjian baru berlaku jika dua pertiga senator yang hadir menyetujui: ${M.TREATY} dari 100 jika semua memberi suara.`, facts: s => { const w = consent(u(s, 'routes')); return [["senator yang dibutuhkan", `${M.TREATY}`], ["sedang menyetujui", `${w}`]]; } },
  direct: { text: "Perjanjian eksekutif (dengan negara lain) dan perintah eksekutif (kepada cabang eksekutif) tidak memerlukan pemungutan suara Kongres. Pengadilan, Kongres, dan presiden berikutnya tetap dapat membatalkannya.", facts: () => [["pemungutan suara Kongres", 'none']] },
  ends: { text: "Berlaku: mengikat sampai dicabut, dikesampingkan, atau dibatalkan.", facts: () => [] },
  podium: { text: "Bully pulpit: presiden berbicara langsung kepada rakyat, lewat pidato, sambutan, dan unggahan.", facts: () => [['required', "Informasi State of the Union (Pasal II, §3)"]] },
  waves: { text: "Pesan yang menyebar di tengah publik.", facts: s => [['reached', `${Math.round(100 * M.smooth(M.PUBLIC.ring[0], M.PUBLIC.ring[1], u(s, 'pulpit')))}% dari jalan`]] },
  public: { text: "Publik mendengar presiden dan menekan anggota Kongres mereka: going public.", facts: () => [] },
  congress2: { text: "Kongres merasakan tekanan dari konstituen: telepon, surat, jajak pendapat, suara.", facts: () => [] },
  gauge: { text: "Konstitusi, tolok ukur pengadilan untuk setiap undang-undang. Federalist No. 78: “No legislative act, therefore, contrary to the Constitution, can be valid.”", facts: () => [['established', "Marbury v. Madison, 1803"]] },
  belt: { text: "Undang-undang Kongres (dan, menurut Supremacy Clause, undang-undang negara bagian) yang lolos peninjauan.", facts: () => [] },
  laws: { text: "Undang-undang yang sedang ditinjau. Yang merah, Section 13 dari Judiciary Act of 1789, mencoba memperluas yurisdiksi asli Mahkamah Agung melampaui Pasal III: batal.", facts: s => { const r = M.reviewAt(u(s, 'review')); return [['now', M.LAWS[r.k].name], ['result', M.LAWS[r.k].fits ? 'constitutional' : 'void']]; } },
  district: { text: `${M.COURTS.district} pengadilan distrik: pengadilan tingkat pertama, dengan yurisdiksi asli atas sebagian besar perkara federal. Satu hakim, sering kali dengan juri.`, facts: () => [["pengadilan distrik", `${M.COURTS.district}`]] },
  appeals: { text: `${M.COURTS.appeals} pengadilan banding: ${M.COURTS.regional} sirkuit regional dan Federal Circuit. Majelis hakim meninjau catatan persidangan; tanpa juri, tanpa bukti baru.`, facts: () => [["pengadilan banding", `${M.COURTS.appeals}`]] },
  justices: { text: "Mahkamah Agung: sembilan hakim agung. Empat suara mengabulkan certiorari; mayoritas memutuskan.", facts: s => [['justices', `${M.COURTS.justices}`], ["untuk menerima peninjauan", `${M.COURTS.cert}`], ["putusan ditampilkan", `${M.DECISION.majority}–${M.DECISION.dissent} (hipotetis)`], ['moment', u(s, 'courts') < M.CASE.vote[0] ? 'certiorari' : 'decision']] },
  case: { text: "Sebuah perkara: diadili di pengadilan distrik, dibanding ke sirkuitnya, lalu permohonan certiorari ke Mahkamah Agung.", facts: () => [] },
  committee: { text: "Komite kongres (atau subkomite) yang berwenang atas kebijakan itu: memberi kewenangan dan mendanai lembaga.", facts: () => [['example', "komite pertanian"]] },
  agency: { text: "Lembaga yang menjalankan kebijakan dan menulis peraturannya.", facts: () => [['example', "Departemen Pertanian"]] },
  group: { text: "Kelompok kepentingan yang anggotanya terpengaruh oleh kebijakan itu.", facts: () => [['example', "kelompok petani"]] },
  flows: { text: "Dana dan kewenangan, informasi, peraturan yang menguntungkan, keahlian, dukungan kampanye, undang-undang yang bersahabat: masing-masing pihak mendapat apa yang dibutuhkan dari yang lain, dan pihak luar tersisih.", facts: () => [] },
  network: { text: "Jaringan isu: jaring yang lebih luas dan longgar dari orang-orang yang berkepentingan pada suatu kebijakan, sering kali berselisih pendapat.", facts: () => [] },
  statute: { text: "Undang-undang: Kongres mendelegasikan wewenang dalam istilah yang luas.", facts: () => [] },
  draft: { text: "Lembaga menyusun rancangan peraturan untuk melaksanakan undang-undang.", facts: () => [] },
  register: { text: "Rancangan peraturan diterbitkan dalam Federal Register agar dapat dibaca siapa saja.", facts: () => [] },
  comments: { text: "Komentar publik: siapa pun boleh berkomentar, dan lembaga wajib mempertimbangkan komentar yang penting.", facts: s => [["komentar digambar", `${Math.floor(M.smooth(M.RULE[3][0], M.RULE[3][1], u(s, 'rules')) * M.COMMENTS)}`]] },
  final: { text: "Peraturan akhir, beserta jawaban lembaga atas komentar: hukum yang mengikat.", facts: () => [] },
  court2: { text: "Peninjauan pengadilan. Sejak Loper Bright (2024), hakim memutuskan sendiri apakah peraturan itu masih dalam wewenang yang diberikan undang-undang; mereka tidak lagi tunduk pada tafsiran wajar lembaga atas undang-undang yang ambigu (Chevron, 1984, dibatalkan).", facts: () => [["Chevron", "dibatalkan, 28 Juni 2024"]] },
  doc: { text: "Peraturan, dari kata-kata undang-undang yang luas hingga rincian yang mengikat.", facts: () => [] },
  congress3: { text: "Kongres: membuat undang-undang, mengendalikan anggaran, mengawasi eksekutif.", facts: () => [] },
  president3: { text: "Presiden: melaksanakan undang-undang, memimpin militer, menominasikan pejabat dan hakim.", facts: () => [] },
  courts3: { text: "Pengadilan: memutus perkara, dan dengan itu menentukan makna undang-undang dan Konstitusi.", facts: () => [] },
  bureau: { text: `Birokrasi: ${M.DEPTS} departemen eksekutif dan banyak lembaga, yang menjalankan undang-undang.`, facts: () => [] },
  onpres: { text: "Pengawasan terhadap presiden: Kongres membatalkan veto, memakzulkan, mengonfirmasi pejabat yang ditunjuk, menyetujui perjanjian, dan mengendalikan dana; pengadilan menyatakan tindakan melanggar hukum.", facts: () => [['override', `${M.OVR.house} DPR, ${M.OVR.senate} Senat`]] },
  oncong: { text: "Pengawasan terhadap Kongres: veto dan agenda presiden; judicial review oleh pengadilan.", facts: () => [] },
  oncourt: { text: "Pengawasan terhadap pengadilan: presiden menominasikan; Senat mengonfirmasi; Kongres menetapkan yurisdiksi, dapat memakzulkan hakim dan mengusulkan amendemen.", facts: () => [] },
  onbureau: { text: "Akuntabilitas birokrasi: pengawasan dan pendanaan oleh Kongres; pengangkatan, pemberhentian, dan perintah presiden; peninjauan peraturan oleh pengadilan.", facts: () => [] },
};
// how many senators have consented so far in the treaty route (mirrors world.js)
function consent(u) { return Math.round(M.TREATY * M.smooth(0.2, 0.6, u)) * (u < 0.92 ? 1 : 0); }
