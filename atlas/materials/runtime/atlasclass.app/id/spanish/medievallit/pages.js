// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;

// https://es.wikisource.org/wiki/Romance_de_la_p%C3%A9rdida_de_Alhama (the version with the Abencerrajes)
export const ALHAMA = [
  "Paseábase el rey moro", "por la ciudad de Granada,", "desde la puerta de Elvira", "hasta la de Vivarambla", "—¡Ay de mi Alhama!", '',
  "Cartas le fueron venidas", "que Alhama era ganada.", "Las cartas echó en el fuego,", "y al mensajero matara.", "—¡Ay de mi Alhama!", '',
  "Descabalga de una mula", "y en un caballo cabalga,", "por el Zacatín arriba", "subido se había al Alhambra.", "—¡Ay de mi Alhama!", '',
  "Como en el Alhambra estuvo,", "al mismo punto mandaba", "que se toquen sus trompetas,", "sus añafiles de plata.", "—¡Ay de mi Alhama!", '',
  "Y que las cajas de guerra", "apriesa toquen el arma,", "porque lo oigan sus moros,", "los de la Vega y Granada.", "—¡Ay de mi Alhama!", '',
  "Los moros, que el son oyeron,", "que al sangriento Marte llama,", "uno a uno y dos a dos", "juntado se ha gran batalla.", "—¡Ay de mi Alhama!", '',
  "Allí habló un moro viejo,", "de esta manera hablara:", "—¿Para qué nos llamas, rey?", "¿Para qué es esta llamada?", "—¡Ay de mi Alhama!", '',
  "—Habéis de saber, amigos,", "una nueva desdichada:", "que cristianos de braveza", "ya nos han ganado Alhama.", "—¡Ay de mi Alhama!", '',
  "Allí habló un alfaquí,", "de barba crecida y cana:", "—Bien se te emplea, buen rey,", "buen rey, bien se te empleara.", "—¡Ay de mi Alhama!", '',
  "—Mataste los Bencerrajes,", "que eran la flor de Granada;", "cogiste los tornadizos", "de Córdoba la nombrada.", "—¡Ay de mi Alhama!", '',
  "Por eso mereces, rey,", "una pena muy doblada:", "que te pierdas tú y el reino,", "y aquí se pierda Granada.", "—¡Ay de mi Alhama!",
];
const SRC_ALHAMA = "Anónimo, “Romance de la pérdida de Alhama” (romance fronterizo, siglo XV)";
const SRC_LUCANOR = `Don Juan Manuel, <i>El conde Lucanor</i> (${M.LUCANOR.done}), Exemplo XXXV`;
const W = M.EXAM;

export const PAGES = [
  {
    kicker: "Bab 1", title: "La época medieval", sub: "bingkai, fabel, dan balada perbatasan",
    body: `
      <p class="lede">Selama hampir delapan abad, dari ${M.YEARS.from} hingga ${M.YEARS.to}, Semenanjung Iberia dibagi, dan diperebutkan, oleh orang Kristen, Muslim, dan Yahudi. Sastra pertamanya dalam bahasa Spanyol tumbuh di perbatasan itu.</p>
      <p>Gambar menjalankan jam dari ${M.YEARS.from}, ketika pasukan Muslim menyeberang dari Afrika Utara, hingga ${M.YEARS.to}. Daratan biru adalah <i>al-Ándalus</i>, Iberia Muslim; yang merah adalah kerajaan-kerajaan Kristen di utara (Asturias, lalu León, Castilla, Navarra, Aragón, dan Portugal) saat mereka mendesak ke selatan. Toledo jatuh ke tangan Castilla pada 1085, Córdoba pada 1236, Sevilla pada 1248. Setelah itu hanya kerajaan Nasrid Granada yang tersisa, sampai menyerah pada 2 Januari ${M.YEARS.to}. (Perbatasan digambar sebagai pita garis lintang: gambaran pergerakan, bukan batas.)</p>
      <p>Kedua karya unit ini berasal dari perbatasan itu. Don Juan Manuel, keponakan Raja Alfonso X, menyelesaikan <i>El conde Lucanor</i> pada ${M.LUCANOR.done}; Exemplo XXXV-nya berlatar di antara <i>moros</i>. “Romance de la pérdida de Alhama” yang anonim meratapi sebuah kota Muslim yang hilang ke tangan Castilla pada ${M.ALHAMA.taken}, sepuluh tahun sebelum Granada sendiri.</p>
      <p>Sedikit orang dapat membaca. Cerita menyebar lewat suara: <i>juglares</i> (penyanyi pengembara) menyanyikan dan membacakan kabar, epos, dan balada dari kota ke kota, dan bahkan buku tertulis dibuat untuk dibacakan keras-keras. Itulah sebabnya pengulangan, refrein, dan irama sederhana yang kuat begitu penting dalam unit ini: semuanya alat bantu ingatan bagi para pendengar.</p>
      <p>CED memberi unit ini sekitar ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} jam pelajaran. Untuk setiap karya wajib kamu harus mampu melakukan lima hal: menjelaskan temanya, mengidentifikasi istilah sastranya dan efeknya, mendefinisikan genrenya, mengatakan bagaimana karya itu mencerminkan zamannya, dan membahas konteks yang membentuknya. Pada ujian, ${W.mcq} soal pilihan ganda (${W.listen} mendengarkan, ${W.read} membaca) dan ${W.frq} soal esai semuanya menuntut campuran dari kelima hal itu.</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "Iberia, 711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor dan bingkainya", sub: "seorang pangeran, penasihatnya, dan lima puluh satu cerita",
    body: `
      <p class="lede">Setiap cerita dalam <i>El conde Lucanor</i> berada di dalam bingkai yang sama: pangeran muda Lucanor membawa masalah kepada penasihatnya Patronio, dan Patronio menjawab dengan sebuah cerita.</p>
      <p>Genrenya adalah <i>exemplo</i> (dalam bahasa Spanyol modern <i>ejemplo</i>, dari bahasa Latin <i>exemplum</i>): cerita pendek yang dituturkan untuk mengajarkan pelajaran. Bagian pertama buku ini memuat ${M.LUCANOR.exemplos} di antaranya. Masing-masing mengikuti lima langkah yang sama, yang dijalankan gambar secara berurutan: sang pangeran bertanya; Patronio menceritakan sebuah kisah; ia menerapkannya pada kasus sang pangeran; Don Juan, “porque lo tovo por buen enxiemplo”, menuliskannya dalam buku; dan ia menambahkan dua baris puisi yang meringkas pesan moral (<i>la moraleja</i>).</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>Cerita di dalam cerita adalah <i>metacuento</i> (cerita berbingkai, atau cerita dalam cerita). Bingkai mengubah cara kita membaca cerita di dalamnya. Exemplo XXXV tidak dituturkan demi dirinya sendiri: ini nasihat dari seorang yang berkuasa kepada yang lain tentang pernikahan seorang pelayan, dan berakhir dengan memperluas pelajaran itu kepada “todos los omnes que ovierdes a fazer” (semua orang yang berurusan denganmu).</p>
      <p>Perhatikan ejaan abad pertengahan: <i>fablava</i> untuk <i>hablaba</i>, <i>et</i> untuk <i>y</i>, <i>muger</i> untuk <i>mujer</i>, <i>dixo</i> untuk <i>dijo</i>. Kebanyakan edisi sekolah memodernkannya, jadi ujian mungkin mencetak “un mozo que casó con una mujer muy fuerte y muy brava”. Bagaimanapun, bingkai, dialog, dan bait penutup mengenali karya itu.</p>
      ${essay("Don Juan Manuel membingkai setiap exemplo sebagai nasihat kepada seorang bangsawan, sehingga cerita itu selalu menjadi alat untuk memerintah: cara membaca orang dan bertindak terhadap mereka.")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "Bingkai dan cerita di dalamnya",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV: malam pernikahan", sub: "seekor anjing, seekor kucing, seekor kuda, dan seorang istri yang patuh",
    body: `
      <p class="lede">A good but poor young man asks to marry the richest girl in town, whom no one will marry because she is “the strongest and fiercest thing in the world”. Her own father warns that the marriage will kill him.</p>
      <p>The families leave the couple alone for the wedding supper, as the <i>moros</i> do. Before she can say a word, he orders the dog to bring water for his hands. When it does not, he kills it. He does the same to the cat, “et fizo dél más de çient pedaços”. Then he orders his horse, his only horse, and kills it too. Only then does he turn to his wife:</p>
      ${prose([
        "Et assentósse et cató a cada parte, teniendo la espada sangrienta en el regaço; et desque cató a una parte et a otra et non vio cosa viva, bolvió los ojos contra su muger muy bravamente et díxol’ con grand saña, teniendo la espada en la mano:",
        "—Levantadvos et datme agua a las manos.",
        "La muger, que non esperava otra cosa sinon que la despedaçaría toda, levantóse muy apriessa et diol’ agua a las manos."],
        SRC_LUCANOR)}
      <p>The structure is a <i>gradación</i> (climax): three orders, three refusals, three killings, each worse than the last. The horse matters most, because it is the one thing he cannot afford to lose; killing it proves that he means it. The violence is told with <i>hipérbole</i> (hyperbole): a hundred pieces of cat, blood over the table and the cloth and the fire. The figure stacks the orders as steps. The fourth, the wife’s, is a different colour: it is the one the first three were staged for.</p>
      <p>At dawn the relatives creep to the door expecting to find him dead, and the bride hushes them in terror: “¡Callad, sinon todos, también vós como yo, todos somos muertos!” From then on, the narrator says, she was “muy bien mandada” and they lived very well.</p>
      <p>Multiple-choice questions on comprehension check that you can follow a medieval plot: who gives which order, why the horse matters, what the relatives expect at dawn.</p>`,
    cam: { target: [ST.table + 1.4, 1.2, 0], az: -12, el: 30, dist: 42 }, lit: 'animales', look: {}, scene: 'table',
    fig: "Tiga perintah sebelum yang keempat",
  },
  {
    kicker: "1.B", title: "Kekuasaan, pernikahan, dan latar moro", sub: "apa yang diajarkan exemplo ini, dan cara membacanya sekarang",
    body: `
      <p class="lede">Pesan moralnya bukan “para lelaki harus menguasai istri mereka” melainkan “tunjukkan siapa dirimu sejak awal”. Cerita membuktikannya dengan suami kedua yang mencoba trik yang sama, terlambat.</p>
      <p>Beberapa hari kemudian sang mertua meniru menantunya dan membunuh seekor ayam jantan. Istrinya tidak terkesan:</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Gambar meletakkan kedua pernikahan itu pada dua timbangan. Timbangan pemuda itu condong ke arahnya pada malam pertama. Timbangan sang mertua tidak bergerak, karena saatnya telah lewat. Bait-bait Don Juan menyatakan pelajarannya:</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CED mencantumkan karya ini di bawah <b>las relaciones de poder</b> (relasi kekuasaan), <b>el machismo</b>, dan <b>las sociedades en contacto</b>. Kekuasaan: pelajarannya tentang otoritas, dan Patronio memperluasnya pada cara sang pangeran memperlakukan semua orang yang berurusan dengannya. <i>Machismo</i>: “masalahnya” adalah seorang perempuan yang kuat dan galak, dan akhir bahagianya adalah ketakutan dan kepatuhannya. Pembaca modern dapat menyebutnya secara langsung dan tetap menjelaskan apa yang dihargai teks itu. Masyarakat yang bersentuhan: seorang bangsawan Kristen menempatkan kisah tentang perilaku baik di antara kaum Muslim, “un omne bueno que era moro”, dan memperlakukan adat mereka (santap pernikahan) dengan hormat. Buku ini bersumber dari kumpulan cerita Arab dan Timur maupun Latin.</p>
      <p>Kerabat genrenya adalah <i>fábula</i> (fabel) dan exemplum. Pembandingan CED adalah “Kura-kura dan Kelinci” karya Aesop (“La tortuga y la liebre”): keduanya narasi pendek dengan pesan moral yang dinyatakan, tetapi aktor Aesop adalah hewan, sedangkan di sini hewan hanyalah korban dan aktornya manusia. <i>The Taming of the Shrew</i> karya Shakespeare menceritakan kisah serupa berabad-abad kemudian.</p>
      ${essay("Ayam jantan itu, dibunuh “tarde”, mengubah cerita tentang kekerasan menjadi pelajaran tentang waktu: otoritas, bagi Don Juan Manuel, ditetapkan pada perjumpaan pertama.")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "Terlambat: timbangan kedua",
  },
  {
    kicker: "2.C", title: "Romancero", sub: "delapan suku kata, satu asonansi, satu refrein",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "Delapan suku kata, á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "kehilangan yang dituturkan dari pihak yang kalah",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("Refrein semakin berat seiring puisi berjalan: mula-mula jeritan sang raja mendengar kabar itu, di akhir gema vonis sang alfaquí bahwa seluruh kerajaan akan mengikuti Alhama.")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "Perjalanan sang raja, dan vonisnya",
  },
  {
    kicker: "4.B", title: "Kehilangan yang sama dalam cat, dan bentuknya lima abad kemudian", sub: "Pradilla, 1882; Lorca, 1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i> (${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "Teks, seni, dan bentuk yang diperbarui",
  },
  {
    kicker: "5.B", title: "Jawaban singkat: penjelasan teks", sub: "pengarang dan periode, tema, seluruh karya",
    body: `
      <p class="lede">Soal esai 1 mencetak kutipan dari karya wajib tanpa judul atau pengarang, menyebut sebuah tema kursus, dan memberimu sekitar ${W.q1Min} menit untuk satu paragraf dalam bahasa Spanyol. Nilainya ${W.q1Pts} poin: isi 1–3 dan bahasa 1–3.</p>
      <p>Soal ini punya bentuk tetap: <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Katakanlah temanya adalah <b>las relaciones de poder</b>. Gambar mengambil tiga bukti dari kutipan, satu untuk setiap langkah:</p>
      <p><b>1. Pengarang dan periode.</b> Ejaan (<i>muger</i>, <i>fazer</i>, <i>et</i>), sang suami yang membunuh hewan agar dipatuhi, dan frasa “dende a pocos días” menandai exemplo tentang pemuda dan istri yang garang: Don Juan Manuel, <i>El conde Lucanor</i>, la Edad Media (siglo XIV). Nilai 3 untuk isi membutuhkan periode yang benar; pengarang boleh tidak disebut.</p>
      <p><b>2. Tema dalam kutipan.</b> Kekuasaan dalam rumah tangga dimenangkan sekali untuk selamanya: sang istri “muy bien mandada” sejak hari itu; ayam jantan sang mertua gagal karena “ya bien nos conosçemos”.</p>
      <p><b>3. Seluruh karya.</b> Hubungkan ke luar: bingkai mengubah cerita menjadi nasihat bagi sang pangeran tentang cara menghadapi semua orang, dan bait penutup menyatakannya.</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>Bahasa sama pentingnya dengan isi: kosakata yang beragam untuk analisis sastra (<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), kala kata kerja dan aksen yang tepat.</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "Bukti menjadi paragraf",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "Semenanjung Iberia sebagai relief kertas: Spanyol dan Portugal.", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "Kerajaan-kerajaan Kristen di utara, tumbuh ke selatan selama delapan abad (Reconquista).", facts: () => [["Toledo", '1085'], ["Sevilla", '1248'], ["Granada", '1492']] },
  andalus: { text: "Al-Andalus, Iberia Muslim: hampir seluruh semenanjung pada abad kedelapan; setelah 1248 hanya kerajaan Granada. Perbatasan digambar sebagai pita garis lintang: sebuah gambaran, bukan batas.", facts: s => [['year', `${yearNow(s)}`], ['ends', `2 Januari ${M.YEARS.to}`]] },
  cities: { text: "Kota-kota tempat orang Kristen, Muslim, dan Yahudi hidup berdampingan, dan berpindah tangan.", facts: () => [["Córdoba", "ibu kota kekhalifahan"], ["Granada", "kerajaan Muslim terakhir"]] },
  time: { text: `Garis waktu, ${M.YEARS.from}–${M.YEARS.to}; tanda merah: El conde Lucanor (${M.LUCANOR.done}) dan jatuhnya Alhama (${M.ALHAMA.taken}).`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor, diselesaikan oleh Don Juan Manuel (${M.LUCANOR.born}–${M.LUCANOR.died}) pada ${M.LUCANOR.done}.`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "Bingkai: pangeran Lucanor meminta nasihat; penasihatnya Patronio menjawab dengan sebuah cerita.", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "Exemplo: cerita di dalam bingkai (sebuah metacuento).", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "Bait penutup Don Juan, pesan moral cerita.", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "Rumah sang pemuda pada malam pernikahan. Menurut adat moros, para keluarga meninggalkan pasangan itu sendirian sampai pagi.", facts: () => [["mereka mengira", "akan menemukannya mati"]] },
  mozo: { text: "Sang pemuda: baik dan cakap, tetapi miskin. Ia memilih pernikahan itu dan merencanakan malamnya.", facts: () => [["ia membunuh", "anjing, kucing, satu-satunya kudanya"]] },
  mujer: { text: "Sang istri: “makhluk terkuat dan paling garang di dunia”, diam sepanjang malam, patuh sesudahnya.", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "memberinya air" : "menonton, tak berkata apa-apa"]] },
  animales: { text: "Ketiga hewan itu, masing-masing diperintahkan membawa air untuk tangannya, masing-masing dibunuh karena tak menurut.", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "Eskalasi (gradación): setiap perintah dan pembunuhan lebih buruk daripada yang sebelumnya; perintah keempat, kepada sang istri, adalah yang untuknya yang lain dipentaskan.", facts: s => [["perintah yang diberikan", `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} dari 4`]] },
  sala: { text: "Dua pernikahan berdampingan: milik sang menantu, dan milik sang mertua.", facts: () => [['moral', "tunjukkan siapa dirimu sejak awal"]] },
  yerno: { text: "Sang pemuda menunjukkan otoritasnya pada malam pertama, dan timbangan rumah itu condong ke arahnya.", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "Sang mertua meniru dia dan membunuh seekor ayam jantan. Tak ada yang berubah: “ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "Seekor ayam jantan: tiruan kecil dan terlambat dari sang kuda.", facts: () => [["istrinya", "“tarde vos acordastes”"]] },
  versos: { text: "Baris-baris pembuka romance, satu blok per suku kata (sinalefa digabung), suku kata bertekanan diangkat.", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares: á-a, dari tekanan terakhir ke belakang. Refrein juga mempertahankannya.", facts: () => [["baris genap", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "Granada sebagai denah (tidak sesuai skala): gerbang Elvira dan Vivarambla, Zacatín, bukit Alhambra.", facts: () => [["perjalanan berkuda", M.RIDE.join(' → ')]] },
  alhambra: { text: "Alhambra, istana-benteng Nasrid, tempat sang raja membunyikan terompet dan genderang perang.", facts: () => [["ia memerintahkan", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "Raja Moor Granada (secara historis Muley Hacén). Ia membakar surat-surat dan membunuh pembawa pesan.", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `Surat-surat berisi kabar: Alhama, sekitar ${M.ALHAMA.km} km di barat daya, direbut (${M.ALHAMA.taken}).`, facts: () => [['he', "membakarnya"]] },
  moros: { text: "Orang-orang Moor dari Vega dan Granada berkumpul atas seruan itu, dan seorang Moor tua bertanya mengapa.", facts: () => [["ia bertanya", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "Sang alfaquí, ahli hukum Islam: ia menyalahkan pembunuhan para Abencerraje oleh sang raja dan meramalkan hilangnya Granada.", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "Romance di halaman; merah: refrein.", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title} (${M.PRADILLA.year}): Boabdil (biru) berkuda keluar untuk menyerahkan Granada kepada Isabel dan Fernando serta istana mereka (merah).`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `“Prendimiento de Antoñito el Camborio” karya Lorca (${M.LORCA.book}, ${M.LORCA.year}): octosílabo, asonansi baris genap ó-o.`, facts: () => [['form', 'romance']] },
  fragmento: { text: "Akhir Exemplo XXXV, seperti yang mungkin dicetak ujian, tanpa judul atau pengarang.", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "Tiga langkah paragraf: mengidentifikasi pengarang dan periode; menjelaskan tema dalam kutipan; menghubungkannya dengan seluruh karya.", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `Satu paragraf dalam bahasa Spanyol: ${W.q1Pts} poin (isi 3, bahasa 3).`, facts: () => [['time', `sekitar ${W.q1Min} menit`]] },
};
