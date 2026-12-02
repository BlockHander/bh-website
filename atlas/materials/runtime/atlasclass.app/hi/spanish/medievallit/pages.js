// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Both required works are public domain and quoted from es.wikisource (URLs
// beside them); El conde Lucanor in its medieval spelling as the manuscript edition prints it.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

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
    kicker: "अध्याय 1", title: "La época medieval", sub: "फ़्रेम, नीति-कथाएँ और सीमांत गीत-कथाएँ",
    body: `
      <p class="lede">लगभग आठ सदियों तक, ${M.YEARS.from} से ${M.YEARS.to} तक, इबेरियाई प्रायद्वीप ईसाइयों, मुसलमानों और यहूदियों के बीच साझा था, और उस पर लड़ाइयाँ होती रहीं। स्पेनिश में इसका पहला साहित्य उसी सीमांत पर पनपा।</p>
      <p>आकृति घड़ी चलाती है, ${M.YEARS.from} से, जब मुस्लिम सेनाओं ने उत्तरी अफ़्रीका से पार किया, ${M.YEARS.to} तक। नीली ज़मीन <i>al-Ándalus</i> है, मुस्लिम इबेरिया; लाल उत्तर के ईसाई राज्य हैं (अस्तूरियास, फिर लेओन, कस्तीया, नवारा, आरागोन और पुर्तगाल) जैसे-जैसे वे दक्षिण की ओर बढ़ते हैं। तोलेदो 1085 में कस्तीया के हाथ आता है, कोर्दोबा 1236 में, सेविया 1248 में। उसके बाद केवल ग्रानादा का नस्री राज्य बचता है, जब तक वह 2 जनवरी ${M.YEARS.to} को आत्मसमर्पण नहीं कर देता। (सीमांत को अक्षांश की एक पट्टी के रूप में खींचा गया है: आंदोलन का चित्र, कोई सीमा-रेखा नहीं।)</p>
      <p>इस इकाई की दोनों कृतियाँ उसी सीमांत से आती हैं। दोन ख़ुआन मानुएल, राजा आल्फ़ोन्सो X के भतीजे, ने ${M.LUCANOR.done} में <i>El conde Lucanor</i> पूरी की; उसका Exemplo XXXV <i>moros</i> के बीच घटित होता है। अज्ञात कवि का “Romance de la pérdida de Alhama” ${M.ALHAMA.taken} में कस्तीया के हाथ गए एक मुस्लिम क़स्बे का शोक मनाता है, ग्रानादा के अपने पतन से दस साल पहले।</p>
      <p>कम लोग पढ़ सकते थे। कहानियाँ आवाज़ के सहारे चलती थीं: <i>juglares</i> (चारण) समाचार, महाकाव्य और गीत-कथाएँ गाते और सुनाते हुए क़स्बे-क़स्बे घूमते थे, और लिखित पुस्तकें भी ज़ोर से पढ़े जाने के लिए बनाई जाती थीं। इसीलिए इस इकाई में दोहराव, टेक और सरल, सशक्त लय इतने महत्त्वपूर्ण हैं: वे श्रोताओं के लिए स्मरण-सहायक हैं।</p>
      <p>CED इस इकाई को लगभग ${M.CLASS_PERIODS[0]}–${M.CLASS_PERIODS[1]} कक्षा-अवधियाँ देता है। हर अनिवार्य कृति के लिए आपको पाँच काम कर पाने चाहिए: उसके विषय समझाना, उसके साहित्यिक पद और उनका प्रभाव पहचानना, उसकी विधा परिभाषित करना, बताना कि वह अपने काल को कैसे प्रतिबिंबित करती है, और उन संदर्भों की चर्चा करना जिन्होंने उसे गढ़ा। परीक्षा में ${W.mcq} बहुविकल्पीय प्रश्न (${W.listen} श्रवण, ${W.read} पठन) और ${W.frq} मुक्त-उत्तर प्रश्न इन्हीं पाँचों के किसी मेल की माँग करते हैं।</p>`,
    cam: { target: [ST.iberia, 0, 1.5], az: 0, el: 56, dist: 44 }, lit: 'andalus', look: {}, scene: 'iberia',
    fig: "इबेरिया, 711–1492",
  },
  {
    kicker: "2.C", title: "El conde Lucanor और उसका फ़्रेम", sub: "एक काउंट, उसका सलाहकार, और इक्यावन कहानियाँ",
    body: `
      <p class="lede"><i>El conde Lucanor</i> की हर कहानी एक ही फ़्रेम के भीतर बैठती है: युवा काउंट लुकानोर अपने सलाहकार पात्रोनियो के पास एक समस्या लाता है, और पात्रोनियो एक कहानी से उत्तर देता है।</p>
      <p>विधा <i>exemplo</i> है (आधुनिक स्पेनिश में <i>ejemplo</i>, लैटिन <i>exemplum</i> से): सीख देने के लिए सुनाई गई एक छोटी कथा। पुस्तक के पहले भाग में ऐसी ${M.LUCANOR.exemplos} हैं। हर एक उन्हीं पाँच चरणों पर चलती है, जिन्हें आकृति क्रम से चलाती है: काउंट पूछता है; पात्रोनियो एक कहानी सुनाता है; वह उसे काउंट के मामले पर लागू करता है; दोन ख़ुआन, “porque lo tovo por buen enxiemplo”, उसे पुस्तक में लिखवाता है; और वह नीति (<i>la moraleja</i>) का सार देती पद्य की दो पंक्तियाँ जोड़ता है।</p>
      ${''}${prose([
        "Otra vez fablava el conde Lucanor con Patronio, et díxole:",
        "—Patronio, un mío criado me dixo quel’ traían cassamiento con una muger muy rica et aun, que es más onrada que él, et que es el casamiento muy bueno para él, sinon por un enbargo que ý ha, et el enbargo es éste: díxome quel’ dixeran que aquella muger que era la más fuerte et más brava cosa del mundo."],
        SRC_LUCANOR)}
      <p>कहानी के भीतर की कहानी <i>metacuento</i> (फ़्रेम कथा, या कथा के भीतर कथा) होती है। फ़्रेम बदल देता है कि हम भीतरी कहानी को कैसे पढ़ते हैं। Exemplo XXXV अपने आप में नहीं सुनाया गया: यह एक शक्तिशाली व्यक्ति की दूसरे को एक सेवक के विवाह के बारे में सलाह है, और वह सीख को “todos los omnes que ovierdes a fazer” (वे सब लोग जिनसे आपका सरोकार हो) तक फैलाकर समाप्त होता है।</p>
      <p>मध्यकालीन वर्तनी पर ध्यान दीजिए: <i>hablaba</i> के लिए <i>fablava</i>, <i>y</i> के लिए <i>et</i>, <i>mujer</i> के लिए <i>muger</i>, <i>dijo</i> के लिए <i>dixo</i>। अधिकतर कक्षा-संस्करण उसे आधुनिक कर देते हैं, इसलिए परीक्षा में “un mozo que casó con una mujer muy fuerte y muy brava” छपा हो सकता है। किसी भी रूप में, फ़्रेम, संवाद और समापन-पद्य कृति की पहचान कराते हैं।</p>
      ${essay("दोन ख़ुआन मानुएल हर exemplo को किसी सामंत के लिए परामर्श के रूप में गढ़ता है, इसलिए कहानी हमेशा शासन का औज़ार है: लोगों को कैसे पढ़ें और उन पर कैसे कार्य करें।")}`,
    cam: { target: [ST.frame, 1.4, 0], az: -8, el: 24, dist: 46 }, lit: 'exemplo', look: {}, scene: 'frame',
    fig: "फ़्रेम और उसके भीतर की कहानी",
  },
  {
    kicker: "1.A", title: "Exemplo XXXV: सुहागरात", sub: "एक कुत्ता, एक बिल्ली, एक घोड़ा, और आज्ञा मानने वाली एक पत्नी",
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
    fig: "चौथे से पहले तीन हुक्म",
  },
  {
    kicker: "1.B", title: "सत्ता, विवाह और एक moro पृष्ठभूमि", sub: "exemplo क्या सिखाता है, और उसे आज कैसे पढ़ें",
    body: `
      <p class="lede">नीति “पुरुषों को अपनी पत्नियों पर शासन करना चाहिए” से अधिक यह है कि “शुरू में ही दिखा दो कि तुम कौन हो”। कहानी इसे एक दूसरे पति से सिद्ध करती है जो वही चाल बहुत देर से आज़माता है।</p>
      <p>कुछ दिन बाद ससुर अपने दामाद की नक़ल करता है और एक मुर्ग़े को मार डालता है। उसकी पत्नी प्रभावित नहीं होती:</p>
      ${prose(["—A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>आकृति दोनों विवाहों को दो तराज़ुओं पर रखती है। नौजवान का पलड़ा पहली रात ही उसकी ओर झुक जाता है। ससुर का नहीं हिलता, क्योंकि क्षण बीत चुका है। दोन ख़ुआन के पद्य सीख बताते हैं:</p>
      ${poem(["Si al comienço non muestras qui eres,", "nunca podrás después cuando quisieres."], SRC_LUCANOR)}
      <p>CED इस कृति को <b>las relaciones de poder</b> (सत्ता संबंध), <b>el machismo</b> और <b>las sociedades en contacto</b> के अंतर्गत रखता है। सत्ता: सीख अधिकार के बारे में है, और पात्रोनियो उसे इस तक बढ़ाता है कि काउंट को उन सबके साथ कैसा व्यवहार करना चाहिए जिनसे उसका सरोकार है। <i>Machismo</i>: “समस्या” एक प्रबल और उग्र स्त्री है, और सुखद अंत उसका भय और आज्ञापालन है। एक आधुनिक पाठक इसे सीधे नाम दे सकता है और फिर भी समझा सकता है कि पाठ किसे मूल्यवान मानता है। संपर्क में आए समाज: एक ईसाई सामंत अच्छे आचरण की कथा मुसलमानों के बीच रखता है, “un omne bueno que era moro”, और उनके रीति-रिवाज़ों (विवाह-भोज) का सम्मान करता है। पुस्तक लैटिन के साथ अरबी और पूर्वी कथा-संग्रहों से भी लेती है।</p>
      <p>इसकी विधागत संबंधी <i>fábula</i> (नीति-कथा) और exemplum हैं। CED की तुलना ईसप की “The Tortoise and the Hare” (“La tortuga y la liebre”) से है: दोनों एक स्पष्ट नीति वाली छोटी कथाएँ हैं, पर ईसप के पात्र पशु हैं, जबकि यहाँ पशु केवल पीड़ित हैं और पात्र लोग हैं। शेक्सपियर की <i>The Taming of the Shrew</i> सदियों बाद एक मिलती-जुलती कहानी कहती है।</p>
      ${essay("मुर्ग़ा, जो “tarde” मारा गया, हिंसा की कहानी को समय की सीख में बदल देता है: दोन ख़ुआन मानुएल के लिए अधिकार पहली मुठभेड़ में ही तय हो जाता है।")}`,
    cam: { target: [ST.power, 1.6, 0], az: -6, el: 18, dist: 46 }, lit: 'yerno', look: {}, scene: 'power',
    fig: "बहुत देर: दूसरा तराज़ू",
  },
  {
    kicker: "2.C", title: "Romancero", sub: "आठ अक्षर, एक स्वरानुप्रास, एक टेक",
    body: `
      <p class="lede">A <i>romance</i> (ballad) is a narrative poem of eight-syllable lines with one assonant rhyme in every even line. The <i>romances viejos</i> were sung in the fourteenth and fifteenth centuries and printed in the sixteenth.</p>
      <p><b>Counting syllables.</b> A Spanish verse counts to its last stressed syllable and adds one. Two vowels that meet across a word boundary merge into one syllable (<i>sinalefa</i>): “se el”, “de El”, “mi Al”. So “Paseábase el rey moro” is Pa-se-á-ba-<b>se el</b>-rey-<b>mo</b>-ro: the last stress falls on the seventh syllable, <i>mo</i>, and the line has eight. That is the <i>verso octosílabo</i>. (A line ending on a stressed syllable, <i>aguda</i>, counts one more; one ending in an <i>esdrújula</i>, one fewer.) The figure counts the opening lines block by block.</p>
      <p><b>Rhyme.</b> <i>Rima asonante en los versos pares</i>: only the vowels from the last stress on rhyme, and only in even lines. Gra<b>na</b>da, Viva<b>ram</b>bla, ga<b>na</b>da, ma<b>ta</b>ra, ca<b>bal</b>ga: every one is á-a, all the way through. Odd lines don’t rhyme at all (<i>versos sueltos</i>).</p>
      <p><b>Refrain.</b> An <i>estribillo</i> is a line that comes back. “¡Ay de mi Alhama!” returns after every four lines, ${M.ALHAMA.refrains} times in all, and it keeps the same á-a.</p>
      <p><b>Beginning in the middle.</b> Romances start <i>in medias res</i> and leave out what a listener can supply: we meet the king already pacing his city, with no account of the war.</p>
      <p>All of this is how an oral poem is built to be remembered and performed. When the CED asks you to “relate a text to its genre”, these are the features to name, and then to connect to meaning: the refrain turns a news report into a lament.</p>`,
    cam: { target: [ST.octo - 4.6, 0.8, 0], az: -4, el: 46, dist: 34 }, lit: 'rima', look: {}, scene: 'octo',
    fig: "आठ अक्षर, á-a",
  },
  {
    kicker: "1.D", title: "Romance de la pérdida de Alhama", sub: "हार का वृत्तांत, हारने वाले पक्ष से",
    body: `
      <p class="lede">In February ${M.ALHAMA.taken} Castilian troops took Alhama, a fortified town about ${M.ALHAMA.km} km south-west of Granada. The ballad imagines the news reaching the king of Granada, Muley Hacén. It is a <i>romance fronterizo</i> (a frontier ballad).</p>
      <p>${listen(ALHAMA.slice(0, 11).filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el romance", kind: 'reading', plays: 2 })}</p>
      ${''}${poem(ALHAMA, SRC_ALHAMA)}
      <p>Read for the <b>perspective</b>. A Christian audience sang this song about a Christian victory, yet the voice is wholly on the Moorish side: the ballad follows the king from the gate of Elvira to the Alhambra, gives the old Moor and the <i>alfaquí</i> (a scholar of Islamic law) their own words, and repeats the king’s grief, “¡Ay de mi Alhama!”, eleven times. The enemy is “cristianos de braveza”. The loss is shown as a human tragedy, not a triumph.</p>
      <p>Read for the <b>turn</b>. The king acts, but not wisely: he burns the letters and kills the messenger, as if the news could be destroyed with its bearer. The call to arms gathers his people, and then the alfaquí turns the poem: “Bien se te emplea, buen rey” (it serves you right). He blames the king’s own crimes, the killing of the Abencerrajes, “la flor de Granada”, and foretells the end: “que te pierdas tú y el reino, / y aquí se pierda Granada.” Written knowing that Granada fell in ${M.ALHAMA.fell}, the prophecy is <i>dramatic irony</i>.</p>
      <p>The CED’s terms for this poem are <i>in medias res</i>, <i>verso octosílabo</i>, <i>estribillo</i> and <i>rima asonante en los versos pares</i>; its themes, <b>las sociedades en contacto</b>, <b>las relaciones de poder</b> and <b>el imperialismo</b>.</p>
      ${essay("जैसे-जैसे कविता आगे बढ़ती है, टेक भारी होती जाती है: पहले समाचार पर राजा की चीख़, अंत में alfaquí के फ़ैसले की प्रतिध्वनि कि पूरा राज्य अलहामा के पीछे जाएगा।")}`,
    cam: { target: [ST.alhama + 0.4, 1.4, 0.4], az: -14, el: 34, dist: 54 }, lit: 'rey', look: {}, scene: 'alhama',
    fig: "राजा की सवारी, और फ़ैसला",
  },
  {
    kicker: "4.B", title: "वही हानि रंगों में, और पाँच सदी बाद का रूप", sub: "Pradilla, 1882; Lorca, 1928",
    body: `
      <p class="lede">The second short-answer question on the exam pairs an excerpt with a work of art. The CED suggests two companions for this romance: a painting of the same history, and a twentieth-century ballad in the same form.</p>
      <p><b>The painting.</b> ${M.PRADILLA.artist}’s <i>${M.PRADILLA.title}</i> (${M.PRADILLA.year}, oil on canvas, ${M.PRADILLA.where}) shows the end that the alfaquí predicts. Boabdil, the last Nasrid king, rides out from Granada with a small escort to surrender the city to Isabel and Fernando, who wait on horseback with their court and soldiers; the towers of the city stand behind. Painted in the nineteenth century as national history, it is a scene of Christian triumph, yet it gives the defeated king a central place, as the romance gives the losing side its voice.</p>
      <p>To compare a text and an artwork: name the shared theme (the loss of Granada; <b>las relaciones de poder</b>; <b>el imperialismo</b>); show how each work presents it (the romance through a voice, a refrain and a prophecy; the painting through composition, the two groups facing each other across the ground); then connect the theme to the text’s genre or period (an oral frontier ballad of the fifteenth century).</p>
      <p><b>The form, renewed.</b> Federico García Lorca’s <i>${M.LORCA.book}</i> (${M.LORCA.year}) uses the same octosílabos and even-line assonance (here ó-o) for modern ballads of Andalusian gypsies:</p>
      ${''}${poem(["Antonio Torres Heredia,", "hijo y nieto de Camborios,", "con una vara de mimbre", "va a Sevilla a ver los toros."], `Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>${M.LORCA.book}</i> (${M.LORCA.year})`)}
      <p>Count it: An-to-nio-To-rres-He-<b>re</b>-dia, eight; Cam-<b>bo</b>-rios and <b>to</b>-ros rhyme ó-o in the even lines. Lorca keeps the old form’s <i>in medias res</i> opening and its spare narration, and adds a poetic voice of startling images (“Moreno de verde luna”). Chapter 6 reads the whole poem.</p>`,
    cam: { target: [ST.compare + 0.6, 2.2, 0], az: -4, el: 12, dist: 52 }, lit: 'pradilla', look: {}, scene: 'compare',
    fig: "पाठ, कला, और नवीकृत रूप",
  },
  {
    kicker: "5.B", title: "लघु उत्तर: पाठ की व्याख्या", sub: "लेखक और काल, विषय, पूरी कृति",
    body: `
      <p class="lede">मुक्त-उत्तर प्रश्न 1 एक अनिवार्य कृति का अंश बिना शीर्षक या लेखक के छापता है, पाठ्यक्रम का एक विषय बताता है, और स्पेनिश में एक अनुच्छेद के लिए आपको लगभग ${W.q1Min} मिनट देता है। इसके ${W.q1Pts} अंक हैं: विषयवस्तु 1–3 और भाषा 1–3।</p>
      <p>प्रश्न का एक निश्चित रूप होता है: <i>Lee el fragmento. Luego, en un párrafo, identifica el autor y el período de la obra a la que pertenece el fragmento. Luego explica el desarrollo del tema de … en el fragmento en relación con la obra completa.</i></p>
      ${prose(["Et daquel día adelante, fue aquella su muger muy bien mandada et ovieron muy buena bida.", "Et dende a pocos días, su suegro quiso fazer assí como fiziera su yerno, et por aquella manera mató un gallo, et díxole su muger: —A la fe, don fulán, tarde vos acordastes, ca ya non vos valdría nada si matássedes çient cavallos: que ante lo oviérades a començar, ca ya bien nos conosçemos."], SRC_LUCANOR)}
      <p>मान लीजिए विषय <b>las relaciones de poder</b> है। आकृति अंश से तीन प्रमाण लेती है, हर चरण के लिए एक:</p>
      <p><b>1. लेखक और काल।</b> वर्तनी (<i>muger</i>, <i>fazer</i>, <i>et</i>), वह पति जो आज्ञापालन के लिए पशुओं को मारता है और टेक “dende a pocos días” नौजवान और साहसी पत्नी के exemplo को पहचानते हैं: Don Juan Manuel, <i>El conde Lucanor</i>, la Edad Media (siglo XIV)। विषयवस्तु में 3 के लिए काल सही होना चाहिए; लेखक छूट सकता है।</p>
      <p><b>2. अंश में विषय।</b> घर में सत्ता एक बार में और हमेशा के लिए जीती जाती है: पत्नी उस दिन से “muy bien mandada” है; ससुर का मुर्ग़ा इसलिए विफल होता है क्योंकि “ya bien nos conosçemos”।</p>
      <p><b>3. पूरी कृति।</b> इसे बाहर की ओर जोड़िए: फ़्रेम कहानी को काउंट के लिए इस सलाह में बदल देता है कि सबके साथ कैसे व्यवहार करे, और समापन-पद्य उसे कहते हैं।</p>
      ${essay("Este fragmento pertenece a <i>El conde Lucanor</i> de Don Juan Manuel, obra de la Edad Media (siglo XIV). En él se desarrolla el tema de las relaciones de poder: el mancebo ya ha impuesto su autoridad la noche de bodas, y por eso su mujer queda “muy bien mandada”. En cambio, cuando el suegro mata un gallo, su esposa se burla de él porque “ya bien nos conosçemos”: el poder no se gana tarde. En la obra completa, Patronio usa este exemplo para aconsejar al conde que muestre desde el principio quién es, como dicen los versos finales: “Si al comienço non muestras qui eres, / nunca podrás después cuando quisieres.”")}
      <p>भाषा का महत्त्व विषयवस्तु जितना ही है: साहित्यिक विश्लेषण के लिए विविध शब्दावली (<i>se desarrolla</i>, <i>en cambio</i>, <i>la moraleja</i>), सटीक क्रिया-काल और उच्चारण-चिह्न।</p>`,
    cam: { target: [ST.explain - 1.5, 2, 0], az: -4, el: 14, dist: 64 }, lit: 'pasos', look: {}, scene: 'explain',
    fig: "प्रमाण से अनुच्छेद तक",
  },
];

const yearNow = s => Math.round(M.yearAt(M.U(s, 'iberia')));
export const PLATES = {
  iberia: { text: "काग़ज़ की उभरी राहत के रूप में इबेरियाई प्रायद्वीप: स्पेन और पुर्तगाल।", facts: s => [['year', `${yearNow(s)}`]] },
  kingdoms: { text: "उत्तर के ईसाई राज्य, आठ सदियों में दक्षिण की ओर बढ़ते हुए (Reconquista)।", facts: () => [["तोलेदो", '1085'], ["सेविया", '1248'], ["ग्रेनाडा", '1492']] },
  andalus: { text: "अल-अंदलुस, मुस्लिम इबेरिया: आठवीं सदी में लगभग पूरा प्रायद्वीप; 1248 के बाद केवल ग्रानादा का राज्य। सीमांत को अक्षांश की एक पट्टी के रूप में खींचा गया है: एक चित्र, कोई सीमा-रेखा नहीं।", facts: s => [['year', `${yearNow(s)}`], ['ends', `2 जनवरी ${M.YEARS.to}`]] },
  cities: { text: "वे नगर जहाँ ईसाई, मुसलमान और यहूदी साथ-साथ रहते थे, और जो हाथ बदलते रहे।", facts: () => [["कोर्दोबा", "ख़लीफ़ा की राजधानी"], ["ग्रेनाडा", "अंतिम मुस्लिम राज्य"]] },
  time: { text: `समय-रेखा, ${M.YEARS.from}–${M.YEARS.to}; लाल निशान: El conde Lucanor (${M.LUCANOR.done}) और अलहामा का पतन (${M.ALHAMA.taken})।`, facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  book: { text: `El conde Lucanor, जिसे Don Juan Manuel (${M.LUCANOR.born}–${M.LUCANOR.died}) ने ${M.LUCANOR.done} में पूरा किया।`, facts: () => [['exemplos', `${M.LUCANOR.exemplos}`], ['genre', "exemplo (cuento didáctico)"]] },
  marco: { text: "फ़्रेम: काउंट लुकानोर सलाह माँगता है; उसका सलाहकार पात्रोनियो एक कहानी से उत्तर देता है।", facts: s => [['now', M.FRAME_STEPS[M.frameStep(M.U(s, 'frame'))]]] },
  exemplo: { text: "Exemplo: फ़्रेम के भीतर की कहानी (एक metacuento)।", facts: () => [['here', "el mancebo y la mujer brava"]] },
  moraleja: { text: "दोन ख़ुआन के समापन-पद्य, कहानी की नीति।", facts: () => [['1', "“Si al comienço non muestras qui eres,”"], ['2', "“nunca podrás después cuando quisieres.”"]] },
  casa: { text: "सुहागरात में नौजवान का घर। moros की प्रथा के अनुसार, परिवार सुबह तक जोड़े को अकेला छोड़ देते हैं।", facts: () => [["वे उम्मीद करते हैं", "उसे मरा हुआ पाने की"]] },
  mozo: { text: "नौजवान: भला और सक्षम, पर ग़रीब। वह विवाह चुनता है और रात की योजना बनाता है।", facts: () => [["वह मारता है", "कुत्ता, बिल्ली, उसका इकलौता घोड़ा"]] },
  mujer: { text: "पत्नी: “दुनिया की सबसे प्रबल और सबसे उग्र चीज़”, पूरी रात ख़ामोश, उसके बाद आज्ञाकारी।", facts: s => [['now', M.tableU(M.U(s, 'table')).obey > 0.5 ? "उसे पानी देती है" : "देखती है, कुछ नहीं कहती"]] },
  animales: { text: "तीनों पशु, हर एक को उसके हाथों के लिए पानी लाने का हुक्म, हर एक आज्ञा न मानने पर मारा गया।", facts: () => M.ANIMALS.map((a, i) => [`${i + 1}`, a.name]) },
  escalada: { text: "तीव्रता का क्रम (gradación): हर हुक्म और हत्या पिछली से बदतर; चौथा हुक्म, पत्नी के लिए, वही है जिसके लिए बाक़ी थे।", facts: s => [["दिए गए हुक्म", `4 में से ${Math.min(Math.floor(M.tableU(M.U(s, 'table')).k) + (M.tableU(M.U(s, 'table')).obey > 0.5 ? 1 : 0), 4)}`]] },
  sala: { text: "दो विवाह साथ-साथ: दामाद का, और ससुर का।", facts: () => [['moral', "शुरू में ही दिखा दो कि तुम कौन हो"]] },
  yerno: { text: "नौजवान पहली ही रात अपना अधिकार दिखाता है, और घर का तराज़ू उसकी ओर झुक जाता है।", facts: () => [['when', "al comienzo"]] },
  suegro: { text: "ससुर उसकी नक़ल करता है और एक मुर्ग़े को मार डालता है। कुछ नहीं बदलता: “ya bien nos conosçemos.”", facts: () => [['when', 'tarde']] },
  gallo: { text: "एक मुर्ग़ा: घोड़े की एक छोटी और देर से की गई नक़ल।", facts: () => [["उसकी पत्नी", "“tarde vos acordastes”"]] },
  versos: { text: "romance की शुरुआती पंक्तियाँ, हर अक्षर के लिए एक खंड (sinalefas जुड़े हुए), बलाघात वाले अक्षर उठे हुए।", facts: () => M.OCTO.map(l => [l.line, `${l.syl.length}`]) },
  rima: { text: "Rima asonante en los versos pares: á-a, अंतिम बलाघात से आगे। टेक भी इसे बनाए रखती है।", facts: () => [["सम पंक्तियाँ", "Granada · Vivarambla"], ['refrain', "Alhama"]] },
  granada: { text: "ग्रानादा एक योजना के रूप में (पैमाने के अनुसार नहीं): एल्विरा और विवारांब्ला के फाटक, Zacatín, अलहाम्ब्रा की पहाड़ी।", facts: () => [["सवारी", M.RIDE.join(' → ')]] },
  alhambra: { text: "अलहाम्ब्रा, नस्री महल-क़िला, जहाँ राजा तुरहियाँ और युद्ध-नगाड़े बजवाता है।", facts: () => [["वह हुक्म देता है", "“trompetas”, “añafiles de plata”, “cajas de guerra”"]] },
  rey: { text: "ग्रानादा का मूर राजा (ऐतिहासिक रूप से मूले आसेन)। वह चिट्ठियाँ जला देता है और संदेशवाहक को मार डालता है।", facts: () => [['refrain', "“¡Ay de mi Alhama!”"]] },
  cartas: { text: `समाचार वाली चिट्ठियाँ: लगभग ${M.ALHAMA.km} km दक्षिण-पश्चिम में अलहामा ले लिया गया (${M.ALHAMA.taken})।`, facts: () => [['he', "वह उन्हें जला देता है"]] },
  moros: { text: "वेगा और ग्रानादा के मूर आह्वान पर इकट्ठा होते हैं, और एक बूढ़ा मूर पूछता है क्यों।", facts: () => [["वह पूछता है", "“¿Para qué nos llamas, rey?”"]] },
  alfaqui: { text: "alfaquí, इस्लामी विधि का एक जानकार: वह राजा द्वारा आबेनसेराहों की हत्या को दोष देता है और ग्रानादा के खोने की भविष्यवाणी करता है।", facts: () => [['verdict', "“Bien se te emplea, buen rey”"], ['prophecy', "“y aquí se pierda Granada”"]] },
  romance: { text: "पन्ने पर romance; लाल: टेक।", facts: () => [['lines', `${M.ALHAMA.lines}`], ['refrains', `${M.ALHAMA.refrains}`]] },
  pradilla: { text: `${M.PRADILLA.title} (${M.PRADILLA.year}): बोआब्दिल (नीला) ग्रानादा को इसाबेल और फ़र्नान्दो और उनके दरबार (लाल) को सौंपने निकलता है।`, facts: () => [['artist', M.PRADILLA.artist], ['where', M.PRADILLA.where]] },
  lorca: { text: `Lorca का “Prendimiento de Antoñito el Camborio” (${M.LORCA.book}, ${M.LORCA.year}): octosílabos, सम पंक्तियों का स्वरानुप्रास ó-o।`, facts: () => [['form', 'romance']] },
  fragmento: { text: "Exemplo XXXV का अंत, जैसा परीक्षा में छपा हो सकता है, बिना शीर्षक या लेखक के।", facts: () => M.END_MARKS.map((m, i) => [`${i + 1}`, M.END_LINES[m.line]]) },
  pasos: { text: "अनुच्छेद की तीन चालें: लेखक और काल पहचानना; अंश में विषय समझाना; उसे पूरी कृति से जोड़ना।", facts: () => M.STEPS.map((s, i) => [`${i + 1}`, s]) },
  parrafo: { text: `स्पेनिश में एक अनुच्छेद: ${W.q1Pts} अंक (विषयवस्तु 3, भाषा 3)।`, facts: () => [['time', `लगभग ${W.q1Min} मिनट`]] },
};
