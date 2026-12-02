// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "परिवार और समुदाय", sub: "स्पैनिश-भाषी संसार, और कोर्स कैसे काम करता है",
    body: `
      <p class="lede">AP स्पैनिश संवाद करने का कोर्स है: जो स्पैनिश आप पढ़ते और सुनते हैं उसे समझना, और असली जगहों के असली जीवन के बारे में अपनी बात समझा पाना।</p>
      <p>स्पैनिश ${M.COUNTRIES} देशों और प्यूर्टो रिको में आधिकारिक भाषा है। चित्र उन्हें एक-एक क्षेत्र करके रोशन करता है: ${M.REGIONS.map(r => es(r.es)).join(', ')}। कोर्स चाहता है कि आप इन जगहों को सूची के बजाय समुदायों के रूप में जानें: लोग क्या बनाते हैं, क्या करते हैं, और क्यों।</p>
      <p>College Board कोर्स को <b>संवाद के तीन तरीकों</b> पर बनाता है:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>छह यूनिट विषय हैं, व्याकरण के अध्याय नहीं: ${M.UNITS.join(', ')}। व्याकरण वहीं सिखाया जाता है जहाँ वह किसी कार्य के काम आता है, और CED साफ़ कहता है कि कोर्स ‘संवाद की कीमत पर व्याकरणिक शुद्धता पर ज़रूरत से ज़्यादा ज़ोर न देने का प्रयास करता है।’ यहाँ हर अध्याय एक विषय, उसके अधिगम उद्देश्य, उसके कार्य-प्रकारों के पाठ और ऑडियो, और उन कार्यों के लिए ज़रूरी व्याकरण लेता है।</p>
      <p>यूनिट 1 पूछती है: ${es("¿Qué constituye una familia en las sociedades hispanohablantes?")} (स्पैनिश-भाषी समाजों में परिवार किससे बनता है?) और परिवार तथा समुदाय आज की दुनिया का अनुभव कैसे करते हैं।</p>
`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "स्पैनिश कहाँ बोली जाती है",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "उत्पाद, व्यवहार, दृष्टिकोण", sub: "लोग क्या बनाते हैं, क्या करते हैं, और क्यों",
    body: `
      <p class="lede">परीक्षा का हर सांस्कृतिक प्रश्न तीन शब्दों पर आ टिकता है जिन्हें CED ठीक-ठीक परिभाषित करता है।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es + 's')}): ${p.def}।</li>`).join('')}</ul>
      <p>चित्र एक उदाहरण बनाता है। <b>उत्पाद</b> है लंबा रविवार का भोजन और उसके व्यंजन (नीला)। <b>प्रथा</b> है ${es("la sobremesa")}: थालियाँ खाली होने के बहुत देर बाद तक परिवार बातें करने के लिए मेज़ पर बैठा रहता है। दोनों के नीचे है <b>दृष्टिकोण</b> (लाल): ${M.PPP[2].eg}।</p>
      <p>दृष्टिकोण को उस ज़मीन के रूप में दिखाया गया है जिस पर बाकी दोनों खड़े हैं, क्योंकि स्कोरिंग दिशानिर्देश उसे इसी तरह इस्तेमाल करते हैं। प्रोजेक्ट प्रस्तुति में सांस्कृतिक समझ के शीर्ष अंक के लिए ऐसे उदाहरण चाहिए जो ‘समझाएँ कि विशिष्ट सांस्कृतिक उत्पाद या प्रथाएँ’ दृष्टिकोणों से कैसे जुड़ती हैं। पाएया का वर्णन करने से कम अंक मिलते हैं; यह समझाने से अंक मिलता है कि भोजन चार घंटे चलता है क्योंकि साथ बिताए समय की कद्र की जाती है।</p>
      <p>किसी भी उदाहरण पर खुद को परखें: चीज़ (उत्पाद) का नाम लें, आदत (प्रथा) का, और उस विश्वास (दृष्टिकोण) का जो दोनों को समझाता है। अगर आप सिर्फ़ पहले दो का नाम ले पाते हैं, तो आपने वर्णन किया है, व्याख्या नहीं।</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "दृष्टिकोण पर खड़ा एक व्यवहार",
  },
  {
    kicker: '1.2 · the main idea', title: "मुख्य विचार के लिए पढ़ना", sub: "एक लेख: यह किस बारे में है, और क्यों लिखा गया?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वह वाक्य जिसके बारे में लेख है",
  },
  {
    kicker: '1.3 · supporting details', title: "सहायक ब्योरे", sub: "वह तथ्य खोजना जो प्रश्न माँगता है",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वे विवरण जो इसे दिखाते हैं",
  },
  {
    kicker: '1.4 · promotional material', title: "प्रचार सामग्री", sub: "एक पर्चा: वह किसके लिए है, और क्या चाहता है",
    body: `
      <p class="lede">प्रचार-सामग्री पढ़ने के चार कार्य-प्रकारों में से एक है: विज्ञापन, पर्चा, ब्रोशर, कोई वेब पेज जो बेचता या न्योता देता है।</p>
      <p>यह पर्चा Atlas के लिए लिखा गया था (सामुदायिक केंद्र काल्पनिक है):</p>
      ${passage(M.FLYER.lines)}
      <p>इसका उद्देश्य (लाल) पंक्ति ${M.FLYER.purpose + 1} में है: ${es(M.FLYER.lines[M.FLYER.purpose])} यह दादा-दादी और नाती-पोतों को पारिवारिक व्यंजन साथ बनाने का न्योता देता है। आदेश ${es("¡Que te enseñe la receta!")} (उससे अपनी रेसिपी सिखवाओ!) सीधे नाती-पोते से बात करता है।</p>
      <p>प्रचार-पाठ छोटी पंक्तियों में ब्योरे भर देते हैं, और प्रश्न उनके बाद आते हैं: कब (${es("los sábados de 10:00 a 12:00")}), कितना (${es('gratis')}), पंजीकरण कैसे करें (${es("en la recepción o por teléfono")}), और कितनी जगहें (${M.FLYER.pairs} जोड़ियाँ)। बारीक अक्षर पढ़ें: ${es("plazas limitadas")} (सीमित जगहें) ऐसी पंक्ति है जिससे प्रश्न आपसे अनुमान लगवाता है (जल्दी पंजीकरण करें)।</p>
`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "पर्चा क्या चाहता है",
  },
  {
    kicker: '1.5 · audio and chart', title: "ऑडियो और चार्ट", sub: "एक रेडियो रिपोर्ट और उसके बगल में एक सर्वेक्षण",
    body: `
      <p class="lede">ऑडियो और चार्ट सुनने का एक कार्य-प्रकार है: आप एक चार्ट पढ़ते हैं, फिर उसी विषय पर एक ऑडियो स्रोत सुनते हैं, और प्रश्न हर एक के बारे में और दोनों को साथ लेकर पूछे जाते हैं।</p>
      <p>चार्ट (मेक्सिको के प्यूब्ला के ${M.SURVEY.n} परिवारों का एक काल्पनिक सर्वेक्षण):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>अब रिपोर्ट, एक संवाददाता और एक निवासी के साथ (Atlas के लिए लिखी गई; मेक्सिको की आवाज़ें):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>ध्यान दें कि ऑडियो चार्ट के साथ क्या करता है। वह ${M.SURVEY.rows[0][1]}% को शब्दों में बदल देता है (${es("casi dos de cada tres")}, लगभग हर तीन में से दो) और कम स्तंभ को अलग से बताता है (चित्र में लाल): ${es("menos de una familia de cada cuatro")} मोहल्ले की गतिविधियों में हिस्सा लेते हैं (${M.SURVEY.rows[M.CHART_KEY][1]}%)। फिर निवासी वह कारण बताता है जो चार्ट नहीं बता सकता: ${es("entre semana trabajamos mucho")}।</p>
      <p>जो प्रश्न स्रोतों को जोड़ते हैं (${es("Según la tabla y el audio, …")}) ठीक इसी को पुरस्कृत करते हैं: चार्ट से संख्या, आवाज़ से व्याख्या।</p>
`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '1.6 · agreement', title: "संगति", sub: "लिंग और वचन, संज्ञा से बाहर की ओर",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "संज्ञा बदलती है; उसके शब्द उसके पीछे चलते हैं",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser और estar", sub: "“होना” के लिए दो क्रियाएँ",
    body: `
      <p class="lede">स्पैनिश अंग्रेज़ी के <i>to be</i> को दो में बाँट देती है। ${es("Ser")} बताता है कि कोई चीज़ क्या है; ${es('estar')} बताता है कि वह कहाँ है या अभी कैसी है।</p>
      <p>बोर्ड दोनों को वर्तमान काल में, एक-एक पुरुष के हिसाब से, रूपांतरित करता है:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>नीचे के जोड़े एक क्रिया से अलग हैं, और उसके साथ अर्थ बदल जाता है:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>जाल आयोजन में है। स्थान के लिए ${es('estar')} (${es("Mi abuela está en Oaxaca")}) लगता है, लेकिन जहाँ कोई आयोजन होता है उस जगह के लिए ${es('ser')}: ${es("La fiesta es en casa de mis tíos")}। और कुछ विशेषण अर्थ बदल देते हैं: ${es("es aburrido")} (वह उबाऊ है), ${es("está aburrido")} (वह ऊबा हुआ है); ${es("es listo")} (चतुर), ${es("está listo")} (तैयार)।</p>
      <p>${es("Vosotros")} (${es("sois, estáis")}) स्पेन में इस्तेमाल होने वाला अनौपचारिक बहुवचन है; लैटिन अमेरिका किसी भी समूह के लिए ${es('ustedes')} इस्तेमाल करता है। परीक्षा में आप दोनों सुनेंगे।</p>
`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Ser और estar, एक-एक पुरुष के हिसाब से",
  },
  {
    kicker: '1.8 · family vocabulary', title: "एक परिवार को नाम देना", sub: "रिश्तेदार, और ख़ून से परे के रिश्ते",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "“yo” से हर रिश्तेदार तक",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "क्या पसंद है और क्या सोचते हैं, यह कहना", sub: "gustar, और उस जैसी क्रियाएँ",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "सुनें: विरोध के साथ एक राय")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "क्रिया पसंद की गई चीज़ के पीछे चलती है",
  },
  {
    kicker: '1.10 · circumlocution', title: "जब आपके पास शब्द न हो", sub: "घुमाकर कहना और भावार्थ",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "शब्द की जगह एक वर्णन",
  },
  {
    kicker: '1.11 · pronunciation', title: "उच्चारण और बलाघात", sub: "पाँच स्वर और एक्सेंट के नियम",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "सुनें")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: "बलयुक्त अक्षर, शब्द-दर-शब्द",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Project Q&A", sub: "चार प्रश्न, हर एक दो बार सुना जाता है, हर एक के लिए 40 सेकंड",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
  {
    kicker: "परीक्षा · बहुविकल्पीय", title: "बहुविकल्पीय कैसे काम करता है", sub: "पाँच-पाँच के ग्यारह सेट",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "एक स्रोत, पाँच प्रश्न",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "अटलांटिक संसार: यूरोप, अफ़्रीका और अमेरिका। स्पैनिश 1492 से स्पेन के साथ अमेरिका पहुँची और आज Río Grande से Tierra del Fuego तक बोली जाती है।", facts: () => [["में आधिकारिक", `${M.COUNTRIES} देश और प्यूर्टो रिको`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es}): ${p.def}।`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas के लिए लिखा गया एक लेख। मुख्य विचार वाक्य 2 है, वाक्य 1 नहीं; बाक़ी वे विवरण हैं जो उसे दिखाते हैं।", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "मुख्य विचार और उसके ब्योरे" : p.main > 0.5 && p.back < 0.5 ? "मुख्य विचार" : "अभी कुछ नहीं"]]; } },
  flyer: { text: "Atlas के लिए लिखा गया एक पर्चा: प्रचार सामग्री। उसकी उद्देश्य-पंक्ति न्योता देती है; छोटी पंक्तियाँ वे विवरण रखती हैं जो प्रश्न माँगता है।", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis (मुफ़्त)"]] },
  chart: { text: `${M.SURVEY.n} परिवारों का एक सर्वेक्षण (काल्पनिक): वे रविवार को क्या करते हैं। एक से ज़्यादा उत्तर की अनुमति थी, इसलिए स्तंभ मिलाकर 100% से ज़्यादा होते हैं।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "वह पंक्ति जिसे रिपोर्ट अलग से उठाती है: मोहल्ले की गतिविधियाँ, जिनमें हर चार में से एक से भी कम परिवार भाग लेता है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक निवासी, Atlas के लिए लिखा गया, मेक्सिको की स्पैनिश में बोला गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "टाइलों के रूप में एक वाक्य। संज्ञा (नीली) लिंग और वचन तय करती है; उपपद और विशेषण दोनों में उसके अनुसार चलते हैं, क्रिया वचन में। बटन: पहले लिंग, फिर वचन; लाल का अर्थ स्त्रीलिंग या बहुवचन है।", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "वर्तमान काल में ser और estar। Ser: पहचान, मूल, स्वभाव, समय, जहाँ कोई आयोजन होता है। Estar: स्थान, हालतें, नतीजे।", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "तीन पीढ़ियों का एक परिवार: पीछे दादा-दादी, फिर उनके बच्चे, फिर पोते-पोतियाँ।", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“yo” से एक रिश्तेदार तक का संबंध, जैसा वक्ता उसे नाम देगा।", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "gustar के साथ एक राय। जो पसंद है वह कर्ता है: क्रिया उसके साथ मेल खाती है (gusta, gustan), पसंद करने वाले व्यक्ति के साथ नहीं।", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "घुमा-फिराकर कहना: वाक्य आगे चलता है, जहाँ शब्द होना था वहाँ एक वर्णन के साथ।", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `वह शब्द जो वक्ता के पास नहीं है (“${M.GAP.missing}”)। अंग्रेज़ी पर चले जाने से बात हाथ से जाती है; वर्णन करने से बनी रहती है।`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले से कभी देखे नहीं गए। कम से कम एक सांस्कृतिक तुलना का न्योता देता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "एक सेट का स्रोत: पढ़ने वाले भाग में एक पाठ (लेख, चार्ट, साहित्यिक पाठ, विज्ञापन), सुनने वाले भाग में एक रिकॉर्डिंग।", facts: () => [["परीक्षा में सेट", `${M.EXAM.sets}`]] },
  five: { text: "हर सेट में पाँच प्रश्न, सब स्पैनिश में, स्रोत के क्रम में।", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
