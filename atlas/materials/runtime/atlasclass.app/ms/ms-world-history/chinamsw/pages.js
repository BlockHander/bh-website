// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "Bab 6", title: "China Purba", sub: "dari Sungai Kuning hingga empayar Han",
    body: `
      <p class="lede">Tamadun China tumbuh di sepanjang Huang He, Sungai Kuning, lebih 3,000 tahun yang lalu, dan ia bertahan hingga hari ini, berubah tetapi tidak terputus.</p>
      <p>Untuk sebahagian besar sejarahnya, China diperintah oleh <b>dinasti</b>, keluarga yang menyerahkan kuasa daripada ibu bapa kepada anak. Bab ini mengikuti empat dinasti pertama: Shang, Zhou, Qin dan Han. Di bawah mereka, China memperoleh tulisannya, guru-gurunya yang agung, maharaja pertamanya dan empayar sebesar empayar Rom.</p>
      <p>Rajah menunjukkan tanah yang dikuasai setiap dinasti, dengan <span style="color:var(--red)">merah</span>, apabila tahun berlalu dari kira-kira ${yr(D.shang.a)} hingga ${yr(D.han.b)}. Perhatikan Zhou berpecah menjadi negeri-negeri yang berperang, dan Qin serta Han menyatukannya menjadi satu empayar.</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "Dinasti China purba",
  },
  {
    kicker: '6.1', title: "Tanah", sub: "dua sungai, dan tembok gunung serta gurun",
    body: `
      <p class="lede">Tamadun pertama China tumbuh di Dataran China Utara, di sepanjang <b>Huang He</b>, yang panjangnya kira-kira ${k(M.RIVERS.huang.km)} km.</p>
      <ul class="rules">
        <li>Sungai itu membawa kelodak kuning yang dipanggil <b>loess</b>, yang ditiup masuk dari gurun. Disebarkan oleh banjir, ia menjadikan tanah subur untuk menanam jelai dan gandum.</li>
        <li>Banjirnya juga membunuh ramai orang dan menghanyutkan kampung, maka ia dipanggil “Kesedihan China.” Membina benteng dan terusan untuk mengawalnya memerlukan kerja ramai orang, yang diatur oleh pemerintah.</li>
        <li>Di selatan, <b>Yangtze</b> (Chang Jiang), yang panjangnya kira-kira ${k(M.RIVERS.yangtze.km)} km dan sungai terpanjang di Asia, mengairi sawah padi.</li>
      </ul>
      <p>Himalaya, Dataran Tinggi Tibet yang tinggi, gurun Taklamakan dan Gobi serta Lautan Pasifik memisahkan China daripada tamadun awal yang lain. Terpencil, orang China membangunkan cara mereka sendiri dan menganggap tanah mereka sebagai <b>Kerajaan Tengah</b>, pusat dunia.</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "Dua sungai, dikelilingi halangan",
  },
  {
    kicker: '6.2', title: "Shang dan Zhou", sub: "tulang ramalan dan Mandat Langit",
    body: `
      <p class="lede">Dinasti <b>Shang</b> memerintah lembah Huang He dari kira-kira ${span(D.shang.a, D.shang.b)}. Raja-rajanya juga paderi.</p>
      <ul class="rules">
        <li>Untuk bertanya nenek moyang mereka tentang masa depan, paderi Shang mengukir soalan pada tempurung kura-kura dan tulang bahu lembu, memanaskannya sehingga retak, dan membaca retakan itu. <b>Tulang ramalan</b> ini mengandungi tulisan China tertua yang diketahui, dan banyak aksaranya masih digunakan.</li>
        <li>Tukang Shang menuang bekas yang cantik daripada <b>gangsa</b> untuk upacara.</li>
      </ul>
      <p>Pada kira-kira ${yr(D.zhou.a)}, <b>Zhou</b> menggulingkan Shang. Untuk menjelaskan sebabnya, mereka mengajar bahawa langit memberi pemerintah yang baik hak untuk memerintah, iaitu <b>Mandat Langit</b>, dan menariknya balik daripada pemerintah yang buruk. Banjir, kebuluran dan pemberontakan ialah tanda mandat itu telah hilang.</p>
      <p>Idea ini menjelaskan <b>kitaran dinasti</b> dalam rajah, yang berulang sepanjang sejarah China. Zhou memerintah lebih lama daripada mana-mana dinasti lain, sehingga ${yr(D.zhou.end)}, tetapi pada abad-abad terakhirnya, para tuan tanahnya berperang sesama sendiri dalam zaman <b>Negeri-negeri Berperang</b> (${span(...M.WARRING)}).</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "Kitaran dinasti",
  },
  {
    kicker: '6.3', title: "Konfusius dan pemikir lain", sub: "bagaimana memulihkan ketenteraman",
    body: `
      <p class="lede">Pada tahun-tahun akhir Zhou yang bergolak, para pemikir bertanya bagaimana memulihkan keamanan. Yang paling penting ialah <b>Konfusius</b> (${span(...M.CONFUCIUS)}), seorang guru yang kata-katanya kemudian dikumpulkan oleh murid-muridnya dalam <i>Analects</i>.</p>
      <ul class="rules">
        <li><b>Konfusianisme</b>: masyarakat teratur apabila setiap orang menjalankan tugas mereka dalam lima hubungan, yang ditunjukkan dalam rajah. Yang di atas patut berbudi dan memberi teladan yang baik; yang di bawah patut setia dan hormat. Anak berhutang <b>bakti anak</b> kepada ibu bapa, iaitu rasa hormat dan taat yang mendalam. Pemerintah patut memerintah dengan teladan yang baik, bukan dengan paksaan.</li>
        <li><b>Daoisme</b>, yang dikatakan datang daripada guru Laozi, yang mungkin sekadar legenda: hidup bersederhana dan selaras dengan alam dan <b>Dao</b>, “jalan.” Jangan melawan apa yang tidak dapat diubah.</li>
        <li><b>Legalisme</b>: manusia mementingkan diri, jadi negara memerlukan undang-undang yang tegas, hukuman yang keras dan pemerintah yang kuat. Qin memerintah dengan cara ini.</li>
      </ul>
      <p>Idea Konfusius membentuk pemerintahan, kehidupan keluarga dan sekolah China selama lebih 2,000 tahun.</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "Lima hubungan",
  },
  {
    kicker: '6.4', title: "Maharaja pertama", sub: "Qin menyatukan China",
    body: `
      <p class="lede">Pada ${yr(M.QIN.unify)}, pemerintah negeri Qin menakluki saingannya yang terakhir dan menyatukan China. Beliau mengambil gelaran baharu, <b>Shi Huangdi</b>, “maharaja pertama.” Nama China mungkin berasal daripada Qin.</p>
      <ul class="rules">
        <li>Beliau memerintah dengan idea Legalis: undang-undang yang tegas, hukuman yang keras, dan pembakaran buku yang tidak disukainya.</li>
        <li>Beliau menyeragamkan segala-galanya di seluruh empayar: satu cara <b>menulis</b> aksara, satu <b>syiling</b> (bulat, berlubang segi empat sama), dan satu set <b>timbangan dan sukatan</b>.</li>
        <li>Pasukan buruh paksa yang besar menyambung tembok lama menjadi tembok panjang untuk menghalang kaum nomad dari utara. Tembok Besar daripada bata yang ada hari ini dibina jauh kemudian, tetapi mengikut idea yang sama.</li>
        <li>Berhampiran makamnya, beliau dikebumikan bersama tentera askar tanah liat bersaiz sebenar, masing-masing dengan wajahnya sendiri: kira-kira ${k(M.QIN.army)}, mengikut anggaran. Petani yang menggali perigi menjumpainya pada ${M.QIN.found}.</li>
      </ul>
      <p>Ramai yang membenci pemerintahannya yang keras. Tidak lama selepas beliau mati pada ${yr(M.QIN.emperor[1])}, pemberontakan meletus, dan Qin jatuh pada ${yr(M.QIN.end)}.</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "Tembok, tentera dan syiling",
  },
  {
    kicker: '6.5', title: "Dinasti Han dan Jalan Sutera", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede"><b>Han</b> mengekalkan empayar bersatu Qin tetapi memerintah dengan lebih lembut, dan bertahan lebih empat abad. Kebanyakan orang China hari ini masih menamakan diri mereka orang Han.</p>
      <ul class="rules">
        <li>Maharaja <b>Wudi</b> (memerintah ${span(...M.HAN.wudi)}) menjadikan Konfusianisme ajaran kerajaan dan menubuhkan akademi pada ${yr(M.HAN.academy)} untuk melatih pegawai. Pegawai semakin dipilih berdasarkan ilmu mereka, diuji dengan buku Konfusius, dan kurang berdasarkan keluarga mereka.</li>
        <li>Ciptaan Han termasuk <b>kertas</b> (seorang pegawai, Cai Lun, melaporkan cara membuatnya pada ${yr(M.HAN.paper)}), kereta sorong dan seismograf untuk mengesan gempa bumi.</li>
        <li>Bancian penduduk pada ${yr(M.HAN.census)} mencatatkan kira-kira ${M.HAN.people} juta orang.</li>
      </ul>
      <p>Dari ${yr(M.HAN.zhang)}, utusan <b>Zhang Qian</b> mengembara ke Asia Tengah. Laporannya membuka laluan perdagangan yang kemudian dipanggil <b>Jalan Sutera</b>. Sutera pergi ke barat; kuda, kaca, emas dan makanan baharu datang ke timur, dan kemudian agama Buddha datang melalui jalan yang sama.</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "Han dan Jalan Sutera",
  },
];

export const PLATES = {
  land: { text: "Asia Timur. Tanah teras China terletak di antara dua sungai besar, dipisahkan oleh gunung, gurun dan laut.", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "Tanah yang dikuasai dinasti pemerintah. Garis sempadan dipermudah.", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "Huang He (Sungai Kuning) dan Sungai Yangtze (Chang Jiang).", facts: () => Object.values(M.RIVERS).map(r => [r.name, `kira-kira ${k(r.km)} km`]) },
  cities: { text: "Ibu negara dinasti awal, dan perhentian di Jalan Sutera.", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "Jalan Sutera: rangkaian laluan perdagangan dari ibu negara Han ke barat merentasi Asia Tengah.", facts: () => [["ke barat", M.SILK.west.join(', ')], ["ke timur", M.SILK.east.join(', ')]] },
  ring: { text: "Kitaran dinasti: dinasti bangkit, memerintah dengan baik, merosot dan jatuh, dan yang baharu mengambil Mandat Langit.", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "Peringkat kitaran yang ditunjukkan sekarang.", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "Mandat Langit: kepercayaan bahawa langit membenarkan pemerintah yang baik memerintah dan menarik balik hak itu daripada pemerintah yang buruk.", facts: () => [["mula digunakan oleh", "Zhou, untuk menjelaskan penggulingan Shang"]] },
  above: { text: "Dalam setiap hubungan, yang di atas patut berbudi dan memberi teladan yang baik.", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `terhadap ${b}`]) },
  below: { text: "Yang di bawah patut setia dan hormat. Kawan berhutang kepercayaan sesama mereka sebagai sama taraf.", facts: () => [] },
  upward: { text: "Apa yang dihutang oleh yang di bawah kepada yang di atas.", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "Apa yang dihutang oleh yang di atas kepada yang di bawah.", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "Sempadan utara, tempat tanah pertanian bertemu padang rumput penternak nomad.", facts: () => [] },
  wall: { text: "Qin menyambung tembok lama menjadi satu tembok panjang, kebanyakannya daripada tanah yang dipadatkan, untuk menghalang kaum nomad utara.", facts: s => [["bahagian dibina", `${M.secsUp(s.c)} daripada ${M.WALL_N} (rajah)`]] },
  army: { text: "Tentera terakota: askar tanah liat bersaiz sebenar yang mengawal makam maharaja pertama.", facts: () => [["askar (anggaran)", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "Sebelum Qin, setiap negeri mempunyai wangnya sendiri, berbentuk cangkul, pisau, kulit kerang atau gelang.", facts: () => [["jenis yang ditunjukkan", M.COINS.join(', ')]] },
  coin: { text: "Syiling Qin: satu syiling gangsa bulat berlubang segi empat sama, digunakan di seluruh empayar.", facts: () => [['from', yr(M.QIN.unify)]] },
};
