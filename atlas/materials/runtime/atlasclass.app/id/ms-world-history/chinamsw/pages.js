// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Tiongkok Kuno", sub: "dari Sungai Kuning sampai Kekaisaran Han",
    body: `
      <p class="lede">Peradaban Tiongkok tumbuh di sepanjang Huang He, Sungai Kuning, lebih dari 3,000 tahun yang lalu, dan bertahan, berubah tetapi tidak terputus, sampai sekarang.</p>
      <p>Sepanjang sebagian besar sejarahnya, Tiongkok diperintah oleh <b>dinasti</b>, keluarga yang mewariskan kekuasaan dari orang tua kepada anak. Bab ini mengikuti empat dinasti pertama: Shang, Zhou, Qin, dan Han. Pada masa mereka, Tiongkok memperoleh tulisannya, guru-gurunya yang besar, kaisar pertamanya, dan kekaisaran yang sebesar Roma.</p>
      <p>Gambar menunjukkan wilayah yang dikuasai tiap dinasti, dengan warna <span style="color:var(--red)">merah</span>, seiring berjalannya tahun dari sekitar ${yr(D.shang.a)} sampai ${yr(D.han.b)}. Perhatikan Dinasti Zhou terpecah menjadi negara-negara yang berperang, lalu Dinasti Qin dan Han menyatukannya menjadi satu kekaisaran.</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "Dinasti-dinasti Tiongkok kuno",
  },
  {
    kicker: '6.1', title: "Tanah", sub: "dua sungai, dan tembok pegunungan dan gurun",
    body: `
      <p class="lede">Peradaban pertama Tiongkok tumbuh di Dataran Tiongkok Utara, di sepanjang <b>Huang He</b> yang panjangnya sekitar ${k(M.RIVERS.huang.km)} km.</p>
      <ul class="rules">
        <li>Sungai itu membawa lumpur kuning yang disebut <b>loess</b>, yang terbawa angin dari gurun. Tersebar oleh banjir, lumpur itu menyuburkan tanah untuk menanam jawawut dan gandum.</li>
        <li>Banjirnya juga menewaskan banyak orang dan menghanyutkan desa, sehingga sungai itu disebut “Kesedihan Tiongkok.” Membangun tanggul dan terusan untuk mengendalikannya membutuhkan kerja banyak orang, yang diatur oleh para penguasa.</li>
        <li>Di selatan, <b>Sungai Yangtze</b> (Chang Jiang), sepanjang sekitar ${k(M.RIVERS.yangtze.km)} km dan sungai terpanjang di Asia, mengairi sawah.</li>
      </ul>
      <p>Pegunungan Himalaya, Dataran Tinggi Tibet yang tinggi, Gurun Taklamakan dan Gobi, serta Samudra Pasifik memisahkan Tiongkok dari peradaban awal lainnya. Karena terisolasi, bangsa Tionghoa mengembangkan cara mereka sendiri dan menganggap negeri mereka sebagai <b>Kerajaan Tengah</b>, pusat dunia.</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "Dua sungai, dikelilingi penghalang",
  },
  {
    kicker: '6.2', title: "Dinasti Shang dan Zhou", sub: "tulang ramalan dan Mandat Langit",
    body: `
      <p class="lede">Dinasti <b>Shang</b> memerintah lembah Huang He sejak sekitar ${span(D.shang.a, D.shang.b)}. Raja-rajanya juga pendeta.</p>
      <ul class="rules">
        <li>Untuk menanyakan masa depan kepada leluhur, pendeta Shang mengukir pertanyaan pada tempurung kura-kura dan tulang bahu sapi, memanaskannya sampai retak, lalu membaca retakannya. <b>Tulang ramalan</b> ini memuat tulisan Tionghoa tertua yang dikenal, dan banyak aksaranya masih dipakai.</li>
        <li>Para pengrajin Shang mengecor bejana-bejana indah dari <b>perunggu</b> untuk upacara.</li>
      </ul>
      <p>Pada sekitar ${yr(D.zhou.a)} bangsa <b>Zhou</b> menggulingkan Dinasti Shang. Untuk menjelaskan alasannya, mereka mengajarkan bahwa langit memberi penguasa yang baik hak untuk memerintah, yaitu <b>Mandat Langit</b>, dan mencabutnya dari penguasa yang buruk. Banjir, kelaparan, dan pemberontakan adalah tanda mandat itu telah hilang.</p>
      <p>Gagasan ini menjelaskan <b>siklus dinasti</b> pada gambar, yang berulang sepanjang sejarah Tiongkok. Dinasti Zhou berkuasa lebih lama daripada dinasti mana pun, sampai ${yr(D.zhou.end)}, tetapi pada abad-abad terakhirnya para bangsawannya saling berperang pada masa <b>Negara-Negara Berperang</b> (${span(...M.WARRING)}).</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "Siklus dinasti",
  },
  {
    kicker: '6.3', title: "Konfusius dan pemikir lainnya", sub: "cara memulihkan ketertiban",
    body: `
      <p class="lede">Pada akhir masa Zhou yang kacau, para pemikir bertanya bagaimana memulihkan kedamaian. Yang terpenting adalah <b>Konfusius</b> (${span(...M.CONFUCIUS)}), seorang guru yang ucapan-ucapannya kemudian dikumpulkan murid-muridnya dalam <i>Analects</i>.</p>
      <ul class="rules">
        <li><b>Konfusianisme</b>: masyarakat tertib bila setiap orang menjalankan kewajibannya dalam lima hubungan, seperti pada gambar. Yang di atas harus baik hati dan memberi teladan; yang di bawah harus setia dan hormat. Anak berutang <b>bakti</b> kepada orang tuanya, yaitu rasa hormat dan kepatuhan yang dalam. Penguasa harus memerintah dengan teladan yang baik, bukan dengan paksaan.</li>
        <li><b>Daoisme</b>, yang konon berasal dari guru Laozi, yang mungkin hanya legenda: hidup sederhana dan selaras dengan alam dan <b>Dao</b>, “jalan.” Jangan melawan apa yang tidak bisa diubah.</li>
        <li><b>Legalisme</b>: manusia itu egois, sehingga negara memerlukan hukum yang ketat, hukuman yang keras, dan penguasa yang kuat. Dinasti Qin memerintah dengan cara ini.</li>
      </ul>
      <p>Gagasan Konfusius membentuk pemerintahan, kehidupan keluarga, dan sekolah di Tiongkok selama lebih dari 2,000 tahun.</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "Lima hubungan",
  },
  {
    kicker: '6.4', title: "Kaisar pertama", sub: "Dinasti Qin menyatukan Tiongkok",
    body: `
      <p class="lede">Pada ${yr(M.QIN.unify)} penguasa negara Qin menaklukkan saingan terakhirnya dan menyatukan Tiongkok. Ia mengambil gelar baru, <b>Shi Huangdi</b>, “kaisar pertama.” Nama China mungkin berasal dari Qin.</p>
      <ul class="rules">
        <li>Ia memerintah dengan gagasan Legalisme: hukum ketat, hukuman keras, dan pembakaran buku yang tidak ia sukai.</li>
        <li>Ia menyeragamkan segalanya di seluruh kekaisaran: satu cara <b>menulis</b> aksara, satu <b>koin</b> (bulat, berlubang persegi), dan satu sistem <b>timbangan dan ukuran</b>.</li>
        <li>Rombongan besar pekerja paksa menyambung tembok-tembok lama menjadi tembok panjang untuk menahan bangsa nomaden dari utara. Tembok Besar dari bata yang kita lihat sekarang dibangun jauh kemudian, tetapi mengikuti gagasan yang sama.</li>
        <li>Di dekat makamnya, ia dikubur bersama pasukan prajurit tanah liat seukuran manusia, masing-masing dengan wajahnya sendiri: sekitar ${k(M.QIN.army)}, menurut perkiraan. Petani yang menggali sumur menemukannya pada ${M.QIN.found}.</li>
      </ul>
      <p>Banyak orang membenci pemerintahannya yang keras. Tak lama setelah ia wafat pada ${yr(M.QIN.emperor[1])}, pemberontakan pecah, dan Dinasti Qin runtuh pada ${yr(M.QIN.end)}.</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "Tembok, pasukan, dan koin",
  },
  {
    kicker: '6.5', title: "Dinasti Han dan Jalur Sutra", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede"><b>Dinasti Han</b> mempertahankan kekaisaran Qin yang bersatu tetapi memerintah dengan lebih lembut, dan bertahan lebih dari empat abad. Sebagian besar orang Tionghoa sekarang masih menyebut diri mereka orang Han.</p>
      <ul class="rules">
        <li>Kaisar <b>Wudi</b> (berkuasa ${span(...M.HAN.wudi)}) menjadikan Konfusianisme ajaran pemerintah dan mendirikan akademi pada ${yr(M.HAN.academy)} untuk melatih pejabat. Pejabat makin banyak dipilih karena ilmunya, diuji lewat buku-buku Konfusianisme, dan makin sedikit karena keluarganya.</li>
        <li>Penemuan Dinasti Han termasuk <b>kertas</b> (seorang pejabat, Cai Lun, melaporkan cara membuatnya pada ${yr(M.HAN.paper)}), gerobak dorong, dan seismograf untuk mendeteksi gempa bumi.</li>
        <li>Sensus penduduk pada ${yr(M.HAN.census)} mencatat sekitar ${M.HAN.people} juta orang.</li>
      </ul>
      <p>Mulai ${yr(M.HAN.zhang)}, utusan <b>Zhang Qian</b> melakukan perjalanan ke Asia Tengah. Laporannya membuka jalur perdagangan yang kemudian disebut <b>Jalur Sutra</b>. Sutra pergi ke barat; kuda, kaca, emas, dan makanan baru datang ke timur, dan kemudian agama Buddha datang lewat jalan yang sama.</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "Dinasti Han dan Jalur Sutra",
  },
];

export const PLATES = {
  land: { text: "Asia Timur. Jantung Tiongkok terletak di antara dua sungai besar, terpisah oleh pegunungan, gurun, dan laut.", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "Wilayah yang dikuasai dinasti yang berkuasa. Garis tepinya disederhanakan.", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "Huang He (Sungai Kuning) dan Sungai Yangtze (Chang Jiang).", facts: () => Object.values(M.RIVERS).map(r => [r.name, `sekitar ${k(r.km)} km`]) },
  cities: { text: "Ibu kota dinasti-dinasti awal, dan persinggahan di Jalur Sutra.", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "Jalur Sutra: jaringan jalur perdagangan dari ibu kota Han ke barat melintasi Asia Tengah.", facts: () => [["ke barat", M.SILK.west.join(', ')], ["ke timur", M.SILK.east.join(', ')]] },
  ring: { text: "Siklus dinasti: dinasti bangkit, memerintah dengan baik, merosot dan runtuh, dan dinasti baru mengambil Mandat Langit.", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "Tahap siklus yang sedang ditampilkan.", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "Mandat Langit: keyakinan bahwa langit mengizinkan penguasa yang baik memerintah dan mencabut hak itu dari penguasa yang buruk.", facts: () => [["pertama dipakai oleh", "Dinasti Zhou, untuk menjelaskan penggulingan Dinasti Shang"]] },
  above: { text: "Dalam setiap hubungan, yang di atas harus baik hati dan memberi teladan.", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `atas ${b}`]) },
  below: { text: "Yang di bawah harus setia dan hormat. Sahabat saling berutang kepercayaan sebagai sesama yang setara.", facts: () => [] },
  upward: { text: "Apa yang menjadi kewajiban yang di bawah kepada yang di atas.", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "Apa yang menjadi kewajiban yang di atas kepada yang di bawah.", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "Perbatasan utara, tempat lahan pertanian bertemu padang rumput para penggembala nomaden.", facts: () => [] },
  wall: { text: "Dinasti Qin menyambung tembok-tembok lama menjadi satu tembok panjang, kebanyakan dari tanah padat, untuk menahan bangsa nomaden dari utara.", facts: s => [["bagian yang dibangun", `${M.secsUp(s.c)} dari ${M.WALL_N} (gambar)`]] },
  army: { text: "Pasukan terakota: prajurit tanah liat seukuran manusia yang menjaga makam kaisar pertama.", facts: () => [["prajurit (perkiraan)", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "Sebelum Dinasti Qin, setiap negara punya uang sendiri, berbentuk sekop, pisau, kerang, atau cincin.", facts: () => [["jenis yang ditunjukkan", M.COINS.join(', ')]] },
  coin: { text: "Koin Dinasti Qin: satu koin perunggu bulat berlubang persegi, dipakai di seluruh kekaisaran.", facts: () => [['from', yr(M.QIN.unify)]] },
};
