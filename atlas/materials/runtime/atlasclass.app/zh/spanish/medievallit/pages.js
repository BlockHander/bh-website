// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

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
const SRC_LUCANOR = `堂胡安·曼努埃尔，<i>El conde Lucanor</i>（${M.LUCANOR.done}），Exemplo XXXV`;
const W = M.EXAM;

export const PAGES = [
  {
    kicker: "第1章", title: "La época medieval", sub: "框架、寓言与边境谣曲",
    body: `
      <p class="lede">近八个世纪里，从 ${M.YEARS.from} 年到 ${M.YEARS.to} 年，伊比利亚半岛由基督徒、穆斯林和犹太人共同拥有，也为之相争。它最早的西班牙语文学就在这条边界上成长起来。</p>
      <p>图中的时钟从 ${M.YEARS.from} 年走起，那一年穆斯林军队从北非渡海而来，一直走到 ${M.YEARS.to} 年。蓝色的土地是 <i>al-Ándalus</i>（安达卢斯），即穆斯林的伊比利亚；红色是北方的基督教王国（阿斯图里亚斯，后来是莱昂、卡斯蒂利亚、纳瓦拉、阿拉贡和葡萄牙），它们不断向南推进。托莱多于 1085 年落入卡斯蒂利亚，科尔多瓦于 1236 年，塞维利亚于 1248 年。此后只剩下纳斯里德王朝的格拉纳达王国，直到它于 ${M.YEARS.to} 年 1 月 2 日投降。（边界画成一条纬度带：这是对这一运动的图示，而不是一条国界。）</p>
      <p>本单元的两部作品都出自那条边界。堂胡安·曼努埃尔是国王阿方索十世的侄子，于 ${M.LUCANOR.done} 年完成了 <i>El conde Lucanor</i>；其中的 Exemplo XXXV 以 <i>moros</i>（摩尔人）为背景。匿名的“Romance de la pérdida de Alhama”哀悼一座在 ${M.ALHAMA.taken} 年落入卡斯蒂利亚之手的穆斯林城镇，比格拉纳达本身陷落早 10 年。</p>
      <p>很少有人识字。故事靠声音流传：<i>juglares</i>（游吟艺人）从一个城镇到另一个城镇歌唱和朗诵新闻、史诗和叙事谣曲，连写下来的书也是为了朗读而作。这就是为什么重复、叠句和简单有力的节奏在本单元里这么重要：它们是给听众的记忆辅助。</p>
      <p>CED 给这个单元约 ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} 个课时。对于每部指定作品，你应该能做到五件事：解释它的主题，辨认它的文学术语及其效果，界定它的体裁，说明它如何反映所处的时代，并讨论塑造它的背景。考试中，${W.mcq} 道选择题（${W.listen} 道听力、${W.read} 道阅读）和 ${W.frq} 道自由作答题，都会以某种方式把这五件事混合起来考。</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "伊比利亚，711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor 及其框架", sub: "一位伯爵，他的谋士，以及五十一个故事",
    body: `
      <p class="lede"><i>El conde Lucanor</i> 里的每个故事都放在同一个框架里：年轻的卢卡诺尔伯爵把一个难题带给他的谋士 Patronio，Patronio 用一个故事回答。</p>
      <p>这种体裁叫 <i>exemplo</i>（现代西班牙语写作 <i>ejemplo</i>，来自拉丁语 <i>exemplum</i>）：用来讲道理的短故事。全书第一部分收有 ${M.LUCANOR.exemplos} 篇。每篇都经过同样的五步，图中按顺序演示：伯爵发问；Patronio 讲一个故事；他把它用到伯爵的情形上；堂胡安觉得这是个好例子（“porque lo tovo por buen enxiemplo”），让人把它写进书里；他再加上两行诗，概括其寓意（<i>la moraleja</i>）。</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>故事里套故事叫作 <i>metacuento</i>（框架故事，或套层故事）。框架改变了我们读内层故事的方式。Exemplo XXXV 并不是为讲故事而讲故事：它是一位有权势的人对另一位有权势的人关于一个仆人婚事的建议，最后把教训扩大到“todos los omnes que ovierdes a fazer”（你要与之打交道的所有人）。</p>
      <p>注意中世纪的拼写：<i>fablava</i> 对应 <i>hablaba</i>，<i>et</i> 对应 <i>y</i>，<i>muger</i> 对应 <i>mujer</i>，<i>dixo</i> 对应 <i>dijo</i>。大多数课堂版本会把它现代化，所以考试可能印出“un mozo que casó con una mujer muy fuerte y muy brava”。无论哪种，框架、对话和结尾的诗句都能认出这部作品。</p>
      ${essay("堂胡安·曼努埃尔把每个 exemplo 都设成对一位贵族的劝告，所以故事始终是治理的工具：如何看人，以及如何对人行事。")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "框架，与框架里的故事",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV：新婚之夜", sub: "一条狗，一只猫，一匹马，和一位顺从的妻子",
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
    kicker: "1.B", title: "权力、婚姻与一个 moro 的背景", sub: "这个 exemplo 教什么，以及如今如何阅读它",
    body: `
      <p class="lede">寓意与其说是“男人应当统治妻子”，不如说是“一开始就要显出你是谁”。故事用第二个丈夫来证明这一点，他想用同样的招数，却太迟了。</p>
      <p>几天后，岳父模仿他的女婿，杀了一只公鸡。他的妻子并不为所动：</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>图中把这两桩婚姻放在两架天平上。年轻人的在第一夜就向他倾斜。岳父的纹丝不动，因为时机已经过去。堂胡安的诗句道出了这个教训：</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CED 把这部作品归在 <b>las relaciones de poder</b>（权力关系）、<b>el machismo</b> 和 <b>las sociedades en contacto</b> 之下。权力：这个教训关乎权威，Patronio 把它扩展到伯爵应如何对待所有与他打交道的人。<i>Machismo</i>（大男子主义）：“问题”是一位强悍而凶悍的女人，而圆满的结局是她的恐惧和顺从。现代读者可以直接指出这一点，同时仍然解释文本所推崇的是什么。相互接触的社会：一位基督教贵族把一个良好品行的故事设在穆斯林之中，“un omne bueno que era moro”，并尊重地对待他们的习俗（婚宴）。这部书既借鉴了拉丁语的故事集，也借鉴了阿拉伯和东方的故事集。</p>
      <p>它的体裁亲缘是 <i>fábula</i>（寓言）和 exemplum。CED 的比较对象是伊索的《龟兔赛跑》（“La tortuga y la liebre”）：两者都是带有明确寓意的短叙事，但伊索笔下的角色是动物，而这里的动物只是受害者，行动者是人。几个世纪之后，莎士比亚的 <i>驯悍记</i> 讲了一个相似的故事。</p>
      ${essay("那只“tarde”（太晚）才被杀的公鸡，把一个关于暴力的故事变成了一课关于时机的道理：对堂胡安·曼努埃尔来说，权威在第一次交锋时就已确立。")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "太晚了：第二架天平",
  },
  {
    kicker: "2.C", title: "Romancero", sub: "八个音节，一个元音韵，一个叠句",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "八个音节，á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "从失败一方讲述的失去",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("叠句随着诗的推进变得越来越沉重：起初是国王听到消息时的呼喊，到结尾，则回应着 alfaquí 的裁决：整个王国都将追随阿尔哈马而去。")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "国王的出行，与裁决",
  },
  {
    kicker: "4.B", title: "画中的同一次失去，以及五个世纪之后的诗体", sub: "普拉迪利亚，1882；洛尔卡，1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `费德里科·加西亚·洛尔卡，“Prendimiento de Antoñito el Camborio en el camino de Sevilla”，<i>${M.LORCA.book}</i>（${M.LORCA.year}）`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "文本、艺术，与焕新的诗体",
  },
  {
    kicker: "5.B", title: "简答题：文本解释", sub: "作者与时期，主题，整部作品",
    body: `
      <p class="lede">自由作答第 1 题印出一段指定作品的节选，不给标题和作者，点出一个课程主题，给你约 ${W.q1Min} 分钟用西班牙语写一个段落。满分 ${W.q1Pts} 分：内容 1–3 分，语言 1–3 分。</p>
      <p>题目有固定的形式：<i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>假设主题是 <b>las relaciones de poder</b>。图中从节选里取了三条证据，每一步一条：</p>
      <p><b>1. 作者与时期。</b>拼写（<i>muger</i>、<i>fazer</i>、<i>et</i>）、靠杀动物来让人服从的丈夫，以及“dende a pocos días”这个标记，指向年轻人与凶悍妻子的那篇 exemplo：Don Juan Manuel，<i>El conde Lucanor</i>，la Edad Media (siglo XIV)。内容拿 3 分，时期必须答对；作者可以缺。</p>
      <p><b>2. 节选中的主题。</b>家中的权力一次就赢得、一劳永逸：妻子从那天起“muy bien mandada”；岳父的公鸡失败，是因为“ya bien nos conosçemos”。</p>
      <p><b>3. 整部作品。</b>向外联系：框架把这个故事变成了对伯爵的建议，教他如何对待所有人，结尾的诗句把它说了出来。</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>语言与内容同样重要：用于文学分析的多样词汇（<i>se desarrolla</i>、<i>en cambio</i>、<i>la moraleja</i>），准确的动词时态和重音符号。</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "把证据写成一个段落",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "纸浮雕式的伊比利亚半岛：西班牙与葡萄牙。", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "北方的基督教王国，八个多世纪里不断向南扩张（Reconquista，收复失地运动）。", facts: () => [["托莱多", '1085'], ["塞维利亚", '1248'], ["格拉纳达", '1492']] },
  andalus: { text: "安达卢斯，穆斯林的伊比利亚：八世纪时几乎占据整个半岛；1248 年之后仅剩格拉纳达王国。边界画成一条纬度带：这是一幅示意，而不是国界。", facts: s => [['year', `${yearNow(s)}`], ['ends', `${M.YEARS.to} 年 1 月 2 日`]] },
  cities: { text: "基督徒、穆斯林和犹太人比邻而居、城池几度易手的城市。", facts: () => [["科尔多瓦", "哈里发国的首都"], ["格拉纳达", "最后一个穆斯林王国"]] },
  time: { text: `时间线，${M.YEARS.from}–${M.YEARS.to}；红色标记：El conde Lucanor（${M.LUCANOR.done}）和阿尔哈马的陷落（${M.ALHAMA.taken}）。`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor，由堂胡安·曼努埃尔（${M.LUCANOR.born}–${M.LUCANOR.died}）于 ${M.LUCANOR.done} 年完成。`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "框架：卢卡诺尔伯爵请求建议；他的谋士 Patronio 用一个故事作答。", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "exemplo：框架里的故事（一个 metacuento）。", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "堂胡安的结尾诗句，故事的寓意。", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "年轻人新婚之夜的家。按 moros 的习俗，两家人把这对新人单独留到天亮。", facts: () => [["他们料想", "会发现他已经死了"]] },
  mozo: { text: "年轻人：善良能干，但贫穷。他选择了这桩婚事，并策划了这一夜。", facts: () => [["他杀死", "狗、猫、他唯一的一匹马"]] },
  mujer: { text: "妻子：“世上最强悍、最凶悍的东西”，整夜沉默，之后顺从。", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "给他端水" : "观望，一言不发\n"]] },
  animales: { text: "三只动物，每一只都被命令为他端水洗手，每一只都因不服从而被杀。", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "层层升级（gradación）：每一道命令和每一次杀戮都比上一次更糟；第四道命令，对妻子下的那一道，才是前几道所为之布置的。", facts: s => [["下达的命令", `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} / 4`]] },
  sala: { text: "两桩并列的婚姻：女婿的，与岳父的。", facts: () => [['moral', "一开始就显出你是谁"]] },
  yerno: { text: "年轻人在第一夜显示了他的权威，家中的天平向他倾斜。", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "岳父模仿他，杀了一只公鸡。什么都没有改变：“ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "一只公鸡：对那匹马的一次微小而迟到的模仿。", facts: () => [["他的妻子", "“tarde vos acordastes”"]] },
  versos: { text: "romance 的开头几行，每个音节一个方块（合音 sinalefa 的连在一起），重读音节凸起。", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares：á-a，从最后一个重音起。叠句也保持着它。", facts: () => [["偶数行", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "格拉纳达平面图（不按比例）：埃尔维拉门和比瓦兰布拉门，萨卡廷街，阿尔罕布拉山丘。", facts: () => [["骑行", M.RIDE.join(' → ')]] },
  alhambra: { text: "阿尔罕布拉宫，纳斯里德王朝的宫殿要塞，国王在这里叫人吹响号角、擂起战鼓。", facts: () => [["他下令", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "格拉纳达的摩尔国王（历史上是穆莱·哈森）。他烧掉信件，杀了信使。", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `带来消息的信件：阿尔哈马，西南约 ${M.ALHAMA.km} 公里，已被攻占（${M.ALHAMA.taken}）。`, facts: () => [['he', "烧掉它们"]] },
  moros: { text: "韦加和格拉纳达的摩尔人听到号令聚集起来，一位摩尔老人问为什么。", facts: () => [["他问", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "alfaquí，一位伊斯兰法专家：他责怪国王杀害 Abencerrajes，并预言了格拉纳达的失去。", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "页面上的 romance；红色：叠句。", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title}（${M.PRADILLA.year}）：博阿布迪勒（蓝色）出城，向伊莎贝拉、费尔南多及其宫廷（红色）交出格拉纳达。`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `洛尔卡的“Prendimiento de Antoñito el Camborio”（${M.LORCA.book}，${M.LORCA.year}）：八音节诗行，偶数行元音韵 ó-o。`, facts: () => [['form', 'romance']] },
  fragmento: { text: "Exemplo XXXV 的结尾，如同考试可能印出的那样，没有标题和作者。", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "段落的三个步骤：说明作者与时期；解释节选中的主题；把它与整部作品联系起来。", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `用西班牙语写一个段落：${W.q1Pts} 分（内容 3，语言 3）。`, facts: () => [['time', `约 ${W.q1Min} 分钟`]] },
};
