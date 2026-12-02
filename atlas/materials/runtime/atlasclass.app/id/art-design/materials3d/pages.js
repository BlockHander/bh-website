// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>proses</th><th>apa yang dilakukannya</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>sambungan</th><th>apa yang menahannya</th><th>bisa dilepas?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>metode</th><th>cara</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>tahap</th><th>keadaan tanah liat</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Bahan dan proses", sub: "memodel, memahat, mengecor, dan merakit",
    body: `
      <p class="lede">Setiap karya 3-D dibuat dari sesuatu, dibuat dengan cara tertentu, dan dibuat tentang sesuatu. CED menyebut ketiga komponen itu dan memakainya di setiap halaman portofolio.</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>Dalam gambar, empat meja kerja membuat wujud dengan empat cara berbeda. Hampir setiap proses seni patung termasuk salah satu keluarga ini, atau menggabungkannya:</p>
      ${famTable}
      <p>Portofolio menerima hampir semua bahan: “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” Bab ini berjalan dari meja ke meja: apa yang dilakukan tiap proses pada bahan, apa yang dimungkinkannya bagi wujud, dan cara menamainya dengan tepat dalam kolom tertulis, tempat setiap gambar Selected Works meminta <b>materials</b> (${M.SW.materials} karakter) dan <b>processes</b> (${M.SW.processes}).</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "Empat cara membuat wujud",
  },
  {
    kicker: '3.1', title: "Aditif: memodel", sub: "membangun wujud dari bahan lunak",
    body: `
      <p class="lede">Proses <b>aditif</b> membuat wujud dengan menambah bahan: menekan tanah liat, menumpuk lilin, menyusun, menimbun.</p>
      <p>Dalam gambar, ${M.ADD.n} gumpalan tanah liat ditekan satu per satu, berupa cincin-cincin dari kaki ke atas, dan masing-masing didorong sedikit lebih pipih saat bergabung dengan massa. Itulah <b>memodel</b>: mengerjakan bahan lunak yang lentur dengan tangan dan alat (kawat gelung, rusuk, alat model kayu).</p>
      <ul>
        <li><b>Bahan memodel</b>: tanah liat berbahan air, tanah liat berbahan minyak (plastisin) yang tidak pernah mengering, lilin, papier-mâché, gips yang ditumpuk di atas struktur.</li>
        <li><b>Mengapa memilihnya</b>: kamu selalu bisa menambah, mengambil kembali, dan berubah pikiran. Memodel cocok untuk eksperimen dan revisi: wujud bisa didorong, dipotong, dan dibangun ulang berkali-kali.</li>
        <li><b>Apa yang ditinggalkannya</b>: bekas alat dan sidik jari adalah tekstur nyata. Pertahankan atau haluskan dengan sengaja.</li>
      </ul>
      <p>Memodel sering menjadi langkah pertama proses lain: model tanah liat bisa menjadi <b>positif</b> untuk cetakan (lihat mengecor, di bawah), atau maket (studi kecil) untuk karya besar dari bahan lain.</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "Dibangun, gumpal demi gumpal",
  },
  {
    kicker: '3.2', title: "Subtraktif: memahat", sub: "membuang bahan hingga tersisa wujud",
    body: `
      <p class="lede">Proses <b>subtraktif</b> membuat wujud dengan mengambil bahan: memahat batu atau kayu, memotong busa, mengikir, menggerinda, mengamplas.</p>
      <p>Dalam gambar, balok berisi ${M.BLOCK_N} kubus mewakili batu. Pemahat bekerja dari luar ke dalam, dan setiap serpihan (merah) jatuh. Wujudnya adalah yang tersisa: ${M.KEPT} kubus. ${M.REMOVED} dari ${M.BLOCK_N}, yaitu ${pc(M.REMOVED_SHARE)} dari balok, berakhir di lantai.</p>
      <ul>
        <li><b>Bahan pahat</b>: batu sabun, alabaster, batu kapur, marmer; kayu; balok gips; busa; lilin padat.</li>
        <li><b>Tidak bisa dibatalkan.</b> Sekali dipotong, permanen, jadi pemahat merencanakan: gambar di setiap sisi balok, model untuk ditiru, membentuk kasar massa besar sebelum detail apa pun.</li>
        <li><b>Balok membatasi wujud.</b> Wujud tidak bisa lebih besar dari balok, dan bagian tipis yang menjulur mudah patah, jadi karya pahat cenderung berupa massa padat.</li>
        <li><b>Mesin juga memahat</b>: router atau mesin frais CNC membuang bahan menurut jalur komputer. Tetap subtraktif.</li>
      </ul>
      <p>Bandingkan kedua meja: memodel cocok untuk revisi, memahat menghargai perencanaan. Keduanya bisa menunjukkan latihan, eksperimen, dan revisi dalam Sustained Investigation; memahat menunjukkannya lewat uji coba pada balok sisa dan gambar sebelum memotong.</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "Semua yang bukan wujudnya",
  },
  {
    kicker: '3.3', title: "Konstruksi dan perakitan", sub: "menyambung bagian: ceruk, lidah, tumpang, pasak, lem, las",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "Enam cara menyambung dua bagian",
  },
  {
    kicker: '3.4', title: "Mengecor dan cetakan", sub: "positif, negatif, penuangan, hasil cor",
    body: `
      <p class="lede"><b>Mengecor</b> menyalin wujud dalam bahan baru: cetakan dibuat di sekeliling model asli, dan cairan yang dituangkan ke dalamnya mengeras dengan bentuk model itu.</p>
      <p>Dalam gambar, <b>positif</b> tanah liat (aslinya) berdiri di meja. Dua paruh cetakan (biru) terbentuk di sekelilingnya: cetakan adalah <b>negatif</b>, rongga berbentuk wujud itu. Cetakan dibuka, aslinya dikeluarkan dan disisihkan, lalu cetakan menutup lagi pada rongganya yang kosong. Bahan cair dituang (merah), mengeras, dan cetakan terbuka memperlihatkan <b>hasil cor (cast)</b>.</p>
      <ul>
        <li><b>Bahan cetakan</b>: gips, karet silikon, alginat; untuk logam, investment tahan panas atau pasir.</li>
        <li><b>Bahan cor</b>: gips, beton, resin, lilin, slip (tanah liat cair), dan logam seperti perunggu dan aluminium, dituang dalam keadaan cair di pengecoran.</li>
        <li><b>Cetakan dua bagian</b> memungkinkan wujud berlekuk keluar tanpa merusak cetakan; wujud dengan cekungan dalam butuh lebih banyak bagian atau cetakan lentur.</li>
        <li><b>Satu cetakan, banyak hasil cor</b>: cetakan yang bisa dipakai ulang menghasilkan edisi salinan, atau sekumpulan unit berulang untuk dirakit.</li>
        <li><b>Pengecoran lilin hilang</b>: positif lilin ditutupi investment, lilinnya dilelehkan keluar, dan logam cair mengisi ruang yang ditinggalkannya.</li>
      </ul>
      <p>Mengecor mengubah satu bahan menjadi bahan lain: gagasan bisa tinggal dalam perubahan itu (benda lunak yang dicor keras, benda yang dicor dalam es yang mencair).</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "Positif, negatif, hasil cor",
  },
  {
    kicker: '3.5', title: "Rangka dan struktur", sub: "apa yang menopang massa",
    body: `
      <p class="lede"><b>Rangka (armature)</b> adalah kerangka dalam, biasanya kawat, batang, atau kayu pada alas, yang menopang bahan lunak selagi kamu memodelnya.</p>
      <p>Dalam gambar, kawat (merah) naik dari alas, bercabang ke tempat wujud akan menjangkau, dan tanah liat (digambar tembus pandang) ditekan di atasnya sampai kawat terkubur. Tanpa kawat, lengan-lengan yang menjangkau itu akan melorot atau patah oleh beratnya sendiri.</p>
      <ul>
        <li><b>Massa butuh penopang.</b> Bahan lunak hanya mampu menahan jangkauan pendek sendirian; rangka memungkinkan wujud menjulur, miring, atau berimbang pada titik sempit.</li>
        <li><b>Bahan rangka</b>: kawat rangka aluminium (lunak, mudah ditekuk), batang baja, kayu, kawat ayam, koran atau foil yang diremas untuk mengisi bagian dalam dan menghemat bahan.</li>
        <li><b>Tanah liat yang akan dibakar</b> tidak boleh menyimpan rangka logam di dalam: bangun berongga, atau bangun di atas rangka yang bisa dilepas dan keluarkan sebelum tanah liat mengering.</li>
        <li><b>Struktur tanpa rangka</b>: wujud bisa berdiri oleh bentuknya sendiri: lipatan dan rusuk mengeraskan bidang, alas lebar merendahkan pusat massa, segitiga mencegah rangka goyah.</li>
      </ul>
      <p>Struktur adalah keterampilan 3-D tersendiri: unsur CED mencakup <b>massa</b> dan <b>ruang terisi/ruang kosong</b>, dan wujud yang menjangkau ruang adalah masalah struktur yang kamu pecahkan.</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "Kerangka untuk tanah liat",
  },
  {
    kicker: '3.6', title: "Keramik: membangun dengan tanah liat", sub: "cubit, lilit, lempeng, dan roda putar",
    body: `
      <p class="lede">Keramik membentuk tanah liat lalu membakarnya agar permanen. Empat cara membangun wujud:</p>
      ${handTable}
      <p>Dalam gambar, ${M.COIL.n} lilitan ditumpuk di atas meja putar, melebar lalu menyempit membentuk pot, kemudian dihaluskan menjadi satu dinding, di dalam dan luar. Dinding lilit juga bisa dibiarkan tidak dihaluskan, menampilkan lilitan sebagai tekstur dan irama.</p>
      <ul>
        <li><b>Menyambung tanah liat dengan tanah liat</b>: gores kedua permukaan (scoring) dan tambahkan slip (tanah liat yang diencerkan air), lalu tekan bersama. Sambungan yang tidak digores dan diberi slip cenderung retak saat tanah liat mengering.</li>
        <li><b>Leather-hard</b>: tanah liat setengah kering, cukup kokoh mempertahankan bentuk dan masih bisa dipahat, dipangkas, dan disambung.</li>
        <li><b>Wedging</b> meremas tanah liat hingga kekentalannya seragam dan mengeluarkan kantung udara sebelum membangun.</li>
        <li><b>Dinding merata</b>: bagian tebal dan tipis mengering dan terbakar dengan laju berbeda, jadi gumpalan padat dikeruk hingga tebalnya merata sebelum dibakar.</li>
      </ul>
      <p>Keramik menggabungkan proses: wujud hasil putaran bisa dipotong, diubah, dipahat, ditambah dengan teknik lempeng, atau dirakit dengan yang lain.</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "Pot lilit",
  },
  {
    kicker: '3.7', title: "Keramik: pengeringan, pembakaran, dan penyusutan", sub: "greenware, bisque, glasir; setiap panjang menyusut",
    body: `
      <p class="lede">Tanah liat menyusut saat mengering dan sekali lagi saat dibakar, jadi karya keluar dari tungku lebih kecil daripada saat kamu membuatnya.</p>
      ${fireTable}
      <p>Dalam gambar, satu pot melewati keempat tahap di samping garis samar ukurannya saat dibuat. Ia menyusut sebesar <b>${pc(M.SHRINK)}</b> ke segala arah. ${pc(M.SHRINK)} adalah total yang umum untuk tanah liat stoneware: setiap jenis tanah liat punya angkanya sendiri, yang dicantumkan pemasok, dan berbeda menurut tanah liatnya serta suhu pembakaran.</p>
      <ul>
        <li><b>Setiap panjang</b> dikalikan 1 − ${M.SHRINK} = ${M.LIN}: pot yang dibuat setinggi ${M.POT.h} inci keluar setinggi ${f1(M.POT_FIRED)} inci.</li>
        <li><b>Volume</b> berskala pangkat tiga: ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}, jadi pot memuat sekitar ${pc(M.VOL_LOSS)} lebih sedikit.</li>
        <li><b>Untuk mencapai ukuran tertentu</b>, bagilah: agar akhirnya ${M.TARGET} inci, buat setinggi ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} inci saat basah. (Bukan ${M.TARGET} × ${1 + M.SHRINK}, yang memberi ${f1(M.TARGET * (1 + M.SHRINK))} inci saat basah dan pot di bawah ${M.TARGET} inci setelah dibakar.)</li>
      </ul>
      <p>Ukuran dalam portofolio (tinggi × lebar × kedalaman, dalam inci) adalah ukuran karya jadi, setelah dibakar.</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "Setiap panjang menyusut",
  },
  {
    kicker: '3.8', title: "Serat dan patung lunak", sub: "menenun, menyimpul, menjahit, mengisi",
    body: `
      <p class="lede">Proses serat membangun wujud dari benang, benang rajut, kain, tali, kertas, atau felt, bahan yang lentur dan bisa menggantung, jatuh melipat, dilipat, dan meregang.</p>
      <p>Dalam gambar, alat tenun bingkai menahan ${M.WEAVE.warp} benang <b>lungsin (warp)</b> tegang (biru). <b>Pakan (weft)</b> (merah) menyilang baris demi baris, di atas satu dan di bawah yang berikutnya, dan tiap baris baru lewat di bawah tempat baris sebelumnya lewat di atas, yang mengunci kain. ${M.WEAVE.rows} baris membentuk selajur tenunan.</p>
      <ul>
        <li><b>Proses serat</b>: menenun, menyimpul dan makrame, merajut dan menganyam kait, membuat felt, melilit dan menganyam keranjang, menjahit, membuat quilt, mencelup.</li>
        <li><b>Patung lunak</b> menjahit kain menjadi wujud dan mengisinya (isian, busa, pasir). Wujudnya berubah menurut cara digantung, ditumpuk, atau ditangani.</li>
        <li><b>Unsur yang diperlihatkan serat</b>: <b>tekstur</b> nyata, <b>lapisan</b>, <b>opasitas dan transparansi</b> (anyaman jarang meloloskan cahaya), <b>garis</b> di ruang (benang adalah garis), dan <b>waktu</b> saat ia bergerak atau melorot.</li>
      </ul>
      <p>CED mendaftar “3-D fabric/fiber arts” di antara karya yang boleh diserahkan. Gravitasi adalah rangka bagi seniman serat: cara wujud lunak menggantung adalah keputusan, jadi foto sesuai cara kamu ingin ia menggantung.</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "Atas, bawah",
  },
  {
    kicker: '3.9', title: "Benda temuan dan asemblase", sub: "benda sehari-hari yang dijadikan karya",
    body: `
      <p class="lede"><b>Asemblase (assemblage)</b> adalah karya 3-D yang dibangun dari benda temuan: benda yang tidak dibuat sebagai seni, dikumpulkan dan disambung menjadi wujud baru.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making. Researching materials, processes, and ideas that diverse thinkers and makers use can inform artists’ and designers’ selections.", 'CED')}
      <p>Dalam gambar, ${M.FOUND.length} benda tergeletak berserakan di lantai (papan peti, kaleng, tutup, bola, sisa pipa, corong, cincin karet). Satu per satu mereka naik ke alas dan menumpuk menjadi satu wujud, dan kawat merah mengikat sambungannya.</p>
      <ul>
        <li><b>Benda temuan membawa makna</b>: untuk apa ia dulu dipakai, dari mana asalnya, seberapa aus. Sejarah itu menjadi bagian dari gagasan.</li>
        <li><b>Transformasi adalah intinya.</b> Memilih, memotong, menggabungkan, menyambung, mengecat, dan menempatkan mengubah benda menjadi karya; kolom proses harus menyebut apa yang kamu lakukan pada benda itu.</li>
        <li><b>Karya orang lain bukan benda temuan.</b> Setiap pemakaian foto, gambar, atau karya yang sudah ada harus dicantumkan sumbernya dan “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "Ditemukan, lalu dirakit",
  },
  {
    kicker: '3.10', title: "Fabrikasi digital", sub: "pencetakan 3-D, pemotongan laser, dan kolom Digital Tools",
    body: `
      <p class="lede">Fabrikasi digital membuat wujud fisik dari berkas komputer. Ia bisa aditif (printer 3-D) atau subtraktif (pemotong laser, router CNC).</p>
      <p>Dalam gambar, nosel printer (biru) menelusuri kontur tiap lapisan dengan plastik cair, dan wujud naik satu lapisan demi satu. Pada tinggi lapisan umum ${M.PRINT.layer} mm, cetakan setinggi ${M.PRINT.h} mm membutuhkan ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} lapisan; pada ${M.PRINT.fine} mm, ${M.LAYERS_FINE}: lapisan yang lebih halus menampakkan lebih sedikit tangga, tetapi pencetakan lebih lama. Gambar menggambar ${M.PRINT.drawn} irisan, masing-masing mewakili ${M.PER_DRAWN} lapisan.</p>
      <ul>
        <li><b>Pencetakan 3-D</b> (di sini, printer filamen) melelehkan plastik seperti PLA dan membangun lapisan; garis lapisan adalah tekstur yang bisa dipertahankan, diamplas, atau dicat.</li>
        <li><b>Pemotongan laser</b> memotong lembaran datar (karton, kayu lapis, akrilik) sepanjang garis gambar; bagian-bagiannya lalu dirakit, sering dengan sambungan ceruk dan lidah.</li>
        <li><b>Berkasnya bukan karyanya.</b> Portofolio menilai apa yang kamu buat dan foto: keputusan pemodelan, uji coba, perakitan, penyelesaian akhir.</li>
      </ul>
      <p>Setiap gambar punya kolom <b>Digital Tools</b> (${M.SW.digital} karakter, di kedua bagian): sebutkan perangkat lunak dan mesinnya, dan apa yang kamu lakukan dengannya (“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”). Menurut terminologi rubrik, AI bukan bahan: “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "Lapisan demi lapisan",
  },
  {
    kicker: '3.11', title: "Sifat bawaan dan sifat tafsiran", sub: "apa bahan itu, dan apa maknanya",
    body: `
      <p class="lede">Memilih bahan berarti memilih dua hal sekaligus: sifat fisiknya dan asosiasinya.</p>
      ${q("Selecting materials, processes, and ideas to investigate may be intentional, based on experiences, interests, and availability of materials and tools. Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>Dalam gambar, satu balok kayu lapuk (merah) berpindah dari tumpukan kayu ke alas dengan kartu label. Sifat <b>bawaan</b>-nya ikut bersamanya: ${M.INHERENT.join(', ')}. Yang berubah adalah cara membacanya (biru): kayu bangunan di tumpukan, patung di atas alas. Konteks mengubah sifat <b>tafsiran</b>.</p>
      <ul>
        <li><b>Bawaan (inherent)</b> (teramati, fisik): berat, kekerasan, kelenturan, transparansi, warna, permukaan, bagaimana ia menerima potongan atau las.</li>
        <li><b>Tafsiran (interpreted)</b> (ditentukan konteks): apa yang diasosiasikan dengan bahan itu, sejarahnya, harganya, maknanya dalam suatu budaya atau bagi penonton. Baja bisa terbaca sebagai industri, emas sebagai kekayaan, selimut anak sebagai kenyamanan.</li>
      </ul>
      ${q("Selecting one component to investigate can lead to questions about other components. For example, selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "Balok yang sama, dibaca dua cara",
  },
  {
    kicker: '3.12', title: "Tak berkaitan, berkaitan, tersintesis", sub: "bagaimana bahan, proses, dan gagasan menyatu",
    body: `
      <p class="lede">Tujuan kedua bagian portofolio adalah <b>sintesis</b>: karya yang bahan, proses, dan gagasannya satu keputusan.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", 'CED')}
      <p>Dalam gambar, ketiga komponen mula-mula terpisah pada satu dasar: bahan (kubus), proses (tiang biru), gagasan (bola merah). Tak berkaitan, mereka hanya duduk berdampingan. Berkaitan, garis menghubungkan mereka. Tersintesis, mereka melebur menjadi satu wujud, yang tak satu pun bagiannya bisa dicabut tanpa mengubah yang lain.</p>
      <p>Terminologi rubrik mendefinisikan sintesis sebagai “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” Dalam rubrik Selected Works, kriteria C berbunyi:</p>
      <table class="data"><tr><th>skor</th><th>hubungan visual antara bahan, proses, dan gagasan</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>Contoh rekaan: karya tentang kekeringan yang dibuat dari tanah liat yang dibiarkan tidak dibakar dan retak saat mengering. Bahan (tanah liat mentah), proses (mengering tanpa dibakar), dan gagasan (kekeringan) adalah satu hal. Gagasan yang sama dipahat pada busa dan dicat cokelat hanya berkaitan.</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "Tiga komponen, satu wujud",
  },
  {
    kicker: '3.13', title: "Menamai bahan dan proses", sub: "kata-kata yang spesifik, dalam batas karakter; ringkasan",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "Menambah, membuang, menggantikan, menyambung",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["ditahan oleh", J(k).holds], ["bisa dilepas", J(k).apart === null ? "tergantung pengencangnya" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "Dudukan memodel: meja putar, sehingga wujud bisa dikerjakan dari segala sisi.", facts: () => [['process', fam('add').name]] },
  lumps: { text: "Memodel, proses aditif: bahan lunak ditekan dan dikerjakan dengan tangan.", facts: s => [["gumpalan ditambahkan", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["bisa direvisi", "ya: tambah, kurangi, bentuk ulang"]] },
  carvebase: { text: "Meja pahat.", facts: () => [['process', fam('carve').name]] },
  form: { text: "Wujud: yang dipertahankan pemahat. Ia sudah berada di dalam balok sejak awal.", facts: () => [['kept', `${M.KEPT} dari ${M.BLOCK_N} kubus`]] },
  block: { text: "Balok, sebelum dipahat: paling besar yang bisa dicapai wujud.", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "Subtraktif: bahan dibuang, dari luar ke dalam. Satu potongan tidak bisa dibatalkan.", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["bagian dari balok", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "Meja pengecoran.", facts: () => [['process', fam('cast').name]] },
  positive: { text: "Positif: wujud asli, di sini dimodel dari tanah liat. Cetakan dibuat di sekelilingnya.", facts: () => [["disebut juga", "yang asli, pola"]] },
  mold: { text: "Cetakan, negatif: rongga berbentuk positif, dalam dua paruh agar bisa dibuka.", facts: () => [["bahan cetakan", "gips, karet silikon, alginat"]] },
  cast: { text: "Hasil cor: positif lagi, dalam bahan baru.", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["bahan cor", "gips, resin, beton, lilin, slip, logam"]] },
  jointbase: { text: "Enam sambungan pada satu meja; merah menandai apa yang menyambung.", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "Sambungan ceruk: dua celah saling mengunci, tanpa lem.", facts: jf('slot') },
  tab: { text: "Sambungan lidah: lidah menembus celah dan dilipat rata.", facts: jf('tab') },
  lap: { text: "Sambungan tumpang: dua bagian bertumpang tindih, dan tumpangannya dikunci.", facts: jf('lap') },
  pin: { text: "Sambungan pasak: dowel, paku keling, atau baut menembus kedua bagian; ia bisa membiarkan keduanya berputar.", facts: jf('pin') },
  glue: { text: "Sambungan lem: lapisan perekat merekatkan kedua muka.", facts: jf('glue') },
  weld: { text: "Las: logam dilelehkan pada sambungan sehingga kedua bagian menyatu.", facts: jf('weld') },
  armbase: { text: "Alas tempat rangka dipasang.", facts: () => [['often', "kayu lapis dengan pipa atau tiang"]] },
  armature: { text: "Rangka: kerangka kawat yang menopang tanah liat di bagian yang menjulur.", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "kawat rangka, batang, kayu, foil, kawat ayam"]] },
  clay: { text: "Tanah liat, digambar tembus pandang agar kawat terlihat. Massanyalah yang ditanggung rangka.", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "Meja putar manual: diputar dengan tangan untuk mengerjakan pot dari segala sisi.", facts: () => [['not', "roda putar pembuat tembikar; tidak untuk membentuk"]] },
  coils: { text: "Lilitan: tali tanah liat ditumpuk, digores, diberi slip, dan disambung.", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "Lilitan dihaluskan menjadi satu dinding, di dalam dan luar.", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "Rak tungku.", facts: () => [['firings', "bisque, lalu glasir"]] },
  pot: { text: "Satu pot melewati empat tahap. Setiap panjang menyusut; totalnya di sini adalah nilai umum, bukan aturan.", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} inci (${pc(M.SHRINK)} lebih kecil)`]]; } },
  ghost: { text: "Garis tepi pot saat dibuat, sebagai pembanding.", facts: () => [["volume setelah dibakar", `${pc(M.VOL)} dari aslinya`]] },
  kiln: { text: "Tungku, untuk pembakaran bisque dan glasir.", facts: () => [['bisque', "keras, berpori"], ['glaze', "lapisan seperti kaca, ukuran akhir"]] },
  loom: { text: "Alat tenun bingkai: menahan lungsin tegang selagi pakan ditenun.", facts: () => [["benang lungsin", `${M.WEAVE.warp}`]] },
  warp: { text: "Lungsin (warp): benang yang direntangkan memanjang pada alat tenun.", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "Pakan (weft): menyilang lungsin, di atas satu dan di bawah yang berikutnya, berganti tiap baris.", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "Lantai studio, tempat benda-benda dikumpulkan.", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "Alas tempat asemblase dibangun.", facts: () => [['', "alas memisahkan benda untuk dipandang"]] },
  objects: { text: "Benda temuan: benda sehari-hari, dibuat untuk tujuan lain, dipilih karena bentuk dan sejarahnya.", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "Kawat yang mengikat sambungan: dalam asemblase, cara benda disambung adalah bagian dari apa yang kamu buat.", facts: () => [['joins', "kawat, baut, lem, las"]] },
  bed: { text: "Alas cetak: lapisan pertama menempel padanya.", facts: () => [["tinggi lapisan", `${M.PRINT.layer} mm`]] },
  layers: { text: "Lapisan hasil cetak, masing-masing irisan tipis wujud yang ditelusuri nosel.", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["tiap irisan yang digambar", `${M.PER_DRAWN} layers`], ["pada 0.1 mm", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "Nosel: meletakkan plastik cair sepanjang jalur tiap lapisan.", facts: () => [['material', "filamen plastik, mis. PLA"]] },
  attrfloor: { text: "Lantai: halaman kayu di kiri, galeri di kanan.", facts: () => [['context', 'changes'], ["balok kayu", "tidak"]] },
  pile: { text: "Tumpukan kayu: di sini balok terbaca sebagai bahan bangunan.", facts: () => [["terbaca sebagai", 'lumber']] },
  attrplinth: { text: "Alas dan kartu label: konteks yang memberi tahu penonton untuk memandang.", facts: () => [["terbaca sebagai", "sebuah patung"]] },
  beam: { text: "Satu balok. Sifat bawaannya sama di mana-mana; sifat tafsirannya berubah menurut konteks.", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "Satu karya, dengan tiga komponennya.", facts: () => [['components', "bahan, proses, gagasan"]] },
  material: { text: "Bahan: “physical substances that artists and designers use”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "Proses: “physical and conceptual activities … involved with making”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "Gagasan: “concepts used to make works of art and design”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "Hubungan yang terlihat antarkomponen; sintesis memadukannya menjadi satu hasil.", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
