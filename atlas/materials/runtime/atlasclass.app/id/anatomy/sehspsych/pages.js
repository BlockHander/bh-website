// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "Bab 14", title: "Psikologi olahraga", sub: "kepribadian: sifat dan situasi",
    body: `
      <p class="lede">Kepribadian adalah kumpulan ciri yang membuat seseorang unik dan membentuk cara ia cenderung berpikir, merasa, dan berperilaku. Psikolog olahraga bertanya apakah kepribadian dapat meramalkan siapa yang berolahraga dan siapa yang berhasil di dalamnya.</p>
      <ul>
        <li><b>Teori sifat</b> mengatakan perilaku berasal dari sifat yang stabil dan bertahan di dalam diri seseorang. Eysenck menguraikan dua dimensi: <b>introversi–ekstroversi</b> dan <b>stabilitas–neurotisisme</b>. Keempat sudutnya sesuai dengan temperamen lama:</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>Teori sifat kurang baik meramalkan perilaku: sebuah sifat menggambarkan apa yang biasanya dilakukan seseorang, bukan apa yang akan dilakukannya pada hari tertentu. Pemain yang tenang saat latihan bisa agresif pada final.</p>
      <p><b>Pandangan interaksionis</b> menggabungkan keduanya: perilaku adalah fungsi dari pribadi dan lingkungan, <b>B = f(P, E)</b>. Pada gambar, titik biru adalah posisi sifat seorang pemain rugbi hipotetis; titik merah adalah perilaku yang muncul pada tiap dari ${M.SITUATIONS.length} situasi. Pelatih memakai pandangan ini ketika memprediksi bagaimana atlet akan bereaksi di bawah tekanan, bukan hanya mengandalkan tes kepribadian.</p>
`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "Sifat dan situasi",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "Mempelajari sebuah kepribadian", sub: "pembelajaran sosial dan perubahan kepribadian",
    body: `
      <p class="lede">Teori belajar sosial (Bandura) mengatakan perilaku, termasuk sebagian besar yang kita sebut kepribadian, dipelajari dengan mengamati orang lain dan meniru apa yang diperkuat.</p>
      ${tbl(['process', "apa yang terjadi"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>Pada gambar, busur biru adalah tembakan seorang model yang terampil. Pengamat memperhatikan, menyimpannya, mencoba mereproduksinya, dan termotivasi untuk terus mencoba: setiap percobaan mempertahankan ${f(100 * M.MISS_R)}% dari kesalahan sebelumnya, sehingga pada percobaan keempat kesalahannya ${f(100 * M.miss(3) / M.MISS0)}% dari yang pertama (ilustrasi).</p>
      <p>Model paling banyak ditiru bila <b>berstatus tinggi</b> (seorang profesional, seorang kapten), <b>mirip</b> dengan pengamat (usia, jenis kelamin, cabang olahraga), dan <b>diganjar</b> atas apa yang dilakukannya. Beginilah agresi, sportivitas, atau rutinitas sebelum memukul menyebar di sebuah tim.</p>
      <p><b>Perubahan kepribadian</b>: sifat cukup stabil, tetapi tidak tetap. Kepribadian dapat bergeser melalui pendewasaan, peran dan pengalaman baru (menjadi kapten, cedera), dan melalui belajar sosial. Keikutsertaan jangka panjang dalam olahraga dapat membangun sifat seperti kesungguhan dan kestabilan emosi, meskipun sulit memisahkannya dari orang-orang dengan sifat itu yang memilih olahraga.</p>
`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "Pembelajaran sosial",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "Ketangguhan mental", sub: "4C",
    body: `
      <p class="lede">Ketangguhan mental adalah kumpulan sikap dan nilai yang memungkinkan atlet terus tampil baik di bawah tekanan, bertahan melewati kegagalan, dan menghadapi tantangan. Satu model yang banyak dipakai menguraikannya dengan empat komponen, yaitu 4C:</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>Gambar ini membandingkan dua atlet hipotetis saat tekanan naik. Keduanya mulai pada ${f(100 * M.TOUGH.top)}% dari terbaik mereka; pada tekanan maksimum atlet yang lebih tangguh masih mencapai ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%, yang kurang tangguh ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}% (ilustrasi).</p>
      <p>Ketangguhan mental sebagian merupakan watak dan sebagian dikembangkan: melalui pengalaman menghadapi tekanan, pelatihan yang mendukung, dan keterampilan psikologis seperti penetapan sasaran, pencitraan, dan bicara pada diri sendiri. Ia diukur dengan kuesioner, yang bergantung pada laporan diri yang jujur.</p>
`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "Performa di bawah tekanan",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Ramalan yang terwujud dengan sendirinya", sub: "harapan yang menjadi kenyataan",
    body: `
      <p class="lede">Ramalan yang terpenuhi dengan sendirinya adalah ekspektasi yang menyebabkan dirinya sendiri menjadi kenyataan. Keyakinan pelatih tentang seorang atlet mengubah cara atlet itu diperlakukan, dan perlakuan itu mengubah atletnya.</p>
      ${tbl(['stage', "apa yang terjadi"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>Pada gambar, dua atlet hipotetis mulai dengan skor yang sama, ${M.PROPH.start}. Satu diharapkan tampil baik dan mendapat ${M.PROPH.up} poin setiap putaran lingkaran; yang lain diharapkan kesulitan dan kehilangan ${M.PROPH.down}. Setelah ${M.PROPH.laps} putaran, mereka berada di ${M.prophHi(M.PROPH.laps)} dan ${M.prophLo(M.PROPH.laps)}: selisih ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} poin yang bermula dari sebuah keyakinan (ilustrasi).</p>
      <p>Atlet juga melakukannya pada diri sendiri: atlet yang mengharapkan kegagalan mungkin berlatih lebih sedikit dan menyerah lebih cepat. Pelatih dapat menghindari lingkaran negatif itu dengan mendasarkan ekspektasi pada bukti, memberi setiap atlet umpan balik dan pujian atas usaha, dan meninjau kesan pertama.</p>
      <p><b>Dampak kesehatan</b>: ketangguhan mental dikaitkan dengan koping stres yang lebih baik, kecemasan dan depresi yang lebih rendah, dan kepatuhan yang lebih baik pada rehabilitasi; tetapi budaya “tangguh” yang tidak mendorong pengakuan atas rasa sakit atau kesulitan dapat membuat atlet menyembunyikan cedera dan masalah kesehatan mental.</p>
`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "Ramalan yang terwujud dengan sendirinya",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Teori atribusi", sub: "menjelaskan kemenangan dan kekalahan",
    body: `
      <p class="lede">Atribusi adalah alasan yang diberikan orang untuk hasil mereka. Weiner menggolongkannya menurut <b>lokus kausalitas</b> (internal atau eksternal), <b>stabilitas</b> (stabil atau tidak stabil), dan <b>keterkendalian</b>.</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>Gambar ini mengirim tiap penjelasan ke selnya. Atlet cenderung menunjukkan <b>bias menguntungkan diri</b>: kemenangan dikaitkan dengan penyebab internal (kemampuan, usaha), kekalahan dengan penyebab eksternal (nasib, lawan), yang melindungi harga diri.</p>
      <p>Atribusi membentuk apa yang terjadi berikutnya. Mengaitkan kekalahan dengan penyebab yang <b>stabil</b> meramalkan hasil yang sama lain kali; mengaitkannya dengan penyebab <b>internal, stabil, tak terkendali</b> (“Saya memang tidak cukup baik”), berulang kali, dapat menimbulkan <b>ketidakberdayaan yang dipelajari</b>: keyakinan bahwa kegagalan tak terelakkan. <b>Pelatihan ulang atribusi</b> mengajari atlet menjelaskan kegagalan dengan penyebab yang terkendali dan tidak stabil, terutama usaha dan strategi, yang menjaga motivasi tetap hidup.</p>
`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "Atribusi menurut Weiner",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "Motivasi berprestasi", sub: "mendekati keberhasilan atau menghindari kegagalan",
    body: `
      <p class="lede">Motivasi adalah arah dan intensitas usaha. Teori motivasi berprestasi Atkinson mengatakan setiap atlet memiliki dua motif sekaligus: <b>kebutuhan untuk berprestasi</b> (NAch, Ms) dan <b>kebutuhan untuk menghindari kegagalan</b> (NAF, Maf).</p>
      <p>Kecenderungan mendekati suatu tugas bergantung pada motif-motif itu, peluang berhasil Ps, dan nilai insentif keberhasilan, 1 − Ps (mengalahkan tugas yang sulit terasa lebih baik):</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>Contoh pengerjaan: seorang atlet dengan Ms = ${M.NACH.ms} dan Maf = ${M.NACH.maf} menghadapi tugas dengan Ps = ${M.PS_EX}. T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}. Pada Ps = 0.5 nilainya ${f(M.tend(M.NACH, 0.5), 3)}, yang paling besar yang pernah dirasakan atlet ini.</p>
      <ul>
        <li><b>NAch tinggi</b> (merah): mencari tantangan, lebih menyukai tugas yang peluangnya sekitar 50:50, bertahan setelah gagal, berani mengambil risiko, menyambut umpan balik.</li>
        <li><b>NAF tinggi</b> (biru): T negatif; paling enggan pada 50:50, sehingga memilih tugas yang sangat mudah (keberhasilan pasti) atau yang mustahil sulit (kegagalan tidak memalukan), dan cepat menyerah.</li>
      </ul>
      <p>Pelatih menaikkan NAch dengan menetapkan tugas yang tingkat kesulitannya sedang dan dapat dicapai, memberi ganjaran pada usaha, dan mengurangi hukuman atas kegagalan.</p>
`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "Motivasi berprestasi",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "Orientasi tugas dan orientasi ego", sub: "apa yang dianggap keberhasilan",
    body: `
      <p class="lede">Teori tujuan prestasi mengatakan atlet berbeda dalam cara menilai keberhasilan. Atlet yang <b>berorientasi tugas</b> menilainya terhadap diri sendiri: belajar, membaik, rekor pribadi. Atlet yang <b>berorientasi ego</b> menilainya terhadap orang lain: menang, mengalahkan pesaing, tampak lebih mampu. Keduanya independen: seorang atlet bisa tinggi pada keduanya.</p>
      <p>Gambar ini menunjukkan musim seorang pelari 5000 m hipotetis dengan ${M.RACES.length} perlombaan. Waktunya turun dari ${M.mmss(M.RACES[0].t)} menjadi ${M.mmss(M.RACES[M.RACES.length - 1].t)}, perbaikan sebesar ${M.GAIN} s; tetapi para pesaing makin kuat, dan peringkatnya bergeser dari ${M.RACES[0].place} ke ${M.RACES[M.RACES.length - 1].place}.</p>
      <ul>
        <li>Dibaca secara berorientasi tugas (merah), musim itu adalah keberhasilan yang stabil.</li>
        <li>Dibaca secara berorientasi ego (biru), musim itu tampak seperti kegagalan, dan dengan persepsi kemampuan yang rendah hal itu mengundang kecemasan, penghindaran tantangan, dan putus dari olahraga.</li>
      </ul>
      <p>Orientasi tugas dikaitkan dengan ketekunan, usaha, kesenangan, dan sportivitas; orientasi ego yang tinggi, terutama dengan kepercayaan diri rendah, dengan kecemasan dan risiko berbuat curang yang lebih tinggi. Tugas tinggi dengan ego tinggi sering menjadi profil para pelaku elite.</p>
`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "Satu musim, dua pembacaan",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "Penentuan nasib sendiri", sub: "motivasi intrinsik dan ekstrinsik",
    body: `
      <p class="lede"><b>Motivasi intrinsik</b> datang dari dalam: bermain demi kesenangan, minat, atau tantangan kegiatan itu. <b>Motivasi ekstrinsik</b> datang dari luar: hadiah, piala, pujian, uang, atau menghindari hukuman.</p>
      <p>Teori determinasi diri (Deci dan Ryan) memandang motivasi sebagai sebuah <b>kontinum</b> menurut seberapa besar ia ditentukan oleh diri sendiri:</p>
      ${tbl(['regulation', "atlet bermain…"], M.SDT.map(r => [r.name, r.is]))}
      <p>Pergerakan menuju ujung intrinsik bergantung pada tiga <b>kebutuhan psikologis dasar</b>: <b>otonomi</b> (pilihan), <b>kompetensi</b> (merasa mampu), dan <b>keterkaitan</b> (rasa memiliki). Pada gambar, ketiga kebutuhan itu terisi sepanjang musim dan motivasi atlet bergeser di sepanjang kontinum bersamanya.</p>
      <p>Motivasi yang lebih ditentukan diri sendiri meramalkan lebih banyak usaha, ketekunan, kesenangan, dan kesejahteraan, serta lebih sedikit putus. Pelatih mendukungnya dengan menawarkan pilihan, menjelaskan alasan, memberi umpan balik yang informatif, dan membangun ikatan tim.</p>
`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "Kontinum penentuan nasib sendiri",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "Enam mini-teori", sub: "bagian-bagian teori penentuan nasib sendiri",
    body: `
      <p class="lede">Teori determinasi diri disusun dari enam mini-teori, yang masing-masing menjelaskan satu bagian motivasi.</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>Gambar ini menunjukkan <b>teori evaluasi kognitif</b> yang bekerja. Dua kelompok hipotetis mulai dengan skor minat ${M.CET.start}. Pada minggu ke-${M.CET.reward} keduanya mendapat hadiah yang sama. Ketika hadiah itu dirasakan <b>informasional</b> (menunjukkan bahwa atlet kompeten), minat naik menuju ${M.CET.info}; ketika dirasakan <b>mengendalikan</b> (“kamu bermain demi ini”), minat turun menuju ${M.CET.ctrl}. Pada minggu ke-${lastW} mereka berada di ${f(M.cet(M.CET.info, lastW))} dan ${f(M.cet(M.CET.ctrl, lastW))} (ilustrasi).</p>
      <p>Jadi piala, beasiswa, atau pujian yang sama dapat menaikkan atau menurunkan motivasi intrinsik, bergantung pada cara pemberian dan penerimaannya. <b>Teori integrasi organismik</b> menjelaskan bagaimana alasan ekstrinsik dapat terinternalisasi, seperti ketika seorang atlet junior yang berlatih demi persetujuan orang tua akhirnya menghargai kebugaran untuk dirinya sendiri.</p>
`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "Teori evaluasi kognitif",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "Iklim motivasi", sub: "penguasaan atau performa",
    body: `
      <p class="lede">Iklim motivasional adalah suasana yang diciptakan pelatih (serta orang tua dan rekan setim) tentang apa yang dianggap keberhasilan.</p>
      <ul>
        <li>Iklim <b>penguasaan</b> (melibatkan tugas) memberi ganjaran pada usaha, peningkatan, dan kerja sama; kesalahan adalah bagian dari belajar; setiap pemain punya peran.</li>
        <li>Iklim <b>performa</b> (melibatkan ego) memberi ganjaran pada kemenangan dan menjadi yang terbaik; kesalahan dihukum; perhatian tertuju pada yang paling mampu; pemain saling dibandingkan.</li>
      </ul>
      <p>Pada gambar, iklim pelatih bergeser di antara keduanya dan empat hasil mengikuti (skor ilustrasi dari 100):</p>
      ${tbl(['outcome', "iklim performa", "iklim penguasaan"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>Iklim penguasaan secara konsisten dikaitkan dengan lebih banyak kesenangan, usaha, dan ketekunan serta lebih sedikit kecemasan dan putus, terutama pada atlet muda. Salah satu kerangka untuk membangunnya adalah TARGET: bagaimana <b>T</b>ask (tugas), <b>A</b>uthority (wewenang), <b>R</b>ecognition (pengakuan), <b>G</b>rouping (pengelompokan), <b>E</b>valuation (evaluasi), dan <b>T</b>ime (waktu) diatur.</p>
`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "Iklim motivasi",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Gairah dan kecemasan", sub: "kognitif dan somatik",
    body: `
      <p class="lede"><b>Gairah</b> (arousal) adalah aktivasi fisik dan mental yang umum, dari tidur lelap sampai kegembiraan yang intens. Sifatnya netral. <b>Kecemasan</b> adalah keadaan emosi negatif berupa khawatir dan gugup yang menyertai gairah tinggi.</p>
      <ul>
        <li><b>Kecemasan sifat</b>: kecenderungan stabil untuk memandang situasi sebagai ancaman. <b>Kecemasan keadaan</b>: seberapa cemas seseorang saat ini, yang berubah dari saat ke saat.</li>
        <li><b>Kecemasan kognitif</b>: bagian mental, kekhawatiran dan pikiran negatif tentang penampilan.</li>
        <li><b>Kecemasan somatik</b>: bagian fisik, respons tubuh yang dirasakan: denyut jantung naik, perut mulas, telapak tangan berkeringat, otot tegang.</li>
      </ul>
      <p>Teori kecemasan multidimensi mengatakan keduanya berperilaku berbeda. Gambar ini (ilustrasi) menelusuri seminggu sebelum pertandingan: kecemasan kognitif tinggi sejak berhari-hari sebelumnya dan naik perlahan; kecemasan somatik tetap rendah sampai sesaat sebelum mulai, memuncak, lalu turun setelah permainan dimulai. Kepercayaan diri ditunjukkan stabil.</p>
      <p>Teori ini meramalkan bahwa performa turun terus seiring naiknya kecemasan kognitif, mengikuti U terbalik terhadap kecemasan somatik, dan naik seiring kepercayaan diri. Kecemasan diukur dengan kuesioner (laporan diri), ukuran fisiologis (denyut jantung, kortisol), atau pengamatan.</p>
`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "Seminggu sebelum pertandingan",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teori dorongan dan U terbalik", sub: "gairah dan performa",
    body: `
      <p class="lede">Dua teori yang lebih lama menghubungkan gairah dengan performa.</p>
      <p><b>Teori dorongan</b> (drive theory): performa = kebiasaan × dorongan, <b>P = H × D</b>. Gairah yang naik membuat <b>respons dominan</b> (yang paling dikuasai) lebih mungkin muncul. Bagi ahli, respons itu benar, sehingga performa terus naik; bagi pemula sering salah, sehingga gairah memperburuk keadaan (grafik kiri, ilustrasi). Contoh: H = ${M.DRIVE_EX.h} dan D = ${M.DRIVE_EX.d} menghasilkan P = ${f(DRIVE_P, 2)}. Teori ini tidak dapat menjelaskan ahli yang gagal (choke) pada gairah yang sangat tinggi.</p>
      <p><b>Hipotesis U terbalik</b>: performa membaik seiring gairah naik sampai tingkat sedang yang <b>optimal</b>, lalu menurun. Titik optimumnya bergantung pada tugas dan pelakunya (grafik kanan):</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>Ahli dan ekstrover cenderung mampu menghadapi gairah yang lebih tinggi daripada pemula dan introver. Kritiknya: penurunan setelah puncak digambarkan bertahap dan simetris, dan gairah diperlakukan sebagai satu hal, mengabaikan perbedaan antara kecemasan kognitif dan somatik.</p>
`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "Teori dorongan dan U terbalik",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teori katastrofe", sub: "ketika performa runtuh",
    body: `
      <p class="lede">Teori katastrofe (Hardy dan Fazey) menambahkan kecemasan kognitif pada U terbalik. Performa bergantung pada gairah fisiologis <i>dan</i> kecemasan kognitif secara bersamaan.</p>
      <ul>
        <li>Dengan <b>kecemasan kognitif rendah</b> (abu-abu), gairah dan performa mengikuti U terbalik yang landai.</li>
        <li>Dengan <b>kecemasan kognitif tinggi</b> (merah), gairah yang naik pada mulanya memperbaiki performa, bahkan melampaui kurva yang tenang; tetapi lewat suatu titik terjadi penurunan besar yang mendadak, yaitu <b>katastrofe</b>, bukan penurunan bertahap.</li>
      </ul>
      <p>Ikuti pelaku pada gambar: naik di sepanjang kurva atas, runtuh pada gairah ${M.CAT.peak}, lalu berada di cabang bawah. Menurunkan gairah sedikit tidak mengembalikan performa: gairah harus turun jauh di bawah titik runtuh (di sini sampai ${M.CAT.back}) sebelum pelaku dapat kembali ke kurva atas. Ketertinggalan ini disebut <b>histeresis</b>.</p>
      <p>Pelajaran praktis: pada katastrofe, atlet perlu rileks secara fisik (pernapasan, relaksasi otot) dan menata ulang pikirannya (mengurangi kekhawatiran) sebelum pulih; ini menjelaskan “choking”, ketika pelaku yang terampil mendadak berantakan di bawah tekanan.</p>
`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "Teori katastrofe",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Zona fungsi optimal", sub: "zona individual (IZOF)",
    body: `
      <p class="lede">Model zona fungsi optimal individual (IZOF) dari Hanin mengatakan setiap atlet memiliki <b>zona</b> kecemasan pra-pertandingannya sendiri tempat ia tampil paling baik. Zona itu berupa rentang, bukan satu titik, dan bisa berada di mana saja dari rendah sampai tinggi.</p>
      ${tbl(['athlete', "zona (skala 20–80)"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>Pada gambar, satu pembacaan kecemasan menyapu skala untuk tiga atlet hipotetis; tiap titik menyala merah hanya di dalam zona atlet itu. Pembacaan ${M.IZ_EX} ideal untuk ${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}, tetapi jauh terlalu tinggi untuk ${M.ATHLETES[0].name.toLowerCase()} dan terlalu rendah untuk ${M.ATHLETES[2].name.toLowerCase()}.</p>
      <p>Tidak seperti U terbalik, IZOF tidak mengasumsikan titik optimum sedang untuk semua orang. Pelatih menemukan zona tiap atlet dari skor kecemasannya sebelum penampilan terbaik dan terburuknya, lalu membantu menaikkan atau menurunkan kecemasan ke dalam zona itu. Versi yang lebih baru memasukkan emosi positif dan negatif, bukan hanya kecemasan.</p>
`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "Zona individual",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "Penanggulangan", sub: "berfokus pada masalah dan berfokus pada emosi",
    body: `
      <p class="lede">Stres muncul ketika atlet menganggap bahwa tuntutan padanya melebihi sumber dayanya untuk memenuhinya. Stres bergantung pada penilaian: final yang sama merupakan ancaman bagi satu pemain dan tantangan bagi yang lain.</p>
      <p>Pada gambar, tuntutan menumpuk di satu sisi balok (${M.DEMANDS.join(', ').toLowerCase()}) dan menjungkirkannya ke arah stres; lalu sumber daya dan koping (${M.RESOURCES.join(', ').toLowerCase()}) mengembalikannya mendatar.</p>
      <p><b>Koping</b> adalah upaya sadar untuk mengelola tuntutan itu:</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>Sebagian besar atlet memakai campuran. Keterampilan koping dapat dipelajari dan dilatih, sama seperti keterampilan fisik, misalnya dengan melatih rutinitas pernapasan saat latihan sebelum mengandalkannya dalam pertandingan.</p>
`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "Tuntutan dan sumber daya",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "Penanggulangan yang sesuai", sub: "stresor yang dapat dikendalikan dan tidak dapat dikendalikan",
    body: `
      <p class="lede">Tidak ada strategi koping yang terbaik dalam setiap situasi. Efektivitasnya bergantung pada apakah stresor dapat diubah: gagasan <b>kecocokan</b> (goodness-of-fit).</p>
      <ul>
        <li>Stresor yang <b>dapat dikendalikan</b> (keterampilan yang lemah, tidak mengetahui taktik lawan): koping <b>berfokus pada masalah</b> paling berhasil, karena bertindak pada penyebabnya menghilangkannya.</li>
        <li>Stresor yang <b>tidak dapat dikendalikan</b> (cuaca, keputusan wasit, cedera yang sudah terjadi): koping <b>berfokus pada emosi</b> paling berhasil, karena penyebabnya tidak dapat diubah tetapi reaksi terhadapnya bisa.</li>
      </ul>
      <p>Gambar ini memilah ${M.STRESSORS.length} stresor secara bergantian:</p>
      ${tbl(['stressor', 'controllable?', "paling sesuai"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>Ketidakcocokan cenderung gagal: mencoba berdebat agar wasit mengubah keputusan memboroskan energi dan menambah frustrasi; hanya bersantai soal servis yang lemah membuatnya tetap lemah. Efektivitas koping juga dinilai dari apakah ia mengurangi stres, melindungi performa, dan baik bagi kesehatan jangka panjang; penghindaran dapat membantu sebentar tetapi sering merugikan dalam jangka panjang.</p>
`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "Mencocokkan penanggulangan dengan sumber stres",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "Penetapan tujuan", sub: "Tujuan SMART pada tiga tingkat",
    body: `
      <p class="lede">Penetapan sasaran mengarahkan perhatian, menggerakkan usaha, menambah ketekunan, dan mendorong strategi baru. Sasaran paling berguna ketika <b>SMART</b>: ${M.SMART.map(s => s[1].toLowerCase()).join(', ')}.</p>
      ${tbl(['level', "dinilai berdasarkan", "pelari 5000 m"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>Sasaran hasil memotivasi tetapi bergantung pada orang lain, sehingga sendirian dapat menaikkan kecemasan. Sasaran performa dan proses berada dalam kendali atlet dan dapat diperiksa selama pertandingan.</p>
      <p>Contoh pengerjaan: waktu sasaran ${M.mmss(M.RUN5K.goal)} untuk ${M.RUN5K.d} m adalah ${M.RUN5K.goal} s untuk ${M.LAPS} putaran sepanjang ${M.RUN5K.lap} m, jadi sasaran prosesnya ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s per putaran, atau ${f(M.KM_T)} s (${M.mmss(M.KM_T)}) per kilometer. Pada gambar, ${M.SPLITS.length} waktu putaran pertama hipotetisnya tetap dalam ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s dari kecepatan sasaran.</p>
      <p>Sasaran jangka panjang dicapai melalui tangga sasaran jangka pendek, dan sasaran bekerja paling baik bila ditulis, dibagikan, didukung, dan ditinjau.</p>
`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "Kecepatan target, putaran demi putaran",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "Paradoks penetapan tujuan", sub: "ketika tujuan berbalik merugikan, dan menyesuaikannya",
    body: `
      <p class="lede">Sasaran yang spesifik dan sulit umumnya menghasilkan performa yang lebih baik daripada sasaran mudah atau “lakukan yang terbaik”. Namun sasaran yang sama juga bisa merugikan: ketegangan ini adalah paradoks penetapan sasaran.</p>
      <ul>
        <li>Sasaran yang terlalu mudah menghasilkan sedikit usaha.</li>
        <li>Sasaran yang menjadi tidak realistis menurunkan komitmen: ketika sasaran tampak di luar jangkauan, usaha dan kepercayaan diri turun, dan gagal mencapainya berulang kali merusak motivasi.</li>
        <li>Sasaran hasil dapat menaikkan kecemasan dan menyempitkan perhatian pada hasil alih-alih pada keterampilan; pada tugas kompleks yang masih dipelajari, sasaran performa yang sulit bahkan dapat memperlambat belajar.</li>
      </ul>
      <p>Gambar ini (ilustrasi) menyapu tingkat kesulitan sasaran: performa naik seiring kesulitan selagi komitmen tetap tinggi, lalu turun setelah kesulitan melewati ${M.GOAL.knee}, tempat komitmen runtuh.</p>
      <p><b>Penyesuaian sasaran</b> menyelesaikan sebagian besar paradoks itu: sasaran ditinjau secara teratur dan diturunkan setelah sakit, cedera, atau plateau, dinaikkan setelah kemajuan cepat, dan dialihkan ke sasaran proses ketika kecemasan tinggi. Sasaran yang fleksibel dan dipantau menjaga atlet di zona sulit-tetapi-realistis.</p>
`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "Kesulitan tujuan dan komitmen",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "Imajeri", sub: "PETTLEP, internal dan eksternal",
    body: `
      <p class="lede">Pencitraan (imagery) adalah menciptakan atau menciptakan ulang suatu pengalaman dalam pikiran, memakai semua indra: melihat, mendengar, merasakan gerakan (kinestetik), bahkan bau. Atlet memakainya untuk mempelajari dan melatih keterampilan, merencanakan strategi, bersiap menghadapi pertandingan, mengendalikan gairah, dan membangun kepercayaan diri.</p>
      <p>Pencitraan berhasil sebagian karena membayangkan gerakan mengaktifkan banyak area otak yang sama dengan melakukannya, memperkuat program gerak, dan sebagian melalui pengaruhnya pada kepercayaan diri dan kecemasan.</p>
      <p>Model <b>PETTLEP</b> memberi tujuh pedoman untuk membuat pencitraan sedekat mungkin dengan yang sebenarnya:</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>Perspektif</b>: pencitraan <b>internal</b> adalah ${M.VIEWS[0].is}; pencitraan <b>eksternal</b> adalah ${M.VIEWS[1].is}. Pada gambar, sudut pandang bergerak dari mata atlet ke posisi seorang penonton. Internal cocok untuk merasakan waktu dan isyarat kinestetik; eksternal cocok untuk memeriksa bentuk dan garis (garis tubuh seorang pesenam). Jika rutinitas yang sebenarnya memakan waktu ${M.SHOT.real} s, yang dibayangkan pun begitu (pewaktuan).</p>
`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "Imajeri",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("Dua dimensi kepribadian menurut Eysenck.", ['across', "introvert hingga ekstrovert"], ['up', "stabil hingga neurotik"]),
  trait: fact("Sifat: tempat pemain biasanya berada.", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "Perilaku: sifat yang digeser oleh situasi, B = f(P, E).", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}: satu lingkungan yang dihadapi pemain.`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("Ring: sasaran tembakan.", ['aim', "sama untuk model dan pengamat"]),
  model: fact("Tembakan model: perilaku yang ditiru.", ['model', "terampil, berstatus tinggi, mirip"]),
  observer: { text: "Percobaan pengamat.", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `${f(100 * M.miss(k) / M.MISS0)}% dari yang pertama`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("Atlet yang tangguh mental: performa bertahan di bawah tekanan.", ["pada tekanan maksimum", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("Atlet yang kurang tangguh: performa merosot.", ["pada tekanan maksimum", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["salah satu dari", "4C"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("Lingkaran: setiap putaran memperkuat ekspektasi.", ["putaran yang ditampilkan", M.PROPH.laps]),
  scores: fact("Dua atlet dari awal yang sama.", ['start', M.PROPH.start], ["setelah lengkung", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}: sebuah atribusi.`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "Penjelasan seorang atlet tentang suatu hasil.", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("Kebutuhan berprestasi tinggi.", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["terkuat pada", "Ps = 0.5"]),
  naf: fact("Kebutuhan menghindari kegagalan tinggi.", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["paling tidak enggan", "tugas yang sangat mudah atau sangat sulit"]),
  times: fact("Orientasi tugas: waktunya.", ["meningkat sebesar", `${M.GAIN} s`]),
  places: fact("Orientasi ego: peringkatnya.", ["perlombaan pertama", M.RACES[0].place], ["perlombaan terakhir", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`Regulasi ${r.name}: ${r.is}.`, ['type', r.type])])),
  regmark: { text: "Motivasi atlet pada kontinum.", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "Tiga kebutuhan dasar.", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% terpenuhi`]) },
  info: fact("Imbalan yang dirasakan sebagai informasi.", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("Imbalan yang dirasakan sebagai kendali.", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("Imbalan diperkenalkan.", ['week', M.CET.reward]),
  slider: { text: "Iklim yang diciptakan pelatih.", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "Yang dilaporkan para atlet (ilustrasi).", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("Kecemasan kognitif: kekhawatiran.", ['pattern', "tinggi beberapa hari sebelumnya, naik perlahan"]),
  som: fact("Kecemasan somatik: respons tubuh.", ['pattern', "memuncak tepat sebelum start, lalu turun"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "Sekarang.", facts: s => [["hari menuju pertandingan", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("Teori dorongan: P = H × D.", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "U terbalik untuk tugas yang disebutkan.", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("Gairah pelaku, naik dan turun.", ['best', "pada titik optimum"]),
  calm: fact("Kecemasan kognitif rendah: U terbalik yang landai.", ['peak', "gairah sedang"]),
  upper: fact("Kecemasan kognitif tinggi.", ["runtuh pada", `arousal ${M.CAT.peak}`]),
  fall: fact("Katastrofe dan jalan kembali.", ["turun pada", M.CAT.peak], ["pulih pada", M.CAT.back]),
  catperf: { text: "Pelaku di bawah kecemasan kognitif tinggi.", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}: zona fungsi optimal.`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "Pembacaan kecemasan prakompetisi.", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("Penilaian atlet.", ["stres ketika", "tuntutan melebihi sumber daya"]),
  beam: fact("Keseimbangan tuntutan dan sumber daya.", ['coping', "menyetarakannya"]),
  demands: fact("Tuntutan yang dipersepsikan.", ['here', M.DEMANDS.length]),
  resources: fact("Sumber daya dan penanggulangan yang dipersepsikan.", ['here', M.RESOURCES.length]),
  cellcp: fact("Stresor yang dapat dikendalikan, koping berfokus pada masalah.", ['fit', 'good']),
  cellce: fact("Stresor yang dapat dikendalikan, koping berfokus pada emosi.", ['fit', 'poor']),
  cellup: fact("Stresor yang tidak dapat dikendalikan, koping berfokus pada masalah.", ['fit', 'poor']),
  cellue: fact("Stresor yang tidak dapat dikendalikan, koping berfokus pada emosi.", ['fit', 'good']),
  stressor: { text: "Sebuah sumber stres.", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("Kecepatan target.", ["per putaran", `${f(M.LAP_T, 1)} s`], ["per km", M.mmss(M.KM_T)]),
  splits: fact("Waktu putarannya (hipotetis).", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("Tujuan yang tidak realistis.", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("Performa terhadap kesulitan sasaran (ilustrasi).", ["terbaik pada", `difficulty ${M.GOAL.knee}`]),
  commit: fact("Komitmen pada tujuan.", ["turun setelah", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("Atlet yang membayangkan lemparan bebas.", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("Ring.", ['imaged', "seperti di tempat yang sebenarnya"]),
  ball: fact("Tembakan yang dibayangkan.", ['speed', "waktu nyata"]),
  eye: { text: "Perspektif imajeri.", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
