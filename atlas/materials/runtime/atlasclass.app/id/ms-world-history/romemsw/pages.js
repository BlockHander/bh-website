// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Romawi Kuno", sub: "dari satu kota menjadi sebuah kekaisaran",
    body: `
      <p class="lede">Roma bermula sebagai kota kecil para petani di tujuh bukit di tepi Sungai Tiber, di tengah semenanjung Italia. Legenda Romawi mengatakan si kembar Romulus dan Remus mendirikannya pada ${yr(M.FOUNDED)}.</p>
      <p>Letak Italia membantunya tumbuh. Semenanjung itu berada di tengah Laut Tengah, dengan tanah pertanian yang baik, dan Pegunungan Alpen di utara memberi sedikit perlindungan. Roma belajar dari tetangganya: bangsa Etruria di utara, yang pernah memerintahnya, dan koloni-koloni Yunani di selatan.</p>
      <p>Selama berabad-abad berikutnya Roma berubah dari kota yang diperintah raja, menjadi <b>republik</b>, lalu menjadi <b>kekaisaran</b> yang mengelilingi Laut Tengah, yang oleh orang Romawi disebut <i>mare nostrum</i>, “laut kita”. Gambar ini menunjukkan wilayah Romawi, dengan warna <span style="color:var(--red)">merah</span>, yang terus tumbuh hingga mencapai ukuran terluas pada ${yr(M.GROW.to)}.</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "Wilayah Roma bertambah",
  },
  {
    kicker: '8.1', title: "Republik Romawi", sub: "kekuasaan yang dibagi dan diawasi",
    body: `
      <p class="lede">Pada ${yr(M.REPUBLIC)} bangsa Romawi mengusir raja terakhir mereka dan mendirikan <b>republik</b>, yaitu pemerintahan tempat warga memilih para pemimpin untuk memerintah atas nama mereka.</p>
      <ul class="rules">
        <li>Dua <b>konsul</b>, dipilih untuk satu tahun, memimpin pemerintahan dan tentara. Masing-masing dapat menghalangi yang lain dengan <b>veto</b> (bahasa Latin untuk “aku melarang”), sehingga tidak ada yang bisa menjadi raja.</li>
        <li><b>Senat</b>, sekitar ${M.SENATE} anggota yang menjabat seumur hidup, menasihati para konsul dan mengendalikan pengeluaran. Dalam keadaan darurat, seorang <b>diktator</b> dapat diberi kekuasaan penuh hingga enam bulan.</li>
        <li>Warga memberikan suara dalam <b>majelis</b>. Pada awalnya para <b>patrisi</b>, keluarga bangsawan lama, memegang jabatan-jabatan itu. Para <b>plebeian</b>, warga biasa, memperjuangkan suara mereka dan memenangkan pejabat mereka sendiri, yaitu para <b>tribun</b> (sejak ${yr(M.TRIBUNES)}), yang dapat memveto hukum yang merugikan mereka.</li>
        <li>Sekitar ${yr(M.TABLES)}, hukum Roma ditulis pada <b>Dua Belas Meja</b> dan dipasang di Forum, agar semua orang bisa mengetahuinya.</li>
      </ul>
      <p>Saling mengawasi dan menyeimbangkan, sebuah Senat, veto, dan hukum tertulis: para penyusun Konstitusi Amerika Serikat mempelajari Republik Romawi.</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "Konsul, Senat, tribun, dan Dua Belas Meja",
  },
  {
    kicker: '8.2', title: "Roma berekspansi", sub: "Perang Punik",
    body: `
      <p class="lede">Pada ${yr(M.PUNIC[0][0])}, Roma menguasai sebagian besar Italia. Roma menjadikan bangsa yang dikalahkan sebagai sekutu, dan kadang sebagai warga, dan pasukannya yang terdiri dari warga-prajurit terlatih, yaitu <b>legiun</b>, terus menang.</p>
      <p>Saingan besar Roma adalah <b>Kartago</b>, kota dagang di Afrika Utara. Mereka bertempur dalam tiga <b>Perang Punik</b>:</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}: Roma membangun angkatan laut dan memenangkan pulau Sisilia.</li>
        <li>${span(...M.PUNIC[1])}: jenderal Kartago, <b>Hannibal</b>, berbaris dari Spanyol melewati Pegunungan Alpen bersama pasukan dan gajah perangnya, seperti pada gambar, dan menghancurkan pasukan Romawi di Cannae pada ${yr(-216)}. Namun Roma tidak menyerah. Pasukan Romawi menyerang Kartago sendiri, dan Scipio mengalahkan Hannibal di Zama pada ${yr(-202)}.</li>
        <li>${span(...M.PUNIC[2])}: Roma menghancurkan Kartago sepenuhnya.</li>
      </ul>
      <p>Pada tahun-tahun yang sama Roma menaklukkan Yunani dan sebagian besar Spanyol. Kekayaan dan tawanan yang diperbudak mengalir masuk, tetapi petani kecil kehilangan tanah mereka kepada pemilik kaya, dan jurang antara kaya dan miskin melebar.</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "Hannibal melintasi Pegunungan Alpen",
  },
  {
    kicker: '8.3', title: "Dari republik menjadi kekaisaran", sub: "Julius Caesar dan Augustus",
    body: `
      <p class="lede">Pada abad pertama SM, para jenderal Romawi dengan pasukan yang setia kepada mereka berperang saudara untuk merebut kekuasaan.</p>
      <ul class="rules">
        <li><b>Julius Caesar</b> menaklukkan Galia (kini Prancis) dan pada ${yr(M.GOV.rubicon)} memimpin pasukannya menyeberangi Sungai Rubicon masuk ke Italia, memulai perang saudara. Ia menang dan diangkat menjadi diktator seumur hidup.</li>
        <li>Para senator yang takut ia akan menjadikan dirinya raja menikamnya hingga tewas pada 15 Maret ${yr(M.GOV.caesar)}, Ides of March.</li>
        <li>Pewaris angkatnya, Oktavianus, mengalahkan saingannya, Markus Antonius dan Kleopatra, di Aktium pada ${yr(M.GOV.actium)}. Pada ${yr(M.GOV.augustus[0])} Senat memberinya gelar <b>Augustus</b>, “yang dimuliakan”.</li>
      </ul>
      <p>Augustus mempertahankan Senat dan para konsul, tetapi ia mengendalikan tentara dan membuat keputusan: ia adalah <b>kaisar</b> pertama Roma. Ia memerintah hingga ${yr(M.GOV.augustus[1])}. Gambar ini menunjukkan perubahannya: jabatan-jabatan lama tetap ada, tetapi satu orang berdiri di atas semuanya.</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "Satu orang di atas Republik",
  },
  {
    kicker: '8.4', title: "Pax Romana", sub: "jalan, saluran air, dan lengkung",
    body: `
      <p class="lede">Dari Augustus hingga wafatnya kaisar Marcus Aurelius, sekitar ${span(...M.ENG.pax)}, kekaisaran menikmati sekitar 200 tahun damai dan tertib, yaitu <b>Pax Romana</b> (“damai Romawi”). Perdagangan tumbuh, dan satu set hukum serta satu mata uang menyatukan kekaisaran.</p>
      <ul class="rules">
        <li><b>Jalan</b>: sekitar ${k(M.ENG.roads)} km jalan utama, dibangun berlapis-lapis, menghubungkan kekaisaran, membawa tentara, pedagang, dan kabar.</li>
        <li><b>Saluran air</b> (akuaduk): saluran dan jembatan batu mengalirkan air ke bawah, oleh gravitasi, dari mata air dan sungai ke kota-kota. ${M.ENG.aqueducts} melayani kota Roma.</li>
        <li><b>Lengkung</b> menahan beban berat: batu berbentuk baji saling menekan, dikunci oleh <b>batu kunci</b> di puncak, seperti pada gambar. Lengkung, kubah gorong, dan kubah memungkinkan bangsa Romawi membangun gedung-gedung besar, dengan <b>beton</b> Romawi yang kuat.</li>
        <li><b>Colosseum</b>, dibuka pada ${yr(M.ENG.colosseum)}, menampung sekitar ${k(M.ENG.crowd)} orang. Kubah beton <b>Pantheon</b>, selebar sekitar ${M.ENG.pantheon} m, masih berdiri.</li>
      </ul>
      <p>Bahasa Roma, <b>Latin</b>, berkembang menjadi bahasa Italia, Spanyol, Prancis, Portugis, dan Rumania, dan memberi bahasa Inggris ribuan kata.</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "Lengkung, saluran air, dan jalan",
  },
  {
    kicker: '8.5', title: "Bangkitnya agama Kristen", sub: "dari Yudea ke seluruh kekaisaran",
    body: `
      <p class="lede">Agama Kristen bermula dari <b>Yesus</b> dari Nazaret, seorang guru Yahudi di provinsi Romawi Yudea. Ia mengajarkan kasih kepada Tuhan dan sesama, serta pengampunan. Sekitar ${yr(M.FAITH.jesus[1])}, gubernur Romawi menyalibkannya. Para pengikutnya percaya ia bangkit dari kematian dan adalah Mesias, atau Kristus.</p>
      <ul class="rules">
        <li>Rasul <b>Paulus</b> berkelana melintasi kekaisaran timur, sekitar ${span(...M.PAUL.years)}, mendirikan gereja-gereja dan menulis surat kepada mereka, lalu dibawa ke Roma sebagai tahanan. Jalan-jalan Romawi dan keadaan damai memungkinkan perjalanan ini.</li>
        <li>Karena umat Kristen tidak mau menyembah dewa-dewa Romawi atau kaisar, beberapa kaisar menganiaya mereka, dimulai oleh Nero pada ${yr(M.FAITH.nero)}.</li>
        <li>Kaisar <b>Konstantinus</b> menjadi orang Kristen. <b>Edik Milan</b>-nya (${yr(M.FAITH.milan)}) mengizinkan umat Kristen beribadah dengan bebas. Pada ${yr(M.FAITH.official)} agama Kristen menjadi agama resmi kekaisaran.</li>
      </ul>
      <p>Gereja mengorganisasi dirinya seperti kekaisaran, dengan uskup Roma, yang kemudian disebut <b>paus</b>, sebagai pemimpinnya di barat.</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "Perjalanan Paulus",
  },
  {
    kicker: '8.6', title: "Runtuhnya Roma, dan Bizantium", sub: "barat runtuh; timur terus berlanjut",
    body: `
      <p class="lede">Setelah ${M.ENG.pax[1]} M kekaisaran melemah. Dalam satu krisis (${span(...M.FALL.crisis)}) lebih dari 20 kaisar memerintah dalam sekitar 50 tahun, sebagian besar dibunuh.</p>
      <ul class="rules">
        <li><b>Di dalam</b>: harga naik, pajak berat, pejabat korup, dan kekaisaran yang terlalu besar untuk dipertahankan.</li>
        <li><b>Di luar</b>: bangsa-bangsa Germanik seperti bangsa Goth dan Vandal, yang didesak oleh bangsa Hun dari Asia, menyeberangi perbatasan.</li>
      </ul>
      <p>Konstantinus membangun ibu kota baru, <b>Konstantinopel</b>, yang diresmikan pada ${yr(M.FALL.constantinople)}. Pada ${yr(M.FALL.split)} kekaisaran terbagi untuk selamanya menjadi barat dan timur. Bangsa Visigoth menjarah Roma pada ${yr(M.FALL.sacks[0])} dan bangsa Vandal pada ${yr(M.FALL.sacks[1])}. Pada ${yr(M.FALL.end)} seorang jenderal Germanik menggulingkan kaisar barat terakhir: para sejarawan sering menyebutnya <b>runtuhnya Roma</b>.</p>
      <p>Kekaisaran timur, yang kemudian disebut <b>Kekaisaran Bizantium</b>, bertahan hampir 1,000 tahun lagi, hingga ${M.FALL.last} M. Kaisarnya, <b>Justinianus</b> (memerintah ${span(...M.FALL.justinian)}), merebut kembali Italia dan Afrika Utara, membangun gereja besar Hagia Sophia, dan mengumpulkan hukum Roma menjadi <b>Kodifikasi Justinianus</b>, dasar hukum di sebagian besar Eropa saat ini.</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "Barat dan timur",
  },
];

export const PLATES = {
  mapland: { text: "Dunia Laut Tengah, dengan Italia di tengahnya.", facts: () => [] },
  rome: { text: "Wilayah yang dikuasai Roma, bertambah seiring berjalannya tahun.", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["Roma adalah", M.eraOf(y) === 'kings' ? "diperintah oleh raja-raja" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "Pawai Hannibal dari Spanyol, melintasi Pegunungan Alpen, masuk ke Italia.", facts: () => [["berangkat", yr(M.HANNIBAL.from)], ["Cannae", yr(-216)]] },
  paul: { text: "Perjalanan Paulus, dan pelayarannya ke Roma sebagai tahanan.", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "Kota-kota dan medan pertempuran pada halaman ini.", facts: () => [] },
  consuls: { text: "Dua konsul, dipilih setiap tahun untuk memimpin pemerintahan dan tentara. Masing-masing dapat memveto yang lain.", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "Senat: sekitar 300 anggota, menjabat seumur hidup, yang menasihati para konsul dan mengendalikan pengeluaran.", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "Para warga: patrisi dan plebeian, yang memberikan suara dalam majelis.", facts: () => [] },
  tribunes: { text: "Para tribun, dipilih oleh kaum plebeian untuk melindungi mereka, dengan kekuasaan untuk memveto.", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "Dua Belas Meja: hukum tertulis pertama Roma, dipasang di Forum agar semua orang dapat melihat.", facts: s => [['written', `about ${yr(M.TABLES)}`], ["meja yang ditampilkan", `${M.TABLET(s.c) + 1} dari 12`]] },
  emperor: { text: "Kaisar: sejak Augustus, satu orang memegang kekuasaan yang sebenarnya.", facts: () => [["Augustus", span(...M.GOV.augustus)]] },
  arch: { text: "Sebuah lengkung: batu berbentuk baji saling mendorong dan menyalurkan beban ke bawah menuju tiang-tiang.", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "Batu kunci, dipasang paling akhir di puncak, mengunci lengkung sehingga bisa bertahan tanpa rangka.", facts: () => [] },
  frame: { text: "Sebuah rangka kayu menahan batu-batu sampai batu kunci terpasang.", facts: () => [] },
  aqueduct: { text: "Sebuah saluran air: lengkung-lengkung menopang saluran yang menurun landai ke sebuah kota.", facts: () => [["saluran air menuju Roma", `${M.ENG.aqueducts}`]] },
  water: { text: "Air bergerak hanya oleh gravitasi, menurun sepanjang jalan.", facts: () => [] },
  road: { text: "Jalan Romawi berlapis-lapis: tanah padat, batu besar, kerikil dan kapur, dan batu paving di atasnya.", facts: () => [["jalan utama", `sekitar ${k(M.ENG.roads)} km`]] },
  fallland: { text: "Kekaisaran terbagi, sejak 395 M.", facts: () => [] },
  west: { text: "Kekaisaran Romawi Barat, diserbu bangsa-bangsa Germanik pada tahun 400-an M.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "Kekaisaran Romawi Timur, atau Bizantium, diperintah dari Konstantinopel.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["bertahan sampai", `${M.FALL.last} CE`]]; } },
  capitals: { text: "Roma, dan Konstantinopel, ibu kota baru di timur.", facts: () => [["Konstantinopel diresmikan", yr(M.FALL.constantinople)]] },
};
