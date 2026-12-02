// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Rom Purba", sub: "dari sebuah bandar kepada sebuah empayar",
    body: `
      <p class="lede">Rom bermula sebagai sebuah pekan kecil petani di atas tujuh bukit di tepi Sungai Tiber, di tengah semenanjung Itali. Legenda Rom mengatakan si kembar Romulus dan Remus mengasasnya pada ${yr(M.FOUNDED)}.</p>
      <p>Kedudukan Itali membantunya berkembang. Semenanjung itu terletak di tengah Laut Mediterranean, dengan tanah pertanian yang baik, dan Alps di utara memberi sedikit perlindungan. Rom belajar daripada jirannya: orang Etruscan di utara, yang pernah memerintahnya seketika, dan tanah jajahan Yunani di selatan.</p>
      <p>Dalam beberapa abad berikutnya Rom berubah daripada sebuah bandar yang diperintah raja, kepada <b>republik</b>, kepada <b>empayar</b> yang mengelilingi Mediterranean, yang orang Rom panggil <i>mare nostrum</i>, “laut kita.” Rajah menunjukkan tanah Rom, berwarna <span style="color:var(--red)">merah</span>, berkembang sehingga paling luas, pada ${yr(M.GROW.to)}.</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "Tanah Rom berkembang",
  },
  {
    kicker: '8.1', title: "Republik Rom", sub: "kuasa dikongsi dan diimbangi",
    body: `
      <p class="lede">Pada ${yr(M.REPUBLIC)} orang Rom menghalau raja terakhir mereka dan menubuhkan sebuah <b>republik</b>, kerajaan yang rakyatnya memilih pemimpin untuk memerintah bagi pihak mereka.</p>
      <ul class="rules">
        <li>Dua <b>konsul</b>, dipilih untuk satu tahun, mengetuai kerajaan dan tentera. Masing-masing boleh menyekat yang lain dengan <b>veto</b> (bahasa Latin untuk “saya melarang”), supaya tiada seorang pun dapat menjadi raja.</li>
        <li><b>Senat</b>, kira-kira ${M.SENATE} ahli yang berkhidmat seumur hidup, menasihati konsul dan mengawal perbelanjaan. Dalam kecemasan, seorang <b>diktator</b> boleh diberi kuasa penuh sehingga enam bulan.</li>
        <li>Rakyat mengundi dalam <b>dewan</b>. Pada mulanya <b>patrisian</b>, keluarga bangsawan lama, memegang jawatan. <b>Plebeian</b>, rakyat biasa, berjuang untuk mendapat suara dan memenangi pegawai mereka sendiri, iaitu <b>tribun</b> (dari ${yr(M.TRIBUNES)}), yang boleh memveto undang-undang yang merugikan mereka.</li>
        <li>Sekitar ${yr(M.TABLES)}, undang-undang Rom ditulis pada <b>Dua Belas Jadual</b> dan dipasang di Forum, supaya semua orang dapat mengetahuinya.</li>
      </ul>
      <p>Semak dan imbang, Senat, veto dan undang-undang bertulis: penulis Perlembagaan Amerika Syarikat mengkaji Republik Rom.</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "Konsul, Senat, tribun dan Dua Belas Jadual",
  },
  {
    kicker: '8.2', title: "Rom berkembang", sub: "Perang Punic",
    body: `
      <p class="lede">Menjelang ${yr(M.PUNIC[0][0])}, Rom memerintah sebahagian besar Itali. Ia menjadikan bangsa yang dikalahkan sebagai sekutu, dan kadangkala warganegara, dan tenteranya yang terdiri daripada askar-warganegara terlatih, iaitu <b>legion</b>, terus menang.</p>
      <p>Pesaing besar Rom ialah <b>Carthage</b>, bandar perdagangan di Afrika Utara. Mereka berperang dalam tiga <b>Perang Punic</b>:</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}: Rom membina tentera laut dan memenangi pulau Sicily.</li>
        <li>${span(...M.PUNIC[1])}: jeneral Carthage, <b>Hannibal</b>, berarak dari Sepanyol merentasi Alps bersama tentera dan gajah perangnya, seperti dalam rajah, dan menghancurkan tentera Rom di Cannae pada ${yr(-216)}. Tetapi Rom tidak mengalah. Sebuah tentera Rom menyerang Carthage sendiri, dan Scipio mengalahkan Hannibal di Zama pada ${yr(-202)}.</li>
        <li>${span(...M.PUNIC[2])}: Rom memusnahkan Carthage sepenuhnya.</li>
      </ul>
      <p>Pada tahun-tahun yang sama Rom menakluki Yunani dan sebahagian besar Sepanyol. Kekayaan dan tawanan yang diperhambakan mencurah masuk, tetapi petani kecil kehilangan tanah mereka kepada pemilik kaya, dan jurang antara kaya dengan miskin bertambah besar.</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "Hannibal merentasi Alps",
  },
  {
    kicker: '8.3', title: "Dari republik kepada empayar", sub: "Julius Caesar dan Augustus",
    body: `
      <p class="lede">Pada abad pertama BCE, jeneral Rom yang tenteranya setia kepada mereka berperang saudara untuk merebut kuasa.</p>
      <ul class="rules">
        <li><b>Julius Caesar</b> menakluki Gaul (Perancis hari ini) dan pada ${yr(M.GOV.rubicon)} memimpin tenteranya merentasi Sungai Rubicon ke Itali, memulakan perang saudara. Dia menang dan dilantik sebagai diktator seumur hidup.</li>
        <li>Senator yang takut dia akan menjadikan dirinya raja menikamnya hingga mati pada 15 Mac, ${yr(M.GOV.caesar)}, iaitu Ides of March.</li>
        <li>Pewaris angkatnya, Octavian, mengalahkan saingannya Mark Antony dan Cleopatra di Actium pada ${yr(M.GOV.actium)}. Pada ${yr(M.GOV.augustus[0])} Senat memberinya gelaran <b>Augustus</b>, “yang dihormati.”</li>
      </ul>
      <p>Augustus mengekalkan Senat dan konsul, tetapi dia menguasai tentera dan membuat keputusan: dia ialah <b>maharaja</b> pertama Rom. Dia memerintah sehingga ${yr(M.GOV.augustus[1])}. Rajah menunjukkan perubahan itu: jawatan lama masih ada, tetapi seorang lelaki berdiri di atas semuanya.</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "Seorang lelaki di atas Republik",
  },
  {
    kicker: '8.4', title: "Pax Romana", sub: "jalan, saluran air dan gerbang",
    body: `
      <p class="lede">Dari Augustus hingga kematian maharaja Marcus Aurelius, kira-kira ${span(...M.ENG.pax)}, empayar mengalami kira-kira 200 tahun keamanan dan ketenteraman, iaitu <b>Pax Romana</b> (“keamanan Rom”). Perdagangan berkembang, dan satu set undang-undang serta satu mata wang mengikat empayar bersama.</p>
      <ul class="rules">
        <li><b>Jalan</b>: kira-kira ${k(M.ENG.roads)} km jalan utama, dibina berlapis-lapis, menghubungkan empayar, membawa tentera, pedagang dan berita.</li>
        <li><b>Saluran air</b>: terusan dan jambatan batu membawa air ke bawah, oleh graviti, dari mata air dan sungai ke bandar. ${M.ENG.aqueducts} menyalurkan air ke bandar Rom.</li>
        <li><b>Gerbang</b> menanggung beban berat: batu berbentuk baji menekan satu sama lain, dikunci oleh <b>batu kunci</b> di puncak, seperti dalam rajah. Gerbang, bumbung lengkung dan kubah membolehkan orang Rom membina bangunan besar, dengan <b>konkrit</b> Rom yang kukuh.</li>
        <li><b>Colosseum</b>, dibuka pada ${yr(M.ENG.colosseum)}, memuatkan kira-kira ${k(M.ENG.crowd)} orang. Kubah konkrit <b>Pantheon</b>, selebar kira-kira ${M.ENG.pantheon} m, masih berdiri.</li>
      </ul>
      <p>Bahasa Rom, <b>Latin</b>, berkembang menjadi bahasa Itali, Sepanyol, Perancis, Portugis dan Romania, dan memberi bahasa Inggeris beribu-ribu perkataan.</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "Gerbang, saluran air dan jalan",
  },
  {
    kicker: '8.5', title: "Kebangkitan agama Kristian", sub: "dari Judea ke seluruh empayar",
    body: `
      <p class="lede">Agama Kristian bermula dengan <b>Jesus</b> dari Nazareth, seorang guru Yahudi di wilayah Rom, Judea. Dia mengajar kasih kepada Tuhan dan kepada jiran, serta keampunan. Kira-kira ${yr(M.FAITH.jesus[1])}, gabenor Rom menyalibkannya. Pengikutnya percaya dia bangkit daripada kematian dan ialah Mesias, atau Kristus.</p>
      <ul class="rules">
        <li>Rasul <b>Paul</b> mengembara di seluruh empayar timur, kira-kira ${span(...M.PAUL.years)}, menubuhkan gereja dan menulis surat kepada mereka, dan dibawa ke Rom sebagai tahanan. Jalan Rom dan keamanan memungkinkan perjalanan ini.</li>
        <li>Oleh kerana orang Kristian tidak mahu menyembah tuhan Rom atau maharaja, sesetengah maharaja menganiaya mereka, bermula dengan Nero pada ${yr(M.FAITH.nero)}.</li>
        <li>Maharaja <b>Constantine</b> menjadi seorang Kristian. <b>Edict of Milan</b>nya (${yr(M.FAITH.milan)}) membenarkan orang Kristian beribadat dengan bebas. Pada ${yr(M.FAITH.official)} agama Kristian menjadi agama rasmi empayar.</li>
      </ul>
      <p>Gereja menyusun dirinya seperti empayar, dengan uskup Rom, yang kemudian dipanggil <b>pope</b>, sebagai ketuanya di barat.</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "Pengembaraan Paul",
  },
  {
    kicker: '8.6', title: "Kejatuhan Rom, dan Byzantium", sub: "barat jatuh; timur terus bertahan",
    body: `
      <p class="lede">Selepas ${M.ENG.pax[1]} CE empayar melemah. Dalam satu krisis (${span(...M.FALL.crisis)}) lebih daripada 20 maharaja memerintah dalam kira-kira 50 tahun, kebanyakannya dibunuh.</p>
      <ul class="rules">
        <li><b>Di dalam</b>: harga yang meningkat, cukai yang berat, pegawai yang rasuah, dan empayar yang terlalu besar untuk dipertahankan.</li>
        <li><b>Di luar</b>: bangsa Jermanik seperti orang Goth dan Vandal, yang ditolak oleh orang Hun dari Asia, merentasi sempadan.</li>
      </ul>
      <p>Constantine membina ibu negara baharu, <b>Constantinople</b>, yang ditasbihkan pada ${yr(M.FALL.constantinople)}. Pada ${yr(M.FALL.split)} empayar berpecah untuk selama-lamanya kepada barat dan timur. Orang Visigoth merampas Rom pada ${yr(M.FALL.sacks[0])} dan orang Vandal pada ${yr(M.FALL.sacks[1])}. Pada ${yr(M.FALL.end)} seorang jeneral Jermanik menggulingkan maharaja barat yang terakhir: ahli sejarah sering memanggil ini sebagai <b>kejatuhan Rom</b>.</p>
      <p>Empayar timur, yang kemudian dipanggil <b>Empayar Byzantium</b>, bertahan hampir 1,000 tahun lagi, sehingga ${M.FALL.last} CE. Maharajanya, <b>Justinian</b> (memerintah ${span(...M.FALL.justinian)}), memenangi semula Itali dan Afrika Utara, membina gereja besar Hagia Sophia, dan menghimpunkan undang-undang Rom ke dalam <b>Kod Justinian</b>, asas undang-undang di sebahagian besar Eropah hari ini.</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "Barat dan timur",
  },
];

export const PLATES = {
  mapland: { text: "Dunia Mediterranean, dengan Itali di tengahnya.", facts: () => [] },
  rome: { text: "Tanah yang diperintah oleh Rom, berkembang seiring dengan peredaran tahun.", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["Rom ialah", M.eraOf(y) === 'kings' ? "diperintah oleh raja" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "Perarakan Hannibal dari Sepanyol, merentasi Alps, ke Itali.", facts: () => [["berangkat", yr(M.HANNIBAL.from)], ["Cannae", yr(-216)]] },
  paul: { text: "Pengembaraan Paul, dan pelayarannya ke Rom sebagai tahanan.", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "Bandar dan medan perang dalam halaman ini.", facts: () => [] },
  consuls: { text: "Dua konsul, dipilih setiap tahun untuk mengetuai kerajaan dan tentera. Masing-masing boleh memveto yang lain.", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "Senat: kira-kira 300 ahli, berkhidmat seumur hidup, yang menasihati konsul dan mengawal perbelanjaan.", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "Rakyat: patrisian dan plebeian, yang mengundi dalam dewan.", facts: () => [] },
  tribunes: { text: "Tribun, dipilih oleh plebeian untuk melindungi mereka, dengan kuasa veto.", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "Dua Belas Jadual: undang-undang bertulis pertama Rom, dipasang di Forum untuk dilihat semua orang.", facts: s => [['written', `about ${yr(M.TABLES)}`], ["jadual yang dipaparkan", `${M.TABLET(s.c) + 1} daripada 12`]] },
  emperor: { text: "Maharaja: dari Augustus seterusnya, seorang lelaki memegang kuasa sebenar.", facts: () => [["Augustus", span(...M.GOV.augustus)]] },
  arch: { text: "Gerbang: batu berbentuk baji menolak satu sama lain dan menyalurkan berat ke bawah ke tiang.", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "Batu kunci, diletakkan terakhir di puncak, mengunci gerbang supaya ia kekal tanpa rangka.", facts: () => [] },
  frame: { text: "Rangka kayu menahan batu sehingga batu kunci dipasang.", facts: () => [] },
  aqueduct: { text: "Saluran air: gerbang menanggung terusan yang condong perlahan ke bawah ke sebuah bandar.", facts: () => [["saluran air ke Rom", `${M.ENG.aqueducts}`]] },
  water: { text: "Air bergerak oleh graviti sahaja, menurun sepanjang jalan.", facts: () => [] },
  road: { text: "Jalan Rom berlapis-lapis: tanah yang dipadatkan, batu besar, kerikil dan kapur, dan batu turap di atasnya.", facts: () => [["jalan utama", `kira-kira ${k(M.ENG.roads)} km`]] },
  fallland: { text: "Empayar terbahagi, dari 395 CE.", facts: () => [] },
  west: { text: "Empayar Rom Barat, diserbu oleh bangsa Jermanik pada tahun 400-an CE.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "Empayar Rom Timur, atau Byzantium, diperintah dari Constantinople.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["bertahan sehingga", `${M.FALL.last} CE`]]; } },
  capitals: { text: "Rom, dan Constantinople, ibu negara baharu di timur.", facts: () => [["Constantinople ditasbihkan", yr(M.FALL.constantinople)]] },
};
