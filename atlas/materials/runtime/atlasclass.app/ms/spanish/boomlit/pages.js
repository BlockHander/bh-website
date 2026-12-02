// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 7", title: "El Boom latinoamericano", sub: "labirin, sihir dan pembaca yang dijadikan sebahagian daripada cerita",
    body: `
      <p class="lede">Pada tahun 1960-an, novel yang ditulis di Amerika Latin tiba-tiba dibaca di seluruh dunia. <i>Rayuela</i> (${M.BOOM.rayuela}) oleh Julio Cortázar, <i>La muerte de Artemio Cruz</i> (${M.BOOM.artemio}) oleh Carlos Fuentes dan <i>Cien años de soledad</i> (${M.BOOM.cien}) oleh Gabriel García Márquez diterjemahkan, dibahaskan dan dijual dalam jumlah yang besar. Pengkritik menamakannya <i>Boom</i>.</p>
      <p>Unit ini membaca lapan cerpen. Sebahagiannya wujud sebelum Boom: Borges dan Rulfo menulis pada tahun 1950-an, dan penulis Boom belajar daripada mereka. Cerita Isabel Allende datang selepasnya, pada ${W.palabras.year}. Rajah itu meletakkan negara setiap pengarang pada peta dan setiap cerita pada garis masa, dengan dekad Boom berwarna biru.</p>
      <p>Tiga idea mengalir sepanjang unit ini. <b><i>Lo real maravilloso</i></b> (realiti yang menakjubkan) ialah frasa Alejo Carpentier dari ${M.BOOM.carpentier}: sejarah dan alam Amerika Latin sudah pun mengagumkan. <b><i>Realismo mágico</i></b> (realisme ajaib) ialah cara bercerita: perkara mustahil diceritakan dengan suara tenang yang sama seperti perkara harian, dan tiada sesiapa dalam cerita itu terkejut. Dan <b>pembaca aktif</b>: cerita-cerita ini memecahkan susunan masa, mencampurkan satah realiti dan membiarkan pengakhiran terbuka, jadi pembaca perlu membina ceritanya.</p>
      <p>Setiap cerita di sini masih dilindungi hak cipta, jadi bab ini menceritakannya dengan kata-katanya sendiri dan memetik paling banyak satu baris daripada setiap satu. Dalam peperiksaan anda akan bertemu dengannya sebagai petikan. Apa yang perlu anda bawa ialah apa yang diajar oleh bab ini: bentuk setiap cerita, pencerita, peranti utama dan konteksnya.</p>
      <p>Dengar satu temu bual pendek (ditulis untuk Atlas; pengkritiknya rekaan) tentang Boom. Dalam peperiksaan, temu bual dimainkan sekali sahaja.</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "Negara para pengarang, tahun karya",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "Jorge Luis Borges, El hacedor (1960): diri awam dan diri peribadi",
    body: `
      <p class="lede">Dalam satu halaman prosa, seorang pencerita bernama “yo” memerihalkan seorang lelaki lain, “Borges”: penulis terkenal yang namanya muncul dalam sebuah kamus biografi. Pencerita itu berjalan melalui Buenos Aires dan hidup; Borges mendapat pujian dan kemasyhuran.</p>
      <p>Kedua-duanya berkongsi segala-galanya. Pencerita menyukai jam pasir, peta, tipografi abad kelapan belas, etimologi, rasa kopi dan prosa Stevenson; Borges juga menyukainya, tetapi dengan bangga diri, menjadikannya alat pelakon. Dari tahun ke tahun pencerita memberikan lebih banyak dirinya kepada Borges, malah permainan sasteranya dengan masa dan ketakterhinggaan. Dalam rajah, citarasa berpindah satu demi satu daripada “yo” yang biru kepada “Borges” yang merah di atas alasnya.</p>
      <p>Peranti utamanya ialah <i>desdoblamiento</i> (pemisahan diri kepada dua). Ia menjadikan tema lama <i>la dualidad del ser</i> sebuah teka-teki: pencerita berkata dia kehilangan dirinya kepada tokoh awam itu, dan teks yang kita baca ialah karya sastera yang ditandatangani “Borges”. Baris terakhir membuat pembaca berdepan dengan paradoks itu:</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>Pencerita ialah orang pertama (<i>narrador en primera persona</i>), tetapi orang pertama itulah masalahnya: orang yang mana? Itulah sebabnya CED menyenaraikan <i>ambigüedad</i>, <i>perspectiva</i> dan <i>paradoja</i> untuk teks ini, dan tema <i>la creación literaria</i>: pengarang sebagai watak yang dicipta oleh tulisannya sendiri.</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · tema: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo dan Borges, dan halaman di antara mereka",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "Borges, Ficciones (1956): dua salasilah, satu perjalanan, satu pengakhiran yang taksa",
    body: `
      <p class="lede">Juan Dahlmann ialah seorang pustakawan di Buenos Aires pada ${M.SUR.year}. Seorang datuknya, Johannes Dahlmann, ialah paderi Jerman yang tiba pada ${M.SUR.arrived}; seorang lagi, Francisco Flores, ialah askar yang terbunuh oleh lembing di sempadan. Dahlmann memilih salasilah yang kedua, yang <i>criollo</i>, dan bermimpi tentang Selatan, tempat dia memiliki sebuah ladang.</p>
      <p>Plot berjalan seperti rajah berjalan: bergegas menaiki tangga dengan senaskhah <i>The Thousand and One Nights</i> yang baru dibeli, dia melukai kepalanya; demam, septisemia, sanatorium, pembedahan. Setelah pulih, dia menaiki kereta api ke selatan. Di sebuah kedai desa (<i>almacén</i>) beberapa pekerja ladang muda mengejeknya; seorang gaucho tua melemparkan sebilah belati kepadanya; Dahlmann, yang tidak tahu bertarung, mengambilnya dan keluar ke dataran. Kata-kata terakhir ialah dia “sale a la llanura”.</p>
      <p>Konteksnya ialah pertentangan lama Argentina antara <i>civilización</i> dan <i>barbarie</i>, istilah Sarmiento dari <i>Facundo</i> (1845): bandar Eropah yang penuh buku berlawanan dengan dataran gaucho. Dahlmann membawa kedua-duanya dalam darahnya. Selatan yang dituju juga ialah perjalanan ke masa lalu dan ke dalam sastera yang telah dibacanya.</p>
      <p>Pengakhirannya <b>taksa</b>. Borges sendiri mencadangkan cerita ini boleh dibaca sebagai laporan langsung tentang peristiwa atau dengan cara lain. Bacaan kedua: Dahlmann tidak pernah meninggalkan sanatorium, dan duel itu ialah kematian yang akan dipilihnya, diimpikan di atas meja pembedahan. Banyak butiran berulang (pemilik kedai kelihatan seperti pekerja sanatorium), yang menyokong mimpi itu. Dalam rajah, kubah biru jatuh ke atas separuh kedua perjalanan pada akhir setiap gelung: bacaan mimpi.</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · tema: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "Dari perpustakaan ke dataran",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "Juan Rulfo, El Llano en llamas (1953): seorang bapa, seorang anak, satu harapan",
    body: `
      <p class="lede">Pada waktu malam, seorang lelaki tua berjalan di sebatang jalan menuju pekan Tonaya, memikul anak lelakinya yang sudah dewasa, Ignacio, di bahunya. Ignacio cedera parah. Bapanya tidak dapat melihat jalan, jadi dia terus bertanya kepada anaknya, yang kepalanya di atas kepalanya, adakah dia mendengar anjing yang bermakna pekan sudah dekat.</p>
      <p>Sebahagian besar cerita ialah <b>dialog</b> (<i>diálogo</i>), dibingkai oleh pencerita yang ringkas dan sederhana. Melaluinya kita tahu siapa Ignacio: pencuri dan pembunuh yang telah membunuh orang, termasuk bapa baptisnya sendiri. Bapanya memikulnya bukan kerana sayang kepada anaknya, katanya, tetapi kerana ibu anaknya yang sudah mati. Dia mengutuk Ignacio sambil memikulnya. <i>Tono</i> (nada)nya keras dan berduka sekaligus.</p>
      <p>Anjing ialah peranti utama cerita ini. Salakan mereka mewakili pekan, bantuan, harapan; dan ia tidak pernah kedengaran selagi Ignacio masih boleh menjawab. Pada akhirnya, di Tonaya, si bapa meletakkan anaknya dan mendengar anjing menyalak di mana-mana. Tegurannya ialah baris terakhir cerita:</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>Ignacio mungkin sudah mati dalam perjalanan; cerita tidak pernah mengatakannya, dan pembaca membuat kesimpulan daripada kesunyiannya dan tangannya yang lemah. Itulah <i>prefiguración</i> (pembayangan) melalui <i>ambiente</i> dan <i>atmósfera</i>: bulan, satu bayang-bayang yang dibuat bersama oleh mereka berdua, kesunyian. Konteksnya ialah Jalisco luar bandar selepas Revolusi, tanah keganasan dan kemiskinan yang bahasanya sederhana.</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · tema: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "Jalan ke Tonaya",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "Carlos Fuentes, Los días enmascarados (1954): tuhan lama di bandar baharu",
    body: `
      <p class="lede">Filiberto, seorang kerani kerajaan di Mexico City, lemas pada hari cuti di Acapulco. Seorang rakan pergi mengambil jenazahnya dan membaca diari Filiberto dalam perjalanan. Diari itu menceritakan kisah di dalam kisah.</p>
      <p>Filiberto mengumpul seni pra-Columbus. Di sebuah pasar, La Lagunilla, dia membeli replika <i>Chac Mool</i>, patung batu yang berbaring yang dikaitkan dengan tuhan hujan, dan meletakkannya di ruang bawah tanahnya. Paip bocor, ruang bawah tanah banjir, dan patung itu berubah: lumut, kemudian kelembutan, kemudian kulit. Ia hidup, menguasai rumah dan menjadikan tuannya hamba. Filiberto melarikan diri ke Acapulco, ke laut, dan lemas. Rajah menjalankan perubahan itu: air (biru) naik, batu (kelabu) menjadi daging (merah).</p>
      <p>Bingkai (rakan yang membaca diari) membolehkan Fuentes mengekalkan dua bacaan: Filiberto menjadi gila, atau tuhan itu benar. Babak terakhir tidak menyelesaikan apa-apa dan menyelesaikan segala-galanya. Apabila rakan itu tiba di rumah dengan keranda, pintu dibuka oleh “un indio amarillo” berjubah mandi, memakai losyen murah dan solekan, yang menyuruhnya membawa jenazah turun ke ruang bawah tanah.</p>
      <p>Temanya ialah <i>el tiempo lineal y el tiempo circular</i>: Mexico moden yang birokratik menganggap masa lalu Aztec sudah mati dan boleh dikumpul, dan masa lalu itu kembali, mahukan air dan ketaatan. Mexico Fuentes hidup dalam dua masa sekaligus. Cerita ini fantastik dan bukan realisme ajaib yang sebenar, kerana Filiberto ketakutan dengan apa yang berlaku.</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · tema: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "Batu menjadi daging",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "Julio Cortázar, Final del juego (1956): dua satah, seorang lelaki",
    body: `
      <p class="lede">Seorang pemuda yang menunggang motosikal membelok untuk mengelak seorang wanita yang melintas jalan lalu terhempas. Di hospital, dengan lengan patah, dia bermimpi dia seorang Moteca yang melarikan diri melalui paya dan hutan, diburu oleh orang Aztec dalam <i>guerra florida</i>, “perang bunga” yang dilancarkan untuk menawan tawanan bagi korban.</p>
      <p>Cerita berselang-seli antara dua satah itu, seperti langkah-langkah rajah: kemalangan, hospital, hutan, hospital, pelarian, batu. Setiap satah terjaga daripada yang lain, dan sambungan antara mereka bersifat deria: bau, demam, kepanasan, berbaring menelentang. Itulah istilah CED untuk cerita ini: <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>Epigraf menetapkan bingkai sebelum cerita bermula:</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>Pada akhirnya datang pembalikan. Berbaring menelentang di atas batu korban, si Moteca faham bahawa mimpi yang sebenar ialah yang satu lagi: sebuah bandar yang amat besar, serangga logam berdengung di antara kakinya. Satah-satah itu bertukar tempat, seperti pada penghujung setiap gelung dalam rajah. Pembaca yang mempercayai dunia moden sebagai yang nyata terperangkap.</p>
      <p>Itulah pembaca aktif Boom sedang bekerja. Cortázar membuat kita menganggap, kemudian membetulkan kita; struktur bulat itu menyatukan masa Aztec dan masa moden. <i>Desdoblamiento</i> lelaki itu kepada dua menghubungkan cerita ini dengan “Borges y yo” dan “Chac Mool”.</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · tema: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "Dua satah, dan pembalikan",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "Gabriel García Márquez, Los funerales de la Mamá Grande (1962): maruah di bawah pandangan pekan",
    body: `
      <p class="lede">Seorang wanita miskin dan anak perempuannya yang berumur dua belas tahun, kedua-duanya berkabung, menaiki kereta api melalui kawasan pisang ke sebuah pekan yang panas, tempat mereka tidak mengenali sesiapa. Mereka tiba pada waktu siesta, ketika segala-galanya tutup, dan pergi ke rumah paroki untuk meminta kunci tanah perkuburan.</p>
      <p>Hanya perlahan-lahan pembaca mengetahui sebabnya. Seminggu sebelumnya, seorang balu yang tinggal bersendirian menembak seorang pemuda yang cuba memecah pintunya pada waktu malam. Dia anak wanita itu, Carlos Centeno, seorang peninju yang menjadi pencuri; dia terbaring di tanah perkuburan pekan tanpa nama. Paderi itu, gelisah, bertanya soalan kepadanya. Dia menjawab tanpa malu dan tanpa air mata. Satu-satunya penjelasannya ialah dia mengajar anaknya supaya tidak mencuri apa yang orang lain perlukan untuk makan:</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>Penceritaan kebanyakannya bersifat luaran (<i>narrador observador</i>): kita melihat ketenangannya, tangannya, cara dia menyuruh anak perempuannya memakai kasut, dan menyimpulkan dukanya dan maruahnya. <i>Ambiente</i> (kepanasan, jalan yang lengang, siesta) pada akhirnya digantikan oleh pandangan pekan: orang ramai berkumpul di tingkap dan pintu untuk menonton. Adik perempuan paderi menawarkan payung. Si ibu memegang tangan anaknya dan berjalan keluar ke jalan. Rajah memenuhi tingkap dengan penonton semasa dia berjalan.</p>
      <p>CED mengelompokkan cerita ini dengan <i>las divisiones socioeconómicas</i> dan <i>el sistema patriarcal</i>: orang asing yang miskin menentang pekan dan gerejanya. <i>Realismo</i> dan <i>verosimilitud</i>nya wajar diperhatikan: tiada sihir langsung, daripada pengarang <i>Cien años de soledad</i>.</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · tema: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "Berjalan pada waktu siesta",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "García Márquez (1968; dalam La increíble y triste historia…, 1972): sebuah kampung dibentuk semula",
    body: `
      <p class="lede">Kanak-kanak di sebuah tanjung yang tandus menemui seorang lelaki lemas yang terdampar di pantai. Dia amat besar, lebih berat daripada mana-mana lelaki, lebih tinggi daripada mana-mana pintu. Wanita kampung itu, sebuah tempat dengan kira-kira ${M.HOUSES} buah rumah, membersihkannya dan mendapati dia juga lelaki paling kacak yang pernah mereka lihat.</p>
      <p>Wanita-wanita itu membayangkan hidupnya. Mereka memutuskan dia mesti dipanggil Esteban; mereka menjahit pakaian untuknya; mereka membayangkan bagaimana dia perlu tunduk melalui pintu mereka. Pada mulanya lelaki cemburu dan tidak sabar. Kemudian mereka juga terpikat. Kampung itu memberinya pengebumian semegah yang mereka mampu, memilih saudara untuknya daripada kalangan mereka sendiri, dan mengembalikannya ke laut.</p>
      <p>Perubahan itulah intinya. Selepas Esteban, penduduk kampung tahu rumah mereka terlalu sempit, halaman mereka kosong. Mereka akan mengecat rumah dengan warna terang, melebarkan pintu, menanam bunga di tebing, supaya kapal yang lalu mengenali tempat itu. Rajah menunjukkan lelaki lemas itu membesar semasa penduduk kampung memandangnya, kemudian rumah dicat semula dan dilebarkan. Kata-kata terakhir cerita menamakan kampung itu “el pueblo de Esteban”.</p>
      <p>Inilah <i>realismo mágico</i> dalam bentuk paling tulen, diceritakan oleh <i>narrador observador</i> yang tidak pernah ragu. Peranti utamanya ialah <i>hipérbole</i> (hiperbola): saiznya, kecantikannya, duka wanita-wanita itu bertambah tanpa had, dan keterlaluan itu membawa tema <i>el individuo y la comunidad</i>. Seorang asing, walaupun yang sudah mati, boleh mengubah cara sebuah komuniti memandang dirinya. Subtajuknya menamakannya “un cuento para niños”.</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · tema: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "Lelaki lemas dan kampung itu",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "Isabel Allende, Cuentos de Eva Luna (1989): kuasa kata-kata",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · tema: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "Satu ucapan untuk semua, dua perkataan untuk seorang",
  },
  {
    kicker: "3.A", title: "Menulis perbandingan teks", sub: "S4: karya wajib bersebelahan karya yang tidak pernah anda lihat",
    body: `
      <p class="lede">Soalan respons bebas keempat memberi anda dua teks tentang satu tema: petikan karya wajib dan teks yang tiada dalam senarai. Anda mempunyai kira-kira ${M.EXAM.q4Min} minit untuk membandingkan cara setiap satu membangunkan tema itu, menganalisis sekurang-kurangnya satu peranti sastera dalam setiap satu. Ia dimarkahkan daripada ${M.EXAM.q4Pts}: kandungan 1–5 dan bahasa 1–5. Anda menulis dalam bahasa Sepanyol.</p>
      <p>Berlatih dengan sebuah puisi domain awam, “Lo fatal” oleh Rubén Darío, dan tema <i>la introspección</i>:</p>
      ${poem(M.FATAL, "Rubén Darío, “Lo fatal”, <i>Cantos de vida y esperanza</i> (1905)")}
      <p>Pertama, tandakan peranti dalam setiap teks (baris merah). Dalam Darío: perbandingan pembukaan, yang cemburu kepada pokok dan batu kerana merasa sedikit atau tiada apa-apa (“no hay dolor más grande que el dolor de ser vivo”); kemudian <i>polisíndeton</i>, rantai “y … y … y” yang menimbun ketakutan atas ketakutan tanpa henti; kemudian soalan terbuka pada akhirnya. Dalam “Borges y yo”: <i>desdoblamiento</i> diri kepada “yo” dan “Borges”, dan paradoks baris terakhir.</p>
      <p>Kedua, kaitkan setiap peranti dengan tema (lengkung kepada blok biru), dan bandingkan. Kedua-dua penutur memeriksa diri mereka dan mendapati bahawa mengenali diri itu menyakitkan. Penutur Darío menderita kerana sedar sama sekali; pencerita Borges menderita kerana menjadi tokoh awam yang tidak dapat dibezakannya daripada dirinya sendiri. Kedua-duanya berakhir dalam ketidakpastian: “¡y no saber a dónde vamos, / ni de dónde venimos!” dan “no sé cuál de los dos…”.</p>
      <p>Ketiga, tesis: perbandingan, bukan dua ringkasan.</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "Dua teks, satu tema",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "Amerika Latin sebagai relief kertas: tempat pengarang unit ini tinggal dan menulis.", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "Negara karya yang kini diterangi, diangkat dalam warna merah.", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "Tempat-tempat asal cerita atau yang berhampiran latarnya.", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `Karya mengikut tahun penerbitan buku pertama, ${M.TL.from}–${M.TL.to}; dekad Boom berwarna biru.`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "Diri peribadi: yang berjalan di Buenos Aires dan hidup.", facts: () => [["dia suka", "jam pasir, peta, kopi, Stevenson"]] },
  borges: { text: "Pengarang awam, dibesarkan oleh kemasyhuran: nama dalam kamus biografi.", facts: () => [["dia mendapat", "citarasa, dijadikan alat pelakon"]] },
  pagina: { text: "Halaman yang kita baca: ditulis oleh salah seorang daripada keduanya, pencerita tidak dapat mengatakan yang mana.", facts: () => [['device', 'paradoja']] },
  gustos: { text: "Citarasa pencerita, berpindah satu demi satu kepada Borges.", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "Soalan baris terakhir, tidak pernah dijawab.", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `Dua datuk Dahlmann: Johannes Dahlmann, paderi Jerman (tiba ${M.SUR.arrived}), dan Francisco Flores, ditikam lembing di sempadan. Dia memilih yang criollo.`, facts: () => [['blue', "Eropah, buku"], ['red', "masa lalu criollo"]] },
  ciudad: { text: "Buenos Aires: perpustakaan tempat dia bekerja, sanatorium tempat dia hampir mati.", facts: () => [["mewakili", 'civilización']] },
  tren: { text: "Kereta api ke selatan: keluar dari bandar dan kembali ke masa lalu.", facts: () => [["dia membaca", "Seribu Satu Malam"]] },
  llanura: { text: "Dataran: almacén, gaucho tua, belati, duel.", facts: () => [["mewakili", "barbarie, dan kematian pilihannya"]] },
  dahlmann: { text: "Juan Dahlmann, seorang pustakawan yang bermimpi menjadi datuk criollo-nya.", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "Bacaan kedua: mungkin dia mati di sanatorium dan bermimpi kematian yang diingininya.", facts: () => [['support', "butiran dari sanatorium berulang di Selatan"]] },
  camino: { text: "Jalan pada waktu malam, dari bukit menuju Tonaya.", facts: () => [['light', "hanya bulan"]] },
  tonaya: { text: "Tonaya, tempat ada doktor: penghujung perjalanan.", facts: () => [['state', "Jalisco"]] },
  luna: { text: "Bulan: cahaya yang menerangi langkah si bapa, dan yang membentuk satu bayang-bayang mereka.", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "Si bapa, tua dan keletihan, memikul anak yang dikutuknya.", facts: () => [["dia memikulnya", "demi ibu yang sudah mati"]] },
  hijo: { text: "Ignacio di bahu bapanya: perompak dan pembunuh, diam, mungkin sudah mati sebelum mereka tiba.", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "tidak lagi" : 'barely']] },
  perros: { text: "Salakan itu: hanya didengar pada akhirnya, apabila harapan yang diwakilinya sudah hilang.", facts: () => [["simbol bagi", "bantuan, pekan, harapan"]] },
  casa: { text: "Rumah Filiberto di Mexico City, dan ruang bawah tanahnya.", facts: () => [["tempat tuhan itu tinggal", "ruang bawah tanah"]] },
  agua: { text: "Air dari paip yang bocor: unsur tuhan hujan, yang menghidupkan patung itu.", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "Chac Mool, dibeli sebagai replika di La Lagunilla: batu, kemudian lumut, kemudian daging.", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "Acapulco: Filiberto melarikan diri ke laut dan lemas di sana.", facts: () => [["ditemui melalui", "rakannya, yang membaca diari"]] },
  filiberto: { text: "Filiberto, seorang kerani dan pengumpul, yang diarinya ialah kisah dalaman.", facts: () => [['narration', "diari dalam bingkai rakan itu"]] },
  diario: { text: "Diari yang dibaca oleh rakan: bingkai yang mengekalkan dua bacaan.", facts: () => [['readings', "kegilaan, atau tuhan itu benar"]] },
  ciudad2: { text: "Bandar dan hospital: motosikal, kemalangan, wad.", facts: () => [["mula-mula dibaca sebagai", 'reality']] },
  selva: { text: "Hutan guerra florida, dan batu di puncak kuil.", facts: () => [["mula-mula dibaca sebagai", "mimpi"]] },
  hombre: { text: "Seorang lelaki, dua dunia; masing-masing terjaga daripada yang lain.", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "Susunan episod: biru di bandar, merah di hutan.", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "Pekan, tutup untuk siesta.", facts: () => [['hour', "awal petang"]] },
  casacural: { text: "Rumah paderi, tempat dia meminta kunci tanah perkuburan.", facts: () => [["dia meminta", "la llave del cementerio"]] },
  tren2: { text: "Kereta api melalui ladang pisang.", facts: () => [['passengers', "seorang ibu dan anak perempuannya"]] },
  madre: { text: "Si ibu: berkabung, tegak, tidak malu akan anaknya.", facts: () => [["anak lelakinya", "Carlos Centeno"]] },
  nina: { text: "Si anak perempuan, dua belas tahun, memegang bunga.", facts: () => [["dia membawa", "bunga untuk kubur"]] },
  mirada: { text: "Pekan di tingkapnya: rasa ingin tahu dan penghakiman.", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "Tanjung yang tandus dan laut yang membawa Esteban dan mengambilnya semula.", facts: () => [['before', "tiada bunga, pintu sempit"]] },
  aldea: { text: `Kampung dengan kira-kira ${M.HOUSES} buah rumah, dicat semula dan dilebarkan selepas kedatangannya.`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "Esteban, lelaki lemas itu: hiperbola yang menjadi jasad.", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "Wanita-wanita yang membersihkannya, menamakannya dan membayangkan hidupnya.", facts: () => [["mereka menamakannya", "Esteban"]] },
  belisa: { text: "Belisa Crepusculario, penjual kata-kata.", facts: () => [["dia menjual", "bait puisi, surat, cacian, mimpi"]] },
  coronel: { text: "Kolonel, yang mahu menjadi Presiden dan tidak dapat melupakannya.", facts: () => [["orangnya", "el Mulato"]] },
  discurso: { text: "Ucapan yang ditulisnya untuknya: kata-kata awam, untuk orang ramai.", facts: () => [['effect', "orang ramai terpikat"]] },
  pueblo2: { text: "Orang ramai yang mendengar ucapan itu.", facts: () => [["mereka mendengar", "ucapan itu, bukan dua perkataan"]] },
  dospalabras: { text: "Dua perkataan rahsia, hadiahnya: tidak pernah didedahkan kepada pembaca.", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "Darío, “Lo fatal” (1905): tiada dalam senarai wajib. Merah: baris yang mengandungi peranti.", facts: () => [['devices', "perbandingan, polisíndeton, soalan terbuka"]] },
  borgesyo: { text: "Nota anda tentang “Borges y yo”: dalam peperiksaan anda mendapat petikan; di sini, ringkasan anda.", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "Tema yang dinamakan oleh soalan: la introspección. Setiap peranti dikaitkan dengannya.", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "Tesis: satu ayat yang membandingkan cara kedua-dua teks membangunkan tema.", facts: () => [['scored', `kandungan 1–5, bahasa 1–5`]] },
};
