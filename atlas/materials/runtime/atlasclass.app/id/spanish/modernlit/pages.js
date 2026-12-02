// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ["Es con voz de la Biblia, o verso de Walt Whitman,", "que habría que llegar hasta ti, Cazador!", "Primitivo y moderno, sencillo y complicado,", "con un algo de Washington y cuatro de Nemrod!", "Eres los Estados Unidos,", "eres el futuro invasor", "de la América ingenua que tiene sangre indígena,", "que aun reza a Jesucristo y aun habla en español."];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', "El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país."]];

export const PAGES = [
  {
    kicker: "Bab 5", title: "La Generación del 98 y el Modernismo", sub: "sebuah imperium yang hilang, sebuah benua baru bagi sastra",
    body: `
      <p class="lede">Pada ${M.WAR.start} Spanyol kalah dalam perang singkat melawan Amerika Serikat, dan bersamanya hilang pula sisa imperiumnya: lewat Perjanjian Paris, Spanyol melepaskan ${M.WAR.lost.join(', ')}. Orang Spanyol menyebutnya sekadar “el Desastre”.</p>
      <p>Para penulis di kedua sisi Atlantik menjawab peristiwa itu pada tahun yang sama. Di Spanyol, sekelompok penulis yang kemudian dinamai ${es("Generación del 98")} memandang ke dalam, bertanya apa itu Spanyol, apa yang diyakininya, dan apa yang tersisa darinya. Di Amerika Spanyol, tempat puisi baru bernama ${es("Modernismo")} sudah lahir sepuluh tahun sebelumnya, para penulis bertanya apa itu Amerika mereka sendiri dan apa yang harus mereka berikan kepada, atau takutkan dari, kekuatan yang sedang naik di utara.</p>
      <p>Gambar memetakan unit ini: Spanyol berwarna biru; berwarna merah, Kuba dan Puerto Riko, yang hilang pada ${M.WAR.treaty} (Filipina dan Guam berada di luar peta ini); dan tempat asal kelima karya wajibnya. José Martí menulis di Kuba dan dalam pengasingan di New York; Rubén Darío lahir di Nikaragua; Antonio Machado dan Miguel de Unamuno menulis di Kastilia; Horacio Quiroga, yang lahir di Uruguay, menaruh cerita-ceritanya di hutan Misiones, Argentina.</p>
      <p>Bacaan wajibnya adalah esai Martí “Nuestra América” (${W.marti.y}), puisi Darío “A Roosevelt” (${W.roosevelt.y}), puisi Machado “He andado muchos caminos” (${W.machado.y}), cerita pendek Quiroga “El hijo” (${W.quiroga.y}) dan novel pendek Unamuno <i>San Manuel Bueno, mártir</i> (${W.unamuno.y}). CED memberi unit ini sekitar ${M.PERIODS[0]}–${M.PERIODS[1]} jam pelajaran.</p>
      <p>Seperti di setiap unit, kursus ini menuntut lima hal dari tiap karya: temanya, perangkat sastranya beserta efeknya, genrenya, bagaimana karya itu mencerminkan zaman atau alirannya, dan konteks yang membentuknya. ${M.EXAM.mcq} soal pilihan ganda ujian (${M.EXAM.listen} di antaranya berupa audio) dan ${M.EXAM.frq} soal esai menguji kelimanya, dalam bahasa Spanyol.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "Tahun 1898 dan para penulis unit ini",
  },
  {
    kicker: "2.C", title: "Dua aliran", sub: "Modernismo di Amerika, Generación del 98 di Spanyol",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "Modernismo dan Generación del 98, 1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "José Martí, 1891: kenali dirimu sebelum sang raksasa datang",
    body: `
      <p class="lede">“Nuestra América” adalah sebuah esai (${es('ensayo')}), terbit pada Januari ${W.marti.y} di New York dan Kota Meksiko oleh José Martí, penyair Kuba dalam pengasingan yang kelak gugur memperjuangkan kemerdekaan Kuba pada 1895. Argumennya: republik-republik muda Amerika Spanyol harus mengenal rakyatnya sendiri dan memerintah berdasarkan pengetahuan itu, bukan model impor, dan harus bersatu menghadapi tetangga kuat yang tidak mengenal mereka.</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "José Martí, “Nuestra América” (1891)")}
      <p>Esai ini berargumen lewat ${es('metáforas')} (metafora). “Pueblo de hojas” yang tercerai-berai, di bawah kuasa setiap angin, harus menjadi pohon-pohon yang berdiri berbaris: persatuan sebagai pertahanan. “Gigante de las siete leguas”, dari sepatu bot dongeng yang menempuh tujuh league sekali langkah, adalah Amerika Serikat, yang ambisinya telah Martí amati pada Konferensi Pan-Amerika di Washington (1889–90). Di dalam negeri, bahayanya adalah ${es('tigre')} yang menunggu “detrás de cada árbol”: masa lalu kolonial yang masih hidup di dalam republik-republik itu (“La colonia continuó viviendo en la república”).</p>
      <p>Obatnya adalah mengenal diri sendiri. “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” Dunia boleh dicangkokkan, “pero el tronco ha de ser el de nuestras repúblicas”. Bahkan anggur yang asam pun menjadi kebanggaan: “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>Istilah CED untuk karya ini: ${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}. Tema: ${es("las sociedades en contacto")}; ${es("el imperialismo")}; ${es("el nacionalismo y el regionalismo")}. Perhatikan antitesis yang menopang argumen: “el libro importado” melawan “el hombre natural”, “la falsa erudición” melawan “la naturaleza”.</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "Pohon-pohon berbaris",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "Rubén Darío, 1904: seruan kepada sang pemburu",
    body: `
      <p class="lede">Darío menulis “A Roosevelt” pada ${M.POEM_YEAR}, setahun setelah Amerika Serikat mendukung pemisahan Panama dari Kolombia demi membangun terusannya, dan menerbitkannya dalam <i>Cantos de vida y esperanza</i> (${M.BOOK_YEAR}). Puisi ini adalah ${es("Modernismo")} yang berpaling ke politik.</p>
      ${poem(ROOSEVELT, "Rubén Darío, “A Roosevelt”, <i>Cantos de vida y esperanza</i> (1905), baris 1–8")}
      <p>Seluruh puisi adalah sebuah ${es('apóstrofe')} (apostrof): suara puitis berbicara langsung kepada Theodore Roosevelt, “Cazador”, sang pemburu hewan buas. Potretnya dibangun dari ${es('antítesis')} dan ${es('paradojas')}: “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod” (raja pemburu dalam Alkitab). Ia adalah “el futuro invasor” dari “la América ingenua”.</p>
      <p>Lalu puisi berbalik pada satu kata, “No.”, dan pada “Mas”, untuk menjawab dengan “la América nuestra”: sebuah ${es('enumeración')} panjang tentang apa yang dimilikinya dan tidak dimiliki AS, dari raja-penyair Netzahualcóyotl dan Moctezuma hingga “la América católica, la América española”. Citranya mitis dan sensual (“vive de luz, de fuego, de perfume, de amor”), dan pegunungan Andes menjadi tubuh yang “vértebras enormes”-nya bergetar ketika AS bergerak (${es('prosopopeya')}, personifikasi). Patung Liberty “levanta su antorcha en Nueva York”, menerangi “el camino de la fácil conquista”: kebebasan sebagai ${es('símbolo')} yang ironis.</p>
      <p>Larik terakhir memberi pukulan: “Y, pues contáis con todo, falta una cosa: Dios!” Gambar menumpuk kedua separuhnya, AS berwarna biru dan “la América nuestra” berwarna merah, dengan satu tempat kosong pada tumpukan biru.</p>
      <p>Bentuk: sebagian besar ${es('alejandrinos')} (14 suku kata, 7 + 7) bercampur dengan larik yang lebih pendek, gerak bebas ala Whitman yang oleh CED disebut ${es("verso libre")}. Tema: ${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}.</p>`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "Dua Amerika, bertumpuk",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "Antonio Machado: sang pejalan yang telah melihat dua macam manusia",
    body: `
      <p class="lede">Antonio Machado (Sevilla, 1875 – Collioure, 1939) memuat puisi ini dalam <i>Soledades. Galerías. Otros poemas</i> (${W.machado.y}), bentuk yang diperluas dari buku pertamanya, <i>Soledades</i> (1903). Pembicaranya adalah seorang pengelana yang telah melihat dunia dan menggolongkan manusia ke dalam dua macam.</p>
      ${''}${poem(M.MACHADO, "Antonio Machado, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Bentuknya adalah bentuk balada lama: ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')} dengan ${es("rima asonante")} pada ${M.ASSONANCE} di larik genap (veredas, riberas, tristezas, negra…). Gambar menghitung larik pertama: “He‿an-da-do-mu-chos-ca-mi-nos”, delapan suku kata setelah “He andado” disatukan oleh ${es('sinalefa')}, dengan tekanan terakhir pada suku kata ketujuh.</p>
      <p>Pembukaannya adalah ${es('hipérbole')} (hiperbola): “cien mares”, “cien riberas”. Lalu dua kelompok manusia. Yang buruk itu angkuh dan muram, “borrachos de sombra negra” (${es('metáfora')}: mabuk bukan oleh anggur melainkan oleh kegelapan), dan “pedantones al paño”, pengintip tersembunyi yang “miran, callan y piensan / que saben”. Vonis mereka adalah bait dua larik yang berdiri sendiri di halaman: “Mala gente que camina / y va apestando la tierra…”</p>
      <p>Yang baik “danzan o juegan”, mengerjakan “sus cuatro palmos de tierra”, minum anggur di tempat ada anggur dan “agua fresca” di tempat tak ada, dan pada akhirnya “descansan bajo la tierra”. “Tierra” menutup tiga bait: petak yang mereka garap, bumi yang dicemari orang jahat, liang kubur. Orang-orang sederhana hidup selaras dengan waktu dan kematian; itulah etika sunyi puisi ini, dan sebuah ${es('símbolo')} tentang Spanyol generasi 98 yang diharapkan akan ditemukan generasi itu di desa-desanya.</p>
      <p>Istilah CED: ${es("hipérbole, alusión, imagen, símbolo, metáfora")}. Tema: ${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}.</p>`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "Octosílabo dan jalan",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "Miguel de Unamuno, 1931: sang pastor yang tak bisa percaya",
    body: `
      <p class="lede">Unamuno (Bilbao, 1864 – Salamanca, 1936), rektor Universitas Salamanca, menulis novel pendek ini pada 1930 dan menerbitkannya pada ${W.unamuno.y}. Inilah buku besar tentang keraguan dari Generación del 98. (Buku ini masih berhak cipta di AS, jadi halaman ini menguraikannya, bukan mengutipnya.)</p>
      <p><b>Bingkainya.</b> Narratornya adalah ${es("Ángela Carballino")}, yang bertahun-tahun kemudian menulis memoarnya tentang Don Manuel, pastor paroki desa Valverde de Lucerna. Dalam epilog singkat, suara kedua yang menyebut dirinya penulis mengatakan naskah itu jatuh ke tangannya dan ia menerbitkannya apa adanya. Bingkai itu adalah ${es('metaficción')} (metafiksi): novel menampilkan dirinya sedang ditulis dan diwariskan, dan bertanya kepada pembaca seberapa jauh kisah tentang seorang santo bisa dipercaya (${es("narrador fidedigno o no fidedigno")}).</p>
      <p><b>Rahasianya.</b> Don Manuel dicintai sebagai santo: ia bekerja, menghibur, mendamaikan pertengkaran. Namun ketika seluruh desa melafalkan Syahadat, suaranya terdiam pada “creo en la resurrección de la carne y la vida perdurable”. Lázaro, saudara Ángela, yang pulang dari Amerika sebagai seorang skeptis, mengetahui sebabnya: Don Manuel tidak percaya pada hidup kekal, tetapi menjaga iman rakyatnya tetap hidup karena menurutnya itu membuat hidup mereka tertanggungkan. Ia adalah ${es('mártir')} dari dusta itu.</p>
      <p><b>Latar sebagai simbol.</b> Desa itu terletak di antara sebuah danau dan sebuah gunung. Gunung melambangkan iman dan ketahanan; danau yang tenang, tempat sebuah desa tenggelam konon terletak di bawahnya, melambangkan keraguan, dan kehidupan di bawah permukaan yang disembunyikan Don Manuel. Gambar menumpuk ketiga bingkai penceritaan, dengan memoar Ángela berwarna biru, dan menaruh danau, gunung, dan rumah-rumah yang tenggelam di atasnya.</p>
      <p>Istilah CED: ${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}. Tema: ${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}. Pada 2025 karya ini menjadi bahan esai satu-teks ujian (soal 3), tentang novel sebagai genre dan Spanyol awal abad ke-20.</p>`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "Danau, gunung, dan siapa yang bercerita",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "Horacio Quiroga, 1928: seorang ayah, sebuah tembakan, dan perjalanan pulang yang bahagia",
    body: `
      <p class="lede">Horacio Quiroga (Salto, Uruguay, 1878 – Buenos Aires, 1937) memulai sebagai ${es('modernista')} dan menjadi penulis cerita pendek besar di kawasan Río de la Plata, bertahun-tahun tinggal di hutan Misiones. “El hijo” (${W.quiroga.y}) berlangsung di sana dalam satu hari musim panas.</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "Horacio Quiroga, “El hijo” (1928), pembukaan")}
      <p>Seorang ayah duda membiarkan putranya yang berusia ${M.SON_AGE} tahun berburu sendirian dengan senapan, seperti yang telah ia latih. Sang ayah berpenglihatan lemah dan pernah mengalami halusinasi: sekali ia “melihat” anak itu tewas di bengkel. Ia mendengar satu tembakan, pada pukul sepuluh. Tengah hari berlalu, lalu setengah satu; anak itu belum kembali. Sang ayah masuk ke monte, takut memanggil nama anaknya karena memanggilnya berarti “la confesión de su muerte”. Akhirnya ia melihat putranya keluar dari jalan setapak di samping, memeluknya, dan mereka berjalan pulang bersama, sang ayah tersenyum.</p>
      <p>Lalu paragraf terakhir membalikkan segalanya: “Sonríe de alucinada felicidad… Pues ese padre va solo.” Sang anak tergeletak di tiang pagar, terjerat kawat berduri, “muerto desde las diez de la mañana”. Akhir yang bahagia itu halusinasi. Gambar menjaga jam cerita: tembakan pukul sepuluh, anak berwarna merah di pagar sejak saat itu, dan anak berwarna biru yang dibayangkan sang ayah di sampingnya dalam perjalanan pulang.</p>
      <p>Narasinya dalam kala kini, dekat dengan pikiran sang ayah (narator orang ketiga yang menyelinap ke dalam ${es("fluir de conciencia")}-nya, arus kesadaran), sehingga pembaca berbagi harapannya dan ${es('desdoblamiento')}-nya, jurang antara yang ia lihat dan yang nyata. Alam dipersonifikasikan (${es('prosopopeya')}): ia “se siente satisfecha”, kemudian “se halla detenida… esperándolo”. CED juga mencantumkan ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")} dan ${es('metaficción')}. Tema: ${es("las relaciones familiares; la construcción de la realidad")}.</p>`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "Satu hari musim panas, menurut jam",
  },
  {
    kicker: "5.B", title: "Pada ujian: penjelasan teks", sub: "pengarang, zaman, dan tema dalam satu paragraf",
    body: `
      <p class="lede">Soal esai 1 adalah jawaban singkat sekitar 15 menit. Anda membaca kutipan dari sebuah karya wajib, yang tidak disebutkan namanya di mana pun pada halaman soal. Dalam satu paragraf, berbahasa Spanyol, Anda menyebut <b>pengarang</b> dan <b>zaman</b>, lalu menjelaskan bagaimana sebuah <b>tema</b> berkembang dalam kutipan itu dalam kaitannya dengan seluruh karya.</p>
      <p>Soal ini dinilai ${M.EXAM.q1Pts} poin: isi 1–3 dan bahasa 1–3, masing-masing dinilai dari seluruh jawaban. Nilai 3 pada isi menjelaskan perkembangan tema dengan bukti yang relevan dan menyebut zaman dengan benar (menyebut pengarang itu baik, tetapi zamanlah yang dituntut untuk nilai 3). Sekadar mengulang soal bernilai 0.</p>
      <p>Ambil larik-larik terakhir “El hijo” dengan tema ${es("la construcción de la realidad")}. Kumpulkan frasa yang membangunnya (merah pada gambar): “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”. Sebutkan pengarang dan zamannya (Horacio Quiroga; awal abad kedua puluh, seorang Uruguay yang menulis setelah ${es("Modernismo")}). Lalu jelaskan: kutipan itu menunjukkan bahwa seluruh perjalanan pulang sang ayah dibangun oleh pikirannya, dan itu terhubung kembali ke awal cerita, tempat narator memperingatkan tentang halusinasinya.</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>Dua kebiasaan membuat perbedaan. Kutip frasa pendek dan katakan apa yang dilakukan masing-masing; dan kaitkan kutipan dengan seluruh karya, seperti yang diminta soal, dalam satu kalimat.</p>`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "Bukti, pengarang dan zaman, tema",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "Spanyol pada 1898: perang dengan Amerika Serikat mengakhiri sisa imperium yang bermula pada 1492.", facts: () => [['war', `${M.WAR.start}`], ['treaty', `Paris, 10 Desember ${M.WAR.treaty}`]] },
  colonies: { text: "Kuba dan Puerto Riko, koloni Karibia yang hilang dari Spanyol pada 1898; Filipina dan Guam juga diserahkan.", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "Tempat para penulis unit ini tinggal dan menulis.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `Tahun ${M.TL.from}–${M.TL.to}, bertanda setiap lima tahun.`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "Modernismo: lahir di Amerika Spanyol; musik, warna dan budaya kosmopolitan, lalu identitas Hispanik.", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "Rubén Darío"]] },
  noventa: { text: "Generación del 98: orang Spanyol yang menulis setelah “Bencana”, tentang Kastilia, sejarah, iman, dan keraguan.", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "Kelima karya wajib, masing-masing berdiri pada tahun terbitnya.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "Amerika dalam esai itu: republik-republik dari Río Bravo hingga Patagonia.", facts: () => [["ditulis oleh", "José Martí"], ['published', `Januari ${W.marti.y}`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” Persatuan sebagai pertahanan.", facts: s => [["berbaris", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "Raksasa bersepatu bot tujuh league: Amerika Serikat, tetangga yang tidak mengenal Amerika Spanyol.", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”: kebiasaan kolonial yang tetap hidup di dalam republik-republik itu.", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "Potret Amerika Serikat dalam puisi: kuat, berbudaya, kaya, memuja Herkules dan Mamon.", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”: puisi lama, imperium kuno, Katolik dan berbahasa Spanyol, hidup “de Amor”.", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "Larik terakhir: “Y, pues contáis con todo, falta una cosa: Dios!” Segalanya kecuali Tuhan.", facts: () => [['device', "antitesis penutup puisi"]] },
  poet: { text: "Suara puitis menyapa Roosevelt dengan “tú”, dan kemudian AS dengan “vosotros”: sebuah apostrof.", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "Puisi Machado, larik demi larik; biru untuk larik genap, yang berbagi asonansi é-a.", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `Larik pertama dihitung: ${M.SYL} suku kata, tekanan terakhir pada suku kata ke-${M.STRESS} (merah).`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”: pembicara sebagai pengelana dan saksi.", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "Si angkuh, si muram, dan si sok tahu yang bersembunyi: “Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "Orang-orang sederhana yang menari, menggarap sepetak tanahnya, dan akhirnya beristirahat “bajo la tierra”.", facts: () => [["mereka bekerja", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "Tiga bingkai: epilog pengarang membungkus memoar Ángela yang membungkus hidup Don Manuel.", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "Danau: air tenang di atas desa legendaris yang tenggelam; keraguan, dan apa yang tersembunyi.", facts: () => [["simbol dari", "keraguan, kedalaman yang tersembunyi"]] },
  village: { text: "Desa yang konon terletak di bawah danau: kehidupan yang terkubur, seperti rahasia Don Manuel.", facts: () => [['', "sebuah legenda yang dituturkan penduduk desa"]] },
  mountain: { text: "Gunung di atas danau: iman dan ketahanan, berdiri di atas keraguan.", facts: () => [["simbol dari", 'faith']] },
  manuel: { text: "Don Manuel: dicintai sebagai santo, membisu pada “la resurrección de la carne y la vida perdurable”.", facts: () => [['secret', "ia tak bisa percaya pada hidup kekal"]] },
  angela: { text: "Ángela Carballino, sang narator: ia menulis hidup Don Manuel dari ingatan, bertahun-tahun setelah kematiannya.", facts: () => [["sudut pandang", "orang pertama, seorang saksi"]] },
  monte: { text: "Misiones: “un poderoso día de verano”, dengan monte, bañado, dan picada-picada merah.", facts: () => [['time', "satu hari, pukul tiga kurang sepuluh"]] },
  workshop: { text: "Bengkel, tempat sang ayah pernah “melihat” putranya tewas oleh peluru: halusinasi pertama.", facts: () => [["ia sedang", "menggosok gesper sabuknya"]] },
  fence: { text: "Pagar kawat berduri. Saat melintasinya dengan senapan di tangan, anak itu jatuh.", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "Sang ayah: seorang duda “sin otra fe ni esperanza que la vida de su hijo”.", facts: s => [['now', tNow(s)]] },
  son: { text: `Sang anak, ${M.SON_AGE} tahun, keluar membawa Saint-Étienne: merah, tempat ia sebenarnya berada.`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "di pagar" : 'hunting']] },
  ghost: { text: "Anak yang dilihat sang ayah kembali dan pulang bersamanya: halusinasi. “Pues ese padre va solo.”", facts: () => [["ia berkata", '“Piapiá…”']] },
  clock: { text: "Jam cerita: tembakan pukul sepuluh, tengah hari, setengah satu, pukul tiga.", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "Larik-larik terakhir “El hijo”, sebagaimana tercetak; merah untuk tiga frasa yang dipakai sebagai bukti.", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "Langkah 1: bukti, dikutip persis.", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "Langkah 2: pengarang dan zaman. Zaman adalah yang dituntut nilai isi tertinggi.", facts: () => [['author', "Horacio Quiroga"], ['period', "awal abad ke-20"]] },
  claim: { text: "Langkah 3: bagaimana tema berkembang, dikaitkan dengan seluruh cerita.", facts: () => [['scored', `isi 1–3 + bahasa 1–3 = ${M.EXAM.q1Pts}`]] },
};
