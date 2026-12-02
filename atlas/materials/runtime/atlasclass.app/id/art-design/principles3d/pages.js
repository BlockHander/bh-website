// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>prinsip</th><th>apa itu</th><th>bagaimana tampil dalam 3-D</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>maket</th><th>×${K}</th><th>faktor</th></tr><tr><td>tinggi</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>permukaan</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>volume, berat</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Prinsip seni rupa 3-D", sub: "kesatuan, irama, keseimbangan, skala, dan hierarki",
    body: `
      <p class="lede">Unsur adalah bahan penyusun sebuah patung: garis, bidang, wujud, massa, ruang. Prinsip adalah cara bagian-bagian itu ditata, dan penataanlah yang sebenarnya ditanggapi penonton.</p>
      <p>Dalam gambar, ${M.COMPOSE.parts} bentuk yang sama tergeletak berserakan di atas alas, lalu berkumpul menjadi komposisi: ${M.COMPOSE.cubes} kubus berderet (pengulangan), sebuah bidang terbentang melintasinya dengan bola di ujung jauhnya (keseimbangan), dan satu kolom merah tinggi yang paling dulu dituju mata (penekanan). Tidak ada yang ditambahkan. Hanya penataannya yang berubah.</p>
      <p>CED menyebut unsur dan prinsip dalam satu daftar, sebagai keterampilan yang ditunjukkan portofolio 3-D:</p>
      ${q(`3-D skills: the application of three-dimensional elements and principles—${M.CED_LIST}`, 'CED')}
      <p>Tiga belas setelah titik koma adalah prinsip, dan bab ini membahasnya satu per satu: kesatuan dan variasi, irama dan pengulangan, gerak, proporsi, skala, keseimbangan (visual dan fisik), penekanan dan kontras, hubungan, jukstaposisi, dan hierarki.</p>
      <p>Semuanya dihitung. Dalam Sustained Investigation, baris D (2-D/3-D/Drawing Skills) bernilai ${pc(M.ROW_D.weight)} dari bagian itu, dan dalam Selected Works, kriteria B meminta bukti visual keterampilan 3-D. Tidak ada tes tertulis kosakata: buktinya ada dalam karya dan foto-fotonya.</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "Bentuk yang sama, ditata",
  },
  {
    kicker: '2.1', title: "Kesatuan dan variasi", sub: "satu kesatuan, hidup oleh perbedaan",
    body: `
      <p class="lede"><b>Kesatuan (unity)</b> adalah kesan bahwa bagian-bagian menjadi milik satu karya. <b>Variasi (variety)</b> adalah perbedaan yang menjaga karya itu tetap menarik. Keduanya saling menarik, dan karya yang kuat memegang keduanya.</p>
      <p>Gambar menjalankan satu putaran melalui tiga keadaan, dengan ${M.UNITY.n} unit pada sebuah kisi:</p>
      <ul>
        <li><b>Kesatuan tanpa variasi:</b> sembilan balok identik. Teratur, dan membosankan: mata menangkapnya sekaligus lalu pergi.</li>
        <li><b>Kesatuan dengan variasi:</b> tinggi berubah dan unit berputar, satu (merah) paling jauh, tetapi mereka mempertahankan kisi, bahan, dan tutup biru bersama. Tutup itulah yang mengikat mereka.</li>
        <li><b>Variasi tanpa kesatuan:</b> unit berserakan dan tutupnya terlepas. Tidak ada yang sama, jadi tidak ada yang menyatukan.</li>
      </ul>
      <p>Cara membangun kesatuan dalam 3-D: satu bahan atau perlakuan permukaan di seluruh karya, bentuk atau modul yang berulang, sambungan yang konsisten, warna yang sama, kisi atau sumbu. Cara menambah variasi: ubah ukuran, sudut, jarak, bentuk, tekstur, atau warna pada salah satunya sambil mempertahankan yang lain.</p>
      <p>Di studio: jika karya terasa membosankan, ubah satu sifat pada sebagian bagian. Jika terasa kacau, buat bagian-bagiannya berbagi satu hal lagi.</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "Sembilan unit: serupa, bervariasi, berserakan",
  },
  {
    kicker: '2.2', title: "Irama dan pengulangan", sub: "unit, jarak antarunit, dan ketukan di antaranya",
    body: `
      <p class="lede"><b>Pengulangan (repetition)</b> adalah memakai unsur yang sama lagi. <b>Irama (rhythm)</b> adalah apa yang dilakukan pengulangan terhadap waktu: saat mata bergerak dari unit ke unit ia merasakan ketukan, yang ditentukan oleh jarak antarunit.</p>
      <p>Dalam gambar, ${M.FINS} sirip berdiri di atas lempeng. Sirip merah adalah ketukannya, berjalan di sepanjang deretan seperti mata Anda; batang biru di lantai adalah jarak antarunit. Sirip yang sama membuat tiga irama:</p>
      <ul>
        <li><b>Teratur:</b> ${M.RHYTHMS[0].text}. Tenang dan mantap, seperti deretan tiang atau pagar.</li>
        <li><b>Berselang-seling:</b> ${M.RHYTHMS[1].text}: sirip tinggi, lalu pendek, dengan celah pendek, lalu celah panjang.</li>
        <li><b>Progresif:</b> ${M.RHYTHMS[2].text}, dari setinggi ${f1(M.RHYTHMS[2].h(0))} hingga ${f1(M.RHYTHMS[2].h(M.FINS - 1))} satuan, celahnya juga melebar. Ketukannya mempercepat atau menanjak, dan membawa mata ke satu arah.</li>
      </ul>
      <p>Dalam 3-D jarak antarunit adalah ruang kosong yang nyata, jadi irama sama pentingnya dengan ruang kosong di antara unit seperti halnya unitnya. Saat berjalan melewati deretan wujud, penonton juga merasakan irama dalam waktu.</p>
      <p>Pengulangan juga cara kerja: modul yang dicor dari satu cetakan, sambungan yang sama di seluruh karya, satu lajur yang ditekuk lima puluh cara. Ia membangun kesatuan dengan murah, dan variasi di dalamnya menjadi daya tarik.</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "Dua belas sirip, tiga irama",
  },
  {
    kicker: '2.3', title: "Gerak", sub: "nyata dan semu",
    body: `
      <p class="lede">Patung bisa bergerak dengan dua cara: karyanya sendiri bergerak, atau ia membuat mata penonton bergerak.</p>
      <ul>
        <li><b>Gerak nyata:</b> bagian-bagian bergerak secara fisik, digerakkan udara, air, motor, sentuhan penonton, atau gravitasi. Karya yang bergerak disebut <b>kinetik</b>. Dalam gambar, baling-baling merah berputar pada porosnya, satu putaran tiap ${M.VANE_T} detik.</li>
        <li><b>Gerak semu:</b> karya diam, tetapi garis, tepi, dan urutannya menuntun mata menyusuri sebuah jalur. Dalam gambar, jalur spiral biru berliku ${M.SPIRAL.turns} kali menaiki sebuah kolom; titik biru adalah mata yang mendakinya.</li>
      </ul>
      <p>Gerak semu datang dari diagonal dan lengkung (lebih daripada vertikal dan horizontal), dari urutan wujud yang berubah selangkah demi selangkah (irama progresif), dari wujud yang condong atau tampak tertangkap di tengah gestur, dan dari jalur yang berputar atau melilit sehingga penonton harus berjalan mengelilingi untuk mengikutinya.</p>
      <p>Gerak dalam 3-D selalu mencakup gerak penonton sendiri: karya patung bulat dilihat dengan berjalan, dan tiap langkah mengubah apa yang terlihat. Itu salah satu alasan Selected Works 3-D meminta dua sudut pandang untuk tiap karya.</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "Baling-baling yang berputar, spiral yang menuntun",
  },
  {
    kicker: '2.4', title: "Proporsi", sub: "bagian diukur terhadap satu sama lain dan keseluruhan",
    body: `
      <p class="lede"><b>Proporsi</b> adalah hubungan ukuran di dalam sebuah karya: tinggi suatu bagian terhadap lebarnya, kepala terhadap tubuh, alas terhadap apa yang ditopangnya.</p>
      <p>Dalam gambar, satu balok merah mempertahankan lebarnya (sebut 1) sementara tingginya melewati empat rasio di samping kubus biru yang selebar sama:</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>: tinggi ${f2(r.r)} × lebar.</li>`).join('')}
      </ul>
      <p>Balok yang sama terbaca berbeda pada tiap rasio: kubus stabil dan diam; balok dua kali setinggi lebarnya berdiri tegak; tiga kali setinggi menjadi pilar ramping. <b>Rasio emas</b>, (1 + √5) ÷ 2 ≈ ${f2(M.PHI)}, adalah salah satu proporsi yang sudah lama dipakai dan diperdebatkan desainer; ia pilihan, bukan aturan.</p>
      <p>Dalam 3-D, proporsi punya tiga dimensi: wujud bisa tinggi dan tipis dari depan dan lebar dari samping. Periksa proporsi dari lebih dari satu sudut.</p>
      <p>Proporsi yang dilebih-lebihkan atau diubah juga alat: memperbesar satu bagian (tangan, gagang, alas) menjadikannya pokok.</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "Satu lebar, empat tinggi",
  },
  {
    kicker: '2.5', title: "Timbangan", sub: "ukuran terhadap tubuh, dan hukum kuadrat–kubik",
    body: `
      <p class="lede"><b>Skala (scale)</b> adalah ukuran relatif terhadap sesuatu yang lain, dan bagi patung sesuatu itu biasanya tubuh manusia. Proporsi ada di dalam karya; skala adalah karya terhadap penonton.</p>
      <p>Karya yang kamu genggam, yang kamu berdiri di sampingnya, dan yang kamu lewati di bawahnya adalah pengalaman berbeda meski proporsinya sama. Dalam gambar, penonton setinggi ${M.HUMAN} m berdiri di samping karya.</p>
      <p><b>Dari maket ke monumen.</b> <b>Maket (maquette)</b> adalah model kecil dari karya yang direncanakan. Memperbesarnya mengalikan dimensinya secara tidak sama: panjang dengan faktor skala <i>k</i>, permukaan dengan <i>k</i>², volume (dan, pada bahan yang sama, berat) dengan <i>k</i>³. Inilah <b>hukum kuadrat–kubik</b>. Gambar memperbesar maket padat rekaan ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm seberat ${Q.kg} kg sebesar ×${K}:</p>
      ${scaleTable}
      <p>Jadi tinggi ${K} kali lipat berarti permukaan ${K * K} kali lebih banyak untuk diamplas, dicat, atau diberi patina dan berat ${n0(K ** 3)} kali lipat yang harus ditopang. Kaki tipis yang menopang maket tidak akan menopang monumen: berat tumbuh ${n0(K ** 3)} sementara penampang kaki, yang menopang, hanya tumbuh ${K * K}. Karya besar dikeruk, dibangun di atas rangka, atau dirancang ulang, bukan sekadar diperbesar.</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "Maket diperbesar ×10",
  },
  {
    kicker: '2.6', title: "Keseimbangan visual", sub: "simetris, asimetris, dan radial",
    body: `
      <p class="lede"><b>Keseimbangan (balance)</b> adalah kesan seimbang di antara bagian-bagian: tidak ada sisi yang tampak lebih berat daripada yang lain. Dalam 3-D ia visual sekaligus fisik; halaman ini membahas yang visual.</p>
      <p>Dalam gambar, ketujuh wujud yang sama menata ulang diri mengelilingi sumbu biru:</p>
      <ul>
        <li>Keseimbangan <b>simetris</b> (formal): ${M.BAL[0].text}. Stabil, tenang, formal.</li>
        <li>Keseimbangan <b>asimetris</b> (informal): ${M.BAL[1].text}. Di sini wujud merah besar berada dekat sumbu di satu sisi dan beberapa wujud kecil lebih jauh di sisi lain: bobot besar dekat pusat menyeimbangkan bobot kecil yang jauh darinya, seperti jungkat-jungkit.</li>
        <li>Keseimbangan <b>radial</b>: ${M.BAL[2].text}, seperti jari-jari roda atau kelopak. Dalam patung bulat ia terbaca sama dari banyak sisi.</li>
      </ul>
      <p><b>Bobot visual</b> bukan hanya ukuran. Sebuah bagian tampak lebih berat jika lebih gelap, warnanya lebih jenuh, lebih padat, lebih bertekstur, lebih rumit, atau terisolasi. Wujud merah kecil bisa menyeimbangkan wujud pucat yang besar.</p>
      <p>Patung punya keseimbangan dari setiap sisi. Putar karya (atau berjalanlah mengelilinginya) dan periksa tiap pandangan.</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "Tujuh wujud, tiga keseimbangan",
  },
  {
    kicker: '2.7', title: "Keseimbangan fisik: mobile", sub: "berat kali jarak, di kedua sisi",
    body: `
      <p class="lede">Patung gantung seimbang ketika efek putar beban di satu sisi sama dengan efek putar di sisi lain. Setiap efek putar (<b>torsi</b>) adalah berat × jarak dari titik gantung.</p>
      <p>Dalam gambar (berat rekaan), beban biru ${MB.m1} g tergantung ${MB.d1} cm di kiri poros. Beban merah ${MB.m2} g mulai ${MB.from} cm di kanan dan bergeser ke luar:</p>
      <ul>
        <li>kiri: ${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm;</li>
        <li>kanan pada ${MB.from} cm: ${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm, terlalu kecil, dan balok miring ke kiri;</li>
        <li>kanan pada ${n0(M.MOB_BAL)} cm: ${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm, dan balok menggantung datar.</li>
      </ul>
      <p>Aturannya: <i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂, jadi titik seimbangnya <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂. Bagian yang lebih ringan harus lebih jauh; bagian yang tiga kali lebih ringan duduk tiga kali lebih jauh. Mobile bertingkat diseimbangkan dari bawah ke atas: setiap balok bawah, beserta semua yang tergantung padanya, menjadi satu beban pada balok di atasnya.</p>
      <p>Keseimbangan fisik juga keseimbangan asimetris yang dibuat harfiah: mobile dalam gambar berat sebelah namun datar.</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "Torsi sama, balok datar",
  },
  {
    kicker: '2.8', title: "Pusat massa di atas alas", sub: "mengapa karya berdiri tegak, atau terguling",
    body: `
      <p class="lede">Patung yang berdiri bebas tetap tegak selama <b>pusat massa</b>-nya, titik tempat seluruh beratnya dapat dianggap bekerja, berada di atas alasnya. Begitu ia melewati tepi alas, karya itu terguling.</p>
      <p>Dalam gambar (massa rekaan), tiang ${T.post} kg berdiri pada alas selebar ${2 * T.edge} cm, tepat di tengahnya. Lengan merah, ${T.perCm} kg per cm, tumbuh ke kanan dari puncak. Titik biru adalah pusat massa, dengan tali unting dijatuhkan ke lantai. Jaraknya dari garis tengah adalah rata-rata posisi bagian-bagian yang dibobot massanya:</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>lengan ${T.from} cm: <i>x</i> = ${comAt(T.from)} cm, jauh di dalam tepi ${T.edge} cm;</li>
        <li>lengan ${n0(MIDL)} cm: <i>x</i> = ${comAt(MIDL)} cm, masih berdiri;</li>
        <li>lengan ${n0(M.TIP_L)} cm: <i>x</i> = ${comAt(M.TIP_L)} cm, tepat di atas tepi. Lebih panjang lagi dan ia terguling.</li>
      </ul>
      <p>Perbaikan di studio, semuanya menggeser pusat massa kembali ke atas alas atau melebarkan alas di bawahnya: alas lebih lebar atau lebih berat, pemberat di sisi berlawanan, bahan lebih berat di bawah dan lebih ringan di atas, jangkar tersembunyi yang dibaut ke lantai.</p>
      <p>Kantilever yang tampak mustahil adalah efek visual yang kuat justru karena penonton merasakan di mana beratnya berada.</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "Pusat massa mencapai tepi",
  },
  {
    kicker: '2.9', title: "Penekanan dan kontras", sub: "titik fokus, dan apa yang membuatnya",
    body: `
      <p class="lede"><b>Penekanan (emphasis)</b> membuat satu bagian dominan: titik fokus yang pertama dituju mata. <b>Kontras (contrast)</b> adalah perbedaan kuat antarbagian, dan merupakan cara yang lazim untuk menciptakan penekanan.</p>
      <p>Dalam gambar, ${M.FIELD.n * M.FIELD.n} kubus identik tidak memberi mata tempat beristirahat. Lalu satu kubus berubah, satu kontras pada satu waktu:</p>
      <ul>
        <li><b>warna</b>: ia menjadi merah, dan sudah menjadi titik fokus;</li>
        <li><b>ukuran</b>: ia membesar ×${M.SIZE_K};</li>
        <li><b>bentuk</b>: ia menjadi bola di antara kubus.</li>
      </ul>
      <p>Setiap kontras tambahan memperkuat penekanan. Kontras lain dalam 3-D: nilai gelap-terang (terang dan gelap), tekstur (mengilap dan kasar), bahan (kaca dan batu), opasitas dan transparansi, massa dan rongga, diam dan gerak. Penempatan juga menciptakan penekanan: bagian tertinggi, paling tengah, atau paling terpencil menarik mata.</p>
      <p>Satu titik fokus itu jelas; beberapa yang bersaing saling meniadakan. Putuskan apa yang harus dilihat penonton pertama kali, lalu biarkan yang lain mendukungnya.</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "Satu kubus di antara dua puluh lima",
  },
  {
    kicker: '2.10', title: "Koneksi", sub: "bagaimana bagian-bagian bersambung dan berkaitan",
    body: `
      <p class="lede"><b>Hubungan (connection)</b> adalah cara bagian-bagian karya bersambung atau berkaitan: secara fisik, tempat mereka bertemu, dan secara visual, tempat mata menghubungkannya.</p>
      <p>Dalam gambar, sebuah batang dan sebuah balok biru berhubungan dengan empat cara bergiliran; merah menandai hubungannya:</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>Masing-masing berkata hal berbeda. Celah dengan tepi sejajar tegang dan ringan; bersentuhan adalah pertemuan; saling menembus menjadikan dua wujud satu; jembatan menambah unsur ketiga yang sendirinya bisa membawa makna.</p>
      <p>Sambungan adalah bagian dari karya. Las yang terlihat, ikatan, pasak, atau ceruk adalah keputusan yang dibaca penonton; yang tersembunyi membuat bagian-bagian tampak tumbuh menyatu. Rubrik menilai gagasan terkait, ‘Visual Relationships: connections between the visual components included in a student’s works of art and design’ (CED, rubric terminology), yang pada tingkat terkuatnya mereka sebut sintesis.</p>
      <p>Bagaimana sambungan dibuat sebenarnya (ceruk, lidah, tumpang, pasak, lem, las) ada di Bab 3.</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "Sejajar, bersentuhan, saling menembus, dijembatani",
  },
  {
    kicker: '2.11', title: "Jukstaposisi", sub: "hal tak serupa, berdampingan",
    body: `
      <p class="lede"><b>Jukstaposisi (juxtaposition)</b> adalah menempatkan hal-hal berbeda berdampingan sehingga perbedaannya sendiri menjadi pokok. Masing-masing membuat yang lain lebih terlihat.</p>
      <p>Dalam gambar, kubus merah berdiri di samping, bergiliran:</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>Dua kubus hanya sedikit berkata satu sama lain. Kubus di samping massa lunak membuat kubus tampak lebih keras dan massa lebih lunak. Buat kubus kecil dan massa tampak lebih besar daripada kenyataannya.</p>
      <p>Jukstaposisi yang lazim dalam karya 3-D: geometris dan organik, kasar dan mengilap, berat dan ringan, alami dan buatan pabrik, lama dan baru, benda temuan dan benda buatan, bahan lunak dalam wujud keras. Jukstaposisi berbeda dari kontras dalam penekanannya: kontras membuat satu bagian menonjol; jukstaposisi menempatkan dua hal dalam percakapan, dan maknanya datang dari pasangannya.</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "Apa yang berdiri di samping apa",
  },
  {
    kicker: '2.12', title: "Hierarki", sub: "urutan kepentingan",
    body: `
      <p class="lede"><b>Hierarki (hierarchy)</b> memeringkat bagian-bagian: mana yang dilihat penonton pertama, kedua, dan terakhir. Penekanan memilih satu titik fokus; hierarki mengurutkan semuanya.</p>
      <p>Dalam gambar, tiga tingkat naik menurut urutan mata membacanya:</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>Alat hierarki adalah prinsip lain: skala (lebih besar berperingkat lebih tinggi), posisi (lebih tinggi, di tengah, dinaikkan pada anak tangga, lebih dekat ke depan), kontras (wujud merah), isolasi, dan detail (bagian yang paling dikerjakan berperingkat tertinggi). Anak tangga di bawah wujud dominan bekerja seperti alas kecil: mengangkat sesuatu berarti ia penting.</p>
      <p>Periksa hierarki sebuah karya dengan bertanya kepada teman sekelas ke mana mereka melihat pertama, kedua, dan ketiga. Jika jawabannya bukan urutan yang kamu maksudkan, ubah ukuran, posisi, atau kontras bagian-bagiannya.</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "Dominan, subdominan, subordinat",
  },
  {
    kicker: '2.13', title: "Tiga belas prinsip, sebagai bukti", sub: "apa yang dicari baris D dan kriteria B",
    body: `
      <p class="lede">Prinsip adalah kosakata untuk keputusan. Portofolio menilai keputusan itu, sebagai bukti visual dalam karya.</p>
      ${sumTable}
      ${q("Making work that shows visual evidence of skills is a goal of the AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing portfolios.", 'CED')}
      <p>Sustained Investigation baris D, ${pc(M.ROW_D.weight)} dari bagian itu, memakai aturan keputusan berikut:</p>
      ${q("Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.", "CED, Sustained Investigation rubric, row D")}
      <p>Gambar menyinari tiap prinsip bergiliran. Di studio, pilih beberapa prinsip untuk sengaja ditonjolkan dalam tiap karya, dan foto karya agar buktinya terlihat.</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "Tiga belas prinsip",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "Alas: dasar tempat karya berdiri, dan bagian dari penyajian karya.", facts: () => [["wujud di atasnya", `${M.COMPOSE.parts}`]] },
  col: { text: "Kolom: tertinggi, merah, di satu ujung. Penekanan, lewat ukuran, warna, dan posisi sekaligus.", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "Tiga kubus sama pada jarak sama: pengulangan, dan irama teratur.", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "Bidang yang bertumpu di atas kubus, menopang bola: keseimbangan komposisi.", facts: () => [['principle', 'balance']] },
  ball: { text: "Bola: wujud bulat di antara yang lurus, dan beban di ujung bidang.", facts: () => [['principle', "keseimbangan, kontras"]] },
  units: { text: "Sembilan unit pada satu kisi. Tinggi dan sudutnya bervariasi; kisi menyatukannya sampai ia dirusak.", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "Unit paling bervariasi: tertinggi dan paling berputar. Variasi paling kuat di sini.", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))} (dasar ${f1(M.UNITY.base)})`]] },
  caps: { text: "Tutup bersama: satu unsur yang dimiliki setiap unit. Selama ia ada, unit-unit yang bervariasi tetap terbaca sebagai satu karya.", facts: s => [['now', unity(s)]] },
  fins: { text: "Dua belas sirip: satu unit, diulang. Tinggi dan jarak antarunitnya menentukan irama.", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "Ketukan: tempat mata saat bergerak menyusuri deretan.", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "Jarak antarunit: ruang kosong di antara unit, sama pentingnya bagi irama seperti sirip.", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["celah pertama", f2(l[1].x - l[0].x)], ["celah terakhir", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `Baling-baling: gerak nyata. Karya kinetik bergerak secara fisik, di sini satu putaran tiap ${M.VANE_T} detik.`, facts: () => [["satu putaran", `${M.VANE_T} s`], ['kind', "nyata (kinetik)"]] },
  spiral: { text: "Jalur spiral: gerak semu. Tidak ada yang bergerak, tetapi lengkungnya membawa mata naik dan berputar.", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "Balok: satu lebar, empat tinggi. Proporsi adalah rasio, bukan ukuran.", facts: s => [["tinggi : lebar", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "Kubus selebar sama: acuan 1 : 1.", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "Maket yang diperbesar. Panjang tumbuh dengan k, permukaan dengan k², volume dan berat dengan k³.", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `Maket: studi padat rekaan, ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm.`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "Penonton: tubuh yang menjadi ukuran bagi setiap karya.", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "Enam wujud yang lebih kecil, ditata ulang mengelilingi sumbu.", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "Wujud terbesar: bagian yang tampak terberat, yang diseimbangkan oleh yang lain.", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "Sumbu keseimbangan: garis yang menjadi pusat keseimbangan bobot visual.", facts: () => [['kinds', "simetris, asimetris, radial"]] },
  beam: { text: "Balok tergantung pada satu poros. Ia datar ketika torsi di kedua sisi sama.", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `Beban tetap, ${MB.m1} g rekaan pada ${MB.d1} cm.`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "Beban geser: lebih ringan, jadi harus tergantung lebih jauh.", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["seimbang pada", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "Tiang dan alasnya. Tepi alas adalah batas yang tidak boleh dilewati pusat massa.", facts: () => [['post', `${T.post} kg`], ["tepi alas", `${T.edge} cm dari tengah`]] },
  arm: { text: "Lengan, tumbuh ke luar dan membawa pusat massa bersamanya.", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "Pusat massa, dengan tali untingnya. Di atas alas, karya berdiri; melewati tepi, ia terguling.", facts: s => [["dari tengah", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["terguling melewati", `lengan ${n0(M.TIP_L)} cm`]] },
  field: { text: "Bidang kubus: kubus identik, tanpa kontras, tanpa titik fokus.", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "Titik fokus: satu kubus yang berbeda, lewat warna, lalu ukuran, lalu bentuk.", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "Batang: bagian yang bergerak menemui balok.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "Balok: bagian kedua.", facts: () => [["cara berhubungan", `${M.JOINS.length}`]] },
  joint: { text: "Hubungan: sambungan tempat bagian-bagian bersentuhan atau saling menembus, bentangan tempat keduanya dijembatani.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "Kubus: geometris. Di samping massa organik ia tampak lebih keras dan lebih tepat.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "Massa organik: tak beraturan dan membulat, kebalikan kubus.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "Wujud dominan: terbesar, terangkat, di tengah, dan merah. Terlihat pertama.", facts: () => [['level', "1 dari 3"]] },
  subdominant: { text: "Wujud subdominan: berukuran sedang, di samping yang dominan. Terlihat kedua.", facts: () => [['level', "2 dari 3"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "Wujud subordinat: kecil, rendah, di tepi. Terlihat terakhir.", facts: () => [['level', "3 dari 3"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "Tiga belas prinsip menurut urutan CED.", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "Prinsip yang kini disinari.", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["apa itu", p.gloss], ["dalam 3-D", p.how]]; } },
};
