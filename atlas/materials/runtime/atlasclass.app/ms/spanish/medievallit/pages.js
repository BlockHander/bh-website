// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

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
    kicker: "Bab 1", title: "La época medieval", sub: "bingkai, fabel dan balada sempadan",
    body: `
      <p class="lede">Selama hampir lapan abad, dari ${M.YEARS.from} hingga ${M.YEARS.to}, Semenanjung Iberia dikongsi, dan diperebutkan, oleh orang Kristian, Islam dan Yahudi. Sastera pertamanya dalam bahasa Sepanyol tumbuh di sempadan itu.</p>
      <p>Rajah menjalankan jam dari ${M.YEARS.from}, ketika tentera Islam menyeberang dari Afrika Utara, hingga ${M.YEARS.to}. Tanah biru ialah <i>al-Ándalus</i>, Iberia Islam; yang merah ialah kerajaan Kristian di utara (Asturias, kemudian León, Castile, Navarre, Aragon dan Portugal) semasa mereka menolak ke selatan. Toledo jatuh kepada Castile pada 1085, Córdoba pada 1236, Seville pada 1248. Selepas itu hanya kerajaan Nasrid Granada yang tinggal, sehingga ia menyerah pada 2 Januari ${M.YEARS.to}. (Sempadan dilukis sebagai jalur latitud: gambaran pergerakan, bukan sempadan.)</p>
      <p>Kedua-dua karya unit ini datang dari sempadan itu. Don Juan Manuel, anak saudara Raja Alfonso X, menyiapkan <i>El conde Lucanor</i> pada ${M.LUCANOR.done}; Exemplo XXXV-nya berlatarkan <i>moros</i>. “Romance de la pérdida de Alhama” yang tidak diketahui pengarangnya meratapi sebuah pekan Islam yang hilang kepada Castile pada ${M.ALHAMA.taken}, sepuluh tahun sebelum Granada sendiri.</p>
      <p>Hanya sedikit orang boleh membaca. Cerita berpindah melalui suara: <i>juglares</i> (penyanyi pengembara) menyanyi dan membacakan berita, epik dan balada dari pekan ke pekan, dan buku bertulis pun dibuat untuk dibaca dengan kuat. Itulah sebabnya ulangan, ulang suara dan irama yang mudah dan kuat sangat penting dalam unit ini: ia alat bantu ingatan untuk pendengar.</p>
      <p>CED memperuntukkan unit ini kira-kira ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} waktu kelas. Bagi setiap karya wajib anda harus dapat melakukan lima perkara: menerangkan temanya, mengenal pasti istilah sasteranya dan kesannya, mentakrifkan genrenya, menyatakan bagaimana ia mencerminkan zamannya, dan membincangkan konteks yang membentuknya. Dalam peperiksaan, ${W.mcq} soalan aneka pilihan (${W.listen} mendengar, ${W.read} membaca) dan ${W.frq} soalan respons bebas semuanya meminta gabungan lima perkara itu.</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "Iberia, 711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor dan bingkainya", sub: "seorang count, penasihatnya dan lima puluh satu cerita",
    body: `
      <p class="lede">Setiap cerita dalam <i>El conde Lucanor</i> berada dalam bingkai yang sama: count muda Lucanor membawa masalah kepada penasihatnya Patronio, dan Patronio menjawab dengan sebuah cerita.</p>
      <p>Genrenya ialah <i>exemplo</i> (dalam bahasa Sepanyol moden <i>ejemplo</i>, daripada bahasa Latin <i>exemplum</i>): cerita pendek yang diceritakan untuk mengajar pengajaran. Bahagian pertama buku itu mengandungi ${M.LUCANOR.exemplos} daripadanya. Setiap satu mengikut lima langkah yang sama, yang dijalankan rajah mengikut urutan: count bertanya; Patronio menceritakan sebuah cerita; dia mengaplikasikannya kepada kes count; Don Juan, “porque lo tovo por buen enxiemplo”, menyuruh menulisnya dalam buku; dan dia menambah dua baris puisi yang meringkaskan moral (<i>la moraleja</i>).</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>Cerita dalam cerita ialah <i>metacuento</i> (cerita bingkai, atau cerita dalam cerita). Bingkai mengubah cara kita membaca cerita dalaman. Exemplo XXXV tidak diceritakan demi dirinya sendiri: ia nasihat daripada seorang lelaki berkuasa kepada yang lain tentang perkahwinan seorang pelayan, dan ia berakhir dengan meluaskan pengajaran kepada “todos los omnes que ovierdes a fazer” (semua orang yang anda berurusan dengan mereka).</p>
      <p>Perhatikan ejaan zaman pertengahan: <i>fablava</i> bagi <i>hablaba</i>, <i>et</i> bagi <i>y</i>, <i>muger</i> bagi <i>mujer</i>, <i>dixo</i> bagi <i>dijo</i>. Kebanyakan edisi kelas memodenkannya, jadi peperiksaan mungkin mencetak “un mozo que casó con una mujer muy fuerte y muy brava”. Dalam kedua-dua keadaan, bingkai, dialog dan bait penutup mengenal pasti karya itu.</p>
      ${essay("Don Juan Manuel membingkaikan setiap exemplo sebagai nasihat kepada seorang bangsawan, jadi cerita itu sentiasa alat untuk memerintah: bagaimana membaca orang dan bagaimana bertindak ke atas mereka.")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "Bingkai dan cerita di dalamnya",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV: malam perkahwinan", sub: "seekor anjing, seekor kucing, seekor kuda, dan seorang isteri yang patuh",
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
    kicker: "1.B", title: "Kuasa, perkahwinan dan latar moro", sub: "apa yang diajar oleh exemplo, dan bagaimana membacanya sekarang",
    body: `
      <p class="lede">Moralnya bukan “lelaki harus memerintah isteri mereka” sebanyak “tunjukkan siapa anda pada permulaan”. Cerita itu membuktikannya dengan suami kedua yang mencuba helah yang sama terlalu lewat.</p>
      <p>Beberapa hari kemudian bapa mertua meniru menantunya dan membunuh seekor ayam jantan. Isterinya tidak terkesan:</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Rajah meletakkan dua perkahwinan itu pada dua neraca. Neraca pemuda itu condong kepadanya pada malam pertama. Neraca bapa mertua tidak bergerak, kerana detik itu sudah berlalu. Bait Don Juan menyatakan pengajaran itu:</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CED menyenaraikan karya ini di bawah <b>las relaciones de poder</b> (hubungan kuasa), <b>el machismo</b> dan <b>las sociedades en contacto</b>. Kuasa: pengajaran itu tentang kewibawaan, dan Patronio memanjangkannya kepada cara count harus melayan semua orang yang diurusinya. <i>Machismo</i>: “masalah” itu ialah seorang wanita yang kuat dan garang, dan pengakhiran bahagia ialah ketakutan dan kepatuhannya. Pembaca moden boleh menamakannya secara langsung dan tetap menerangkan apa yang dihargai oleh teks. Masyarakat yang bersentuhan: seorang bangsawan Kristian meletakkan cerita kelakuan baik di kalangan orang Islam, “un omne bueno que era moro”, dan melayan adat mereka (jamuan perkahwinan) dengan hormat. Buku itu mengambil daripada koleksi cerita Arab dan Timur serta Latin.</p>
      <p>Saudara genrenya ialah <i>fábula</i> (fabel) dan exemplum. Perbandingan CED ialah “The Tortoise and the Hare” (“La tortuga y la liebre”) oleh Aesop: kedua-duanya naratif pendek dengan moral yang dinyatakan, tetapi pelaku Aesop ialah haiwan, sedangkan di sini haiwan hanyalah mangsa dan pelakunya manusia. <i>The Taming of the Shrew</i> oleh Shakespeare menceritakan kisah serupa berabad-abad kemudian.</p>
      ${essay("Ayam jantan, dibunuh “tarde”, menukar cerita tentang keganasan kepada pengajaran tentang masa: kewibawaan, bagi Don Juan Manuel, ditetapkan pada pertemuan pertama.")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "Terlalu lewat: neraca kedua",
  },
  {
    kicker: "2.C", title: "Romancero", sub: "lapan suku kata, satu asonans, satu ulang suara",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "Lapan suku kata, á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "kehilangan diceritakan dari pihak yang kalah",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("Ulang suara menjadi lebih berat semakin puisi berjalan: mula-mula jeritan raja mendengar berita, pada akhirnya gema keputusan alfaquí bahawa seluruh kerajaan akan menyusuli Alhama.")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "Tunggangan raja, dan keputusan",
  },
  {
    kicker: "4.B", title: "Kehilangan yang sama dalam cat, dan bentuk lima abad kemudian", sub: "Pradilla, 1882; Lorca, 1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i> (${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "Teks, seni, dan bentuk yang diperbaharui",
  },
  {
    kicker: "5.B", title: "Jawapan pendek: penjelasan teks", sub: "pengarang dan zaman, tema, keseluruhan karya",
    body: `
      <p class="lede">Soalan respons bebas 1 mencetak petikan daripada karya wajib tanpa tajuk atau pengarang, menamakan tema kursus, dan memberi anda kira-kira ${W.q1Min} minit untuk satu perenggan dalam bahasa Sepanyol. Ia dimarkahkan ${W.q1Pts} markah: kandungan 1–3 dan bahasa 1–3.</p>
      <p>Soalan itu mempunyai bentuk tetap: <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Katakan temanya ialah <b>las relaciones de poder</b>. Rajah mengambil tiga bukti daripada petikan, satu untuk setiap langkah:</p>
      <p><b>1. Pengarang dan zaman.</b> Ejaan (<i>muger</i>, <i>fazer</i>, <i>et</i>), suami yang membunuh haiwan supaya dipatuhi dan frasa “dende a pocos días” menandakan exemplo pemuda dan isteri yang garang: Don Juan Manuel, <i>El conde Lucanor</i>, la Edad Media (siglo XIV). Skor 3 dalam kandungan memerlukan zaman yang betul; pengarang boleh tidak disebut.</p>
      <p><b>2. Tema dalam petikan.</b> Kuasa dalam rumah tangga dimenangi sekali dan untuk selama-lamanya: isteri “muy bien mandada” sejak hari itu; ayam jantan bapa mertua gagal kerana “ya bien nos conosçemos”.</p>
      <p><b>3. Keseluruhan karya.</b> Kaitkan ke luar: bingkai menjadikan cerita nasihat kepada count tentang cara berurusan dengan semua orang, dan bait penutup menyatakannya.</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>Bahasa dikira sama banyak dengan kandungan: kosa kata pelbagai untuk analisis sastera (<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), kala kata kerja dan tanda aksen yang tepat.</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "Bukti menjadi perenggan",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "Semenanjung Iberia sebagai relief kertas: Sepanyol dan Portugal.", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "Kerajaan Kristian di utara, berkembang ke selatan selama lapan abad (Reconquista).", facts: () => [["Toledo", '1085'], ["Seville", '1248'], ["Granada", '1492']] },
  andalus: { text: "Al-Andalus, Iberia Islam: hampir seluruh semenanjung pada abad kelapan; selepas 1248 hanya kerajaan Granada. Sempadan dilukis sebagai jalur latitud: gambaran, bukan sempadan.", facts: s => [['year', `${yearNow(s)}`], ['ends', `2 Januari ${M.YEARS.to}`]] },
  cities: { text: "Bandar tempat orang Kristian, Islam dan Yahudi hidup bersebelahan, dan bertukar tangan.", facts: () => [["Córdoba", "ibu negara khalifah"], ["Granada", "kerajaan Islam terakhir"]] },
  time: { text: `Garis masa, ${M.YEARS.from}–${M.YEARS.to}; tanda merah: El conde Lucanor (${M.LUCANOR.done}) dan kejatuhan Alhama (${M.ALHAMA.taken}).`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor, disiapkan oleh Don Juan Manuel (${M.LUCANOR.born}–${M.LUCANOR.died}) pada ${M.LUCANOR.done}.`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "Bingkai: count Lucanor meminta nasihat; penasihatnya Patronio menjawab dengan sebuah cerita.", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "Exemplo: cerita di dalam bingkai (metacuento).", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "Bait penutup Don Juan, moral cerita itu.", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "Rumah pemuda itu pada malam perkahwinan. Menurut adat moros, keluarga meninggalkan pasangan itu bersendirian hingga pagi.", facts: () => [["mereka menjangka", "mendapatinya sudah mati"]] },
  mozo: { text: "Pemuda itu: baik dan cekap, tetapi miskin. Dia memilih perkahwinan itu dan merancang malam itu.", facts: () => [["dia membunuh", "anjing, kucing, satu-satunya kudanya"]] },
  mujer: { text: "Isteri: “yang paling kuat dan paling garang di dunia”, diam sepanjang malam, patuh selepas itu.", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "memberinya air" : "memerhati, tidak berkata apa-apa"]] },
  animales: { text: "Ketiga-tiga haiwan, masing-masing disuruh membawa air untuk tangannya, masing-masing dibunuh kerana tidak patuh.", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "Peningkatan (gradación): setiap perintah dan pembunuhan lebih buruk daripada yang sebelumnya; perintah keempat, kepada isteri, ialah yang untuknya yang lain dibuat.", facts: s => [["perintah diberikan", `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} daripada 4`]] },
  sala: { text: "Dua perkahwinan bersebelahan: perkahwinan menantu, dan perkahwinan bapa mertua.", facts: () => [['moral', "tunjukkan siapa anda pada permulaan"]] },
  yerno: { text: "Pemuda itu menunjukkan kewibawaannya pada malam pertama, dan neraca rumah condong kepadanya.", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "Bapa mertua menirunya dan membunuh seekor ayam jantan. Tiada apa-apa yang berubah: “ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "Seekor ayam jantan: tiruan kecil dan lewat bagi kuda.", facts: () => [["isterinya", "“tarde vos acordastes”"]] },
  versos: { text: "Baris pembukaan romance, satu blok bagi setiap suku kata (sinalefa dicantumkan), suku kata bertekanan diangkat.", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares: á-a, dari tekanan terakhir. Ulang suara juga mengekalkannya.", facts: () => [["baris genap", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "Granada sebagai pelan (bukan mengikut skala): pintu gerbang Elvira dan Vivarambla, Zacatín, bukit Alhambra.", facts: () => [["tunggangan", M.RIDE.join(' → ')]] },
  alhambra: { text: "Alhambra, istana-kubu Nasrid, tempat raja menyuruh sangkakala dan gendang perang dibunyikan.", facts: () => [["dia memerintahkan", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "Raja Moor Granada (dari segi sejarah Muley Hacén). Dia membakar surat dan membunuh utusan.", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `Surat dengan berita: Alhama, kira-kira ${M.ALHAMA.km} km barat daya, telah ditawan (${M.ALHAMA.taken}).`, facts: () => [['he', "membakarnya"]] },
  moros: { text: "Orang Moor Vega dan Granada berkumpul mengikut seruan, dan seorang Moor tua bertanya mengapa.", facts: () => [["dia bertanya", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "Alfaquí, pakar undang-undang Islam: dia menyalahkan pembunuhan Abencerrajes oleh raja dan meramalkan kehilangan Granada.", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "Romance pada halaman; merah: ulang suara.", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title} (${M.PRADILLA.year}): Boabdil (biru) menunggang keluar untuk menyerahkan Granada kepada Isabel dan Fernando serta istana mereka (merah).`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `“Prendimiento de Antoñito el Camborio” (${M.LORCA.book}, ${M.LORCA.year}) oleh Lorca: octosílabo, asonans baris genap ó-o.`, facts: () => [['form', 'romance']] },
  fragmento: { text: "Penghujung Exemplo XXXV, seperti yang mungkin dicetak dalam peperiksaan, tanpa tajuk atau pengarang.", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "Tiga langkah perenggan: kenal pasti pengarang dan zaman; terangkan tema dalam petikan; kaitkan dengan keseluruhan karya.", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `Satu perenggan dalam bahasa Sepanyol: ${W.q1Pts} markah (kandungan 3, bahasa 3).`, facts: () => [['time', `kira-kira ${W.q1Min} min`]] },
};
