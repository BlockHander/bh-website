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
    kicker: "Bab 5", title: "Aeneid: Buku 4 sampai 12", sub: "Dido, dunia bawah, Italia, dan duel terakhir",
    body: `
      <p class="lede">Paruh kedua Aeneid yang wajib dibaca mengikuti Aeneas dari Carthage, tempat ia meninggalkan Dido, ke dunia bawah, tempat ia melihat masa depan Roma, dan ke Latium, tempat ia harus berperang untuk mempertahankannya.</p>
      <p>Garis merah pada peta adalah jalan Buku 4 sampai 7: dari Carthage (Buku 4) kembali ke Sisilia (Buku 5), ke Cumae dekat Napoli, tempat Sibyl menuntunnya masuk ke dunia bawah (Buku 6), dan menyusuri pantai ke muara Sungai Tiber (Buku 7). Di sana raja Latin, Latinus, menawarkan putrinya Lavinia kepadanya, dan Turnus, raja bangsa Rutuli di Ardea, yang berharap menikahinya, mengobarkan perang. Buku 7–12 adalah perang itu: paruh <i>Iliad</i> dari puisi ini.</p>
      <p>Bacaan wajibnya (CED Unit 5) ada tujuh: Dido yang jatuh cinta dan desas-desus yang menyebarkannya (4.74–89, 165–197); pertengkaran (4.305–361); bayangan Dido dan parade bangsa Romawi masa depan (6.450–476, 788–800, 847–853); Latinus, Turnus, dan Camilla (7.45–58, 783–792, 803–817); masa kecil Camilla (11.532–594); rekonsiliasi Juno (12.791–828, sebagian); dan duel terakhir (12.919–952).</p>
      <p>Dua benang merah mengalir melalui bacaan-bacaan itu. Yang pertama adalah <b>${la('pietas')}</b> melawan <b>${la('furor')}</b>: kewajiban kepada para dewa dan misi melawan hawa nafsu, milik Dido dan akhirnya milik Aeneas sendiri. Yang kedua adalah harga Roma: setiap bacaan menimbang apa yang diambil misi itu dari manusia (seorang ratu, seorang gadis prajurit, seorang raja yang kalah) dengan apa yang dibangunnya.</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "Dari Carthage ke Latium",
  },
  {
    kicker: '5.1', title: "Dido jatuh cinta; kota berhenti", sub: "Aeneid 4.74–89",
    body: `
      <p class="lede">Venus telah membuat Dido jatuh cinta kepada Aeneas. Buku 4 menunjukkan cinta sebagai luka dan api, dan menunjukkan apa yang dilakukannya pada pekerjaan seorang ratu.</p>
      ${poem(4, 74, 79, "Kini ia membawa Aeneas bersamanya melewati tengah tembok dan memamerkan kekayaan Sidonnya serta kota yang sudah siap; ia mulai berbicara dan berhenti di tengah suara; kini, ketika hari merambat pergi, ia mencari perjamuan yang sama, dan dengan gila meminta lagi untuk mendengar jerih payah Troya, dan kembali bergantung pada bibir sang pencerita.")}
      <p>Perhatikan kata kerjanya: ${la("incipit effari mediaque in voce resistit")}, ia mulai berbicara dan berhenti di tengah; ${la("iterum … iterum")}, berulang kali, ia meminta untuk mendengar kisahnya. ${la('demens')}, “kehilangan akal,” adalah penilaian sang penyair.</p>
      ${poem(4, 86, 89, "Menara-menara yang telah dimulai tidak naik lagi, para pemuda tidak berlatih senjata atau menyiapkan pelabuhan atau benteng yang aman untuk perang: pekerjaan menggantung terputus, ancaman raksasa tembok-tembok itu, dan derek yang sejajar dengan langit.")}
      <p>Gambar menunjukkan baris 86–89: menara berdiri setengah jadi, para pemuda menjauh dari latihan, dan derek (merah), ${la("aequata machina caelo")}, menggantung menganggur. Perhatikan <b>anafora</b> ${la("non … non")} dan penundaan subjek: ${la("pendent opera interrupta")}, pekerjaan itu <i>menggantung</i>, terputus. Sang ratu yang di Buku 1 ${la("instans operi regnisque futuris")} (1.504), gigih pada pekerjaannya, kini telah berhenti. Cinta, dalam puisi ini, adalah ancaman bagi sebuah kota.</p>
      <p><i>Pada ujian:</i> “Baris 86–89 terutama menunjukkan …” (pengaruh cinta Dido pada Carthage) dan “${la('demens')} (baris 78) menyiratkan …” (bahwa ia tidak waras).</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "Menara yang dibiarkan tak selesai",
  },
  {
    kicker: '5.1', title: "Fama: monster Desas-desus", sub: "Aeneid 4.165–197",
    body: `
      <p class="lede">Dalam badai, Dido dan Aeneas berlindung di gua yang sama, dan bumi serta Juno memberi isyarat sebuah pernikahan. Dido menyebutnya pernikahan; Desas-desus menyebarkannya.</p>
      ${poem(4, 169, 172, "Hari itu adalah sebab pertama kematian dan yang pertama dari segala malapetaka; sebab Dido tidak tergerak oleh penampilan atau nama baik, dan kini tidak merencanakan cinta yang tersembunyi: ia menyebutnya pernikahan; dengan nama itu ia menutupi kesalahannya.")}
      ${poem(4, 173, 177, "Seketika Desas-desus menjalar melalui kota-kota besar Libya, Desas-desus, kejahatan yang tidak ada yang lebih cepat darinya: ia tumbuh karena bergerak dan menjadi kuat dengan berjalan, mula-mula kecil karena takut, segera ia mengangkat diri ke udara, dan berjalan di tanah dan menyembunyikan kepalanya di antara awan.")}
      <p>Vergil menjadikan desas-desus sebuah <b>personifikasi</b>, lalu seekor monster (merah pada gambar). Ia tumbuh saat bergerak (${la("viresque adquirit eundo")}), mulai dari ${la('parva')} dan berakhir dengan kepala di awan. Tubuhnya tertutup mata, lidah, mulut, dan telinga, sebanyak bulu-bulunya:</p>
      ${poem(4, 181, 183, "monster yang mengerikan dan besar, yang memiliki mata waspada di bawah sebanyak bulu di tubuhnya (ajaib untuk dikatakan), sebanyak itu pula lidah, sebanyak itu mulut yang bersuara, sebanyak itu telinga yang ditegakkannya.")}
      <p>Baris 181 dipindai dengan empat spondee, seberat monster yang disebutnya (dan dua elisi, ${la("monstr(um) horrend(um) ingens")}):</p>
      ${scanned('4.181')}
      <p>Ia ${la("tam ficti pravique tenax quam nuntia veri")}, “sama lekatnya pada yang palsu dan jahat seperti ia pembawa kabar kebenaran” (188), dan ia menyanyikan ${la("facta atque infecta")}, hal yang terjadi dan yang tidak terjadi (190): bahwa kedua kekasih itu menghabiskan musim dingin dalam kemewahan, ${la("regnorum immemores")}, melupakan kerajaan mereka. Ia terbang kepada Iarbas, raja Afrika yang ditolak Dido, dan doanya membawa Jupiter masuk ke dalam cerita.</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "Fama, mata dan lidah",
  },
  {
    kicker: '5.2', title: "Dido dan Aeneas: dua pidato", sub: "Aeneid 4.305–361",
    body: `
      <p class="lede">Jupiter mengutus Mercury untuk memerintahkan Aeneas berlayar. Dido mengetahuinya sebelum Aeneas memberitahunya, dan menghadapinya. Kedua pidato itu adalah perdebatan paling terkenal dalam puisi ini.</p>
      ${poem(4, 305, 308, "Apakah kau juga berharap, hai pengkhianat, bahwa kau dapat menyembunyikan kesalahan sebesar itu, dan meninggalkan tanahku dalam diam? Tidakkah cinta kita menahanmu, atau tangan kanan yang pernah diberikan, atau Dido, yang akan mati dengan kematian yang kejam?")}
      <p><b>Dido</b> (lembar kiri; baris merah berakhir dengan pertanyaan) berargumen dalam badai <b>pertanyaan retoris</b> dan permohonan. Ia menyebut Aeneas ${la('perfide')}; ia memohon ${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")} (314–316), dengan <b>anafora</b> ${la('per')}, “demi air mata ini dan tangan kananmu … demi pernikahan kita, demi pesta pernikahan yang telah dimulai.” Ia mengakhirinya dengan harapan akan seorang anak: ${la("si quis mihi parvulus aula luderet Aeneas")}, andai saja seorang Aeneas kecil bermain di aulanya.</p>
      ${poem(4, 340, 347, "Andai takdir mengizinkanku menjalani hidupku dengan pertanda-pertandaku sendiri dan menyelesaikan kecemasanku menurut kehendakku sendiri, aku akan lebih dahulu merawat kota Troya dan sisa-sisa tercinta bangsaku, atap-atap tinggi Priam akan berdiri, dan dengan tanganku sendiri aku akan mendirikan Pergamum yang lahir kembali bagi mereka yang ditaklukkan. Tetapi kini Apollo dari Grynium memerintahkanku merebut Italia yang agung, ramalan-ramalan Lycia memerintahkan Italia: inilah cintaku, inilah tanah airku.")}
      <p><b>Aeneas</b> (lembar kanan; baris biru menyerukan takdir, para dewa, Italia) menjawab ${la('pauca')}, beberapa patah kata, ${la("Iovis monitis")}, “oleh peringatan Jupiter,” dengan mata yang tak bergerak. Ia tidak pernah menyangkal jasanya (${la("numquam, regina, negabo promeritam")}), tetapi ia menyangkal bahwa ini adalah pernikahan (${la("nec coniugis umquam praetendi taedas")}). Pembelaannya bertumpu pada takdir: Apollo, arwah ayahnya, warisan putranya, Mercury sendiri. ${la("hic amor, haec patria est")}: cintanya adalah Italia. Kata-kata terakhirnya adalah setengah baris, ${la("Italiam non sponte sequor")}: “aku mengejar Italia bukan atas kehendakku sendiri.”</p>
      <p>Apakah ia dingin atau patuh pada kewajiban? Esai AP sering meminta kamu menilainya. Bukti untuk kewajiban: perintah para dewa, ${la("curam sub corde premebat")} (332), ia menekan rasa sakitnya di dalam hatinya. Bukti untuk kedinginan: ${la("pro re pauca loquar")} miliknya melawan banjir perasaan Dido. Esai yang kuat memakai keduanya.</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "Dua pidato berdampingan",
  },
  {
    kicker: '5.3', title: "Bayangan Dido", sub: "Aeneid 6.450–476",
    body: `
      <p class="lede">Di dunia bawah, di antara mereka yang mati karena cinta, Aeneas melihat Dido, lukanya masih baru. Kini ia berbicara dengan perasaan; kini Dido membisu.</p>
      ${poem(6, 450, 455, "Di antara mereka Dido dari Fenisia, baru saja terluka, berkelana di hutan yang luas; begitu pahlawan Troya itu berdiri dekat dan mengenalinya samar di antara bayang-bayang, seperti orang melihat, atau mengira telah melihat, bulan terbit di antara awan pada awal bulan, ia meneteskan air mata dan berbicara kepadanya dengan cinta yang manis:")}
      <p><b>Perumpamaan</b> bulan baru, yang terlihat atau hanya dikira terlihat di antara awan, membuat Dido tampak samar dan tak pasti, sebuah bayangan. Aeneas (biru) menangis dan memohon: ${la("invitus, regina, tuo de litore cessi")}, “dengan enggan, ratu, aku meninggalkan pantaimu” (460), gema dari sebuah baris Catullus, dan ia menyalahkan ${la("iussa deum")}, perintah para dewa.</p>
      ${poem(6, 469, 474, "Ia, berpaling, menatapkan matanya ke tanah, dan wajahnya tidak lebih tergerak oleh ucapan yang telah ia mulai daripada jika ia berdiri sebagai batu api yang keras atau batu karang Marpesia. Akhirnya ia melepaskan diri dan lari, penuh permusuhan, ke dalam hutan yang teduh, tempat suaminya yang dahulu, Sychaeus, menjawab kecemasannya dan mengimbangi cintanya.")}
      <p>Pada gambar, Dido (merah) berbalik dan berjalan masuk ke hutan, menuju Sychaeus. Adegan ini membalik Buku 4: di sana Aeneas yang ${la("immota tenebat lumina")}, menahan matanya tak bergerak (4.331–332), dan Dido yang memohon; di sini Dido adalah batu. Baris 469 dipindai:</p>
      ${scanned('6.469')}
      <p>Perhatikan ${la('inimica')}: ia lari sebagai musuh. Kebisuan Dido adalah jawaban puisi ini atas dalih Aeneas, dan Aeneas ${la("prosequitur lacrimis longe et miseratur euntem")}: ia mengikutinya jauh dengan air mata dan mengasihaninya saat ia pergi.</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "Dido berpaling",
  },
  {
    kicker: '5.3', title: "Parade para pahlawan: “ingatlah, hai Romawi”", sub: "Aeneid 6.788–800, 847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "Inilah orangnya, inilah dia yang sering kau dengar dijanjikan kepadamu, Augustus Caesar, putra seorang dewa, yang akan mendirikan kembali zaman keemasan di Latium, melalui ladang-ladang yang dahulu diperintah Saturnus, dan akan memperluas kekaisarannya melampaui bangsa Garamantes dan India;")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "engkau, hai Romawi, ingatlah untuk memerintah bangsa-bangsa dengan kekuasaan (inilah seni-senimu), dan untuk menegakkan adat dalam kedamaian, mengampuni yang takluk dan memerangi yang congkak.")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "Seni-seni Roma",
  },
  {
    kicker: '5.4', title: "Latium: Latinus, Turnus, dan Camilla", sub: "Aeneid 7.45–58, 783–792, 803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "Raja Latinus, yang sudah tua, memerintah ladang-ladang dan kota-kota dalam damai yang panjang. Kita dengar ia lahir dari Faunus dan nimfa Laurentum, Marica; Picus adalah ayah Faunus, dan ia menyebutmu, Saturnus, sebagai leluhurnya; engkaulah pendiri pertama garis darah itu.")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "seorang wanita prajurit, bukan yang membiasakan tangan wanitanya pada pemintal Minerva atau keranjang wol, melainkan seorang gadis, yang ditempa untuk menahan pertempuran dan melampaui angin dengan kecepatan kakinya. Ia akan terbang di atas ujung gandum yang belum dituai dan tidak melukai bulir-bulir lembutnya dalam larinya, atau menempuh jalan melintasi tengah laut, bergantung pada ombak yang membengkak, dan tidak membasahi telapak kakinya yang cepat dalam air.")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "Camilla di atas gandum",
  },
  {
    kicker: '5.5', title: "Kisah Camilla", sub: "Aeneid 11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "sambil menimbangnya di tangan kanannya yang besar ia berkata demikian kepada langit: “Yang ramah, penggarap hutan-hutan, gadis putri Latona, aku sendiri, ayahnya, menjanjikan gadis ini kepadamu sebagai pelayanmu; memegang senjatamu lebih dahulu, ia melarikan diri dari musuh lewat udara sebagai pemohon. Terimalah dia, dewi, aku mohon, sebagai milikmu, yang kini dipercayakan kepada angin yang tak pasti.” Ia berkata, dan dengan lengan ditarik ke belakang ia melontarkan lembing yang diputar: air-air bergemuruh, dan di atas sungai yang deras Camilla yang malang melarikan diri di atas lembing yang berdesing.")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "Menyeberangi Sungai Amasenus",
  },
  {
    kicker: '5.6', title: "Nasib bangsa Troya diputuskan", sub: "Aeneid 12.791–796, 803–812, 818–828",
    body: `
      <p class="lede">Sebelum duel terakhir, Jupiter mengakhiri perang Juno. Juno mengalah, dengan satu syarat, dan puisi ini memutuskan akan menjadi apa Roma.</p>
      ${poem(12, 803, 806, "Semuanya telah sampai pada akhirnya. Kau telah mampu mengusir bangsa Troya melewati daratan atau gelombang, menyulut perang yang tak terkatakan, merusak sebuah rumah dan mencampur nyanyian pernikahan dengan duka: aku melarangmu mencoba lebih jauh.")}
      <p>Juno menyerah (${la("cedo equidem")}, 818), dan meminta satu hal ${la("pro Latio … pro maiestate tuorum")}, demi Latium dan demi keagungan bangsa Jupiter sendiri:</p>
      ${poem(12, 823, 828, "jangan perintahkan orang Latin pribumi untuk mengganti nama lama mereka, atau menjadi bangsa Troya dan disebut Teucri, atau pria-pria mengganti bahasa mereka atau mengubah pakaian mereka. Biarlah ada Latium, biarlah ada raja-raja Alba sepanjang zaman, biarlah ada ras Romawi yang perkasa dengan keberanian Italia: Troya telah jatuh, dan izinkan ia tetap jatuh, beserta namanya.")}
      <p>Gambar menunjukkan tawar-menawar itu: kartu biru tetap bertahan (Latium, raja-raja Alba, ras Romawi, keberanian Italia); yang merah tenggelam (nama Troya, nama bangsanya, bahasa dan pakaiannya). <b>Anafora</b> ${la("sit … sint … sit")} membangun Roma dalam tiga harapan; baris terakhir mengulang ${la("occidit, occideritque")} untuk mengubur Troya selamanya. Jupiter setuju (baris 834–840, di luar baris yang wajib dibaca): bangsa Troya akan melebur, dan bangsa Romawi akan berbicara bahasa Latin.</p>
      <p>Inilah jawaban puisi ini atas ${la("genus unde Latinum")} (1.6) pada proem: Roma berasal dari Troya dan menjadi Italia dalam nama, bahasa, dan wataknya, dan Juno, dewi Carthage, berdamai dengannya.</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "Apa yang bertahan dan apa yang jatuh",
  },
  {
    kicker: '5.7', title: "Duel terakhir", sub: "Aeneid 12.919–952",
    body: `
      <p class="lede">Puisi ini berakhir dengan Aeneas berdiri di atas Turnus yang kalah, yang memohon nyawanya. Apa yang ia lakukan, dan mengapa, adalah momen yang paling banyak diperdebatkan dalam sastra Latin.</p>
      ${poem(12, 919, 921, "Saat Turnus ragu, Aeneas mengayunkan tombak maut, memilih peluangnya dengan matanya, dan dengan seluruh tubuhnya melemparkannya dari jauh.")}
      <p>Tombak itu terbang ${la("atri turbinis instar")}, seperti angin puyuh hitam, menembus tepi perisai berlapis tujuh dan menembus pahanya (pada gambar, dengan ${M.LAYERS} lapis perisai). Turnus jatuh berlutut. Ia memohon belas kasihan, atau setidaknya agar jasadnya dikembalikan kepada ayahnya: ${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}, “kau telah menang … Lavinia adalah istrimu; jangan dorong kebencianmu lebih jauh” (936–938).</p>
      <p>Aeneas ragu, dan ucapan itu mulai menggoyahkannya. Lalu ia melihat sabuk Pallas di bahu Turnus (merah): sabuk pedang yang diambil Turnus dari Pallas muda, yang telah dijanjikan Aeneas untuk dilindungi, ketika ia membunuhnya di Buku 10.</p>
      ${poem(12, 945, 952, "Ia, setelah matanya meneguk pengingat duka yang buas dan jarahan itu, tersulut oleh amarah dan mengerikan dalam kemurkaannya: “Kau, berpakaian jarahan dari milikku sendiri, akan direnggut dariku? Pallas, Pallas mengorbankanmu dengan luka ini dan menuntut hukumannya dari darahmu yang jahat.” Sambil mengucapkan ini, ia membenamkan pedang di dada di hadapannya, menyala-nyala; dan anggota tubuh Turnus lemas dalam dingin, dan nyawanya dengan erangan lari, penuh dendam, ke bawah menuju bayang-bayang.")}
      ${scanned('12.952')}
      <p>Bacalah buktinya dari dua sisi. Melawan Aeneas: ${la("furiis accensus et ira terribilis")}, bahasa <i>furor</i>, yang telah dikecam puisi ini pada orang lain; dan ${la("parcere subiectis")} milik Anchises. Untuk Aeneas: ${la('pietas')} kepada Pallas dan ayahnya Evander, kewajiban membalas dendam. Baris 951 mengulang kata-kata yang menggambarkan Aeneas sendiri dalam badai, ${la("solvuntur frigore membra")} (1.92): puisi ini berakhir di tempat ia dimulai, dengan anggota tubuh seorang pria yang lemas karena takut. Dan kata terakhirnya adalah ${la('umbras')}.</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "Sabuk Pallas",
  },
];

export const PLATES = {
  road: { text: "Rute bangsa Troya di Buku 4 sampai 7: Carthage, Sisilia, Cumae (pintu masuk dunia bawah), Sungai Tiber.", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "Tempat-tempat di Buku 4 sampai 12: biru untuk bangsa Italia dalam perang, merah untuk tempat bangsa Troya mendarat.", facts: () => M.PLACES.map(p => [p.name, `Buku ${p.book}`]) },
  towers: { text: "Menara-menara Carthage, dimulai lalu ditinggalkan selagi sang ratu jatuh cinta (4.86-88).", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "Derek, setinggi langit, menganggur: “pendent opera interrupta” (4.88-89).", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "Para pemuda tidak lagi berlatih perang atau membangun pelabuhan dan benteng (4.86-88).", facts: () => [] },
  fama: { text: "Fama: mula-mula kecil, ia tumbuh saat berjalan sampai kepalanya di awan (4.175-177).", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "Sebanyak mata, lidah, mulut, dan telinga seperti jumlah bulunya (4.181-183). Gambar menunjukkan sebuah contoh.", facts: () => [["mata yang ditampilkan", String(M.EYES)], ["lidah yang ditampilkan", String(M.TONGUES)]] },
  cities: { text: "Ia duduk di atap-atap dan menara-menara tinggi dan menakuti kota-kota besar (4.186-187).", facts: () => [] },
  didoSpeech: { text: "Pidato Dido, 4.305-330, satu batang per baris. Merah: baris dengan pertanyaan.", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "Jawaban Aeneas, 4.333-361. Biru: baris yang menyeru takdir, para dewa, atau Italia.", facts: () => [['lines', String(M.AEN_SP.length)], ["kata-kata terakhir", "Italiam non sponte sequor"]] },
  grove: { text: "Hutan mereka yang mati karena cinta, di Padang Perkabungan (6.440-444).", facts: () => [] },
  sychaeus: { text: "Sychaeus, suami pertama Dido, yang “menyamai cintanya” (6.474).", facts: () => [] },
  didoShade: { text: "Bayangan Dido berpaling tanpa sepatah kata pun, sekeras batu api atau batu karang Marpesia (6.469-471).", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "Aeneas menangis dan memohon: “invitus, regina, tuo de litore cessi” (6.460).", facts: () => [] },
  moon: { text: "Perumpamaan: seperti orang melihat, atau mengira telah melihat, bulan baru terbit di antara awan (6.453-454).", facts: () => [] },
  parade: { text: "Jiwa-jiwa bangsa Romawi masa depan, dari Romulus sampai Augustus (6.756-886).", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "Augustus Caesar, divi genus, yang akan mendirikan zaman keemasan lagi (6.791-794).", facts: () => [['6.792', "Augustus Caesar, divi genus"]] },
  anchises: { text: "Anchises menunjukkan kepada putranya bangsa Romawi yang akan datang dari sebuah gundukan di dunia bawah (6.752-755).", facts: () => [] },
  artes: { text: "Seni-seni Roma: memerintah bangsa-bangsa, menegakkan adat dalam kedamaian, mengampuni yang takluk, memerangi yang congkak (6.851-853).", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "Turnus, raja bangsa Rutuli, helmnya berjambul Chimaera dan perisainya menampilkan Io (7.783-792).", facts: () => [] },
  field: { text: "Gandum yang belum dituai yang ia lintasi tanpa melukai bulir-bulirnya yang lembut (7.808-809).", facts: () => [] },
  camilla: { text: "Camilla, pemimpin bangsa Volsci: seorang prajurit, bukan pemintal wol (7.803-807).", facts: () => [] },
  amasenus: { text: "Sungai Amasenus yang banjir, menghalangi pelarian Metabus (11.547-549).", facts: () => [] },
  metabus: { text: "Metabus, raja Privernum yang diasingkan, yang berenang mengejar putrinya (11.539-566).", facts: () => [] },
  javelin: { text: "Tombak itu, dengan sang bayi terbungkus kulit pohon gabus dan terikat di bagian tengahnya (11.552-555).", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "Metabus menjanjikan putrinya kepada Diana sebagai pelayannya (11.557-560).", facts: () => [] },
  keep: { text: "Apa yang diminta Juno untuk dipertahankan: nama, bahasa, dan pakaian Latin, raja-raja Alba, ras Romawi yang kuat dalam keberanian Italia (12.823-827).", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "Apa yang jatuh: “occidit, occideritque sinas cum nomine Troia” (12.828).", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "Aeneas, yang ragu, lalu melihat sabuk itu (12.938-946).", facts: () => [] },
  turnusDuel: { text: "Turnus berlutut pada satu kaki, seorang pemohon (12.926-938).", facts: () => [] },
  shield: { text: "Perisai berlapis tujuh yang ditembus tombak (12.924-925).", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "Tombak itu terbang seperti angin puyuh hitam (12.923-924).", facts: () => [] },
  belt: { text: "Sabuk Pallas, yang dibunuh Turnus di Buku 10. Melihatnya, Aeneas membunuh Turnus (12.941-950).", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
