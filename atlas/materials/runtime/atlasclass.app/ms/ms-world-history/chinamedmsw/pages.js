// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "Bab 10", title: "China zaman pertengahan dan Mongol", sub: "dari Sui hingga Ming",
    body: `
      <p class="lede">Selepas empayar Han jatuh pada 220 CE, China berpecah selama lebih 350 tahun. Kemudian, pada ${M.REUNIFY}, China disatukan semula, dan selama kebanyakan seribu tahun berikutnya, China ialah negeri yang paling kaya dan paling kreatif di Bumi.</p>
      <p>Bab ini mengikuti dinasti pada zaman itu: <b>Sui</b>, <b>Tang</b>, <b>Song</b>, <b>Yuan</b> Mongol dan <b>Ming</b>. Rajah menunjukkan tanah yang diperintah oleh setiap satu, dalam ${red('red')}, apabila tahun berlalu dari ${D.sui.a} hingga ${D.ming.b} CE.</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "Dinasti China zaman pertengahan",
  },
  {
    kicker: '10.1', title: "China bersatu semula", sub: "Sui dan Terusan Besar",
    body: `
      <p class="lede">Dinasti <b>Sui</b> bertahan kurang daripada 40 tahun (${D.sui.a}–${D.sui.b}), tetapi ia menyatukan China semula. Tenteranya menyatukan utara dan selatan pada ${M.REUNIFY}.</p>
      <ul class="rules">
        <li>Hasil kerja Sui yang terbesar ialah ${blue("Terusan Besar")}. Berjuta-juta buruh paksa menggali terusan yang menghubungkan Sungai Kuning di utara dengan Sungai Yangtze di selatan. Terusan itu siap menjelang ${M.CANAL.done}.</li>
        <li>Beras dan bijirin lain dari selatan yang subur dan basah kini boleh diapungkan ke utara dengan bot untuk memberi makan kepada ibu negara dan tentera. Terusan itu mengikat dua bahagian China menjadi satu.</li>
        <li>Kerja itu amat kejam, dan Sui juga berperang dalam perang yang mahal di Korea. Cukai yang berat dan kerja paksa membawa kepada pemberontakan, dan dinasti itu jatuh pada ${D.sui.b}.</li>
      </ul>
      <p>Dinasti kemudian membaiki dan memanjangkan terusan itu. Sebahagiannya masih digunakan hari ini, dan ia salah satu terusan terpanjang yang pernah dibina.</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "Terusan Besar",
  },
  {
    kicker: '10.2', title: "Tang dan Song", sub: "dua zaman keemasan",
    body: `
      <p class="lede">${blue("Tang")} (${D.tang.a}–${D.tang.b}) membina empayar yang besar yang sampai jauh ke Asia Tengah melalui Jalan Sutera. Ibu negaranya, Chang’an, mungkin mempunyai sejuta penduduk, barangkali bandar terbesar di dunia.</p>
      <ul class="rules">
        <li><b>Wu Zetian</b> memerintah dari ${M.WU[0]} hingga ${M.WU[1]}, satu-satunya wanita yang pernah memerintah China sebagai maharaja atas namanya sendiri.</li>
        <li><b>Agama Buddha</b>, yang datang dari India, tersebar luas. Penyair seperti Li Bai dan Du Fu menulis puisi yang masih dihafal hingga kini.</li>
      </ul>
      <p>Selepas Tang jatuh, China berpecah semula sehingga ${red("Song")} (${D.song.a}–${D.song.b}). Song memerintah tanah yang lebih kecil, dan pada ${M.SONG_SOUTH} kehilangan utara kepada penyerang lalu memindahkan ibu negara ke selatan, ke Hangzhou. Tetapi ia menjadi lebih kaya daripada mana-mana negeri sebelum ini.</p>
      <ul class="rules">
        <li>Beras yang cepat masak dari Champa (di Vietnam), dibawa masuk pada kira-kira ${M.CHAMPA}, membolehkan petani menanam dua tanaman setahun. Penduduk China meningkat kepada mungkin ${M.SONG_PEOPLE} juta.</li>
        <li>Perdagangan berkembang pesat di bandar yang sesak, di sepanjang terusan dan melalui laut, dan ciptaan baharu tersebar.</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "Tang kira-kira 750, Song kira-kira 1100",
  },
  {
    kicker: '10.3', title: "Peperiksaan dan Neo-Konfusianisme", sub: "pemerintahan oleh golongan berpelajaran",
    body: `
      <p class="lede">Untuk mentadbir empayar mereka yang besar, maharaja China memerlukan beribu-ribu pegawai yang mahir. Mereka memilih ramai daripadanya melalui <b>peperiksaan perkhidmatan awam</b>, ujian bertulis yang sukar tentang kitab klasik Konfusius.</p>
      <ul class="rules">
        <li>Peperiksaan itu bermula pada zaman Sui, berkembang pada zaman Tang dan menjadi jalan utama ke dalam kerajaan pada zaman Song. Ia berlangsung sehingga ${M.EXAM.end}.</li>
        <li>Terdapat tiga peringkat, ditunjukkan dalam rajah. Hanya sebahagian kecil calon lulus setiap peringkat.</li>
        <li>Pada prinsipnya, mana-mana lelaki boleh naik pangkat kerana bakat, bukan kerana keturunan. Pada hakikatnya, bertahun-tahun belajar memerlukan belanja yang besar, jadi kebanyakan yang lulus datang daripada keluarga kaya. Wanita tidak boleh menduduki peperiksaan itu.</li>
      </ul>
      <p>Pemikir Song menggabungkan ajaran Konfusius dengan idea daripada agama Buddha dan Dao: <b>Neo-Konfusianisme</b>. Gurunya yang terulung, <b>Zhu Xi</b> (${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}), mengajar tentang belajar, memperbaik diri dan tanggungjawab kepada keluarga dan pemerintah. Dari ${M.EXAM.texts}, tulisannya menjadi teks rasmi peperiksaan.</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "Tiga peringkat peperiksaan",
  },
  {
    kicker: '10.4', title: "Ciptaan yang mengubah dunia", sub: "percetakan, kompas, serbuk bedil dan wang kertas",
    body: `
      <p class="lede">China zaman pertengahan memberi dunia beberapa ciptaan yang paling penting, beratus-ratus tahun sebelum Eropah memilikinya.</p>
      <ul class="rules">
        <li><b>Percetakan</b>: pencetak mengukir satu halaman penuh pada blok kayu, mendakwatnya dan menekan kertas padanya. Buku bercetak bertarikh tertua, teks Buddha bernama Diamond Sutra, dibuat pada ${M.DIAMOND}. Pada ${M.BISHENG}-an, seorang pencetak bernama Bi Sheng membuat aksara boleh alih daripada tanah liat.</li>
        <li><b>Kompas</b>, jarum bermagnet yang menunjuk utara dan selatan, membolehkan kelasi mencari arah apabila awan menutup matahari dan bintang. Kapal China menggunakannya menjelang kira-kira ${M.COMPASS}.</li>
        <li><b>Serbuk bedil</b> mungkin ditemui oleh orang yang mencari ubat. Formula bertulis pertamanya bertarikh ${M.POWDER}; tidak lama kemudian ia digunakan dalam bunga api, anak panah api, bom dan roket.</li>
        <li><b>Wang kertas</b>, dicetak oleh kerajaan sejak kira-kira ${M.MONEY}, jauh lebih ringan dibawa berbanding untaian syiling gangsa yang berat.</li>
      </ul>
      <p>Banyak idea ini kemudian sampai ke Eropah melalui laluan perdagangan, dan membantu mengubahnya.</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "Empat ciptaan",
  },
  {
    kicker: '10.5', title: "Empayar Mongol", sub: "Genghis Khan dan Kublai Khan",
    body: `
      <p class="lede">Di utara China, di padang rumput stepa, tinggal <b>orang Mongol</b>, penternak nomad dan penunggang kuda yang hebat. Pada ${M.MONGOL.genghis[0]}, seorang pemimpin bernama Temüjin menyatukan mereka dan mengambil gelaran <b>Genghis Khan</b>, “pemerintah sejagat.”</p>
      <ul class="rules">
        <li>Tenteranya yang pantas dan berdisiplin, iaitu pemanah berkuda, menakluki utara China, Asia Tengah dan Parsi, sering memusnahkan bandar yang menentang. Selepas kematiannya pada ${M.MONGOL.genghis[1]}, anak dan cucunya terus mara ke Rusia dan menawan Baghdad pada ${M.MONGOL.baghdad}.</li>
        <li>${red("Empayar Mongol")} menjadi empayar darat terbesar yang pernah dilihat dunia. Orang Mongol menjaga jalan perdagangannya selamat, jadi barangan dan idea bergerak antara China dan Eropah.</li>
        <li>Cucu Genghis Khan, <b>Kublai Khan</b>, menamakan dinastinya <b>Yuan</b> pada ${M.MONGOL.yuan} dan selesai menakluki Song pada ${M.MONGOL.songEnd}. Buat pertama kali, orang asing memerintah seluruh China, dari ibu negara baharu, Dadu (Beijing hari ini).</li>
        <li><b>Marco Polo</b> dari Venice berkata beliau berkhidmat kepada Kublai Khan selama bertahun-tahun. Bukunya mengagumkan orang Eropah.</li>
      </ul>
      <p>Yuan bertahan kurang daripada seabad. Pemberontak menghalau orang Mongol keluar pada ${M.MONGOL.yuanEnd}.</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "Empayar Mongol merebak",
  },
  {
    kicker: '10.6', title: "Ming dan Zheng He", sub: "pelayaran besar, kemudian berpaling ke dalam",
    body: `
      <p class="lede">Pemimpin pemberontak yang menghalau orang Mongol menubuhkan dinasti <b>Ming</b> (${D.ming.a}–${D.ming.b}). Ming membina semula Tembok Besar daripada batu dan bata, dan membina <b>Kota Larangan</b>, istana maharaja di Beijing (${M.ZHENG.city[0]}–${M.ZHENG.city[1]}).</p>
      <ul class="rules">
        <li>Dari ${M.ZHENG.from} hingga ${M.ZHENG.to}, laksamana <b>Zheng He</b> memimpin ${M.ZHENG.voyages} pelayaran besar merentasi Lautan Hindi, ke Asia Tenggara, India, Arab dan Afrika Timur.</li>
        <li>Armada pertamanya mempunyai ${M.ZHENG.ships} “kapal harta” yang amat besar, lebih ${M.ZHENG.small} kapal yang lebih kecil dan kira-kira ${k(M.ZHENG.men)} orang. Ahli sejarah masih berbahas tentang betapa besarnya kapal yang terbesar, tetapi kapal itu jauh lebih besar daripada kapal Columbus beberapa dekad kemudian.</li>
        <li>Armada itu membawa sutera dan porselin, dan pulang dengan hadiah, utusan dan malah seekor zirafah dari Afrika, untuk menunjukkan kuasa maharaja Ming.</li>
      </ul>
      <p>Kemudian pelayaran itu berhenti. Para pegawai berkata kosnya terlalu tinggi, dan empayar perlu mempertahankan sempadan utaranya. Ming menghadkan perdagangan dengan orang asing dan berpaling ke dalam, tepat pada masa kelasi Eropah mula menjelajah dunia.</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "pelayaran Zheng He",
  },
];

export const PLATES = {
  land: { text: "Asia Timur: China di antara stepa di utara, pergunungan di barat dan laut di timur.", facts: () => [] },
  dyn: { text: "Tanah yang dikuasai dinasti pemerintah. Garis sempadan dipermudah.", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "Tang pada kemuncaknya, kira-kira 750, sampai ke Asia Tengah.", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "Song kira-kira 1100: empayar yang lebih kecil, tetapi kaya, sesak dan kreatif.", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `Kaifeng; Hangzhou dari ${M.SONG_SOUTH}`]] },
  rivers: { text: "Huang He (Sungai Kuning) dan Sungai Yangtze (Chang Jiang).", facts: () => [] },
  canal: { text: "Terusan Besar, yang menghubungkan Sungai Kuning dan Sungai Yangtze, supaya bijirin dari selatan sampai ke utara.", facts: () => [['finished', `by ${M.CANAL.done}`], ["dibina oleh", "Sui, dengan buruh paksa"]] },
  cities: { text: "Ibu negara dinasti, dan bandar di sepanjang terusan.", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "Peperiksaan itu mempunyai tiga peringkat, setiap satu lebih sukar daripada yang sebelumnya.", facts: () => M.LEVELS },
  candidates: { text: "Calon mempelajari kitab klasik Konfusius selama bertahun-tahun. Nombor dalam rajah ialah model, bukan bilangan sebenar.", facts: () => [["dalam rajah", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "Segelintir yang lulus memperoleh jawatan dalam kerajaan, dan kehormatan besar untuk keluarga mereka.", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "pada peperiksaan istana" : M.onLevel(1, s.c) > 0.5 ? "pada peperiksaan ibu negara" : "pada peperiksaan tempatan"]] },
  cells: { text: "Di dewan peperiksaan, calon duduk berhari-hari dalam barisan bilik kecil, menulis esei mereka.", facts: () => [] },
  print: { text: "Percetakan blok kayu: satu halaman penuh diukir pada satu blok, didakwat dan ditekan pada kertas.", facts: () => [["Diamond Sutra", `${M.DIAMOND}`], ["aksara boleh alih", `${M.BISHENG}-an, Bi Sheng`]] },
  compass: { text: "Jarum bermagnet berputar menunjuk utara dan selatan.", facts: () => [["digunakan di laut", `menjelang kira-kira ${M.COMPASS}`]] },
  powder: { text: "Serbuk bedil: campuran sendawa, sulfur dan arang yang terbakar dengan sangat pantas.", facts: () => [["formula pertama ditulis", `${M.POWDER}`]] },
  money: { text: "Wang kertas: wang bercetak yang dijanjikan kerajaan akan ditebus, menggantikan untaian syiling yang berat.", facts: s => [["wang kertas kerajaan", `dari kira-kira ${M.MONEY}`], ['shown', M.notes(s.c) > 0.5 ? "sehelai wang kertas" : "seutas syiling"]] },
  steppe: { text: "Stepa: padang rumput yang terbentang merentasi Asia, tanah air orang Mongol yang nomad.", facts: () => [] },
  empire: { text: "Empayar Mongol. Penyebarannya dipermudah: sebenarnya ia berkembang melalui banyak kempen.", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "Karakorum, ibu negara Mongol, dan bandar yang ditawan orang Mongol.", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "Lautan Hindi, dilalui laluan perdagangan lama sebelum Zheng He.", facts: () => [] },
  voyage: { text: "Pelayaran sedang berlangsung.", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["berangkat", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "Laluan yang dicapai pada pelayaran terdahulu.", facts: () => [] },
  fleet: { text: "Armada harta.", facts: () => [["kapal harta (pelayaran pertama)", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "Sebahagian pelabuhan yang dikunjungi armada itu.", facts: () => [] },
};
