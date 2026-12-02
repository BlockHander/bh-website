// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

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
const SRC_LUCANOR = `돈 후안 마누엘, <i>El conde Lucanor</i>(${M.LUCANOR.done}), Exemplo XXXV`;
const W = M.EXAM;

export const PAGES = [
  {
    kicker: "1장", title: "La época medieval", sub: "틀, 우화, 그리고 국경 발라드",
    body: `
      <p class="lede">거의 팔백 년 동안, ${M.YEARS.from}년부터 ${M.YEARS.to}년까지 이베리아 반도는 그리스도교도, 무슬림, 유대인이 함께 차지하고 서로 싸운 땅이었다. 스페인어로 쓰인 최초의 문학은 그 경계에서 자라났다.</p>
      <p>그림은 북아프리카에서 무슬림 군대가 건너온 ${M.YEARS.from}년부터 ${M.YEARS.to}년까지 시계를 돌린다. 파란 땅은 무슬림 이베리아인 <i>al-Ándalus</i>이고, 빨간 땅은 남쪽으로 밀고 내려오는 북쪽의 그리스도교 왕국들(아스투리아스, 이어 레온, 카스티야, 나바라, 아라곤, 포르투갈)이다. 톨레도는 1085년에, 코르도바는 1236년에, 세비야는 1248년에 카스티야에 함락된다. 그 뒤에는 나스르 왕조의 그라나다 왕국만 남았다가, ${M.YEARS.to}년 1월 2일에 항복한다. (경계는 위도의 띠로 그렸다. 움직임을 보여 주는 그림이지, 국경이 아니다.)</p>
      <p>이 단원의 두 작품은 모두 그 경계에서 나왔다. 알폰소 10세의 조카 돈 후안 마누엘은 ${M.LUCANOR.done}년에 <i>El conde Lucanor</i>를 완성했고, 그 Exemplo XXXV의 배경은 <i>moros</i> 사이다. 작자 미상의 “Romance de la pérdida de Alhama”는 그라나다 자체가 함락되기 십 년 전인 ${M.ALHAMA.taken}년에 카스티야에 빼앗긴 무슬림 마을을 애도한다.</p>
      <p>글을 읽을 수 있는 사람은 드물었다. 이야기는 목소리로 전해졌다. <i>juglares</i>(음유시인)가 소식, 서사시, 발라드를 노래하고 낭송하며 마을에서 마을로 다녔고, 글로 쓴 책조차 소리 내어 읽도록 만들어졌다. 그래서 이 단원에서는 반복, 후렴, 단순하고 강한 리듬이 그토록 중요하다. 그것들은 듣는 사람을 위한 기억 보조 장치다.</p>
      <p>CED는 이 단원에 약 ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} 수업 시간을 배정한다. 필수 작품마다 다섯 가지를 할 수 있어야 한다. 주제를 설명하고, 문학 용어와 그 효과를 찾아내고, 장르를 정의하고, 그것이 시대를 어떻게 반영하는지 말하고, 그것을 만든 맥락을 논의하는 것이다. 시험의 선택형 ${W.mcq}문항(듣기 ${W.listen}문항, 읽기 ${W.read}문항)과 자유 응답 ${W.frq}문항은 모두 이 다섯 가지를 섞어서 묻는다.</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "이베리아, 711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor와 그 틀", sub: "백작, 그의 조언자, 그리고 쉰한 편의 이야기",
    body: `
      <p class="lede"><i>El conde Lucanor</i>의 모든 이야기는 같은 틀 안에 있다. 젊은 백작 루카노르가 조언자 파트로니오에게 문제를 가져오면, 파트로니오가 이야기로 답한다.</p>
      <p>장르는 <i>exemplo</i>(현대 스페인어로는 <i>ejemplo</i>, 라틴어 <i>exemplum</i>에서 왔다)다. 교훈을 주려고 들려주는 짧은 이야기다. 이 책의 1부에는 그런 이야기가 ${M.LUCANOR.exemplos}편 들어 있다. 각 이야기는 같은 다섯 단계를 따르며, 그림은 이를 순서대로 보여 준다. 백작이 묻는다. 파트로니오가 이야기를 한다. 그것을 백작의 사정에 적용한다. 돈 후안이 “porque lo tovo por buen enxiemplo” 책에 쓰게 한다. 그리고 교훈(<i>la moraleja</i>)을 요약하는 두 줄의 시를 덧붙인다.</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>이야기 속의 이야기는 <i>metacuento</i>(틀 이야기, 또는 이야기 속 이야기)다. 틀은 우리가 안쪽 이야기를 읽는 방식을 바꾼다. Exemplo XXXV는 그 자체를 위해 들려주는 것이 아니다. 한 권력자가 다른 권력자에게 하인의 결혼에 대해 하는 조언이며, 교훈을 “todos los omnes que ovierdes a fazer”(당신이 상대하는 모든 사람)로 넓히면서 끝난다.</p>
      <p>중세 철자에 주목하자. <i>hablaba</i> 대신 <i>fablava</i>, <i>y</i> 대신 <i>et</i>, <i>mujer</i> 대신 <i>muger</i>, <i>dijo</i> 대신 <i>dixo</i>다. 대부분의 수업용 판본은 이를 현대화하므로, 시험에는 “un mozo que casó con una mujer muy fuerte y muy brava”라고 인쇄될 수도 있다. 어느 쪽이든 틀, 대화, 맺음 시구가 이 작품을 알려 준다.</p>
      ${essay("돈 후안 마누엘은 각 exemplo를 귀족에게 하는 조언으로 틀을 짠다. 그래서 이야기는 언제나 통치의 도구다. 사람을 읽는 법, 그리고 그들에게 행동하는 법.")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "틀과 그 안의 이야기",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV: 첫날밤", sub: "개, 고양이, 말, 그리고 순종하는 아내",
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
    fig: "네 번째 명령 이전의 세 명령",
  },
  {
    kicker: "1.B", title: "권력, 결혼, 그리고 moro의 배경", sub: "이 exemplo가 가르치는 것, 그리고 지금 읽는 법",
    body: `
      <p class="lede">교훈은 “남자는 아내를 다스려야 한다”라기보다 “처음부터 자신이 누구인지 보여 주라”에 가깝다. 이야기는 같은 수법을 너무 늦게 써 보는 두 번째 남편으로 이를 증명한다.</p>
      <p>며칠 뒤 장인이 사위를 따라 하며 수탉을 죽인다. 그의 아내는 감동하지 않는다.</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>그림은 두 결혼을 두 개의 저울에 올린다. 젊은 남자의 저울은 첫날밤에 그의 쪽으로 기운다. 장인의 저울은 움직이지 않는다. 그 순간이 이미 지났기 때문이다. 돈 후안의 시구가 교훈을 밝힌다.</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CED는 이 작품을 <b>las relaciones de poder</b>(권력 관계), <b>el machismo</b>, <b>las sociedades en contacto</b> 아래에 둔다. 권력: 교훈은 권위에 관한 것이며, 파트로니오는 이를 백작이 상대하는 모든 사람을 어떻게 대해야 하는지로 확장한다. <i>Machismo</i>: “문제”는 억세고 사나운 여자이고, 행복한 결말은 그녀의 공포와 순종이다. 현대의 독자는 이를 곧바로 지적하면서도 텍스트가 무엇을 가치 있게 여기는지 설명할 수 있다. 접촉하는 사회들: 그리스도교 귀족이 무슬림 사이에서 좋은 행실에 관한 이야기, “un omne bueno que era moro”를 지어 놓고 그들의 관습(혼례 만찬)을 존중하며 다룬다. 이 책은 라틴어뿐 아니라 아랍과 동방의 이야기 모음에서도 소재를 가져온다.</p>
      <p>장르 면에서의 친척은 <i>fábula</i>(우화)와 exemplum이다. CED의 비교 대상은 이솝의 “토끼와 거북이”(“La tortuga y la liebre”)다. 둘 다 교훈이 명시된 짧은 서사이지만, 이솝에서는 동물이 행위자인 반면 여기서 동물은 희생자일 뿐이고 행위자는 사람이다. 셰익스피어의 <i>말괄량이 길들이기</i>는 몇 세기 뒤에 비슷한 이야기를 들려준다.</p>
      ${essay("“tarde” 죽은 수탉은 폭력에 관한 이야기를 타이밍에 관한 교훈으로 바꾼다. 돈 후안 마누엘에게 권위는 첫 만남에서 정해진다.")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "너무 늦다: 두 번째 저울",
  },
  {
    kicker: "2.C", title: "romancero", sub: "여덟 음절, 하나의 유운, 후렴",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "여덟 음절, á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "패배한 쪽에서 들려주는 상실",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("후렴은 시가 진행될수록 무거워진다. 처음에는 소식을 들은 왕의 외침이고, 마지막에는 온 왕국이 알하마를 따라가리라는 alfaquí의 판결의 메아리다.")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "왕의 행차, 그리고 판결",
  },
  {
    kicker: "4.B", title: "같은 상실을 그린 그림, 그리고 오백 년 뒤의 형식", sub: "프라디야, 1882; 로르카, 1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `페데리코 가르시아 로르카, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i>(${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "텍스트, 미술, 그리고 되살아난 형식",
  },
  {
    kicker: "5.B", title: "단답형: 텍스트 설명", sub: "작가와 시기, 주제, 작품 전체",
    body: `
      <p class="lede">자유 응답 1번은 필수 작품의 발췌문을 제목과 작가 없이 인쇄하고, 과정의 주제 하나를 제시하며, 스페인어로 한 문단을 쓰는 데 약 ${W.q1Min}분을 준다. ${W.q1Pts}점 만점이며 내용 1–3점, 언어 1–3점이다.</p>
      <p>문제는 정해진 형식이다. <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>주제가 <b>las relaciones de poder</b>라고 하자. 그림은 발췌문에서 근거 세 가지를, 단계마다 하나씩 뽑는다.</p>
      <p><b>1. 작가와 시기.</b> 철자(<i>muger</i>, <i>fazer</i>, <i>et</i>), 복종을 얻으려고 동물을 죽이는 남편, 그리고 “dende a pocos días”라는 표현은 젊은 남자와 사나운 아내의 exemplo, 곧 돈 후안 마누엘의 <i>El conde Lucanor</i>, la Edad Media(siglo XIV)임을 알려 준다. 내용에서 3점을 받으려면 시기가 맞아야 하며, 작가는 빠져도 된다.</p>
      <p><b>2. 발췌문 속의 주제.</b> 집안에서의 권력은 단번에 얻어진다. 아내는 그날부터 “muy bien mandada”이고, 장인의 수탉은 “ya bien nos conosçemos” 때문에 실패한다.</p>
      <p><b>3. 작품 전체.</b> 바깥으로 연결해 보자. 틀은 이야기를 백작이 모든 사람을 어떻게 대해야 하는지에 대한 조언으로 바꾸고, 맺음 시구가 그것을 말한다.</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>언어는 내용만큼 중요하다. 문학 분석을 위한 다양한 어휘(<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), 정확한 동사 시제와 악센트.</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "근거에서 문단으로",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "종이 부조로 만든 이베리아 반도: 스페인과 포르투갈.", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "8세기에 걸쳐 남쪽으로 커진 북쪽의 그리스도교 왕국들(레콩키스타).", facts: () => [["톨레도", '1085'], ["세비야", '1248'], ["그라나다", '1492']] },
  andalus: { text: "무슬림 이베리아인 알안달루스: 8세기에는 반도의 거의 전부였고, 1248년 이후에는 그라나다 왕국뿐이다. 경계는 위도의 띠로 그렸으며, 그림이지 국경이 아니다.", facts: s => [['year', `${yearNow(s)}`], ['ends', `${M.YEARS.to}년 1월 2일`]] },
  cities: { text: "그리스도교도, 무슬림, 유대인이 나란히 살았고 주인이 바뀐 도시들.", facts: () => [["코르도바", "칼리프국의 수도"], ["그라나다", "마지막 무슬림 왕국"]] },
  time: { text: `연표, ${M.YEARS.from}–${M.YEARS.to}. 빨간 표시: El conde Lucanor(${M.LUCANOR.done})와 알하마의 함락(${M.ALHAMA.taken}).`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `돈 후안 마누엘(${M.LUCANOR.born}–${M.LUCANOR.died})이 ${M.LUCANOR.done}년에 완성한 El conde Lucanor.`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "틀: 루카노르 백작이 조언을 구하고, 그의 조언자 파트로니오가 이야기로 답한다.", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "exemplo: 틀 안의 이야기(metacuento).", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "돈 후안의 맺음 시구, 이야기의 교훈.", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "혼례 첫날밤의 젊은 남자의 집. moros의 관습에 따라 가족들은 아침까지 부부만 남겨 둔다.", facts: () => [["그들은 예상한다", "그가 죽어 있을 것을"]] },
  mozo: { text: "젊은 남자: 착하고 유능하지만 가난하다. 그가 결혼을 택하고 그날 밤을 계획한다.", facts: () => [["그가 죽이는 것", "개, 고양이, 하나뿐인 말"]] },
  mujer: { text: "아내: “세상에서 가장 억세고 사나운 것”, 밤새 말이 없다가 그 뒤로는 순종한다.", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "그에게 물을 가져다준다" : "지켜보며 아무 말도 하지 않는다"]] },
  animales: { text: "세 마리 동물, 저마다 손 씻을 물을 가져오라는 명령을 받고 따르지 않아 죽는다.", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "점층(gradación): 명령과 살해가 갈수록 심해진다. 네 번째 명령, 아내에게 하는 명령이 나머지 셋이 존재한 이유다.", facts: s => [["내려진 명령", `4개 중 ${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)}개`]] },
  sala: { text: "나란히 놓은 두 결혼: 사위의 결혼과 장인의 결혼.", facts: () => [['moral', "처음부터 자신이 누구인지 보여 주라"]] },
  yerno: { text: "젊은 남자는 첫날밤에 권위를 보이고, 집안의 저울은 그의 쪽으로 기운다.", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "장인이 그를 따라 하며 수탉을 죽인다. 아무것도 달라지지 않는다. “ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "수탉: 말을 작고 늦게 흉내 낸 것.", facts: () => [["그의 아내", "“tarde vos acordastes”"]] },
  versos: { text: "로만세의 첫머리 행들, 음절 하나에 블록 하나씩(sinalefa는 이어서), 강세 음절은 높이 솟아 있다.", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares: 마지막 강세부터 á-a. 후렴도 이를 지킨다.", facts: () => [["짝수 행", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "평면도로 본 그라나다(축척 아님): 엘비라 문과 비바람블라 문, 사카틴, 알람브라 언덕.", facts: () => [["행차", M.RIDE.join(' → ')]] },
  alhambra: { text: "알람브라, 나스르 왕조의 궁전 요새. 왕이 이곳에서 나팔과 전쟁 북을 울리게 한다.", facts: () => [["그가 명령한다", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "그라나다의 무어인 왕(역사적으로는 물레이 하센). 그는 편지를 태우고 전령을 죽인다.", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `소식을 담은 편지: 남서쪽으로 약 ${M.ALHAMA.km} km 떨어진 알하마가 함락되었다(${M.ALHAMA.taken}).`, facts: () => [['he', "그것을 태운다"]] },
  moros: { text: "베가와 그라나다의 무어인들이 부름에 모이고, 한 늙은 무어인이 이유를 묻는다.", facts: () => [["그가 묻는다", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "이슬람 법학자인 alfaquí: 그는 왕이 아벤세라헤스 일족을 죽인 것을 탓하고 그라나다의 상실을 예언한다.", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "지면 위의 로만세. 빨강: 후렴.", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title}(${M.PRADILLA.year}): 보아브딜(파랑)이 그라나다를 이사벨과 페르난도와 그 궁정(빨강)에게 넘기러 말을 타고 나온다.`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `로르카의 “Prendimiento de Antoñito el Camborio”(${M.LORCA.book}, ${M.LORCA.year}): octosílabo, 짝수 행의 유운 ó-o.`, facts: () => [['form', 'romance']] },
  fragmento: { text: "시험에 나올 법한 형태로, 제목과 작가 없이 인쇄한 Exemplo XXXV의 끝부분.", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "문단의 세 단계: 작가와 시기를 밝히고, 발췌문 속의 주제를 설명하고, 이를 작품 전체와 연결한다.", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `스페인어로 쓰는 한 문단: ${W.q1Pts}점(내용 3, 언어 3).`, facts: () => [['time', `약 ${W.q1Min}분`]] },
};
