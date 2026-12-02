// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KIN.find(x => x.key === k);
const SEL_LAST = M.SEL.gens - 1;
const remMin = M.REM_MIN;
const tone = f => pc(M.placeOf(f));

export const PAGES = [
  {
    kicker: "Bab 1", title: "Dasar biologis perilaku", sub: "gen, neuron, otak, tidur, dan indra",
    body: `
<p class="lede">Setiap pikiran, perasaan, dan tindakan adalah sesuatu yang dilakukan tubuh: sel yang memberi sinyal kepada sel, zat kimia yang dibawa dalam darah, otak yang dibangun dari bagian-bagian yang dibentuk oleh evolusi.</p>
<p>Gambar menunjukkan peristiwa dasarnya. Sebuah neuron menerima pesan pada dendritnya (biru). Ketika cukup banyak pesan tiba, ia menembak: sebuah <b>potensial aksi</b> (merah) melaju menyusuri aksonnya ke terminal, tempat ia meneruskan pesan. Sebuah elektroda pada akson merekam lonjakan itu: tegangan melonjak dari ${mv(M.AP.rest)} ke sekitar ${mv(M.AP.peak)} dan kembali dalam beberapa milidetik.</p>
<p>Bab ini membahas, secara berurutan: bagaimana pewarisan dan lingkungan bersama-sama membentuk perilaku; bagaimana sistem saraf diorganisasi; bagaimana neuron menembak dan saling berbicara, dan bagaimana hormon dan obat mengubah pembicaraan itu; apa yang dilakukan bagian-bagian otak dan bagaimana kita mengetahuinya; tidur dan ritme harian; serta sensasi, langkah pertama dari dunia ke dalam pikiran.</p>
<p>Ujian AP memberi unit ini 15–25% dari bagian pilihan gandanya. Soal-soalnya menggambarkan seseorang, pasien, atau studi dan meminta Anda menyebutkan struktur, proses, atau zat kimia yang terlibat, menjelaskan suatu hasil, atau membaca grafik atau tabel.</p>`,
    cam: { target: [ST.neuron - 0.8, 2.2, 0], az: -8, el: 10, dist: 62 }, lit: 'spike', look: {}, scene: 'neuron',
    fig: "Sebuah neuron menembak",
  },
  {
    kicker: '1.1', title: "Alam dan asuhan", sub: "studi keluarga, kembar, dan adopsi; heritabilitas",
    body: `
      <p class="lede">Apakah suatu sifat ada di gen atau di pengasuhan? Hampir selalu keduanya, bekerja bersama: gen menentukan rentang, dan lingkungan menentukan di mana seseorang berada dalam rentang itu.</p>
      <p><b>Genetika perilaku</b> memisahkan keduanya dengan melihat orang-orang yang berbagi jumlah gen dan lingkungan yang berbeda:</p>
      <ul>
        <li><b>Studi keluarga</b>: apakah suatu sifat diturunkan dalam keluarga? Bisa jadi, lewat gen atau lewat rumah yang sama, sehingga keluarga saja tidak bisa membedakan keduanya.</li>
        <li><b>Studi kembar</b>: kembar <b>identik (monozigotik)</b> berasal dari satu sel telur yang dibuahi dan berbagi semua gennya; kembar <b>fraternal (dizigotik)</b> berasal dari dua sel telur dan berbagi sekitar setengahnya, seperti saudara kandung biasa. Jika kembar identik lebih mirip daripada kembar fraternal yang dibesarkan di rumah yang sama, gen berperan. Kembar identik yang <b>dibesarkan terpisah</b> berbagi gen tetapi tidak berbagi rumah.</li>
        <li><b>Studi adopsi</b>: anak adopsi berbagi rumah dengan keluarga angkatnya dan berbagi gen dengan keluarga biologisnya. Kemiripan dengan orang tua biologis menunjukkan peran gen; kemiripan dengan keluarga angkat menunjukkan peran lingkungan.</li>
      </ul>
      <p>Gambar ini memberikan korelasi hipotetis dengan pola yang ditemukan studi-studi ini: kembar identik yang dibesarkan bersama ${K('mzT').r.toFixed(2)}, terpisah ${K('mzA').r.toFixed(2)}, kembar fraternal ${K('dzT').r.toFixed(2)}, saudara adopsi ${K('adopt').r.toFixed(2)}. Gen terlihat dari penurunan dari identik ke fraternal; rumah terlihat dari fakta bahwa saudara adopsi mirip sama sekali.</p>
      <p><b>Heritabilitas</b> adalah bagian dari <i>variasi</i> suatu sifat <i>di dalam suatu kelompok</i> yang disebabkan oleh gen. Ia tidak mengatakan apa pun tentang satu orang, dan tidak tentang perbedaan <i>antar</i> kelompok. Ia juga bergantung pada lingkungan: semakin mirip lingkungan semua orang, semakin besar bagian perbedaan yang tersisa untuk gen. <b>Epigenetika</b> mempelajari bagaimana pengalaman menyalakan dan mematikan gen tanpa mengubahnya.</p>`,
    cam: { target: [ST.twins - 0.4, 1.0, 0], az: -6, el: 10, dist: 44 }, lit: 'kin', look: {}, scene: 'twins',
    fig: "Gen yang sama, rumah yang sama",
  },
  {
    kicker: '1.1', title: "Evolusi dan penyalahgunaannya", sub: "seleksi alam, psikologi evolusioner, eugenika",
    body: `
      <p class="lede">Mengapa manusia berbagi begitu banyak kecenderungan: selera pada makanan manis dan berlemak, kewaspadaan terhadap ular dan ketinggian, ikatan kuat dengan anak-anaknya? Psikologi evolusioner menjawabnya dengan seleksi alam.</p>
      <p><b>Seleksi alam</b> (Charles Darwin, <i>On the Origin of Species</i>, 1859): individu bervariasi; sebagian variasi diwariskan; variasi yang membantu organisme bertahan hidup dan bereproduksi di lingkungannya diturunkan lebih sering, lalu menyebar sepanjang generasi.</p>
      <p>Gambar ini menjalankan kasus hipotetis. Sebuah sifat (merah) membuat pembawanya dua kali lebih mungkin meninggalkan keturunan. Sifat itu bermula pada ${pc(M.SELP[0])} populasi, ${M.SELN[0]} dari setiap ${M.SEL.row}; setelah ${SEL_LAST} generasi, sifat itu ada pada ${pc(M.SELP[SEL_LAST])}, ${M.SELN[SEL_LAST]} dari ${M.SEL.row}. Tidak ada yang memilihnya: pembawanya hanya meninggalkan lebih banyak anak.</p>
      <p><b>Psikologi evolusioner</b> bertanya perilaku dan proses mental mana yang terseleksi karena membantu nenek moyang kita. Penjelasannya paling baik untuk sifat yang dimiliki hampir semua orang, dan harus diuji, bukan sekadar diceritakan sebagai kisah setelah kejadian.</p>
      <p><b>Eugenika</b> adalah contoh penyalahgunaan hereditas. Francis Galton menciptakan istilah itu pada 1883 untuk memperbaiki suatu populasi dengan mengendalikan siapa yang boleh bereproduksi. Pada awal 1900-an banyak negara bagian AS mengesahkan undang-undang sterilisasi paksa, yang ditegakkan Mahkamah Agung dalam <i>Buck v. Bell</i> (1927), dan Jerman Nazi memakai eugenika untuk membenarkan sterilisasi dan pembunuhan. Eugenika bertumpu pada sains yang buruk: mengabaikan lingkungan, menganggap sifat itu tetap, dan mencampuradukkan perbedaan di dalam kelompok dengan perbedaan antar kelompok.</p>`,
    cam: { target: [ST.select, 2.4, 0], az: -4, el: 22, dist: 54 }, lit: 'trait', look: {}, scene: 'select',
    fig: "Sebuah sifat menyebar lewat seleksi",
  },
  {
    kicker: '1.2', title: "Sistem saraf", sub: "pusat dan tepi; somatik dan otonom",
    body: `
      <p class="lede">Sistem saraf adalah jaringan komunikasi cepat tubuh, dan ia terbagi menjadi bagian-bagian menurut letaknya dan apa yang dikendalikannya.</p>
      <ul>
        <li><b>Sistem saraf pusat (SSP)</b>: otak dan sumsum tulang belakang. Sumsum tulang belakang membawa pesan antara tubuh dan otak serta menjalankan refleks sederhana sendiri.</li>
        <li><b>Sistem saraf tepi (SST)</b>: semua saraf di luar otak dan sumsum tulang belakang, yang menghubungkannya dengan seluruh tubuh. Saraf adalah seikat akson.</li>
      </ul>
      <p>Sistem saraf tepi memiliki dua bagian:</p>
      <ul>
        <li><b>Sistem saraf somatik</b>: kendali sadar atas otot rangka, dan masukan sensorik dari kulit, otot, dan indra. Mengangkat tangan untuk menjawab adalah somatik.</li>
        <li><b>Sistem saraf otonom</b>: kendali otomatis atas kelenjar dan organ dalam (detak jantung, pencernaan, laju napas). Ia memiliki dua divisi, <b>simpatis</b> dan <b>parasimpatis</b>, di halaman berikutnya.</li>
      </ul>
      <p>Gambar ini menelusuri satu jalur dalam satu waktu, dari seluruh sistem sampai ke satu divisi. Dalam ujian, kelompokkan contohnya: refleks di lutut (sumsum tulang belakang, SSP); mengetik pesan (somatik); jantung berdebar sebelum berpidato (otonom, simpatis).</p>`,
    cam: { target: [ST.tree, 4.4, 0], az: -4, el: 8, dist: 74 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Pembagian sistem saraf",
  },
  {
    kicker: '1.2', title: "Lawan atau lari, istirahat dan cerna", sub: "divisi simpatis dan parasimpatis",
    body: `
      <p class="lede">Sistem saraf otonom memiliki dua divisi yang bekerja berlawanan arah, menjaga keadaan internal tubuh tetap seimbang (homeostasis).</p>
      ${tbl(['', "simpatis: membangkitkan", "parasimpatis: menenangkan"], [["denyut jantung", 'faster', 'slower'], ['breathing', 'faster', 'slower'], ['pupils', 'dilate', 'contract'], ['digestion', 'slows', 'resumes'], ["kelenjar adrenal", "melepaskan adrenalin", '—']])}
      <p>Divisi <b>simpatis</b> menyiapkan tubuh untuk bertindak dalam keadaan darurat: lawan atau lari. Divisi <b>parasimpatis</b> menenangkannya sesudahnya dan menghemat energi: istirahat dan cerna.</p>
      <p>Gambar ini mengikuti denyut jantung hipotetis selama ${M.HR.min} menit. Saat istirahat denyutnya ${M.HR.rest} per menit; alarm mendadak (nyaris tabrakan di jalan) dan divisi simpatis membawanya ke ${M.HR.alarm} dalam sekejap; lalu divisi parasimpatis menurunkannya kembali ke ${M.HR.rest} dengan lebih lambat.</p>
      <p>Kedua divisi bekerja sepanjang waktu, dalam keseimbangan. Stres yang membuat divisi simpatis terus aktif selama berminggu-minggu membebani tubuh; unit tentang stres akan kembali membahas ini.</p>`,
    cam: { target: [ST.heart - 0.4, 2.2, 0], az: -6, el: 8, dist: 56 }, lit: 'sympH', look: {}, scene: 'heart',
    fig: "Denyut jantung selama alarm",
  },
  {
    kicker: '1.3', title: "Neuron", sub: "bagian-bagiannya, sel glia, dan lengkung refleks",
    body: `
      <p class="lede">Neuron adalah sel yang khusus membawa pesan. Setiap bagiannya punya satu tugas, dan pesan selalu berjalan satu arah: dendrit, badan sel, akson, terminal.</p>
      <ul>
        <li><b>Dendrit</b> menerima pesan dari neuron lain.</li>
        <li><b>Badan sel (soma)</b> berisi nukleus, menjaga sel tetap hidup, dan menjumlahkan pesan yang masuk.</li>
        <li><b>Akson</b> membawa potensial aksi menjauhi badan sel, kadang sejauh lebih dari satu meter.</li>
        <li><b>Selubung mielin</b> adalah penyekat berlemak di sekeliling banyak akson. Di antara ruas-ruasnya ada celah (nodus), dan sinyal melompat dari nodus ke nodus, sehingga akson bermielin menghantar jauh lebih cepat. Pada <b>multiple sclerosis</b>, sistem kekebalan merusak mielin sehingga pesan ke otot melambat: lemah, mati rasa, dan hilangnya kendali.</li>
        <li><b>Terminal akson</b> (tombol terminal) melepaskan pesan ke sel berikutnya melalui <b>sinaps</b>.</li>
      </ul>
      <p><b>Sel glia</b> (glia) adalah sel penunjang sistem saraf: menyediakan struktur, penyekat (glia membuat mielin), komunikasi, dan pengangkutan limbah.</p>
      <p>Neuron terbagi menjadi tiga jenis menurut fungsinya. <b>Neuron sensorik</b> (aferen) membawa informasi dari tubuh ke SSP; <b>neuron motorik</b> (eferen) membawa perintah dari SSP ke otot dan kelenjar; <b>interneuron</b>, di dalam otak dan sumsum tulang belakang, menghubungkan keduanya. Sentuh kompor panas dan <b>lengkung refleks</b> berjalan: neuron sensorik → interneuron di sumsum tulang belakang → neuron motorik. Tanganmu menarik diri sebelum pesan nyeri sampai ke otak.</p>`,
    cam: { target: [ST.neuron - 1.2, 4.8, 0], az: -10, el: 14, dist: 52 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Bagian-bagian neuron",
  },
  {
    kicker: '1.3', title: "Potensial aksi", sub: "potensial istirahat, ambang, semua-atau-tidak-sama-sekali, periode refrakter",
    body: `
      <p class="lede">Sebuah neuron menembak dengan membiarkan atom bermuatan (ion) mengalir melalui membrannya. Potensial aksi adalah pembalikan listrik singkat yang merambat di sepanjang akson.</p>
      <ul>
        <li><b>Potensial istirahat</b>: saat istirahat bagian dalam akson bermuatan negatif, sekitar ${mv(M.AP.rest)}, karena membran menjaga ion natrium positif (Na⁺) sebagian besar tetap di luar. Ia terpolarisasi, siap menembak.</li>
        <li><b>Ambang</b>: pesan yang masuk menaikkan atau menurunkan tegangan. Jika pesan eksitatori cukup melampaui yang inhibitori hingga mencapai sekitar ${mv(M.AP.thresh)} (biru), neuron menembak.</li>
        <li><b>Depolarisasi</b>: kanal natrium terbuka, Na⁺ masuk dengan deras, dan bagian dalam berayun hingga sekitar ${mv(M.AP.peak)}. Di sebelahnya hal yang sama terjadi, lalu di sebelahnya lagi: lonjakan bergerak menyusuri akson.</li>
        <li><b>Repolarisasi</b>: ion kalium (K⁺) mengalir keluar dan tegangan turun kembali, sesaat di bawah level istirahat. Selama <b>periode refrakter</b> neuron tidak bisa menembak lagi; ia harus mengatur ulang.</li>
      </ul>
      <p>Pada gambar, lonjakan melewati elektroda pada ${M.T.peak} ms, naik dalam ${M.T.peak - M.T.cross} ms dan turun dalam ${M.T.low - M.T.peak}; pada ${M.T.rest} ms membran kembali istirahat.</p>
      <p>Penembakan bersifat <b>semua-atau-tidak-sama-sekali</b>: neuron menembak sepenuhnya atau tidak sama sekali, dan setiap potensial aksi berukuran sama. Stimulus yang lebih kuat tidak membuat lonjakan lebih besar. Ia membuat neuron menembak lebih sering, dan membuat lebih banyak neuron menembak.</p>`,
    cam: { target: [ST.neuron, 0.8, 0], az: -4, el: 6, dist: 46 }, lit: 'trace', look: {}, scene: 'neuron',
    fig: "Tegangan pada elektroda",
  },
  {
    kicker: '1.3', title: "Sinaps dan neurotransmiter", sub: "pelepasan, pengikatan, reuptake; eksitatori dan inhibitori",
    body: `
      <p class="lede">Neuron tidak bersentuhan. Potensial aksi berhenti di terminal, dan zat kimia membawa pesan melintasi celah.</p>
      <p>Gambar ini menjalankannya secara berurutan. Potensial aksi mencapai terminal akson; kantong yang disebut <b>vesikel</b> melepaskan molekul <b>neurotransmiter</b> (merah) ke dalam <b>celah sinaps</b>; molekul itu berikatan dengan <b>situs reseptor</b> (biru) pada neuron penerima, masing-masing berbentuk untuk satu neurotransmiter seperti gembok untuk kuncinya. Pengikatan itu bersifat <b>eksitatori</b> (membuat neuron berikutnya lebih mungkin menembak) atau <b>inhibitori</b> (kurang mungkin). Lalu neuron pengirim menarik sisanya kembali: <b>reuptake</b>.</p>
      ${tbl(['neurotransmitter', 'does', "ketika terjadi gangguan"], M.NT.map(n => [n.name, n.does, n.note]))}
      <p>Pada <b>miastenia gravis</b> sistem imun menyerang reseptor asetilkolin di tempat saraf bertemu otot, sehingga otot melemah. Soal ujian menggambarkan gejala dan menanyakan neurotransmiter mana yang terlibat: tremor dan sulit memulai gerakan, dopamin; ‘runner’s high’ yang meredakan nyeri, endorfin.</p>`,
    cam: { target: [ST.synapse - 0.3, 4.6, 0], az: -6, el: 8, dist: 44 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Melintasi sinaps",
  },
  {
    kicker: '1.3', title: "Obat psikoaktif", sub: "agonis, antagonis, penghambat reuptake; toleransi dan putus zat",
    body: `
      <p class="lede">Obat psikoaktif mengubah persepsi, suasana hati, atau perilaku dengan mengubah apa yang terjadi di sinaps.</p>
      <ul>
        <li><b>Agonis</b> meniru neurotransmiter: ia berikatan dan reseptor menyala (atau ia meningkatkan pelepasan transmiter). Morfin dan opioid lain adalah agonis pada reseptor endorfin.</li>
        <li><b>Antagonis</b> berikatan tanpa menyalakan dan memblokir reseptor. Kurare, sejenis racun, memblokir reseptor asetilkolin dan melumpuhkan; nalokson memblokir reseptor opioid dan membalikkan overdosis.</li>
        <li><b>Penghambat reuptake</b> menghalangi reuptake, sehingga transmiter tetap berada di celah dan terus bekerja. Antidepresan SSRI seperti fluoksetin (Prozac) menghalangi reuptake serotonin; kokain menghalangi reuptake dopamin.</li>
      </ul>
      ${tbl(['class', 'examples', 'effect'], M.CLASSES.map(c => [c.name, c.ex, c.does]))}
      <p>Dengan pemakaian berulang otak beradaptasi. <b>Toleransi</b>: dosis yang sama berefek lebih kecil, sehingga pengguna butuh lebih banyak. <b>Putus zat (withdrawal)</b>: rasa tidak nyaman dan tertekan ketika pemakaian berhenti. <b>Adiksi</b> (gangguan penggunaan zat): keinginan dan pemakaian kompulsif meski merugikan. Alkohol, sebuah depresan, menurunkan hambatan dan memperlambat reaksi serta penilaian.</p>`,
    cam: { target: [ST.drugs, 2.8, 0], az: -4, el: 10, dist: 72 }, lit: 'danta', look: {}, scene: 'drugs',
    fig: "Meniru, memblokir, menahan",
  },
  {
    kicker: '1.3', title: "Sistem endokrin", sub: "kelenjar dan hormon",
    body: `
      <p class="lede">Sistem komunikasi kedua yang lebih lambat: kelenjar melepaskan <b>hormon</b>, pembawa pesan kimia yang bergerak dalam aliran darah ke seluruh bagian tubuh.</p>
      <p>Gambar ini membandingkan keduanya. Sinyal saraf (biru) menyeberang dalam milidetik ke satu target; hormon (merah) merayap mengelilingi darah selama detik hingga menit dan menjangkau semuanya, tetapi efeknya bertahan lebih lama. Beberapa zat kimia berperan keduanya: norepinefrin adalah neurotransmiter dan, dari kelenjar adrenal, juga hormon.</p>
      ${tbl(['gland', 'hormone', 'effect'], M.GLANDS.map(g => [g.name, g.hormone, g.does]))}
      <p><b>Hipotalamus</b>, di otak, mengendalikan <b>kelenjar hipofisis</b>, yang selanjutnya mengarahkan kelenjar lain: hubungan otak–endokrin. Dalam keadaan darurat sistem saraf simpatis menyuruh kelenjar adrenal melepaskan adrenalin, yang menjaga tubuh tetap terangsang setelah bahaya berlalu.</p>
      <p>Lapar adalah keseimbangan dua hormon: <b>ghrelin</b>, dari lambung kosong, berkata makanlah; <b>leptin</b>, dari sel lemak, berkata tubuh sudah cukup. Melatonin dan ritme harian muncul lagi di topik 1.5.</p>`,
    cam: { target: [ST.hormones, 3.8, 0], az: -4, el: 8, dist: 54 }, lit: 'hormone', look: {}, scene: 'hormones',
    fig: "Darah itu lambat; saraf itu cepat",
  },
  {
    kicker: '1.4', title: "Di dalam otak", sub: "batang otak, otak kecil, dan sistem limbik",
    body: `
      <p class="lede">Otak dibangun berlapis-lapis. Bagian tertua, jauh di dalam, menjaga kamu tetap hidup; yang terbaru, korteks, membungkus mereka. Gambar ini mengangkat korteks.</p>
      <ul>
        <li><b>Batang otak</b>, tempat sumsum tulang belakang masuk ke tengkorak. <b>Medula</b>-nya mengendalikan detak jantung dan pernapasan; <b>pons</b> membantu mengoordinasikan gerak dan tidur. <b>Sistem aktivasi retikular</b>, jaringan yang membentang melaluinya, mengendalikan gairah (arousal): kerusakan padanya dapat menyebabkan koma.</li>
        <li><b>Otak kecil (serebelum)</b> (‘otak mungil’) di belakang: keseimbangan, koordinasi, dan pewaktuan, serta memori keterampilan. Alkohol mengganggunya, itulah sebabnya tes kesadaran meminta berjalan lurus.</li>
        <li><b>Talamus</b>, sentral sensorik: ia meneruskan setiap indra kecuali penciuman ke korteks.</li>
        <li><b>Sistem limbik</b>: <b>hipotalamus</b> (lapar, haus, suhu tubuh, perilaku seksual; ia mengendalikan kelenjar hipofisis); <b>amigdala</b> (emosi, terutama rasa takut dan agresi); <b>hipokampus</b> (membentuk memori eksplisit baru: setelah operasi pada 1953 mengangkat sebagian besar kedua hipokampusnya, pasien H.M. tidak dapat lagi membentuknya).</li>
        <li><b>Pusat penghargaan</b>: jalur dopamin, termasuk nukleus akumbens, yang membuat makan, seks, dan penghargaan sosial terasa menyenangkan. Obat adiktif membajaknya.</li>
      </ul>`,
    cam: { target: [ST.brain + 0.3, 2.4, 0], az: -6, el: 6, dist: 46 }, lit: 'limbic', look: { cut: 1 }, scene: 'brain',
    fig: "Di bawah korteks",
  },
  {
    kicker: '1.4', title: "Korteks serebral", sub: "empat lobus, dan cara kita mempelajari otak",
    body: `
      <p class="lede">Korteks serebral adalah lapisan luar yang tipis dan berlekuk dari kedua belahan otak: tempat berpikir, merencanakan, berbahasa, dan mempersepsi. Setiap belahan memiliki empat lobus.</p>
      <ul>
        <li><b>Lobus frontal</b>, tepat di belakang dahi: pemikiran tingkat tinggi dan <b>fungsi eksekutif</b>, terutama di <b>korteks prefrontal</b>, yang merencanakan, menimbang, mengendalikan impuls, dan menyimpan kepribadian. Di bagian belakangnya, <b>korteks motorik</b> mengendalikan gerakan sukarela.</li>
        <li><b>Lobus parietal</b>: di bagian depannya, <b>korteks somatosensorik</b> mencatat sentuhan dan posisi tubuh; di belakangnya, ruang dan bilangan.</li>
        <li><b>Lobus oksipital</b>, di bagian belakang: penglihatan.</li>
        <li><b>Lobus temporal</b>, di atas telinga: pendengaran, dan pemahaman bahasa.</li>
      </ul>
      <p>Pada pita motorik dan somatosensorik, bagian tubuh yang paling peka atau paling teliti dikendalikan (bibir, lidah, jari) mendapat korteks paling luas. Sebagian besar korteks adalah <b>area asosiasi</b>, yang menghubungkan indra, ingatan, dan rencana. Dua area bahasa terletak, pada kebanyakan orang, di belahan kiri: <b>area Broca</b> (frontal) menghasilkan ucapan, dan kerusakannya menyebabkan bicara terputus-putus dan susah payah; <b>area Wernicke</b> (temporal) memahaminya, dan kerusakannya menyebabkan bicara lancar tetapi hampir tanpa makna. Gangguan bahasa akibat kerusakan otak seperti ini disebut <b>afasia</b>.</p>
      <p><b>Bagaimana kita tahu.</b> <b>Studi kasus</b>: Phineas Gage selamat setelah sebatang besi menembus lobus frontalnya pada ${M.CASES.gage}, dan teman-temannya mengatakan kepribadiannya berubah; Paul Broca (${M.CASES.broca}) dan Carl Wernicke (${M.CASES.wernicke}) meneliti pasien yang kehilangan kemampuan bicara. <b>Lesi</b>: mengangkat atau merusak jaringan, pada hewan. <b>EEG</b> merekam aktivitas listrik dari kulit kepala: pengukuran waktunya sangat baik, lokasinya kurang baik. <b>fMRI</b> melacak aliran darah ke area yang aktif: lokasinya baik, tetapi lebih lambat. PET serta MRI atau CT biasa menambahkan informasi fungsi dan struktur.</p>`,
    cam: { target: [ST.brain, 3, 0], az: -8, el: 8, dist: 46 }, lit: 'cortex', look: { cut: 0 }, scene: 'brain',
    fig: "Lobus-lobus korteks",
  },
  {
    kicker: '1.4', title: "Dua belahan, satu otak", sub: "penelitian otak terbelah, lateralisasi, dan plastisitas",
    body: `
      <p class="lede">Kedua belahan otak tampak serupa, dan masing-masing mengendalikan serta merasakan sisi tubuh yang berlawanan: belahan kanan menggerakkan tangan kiri. Mereka berbagi pekerjaan lewat <b>korpus kalosum</b>, pita tebal akson di antara keduanya.</p>
      <p>Untuk mencegah epilepsi berat menyebar, ahli bedah pernah memotong korpus kalosum. Roger Sperry dan Michael Gazzaniga menguji pasien <b>otak terbelah</b> ini (Sperry berbagi Hadiah Nobel pada ${M.CASES.sperry}). Triknya ada pada pengawatan mata: apa pun yang berada di <b>bidang visual kiri</b> menuju <b>belahan kanan</b>, dari kedua mata.</p>
      <p>Gambar ini menampilkan sebuah ${M.WORD} di sebelah kiri tempat orang itu memandang. Dengan korpus kalosum utuh, citra menyeberang ke belahan kiri, tempat bahasa biasanya berada, dan orang itu berkata ‘${M.WORD}’. Dengan korpus kalosum terpotong, belahan kanan memiliki citra itu tetapi tidak dapat berbicara: orang itu mengatakan tidak melihat apa-apa, namun tangan kiri, yang dikendalikan belahan kanan, memilih ${M.WORD} dari tumpukan.</p>
      <p>Inilah <b>spesialisasi hemisfer</b> (lateralisasi): pada kebanyakan orang belahan kiri unggul dalam bahasa dan belahan kanan dalam tugas spasial serta mengenali wajah. Namun pada otak yang utuh, keduanya bekerja pada hampir segalanya; orang ‘otak kiri’ dan ‘otak kanan’ adalah mitos.</p>
      <p><b>Neuroplastisitas</b>: otak berubah karena pengalaman dan setelah cedera. Anak-anak yang kehilangan seluruh satu belahan otak karena operasi dapat memulihkan sebagian besar fungsinya; belajar memperkuat sambungan yang dipakai; pada orang yang buta sejak lahir, korteks visual dipekerjakan untuk sentuhan dan pendengaran.</p>`,
    cam: { target: [ST.split - 1.4, 0.8, -2.4], az: 0, el: 58, dist: 46 }, lit: 'callosumS', look: {}, scene: 'split',
    fig: "Otak terbelah",
  },
  {
    kicker: '1.5', title: "Kesadaran dan ritme harian", sub: "ritme sirkadian, nukleus suprakiasmatik, melatonin",
    body: `
      <p class="lede"><b>Kesadaran</b> adalah keawasan kita akan diri sendiri dan sekitar. Ia bergeser sepanjang hari, dan tidur adalah perubahan terbesarnya.</p>
      <p>Tubuh berjalan menurut <b>ritme sirkadian</b>, jam biologis sekitar 24 jam yang mengatur siklus kewaspadaan, suhu tubuh, dan hormon. Jam induknya adalah <b>nukleus suprakiasmatik (SCN)</b>, di hipotalamus. SCN membaca cahaya lewat mata; dalam gelap ia memberi sinyal pada <b>kelenjar pineal</b> untuk melepaskan <b>melatonin</b>, yang membuat kita mengantuk, dan cahaya pagi mematikannya.</p>
      <p>Gambar ini menggambar polanya (kurva ilustrasi): melatonin (biru) naik pada malam hari dan memuncak dini hari; kewaspadaan (merah) paling rendah sebelum fajar, turun setelah makan siang, dan memuncak pada sore hingga malam.</p>
      <p>Ketika jam dan hari tidak selaras, kita menderita. <b>Jet lag</b> dan <b>kerja shift</b> menempatkan tidur di titik yang salah dalam ritme; layar yang terang larut malam menunda melatonin dan menggeser tidur lebih larut. Ritme remaja berjalan lebih larut daripada orang dewasa, itulah sebabnya jam masuk sekolah yang pagi menyulitkan mereka.</p>`,
    cam: { target: [ST.circadian, 2.2, 0], az: -4, el: 6, dist: 46 }, lit: 'alert', look: {}, scene: 'circadian',
    fig: "Ritme sehari",
  },
  {
    kicker: '1.5', title: "Tahap-tahap tidur", sub: "NREM 1, 2, dan 3, serta REM",
    body: `
      <p class="lede">EEG menunjukkan bahwa tidur bukan satu keadaan, melainkan siklus tahap-tahap, yang berulang kira-kira setiap 90 menit sepanjang malam.</p>
      ${tbl(['stage', 'EEG', "apa yang terjadi"], [["terjaga, santai", "gelombang alfa", "tenang, mata tertutup"], ["NREM 1", "gelombang teta", "tidur ringan; sensasi hipnagogik seperti jatuh"], ["NREM 2", "spindel tidur, kompleks K", "jelas tertidur; waktu terbanyak dari tahap mana pun"], ["NREM 3", "gelombang delta", "tidur nyenyak: sulit dibangunkan; hormon pertumbuhan dilepaskan"], ['REM', "gelombang cepat seperti saat terjaga", "gerakan mata cepat; mimpi yang jelas; otot lumpuh"]])}
      <p>REM disebut <b>tidur paradoksal</b>: otak seaktif saat terjaga dan denyut jantung serta napas menjadi lebih cepat, tetapi otot-otot tubuh rileks sampai lumpuh, sehingga mimpi tidak dilakukan secara nyata.</p>
      <p>Malam ideal pada gambar memperlihatkan polanya. Tidur nyenyak NREM 3 muncul pada siklus-siklus awal lalu memudar; periode REM (merah) makin panjang menjelang pagi, dari ${remMin[0]} menit pada siklus pertama menjadi ${remMin[remMin.length - 1]} pada siklus terakhir. Dari ${M.SLEEP_H.toFixed(2).replace(/0$/, '')} jam tidur, REM adalah ${pc(M.SHARE.REM)}, NREM 2 ${pc(M.SHARE.N2)}, dan NREM 3 ${pc(M.SHARE.N3)}.</p>`,
    cam: { target: [ST.hypno - 0.6, 2.2, 0], az: -4, el: 6, dist: 54 }, lit: 'eeg', look: {}, scene: 'hypno',
    fig: "Tidur semalam",
  },
  {
    kicker: '1.5', title: "Mengapa kita tidur, mengapa kita bermimpi", sub: "teori tidur dan mimpi; gangguan tidur",
    body: `
      <p class="lede">Kita menghabiskan sekitar sepertiga hidup untuk tidur. Teori-teorinya menjelaskan untuk apa tidur itu, dan apa yang bisa salah.</p>
      <p><b>Mengapa tidur.</b> <b>Restorasi</b>: tidur memungkinkan tubuh dan otak memperbaiki dan memulihkan diri. <b>Konsolidasi memori</b>: tidur, terutama tidur nyenyak dan tidur REM, memperkuat apa yang dipelajari hari itu. Tidur nyenyak juga melepaskan hormon pertumbuhan. Tanpa tidur, perhatian, suasana hati, ingatan, dan kekebalan tubuh semuanya terganggu; orang yang dicegah dari tidur REM menunjukkan <b>rebound REM</b>, yaitu tidur REM lebih banyak dari biasanya pada malam-malam berikutnya.</p>
      <p><b>Mengapa bermimpi.</b> <b>Teori aktivasi-sintesis</b> (Hobson dan McCarley): saat REM, batang otak mengirim aktivitas saraf acak ke atas dan korteks merajutnya menjadi sebuah cerita. <b>Teori konsolidasi</b>: mimpi adalah bagian dari kerja otak menyortir dan menyimpan ingatan hari itu.</p>
      ${tbl(['disorder', "apa yang terjadi"], [["Insomnia", "kesulitan terus-menerus untuk tertidur atau tetap tidur"], ["Narkolepsi", "serangan tidur mendadak, sering langsung jatuh ke REM"], ["Apnea tidur", "napas berhenti berulang kali; orang yang tidur terbangun sebentar tanpa menyadarinya"], ["Gangguan perilaku tidur REM", "kelumpuhan REM gagal, dan orang yang tidur memerankan mimpinya"], ["Somnambulisme (berjalan saat tidur)", "berjalan saat tidur nyenyak NREM 3; paling umum pada anak-anak"]])}
      <p>Gangguan tidur merugikan kinerja fisik dan kognitif keesokan harinya; mengobati gangguan tidur dan menjaga jadwal tidur yang teratur meningkatkan kinerja saat terjaga dan kesejahteraan. Pada ujian, tahap tidur menunjukkan gangguannya: memerankan mimpi menunjuk ke REM; berjalan dalam tidur dan teror malam menunjuk ke NREM 3 yang dalam.</p>`,
    cam: { target: [ST.hypno - 3.2, 2.0, 0], az: -4, el: 6, dist: 44 }, lit: 'rem', look: {}, scene: 'hypno',
    fig: "REM bertambah menjelang pagi",
  },
  {
    kicker: '1.6', title: "Sensasi dan ambang", sub: "ambang absolut, deteksi sinyal, hukum Weber, adaptasi",
    body: `
      <p class="lede"><b>Sensasi</b> adalah cara organ indra mendeteksi energi dari dunia dan mengubahnya menjadi sinyal saraf: <b>transduksi</b>. <b>Persepsi</b>, di bab berikutnya, adalah cara otak mengorganisasi dan menafsirkannya.</p>
      <p><b>Ambang absolut</b> adalah stimulus terlemah yang terdeteksi seseorang pada 50% percobaan. Pada gambar (data hipotetis) deteksi naik seiring intensitas, dan ambang berada di tempat kurva memotong setengah. Stimulus di bawahnya bersifat <b>subliminal</b>.</p>
      <p><b>Teori deteksi sinyal</b>: apakah kita menyadari stimulus yang samar bergantung pada kekuatannya dan pada diri kita: harapan, motivasi, kelelahan. Seorang radiolog yang diminta mencari tumor melaporkan lebih banyak, yang benar maupun yang salah.</p>
      ${tbl(['', "menjawab ya", "menjawab tidak"], M.SDT)}
      <p><b>Ambang diferensial</b> (selisih yang baru terasa, JND) adalah perubahan terkecil yang terdeteksi separuh waktu. <b>Hukum Weber</b>: ia adalah proporsi tetap dari stimulus awal, bukan jumlah tetap. Dengan pecahan Weber hipotetis ${100 * M.WEBER.k}% untuk berat, seseorang yang memegang 100 g menyadari perubahan ${M.jnd(100)} g; jika memegang 400 g, dibutuhkan ${M.jnd(400)} g.</p>
      <p><b>Adaptasi sensorik</b>: kepekaan menurun terhadap stimulus yang tidak berubah (kamu berhenti mencium bau rumahmu sendiri). <b>Interaksi sensorik</b>: satu indra memengaruhi indra lain (bau membentuk rasa). Pada <b>sinestesia</b>, satu indra memicu indra lain: mendengar sebuah nada dan melihat warna.</p>`,
    cam: { target: [ST.thresh - 0.4, 2.2, 0], az: -4, el: 6, dist: 56 }, lit: 'absolute', look: {}, scene: 'thresh',
    fig: "Ambang",
  },
  {
    kicker: '1.6', title: "Penglihatan", sub: "mata, sel batang dan kerucut, dan dua teori warna",
    body: `
      <p class="lede">Cahaya masuk melalui <b>kornea</b>, melewati <b>pupil</b> (ukurannya diatur oleh <b>iris</b>), dan difokuskan oleh <b>lensa</b>, yang mengubah bentuk untuk melihat dekat dan jauh (akomodasi), ke <b>retina</b> di bagian belakang. Bayangan di sana terbalik; otak yang meluruskannya. Jika mata memfokuskan bayangan di depan retina, benda jauh tampak kabur (<b>rabun jauh</b>/miopi); jika di belakangnya, benda dekat tampak kabur (<b>rabun dekat</b>/hipermetropi).</p>
      <p>Di retina, dua jenis reseptor melakukan transduksi. <b>Sel batang</b> melihat dalam cahaya redup dan dalam hitam-putih, mendeteksi bentuk dan gerakan tetapi bukan warna, dan mengisi bagian tepi; sel ini melakukan sebagian besar kerja ketika mata menyesuaikan diri dengan gelap (<b>adaptasi gelap</b>). <b>Sel kerucut</b> melihat warna dan detail halus dalam cahaya terang, dan terkumpul rapat di <b>fovea</b>, pusat fokus. Ada sekitar ${M.RODS_PER_CONE} sel batang untuk setiap sel kerucut. Sinyalnya melewati sel bipolar dan sel ganglion menuju <b>saraf optik</b>, yang meninggalkan mata di <b>bintik buta</b>, tempat tidak ada reseptor (otak menambal celah itu, sehingga kita jarang menyadarinya), lalu berjalan melewati talamus ke korteks visual di lobus oksipital.</p>
      <p>Dua teori warna sama-sama benar, pada tahap yang berbeda:</p>
      <ul>
        <li><b>Teori trikromatik</b> (Young dan Helmholtz): tiga jenis sel kerucut, paling peka terhadap panjang gelombang pendek, sedang, dan panjang (puncaknya sekitar ${M.CONES.map(c => c.peak).join(', ')} nm pada gambar). Setiap warna adalah perbandingan dari tiga respons itu.</li>
        <li><b>Teori proses lawan</b> (Hering): lebih jauh di jalurnya, sel ganglion di retina bekerja dalam pasangan yang berlawanan: merah–hijau, biru–kuning, hitam–putih. Tataplah warna merah, sisi itu lelah, dan dinding putih akan menampakkan <b>bayangan susulan</b> berwarna hijau.</li>
      </ul>
      <p><b>Defisiensi penglihatan warna</b> disebabkan oleh kerusakan atau ketidakteraturan pada satu atau lebih jenis sel kerucut atau sel ganglion, paling sering merah–hijau, dan lebih umum pada laki-laki. Kebanyakan penderitanya melihat dengan dua jenis sel kerucut (<b>dikromatisme</b>); sangat jarang, dengan satu jenis atau tanpa sel kerucut (<b>monokromatisme</b>), dan dunia terlihat dalam nuansa abu-abu. Kerusakan di luar mata menimbulkan efek yang ganjil: pada <b>prosopagnosia</b> seseorang tidak dapat mengenali wajah; pada <b>blindsight</b> seseorang bereaksi terhadap benda di area butanya yang menurutnya tidak bisa ia lihat.</p>`,
    cam: { target: [ST.eye - 1.0, 2.4, 0], az: -4, el: 6, dist: 58 }, lit: 'retina', look: {}, scene: 'eye',
    fig: "Mata, dan tiga sel kerucut",
  },
  {
    kicker: '1.6', title: "Pendengaran", sub: "telinga, teori tempat dan frekuensi, kehilangan pendengaran",
    body: `
      <p class="lede">Bunyi adalah gelombang tekanan. <b>Amplitudo</b>-nya terdengar sebagai kenyaringan (diukur dalam desibel) dan <b>frekuensi</b>-nya sebagai nada (dalam hertz); manusia mendengar dari sekitar ${M.HEAR[0]} sampai ${M.HEAR[1].toLocaleString('en-US')} Hz.</p>
      <p>Telinga luar menyalurkan bunyi ke <b>gendang telinga</b>, yang bergetar; tiga tulang kecil di telinga tengah (martil, landasan, dan sanggurdi) meneruskan getaran ke jendela oval <b>koklea</b>, tabung berbentuk siput yang berisi cairan. Gelombang dalam cairan menggetarkan <b>membran basilar</b>, membengkokkan <b>sel rambut</b> di atasnya, yang mentransduksi gerakan itu menjadi sinyal di saraf pendengaran, diteruskan oleh talamus ke korteks pendengaran di lobus temporal.</p>
      <p>Bagaimana kita mendengar nada?</p>
      <ul>
        <li><b>Teori tempat</b>: setiap frekuensi membuat membran bergetar paling kuat di tempatnya sendiri. Gambar ini membentangkan koklea: ${M.TONES[0].toLocaleString('en-US')} Hz memuncak pada ${tone(M.TONES[0])} dari jarak apeks, ${M.TONES[2]} Hz hanya ${tone(M.TONES[2])}. Teori ini paling baik menjelaskan nada tinggi.</li>
        <li><b>Teori frekuensi</b>: saraf pendengaran menembak dengan laju yang sama seperti gelombang bunyi. Teori ini menjelaskan nada rendah; satu neuron tidak dapat menembak lebih dari sekitar 1,000 kali per detik.</li>
        <li><b>Prinsip volley</b>: kelompok neuron bergiliran, sehingga bersama-sama mereka menembak lebih cepat daripada satu neuron.</li>
      </ul>
      <p><b>Tuli konduksi</b>: kerusakan pada jalur mekanis, gendang telinga atau tulang telinga tengah; alat bantu dengar yang memperkeras suara membantu. <b>Tuli sensorineural</b>: kerusakan pada sel rambut atau saraf pendengaran, karena bising keras atau usia; implan koklea dapat melewati sel rambut. Kita menentukan arah bunyi karena satu telinga mendengarnya sedikit lebih cepat dan lebih keras daripada telinga lainnya.</p>`,
    cam: { target: [ST.cochlea - 1.4, 2.2, 0], az: -4, el: 12, dist: 60 }, lit: 'basilar', look: {}, scene: 'cochlea',
    fig: "Setiap nada punya tempatnya",
  },
  {
    kicker: '1.6', title: "Indra kimia dan indra tubuh", sub: "bau, rasa, sentuhan dan nyeri; keseimbangan dan posisi tubuh",
    body: `
      <p class="lede">Indra lainnya mendeteksi zat kimia, tekanan, dan posisi tubuh sendiri, dan seperti penglihatan dan pendengaran, masing-masing mengubah rangsangannya menjadi sinyal saraf.</p>
      <ul>
        <li><b>Penciuman (olfaksi)</b>: molekul di udara berikatan dengan reseptor di hidung, yang memberi sinyal ke bulbus olfaktorius. Penciuman adalah satu-satunya indra yang tidak melewati talamus lebih dulu, dan sangat terkait dengan emosi dan ingatan. <b>Feromon</b> adalah pesan kimia dari anggota lain dari spesies yang sama, yang ditangkap oleh sistem penciuman.</li>
        <li><b>Pengecapan (gustasi)</b>: kuncup pengecap mendeteksi manis, asam, asin, pahit, umami (gurih), dan <b>oleogustus</b> (lemak). Orang dengan banyak reseptor rasa di lidah mengecap lebih kuat: <b>supertaster</b>, lalu pengecap sedang dan nontaster. Yang kita sebut cita rasa adalah rasa dan bau bersama-sama, sebuah interaksi sensorik: tutup hidungmu dan apel serta bawang bombai terasa sama.</li>
        <li><b>Peraba</b>: reseptor di kulit untuk tekanan, hangat, dingin, dan nyeri. Rasa ‘panas’ muncul ketika reseptor hangat dan dingin aktif bersamaan.</li>
        <li><b>Indra vestibular</b>: keseimbangan, dari kanalis semisirkularis dan kantung vestibular di telinga dalam. <b>Kinestesis</b>: posisi dan gerakan bagian tubuh, dari reseptor di otot, tendon, dan sendi; indra ini membuatmu bergerak secara terkoordinasi tanpa melihat anggota tubuhmu.</li>
      </ul>
      <p><b>Nyeri</b> memperingatkan adanya kerusakan, tetapi seberapa sakitnya bergantung pada lebih dari sekadar cedera. <b>Teori kendali gerbang</b> (Melzack dan Wall, 1965): sebuah ‘gerbang’ di sumsum tulang belakang meloloskan sinyal nyeri dari serabut kecil ke otak, dan aktivitas pada serabut besar, seperti menggosok bagian yang sakit, menutupnya. Otak juga dapat menutupnya, melalui pengalihan perhatian dan endorfin. Gambar membuka gerbang, lalu menggosok kulit dan menutupnya.</p>
      <p>Nyeri bahkan dapat berasal dari anggota tubuh yang sudah tidak ada: sensasi <b>anggota tubuh hantu</b> muncul karena otak masih memiliki peta anggota tubuh itu dan salah membaca aktivitas di dalamnya.</p>`,
    cam: { target: [ST.gate - 4, 3.6, 0], az: -4, el: 8, dist: 44 }, lit: 'gate', look: {}, scene: 'gate',
    fig: "Gerbang nyeri",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tms = s => Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span);
const kin = k => [["gen yang sama", pc(K(k).genes)], ['home', K(k).home ? 'shared' : 'separate'], ['r', K(k).r.toFixed(2)]];
const leafOf = s => M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k];
const hrU = s => M.U(s, 'heart');
const gland = s => M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k];
const inner = s => M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k];
const lobe = s => M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k];
const night = s => M.nightH(M.U(s, 'hypno'));
const hour = s => M.hourAt(M.U(s, 'circadian'));
const node = k => ({ text: `${M.NS[k].name}${M.NS[k].text ? `: ${M.NS[k].text}.` : ": otak, sumsum tulang belakang, dan setiap saraf."}`, facts: s => [["sedang ditelusuri", M.pathTo(leafOf(s)).map(n => M.NS[n].name).join(' → ')]] });
export const PLATES = {
  dendrites: { text: "Dendrit: serabut bercabang yang menerima pesan dari neuron lain dan membawanya menuju badan sel.", facts: () => [['direction', "menuju badan sel"]] },
  soma: { text: "Badan sel (soma): nukleus dan perangkat sel. Pesan eksitatori dan inhibitori dijumlahkan di sini; jika mencapai ambang, akson menembak.", facts: s => [['membrane', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  axon: { text: "Akson: satu serabut panjang yang membawa potensial aksi menjauh dari badan sel menuju terminal.", facts: () => [['direction', "menjauh dari badan sel"]] },
  myelin: { text: "Selubung mielin: segmen isolasi berlemak yang dibuat oleh sel glia. Sinyal melompati celah di antaranya (nodus), sehingga merambat jauh lebih cepat. Multiple sclerosis merusaknya.", facts: () => [["dibuat oleh", "sel glia"], ["hilang pada", "multiple sclerosis"]] },
  terminals: { text: "Terminal akson (tombol terminal): menyimpan vesikel neurotransmiter dan melepaskannya ke sinaps.", facts: () => [["meneruskan pesan", "secara kimia, melintasi sinaps"]] },
  spike: { text: "Potensial aksi: pembalikan muatan singkat, semua-atau-tidak-sama-sekali, yang merambat di akson tanpa memudar.", facts: s => { const f = M.spikeAt(M.tmsAt(M.U(s, 'neuron'))); return [['position', f > 0 && f < 1 ? `${pc(f)} perjalanan menyusuri akson` : "tidak berada di akson sekarang"], ['peak', mv(M.AP.peak)]]; } },
  inputs: { text: "Pesan dari neuron lain tiba di dendrit; bersama-sama mereka mendorong sel menuju ambang.", facts: () => [['kinds', "eksitatori dan inhibitori"]] },
  electrode: { text: "Elektroda perekam pada akson: mengukur tegangan di sepanjang membran pada satu titik, yang digambarkan oleh jejak di bawah.", facts: s => [['now', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  trace: { text: "Tegangan pada elektroda selama delapan milidetik: istirahat, naik ke ambang, lonjakan, turun di bawah level istirahat, kembali.", facts: s => [['time', `${tms(s).toFixed(1)} ms`], ['voltage', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')], ['phase', M.phaseAt(tms(s))]] },
  threshold: { text: "Ambang: tegangan saat kanal natrium terbuka dan neuron menembak.", facts: () => [['threshold', mv(M.AP.thresh)], ['rest', mv(M.AP.rest)]] },
  kin: { text: "Seberapa mirip pasangan pada suatu sifat (korelasi hipotetis): semakin banyak gen yang sama, semakin mirip; rumah yang sama menambah sedikit.", facts: () => M.KIN.map(k => [k.name, k.r.toFixed(2)]) },
  homes: { text: "Biru: rumah. Satu tikar adalah lingkungan bersama; dua adalah lingkungan terpisah (anak kembar yang diadopsi ke keluarga berbeda).", facts: () => [["dibesarkan terpisah", "hanya kembar identik"]] },
  pairs: { text: "Pasangan yang dibandingkan. Kembar identik (merah) berbagi semua gennya; kembar fraternal dan saudara kandung sekitar setengahnya; saudara adopsi tidak sama sekali.", facts: () => [['identical', "100% gen"], ["fraternal, saudara kandung", "sekitar 50%"], ['adoptive', '0%']] },
  generations: { text: "Enam generasi sebuah populasi, yang tertua di depan (ilustrasi hipotetis).", facts: () => M.SELP.map((p, g) => [`generation ${g}`, `${M.SELN[g]} dari ${M.SEL.row} (${pc(p)})`]) },
  trait: { text: "Pembawa sifat yang diwariskan yang melipatgandakan peluang mereka meninggalkan keturunan. Seleksi, bukan niat, yang menyebarkannya.", facts: s => { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return [['generation', `${k - 1}`], ['carriers', `${M.SELN[k - 1]} of ${M.SEL.row}`]]; } },
  others: { text: "Individu tanpa sifat itu: bagian mereka menurun karena pembawa berkembang biak lebih banyak.", facts: () => [["generasi 0", `${M.SEL.row - M.SELN[0]} of ${M.SEL.row}`], [`generation ${SEL_LAST}`, `${M.SEL.row - M.SELN[SEL_LAST]} of ${M.SEL.row}`]] },
  ns: node('ns'), cns: node('cns'), pns: node('pns'), brain: node('brain'), cord: node('cord'), somatic: node('somatic'), auto: node('auto'), symp: node('symp'), para: node('para'),
  path: { text: "Jalur dari seluruh sistem saraf turun ke satu divisi.", facts: s => [['to', M.NS[leafOf(s)].name], ['does', M.NS[leafOf(s)].text]] },
  hrtrace: { text: "Denyut jantung selama sepuluh menit (hipotetis): istirahat, alarm, dan ketenangan sesudahnya.", facts: s => [['now', `${Math.round(M.hrAt(hrU(s)))} denyut per menit`], ['phase', M.hrPhase(hrU(s))]] },
  sympH: { text: "Divisi simpatis: mempercepat jantung dan napas, melebarkan pupil, memperlambat pencernaan, melepaskan adrenalin.", facts: () => [['rate', `${M.HR.rest} → ${M.HR.alarm} denyut per menit`]] },
  paraH: { text: "Divisi parasimpatis: memperlambat jantung, menjalankan kembali pencernaan, menghemat energi.", facts: () => [['rate', `${M.HR.alarm} → ${M.HR.rest} denyut per menit`]] },
  heart: { text: "Jantung, berdetak pada laju yang ada di grafik. Kedua divisi menjangkaunya; yang memimpin menentukan temponya.", facts: s => [['rate', `${Math.round(M.hrAt(hrU(s)))} denyut per menit`]] },
  pre: { text: "Terminal akson neuron pengirim, dengan vesikel neurotransmiter dan transporter reuptake.", facts: () => [['releases', "neurotransmiter, dari vesikel"]] },
  spikeS: { text: "Potensial aksi tiba: ia memicu vesikel melepaskan isinya.", facts: () => [['triggers', 'release']] },
  post: { text: "Neuron penerima: dendritnya membawa situs reseptor.", facts: () => [['response', "dirangsang atau dihambat"]] },
  receptors: { text: "Situs reseptor: masing-masing cocok dengan satu neurotransmiter, seperti gembok dan kunci. Pengikatan membuka kanal di sel penerima.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  nt: { text: "Molekul neurotransmiter: dilepaskan, berikatan, lalu ditarik kembali oleh reuptake.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  dnt: { text: "Neurotransmiter alami otak berikatan dan reseptor menyala; lalu ia meninggalkan reseptor.", facts: () => [['result', "sinyal normal"]] },
  dago: { text: "Agonis: obat yang bentuknya cukup mirip neurotransmiter untuk berikatan dan menyalakan reseptor.", facts: () => [['example', "morfin pada reseptor endorfin"], ['result', "sinyal, tanpa transmiter"]] },
  danta: { text: "Antagonis: obat yang mengisi reseptor tanpa menyalakannya, sehingga neurotransmiter tidak dapat berikatan.", facts: () => [['examples', "kurare (asetilkolin); nalokson (opioid)"], ['result', "tidak ada sinyal"]] },
  drui: { text: "Penghambat reuptake: ia menyumbat transporter, sehingga neurotransmiter tetap di celah dan terus berikatan.", facts: () => [['examples', "SSRI (serotonin); kokain (dopamin)"], ['result', "sinyal yang lebih lama dan lebih kuat"]] },
  blood: { text: "Aliran darah: hormon mencapai setiap jaringan melaluinya, dengan lambat.", facts: () => [['speed', "detik sampai menit"], ['reach', "seluruh tubuh"]] },
  glands: { text: "Kelenjar endokrin melepaskan hormon ke dalam darah. Yang menyala sedang melepaskannya sekarang.", facts: s => [['now', `${gland(s).name}: ${gland(s).hormone}`], ['effect', gland(s).does]] },
  hormone: { text: "Sebuah hormon dalam perjalanannya mengelilingi tubuh.", facts: s => [['hormone', gland(s).hormone], ['from', gland(s).name]] },
  nerve: { text: "Saraf, sebagai pembanding: sinyalnya cepat dan menuju satu target.", facts: () => [['speed', 'milliseconds'], ['reach', "satu target"]] },
  cortex: { text: "Korteks serebral: empat lobus dari satu belahan, dilihat dari sisi kiri, depan di sebelah kiri.", facts: s => [['lit', lobe(s).name], ['does', lobe(s).does]] },
  strips: { text: "Korteks motorik (bagian belakang lobus frontal) dan korteks somatosensorik (bagian depan lobus parietal), di kedua sisi celah sentral. Masing-masing melayani sisi tubuh yang berlawanan.", facts: () => [["korteks motorik", "gerak sadar"], ["korteks somatosensorik", "sentuhan dan posisi tubuh"]] },
  language: { text: "Area Broca (berbicara) dan area Wernicke (memahami), di belahan kiri pada kebanyakan orang.", facts: () => [["Afasia Broca", "ujaran terputus-putus, pemahaman utuh"], ["Afasia Wernicke", "ujaran lancar, sedikit makna"]] },
  brainstem: { text: "Batang otak: otak tengah, pons, dan medula, dengan sistem aktivasi retikular yang membentang melaluinya.", facts: () => [['medulla', "detak jantung, pernapasan"], ["sistem aktivasi retikular", 'arousal']] },
  cerebellum: { text: "Otak kecil: keseimbangan, koordinasi, dan pewaktuan, serta memori tentang cara melakukan sesuatu.", facts: () => [["terganggu oleh", 'alcohol']] },
  limbic: { text: "Di bawah korteks: talamus, hipotalamus dan hipofisis, amigdala, hipokampus, dan pusat penghargaan.", facts: s => [['lit', inner(s).name], ['does', inner(s).does]] },
  callosum: { text: "Korpus kalosum: jutaan akson yang menghubungkan kedua belahan otak.", facts: () => [["dipotong pada", "operasi otak terbelah"]] },
  hemis: { text: "Belahan kiri dan kanan, dari atas. Masing-masing merasakan dan menggerakkan sisi tubuh yang berlawanan.", facts: () => [['language', "biasanya yang kiri"], ["bidang visual kiri", "menuju belahan kanan"]] },
  callosumS: { text: "Korpus kalosum: biru. Bila terpotong, kedua belahan tidak lagi dapat berbagi apa yang diketahui masing-masing.", facts: s => [['now', M.splitU(M.U(s, 'split')).cut ? 'cut' : 'intact']] },
  eyes: { text: "Kedua mata mengirim bidang visual kiri ke belahan kanan, melalui kiasma optik.", facts: () => [['crossing', "di kiasma optik"]] },
  object: { text: `Sebuah ${M.WORD}, dikilatkan di bidang visual kiri.`, facts: () => [["dilihat oleh", "belahan kanan"]] },
  hand: { text: "Tangan kiri, digerakkan oleh belahan kanan: ia dapat memilih apa yang dilihat belahan kanan.", facts: () => [["dikendalikan oleh", "belahan kanan"]] },
  info: { text: "Citra dalam perjalanannya melewati otak.", facts: s => { const p = M.splitU(M.U(s, 'split')); return [["korpus kalosum", p.cut ? 'cut' : 'intact'], ['result', p.cut ? "tidak bisa menyebutkannya; tangan kiri memilihnya" : "menyebutkannya"]]; } },
  night: { text: "Malam: jam-jam gelap, ketika SCN memberi sinyal pada kelenjar pineal untuk melepaskan melatonin.", facts: () => [['dark', `${M.clockStr(M.NIGHT[0])} to ${M.clockStr(M.NIGHT[1])}`]] },
  alert: { text: "Kewaspadaan sepanjang hari (kurva ilustrasi): terendah sebelum fajar, turun setelah makan siang, memuncak pada malam hari.", facts: s => [['time', M.clockStr(hour(s))], ['alertness', pc(M.alertAt(hour(s)))]] },
  melatonin: { text: "Melatonin, dari kelenjar pineal: naik dalam gelap dan dimatikan oleh cahaya pagi (kurva ilustrasi).", facts: s => [['time', M.clockStr(hour(s))], ['melatonin', pc(M.melAt(hour(s)))]] },
  hypnogram: { text: "Hipnogram: tahap tidur selama malam ideal, dalam siklus sekitar 90 menit.", facts: s => [["jam tidur", night(s).toFixed(1)], ['stage', M.EEG[M.stageAt(night(s))].name]] },
  rem: { text: "Periode REM: masing-masing lebih panjang dari sebelumnya.", facts: () => remMin.map((m, i) => [`REM ${i + 1}`, `${m} min`]) },
  eeg: { text: "Satu detik EEG pada tahap tidur yang sedang berlangsung malam itu.", facts: s => { const k = M.stageAt(night(s)); return [['stage', M.EEG[k].name], ['waves', M.EEG[k].wave]]; } },
  absolute: { text: "Deteksi terhadap intensitas (hipotetis): ambang absolut adalah titik saat separuh percobaan terdeteksi.", facts: s => { const x = M.threshX(M.U(s, 'thresh')); return [['intensity', x.toFixed(1)], ['detected', `${Math.round(M.detect(x))}%`]]; } },
  weber: { text: `Hukum Weber: selisih yang baru terasa bertambah sebanding dengan stimulus (hipotetis ${100 * M.WEBER.k}% di sini).`, facts: s => { const w = M.weberW(M.U(s, 'thresh')); return [['holding', `${Math.round(w)} g`], ['notices', `${M.jnd(w).toFixed(1)} g`]]; } },
  eyeball: { text: "Mata dalam penampang: kornea dan iris di depan, sklera putih di sekelilingnya.", facts: () => [["cahaya masuk", "kornea → pupil → lensa → retina"]] },
  lens: { text: "Lensa: membelokkan cahaya untuk memfokuskannya pada retina, menebal untuk benda dekat (akomodasi).", facts: () => [['image', "terbalik dan tertukar sisi"]] },
  retina: { text: "Retina: sel batang dan kerucut mentransduksi cahaya menjadi sinyal saraf.", facts: () => [['rods', "cahaya redup, tepi, tanpa warna"], ['cones', "warna dan detail, berjejal di fovea"], ['ratio', `sekitar ${M.RODS_PER_CONE} sel batang per sel kerucut`]] },
  opticnerve: { text: "Saraf optik membawa sinyal ke otak. Di tempat ia keluar tidak ada reseptor: bintik buta.", facts: () => [['route', "talamus → lobus oksipital"]] },
  objectE: { text: "Sebuah benda di depan mata.", facts: () => [["pada retina", "terbalik"]] },
  image: { text: "Sinar cahaya melalui lensa bersilangan, dan bayangan jatuh terbalik pada retina.", facts: () => [["dibetulkan oleh", "otak"]] },
  cones: { text: "Kepekaan tiga sel kerucut (kurva yang disederhanakan). Panjang gelombang dikodekan oleh rasio tanggapannya: teori trikromatik.", facts: s => { const nm = M.nmAt(M.U(s, 'eye')); return [['wavelength', `${Math.round(nm)} nm`], ...M.CONES.map(c => [`${c.key} cones`, pc(M.coneAt(c, nm))])]; } },
  middle: { text: "Gendang telinga dan tiga tulang telinga tengah (martil, landasan, sanggurdi), yang meneruskan getaran ke jendela oval.", facts: () => [["kerusakan di sini", "tuli konduksi"]] },
  sound: { text: "Gelombang bunyi tiba: frekuensi menentukan nada, amplitudo menentukan kenyaringan.", facts: () => [["rentang manusia", `${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`]] },
  cochlea: { text: "Koklea yang dibentangkan: tabung berisi cairan dari jendela oval (basis) sampai ujungnya (apeks).", facts: () => [["kerusakan di sini", "tuli sensorineural"]] },
  basilar: { text: "Membran basilar, yang membawa sel rambut. Setiap frekuensi menggetarkannya paling kuat di satu tempat: teori tempat.", facts: s => { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return [['tone', `${f.toLocaleString('en-US')} Hz`], ['peaks', `${tone(f)} dari jarak apeks ke basis`]]; } },
  spinal: { text: "Sumsum tulang belakang dan otak. Nyeri terasa ketika sinyal berhasil sampai ke otak.", facts: () => [['gate', "di sumsum tulang belakang"]] },
  skin: { text: "Kulit, tempat cedera berada.", facts: () => [['receptors', "tekanan, hangat, dingin, nyeri"]] },
  painfiber: { text: "Serabut saraf kecil yang membawa sinyal nyeri.", facts: s => [['gate', M.gateU(M.U(s, 'gate')) < 0.5 ? "terbuka: lolos" : "tertutup: tertahan"]] },
  touchfiber: { text: "Serabut saraf besar yang membawa sentuhan dan tekanan. Menggosok bagian yang sakit mengaktifkannya, dan mereka menutup gerbang.", facts: s => [['active', M.gateU(M.U(s, 'gate')) > 0.5 ? 'yes' : 'no']] },
  gate: { text: "Gerbang di sumsum tulang belakang (Melzack dan Wall, 1965): dibuka oleh aktivitas serabut kecil, ditutup oleh aktivitas serabut besar dan oleh otak.", facts: s => [['now', M.gateU(M.U(s, 'gate')) < 0.5 ? 'open' : 'closed']] },
};
