// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
const SRC_LUCANOR = `堂胡安·曼努埃爾，<i>El conde Lucanor</i>（${M.LUCANOR.done}），Exemplo XXXV`;
const W = M.EXAM;

export const PAGES = [
  {
    kicker: "第 1 章", title: "La época medieval", sub: "框架、寓言與邊境謠曲",
    body: `
      <p class="lede">將近八個世紀，從 ${M.YEARS.from} 年到 ${M.YEARS.to} 年，伊比利半島由基督徒、穆斯林和猶太人共享，也彼此爭奪。它最早的西班牙文文學就在這條邊界上成長起來。</p>
      <p>圖形讓時鐘從穆斯林軍隊自北非渡海而來的 ${M.YEARS.from} 年，走到 ${M.YEARS.to} 年。藍色的土地是 <i>al-Ándalus</i>，即穆斯林統治的伊比利亞；紅色是北方的基督教王國（先是阿斯圖里亞斯，然後是萊昂、卡斯提亞、納瓦拉、亞拉岡和葡萄牙），它們一步步向南推進。托雷多在 1085 年落入卡斯提亞，科爾多瓦在 1236 年，塞維亞在 1248 年。此後只剩下納斯里王朝的格拉納達，直到它在 ${M.YEARS.to} 年 1 月 2 日投降。（邊界畫成一條緯度帶：這是對這個推進過程的示意，不是真正的邊界線。）</p>
      <p>本單元的兩部作品都出自這條邊界。堂胡安·曼努埃爾（Don Juan Manuel）是國王阿方索十世的外甥，在 ${M.LUCANOR.done} 年完成了 <i>El conde Lucanor</i>；其中的 Exemplo XXXV 以 <i>moros</i>（摩爾人）為背景。佚名的“Romance de la pérdida de Alhama”哀悼的是 ${M.ALHAMA.taken} 年落入卡斯提亞手中的一座穆斯林城鎮，比格拉納達本身陷落早十年。</p>
      <p>識字的人很少。故事靠聲音流傳：<i>juglares</i>（吟遊藝人）一個城鎮接一個城鎮地歌唱、朗誦新聞、史詩和敘事謠曲，連寫成的書也是為了朗讀而作。這就是為什麼重複、副歌和簡單而有力的節奏在這個單元如此重要：它們是為聽眾準備的記憶輔助。</p>
      <p>CED 為這個單元安排約 ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} 堂課。對每一部必讀作品，你應該能做到五件事：解釋它的主題、辨認它的文學術語及其效果、界定它的文類、說明它如何反映它的時代，並討論塑造它的背景。考試中，${W.mcq} 道選擇題（${W.listen} 道聽力、${W.read} 道閱讀）和 ${W.frq} 道申論題，都以不同的方式混合要求這五件事。</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "伊比利亞，711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor 與它的框架", sub: "一位伯爵、他的顧問，以及五十一則故事",
    body: `
      <p class="lede"><i>El conde Lucanor</i> 中的每一則故事都處在同一個框架之內：年輕的盧卡諾伯爵把一個難題帶給他的顧問帕特羅尼奧，帕特羅尼奧用一則故事來回答。</p>
      <p>文類是 <i>exemplo</i>（現代西班牙語寫作 <i>ejemplo</i>，來自拉丁文 <i>exemplum</i>）：一則為了教導道理而講的短故事。這本書的第一部分收了 ${M.LUCANOR.exemplos} 則。每一則都依同樣的五個步驟進行，圖形依序演示：伯爵發問；帕特羅尼奧講一則故事；他把故事套用到伯爵的處境；堂胡安，“porque lo tovo por buen enxiemplo”，把它寫進書裡；然後他加上兩行詩句，總結寓意（<i>la moraleja</i>）。</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>故事裡的故事叫 <i>metacuento</i>（框架故事，或套嵌故事）。框架改變了我們讀內層故事的方式。Exemplo XXXV 並不是為了自身而講的：它是一位有權勢的人給另一位有權勢的人的建議，談的是一名僕人的婚姻，而結尾把這個道理擴大到“todos los omnes que ovierdes a fazer”（所有與你有往來的人）。</p>
      <p>請注意中世紀的拼寫：<i>fablava</i> 對應 <i>hablaba</i>，<i>et</i> 對應 <i>y</i>，<i>muger</i> 對應 <i>mujer</i>，<i>dixo</i> 對應 <i>dijo</i>。大多數課堂用的版本會把它現代化，所以考試可能印的是“un mozo que casó con una mujer muy fuerte y muy brava”。無論哪種拼寫，框架、對話和結尾的詩句都能辨認出這部作品。</p>
      ${essay("堂胡安·曼努埃爾把每一則 exemplo 都寫成給貴族的建言，所以故事永遠是一種治理的工具：如何看懂人，以及如何對人行事。")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "框架，以及它裡面的故事",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV：新婚之夜", sub: "一條狗、一隻貓、一匹馬，和一位服從的妻子",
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
    fig: "第四道命令之前的三道命令",
  },
  {
    kicker: "1.B", title: "權力、婚姻與一個 moro 背景", sub: "這則 exemplo 教的是什麼，以及今天該如何閱讀它",
    body: `
      <p class="lede">寓意與其說是“男人應該管住自己的妻子”，不如說是“一開始就讓人看清你是什麼樣的人”。故事用第二個丈夫來證明這一點，他太遲才用同一招。</p>
      <p>幾天後，岳父模仿他的女婿，殺了一隻公雞。他的妻子並不為所動：</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>圖形把這兩樁婚姻放在兩座天秤上。年輕人的那一座在第一個晚上就向他傾斜。岳父的那一座卻紋絲不動，因為時機已經過了。堂胡安的詩句說明了這個教訓：</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CED 把這部作品列在 <b>las relaciones de poder</b>（權力關係）、<b>el machismo</b> 和 <b>las sociedades en contacto</b>（相互接觸的社會）之下。權力：這個教訓談的是權威，而帕特羅尼奧把它延伸到伯爵應該如何對待所有與他往來的人。<i>Machismo</i>：這個“問題”是一位強悍而兇猛的女人，圓滿的結局是她的恐懼與服從。現代讀者可以直接指出這一點，同時仍能解釋文本所看重的是什麼。相互接觸的社會：一位基督徒貴族把一則關於良好品行的故事放在穆斯林之間，“un omne bueno que era moro”，並以尊重的態度對待他們的習俗（婚宴）。這本書既取材於拉丁文的故事集，也取材於阿拉伯與東方的故事集。</p>
      <p>它在文類上的近親是 <i>fábula</i>（寓言）和 exemplum。CED 的比較對象是伊索的“The Tortoise and the Hare”（“La tortuga y la liebre”）：兩者都是帶有明示寓意的短敘事，但伊索的角色是動物，而這裡的動物只是受害者，行動者是人。莎士比亞的 <i>The Taming of the Shrew</i> 在數個世紀之後講了一個類似的故事。</p>
      ${essay("那隻公雞被殺得“tarde”，把一個關於暴力的故事變成了一堂關於時機的課：對堂胡安·曼努埃爾而言，權威是在第一次交手時就定下來的。")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "太遲了：第二座天秤",
  },
  {
    kicker: "2.C", title: "Romancero（敘事謠曲集）", sub: "八個音節、一種半諧音、一段副歌",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "八個音節，á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "從失敗的一方講述的失去",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("副歌隨著詩的推進而越來越沉重：起初是國王聽到消息時的叫喊，到了結尾，則是 alfaquí 判詞的回聲，宣告整個王國都將追隨阿爾哈馬而去。")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "國王的騎行，與判詞",
  },
  {
    kicker: "4.B", title: "同樣的失去，以顏料呈現，以及五個世紀後的這種形式", sub: "普拉迪利亞，1882；洛爾卡，1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `費德里科·加西亞·洛爾卡，“Prendimiento de Antoñito el Camborio en el camino de Sevilla”，<i>${M.LORCA.book}</i>（${M.LORCA.year}）`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "文本、藝術，與被更新的形式",
  },
  {
    kicker: "5.B", title: "簡答題：文本解釋", sub: "作者與時期、主題、整部作品",
    body: `
      <p class="lede">申論第 1 題印出一段必讀作品的節選，沒有標題也沒有作者，指明一個課程主題，並給你約 ${W.q1Min} 分鐘寫一段西班牙文。它的滿分是 ${W.q1Pts} 分：內容 1–3 分，語言 1–3 分。</p>
      <p>題目有固定的格式：<i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>假設主題是 <b>las relaciones de poder</b>。圖形從節選中取出三項證據，每個步驟各一項：</p>
      <p><b>1. 作者與時期。</b>拼寫（<i>muger</i>、<i>fazer</i>、<i>et</i>）、為了被服從而殺動物的丈夫，以及套語“dende a pocos días”，標出這是年輕人與勇悍妻子的那則 exemplo：堂胡安·曼努埃爾，<i>El conde Lucanor</i>，la Edad Media（siglo XIV）。內容拿 3 分需要時期正確；作者可以缺漏。</p>
      <p><b>2. 節選中的主題。</b>家庭裡的權力是一次就定下來的：妻子從那天起就是“muy bien mandada”；岳父的公雞之所以失敗，是因為“ya bien nos conosçemos”。</p>
      <p><b>3. 整部作品。</b>向外連結：框架把這個故事變成給伯爵的建議，教他如何對待所有人，而結尾的詩句把它說了出來。</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>語言和內容同樣重要：用來做文學分析的多樣詞彙（<i>se desarrolla</i>、<i>en cambio</i>、<i>la moraleja</i>）、準確的動詞時態與重音符號。</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "把證據寫成一段",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "伊比利半島的紙雕浮雕：西班牙與葡萄牙。", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "北方的基督教王國，在八個世紀中向南擴張（Reconquista，收復失地運動）。", facts: () => [["托雷多", '1085'], ["塞維亞", '1248'], ["格拉納達", '1492']] },
  andalus: { text: "安達盧斯，穆斯林統治的伊比利亞：八世紀時幾乎涵蓋整個半島；1248 年之後只剩下格拉納達王國。邊界畫成一條緯度帶：這是示意圖，不是真正的邊界線。", facts: s => [['year', `${yearNow(s)}`], ['ends', `${M.YEARS.to} 年 1 月 2 日`]] },
  cities: { text: "基督徒、穆斯林和猶太人比鄰而居的城市，也幾度易手。", facts: () => [["哥多華", "哈里發國的首都"], ["格拉納達", "最後的穆斯林王國"]] },
  time: { text: `時間軸，${M.YEARS.from}–${M.YEARS.to}；紅色標記：El conde Lucanor（${M.LUCANOR.done}）與阿爾哈馬的陷落（${M.ALHAMA.taken}）。`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor，由堂胡安·曼努埃爾（${M.LUCANOR.born}–${M.LUCANOR.died}）在 ${M.LUCANOR.done} 年完成。`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "框架：盧卡諾伯爵請求建議；他的顧問帕特羅尼奧用一則故事來回答。", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "Exemplo：框架之內的故事（一個 metacuento）。", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "堂胡安結尾的詩句，故事的寓意。", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "年輕人在新婚之夜的家。依照 moros 的習俗，兩家人讓新人獨處到天明。", facts: () => [["他們預期", "會發現他已經死了"]] },
  mozo: { text: "年輕人：善良而能幹，但貧窮。他選擇了這樁婚姻，並計畫了這個夜晚。", facts: () => [["他殺了", "狗、貓、他唯一的一匹馬"]] },
  mujer: { text: "妻子：“la más fuerte y la más brava cosa del mundo”，整夜沉默，之後順從。", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "給他水" : "看著，什麼也不說"]] },
  animales: { text: "三隻動物，每一隻都被命令去拿水給他洗手，每一隻都因不服從而被殺。", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "遞進（gradación）：每一道命令與殺戮都比前一次更糟；第四道命令，下給妻子的那一道，才是前面幾道的目的。", facts: s => [["已下的命令", `4 個中的 ${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} 個`]] },
  sala: { text: "兩樁婚姻並排：女婿的，與岳父的。", facts: () => [['moral', "一開始就讓人看清你是什麼樣的人"]] },
  yerno: { text: "年輕人在第一個晚上就展現了他的權威，家中的天秤向他傾斜。", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "岳父模仿他，殺了一隻公雞。毫無改變：“ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "一隻公雞：對那匹馬的一次小而遲的模仿。", facts: () => [["他的妻子", "“tarde vos acordastes”"]] },
  versos: { text: "romance 的開頭幾行，每個音節一個方塊（sinalefas 相連），重讀音節升高。", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares：á-a，從最後一個重音起。副歌也保持這個韻。", facts: () => [["偶數行", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "格拉納達的平面圖（未按比例）：埃爾維拉城門與比瓦蘭布拉城門、薩卡廷市集街、阿爾罕布拉山丘。", facts: () => [["騎行", M.RIDE.join(' → ')]] },
  alhambra: { text: "阿爾罕布拉宮，納斯里王朝的宮殿要塞，國王在那裡下令吹響號角、擂起戰鼓。", facts: () => [["他下令", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "格拉納達的摩爾國王（歷史上是穆萊·哈森）。他燒掉信件，殺了信使。", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `帶來消息的信件：西南約 ${M.ALHAMA.km} 公里外的阿爾哈馬被攻陷了（${M.ALHAMA.taken}）。`, facts: () => [['he', "燒掉它們"]] },
  moros: { text: "維加與格拉納達的摩爾人聞聲聚集，一位老摩爾人問為什麼。", facts: () => [["他問", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "alfaquí，精通伊斯蘭法的人：他責怪國王殺害阿本塞拉赫人，並預言格拉納達的失去。", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "紙面上的 romance；紅色：副歌。", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title}（${M.PRADILLA.year}）：波阿布迪勒（藍色）騎出，向伊莎貝拉、費爾南多與他們的宮廷（紅色）獻出格拉納達。`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `洛爾卡的“Prendimiento de Antoñito el Camborio”（${M.LORCA.book}，${M.LORCA.year}）：octosílabos，偶數行半諧音 ó-o。`, facts: () => [['form', 'romance']] },
  fragmento: { text: "Exemplo XXXV 的結尾，就像考試可能印出的那樣，沒有標題也沒有作者。", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "這一段的三個步驟：辨認作者與時期；解釋節選中的主題；把它連到整部作品。", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `一段西班牙文：${W.q1Pts} 分（內容 3，語言 3）。`, facts: () => [['time', `約 ${W.q1Min} 分鐘`]] },
};
