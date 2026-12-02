// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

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
    kicker: "Capítulo 1", title: "La época medieval", sub: "moldura, fábulas e baladas de fronteira",
    body: `
      <p class="lede">Por quase oito séculos, de ${M.YEARS.from} a ${M.YEARS.to}, a Península Ibérica foi dividida, e disputada, por cristãos, muçulmanos e judeus. Sua primeira literatura em espanhol cresceu nessa fronteira.</p>
      <p>A figura roda o relógio de ${M.YEARS.from}, quando exércitos muçulmanos cruzaram do Norte da África, até ${M.YEARS.to}. A terra azul é <i>al-Ándalus</i>, a Ibéria muçulmana; a vermelha são os reinos cristãos do norte (Astúrias, depois Leão, Castela, Navarra, Aragão e Portugal) avançando para o sul. Toledo cai para Castela em 1085, Córdoba em 1236, Sevilha em 1248. Depois disso resta apenas o reino nasrida de Granada, até se render em 2 de janeiro de ${M.YEARS.to}. (A fronteira é desenhada como uma faixa de latitude: uma imagem do movimento, não uma divisa.)</p>
      <p>As duas obras desta unidade vêm dessa fronteira. Don Juan Manuel, sobrinho do rei Afonso X, terminou <i>El conde Lucanor</i> em ${M.LUCANOR.done}; seu Exemplo XXXV se passa entre <i>moros</i>. O anônimo “Romance de la pérdida de Alhama” lamenta uma cidade muçulmana perdida para Castela em ${M.ALHAMA.taken}, dez anos antes da própria Granada.</p>
      <p>Poucas pessoas sabiam ler. As histórias viajavam pela voz: os <i>juglares</i> (menestréis) cantavam e recitavam notícias, epopeias e baladas de cidade em cidade, e mesmo os livros escritos eram feitos para serem lidos em voz alta. Por isso a repetição, os refrões e o ritmo simples e forte importam tanto nesta unidade: são auxílios de memória para os ouvintes.</p>
      <p>O CED dá a esta unidade cerca de ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} aulas. Para cada obra obrigatória você deve saber fazer cinco coisas: explicar seus temas, identificar seus termos literários e seu efeito, definir seu gênero, dizer como ela reflete sua época e discutir os contextos que a moldaram. Na prova, as ${W.mcq} questões de múltipla escolha (${W.listen} de compreensão oral, ${W.read} de leitura) e as ${W.frq} questões discursivas pedem alguma combinação desses cinco.</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "Ibéria, 711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor e sua moldura", sub: "um conde, seu conselheiro e cinquenta e uma histórias",
    body: `
      <p class="lede">Toda história de <i>El conde Lucanor</i> está dentro da mesma moldura: o jovem conde Lucanor leva um problema a seu conselheiro Patronio, e Patronio responde com uma história.</p>
      <p>O gênero é o <i>exemplo</i> (em espanhol moderno <i>ejemplo</i>, do latim <i>exemplum</i>): um conto curto contado para ensinar uma lição. A primeira parte do livro reúne ${M.LUCANOR.exemplos} deles. Cada um segue os mesmos cinco passos, que a figura percorre em ordem: o conde pergunta; Patronio conta uma história; aplica-a ao caso do conde; Don Juan, “porque lo tovo por buen enxiemplo”, manda escrevê-la no livro; e acrescenta dois versos que resumem a moral (<i>la moraleja</i>).</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>Uma história dentro de uma história é um <i>metacuento</i> (um conto-moldura, ou conto dentro de um conto). A moldura muda como lemos a história interna. O Exemplo XXXV não é contado por si mesmo: é um conselho de um homem poderoso a outro sobre o casamento de um criado, e termina ampliando a lição para “todos los omnes que ovierdes a fazer” (todas as pessoas com quem você lida).</p>
      <p>Repare na grafia medieval: <i>fablava</i> por <i>hablaba</i>, <i>et</i> por <i>y</i>, <i>muger</i> por <i>mujer</i>, <i>dixo</i> por <i>dijo</i>. A maioria das edições escolares a moderniza, então a prova pode imprimir “un mozo que casó con una mujer muy fuerte y muy brava”. De um jeito ou de outro, a moldura, o diálogo e os versos finais identificam a obra.</p>
      ${essay("Don Juan Manuel apresenta cada exemplo como conselho a um nobre, então a história é sempre uma ferramenta de governo: como ler as pessoas e como agir sobre elas.")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "A moldura e a história dentro dela",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV: a noite de núpcias", sub: "um cão, um gato, um cavalo e uma esposa que obedece",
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
    fig: "Três ordens antes da quarta",
  },
  {
    kicker: "1.B", title: "Poder, casamento e um cenário de moros", sub: "o que o exemplo ensina, e como lê-lo hoje",
    body: `
      <p class="lede">A moral não é tanto “os homens devem mandar nas esposas” quanto “mostre quem você é desde o começo”. A história prova isso com um segundo marido que tenta o mesmo truque tarde demais.</p>
      <p>Poucos dias depois o sogro imita o genro e mata um galo. A esposa dele não se impressiona:</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>A figura põe os dois casamentos em duas balanças. A do rapaz pende a seu favor na primeira noite. A do sogro não se move, porque o momento passou. Os versos de Don Juan declaram a lição:</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>O CED lista esta obra em <b>las relaciones de poder</b> (relações de poder), <b>el machismo</b> e <b>las sociedades en contacto</b> (sociedades em contato). Poder: a lição é sobre autoridade, e Patronio a estende a como o conde deve tratar todos com quem lida. <i>Machismo</i>: o “problema” é uma mulher forte e brava, e o final feliz é o terror e a obediência dela. Um leitor moderno pode dizer isso com todas as letras e ainda explicar o que o texto valoriza. Sociedades em contato: um nobre cristão ambienta um conto de boa conduta entre muçulmanos, “un omne bueno que era moro”, e trata seus costumes (o jantar de núpcias) com respeito. O livro se vale de coletâneas de histórias árabes e orientais, além das latinas.</p>
      <p>Seus parentes de gênero são a <i>fábula</i> e o exemplum. A comparação do CED é “A tartaruga e a lebre”, de Esopo (“La tortuga y la liebre”): ambas são narrativas curtas com moral declarada, mas os atores de Esopo são animais, enquanto aqui os animais são só vítimas e os atores são pessoas. <i>A Megera Domada</i>, de Shakespeare, conta uma história parecida séculos depois.</p>
      ${essay("O galo, morto “tarde”, transforma uma história sobre violência numa lição sobre momento certo: a autoridade, para Don Juan Manuel, se fixa no primeiro encontro.")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "Tarde demais: a segunda balança",
  },
  {
    kicker: "2.C", title: "O romanceiro", sub: "oito sílabas, uma assonância, um refrão",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "Oito sílabas, á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "a perda contada pelo lado de quem perde",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("O refrão fica mais pesado à medida que o poema avança: primeiro o grito do rei ao saber da notícia, no fim um eco do veredito do alfaquí de que o reino inteiro seguirá Alhama.")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "A cavalgada do rei e o veredito",
  },
  {
    kicker: "4.B", title: "A mesma perda em tinta, e a forma cinco séculos depois", sub: "Pradilla, 1882; Lorca, 1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i> (${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "Texto, arte e a forma renovada",
  },
  {
    kicker: "5.B", title: "A resposta curta: explicação de texto", sub: "autor e período, o tema, a obra inteira",
    body: `
      <p class="lede">A questão discursiva 1 imprime um trecho de uma obra obrigatória sem título nem autor, indica um tema do curso e dá cerca de ${W.q1Min} minutos para um parágrafo em espanhol. Vale ${W.q1Pts} pontos: conteúdo 1–3 e linguagem 1–3.</p>
      <p>O enunciado tem uma forma fixa: <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>Digamos que o tema é <b>las relaciones de poder</b>. A figura tira três evidências do trecho, uma para cada passo:</p>
      <p><b>1. Autor e período.</b> A grafia (<i>muger</i>, <i>fazer</i>, <i>et</i>), o marido que mata animais para ser obedecido e a expressão “dende a pocos días” indicam o exemplo do rapaz e da esposa brava: Don Juan Manuel, <i>El conde Lucanor</i>, la Edad Media (siglo XIV). Para tirar 3 em conteúdo é preciso acertar o período; o autor pode faltar.</p>
      <p><b>2. O tema no trecho.</b> O poder na casa se ganha de uma vez por todas: a esposa é “muy bien mandada” a partir daquele dia; o galo do sogro fracassa porque “ya bien nos conosçemos”.</p>
      <p><b>3. A obra inteira.</b> Ligue para fora: a moldura transforma a história em conselho ao conde sobre como lidar com todos, e os versos finais o declaram.</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>A linguagem conta tanto quanto o conteúdo: vocabulário variado para a análise literária (<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), tempos verbais e acentos corretos.</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "Evidência em parágrafo",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "A Península Ibérica em relevo de papel: Espanha e Portugal.", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "Os reinos cristãos do norte, crescendo para o sul ao longo de oito séculos (a Reconquista).", facts: () => [["Toledo", '1085'], ["Sevilha", '1248'], ["Granada", '1492']] },
  andalus: { text: "Al-Andalus, a Ibéria muçulmana: quase toda a península no século VIII; depois de 1248, só o reino de Granada. A fronteira é desenhada como uma faixa de latitude: uma imagem, não uma divisa.", facts: s => [['year', `${yearNow(s)}`], ['ends', `2 de janeiro de ${M.YEARS.to}`]] },
  cities: { text: "Cidades onde cristãos, muçulmanos e judeus viviam lado a lado, e que mudaram de mãos.", facts: () => [["Córdoba", "a capital do califado"], ["Granada", "o último reino muçulmano"]] },
  time: { text: `A linha do tempo, ${M.YEARS.from}–${M.YEARS.to}; marcas vermelhas: El conde Lucanor (${M.LUCANOR.done}) e a queda de Alhama (${M.ALHAMA.taken}).`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor, terminado por Don Juan Manuel (${M.LUCANOR.born}–${M.LUCANOR.died}) em ${M.LUCANOR.done}.`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "A moldura: o conde Lucanor pede conselho; seu conselheiro Patronio responde com uma história.", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "O exemplo: a história dentro da moldura (um metacuento).", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "Os versos finais de Don Juan, a moral da história.", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "A casa do rapaz na noite de núpcias. Pelo costume dos moros, as famílias deixam o casal sozinho até de manhã.", facts: () => [["eles esperam", "encontrá-lo morto"]] },
  mozo: { text: "O rapaz: bom e capaz, mas pobre. Ele escolhe o casamento e planeja a noite.", facts: () => [["ele mata", "o cão, o gato, seu único cavalo"]] },
  mujer: { text: "A esposa: a “coisa mais forte e mais brava do mundo”, calada a noite toda, obediente depois.", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "lhe dá água" : "observa, não diz nada"]] },
  animales: { text: "Os três animais, cada um mandado trazer água para as mãos dele, cada um morto por não obedecer.", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "A escalada (gradación): cada ordem e cada morte pior que a anterior; a quarta ordem, à esposa, é aquela para a qual as outras serviram.", facts: s => [["ordens dadas", `${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)} de 4`]] },
  sala: { text: "Dois casamentos lado a lado: o do genro e o do sogro.", facts: () => [['moral', "mostre quem você é desde o começo"]] },
  yerno: { text: "O rapaz mostra sua autoridade na primeira noite, e a balança da casa pende a seu favor.", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "O sogro o imita e mata um galo. Nada muda: “ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "Um galo: uma imitação pequena e tardia do cavalo.", facts: () => [["sua esposa", "“tarde vos acordastes”"]] },
  versos: { text: "Os primeiros versos do romance, um bloco por sílaba (sinalefas unidas), com as sílabas tônicas elevadas.", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares: á-a, a partir do último acento. O refrão também a mantém.", facts: () => [["versos pares", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "Granada como planta (fora de escala): as portas de Elvira e Vivarambla, o Zacatín, a colina da Alhambra.", facts: () => [["a cavalgada", M.RIDE.join(' → ')]] },
  alhambra: { text: "A Alhambra, o palácio-fortaleza nasrida, onde o rei manda soar as trombetas e os tambores de guerra.", facts: () => [["ele ordena", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "O rei mouro de Granada (historicamente Muley Hacén). Ele queima as cartas e mata o mensageiro.", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `As cartas com a notícia: Alhama, a cerca de ${M.ALHAMA.km} km a sudoeste, foi tomada (${M.ALHAMA.taken}).`, facts: () => [['he', "as queima"]] },
  moros: { text: "Os mouros da Vega e de Granada se reúnem ao chamado, e um velho mouro pergunta por quê.", facts: () => [["ele pergunta", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "O alfaquí, um especialista em lei islâmica: culpa o rei pela morte dos Abencerrajes e prevê a perda de Granada.", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "O romance na página; vermelho: o refrão.", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title} (${M.PRADILLA.year}): Boabdil (azul) sai para entregar Granada a Isabel e Fernando e à corte deles (vermelho).`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `“Prendimiento de Antoñito el Camborio”, de Lorca (${M.LORCA.book}, ${M.LORCA.year}): octosílabos, assonância ó-o nos versos pares.`, facts: () => [['form', 'romance']] },
  fragmento: { text: "O fim do Exemplo XXXV, como a prova poderia imprimir, sem título nem autor.", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "Os três passos do parágrafo: identificar autor e período; explicar o tema no trecho; ligá-lo à obra inteira.", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `Um parágrafo em espanhol: ${W.q1Pts} pontos (conteúdo 3, linguagem 3).`, facts: () => [['time', `cerca de ${W.q1Min} min`]] },
};
