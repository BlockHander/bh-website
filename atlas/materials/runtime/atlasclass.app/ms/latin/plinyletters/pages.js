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
    kicker: "Bab 3", title: "Pliny: hantu, Trajan dan Calpurnia", sub: "Surat 7.27, 10.5–7, 10.37, 10.90, 6.4 dan 6.7",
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
    kicker: '3.1', title: "Adakah hantu wujud? Curtius Rufus", sub: "Surat 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "Masa lapang memberi saya peluang untuk belajar dan anda peluang untuk mengajar. Maka saya sangat ingin tahu sama ada anda fikir hantu wujud dan mempunyai bentuk sendiri serta kuasa ilahi, atau sama ada, kosong dan tidak nyata, ia mengambil rupa daripada ketakutan kita.")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "Dia berkata kepada lelaki yang ketakutan itu bahawa dia ialah Africa, meramalkan masa depan: dia akan pergi ke Rom dan memegang jawatan, malah akan kembali ke wilayah yang sama dengan kuasa tertinggi, dan mati di sana. Semuanya menjadi kenyataan.")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "Africa meramalkan masa depannya",
  },
  {
    kicker: '3.1', title: "Rumah berhantu di Athens", sub: "Surat 7.27.5–8",
    body: `
      <p class="lede">Cerita kedua lebih menakutkan, kata Pliny: sebuah rumah di Athens yang tiada sesiapa dapat tinggal di dalamnya.</p>
      ${prose('7.27', 5, 5, "Di Athens ada sebuah rumah yang lapang dan luas, tetapi terkenal buruk dan membawa maut. Melalui kesunyian malam kedengaran bunyi besi, dan jika didengar lebih dekat, gemerincing rantai, pada mulanya dari jauh, kemudian dari dekat: tidak lama kemudian muncul sesosok hantu, seorang lelaki tua yang kurus kering dan kotor, berjanggut panjang dan berambut tegak; dia memakai dan menggoncang belenggu di kakinya dan rantai di tangannya.")}
      <p>Rumah itu diiklankan untuk dijual atau disewa pada harga yang mencurigakan murahnya, dan ahli falsafah <b>Athenodorus</b> (merah dalam rajah) tetap mengambilnya, ${la("immo tanto magis")}, malah lebih-lebih lagi. Dia meminta sebuah dipan diletakkan di bahagian hadapan rumah, meminta papan tulis, stilus dan pelita, menghantar orangnya ke bilik dalam, dan menulis, supaya fikiran yang kosong tidak mereka-reka ketakutan.</p>
      ${prose('7.27', 8, 8, "Pada mulanya, seperti di mana-mana, kesunyian malam; kemudian besi dipukul, rantai digerakkan. Dia tidak mengangkat matanya, tidak meletakkan stilusnya, tetapi mengeraskan fikirannya dan menutupnya daripada telinganya. Kemudian bunyi bising bertambah kuat, semakin dekat, dan kini kedengaran seolah-olah di ambang pintu, kini seolah-olah di dalamnya. Dia menoleh, melihat dan mengenali sosok yang diperihalkan kepadanya.")}
      <p>Perhatikan <b>infinitif sejarah</b> (${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}): infinitif yang digunakan sebagai kata kerja utama untuk menjadikan tindakan itu bergegas. Dan bunyi yang kian memuncak: ${la("longius primo, deinde e proximo")}, ${la("iam ut in limine, iam ut intra limen")}. Pliny menceritakan kisah hantu seperti yang sepatutnya diceritakan, semakin lama semakin menghampiri.</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "Athenodorus di papan tulisnya",
  },
  {
    kicker: '3.2', title: "Hantu itu menunjukkan jalan", sub: "Surat 7.27.9–11",
    body: `
      <p class="lede">Hantu itu memanggil dengan isyarat; Athenodorus melambai agar ia menunggu dan terus menulis. Apabila ia menggoncang rantainya di atas kepalanya, dia mengambil pelita dan mengikutinya.</p>
      ${prose('7.27', 9, 11, "Ia berdiri dan memanggil dengan jarinya seperti orang yang memanggil. Dia pula memberi isyarat dengan tangannya agar ia menunggu sebentar dan membongkok semula ke lilin dan stilusnya. Ia menggoncang rantainya di atas kepala penulis itu. Dia menoleh: ia memanggil lagi seperti tadi, dan tanpa berlengah dia mengambil pelita dan mengikutinya. Ia berjalan dengan langkah perlahan, seolah-olah berat dengan rantai. Selepas ia membelok ke halaman rumah, tiba-tiba ia menghilang dan meninggalkan temannya. Ditinggalkan, dia mencabut rumput dan daun lalu meletakkannya di tempat itu sebagai tanda. Keesokan harinya dia pergi kepada para majistret dan menasihati mereka supaya memerintahkan tempat itu digali. Tulang ditemui, terikat dan berselirat dalam rantai, yang telah dibiarkan telanjang dan dimakan oleh badan yang reput oleh masa dan tanah; ia dikumpulkan dan dikebumikan dengan perbelanjaan awam. Setelah roh-roh itu ditenteramkan dengan sewajarnya, rumah itu bebas daripada mereka.")}
      <p>Rajah mengikuti perjalanan itu: hantu (biru) memimpin dari bahagian hadapan rumah ke halaman, menghilang, dan tulang digali. Cerita ini berpaksikan kepercayaan Rom: orang mati tanpa pengebumian yang betul tidak dapat berehat (${la("rite conditis manibus")}, setelah roh dikebumikan dengan sewajarnya). Ketenangan Athenodorus ialah intinya: seorang ahli falsafah menghadapi kengerian dengan akal, dan menyelesaikannya.</p>
      <p>Tatabahasa untuk diperhatikan: <b>ablatif mutlak</b> (${la("rite conditis manibus")}); participel yang sepadan dengan kata nama merentasi ayat (${la("ossa inserta catenis et implicita")}); dan peralihan antara sempurna dan kini yang hidup (${la("stabat … significat … insonabat … respicit")}).</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "Dari bilik hadapan ke halaman",
  },
  {
    kicker: '3.2', title: "Rambut yang dipotong, dan bahaya yang terlepas", sub: "Surat 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "Dan perkara ini saya percaya atas kata-kata mereka yang mengesahkannya; ini boleh saya sahkan kepada orang lain. Saya mempunyai seorang hamba yang dibebaskan, bukan tidak berpelajaran. Adik lelakinya tidur di katil yang sama dengannya. Dia seolah-olah melihat seseorang duduk di atas dipan, membawa pisau cukur ke kepalanya malah memotong rambut dari ubun-ubunnya. Apabila siang tiba, dia sendiri telah dicukur di sekeliling ubun-ubun, dan rambut itu didapati terbaring di situ.")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "Rambut dipotong pada waktu malam",
  },
  {
    kicker: '3.4', title: "Saluran air untuk Nicomedia dan Sinope", sub: "Surat 10.37 dan 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "Untuk satu saluran air, tuanku, rakyat Nicomedia membelanjakan 3,318,000 sesterce; ia dibiarkan tidak siap dan malah dirobohkan; sekali lagi 200,000 dibayar untuk saluran air lain. Ini juga ditinggalkan, dan perbelanjaan baharu diperlukan supaya mereka yang telah membazir wang sebanyak itu dapat mempunyai air. Saya sendiri pergi ke mata air yang sangat jernih yang daripadanya air sepatutnya dibawa, seperti yang dicuba pada mulanya, melalui binaan gerbang, supaya ia tidak sampai hanya ke bahagian bandar yang rata dan rendah. Sangat sedikit gerbang yang masih berdiri; beberapa lagi juga boleh didirikan daripada batu bersegi yang diambil dari kerja terdahulu; sebahagian, saya fikir, perlu dibuat daripada bata, kerana itu lebih mudah dan lebih murah.")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "Rakyat Sinope, tuanku, kekurangan air; nampaknya air yang baik dan banyak boleh dibawa dari batu tanda keenam belas. Namun betul-betul di sumbernya ada satu tempat yang panjangnya sedikit lebih daripada seribu langkah yang mencurigakan dan lembut, yang buat sementara waktu saya telah perintahkan diperiksa dengan perbelanjaan kecil, sama ada ia boleh menanggung dan menyokong binaan itu. Wang yang dikumpulkan melalui usaha kami tidak akan kurang, jika tuanku memberikan jenis kerja ini demi kesihatan dan keselesaan sebuah tanah jajahan yang sangat dahaga.")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "Gerbang batu dan bata",
  },
  {
    kicker: '3.5', title: "Kewarganegaraan untuk doktor Pliny", sub: "Surat 10.5, 10.6 dan 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "Tahun lalu, tuanku, saya diganggu penyakit yang sangat serius sehingga membahayakan nyawa saya, lalu saya mengambil seorang doktor; atas penjagaan dan perhatiannya saya hanya dapat membalas terima kasih yang setimpal melalui kebaikan keizinan tuanku. Maka saya meminta tuanku memberinya kewarganegaraan Rom. Kerana dia berstatus orang asing, dibebaskan oleh seorang wanita asing. Namanya Harpocras; penaungnya ialah Thermuthis, anak perempuan Theon, yang telah lama meninggal.")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "Saya telah memutuskan, mengikut amalan para maharaja, untuk tidak memberi kewarganegaraan Alexandria dengan mudah. Tetapi memandangkan anda telah pun memperoleh kewarganegaraan Rom untuk Harpocras, doktor anda, saya tidak sampai hati menolak permintaan anda ini juga. Anda perlu memaklumkan saya dari daerah mana dia datang, supaya saya dapat menghantar surat kepada rakan saya Pompeius Planta, prefek Mesir.")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "Alexandria dahulu, kemudian Rom",
  },
  {
    kicker: '3.6', title: "Surat kepada Calpurnia", sub: "Surat 6.4 dan 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "Tetapi kini fikiran tentang ketiadaan anda dan penyakit anda menakutkan saya dengan kebimbangan yang tidak menentu dan pelbagai. Saya takut segala-galanya, saya bayangkan segala-galanya, dan, seperti sifat mereka yang takut, saya mereka-reka perkara yang paling saya gerunkan. Maka saya meminta dengan lebih mendesak agar anda menjaga ketakutan saya dengan satu atau dua surat setiap hari. Kerana saya akan lebih tenang semasa membaca, dan sebaik sahaja saya habis membaca saya akan takut semula.")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "Anda menulis bahawa anda terkesan tidak sedikit oleh ketiadaan saya dan anda mempunyai satu penghiburan, bahawa sebagai ganti saya anda memegang buku-buku saya, dan sering meletakkannya di tempat saya. Saya gembira anda merindui kami, gembira anda berehat pada penghiburan ini; saya pula membaca dan membaca semula surat-surat anda dan memegangnya berulang kali seolah-olah baharu. Tetapi saya semakin membara dengan kerinduan kepada anda: kerana apabila surat seseorang begitu manis, betapa menawannya percakapannya! Namun, tulislah sekerap yang anda mampu, walaupun ini menggembirakan saya sehingga menyeksa saya.")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "Surat bersilang",
  },
];

export const PLATES = {
  province: { text: "Bithynia-Pontus, wilayah Pliny di pantai selatan Laut Hitam, kini di Turkey.", facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} CE`]] },
  places: { text: "Tempat-tempat dalam surat: Rom (Trajan), Nicomedia dan Sinope (saluran air), Athens dan Carthage (7.27), Alexandria (Harpocras).", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "Curtius Rufus, miskin dan tidak dikenali ketika sosok itu muncul, kemudian gabenor Africa.", facts: () => [] },
  africa: { text: "Sosok itu: “Africam se futurorum praenuntiam dixit”, dia berkata dia ialah Africa, yang meramalkan masa depan.", facts: () => [] },
  prophecy: { text: "Apa yang diramalkannya, masing-masing tertunai satu demi satu: “Facta sunt omnia.”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "Rumah di Athens, dalam pelan: bilik-bilik mengelilingi sebuah halaman.", facts: () => [] },
  area: { text: "Halaman tempat hantu itu menghilang dan tulang ditemui.", facts: () => [] },
  athenodorus: { text: "Ahli falsafah Athenodorus, menulis supaya fikirannya tidak mereka-reka ketakutan (7.27.7).", facts: () => [] },
  ghost: { text: "Idolon: seorang lelaki tua berantai, memanggil dengan jarinya.", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "Adik hamba yang dibebaskan dan budak hamba itu, masing-masing dicukur pada waktu malam (7.27.12-13).", facts: () => [] },
  hair: { text: "Rambut yang dipotong, ditemui pada waktu subuh (7.27.12-13).", facts: () => [] },
  scrinium: { text: "Meja tulis Domitian, tempat tuduhan terhadap Pliny ditemui (7.27.14).", facts: () => [] },
  spring: { text: "Mata air jernih, cukup tinggi supaya air sampai ke bahagian atas bandar.", facts: () => [] },
  arches: { text: "Gerbang: beberapa masih berdiri daripada batu bersegi, selebihnya akan dibina daripada bata, lebih mudah dan lebih murah (10.37.2).", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "Saluran di atas gerbang membawa air.", facts: () => [["Sinope", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "Perjalanan Harpocras: dibebaskan oleh wanita asing, kemudian warganegara Alexandria, kemudian warganegara Rom.", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "Harpocras, doktor Pliny (iatraliptes), seorang hamba Mesir yang dibebaskan.", facts: () => [] },
  pliny: { text: "Pliny, ditahan di Rom oleh kerjanya.", facts: () => [] },
  calpurnia: { text: "Calpurnia, sedang pulih di Campania.", facts: () => [] },
  epistulae: { text: "Surat bersilang: dia meminta satu atau dua sehari (6.4.5).", facts: () => [["sehari", `naik ke ${M.PER_DAY}`]] },
  libelli: { text: "Buku-bukunya, yang dipegangnya sebagai ganti dirinya (6.7.1).", facts: () => [] },
};
