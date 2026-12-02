// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>proses</th><th>apa yang dilakukannya</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>sambungan</th><th>apa yang memegangnya</th><th>boleh dibuka?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>kaedah</th><th>cara</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>peringkat</th><th>keadaan tanah liat</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Bahan dan proses", sub: "pemodelan, ukiran, tuangan dan pembinaan",
    body: `
      <p class="lede">Setiap karya 3-D diperbuat daripada sesuatu, dibuat dengan cara tertentu, dan dibuat tentang sesuatu. CED menamakan tiga komponen itu dan menggunakannya pada setiap halaman portfolio.</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>Dalam rajah, empat bangku membuat form dengan empat cara berbeza. Hampir setiap proses arca tergolong dalam salah satu keluarga ini, atau menggabungkannya:</p>
      ${famTable}
      <p>Portfolio menerima hampir apa-apa bahan: “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” Bab ini mengikut bangku demi bangku: apa yang dilakukan oleh setiap proses kepada bahan, apa yang dibolehkan kepada form, dan cara menamakannya dengan tepat dalam ruangan bertulis, tempat setiap imej Selected Works meminta <b>bahan</b> (${M.SW.materials} aksara) dan <b>proses</b> (${M.SW.processes}).</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "Empat cara membuat form",
  },
  {
    kicker: '3.1', title: "Penambahan: pemodelan", sub: "membina form daripada bahan lembut",
    body: `
      <p class="lede">Proses <b>penambahan</b> membuat form dengan menambah bahan: menekan tanah liat, membina lilin, menindan, menimbun.</p>
      <p>Dalam rajah, ${M.ADD.n} gumpalan tanah liat ditekan satu demi satu, dalam gelang dari kaki ke atas, dan setiap satu ditolak sedikit lebih rata apabila bercantum dengan jisim. Itulah <b>pemodelan</b>: mengerjakan bahan lembut dan plastik dengan tangan dan alat (gelung, rib, alat pemodelan kayu).</p>
      <ul>
        <li><b>Bahan pemodelan</b>: tanah liat berasaskan air, tanah liat berasaskan minyak (plastisin) yang tidak pernah kering, lilin, papier-mâché, plaster yang dibina di atas struktur.</li>
        <li><b>Mengapa memilihnya</b>: anda sentiasa boleh menambah, mengambil semula sedikit, dan mengubah fikiran. Pemodelan sesuai untuk eksperimen dan semakan semula: form boleh ditolak, dipotong dan dibina semula berkali-kali.</li>
        <li><b>Apa yang ditinggalkannya</b>: kesan alat dan cap jari ialah tekstur sebenar. Kekalkan atau licinkannya dengan sengaja.</li>
      </ul>
      <p>Pemodelan sering menjadi langkah pertama proses lain: model tanah liat boleh menjadi <b>positif</b> untuk acuan (lihat tuangan, di bawah), atau maket (kajian kecil) untuk karya besar dalam bahan lain.</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "Dibina, gumpalan demi gumpalan",
  },
  {
    kicker: '3.2', title: "Pengurangan: ukiran", sub: "membuang bahan sehingga form tinggal",
    body: `
      <p class="lede">Proses <b>pengurangan</b> membuat form dengan membuang bahan: mengukir batu atau kayu, memotong span, mengikir, mengisar, menggosok.</p>
      <p>Dalam rajah, blok ${M.BLOCK_N} kubus mewakili batu. Pengukir bekerja dari luar ke dalam, dan setiap serpihan (merah) gugur. Form ialah apa yang tinggal: ${M.KEPT} kubus. ${M.REMOVED} daripada ${M.BLOCK_N}, ${pc(M.REMOVED_SHARE)} daripada blok, berakhir di lantai.</p>
      <ul>
        <li><b>Bahan ukiran</b>: batu sabun, alabaster, batu kapur, marmar; kayu; blok plaster; span; lilin padat.</li>
        <li><b>Ia tidak boleh dibatalkan.</b> Potongan adalah kekal, jadi pengukir merancang: lukisan pada setiap muka blok, model untuk disalin, memotong kasar jisim besar sebelum sebarang butiran.</li>
        <li><b>Blok mengehadkan form.</b> Form tidak boleh lebih besar daripada blok, dan bahagian nipis yang tersembul mudah patah, jadi karya ukiran cenderung kepada jisim padat.</li>
        <li><b>Mesin juga mengukir</b>: penghala CNC atau pengilang membuang bahan mengikut laluan komputer. Ia masih pengurangan.</li>
      </ul>
      <p>Bandingkan dua bangku: pemodelan sesuai untuk semakan semula, ukiran memberi ganjaran kepada perancangan. Kedua-duanya boleh menunjukkan latihan, eksperimen dan semakan semula dalam Sustained Investigation; ukiran menunjukkannya dalam ujian pada blok buangan dan dalam lukisan sebelum potongan.</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "Segala yang bukan form",
  },
  {
    kicker: '3.3', title: "Pembinaan dan pemasangan", sub: "menyambung bahagian: lurah, lidah, tindih, pin, gam, kimpalan",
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
    fig: "Enam cara menyambung dua bahagian",
  },
  {
    kicker: '3.4', title: "Tuangan dan acuan", sub: "positif, negatif, tuang, hasil tuangan",
    body: `
      <p class="lede"><b>Tuangan</b> menyalin form dalam bahan baharu: acuan dibuat mengelilingi karya asal, dan cecair yang dituang ke dalamnya mengeras dalam bentuk karya asal.</p>
      <p>Dalam rajah, <b>positif</b> tanah liat (karya asal) berdiri di atas meja. Dua separuh acuan (biru) terbentuk mengelilinginya: acuan ialah <b>negatif</b>, rongga dalam bentuk form. Acuan terbuka, karya asal dikeluarkan dan diketepikan, dan acuan menutup semula pada rongganya yang kosong. Bahan cecair dituang masuk (merah), mengeras, dan acuan terbuka menampakkan <b>hasil tuangan</b>.</p>
      <ul>
        <li><b>Bahan acuan</b>: plaster, getah silikon, alginat; untuk logam, investment tahan haba atau pasir.</li>
        <li><b>Bahan tuangan</b>: plaster, konkrit, resin, lilin, slip (tanah liat cecair), dan logam seperti gangsa dan aluminium, dituang dalam keadaan lebur di faundri.</li>
        <li><b>Acuan dua bahagian</b> membolehkan form berlengkung dikeluarkan tanpa memecahkan acuan; form dengan potongan dalam memerlukan lebih banyak bahagian atau acuan fleksibel.</li>
        <li><b>Satu acuan, banyak tuangan</b>: acuan boleh guna semula menghasilkan edisi salinan, atau set unit berulang untuk dipasang.</li>
        <li><b>Tuangan lilin hilang</b>: positif lilin ditutup dengan investment, lilin dilebur keluar, dan logam lebur memenuhi ruang yang ditinggalkan.</li>
      </ul>
      <p>Tuangan menukar satu bahan kepada bahan lain: idea boleh terletak pada perubahan itu (benda lembut dituang menjadi keras, objek yang dituang dalam ais yang mencair).</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "Positif, negatif, hasil tuangan",
  },
  {
    kicker: '3.5', title: "Armatur dan struktur", sub: "apa yang menyokong jisim",
    body: `
      <p class="lede"><b>Armatur</b> ialah rangka dalam, biasanya dawai, rod atau kayu pada tapak, yang menyokong bahan lembut semasa anda memodelnya.</p>
      <p>Dalam rajah, dawai (merah) naik dari tapak, bercabang di tempat form akan menjulur, dan tanah liat (dilukis lut sinar) ditekan padanya sehingga dawai tertimbus. Tanpa dawai, lengan yang menjulur itu akan melendut atau patah di bawah beratnya sendiri.</p>
      <ul>
        <li><b>Jisim memerlukan sokongan.</b> Bahan lembut hanya boleh menahan julur pendek dengan sendirinya; armatur membolehkan form menjulur, condong atau mengimbang pada titik sempit.</li>
        <li><b>Bahan armatur</b>: dawai armatur aluminium (lembut, mudah dibengkokkan), rod keluli, kayu, dawai ayam, surat khabar atau foil yang digumpal untuk memenuhkan bahagian dalam dan menjimatkan bahan.</li>
        <li><b>Tanah liat yang akan dibakar</b> tidak boleh menyimpan armatur logam di dalamnya: bina berongga, atau bina pada armatur boleh tanggal dan keluarkannya sebelum tanah liat kering.</li>
        <li><b>Struktur tanpa armatur</b>: form boleh berdiri dengan bentuknya sendiri: lipatan dan rib mengeraskan satah, tapak lebar merendahkan pusat jisim, segi tiga mengelakkan bingkai senget.</li>
      </ul>
      <p>Struktur ialah kemahiran 3-D tersendiri: unsur CED termasuk <b>jisim</b> dan <b>ruang ditempati/tidak ditempati</b>, dan form yang menjulur ke dalam ruang ialah masalah struktur yang anda selesaikan.</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "Rangka untuk tanah liat",
  },
  {
    kicker: '3.6', title: "Seramik: membina dengan tanah liat", sub: "cubit, gelung, papak dan roda",
    body: `
      <p class="lede">Seramik membentuk tanah liat kemudian membakarnya supaya kekal. Empat cara membina form:</p>
      ${handTable}
      <p>Dalam rajah, ${M.COIL.n} gelung ditindan pada roda penghias, meluas kemudian menyempit untuk membentuk pasu, kemudian dilicinkan menjadi satu dinding, di dalam dan di luar. Dinding gelung juga boleh dibiarkan tidak dilicinkan, menampakkan gelung sebagai tekstur dan irama.</p>
      <ul>
        <li><b>Menyambung tanah liat dengan tanah liat</b>: toreh kedua-dua permukaan (calarkannya) dan tambah slip (tanah liat yang dicairkan dengan air), kemudian tekan bersama. Sambungan yang tidak ditoreh dan diberi slip cenderung retak apabila tanah liat kering.</li>
        <li><b>Keras kulit</b>: tanah liat separa kering, cukup kukuh untuk mengekalkan bentuk dan masih boleh diukir, dipangkas dan disambung.</li>
        <li><b>Mengulen</b> menguli tanah liat sehingga konsistensi sekata dan mengeluarkan poket udara sebelum membina.</li>
        <li><b>Dinding sekata</b>: bahagian tebal dan nipis kering dan terbakar pada kadar berbeza, jadi gumpalan pejal dikorek berongga sehingga ketebalan sekata sebelum dibakar.</li>
      </ul>
      <p>Seramik menggabungkan proses: form yang dilontar boleh dipotong, diubah, diukir, dibina papak padanya, atau dipasang dengan yang lain.</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "Pasu gelung",
  },
  {
    kicker: '3.7', title: "Seramik: pengeringan, pembakaran dan pengecutan", sub: "tembikar mentah, bisque, glasir; setiap panjang mengecut",
    body: `
      <p class="lede">Tanah liat mengecut apabila kering dan sekali lagi apabila dibakar, jadi karya keluar dari relau lebih kecil daripada yang anda buat.</p>
      ${fireTable}
      <p>Dalam rajah, satu pasu melalui keempat-empat peringkat di sebelah garis luar samar saiznya semasa dibuat. Ia mengecut sebanyak <b>${pc(M.SHRINK)}</b> ke semua arah. ${pc(M.SHRINK)} ialah jumlah lazim bagi tanah liat stoneware: setiap jasad tanah liat mempunyai angkanya sendiri, yang disenaraikan oleh pembekal, dan ia berbeza mengikut tanah liat dan suhu pembakaran.</p>
      <ul>
        <li><b>Setiap panjang</b> didarab dengan 1 − ${M.SHRINK} = ${M.LIN}: pasu yang dibuat setinggi ${M.POT.h} in keluar ${f1(M.POT_FIRED)} in.</li>
        <li><b>Isi padu</b> berskala sebagai kubus: ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}, jadi pasu memuatkan kira-kira ${pc(M.VOL_LOSS)} kurang.</li>
        <li><b>Untuk mencapai saiz</b>, bahagi: untuk siap pada ${M.TARGET} in, buat setinggi ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in semasa basah. (Bukan ${M.TARGET} × ${1 + M.SHRINK}, yang memberi ${f1(M.TARGET * (1 + M.SHRINK))} in semasa basah dan pasu di bawah ${M.TARGET} in selepas dibakar.)</li>
      </ul>
      <p>Saiz dalam portfolio (tinggi × lebar × dalam, dalam inci) ialah saiz karya siap, selepas dibakar.</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "Setiap panjang mengecut",
  },
  {
    kicker: '3.8', title: "Gentian dan arca lembut", sub: "menenun, mengikat, menjahit, mengisi",
    body: `
      <p class="lede">Proses gentian membina form daripada benang, benang bulu, kain, tali, kertas atau felt, bahan yang fleksibel dan boleh tergantung, melorot, dilipat dan diregangkan.</p>
      <p>Dalam rajah, alat tenun bingkai memegang ${M.WEAVE.warp} benang <b>loseng</b> tegang (biru). <b>Pakan</b> (merah) merentasinya baris demi baris, di atas satu dan di bawah yang seterusnya, dan setiap baris baharu melalui di bawah tempat baris sebelumnya melalui di atas, yang mengunci kain bersama. ${M.WEAVE.rows} baris membentuk sehelai tenunan.</p>
      <ul>
        <li><b>Proses gentian</b>: menenun, mengikat dan makrame, merajut dan mengait, felting, menggelung dan menganyam bakul, menjahit, kuiltng, mewarna.</li>
        <li><b>Arca lembut</b> menjahit fabrik menjadi form dan mengisinya (sumbat, span, pasir). Formnya berubah mengikut cara ia digantung, ditimbun atau dikendalikan.</li>
        <li><b>Unsur yang dizahirkan gentian</b>: <b>tekstur</b> sebenar, <b>lapisan</b>, <b>kelegapan dan lut sinar</b> (tenunan jarang membenarkan cahaya melaluinya), <b>garisan</b> dalam ruang (benang ialah garisan), dan <b>masa</b> apabila ia bergerak atau melendut.</li>
      </ul>
      <p>CED menyenaraikan “3-D fabric/fiber arts” antara kemungkinan penyerahan. Graviti ialah armatur seniman gentian: cara form lembut tergantung ialah keputusan, jadi fotografkannya seperti yang anda maksudkan ia tergantung.</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "Atas, bawah",
  },
  {
    kicker: '3.9', title: "Objek terjumpa dan asemblaj", sub: "benda harian dijadikan karya",
    body: `
      <p class="lede"><b>Asemblaj</b> ialah karya 3-D yang dibina daripada objek terjumpa: benda yang tidak dibuat sebagai seni, dikumpulkan dan disambung menjadi form baharu.</p>
      ${q("Menyiasat bahan, proses dan idea selain yang lazim digunakan untuk membuat seni dan reka bentuk boleh meluaskan kemungkinan untuk berfikir dan menghasilkan karya. Menyelidik bahan, proses dan idea yang digunakan oleh pemikir dan pembuat yang pelbagai boleh memaklumkan pilihan seniman dan pereka.", 'CED')}
      <p>Dalam rajah, ${M.FOUND.length} objek bertaburan di lantai (selat peti, tin, penutup, bola, potongan paip, corong, gelang getah). Satu demi satu ia naik ke plinth dan bertindan menjadi satu form, dan dawai merah mengikat sambungan.</p>
      <ul>
        <li><b>Objek terjumpa membawa makna bersamanya</b>: untuk apa ia digunakan, dari mana ia datang, betapa haus ia. Sejarah itu menjadi sebahagian daripada idea.</li>
        <li><b>Transformasi ialah intinya.</b> Memilih, memotong, menggabungkan, menyambung, mengecat dan meletakkan menukar objek menjadi karya; ruangan proses harus menyatakan apa yang anda lakukan kepadanya.</li>
        <li><b>Karya orang lain bukan objek terjumpa.</b> Sebarang penggunaan foto, imej atau karya sedia ada mesti dikreditkan dan “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "Terjumpa, kemudian dipasang",
  },
  {
    kicker: '3.10', title: "Fabrikasi digital", sub: "pencetakan 3-D, pemotongan laser, dan ruangan Digital Tools",
    body: `
      <p class="lede">Fabrikasi digital membuat form fizikal daripada fail komputer. Ia boleh bersifat penambahan (pencetak 3-D) atau pengurangan (pemotong laser, penghala CNC).</p>
      <p>Dalam rajah, muncung pencetak (biru) menjejak garis luar setiap lapisan dalam plastik cair, dan form naik satu lapisan pada satu masa. Pada ketinggian lapisan lazim ${M.PRINT.layer} mm, cetakan setinggi ${M.PRINT.h} mm mengambil ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} lapisan; pada ${M.PRINT.fine} mm, ${M.LAYERS_FINE}: lapisan lebih halus menunjukkan kurang anak tangga, tetapi cetakan mengambil masa lebih lama. Rajah melukis ${M.PRINT.drawn} keping, setiap satu mewakili ${M.PER_DRAWN} lapisan.</p>
      <ul>
        <li><b>Pencetakan 3-D</b> (di sini, pencetakan filamen) melebur plastik seperti PLA dan membina lapisan; garisan lapisan ialah tekstur yang boleh anda kekalkan, gosok atau cat.</li>
        <li><b>Pemotongan laser</b> memotong kepingan rata (kadbod, papan lapis, akrilik) mengikut garisan yang dilukis; bahagian kemudian dipasang, sering dengan sambungan lurah dan lidah.</li>
        <li><b>Fail bukan karya.</b> Portfolio menilai apa yang anda buat dan fotografkan: keputusan pemodelan, ujian, pemasangan, kemasan.</li>
      </ul>
      <p>Setiap imej mempunyai ruangan <b>Digital Tools</b> (${M.SW.digital} aksara, dalam kedua-dua bahagian): namakan perisian dan mesin, dan apa yang anda lakukan dengannya (“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”). Di bawah terminologi rubrik, AI bukan bahan: “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "Lapisan demi lapisan",
  },
  {
    kicker: '3.11', title: "Sifat sedia ada dan sifat ditafsirkan", sub: "apa bahan itu, dan apa maknanya",
    body: `
      <p class="lede">Memilih bahan ialah memilih dua perkara serentak: sifat fizikalnya dan perkaitannya.</p>
      ${q("Memilih bahan, proses dan idea untuk disiasat boleh dilakukan dengan sengaja, berdasarkan pengalaman, minat dan ketersediaan bahan dan alat. Pemilihan boleh bersifat spontan, terbuka kepada eksperimen dan penemuan, atau strategik, tertumpu pada soalan, hipotesis atau matlamat. Seniman dan pereka mempertimbangkan sifat sedia ada (boleh diperhatikan, fizikal) dan sifat tafsiran (ditentukan oleh konteks, termasuk perspektif peribadi dan budaya seniman/pereka dan penonton).", 'CED')}
      <p>Dalam rajah, satu alang yang lusuh (merah) berpindah dari timbunan kayu ke plinth dengan kad label. Sifat <b>sedia ada</b>nya turut bersamanya: ${M.INHERENT.join(', ')}. Yang berubah ialah cara ia dibaca (biru): kayu balak dalam timbunan, arca di atas plinth. Konteks mengubah sifat <b>ditafsirkan</b>.</p>
      <ul>
        <li><b>Sedia ada</b> (boleh diperhatikan, fizikal): berat, kekerasan, kelenturan, lut sinar, warna, permukaan, cara ia menerima potongan atau kimpalan.</li>
        <li><b>Ditafsirkan</b> (ditentukan oleh konteks): apa yang dikaitkan dengan bahan itu, sejarahnya, kosnya, maknanya dalam sesuatu budaya atau kepada penonton. Keluli boleh dibaca sebagai industri, emas sebagai kekayaan, selimut kanak-kanak sebagai keselesaan.</li>
      </ul>
      ${q("Memilih satu komponen untuk disiasat boleh membawa kepada soalan tentang komponen lain. Contohnya, memilih bahan untuk disiasat boleh membawa kepada soalan tentang proses: bagaimana bahan itu boleh digunakan? dan idea: apakah konsep dan konotasi yang dikaitkan dengan bahan itu?", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "Alang yang sama, dibaca dua cara",
  },
  {
    kicker: '3.12', title: "Tidak berkaitan, berkaitan, tersintesis", sub: "bagaimana bahan, proses dan idea bersatu",
    body: `
      <p class="lede">Matlamat kedua-dua bahagian portfolio ialah <b>sintesis</b>: karya yang bahan, proses dan idea merupakan satu keputusan.</p>
      ${q("Bahan, proses dan idea yang digunakan untuk membuat karya seni atau reka bentuk mungkin tidak berkaitan secara visual atau terputus dalam sesebuah karya. Ia mungkin berkaitan atau bersambung; atau ia mungkin tersintesis. Sintesis bahan, proses dan idea karya seni dan reka bentuk ditunjukkan oleh bukti visual penyepaduan atau percantuman komponen ini.", 'CED')}
      <p>Dalam rajah, tiga komponen bermula berasingan pada satu tapak: bahan (kubus), proses (tiang biru), idea (sfera merah). Tidak berkaitan, ia hanya duduk bersebelahan. Berkaitan, garisan menyambungkannya. Tersintesis, ia bergabung menjadi satu form, yang tiada satu pun boleh dibuang tanpa mengubah yang lain.</p>
      <p>Terminologi rubrik mentakrifkan sintesis sebagai “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” Dalam rubrik Selected Works, kriteria C berbunyi:</p>
      <table class="data"><tr><th>markah</th><th>hubungan visual antara bahan, proses dan idea</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>Contoh hipotetikal: karya tentang kemarau yang dibuat daripada tanah liat yang dibiarkan tidak dibakar dan dibenarkan retak apabila kering. Bahan (tanah liat mentah), proses (pengeringan tanpa pembakaran) dan idea (kemarau) ialah satu perkara. Idea yang sama diukir dalam span dan dicat coklat hanya berkaitan.</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "Tiga komponen, satu form",
  },
  {
    kicker: '3.13', title: "Menamakan bahan dan proses", sub: "perkataan khusus, dalam had aksara; ringkasan",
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
const jf = k => () => [["dipegang oleh", J(k).holds], ["boleh dibuka", J(k).apart === null ? "bergantung pada pengikat" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "Pemegang pemodelan: meja putar, supaya form boleh dikerjakan dari setiap sisi.", facts: () => [['process', fam('add').name]] },
  lumps: { text: "Pemodelan, proses penambahan: bahan lembut ditekan dan dikerjakan dengan tangan.", facts: s => [["gumpalan ditambah", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["boleh disemak semula", "ya: tambah, buang, bentuk semula"]] },
  carvebase: { text: "Bangku ukiran.", facts: () => [['process', fam('carve').name]] },
  form: { text: "Form: apa yang disimpan oleh pengukir. Ia berada di dalam blok sejak awal lagi.", facts: () => [['kept', `${M.KEPT} daripada ${M.BLOCK_N} kubus`]] },
  block: { text: "Blok, sebelum diukir: paling besar yang boleh dicapai form.", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "Pengurangan: bahan dibuang, dari luar ke dalam. Potongan tidak boleh dibatalkan.", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["bahagian blok", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "Meja tuangan.", facts: () => [['process', fam('cast').name]] },
  positive: { text: "Positif: form asal, di sini dimodel daripada tanah liat. Acuan dibuat mengelilinginya.", facts: () => [["juga dipanggil", "karya asal, corak"]] },
  mold: { text: "Acuan, negatif: rongga dalam bentuk positif, dalam dua separuh supaya boleh dibuka.", facts: () => [["bahan acuan", "plaster, getah silikon, alginat"]] },
  cast: { text: "Hasil tuangan: positif sekali lagi, dalam bahan baharu.", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["bahan tuangan", "plaster, resin, konkrit, lilin, slip, logam"]] },
  jointbase: { text: "Enam sambungan pada satu bangku; merah menandakan apa yang menyambung.", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "Sambungan lurah: dua celah saling mengunci, tanpa gam.", facts: jf('slot') },
  tab: { text: "Sambungan lidah: lidah melalui celah dan dilipat rata.", facts: jf('tab') },
  lap: { text: "Sambungan tindih: dua bahagian bertindih, dan pertindihan itu dikukuhkan.", facts: jf('lap') },
  pin: { text: "Sambungan pin: dowel, rivet atau bolt melalui kedua-dua bahagian; ia boleh membenarkannya berpangsi.", facts: jf('pin') },
  glue: { text: "Sambungan gam: lapisan pelekat mencantumkan permukaan.", facts: jf('glue') },
  weld: { text: "Kimpalan: logam dilebur pada sambungan supaya bahagian bercantum.", facts: jf('weld') },
  armbase: { text: "Tapak tempat armatur dipasang.", facts: () => [['often', "papan lapis dengan paip atau tiang"]] },
  armature: { text: "Armatur: rangka dawai yang menyokong tanah liat di tempat ia menjulur.", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "dawai armatur, rod, kayu, foil, dawai ayam"]] },
  clay: { text: "Tanah liat, dilukis lut sinar supaya dawai kelihatan. Jisimnya ialah apa yang dipikul oleh armatur.", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "Roda penghias: diputar dengan tangan untuk mengerjakan keliling pasu.", facts: () => [['not', "roda pembuat tembikar; ia tidak melontar"]] },
  coils: { text: "Gelung: tali tanah liat ditindan, ditoreh, diberi slip dan disambung.", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "Gelung dilicinkan menjadi satu dinding, di dalam dan di luar.", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "Rak relau.", facts: () => [['firings', "bisque, kemudian glasir"]] },
  pot: { text: "Satu pasu melalui empat peringkat. Setiap panjang mengecut; jumlah di sini ialah nilai lazim, bukan peraturan.", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in (${pc(M.SHRINK)} lebih kecil)`]]; } },
  ghost: { text: "Garis luar pasu semasa dibuat, sebagai perbandingan.", facts: () => [["isi padu selepas dibakar", `${pc(M.VOL)} daripada asal`]] },
  kiln: { text: "Relau, untuk pembakaran bisque dan glasir.", facts: () => [['bisque', "keras, berliang"], ['glaze', "lapisan seperti kaca, saiz akhir"]] },
  loom: { text: "Alat tenun bingkai: ia memegang benang loseng tegang semasa pakan ditenun.", facts: () => [["benang loseng", `${M.WEAVE.warp}`]] },
  warp: { text: "Loseng: benang yang direntangkan memanjang pada alat tenun.", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "Pakan: merentasi loseng, di atas satu dan di bawah yang seterusnya, berselang-seli setiap baris.", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "Lantai studio, tempat objek dikumpulkan.", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "Plinth tempat asemblaj dibina.", facts: () => [['', "tapak mengasingkan objek untuk dilihat"]] },
  objects: { text: "Objek terjumpa: benda harian, dibuat untuk tujuan lain, dipilih kerana form dan sejarahnya.", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "Dawai mengikat sambungan: dalam asemblaj, cara benda disambung ialah sebahagian daripada apa yang anda buat.", facts: () => [['joins', "dawai, bolt, gam, kimpalan"]] },
  bed: { text: "Alas cetakan: lapisan pertama melekat padanya.", facts: () => [["ketinggian lapisan", `${M.PRINT.layer} mm`]] },
  layers: { text: "Lapisan yang dicetak, masing-masing keping nipis form yang dijejak oleh muncung.", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["setiap keping yang dilukis", `${M.PER_DRAWN} layers`], ["pada 0.1 mm", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "Muncung: meletakkan plastik cair sepanjang laluan setiap lapisan.", facts: () => [['material', "filamen plastik, cth. PLA"]] },
  attrfloor: { text: "Lantai: halaman kayu di sebelah kiri, galeri di sebelah kanan.", facts: () => [['context', 'changes'], ["alang", "tidak"]] },
  pile: { text: "Timbunan kayu: di sini alang dibaca sebagai bahan binaan.", facts: () => [["kelihatan sebagai", 'lumber']] },
  attrplinth: { text: "Plinth dan kad label: konteks yang menyuruh penonton melihat.", facts: () => [["kelihatan sebagai", "sebuah arca"]] },
  beam: { text: "Satu alang. Sifat sedia adanya sama di mana-mana; sifat ditafsirkannya berubah mengikut konteks.", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "Satu karya, dengan tiga komponennya.", facts: () => [['components', "bahan, proses, idea"]] },
  material: { text: "Bahan: “physical substances that artists and designers use”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "Proses: “physical and conceptual activities … involved with making”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "Idea: “concepts used to make works of art and design”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "Hubungan yang kelihatan antara komponen; sintesis menyepadukannya menjadi satu hasil.", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
