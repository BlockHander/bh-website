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
    kicker: "Bab 2", title: "Interaksi antara cabang kerajaan", sub: "Kongres, presiden, mahkamah dan birokrasi",
    body: `
      <p class="lede">Perlembagaan memberi setiap cabang kuasanya sendiri dan menjadikan setiap cabang bergantung pada yang lain untuk menggunakannya.</p>
      <p>Rajah ini ialah Kongres sedang bekerja: ${H.seats} kerusi Dewan Perwakilan dan ${S.seats} kerusi Senat, mengundi satu rang undang-undang (undian ini hipotesis). Kerusi setiap ahli naik merah untuk setuju atau bertukar kelabu untuk tidak setuju apabila nama dipanggil. Papan kiraan menunjukkan paras yang mesti dicapai oleh setiap undian.</p>
      <p>Di Dewan, rang undang-undang itu memerlukan majoriti: ${V0.house} undi setuju meluluskannya. Di Senat, ${V0.senate} undi setuju juga ialah majoriti, tetapi kurang daripada ${S.cloture} yang diperlukan untuk menamatkan perbahasan. Sekumpulan kecil senator yang nekad boleh menghalangnya.</p>
      <p>Itulah bab ini secara ringkas: kuasa dikongsi, dan peraturan setiap institusi menentukan apa yang boleh dilakukan oleh yang lain. Ia merangkumi Kongres (2.1–2.3), presiden (2.4–2.7), mahkamah (2.8–2.11) dan birokrasi (2.12–2.14), kemudian cara keempat-empatnya membuat dasar bersama (2.15). Ini ialah unit terbesar dalam peperiksaan AP: 25–36% daripada markah.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 32, dist: 56 }, lit: 'house', look: {}, scene: 'ch',
    fig: "Kongres mengundi",
  },
  {
    kicker: '2.1', title: "Kongres: Senat dan Dewan Perwakilan", sub: "dua dewan, dibina untuk berbeza",
    body: `
      <p class="lede">Kongres bersifat <b>dwidewan</b>: Senat mewakili negeri secara sama rata, Dewan Perwakilan mewakili rakyat.</p>
      <p>Kedua-duanya berasaskan <b>republikanisme</b>: kehendak rakyat sampai kepada kerajaan melalui perbahasan dan undian wakil rakyat yang dipilih.</p>
      <ul>
        <li><b>Dewan Perwakilan</b>: ${H.seats} ahli, kerusi dibahagikan antara negeri mengikut penduduk selepas setiap banci. Penggal dua tahun; berumur sekurang-kurangnya ${H.age} tahun dan warganegara selama ${H.cit} tahun. Selepas banci 2020, setiap ahli mewakili purata ${n(H.perSeat)} orang.</li>
        <li><b>Senat</b>: dua senator setiap negeri, ${S.seats} semuanya. Penggal enam tahun, berperingkat supaya satu pertiga dipilih setiap dua tahun; berumur sekurang-kurangnya ${S.age} dan warganegara selama ${S.cit} tahun. Dipilih oleh badan perundangan negeri sehingga Pindaan Ketujuh Belas (1913) menjadikan mereka dipilih secara langsung.</li>
      </ul>
      <p>Setiap dewan mempunyai kuasanya sendiri. <b>Dewan Perwakilan</b> memulakan rang undang-undang hasil dan mendakwa (impeach) pegawai dengan undi majoriti. <b>Senat</b> membicarakan pendakwaan (dua pertiga untuk mensabitkan), memberi <b>nasihat dan persetujuan</b> terhadap pelantikan presiden (majoriti) dan perjanjian (dua pertiga senator yang hadir; presiden kemudian meratifikasinya).</p>
      <p>Saiz dan penggal membentuk tingkah laku. Perbahasan di Dewan yang berahli ${H.seats} lebih formal, dijalankan mengikut peraturan ketat dan kawalan majoriti; di Senat yang berahli ${S.seats} ia lebih longgar, dan setiap senator mempunyai lebih kuasa untuk melengahkan. Setiap kerusi Dewan dipilih setiap dua tahun; hanya satu pertiga Senat dipilih, menjadikan Senat badan <b>berterusan</b>. Sistem dua parti membentuk kedua-duanya.</p>
      <p><b>Kuasa tersenarai</b> dalam Perkara I, Seksyen 8, bersama <b>kuasa tersirat</b> daripada fasal perlu dan wajar (<i>McCulloch v. Maryland</i>, Bab 1), membolehkan Kongres meluluskan bajet, mengenakan cukai, meminjam dan mencetak wang; mengisytiharkan perang dan membiayai angkatan tentera; menetapkan peraturan naturalisasi; mengawal selia perdagangan antara negeri; mewujudkan mahkamah persekutuan di bawah Mahkamah Agung beserta bidang kuasanya; dan menyelia cabang eksekutif dan agensinya.</p>`,
    cam: { target: [SX, 1.0, -1.6], az: 4, el: 28, dist: 30 }, lit: 'senate', look: {}, scene: 'ch',
    fig: "Senat",
  },
  {
    kicker: '2.2', title: "Jawatankuasa dan pemimpin", sub: "tempat rang undang-undang ditulis, dan tempat kebanyakannya gugur",
    body: `
      <p class="lede">Kedua-dua dewan berbeza dengan sengaja, dan perbezaan itu membentuk cara rang undang-undang menjadi undang-undang.</p>
      <p>Pemimpin mengendalikan setiap dewan. <b>Speaker</b>, dipilih oleh majoriti Dewan Perwakilan, mempengerusikan kerja perundangannya, bersama ketua majoriti dan minoriti serta whip. Di Senat, naib presiden mempengerusikan tetapi mengundi hanya untuk memecahkan undi seri; <b>ketua majoriti</b> menetapkan jadual dewan.</p>
      <p>Kedua-dua dewan merujukkan rang undang-undang kepada <b>jawatankuasa</b>, yang mengadakan pendengaran, berbahas dan <b>menyemak</b> rang undang-undang dengan pindaan dan tambahan. Parti majoriti memegang semua kerusi pengerusi jawatankuasa dan majoriti kerusi dalam hampir semua jawatankuasa (jawatankuasa etika dibahagi sama rata). Jenisnya: <b>tetap</b> (kekal, mengikut subjek, seperti Peruntukan), <b>pilihan</b> (sementara, sering bersifat penyiasatan), <b>bersama</b> (ahli kedua-dua dewan) dan <b>persidangan</b> (untuk menyelaraskan versi Dewan dan Senat bagi sesuatu rang undang-undang).</p>
      <p>Jawatankuasa ialah tempat kebanyakan rang undang-undang gugur. Dalam Kongres ke-118 (2023–24), ${n(B[0].n)} rang undang-undang dikemukakan; jawatankuasa melaporkan ${n(B[1].n)}; ${n(B[2].n)} lulus di dewan tempat ia bermula; dan ${n(B[3].n)} undang-undang awam diluluskan: ${pc(M.lawShare, 1)} daripada rang undang-undang yang dikemukakan. (Kiraan daripada ringkasan aktiviti Congressional Record. Sesuatu rang undang-undang boleh melangkau peringkat, jadi ini ialah kiraan, bukan satu kumpulan rang undang-undang yang diikuti sepanjang proses.)</p>`,
    cam: { target: [ST.bill - 0.4, 1.6, 0.3], az: -4, el: 26, dist: 52 }, lit: 'reported', look: {}, scene: 'bill',
    fig: "Sedikit rang undang-undang menjadi undang-undang",
  },
  {
    kicker: '2.2', title: "Laluan sesuatu rang undang-undang", sub: "Jawatankuasa Peraturan, filibuster dan cloture",
    body: `
      <p class="lede">Satu rang undang-undang mesti lulus di kedua-dua dewan dengan perkataan yang sama; peraturan setiap dewan menentukan sukarnya perkara itu.</p>
      <p><b>Di Dewan Perwakilan</b>, rang undang-undang yang dilaporkan oleh jawatankuasa biasanya dihantar kepada <b>Jawatankuasa Peraturan</b>, yang menulis peraturan untuk perbahasan di dewan: berapa lama, dan sama ada pindaan dibenarkan (peraturan tertutup tidak membenarkan sebarang pindaan). Majoriti mengawal Jawatankuasa Peraturan, jadi ia mengawal dewan. Untuk mempercepat perbahasan, Dewan boleh bersidang sebagai <b>Jawatankuasa Seluruh Dewan</b>. Semua rang undang-undang hasil mesti bermula di Dewan. <b>Petisyen pelepasan</b> yang ditandatangani oleh ${M.majority(H.seats)} ahli, iaitu majoriti, boleh memaksa rang undang-undang keluar daripada jawatankuasa yang menahannya; ini jarang dilakukan.</p>
      <p><b>Di Senat</b>, perbahasan tidak terhad. Seorang senator boleh terus bercakap untuk melengahkan undian: <b>filibuster</b>. Menamatkan perbahasan memerlukan <b>klotur</b>, yang di bawah Peraturan XXII Senat memerlukan tiga perlima senator: ${S.cloture} daripada ${S.seats}. Dalam rajah, ${V0.senate} senator akan meluluskan rang undang-undang itu tetapi tidak dapat membawanya ke undian.</p>
      <p>Rang undang-undang biasanya sampai ke dewan Senat melalui <b>persetujuan sebulat suara</b>: perjanjian untuk melangkau peraturan yang boleh disekat oleh mana-mana seorang senator. <b>Tahanan (hold)</b> ialah notis seorang senator bahawa dia akan membantah, yang melengahkan rang undang-undang atau pencalonan.</p>
      <p>Ambang 60 undi tidak lagi terpakai pada pencalonan. Pada November 2013 Senat menurunkan klotur untuk pencalonan, kecuali ke Mahkamah Agung, kepada majoriti mudah; pada April 2017 ia melakukan perkara yang sama untuk pencalonan Mahkamah Agung. Rang undang-undang <b>rekonsiliasi</b> bajet mempunyai perbahasan terhad, jadi ia tidak boleh di-filibuster.</p>
      <p>Apabila kedua-dua dewan meluluskan versi yang berbeza, <b>jawatankuasa persidangan</b> (atau pertukaran pindaan) menetapkan satu teks. Kemudian ia dihantar kepada presiden.</p>`,
    cam: { target: [SX + 0.4, 1.4, -2.2], az: 8, el: 20, dist: 30 }, lit: 'stally', look: {}, scene: 'ch',
    fig: "Majoriti, tetapi tiada cloture",
  },
  {
    kicker: '2.2', title: "Kuasa dompet", sub: "perbelanjaan wajib dan perbelanjaan budi bicara",
    body: `
      <p class="lede">Tiada wang boleh dibelanjakan melainkan Kongres memperuntukkannya; tetapi kebanyakan perbelanjaan tidak diundi setiap tahun.</p>
      <p>Pada tahun fiskal 2024 kerajaan persekutuan membelanjakan $${M.OUTLAYS.total} trilion (Pejabat Belanjawan Kongres):</p>
      <ul>
        <li><b>Perbelanjaan mandatori</b>, $${M.OUTLAYS.mandatory} trilion (${pc(M.share('mandatory'))}): hak kelayakan seperti Keselamatan Sosial, Medicare dan Medicaid, dibayar secara automatik kepada semua yang layak di bawah undang-undang sedia ada. Mengubahnya memerlukan undang-undang baharu.</li>
        <li><b>Perbelanjaan budi bicara</b>, $${M.OUTLAYS.discretionary} trilion (${pc(M.share('discretionary'))}): pertahanan, pendidikan, penyelidikan dan selebihnya, ditetapkan setiap tahun dalam ${M.APPROP.bills} rang undang-undang peruntukan biasa.</li>
        <li><b>Faedah bersih</b> atas hutang, $${M.OUTLAYS.interest.toFixed(2)} trilion (${pc(M.share('interest'))}).</li>
      </ul>
      <p>Apabila kos hak kelayakan meningkat, ruang untuk perbelanjaan budi bicara mengecil, kecuali cukai dinaikkan atau defisit membesar. Rajah ini membina semula tindanan merah perbelanjaan budi bicara, seperti yang mesti dilakukan Kongres setiap tahun. Jika peruntukan tamat tempoh, agensi yang tidak dibiayai akan ditutup; Kongres kerap meluluskan <b>resolusi berterusan</b> untuk terus membiayainya pada tahap semasa.</p>
      <p>Ahli Kongres menggunakan kuasa dompet untuk daerah mereka. Perbelanjaan <b>pork barrel</b> (melalui <b>earmark</b>) mengarahkan wang kepada projek di kampung halaman; <b>logrolling</b> ialah bertukar undi: saya menyokong rang undang-undang anda jika anda menyokong rang undang-undang saya.</p>`,
    cam: { target: [ST.budget, 2.0, 0], az: -8, el: 14, dist: 40 }, lit: 'disc', look: {}, scene: 'budget',
    fig: "Perbelanjaan persekutuan, 2024",
  },
  {
    kicker: '2.3', title: "Tingkah laku ahli Kongres", sub: "peranan, parti dan garis sempadan daerah",
    body: `
      <p class="lede">Cara ahli Kongres mengundi bergantung pada siapa yang mereka fikir mereka wakili, pada parti, dan pada daerah yang memilih mereka.</p>
      <p>Tiga model perwakilan: <b>delegat</b> mengundi mengikut kehendak pengundi; <b>pemegang amanah</b> menggunakan pertimbangannya sendiri tentang kebaikan awam; <b>politico</b> beralih antara kedua-duanya, bergantung pada isu dan betapa pengundi mengambil berat.</p>
      <p>Kini parti meramalkan kebanyakan undian. <b>Polarisasi</b> yang meningkat meninggalkan sedikit ahli di tengah dan menyukarkan kompromi, maka <b>kebuntuan</b> adalah biasa, terutamanya dalam <b>kerajaan terbahagi</b>, apabila satu parti memegang jawatan presiden dan parti lain memegang sekurang-kurangnya satu dewan. Kerajaan terbahagi mempertajam semangat kepartian: ahli mengundi menentang inisiatif dan calon presiden, terutamanya milik <b>lame duck</b> (yang penggalnya hampir tamat).</p>
      <p>Daerah House dilukis semula selepas setiap banci, biasanya oleh badan perundangan negeri. Melukisnya demi kelebihan kepartian ialah <b>gerrymandering</b>. Rajah (andaian) mempunyai 50 pengundi, ${pc(M.RED.filter(Boolean).length / 50)} merah, dan lima kerusi:</p>
      <ul>
        <li>Daerah padat memberi merah ${M.seatsRed(0)} kerusi daripada 5.</li>
        <li><b>Cracking</b> memecahkan pengundi merah ke setiap daerah, minoriti di setiap satu: merah menang ${M.seatsRed(1)}.</li>
        <li><b>Packing</b> menghimpunkan pengundi biru dalam dua daerah yang mereka menangi dengan majoriti besar, membazirkan undi mereka: merah menang ${M.seatsRed(2)} dengan ${pc(M.RED.filter(Boolean).length / 50)} daripada undi.</li>
      </ul>
      <p>Daerah selamat satu parti membuat ahli menjawab kepada pengundi pemilihan utama, yang menambah polarisasi.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'lines', look: {}, scene: 'dist',
    fig: "Undi sama, kerusi berbeza",
  },
  {
    kicker: '2.3', title: "Pembahagian semula daerah di mahkamah", sub: "<i>Baker v. Carr</i> (1962) dan <i>Shaw v. Reno</i> (1993)",
    body: `
      <p class="lede">Mahkamah telah memutuskan bahawa daerah mesti mempunyai bilangan orang yang sama dan tidak boleh dilukis terutamanya berdasarkan kaum.</p>
      <p><b><i>Baker v. Carr</i> (1962).</b> Tennessee tidak melukis semula daerah badan perundangannya sejak 1901, walaupun penduduk telah berpindah ke bandar, jadi undi luar bandar bernilai jauh lebih tinggi daripada undi bandar. Mahkamah terdahulu menyifatkan ini sebagai <b>soalan politik</b> untuk badan perundangan. Mahkamah memutuskan, 6–2, bahawa tuntutan itu <b>boleh dibicarakan</b>: mahkamah boleh mendengar cabaran terhadap pembahagian kerusi di bawah Klausa Perlindungan Sama Rata Pindaan Keempat Belas.</p>
      <p>Keputusan seterusnya menetapkan peraturan <b>satu orang, satu undi</b>: daerah House dalam sesebuah negeri mesti sama penduduknya (<i>Wesberry v. Sanders</i>, 1964), begitu juga daerah badan perundangan negeri (<i>Reynolds v. Sims</i>, 1964). Dalam rajah, ketinggian plinth ialah berat satu undi: dalam daerah ${D[3][4].size} pengundi, satu undi bernilai ${M.weight(3, 4).toFixed(1)} kali ganda berbanding daerah sama rata yang berjumlah 10, dan ${(D[3][0].size / D[3][4].size).toFixed(1)} kali ganda satu undi dalam daerah ${D[3][0].size} pengundi.</p>
      <p><b><i>Shaw v. Reno</i> (1993).</b> North Carolina melukis daerah kongres kedua majoriti kulit hitam, iaitu daerah ke-12, jalur panjang dan sempit di sepanjang lebuh raya antara negeri. Mahkamah memutuskan, 5–4, bahawa daerah yang begitu tidak sekata sehingga hanya dapat dijelaskan oleh kaum tertakluk kepada <b>penelitian ketat</b> di bawah Klausa Perlindungan Sama Rata. Pelan terakhir dalam rajah melukis daerah yang sama saiz, tetapi satu daerah berliku untuk mengumpul kumpulan merah: ${D[5][0].red} daripada ${D[5][0].size} pengundinya.</p>
      <p>Gerrymander kepartian ialah perkara lain: dalam <i>Rucho v. Common Cause</i> (2019) Mahkamah memutuskan, 5–4, bahawa tuntutan gerrymandering kepartian ialah soalan politik di luar bidang kuasa mahkamah persekutuan.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 6, el: 30, dist: 34 }, lit: 'seats', look: { legal: 1 }, scene: 'dist',
    fig: "Daerah sama saiz dan tidak sama saiz",
  },
  {
    kicker: '2.4', title: "Peranan dan kuasa presiden", sub: "kuasa formal dan tidak formal; veto",
    body: `
      <p class="lede">Perkara II memberikan “kuasa eksekutif” kepada presiden, dan hanya menyenaraikan beberapa kuasa; selebihnya berkembang dalam amalan.</p>
      <p>Presiden melaksanakan agenda dasar dengan bantuan naib presiden, Kabinet dan <b>Pejabat Eksekutif Presiden</b>.</p>
      <p><b>Kuasa formal</b> datang daripada Perlembagaan: panglima tertinggi angkatan tentera; <b>veto</b>; pengampunan; membuat perjanjian (dengan dua pertiga Senat); melantik duta, hakim dan pegawai (dengan persetujuan Senat); menerima duta; melaporkan Keadaan Kesatuan.</p>
      <p><b>Kuasa tidak formal</b> tidak tertulis: <b>perintah eksekutif</b> yang mengurus cabang eksekutif (tersirat daripada kuasa eksekutif yang diberikan atau diwakilkan oleh Kongres), <b>perjanjian eksekutif</b> dengan negara lain (dasar luar tanpa perjanjian), <b>kenyataan menandatangani</b> yang menyatakan bagaimana presiden memahami sesuatu undang-undang, dan pujukan: tawar-menawar dengan Kongres dan rayuan kepada orang ramai.</p>
      <p>Rajah mengikuti sebuah rang undang-undang ke meja presiden. Di bawah Perkara I, Seksyen 7, presiden mempunyai ${M.DESK.days} hari, tidak termasuk hari Ahad, untuk bertindak:</p>
      <ul>
        <li>Menandatanganinya, dan ia menjadi undang-undang.</li>
        <li><b>Memveto</b>nya: memulangkannya kepada Kongres dengan bantahan. Kongres boleh mengatasinya (2.5).</li>
        <li>Tidak berbuat apa-apa semasa Kongres bersidang: selepas ${M.DESK.days} hari ia menjadi undang-undang tanpa tandatangan.</li>
        <li>Tidak berbuat apa-apa apabila Kongres telah ditangguhkan dan dengan itu menghalang pemulangannya: rang undang-undang itu terbatal. Itu ialah <b>veto saku</b>, dan ia tidak boleh diatasi.</li>
      </ul>`,
    cam: { target: [ST.desk, 1.2, 0], az: 0, el: 20, dist: 38 }, lit: 'calendar', look: {}, scene: 'desk',
    fig: "Empat pengakhiran bagi sesuatu rang undang-undang",
  },
  {
    kicker: '2.5', title: "Semakan ke atas jawatan presiden", sub: "pembatalan veto, pengesahan, pendakwaan",
    body: `
      <p class="lede">Kongres boleh membatalkan veto, menolak calon atau perjanjian, menafikan dana dan, akhirnya, memecat presiden.</p>
      <p>Untuk <b>mengatasi</b> veto, setiap dewan mesti meluluskan semula rang undang-undang itu dengan dua pertiga daripada yang hadir dan mengundi: ${M.OVR.house} wakil dan ${M.OVR.senate} senator apabila semua mengundi. Dalam rajah (andaian), House melepasi syarat itu dengan ${V1.house}, tetapi ${V1.senate} senator tidak mencukupi, maka veto kekal. Pengatasan jarang berlaku: kurang daripada satu dalam dua puluh veto sejak 1789 telah diatasi.</p>
      <ul>
        <li><b>Pengesahan Senat</b> bagi ahli Kabinet, duta, beberapa jawatan Pejabat Eksekutif dan hakim persekutuan: semakan yang boleh mencetuskan konflik tentang pilihan presiden. Pengaruh presiden yang paling lama ialah hakim yang berkhidmat seumur hidup.</li>
        <li>Senat mengesahkan atau menolak perjanjian.</li>
        <li>Kongres mengawal peruntukan, dan menyiasat eksekutif melalui pendengaran pengawasan.</li>
        <li><b>Resolusi Kuasa Perang</b> (1973) menghendaki presiden memberitahu Kongres dalam masa 48 jam selepas menghantar pasukan ke dalam permusuhan, dan menarik balik pasukan dalam masa 60 hari (tambah 30 untuk menarik balik) tanpa kelulusan Kongres.</li>
        <li><b>Pendakwaan (impeachment)</b>: House mendakwa dengan majoriti; Senat mensabitkan dan memecat dengan dua pertiga daripada yang hadir. Hingga 2021 House mendakwa tiga presiden (Andrew Johnson, Bill Clinton, Donald Trump dua kali); Senat tidak mensabitkan sesiapa. Richard Nixon meletak jawatan pada 1974 sebelum House mengundi.</li>
      </ul>
      <p>Apabila agenda presiden bercanggah dengan Kongres, presiden beralih kepada perintah eksekutif dan arahan kepada birokrasi. Mahkamah juga menyemak perkara itu: mahkamah boleh memutuskan tindakan eksekutif tidak berperlembagaan atau melampaui undang-undang.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 30, dist: 56 }, lit: 'stally', look: { ovr: 1 }, scene: 'ch',
    fig: "Pembatalan veto tidak mencukupi",
  },
  {
    kicker: '2.6', title: "Perluasan kuasa presiden", sub: "Federalist No. 70 dan laluan unilateral",
    body: `
      <p class="lede">Hamilton berhujah untuk seorang eksekutif yang tunggal dan bertenaga; presiden-presiden sejak itu telah meluaskan tenaga tersebut.</p>
      ${q("Tenaga dalam Eksekutif ialah watak utama dalam takrif kerajaan yang baik.", "Federalist No. 70")}
      ${q("Ia penting untuk melindungi masyarakat daripada serangan asing; ia tidak kurang pentingnya untuk pentadbiran undang-undang yang mantap; untuk melindungi harta daripada gabungan yang tidak teratur dan sewenang-wenangnya yang kadangkala mengganggu perjalanan keadilan yang biasa; dan untuk menjamin kebebasan daripada usaha dan serangan cita-cita, puak dan anarki.", "Federalist No. 70")}
      ${q("Unsur-unsur yang membentuk tenaga dalam Eksekutif ialah, pertama, kesatuan; kedua, tempoh; ketiga, peruntukan yang mencukupi untuk sokongannya; keempat, kuasa yang cekap.", "Federalist No. 70")}
      <p>Hujah Hamilton: seorang individu bertindak dengan “ketegasan, kegiatan, kerahsiaan dan kecepatan,” dan seorang individu boleh dipertanggungjawabkan, sedangkan sebuah majlis akan “menyembunyikan kesalahan dan memusnahkan tanggungjawab.” Golongan Anti-Federalis bimbang seorang eksekutif tunggal akan menjadi raja.</p>
      <p>Presiden telah meluaskan jawatan itu melalui cara yang tidak memerlukan undi Kongres. Rajah membandingkan sebuah <b>perjanjian</b>, yang menunggu di pintu untuk ${M.TREATY} senator, dengan sebuah <b>perjanjian eksekutif</b> dan sebuah <b>perintah eksekutif</b>, yang terus melaluinya. Perjanjian eksekutif kini jauh lebih banyak daripada perjanjian. Presiden juga menuntut kuasa perang yang luas dan menggunakan kenyataan menandatangani.</p>
      <p>Had-hadnya kekal: mahkamah boleh membatalkan perintah; Kongres boleh membatalkannya melalui undang-undang atau enggan memberi dana; presiden seterusnya boleh memansuhkannya. <b>Pindaan Kedua Puluh Dua</b> (${M.AMEND22.year}) menghadkan presiden kepada ${M.AMEND22.terms} penggal dipilih, dan paling lama ${M.AMEND22.years} tahun dalam jawatan: tanda kebimbangan terhadap pertumbuhan jawatan itu. Perdebatan berterusan antara pandangan terhad (William Howard Taft: presiden hanya boleh menggunakan kuasa yang diberikan oleh Perlembagaan atau undang-undang, secara nyata atau melalui implikasi yang munasabah) dengan pandangan luas (Theodore Roosevelt: presiden boleh melakukan apa sahaja yang diperlukan oleh kebaikan awam yang tidak dilarang oleh undang-undang).</p>`,
    cam: { target: [ST.routes, 0.6, 0.3], az: 0, el: 38, dist: 46 }, lit: 'direct', look: {}, scene: 'routes',
    fig: "Melalui Senat, atau mengelakkannya",
  },
  {
    kicker: '2.7', title: "Komunikasi presiden", sub: "bully pulpit",
    body: `
      <p class="lede">Presiden memimpin dengan memujuk orang ramai, yang seterusnya menekan Kongres.</p>
      <p>Theodore Roosevelt menggelar jawatan itu <b>mimbar dakwah</b> (bully pulpit): pentas tempat presiden boleh bercakap kepada seluruh negara serentak. Melangkaui Kongres kepada orang ramai, supaya pengundi menelefon dan menulis kepada wakil mereka, ialah <b>going public</b>. Dalam rajah, mesej presiden tersebar dalam kalangan orang ramai, dan tekanan mengalir seterusnya kepada Kongres.</p>
      <p>Perlembagaan mewajibkan satu mesej: presiden “shall from time to time give to the Congress Information of the State of the Union.” Ucapan tahunan <b>State of the Union</b> kini menggariskan agenda presiden di hadapan Kongres dan khalayak negara.</p>
      <p>Teknologi mengubah mimbar itu: radio (fireside chats Franklin Roosevelt), kemudian televisyen, kemudian internet dan media sosial, yang membolehkan presiden bertindak balas terhadap peristiwa dalam beberapa minit dan menjangkau penyokong secara langsung, tanpa akhbar menentukan apa yang dilaporkan. State of the Union dan bully pulpit ialah alat <b>penetapan agenda</b>: ia memberitahu orang ramai isu mana yang paling penting.</p>`,
    cam: { target: [ST.pulpit, 1.0, 0], az: 0, el: 32, dist: 40 }, lit: 'public', look: {}, scene: 'pulpit',
    fig: "Menuju kepada orang ramai",
  },
  {
    kicker: '2.8', title: "Cabang kehakiman", sub: "Federalist No. 78 dan <i>Marbury v. Madison</i> (1803)",
    body: `
      <p class="lede">Hakim persekutuan berkhidmat selagi berkelakuan baik dan memutuskan sama ada undang-undang selaras dengan Perlembagaan: <b>semakan kehakiman</b>.</p>
      <p>Perkara III mewujudkan satu Mahkamah Agung dan mahkamah rendah yang dipilih Kongres untuk ditubuhkan; hakim “hold their Offices during good Behaviour,” sebenarnya seumur hidup. Dalam Federalist No. 78 Hamilton mempertahankan kedua-duanya:</p>
      ${q("Sesiapa yang meneliti jabatan-jabatan kuasa yang berbeza dengan teliti mesti menyedari bahawa, dalam sebuah kerajaan yang jabatan-jabatannya dipisahkan, badan kehakiman, berdasarkan sifat fungsinya, akan sentiasa paling kurang berbahaya kepada hak politik Perlembagaan; kerana ia paling kurang berupaya untuk mengganggu atau mencederakannya.", "Federalist No. 78")}
      ${q("Boleh dikatakan ia tidak mempunyai KUASA mahupun KEHENDAK, hanya pertimbangan.", "Federalist No. 78")}
      <p>Oleh itu, mahkamah mesti menganggap tindakan yang bertentangan dengan Perlembagaan sebagai batal: “No legislative act, therefore, contrary to the Constitution, can be valid.” Kebebasan, melalui jawatan tetap, membolehkan hakim berbuat demikian.</p>
      <p><b><i>Marbury v. Madison</i> (1803).</b> Pelantikan William Marbury sebagai hakim majistret tidak pernah disampaikan, dan dia memohon Mahkamah Agung memerintahkannya. Ketua Hakim Negara John Marshall memutuskan bahawa Marbury berhak ke atasnya, tetapi Seksyen 13 Judiciary Act of 1789, yang membenarkannya menyaman terus di Mahkamah Agung, secara tidak berperlembagaan memperluas bidang kuasa asal Mahkamah. Mahkamah membatalkannya: penggunaan pertama semakan kehakiman terhadap akta Kongres.</p>
      ${q("Memang menjadi bidang kuasa dan tugas jabatan kehakiman untuk menyatakan apa itu undang-undang.", "<i>Marbury v. Madison</i>")}`,
    cam: { target: [ST.review, 1.1, 0], az: 24, el: 16, dist: 36 }, lit: 'gauge', look: {}, scene: 'review',
    fig: "Semakan kehakiman",
  },
  {
    kicker: '2.9', title: "Peranan cabang kehakiman", sub: "mahkamah dan peranan duluan",
    body: `
      <p class="lede">Mahkamah memutuskan kes dengan mengikut duluan; hakim baharu boleh mengubah duluan mana yang kekal.</p>
      <p>Mahkamah persekutuan membentuk piramid (uscourts.gov): ${M.COURTS.district} <b>mahkamah daerah</b> membicarakan kes (bidang kuasa asal); ${M.COURTS.appeals} <b>mahkamah rayuan</b>, ${M.COURTS.regional} litar serantau dan Federal Circuit, mendengar rayuan; <b>Mahkamah Agung</b> mempunyai bidang kuasa asal dalam beberapa kes (seperti pertikaian antara negeri) dan bidang kuasa rayuan ke atas yang lain.</p>
      <p>Kebanyakan kes sampai ke Mahkamah melalui petisyen untuk <b>writ of certiorari</b>. Para hakim menerima beribu-ribu petisyen setahun dan meluluskan sedikit, kebelakangan ini kira-kira 60 kes setiap penggal; mengikut <b>peraturan empat</b>, undi empat hakim meluluskan semakan.</p>
      <p>Di bawah <b>stare decisis</b> (“biarkan keputusan kekal”) mahkamah mengikut <b>duluan</b>, iaitu keputusan terdahulu dalam kes yang mempunyai fakta serupa, yang menjadikan undang-undang boleh diramal dan mengasaskan keputusan pada undang-undang, bukan keutamaan. Apabila pelantikan presiden mengubah komposisi ideologi Mahkamah, ia menetapkan duluan baharu atau menolak yang lama: <i>Brown v. Board of Education</i> (1954) menolak <i>Plessy v. Ferguson</i>; <i>Dobbs v. Jackson</i> (2022) membatalkan <i>Roe v. Wade</i>; <i>Loper Bright</i> (2024) membatalkan <i>Chevron</i> (2.13).</p>
`,
    cam: { target: [ST.courts, 1.0, 0.2], az: -4, el: 26, dist: 38 }, lit: 'district', look: {}, scene: 'courts',
    fig: "Mahkamah persekutuan",
  },
  {
    kicker: '2.10', title: "Mahkamah beraksi", sub: "jawatan seumur hidup, pendapat dan kontroversi",
    body: `
      <p class="lede">Jawatan seumur hidup membolehkan Mahkamah memutuskan bertentangan dengan suasana politik semasa, dan kebebasan itu mencetuskan perdebatan tentang kuasanya.</p>
      <p>Rajah mengikuti satu kes menaiki piramid. Di puncak, ${M.COURTS.cert} hakim mengundi untuk mendengarnya, kemudian kesemua ${M.COURTS.justices} memutuskan (hipotetikal ${M.DECISION.majority}–${M.DECISION.dissent}).</p>
      <ul>
        <li><b>Pendapat majoriti</b> menyatakan keputusan dan alasannya: ia mengikat sebagai duluan.</li>
        <li><b>Pendapat setuju</b> bersetuju dengan keputusan atas sebab lain atau tambahan.</li>
        <li><b>Pendapat berbeza</b> tidak bersetuju; ia mungkin memujuk Mahkamah kemudian.</li>
      </ul>
      <p>Para hakim tidak pernah berhadapan pengundi, jadi Mahkamah boleh membuat keputusan yang kontroversial atau tidak popular: menamatkan pengasingan di sekolah dalam <i>Brown v. Board of Education</i> (1954), atau membatalkan <i>Roe v. Wade</i> dalam <i>Dobbs</i> (2022). Penyokong melihat kebebasan melindungi hak daripada majoriti; pengkritik melihat hakim yang tidak dipilih mengatasi cabang yang dipilih. Walau apa pun, perdebatan itu mengenai kuasa Mahkamah.</p>
      <p>Oleh kerana hakim berkhidmat seumur hidup, imbangan Mahkamah hanya berubah apabila kerusi kosong. Setiap pelantikan boleh mengubah keputusannya selama beberapa dekad, sebab itulah pencalonan mencetuskan pertarungan sengit.</p>`,
    cam: { target: [ST.courts, 1.2, -1.0], az: 0, el: 28, dist: 30 }, lit: 'justices', look: {}, scene: 'courts',
    fig: "Empat untuk mendengar, majoriti untuk memutuskan",
  },
  {
    kicker: '2.11', title: "Semakan ke atas cabang kehakiman", sub: "pelantikan, undang-undang, pindaan, penguatkuasaan",
    body: `
      <p class="lede">Semakan kehakiman mencetuskan perdebatan tentang sejauh mana mahkamah patut bertindak, dan cabang-cabang lain boleh mengehadkannya.</p>
      <p><b>Aktivisme kehakiman</b> berpendapat bahawa semakan kehakiman membolehkan mahkamah membatalkan duluan dan membatalkan tindakan perundangan atau eksekutif. <b>Pengekangan kehakiman</b> berpendapat bahawa semakan harus kekal dalam duluan perlembagaan dan kes yang sedia ada, dengan menghormati cabang yang dipilih. Mana-mana label boleh sesuai dengan keputusan daripada apa-apa ideologi.</p>
      <p>Cabang-cabang lain mempengaruhi mahkamah melalui siapa yang menganggotainya, apa yang boleh didengar, dan sama ada keputusan dilaksanakan:</p>
      <ul>
        <li><b>Pelantikan dan pengesahan.</b> Presiden mencalonkan; Senat mengesahkan dengan majoriti. Sejak 2017 itu termasuk menamatkan perbahasan ke atas calon Mahkamah Agung.</li>
        <li><b>Perundangan.</b> Apabila Mahkamah mentafsir sesuatu statut, Kongres boleh mengubah statut itu. Selepas <i>Ledbetter v. Goodyear</i> (2007) mengehadkan tuntutan diskriminasi gaji, Kongres meluluskan Lilly Ledbetter Fair Pay Act (2009).</li>
        <li><b>Pindaan perlembagaan</b> boleh membatalkan keputusan perlembagaan (Pindaan Keenam Belas membenarkan cukai pendapatan yang telah dibatalkan oleh Mahkamah pada 1895).</li>
        <li><b>Bidang kuasa dan struktur.</b> Kongres boleh meluluskan undang-undang yang menghapuskan bidang kuasa rayuan Mahkamah ke atas jenis kes tertentu; ia menetapkan bilangan hakim (sembilan sejak 1869; rancangan Franklin Roosevelt pada 1937 untuk menambah lagi gagal) dan menubuhkan mahkamah rendah.</li>
        <li><b>Pemecatan melalui impeachment</b> hakim oleh Dewan Perwakilan dan penyingkiran oleh Senat: jarang berlaku.</li>
        <li><b>Penguatkuasaan.</b> Mahkamah bergantung kepada eksekutif untuk melaksanakan keputusannya; Federalist No. 78 menyatakan badan kehakiman “must ultimately depend upon the aid of the executive arm even for the efficacy of its judgments.” Presiden atau negeri boleh melewatkan pelaksanaan sesuatu keputusan.</li>
      </ul>
      <p>Anak panah yang menyala ialah semakan ke atas mahkamah. Yang lain dalam rajah berlaku antara Kongres, presiden, mahkamah dan birokrasi.</p>`,
    cam: { target: [ST.checks, 0.6, -0.8], az: 0, el: 46, dist: 48 }, lit: 'oncourt', look: { chk: 3 }, scene: 'checks',
    fig: "Semakan ke atas mahkamah",
  },
  {
    kicker: '2.12', title: "Birokrasi", sub: "agensi, perkhidmatan awam dan segi tiga besi",
    body: `
      <p class="lede">Birokrasi persekutuan melaksanakan undang-undang: ia menulis dan menguatkuasakan peraturan, mengenakan denda dan memberi keterangan di hadapan Kongres.</p>
      <p>Ia terdiri daripada ${M.DEPTS} <b>jabatan</b> kabinet (State, Defense, Treasury dan yang lain), <b>agensi kawal selia bebas</b> (seperti Securities and Exchange Commission), <b>perbadanan kerajaan</b> (seperti Postal Service) dan agensi lain.</p>
      <p>Kebanyakan pekerja diambil berdasarkan merit, bukan parti. <b>Pendleton Act</b> (1883), yang diluluskan selepas seorang pencari jawatan yang kecewa membunuh Presiden Garfield, mula menggantikan <b>sistem spoils</b> (jawatan sebagai ganjaran kesetiaan parti) dengan <b>perkhidmatan awam</b> yang dipilih melalui peperiksaan. <b>Sistem merit</b> mengambil dan menaikkan pangkat berdasarkan profesionalisme, pengkhususan dan berkecuali, bukan <b>naungan</b> politik.</p>
      <p>Dasar sering dibuat dalam <b>segi tiga besi</b>: jawatankuasa Kongres, sebuah agensi dan kumpulan berkepentingan yang saling berkhidmat. Jawatankuasa memberi agensi pembiayaan dan kuasa; agensi menulis peraturan yang disukai kumpulan berkepentingan; kumpulan itu memberi ahli sokongan kempen. Setiap aliran merah dalam rajah mempunyai aliran biru kembali. Bagi dasar pertanian, segi tiga itu ialah jawatankuasa pertanian, Department of Agriculture dan kumpulan petani.</p>
      <p><b>Rangkaian isu</b> (cincin kelabu) lebih longgar: gabungan sementara pakar, penyokong, wartawan dan pegawai yang terbentuk untuk menggalakkan sesuatu isu bersama.</p>`,
    cam: { target: [ST.tri, 0.4, 0.4], az: 0, el: 40, dist: 40 }, lit: 'flows', look: {}, scene: 'tri',
    fig: "Segi tiga besi",
  },
  {
    kicker: '2.13', title: "Kuasa budi bicara dan pembuatan peraturan", sub: "daripada kata-kata statut kepada peraturan; <i>Loper Bright</i> (2024)",
    body: `
      <p class="lede">Kongres menulis undang-undang yang luas dan menyerahkan butirannya kepada agensi: <b>kuasa budi bicara</b>.</p>
      <p>Sesuatu statut mungkin menyuruh agensi menetapkan had yang “selamat” atau kadar yang “munasabah”. Agensi menjadikannya <b>peraturan</b> yang mempunyai kuasa undang-undang. Di bawah Administrative Procedure Act (1946), kebanyakan peraturan mengikut <b>notis dan komen</b>, seperti dalam rajah:</p>
      <ol>
        <li>Kongres meluluskan statut yang mewakilkan kuasa.</li>
        <li>Agensi merangka peraturan.</li>
        <li>Ia menerbitkan peraturan yang dicadangkan dalam <b>Federal Register</b>.</li>
        <li>Sesiapa sahaja boleh memberi komen: perniagaan, kumpulan berkepentingan, rakyat.</li>
        <li>Agensi mengeluarkan peraturan akhir, dengan menjawab komen yang penting.</li>
        <li>Mereka yang terkesan boleh mencabarnya di mahkamah.</li>
      </ol>
      <p>Agensi yang menggunakan budi bicara yang diwakilkan dengan cara ini termasuk Department of Homeland Security, Transportation, Veterans Affairs dan Education, Environmental Protection Agency (piawaian kualiti udara di bawah Clean Air Act), Federal Election Commission dan Securities and Exchange Commission.</p>
      <p>Selama empat puluh tahun, mahkamah menghormati tafsiran munasabah agensi terhadap statut yang kabur (<i>Chevron v. NRDC</i>, 1984). Dalam <i>Loper Bright Enterprises v. Raimondo</i> (2024), Mahkamah membatalkan <i>Chevron</i>: hakim mesti menggunakan pertimbangan bebas mereka sendiri untuk memutuskan sama ada agensi bertindak dalam kuasa statutnya, walaupun mereka boleh menimbang pandangan agensi. Peraturan agensi kini menghadapi semakan yang lebih teliti di mahkamah.</p>`,
    cam: { target: [ST.rules, 0.6, 0.2], az: 0, el: 28, dist: 48 }, lit: 'court2', look: {}, scene: 'rules',
    fig: "Notis dan ulasan",
  },
  {
    kicker: '2.14', title: "Memastikan birokrasi bertanggungjawab", sub: "penyeliaan, dompet dan presiden",
    body: `
      <p class="lede">Pegawai yang tidak dipilih bertanggungjawab kepada Kongres, presiden dan mahkamah.</p>
      <p><b>Kongres</b>:</p>
      <ul>
        <li><b>Pengawasan</b>, untuk memastikan undang-undang dilaksanakan seperti yang dimaksudkan: semakan, pemantauan dan penyeliaan agensi, serta siasatan dan pendengaran jawatankuasa tempat pegawai memberi keterangan. Pengawasan juga menyemak penggunaan kuasa eksekutif oleh presiden.</li>
        <li><b>Kuasa dompet</b>: peruntukan boleh menambah, mengurangkan atau melarang perbelanjaan agensi.</li>
        <li>Perundangan baharu boleh menulis semula kuasa agensi; Senat mengesahkan pegawai tertingginya; Congressional Review Act (1996) membolehkan Kongres membatalkan peraturan baharu melalui resolusi bersama.</li>
      </ul>
      <p><b>Presiden</b> melantik ketua agensi, boleh memecat ramai daripada mereka, mengarahkan agensi melalui perintah eksekutif, dan mencadangkan bajet mereka melalui Office of Management and Budget; ideologi dan pengaruh presiden membentuk cara agensi mengejar matlamat pentadbiran.</p>
      <p><b>Pemantauan pematuhan</b> menyemak bahawa dana digunakan dengan betul dan peraturan dipatuhi; ia juga boleh melambatkan pelaksanaan sesuatu dasar.</p>
      <p><b>Mahkamah</b> mendengar cabaran terhadap peraturan dan tindakan penguatkuasaan, dan sejak <i>Loper Bright</i> memutuskan sendiri maksud statut.</p>
      <p>Semakan ini boleh saling bertentangan. Seorang presiden mungkin mendesak agensi bertindak manakala jawatankuasa menentang, dan agensi, yang bertanggungjawab kepada kedua-duanya, mungkin memihak kepada pihak yang mengawal bajetnya.</p>`,
    cam: { target: [ST.checks, 0.6, 0.6], az: 0, el: 48, dist: 48 }, lit: 'onbureau', look: { chk: 4 }, scene: 'checks',
    fig: "Akauntabiliti",
  },
  {
    kicker: '2.15', title: "Dasar dan cabang kerajaan", sub: "bagaimana keempat-empatnya membuat dasar bersama",
    body: `
      <p class="lede">Tiada cabang yang membuat dasar bersendirian: setiap langkah boleh disekat, dibentuk semula atau dilewatkan oleh cabang lain.</p>
      <p>Idea dasar mesti melepasi kedua-dua dewan (2.1–2.3), bertahan daripada veto presiden (2.4–2.5), dilaksanakan oleh agensi yang mempunyai budi bicara sendiri (2.12–2.14), dan tahan semakan di mahkamah (2.8–2.11). Rajah menunjukkan setiap semakan serentak; anak panah yang menyala ialah semakan ke atas Kongres.</p>
      <p>Perkongsian kuasa antara cabang memberi kumpulan berkepentingan, negeri dan rakyat <b>pelbagai titik akses</b> untuk mempengaruhi dasar (melobi Kongres, membuat petisyen kepada agensi, menyaman di mahkamah) dan mengekang apa yang boleh dilakukan oleh mana-mana satu daripadanya. Memastikan birokrasi bertanggungjawab sukar atas sebab yang sama: Kongres, presiden dan mahkamah masing-masing menariknya ke arah matlamat sendiri.</p>
      <p>Struktur ini menghasilkan kesan yang boleh diramal:</p>
      <ul>
        <li><b>Kerajaan berpecah</b> menjadikan kebuntuan lebih mungkin: lebih sedikit undang-undang utama, pertikaian yang lebih panjang tentang pencalonan dan bajet. Ia juga boleh memaksa kompromi.</li>
        <li>Apabila Kongres tidak dapat bertindak, presiden beralih kepada perintah eksekutif dan agensi kepada peraturan, yang boleh dibatalkan oleh presiden seterusnya atau mahkamah.</li>
        <li>Penggal yang berbeza memberi ufuk yang berbeza: Dewan Perwakilan berdepan pengundi setiap 2 tahun, presiden setiap 4 (paling banyak dua kali), senator setiap 6, dan hakim tidak pernah.</li>
        <li>Mahkamah menyelesaikan konflik antara cabang, tetapi hanya dalam kes yang dibawa kepadanya.</li>
      </ul>
      <p>Dalam peperiksaan, terangkan sesuatu interaksi sebagai sebab dan akibatnya: nyatakan kuasa itu, cabang yang memegangnya, dan bagaimana ia mengehadkan cabang yang lain.</p>`,
    cam: { target: [ST.checks, 0.6, 0], az: 0, el: 52, dist: 52 }, lit: 'oncong', look: { chk: 2 }, scene: 'checks',
    fig: "Setiap semakan serentak",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const u = (s, k) => M.uOf(s, k);
const roll = (s, k, m) => { const t = M.tally(k, m, u(s, 'ch')); return [['yeas', `${t.yea}`], ['nays', `${t.nay}`]]; };
const plan = s => { const a = M.distAt(u(s, 'dist'), 0), b = M.distAt(u(s, 'dist'), 1); return [a, b]; };
const desk = s => M.deskAt(u(s, 'desk'));
export const PLATES = {
  house: { text: `Dewan Perwakilan: ${H.seats} ahli, kerusi diagihkan antara negeri mengikut penduduk selepas setiap banci. Penggal dua tahun; setiap ahli berdepan pengundi setiap November berselang. Kerusi naik merah untuk setuju, kelabu untuk tidak setuju, apabila undian dipanggil.`, facts: s => [['members', `${H.seats}`], ["majoriti (semua mengundi)", `${M.majority(H.seats)}`], ["daerah purata", `${n(H.perSeat)} people`], ...roll(s, 0, 0)] },
  senate: { text: `Senat: dua senator bagi setiap negeri, penggal enam tahun, satu pertiga dipilih setiap dua tahun. Perbahasan tanpa had: menamatkannya memerlukan cloture, tiga perlima daripada senator.`, facts: s => [['senators', `${S.seats}`], ['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ...roll(s, 1, 0)] },
  htally: { text: "Undi setuju (merah) dan tidak setuju (kelabu) Dewan Perwakilan berbanding garis yang mesti dicapai oleh undian: majoriti untuk rang undang-undang, dua pertiga untuk membatalkan veto.", facts: () => [['majority', `${M.majority(H.seats)}`], ['two-thirds', `${M.OVR.house}`], ["undi hipotesis", `${V0.house} untuk rang undang-undang, ${V1.house} untuk membatalkan veto`]] },
  stally: { text: "Undi setuju dan tidak setuju Senat. Untuk rang undang-undang, majoriti tidak mencukupi: tanpa 60 undi untuk cloture, filibuster menghentikannya. Untuk membatalkan veto, 67.", facts: () => [['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ['two-thirds', `${M.OVR.senate}`], ["undi hipotesis", `${V0.senate} untuk rang undang-undang, ${V1.senate} untuk membatalkan veto`]] },
  introduced: { text: "Setiap rang undang-undang yang dikemukakan dalam Kongres ke-118 (2023–24), satu blok bagi setiap seratus. Mana-mana ahli boleh mengemukakan rang undang-undang; kebanyakannya tidak pernah diambil tindakan.", facts: () => [['bills', n(B[0].n)], ['blocks', `${M.BLOCKS[0]}`]] },
  reported: { text: "Rang undang-undang yang dilaporkan oleh jawatankuasa: dihantar ke dewan selepas pendengaran dan markup. Jawatankuasa ialah tempat kebanyakan rang undang-undang gugur.", facts: () => [['reported', n(B[1].n)], ["daripada yang dikemukakan", pc(B[1].n / B[0].n, 1)]] },
  passed: { text: "Rang undang-undang yang diluluskan oleh dewan tempat ia bermula. Setiap satu kemudian mesti diluluskan oleh dewan satu lagi dengan perkataan yang sama.", facts: () => [['passed', n(B[2].n)], ["daripada yang dikemukakan", pc(B[2].n / B[0].n, 1)]] },
  law: { text: "Undang-undang awam yang digubal oleh Kongres ke-118: ditandatangani oleh presiden, atau diluluskan walaupun dibatalkan melalui veto.", facts: () => [["undang-undang awam", n(B[3].n)], ["daripada rang undang-undang yang dikemukakan", pc(M.lawShare, 1)]] },
  path: { text: "Pengenalan, jawatankuasa, dewan bagi setiap dewan, persidangan bersama jika versinya berbeza, kemudian presiden.", facts: () => B.map(b => [b.name, n(b.n)]) },
  mand: { text: "Perbelanjaan mandatori: dibayar kepada semua yang layak di bawah undang-undang sedia ada, tanpa undian tahunan. Bahagian terbesar ialah Social Security, Medicare dan Medicaid.", facts: () => [["tahun fiskal 2024", `$${M.OUTLAYS.mandatory} trilion`], ['share', pc(M.share('mandatory'))]] },
  disc: { text: `Perbelanjaan budi bicara: ditetapkan setiap tahun dalam ${M.APPROP.bills} rang undang-undang peruntukan biasa. Dibina semula dalam rajah seperti Kongres mesti membinanya semula setiap tahun.`, facts: () => [["tahun fiskal 2024", `$${M.OUTLAYS.discretionary} trilion`], ['share', pc(M.share('discretionary'))]] },
  interest: { text: "Faedah bersih atas hutang persekutuan: terhutang walau apa pun keputusan Kongres.", facts: () => [["tahun fiskal 2024", `$${M.OUTLAYS.interest.toFixed(3)} trilion`], ['share', pc(M.share('interest'))]] },
  voters: { text: "Lima puluh pengundi (andaian). Pada halaman gerimander, merah dan biru ialah dua parti; pada halaman mahkamah, merah ialah kumpulan minoriti.", facts: () => [["parti merah", `${M.RED.filter(Boolean).length} daripada 50`], ["kumpulan minoriti", `${M.MINOR.filter(Boolean).length} daripada 50`]] },
  seats: { text: "Lantai setiap daerah: diwarnai mengikut parti yang menang; pada halaman mahkamah, dinaikkan mengikut berat satu undi di situ.", facts: s => { const [a, b] = plan(s); return [["pelan partisan", `${M.PLANS[a.v < 0.5 ? a.p : a.q].name}`], ["kerusi merah", `${M.seatsRed(a.v < 0.5 ? a.p : a.q)} daripada 5`], ["pelan mahkamah", `${M.PLANS[b.v < 0.5 ? b.p : b.q].name}`]]; } },
  lines: { text: "Sempadan daerah, dilukis semula oleh negeri selepas setiap banci. Pengundi yang sama memilih ahli yang berbeza apabila sempadan berubah.", facts: () => M.PLANS.slice(0, 3).map((p, k) => [p.name, `merah ${M.seatsRed(k)}, biru ${5 - M.seatsRed(k)}`]) },
  congress: { text: "Kongres mengemukakan rang undang-undang itu, yang diluluskan oleh kedua-dua dewan dalam bentuk yang sama. Apabila Kongres berehat, rang undang-undang yang tidak dapat dikembalikan kepadanya gugur tanpa ditandatangani.", facts: s => [['now', desk(s).k === 3 ? 'adjourned' : "dalam sesi"]] },
  desk: { text: "Presiden: menandatangani, memveto, atau membiarkan hari berlalu.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  calendar: { text: `Sepuluh hari, kecuali hari Ahad. Jika presiden tidak berbuat apa-apa, rang undang-undang itu menjadi undang-undang, kecuali Kongres telah berehat: maka ia menjadi veto saku.`, facts: s => [['ending', M.CASES[desk(s).k].name]] },
  lawpile: { text: "Digubal: diberi nombor sebagai undang-undang awam dan dimasukkan ke dalam statut.", facts: () => [["Kongres ke-118", `${n(B[3].n)} undang-undang awam`]] },
  dbill: { text: "Rang undang-undang yang didaftarkan: perkataan yang sama diluluskan oleh kedua-dua dewan.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  returns: { text: "Rang undang-undang yang ditandatangani (atau dibiarkan sepuluh hari semasa persidangan) masuk ke buku statut; rang undang-undang yang diveto kembali ke dewan tempat ia bermula.", facts: () => [['override', `dua pertiga setiap dewan`]] },
  pres: { text: "Presiden: panglima tertinggi, diplomat utama, eksekutif utama. Perkara II menyenaraikan kuasa secara ringkas; amalan telah melengkapkannya.", facts: () => [['term', "4 tahun"], ['limit', `${M.AMEND22.terms} penggal dipilih (Pindaan ke-22, ${M.AMEND22.year})`]] },
  treaty: { text: `Perjanjian berkuat kuasa hanya apabila dua pertiga senator yang hadir bersetuju: ${M.TREATY} daripada 100 apabila semua mengundi.`, facts: s => { const w = consent(u(s, 'routes')); return [["senator diperlukan", `${M.TREATY}`], ["sedang bersetuju", `${w}`]]; } },
  direct: { text: "Perjanjian eksekutif (dengan negara lain) dan perintah eksekutif (kepada cabang eksekutif) tidak memerlukan undian Kongres. Mahkamah, Kongres dan presiden seterusnya masih boleh membatalkannya.", facts: () => [["undi Kongres", 'none']] },
  ends: { text: "Berkuat kuasa: mengikat sehingga ditarik balik, dibatalkan atau digugurkan.", facts: () => [] },
  podium: { text: "Bully pulpit: presiden bercakap terus kepada rakyat, dalam ucapan, perutusan dan hantaran.", facts: () => [['required', "Maklumat State of the Union (Perkara II, §3)"]] },
  waves: { text: "Mesej yang tersebar dalam kalangan orang ramai.", facts: s => [['reached', `${Math.round(100 * M.smooth(M.PUBLIC.ring[0], M.PUBLIC.ring[1], u(s, 'pulpit')))}% daripada perjalanan`]] },
  public: { text: "Orang ramai mendengar presiden dan menekan ahli Kongres mereka: going public.", facts: () => [] },
  congress2: { text: "Kongres merasai tekanan daripada pengundi kawasan: panggilan, surat, tinjauan pendapat, undi.", facts: () => [] },
  gauge: { text: "Perlembagaan, yang menjadi ukuran mahkamah bagi setiap undang-undang. Federalist No. 78: “No legislative act, therefore, contrary to the Constitution, can be valid.”", facts: () => [['established', "Marbury v. Madison, 1803"]] },
  belt: { text: "Akta Kongres (dan, di bawah Supremacy Clause, undang-undang negeri) yang melalui semakan.", facts: () => [] },
  laws: { text: "Akta dalam semakan. Yang merah, Seksyen 13 Judiciary Act of 1789, cuba memperluas bidang kuasa asal Mahkamah Agung melebihi Perkara III: terbatal.", facts: s => { const r = M.reviewAt(u(s, 'review')); return [['now', M.LAWS[r.k].name], ['result', M.LAWS[r.k].fits ? 'constitutional' : 'void']]; } },
  district: { text: `${M.COURTS.district} mahkamah daerah: mahkamah perbicaraan, dengan bidang kuasa asal bagi kebanyakan kes persekutuan. Seorang hakim, selalunya juri.`, facts: () => [["mahkamah daerah", `${M.COURTS.district}`]] },
  appeals: { text: `${M.COURTS.appeals} mahkamah rayuan: ${M.COURTS.regional} litar serantau dan Federal Circuit. Panel hakim menyemak rekod perbicaraan; tiada juri, tiada bukti baharu.`, facts: () => [["mahkamah rayuan", `${M.COURTS.appeals}`]] },
  justices: { text: "Mahkamah Agung: sembilan hakim. Empat undi memberikan certiorari; majoriti memutuskan.", facts: s => [['justices', `${M.COURTS.justices}`], ["untuk membenarkan semakan", `${M.COURTS.cert}`], ["keputusan ditunjukkan", `${M.DECISION.majority}–${M.DECISION.dissent} (andaian)`], ['moment', u(s, 'courts') < M.CASE.vote[0] ? 'certiorari' : 'decision']] },
  case: { text: "Satu kes: dibicarakan di mahkamah daerah, dirayu ke litarnya, kemudian petisyen certiorari kepada Mahkamah Agung.", facts: () => [] },
  committee: { text: "Jawatankuasa Kongres (atau subjawatankuasa) yang mempunyai bidang kuasa ke atas dasar itu: ia membenarkan dan membiayai agensi.", facts: () => [['example', "jawatankuasa pertanian"]] },
  agency: { text: "Agensi yang melaksanakan dasar itu dan menulis peraturannya.", facts: () => [['example', "Jabatan Pertanian"]] },
  group: { text: "Kumpulan berkepentingan yang ahlinya terkesan oleh dasar itu.", facts: () => [['example', "kumpulan petani"]] },
  flows: { text: "Pembiayaan dan kuasa, maklumat, peraturan yang menyokong, kepakaran, sokongan kempen, undang-undang mesra: setiap pihak mendapat apa yang diperlukan daripada yang lain, dan orang luar disingkirkan.", facts: () => [] },
  network: { text: "Rangkaian isu: jaringan yang lebih luas dan longgar bagi orang yang berminat dalam sesuatu dasar, selalunya tidak sependapat.", facts: () => [] },
  statute: { text: "Statut: Kongres mewakilkan kuasa dalam istilah yang luas.", facts: () => [] },
  draft: { text: "Agensi menggubal peraturan untuk melaksanakan statut itu.", facts: () => [] },
  register: { text: "Peraturan yang dicadangkan diterbitkan dalam Federal Register untuk dibaca oleh sesiapa sahaja.", facts: () => [] },
  comments: { text: "Ulasan awam: sesiapa sahaja boleh memberi ulasan, dan agensi mesti mempertimbangkan ulasan yang penting.", facts: s => [["ulasan dilukis", `${Math.floor(M.smooth(M.RULE[3][0], M.RULE[3][1], u(s, 'rules')) * M.COMMENTS)}`]] },
  final: { text: "Peraturan akhir, dengan jawapan agensi kepada ulasan: undang-undang yang mengikat.", facts: () => [] },
  court2: { text: "Semakan mahkamah. Sejak Loper Bright (2024), hakim memutuskan sendiri sama ada peraturan itu dalam kuasa yang diberikan statut; mereka tidak lagi menurut tafsiran munasabah agensi tentang statut yang kabur (Chevron, 1984, dibatalkan).", facts: () => [["Chevron", "dibatalkan, 28 Jun 2024"]] },
  doc: { text: "Peraturan itu, daripada perkataan statut yang luas kepada butiran yang mengikat.", facts: () => [] },
  congress3: { text: "Kongres: membuat undang-undang, mengawal perbendaharaan, mengawasi eksekutif.", facts: () => [] },
  president3: { text: "Presiden: melaksanakan undang-undang, memimpin tentera, mencalonkan pegawai dan hakim.", facts: () => [] },
  courts3: { text: "Mahkamah: memutuskan kes, dan bersama itu makna undang-undang dan Perlembagaan.", facts: () => [] },
  bureau: { text: `Birokrasi: ${M.DEPTS} jabatan eksekutif dan banyak agensi, melaksanakan undang-undang.`, facts: () => [] },
  onpres: { text: "Semak imbang ke atas presiden: Kongres mengatasi veto, mendakwa, mengesahkan pelantikan, bersetuju dengan perjanjian dan mengawal dana; mahkamah memutuskan tindakan itu tidak sah.", facts: () => [['override', `${M.OVR.house} House, ${M.OVR.senate} Senate`]] },
  oncong: { text: "Semak imbang ke atas Kongres: veto dan agenda presiden; semakan kehakiman oleh mahkamah.", facts: () => [] },
  oncourt: { text: "Semak imbang ke atas mahkamah: presiden mencalonkan; Senate mengesahkan; Kongres menetapkan bidang kuasa, boleh mendakwa hakim dan mencadangkan pindaan.", facts: () => [] },
  onbureau: { text: "Akauntabiliti birokrasi: pengawasan dan pembiayaan Kongres; pelantikan, pemecatan dan perintah presiden; semakan peraturan oleh mahkamah.", facts: () => [] },
};
// how many senators have consented so far in the treaty route (mirrors world.js)
function consent(u) { return Math.round(M.TREATY * M.smooth(0.2, 0.6, u)) * (u < 0.92 ? 1 : 0); }
