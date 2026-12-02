// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Yunani Kuno", sub: "negara-kota, demokrasi, dan gagasan besar",
    body: `
      <p class="lede">Yunani Kuno tidak pernah menjadi satu negara. Wilayah ini terdiri atas ratusan negara-kota kecil yang merdeka, yang memiliki bahasa, dewa, cerita, dan Olimpiade yang sama, dan sering berperang satu sama lain.</p>
      <p>Antara sekitar 800 dan 300 SM, kota-kota kecil ini melahirkan gagasan yang masih dipakai dunia sampai sekarang: <b>demokrasi</b>, penulisan sejarah, teater, filsafat, dan jenis-jenis baru sains, seni, dan bangunan.</p>
      <p>Gambar ini menunjukkan dunia Yunani dengan warna <span style="color:var(--red)">merah</span>: daratan Yunani, pulau-pulau di Laut Aegea, dan pesisir Asia Kecil (Turki sekarang), dengan kapal-kapal yang membawa pemukim ke koloni-koloni baru.</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "Dunia Yunani",
  },
  {
    kicker: '7.1', title: "Pegunungan, laut, dan polis", sub: "mengapa Yunani terdiri atas banyak kota, bukan satu",
    body: `
      <p class="lede">Yunani adalah tanah dengan pegunungan berbatu, sungai pendek, sedikit lahan pertanian yang datar, dan ratusan pulau. Pegunungan dan laut memisahkan komunitas satu sama lain, sehingga masing-masing tumbuh menjadi <b>polis</b>, atau negara-kota, sendiri.</p>
      <ul class="rules">
        <li>Polis adalah sebuah kota beserta lahan pertanian di sekitarnya, dengan pemerintahan, hukum, dan pasukan sendiri. Di pusatnya ada bukit tinggi yang dibentengi, <b>akropolis</b>, serta pasar dan tempat berkumpul, <b>agora</b>.</li>
        <li>Karena lahan pertanian yang baik langka, orang Yunani beralih ke laut untuk menangkap ikan dan berdagang minyak zaitun, anggur, dan tembikar.</li>
        <li>Ketika sebuah polis terlalu padat, ia mengirim pemukim untuk mendirikan <b>koloni</b> di sekitar Laut Tengah dan Laut Hitam, seperti Syracuse (sekitar ${yr(M.COLONIES[0].y)}) dan Bizantium (sekitar ${yr(M.COLONIES[3].y)}).</li>
      </ul>
      <p>Bangsa-bangsa sebelumnya juga pernah tinggal di sini: bangsa <b>Minoa</b> di pulau Kreta (sekitar ${span(...M.EARLY.minoan)}) dan bangsa <b>Mikenai</b> yang suka berperang di daratan (sekitar ${span(...M.EARLY.mycenae)}). Orang Yunani kemudian menceritakan zaman mereka, seperti Perang Troya dalam <i>Iliad</i> karya Homer. Olimpiade pertama, menurut tradisi, diadakan pada ${yr(M.OLYMPICS)}.</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "Negara-kota dan koloni",
  },
  {
    kicker: '7.2', title: "Athena", sub: "demokrasi pertama",
    body: `
      <p class="lede">Kota-kota Yunani awal diperintah oleh raja, lalu oleh beberapa keluarga kaya. Pada ${yr(M.ATHENS.cleisthenes)}, seorang pemimpin Athena bernama <b>Cleisthenes</b> memberikan kekuasaan kepada para warga. Inilah awal <b>demokrasi</b>, “pemerintahan oleh rakyat”.</p>
      <ul class="rules">
        <li>Ini adalah <b>demokrasi langsung</b>: warga memberi suara sendiri untuk undang-undang dalam <b>Majelis</b>, yang bersidang sekitar ${M.ATHENS.meetings} kali setahun di sebuah bukit bernama Pnyx. Setiap warga boleh berbicara.</li>
        <li><b>Dewan ${M.ATHENS.council}</b> orang, dipilih setiap tahun dengan undian dari ${M.ATHENS.tribes} suku, menyiapkan urusan Majelis. Juri yang terdiri dari ratusan warga memutuskan perkara pengadilan.</li>
        <li>Setahun sekali, Majelis dapat <b>mengucilkan (ostrakisme)</b> pemimpin yang berbahaya, mengirimnya pergi selama sepuluh tahun, jika paling sedikit ${k(M.ATHENS.quorum)} suara diberikan.</li>
      </ul>
      <p>Tetapi hanya laki-laki dewasa merdeka yang orang tuanya orang Athena (setelah ${yr(M.ATHENS.citizenLaw)}, kedua orang tuanya) yang menjadi warga. Perempuan, orang yang diperbudak, dan orang asing yang tinggal di Athena, yang bersama-sama merupakan sebagian besar penduduknya, tidak boleh memilih. Pada gambar, warga yang berwarna <span style="color:var(--red)">merah</span> memberi suara; orang-orang di belakang mereka tidak bisa.</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "Majelis memberi suara",
  },
  {
    kicker: '7.3', title: "Sparta", sub: "kota yang dibangun untuk perang",
    body: `
      <p class="lede">Sparta, di selatan Yunani, menjadikan dirinya pasukan terkuat di Yunani, dan membangun seluruh cara hidupnya di sekitar pasukan itu.</p>
      <ul class="rules">
        <li>Sparta diperintah oleh <b>${M.SPARTA.kings} raja</b>, yang memimpin pasukan, <b>dewan ${M.SPARTA.elders} tetua</b> berusia di atas ${M.SPARTA.elderAge} tahun, dan <b>${M.SPARTA.ephors} ephor</b> yang dipilih setiap tahun untuk menjalankan urusan sehari-hari. Majelis laki-laki Sparta menyetujui atau menolak rencana dewan.</li>
        <li>Pada usia ${M.SPARTA.school}, anak laki-laki meninggalkan rumah untuk dilatih menjadi prajurit. Mereka menjalani hidup yang keras, dengan sedikit makanan, agar menjadi tangguh dan patuh. Laki-laki berdinas di pasukan hampir sepanjang hidupnya.</li>
        <li>Perempuan Sparta diharapkan bugar dan kuat. Mereka boleh memiliki tanah dan lebih bebas daripada perempuan di Athena.</li>
        <li>Pekerjaan dilakukan oleh <b>helot</b>, orang yang diperbudak dan menggarap tanah Sparta. Jumlah mereka jauh lebih banyak daripada orang Sparta, yang takut mereka akan memberontak.</li>
      </ul>
      <p>Athena menghargai perdagangan, seni, dan perdebatan; Sparta menghargai disiplin, kepatuhan, dan perang.</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "Raja, tetua, prajurit, dan helot",
  },
  {
    kicker: '7.4', title: "Perang melawan Persia, dan antarsesama", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede"><b>Kekaisaran Persia</b>, kekaisaran terbesar pada zamannya, menguasai kota-kota Yunani di Asia Kecil. Ketika kota-kota itu memberontak dengan bantuan Athena, Persia menyerbu Yunani.</p>
      <ul class="rules">
        <li><b>Marathon</b>, ${yr(B.marathon.y)}: pasukan Raja Darius mendarat dekat Athena, dan orang Athena yang kalah jumlah mengalahkannya. Menurut legenda, seorang pelari membawa kabar itu ke Athena.</li>
        <li><b>Thermopylae</b>, ${yr(B.thermopylae.y)}: putra Darius, Xerxes, menyerbu dengan pasukan raksasa. Di sebuah celah sempit, sekitar 300 orang Sparta dan sekutunya menahannya selama berhari-hari sebelum mereka gugur.</li>
        <li><b>Salamis</b>, ${yr(B.salamis.y)}: angkatan laut Athena menjebak dan menenggelamkan sebagian besar armada Persia. Setahun kemudian, di Plataea, orang Yunani menang di darat, dan Persia menyerah.</li>
      </ul>
      <p>Setelah itu Athena memimpin persekutuan kota-kota, <b>Liga Delos</b> (${yr(M.WAR.league)}), dan menjadi kaya serta berkuasa karenanya. Sparta dan sekutunya takut pada Athena, dan pada ${yr(M.WAR.pelop[0])} <b>Perang Peloponnesos</b> dimulai. Perang itu berlangsung sampai ${yr(M.WAR.pelop[1])}, ketika Sparta menang. Perang yang panjang itu membuat kota-kota Yunani lemah.</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "Perang Persia",
  },
  {
    kicker: '7.5', title: "Zaman keemasan", sub: "Pericles, Parthenon, dan para filsuf",
    body: `
      <p class="lede">Pada tahun-tahun setelah Perang Persia, di bawah pemimpin <b>Pericles</b> (yang memimpin Athena sejak sekitar ${span(...M.PARTH.pericles)}), Athena mengalami zaman keemasan.</p>
      <ul class="rules">
        <li>Athena membangun kembali kuil-kuilnya. <b>Parthenon</b>, kuil untuk Athena, dibangun ${span(...M.PARTH.built)}, dengan ${M.PARTH.cols} kolom di setiap ujung dan ${M.PARTH.side} di setiap sisi, seperti pada gambar.</li>
        <li>Para penulis menciptakan <b>tragedi</b> dan <b>komedi</b> untuk teater. Herodotus menulis salah satu buku sejarah pertama, tentang Perang Persia, dan Hippocrates mengajarkan bahwa penyakit punya sebab alamiah, bukan kutukan.</li>
      </ul>
      <p><b>Filsuf</b> Yunani, “pencinta kebijaksanaan”, memakai nalar untuk bertanya bagaimana manusia seharusnya hidup:</p>
      <table class="data">
        <tr><th>siapa</th><th>masa hidup</th><th>dikenal karena</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Socrates diadili dan dijatuhi hukuman mati pada ${yr(-399)}. Muridnya, Plato, menuliskan gagasan-gagasannya, dan murid Plato, Aristoteles, mengajar seorang pangeran muda dari Makedonia: Alexander.</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "Parthenon berdiri",
  },
  {
    kicker: '7.6', title: "Alexander Agung", sub: "Budaya Yunani menyebar ke timur",
    body: `
      <p class="lede">Di utara Yunani terletak kerajaan <b>Makedonia</b>. Rajanya, Philip II, menaklukkan kota-kota Yunani yang melemah dalam pertempuran Chaeronea pada ${yr(M.ALEX.chaeronea)}.</p>
      <p>Putranya, <b>Alexander</b>, menjadi raja pada usia 20 dan memerintah ${span(...M.ALEX.reign)}. Pada ${yr(M.MARCH[0][3])} ia menyerbu Kekaisaran Persia. Dalam perang sekitar sepuluh tahun ia menaklukkan seluruhnya, dari Mesir sampai tepi India, dan tidak pernah kalah dalam satu pertempuran pun. Prajuritnya yang lelah menolak melangkah lebih jauh, dan ia meninggal di Babilonia pada ${yr(M.ALEX.reign[1])}, pada usia ${M.ALEX.age}.</p>
      <p>Para jenderalnya membagi kekaisaran itu menjadi beberapa kerajaan, tetapi budaya Yunani menyebar ke seluruhnya. Perpaduan cara hidup Yunani, Persia, Mesir, dan India ini disebut budaya <b>Helenistik</b>. Kotanya yang terbesar adalah <b>Alexandria</b> di Mesir, dengan perpustakaan raksasa, tempat Euclid menulis geometrinya.</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "Perjalanan Alexander",
  },
];

export const PLATES = {
  sealand: { text: "Mediterania timur: pegunungan, pulau, dan laut.", facts: () => [] },
  greeks: { text: "Tanah Yunani: daratan, pulau-pulau Aegea, dan pesisir Asia Kecil.", facts: () => [['city-states', "ratusan, masing-masing merdeka"]] },
  persia: { text: "Kekaisaran Persia, yang menguasai wilayah dari Asia Kecil dan Mesir sampai India.", facts: () => [["raja yang menyerbu Yunani", "Darius I, Xerxes"]] },
  poleis: { text: "Beberapa negara-kota terkemuka.", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "Koloni Yunani: kota-kota baru yang didirikan oleh pemukim dari kota-kota yang lebih tua.", facts: () => M.COLONIES.map(c => [c.name, `dari ${c.from}, sekitar ${yr(c.y)}`]) },
  armies: { text: "Serbuan Persia: Darius lewat laut pada 490 SM, Xerxes lewat darat dan laut pada 480 SM.", facts: () => [] },
  battles: { text: "Pertempuran-pertempuran besar Perang Persia.", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "Warga: laki-laki dewasa merdeka yang orang tuanya orang Athena. Hanya mereka yang memberi suara di Majelis.", facts: () => [["Sidang Majelis", `sekitar ${M.ATHENS.meetings} per tahun`]] },
  speaker: { text: "Setiap warga boleh berbicara di hadapan Majelis dari mimbar.", facts: () => [] },
  hands: { text: "Majelis memberi suara dengan mengangkat tangan; suara terbanyak menentukan.", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "Perempuan, orang yang diperbudak, dan orang asing: sebagian besar penduduk Athena, dan tak satu pun dari mereka boleh memilih.", facts: () => [] },
  kings: { text: "Sparta punya dua raja sekaligus, dari dua keluarga kerajaan. Mereka memimpin pasukan.", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "Dewan tetua mengusulkan undang-undang dan mengadili kejahatan berat.", facts: () => [['members', `${M.SPARTA.elders} laki-laki berusia di atas ${M.SPARTA.elderAge}, ditambah para raja`]] },
  ephors: { text: "Para ephor, yang dipilih setiap tahun, menjalankan urusan sehari-hari dan bahkan dapat mengadili seorang raja.", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "Hoplit Sparta, prajurit pejalan kaki yang bertempur dalam barisan rapat bernama falang.", facts: () => [["latihan dimulai pada usia", `${M.SPARTA.school}`]] },
  helots: { text: "Helot: petani yang diperbudak, menanam makanan Sparta dan jumlahnya jauh lebih banyak daripada orang Sparta.", facts: () => [] },
  parthenon: { text: "Parthenon, kuil Athena, di Akropolis Athena.", facts: s => [['built', span(...M.PARTH.built)], ["kolom terpasang (gambar)", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "Sebuah kolom yang naik, dibangun dari tumpukan tabung marmer.", facts: s => [["kolom terpasang", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "Fries, pedimen, dan atap, diukir dengan dewa dan pahlawan di bawah pematung Phidias.", facts: () => [] },
  teachers: { text: "Rantai guru: masing-masing mengajar yang berikutnya.", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "Wilayah dari Yunani sampai India.", facts: () => [] },
  persempire: { text: "Kekaisaran Persia sebelum ditaklukkan Alexander.", facts: () => [] },
  empire: { text: "Kekaisaran Alexander, yang membesar selagi ia berbaris.", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "Perjalanan Alexander, dari Makedonia ke India dan kembali ke Babilonia.", facts: () => [['reign', span(...M.ALEX.reign)], ["meninggal pada usia", `${M.ALEX.age}`]] },
  alexcities: { text: "Kota-kota di sepanjang perjalanan. Alexander mendirikan banyak kota bernama Alexandria.", facts: () => [] },
};
