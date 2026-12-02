// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 5", title: "La Generación del 98 y el Modernismo", sub: "sebuah empayar yang hilang, sebuah benua huruf yang baharu",
    body: `
      <p class="lede">Pada ${M.WAR.start} Sepanyol kalah dalam perang singkat dengan Amerika Syarikat, dan bersamanya empayar terakhirnya: melalui Perjanjian Paris ia melepaskan ${M.WAR.lost.join(', ')}. Orang Sepanyol menyebutnya sekadar “el Desastre”.</p>
      <p>Penulis di kedua-dua belah Atlantik menjawab pada tahun itu. Di Sepanyol, sekumpulan yang kemudian dinamakan ${es("Generación del 98")} berpaling ke dalam, bertanya apa itu Sepanyol, apa yang dipercayainya dan apa yang tinggal daripadanya. Di Amerika Sepanyol, tempat puisi baharu yang dipanggil ${es("Modernismo")} telah bermula sedekad lebih awal, para penulis bertanya apa itu Amerika mereka sendiri dan apa yang terhutang kepada, atau ditakuti daripada, kuasa yang sedang naik di utara.</p>
      <p>Rajah memetakan unit ini: Sepanyol berwarna biru; berwarna merah, Cuba dan Puerto Rico, yang hilang pada ${M.WAR.treaty} (Filipina dan Guam terletak di luar peta ini); dan tempat asal lima karya wajibnya. José Martí menulis di Cuba dan dalam buangan di New York; Rubén Darío dilahirkan di Nicaragua; Antonio Machado dan Miguel de Unamuno menulis di Castile; Horacio Quiroga, yang dilahirkan di Uruguay, meletakkan cerpennya di hutan Misiones, Argentina.</p>
      <p>Bacaan wajibnya ialah esei Martí “Nuestra América” (${W.marti.y}), puisi Darío “A Roosevelt” (${W.roosevelt.y}), puisi Machado “He andado muchos caminos” (${W.machado.y}), cerpen Quiroga “El hijo” (${W.quiroga.y}) dan novel pendek Unamuno <i>San Manuel Bueno, mártir</i> (${W.unamuno.y}). CED memberikan unit ini kira-kira ${M.PERIODS[0]}–${M.PERIODS[1]} waktu kelas.</p>
      <p>Seperti dalam setiap unit, kursus ini meminta lima perkara daripada setiap karya: temanya, peranti sastera dan kesannya, genrenya, bagaimana ia mencerminkan zaman atau alirannya, dan konteks yang membentuknya. ${M.EXAM.mcq} soalan aneka pilihan peperiksaan (${M.EXAM.listen} daripadanya melalui audio) dan ${M.EXAM.frq} soalan respons bebas menguji kelima-limanya, dalam bahasa Sepanyol.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "Tahun 1898 dan penulis unit ini",
  },
  {
    kicker: "2.C", title: "Dua aliran", sub: "Modernismo di benua Amerika, Generación del 98 di Sepanyol",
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
    kicker: "2.E", title: "“Nuestra América”", sub: "José Martí, 1891: kenali diri sebelum raksasa itu tiba",
    body: `
      <p class="lede">“Nuestra América” ialah sebuah esei (${es('ensayo')}), diterbitkan pada Januari ${W.marti.y} di New York dan Mexico City oleh José Martí, seorang penyair Cuba dalam buangan yang akan mati berjuang untuk kemerdekaan Cuba pada 1895. Hujahnya: republik muda Amerika Sepanyol mesti mengenali rakyat mereka sendiri dan memerintah berdasarkan pengetahuan itu, bukan dengan model import, dan mesti bersatu menghadapi jiran berkuasa yang tidak mengenali mereka.</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "José Martí, “Nuestra América” (1891)")}
      <p>Esei ini berhujah melalui ${es('metáforas')} (metafora). “Pueblo de hojas” yang bertaburan, di bawah belas kasihan setiap angin, mesti menjadi pokok yang berdiri sebaris: perpaduan sebagai pertahanan. “Gigante de las siete leguas”, daripada kasut but dongeng yang merentasi tujuh league setiap langkah, ialah Amerika Syarikat, yang cita-citanya telah diperhatikan Martí di Persidangan Pan-Amerika di Washington (1889–90). Di dalam negeri, bahayanya ialah ${es('tigre')} yang menunggu “detrás de cada árbol”: masa lalu penjajah yang terus hidup di dalam republik (“La colonia continuó viviendo en la república”).</p>
      <p>Penawarnya ialah pengenalan diri. “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” Dunia boleh dicantumkan, “pero el tronco ha de ser el de nuestras repúblicas”. Malah wain yang masam menjadi kebanggaan: “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>Istilah CED untuk karya ini: ${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}. Tema: ${es("las sociedades en contacto")}; ${es("el imperialismo")}; ${es("el nacionalismo y el regionalismo")}. Perhatikan antitesis yang membawa hujah: “el libro importado” berlawanan “el hombre natural”, “la falsa erudición” berlawanan “la naturaleza”.</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "Pokok-pokok berbaris",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "Rubén Darío, 1904: apostrof kepada pemburu",
    body: `
      <p class="lede">Darío menulis “A Roosevelt” pada ${M.POEM_YEAR}, setahun selepas Amerika Syarikat menyokong pemisahan Panama daripada Colombia untuk membina terusannya, dan menerbitkannya dalam <i>Cantos de vida y esperanza</i> (${M.BOOK_YEAR}). Ia ialah ${es("Modernismo")} yang beralih kepada politik.</p>
      ${poem(ROOSEVELT, "Rubén Darío, “A Roosevelt”, <i>Cantos de vida y esperanza</i> (1905), baris 1–8")}
      <p>Seluruh puisi ini ialah ${es('apóstrofe')} (apostrof): suara puitis bercakap terus kepada Theodore Roosevelt, “Cazador”, pemburu binatang besar. Ia membina potretnya daripada ${es('antítesis')} dan ${es('paradojas')}: “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod” (raja pemburu dalam Bible). Dia ialah “el futuro invasor” bagi “la América ingenua”.</p>
      <p>Kemudian puisi berpaling pada satu perkataan, “No.”, dan pada “Mas”, untuk menjawab dengan “la América nuestra”: ${es('enumeración')} panjang tentang apa yang dimilikinya tetapi tidak dimiliki AS, daripada raja-penyair Netzahualcóyotl dan Moctezuma hingga “la América católica, la América española”. Imejannya bersifat mitos dan penuh deria (“vive de luz, de fuego, de perfume, de amor”), dan Andes menjadi tubuh yang “vértebras enormes”nya bergegar apabila AS bergerak (${es('prosopopeya')}, personifikasi). Patung Liberty “levanta su antorcha en Nueva York”, menerangi “el camino de la fácil conquista”: kebebasan sebagai ${es('símbolo')} yang ironis.</p>
      <p>Baris terakhir menghantar tamparan: “Y, pues contáis con todo, falta una cosa: Dios!” Rajah menyusun dua separuh itu, AS berwarna biru dan “la América nuestra” berwarna merah, dengan satu tempat kosong pada timbunan biru.</p>
      <p>Bentuk: kebanyakannya ${es('alejandrinos')} (14 suku kata, 7 + 7) bercampur dengan baris yang lebih pendek, gerakan bebas ala Whitman yang disenaraikan CED sebagai ${es("verso libre")}. Tema: ${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}.</p>`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "Dua Amerika, bertindan",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "Antonio Machado: pengembara yang telah melihat dua jenis manusia",
    body: `
      <p class="lede">Antonio Machado (Seville, 1875 – Collioure, 1939) menghimpunkan puisi ini dalam <i>Soledades. Galerías. Otros poemas</i> (${W.machado.y}), bentuk lanjutan buku pertamanya, <i>Soledades</i> (1903). Penuturnya ialah seorang pengembara yang telah melihat dunia dan mengelompokkan manusianya kepada dua jenis.</p>
      ${''}${poem(M.MACHADO, "Antonio Machado, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Bentuknya ialah bentuk balada lama: ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')} dengan ${es("rima asonante")} dalam ${M.ASSONANCE} pada baris genap (veredas, riberas, tristezas, negra…). Rajah mengira baris pertama: “He‿an-da-do-mu-chos-ca-mi-nos”, lapan suku kata apabila “He andado” disambung oleh ${es('sinalefa')}, tekanan terakhir pada suku kata ketujuh.</p>
      <p>Pembukaannya ialah ${es('hipérbole')} (hiperbola): “cien mares”, “cien riberas”. Kemudian dua jenis manusia. Yang buruk sombong dan muram, “borrachos de sombra negra” (${es('metáfora')}: mabuk bukan kerana wain tetapi kerana kegelapan), dan “pedantones al paño”, pemerhati tersembunyi yang “miran, callan y piensan / que saben”. Hukuman mereka ialah rangkap dua baris yang berdiri sendiri pada halaman: “Mala gente que camina / y va apestando la tierra…”</p>
      <p>Yang baik “danzan o juegan”, mengerjakan “sus cuatro palmos de tierra”, minum wain di mana ada wain dan “agua fresca” di mana tiada, dan pada akhirnya “descansan bajo la tierra”. “Tierra” menutup tiga rangkap: petak yang mereka kerjakan, bumi yang dicemari orang buruk, kubur. Orang sederhana hidup selaras dengan masa dan kematian; itulah etika senyap puisi ini, dan ${es('símbolo')} Sepanyol 98 yang diharapkan generasi itu dapat ditemui di kampung-kampungnya.</p>
      <p>Istilah CED: ${es("hipérbole, alusión, imagen, símbolo, metáfora")}. Tema: ${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}.</p>`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "Octosílabo dan jalan",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "Miguel de Unamuno, 1931: paderi yang tidak dapat percaya",
    body: `
      <p class="lede">Unamuno (Bilbao, 1864 – Salamanca, 1936), rektor Universiti Salamanca, menulis novel pendek ini pada 1930 dan menerbitkannya pada ${W.unamuno.y}. Ia ialah buku keraguan yang agung bagi Generación del 98. (Ia masih dilindungi hak cipta di AS, jadi halaman ini menghuraikannya dan tidak memetiknya.)</p>
      <p><b>Bingkai.</b> Pencerita ialah ${es("Ángela Carballino")}, yang bertahun-tahun kemudian menulis memoirnya tentang Don Manuel, paderi paroki kampung Valverde de Lucerna. Dalam epilog pendek, suara kedua, yang menamakan dirinya pengarang, berkata manuskrip itu sampai ke tangannya dan dia menerbitkannya seadanya. Bingkai itu ialah ${es('metaficción')} (metafiksyen): novel itu menunjukkan dirinya sedang ditulis dan diturunkan, dan bertanya kepada pembaca sejauh mana mana-mana kisah seorang wali boleh dipercayai (${es("narrador fidedigno o no fidedigno")}).</p>
      <p><b>Rahsia.</b> Don Manuel dikasihi sebagai wali: dia bekerja, menghibur, mendamaikan pertengkaran. Tetapi apabila seluruh kampung melafazkan Credo, suaranya senyap pada “creo en la resurrección de la carne y la vida perdurable”. Adik Ángela, Lázaro, yang pulang dari Amerika sebagai seorang skeptik, mengetahui sebabnya: Don Manuel tidak percaya akan hidup kekal, namun dia mengekalkan iman rakyat kerana dia fikir ia menjadikan hidup mereka tertanggung. Dia ialah ${es('mártir')} pembohongan itu.</p>
      <p><b>Latar sebagai simbol.</b> Kampung itu terletak di antara sebuah tasik dan sebuah gunung. Gunung melambangkan iman dan ketabahan; tasik yang tenang, yang di bawahnya konon terbaring sebuah kampung yang tenggelam, melambangkan keraguan, dan kehidupan di bawah permukaan yang disembunyikan Don Manuel. Rajah menyusun tiga bingkai penceritaan, dengan memoir Ángela berwarna biru, dan meletakkan tasik, gunung dan rumah-rumah yang tenggelam di atasnya.</p>
      <p>Istilah CED: ${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}. Tema: ${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}. Pada 2025 ia menjadi karya bagi esei teks tunggal peperiksaan (soalan 3), tentang novel sebagai genre dan Sepanyol awal abad ke-20.</p>`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "Tasik, gunung, dan siapa yang bercerita",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "Horacio Quiroga, 1928: seorang bapa, satu das tembakan, dan perjalanan pulang yang gembira",
    body: `
      <p class="lede">Horacio Quiroga (Salto, Uruguay, 1878 – Buenos Aires, 1937) bermula sebagai ${es('modernista')} dan menjadi penulis cerpen agung River Plate, tinggal bertahun-tahun di hutan Misiones. “El hijo” (${W.quiroga.y}) berlaku di sana dalam satu hari musim panas.</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "Horacio Quiroga, “El hijo” (1928), pembukaan")}
      <p>Seorang bapa balu membenarkan anaknya yang berumur ${M.SON_AGE} tahun pergi memburu seorang diri dengan senapang patah, seperti yang telah dilatihnya. Bapa itu berpenglihatan lemah dan pernah mengalami halusinasi: sekali dia “melihat” budak itu terbunuh di bengkel. Dia mendengar satu das tembakan, pada pukul sepuluh. Tengah hari berlalu, kemudian pukul setengah satu; budak itu belum pulang. Bapa itu masuk ke monte, takut menyebut nama budak itu kerana menyebutnya akan menjadi “la confesión de su muerte”. Akhirnya dia melihat anaknya keluar dari lorong tepi, memeluknya, dan mereka berjalan pulang bersama, si bapa tersenyum.</p>
      <p>Kemudian perenggan terakhir membalikkan segalanya: “Sonríe de alucinada felicidad… Pues ese padre va solo.” Si anak terbaring di tiang pagar, tersangkut dalam dawai berduri, “muerto desde las diez de la mañana”. Pengakhiran gembira itu halusinasi. Rajah menyimpan jam: tembakan pada pukul sepuluh, budak berbaju merah di pagar sejak itu, dan si anak biru yang dibayangkan si bapa di sisinya dalam perjalanan pulang.</p>
      <p>Penceritaan menggunakan kala kini, dekat dengan fikiran si bapa (pencerita orang ketiga yang menyelinap ke dalam ${es("fluir de conciencia")}nya, aliran kesedaran), sehingga pembaca berkongsi harapannya dan ${es('desdoblamiento')}nya, jurang antara apa yang dilihatnya dengan apa yang sebenar. Alam diperanakan (${es('prosopopeya')}): ia “se siente satisfecha”, kemudian “se halla detenida… esperándolo”. CED turut menyenaraikan ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")} dan ${es('metaficción')}. Tema: ${es("las relaciones familiares; la construcción de la realidad")}.</p>`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "Satu hari musim panas, ikut jam",
  },
  {
    kicker: "5.B", title: "Dalam peperiksaan: penerangan teks", sub: "pengarang, zaman dan tema dalam satu perenggan",
    body: `
      <p class="lede">Soalan respons bebas 1 ialah jawapan pendek selama kira-kira 15 minit. Anda membaca petikan daripada karya wajib, yang namanya tidak disebut di mana-mana pada halaman. Dalam satu perenggan, dalam bahasa Sepanyol, anda mengenal pasti <b>pengarang</b> dan <b>zaman</b>, kemudian menerangkan bagaimana sesuatu <b>tema</b> berkembang dalam petikan berkaitan dengan keseluruhan karya.</p>
      <p>Ia dinilai ${M.EXAM.q1Pts} mata: kandungan 1–3 dan bahasa 1–3, masing-masing dinilai pada keseluruhan jawapan. Skor 3 dalam kandungan menerangkan perkembangan tema dengan bukti yang berkaitan dan menamakan zaman dengan betul (pengarang dialu-alukan tetapi zamanlah yang diperlukan untuk skor 3). Sekadar mengulang soalan mendapat 0.</p>
      <p>Ambil baris terakhir “El hijo” dengan tema ${es("la construcción de la realidad")}. Kumpulkan frasa yang membinanya (merah dalam rajah): “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”. Namakan pengarang dan zaman (Horacio Quiroga; awal abad kedua puluh, seorang Uruguay yang menulis selepas ${es("Modernismo")}). Kemudian terangkan: petikan itu menunjukkan bahawa seluruh perjalanan pulang si bapa dibina oleh fikirannya, dan ia berkait dengan permulaan cerita, tempat pencerita memberi amaran tentang halusinasinya.</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>Dua tabiat membezakan jawapan. Petik frasa pendek dan nyatakan apa yang dilakukan setiap satu; dan kaitkan petikan dengan keseluruhan karya, seperti yang diminta soalan, dalam satu ayat.</p>`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "Bukti, pengarang dan zaman, tema",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "Sepanyol pada 1898: perang dengan Amerika Syarikat menamatkan sisa empayar yang bermula pada 1492.", facts: () => [['war', `${M.WAR.start}`], ['treaty', `Paris, 10 Disember ${M.WAR.treaty}`]] },
  colonies: { text: "Cuba dan Puerto Rico, tanah jajahan Caribbean yang hilang daripada Sepanyol pada 1898; Filipina dan Guam turut diserahkan.", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "Tempat penulis unit ini tinggal dan menulis.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `Tahun ${M.TL.from}–${M.TL.to}, ditanda setiap lima tahun.`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "Modernismo: lahir di Amerika Sepanyol; muzik, warna dan budaya kosmopolitan, kemudian identiti Hispanik.", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "Rubén Darío"]] },
  noventa: { text: "Generación del 98: orang Sepanyol yang menulis selepas “Malapetaka”, tentang Castile, sejarah, iman dan keraguan.", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "Lima karya wajib, masing-masing berdiri pada tahun penerbitannya.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "Amerika dalam esei itu: republik dari Río Bravo hingga Patagonia.", facts: () => [["ditulis oleh", "José Martí"], ['published', `Januari ${W.marti.y}`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” Perpaduan sebagai pertahanan.", facts: s => [["sebaris", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "Raksasa berkasut tujuh league: Amerika Syarikat, jiran yang tidak mengenali Amerika Sepanyol.", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”: tabiat penjajah yang terus hidup di dalam republik.", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "Potret Amerika Syarikat dalam puisi: kuat, berbudaya, kaya, menyembah Hercules dan Mammon.", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”: puisi lama, empayar purba, beragama Katolik dan berbahasa Sepanyol, hidup “de Amor”.", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "Baris terakhir: “Y, pues contáis con todo, falta una cosa: Dios!” Segalanya kecuali Tuhan.", facts: () => [['device', "antitesis terakhir puisi"]] },
  poet: { text: "Suara puitis menyapa Roosevelt sebagai “tú”, dan kemudian AS sebagai “vosotros”: sebuah apostrof.", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "Puisi Machado, baris demi baris; biru ialah baris genap, yang berkongsi asonans é-a.", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `Baris pertama dikira: ${M.SYL} suku kata, tekanan terakhir pada ke-${M.STRESS} (merah).`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”: penutur sebagai pengembara dan saksi.", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "Yang sombong, yang muram dan yang berlagak tahu segala: “Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "Orang sederhana yang menari, mengerjakan sekeping tanah mereka, dan akhirnya berehat “bajo la tierra”.", facts: () => [["mereka bekerja", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "Tiga bingkai: epilog pengarang di sekeliling memoir Ángela di sekeliling kehidupan Don Manuel.", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "Tasik: air tenang di atas sebuah kampung lagenda yang tenggelam; keraguan, dan apa yang tersembunyi.", facts: () => [["simbol bagi", "keraguan, kedalaman tersembunyi"]] },
  village: { text: "Kampung yang konon terletak di bawah tasik: kehidupan yang tertanam, seperti rahsia Don Manuel.", facts: () => [['', "lagenda yang diceritakan penduduk kampung"]] },
  mountain: { text: "Gunung di atas tasik: iman dan ketabahan, berdiri di atas keraguan.", facts: () => [["simbol bagi", 'faith']] },
  manuel: { text: "Don Manuel: dikasihi sebagai wali, senyap pada “la resurrección de la carne y la vida perdurable”.", facts: () => [['secret', "dia tidak dapat percaya akan hidup kekal"]] },
  angela: { text: "Ángela Carballino, pencerita: dia menulis kehidupan Don Manuel daripada ingatan, bertahun-tahun selepas kematiannya.", facts: () => [["sudut pandangan", "orang pertama, seorang saksi"]] },
  monte: { text: "Misiones: “un poderoso día de verano”, dengan monte, bañado dan picada merah.", facts: () => [['time', "satu hari, pukul tiga kurang sepuluh minit"]] },
  workshop: { text: "Bengkel, tempat si bapa pernah “melihat” anaknya mati ditembak peluru: halusinasi pertama.", facts: () => [["dia sedang", "menggilap kepala tali pinggangnya"]] },
  fence: { text: "Pagar dawai berduri. Ketika melintasinya dengan senapang di tangan, budak itu jatuh.", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "Si bapa: seorang duda “sin otra fe ni esperanza que la vida de su hijo”.", facts: s => [['now', tNow(s)]] },
  son: { text: `Si anak, berumur ${M.SON_AGE} tahun, keluar dengan Saint-Étienne: berwarna merah, di tempat dia sebenarnya berada.`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "di pagar" : 'hunting']] },
  ghost: { text: "Si anak yang dilihat si bapa pulang dan berjalan pulang bersamanya: sebuah halusinasi. “Pues ese padre va solo.”", facts: () => [["katanya", '“Piapiá…”']] },
  clock: { text: "Jam cerita ini: tembakan pada pukul sepuluh, tengah hari, setengah satu, pukul tiga.", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "Baris terakhir “El hijo”, seperti yang dicetak; merah ialah tiga frasa yang digunakan sebagai bukti.", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "Langkah 1: bukti, dipetik dengan tepat.", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "Langkah 2: pengarang dan zaman. Zamanlah yang diperlukan untuk skor kandungan tertinggi.", facts: () => [['author', "Horacio Quiroga"], ['period', "awal abad ke-20"]] },
  claim: { text: "Langkah 3: bagaimana tema berkembang, dikaitkan dengan keseluruhan cerita.", facts: () => [['scored', `kandungan 1–3 + bahasa 1–3 = ${M.EXAM.q1Pts}`]] },
};
