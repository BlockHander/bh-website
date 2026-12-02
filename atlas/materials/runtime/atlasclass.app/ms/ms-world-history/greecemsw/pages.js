// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Yunani Purba", sub: "negara kota, demokrasi dan idea besar",
    body: `
      <p class="lede">Yunani Purba tidak pernah menjadi satu negara. Ia terdiri daripada beratus-ratus negara kota kecil yang bebas dan berkongsi bahasa, dewa, cerita dan Sukan Olimpik, serta sering berperang sesama sendiri.</p>
      <p>Antara kira-kira 800 dan 300 BCE, bandar-bandar kecil ini menghasilkan idea yang masih digunakan dunia: <b>demokrasi</b>, penulisan sejarah, teater, falsafah dan jenis sains, seni dan binaan yang baharu.</p>
      <p>Rajah menunjukkan dunia Yunani dalam warna <span style="color:var(--red)">merah</span>: tanah besar Yunani, pulau di Laut Aegean dan pantai Asia Kecil (Turki hari ini), dengan kapal membawa peneroka ke tanah jajahan baharu.</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "Dunia Yunani",
  },
  {
    kicker: '7.1', title: "Gunung, laut dan polis", sub: "sebab Yunani terdiri daripada banyak bandar, bukan satu",
    body: `
      <p class="lede">Yunani ialah tanah bergunung berbatu, sungai pendek, sedikit tanah pertanian rata dan beratus-ratus pulau. Gunung dan laut memisahkan komuniti antara satu sama lain, jadi masing-masing berkembang menjadi <b>polis</b>nya sendiri, iaitu negara kota.</p>
      <ul class="rules">
        <li>Polis ialah sebuah bandar dan tanah pertanian di sekelilingnya, dengan kerajaan, undang-undang dan tenteranya sendiri. Di tengahnya ada bukit tinggi yang berkubu, <b>akropolis</b>, serta pasar dan tempat berkumpul, <b>agora</b>.</li>
        <li>Oleh sebab tanah pertanian yang baik jarang ada, orang Yunani beralih ke laut untuk menangkap ikan dan berdagang minyak zaitun, wain dan tembikar.</li>
        <li>Apabila sesebuah polis terlalu sesak, ia menghantar peneroka untuk mengasaskan <b>tanah jajahan</b> di sekitar Laut Mediterranean dan Laut Hitam, seperti Syracuse (kira-kira ${yr(M.COLONIES[0].y)}) dan Byzantium (kira-kira ${yr(M.COLONIES[3].y)}).</li>
      </ul>
      <p>Bangsa yang lebih awal juga pernah tinggal di sini: orang <b>Minoa</b> di pulau Crete (kira-kira ${span(...M.EARLY.minoan)}) dan orang <b>Mycenae</b> yang suka berperang di tanah besar (kira-kira ${span(...M.EARLY.mycenae)}). Orang Yunani kemudian menceritakan kisah zaman itu, seperti Perang Troy dalam <i>Iliad</i> karya Homer. Sukan Olimpik pertama, menurut tradisi, diadakan pada ${yr(M.OLYMPICS)}.</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "Negara kota dan tanah jajahan",
  },
  {
    kicker: '7.2', title: "Athens", sub: "demokrasi pertama",
    body: `
      <p class="lede">Bandar Yunani awal diperintah oleh raja, kemudian oleh beberapa keluarga kaya. Pada ${yr(M.ATHENS.cleisthenes)}, seorang pemimpin Athens bernama <b>Cleisthenes</b> memberikan kuasa kepada warganegara. Inilah permulaan <b>demokrasi</b>, “pemerintahan oleh rakyat.”</p>
      <ul class="rules">
        <li>Ia ialah <b>demokrasi langsung</b>: warganegara mengundi undang-undang sendiri dalam <b>Perhimpunan</b>, yang bersidang kira-kira ${M.ATHENS.meetings} kali setahun di sebuah bukit bernama Pnyx. Mana-mana warganegara boleh bercakap.</li>
        <li><b>Majlis ${M.ATHENS.council}</b>, dipilih setiap tahun melalui undian daripada ${M.ATHENS.tribes} suku, menyediakan urusan Perhimpunan. Juri yang terdiri daripada beratus-ratus warganegara memutuskan perbicaraan.</li>
        <li>Setahun sekali, Perhimpunan boleh <b>mengasingkan</b> seorang pemimpin yang berbahaya, menghantarnya pergi selama sepuluh tahun, jika sekurang-kurangnya ${k(M.ATHENS.quorum)} undi diberikan.</li>
      </ul>
      <p>Tetapi hanya lelaki dewasa yang bebas dan ibu bapanya orang Athens (selepas ${yr(M.ATHENS.citizenLaw)}, kedua-dua ibu bapa) ialah warganegara. Wanita, orang yang diperhambakan dan orang asing yang tinggal di Athens, yang bersama-sama merupakan kebanyakan penduduknya, tidak boleh mengundi. Dalam rajah, warganegara <span style="color:var(--red)">merah</span> mengundi; orang di belakang mereka tidak boleh.</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "Perhimpunan mengundi",
  },
  {
    kicker: '7.3', title: "Sparta", sub: "sebuah bandar yang dibina untuk perang",
    body: `
      <p class="lede">Sparta, di selatan Yunani, menjadikan dirinya tentera terkuat di Yunani, dan membina seluruh cara hidupnya berasaskan tentera itu.</p>
      <ul class="rules">
        <li>Sparta diperintah oleh <b>${M.SPARTA.kings} raja</b>, yang memimpin tentera, <b>majlis ${M.SPARTA.elders} penatua</b> yang berumur lebih ${M.SPARTA.elderAge} tahun, dan <b>${M.SPARTA.ephors} ephor</b> yang dipilih setiap tahun untuk menguruskan hal harian. Perhimpunan lelaki Sparta meluluskan atau menolak rancangan majlis.</li>
        <li>Pada umur ${M.SPARTA.school}, budak lelaki meninggalkan rumah untuk dilatih sebagai askar. Mereka menjalani hidup yang susah, dengan sedikit makanan, supaya menjadi kental dan patuh. Lelaki berkhidmat dalam tentera sepanjang kebanyakan hidup mereka.</li>
        <li>Wanita Sparta diharapkan sihat dan kuat. Mereka boleh memiliki tanah dan mempunyai lebih kebebasan daripada wanita di Athens.</li>
        <li>Kerja dilakukan oleh <b>helot</b>, orang yang diperhambakan yang mengusahakan tanah Sparta. Mereka jauh lebih ramai daripada orang Sparta, yang takut mereka akan memberontak.</li>
      </ul>
      <p>Athens menghargai perdagangan, seni dan perbahasan; Sparta menghargai disiplin, kepatuhan dan peperangan.</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "Raja, penatua, askar dan helot",
  },
  {
    kicker: '7.4', title: "Peperangan dengan Parsi, dan sesama sendiri", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede"><b>Empayar Parsi</b>, empayar terbesar pada zamannya, memerintah bandar Yunani di Asia Kecil. Apabila mereka memberontak dengan bantuan Athens, Parsi menyerang Yunani.</p>
      <ul class="rules">
        <li><b>Marathon</b>, ${yr(B.marathon.y)}: tentera Raja Darius mendarat berhampiran Athens, dan orang Athens yang kalah bilangan mengalahkannya. Menurut legenda, seorang pelari membawa berita itu ke Athens.</li>
        <li><b>Thermopylae</b>, ${yr(B.thermopylae.y)}: anak Darius, Xerxes, menyerang dengan tentera yang besar. Di sebuah lorong sempit, kira-kira 300 orang Sparta dan sekutu mereka menahannya selama beberapa hari sebelum mereka dibunuh.</li>
        <li><b>Salamis</b>, ${yr(B.salamis.y)}: tentera laut Athens memerangkap dan menenggelamkan sebahagian besar armada Parsi. Setahun kemudian, di Plataea, orang Yunani menang di darat, dan Parsi mengalah.</li>
      </ul>
      <p>Selepas itu, Athens memimpin pakatan bandar, <b>Liga Delos</b> (${yr(M.WAR.league)}), dan menjadi kaya serta berkuasa kerananya. Sparta dan sekutunya takut kepada Athens, dan pada ${yr(M.WAR.pelop[0])}, <b>Perang Peloponnesia</b> bermula. Ia berlangsung sehingga ${yr(M.WAR.pelop[1])}, apabila Sparta menang. Perang yang panjang itu melemahkan bandar Yunani.</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "Perang Parsi",
  },
  {
    kicker: '7.5', title: "Zaman keemasan", sub: "Pericles, Parthenon dan ahli falsafah",
    body: `
      <p class="lede">Pada tahun-tahun selepas Perang Parsi, di bawah pemimpin <b>Pericles</b> (yang memimpin Athens dari kira-kira ${span(...M.PARTH.pericles)}), Athens mengalami zaman keemasan.</p>
      <ul class="rules">
        <li>Athens membina semula kuilnya. <b>Parthenon</b>, kuil untuk Athena, dibina ${span(...M.PARTH.built)}, dengan ${M.PARTH.cols} tiang di setiap hujung dan ${M.PARTH.side} di setiap sisi, seperti dalam rajah.</li>
        <li>Penulis mencipta <b>tragedi</b> dan <b>komedi</b> untuk teater. Herodotus menulis salah satu sejarah terawal, tentang Perang Parsi, dan Hippocrates mengajar bahawa penyakit mempunyai punca semula jadi, bukan sumpahan.</li>
      </ul>
      <p><b>Ahli falsafah</b> Yunani, “pencinta kebijaksanaan,” menggunakan akal untuk bertanya bagaimana manusia patut hidup:</p>
      <table class="data">
        <tr><th>siapa</th><th>hidup</th><th>terkenal kerana</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Socrates dibicarakan dan dihukum mati pada ${yr(-399)}. Muridnya Plato menulis idea-idea beliau, dan murid Plato, Aristotle, mengajar seorang putera Macedonia: Alexander.</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "Parthenon didirikan",
  },
  {
    kicker: '7.6', title: "Alexander Agung", sub: "Budaya Yunani merebak ke timur",
    body: `
      <p class="lede">Di utara Yunani terdapat kerajaan <b>Macedonia</b>. Rajanya, Philip II, menakluki bandar Yunani yang sudah lemah dalam pertempuran Chaeronea pada ${yr(M.ALEX.chaeronea)}.</p>
      <p>Anaknya <b>Alexander</b> menjadi raja pada umur 20 tahun dan memerintah ${span(...M.ALEX.reign)}. Pada ${yr(M.MARCH[0][3])}, dia menyerang Empayar Parsi. Dalam kira-kira sepuluh tahun peperangan, dia menakluki semuanya, dari Mesir hingga pinggir India, dan tidak pernah kalah dalam pertempuran. Askarnya yang letih enggan pergi lebih jauh, dan dia meninggal dunia di Babylon pada ${yr(M.ALEX.reign[1])}, pada umur ${M.ALEX.age}.</p>
      <p>Jeneral-jenerainya membahagikan empayar itu kepada beberapa kerajaan, tetapi budaya Yunani merebak ke seluruhnya. Campuran cara hidup Yunani, Parsi, Mesir dan India ini dipanggil budaya <b>Helenistik</b>. Bandarnya yang terbesar ialah <b>Alexandria</b> di Mesir, dengan perpustakaan yang sangat besar, tempat Euclid menulis geometrinya.</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "Perarakan Alexander",
  },
];

export const PLATES = {
  sealand: { text: "Mediterranean timur: gunung, pulau dan laut.", facts: () => [] },
  greeks: { text: "Tanah Yunani: tanah besar, pulau Aegean dan pantai Asia Kecil.", facts: () => [['city-states', "beratus-ratus, masing-masing bebas"]] },
  persia: { text: "Empayar Parsi, yang memerintah dari Asia Kecil dan Mesir hingga India.", facts: () => [["raja yang menyerang Yunani", "Darius I, Xerxes"]] },
  poleis: { text: "Beberapa negara kota yang terkemuka.", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "Tanah jajahan Yunani: bandar baharu yang diasaskan oleh peneroka dari bandar yang lebih lama.", facts: () => M.COLONIES.map(c => [c.name, `dari ${c.from}, kira-kira ${yr(c.y)}`]) },
  armies: { text: "Serangan Parsi: Darius melalui laut pada 490 BCE, Xerxes melalui darat dan laut pada 480 BCE.", facts: () => [] },
  battles: { text: "Pertempuran besar dalam Perang Parsi.", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "Warganegara: lelaki dewasa yang bebas dan ibu bapanya orang Athens. Hanya mereka yang mengundi dalam Perhimpunan.", facts: () => [["Persidangan Perhimpunan", `kira-kira ${M.ATHENS.meetings} setahun`]] },
  speaker: { text: "Mana-mana warganegara boleh bercakap kepada Perhimpunan dari pentas.", facts: () => [] },
  hands: { text: "Perhimpunan mengundi dengan mengangkat tangan; majoriti menentukan.", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "Wanita, orang yang diperhambakan dan orang asing: kebanyakan penduduk Athens, dan tiada seorang pun daripada mereka boleh mengundi.", facts: () => [] },
  kings: { text: "Sparta mempunyai dua raja sekali gus, daripada dua keluarga diraja. Mereka memimpin tentera.", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "Majlis penatua mencadangkan undang-undang dan menghakimi jenayah berat.", facts: () => [['members', `${M.SPARTA.elders} lelaki berumur lebih ${M.SPARTA.elderAge} tahun, ditambah raja`]] },
  ephors: { text: "Ephor, dipilih setiap tahun, menguruskan hal harian dan boleh membicarakan seorang raja.", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "Hoplit Sparta, askar berjalan kaki yang berperang dalam blok rapat yang dipanggil falanks.", facts: () => [["latihan bermula pada umur", `${M.SPARTA.school}`]] },
  helots: { text: "Helot: petani yang diperhambakan yang menanam makanan Sparta dan jauh lebih ramai daripada orang Sparta.", facts: () => [] },
  parthenon: { text: "Parthenon, kuil Athena, di Akropolis Athens.", facts: s => [['built', span(...M.PARTH.built)], ["tiang naik (rajah)", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "Sebatang tiang sedang naik, dibina daripada tembereng marmar yang disusun.", facts: s => [["tiang naik", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "Frieze, pediment dan bumbung, diukir dengan dewa dan wira di bawah pemahat Phidias.", facts: () => [] },
  teachers: { text: "Rantaian guru: setiap seorang mengajar yang seterusnya.", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "Tanah dari Yunani hingga India.", facts: () => [] },
  persempire: { text: "Empayar Parsi sebelum Alexander menaklukinya.", facts: () => [] },
  empire: { text: "Empayar Alexander, yang membesar semasa dia berarak.", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "Perarakan Alexander, dari Macedonia ke India dan kembali ke Babylon.", facts: () => [['reign', span(...M.ALEX.reign)], ["meninggal pada umur", `${M.ALEX.age}`]] },
  alexcities: { text: "Bandar sepanjang perarakan. Alexander mengasaskan banyak bandar bernama Alexandria.", facts: () => [] },
};
