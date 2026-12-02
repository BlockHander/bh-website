// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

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
    kicker: "Chương 1", title: "La época medieval", sub: "truyện khung, ngụ ngôn và ballad biên giới",
    body: `
      <p class="lede">Gần tám thế kỷ, từ ${M.YEARS.from} đến ${M.YEARS.to}, bán đảo Iberia được người Kitô giáo, người Hồi giáo và người Do Thái cùng chia sẻ, và tranh giành. Nền văn học đầu tiên của nó bằng tiếng Tây Ban Nha lớn lên ở vùng biên giới ấy.</p>
      <p>Hình vẽ chạy chiếc đồng hồ từ năm ${M.YEARS.from}, khi quân Hồi giáo vượt từ Bắc Phi sang, đến năm ${M.YEARS.to}. Vùng đất xanh là <i>al-Ándalus</i>, Iberia Hồi giáo; màu đỏ là các vương quốc Kitô giáo ở phía bắc (Asturias, rồi León, Castile, Navarre, Aragon và Bồ Đào Nha) khi họ tiến xuống phía nam. Toledo rơi vào tay Castile năm 1085, Córdoba năm 1236, Seville năm 1248. Sau đó chỉ còn vương quốc Nasrid của Granada, cho đến khi nó đầu hàng ngày 2 tháng 1 năm ${M.YEARS.to}. (Biên giới được vẽ như một dải vĩ độ: một bức tranh về sự chuyển động, không phải đường biên.)</p>
      <p>Cả hai tác phẩm của chương này đều đến từ vùng biên giới đó. Don Juan Manuel, cháu của Vua Alfonso X, hoàn thành <i>El conde Lucanor</i> năm ${M.LUCANOR.done}; Exemplo XXXV của nó lấy bối cảnh giữa những <i>moros</i>. “Romance de la pérdida de Alhama” khuyết danh than khóc một thị trấn Hồi giáo bị mất vào tay Castile năm ${M.ALHAMA.taken}, mười năm trước khi chính Granada thất thủ.</p>
      <p>Ít người biết đọc. Câu chuyện đi qua đường truyền miệng: các <i>juglares</i> (nghệ sĩ hát rong) hát và ngâm tin tức, sử thi và ballad từ thị trấn này sang thị trấn khác, và ngay cả sách viết cũng được làm ra để đọc to. Đó là lý do vì sao sự lặp lại, điệp khúc và nhịp điệu đơn giản, mạnh mẽ quan trọng đến vậy trong chương này: chúng là công cụ hỗ trợ trí nhớ cho người nghe.</p>
      <p>CED dành cho chương này khoảng ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} tiết học. Với mỗi tác phẩm bắt buộc, bạn cần làm được năm việc: giải thích các chủ đề, nhận ra các thuật ngữ văn học và hiệu quả của chúng, xác định thể loại, nói tác phẩm phản ánh thời kỳ của nó thế nào, và bàn về các bối cảnh đã hình thành nên nó. Trong kỳ thi, ${W.mcq} câu trắc nghiệm (${W.listen} nghe, ${W.read} đọc) và ${W.frq} câu tự luận đều yêu cầu một sự pha trộn nào đó của năm việc ấy.</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "Iberia, 711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor và khung truyện của nó", sub: "một vị bá tước, người cố vấn của ông, và năm mươi mốt câu chuyện",
    body: `
      <p class="lede">Mọi câu chuyện trong <i>El conde Lucanor</i> đều nằm trong cùng một khung: vị bá tước trẻ Lucanor mang một vấn đề đến người cố vấn Patronio, và Patronio trả lời bằng một câu chuyện.</p>
      <p>Thể loại là <i>exemplo</i> (tiếng Tây Ban Nha hiện đại là <i>ejemplo</i>, từ tiếng Latin <i>exemplum</i>): một truyện ngắn kể để dạy một bài học. Phần đầu của sách có ${M.LUCANOR.exemplos} truyện như vậy. Mỗi truyện theo cùng năm bước, hình vẽ chạy theo thứ tự: bá tước hỏi; Patronio kể một câu chuyện; ông áp dụng nó vào trường hợp của bá tước; Don Juan, “porque lo tovo por buen enxiemplo”, cho chép nó vào sách; và ông thêm hai dòng thơ tóm tắt bài học (<i>la moraleja</i>).</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>Một câu chuyện nằm trong một câu chuyện là một <i>metacuento</i> (truyện khung, hay truyện lồng trong truyện). Khung truyện thay đổi cách ta đọc câu chuyện bên trong. Exemplo XXXV không được kể vì chính nó: đó là lời khuyên của một người quyền thế dành cho một người quyền thế khác về hôn nhân của một người hầu, và nó kết thúc bằng việc mở rộng bài học đến “todos los omnes que ovierdes a fazer” (tất cả những người mà bạn có việc phải giao dịch).</p>
      <p>Hãy chú ý cách viết thời trung cổ: <i>fablava</i> thay cho <i>hablaba</i>, <i>et</i> thay cho <i>y</i>, <i>muger</i> thay cho <i>mujer</i>, <i>dixo</i> thay cho <i>dijo</i>. Hầu hết các ấn bản dùng trong lớp học đều hiện đại hóa nó, nên kỳ thi có thể in “un mozo que casó con una mujer muy fuerte y muy brava”. Dù thế nào, khung truyện, đối thoại và những câu thơ kết đều nhận diện tác phẩm.</p>
      ${essay("Don Juan Manuel đóng khung mỗi exemplo như lời khuyên dành cho một nhà quý tộc, nên câu chuyện luôn là công cụ để cai trị: cách đọc con người và cách hành động với họ.")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "Khung truyện và câu chuyện bên trong",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV: đêm tân hôn", sub: "một con chó, một con mèo, một con ngựa, và một người vợ biết vâng lời",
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
    fig: "Ba mệnh lệnh trước mệnh lệnh thứ tư",
  },
  {
    kicker: "1.B", title: "Quyền lực, hôn nhân và bối cảnh moro", sub: "exemplo dạy điều gì, và cách đọc nó ngày nay",
    body: `
      <p class="lede">Bài học không hẳn là “đàn ông nên cai quản vợ” mà là “hãy cho thấy mình là ai ngay từ đầu”. Câu chuyện chứng minh điều đó bằng một người chồng thứ hai thử cùng chiêu trò nhưng quá muộn.</p>
      <p>Vài ngày sau, người cha vợ bắt chước con rể và giết một con gà trống. Vợ ông không mảy may ấn tượng:</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Hình vẽ đặt hai cuộc hôn nhân lên hai chiếc cân. Chiếc của chàng trai nghiêng về phía chàng ngay đêm đầu tiên. Chiếc của người cha vợ không nhúc nhích, vì thời điểm đã qua. Những câu thơ của Don Juan nêu bài học:</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CED xếp tác phẩm này vào <b>las relaciones de poder</b> (quan hệ quyền lực), <b>el machismo</b> và <b>las sociedades en contacto</b>. Quyền lực: bài học nói về quyền uy, và Patronio mở rộng nó sang cách bá tước nên đối xử với mọi người mà ông giao dịch. <i>Machismo</i>: “vấn đề” là một người phụ nữ mạnh mẽ và dữ dằn, và cái kết có hậu là nỗi sợ hãi và sự vâng lời của nàng. Người đọc hiện đại có thể gọi thẳng điều đó ra mà vẫn giải thích được điều văn bản coi trọng. Các xã hội tiếp xúc: một nhà quý tộc Kitô giáo đặt một câu chuyện về đạo đức hành xử giữa những người Hồi giáo, “un omne bueno que era moro”, và đối xử với phong tục của họ (bữa tối cưới) bằng sự tôn trọng. Cuốn sách lấy chất liệu từ các tuyển tập truyện Ả Rập và phương Đông cũng như tiếng Latin.</p>
      <p>Các thể loại họ hàng của nó là <i>fábula</i> (ngụ ngôn) và exemplum. Phép so sánh của CED là “Con rùa và con thỏ” của Aesop (“La tortuga y la liebre”): cả hai đều là truyện ngắn có bài học nêu rõ, nhưng nhân vật của Aesop là loài vật, còn ở đây loài vật chỉ là nạn nhân và nhân vật hành động là con người. <i>The Taming of the Shrew</i> của Shakespeare kể một câu chuyện tương tự nhiều thế kỷ sau.</p>
      ${essay("Con gà trống, bị giết “tarde”, biến một câu chuyện về bạo lực thành bài học về thời điểm: quyền uy, theo Don Juan Manuel, được định đoạt ngay lần gặp đầu tiên.")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "Quá muộn: chiếc cân thứ hai",
  },
  {
    kicker: "2.C", title: "Romancero", sub: "tám âm tiết, một vần ăn theo, một điệp khúc",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "Tám âm tiết, á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "nỗi mất mát được kể từ phía bên thua",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("Điệp khúc nặng nề dần khi bài thơ đi tiếp: đầu tiên là tiếng kêu của nhà vua trước tin tức, cuối cùng là tiếng vọng của lời phán quyết của alfaquí rằng cả vương quốc sẽ theo Alhama.")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "Cuộc cưỡi ngựa của nhà vua, và lời phán quyết",
  },
  {
    kicker: "4.B", title: "Cùng một mất mát bằng màu vẽ, và hình thức ấy năm thế kỷ sau", sub: "Pradilla, 1882; Lorca, 1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i> (${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "Văn bản, nghệ thuật, và hình thức được làm mới",
  },
  {
    kicker: "5.B", title: "Câu trả lời ngắn: giải thích văn bản", sub: "tác giả và thời kỳ, chủ đề, toàn tác phẩm",
    body: `
      <p class="lede">Câu tự luận 1 in một đoạn trích từ tác phẩm bắt buộc không có tựa đề hay tác giả, nêu một chủ đề của khóa học, và cho bạn khoảng ${W.q1Min} phút viết một đoạn bằng tiếng Tây Ban Nha. Câu được chấm ${W.q1Pts} điểm: nội dung 1–3 và ngôn ngữ 1–3.</p>
      <p>Đề bài có hình thức cố định: <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Giả sử chủ đề là <b>las relaciones de poder</b>. Hình vẽ lấy ba bằng chứng từ đoạn trích, mỗi bằng chứng cho một bước:</p>
      <p><b>1. Tác giả và thời kỳ.</b> Cách viết (<i>muger</i>, <i>fazer</i>, <i>et</i>), người chồng giết súc vật để được vâng lời và cụm “dende a pocos días” đánh dấu exemplo về chàng trai và người vợ dữ dằn: Don Juan Manuel, <i>El conde Lucanor</i>, la Edad Media (siglo XIV). Điểm 3 về nội dung cần nêu đúng thời kỳ; có thể thiếu tác giả.</p>
      <p><b>2. Chủ đề trong đoạn trích.</b> Quyền lực trong gia đình được giành một lần cho mãi mãi: người vợ “muy bien mandada” từ ngày đó; con gà trống của người cha vợ thất bại vì “ya bien nos conosçemos”.</p>
      <p><b>3. Toàn tác phẩm.</b> Nối ra bên ngoài: khung truyện biến câu chuyện thành lời khuyên cho bá tước về cách đối xử với mọi người, và những câu thơ kết nói rõ điều đó.</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>Ngôn ngữ quan trọng ngang nội dung: từ vựng đa dạng để phân tích văn học (<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), thì động từ và dấu chính xác.</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "Bằng chứng thành một đoạn văn",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "Bán đảo Iberia như một phù điêu giấy: Tây Ban Nha và Bồ Đào Nha.", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "Các vương quốc Kitô giáo ở phía bắc, lớn dần xuống phía nam suốt tám thế kỷ (Reconquista).", facts: () => [["Toledo", '1085'], ["Seville", '1248'], ["Granada", '1492']] },
  andalus: { text: "Al-Andalus, Iberia Hồi giáo: gần như toàn bộ bán đảo vào thế kỷ tám; sau 1248 chỉ còn vương quốc Granada. Biên giới được vẽ như một dải vĩ độ: một bức tranh, không phải đường biên.", facts: s => [['year', `${yearNow(s)}`], ['ends', `2 tháng 1 năm ${M.YEARS.to}`]] },
  cities: { text: "Những thành phố nơi người Kitô giáo, Hồi giáo và Do Thái sống cạnh nhau, và đổi chủ.", facts: () => [["Córdoba", "thủ đô của caliphate"], ["Granada", "vương quốc Hồi giáo cuối cùng"]] },
  time: { text: `Trục thời gian, ${M.YEARS.from}–${M.YEARS.to}; các dấu đỏ: El conde Lucanor (${M.LUCANOR.done}) và sự sụp đổ của Alhama (${M.ALHAMA.taken}).`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor, do Don Juan Manuel (${M.LUCANOR.born}–${M.LUCANOR.died}) hoàn thành năm ${M.LUCANOR.done}.`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "Khung truyện: bá tước Lucanor xin lời khuyên; người cố vấn Patronio trả lời bằng một câu chuyện.", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "Exemplo: câu chuyện nằm trong khung (một metacuento).", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "Những câu thơ kết của Don Juan, bài học của câu chuyện.", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "Ngôi nhà của chàng trai trong đêm tân hôn. Theo phong tục của người moros, hai gia đình để đôi vợ chồng lại một mình đến sáng.", facts: () => [["họ mong", "thấy chàng đã chết"]] },
  mozo: { text: "Chàng trai: tốt bụng và có năng lực, nhưng nghèo. Chàng chọn cuộc hôn nhân và lên kế hoạch cho đêm ấy.", facts: () => [["chàng giết", "con chó, con mèo, con ngựa duy nhất của chàng"]] },
  mujer: { text: "Người vợ: “thứ mạnh nhất và dữ nhất trên đời”, im lặng suốt đêm, vâng lời sau đó.", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "đưa nước cho chàng" : "quan sát, không nói gì"]] },
  animales: { text: "Ba con vật, mỗi con được lệnh mang nước cho chàng rửa tay, mỗi con bị giết vì không vâng lời.", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "Sự leo thang (gradación): mỗi mệnh lệnh và mỗi vụ giết lần sau tệ hơn lần trước; mệnh lệnh thứ tư, với người vợ, là điều mà những mệnh lệnh kia dành cho.", facts: s => [["mệnh lệnh đã ban", `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} trên 4`]] },
  sala: { text: "Hai cuộc hôn nhân cạnh nhau: của người con rể, và của người cha vợ.", facts: () => [['moral', "hãy cho thấy mình là ai ngay từ đầu"]] },
  yerno: { text: "Chàng trai thể hiện quyền uy ngay đêm đầu, và cán cân trong nhà nghiêng về phía chàng.", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "Người cha vợ bắt chước chàng và giết một con gà trống. Không có gì thay đổi: “ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "Một con gà trống: sự bắt chước nhỏ bé và muộn màng của con ngựa.", facts: () => [["vợ ông", "“tarde vos acordastes”"]] },
  versos: { text: "Những dòng mở đầu của bài romance, mỗi âm tiết một khối (các sinalefa được nối), các âm tiết có trọng âm được nâng lên.", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares: á-a, từ trọng âm cuối trở đi. Điệp khúc cũng giữ vần ấy.", facts: () => [["dòng chẵn", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "Granada như một sơ đồ (không theo tỷ lệ): các cổng Elvira và Vivarambla, Zacatín, đồi Alhambra.", facts: () => [["cuộc cưỡi ngựa", M.RIDE.join(' → ')]] },
  alhambra: { text: "Alhambra, cung điện kiêm pháo đài của triều Nasrid, nơi nhà vua cho thổi kèn và đánh trống trận.", facts: () => [["ông ra lệnh", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "Vua Moor của Granada (trong lịch sử là Muley Hacén). Ông đốt thư và giết người đưa tin.", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `Những lá thư mang tin: Alhama, cách khoảng ${M.ALHAMA.km} km về phía tây nam, đã bị chiếm (${M.ALHAMA.taken}).`, facts: () => [['he', "đốt chúng"]] },
  moros: { text: "Người Moor ở Vega và Granada tụ họp theo lời kêu gọi, và một ông lão Moor hỏi vì sao.", facts: () => [["ông hỏi", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "Alfaquí, một chuyên gia luật Hồi giáo: ông đổ lỗi cho việc nhà vua giết người Abencerraje và báo trước sự mất Granada.", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "Bài romance trên trang giấy; màu đỏ: điệp khúc.", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title} (${M.PRADILLA.year}): Boabdil (xanh) cưỡi ngựa ra để dâng Granada cho Isabel và Fernando cùng triều thần của họ (đỏ).`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `“Prendimiento de Antoñito el Camborio” của Lorca (${M.LORCA.book}, ${M.LORCA.year}): octosílabo, vần asonante ó-o ở dòng chẵn.`, facts: () => [['form', 'romance']] },
  fragmento: { text: "Phần cuối của Exemplo XXXV, như kỳ thi có thể in, không có tựa đề hay tác giả.", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "Ba bước của đoạn văn: xác định tác giả và thời kỳ; giải thích chủ đề trong đoạn trích; nối nó với toàn tác phẩm.", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `Một đoạn văn bằng tiếng Tây Ban Nha: ${W.q1Pts} điểm (nội dung 3, ngôn ngữ 3).`, facts: () => [['time', `khoảng ${W.q1Min} phút`]] },
};
