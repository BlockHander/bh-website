// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Terjemahan ditulis untuk Atlas.";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Vergil, <i>Aeneid</i> ${b}.${a}${z > a ? `–${z}` : ''} (The Latin Library). ${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "Bab 5", title: "The Aeneid: Buku 4 hingga 12", sub: "Dido, dunia bawah tanah, Itali dan pertarungan terakhir",
    body: `
      <p class="lede">Separuh kedua Aeneid yang diwajibkan mengikuti Aeneas dari Carthage, tempat dia meninggalkan Dido, ke dunia bawah tanah, tempat dia melihat masa depan Rom, dan ke Latium, tempat dia mesti berperang untuknya.</p>
      <p>Garis merah pada peta ialah jalan Buku 4 hingga 7: dari Carthage (Buku 4) kembali ke Sicily (Buku 5), ke Cumae berhampiran Naples, tempat Sibyl membawanya ke dunia bawah tanah (Buku 6), dan menyusuri pantai ke muara Tiber (Buku 7). Di sana raja Latin, Latinus, menawarkan puterinya Lavinia kepadanya, dan Turnus, raja orang Rutuli di Ardea, yang berharap mengahwininya, berperang. Buku 7–12 ialah peperangan itu: separuh <i>Iliad</i> daripada puisi ini.</p>
      <p>Bacaan yang diwajibkan (CED Unit 5) ialah tujuh: Dido yang jatuh cinta dan khabar angin yang menyebarkannya (4.74–89, 165–197); pertengkaran (4.305–361); bayang Dido dan perarakan orang Rom masa depan (6.450–476, 788–800, 847–853); Latinus, Turnus dan Camilla (7.45–58, 783–792, 803–817); zaman kanak-kanak Camilla (11.532–594); perdamaian Juno (12.791–828, sebahagian); dan pertarungan terakhir (12.919–952).</p>
      <p>Dua benang menjalin kesemuanya. Satu ialah <b>${la('pietas')}</b> melawan <b>${la('furor')}</b>: kewajipan kepada tuhan dan misi melawan nafsu, nafsu Dido dan akhirnya Aeneas sendiri. Satu lagi ialah harga Rom: setiap bacaan menimbang apa yang diambil oleh misi itu daripada manusia (seorang ratu, seorang pahlawan perempuan, seorang raja yang kalah) berbanding apa yang dibinanya.</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "Carthage ke Latium",
  },
  {
    kicker: '5.1', title: "Dido jatuh cinta; kota terhenti", sub: "Aeneid 4.74–89",
    body: `
      <p class="lede">Venus telah menjadikan Dido jatuh cinta kepada Aeneas. Buku 4 menunjukkan cinta sebagai luka dan api, dan ia menunjukkan apa yang dilakukannya terhadap kerja seorang ratu.</p>
      ${poem(4, 74, 79, "Kini dia memimpin Aeneas bersamanya melalui tengah-tengah tembok dan menunjukkan kekayaan Sidonnya serta kota yang sudah siap; dia mula bercakap dan berhenti di tengah suara; kini, apabila hari beransur berlalu, dia mencari jamuan yang sama, dan dengan gila meminta untuk mendengar lagi kesusahan Troy, dan tergantung lagi pada bibir penuturnya.")}
      <p>Lihat kata kerjanya: ${la("incipit effari mediaque in voce resistit")}, dia mula bercakap dan berhenti separuh jalan; ${la("iterum … iterum")}, berulang kali, dia meminta untuk mendengar kisahnya. ${la('demens')}, “hilang akal”, ialah penilaian penyair.</p>
      ${poem(4, 86, 89, "Menara yang telah dimulakan tidak meninggi lagi, anak-anak muda tidak berlatih senjata atau menyiapkan pelabuhan atau kubu yang selamat untuk perang: kerja-kerja tergantung terhenti, ancaman besar tembok-tembok, dan kren yang sama tinggi dengan langit.")}
      <p>Rajah menunjukkan baris 86–89: menara berdiri separuh siap, anak-anak muda menjauhi latihan mereka, dan kren (merah), ${la("aequata machina caelo")}, tergantung terbiar. Perhatikan <b>anafora</b> ${la("non … non")} dan penangguhan subjek: ${la("pendent opera interrupta")}, kerja-kerja itu <i>tergantung</i>, terputus. Ratu yang ${la("instans operi regnisque futuris")} dalam Buku 1 (1.504), bersungguh-sungguh dengan kerjanya, telah berhenti. Cinta, dalam puisi ini, ialah ancaman kepada sebuah kota.</p>
      <p><i>Dalam peperiksaan:</i> “Baris 86–89 terutamanya menunjukkan …” (kesan cinta Dido terhadap Carthage) dan “${la('demens')} (baris 78) membayangkan …” (bahawa dia hilang akal).</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "Menara yang dibiarkan tidak siap",
  },
  {
    kicker: '5.1', title: "Fama: raksasa Khabar Angin", sub: "Aeneid 4.165–197",
    body: `
      <p class="lede">Dalam ribut, Dido dan Aeneas berteduh di dalam gua yang sama, dan bumi serta Juno memberi isyarat perkahwinan. Dido menyebutnya perkahwinan; Khabar Angin menyebarkannya.</p>
      ${poem(4, 169, 172, "Hari itu ialah punca kematian yang pertama dan kejahatan yang pertama; kerana Dido tidak tergerak oleh rupa atau nama baik, dan dia kini tidak merancang cinta rahsia: dia menyebutnya perkahwinan; dengan nama ini dia menutup kesalahannya.")}
      ${poem(4, 173, 177, "Serta-merta Khabar Angin menjalar melalui kota-kota besar Libya, Khabar Angin, kejahatan yang tiada tandingannya dalam kepantasan: dia subur dengan bergerak dan bertambah kuat dengan berjalan, kecil pada mulanya kerana takut, tidak lama kemudian dia mengangkat dirinya ke udara, dan berjalan di tanah serta menyembunyikan kepalanya di celah awan.")}
      <p>Vergil menjadikan khabar angin sebagai <b>personifikasi</b>, kemudian sebagai raksasa (merah dalam rajah). Dia membesar sambil bergerak (${la("viresque adquirit eundo")}), bermula ${la('parva')} dan berakhir dengan kepalanya di celah awan. Tubuhnya dipenuhi mata, lidah, mulut dan telinga, sebanyak bulunya:</p>
      ${poem(4, 181, 183, "raksasa yang mengerikan dan besar, yang mempunyai mata yang berjaga di bawahnya sebanyak bulu pada badannya (menakjubkan untuk diceritakan), sebanyak itu lidah, sebanyak itu mulut yang berbunyi, sebanyak itu telinga yang ditegakkannya.")}
      <p>Baris 181 diimbas dengan empat spondee, berat seperti raksasa yang dinamakannya (dan dua elisi, ${la("monstr(um) horrend(um) ingens")}):</p>
      ${scanned('4.181')}
      <p>Dia ${la("tam ficti pravique tenax quam nuntia veri")}, “sama berpegang pada yang palsu dan jahat seperti dia pembawa berita yang benar” (188), dan dia menyanyikan ${la("facta atque infecta")}, perkara yang dilakukan dan yang tidak dilakukan (190): bahawa kedua-dua kekasih itu menghabiskan musim sejuk dalam kemewahan, ${la("regnorum immemores")}, lupa akan kerajaan mereka. Dia terbang kepada Iarbas, raja Afrika yang ditolak oleh Dido, dan doanya membawa Jupiter masuk ke dalam cerita.</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "Fama, mata dan lidah",
  },
  {
    kicker: '5.2', title: "Dido dan Aeneas: dua ucapan", sub: "Aeneid 4.305–361",
    body: `
      <p class="lede">Jupiter menghantar Mercury untuk memerintahkan Aeneas belayar. Dido mengetahuinya sebelum Aeneas memberitahunya, dan menghadapinya. Kedua-dua ucapan itu ialah hujah paling terkenal dalam puisi ini.</p>
      ${poem(4, 305, 308, "Adakah kamu juga berharap, wahai pengkhianat, bahawa kamu dapat menyembunyikan kesalahan sebesar ini, dan meninggalkan tanahku dalam senyap? Tidak adakah cinta kita menahanmu, atau tangan kanan yang pernah diberikan, atau Dido, yang akan mati dengan kematian yang kejam?")}
      <p><b>Dido</b> (helaian kiri; baris merah berakhir dengan soalan) berhujah dalam ribut <b>soalan retorik</b> dan rayuan. Dia memanggilnya ${la('perfide')}; dia merayu ${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")} (314–316), dengan <b>anafora</b> ${la('per')}, “demi air mata ini dan tangan kananmu … demi perkahwinan kita, demi majlis perkahwinan yang telah bermula.” Dia menamatkannya dengan satu harapan untuk seorang anak: ${la("si quis mihi parvulus aula luderet Aeneas")}, andai seorang Aeneas kecil bermain di dewannya.</p>
      ${poem(4, 340, 347, "Jika takdir membenarkan aku menjalani hidupku mengikut petandaku sendiri dan menyelesaikan kebimbanganku mengikut kehendakku sendiri, aku akan menjaga kota Troy dahulu dan sisa-sisa tersayang kaumku, bumbung tinggi Priam akan berdiri, dan dengan tanganku sendiri aku akan mendirikan sebuah Pergamum yang dilahirkan semula untuk orang yang ditakluki. Tetapi kini Apollo dari Grynea telah memerintahkan aku merebut Itali yang besar, oracle Lycia telah memerintahkan Itali: inilah cintaku, inilah tanah airku.")}
      <p><b>Aeneas</b> (helaian kanan; baris biru merayu kepada takdir, tuhan-tuhan, Itali) menjawab ${la('pauca')}, beberapa patah kata, ${la("Iovis monitis")}, “atas amaran Jove”, sambil mata dikekalkan tidak bergerak. Dia tidak pernah menafikan Dido (${la("numquam, regina, negabo promeritam")}), tetapi dia menafikan bahawa ini perkahwinan (${la("nec coniugis umquam praetendi taedas")}). Hujahnya bersandar pada takdir: Apollo, hantu ayahnya, warisan anaknya, Mercury sendiri. ${la("hic amor, haec patria est")}: cintanya ialah Itali. Kata-kata terakhir ialah separuh baris, ${la("Italiam non sponte sequor")}: “Aku mengejar Itali bukan atas kehendakku sendiri.”</p>
      <p>Adakah dia dingin atau menjalankan tugas? Esei AP sering meminta anda menilainya. Bukti untuk kewajipan: perintah tuhan-tuhan, ${la("curam sub corde premebat")} (332), dia menekan kesakitannya dalam hatinya. Bukti untuk kedinginan: ${la("pro re pauca loquar")} daripadanya berbanding limpahan perasaan Dido. Esei yang kukuh menggunakan kedua-duanya.</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "Dua ucapan bersebelahan",
  },
  {
    kicker: '5.3', title: "Bayang Dido", sub: "Aeneid 6.450–476",
    body: `
      <p class="lede">Di dunia bawah tanah, antara mereka yang mati kerana cinta, Aeneas melihat Dido, lukanya masih baharu. Kini dia bercakap dengan perasaan; kini Dido membisu.</p>
      ${poem(6, 450, 455, "Antara mereka, Dido orang Phoenicia, yang lukanya masih baharu, sedang mengembara di dalam hutan besar; sebaik sahaja pahlawan Troy itu berdiri berhampirannya dan mengenalinya samar-samar melalui bayang-bayang, seperti seseorang melihat, atau menyangka dia telah melihat, bulan terbit di celah awan pada awal bulan, dia menitiskan air mata dan bercakap kepadanya dengan cinta yang manis:")}
      <p><b>Simile</b> bulan baharu, yang dilihat atau hanya disangka dilihat melalui awan, menjadikan Dido pudar dan tidak pasti, sebagai bayang. Aeneas (biru) menangis dan merayu: ${la("invitus, regina, tuo de litore cessi")}, “dengan berat hati, wahai ratu, aku meninggalkan pantaimu” (460), gema sebaris Catullus, dan dia menyalahkan ${la("iussa deum")}, perintah tuhan-tuhan.</p>
      ${poem(6, 469, 474, "Dia, berpaling, menetapkan matanya pada tanah, dan wajahnya tidak lebih tergerak oleh ucapan yang telah dimulakannya berbanding jika dia berdiri sebagai batu api yang keras atau batu Marpesia. Akhirnya dia merentap dirinya pergi dan lari, bermusuhan, ke dalam dusun yang teduh, tempat bekas suaminya Sychaeus menyahut kebimbangannya dan membalas cintanya.")}
      <p>Dalam rajah, Dido (merah) berpaling dan berjalan masuk ke dalam dusun, ke arah Sychaeus. Adegan ini membalikkan Buku 4: di sana dialah yang ${la("immota tenebat lumina")}, mengekalkan matanya tidak bergerak (4.331–332), dan Dido yang merayu; di sini Dido menjadi batu. Baris 469 diimbas:</p>
      ${scanned('6.469')}
      <p>Perhatikan ${la('inimica')}: dia melarikan diri sebagai musuh. Kebisuan Dido ialah jawapan yang diberikan oleh puisi kepada alasan Aeneas, dan Aeneas ${la("prosequitur lacrimis longe et miseratur euntem")}: dia mengikutinya jauh dengan air mata dan mengasihaninya sambil dia pergi.</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "Dido berpaling pergi",
  },
  {
    kicker: '5.3', title: "Perarakan wira: “ingatlah, orang Rom”", sub: "Aeneid 6.788–800, 847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "Inilah lelaki itu, inilah dia yang kamu dengar dijanjikan kepadamu begitu kerap, Augustus Caesar, anak seorang tuhan, yang akan mengasaskan semula zaman keemasan di Latium, melalui ladang-ladang yang pernah diperintah oleh Saturn, dan akan memperluas empayarnya melangkaui orang Garamantes dan orang India;")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "engkau, wahai orang Rom, ingatlah untuk memerintah bangsa-bangsa dengan kuasa (inilah seni-senimu), dan untuk mengenakan satu adat pada keamanan, untuk mengampuni yang ditakluki dan memerangi yang sombong hingga tumpas.")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "Seni Rom",
  },
  {
    kicker: '5.4', title: "Latium: Latinus, Turnus dan Camilla", sub: "Aeneid 7.45–58, 783–792, 803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "Raja Latinus, yang sudah tua, memerintah ladang-ladang dan kota-kota dalam keamanan yang panjang. Kita dengar dia dilahirkan daripada Faunus dan nimfa Laurentum, Marica; Picus ialah ayah Faunus, dan dia menamakan engkau, Saturn, sebagai ibu bapanya; engkaulah pengasas pertama darah itu.")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "seorang wanita pahlawan, bukan yang membiasakan tangan wanitanya dengan pemintal atau bakul bulu Minerva, tetapi seorang gadis, yang ditempa untuk menahan pertempuran dan mengatasi angin dengan kepantasan kakinya. Dia terbang di atas puncak gandum yang tidak dituai dan tidak mencederakan butir yang lembut dalam perjalanannya, atau menempuh tengah-tengah laut, tergantung pada ombak yang membengkak, dan tidak membasahi tapak kakinya yang pantas dalam air.")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "Camilla di atas gandum",
  },
  {
    kicker: '5.5', title: "Kisah Camilla", sub: "Aeneid 11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "sambil mengimbanginya dalam tangan kanannya yang besar dia berkata begini kepada langit: “Wahai yang baik hati, penjaga dusun, gadis Latona, aku sendiri, bapanya, bernazar gadis ini kepadamu sebagai hambamu; memegang senjatamu dahulu, dia melarikan diri daripada musuh melalui udara sebagai perayu. Terimalah dia, wahai dewi, aku berdoa, sebagai milikmu, yang kini dipercayakan kepada angin yang tidak menentu.” Dia berkata demikian, dan dengan lengan ditarik ke belakang dia melontarkan batang yang berpusing: air berbunyi, dan di atas sungai yang deras Camilla yang malang melarikan diri di atas lembing yang berdesing.")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "Merentasi Amasenus",
  },
  {
    kicker: '5.6', title: "Nasib orang Troy ditentukan", sub: "Aeneid 12.791–796, 803–812, 818–828",
    body: `
      <p class="lede">Sebelum pertarungan terakhir, Jupiter menamatkan perang Juno. Dia mengalah, dengan satu syarat, dan puisi ini menentukan apakah Rom itu nanti.</p>
      ${poem(12, 803, 806, "Ia telah sampai ke penghujungnya. Kamu telah mampu menghalau orang Troy melalui daratan atau ombak, menyalakan perang yang tidak terkata, merosakkan sebuah rumah dan mencampurkan lagu perkahwinan dengan dukacita: aku melarang kamu mencuba lebih lagi.")}
      <p>Juno mengalah (${la("cedo equidem")}, 818), dan meminta satu perkara ${la("pro Latio … pro maiestate tuorum")}, demi Latium dan demi kebesaran kaum Jupiter sendiri:</p>
      ${poem(12, 823, 828, "jangan perintahkan orang Latin asli menukar nama lama mereka, atau menjadi orang Troy dan dipanggil Teucri, atau lelaki menukar bahasa mereka atau mengubah pakaian mereka. Biarlah ada Latium, biarlah ada raja-raja Alba sepanjang zaman, biarlah ada bangsa Rom yang berkuasa dengan keberanian Itali: Troy telah jatuh, dan izinkan ia kekal jatuh, bersama namanya.")}
      <p>Rajah menunjukkan tawar-menawar itu: jubin biru kekal (Latium, raja-raja Alba, bangsa Rom, keberanian Itali); yang merah tenggelam (nama Troy, nama kaumnya, bahasa dan pakaiannya). <b>Anafora</b> ${la("sit … sint … sit")} membina Rom dalam tiga hasrat; baris terakhir mengulangi ${la("occidit, occideritque")} untuk menanam Troy buat selama-lamanya. Jupiter bersetuju (baris 834–840, di luar baris yang diwajibkan): orang Troy akan diserap, dan orang Rom akan bertutur dalam bahasa Latin.</p>
      <p>Inilah jawapan puisi ini kepada ${la("genus unde Latinum")} (1.6) dalam proem: Rom berasal daripada Troy dan berbangsa Itali pada nama, bahasa dan wataknya, dan Juno, dewi Carthage, telah berdamai dengannya.</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "Apa yang kekal dan apa yang jatuh",
  },
  {
    kicker: '5.7', title: "Pertarungan terakhir", sub: "Aeneid 12.919–952",
    body: `
      <p class="lede">Puisi ini berakhir dengan Aeneas berdiri di atas Turnus yang kalah, yang merayu untuk nyawanya. Apa yang dilakukannya, dan mengapa, ialah detik yang paling banyak diperdebatkan dalam kesusasteraan Latin.</p>
      ${poem(12, 919, 921, "Ketika Turnus teragak-agak, Aeneas mengacungkan lembing maut itu, memilih peluangnya dengan matanya, dan dengan seluruh tubuhnya melontarkannya dari jauh.")}
      <p>Lembing itu terbang ${la("atri turbinis instar")}, seperti puting beliung hitam, menembusi bibir perisai tujuh lapis dan menembusi pahanya (rajah, dengan ${M.LAYERS} lapis perisai). Turnus jatuh berlutut. Dia meminta belas kasihan, atau sekurang-kurangnya tubuhnya dikembalikan kepada bapanya: ${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}, “kamu telah menang … Lavinia ialah isterimu; jangan desak kebencianmu lebih jauh” (936–938).</p>
      <p>Aeneas teragak-agak, dan ucapan itu mula menggoyahkannya. Kemudian dia melihat tali pinggang Pallas pada bahu Turnus (merah): tali pinggang pedang yang diambil Turnus daripada Pallas yang muda, yang dijanjikan perlindungan oleh Aeneas, ketika dia membunuhnya dalam Buku 10.</p>
      ${poem(12, 945, 952, "Dia, selepas matanya menghirup peringatan tentang dukacita yang buas dan rampasan perang, dinyalakan oleh kemarahan dan menggerunkan dalam amarahnya: “Adakah kamu, berpakaian rampasan daripada kaumku sendiri, akan dirampas daripadaku? Pallas, Pallas mengorbankan kamu dengan luka ini dan menuntut hukumannya daripada darah jenayahmu.” Sambil berkata demikian, dia membenamkan pedang ke dada di hadapannya, membara; dan anggota badan Turnus menjadi lemah kerana sejuk, dan nyawanya dengan keluhan melarikan diri, dendam, ke bawah ke bayang-bayang.")}
      ${scanned('12.952')}
      <p>Baca bukti dari kedua-dua arah. Menentang Aeneas: ${la("furiis accensus et ira terribilis")}, bahasa <i>furor</i>, yang telah dikecam oleh puisi ini pada orang lain; dan ${la("parcere subiectis")} Anchises. Menyokongnya: ${la('pietas')} terhadap Pallas dan bapanya Evander, satu kewajipan membalas dendam. Baris 951 mengulangi kata-kata yang menggambarkan Aeneas sendiri dalam ribut, ${la("solvuntur frigore membra")} (1.92): puisi ini berakhir di tempat ia bermula, dengan anggota badan seorang lelaki longgar kerana takut. Dan perkataan terakhir ialah ${la('umbras')}.</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "Tali pinggang Pallas",
  },
];

export const PLATES = {
  road: { text: "Laluan orang Troy dalam Buku 4 hingga 7: Carthage, Sicily, Cumae (pintu masuk ke dunia bawah tanah), Tiber.", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "Tempat-tempat dalam Buku 4 hingga 12: biru untuk orang Itali dalam peperangan, merah untuk tempat orang Troy mendarat.", facts: () => M.PLACES.map(p => [p.name, `Buku ${p.book}`]) },
  towers: { text: "Menara Carthage, dimulakan dan ditinggalkan semasa ratu jatuh cinta (4.86-88).", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "Kren, setinggi langit, terbiar: “pendent opera interrupta” (4.88-89).", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "Anak-anak muda tidak lagi berlatih untuk perang atau membina pelabuhan dan kubu (4.86-88).", facts: () => [] },
  fama: { text: "Fama: kecil pada mulanya, dia membesar sambil berjalan sehingga kepalanya di celah awan (4.175-177).", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "Mata, lidah, mulut dan telinga sebanyak bulunya (4.181-183). Rajah menunjukkan sampel.", facts: () => [["mata ditunjukkan", String(M.EYES)], ["lidah ditunjukkan", String(M.TONGUES)]] },
  cities: { text: "Dia duduk di atas bumbung dan menara tinggi dan menakutkan kota-kota besar (4.186-187).", facts: () => [] },
  didoSpeech: { text: "Ucapan Dido, 4.305-330, satu bar bagi setiap baris. Merah: baris dengan soalan.", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "Jawapan Aeneas, 4.333-361. Biru: baris yang merayu kepada takdir, tuhan-tuhan atau Itali.", facts: () => [['lines', String(M.AEN_SP.length)], ["kata-kata terakhir", "Italiam non sponte sequor"]] },
  grove: { text: "Dusun mereka yang mati kerana cinta, di Padang Perkabungan (6.440-444).", facts: () => [] },
  sychaeus: { text: "Sychaeus, suami pertama Dido, yang “membalas cintanya” (6.474).", facts: () => [] },
  didoShade: { text: "Bayang Dido berpaling pergi tanpa sepatah kata, sekeras batu api atau batu Marpesia (6.469-471).", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "Aeneas menangis dan merayu: “invitus, regina, tuo de litore cessi” (6.460).", facts: () => [] },
  moon: { text: "Simile: seperti seseorang melihat, atau menyangka dia telah melihat, bulan baharu terbit di celah awan (6.453-454).", facts: () => [] },
  parade: { text: "Jiwa orang Rom masa depan, dari Romulus hingga Augustus (6.756-886).", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "Augustus Caesar, divi genus, yang akan mengasaskan zaman keemasan sekali lagi (6.791-794).", facts: () => [['6.792', "Augustus Caesar, divi genus"]] },
  anchises: { text: "Anchises menunjukkan kepada anaknya orang Rom yang bakal datang dari sebuah bukit di dunia bawah tanah (6.752-755).", facts: () => [] },
  artes: { text: "Seni Rom: memerintah bangsa-bangsa, mengenakan satu adat pada keamanan, mengampuni yang ditakluki, memerangi yang sombong hingga tumpas (6.851-853).", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "Turnus, raja orang Rutuli, topi keledarnya berjambul Chimaera dan perisainya menunjukkan Io (7.783-792).", facts: () => [] },
  field: { text: "Gandum yang tidak dituai yang dilaluinya tanpa mencederakan butir yang lembut (7.808-809).", facts: () => [] },
  camilla: { text: "Camilla, pemimpin orang Volsci: seorang pahlawan, bukan pemintal bulu (7.803-807).", facts: () => [] },
  amasenus: { text: "Amasenus yang banjir, menghalang pelarian Metabus (11.547-549).", facts: () => [] },
  metabus: { text: "Metabus, raja Privernum yang dibuang negeri, yang berenang mengejar anak perempuannya (11.539-566).", facts: () => [] },
  javelin: { text: "Lembing, dengan bayi dibalut dalam kulit kayu gabus dan diikat pada bahagian tengahnya (11.552-555).", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "Metabus bernazar anak perempuannya kepada Diana sebagai hambanya (11.557-560).", facts: () => [] },
  keep: { text: "Apa yang diminta Juno untuk dikekalkan: nama Latin, bahasa dan pakaian, raja-raja Alba, bangsa Rom yang kuat dengan keberanian Itali (12.823-827).", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "Apa yang jatuh: “occidit, occideritque sinas cum nomine Troia” (12.828).", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "Aeneas, yang teragak-agak, kemudian melihat tali pinggang itu (12.938-946).", facts: () => [] },
  turnusDuel: { text: "Turnus berlutut sebelah kaki, seorang perayu (12.926-938).", facts: () => [] },
  shield: { text: "Perisai tujuh lapis yang ditembusi lembing (12.924-925).", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "Lembing terbang seperti puting beliung hitam (12.923-924).", facts: () => [] },
  belt: { text: "Tali pinggang Pallas, yang dibunuh oleh Turnus dalam Buku 10. Apabila melihatnya, Aeneas membunuh Turnus (12.941-950).", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
