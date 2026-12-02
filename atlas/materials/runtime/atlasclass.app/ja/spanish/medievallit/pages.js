// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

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
const SRC_LUCANOR = `ドン・フアン・マヌエル、<i>El conde Lucanor</i>(${M.LUCANOR.done}年)、Exemplo XXXV`;
const W = M.EXAM;

export const PAGES = [
  {
    kicker: "第1章", title: "La época medieval", sub: "枠物語、寓話、そして国境のバラッド",
    body: `
      <p class="lede">${M.YEARS.from}年から${M.YEARS.to}年まで、8世紀近くにわたって、イベリア半島はキリスト教徒、イスラム教徒、ユダヤ教徒に分かち合われ、また争奪された。スペイン語で書かれた最初の文学は、その境界で育った。</p>
      <p>図は、イスラム軍が北アフリカから渡った${M.YEARS.from}年から${M.YEARS.to}年まで、時計を進める。青い土地は<i>al-Ándalus</i>、イスラム教徒のイベリアで、赤は北のキリスト教王国(アストゥリアス、そしてレオン、カスティーリャ、ナバラ、アラゴン、ポルトガル)が南へ押し進むようすだ。トレドは1085年にカスティーリャに落ち、コルドバは1236年、セビリアは1248年に落ちる。その後はナスル朝のグラナダ王国だけが残り、${M.YEARS.to}年1月2日に降伏する。(国境は緯度の帯として描かれている。境界線ではなく、動きを示す絵だ。)</p>
      <p>この単元の2作品はどちらも、その境界から生まれた。アルフォンソ10世の甥、ドン・フアン・マヌエルは${M.LUCANOR.done}年に<i>El conde Lucanor</i>を完成させた。その Exemplo XXXV の舞台は<i>moros</i>(ムーア人)の中だ。作者不詳の「Romance de la pérdida de Alhama」は、グラナダそのものが落ちる10年前の${M.ALHAMA.taken}年にカスティーリャに奪われたイスラム教徒の町を悼む。</p>
      <p>読める人はわずかだった。物語は声で伝わった。<i>juglares</i>(吟遊詩人)が、ニュース、叙事詩、バラッドを歌い、語りながら町から町へ回り、書かれた本でさえ、声に出して読まれるように作られた。だからこの単元では、繰り返し、リフレイン、単純で力強いリズムがとても大切なのだ。それらは聞き手のための記憶の助けだ。</p>
      <p>CEDはこの単元に約${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]}コマの授業時間を割り当てている。必読作品ごとに、5つのことができるようにしよう。主題を説明する、文学用語とその効果を見分ける、ジャンルを定義する、それがその時代をどう映すかを述べる、それを形づくった背景を論じる。試験では、${W.mcq}問の選択問題(リスニング${W.listen}問、読解${W.read}問)と${W.frq}問の自由記述は、どれもこの5つのいくつかの組み合わせを求める。</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "イベリア、711–1492年",
  },
  {
    kicker: "2.C", title: "El conde Lucanor とその枠", sub: "伯爵、その助言者、そして五十一の物語",
    body: `
      <p class="lede"><i>El conde Lucanor</i>のどの物語も、同じ枠の中にある。若い伯爵ルカノールが助言者パトロニオに問題を持ちかけ、パトロニオが物語で答える。</p>
      <p>ジャンルは<i>exemplo</i>(現代スペイン語では<i>ejemplo</i>、ラテン語の<i>exemplum</i>から)で、教訓を教えるために語られる短い物語だ。この本の第1部には、${M.LUCANOR.exemplos}話が収められている。どれも同じ5つの段階を踏み、図はそれを順に動かす。伯爵がたずねる。パトロニオが物語を語る。それを伯爵の場合に当てはめる。ドン・フアンは“porque lo tovo por buen enxiemplo”、それを本に書かせる。そして教訓(<i>la moraleja</i>)をまとめる2行の詩を添える。</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>物語の中の物語は<i>metacuento</i>(枠物語、または入れ子の物語)だ。枠は、内側の物語の読み方を変える。Exemplo XXXV はそれ自体のために語られるのではない。使用人の結婚について、有力な男がもう一人の有力な男にする助言で、“todos los omnes que ovierdes a fazer”(あなたがかかわるすべての人)へと教訓を広げて終わる。</p>
      <p>中世の綴りに注目しよう。<i>hablaba</i>のかわりに<i>fablava</i>、<i>y</i>のかわりに<i>et</i>、<i>mujer</i>のかわりに<i>muger</i>、<i>dijo</i>のかわりに<i>dixo</i>。たいていの授業用の版は現代化しているので、試験では“un mozo que casó con una mujer muy fuerte y muy brava”と印刷されるかもしれない。どちらにしても、枠、会話、結びの詩が、作品を見分ける手がかりになる。</p>
      ${essay("ドン・フアン・マヌエルは、どの exemplo も貴族への助言として枠づけるので、物語はいつも統治の道具だ。人をどう読み、どう働きかけるか。")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "枠と、その中の物語",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV:婚礼の夜", sub: "犬、猫、馬、そして従う妻",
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
    fig: "4つ目の前の3つの命令",
  },
  {
    kicker: "1.B", title: "権力、結婚、そしてmoroの舞台設定", sub: "この exemplo が教えること、そしていま読むには",
    body: `
      <p class="lede">教訓は“男は妻を支配すべきだ”というより、“最初に自分が何者かを示せ”だ。物語は、同じ手を遅すぎる時に試す二人目の夫で、それを証明する。</p>
      <p>数日後、舅は娘婿をまねて、雄鶏を殺す。妻は感心しない。</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>図は二つの結婚を二つの天秤にかける。若者の天秤は、最初の夜に彼のほうへ傾く。舅の天秤は、時機を逃したので動かない。ドン・フアンの詩が教訓を述べる。</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CEDはこの作品を、<b>las relaciones de poder</b>(権力関係)、<b>el machismo</b>、<b>las sociedades en contacto</b>に分類している。権力:教訓は権威についてであり、パトロニオはそれを、伯爵が関わるすべての人への接し方にまで広げる。<i>Machismo</i>:“問題”は強く荒々しい女で、ハッピーエンドは彼女の恐れと従順だ。現代の読者は、それをはっきり名指ししたうえで、なおテキストが何に価値を置いているかを説明できる。接触する社会:キリスト教徒の貴族が、ムーア人の中に善い行いの物語を置き、“un omne bueno que era moro”とし、彼らの習慣(婚礼の晩餐)に敬意をもって接する。この本は、ラテン語の物語集だけでなく、アラビアや東方の物語集も取り入れている。</p>
      <p>ジャンルの近縁は、<i>fábula</i>(寓話)と exemplum だ。CEDが比べるのは、イソップの「The Tortoise and the Hare」(“La tortuga y la liebre”)。どちらも教訓の明示された短い物語だが、イソップの登場者は動物なのに対し、ここでは動物は犠牲者にすぎず、動く者は人間だ。シェイクスピアの<i>The Taming of the Shrew</i>は、何世紀もあとに似た物語を語る。</p>
      ${essay("“tarde”殺された雄鶏は、暴力の物語をタイミングの教訓に変える。ドン・フアン・マヌエルにとって、権威は最初の出会いで決まる。")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "遅すぎた:二つ目の天秤",
  },
  {
    kicker: "2.C", title: "ロマンセーロ", sub: "8音節、一つの半諧音、繰り返し句",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "8音節、á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "失った側から語られる喪失",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("リフレインは詩が進むにつれて重くなる。最初は知らせを聞いた王の叫びで、最後は、王国全体がアルハマに続くという alfaquí の判決のこだまになる。")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "王の騎行と、判決",
  },
  {
    kicker: "4.B", title: "同じ喪失を絵で、そして5世紀後の形式", sub: "プラディーリャ、1882年。ロルカ、1928年",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `フェデリコ・ガルシア・ロルカ「Prendimiento de Antoñito el Camborio en el camino de Sevilla」、<i>${M.LORCA.book}</i>(${M.LORCA.year}年)`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "テキスト、美術、そしてよみがえった形式",
  },
  {
    kicker: "5.B", title: "短答:テキストの説明", sub: "作者と時代、主題、作品全体",
    body: `
      <p class="lede">自由記述の問1は、必読作品の抜粋を題名も作者も伏せて示し、コースの主題を挙げて、スペイン語で1段落を書くのに約${W.q1Min}分を与える。採点は${W.q1Pts}点で、内容が1–3点、言語が1–3点。</p>
      <p>問いの形は決まっている。<i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>主題が<b>las relaciones de poder</b>だとしよう。図は抜粋から3つの根拠を取り出し、各ステップに一つずつ当てる。</p>
      <p><b>1. 作者と時代。</b>綴り(<i>muger</i>、<i>fazer</i>、<i>et</i>)、従わせるために動物を殺す夫、そして“dende a pocos días”という言い回しが、若者と気丈な妻の exemplo だと示す。ドン・フアン・マヌエル、<i>El conde Lucanor</i>、la Edad Media (siglo XIV)。内容で3点を取るには時代が合っていなければならない。作者はなくてもよい。</p>
      <p><b>2. 抜粋の中の主題。</b>家庭での権力は、一度で決まる。妻はその日から“muy bien mandada”になり、舅の雄鶏がうまくいかないのは“ya bien nos conosçemos”だからだ。</p>
      <p><b>3. 作品全体。</b>外へつなぐ。枠は、物語を、すべての人とどう関わるかについての伯爵への助言に変え、結びの詩がそれを述べる。</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>言語は内容と同じだけ重みがある。文学分析のための多様な語彙(<i>se desarrolla</i>、<i>en cambio</i>、<i>la moraleja</i>)、正確な動詞の時制とアクセント。</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "根拠を段落にする",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "紙のレリーフで作ったイベリア半島:スペインとポルトガル。", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "北のキリスト教王国が、8世紀かけて南へ広がっていく(レコンキスタ)。", facts: () => [["トレド", '1085'], ["セビーリャ", '1248'], ["グラナダ", '1492']] },
  andalus: { text: "アル・アンダルス、イスラム教徒のイベリア:8世紀にはほぼ半島全体。1248年のあとは、グラナダ王国だけ。国境は緯度の帯として描かれている。境界線ではなく、絵だ。", facts: s => [['year', `${yearNow(s)}`], ['ends', `${M.YEARS.to}年1月2日`]] },
  cities: { text: "キリスト教徒、イスラム教徒、ユダヤ教徒が並んで暮らし、支配者が変わった都市。", facts: () => [["コルドバ", "カリフ国の首都"], ["グラナダ", "最後のイスラム王国"]] },
  time: { text: `年表、${M.YEARS.from}–${M.YEARS.to}年。赤い印:El conde Lucanor(${M.LUCANOR.done}年)とアルハマの陥落(${M.ALHAMA.taken}年)。`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor。ドン・フアン・マヌエル(${M.LUCANOR.born}–${M.LUCANOR.died})が${M.LUCANOR.done}年に完成させた。`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "枠:伯爵ルカノールが助言を求め、助言者パトロニオが物語で答える。", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "exemplo:枠の中の物語(metacuento)。", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "ドン・フアンの結びの詩、物語の教訓。", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "婚礼の夜の若者の家。moros の習わしで、家族は朝まで二人きりにする。", facts: () => [["彼らが予想するもの", "彼が死んでいるのを見つけること"]] },
  mozo: { text: "若者:善良で有能だが、貧しい。結婚を選び、その夜を計画する。", facts: () => [["彼が殺すもの", "犬、猫、たった1頭の馬"]] },
  mujer: { text: "妻:“世界でいちばん強く、いちばん荒々しいもの”。夜通し黙っていて、そのあとは従順。", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "彼に水を渡す" : "見つめて、何も言わない"]] },
  animales: { text: "3匹の動物。それぞれ手を洗う水を持ってくるよう命じられ、従わなかったので殺される。", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "段階的な激化(gradación):命令も殺害も、あとのほうが悪くなる。妻への4つ目の命令こそが、ほかの3つの目的だ。", facts: s => [["出された命令", `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} / 4`]] },
  sala: { text: "並べた2つの結婚:娘婿のものと、舅のもの。", facts: () => [['moral', "最初に自分が何者かを示せ"]] },
  yerno: { text: "若者は最初の夜に権威を示し、家の均衡は彼のほうへ傾く。", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "舅は彼をまねて雄鶏を殺す。何も変わらない。“ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "雄鶏:馬の、小さくて遅すぎた模倣。", facts: () => [["彼の妻", "“tarde vos acordastes”"]] },
  versos: { text: "ロマンセの冒頭の行。1音節に1ブロック(シナレファはつなぐ)、強勢のある音節は持ち上げる。", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares:á-a、最後の強勢から。リフレインもそれを保つ。", facts: () => [["偶数行", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "グラナダの見取り図(縮尺は正確でない):エルビラの門とビバランブラの門、サカティン、アルハンブラの丘。", facts: () => [["騎行", M.RIDE.join(' → ')]] },
  alhambra: { text: "ナスル朝の宮殿要塞アルハンブラ。王はここでラッパと軍太鼓を鳴らさせる。", facts: () => [["彼は命じる", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "グラナダのムーア人の王(史実ではムレイ・ハセン)。手紙を焼き、使者を殺す。", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `知らせの手紙:南西約${M.ALHAMA.km} kmのアルハマが奪われた(${M.ALHAMA.taken}年)。`, facts: () => [['he', "それを焼く"]] },
  moros: { text: "ベガとグラナダのムーア人たちが呼びかけに集まり、年老いたムーア人が理由をたずねる。", facts: () => [["彼はたずねる", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "alfaquí、イスラム法の専門家:王がアベンセラへス家を殺したことを責め、グラナダの喪失を予言する。", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "紙面のロマンセ。赤:リフレイン。", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title}(${M.PRADILLA.year}年):ボアブディル(青)がグラナダを明け渡しに馬で出て、イサベルとフェルナンドと宮廷(赤)に会う。`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `ロルカの「Prendimiento de Antoñito el Camborio」(${M.LORCA.book}、${M.LORCA.year}年):octosílabos、偶数行の半諧音ó-o。`, facts: () => [['form', 'romance']] },
  fragmento: { text: "試験で印刷されるかもしれない形での、Exemplo XXXV の終わり。題名も作者もない。", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "段落の3つのステップ:作者と時代を挙げる、抜粋の主題を説明する、作品全体につなぐ。", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `スペイン語で1段落:${W.q1Pts}点(内容3、言語3)。`, facts: () => [['time', `約 ${W.q1Min} 分`]] },
};
