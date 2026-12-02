// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: "Bab 7", title: "El Boom latinoamericano", sub: "labirin, sihir, dan pembaca yang dijadikan bagian dari cerita",
    body: `
      <p class="lede">Pada tahun 1960-an, novel-novel yang ditulis di Amerika Latin tiba-tiba dibaca di seluruh dunia. <i>Rayuela</i> (${M.BOOM.rayuela}) karya Julio Cortázar, <i>La muerte de Artemio Cruz</i> (${M.BOOM.artemio}) karya Carlos Fuentes, dan <i>Cien años de soledad</i> (${M.BOOM.cien}) karya Gabriel García Márquez diterjemahkan, diperdebatkan, dan terjual dalam jumlah besar. Para kritikus menyebutnya <i>Boom</i>.</p>
      <p>Unit ini membaca delapan cerita pendek. Beberapa datang sebelum Boom: Borges dan Rulfo menulis pada 1950-an, dan para penulis Boom belajar dari mereka. Cerita Isabel Allende datang sesudahnya, dari ${W.palabras.year}. Gambar menempatkan negara setiap pengarang pada peta dan setiap cerita pada garis waktu, dengan dasawarsa Boom berwarna biru.</p>
      <p>Tiga gagasan mengalir di sepanjang unit ini. <b><i>Lo real maravilloso</i></b> (kenyataan yang menakjubkan) adalah ungkapan Alejo Carpentier dari ${M.BOOM.carpentier}: sejarah dan alam Amerika Latin sudah menakjubkan dengan sendirinya. <b><i>Realismo mágico</i></b> (realisme magis) adalah cara bercerita: yang mustahil dituturkan dengan suara tenang yang sama seperti hal sehari-hari, dan tak seorang pun dalam cerita terkejut. Dan <b>pembaca aktif</b>: cerita-cerita ini mengacaukan urutan waktu, mencampur bidang-bidang realitas, dan membiarkan akhir cerita terbuka, sehingga pembaca harus membangun ceritanya sendiri.</p>
      <p>Setiap cerita di sini masih berhak cipta, jadi bab ini menceritakannya dengan kata-katanya sendiri dan mengutip paling banyak satu baris dari tiap cerita. Pada ujian kamu akan bertemu dengan cerita-cerita itu sebagai kutipan. Yang perlu kamu bawa adalah apa yang diajarkan bab ini: bentuk setiap cerita, naratornya, perangkat utamanya, dan konteksnya.</p>
      <p>Dengarkan sebuah wawancara singkat (ditulis untuk Atlas; sang kritikus fiktif) tentang Boom. Pada ujian, wawancara diputar satu kali.</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "Negara para pengarang, tahun karya-karya itu",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "Jorge Luis Borges, El hacedor (1960): diri publik dan diri pribadi",
    body: `
      <p class="lede">Dalam satu halaman prosa, seorang narator bernama “yo” menggambarkan seorang lelaki lain, “Borges”: penulis terkenal yang namanya muncul dalam sebuah kamus biografi. Sang narator berjalan menyusuri Buenos Aires dan hidup; Borges mendapat pujian dan ketenaran.</p>
      <p>Keduanya berbagi segalanya. Sang narator menyukai jam pasir, peta, tipografi abad kedelapan belas, etimologi, rasa kopi, dan prosa Stevenson; Borges juga menyukainya, tetapi dengan angkuh, mengubahnya menjadi perlengkapan seorang aktor. Seiring tahun-tahun berlalu sang narator memberi Borges semakin banyak dari dirinya, bahkan permainan sastranya tentang waktu dan keabadian. Pada gambar, selera-selera itu berpindah satu per satu dari “yo” yang biru ke “Borges” yang merah di atas alas patungnya.</p>
      <p>Perangkat kuncinya adalah <i>desdoblamiento</i> (pembelahan diri menjadi dua). Ia mengubah tema lama <i>la dualidad del ser</i> menjadi sebuah teka-teki: sang narator mengatakan ia kehilangan dirinya kepada tokoh publik itu, dan teks yang sedang kita baca sendiri adalah karya sastra yang ditandatangani “Borges”. Baris terakhir membuat pembaca menghadapi paradoks itu:</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>Naratornya berada pada sudut pandang orang pertama (<i>narrador en primera persona</i>), tetapi orang pertama itulah masalahnya: orang yang mana? Itulah sebabnya CED mencantumkan <i>ambigüedad</i>, <i>perspectiva</i>, dan <i>paradoja</i> untuk teks ini, serta tema <i>la creación literaria</i>: pengarang sebagai tokoh yang diciptakan oleh tulisannya sendiri.</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · tema: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo dan Borges, dan halaman di antara mereka",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "Borges, Ficciones (1956): dua garis keturunan, sebuah perjalanan, akhir yang ambigu",
    body: `
      <p class="lede">Juan Dahlmann adalah seorang pustakawan di Buenos Aires pada ${M.SUR.year}. Satu kakeknya, Johannes Dahlmann, adalah pendeta Jerman yang tiba pada ${M.SUR.arrived}; yang lain, Francisco Flores, adalah prajurit yang tewas oleh tombak di perbatasan. Dahlmann memilih garis keturunan kedua, yang <i>criollo</i>, dan memimpikan Selatan, tempat ia memiliki sebuah peternakan.</p>
      <p>Alur berjalan seiring gambar bergerak: bergegas menaiki tangga dengan salinan baru <i>Seribu Satu Malam</i>, ia melukai kepalanya; demam, septikemia, sanatorium, sebuah operasi. Setelah pulih, ia naik kereta ke selatan. Di sebuah toko desa (<i>almacén</i>) beberapa buruh tani muda mengejeknya; seorang gaucho tua melemparkan sebilah belati kepadanya; Dahlmann, yang tak tahu cara bertarung, memungutnya dan keluar menuju dataran. Kata terakhirnya adalah bahwa ia “sale a la llanura”.</p>
      <p>Konteksnya adalah pertentangan lama Argentina antara <i>civilización</i> dan <i>barbarie</i>, istilah Sarmiento dari <i>Facundo</i> (1845): kota Eropa yang penuh buku melawan dataran para gaucho. Dahlmann membawa keduanya dalam darahnya. Selatan yang ia tuju juga merupakan perjalanan ke masa lalu dan ke dalam sastra yang telah ia baca.</p>
      <p>Akhirnya <b>ambigu</b>. Borges sendiri mengisyaratkan bahwa cerita ini dapat dibaca sebagai kisah langsung tentang peristiwa-peristiwa atau dengan cara lain. Pembacaan kedua: Dahlmann tak pernah meninggalkan sanatorium, dan duel itu adalah kematian yang akan ia pilih, dimimpikan di meja operasi. Banyak detail berulang (pemilik toko mirip seorang pegawai sanatorium), yang mendukung pembacaan mimpi. Pada gambar, sebuah kubah biru jatuh menaungi paruh kedua perjalanan di akhir setiap putaran: pembacaan mimpi.</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · tema: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "Dari perpustakaan ke dataran",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "Juan Rulfo, El Llano en llamas (1953): seorang ayah, seorang anak, sebuah harapan",
    body: `
      <p class="lede">Pada malam hari, seorang lelaki tua berjalan menyusuri jalan menuju kota Tonaya, menggendong putranya yang sudah dewasa, Ignacio, di bahunya. Ignacio terluka parah. Sang ayah tak dapat melihat jalan, jadi ia terus bertanya kepada putranya, yang kepalanya berada di atas kepalanya, apakah ia mendengar anjing-anjing yang menandakan kota sudah dekat.</p>
      <p>Sebagian besar cerita berupa <b>dialog</b> (<i>diálogo</i>), dibingkai oleh narator yang singkat dan hemat kata. Melaluinya kita tahu siapa Ignacio: seorang pencuri dan pembunuh yang telah menghabisi orang-orang, termasuk bapak baptisnya sendiri. Sang ayah menggendongnya bukan karena cinta kepada putranya, katanya, melainkan karena ibu putranya yang telah meninggal. Ia mengutuk Ignacio sambil menggendongnya. <i>Tono</i> (nada) cerita ini keras dan penuh duka sekaligus.</p>
      <p>Anjing-anjing itu adalah perangkat besar cerita ini. Gonggongannya melambangkan kota, pertolongan, harapan; dan tak pernah terdengar selama Ignacio masih dapat menjawab. Di akhir, di Tonaya, sang ayah menurunkan putranya dan mendengar anjing-anjing menggonggong di mana-mana. Celaannya adalah baris terakhir cerita:</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>Ignacio kemungkinan besar telah meninggal di jalan; cerita tak pernah mengatakannya, dan pembaca menyimpulkannya dari kebisuannya dan tangannya yang terkulai. Itulah <i>prefiguración</i> (pratanda) melalui <i>ambiente</i> dan <i>atmósfera</i>: bulan, satu bayangan yang mereka buat bersama, keheningan. Konteksnya adalah pedesaan Jalisco setelah Revolusi, tanah yang penuh kekerasan dan kemiskinan tempat bahasa dipakai dengan hemat.</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · tema: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "Jalan menuju Tonaya",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "Carlos Fuentes, Los días enmascarados (1954): dewa tua di kota baru",
    body: `
      <p class="lede">Filiberto, seorang pegawai pemerintah di Mexico City, tenggelam saat liburan di Acapulco. Seorang teman pergi membawa pulang jasadnya dan membaca buku harian Filiberto dalam perjalanan. Buku harian itu menceritakan kisah di dalam kisah.</p>
      <p>Filiberto mengoleksi seni pra-Kolumbus. Di sebuah pasar, La Lagunilla, ia membeli replika <i>Chac Mool</i>, patung batu berbaring yang dikaitkan dengan dewa hujan, dan meletakkannya di ruang bawah tanahnya. Pipa-pipa bocor, ruang bawah tanah kebanjiran, dan patung itu berubah: lumut, lalu kelembutan, lalu kulit. Ia hidup, menguasai rumah, dan mengubah pemiliknya menjadi pelayan. Filiberto melarikan diri ke Acapulco, ke laut, dan tenggelam. Gambar menjalankan perubahan itu: air (biru) naik, batu (abu-abu) menjadi daging (merah).</p>
      <p>Bingkainya (sang teman yang membaca buku harian) memungkinkan Fuentes membiarkan dua pembacaan tetap terbuka: Filiberto menjadi gila, atau sang dewa itu nyata. Adegan terakhir tak menyelesaikan apa pun dan menyelesaikan segalanya. Ketika sang teman tiba di rumah dengan peti jenazah, pintu dibuka oleh “un indio amarillo” berjubah mandi, memakai losion murah dan riasan, yang menyuruhnya membawa jasad itu ke ruang bawah tanah.</p>
      <p>Temanya adalah <i>el tiempo lineal y el tiempo circular</i>: Meksiko modern yang birokratis menganggap masa lalu Aztek sudah mati dan layak dikoleksi, dan masa lalu itu kembali, menginginkan air dan kepatuhan. Meksiko Fuentes hidup dalam dua waktu sekaligus. Cerita ini fantastis dan bukan realisme magis dalam arti sempit, karena Filiberto ketakutan oleh apa yang terjadi.</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · tema: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "Batu menjadi daging",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "Julio Cortázar, Final del juego (1956): dua bidang, satu lelaki",
    body: `
      <p class="lede">Seorang pemuda mengendarai sepeda motor membanting setir untuk menghindari seorang perempuan yang menyeberang jalan lalu jatuh. Di rumah sakit, dengan lengan patah, ia bermimpi menjadi seorang Moteca yang melarikan diri melewati rawa dan rimba, diburu oleh bangsa Aztek dalam sebuah <i>guerra florida</i>, “perang bunga” yang dilancarkan untuk menawan orang bagi persembahan.</p>
      <p>Cerita bergantian antara kedua bidang itu, seperti langkah-langkah pada gambar: kecelakaan, rumah sakit, rimba, rumah sakit, pelarian, batu. Setiap bidang terbangun dari yang lain, dan sambungan di antaranya bersifat indrawi: bau, demam, panas, berbaring telentang. Itulah istilah-istilah CED untuk cerita ini: <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>Epigraf menetapkan bingkai sebelum cerita dimulai:</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>Di akhir datanglah pembalikan. Berbaring telentang di atas batu persembahan, sang Moteca mengerti bahwa mimpi yang sebenarnya adalah yang lain: sebuah kota raksasa, seekor serangga logam berdengung di antara kakinya. Kedua bidang bertukar tempat, seperti di akhir setiap putaran pada gambar. Pembaca yang percaya bahwa dunia modernlah yang nyata terjebak.</p>
      <p>Itulah pembaca aktif Boom yang sedang bekerja. Cortázar membuat kita berasumsi, lalu mengoreksi kita; struktur melingkarnya menyatukan waktu Aztek dan waktu modern. <i>Desdoblamiento</i> sang lelaki menjadi dua menghubungkan cerita ini dengan “Borges y yo” dan “Chac Mool”.</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · tema: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "Dua bidang, dan pembalikannya",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "Gabriel García Márquez, Los funerales de la Mamá Grande (1962): martabat di bawah tatapan kota",
    body: `
      <p class="lede">Seorang perempuan miskin dan putrinya yang berusia dua belas tahun, keduanya berkabung, menaiki kereta melewati negeri pisang menuju sebuah kota yang panas tempat mereka tak mengenal siapa pun. Mereka tiba pada jam siesta, ketika semuanya tutup, dan pergi ke rumah paroki untuk meminta kunci pemakaman.</p>
      <p>Hanya perlahan pembaca mengetahui sebabnya. Minggu sebelumnya, seorang janda yang tinggal sendirian menembak seorang pemuda yang mencoba mendobrak pintunya di malam hari. Ia adalah putra perempuan itu, Carlos Centeno, seorang petinju yang menjadi pencuri; ia terbaring di pemakaman kota tanpa nama. Sang pastor, gelisah, mengajukan pertanyaan kepadanya. Ia menjawab tanpa malu dan tanpa air mata. Satu-satunya penjelasannya adalah bahwa ia mengajarinya agar tak pernah mencuri apa yang dibutuhkan orang lain untuk makan:</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>Penceritaannya sebagian besar dari luar (<i>narrador observador</i>): kita melihat ketenangannya, tangannya, caranya menyuruh sang gadis memakai sepatu, dan menyimpulkan dukanya dan martabatnya. <i>Ambiente</i> (panas, jalan-jalan sepi, siesta) di akhir berganti dengan tatapan kota: orang-orang berkumpul di jendela dan pintu mereka untuk menonton. Saudari sang pastor menawarkan sebuah payung. Sang ibu menggandeng tangan putrinya dan melangkah ke jalan. Gambar memenuhi jendela-jendela dengan para penonton saat ia berjalan.</p>
      <p>CED mengelompokkan cerita ini dengan <i>las divisiones socioeconómicas</i> dan <i>el sistema patriarcal</i>: orang asing yang miskin melawan kota dan gerejanya. <i>Realismo</i> dan <i>verosimilitud</i>-nya patut diperhatikan: tanpa sihir sama sekali, dari pengarang <i>Cien años de soledad</i>.</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · tema: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "Berjalan pada jam siesta",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "García Márquez (1968; dalam La increíble y triste historia…, 1972): sebuah desa dibentuk ulang",
    body: `
      <p class="lede">Anak-anak di sebuah tanjung tandus menemukan seorang lelaki tenggelam yang terdampar di pantai. Ia sangat besar, lebih berat daripada lelaki mana pun, lebih tinggi daripada pintu mana pun. Para perempuan desa, sebuah tempat dengan sekitar ${M.HOUSES} rumah, membersihkannya dan mendapati bahwa ia juga lelaki paling tampan yang pernah mereka lihat.</p>
      <p>Para perempuan itu membayangkan kehidupannya. Mereka memutuskan ia pasti bernama Esteban; mereka menjahitkan pakaian untuknya; mereka membayangkan bagaimana ia harus membungkuk melewati pintu-pintu mereka. Mulanya para lelaki cemburu dan tak sabar. Lalu mereka pun terpikat. Desa memberinya pemakaman semegah yang dapat diberikan, memilih kerabat untuknya dari antara mereka sendiri, dan mengembalikannya ke laut.</p>
      <p>Perubahan itulah intinya. Setelah Esteban, para penduduk tahu bahwa rumah mereka terlalu sempit, halaman mereka gersang. Mereka akan mengecat rumah dengan warna-warna cerah, melebarkan pintu, menanam bunga di tebing, agar kapal-kapal yang lewat mengenali tempat itu. Gambar menunjukkan sang lelaki tenggelam yang tumbuh saat penduduk memandangnya, lalu rumah-rumah dicat ulang dan dilebarkan. Kata-kata terakhir cerita menamai desa itu “el pueblo de Esteban”.</p>
      <p>Ini <i>realismo mágico</i> dalam bentuk paling murni, dituturkan oleh <i>narrador observador</i> yang tak pernah ragu. Perangkat utamanya adalah <i>hipérbole</i> (hiperbola): ukurannya, ketampanannya, duka para perempuan tumbuh tanpa batas, dan kelebihan itu membawa tema <i>el individuo y la comunidad</i>. Seorang asing, bahkan yang sudah mati, dapat mengubah cara sebuah komunitas memandang dirinya. Subjudulnya menyebutnya “un cuento para niños”.</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · tema: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "Sang lelaki tenggelam dan desa itu",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "Isabel Allende, Cuentos de Eva Luna (1989): kekuatan kata-kata",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · tema: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "Sebuah pidato untuk semua, dua kata untuk satu orang",
  },
  {
    kicker: "3.A", title: "Menulis perbandingan teks", sub: "Q4: sebuah karya wajib di samping karya yang belum pernah kamu lihat",
    body: `
      <p class="lede">Soal esai keempat memberimu dua teks dengan satu tema: kutipan dari sebuah karya wajib dan sebuah teks yang tidak ada dalam daftar. Kamu punya sekitar ${M.EXAM.q4Min} menit untuk membandingkan bagaimana masing-masing mengembangkan tema, dengan menganalisis setidaknya satu perangkat sastra dalam tiap teks. Soal ini dinilai dari ${M.EXAM.q4Pts}: isi 1–5 dan bahasa 1–5. Kamu menulis dalam bahasa Spanyol.</p>
      <p>Berlatihlah dengan puisi domain publik, “Lo fatal” karya Rubén Darío, dan tema <i>la introspección</i>:</p>
      ${poem(M.FATAL, "Rubén Darío, “Lo fatal”, <i>Cantos de vida y esperanza</i> (1905)")}
      <p>Pertama, tandai perangkat dalam tiap teks (baris merah). Pada Darío: perbandingan pembuka, yang iri kepada pohon dan batu karena merasakan sedikit atau tak ada apa-apa (“no hay dolor más grande que el dolor de ser vivo”); lalu <i>polisíndeton</i>, rantai “y … y … y” yang menumpuk ketakutan di atas ketakutan tanpa jeda; lalu pertanyaan terbuka di akhir. Pada “Borges y yo”: <i>desdoblamiento</i> diri menjadi “yo” dan “Borges”, dan paradoks pada baris terakhir.</p>
      <p>Kedua, kaitkan setiap perangkat dengan tema (busur ke blok biru), dan bandingkan. Kedua pembicara memeriksa dirinya sendiri dan mendapati bahwa mengenal diri itu menyakitkan. Pembicara Darío menderita karena sadar sama sekali; narator Borges menderita karena menjadi tokoh publik yang tak dapat ia bedakan dari dirinya sendiri. Keduanya berakhir dalam ketidakpastian: “¡y no saber a dónde vamos, / ni de dónde venimos!” dan “no sé cuál de los dos…”.</p>
      <p>Ketiga, tesisnya: sebuah perbandingan, bukan dua ringkasan.</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "Dua teks, satu tema",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "Amerika Latin sebagai relief kertas: tempat para pengarang unit ini tinggal dan menulis.", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "Negara karya yang sedang menyala, terangkat dalam warna merah.", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "Tempat-tempat asal cerita-cerita itu atau tempat latarnya berdekatan.", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `Karya-karya menurut tahun terbit buku pertamanya, ${M.TL.from}–${M.TL.to}; dasawarsa Boom berwarna biru.`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "Diri pribadi: yang berjalan di Buenos Aires dan hidup.", facts: () => [["ia menyukai", "jam pasir, peta, kopi, Stevenson"]] },
  borges: { text: "Pengarang publik, ditinggikan oleh ketenaran: nama dalam kamus biografi.", facts: () => [["ia mendapat", "selera-selera itu, diubah menjadi perlengkapan seorang aktor"]] },
  pagina: { text: "Halaman yang sedang kita baca: ditulis oleh salah satu dari keduanya, sang narator tak dapat mengatakan yang mana.", facts: () => [['device', 'paradoja']] },
  gustos: { text: "Selera sang narator, berpindah satu per satu kepada Borges.", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "Pertanyaan pada baris terakhir, yang tak pernah dijawab.", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `Dua kakek Dahlmann: Johannes Dahlmann, pendeta Jerman (tiba ${M.SUR.arrived}), dan Francisco Flores, tewas oleh tombak di perbatasan. Ia memilih yang criollo.`, facts: () => [['blue', "Eropa, buku-buku"], ['red', "masa lalu criollo"]] },
  ciudad: { text: "Buenos Aires: perpustakaan tempat ia bekerja, sanatorium tempat ia nyaris meninggal.", facts: () => [["melambangkan", 'civilización']] },
  tren: { text: "Kereta ke selatan: keluar dari kota dan kembali ke masa lalu.", facts: () => [["ia membaca", "Seribu Satu Malam"]] },
  llanura: { text: "Dataran: almacén, gaucho tua, belati, duel.", facts: () => [["melambangkan", "barbarie, dan kematian pilihannya"]] },
  dahlmann: { text: "Juan Dahlmann, seorang pustakawan yang memimpikan menjadi kakeknya yang criollo.", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "Pembacaan kedua: mungkin ia meninggal di sanatorium dan memimpikan kematian yang ia inginkan.", facts: () => [['support', "detail-detail dari sanatorium berulang di Selatan"]] },
  camino: { text: "Jalan di malam hari, dari perbukitan menuju Tonaya.", facts: () => [['light', "hanya bulan"]] },
  tonaya: { text: "Tonaya, tempat ada seorang dokter: akhir perjalanan.", facts: () => [['state', "Jalisco"]] },
  luna: { text: "Bulan: cahaya tempat sang ayah berjalan, dan tempat bayangan tunggal mereka jatuh.", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "Sang ayah, tua dan kelelahan, menggendong putra yang ia kutuk.", facts: () => [["ia menggendongnya", "demi sang ibu yang telah meninggal"]] },
  hijo: { text: "Ignacio di bahu ayahnya: seorang perampok dan pembunuh, diam, mungkin sudah mati sebelum mereka tiba.", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "tak lagi" : 'barely']] },
  perros: { text: "Gonggongan: baru terdengar di akhir, ketika harapan yang dilambangkannya telah hilang.", facts: () => [["simbol dari", "pertolongan, kota, harapan"]] },
  casa: { text: "Rumah Filiberto di Mexico City, dan ruang bawah tanahnya.", facts: () => [["tempat sang dewa tinggal", "ruang bawah tanah"]] },
  agua: { text: "Air dari pipa yang bocor: unsur dewa hujan, yang menghidupkan patung itu.", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "Chac Mool, dibeli sebagai replika di La Lagunilla: batu, lalu lumut, lalu daging.", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "Acapulco: Filiberto melarikan diri ke laut dan tenggelam di sana.", facts: () => [["ditemukan dengan", "temannya, yang membaca buku harian itu"]] },
  filiberto: { text: "Filiberto, seorang pegawai dan kolektor, yang buku hariannya adalah cerita di dalam.", facts: () => [['narration', "buku harian di dalam bingkai sang teman"]] },
  diario: { text: "Buku harian, dibaca sang teman: bingkai yang menjaga dua pembacaan tetap terbuka.", facts: () => [['readings', "kegilaan, atau sang dewa itu nyata"]] },
  ciudad2: { text: "Kota dan rumah sakit: sepeda motor, tabrakan, bangsal.", facts: () => [["mulanya dibaca sebagai", 'reality']] },
  selva: { text: "Rimba guerra florida, dan batu di puncak kuil.", facts: () => [["mulanya dibaca sebagai", "sebuah mimpi"]] },
  hombre: { text: "Satu lelaki, dua dunia; masing-masing terbangun dari yang lain.", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "Urutan episode: biru di kota, merah di rimba.", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "Kota, tutup untuk siesta.", facts: () => [['hour', "awal sore"]] },
  casacural: { text: "Rumah sang pastor, tempat ia meminta kunci pemakaman.", facts: () => [["ia meminta", "la llave del cementerio"]] },
  tren2: { text: "Kereta melewati perkebunan pisang.", facts: () => [['passengers', "seorang ibu dan putrinya"]] },
  madre: { text: "Sang ibu: berkabung, tegak, tak malu akan putranya.", facts: () => [["putranya", "Carlos Centeno"]] },
  nina: { text: "Sang putri, dua belas tahun, memegang bunga.", facts: () => [["ia membawa", "bunga untuk makam"]] },
  mirada: { text: "Kota di jendela-jendelanya: rasa ingin tahu dan penghakiman.", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "Tanjung tandus dan laut yang membawa Esteban lalu mengambilnya kembali.", facts: () => [['before', "tanpa bunga, pintu-pintu sempit"]] },
  aldea: { text: `Desa dengan sekitar ${M.HOUSES} rumah, dicat ulang dan dilebarkan karena dirinya.`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "Esteban, sang lelaki tenggelam: hiperbola yang menjadi tubuh.", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "Para perempuan, yang membersihkannya, menamainya, dan membayangkan hidupnya.", facts: () => [["mereka menamainya", "Esteban"]] },
  belisa: { text: "Belisa Crepusculario, penjual kata-kata.", facts: () => [["ia menjual", "bait puisi, surat, hinaan, mimpi"]] },
  coronel: { text: "Sang Kolonel, yang ingin menjadi Presiden dan tak mampu melupakannya.", facts: () => [["anak buahnya", "el Mulato"]] },
  discurso: { text: "Pidato yang ia tulis untuknya: kata-kata publik, untuk kerumunan.", facts: () => [['effect', "kerumunan terpikat"]] },
  pueblo2: { text: "Kerumunan yang mendengar pidato itu.", facts: () => [["mereka mendengar", "pidatonya, bukan dua kata itu"]] },
  dospalabras: { text: "Dua kata rahasia, hadiahnya: tak pernah diungkapkan kepada pembaca.", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "Darío, “Lo fatal” (1905): tidak ada dalam daftar wajib. Merah: baris-baris dengan perangkat.", facts: () => [['devices', "perbandingan, polisíndeton, pertanyaan terbuka"]] },
  borgesyo: { text: "Catatanmu tentang “Borges y yo”: pada ujian kamu mendapat kutipan; di sini, ringkasanmu.", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "Tema yang disebut soal: la introspección. Setiap perangkat dikaitkan dengannya.", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "Tesis: satu kalimat yang membandingkan bagaimana kedua teks mengembangkan tema.", facts: () => [['scored', `isi 1–5, bahasa 1–5`]] },
};
