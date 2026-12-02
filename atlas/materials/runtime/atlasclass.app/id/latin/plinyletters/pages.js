// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Terjemahan ditulis untuk Atlas.";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Pliny, <i>Letters</i> ${l}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Plinius: hantu, Trajanus, dan Calpurnia", sub: "Surat 7.27, 10.5–7, 10.37, 10.90, 6.4, dan 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "Tempat-tempat dalam surat",
  },
  {
    kicker: '3.1', title: "Apakah hantu ada? Curtius Rufus", sub: "Surat 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "Waktu luang memberiku kesempatan untuk belajar dan kamu kesempatan untuk mengajar. Maka aku sangat ingin tahu apakah menurutmu hantu itu ada dan memiliki wujud sendiri serta suatu kekuatan ilahi, atau apakah, kosong dan tak nyata, mereka mengambil bentuk dari ketakutan kita.")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "Kepada pria yang ketakutan itu ia berkata bahwa ia adalah Africa, meramalkan masa depan: ia akan pergi ke Roma dan memegang jabatan, bahkan akan kembali ke provinsi yang sama dengan kekuasaan tertinggi, dan meninggal di sana. Semuanya terjadi.")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "Africa meramalkan masa depannya",
  },
  {
    kicker: '3.1', title: "Rumah berhantu di Athena", sub: "Surat 7.27.5–8",
    body: `
      <p class="lede">Cerita kedua lebih mengerikan, kata Pliny: sebuah rumah di Athena yang tak bisa ditinggali siapa pun.</p>
      ${prose('7.27', 5, 5, "Di Athena ada sebuah rumah yang luas dan lapang, tetapi terkenal buruk dan mematikan. Di tengah keheningan malam terdengar bunyi besi, dan jika kamu menyimak lebih saksama, gemerincing rantai, mula-mula dari kejauhan, lalu dari dekat: segera tampak sebuah penampakan, lelaki tua yang kurus kering dan kotor, berjanggut panjang dan berambut kaku; di kakinya ia memakai dan menggoyang-goyangkan belenggu, di tangannya rantai.")}
      <p>Rumah itu dijual atau disewakan dengan harga yang mencurigakan murahnya, dan filsuf <b>Athenodorus</b> (merah pada gambar) tetap mengambilnya, ${la("immo tanto magis")}, bahkan lebih lagi. Ia menyuruh meletakkan dipan di bagian depan rumah, meminta lembaran, stilus, dan lampu, menyuruh orang-orangnya ke ruang dalam, lalu menulis, agar pikiran yang kosong tidak mengarang ketakutan.</p>
      ${prose('7.27', 8, 8, "Mula-mula, seperti di mana pun, keheningan malam; lalu besi dipukul, rantai digerakkan. Ia tidak mengangkat matanya, tidak meletakkan stilusnya, tetapi menguatkan hatinya dan menutupnya dari telinganya. Lalu gemuruh makin keras, makin mendekat, dan kini terdengar seakan di ambang pintu, kini seakan di dalam. Ia menoleh, melihat dan mengenali sosok yang telah diceritakan kepadanya.")}
      <p>Perhatikan <b>infinitif historis</b> (${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}): infinitif yang dipakai sebagai kata kerja utama agar peristiwanya terasa bergegas. Dan peningkatan bunyinya: ${la("longius primo, deinde e proximo")}, ${la("iam ut in limine, iam ut intra limen")}. Pliny menceritakan kisah hantu dengan cara yang semestinya, makin lama makin dekat.</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "Athenodorus di lembarannya",
  },
  {
    kicker: '3.2', title: "Hantu itu menunjukkan jalan", sub: "Surat 7.27.9–11",
    body: `
      <p class="lede">Hantu itu melambai; Athenodorus memberi isyarat agar ia menunggu dan terus menulis. Ketika hantu itu menggemerincingkan rantainya di atas kepalanya, ia mengambil lampu dan mengikutinya.</p>
      ${prose('7.27', 9, 11, "Ia berdiri dan memanggil dengan jarinya, seperti orang yang mengajak. Sebaliknya ia mengisyaratkan dengan tangan agar menunggu sebentar dan kembali membungkuk pada lilin dan stilusnya. Hantu itu menggemerincingkan rantainya di atas kepala si penulis. Ia menoleh: hantu itu melambai lagi seperti tadi, dan tanpa menunda ia mengambil lampu dan mengikuti. Hantu itu berjalan dengan langkah lambat, seakan berat oleh rantai. Setelah berbelok ke halaman rumah, tiba-tiba ia lenyap dan meninggalkan temannya. Ditinggalkan, ia mencabut rumput dan dedaunan lalu meletakkannya di tempat itu sebagai tanda. Keesokan harinya ia menemui para hakim, menganjurkan agar mereka memerintahkan tempat itu digali. Ditemukan tulang-tulang yang terjerat dan terbelit rantai, yang oleh tubuh yang membusuk karena waktu dan tanah telah ditinggalkan telanjang dan termakan di dalam rantai itu; tulang-tulang itu dikumpulkan dan dimakamkan atas biaya negara. Setelah arwah-arwah itu dibaringkan dengan layak, rumah itu bebas dari mereka.")}
      <p>Gambar ini mengikuti perjalanan itu: hantu (biru) menuntun dari bagian depan rumah ke halaman, lenyap, dan tulang-tulang digali. Cerita ini bertumpu pada keyakinan Romawi: orang mati tanpa pemakaman yang layak tak bisa beristirahat (${la("rite conditis manibus")}, setelah arwah dimakamkan dengan layak). Ketenangan Athenodorus adalah intinya: seorang filsuf menghadapi kengerian dengan akal, dan memecahkannya.</p>
      <p>Tata bahasa yang perlu diperhatikan: <b>ablatif absolut</b> (${la("rite conditis manibus")}); partisip yang sepadan dengan kata bendanya di seluruh kalimat (${la("ossa inserta catenis et implicita")}); dan peralihan antara perfek dan presen yang hidup (${la("stabat … significat … insonabat … respicit")}).</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "Dari ruang depan ke halaman",
  },
  {
    kicker: '3.2', title: "Pemotongan rambut, dan bahaya yang terhindar", sub: "Surat 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "Dan hal-hal ini memang kupercaya atas perkataan mereka yang menegaskannya; yang ini dapat kutegaskan kepada orang lain. Aku punya seorang budak merdeka, bukan orang yang buta huruf. Adiknya tidur di ranjang yang sama dengannya. Ia seperti melihat seseorang duduk di dipan, mendekatkan pisau ke kepalanya, bahkan memotong rambut dari ubun-ubunnya. Ketika hari terang, ia sendiri didapati gundul di sekitar ubun-ubun, dan rambut yang tergeletak ditemukan.")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "Rambut dipotong di malam hari",
  },
  {
    kicker: '3.4', title: "Saluran air untuk Nicomedia dan Sinope", sub: "Surat 10.37 dan 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "Untuk sebuah saluran air, tuanku, orang Nicomedia telah menghabiskan 3,318,000 sesterces; ia dibiarkan belum selesai dan bahkan dirobohkan; lagi-lagi 200,000 dikeluarkan untuk saluran air yang lain. Ini pun ditinggalkan, dan biaya baru diperlukan agar mereka yang telah membuang begitu banyak uang dengan sia-sia memiliki air. Aku sendiri pergi ke sebuah mata air yang sangat murni, dari situlah air tampaknya harus disalurkan, seperti yang dicoba pada awalnya, dengan konstruksi berlengkung, agar tidak hanya sampai ke bagian kota yang datar dan rendah. Sangat sedikit lengkung yang masih berdiri: beberapa dapat dibangun kembali dari batu persegi yang diambil dari pekerjaan sebelumnya; sebagian, menurutku, harus dikerjakan dengan bata, karena itu lebih mudah dan lebih murah.")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "Orang Sinope, tuanku, kekurangan air; tampaknya air yang baik dan berlimpah dapat disalurkan dari penanda mil keenam belas. Namun tepat di sumbernya ada sebuah tempat sepanjang sedikit lebih dari seribu langkah yang mencurigakan dan lunak, yang sementara ini kuperintahkan untuk diperiksa dengan biaya kecil, apakah ia dapat menerima dan menopang konstruksi itu. Uang yang dikumpulkan lewat perhatian kami tidak akan kurang, jika engkau, tuanku, mengabulkan jenis pekerjaan ini demi kesehatan dan kenyamanan sebuah koloni yang sangat kehausan.")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "Lengkung dari batu dan bata",
  },
  {
    kicker: '3.5', title: "Kewarganegaraan untuk dokter Pliny", sub: "Surat 10.5, 10.6, dan 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "Tahun lalu, tuanku, ketika aku diganggu penyakit yang sangat berat hingga membahayakan nyawa, aku mengambil seorang tabib; untuk kepedulian dan ketekunannya aku hanya dapat membalas dengan rasa terima kasih yang setimpal melalui kemurahan hatimu. Maka aku memohon agar engkau memberinya kewarganegaraan Romawi. Sebab ia berstatus orang asing, dimerdekakan oleh seorang wanita asing. Ia bernama Harpocras; nyonya pelindungnya adalah Thermuthis, putri Theon, yang sudah lama meninggal.")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "Aku telah memutuskan, mengikuti kebiasaan para kaisar, untuk tidak memberikan kewarganegaraan Alexandria dengan sembarangan. Tetapi karena engkau telah memperoleh kewarganegaraan Romawi bagi Harpocras, tabibmu, aku tak sampai hati menolak permintaanmu yang ini juga. Engkau perlu memberitahuku dari distrik mana ia berasal, agar aku dapat mengirimimu surat untuk temanku Pompeius Planta, prefek Mesir.")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "Alexandria dulu, baru Romawi",
  },
  {
    kicker: '3.6', title: "Surat-surat untuk Calpurnia", sub: "Surat 6.4 dan 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "Tetapi kini pikiran tentang ketidakhadiranmu sekaligus penyakitmu menakutiku dengan kecemasan yang tak pasti dan beraneka. Aku takut akan segalanya, aku membayangkan segalanya, dan, seperti sifat orang yang ketakutan, aku mengarang justru hal-hal yang paling kutakuti. Karena itu aku memohon dengan lebih mendesak, agar kamu mengurus ketakutanku dengan satu atau bahkan dua surat setiap hari. Sebab aku akan lebih tenang selama membaca, dan begitu selesai membaca aku akan takut lagi.")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "Kamu menulis bahwa kamu sangat terpengaruh oleh ketidakhadiranku dan bahwa kamu punya satu hiburan, yaitu memegang buku-bukuku sebagai ganti diriku, bahkan sering menaruhnya di tempatku. Aku senang kamu merindukan kami, senang kamu merasa tenang dengan penawar ini; sebaliknya aku membaca dan membaca ulang surat-suratmu dan berkali-kali memegangnya seakan baru. Tetapi aku justru makin dinyalakan oleh kerinduan kepadamu: sebab bila surat-suratnya begitu manis, betapa lembut percakapannya! Namun, tulislah sesering mungkin, meski hal ini menyenangkanku sampai menyiksaku.")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "Surat-surat yang bersilang",
  },
];

export const PLATES = {
  province: { text: "Bithynia-Pontus, provinsi Pliny di pantai selatan Laut Hitam, kini di Turki.", facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} M`]] },
  places: { text: "Tempat-tempat dalam surat: Roma (Trajan), Nicomedia dan Sinope (saluran air), Athena dan Kartago (7.27), Alexandria (Harpocras).", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "Curtius Rufus, miskin dan tak dikenal ketika sosok itu muncul, kelak menjadi gubernur Africa.", facts: () => [] },
  africa: { text: "Sosok itu: “Africam se futurorum praenuntiam dixit”, ia berkata bahwa ia adalah Africa, yang meramalkan masa depan.", facts: () => [] },
  prophecy: { text: "Apa yang ia ramalkan, masing-masing tergenapi: “Facta sunt omnia.”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "Rumah di Athena, dalam denah: ruangan-ruangan mengelilingi sebuah halaman.", facts: () => [] },
  area: { text: "Halaman tempat hantu itu lenyap dan tulang-tulang ditemukan.", facts: () => [] },
  athenodorus: { text: "Filsuf Athenodorus, menulis agar pikirannya tak mengarang ketakutan (7.27.7).", facts: () => [] },
  ghost: { text: "Idolon: lelaki tua berantai, memanggil dengan jarinya.", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "Adik si budak merdeka dan anak budak itu, masing-masing dicukur di malam hari (7.27.12-13).", facts: () => [] },
  hair: { text: "Rambut yang terpotong, ditemukan saat fajar (7.27.12-13).", facts: () => [] },
  scrinium: { text: "Meja Domitian, tempat sebuah tuduhan terhadap Pliny ditemukan (7.27.14).", facts: () => [] },
  spring: { text: "Mata air yang murni, cukup tinggi agar air mencapai kota bagian atas.", facts: () => [] },
  arches: { text: "Lengkung-lengkung: beberapa masih berdiri dari batu persegi, sisanya akan dibangun dari bata, lebih mudah dan lebih murah (10.37.2).", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "Saluran di atas lengkung-lengkung itu membawa air.", facts: () => [["Sinope", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "Jalan Harpocras: dimerdekakan oleh wanita asing, lalu warga Alexandria, lalu warga Romawi.", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "Harpocras, tabib Pliny (iatraliptes), seorang budak merdeka Mesir.", facts: () => [] },
  pliny: { text: "Pliny, tertahan di Roma oleh pekerjaannya.", facts: () => [] },
  calpurnia: { text: "Calpurnia, memulihkan diri di Campania.", facts: () => [] },
  epistulae: { text: "Surat-surat yang bersilang: ia meminta satu atau bahkan dua sehari (6.4.5).", facts: () => [["satu hari", `naik ke ${M.PER_DAY}`]] },
  libelli: { text: "Buku-bukunya, yang ia pegang sebagai ganti dirinya (6.7.1).", facts: () => [] },
};
