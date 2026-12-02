// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Terjemahan ditulis untuk Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Pliny, <i>Letters</i> ${cite}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Pliny: letusan Gunung Vesuvius", sub: "Surat 6.16 dan 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "Teluk Naples",
  },
  {
    kicker: '2.1', title: "Surat untuk seorang ahli sejarah", sub: "Surat 6.16.1–3: mengapa Pliny menulis",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "Anda meminta saya menulis kepada anda tentang kematian bapa saudara saya, supaya anda dapat menurunkannya kepada generasi akan datang dengan lebih benar. Saya berterima kasih; kerana saya melihat bahawa, jika kematiannya dimasyhurkan oleh anda, kemuliaan yang tidak akan mati terletak di hadapannya. Kerana walaupun dia mati dalam kemusnahan tanah-tanah yang paling indah, seperti bangsa dan bandar, dalam malapetaka yang tidak dilupakan, seolah-olah dia akan hidup selama-lamanya, dan walaupun dia sendiri menulis banyak karya yang akan kekal, namun keabadian tulisan anda akan menambah banyak kepada kemasyhurannya yang kekal. Bagi saya, saya menganggap diberkati mereka yang dikurniakan oleh anugerah para dewa sama ada melakukan perkara yang layak ditulis atau menulis perkara yang layak dibaca, dan paling diberkati mereka yang dikurniakan kedua-duanya. Di antara mereka bapa saudara saya akan termasuk, melalui buku-bukunya sendiri dan buku-buku anda. Maka saya menerima dengan lebih rela, malah menuntut, apa yang anda minta.")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "Surat 6.16, bahagian demi bahagian",
  },
  {
    kicker: '2.1', title: "Awan seperti pokok pain", sub: "Surat 6.16.4–6: jam ketujuh",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "Dia berada di Misenum dan memerintah armada sendiri. Pada hari kesembilan sebelum Kalends September, kira-kira pada jam ketujuh, ibu saya menunjukkan kepadanya bahawa sebuah awan sedang muncul, luar biasa dari segi saiz dan rupa. Dia telah berjemur, kemudian mandi air sejuk, makan sambil berbaring dan sedang belajar; dia memanggil seliparnya, mendaki ke tempat dari mana keajaiban itu dapat dilihat dengan paling baik. Sebuah awan sedang naik (tidak jelas kepada mereka yang memandang dari jauh dari gunung mana; ia diketahui kemudian ialah Vesuvius) yang rupa dan bentuknya tiada pokok yang dapat menyatakannya lebih baik daripada pokok pain. Kerana, dibawa naik tinggi seolah-olah di atas batang yang sangat panjang, ia mengembang menjadi sejenis dahan, saya percaya kerana, dinaikkan oleh tiupan baharu dan kemudian ditinggalkan tanpa sokongan apabila tiupan itu melemah, atau malah dikalahkan oleh beratnya sendiri, ia menipis ke sisi, kadang-kadang putih, kadang-kadang kotor dan berbintik, mengikut sama ada ia membawa naik tanah atau abu.")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "Awan seperti pokok pain",
  },
  {
    kicker: '2.1', title: "Sarjana menjadi penyelamat", sub: "Surat 6.16.7–12: menuju bahaya",
    body: `
      <p class="lede">Pliny the Elder berangkat untuk mengkaji awan itu dan akhirnya mengetuai usaha penyelamatan. Pliny menandakan perubahan itu dalam satu ayat: ${la("Vertit ille consilium")}, “dia mengubah rancangannya.”</p>
      ${P16(7, 11, "Kepada seorang yang amat berilmu ia kelihatan sesuatu yang hebat, dan patut diketahui dengan lebih dekat. Dia memerintahkan sebuah kapal dayung ringan disediakan; dia memberi saya peluang untuk ikut bersamanya jika saya mahu; saya menjawab bahawa saya lebih suka belajar, dan kebetulan dia sendiri telah memberi saya sesuatu untuk ditulis. Dia sedang meninggalkan rumah; dia menerima sepucuk nota daripada Rectina, isteri Tascus, yang ketakutan oleh bahaya yang menggantung ke atasnya (kerana vilanya terletak di bawah gunung, dan tiada jalan keluar kecuali dengan kapal): dia memohon agar dia menyelamatkannya daripada bahaya yang begitu besar. Dia mengubah rancangannya, dan apa yang telah dimulakannya dengan semangat seorang sarjana dia teruskan dengan semangat seorang wira. Dia melancarkan quadriremes dan menaiki kapal sendiri, untuk membawa bantuan bukan sahaja kepada Rectina tetapi kepada ramai orang (kerana pantai yang indah itu padat didiami). Dia bergegas ke tempat orang lain melarikan diri, dan mengekalkan haluan lurus, dengan kemudi lurus, ke dalam bahaya, begitu bebas daripada ketakutan sehingga dia mendiktekan dan mencatatkan segala pergerakan malapetaka itu, segala bentuknya, sebaik sahaja dia menangkapnya dengan matanya. Abu sudah jatuh ke atas kapal-kapal, lebih panas dan lebih tebal semakin dekat mereka; sudah juga batu apung, dan batu hitam, terbakar dan pecah oleh api; sudah air cetek yang tiba-tiba, dan pantai tersekat oleh runtuhan gunung. Setelah teragak-agak sedikit sama ada dia patut berpatah balik, tidak lama kemudian dia berkata kepada jurumudi, yang menasihatinya berbuat demikian: “Nasib menolong yang berani: tujulah ke Pomponianus.”")}
      <p>Pada peta garis merah mengikutinya: merentasi teluk terbuka menuju pantai di bawah gunung, dipaksa berpaling oleh air cetek dan batu yang jatuh, dan ke selatan bersama angin ke Stabiae, tempat sahabatnya Pomponianus menunggu angin berubah (6.16.12). Sebuah <b>liburnica</b> (kapal dayung ringan yang laju) menjadi ${la('quadriremes')}, kapal perang besar armada: daripada pesiaran seorang ahli sains kepada penyelamatan tentera laut.</p>
      <p>Pliny membina keberanian Pliny the Elder dengan gaya:</p>
      <ul>
        <li><b>Antitesis</b>: ${la("properat illuc unde alii fugiunt")}, dia bergegas ke tempat orang lain melarikan diri; ${la("quod studioso animo incohaverat obit maximo")}, dimulakan sebagai sarjana, diselesaikan sebagai wira.</li>
        <li><b>Poliptoton</b> (perkataan yang diulang dalam bentuk lain): ${la("rectumque cursum recta gubernacula")}.</li>
        <li><b>Anafora</b>: ${la("iam … iam … iam")} (bahagian 11), bahaya menghampiri selangkah demi selangkah, dengan bentuk perbandingan ${la("calidior et densior")}.</li>
        <li>Mottonya, ${la("Fortes fortuna iuvat")}, ialah peribahasa (dalam Terence dan lain-lain): nasib menyebelahi yang berani.</li>
      </ul>
      <p>Malah sarjana itu kekal: dia mendiktekan catatan tentang ${la("omnes illius mali motus omnes figuras")} sambil belayar masuk. Pliny sang pencerita, sementara itu, memilih untuk tinggal di rumah dan belajar (bahagian 7): satu butiran yang penting dalam 6.20.</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "Penyeberangan Pliny the Elder ke Stabiae",
  },
  {
    kicker: '2.2', title: "Stabiae: tenang dalam rumah yang runtuh", sub: "Surat 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "Sementara itu dari Gunung Vesuvius api yang sangat luas dan kobaran yang tinggi bersinar di banyak tempat, cahaya dan kecerahannya dipertingkat oleh kegelapan malam. Dia terus berkata, sebagai penawar bagi ketakutan mereka, bahawa itu ialah api yang ditinggalkan oleh orang desa yang panik dan vila yang ditinggalkan terbakar dalam kekosongan. Kemudian dia menyerahkan dirinya kepada rehat dan tidur dengan tidur yang benar-benar nyenyak; kerana nafasnya, yang disebabkan oleh susuk tubuhnya agak berat dan kuat, didengar oleh mereka yang melalui ambang pintu. Tetapi halaman yang menjadi laluan masuk ke biliknya kini telah naik begitu tinggi, dipenuhi abu bercampur batu apung, sehingga jika dia tinggal lebih lama di bilik tidur dia akan dinafikan jalan keluar. Dikejutkan, dia keluar dan menyertai semula Pomponianus dan yang lain, yang telah berjaga. Mereka berunding bersama sama ada untuk tinggal di bawah bumbung atau berkeliaran di tempat terbuka. Kerana bangunan bergoyang dengan gegaran yang kerap dan kuat dan, seolah-olah terkoyak dari asasnya, kelihatan bergerak kini ke sana, kini ke sini, dan kembali semula. Di bawah langit terbuka, sebaliknya, jatuhan batu apung, walaupun ringan dan berliang, ditakuti; namun perbandingan bahaya memilih ini; dan baginya akal mengalahkan akal, bagi yang lain ketakutan mengalahkan ketakutan. Mereka meletakkan bantal di kepala dan mengikatnya dengan kain; ini perlindungan mereka daripada apa yang jatuh.")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "Halaman di Stabiae dipenuhi",
  },
  {
    kicker: '2.2', title: "Kematian Pliny the Elder", sub: "Surat 6.16.17–22",
    body: `
      <p class="lede">Pada waktu subuh di tempat lain, di Stabiae ia lebih gelap daripada mana-mana malam. Pliny the Elder turun ke pantai, berbaring di atas cadar, dan meninggal di sana.</p>
      ${P16(17, 20, "Kini siang di tempat lain; di sana, malam yang lebih hitam dan lebih tebal daripada semua malam; namun banyak obor dan pelbagai cahaya memecahkannya. Mereka memutuskan untuk keluar ke pantai dan melihat dari dekat sama ada laut kini membenarkan apa-apa; ia masih ganas dan menentang mereka. Di sana, berbaring di atas cadar yang dibentangkan, dia meminta air sejuk sekali dan lagi lalu meminumnya. Kemudian api, dan bau sulfur yang mendahului api, membuat yang lain melarikan diri dan membangunkannya. Bersandar pada dua budak hamba muda dia berdiri dan serta-merta rebah, seperti yang saya fahami, kerana pernafasannya tersekat oleh asap yang lebih tebal dan batang tekaknya tertutup, yang pada dirinya memang lemah dan sempit secara semula jadi dan kerap meradang. Apabila cahaya siang kembali (ia hari ketiga daripada hari yang terakhir dilihatnya), jasadnya ditemui utuh, tidak cedera dan bertutup, tepat seperti ketika dia berpakaian: rupanya lebih menyerupai orang yang berehat daripada orang yang mati.")}
      <p>Pliny menceritakannya dengan terkawal. Pliny the Elder tidak mati dalam tindakan tetapi dengan senyap: ${la("innitens servolis duobus assurrexit et statim concidit")}. Pliny memberikan sebab dengan suaranya sendiri (${la("ut ego colligo")}, “seperti yang saya fahami”): dia tiada di situ, dan mengatakannya. Imej terakhir, ${la("habitus corporis quiescenti quam defuncto similior")}, kembali kepada ketenangan malam sebelumnya: dia kelihatan tidur.</p>
      <p><b>Hari ketiga.</b> Orang Rom mengira secara inklusif: ${la('tertius')} daripada hari dia terakhir dilihat ialah dua hari kemudian mengikut pengiraan kita. Jasadnya ditemui di tempat terbuka tempat dia rebah.</p>
      ${P16(21, 22, "Sementara itu di Misenum ibu saya dan saya — tetapi ini tiada kaitan dengan sejarah, dan anda tidak mahu tahu apa-apa kecuali tentang kematiannya. Maka saya akan menamatkannya. Saya akan menambah satu perkara: bahawa saya telah melalui segala yang saya hadiri dan segala yang saya dengar serta-merta, ketika perkara paling benar diingati. Anda akan memilih apa yang paling penting; kerana satu perkara menulis surat, perkara lain sejarah; satu perkara menulis kepada rakan, perkara lain kepada semua orang. Selamat tinggal.")}
      <p>Bahagian 21 terputus di tengah ayat (<b>aposiopesis</b>): ${la("Interim Miseni ego et mater —")}. Pliny menghentikan dirinya, dan Tacitus meminta lebih banyak, itulah sebabnya kita ada 6.20. Penutup itu mempertahankan catatan sebagai catatan saksi mata (${la("omnia me quibus interfueram")}) dan menyerahkannya kepada ahli sejarah.</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "Di pantai di Stabiae",
  },
  {
    kicker: '2.3', title: "Misenum: seorang pemuda membaca Livy", sub: "Surat 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "Saya tidak pasti sama ada saya patut menyebutnya ketabahan atau kenekadan (kerana saya dalam tahun kelapan belas saya): saya meminta sebuah buku Titus Livy dan, seolah-olah senang lapang, saya membaca, malah membuat petikan yang telah saya mulakan. Lihat: seorang rakan bapa saudara saya yang baru datang kepadanya dari Spain, apabila melihat ibu saya dan saya duduk, dan saya malah membaca, memarahi kesabarannya dan sikap tidak peduli saya. Dengan perhatian yang tidak kurang saya meneruskan bacaan saya.")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "Selain itu, kami melihat laut disedut kembali ke dalam dirinya dan, seolah-olah, ditolak balik oleh gempa bumi. Pasti pantai telah bergerak ke hadapan dan menahan banyak hidupan laut di atas pasir kering. Di sebelah lain awan hitam dan mengerikan, dikoyakkan oleh larian nafas berapi yang berpusing dan bergetar, ternganga menjadi bentuk-bentuk nyalaan yang panjang; ini seperti kilat, dan lebih besar.")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "Laut surut di Misenum",
  },
  {
    kicker: '2.4', title: "Pelarian dalam gelap", sub: "Surat 6.20.11–20",
    body: `
      <p class="lede">Awan itu turun ke atas laut dan bandar. Pliny dan ibunya meninggalkan jalan dan duduk dalam kegelapan seperti bilik tertutup dengan pelita dipadamkan.</p>
      ${P20(12, 14, "Kemudian ibu saya merayu, mendesak, memerintahkan saya melarikan diri dengan apa cara sekalipun; seorang pemuda boleh, katanya; dia, yang berat dengan usia dan badan, akan mati dengan baik jika dia bukan punca kematian saya. Saya, sebaliknya, berkata saya tidak akan diselamatkan kecuali bersamanya; kemudian, memegang tangannya, saya memaksanya mempercepat langkah. Dia akur dengan berat hati dan menyalahkan dirinya kerana melambatkan saya. Kini abu, walaupun masih jarang. Saya menoleh ke belakang: kegelapan yang tebal menjulang di belakang kami, yang, tercurah ke atas tanah seperti torrent, mengikuti kami. “Marilah kita menepi,” kata saya, “selagi kita boleh melihat, supaya kita tidak ditolak di jalan dan dipijak dalam gelap oleh orang ramai yang berjalan bersama kita.” Kami baru sahaja duduk, dan malam tiba: bukan seperti malam tanpa bulan atau berawan, tetapi seperti di tempat tertutup apabila pelita dipadamkan. Anda dapat mendengar jeritan wanita, tangisan bayi, laungan lelaki; ada yang mencari ibu bapa, ada yang mencari anak, ada yang mencari pasangan dengan suara mereka, mengenali mereka melalui suara mereka; ada yang meratapi nasib mereka sendiri, ada yang nasib keluarga mereka; ada yang kerana takut mati berdoa untuk mati.")}
      <p>Baca gayanya:</p>
      <ul>
        <li><b>Asindeton</b>: ${la("orare hortari iubere")}, tiga kata kerja, tiada “dan,” dalam infinitif sejarah (infinitif yang digunakan sebagai kata kerja utama untuk tindakan pantas).</li>
        <li><b>Simile</b>: ${la("torrentis modo")}, awan mencurah seperti torrent; ${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}, kegelapan diukur dengan dua jenis malam.</li>
        <li><b>Trikolon dan anafora</b>: ${la("ululatus feminarum, infantum quiritatus, clamores virorum")}; ${la("alii … alii … alii")}; ${la("vocibus requirebant, vocibus noscitabant")}.</li>
        <li><b>Paradoks</b>: ${la("metu mortis mortem precarentur")}.</li>
      </ul>
      <p>Ada yang menyangka para dewa telah pergi dan malam terakhir dunia telah tiba (6.20.15). Cahaya yang kembali ialah api, kemudian gelap semula, dan abu yang begitu berat sehingga mereka terpaksa terus berdiri dan mengibasnya (6.20.16). Pliny mengakui satu penghiburannya: ${la("me cum omnibus, omnia mecum perire")}, “bahawa saya mati bersama segala-galanya, dan segala-galanya bersama saya” (6.20.17).</p>
      ${P20(18, 18, "Akhirnya kegelapan itu menipis dan hanyut pergi seolah-olah menjadi asap atau kabus; tidak lama kemudian siang yang sebenar; matahari malah bersinar, tetapi suram, seperti lazimnya ketika berlaku gerhana. Pada mata yang masih menggeletar segala-galanya kelihatan berubah, dan diliputi abu tebal seolah-olah salji.")}
      <p>Mereka kembali ke Misenum dan menunggu, ${la("spe ac metu")}, berita tentang Pliny the Elder. Surat itu berakhir dengan menyerahkan kepada Tacitus sebuah kisah “sama sekali tidak layak untuk sejarah,” ${la("nequaquam historia digna")}: rendah hati, dan sedar bahawa ia akan dibaca.</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "Awan hitam mengikuti mereka",
  },
  {
    kicker: '2.4', title: "Membaca Pliny: satu ayat, perkataan demi perkataan", sub: "participel, klausa dan kes yang menjadi tempat bergantungnya",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11, perkataan demi perkataan",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "Teluk Naples: teluk antara Tanjung Misenum dan semenanjung Sorrento. Pliny menamakan lengkung pantainya sinus.", facts: () => [["Misenum ke Stabiae", `kira-kira ${M.CROSS_KM} km, lurus`], ["Misenum ke Vesuvius", `kira-kira ${M.VESUV_KM} km`]] },
  land: { text: "Pantai Campania, dipermudah daripada garis pantai hari ini. Pada 79 CE pantai berhampiran Herculaneum dan Pompeii terletak lebih jauh ke pedalaman; letusan menolaknya keluar.", facts: () => [] },
  vesuvius: { text: "Vesuvius, berhampiran tengah daratan sekeliling teluk dan kelihatan dari hampir mana-mana tempat padanya. Tiangnya dilukis sedang membesar.", facts: () => [['date', `${M.DATE} Ogos 79 CE (manuskrip)`]] },
  places: { text: "Bandar-bandar di teluk: Misenum (armada), Puteoli dan Neapolis di utara; Herculaneum, Pompeii dan Stabiae, yang ditimbus, di selatan dan timur.", facts: () => [] },
  elder: { text: "Penyeberangan Pliny the Elder: merentasi teluk menuju pantai di bawah gunung, kemudian, apabila pantai tersekat, ke selatan ke Stabiae.", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "Pelarian anak saudaranya: keluar dari Misenum bersama ibunya, kemudian keluar dari jalan untuk mengelak orang ramai dalam gelap.", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "Surat 6.16: satu palang bagi setiap bahagian, sepanjang bahagian itu dalam perkataan.", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "Bingkai: Pliny menulis kerana Tacitus memintanya, supaya bapa saudaranya dapat hidup dalam sejarah Tacitus.", facts: () => [['to', "Tacitus"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "Naratif: daripada awan pada jam ketujuh hingga jasad ditemui pada hari ketiga.", facts: () => [['sections', '4-20']] },
  mountain: { text: "Vesuvius dari Misenum: awan itu naik dari sebuah gunung yang belum dapat dinamakan sesiapa.", facts: () => [] },
  cloud: { text: "Awan seperti pokok pain: batang yang panjang, kemudian dahan yang mengembang dan menipis ke sisi (6.16.5-6).", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "Abu dan batu apung jatuh dari awan: putih atau kotor dan berbintik, mengikut sama ada ia membawa tanah atau abu.", facts: () => [] },
  hours: { text: "Hari Rom: dua belas jam siang, lebih panjang pada musim panas daripada musim sejuk. Jam ketujuh bermula pada tengah hari.", facts: () => [["hari, 24 Ogos", `${f1h(M.DAY_H)} h`], ["satu jam Rom", `kira-kira ${Math.round(M.HOUR_MIN)} min`]] },
  villa: { text: "Rumah Pomponianus di Stabiae: bilik tidur (cubiculum) bersebelahan halaman (area).", facts: () => [] },
  sleeper: { text: "Pliny the Elder tidur: nafasnya yang berat kedengaran di pintu (6.16.13).", facts: () => [] },
  area: { text: "Halaman dipenuhi abu dan batu apung sehingga pintu bilik tidur akan tersekat (6.16.14).", facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% daripada perjalanan`]] },
  others: { text: "Di tempat terbuka, isi rumah mengikat bantal dengan kain terhadap jatuhan batu apung (6.16.16).", facts: () => [] },
  shore: { text: "Pantai: Pliny the Elder berbaring di atas cadar, minum air sejuk, bangun bersandar pada dua budak hamba dan rebah (6.16.18-19).", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "hari ketiga, dikira secara inklusif" : `hari ke-${M.FOUND}, dikira secara inklusif`)]] },
  sulfur: { text: "Api dan bau sulfur yang mendahuluinya membuat yang lain melarikan diri (6.16.18).", facts: () => [] },
  road: { text: "Jalan keluar dari Misenum, tempat keluarga itu berhenti setelah melepasi bangunan (6.20.8).", facts: () => [] },
  sea: { text: "Laut disedut kembali, pantai maju ke hadapan, hidupan laut ditinggalkan di atas pasir kering (6.20.9).", facts: () => [] },
  family: { text: "Pliny dan ibunya: dia mendesak Pliny meninggalkannya; Pliny memegang tangannya dan menyuruhnya berjalan lebih laju (6.20.12).", facts: () => [["umurnya", n0(M.AGE)]] },
  crowd: { text: "Orang ramai yang mengikut keluarga itu, lebih suka rancangan orang lain daripada rancangan sendiri (6.20.7).", facts: () => [] },
  carts: { text: "Kereta digerakkan ke arah bertentangan di tanah yang rata, tidak tetap walaupun disokong dengan batu (6.20.8).", facts: () => [] },
  blackcloud: { text: "Awan hitam, tercurah ke atas tanah seperti torrent (6.20.13), kemudian kegelapan seperti bilik tertutup dengan pelita padam (6.20.14).", facts: () => [] },
  line11: { text: "Surat 6.16.11 sebagai jubin perkataan: penghujung penyeberangan.", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus: participel sempurna bagi kata kerja deponen, maka aktif dari segi makna, memerihalkan subjek inquit.", facts: () => [] },
  dative: { text: "gubernatori … monenti: datif tunggal, kata nama dan participelnya membingkai perintah tak langsung ut ita faceret.", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
