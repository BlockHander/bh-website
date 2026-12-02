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
    kicker: "Bab 10", title: "Tiongkok abad pertengahan dan bangsa Mongol", sub: "dari Dinasti Sui sampai Dinasti Ming",
    body: `
      <p class="lede">Setelah Kekaisaran Han runtuh pada 220 M, Tiongkok terpecah selama lebih dari 350 tahun. Lalu, pada ${M.REUNIFY}, Tiongkok bersatu kembali, dan selama sebagian besar seribu tahun berikutnya Tiongkok adalah negeri terkaya dan paling kreatif di Bumi.</p>
      <p>Bab ini mengikuti dinasti-dinasti pada masa itu: <b>Sui</b>, <b>Tang</b>, <b>Song</b>, <b>Yuan</b> dari Mongol, dan <b>Ming</b>. Gambar menunjukkan wilayah yang dikuasai masing-masing, dalam ${red('red')}, seiring berjalannya tahun dari ${D.sui.a} sampai ${D.ming.b} M.</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "Dinasti-dinasti Tiongkok abad pertengahan",
  },
  {
    kicker: '10.1', title: "Tiongkok bersatu lagi", sub: "Dinasti Sui dan Terusan Besar",
    body: `
      <p class="lede">Dinasti <b>Sui</b> berkuasa kurang dari 40 tahun (${D.sui.a}–${D.sui.b}), tetapi berhasil menyatukan kembali Tiongkok. Pasukannya menyatukan utara dan selatan pada ${M.REUNIFY}.</p>
      <ul class="rules">
        <li>Karya terbesar Dinasti Sui adalah ${blue("Kanal Besar")}. Jutaan pekerja paksa menggali terusan yang menghubungkan Sungai Kuning di utara dengan Sungai Yangtze di selatan. Terusan itu selesai pada ${M.CANAL.done}.</li>
        <li>Beras dan gandum lain dari selatan yang subur dan basah kini bisa mengapung ke utara dengan perahu untuk memberi makan ibu kota dan pasukan. Terusan itu mengikat dua bagian Tiongkok menjadi satu.</li>
        <li>Pekerjaan itu sangat kejam, dan Dinasti Sui juga berperang mahal di Korea. Pajak berat dan kerja paksa memicu pemberontakan, dan dinasti itu runtuh pada ${D.sui.b}.</li>
      </ul>
      <p>Dinasti-dinasti berikutnya memperbaiki dan memperpanjang terusan itu. Sebagian masih dipakai sampai sekarang, dan terusan itu salah satu yang terpanjang yang pernah dibangun.</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "Terusan Besar",
  },
  {
    kicker: '10.2', title: "Dinasti Tang dan Song", sub: "dua zaman keemasan",
    body: `
      <p class="lede">${blue("Tang")} (${D.tang.a}–${D.tang.b}) membangun kekaisaran besar yang menjangkau jauh ke Asia Tengah lewat Jalur Sutra. Ibu kotanya, Chang’an, mungkin berpenduduk satu juta jiwa, barangkali kota terbesar di dunia.</p>
      <ul class="rules">
        <li><b>Wu Zetian</b> memerintah dari ${M.WU[0]} sampai ${M.WU[1]}, satu-satunya perempuan yang pernah memerintah Tiongkok sebagai kaisar atas namanya sendiri.</li>
        <li><b>Agama Buddha</b>, yang datang dari India, menyebar luas. Penyair seperti Li Bai dan Du Fu menulis puisi yang sampai kini dihafalkan.</li>
      </ul>
      <p>Setelah Dinasti Tang runtuh, Tiongkok terpecah lagi sampai ${red("Song")} (${D.song.a}–${D.song.b}). Dinasti Song menguasai wilayah lebih kecil, dan pada ${M.SONG_SOUTH} kehilangan wilayah utara kepada penyerbu dan memindahkan ibu kota ke selatan, ke Hangzhou. Namun Song menjadi lebih kaya daripada negeri mana pun sebelumnya.</p>
      <ul class="rules">
        <li>Padi cepat panen dari Champa (di Vietnam), yang dibawa sekitar ${M.CHAMPA}, memungkinkan petani menanam dua kali setahun. Penduduk Tiongkok naik menjadi mungkin ${M.SONG_PEOPLE} juta jiwa.</li>
        <li>Perdagangan berkembang pesat di kota-kota yang padat, di sepanjang terusan dan lewat laut, dan penemuan-penemuan baru menyebar.</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "Dinasti Tang sekitar 750, Dinasti Song sekitar 1100",
  },
  {
    kicker: '10.3', title: "Ujian negara dan Neo-Konfusianisme", sub: "pemerintahan oleh orang-orang terpelajar",
    body: `
      <p class="lede">Untuk menjalankan kekaisaran yang sangat besar, kaisar Tiongkok membutuhkan ribuan pejabat yang cakap. Mereka memilih banyak di antaranya lewat <b>ujian pegawai negeri</b>, tes tertulis yang sulit tentang kitab-kitab klasik Konfusianisme.</p>
      <ul class="rules">
        <li>Ujian itu dimulai pada masa Dinasti Sui, berkembang pada masa Tang, dan menjadi jalan utama masuk ke pemerintahan pada masa Song. Ujian itu berlangsung sampai ${M.EXAM.end}.</li>
        <li>Ada tiga tingkat, seperti terlihat pada gambar. Hanya sebagian kecil peserta yang lulus di tiap tingkat.</li>
        <li>Pada prinsipnya setiap laki-laki bisa naik karena bakat, bukan keturunan. Pada kenyataannya, bertahun-tahun belajar butuh biaya besar, sehingga kebanyakan yang lulus berasal dari keluarga kaya. Perempuan tidak boleh mengikuti ujian itu.</li>
      </ul>
      <p>Para pemikir Song memadukan ajaran Konfusius dengan gagasan dari agama Buddha dan Daoisme: <b>Neo-Konfusianisme</b>. Gurunya yang besar, <b>Zhu Xi</b> (${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}), mengajarkan belajar, memperbaiki diri, dan kewajiban kepada keluarga dan penguasa. Mulai ${M.EXAM.texts}, tulisan-tulisannya menjadi bahan ujian resmi.</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "Tiga tingkat ujian",
  },
  {
    kicker: '10.4', title: "Penemuan yang mengubah dunia", sub: "percetakan, kompas, mesiu, dan uang kertas",
    body: `
      <p class="lede">Tiongkok abad pertengahan memberi dunia beberapa penemuan terpentingnya, berabad-abad sebelum Eropa memilikinya.</p>
      <ul class="rules">
        <li><b>Percetakan</b>: para pencetak mengukir satu halaman penuh pada balok kayu, memberinya tinta, lalu menekankan kertas padanya. Buku cetak bertanggal tertua, sebuah teks Buddha bernama Sutra Intan, dibuat pada ${M.DIAMOND}. Pada ${M.BISHENG}-an, seorang pencetak bernama Bi Sheng membuat huruf lepas dari tanah liat.</li>
        <li><b>Kompas</b>, jarum bermagnet yang menunjuk utara dan selatan, membantu para pelaut menemukan arah saat awan menutupi matahari dan bintang. Kapal-kapal Tiongkok memakainya sekitar ${M.COMPASS}.</li>
        <li><b>Mesiu</b> mungkin ditemukan oleh orang yang mencari obat. Rumus tertulis pertamanya berasal dari ${M.POWDER}; tak lama kemudian dipakai untuk kembang api, panah api, bom, dan roket.</li>
        <li><b>Uang kertas</b>, yang dicetak pemerintah sejak sekitar ${M.MONEY}, jauh lebih ringan dibawa daripada untaian koin perunggu yang berat.</li>
      </ul>
      <p>Banyak gagasan ini kemudian sampai ke Eropa lewat jalur perdagangan, dan ikut mengubahnya.</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "Empat penemuan",
  },
  {
    kicker: '10.5', title: "Kekaisaran Mongol", sub: "Jenghis Khan dan Kubilai Khan",
    body: `
      <p class="lede">Di sebelah utara Tiongkok, di padang rumput stepa, hidup bangsa <b>Mongol</b>, penggembala nomaden dan penunggang kuda ulung. Pada ${M.MONGOL.genghis[0]} seorang pemimpin bernama Temüjin menyatukan mereka dan mengambil gelar <b>Jenghis Khan</b>, “penguasa semesta.”</p>
      <ul class="rules">
        <li>Pasukan berkudanya yang cepat dan disiplin, terdiri dari pemanah berkuda, menaklukkan Tiongkok utara, Asia Tengah, dan Persia, sering menghancurkan kota yang melawan. Setelah ia wafat pada ${M.MONGOL.genghis[1]}, putra dan cucunya terus maju ke Rusia dan merebut Baghdad pada ${M.MONGOL.baghdad}.</li>
        <li>${red("Kekaisaran Mongol")} menjadi kekaisaran darat terbesar yang pernah dilihat dunia. Bangsa Mongol menjaga jalur dagangnya tetap aman, sehingga barang dan gagasan berpindah antara Tiongkok dan Eropa.</li>
        <li>Cucu Jenghis Khan, <b>Kubilai Khan</b>, menamai dinastinya <b>Yuan</b> pada ${M.MONGOL.yuan} dan menyelesaikan penaklukan Dinasti Song pada ${M.MONGOL.songEnd}. Untuk pertama kalinya, orang asing memerintah seluruh Tiongkok, dari ibu kota baru, Dadu (Beijing masa kini).</li>
        <li><b>Marco Polo</b> dari Venesia mengaku mengabdi kepada Kubilai Khan selama bertahun-tahun. Bukunya membuat orang Eropa kagum.</li>
      </ul>
      <p>Dinasti Yuan berkuasa kurang dari satu abad. Para pemberontak mengusir bangsa Mongol pada ${M.MONGOL.yuanEnd}.</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "Kekaisaran Mongol menyebar",
  },
  {
    kicker: '10.6', title: "Dinasti Ming dan Zheng He", sub: "pelayaran besar, lalu berbalik ke dalam",
    body: `
      <p class="lede">Pemimpin pemberontak yang mengusir bangsa Mongol mendirikan Dinasti <b>Ming</b> (${D.ming.a}–${D.ming.b}). Dinasti Ming membangun kembali Tembok Besar dengan batu dan bata, dan membangun <b>Kota Terlarang</b>, istana kaisar di Beijing (${M.ZHENG.city[0]}–${M.ZHENG.city[1]}).</p>
      <ul class="rules">
        <li>Dari ${M.ZHENG.from} sampai ${M.ZHENG.to}, laksamana <b>Zheng He</b> memimpin ${M.ZHENG.voyages} pelayaran besar melintasi Samudra Hindia, ke Asia Tenggara, India, Arab, dan Afrika Timur.</li>
        <li>Armada pertamanya terdiri dari ${M.ZHENG.ships} “kapal pusaka” raksasa, lebih dari ${M.ZHENG.small} kapal yang lebih kecil, dan sekitar ${k(M.ZHENG.men)} orang. Para sejarawan masih memperdebatkan seberapa besar kapal terbesarnya, tetapi kapal-kapal itu jauh lebih besar daripada kapal Columbus beberapa dekade kemudian.</li>
        <li>Armada itu membawa sutra dan porselen, dan pulang dengan hadiah, utusan, bahkan seekor jerapah dari Afrika, untuk menunjukkan kekuatan kaisar Ming.</li>
      </ul>
      <p>Lalu pelayaran itu berhenti. Para pejabat berkata biayanya terlalu besar, dan kekaisaran perlu membela perbatasan utaranya. Dinasti Ming membatasi perdagangan dengan orang asing dan berbalik ke dalam, tepat ketika pelaut Eropa mulai menjelajahi dunia.</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "pelayaran Zheng He",
  },
];

export const PLATES = {
  land: { text: "Asia Timur: Tiongkok di antara stepa di utara, pegunungan di barat, dan laut di timur.", facts: () => [] },
  dyn: { text: "Wilayah yang dikuasai dinasti yang berkuasa. Garis tepinya disederhanakan.", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "Dinasti Tang di puncaknya, sekitar 750, menjangkau Asia Tengah.", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "Dinasti Song sekitar 1100: kekaisaran yang lebih kecil, tetapi kaya, padat, dan penuh penemuan.", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `Kaifeng; Hangzhou sejak ${M.SONG_SOUTH}`]] },
  rivers: { text: "Huang He (Sungai Kuning) dan Sungai Yangtze (Chang Jiang).", facts: () => [] },
  canal: { text: "Terusan Besar, yang menghubungkan Sungai Kuning dan Sungai Yangtze, sehingga gandum dari selatan bisa sampai ke utara.", facts: () => [['finished', `by ${M.CANAL.done}`], ["dibangun oleh", "Dinasti Sui, dengan kerja paksa"]] },
  cities: { text: "Ibu kota tiap dinasti, dan kota-kota di tepi terusan.", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "Ujian itu terdiri dari tiga tingkat, masing-masing lebih sulit daripada sebelumnya.", facts: () => M.LEVELS },
  candidates: { text: "Para peserta mempelajari kitab-kitab klasik Konfusianisme selama bertahun-tahun. Angka pada gambar hanyalah model, bukan jumlah sebenarnya.", facts: () => [["pada gambar", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "Mereka yang sedikit itu, yang lulus, mendapat jabatan di pemerintahan dan kehormatan besar bagi keluarganya.", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "pada ujian istana" : M.onLevel(1, s.c) > 0.5 ? "pada ujian ibu kota" : "pada ujian daerah"]] },
  cells: { text: "Di aula ujian, para peserta duduk berhari-hari dalam deretan bilik kecil, menulis esai mereka.", facts: () => [] },
  print: { text: "Cetak balok kayu: satu halaman penuh diukir pada satu balok, diberi tinta, dan ditekankan ke kertas.", facts: () => [["Sutra Intan", `${M.DIAMOND}`], ["huruf lepas", `${M.BISHENG}-an, Bi Sheng`]] },
  compass: { text: "Jarum bermagnet berputar menunjuk utara dan selatan.", facts: () => [["dipakai di laut", `sekitar ${M.COMPASS}`]] },
  powder: { text: "Mesiu: campuran sendawa, belerang, dan arang yang terbakar sangat cepat.", facts: () => [["rumus pertama ditulis", `${M.POWDER}`]] },
  money: { text: "Uang kertas: lembaran cetak yang dijanjikan akan dihormati pemerintah, sebagai ganti untaian koin yang berat.", facts: s => [["lembaran dari pemerintah", `sejak sekitar ${M.MONEY}`], ['shown', M.notes(s.c) > 0.5 ? "satu lembar uang kertas" : "seuntai koin"]] },
  steppe: { text: "Stepa: padang rumput yang membentang di seluruh Asia, tanah air bangsa Mongol yang nomaden.", facts: () => [] },
  empire: { text: "Kekaisaran Mongol. Penyebarannya disederhanakan: sebenarnya kekaisaran itu tumbuh lewat banyak kampanye.", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "Karakorum, ibu kota Mongol, dan kota-kota yang direbut bangsa Mongol.", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "Samudra Hindia, yang dilintasi jalur perdagangan jauh sebelum Zheng He.", facts: () => [] },
  voyage: { text: "Pelayaran yang sedang berlangsung.", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["berangkat", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "Rute yang dicapai pada pelayaran sebelumnya.", facts: () => [] },
  fleet: { text: "Armada pusaka.", facts: () => [["kapal pusaka (pelayaran pertama)", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "Beberapa pelabuhan yang dikunjungi armada itu.", facts: () => [] },
};
