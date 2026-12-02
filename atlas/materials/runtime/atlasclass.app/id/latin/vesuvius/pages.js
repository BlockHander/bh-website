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
    kicker: "Bab 2", title: "Plinius: letusan Gunung Vesuvius", sub: "Surat 6.16 dan 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "Teluk Napoli",
  },
  {
    kicker: '2.1', title: "Surat untuk seorang sejarawan", sub: "Surat 6.16.1–3: mengapa Pliny menulis",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "Kamu memintaku menulis kepadamu tentang kematian pamanku, agar kamu dapat menyampaikannya kepada generasi mendatang dengan lebih benar. Aku berterima kasih; sebab kulihat bahwa, jika kematiannya dikenal lewat dirimu, kemuliaan abadi terhampar di hadapannya. Sebab meskipun ia gugur dalam kehancuran tanah-tanah yang paling indah, seperti bangsa-bangsa dan kota-kota, dalam bencana yang tak terlupakan, seakan ia akan hidup selamanya, dan meskipun ia sendiri menulis banyak karya yang akan bertahan, tetap saja keabadian tulisan-tulisanmu akan menambah banyak pada kemasyhurannya yang abadi. Bagiku, aku menganggap berbahagia mereka yang oleh anugerah para dewa diberi kesempatan melakukan hal yang layak ditulis atau menulis hal yang layak dibaca, dan paling berbahagia mereka yang diberi keduanya. Di antara mereka pamanku akan ada, lewat buku-bukunya sendiri maupun bukumu. Maka aku menerima dengan lebih rela, bahkan menuntut, apa yang kamu minta.")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "Surat 6.16, bagian demi bagian",
  },
  {
    kicker: '2.1', title: "Awan seperti pinus", sub: "Surat 6.16.4–6: jam ketujuh",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "Ia berada di Misenum dan memimpin armada secara langsung. Pada hari kesembilan sebelum Kalendae September, sekitar jam ketujuh, ibuku menunjukkan kepadanya bahwa sebuah awan muncul, tak biasa dalam ukuran dan rupanya. Ia telah berjemur, lalu mandi air dingin, makan sambil berbaring dan sedang belajar; ia meminta sandalnya, naik ke tempat dari mana keajaiban itu dapat terlihat paling baik. Sebuah awan membubung (bagi mereka yang memandang dari jauh tak jelas dari gunung mana; kemudian diketahui bahwa itu Vesuvius) yang rupa dan bentuknya tak akan diungkapkan pohon mana pun lebih baik daripada pinus. Sebab, terangkat tinggi seakan di atas batang yang sangat panjang, ia melebar menjadi semacam cabang-cabang, kurasa karena, terangkat oleh embusan segar lalu ditinggalkan tanpa penopang ketika embusan melemah, atau bahkan dikalahkan oleh beratnya sendiri, ia menipis ke samping, kadang putih, kadang kotor dan berbercak, tergantung apakah ia membawa tanah atau abu.")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "Awan seperti pinus",
  },
  {
    kicker: '2.1', title: "Sang cendekiawan menjadi penyelamat", sub: "Surat 6.16.7–12: menuju bahaya",
    body: `
      <p class="lede">Pliny Tua berangkat untuk mempelajari awan itu dan akhirnya memimpin penyelamatan. Pliny menandai perubahan itu dalam satu kalimat: ${la("Vertit ille consilium")}, “ia mengubah rencananya.”</p>
      ${P16(7, 11, "Bagi seorang yang sangat terpelajar, hal itu tampak besar dan layak diketahui lebih dekat. Ia memerintahkan sebuah kapal galai ringan disiapkan; ia memberiku kesempatan ikut jika aku mau; aku menjawab bahwa aku lebih suka belajar, dan kebetulan ia sendiri telah memberiku sesuatu untuk ditulis. Ia sedang meninggalkan rumah; ia menerima surat dari Rectina, istri Tascus, yang ketakutan oleh bahaya yang menggantung di atasnya (sebab vilanya terletak di kaki gunung, dan tak ada jalan keluar kecuali lewat kapal): ia memohon agar ia merenggutnya dari bahaya sebesar itu. Ia mengubah rencananya, dan apa yang ia mulai dengan semangat seorang cendekiawan ia selesaikan dengan semangat seorang pahlawan. Ia meluncurkan kapal-kapal quadrireme dan naik sendiri, untuk membawa pertolongan bukan hanya kepada Rectina tetapi kepada banyak orang (sebab pantai yang indah itu padat dihuni). Ia bergegas ke tempat orang-orang lain mengungsi, dan memegang haluan lurus, dengan kemudi lurus, ke dalam bahaya, begitu bebas dari rasa takut sehingga ia mendiktekan dan mencatat semua gerak bencana itu, semua bentuknya, sebagaimana ditangkap matanya. Abu sudah jatuh di atas kapal-kapal, makin panas dan makin tebal semakin dekat mereka; sudah juga batu apung, dan batu-batu hitam, hangus dan pecah oleh api; sudah perairan dangkal yang mendadak, dan pantai-pantai tersumbat oleh runtuhnya gunung. Setelah sedikit ragu apakah ia harus berbalik, segera ia berkata kepada juru mudi yang menasihatinya untuk berbuat demikian: “Keberuntungan menolong yang berani: arahkan ke Pomponianus.”")}
      <p>Pada peta, garis merah mengikutinya: menyeberangi teluk terbuka menuju pantai di kaki gunung, dibelokkan oleh perairan dangkal dan batu-batu yang berjatuhan, lalu ke selatan bersama angin menuju Stabiae, tempat temannya Pomponianus menunggu angin berubah (6.16.12). Sebuah <b>liburnica</b> (kapal galai ringan yang cepat) menjadi ${la('quadriremes')}, kapal perang besar armada: dari perjalanan seorang ilmuwan menjadi penyelamatan angkatan laut.</p>
      <p>Pliny membangun keberanian Pliny Tua dengan gaya:</p>
      <ul>
        <li><b>Antitesis</b>: ${la("properat illuc unde alii fugiunt")}, ia bergegas ke tempat orang lain melarikan diri; ${la("quod studioso animo incohaverat obit maximo")}, dimulai sebagai cendekiawan, diselesaikan sebagai pahlawan.</li>
        <li><b>Poliptoton</b> (kata yang diulang dalam bentuk lain): ${la("rectumque cursum recta gubernacula")}.</li>
        <li><b>Anafora</b>: ${la("iam … iam … iam")} (bagian 11), bahaya yang mendekat selangkah demi selangkah, dengan bentuk perbandingan ${la("calidior et densior")}.</li>
        <li>Semboyannya, ${la("Fortes fortuna iuvat")}, adalah peribahasa (dalam Terence dan lainnya): keberuntungan memihak yang berani.</li>
      </ul>
      <p>Bahkan sang cendekiawan tetap bekerja: ia mendiktekan catatan tentang ${la("omnes illius mali motus omnes figuras")} sambil berlayar masuk. Pliny sang narator, sementara itu, memilih tinggal di rumah dan belajar (bagian 7): rincian yang penting dalam 6.20.</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "Penyeberangan Pliny Tua ke Stabiae",
  },
  {
    kicker: '2.2', title: "Stabiae: tenang di rumah yang tertimbun", sub: "Surat 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "Sementara itu dari Gunung Vesuvius nyala api yang sangat lebar dan kobaran yang tinggi bersinar di banyak tempat, kilau dan terangnya diperkuat oleh gelapnya malam. Ia terus berkata, sebagai obat bagi ketakutan mereka, bahwa itu adalah api yang ditinggalkan orang desa yang panik dan vila-vila terbengkalai yang terbakar dalam kesunyian. Lalu ia menyerahkan diri pada istirahat dan tidur dengan tidur yang benar-benar nyata; sebab napasnya, yang karena tubuhnya yang besar agak berat dan keras, terdengar oleh mereka yang melewati ambang pintu. Tetapi halaman yang menjadi jalan masuk ke kamarnya kini telah meninggi, dipenuhi abu bercampur batu apung, sehingga jika ia tinggal lebih lama di kamar tidur, jalan keluar akan tertutup baginya. Dibangunkan, ia keluar dan bergabung kembali dengan Pomponianus dan yang lain, yang tetap terjaga. Mereka berunding bersama apakah tetap di bawah atap atau mengembara di tempat terbuka. Sebab bangunan-bangunan bergoyang oleh guncangan keras yang sering dan, seakan tercabut dari fondasinya, tampak bergerak ke sini, ke sana, lalu kembali. Di bawah langit terbuka, sebaliknya, jatuhnya batu apung, meski ringan dan berpori, ditakuti; namun perbandingan bahaya memilih yang ini; dan pada dirinya akal mengalahkan akal, pada yang lain ketakutan mengalahkan ketakutan. Mereka menaruh bantal di kepala dan mengikatnya dengan kain; itulah perlindungan mereka terhadap apa yang jatuh.")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "Halaman di Stabiae yang terisi",
  },
  {
    kicker: '2.2', title: "Wafatnya Pliny Tua", sub: "Surat 6.16.17–22",
    body: `
      <p class="lede">Di tempat lain sudah fajar, di Stabiae lebih hitam daripada malam mana pun. Pliny Tua turun ke pantai, berbaring di atas seprai, dan wafat di sana.</p>
      ${P16(17, 20, "Kini di tempat lain sudah siang; di sana, malam yang lebih hitam dan lebih pekat daripada semua malam; namun banyak obor dan aneka cahaya menembusnya. Mereka memutuskan keluar ke pantai dan melihat dari dekat apakah laut kini mengizinkan sesuatu; laut masih tetap liar dan melawan mereka. Di sana, berbaring di atas seprai yang dibentangkan, ia sekali lagi meminta air dingin dan meminumnya. Lalu nyala api, dan bau belerang yang mendahului nyala api, membuat yang lain melarikan diri dan membangunkannya. Bertopang pada dua budak muda ia berdiri dan seketika roboh, sebagaimana kusimpulkan, karena napasnya tersumbat oleh asap yang lebih tebal dan kerongkongannya menutup, yang pada dirinya memang secara alami lemah dan sempit dan sering meradang. Ketika cahaya hari kembali (itu hari ketiga sejak hari terakhir yang ia lihat), jasadnya ditemukan utuh, tak terluka dan tertutup, tepat seperti ia berpakaian: rupanya lebih mirip orang yang beristirahat daripada orang yang meninggal.")}
      <p>Pliny menceritakannya dengan menahan diri. Pliny Tua tidak mati dalam aksi melainkan dengan tenang: ${la("innitens servolis duobus assurrexit et statim concidit")}. Pliny memberikan sebab dengan suaranya sendiri (${la("ut ego colligo")}, “sebagaimana kusimpulkan”): ia tidak ada di sana, dan mengatakannya. Gambaran terakhir, ${la("habitus corporis quiescenti quam defuncto similior")}, kembali ke ketenangan malam sebelumnya: ia tampak tertidur.</p>
      <p><b>Hari ketiga.</b> Orang Romawi menghitung secara inklusif: ${la('tertius')} dari hari ia terakhir terlihat adalah dua hari kemudian menurut hitungan kita. Jasadnya ditemukan di tempat terbuka tempat ia roboh.</p>
      ${P16(21, 22, "Sementara itu di Misenum ibuku dan aku — tetapi ini tak ada hubungannya dengan sejarah, dan kamu tidak ingin tahu apa pun kecuali tentang kematiannya. Jadi aku akan mengakhiri. Satu hal akan kutambahkan: bahwa aku telah menuturkan segala yang kuhadiri dan segala yang kudengar seketika, saat segala hal diingat dengan paling benar. Kamu akan memilih apa yang paling penting; sebab lain halnya menulis surat, lain menulis sejarah; lain menulis untuk seorang teman, lain untuk semua orang. Selamat tinggal.")}
      <p>Bagian 21 terputus di tengah kalimat (<b>aposiopesis</b>): ${la("Interim Miseni ego et mater —")}. Pliny menghentikan dirinya sendiri, dan Tacitus meminta lebih banyak, itulah sebabnya kita punya 6.20. Penutupnya membela catatan itu sebagai catatan seorang saksi mata (${la("omnia me quibus interfueram")}) dan menyerahkannya kepada sang sejarawan.</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "Di pantai Stabiae",
  },
  {
    kicker: '2.3', title: "Misenum: seorang pemuda membaca Livy", sub: "Surat 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "Aku tak yakin apakah harus menyebutnya keteguhan atau kenekatan (sebab aku berada di tahun kedelapan belasku): aku meminta sebuah buku Titus Livy dan, seakan sedang santai, aku membaca, bahkan membuat kutipan yang sudah kumulai. Lihat: seorang teman pamanku yang baru datang kepadanya dari Spanyol, ketika melihat ibuku dan aku duduk, dan aku bahkan membaca, menegur kesabarannya dan sikap acuh tak acuhku. Dengan perhatian yang tak kurang, aku terus pada bukuku.")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "Selain itu, kami melihat laut terisap kembali ke dalam dirinya dan seakan terdorong mundur oleh gempa. Yang pasti pantai telah maju dan menahan banyak makhluk laut di atas pasir kering. Di sisi lain awan hitam yang mengerikan, terkoyak oleh semburan napas api yang berpilin dan bergetar, terbuka menganga menjadi bentuk-bentuk api yang panjang; semuanya mirip kilat, dan lebih besar.")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "Laut yang menyurut di Misenum",
  },
  {
    kicker: '2.4', title: "Pelarian dalam gelap", sub: "Surat 6.20.11–20",
    body: `
      <p class="lede">Awan itu turun menutupi laut dan kota. Pliny dan ibunya meninggalkan jalan dan duduk dalam kegelapan seperti ruangan tertutup yang lampunya dipadamkan.</p>
      ${P20(12, 14, "Lalu ibuku memohon, mendesak, memerintahkan aku melarikan diri dengan cara apa pun; seorang pemuda bisa, katanya; ia, yang berat oleh usia dan tubuh, akan mati dengan baik jika ia bukan penyebab kematianku. Sebaliknya aku berkata aku tak akan diselamatkan kecuali bersamanya; lalu, menggandeng tangannya, aku memaksanya mempercepat langkah. Ia menurut dengan enggan dan menyalahkan dirinya karena memperlambatku. Kini abu, meski masih jarang. Aku menoleh ke belakang: kegelapan pekat membayang di belakang kami, yang tercurah di atas daratan seperti arus deras, mengikuti kami. “Mari kita menepi,” kataku, “selagi kita masih bisa melihat, agar kita tidak terjatuh di jalan dan terinjak dalam gelap oleh kerumunan yang berjalan bersama kita.” Kami baru saja duduk, dan malam tiba: bukan seperti malam tanpa bulan atau berawan, melainkan seperti di ruang tertutup ketika lampu dipadamkan. Kamu bisa mendengar jeritan para wanita, tangisan bayi, teriakan para pria; ada yang mencari orang tua, ada yang mencari anak, ada yang mencari pasangan dengan suara mereka, mengenali mereka dari suaranya; yang ini meratapi nasibnya sendiri, yang itu nasib keluarganya; ada yang karena takut mati memohon kematian.")}
      <p>Bacalah gayanya:</p>
      <ul>
        <li><b>Asindeton</b>: ${la("orare hortari iubere")}, tiga kata kerja, tanpa “dan,” dalam infinitif historis (infinitif yang dipakai sebagai kata kerja utama untuk aksi yang cepat).</li>
        <li><b>Perumpamaan</b>: ${la("torrentis modo")}, awan itu mencurah seperti arus deras; ${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}, kegelapan diukur dengan dua jenis malam.</li>
        <li><b>Trikolon dan anafora</b>: ${la("ululatus feminarum, infantum quiritatus, clamores virorum")}; ${la("alii … alii … alii")}; ${la("vocibus requirebant, vocibus noscitabant")}.</li>
        <li><b>Paradoks</b>: ${la("metu mortis mortem precarentur")}.</li>
      </ul>
      <p>Sebagian mengira para dewa telah pergi dan malam terakhir dunia telah tiba (6.20.15). Cahaya yang kembali adalah api, lalu gelap lagi, dan abu yang begitu berat sehingga mereka harus terus berdiri dan menggoyangkannya lepas (6.20.16). Pliny mengakui satu-satunya penghiburannya: ${la("me cum omnibus, omnia mecum perire")}, “bahwa aku mati bersama segalanya, dan segalanya bersamaku” (6.20.17).</p>
      ${P20(18, 18, "Akhirnya kegelapan itu menipis dan menjauh seperti menjadi asap atau kabut; segera cahaya siang yang sesungguhnya; matahari bahkan bersinar, tetapi pucat kemerahan, seperti biasanya ketika terjadi gerhana. Bagi mata yang masih gemetar, segalanya tampak berubah, dan tertutup abu tebal seperti salju.")}
      <p>Mereka kembali ke Misenum dan menunggu, ${la("spe ac metu")}, kabar tentang Pliny Tua. Surat ini berakhir dengan menyerahkan kepada Tacitus sebuah kisah yang “sama sekali tak layak untuk sejarah,” ${la("nequaquam historia digna")}: rendah hati, dan tahu bahwa ia akan dibaca.</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "Awan hitam mengikuti mereka",
  },
  {
    kicker: '2.4', title: "Membaca Pliny: satu kalimat, kata demi kata", sub: "partisip, klausa, dan kasus tempat mereka bergantung",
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
    fig: "6.16.11, kata demi kata",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "Teluk Napoli: teluk antara Tanjung Misenum dan semenanjung Sorrento. Pliny menyebut lengkung pantainya sinus.", facts: () => [["Misenum ke Stabiae", `sekitar ${M.CROSS_KM} km, garis lurus`], ["Misenum ke Vesuvius", `sekitar ${M.VESUV_KM} km`]] },
  land: { text: "Pantai Campania, disederhanakan dari garis pantai masa kini. Pada 79 M pantai dekat Herculaneum dan Pompeii terletak lebih jauh ke pedalaman; letusan mendorongnya keluar.", facts: () => [] },
  vesuvius: { text: "Vesuvius, di dekat tengah daratan mengelilingi teluk dan terlihat dari hampir di mana-mana di sana. Kolomnya digambar sedang tumbuh.", facts: () => [['date', `${M.DATE} Agustus 79 M (menurut naskah-naskah)`]] },
  places: { text: "Kota-kota di teluk: Misenum (armada), Puteoli dan Neapolis di utara; Herculaneum, Pompeii, dan Stabiae, yang terkubur, di selatan dan timur.", facts: () => [] },
  elder: { text: "Penyeberangan Pliny Tua: melintasi teluk menuju pantai di kaki gunung, lalu, dengan pantai tertutup, ke selatan menuju Stabiae.", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "Pelarian sang keponakan: keluar dari Misenum bersama ibunya, lalu menepi dari jalan untuk menghindari kerumunan dalam gelap.", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "Surat 6.16: satu batang per bagian, sepanjang bagian itu dalam jumlah kata.", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "Bingkai: Pliny menulis karena Tacitus memintanya, agar pamannya hidup dalam sejarah Tacitus.", facts: () => [['to', "Tacitus"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "Narasinya: dari awan pada jam ketujuh sampai jasad ditemukan pada hari ketiga.", facts: () => [['sections', '4-20']] },
  mountain: { text: "Vesuvius dari Misenum: awan itu membubung dari gunung yang belum bisa disebut namanya oleh siapa pun.", facts: () => [] },
  cloud: { text: "Awan seperti pinus: batang yang panjang, lalu cabang-cabang yang melebar dan menipis ke samping (6.16.5-6).", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "Abu dan batu apung jatuh dari awan: putih atau kotor dan berbercak, sesuai apakah ia membawa tanah atau abu.", facts: () => [] },
  hours: { text: "Hari Romawi: dua belas jam siang, lebih panjang di musim panas daripada musim dingin. Jam ketujuh dimulai tengah hari.", facts: () => [["hari, 24 Agustus", `${f1h(M.DAY_H)} h`], ["satu jam Romawi", `sekitar ${Math.round(M.HOUR_MIN)} menit`]] },
  villa: { text: "Rumah Pomponianus di Stabiae: kamar tidur (cubiculum) yang terbuka ke halaman (area).", facts: () => [] },
  sleeper: { text: "Pliny Tua tidur: napasnya yang berat terdengar di pintu (6.16.13).", facts: () => [] },
  area: { text: "Halaman terisi abu dan batu apung hingga pintu kamar tidur akan tersumbat (6.16.14).", facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% dari jalan`]] },
  others: { text: "Di tempat terbuka, para penghuni rumah mengikat bantal dengan kain untuk melawan hujan batu apung (6.16.16).", facts: () => [] },
  shore: { text: "Pantai: Pliny Tua berbaring di atas seprai, minum air dingin, berdiri bertopang pada dua budak, dan roboh (6.16.18-19).", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "hari ketiga, dihitung secara inklusif" : `hari ke-${M.FOUND}, dihitung secara inklusif`)]] },
  sulfur: { text: "Nyala api dan bau belerang yang mendahuluinya membuat yang lain melarikan diri (6.16.18).", facts: () => [] },
  road: { text: "Jalan keluar dari Misenum, tempat keluarga itu berhenti setelah melewati bangunan-bangunan (6.20.8).", facts: () => [] },
  sea: { text: "Laut terisap kembali, pantai maju, makhluk laut tertinggal di atas pasir kering (6.20.9).", facts: () => [] },
  family: { text: "Pliny dan ibunya: ia mendesaknya meninggalkannya; Pliny menggandeng tangannya dan membuatnya berjalan lebih cepat (6.20.12).", facts: () => [["usianya", n0(M.AGE)]] },
  crowd: { text: "Kerumunan yang mengikuti keluarga itu, lebih memilih rencana orang lain daripada rencananya sendiri (6.20.7).", facts: () => [] },
  carts: { text: "Kereta-kereta digerakkan ke arah berlawanan di tanah datar, tak diam bahkan ketika diganjal batu (6.20.8).", facts: () => [] },
  blackcloud: { text: "Awan hitam, tercurah di atas daratan seperti arus deras (6.20.13), lalu kegelapan seperti ruangan tertutup yang lampunya padam (6.20.14).", facts: () => [] },
  line11: { text: "Surat 6.16.11 sebagai ubin kata: akhir penyeberangan.", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus: partisip perfek dari kata kerja deponen, sehingga bermakna aktif, menggambarkan subjek dari inquit.", facts: () => [] },
  dative: { text: "gubernatori … monenti: datif tunggal, kata benda dan partisipnya membingkai perintah tak langsung ut ita faceret.", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
