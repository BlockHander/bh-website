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
const elTable = `<table class="data"><tr><th></th><th>unsur</th><th>dalam rajah</th></tr>${[
  "sebiji bola di atas plinth", "dawai yang dilukis melalui ruang", "segi empat sama rata yang terbaring", "kepingan nipis yang berdiri", "empat papan bertindan",
  "sebuah kubus", "bingkai terbuka mengelilingi ruang kosong", "blok gelap yang berat", "cincin mengelilingi lubangnya", "rabung yang boleh dirasa",
  "kubus biru", "empat langkah, daripada cerah ke gelap", "kepingan yang menyembunyikan sebiji bola", "kepingan jernih yang menunjukkannya", "bilah yang berputar",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Unsur reka bentuk 3-D", sub: "titik, garisan, satah, form, isi padu, jisim dan ruang",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`Kemahiran 3-D: penggunaan unsur dan prinsip tiga dimensi—${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "Dalam bentuk bulat, dan dalam relief",
  },
  {
    kicker: '1.1', title: "Titik dan garisan", sub: "garisan sebenar, tersirat dan kontur; lukisan dawai dalam ruang",
    body: `
      <p class="lede"><b>Titik</b> ialah satu kedudukan: tempat garisan bermula, berhenti, membelok atau bertemu garisan lain. <b>Garisan</b> ialah titik yang bergerak, dan dalam 3-D ia benda sebenar: dawai, rod, tepi, benang.</p>
      <ul>
        <li><b>Garisan sebenar</b>: garisan fizikal, seperti dawai yang dibengkokkan, kayu, tali atau rod yang dikimpal. Ia mempunyai panjang dan hampir tiada ketebalan, jadi ia menandakan ruang tanpa memenuhinya.</li>
        <li><b>Garisan tersirat</b>: garisan yang disediakan oleh mata penonton, menyambung benda-benda berasingan yang sejajar (baris manik, pandangan, isyarat menunjuk).</li>
        <li><b>Garisan kontur</b>: tepi tempat form berpaling daripada anda. Ia bergerak apabila anda berjalan, kerana tepi yang anda lihat ialah bahagian permukaan yang berbeza dari setiap sisi.</li>
      </ul>
      <p>Dalam rajah, dawai merah melukis dirinya melalui ruang dan ditarik balik semula; titik merah menandakan dua hujungnya. Di hadapan, ${M.LINE.beads} manik biru pada pasak tidak pernah bersentuhan, namun anda membacanya sebagai satu garisan yang menaik: itulah garisan tersirat.</p>
      <p>Alexander Calder menghasilkan figura dawai pada 1920-an dan 1930-an yang digambarkan sebagai lukisan dalam ruang; pada 1931 Marcel Duchamp menamakan karya bergeraknya <i>mobile</i>. Dalam karya anda sendiri, cuba bengkokkan satu dawai menjadi form tanpa memotongnya, dan fotografkannya pada dinding kosong supaya garisan itu jelas dibaca.</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "Garisan yang dilukis melalui ruang",
  },
  {
    kicker: '1.2', title: "Bentuk dan satah", sub: "kepingan rata yang dibengkok, dilipat dan dilurahkan",
    body: `
      <p class="lede"><b>Bentuk</b> ialah kawasan rata yang mempunyai garis luar: segi empat sama, daun, kerat. <b>Satah</b> ialah permukaan rata dalam ruang, bentuk yang diperbuat daripada sesuatu (kadbod, kepingan logam, papan lapis, kertas) yang mempunyai depan, belakang dan tepi.</p>
      <p>Satu satah yang terbaring rata masih hampir sama dengan lukisan. Ia menjadi 3-D apabila anda mengubahnya:</p>
      <ul>
        <li><b>Bengkokkan</b> menjadi lengkung, dan ia berdiri sendiri serta mengurung ruang pada satu sisi.</li>
        <li><b>Lipat</b> sepanjang lipatan, dan kedua-dua separuh bertemu pada satu sudut; setiap lipatan menambah satu tepi yang dibaca sebagai garisan.</li>
        <li><b>Lurahkan</b> dua satah (potong setiap satu separuh jalan, dari sisi bertentangan) dan ia menggelongsor bersama menjadi silang yang berdiri tanpa gam.</li>
      </ul>
      <p>Dalam rajah, kepingan melengkung berdiri di sebelah kiri; di tengah, kepingan merah dilipat kepada ${M.FOLD.max}° sepanjang lipatannya dan menjadi rata semula; di sebelah kanan, satah biru jatuh ke atas satah putih, lurah ke dalam lurah. Kajian satah (kertas berlipat, kad berlurah) ialah cara yang cepat dan murah untuk menguji sesebuah form sebelum membinanya dalam saiz besar.</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "Satah yang dibengkok, dilipat dan dilurahkan",
  },
  {
    kicker: '1.3', title: "Form dan isi padu", sub: "form tertutup dan terbuka, geometri dan organik",
    body: `
      <p class="lede"><b>Form</b> ialah benda tiga dimensi yang mempunyai tinggi, lebar dan kedalaman. <b>Isi padu</b> ialah jumlah ruang yang diambil atau dikurung oleh sesebuah form.</p>
      <ul>
        <li><b>Form tertutup</b>: permukaan luar yang berterusan; mata tidak dapat melihat ke dalam atau menembusinya (kubus, batu).</li>
        <li><b>Form terbuka</b>: ruang masuk ke dalam dan melaluinya; ia terdiri daripada tepi, rod atau jurang (bingkai, sangkar, lukisan dawai).</li>
        <li><b>Form geometri</b>: terukur dan sekata: kubus, silinder, kon, sfera.</li>
        <li><b>Form organik</b>: tidak sekata dan mengalir, seperti benda yang tumbuh: batu kelikir, tulang, cengkerang.</li>
      </ul>
      <p>Dalam rajah, tiga karya berputar di atas plintnya: kubus geometri tertutup, form organik tertutup, dan form terbuka yang terdiri daripada dua belas tepi. Ketiga-tiganya muat dalam kotak khayalan yang sama. Ruang merah memenuhi yang terbuka: kubus ${M.FORM.side} cm mengurung ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³ sama ada ia pejal atau hanya tepinya. Isi padu ialah ruang yang ditakrifkan; berapa banyak daripadanya ialah bahan ialah jisim, pada halaman berikut.</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "Tertutup, terbuka, dan isi padu yang dikurung",
  },
  {
    kicker: '1.4', title: "Jisim", sub: "bulk, ketumpatan dan berat yang dirasai",
    body: `
      <p class="lede"><b>Jisim</b> ialah jumlah bahan pejal yang dimiliki sesebuah form dan betapa beratnya ia kelihatan: bulknya. Dua karya boleh mengurung isi padu yang sama tetapi jisimnya sangat berbeza.</p>
      <p>Dalam rajah, blok pejal (merah) dan bingkai (biru) mempunyai bahagian luar yang sama: ${F.s} cm pada setiap sisi. Satu potongan bergerak masuk dari hadapan dan kembali, menunjukkan apa yang ada di dalam pada setiap kedalaman. Yang pejal ialah bahan sepenuhnya. Bingkai ialah dua belas bar segi empat sama ${F.t} cm, ${n0(M.FRAME_VOL)} cm³ bahan kesemuanya, hanya ${pc(M.FRAME_SHARE)} daripada ${n0(M.FORM_VOL)} cm³ yang pejal. Potongan melalui mukanya menunjukkan gelang (${pc(RING)} daripada segi empat sama itu); potongan melalui tengah menunjukkan empat hujung bar (${pc(BARS)}).</p>
      <ul>
        <li><b>Berat sebenar</b> bergantung pada bahan: blok yang sama daripada span, kayu atau gangsa.</li>
        <li><b>Berat yang dirasai</b> ialah apa yang dibaca oleh mata: form yang gelap, padat, tertutup dan rendah kelihatan berat; yang cerah, terbuka, tinggi atau berlubang kelihatan ringan, walau berapa pun beratnya.</li>
      </ul>
      <p>Apabila anda menulis tentang sesebuah karya, namakan jisim yang anda maksudkan: “blok padat dan tertutup yang terasa berat” menyampaikan lebih banyak daripada “sebuah blok”.</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "Isi padu yang sama, jisim yang berbeza",
  },
  {
    kicker: '1.5', title: "Ruang ditempati dan tidak ditempati", sub: "ruang positif dan negatif, lompang dan bukaan",
    body: `
      <p class="lede">Karya 3-D mempunyai dua jenis ruang. <b>Ruang ditempati</b> (ruang positif) ialah tempat bahan berada. <b>Ruang tidak ditempati</b> (ruang negatif) ialah ruang di sekeliling, di antara dan melaluinya, dan ia juga sebahagian daripada karya.</p>
      <ul>
        <li><b>Lompang</b> ialah bukaan yang menembusi sesebuah form: mata melaluinya dan melihat apa yang ada di belakang.</li>
        <li>Ruang <b>di antara</b> bahagian (dua form yang hampir bersentuhan) dan <b>di sekeliling</b> karya (siluetnya pada bilik) dibentuk oleh seniman sama seperti bahagian pejal.</li>
      </ul>
      <p>Dalam rajah, blok ${SP.side} cm membuka lompang segi empat sama yang membesar hingga ${SP.wMax} cm lebar lalu menutup semula. Pada paling lebar, bukaan itu ialah ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm² daripada bahagian hadapan ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm²: ${pc(SPACE_MAX)} daripada bahagian hadapan tidak ditempati, ${pc(1 - SPACE_MAX)} ditempati.</p>
      <p>Pada 1931 Barbara Hepworth menebuk lubang melalui sebuah ukiran kecil (<i>Pierced Form</i>); form berlubang itu menjadi pusat kepada karyanya dan, kemudian, karya Henry Moore. Cubalah dengan sebongkah plaster atau span: potong satu bukaan, kemudian fotografkan karya itu dari sudut yang menjadikan lompang itu sejajar dengan mata anda.</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "Lompang melalui jisim",
  },
  {
    kicker: '1.6', title: "Lapisan", sub: "bahagian bertindan, bahagian bertindih",
    body: `
      <p class="lede"><b>Lapisan</b> ialah satu aras sesebuah karya yang dibina berperingkat: keping kadbod dalam timbunan, satu lapis bata, sehelai kepingan yang diletakkan di atas yang lain.</p>
      <ul>
        <li><b>Bahagian bertindan</b>: potong garis luar setiap keping daripada bahan rata dan timbunkannya; tepi keping naik mengikut form seperti garisan kontur pada peta.</li>
        <li><b>Lapisan bertindih</b>: satah atau kepingan diletakkan satu di hadapan yang lain, supaya penonton melihat melalui atau melepasi satu untuk sampai ke yang berikutnya.</li>
        <li>Percetakan 3-D membina form dengan cara yang sama, satu lapisan nipis pada satu masa.</li>
      </ul>
      <p>Dalam rajah, ${LY.n} papan setebal ${LY.th} mm jatuh satu demi satu (merah semasa jatuh) menjadi kubah ${LY.n} × ${LY.th} = ${M.LAYER_H} mm tinggi. Jejarinya mengecil daripada ${M.LAYER_R[0]} cm kepada ${M.LAYER_R[LY.n - 1]} cm, dan tepi berperingkat menunjukkan bagaimana form itu dibuat: lapisan ialah struktur dan juga rupa.</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "Lapisan ditindan menjadi form",
  },
  {
    kicker: '1.7', title: "Tekstur", sub: "sebenar dan tersirat",
    body: `
      <p class="lede"><b>Tekstur</b> ialah sifat sesuatu permukaan: kasar, licin, berrabung, lembut, berkilat.</p>
      <ul>
        <li><b>Tekstur sebenar</b> memang ada secara fizikal: anda boleh merasainya dengan hujung jari (alur ukiran, tanah liat yang digaru, gentian tenunan, karat).</li>
        <li><b>Tekstur tersirat</b> hanya dilihat: permukaan licin yang dilukis, dicetak atau digilap supaya kelihatan bertekstur.</li>
      </ul>
      <p>Dalam rajah, stilus (merah) menaiki dua permukaan yang sama lebar, ${TX.ridges} rabung dalam ${M.TEX_W} mm. Di sebelah kiri, rabung sebenar ${TX.r} mm mengangkatnya ${TX.r} mm dan menjatuhkannya semula; kesan di atas (dilukis ${TX.trace}× tinggi) merekodkan setiap bonjolan. Di sebelah kanan, rabung yang sama hanya dilukis, dan kesannya rata: mata membaca tekstur yang tidak dapat ditemui oleh jari.</p>
      <p>Tekstur dalam 3-D juga berubah mengikut cahaya: tekstur sebenar menghasilkan bayang kecil, jadi fotografkan karya bertekstur dengan cahaya dari satu sisi, bukan terus dari hadapan.</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "Tekstur yang dirasai, dan tekstur yang dilihat",
  },
  {
    kicker: '1.8', title: "Warna dan nilai", sub: "warna tempatan, dan nilai apabila form berpaling ke arah cahaya",
    body: `
      <p class="lede"><b>Warna</b> ialah rona (merah, biru), dengan keamatannya. <b>Nilai</b> ialah betapa cerah atau gelapnya. Pada form 3-D, nilai bukan sekadar dilukis: cahaya yang menghasilkannya.</p>
      <ul>
        <li><b>Warna tempatan</b>: warna bahan atau cat itu sendiri, tanah liat merah, plaster putih, kuprum hijau.</li>
        <li>Permukaan yang menghadap cahaya cerah; permukaan yang membelakangi cahaya gelap. Apabila form berputar, setiap permukaan melalui seluruh julat nilainya manakala warna tempatannya kekal sama.</li>
      </ul>
      <p>Dalam rajah, kubus putih dan kubus merah berputar sekali di bawah cahaya tetap (anak panah biru). Permukaan A bermula menghadap anda, ${M.faceOff(0)}° daripada cahaya, pada ${pc(M.faceValue(0))} daripada nilai paling cerahnya; apabila berpaling tepat ke arah cahaya ia paling cerah, dan apabila berpaling menjauh ia paling gelap. Kubus merah kekal merah sepanjang masa: satu warna tempatan, banyak nilai. Skala nilai di belakang berjalan daripada cerah ke gelap dalam empat langkah.</p>
      <p>Jadi pilihan warna dalam 3-D termasuk warna asal bahan, sebarang permukaan yang anda tambah (cat, sireh, patina), dan tempat cahaya akan jatuh apabila karya dipamerkan dan difotografkan.</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "Satu warna tempatan, banyak nilai",
  },
  {
    kicker: '1.9', title: "Kelegapan dan kelutsinaran", sub: "apa yang disembunyikan permukaan, dan apa yang ditunjukkannya",
    body: `
      <p class="lede"><b>Kelegapan</b> ialah sejauh mana bahan menghalang cahaya dan pandangan. Bahan <b>legap</b> (kayu, tanah liat, logam) menyembunyikan apa yang ada di belakangnya; bahan <b>lut cahaya</b> (akrilik berbunga, kertas tisu, fabrik nipis) membenarkan cahaya melaluinya tetapi mengaburkan apa yang ada di belakang; bahan <b>lut sinar</b> (kaca jernih, akrilik jernih, air) membolehkan anda melihat terus melaluinya.</p>
      <p>Dalam rajah, dinding kotak pudar daripada legap sepenuhnya kepada ${pc(M.OPA.lo)} legap dan kembali semula. Form merah di dalamnya tersembunyi, kemudian sekilas kelihatan, kemudian jelas dilihat. Tiada apa pun tentang form itu yang berubah: hanya apa yang didedahkan oleh permukaan di sekelilingnya.</p>
      <ul>
        <li>Lapisan lut sinar dan lut cahaya membolehkan penonton melihat beberapa kedalaman serentak, dan membiarkan cahaya melaluinya serta mewarnai ruang.</li>
        <li>Kulit legap boleh merahsiakan bahagian dalam, dan satu bukaan padanya (lompang, tingkap) menentukan apa yang dilihat.</li>
      </ul>
      <p>Apabila anda memfotografkan karya lut cahaya, sinarilah dari belakang atau dari sisi supaya cahaya yang melaluinya kelihatan.</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "Legap ke lutsinar",
  },
  {
    kicker: '1.10', title: "Masa", sub: "karya kinetik, fana dan persembahan; perjalanan penonton",
    body: `
      <p class="lede"><b>Masa</b> ialah unsur yang paling semula jadi digunakan oleh karya 3-D, kerana penonton menemuinya dalam tempoh masa.</p>
      <ul>
        <li>Karya <b>kinetik</b> bergerak: oleh angin, air, motor atau sentuhan. Dalam rajah, bilah merah berputar sekali setiap ${M.TIME.vane} s.</li>
        <li>Karya <b>fana</b> dibuat untuk berubah atau lenyap: ais, pasir, daun, makanan, garisan kapur dalam hujan. Dalam rajah, blok ais mencair sehingga hanya ${pc(1 - M.TIME.melt)} tinggal. Andy Goldsworthy membuat karya di luar rumah daripada ais, daun dan batu yang mencair, ditiup angin atau reput; banyak yang hanya kekal sebagai gambar fotonya.</li>
        <li><b>Persembahan dan instalasi</b> berlangsung semasa penonton berada di situ, dan laluan penonton melaluinya ialah sebahagian daripada karya.</li>
        <li>Karya yang pegun pun memerlukan masa untuk dilihat: berjalan mengelilingi karya bulat (pembukaan) ialah urutan pandangan.</li>
      </ul>
      <p>CED menerima imej pegun daripada video atau filem untuk karya 3-D. Bagi karya yang bergerak atau mencair, pilih imej yang menunjukkan perubahan itu: sebelum dan selepas, atau karya pada dua titik dalam gerakannya.</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "Karya yang bergerak, karya yang mencair",
  },
  {
    kicker: '1.11', title: "Kesemua lima belas unsur, dan di mana ia dinilai", sub: "bukti visual kemahiran 3-D",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("Visual evidence of rudimentary and moderate 2-D/3-D/Drawing skills. · Visual evidence of moderate and good 2-D/3-D/Drawing skills. · Visual evidence of good and advanced 2-D/3-D/Drawing skills.", "Sustained Investigation, baris D, mata markah 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "Lima belas unsur",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "Lantai bilik: karya berkongsinya dengan penonton.", facts: () => [['viewers', '2']] },
  relief: { text: "Relief: form yang timbul daripada satah latar, untuk dilihat dari hadapan. Relief tinggi menjulur jauh; relief rendah hampir tidak timbul.", facts: () => [["dilihat dari", "hadapan"], ['back', "dilekatkan pada satah"]] },
  inround: { text: "Form bulat: berdiri bebas dan siap pada setiap sisi. Dari sisi, cincin ialah lubang; dari hadapan, tepi yang nipis.", facts: s => [["penonton pada", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "Penonton: seorang berjalan mengelilingi karya bulat; seorang lagi hanya boleh mundar-mandir di hadapan relief.", facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}° daripada 360°`], ["satu pusingan", `${M.RUN.round} s`]] },
  wire: { text: "Garisan sebenar: dawai yang mempunyai panjang dan hampir tiada ketebalan, menandakan ruang tanpa memenuhinya.", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "Titik: tempat garisan bermula dan tempat hujungnya sekarang.", facts: () => [['points', '2']] },
  beads: { text: "Garisan tersirat: manik berasingan yang sejajar, disambung oleh mata.", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "Satah dibengkokkan: melengkung, ia berdiri sendiri dan memegang ruang pada sisi dalamnya.", facts: () => [['joins', 'none']] },
  fold: { text: "Satah dilipat: satu lipatan, dua separuh bertemu pada satu sudut. Lipatan dibaca sebagai garisan.", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "Satah berlurah: setiap satu dipotong separuh jalan dari tepi bertentangan, supaya menggelongsor bersama menjadi silang tanpa gam.", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "Form tertutup: permukaan luar yang berterusan. Kubus ialah geometri; form seperti batu kelikir ialah organik.", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "Form terbuka: dua belas tepi tanpa permukaan; ruang melaluinya.", facts: () => [['edges', '12']] },
  volume: { text: "Isi padu: ruang yang dikurung oleh form terbuka, sama dengan kubus pejal.", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "Potongan: bergerak masuk dari muka hadapan, menunjukkan apa yang ada di dalam setiap blok pada kedalaman itu.", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100% bahan"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "Blok pejal: bahan sepenuhnya. Semuanya jisim.", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "Bingkai bar segi empat sama: saiz luar yang sama, sepersepuluh jisim.", facts: () => [['bars', `12, ${F.t} cm persegi`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["daripada yang pejal", pc(M.FRAME_SHARE)]] },
  occupied: { text: "Ruang ditempati: tempat bahan blok berada.", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "Ruang tidak ditempati: lompang melalui blok, sebahagian daripada form walaupun tiada apa-apa di situ.", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm persegi`], ["daripada bahagian hadapan", pc(M.voidShare(w))]]; } },
  layers: { text: "Lapisan: papan dipotong menjadi bulatan yang mengecil lalu ditindan; tepi berperingkatnya menunjukkan bagaimana form itu dibuat.", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "Stilus, seperti hujung jari: ia hanya naik apabila permukaan benar-benar naik. Kesan di atas merekodkan ketinggiannya.", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "Tekstur sebenar: rabung sebenar yang boleh dirasa.", facts: () => [['ridges', `${TX.ridges}`], ['each', `tinggi ${TX.r} mm`]] },
  implied: { text: "Tekstur tersirat: rabung yang sama hanya dilukis. Permukaannya licin.", facts: () => [['height', "0 mm"]] },
  scale: { text: "Skala nilai: cerah ke gelap dalam empat langkah.", facts: () => [['steps', '4']] },
  whiteCube: { text: "Kubus putih: tiada rona, jadi hanya nilai berubah apabila ia berputar.", facts: s => [['turned', `${deg(s)}°`], ["permukaan A", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "Kubus merah: warna tempatannya merah pada setiap permukaan; nilai setiap permukaan berubah apabila ia berpaling ke arah dan menjauhi cahaya.", facts: s => [['turned', `${deg(s)}°`], ["permukaan A daripada cahaya", `${M.faceOff(deg(s))}°`], ["nilai permukaan A", pc(M.faceValue(deg(s)))]] },
  light: { text: "Cahaya: tetap, dari hadapan kiri. Setiap permukaan disinari mengikut betapa tepat ia menghadapnya.", facts: () => [['moves', 'never']] },
  inner: { text: "Form di dalam: ia tidak pernah berubah. Hanya dinding di sekelilingnya yang berubah.", facts: () => [['parts', "sebuah gendang dan sebiji bola"]] },
  walls: { text: "Dinding: satu bahan yang kelegapannya berubah, daripada legap melalui lut cahaya hingga hampir lut sinar.", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "Karya kinetik: bilah pada pangsi, berputar.", facts: () => [["satu pusingan", `${M.TIME.vane} s`]] },
  ice: { text: "Karya fana: blok ais mencair ke dalam dulangnya.", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
