// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>unsur</th><th>dalam gambar</th></tr>${[
  "bola di atas alas", "kawat yang digambar di udara", "persegi datar yang terbaring", "lembaran tipis yang berdiri", "empat papan bertumpuk",
  "sebuah kubus", "rangka terbuka yang mengelilingi ruang kosong", "balok gelap yang berat", "cincin yang mengelilingi lubangnya", "punggung bukit yang bisa diraba",
  "kubus biru", "empat tahap, dari terang ke gelap", "lembaran yang menyembunyikan bola", "lembaran bening yang memperlihatkannya", "baling-baling yang berputar",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Unsur seni rupa 3-D", sub: "titik, garis, bidang, bentuk, volume, massa, dan ruang",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`3-D skills: the application of three-dimensional elements and principles—${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "Patung bulat dan relief",
  },
  {
    kicker: '1.1', title: "Titik dan garis", sub: "garis nyata, garis semu, dan garis kontur; gambar kawat di udara",
    body: `
      <p class="lede"><b>Titik</b> adalah sebuah posisi: tempat garis mulai, berhenti, berbelok, atau bertemu garis lain. <b>Garis</b> adalah titik yang bergerak, dan dalam 3-D garis adalah benda nyata: kawat, batang, tepi, benang.</p>
      <ul>
        <li><b>Garis nyata</b>: garis fisik, seperti kawat yang ditekuk, tongkat, tali, atau batang las. Ia punya panjang dan hampir tanpa ketebalan, sehingga menandai ruang tanpa memenuhinya.</li>
        <li><b>Garis semu</b>: garis yang dilengkapi mata penonton, menghubungkan benda-benda terpisah yang segaris (deretan manik, arah pandang, gestur menunjuk).</li>
        <li><b>Garis kontur</b>: tepi tempat bentuk berbalik menjauhi Anda. Ia bergeser saat Anda berjalan, karena tepi yang terlihat adalah bagian permukaan yang berbeda dari tiap sisi.</li>
      </ul>
      <p>Dalam gambar, kawat merah menggambar dirinya di udara lalu ditarik kembali; titik-titik merah menandai kedua ujungnya. Di depan, ${M.LINE.beads} manik biru pada pasak tidak pernah bersentuhan, tetapi Anda membacanya sebagai satu garis yang menanjak: itulah garis semu.</p>
      <p>Alexander Calder membuat figur kawat pada 1920-an dan 1930-an yang disebut gambar di udara; pada 1931 Marcel Duchamp menamai karya-karyanya yang bergerak dengan sebutan <i>mobile</i>. Dalam karyamu sendiri, coba tekuk satu kawat menjadi bentuk tanpa memotongnya, lalu foto di depan dinding polos agar garisnya terbaca.</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "Garis yang digambar di udara",
  },
  {
    kicker: '1.2', title: "Bentuk dan bidang", sub: "lembaran datar yang ditekuk, dilipat, dan diberi ceruk",
    body: `
      <p class="lede"><b>Bentuk datar (shape)</b> adalah area datar yang berkontur: persegi, daun, potongan kertas. <b>Bidang</b> adalah permukaan datar di ruang, bentuk datar yang terbuat dari sesuatu (karton, lembaran logam, kayu lapis, kertas) yang punya sisi depan, sisi belakang, dan tepi.</p>
      <p>Satu bidang yang terbaring datar masih hampir seperti gambar. Ia menjadi 3-D ketika Anda mengubahnya:</p>
      <ul>
        <li><b>Tekuk</b> menjadi lengkung, dan ia berdiri sendiri serta mengurung ruang di satu sisi.</li>
        <li><b>Lipat</b> pada sebuah lekukan, dan kedua bagian bertemu pada suatu sudut; setiap lipatan menambah tepi yang terbaca sebagai garis.</li>
        <li><b>Beri ceruk</b> pada dua bidang (potong masing-masing separuh, dari sisi berlawanan) dan keduanya saling menyusup menjadi silang yang berdiri tanpa lem.</li>
      </ul>
      <p>Dalam gambar, bidang melengkung berdiri di kiri; di tengah, lembaran merah terlipat hingga ${M.FOLD.max}° pada lekukannya lalu mendatar lagi; di kanan, bidang biru jatuh ke bidang putih, ceruk bertemu ceruk. Studi bidang (kertas lipat, karton berceruk) adalah cara cepat dan murah untuk menguji sebuah bentuk sebelum dibuat besar.</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "Bidang yang ditekuk, dilipat, dan diberi ceruk",
  },
  {
    kicker: '1.3', title: "Wujud dan volume", sub: "wujud tertutup dan terbuka, geometris dan organik",
    body: `
      <p class="lede"><b>Wujud (form)</b> adalah benda tiga dimensi yang punya tinggi, lebar, dan kedalaman. <b>Volume</b> adalah jumlah ruang yang ditempati atau dikurung sebuah wujud.</p>
      <ul>
        <li><b>Wujud tertutup</b>: permukaan luar yang menyambung; mata tidak bisa melihat ke dalam atau menembusnya (kubus, batu).</li>
        <li><b>Wujud terbuka</b>: ruang masuk dan menembusnya; terbuat dari tepi, batang, atau celah (rangka, sangkar, gambar kawat).</li>
        <li><b>Wujud geometris</b>: terukur dan teratur: kubus, silinder, kerucut, bola.</li>
        <li><b>Wujud organik</b>: tak beraturan dan mengalir, seperti benda yang tumbuh: kerikil, tulang, kerang.</li>
      </ul>
      <p>Dalam gambar, tiga karya berputar di atas alasnya: kubus geometris tertutup, wujud organik tertutup, dan wujud terbuka dari dua belas tepi. Ketiganya muat dalam kotak khayal yang sama. Ruang merah mengisi wujud terbuka itu: kubus ${M.FORM.side} cm mengurung ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³ baik ia padat maupun hanya tepinya. Volume adalah ruang yang dibatasi; seberapa banyak yang berupa bahan adalah massa, di halaman berikutnya.</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "Tertutup, terbuka, dan volume yang dikurung",
  },
  {
    kicker: '1.4', title: "Massa", sub: "kepadatan, kerapatan, dan kesan berat",
    body: `
      <p class="lede"><b>Massa</b> adalah seberapa banyak bahan padat dalam sebuah wujud dan seberapa berat tampaknya: bobotnya. Dua karya bisa mengurung volume yang sama tetapi bermassa sangat berbeda.</p>
      <p>Dalam gambar, balok padat (merah) dan rangka (biru) memiliki sisi luar yang sama: ${F.s} cm di setiap sisi. Sebuah potongan bergerak dari depan lalu kembali, memperlihatkan isi pada tiap kedalaman. Balok padat adalah bahan sampai ke dalam. Rangka terdiri dari dua belas batang persegi ${F.t} cm, seluruhnya ${n0(M.FRAME_VOL)} cm³ bahan, hanya ${pc(M.FRAME_SHARE)} dari ${n0(M.FORM_VOL)} cm³ milik balok padat. Potongan melalui mukanya menampilkan sebuah cincin (${pc(RING)} dari persegi); potongan melalui tengah menampilkan empat ujung batang (${pc(BARS)}).</p>
      <ul>
        <li><b>Berat sebenarnya</b> bergantung pada bahan: balok yang sama dari busa, kayu, atau perunggu.</li>
        <li><b>Kesan berat</b> adalah apa yang dibaca mata: wujud yang gelap, padat, tertutup, dan rendah tampak berat; yang pucat, terbuka, terangkat, atau berlubang tampak ringan, berapa pun beratnya.</li>
      </ul>
      <p>Saat menulis tentang sebuah karya, sebutkan massa yang kamu maksud: “balok padat dan tertutup yang terasa berat” lebih bermakna daripada “sebuah balok”.</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "Volume sama, massa berbeda",
  },
  {
    kicker: '1.5', title: "Ruang terisi dan ruang kosong", sub: "ruang positif dan negatif, rongga, dan bukaan",
    body: `
      <p class="lede">Karya 3-D punya dua jenis ruang. <b>Ruang terisi</b> (ruang positif) adalah tempat bahan berada. <b>Ruang kosong</b> (ruang negatif) adalah ruang di sekeliling, di antara, dan menembusnya, dan ia juga bagian dari karya.</p>
      <ul>
        <li><b>Rongga (void)</b> adalah bukaan yang menembus sebuah wujud: mata melewatinya dan melihat apa yang ada di belakang.</li>
        <li>Ruang <b>di antara</b> bagian-bagian (dua wujud yang hampir bersentuhan) dan <b>di sekeliling</b> karya (siluetnya terhadap ruangan) dibentuk seniman sama seperti bagian padatnya.</li>
      </ul>
      <p>Dalam gambar, balok ${SP.side} cm membuka rongga persegi yang melebar hingga ${SP.wMax} cm lalu menutup lagi. Pada titik terlebarnya, bukaan itu ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm² dari bidang depan ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm²: ${pc(SPACE_MAX)} bidang depan kosong, ${pc(1 - SPACE_MAX)} terisi.</p>
      <p>Pada 1931 Barbara Hepworth melubangi sebuah pahatan kecil (<i>Pierced Form</i>); wujud berlubang menjadi pusat karyanya dan kelak karya Henry Moore. Cobalah dengan balok gips atau busa: buat satu bukaan, lalu foto karya dari sudut tempat rongga sejajar dengan mata Anda.</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "Rongga yang menembus massa",
  },
  {
    kicker: '1.6', title: "Lapisan", sub: "bagian bertumpuk, bagian yang saling menutupi",
    body: `
      <p class="lede"><b>Lapisan</b> adalah satu tingkat dari karya yang dibangun bertingkat: irisan karton dalam tumpukan, selapis bata, selembar yang diletakkan di atas lembar lain.</p>
      <ul>
        <li><b>Bagian bertumpuk</b>: potong kontur tiap irisan dari bahan datar lalu tumpuk; tepi irisan menaiki wujud seperti garis kontur pada peta.</li>
        <li><b>Lapisan yang saling menutupi</b>: bidang atau lembaran diletakkan satu di depan yang lain, sehingga penonton melihat menembus atau melewati satu menuju yang berikutnya.</li>
        <li>Pencetakan 3-D membangun wujud dengan cara yang sama, satu lapisan tipis demi satu.</li>
      </ul>
      <p>Dalam gambar, ${LY.n} papan setebal ${LY.th} mm jatuh satu per satu (merah saat jatuh) menjadi kubah setinggi ${LY.n} × ${LY.th} = ${M.LAYER_H} mm. Jari-jarinya mengecil dari ${M.LAYER_R[0]} cm menjadi ${M.LAYER_R[LY.n - 1]} cm, dan tepi bertangga menunjukkan bagaimana wujud itu dibuat: lapisan adalah struktur sekaligus tampilannya.</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "Lapisan yang ditumpuk menjadi wujud",
  },
  {
    kicker: '1.7', title: "Tekstur", sub: "nyata dan semu",
    body: `
      <p class="lede"><b>Tekstur</b> adalah sifat permukaan: kasar, halus, bergerigi, lembut, mengilap.</p>
      <ul>
        <li><b>Tekstur nyata</b> benar-benar ada: bisa dirasakan ujung jari (alur pahatan, tanah liat yang digaruk, serat tenun, karat).</li>
        <li><b>Tekstur semu</b> hanya terlihat: permukaan halus yang dilukis, dicetak, atau diglasir agar tampak bertekstur.</li>
      </ul>
      <p>Dalam gambar, sebuah stilus (merah) menyusuri dua permukaan selebar sama, ${TX.ridges} punggung dalam ${M.TEX_W} mm. Di kiri, punggung nyata ${TX.r} mm mengangkatnya ${TX.r} mm lalu menurunkannya lagi; jejak di atas (digambar ${TX.trace}× lebih tinggi) merekam setiap tonjolan. Di kanan, punggung yang sama hanya dilukis, dan jejaknya datar: mata membaca tekstur yang tak ditemukan jari.</p>
      <p>Tekstur dalam 3-D juga berubah menurut cahaya: tekstur nyata menimbulkan bayangan kecil, jadi foto karya bertekstur dengan cahaya dari satu sisi, bukan dari depan.</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "Tekstur yang dirasakan dan tekstur yang dilihat",
  },
  {
    kicker: '1.8', title: "Warna dan nilai gelap-terang", sub: "warna lokal, dan nilai gelap-terang saat wujud berputar ke arah cahaya",
    body: `
      <p class="lede"><b>Warna</b> adalah rona (merah, biru) beserta intensitasnya. <b>Nilai gelap-terang (value)</b> adalah seberapa terang atau gelapnya. Pada wujud 3-D, nilai tidak hanya dilukis: cahayalah yang membuatnya.</p>
      <ul>
        <li><b>Warna lokal</b>: warna bahan atau cat itu sendiri, tanah liat merah, gips putih, tembaga hijau.</li>
        <li>Sisi yang menghadap cahaya terang; sisi yang membelakangi cahaya gelap. Saat wujud berputar, tiap sisi melewati seluruh rentang nilainya sementara warna lokalnya tetap sama.</li>
      </ul>
      <p>Dalam gambar, kubus putih dan kubus merah berputar satu kali di bawah cahaya tetap (panah biru). Sisi A mulai menghadap Anda, ${M.faceOff(0)}° dari cahaya, pada ${pc(M.faceValue(0))} dari nilai terangnya; saat menghadap tegak lurus cahaya ia paling terang, dan saat membelakangi ia paling gelap. Kubus merah tetap merah sepanjang waktu: satu warna lokal, banyak nilai. Skala nilai di belakang berjalan dari terang ke gelap dalam empat tahap.</p>
      <p>Jadi pilihan warna dalam 3-D mencakup warna bahan itu sendiri, lapisan permukaan yang Anda tambahkan (cat, glasir, patina), dan ke mana cahaya akan jatuh saat karya dipamerkan dan difoto.</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "Satu warna lokal, banyak nilai",
  },
  {
    kicker: '1.9', title: "Opasitas dan transparansi", sub: "apa yang disembunyikan permukaan, dan apa yang diperlihatkannya",
    body: `
      <p class="lede"><b>Opasitas</b> adalah seberapa banyak bahan menghalangi cahaya dan pandangan. Bahan <b>buram (opak)</b> (kayu, tanah liat, logam) menyembunyikan apa yang di belakangnya; bahan <b>tembus cahaya</b> (akrilik buram, kertas tisu, kain tipis) meneruskan cahaya tetapi mengaburkan apa yang di belakang; bahan <b>transparan</b> (kaca bening, akrilik bening, air) memungkinkan Anda melihat langsung menembusnya.</p>
      <p>Dalam gambar, dinding sebuah kotak memudar dari sepenuhnya buram ke ${pc(M.OPA.lo)} buram lalu kembali. Bentuk merah di dalamnya tersembunyi, lalu sekilas terlihat, lalu jelas terlihat. Tidak ada yang berubah pada bentuknya: hanya apa yang diperlihatkan permukaan di sekelilingnya.</p>
      <ul>
        <li>Lapisan transparan dan tembus cahaya membiarkan penonton melihat beberapa kedalaman sekaligus, dan membiarkan cahaya lewat serta mewarnai ruang.</li>
        <li>Kulit buram bisa menyimpan rahasia di dalam, dan satu bukaan padanya (rongga, jendela) menentukan apa yang terlihat.</li>
      </ul>
      <p>Saat memotret karya tembus cahaya, sinari dari belakang atau dari samping agar cahaya yang melewatinya terlihat.</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "Opak ke transparan",
  },
  {
    kicker: '1.10', title: "Waktu", sub: "karya kinetik, sementara, dan pertunjukan; jalan sang penonton",
    body: `
      <p class="lede"><b>Waktu</b> adalah unsur yang paling alami dipakai karya 3-D, karena penonton menjumpainya seiring waktu.</p>
      <ul>
        <li>Karya <b>kinetik</b> bergerak: oleh udara, air, motor, atau sentuhan. Dalam gambar, baling-baling merah berputar sekali tiap ${M.TIME.vane} s.</li>
        <li>Karya <b>efemeral (sementara)</b> dibuat untuk berubah atau lenyap: es, pasir, daun, makanan, garis kapur di tengah hujan. Dalam gambar, balok es mencair hingga tersisa ${pc(1 - M.TIME.melt)}. Andy Goldsworthy membuat karya di luar ruangan dari es, daun, dan batu yang mencair, tertiup, atau membusuk; banyak yang bertahan hanya sebagai fotonya.</li>
        <li><b>Seni pertunjukan dan instalasi</b> berlangsung selagi penonton hadir, dan jalan penonton melaluinya adalah bagian dari karya.</li>
        <li>Bahkan karya diam butuh waktu untuk dilihat: berjalan mengelilingi patung bulat (pembuka bab) adalah serangkaian pandangan.</li>
      </ul>
      <p>CED menerima gambar diam dari video atau film untuk karya 3-D. Untuk karya yang bergerak atau mencair, pilih gambar yang menunjukkan perubahannya: sebelum dan sesudah, atau karya pada dua titik geraknya.</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "Karya yang bergerak, karya yang mencair",
  },
  {
    kicker: '1.11', title: "Kelima belas unsur, dan di mana unsur-unsur itu dinilai", sub: "bukti visual keterampilan 3-D",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("Visual evidence of rudimentary and moderate 2-D/3-D/Drawing skills. · Visual evidence of moderate and good 2-D/3-D/Drawing skills. · Visual evidence of good and advanced 2-D/3-D/Drawing skills.", "Sustained Investigation, baris D, poin skor 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "Kelima belas unsur",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "Lantai ruangan: karya berbagi lantai itu dengan penonton.", facts: () => [['viewers', '2']] },
  relief: { text: "Relief: bentuk yang menonjol dari bidang latar, dibuat untuk dilihat dari depan. Relief tinggi menonjol jauh; relief rendah hampir tidak menonjol.", facts: () => [["dilihat dari", "depan"], ['back', "menempel pada bidang"]] },
  inround: { text: "Wujud patung bulat: berdiri bebas dan selesai di setiap sisi. Dari samping cincin itu adalah lubang; dari depan, tepi tipis.", facts: s => [["penonton di", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "Para penonton: satu berjalan mengelilingi patung bulat; yang lain hanya bisa hilir mudik di depan relief.", facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}° dari 360°`], ["satu putaran", `${M.RUN.round} s`]] },
  wire: { text: "Garis nyata: kawat dengan panjang dan hampir tanpa ketebalan, menandai ruang tanpa memenuhinya.", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "Titik: tempat garis dimulai dan tempat ujungnya sekarang.", facts: () => [['points', '2']] },
  beads: { text: "Garis semu: manik-manik terpisah yang segaris, dihubungkan oleh mata.", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "Bidang tekuk: melengkung, ia berdiri sendiri dan menampung ruang di sisi dalamnya.", facts: () => [['joins', 'none']] },
  fold: { text: "Bidang lipat: satu lekukan, dua bagian bertemu pada suatu sudut. Lipatan terbaca sebagai garis.", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "Bidang berceruk: masing-masing dipotong separuh dari tepi berlawanan, sehingga saling menyusup menjadi silang tanpa lem.", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "Wujud tertutup: permukaan luar yang menyambung. Kubus bersifat geometris; wujud serupa kerikil bersifat organik.", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "Wujud terbuka: dua belas tepi tanpa sisi; ruang menembusnya.", facts: () => [['edges', '12']] },
  volume: { text: "Volume: ruang yang dikurung wujud terbuka, sama dengan milik kubus padat.", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "Potongan: bergerak masuk dari muka depan, memperlihatkan isi tiap balok pada kedalaman itu.", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100% bahan"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "Balok padat: bahan sampai ke dalam. Seluruhnya massa.", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "Rangka batang persegi: ukuran luar sama, sepersepuluh massa.", facts: () => [['bars', `12, persegi ${F.t} cm`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["dari balok padat", pc(M.FRAME_SHARE)]] },
  occupied: { text: "Ruang terisi: tempat bahan balok berada.", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "Ruang kosong: rongga yang menembus balok, bagian dari wujud meski tak ada apa pun di sana.", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `persegi ${w.toFixed(1)} cm`], ["dari bidang depan", pc(M.voidShare(w))]]; } },
  layers: { text: "Lapisan: papan yang dipotong menjadi lingkaran mengecil dan ditumpuk; tepi bertangganya menunjukkan bagaimana wujud itu dibuat.", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "Stilus, seperti ujung jari: ia naik hanya bila permukaan benar-benar naik. Jejak di atas merekam tingginya.", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "Tekstur nyata: punggung bukit sungguhan yang bisa dirasakan.", facts: () => [['ridges', `${TX.ridges}`], ['each', `tinggi ${TX.r} mm`]] },
  implied: { text: "Tekstur semu: punggung yang sama hanya dilukis. Permukaannya halus.", facts: () => [['height', "0 mm"]] },
  scale: { text: "Skala nilai: dari terang ke gelap dalam empat tahap.", facts: () => [['steps', '4']] },
  whiteCube: { text: "Kubus putih: tanpa rona, jadi hanya nilai gelap-terang yang berubah saat berputar.", facts: s => [['turned', `${deg(s)}°`], ["sisi A", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "Kubus merah: warna lokalnya merah di setiap sisi; nilai gelap-terang tiap sisi berubah saat berputar menghadap dan membelakangi cahaya.", facts: s => [['turned', `${deg(s)}°`], ["sisi A dari cahaya", `${M.faceOff(deg(s))}°`], ["nilai sisi A", pc(M.faceValue(deg(s)))]] },
  light: { text: "Cahaya: tetap, dari depan kiri. Setiap sisi disinari menurut seberapa tegak lurus ia menghadapnya.", facts: () => [['moves', 'never']] },
  inner: { text: "Wujud di dalam: tidak pernah berubah. Hanya dinding di sekelilingnya yang berubah.", facts: () => [['parts', "sebuah drum dan sebuah bola"]] },
  walls: { text: "Dinding: satu bahan yang opasitasnya berubah, dari buram, tembus cahaya, hingga hampir transparan.", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "Karya kinetik: baling-baling pada poros, berputar.", facts: () => [["satu putaran", `${M.TIME.vane} s`]] },
  ice: { text: "Karya efemeral: balok es yang mencair ke dalam nampannya.", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
