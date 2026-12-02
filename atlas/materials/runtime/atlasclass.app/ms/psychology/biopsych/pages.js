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
    kicker: "Bab 1", title: "Asas biologi tingkah laku", sub: "gen, neuron, otak, tidur dan deria",
    body: `
      <p class="lede">Setiap fikiran, perasaan dan tindakan ialah sesuatu yang dilakukan oleh tubuh: sel yang memberi isyarat kepada sel, bahan kimia yang dibawa dalam darah, otak yang dibina daripada bahagian yang dibentuk oleh evolusi.</p>
      <p>Rajah menunjukkan peristiwa asas. Neuron menerima mesej pada dendritnya (biru). Apabila cukup banyak tiba, ia mengaktifkan: <b>potensi tindakan</b> (merah) meluru menuruni aksonnya ke terminal, tempat ia menyampaikan mesej. Elektrod pada akson merekodkan lonjakan itu: voltan melonjak daripada ${mv(M.AP.rest)} kepada kira-kira ${mv(M.AP.peak)} dan kembali dalam beberapa milisaat.</p>
      <p>Bab ini meliputi, mengikut urutan: bagaimana baka dan persekitaran bersama-sama membentuk tingkah laku; bagaimana sistem saraf diatur; bagaimana neuron mengaktifkan dan berbicara antara satu sama lain, dan bagaimana hormon dan dadah mengubah perbualan itu; apa yang dilakukan oleh bahagian otak dan bagaimana kita tahu; tidur dan ritma harian; dan penderiaan, langkah pertama daripada dunia ke dalam minda.</p>
      <p>Peperiksaan AP memberi unit ini 15–25% daripada bahagian aneka pilihannya. Soalannya menghuraikan seseorang, pesakit atau kajian dan meminta anda menamakan struktur, proses atau bahan kimia yang terlibat, menjelaskan sesuatu keputusan, atau membaca graf atau jadual.</p>`,
    cam: { target: [ST.neuron - 0.8, 2.2, 0], az: -8, el: 10, dist: 62 }, lit: 'spike', look: {}, scene: 'neuron',
    fig: "Sebuah neuron menghantar isyarat",
  },
  {
    kicker: '1.1', title: "Baka dan asuhan", sub: "kajian keluarga, kembar dan anak angkat; kebolehwarisan",
    body: `
      <p class="lede">Adakah sesuatu sifat datang daripada gen atau daripada didikan? Hampir selalu kedua-duanya, bekerja bersama: gen menetapkan julat, dan persekitaran menentukan di mana dalam julat itu seseorang berada.</p>
      <p><b>Genetik tingkah laku</b> memisahkan kedua-duanya dengan orang yang berkongsi jumlah berbeza bagi setiap satu:</p>
      <ul>
        <li><b>Kajian keluarga</b>: adakah sesuatu sifat berlaku dalam keluarga? Mungkin, melalui gen atau melalui rumah yang dikongsi, jadi keluarga sahaja tidak dapat membezakan kedua-duanya.</li>
        <li><b>Kajian kembar</b>: kembar <b>seiras (monozigot)</b> datang daripada satu telur yang disenyawakan dan berkongsi semua gen mereka; kembar <b>tidak seiras (dizigot)</b> datang daripada dua telur dan berkongsi kira-kira separuh, seperti adik-beradik biasa. Jika kembar seiras lebih serupa daripada kembar tidak seiras yang dibesarkan di rumah yang sama, gen memainkan peranan. Kembar seiras yang <b>dibesarkan berasingan</b> berkongsi gen tetapi tidak berkongsi rumah.</li>
        <li><b>Kajian anak angkat</b>: kanak-kanak angkat berkongsi rumah dengan keluarga angkat dan gen dengan keluarga kandung. Menyerupai ibu bapa kandung menunjukkan gen; menyerupai keluarga angkat menunjukkan persekitaran.</li>
      </ul>
      <p>Rajah memberikan korelasi hipotesis mengikut corak yang ditemui kajian ini: kembar seiras dibesarkan bersama ${K('mzT').r.toFixed(2)}, berasingan ${K('mzA').r.toFixed(2)}, kembar tidak seiras ${K('dzT').r.toFixed(2)}, adik-beradik angkat ${K('adopt').r.toFixed(2)}. Gen ditunjukkan oleh penurunan daripada kembar seiras kepada tidak seiras; rumah ditunjukkan oleh adik-beradik angkat yang serupa walaupun sedikit.</p>
      <p><b>Kebolehwarisan</b> ialah bahagian <i>variasi</i> dalam sesuatu sifat <i>dalam sesuatu kumpulan</i> yang disebabkan oleh gen. Ia tidak menyatakan apa-apa tentang seorang individu, dan tiada tentang perbezaan <i>antara</i> kumpulan. Ia juga bergantung pada persekitaran: semakin serupa persekitaran semua orang, semakin banyak perbezaan yang tinggal diserahkan kepada gen. <b>Epigenetik</b> mengkaji bagaimana pengalaman menghidupkan dan mematikan gen tanpa mengubahnya.</p>`,
    cam: { target: [ST.twins - 0.4, 1.0, 0], az: -6, el: 10, dist: 44 }, lit: 'kin', look: {}, scene: 'twins',
    fig: "Gen dikongsi, rumah dikongsi",
  },
  {
    kicker: '1.1', title: "Evolusi dan salah gunanya", sub: "pemilihan semula jadi, psikologi evolusi, eugenik",
    body: `
      <p class="lede">Mengapa orang berkongsi begitu banyak kecenderungan: selera terhadap makanan manis dan berlemak, kewaspadaan terhadap ular dan tempat tinggi, ikatan kuat dengan anak mereka? Psikologi evolusi menjawab dengan pemilihan semula jadi.</p>
      <p><b>Pemilihan semula jadi</b> (Charles Darwin, <i>On the Origin of Species</i>, 1859): individu berbeza-beza; sesetengah variasi diwarisi; variasi yang membantu organisma hidup dan membiak dalam persekitarannya diturunkan lebih kerap, dan merebak merentasi generasi.</p>
      <p>Rajah menjalankan satu kes hipotesis. Satu sifat (merah) menjadikan pembawanya dua kali lebih berkemungkinan meninggalkan anak. Ia bermula dalam ${pc(M.SELP[0])} populasi, ${M.SELN[0]} daripada setiap ${M.SEL.row}; selepas ${SEL_LAST} generasi ia ada dalam ${pc(M.SELP[SEL_LAST])}, ${M.SELN[SEL_LAST]} daripada ${M.SEL.row}. Tiada siapa memilihnya: pembawa hanya meninggalkan lebih ramai anak.</p>
      <p><b>Psikologi evolusi</b> bertanya tingkah laku dan proses mental yang manakah dipilih kerana ia membantu nenek moyang kita. Penjelasannya paling sesuai untuk sifat yang dikongsi hampir semua orang, dan mesti diuji, bukan sekadar diceritakan sebagai cerita selepas kejadian.</p>
      <p><b>Eugenik</b> ialah contoh baka yang disalahgunakan. Francis Galton mencipta perkataan itu pada 1883 untuk memperbaik populasi dengan mengawal siapa yang boleh membiak. Pada awal 1900-an banyak negeri AS meluluskan undang-undang pensterilan paksa, yang dikekalkan oleh Mahkamah Agung dalam <i>Buck v. Bell</i> (1927), dan Jerman Nazi menggunakan eugenik untuk mewajarkan pensterilan dan pembunuhan. Ia bersandar pada sains yang buruk: ia mengabaikan persekitaran, menganggap sifat sebagai tetap, dan mengelirukan perbezaan dalam kumpulan dengan perbezaan antara kumpulan.</p>`,
    cam: { target: [ST.select, 2.4, 0], az: -4, el: 22, dist: 54 }, lit: 'trait', look: {}, scene: 'select',
    fig: "Sesuatu sifat merebak melalui pemilihan",
  },
  {
    kicker: '1.2', title: "Sistem saraf", sub: "pusat dan periferi; somatik dan autonomi",
    body: `
      <p class="lede">Sistem saraf ialah rangkaian komunikasi pantas badan, dan ia dibahagikan kepada bahagian mengikut lokasinya dan apa yang dikawalnya.</p>
      <ul>
        <li><b>Sistem saraf pusat (SSP)</b>: otak dan saraf tunjang. Saraf tunjang membawa mesej antara badan dan otak serta menjalankan refleks mudah sendiri.</li>
        <li><b>Sistem saraf periferi (SSPf)</b>: setiap saraf di luar otak dan saraf tunjang, yang menghubungkannya dengan seluruh badan. Saraf ialah seberkas akson.</li>
      </ul>
      <p>Sistem periferi ada dua bahagian:</p>
      <ul>
        <li><b>Sistem saraf somatik</b>: kawalan sukarela otot rangka, dan input deria daripada kulit, otot dan deria. Mengangkat tangan untuk menjawab ialah somatik.</li>
        <li><b>Sistem saraf autonomi</b>: kawalan automatik kelenjar dan organ dalaman (denyutan jantung, penghadaman, kadar pernafasan). Ia ada dua bahagian, <b>simpatetik</b> dan <b>parasimpatetik</b>, pada halaman seterusnya.</li>
      </ul>
      <p>Rajah menjejak satu laluan pada satu masa daripada keseluruhan sistem hingga ke satu bahagian. Dalam peperiksaan, asingkan contohnya: refleks pada lutut (saraf tunjang, SSP); menaip mesej (somatik); jantung berdebar sebelum berucap (autonomi, simpatetik).</p>`,
    cam: { target: [ST.tree, 4.4, 0], az: -4, el: 8, dist: 74 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Bahagian-bahagian sistem saraf",
  },
  {
    kicker: '1.2', title: "Lawan atau lari, rehat dan hadam", sub: "bahagian simpatetik dan parasimpatetik",
    body: `
      <p class="lede">Sistem saraf autonomi ada dua bahagian yang menarik ke arah bertentangan, memastikan keadaan dalaman badan seimbang (homeostasis).</p>
      ${tbl(['', "simpatetik: merangsang", "parasimpatetik: menenangkan"], [["kadar denyutan jantung", 'faster', 'slower'], ['breathing', 'faster', 'slower'], ['pupils', 'dilate', 'contract'], ['digestion', 'slows', 'resumes'], ["kelenjar adrenal", "merembeskan adrenalina", '—']])}
      <p>Bahagian <b>simpatetik</b> menyediakan badan untuk bertindak dalam kecemasan: lawan atau lari. Bahagian <b>parasimpatetik</b> menenangkannya selepas itu dan menjimatkan tenaga: rehat dan hadam.</p>
      <p>Rajah mengikuti kadar denyutan jantung hipotesis selama ${M.HR.min} minit. Ketika rehat ia ${M.HR.rest} denyutan seminit; satu penggera mengejut (hampir terlanggar di jalan raya) dan bahagian simpatetik membawanya ke ${M.HR.alarm} dalam sekejap; kemudian bahagian parasimpatetik menurunkannya kembali ke ${M.HR.rest} dengan lebih perlahan.</p>
      <p>Kedua-dua bahagian bekerja sepanjang masa, dalam keseimbangan. Tekanan yang mengekalkan bahagian simpatetik aktif selama berminggu-minggu memenatkan badan; unit tekanan kembali kepada perkara ini.</p>`,
    cam: { target: [ST.heart - 0.4, 2.2, 0], az: -6, el: 8, dist: 56 }, lit: 'sympH', look: {}, scene: 'heart',
    fig: "Kadar denyutan jantung semasa penggera",
  },
  {
    kicker: '1.3', title: "Neuron", sub: "bahagiannya, sel glia dan lengkung refleks",
    body: `
      <p class="lede">Neuron ialah sel yang khusus untuk membawa mesej. Setiap bahagiannya melakukan satu tugas, dan mesej sentiasa bergerak sehala: dendrit, badan sel, akson, terminal.</p>
      <ul>
        <li><b>Dendrit</b> menerima mesej daripada neuron lain.</li>
        <li><b>Badan sel (soma)</b> mengandungi nukleus, memastikan sel terus hidup, dan menjumlahkan mesej yang masuk.</li>
        <li><b>Akson</b> membawa keupayaan tindakan menjauhi badan sel, kadangkala kadangkala melebihi satu meter.</li>
        <li><b>Selaput mielin</b> ialah penebat berlemak di sekeliling banyak akson. Di antara segmennya terdapat celah (nod), dan isyarat melompat dari nod ke nod, jadi akson bermielin mengalirkan isyarat jauh lebih laju. Dalam <b>sklerosis berbilang</b>, sistem imun memusnahkan mielin dan memperlahankan mesej ke otot: menyebabkan kelemahan, kebas dan hilang kawalan.</li>
        <li><b>Terminal akson</b> (butang terminal) melepaskan mesej kepada sel seterusnya merentasi <b>sinaps</b>.</li>
      </ul>
      <p><b>Sel glia</b> (glia) ialah sel sokongan sistem saraf: ia menyediakan struktur, penebatan (ia membuat mielin), komunikasi dan pengangkutan sisa.</p>
      <p>Neuron terdiri daripada tiga jenis mengikut fungsi. <b>Neuron deria</b> (aferen) membawa maklumat dari badan ke SSP; <b>neuron motor</b> (eferen) membawa arahan dari SSP ke otot dan kelenjar; <b>antara neuron</b>, di dalam otak dan saraf tunjang, menghubungkan kedua-duanya. Sentuh dapur panas dan satu <b>arka refleks</b> berjalan: neuron deria → antara neuron dalam saraf tunjang → neuron motor: tangan anda tersentap sebelum mesej kesakitan sampai ke otak.</p>`,
    cam: { target: [ST.neuron - 1.2, 4.8, 0], az: -10, el: 14, dist: 52 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Bahagian-bahagian neuron",
  },
  {
    kicker: '1.3', title: "Potensi tindakan", sub: "potensi rehat, ambang, semua-atau-tiada, tempoh refraktori",
    body: `
      <p class="lede">Neuron menghantar isyarat dengan membiarkan atom bercas (ion) mengalir melalui membrannya. Potensi tindakan ialah pembalikan elektrik ringkas yang bergerak sepanjang akson.</p>
      <ul>
        <li><b>Potensi rehat</b>: ketika rehat bahagian dalam akson bernegatif, kira-kira ${mv(M.AP.rest)}, kerana membran mengekalkan ion natrium positif (Na⁺) kebanyakannya di luar. Ia terkutub, bersedia untuk menghantar isyarat.</li>
        <li><b>Ambang</b>: mesej yang masuk menolak voltan naik atau turun. Jika yang merangsang mengatasi yang merencat cukup untuk mencapai kira-kira ${mv(M.AP.thresh)} (biru), neuron menghantar isyarat.</li>
        <li><b>Depolarisasi</b>: saluran natrium terbuka, Na⁺ meluru masuk, dan bahagian dalam berayun ke kira-kira ${mv(M.AP.peak)}. Di sebelahnya perkara yang sama berlaku, dan seterusnya: lonjakan bergerak sepanjang akson.</li>
        <li><b>Repolarisasi</b>: ion kalium (K⁺) mengalir keluar dan voltan jatuh semula, seketika di bawah paras rehat. Semasa <b>tempoh refraktori</b> neuron tidak dapat menghantar isyarat lagi; ia mesti ditetapkan semula.</li>
      </ul>
      <p>Dalam rajah lonjakan melepasi elektrod pada ${M.T.peak} ms, naik dalam ${M.T.peak - M.T.cross} ms dan jatuh dalam ${M.T.low - M.T.peak}; menjelang ${M.T.rest} ms membran kembali rehat.</p>
      <p>Penghantaran isyarat adalah <b>semua-atau-tiada</b>: neuron menghantar isyarat sepenuhnya atau tidak langsung, dan setiap potensi tindakan sama saiz. Rangsangan yang lebih kuat tidak menjadikan lonjakan lebih besar. Ia menjadikan neuron menghantar isyarat lebih kerap, dan lebih banyak neuron menghantar isyarat.</p>`,
    cam: { target: [ST.neuron, 0.8, 0], az: -4, el: 6, dist: 46 }, lit: 'trace', look: {}, scene: 'neuron',
    fig: "Voltan pada elektrod",
  },
  {
    kicker: '1.3', title: "Sinaps dan neurotransmitter", sub: "perembesan, pengikatan, penyerapan semula; perangsang dan perencat",
    body: `
      <p class="lede">Neuron tidak bersentuhan. Potensi tindakan berhenti di terminal, dan bahan kimia membawa mesej merentasi celah.</p>
      <p>Rajah menjalankannya mengikut urutan. Potensi tindakan sampai ke terminal akson; kantung yang dipanggil <b>vesikel</b> melepaskan molekul <b>neurotransmitter</b> (merah) ke dalam <b>celah sinaps</b>; ia mengikat pada <b>tapak reseptor</b> (biru) pada neuron penerima, setiap satu berbentuk untuk satu neurotransmitter seperti kunci untuk anak kuncinya. Pengikatan itu bersifat <b>perangsang</b> (menjadikan neuron seterusnya lebih berkemungkinan menghantar isyarat) atau <b>perencat</b> (kurang berkemungkinan). Kemudian neuron penghantar mengambil kembali bakinya: <b>penyerapan semula</b>.</p>
      ${tbl(['neurotransmitter', 'does', "apabila ia menjadi tidak betul"], M.NT.map(n => [n.name, n.does, n.note]))}
      <p>Dalam <b>miastenia gravis</b> sistem imun menyerang reseptor asetilkolina di tempat saraf bertemu otot, jadi otot menjadi lemah. Soalan peperiksaan memerihalkan simptom dan bertanya neurotransmitter mana yang terlibat: gegaran dan kesukaran memulakan pergerakan, dopamina; ‘euforia pelari’ yang melegakan sakit, endorfin.</p>`,
    cam: { target: [ST.synapse - 0.3, 4.6, 0], az: -6, el: 8, dist: 44 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Merentasi sinaps",
  },
  {
    kicker: '1.3', title: "Dadah psikoaktif", sub: "agonis, antagonis, perencat penyerapan semula; toleransi dan penarikan diri",
    body: `
      <p class="lede">Dadah psikoaktif mengubah persepsi, mood atau tingkah laku dengan mengubah apa yang berlaku pada sinaps.</p>
      <ul>
        <li><b>Agonis</b> meniru neurotransmitter: ia mengikat dan reseptor bertindak balas (atau ia meningkatkan perembesan pemancar). Morfina dan opioid lain ialah agonis pada reseptor endorfin.</li>
        <li><b>Antagonis</b> mengikat tanpa mencetuskan tindak balas dan menyekat reseptor. Kurare, sejenis racun, menyekat reseptor asetilkolina dan melumpuhkan; nalokson menyekat reseptor opioid dan membalikkan terlebih dos.</li>
        <li><b>Perencat penyerapan semula</b> menyekat penyerapan semula, jadi pemancar kekal dalam celah dan terus bertindak. Antidepresan SSRI seperti fluoksetina (Prozac) menyekat penyerapan semula serotonin; kokain menyekat penyerapan semula dopamina.</li>
      </ul>
      ${tbl(['class', 'examples', 'effect'], M.CLASSES.map(c => [c.name, c.ex, c.does]))}
      <p>Dengan penggunaan berulang otak menyesuaikan diri. <b>Toleransi</b>: dos yang sama kurang berkesan, jadi pengguna memerlukan lebih. <b>Penarikan diri</b>: rasa tidak selesa dan tertekan apabila penggunaan dihentikan. <b>Ketagihan</b> (gangguan penggunaan bahan): keinginan dan penggunaan kompulsif walaupun memudaratkan. Alkohol, sejenis depresan, merendahkan perencatan dan melambatkan tindak balas serta pertimbangan.</p>`,
    cam: { target: [ST.drugs, 2.8, 0], az: -4, el: 10, dist: 72 }, lit: 'danta', look: {}, scene: 'drugs',
    fig: "Tiru, sekat, kekalkan",
  },
  {
    kicker: '1.3', title: "Sistem endokrin", sub: "kelenjar dan hormon",
    body: `
      <p class="lede">Sistem komunikasi kedua yang lebih perlahan: kelenjar merembeskan <b>hormon</b>, utusan kimia yang bergerak dalam aliran darah ke setiap bahagian badan.</p>
      <p>Rajah membandingkan kedua-duanya. Isyarat saraf (biru) merentas dalam milisaat ke satu sasaran; hormon (merah) merayap dalam darah selama beberapa saat hingga minit dan sampai ke semua tempat, tetapi kesannya bertahan lebih lama. Sesetengah bahan kimia kedua-duanya: norepinefrina ialah neurotransmitter dan, daripada kelenjar adrenal, hormon.</p>
      ${tbl(['gland', 'hormone', 'effect'], M.GLANDS.map(g => [g.name, g.hormone, g.does]))}
      <p><b>Hipotalamus</b>, dalam otak, mengawal <b>kelenjar pituitari</b>, yang seterusnya mengarahkan kelenjar lain: pautan otak–endokrin. Dalam kecemasan sistem saraf simpatetik menyuruh kelenjar adrenal merembeskan adrenalina, yang memastikan badan terangsang selepas bahaya berlalu.</p>
      <p>Lapar ialah keseimbangan dua hormon: <b>ghrelin</b>, daripada perut kosong, menyuruh makan; <b>leptin</b>, daripada sel lemak, menyatakan badan sudah cukup. Melatonin dan irama harian kembali dalam topik 1.5.</p>`,
    cam: { target: [ST.hormones, 3.8, 0], az: -4, el: 8, dist: 54 }, lit: 'hormone', look: {}, scene: 'hormones',
    fig: "Darah perlahan; saraf pantas",
  },
  {
    kicker: '1.4', title: "Di dalam otak", sub: "batang otak, serebelum dan sistem limbik",
    body: `
      <p class="lede">Otak dibina berlapis-lapis. Bahagian tertua, jauh di dalam, memastikan anda hidup; yang terbaharu, korteks, membalutnya. Rajah mengangkat korteks.</p>
      <ul>
        <li><b>Batang otak</b>, tempat saraf tunjang memasuki tengkorak. <b>Medulanya</b> mengawal denyutan jantung dan pernafasan; <b>pons</b> membantu menyelaras pergerakan dan tidur. <b>Sistem pengaktifan retikular</b>, rangkaian yang melaluinya, mengawal rangsangan: kerosakan padanya boleh menyebabkan koma.</li>
        <li><b>Serebelum</b> (‘otak kecil’) di belakang: keseimbangan, koordinasi dan masa, dan ingatan tentang kemahiran. Alkohol menjejaskannya, sebab itu ujian kesedaran meminta berjalan lurus.</li>
        <li><b>Talamus</b>, pusat pensuisan deria: ia menyampaikan setiap deria kecuali bau kepada korteks.</li>
        <li><b>Sistem limbik</b>: <b>hipotalamus</b> (lapar, dahaga, suhu badan, tingkah laku seksual; ia mengawal kelenjar pituitari); <b>amigdala</b> (emosi, terutamanya takut dan agresif); <b>hipokampus</b> (membentuk ingatan eksplisit baharu: selepas pembedahan pada 1953 membuang sebahagian besar kedua-dua hipokampus, pesakit H.M. tidak lagi dapat membentuknya).</li>
        <li><b>Pusat ganjaran</b>: laluan dopamina, termasuk nukleus akumbens, yang menjadikan makan, seks dan ganjaran sosial menyeronokkan. Dadah ketagihan mengambil alihnya.</li>
      </ul>`,
    cam: { target: [ST.brain + 0.3, 2.4, 0], az: -6, el: 6, dist: 46 }, lit: 'limbic', look: { cut: 1 }, scene: 'brain',
    fig: "Di bawah korteks",
  },
  {
    kicker: '1.4', title: "Korteks serebrum", sub: "empat lobus, dan bagaimana kita mengkaji otak",
    body: `
      <p class="lede">Korteks serebrum ialah lapisan luar nipis yang berkedut pada kedua-dua hemisfera: berfikir, merancang, bahasa dan persepsi. Setiap hemisfera mempunyai empat lobus.</p>
      <ul>
        <li><b>Lobus frontal</b>, tepat di belakang dahi: pemikiran aras tinggi dan <b>fungsi eksekutif</b>, terutamanya dalam <b>korteks prafrontal</b>, yang merancang, menilai, mengawal dorongan dan menentukan keperibadian. Di bahagian belakangnya, <b>korteks motor</b> mengawal pergerakan sukarela.</li>
        <li><b>Lobus parietal</b>: di bahagian hadapannya, <b>korteks somatosensori</b> mengesan sentuhan dan kedudukan badan; di belakangnya, ruang dan nombor.</li>
        <li><b>Lobus oksipital</b>, di bahagian belakang: penglihatan.</li>
        <li><b>Lobus temporal</b>, di atas telinga: pendengaran, dan memahami bahasa.</li>
      </ul>
      <p>Pada jalur motor dan somatosensori, bahagian badan yang paling peka atau paling tepat dikawal (bibir, lidah, jari) mendapat korteks yang paling banyak. Kebanyakan korteks ialah <b>kawasan perangkaian</b>, yang menghubungkan deria, ingatan dan rancangan. Dua kawasan bahasa terletak, pada kebanyakan orang, di hemisfera kiri: <b>kawasan Broca</b> (frontal) menghasilkan pertuturan, dan kerosakannya menyebabkan pertuturan tersekat-sekat dan sukar; <b>kawasan Wernicke</b> (temporal) memahaminya, dan kerosakannya menyebabkan pertuturan lancar tetapi hampir tiada makna. Gangguan bahasa akibat kerosakan otak seperti ini ialah <b>afasia</b>.</p>
      <p><b>Bagaimana kita mengetahuinya.</b> <b>Kajian kes</b>: Phineas Gage terselamat apabila sebatang besi menembusi lobus frontalnya pada ${M.CASES.gage}, dan rakan-rakannya berkata keperibadiannya berubah; Paul Broca (${M.CASES.broca}) dan Carl Wernicke (${M.CASES.wernicke}) mengkaji pesakit yang kehilangan pertuturan. <b>Lesi</b>: membuang atau memusnahkan tisu, pada haiwan. <b>EEG</b> merakam aktiviti elektrik dari kulit kepala: masa yang sangat baik, lokasi yang lemah. <b>fMRI</b> menjejak aliran darah ke kawasan yang aktif: lokasi yang baik, tetapi lebih perlahan. Imbasan PET dan MRI biasa atau CT menambah maklumat tentang fungsi dan struktur.</p>`,
    cam: { target: [ST.brain, 3, 0], az: -8, el: 8, dist: 46 }, lit: 'cortex', look: { cut: 0 }, scene: 'brain',
    fig: "Lobus korteks",
  },
  {
    kicker: '1.4', title: "Dua hemisfera, satu otak", sub: "penyelidikan otak terbelah, lateralisasi dan keplastikan",
    body: `
      <p class="lede">Kedua-dua hemisfera kelihatan serupa, dan masing-masing mengawal dan merasa bahagian badan yang bertentangan: hemisfera kanan menggerakkan tangan kiri. Mereka berkongsi kerja melalui <b>korpus kalosum</b>, jalur tebal akson di antara mereka.</p>
      <p>Untuk menghentikan epilepsi teruk daripada merebak, pakar bedah pernah memotong korpus kalosum. Roger Sperry dan Michael Gazzaniga menguji pesakit <b>otak terbelah</b> ini (Sperry berkongsi Hadiah Nobel pada ${M.CASES.sperry}). Rahsianya ialah pendawaian mata: apa-apa dalam <b>medan visual kiri</b> pergi ke <b>hemisfera kanan</b>, daripada kedua-dua mata.</p>
      <p>Rajah menayangkan ${M.WORD} sekejap di sebelah kiri tempat orang itu memandang. Dengan korpus kalosum utuh, imej menyeberang ke hemisfera kiri, tempat bahasa biasanya berada, dan orang itu berkata ‘${M.WORD}’. Dengan korpus kalosum terpotong, hemisfera kanan ada imej itu tetapi tidak dapat bercakap: orang itu berkata dia tidak nampak apa-apa, namun tangan kiri, yang dikawal hemisfera kanan, memilih ${M.WORD} daripada longgokan.</p>
      <p>Ini ialah <b>pengkhususan hemisfera</b> (lateralisasi): pada kebanyakan orang hemisfera kiri mendahului dalam bahasa dan hemisfera kanan dalam tugas ruang dan mengenali muka. Dalam otak yang utuh, kedua-duanya bekerja pada hampir segala-galanya; orang ‘otak kiri’ dan ‘otak kanan’ ialah mitos.</p>
      <p><b>Neuroplastisiti</b>: otak berubah dengan pengalaman dan selepas kecederaan. Kanak-kanak yang kehilangan seluruh hemisfera akibat pembedahan boleh memulihkan banyak daripada fungsinya; pembelajaran menguatkan sambungan yang digunakan; pada orang buta sejak lahir, korteks visual dikerahkan untuk sentuhan dan pendengaran.</p>`,
    cam: { target: [ST.split - 1.4, 0.8, -2.4], az: 0, el: 58, dist: 46 }, lit: 'callosumS', look: {}, scene: 'split',
    fig: "Otak terbelah",
  },
  {
    kicker: '1.5', title: "Kesedaran dan irama harian", sub: "irama sirkadian, nukleus suprakiasmatik, melatonin",
    body: `
      <p class="lede"><b>Kesedaran</b> ialah kesedaran kita tentang diri dan persekitaran. Ia berubah sepanjang hari, dan tidur ialah perubahan terbesarnya.</p>
      <p>Badan berjalan mengikut <b>irama sirkadian</b>, jam biologi kira-kira 24 jam yang mengitar kewaspadaan, suhu badan dan hormon. Jam induknya ialah <b>nukleus suprakiasmatik (SCN)</b>, dalam hipotalamus. SCN membaca cahaya melalui mata; dalam gelap ia memberi isyarat kepada <b>kelenjar pineal</b> untuk merembeskan <b>melatonin</b>, yang membuat kita mengantuk, dan cahaya pagi menghentikannya.</p>
      <p>Rajah melukis coraknya (lengkung ilustrasi): melatonin (biru) meningkat pada waktu petang dan memuncak pada dinihari; kewaspadaan (merah) paling rendah sebelum subuh, menurun selepas makan tengah hari, dan memuncak pada lewat petang dan malam.</p>
      <p>Apabila jam dan hari tidak sepadan, kita menderita. <b>Jet lag</b> dan <b>kerja syif</b> meletakkan tidur pada titik irama yang salah; skrin terang lewat malam melewatkan melatonin dan menolak tidur lebih lewat. Irama remaja berjalan lebih lewat daripada orang dewasa, sebab itu waktu mula sekolah yang awal menyukarkan mereka.</p>`,
    cam: { target: [ST.circadian, 2.2, 0], az: -4, el: 6, dist: 46 }, lit: 'alert', look: {}, scene: 'circadian',
    fig: "Irama sehari",
  },
  {
    kicker: '1.5', title: "Peringkat tidur", sub: "NREM 1, 2 dan 3, dan REM",
    body: `
      <p class="lede">EEG menunjukkan bahawa tidur bukan satu keadaan tetapi kitaran peringkat, berulang kira-kira setiap 90 minit sepanjang malam.</p>
      ${tbl(['stage', 'EEG', "apa yang berlaku"], [["jaga, santai", "gelombang alfa", "tenang, mata terpejam"], ["NREM 1", "gelombang teta", "tidur ringan; sensasi hipnagogik seperti jatuh"], ["NREM 2", "gelendong tidur, kompleks K", "jelas sudah tidur; paling lama antara semua peringkat"], ["NREM 3", "gelombang delta", "tidur lena: sukar dikejutkan; hormon pertumbuhan dirembeskan"], ['REM', "gelombang pantas seperti ketika jaga", "pergerakan mata pantas; mimpi jelas; otot lumpuh"]])}
      <p>REM dipanggil <b>tidur paradoks</b>: otak seaktif ketika jaga dan kadar denyutan jantung serta pernafasan menjadi pantas, tetapi otot badan santai hingga lumpuh, jadi mimpi tidak dilakonkan.</p>
      <p>Malam unggul dalam rajah menunjukkan coraknya. Tidur lena NREM 3 datang pada kitaran awal dan semakin pudar; tempoh REM (merah) semakin panjang menjelang pagi, daripada ${remMin[0]} minit dalam kitaran pertama kepada ${remMin[remMin.length - 1]} dalam kitaran terakhir. Daripada ${M.SLEEP_H.toFixed(2).replace(/0$/, '')} jam tidur, REM ialah ${pc(M.SHARE.REM)}, NREM 2 ${pc(M.SHARE.N2)} dan NREM 3 ${pc(M.SHARE.N3)}.</p>`,
    cam: { target: [ST.hypno - 0.6, 2.2, 0], az: -4, el: 6, dist: 54 }, lit: 'eeg', look: {}, scene: 'hypno',
    fig: "Tidur semalaman",
  },
  {
    kicker: '1.5', title: "Mengapa kita tidur, mengapa kita bermimpi", sub: "teori tidur dan mimpi; gangguan tidur",
    body: `
      <p class="lede">Kita menghabiskan kira-kira satu pertiga daripada hidup dengan tidur. Teori-teori menerangkan untuk apa tidur itu, dan apa yang boleh menjadi tidak kena.</p>
      <p><b>Mengapa tidur.</b> <b>Pemulihan</b>: tidur membolehkan badan dan otak membaiki dan pulih. <b>Konsolidasi ingatan</b>: tidur, terutamanya tidur nyenyak dan tidur REM, mengukuhkan apa yang dipelajari pada hari itu. Tidur nyenyak juga merembeskan hormon pertumbuhan. Tanpa tidur, perhatian, mood, ingatan dan imuniti semuanya terjejas; jika seseorang dinafikan tidur REM, dia menunjukkan <b>lantunan REM</b>, iaitu lebih banyak REM daripada biasa pada malam-malam berikutnya.</p>
      <p><b>Mengapa bermimpi.</b> <b>Teori pengaktifan-sintesis</b> (Hobson dan McCarley): dalam REM, batang otak menghantar aktiviti saraf rawak ke atas dan korteks menganyamnya menjadi sebuah cerita. <b>Teori konsolidasi</b>: mimpi ialah sebahagian daripada otak menyusun dan menyimpan ingatan hari itu.</p>
      ${tbl(['disorder', "apa yang berlaku"], [["Insomnia", "kesukaran berterusan untuk tidur atau kekal tidur"], ["Narkolepsi", "serangan tidur mengejut, selalunya terus jatuh ke dalam REM"], ["Apnea tidur", "pernafasan terhenti berulang kali; orang yang tidur terjaga seketika tanpa disedari"], ["Gangguan tingkah laku tidur REM", "kelumpuhan REM gagal, dan orang yang tidur melakonkan mimpi"], ["Somnambulisme (berjalan sambil tidur)", "berjalan dalam tidur lena NREM 3; paling biasa pada kanak-kanak"]])}
      <p>Gangguan tidur menjejaskan prestasi fizikal dan kognitif pada hari berikutnya; merawat gangguan tidur dan mengekalkan jadual tidur yang tetap meningkatkan prestasi ketika terjaga dan kesejahteraan. Dalam peperiksaan, peringkat tidur menunjukkan gangguan itu: melakonkan mimpi menunjuk kepada REM; berjalan dalam tidur dan terjaga dalam ketakutan menunjuk kepada NREM 3 yang nyenyak.</p>`,
    cam: { target: [ST.hypno - 3.2, 2.0, 0], az: -4, el: 6, dist: 44 }, lit: 'rem', look: {}, scene: 'hypno',
    fig: "REM bertambah menjelang pagi",
  },
  {
    kicker: '1.6', title: "Penderiaan dan ambang", sub: "ambang mutlak, pengesanan isyarat, hukum Weber, adaptasi",
    body: `
      <p class="lede"><b>Penderiaan</b> ialah bagaimana organ deria mengesan tenaga dari dunia dan menukarkannya kepada isyarat saraf: <b>transduksi</b>. <b>Persepsi</b>, dalam bab seterusnya, ialah bagaimana otak menyusun dan mentafsirkannya.</p>
      <p><b>Ambang mutlak</b> ialah rangsangan paling lemah yang dikesan seseorang 50% daripada masa. Dalam rajah (data hipotesis) pengesanan meningkat dengan keamatan, dan ambang ialah tempat lengkung memotong separuh. Rangsangan di bawahnya ialah <b>subliminal</b>.</p>
      <p><b>Teori pengesanan isyarat</b>: sama ada kita menyedari rangsangan yang samar bergantung pada kekuatannya dan pada diri kita: jangkaan, motivasi, keletihan. Pakar radiologi yang disuruh mencari tumor melaporkan lebih banyak, yang benar dan yang palsu.</p>
      ${tbl(['', "berkata ya", "berkata tidak"], M.SDT)}
      <p><b>Ambang perbezaan</b> (perbezaan tersedar minimum, JND) ialah perubahan terkecil yang dikesan separuh daripada masa. <b>Hukum Weber</b>: ia ialah perkadaran tetap bagi rangsangan asal, bukan jumlah tetap. Dengan pecahan Weber hipotesis ${100 * M.WEBER.k}% untuk berat, seseorang yang memegang 100 g menyedari perubahan ${M.jnd(100)} g; memegang 400 g, ia memerlukan ${M.jnd(400)} g.</p>
      <p><b>Adaptasi deria</b>: kepekaan menurun terhadap rangsangan yang tidak berubah (anda tidak lagi menghidu bau rumah sendiri). <b>Interaksi deria</b>: satu deria mempengaruhi yang lain (bau membentuk rasa). Dalam <b>sinestesia</b>, satu deria mencetuskan yang lain: mendengar sebuah not dan melihat warna.</p>`,
    cam: { target: [ST.thresh - 0.4, 2.2, 0], az: -4, el: 6, dist: 56 }, lit: 'absolute', look: {}, scene: 'thresh',
    fig: "Ambang",
  },
  {
    kicker: '1.6', title: "Penglihatan", sub: "mata, rod dan kon, dan dua teori warna",
    body: `
      <p class="lede">Cahaya masuk melalui <b>kornea</b>, melepasi <b>anak mata</b> (saiznya ditetapkan oleh <b>iris</b>), dan difokuskan oleh <b>kanta</b>, yang berubah bentuk untuk objek dekat dan jauh (akomodasi), ke atas <b>retina</b> di bahagian belakang. Imej di situ songsang; otak membetulkannya. Jika mata memfokuskan imej di hadapan retina, objek jauh kabur (<b>rabun jauh</b>); jika di belakangnya, objek dekat kabur (<b>rabun dekat</b>).</p>
      <p>Dalam retina, dua jenis reseptor melakukan transduksi. <b>Rod</b> melihat dalam cahaya malap dan dalam warna hitam putih, mengesan bentuk dan pergerakan tetapi bukan warna, dan memenuhi bahagian pinggir; ia melakukan banyak kerja apabila mata menyesuaikan diri dengan gelap (<b>penyesuaian gelap</b>). <b>Kon</b> melihat warna dan perincian halus dalam cahaya terang, dan tersusun padat dalam <b>fovea</b>, pusat tumpuan. Terdapat kira-kira ${M.RODS_PER_CONE} rod bagi setiap kon. Isyarat mereka melalui sel bipolar dan sel ganglion ke <b>saraf optik</b>, yang meninggalkan mata pada <b>bintik buta</b>, tempat yang tiada reseptor (otak mengisi jurang itu, jadi kita jarang menyedarinya), dan berjalan melalui talamus ke korteks visual dalam lobus oksipital.</p>
      <p>Dua teori warna kedua-duanya betul, pada peringkat yang berbeza:</p>
      <ul>
        <li><b>Teori trikromatik</b> (Young dan Helmholtz): tiga jenis kon, paling peka kepada panjang gelombang pendek, sederhana dan panjang (puncak berhampiran ${M.CONES.map(c => c.peak).join(', ')} nm dalam rajah). Setiap warna ialah nisbah antara tiga sambutan itu.</li>
        <li><b>Teori proses lawan</b> (Hering): lebih jauh dalam laluan, sel ganglion dalam retina berfungsi secara berpasangan yang berlawanan, merah–hijau, biru–kuning, hitam–putih. Renung warna merah, penatkan bahagian itu, dan dinding putih menunjukkan <b>imej selepas</b> berwarna hijau.</li>
      </ul>
      <p><b>Kekurangan penglihatan warna</b> berpunca daripada kerosakan atau ketakteraturan pada satu atau lebih jenis kon atau sel ganglion, selalunya merah–hijau, dan lebih biasa pada lelaki. Kebanyakan orang yang mengalaminya melihat dengan dua jenis kon (<b>dikromatisme</b>); sangat jarang, dengan satu atau tiada (<b>monokromatisme</b>), dunia dilihat dalam rona kelabu. Kerosakan di luar mata mempunyai kesan yang ganjil: dalam <b>prosopagnosia</b> seseorang tidak dapat mengecam wajah; dalam <b>penglihatan buta</b> (blindsight) seseorang memberi tindak balas terhadap benda di kawasan buta yang dikatakannya tidak dapat dilihat.</p>`,
    cam: { target: [ST.eye - 1.0, 2.4, 0], az: -4, el: 6, dist: 58 }, lit: 'retina', look: {}, scene: 'eye',
    fig: "Mata, dan tiga kon",
  },
  {
    kicker: '1.6', title: "Pendengaran", sub: "telinga, teori tempat dan frekuensi, kehilangan pendengaran",
    body: `
      <p class="lede">Bunyi ialah gelombang tekanan. <b>Amplitud</b>nya didengar sebagai kekuatan bunyi (diukur dalam desibel) dan <b>frekuensi</b>nya sebagai nada (dalam hertz); manusia mendengar daripada kira-kira ${M.HEAR[0]} hingga ${M.HEAR[1].toLocaleString('en-US')} Hz.</p>
      <p>Telinga luar menyalurkan bunyi ke <b>gegendang telinga</b>, yang bergetar; tiga tulang kecil di telinga tengah (tukul, andas dan sanggurdi) menyampaikan getaran ke tingkap bujur <b>koklea</b>, tiub berbentuk siput berisi bendalir. Gelombang dalam bendalir menggelombangkan <b>membran basilar</b>, membengkokkan <b>sel rambut</b> di atasnya, yang menukarkan gerakan itu kepada isyarat dalam saraf auditori, disampaikan oleh talamus ke korteks auditori dalam lobus temporal.</p>
      <p>Bagaimana kita mendengar nada?</p>
      <ul>
        <li><b>Teori tempat</b>: setiap frekuensi membuat membran bergetar paling kuat di tempatnya sendiri. Rajah membentangkan koklea: ${M.TONES[0].toLocaleString('en-US')} Hz memuncak ${tone(M.TONES[0])} perjalanan dari puncak, ${M.TONES[2]} Hz hanya ${tone(M.TONES[2])}. Ia menerangkan nada tinggi dengan paling baik.</li>
        <li><b>Teori frekuensi</b>: saraf auditori menghantar isyarat pada kadar yang sama dengan gelombang bunyi. Ia menerangkan nada rendah; satu neuron tidak dapat menghantar isyarat lebih daripada kira-kira 1,000 kali sesaat.</li>
        <li><b>Prinsip volley</b>: kumpulan neuron bergilir-gilir, jadi bersama-sama mereka menghantar isyarat lebih pantas daripada mana-mana satu.</li>
      </ul>
      <p><b>Kehilangan pendengaran konduksi</b>: kerosakan pada laluan mekanikal, gegendang telinga atau tulang telinga tengah; alat bantu pendengaran yang menguatkan bunyi membantu. <b>Kehilangan pendengaran sensorineural</b>: kerosakan pada sel rambut atau saraf auditori, akibat bunyi kuat atau usia; implan koklea boleh memintas sel rambut. Kita mengesan arah bunyi kerana satu telinga mendengarnya sedikit lebih awal dan lebih kuat daripada yang satu lagi.</p>`,
    cam: { target: [ST.cochlea - 1.4, 2.2, 0], az: -4, el: 12, dist: 60 }, lit: 'basilar', look: {}, scene: 'cochlea',
    fig: "Setiap nada ada tempatnya",
  },
  {
    kicker: '1.6', title: "Deria kimia dan deria badan", sub: "bau, rasa, sentuhan dan sakit; keseimbangan dan kedudukan badan",
    body: `
      <p class="lede">Deria-deria lain mengesan bahan kimia, tekanan dan kedudukan badan sendiri, dan seperti penglihatan dan pendengaran, setiap satu menukarkan rangsangannya kepada isyarat saraf.</p>
      <ul>
        <li><b>Bau (olfaksi)</b>: molekul di udara mengikat reseptor dalam hidung, yang memberi isyarat kepada bebuli olfaktori. Bau ialah satu-satunya deria yang tidak melalui talamus dahulu, dan ia berkait rapat dengan emosi dan ingatan. <b>Feromon</b> ialah mesej kimia daripada ahli lain spesies yang sama, yang dikesan oleh sistem olfaktori.</li>
        <li><b>Rasa (gustasi)</b>: tunas rasa mengesan manis, masam, masin, pahit, umami (gurih) dan <b>oleogustus</b> (lemak). Orang yang mempunyai banyak reseptor rasa pada lidah merasa dengan lebih kuat: <b>penguji super</b>, kemudian penguji sederhana dan bukan penguji. Apa yang kita panggil perisa ialah rasa dan bau bersama-sama, satu interaksi deria: tutup hidung anda dan epal serta bawang terasa sama.</li>
        <li><b>Sentuhan</b>: reseptor dalam kulit untuk tekanan, kehangatan, kesejukan dan kesakitan. ‘Panas’ dirasai apabila reseptor hangat dan sejuk diaktifkan serentak.</li>
        <li><b>Deria vestibular</b>: keseimbangan, daripada kanal separuh bulatan dan kantung vestibular dalam telinga dalam. <b>Kinestesis</b>: kedudukan dan pergerakan bahagian badan, daripada reseptor dalam otot, tendon dan sendi; ia membolehkan anda bergerak secara terselaras tanpa memerhati anggota anda.</li>
      </ul>
      <p><b>Kesakitan</b> memberi amaran tentang kerosakan, tetapi tahap sakit bergantung pada lebih daripada kecederaan itu sahaja. <b>Teori kawalan get</b> (Melzack dan Wall, 1965): sebuah ‘get’ dalam saraf tunjang membenarkan isyarat kesakitan daripada gentian kecil sampai ke otak, dan aktiviti dalam gentian besar, seperti menggosok tempat yang sakit, menutupnya. Otak juga boleh menutupnya, melalui pengalihan perhatian dan endorfin. Rajah membuka get itu, kemudian menggosok kulit dan menutupnya.</p>
      <p>Kesakitan malah boleh datang daripada anggota yang sudah tiada: sensasi <b>anggota hantu</b> timbul kerana otak masih mempunyai peta anggota itu dan tersalah baca aktiviti di dalamnya.</p>`,
    cam: { target: [ST.gate - 4, 3.6, 0], az: -4, el: 8, dist: 44 }, lit: 'gate', look: {}, scene: 'gate',
    fig: "Pintu sakit",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tms = s => Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span);
const kin = k => [["gen dikongsi", pc(K(k).genes)], ['home', K(k).home ? 'shared' : 'separate'], ['r', K(k).r.toFixed(2)]];
const leafOf = s => M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k];
const hrU = s => M.U(s, 'heart');
const gland = s => M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k];
const inner = s => M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k];
const lobe = s => M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k];
const night = s => M.nightH(M.U(s, 'hypno'));
const hour = s => M.hourAt(M.U(s, 'circadian'));
const node = k => ({ text: `${M.NS[k].name}${M.NS[k].text ? `: ${M.NS[k].text}.` : ": otak, saraf tunjang dan setiap saraf."}`, facts: s => [["sedang dijejak", M.pathTo(leafOf(s)).map(n => M.NS[n].name).join(' → ')]] });
export const PLATES = {
  dendrites: { text: "Dendrit: gentian bercabang yang menerima mesej daripada neuron lain dan membawanya ke arah badan sel.", facts: () => [['direction', "ke arah badan sel"]] },
  soma: { text: "Badan sel (soma): nukleus dan jentera sel. Mesej perangsang dan perencat dijumlahkan di sini; jika mencapai ambang, akson menghantar isyarat.", facts: s => [['membrane', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  axon: { text: "Akson: satu gentian panjang yang membawa potensi tindakan menjauhi badan sel ke terminal.", facts: () => [['direction', "menjauhi badan sel"]] },
  myelin: { text: "Sarung mielin: segmen penebat berlemak yang dibuat oleh sel glia. Isyarat melompati celah di antaranya (nod), jadi ia bergerak jauh lebih pantas. Sklerosis berbilang memusnahkannya.", facts: () => [["dihasilkan oleh", "sel glia"], ["hilang dalam", "sklerosis berbilang"]] },
  terminals: { text: "Terminal akson (butang terminal): ia menyimpan vesikel neurotransmitter dan melepaskannya ke dalam sinaps.", facts: () => [["menyampaikan mesej", "secara kimia, merentasi sinaps"]] },
  spike: { text: "Potensi tindakan: pembalikan cas ringkas, semua-atau-tiada, yang bergerak sepanjang akson tanpa pudar.", facts: s => { const f = M.spikeAt(M.tmsAt(M.U(s, 'neuron'))); return [['position', f > 0 && f < 1 ? `${pc(f)} perjalanan menyusuri akson` : "tidak pada akson sekarang"], ['peak', mv(M.AP.peak)]]; } },
  inputs: { text: "Mesej daripada neuron lain yang tiba di dendrit; bersama-sama mereka menolak sel ke arah ambang.", facts: () => [['kinds', "perangsang dan perencat"]] },
  electrode: { text: "Elektrod perakam pada akson: ia mengukur voltan merentasi membran pada satu tempat, yang diplotkan oleh jejak di bawah.", facts: s => [['now', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  trace: { text: "Voltan pada elektrod dalam lapan milisaat: rehat, naik ke ambang, lonjakan, jatuh di bawah paras rehat, kembali.", facts: s => [['time', `${tms(s).toFixed(1)} ms`], ['voltage', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')], ['phase', M.phaseAt(tms(s))]] },
  threshold: { text: "Ambang: voltan yang membuka saluran natrium dan neuron menghantar isyarat.", facts: () => [['threshold', mv(M.AP.thresh)], ['rest', mv(M.AP.rest)]] },
  kin: { text: "Sejauh mana pasangan serupa pada sesuatu sifat (korelasi hipotesis): semakin banyak gen dikongsi, semakin serupa; rumah yang dikongsi menambah sedikit.", facts: () => M.KIN.map(k => [k.name, k.r.toFixed(2)]) },
  homes: { text: "Biru: rumah. Satu tikar ialah persekitaran yang dikongsi; dua ialah persekitaran berasingan (kembar yang diambil sebagai anak angkat oleh keluarga berbeza).", facts: () => [["dibesarkan berasingan", "kembar seiras sahaja"]] },
  pairs: { text: "Pasangan yang dibandingkan. Kembar seiras (merah) berkongsi semua gen mereka; kembar tidak seiras dan adik-beradik kira-kira separuh; adik-beradik angkat tiada.", facts: () => [['identical', "100% gen"], ["tidak seiras, adik-beradik", "kira-kira 50%"], ['adoptive', '0%']] },
  generations: { text: "Enam generasi sesuatu populasi, yang tertua di hadapan (ilustrasi hipotesis).", facts: () => M.SELP.map((p, g) => [`generation ${g}`, `${M.SELN[g]} daripada ${M.SEL.row} (${pc(p)})`]) },
  trait: { text: "Pembawa sifat warisan yang menggandakan peluang mereka meninggalkan anak. Pemilihan, bukan niat, menyebarkannya.", facts: s => { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return [['generation', `${k - 1}`], ['carriers', `${M.SELN[k - 1]} of ${M.SEL.row}`]]; } },
  others: { text: "Individu tanpa sifat itu: bahagian mereka menurun apabila pembawa membiak lebih banyak daripada mereka.", facts: () => [["generasi 0", `${M.SEL.row - M.SELN[0]} of ${M.SEL.row}`], [`generation ${SEL_LAST}`, `${M.SEL.row - M.SELN[SEL_LAST]} of ${M.SEL.row}`]] },
  ns: node('ns'), cns: node('cns'), pns: node('pns'), brain: node('brain'), cord: node('cord'), somatic: node('somatic'), auto: node('auto'), symp: node('symp'), para: node('para'),
  path: { text: "Satu laluan daripada seluruh sistem saraf hingga ke satu bahagian.", facts: s => [['to', M.NS[leafOf(s)].name], ['does', M.NS[leafOf(s)].text]] },
  hrtrace: { text: "Kadar denyutan jantung dalam sepuluh minit (hipotesis): rehat, satu penggera, dan ketenangan selepasnya.", facts: s => [['now', `${Math.round(M.hrAt(hrU(s)))} denyutan seminit`], ['phase', M.hrPhase(hrU(s))]] },
  sympH: { text: "Bahagian simpatetik: mempercepat jantung dan pernafasan, membesarkan anak mata, melambatkan penghadaman, merembeskan adrenalina.", facts: () => [['rate', `${M.HR.rest} → ${M.HR.alarm} denyutan seminit`]] },
  paraH: { text: "Bahagian parasimpatetik: melambatkan jantung, memulakan semula penghadaman, menjimatkan tenaga.", facts: () => [['rate', `${M.HR.alarm} → ${M.HR.rest} denyutan seminit`]] },
  heart: { text: "Jantung, berdenyut pada kadar yang ditunjukkan pada graf. Kedua-dua bahagian sampai kepadanya; yang mana memimpin menetapkan rentak.", facts: s => [['rate', `${Math.round(M.hrAt(hrU(s)))} denyutan seminit`]] },
  pre: { text: "Terminal akson neuron penghantar, dengan vesikel neurotransmitter dan pengangkut penyerapan semula.", facts: () => [['releases', "neurotransmitter, daripada vesikel"]] },
  spikeS: { text: "Potensi tindakan tiba: ia mencetuskan vesikel melepaskan kandungannya.", facts: () => [['triggers', 'release']] },
  post: { text: "Neuron penerima: dendritnya membawa tapak reseptor.", facts: () => [['response', "dirangsang atau direncat"]] },
  receptors: { text: "Tapak reseptor: masing-masing muat satu neurotransmitter, seperti kunci dan anak kunci. Pengikatan membuka saluran dalam sel penerima.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  nt: { text: "Molekul neurotransmitter: dilepaskan, diikat, kemudian diambil semula melalui penyerapan semula.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  dnt: { text: "Neurotransmitter asal otak mengikat dan reseptor bertindak balas; kemudian ia meninggalkan reseptor.", facts: () => [['result', "isyarat biasa"]] },
  dago: { text: "Agonis: dadah yang bentuknya cukup serupa dengan neurotransmitter untuk mengikat dan mencetuskan reseptor.", facts: () => [['example', "morfina pada reseptor endorfin"], ['result', "isyarat, tanpa pemancar"]] },
  danta: { text: "Antagonis: dadah yang memenuhi reseptor tanpa mencetuskannya, jadi neurotransmitter tidak dapat mengikat.", facts: () => [['examples', "kurare (asetilkolina); nalokson (opioid)"], ['result', "tiada isyarat"]] },
  drui: { text: "Perencat penyerapan semula: ia menyumbat pengangkut, jadi neurotransmitter kekal dalam celah dan terus mengikat.", facts: () => [['examples', "SSRI (serotonin); kokain (dopamina)"], ['result', "isyarat yang lebih panjang dan lebih kuat"]] },
  blood: { text: "Aliran darah: hormon sampai ke setiap tisu melaluinya, dengan perlahan.", facts: () => [['speed', "saat hingga minit"], ['reach', "seluruh badan"]] },
  glands: { text: "Kelenjar endokrin merembeskan hormon ke dalam darah. Yang menyala sedang merembes sekarang.", facts: s => [['now', `${gland(s).name}: ${gland(s).hormone}`], ['effect', gland(s).does]] },
  hormone: { text: "Hormon dalam perjalanan mengelilingi badan.", facts: s => [['hormone', gland(s).hormone], ['from', gland(s).name]] },
  nerve: { text: "Saraf, sebagai perbandingan: isyaratnya pantas dan menuju satu sasaran.", facts: () => [['speed', 'milliseconds'], ['reach', "satu sasaran"]] },
  cortex: { text: "Korteks serebrum: empat lobus satu hemisfera, dilihat dari sebelah kiri, hadapan ke kiri.", facts: s => [['lit', lobe(s).name], ['does', lobe(s).does]] },
  strips: { text: "Korteks motor (bahagian belakang lobus frontal) dan korteks somatosensori (bahagian depan lobus parietal), di kedua-dua belah fisur pusat. Masing-masing melayani bahagian badan yang bertentangan.", facts: () => [["korteks motor", "pergerakan sukarela"], ["korteks somatosensori", "sentuhan dan kedudukan badan"]] },
  language: { text: "Kawasan Broca (bercakap) dan kawasan Wernicke (memahami), dalam hemisfera kiri bagi kebanyakan orang.", facts: () => [["afasia Broca", "pertuturan tersekat-sekat, pemahaman utuh"], ["afasia Wernicke", "pertuturan lancar, kurang makna"]] },
  brainstem: { text: "Batang otak: otak tengah, pons dan medula, dengan sistem pengaktifan retikular melaluinya.", facts: () => [['medulla', "denyutan jantung, pernafasan"], ["sistem pengaktifan retikular", 'arousal']] },
  cerebellum: { text: "Serebelum: keseimbangan, koordinasi dan masa, serta ingatan tentang cara melakukan sesuatu.", facts: () => [["terjejas oleh", 'alcohol']] },
  limbic: { text: "Di bawah korteks: talamus, hipotalamus dan pituitari, amigdala, hipokampus dan pusat ganjaran.", facts: s => [['lit', inner(s).name], ['does', inner(s).does]] },
  callosum: { text: "Korpus kalosum: berjuta-juta akson yang menyambungkan kedua-dua hemisfera.", facts: () => [["dipotong dalam", "pembedahan otak terbelah"]] },
  hemis: { text: "Hemisfera kiri dan kanan, dari atas. Masing-masing merasa dan menggerakkan bahagian badan yang bertentangan.", facts: () => [['language', "biasanya yang kiri"], ["medan visual kiri", "pergi ke hemisfera kanan"]] },
  callosumS: { text: "Korpus kalosum: biru. Apabila dipotong, hemisfera tidak lagi dapat berkongsi apa yang diketahui oleh masing-masing.", facts: s => [['now', M.splitU(M.U(s, 'split')).cut ? 'cut' : 'intact']] },
  eyes: { text: "Kedua-dua mata menghantar medan visual kiri ke hemisfera kanan, melalui kiasma optik.", facts: () => [['crossing', "pada kiasma optik"]] },
  object: { text: `${M.WORD}, ditayangkan sekejap dalam medan visual kiri.`, facts: () => [["dilihat oleh", "hemisfera kanan"]] },
  hand: { text: "Tangan kiri, digerakkan oleh hemisfera kanan: ia dapat memilih apa yang dilihat hemisfera kanan.", facts: () => [["dikawal oleh", "hemisfera kanan"]] },
  info: { text: "Imej dalam perjalanan melalui otak.", facts: s => { const p = M.splitU(M.U(s, 'split')); return [["korpus kalosum", p.cut ? 'cut' : 'intact'], ['result', p.cut ? "tidak dapat menamakannya; tangan kiri memilihnya" : "menamakannya"]]; } },
  night: { text: "Malam: jam-jam gelap, apabila SCN memberi isyarat kepada kelenjar pineal untuk merembeskan melatonin.", facts: () => [['dark', `${M.clockStr(M.NIGHT[0])} to ${M.clockStr(M.NIGHT[1])}`]] },
  alert: { text: "Kewaspadaan sepanjang hari (lengkung ilustrasi): paling rendah sebelum subuh, menurun selepas makan tengah hari, memuncak pada waktu petang.", facts: s => [['time', M.clockStr(hour(s))], ['alertness', pc(M.alertAt(hour(s)))]] },
  melatonin: { text: "Melatonin, daripada kelenjar pineal: ia meningkat dalam gelap dan dihentikan oleh cahaya pagi (lengkung ilustrasi).", facts: s => [['time', M.clockStr(hour(s))], ['melatonin', pc(M.melAt(hour(s)))]] },
  hypnogram: { text: "Hipnogram: peringkat tidur sepanjang malam unggul, dalam kitaran kira-kira 90 minit.", facts: s => [["jam tidur", night(s).toFixed(1)], ['stage', M.EEG[M.stageAt(night(s))].name]] },
  rem: { text: "Tempoh REM: setiap satu lebih panjang daripada yang sebelumnya.", facts: () => remMin.map((m, i) => [`REM ${i + 1}`, `${m} min`]) },
  eeg: { text: "Satu saat EEG pada peringkat yang sedang dilalui malam itu.", facts: s => { const k = M.stageAt(night(s)); return [['stage', M.EEG[k].name], ['waves', M.EEG[k].wave]]; } },
  absolute: { text: "Pengesanan melawan keamatan (hipotesis): ambang mutlak ialah tempat separuh percubaan dikesan.", facts: s => { const x = M.threshX(M.U(s, 'thresh')); return [['intensity', x.toFixed(1)], ['detected', `${Math.round(M.detect(x))}%`]]; } },
  weber: { text: `Hukum Weber: perbezaan tersedar minimum bertambah mengikut kadar rangsangan (hipotesis ${100 * M.WEBER.k}% di sini).`, facts: s => { const w = M.weberW(M.U(s, 'thresh')); return [['holding', `${Math.round(w)} g`], ['notices', `${M.jnd(w).toFixed(1)} g`]]; } },
  eyeball: { text: "Mata dalam keratan rentas: kornea dan iris di hadapan, sklera putih di sekelilingnya.", facts: () => [["cahaya masuk", "kornea → anak mata → kanta → retina"]] },
  lens: { text: "Kanta: ia membengkokkan cahaya untuk memfokuskannya pada retina, menebal untuk benda dekat (akomodasi).", facts: () => [['image', "terbalik dan songsang"]] },
  retina: { text: "Retina: rod dan kon menukarkan cahaya kepada isyarat saraf.", facts: () => [['rods', "cahaya malap, pinggir, tanpa warna"], ['cones', "warna dan butiran, padat di fovea"], ['ratio', `kira-kira ${M.RODS_PER_CONE} rod bagi setiap kon`]] },
  opticnerve: { text: "Saraf optik membawa isyarat ke otak. Di tempat ia keluar tiada reseptor: bintik buta.", facts: () => [['route', "talamus → lobus oksipital"]] },
  objectE: { text: "Sebuah objek di hadapan mata.", facts: () => [["pada retina", "terbalik"]] },
  image: { text: "Sinar cahaya melalui kanta bersilang, dan imej jatuh terbalik pada retina.", facts: () => [["dibetulkan oleh", "otak"]] },
  cones: { text: "Kepekaan tiga kon (lengkung dipermudah). Panjang gelombang dikodkan oleh nisbah tindak balas mereka: teori trikromatik.", facts: s => { const nm = M.nmAt(M.U(s, 'eye')); return [['wavelength', `${Math.round(nm)} nm`], ...M.CONES.map(c => [`${c.key} cones`, pc(M.coneAt(c, nm))])]; } },
  middle: { text: "Gegendang telinga dan tiga tulang telinga tengah (tukul, andas, sanggurdi), membawa getaran ke tingkap bujur.", facts: () => [["kerosakan di sini", "kehilangan pendengaran konduksi"]] },
  sound: { text: "Gelombang bunyi tiba: frekuensi memberi nada, amplitud memberi kekuatan bunyi.", facts: () => [["julat manusia", `${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`]] },
  cochlea: { text: "Koklea, dibentangkan: tiub berisi bendalir dari tingkap bujur (pangkal) ke hujungnya (puncak).", facts: () => [["kerosakan di sini", "kehilangan pendengaran sensorineural"]] },
  basilar: { text: "Membran basilar, membawa sel rambut. Setiap frekuensi menggetarkannya paling kuat di satu tempat: teori tempat.", facts: s => { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return [['tone', `${f.toLocaleString('en-US')} Hz`], ['peaks', `${tone(f)} perjalanan dari puncak ke pangkal`]]; } },
  spinal: { text: "Saraf tunjang dan otak. Sakit dirasai apabila isyarat sampai ke otak.", facts: () => [['gate', "dalam saraf tunjang"]] },
  skin: { text: "Kulit, tempat kecederaan.", facts: () => [['receptors', "tekanan, haba, sejuk, sakit"]] },
  painfiber: { text: "Gentian saraf kecil yang membawa isyarat sakit.", facts: s => [['gate', M.gateU(M.U(s, 'gate')) < 0.5 ? "terbuka: isyarat melepasi" : "tertutup: ditahan"]] },
  touchfiber: { text: "Gentian saraf besar yang membawa sentuhan dan tekanan. Menggosok tempat itu mengaktifkannya, dan ia menutup pintu.", facts: s => [['active', M.gateU(M.U(s, 'gate')) > 0.5 ? 'yes' : 'no']] },
  gate: { text: "Pintu dalam saraf tunjang (Melzack dan Wall, 1965): dibuka oleh aktiviti gentian kecil, ditutup oleh aktiviti gentian besar dan oleh otak.", facts: s => [['now', M.gateU(M.U(s, 'gate')) < 0.5 ? 'open' : 'closed']] },
};
