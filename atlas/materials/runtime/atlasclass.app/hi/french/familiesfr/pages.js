// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "परिवार और समुदाय", sub: "फ़्रेंच-भाषी दुनिया, और पाठ्यक्रम कैसे चलता है",
    body: `
      <p class="lede">AP French संवाद करने का पाठ्यक्रम है: जो फ़्रेंच आप पढ़ते और सुनते हैं उसे समझना, और असली जगहों के असली जीवन के बारे में अपनी बात समझा पाना।</p>
      <p>फ़्रेंच 5 महाद्वीपों के ${M.COUNTRIES} देशों में आधिकारिक भाषा है। चित्र उन्हें एक-एक क्षेत्र करके रोशन करता है: ${M.REGIONS.map(r => fr(r.fr)).join(', ')}; ${M.OFF_MAP.join(', ')} इतने छोटे हैं कि उन्हें खींचा नहीं जा सकता। फिर, नीले में, वे जगहें जहाँ फ़्रेंच रोज़मर्रा के जीवन का हिस्सा है पर आधिकारिक नहीं: माग़रिब (मोरक्को, अल्जीरिया, ट्यूनीशिया), माली, बुर्किना फ़ासो और नाइजर (जिन्होंने 2023 से 2025 के बीच अपनी राष्ट्रीय भाषाओं को आधिकारिक बनाया और फ़्रेंच को कामकाजी भाषा के रूप में रखा), और लुइज़ियाना। Organisation internationale de la Francophonie ने 2022 में ${M.SPEAKERS} मिलियन फ़्रेंच बोलने वाले गिने।</p>
      <p>College Board पाठ्यक्रम को तीन <b>संवाद-प्रकारों</b> पर बनाता है:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>छह इकाइयाँ विषय हैं, व्याकरण के अध्याय नहीं: ${M.UNITS.join(', ')}। व्याकरण वहाँ सिखाया जाता है जहाँ वह किसी कार्य के काम आता है। यहाँ हर अध्याय एक विषय लेता है, उसके सीखने के उद्देश्य, उसके कार्य-प्रकारों के पाठ और ऑडियो, और वह व्याकरण जो उन कार्यों को चाहिए।</p>
      <p>इकाई 1 पूछती है: ${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")} (फ़्रेंच-भाषी समाजों में पारिवारिक मूल्यों और पारिवारिक जीवन के कुछ महत्वपूर्ण पहलू क्या हैं?) और ${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "जहाँ फ़्रेंच बोली जाती है",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "उत्पाद, व्यवहार, दृष्टिकोण", sub: "लोग क्या बनाते हैं, क्या करते हैं, और क्यों",
    body: `
      <p class="lede">परीक्षा का हर सांस्कृतिक प्रश्न तीन शब्दों पर आ टिकता है जिन्हें CED ठीक-ठीक परिभाषित करता है।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr + 's')}): ${p.def}।</li>`).join('')}</ul>
      <p>चित्र सेनेगल से एक उदाहरण बनाता है: नवजात का नामकरण समारोह, ${fr("le baptême")}, जिसे वोलोफ़ में ${fr('ngénte')} कहते हैं। <b>उत्पाद</b> (नीला) ${M.PPP[0].eg} है। <b>प्रथा</b>: ${M.PPP[1].eg}; नाम साझा करने वाला बच्चा उस व्यक्ति का ${fr('homonyme')} होता है। दोनों के नीचे <b>दृष्टिकोण</b> (लाल) है: ${M.PPP[2].eg}।</p>
      <p>दृष्टिकोण को उस ज़मीन के रूप में खींचा गया है जिस पर बाक़ी दोनों खड़े हैं, क्योंकि स्कोरिंग दिशानिर्देश उसे इसी तरह इस्तेमाल करते हैं। Project Presentation में, सांस्कृतिक समझ के सर्वोच्च अंक के लिए ऐसे उदाहरण चाहिए जो सांस्कृतिक दृष्टिकोणों और उत्पादों या प्रथाओं के संबंध को दिखाएँ। दलिए का वर्णन करने पर थोड़े अंक मिलते हैं; यह समझाने पर अंक मिलता है कि बच्चे का नाम पड़ोसियों के सामने इसलिए रखा जाता है कि बच्चा समुदाय का होता है।</p>
      <p>किसी भी उदाहरण पर ख़ुद को परखें: चीज़ का नाम बताएँ (उत्पाद), आदत का (प्रथा), और उस विश्वास का जो दोनों को समझाता है (दृष्टिकोण)। अगर आप केवल पहले दो बता पाते हैं, तो आपने वर्णन किया है, समझाया नहीं।</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "दृष्टिकोण पर खड़ा एक व्यवहार",
  },
  {
    kicker: '1.2 · the main idea', title: "मुख्य विचार के लिए पढ़ना", sub: "एक लेख: यह किस बारे में है, और क्यों लिखा गया?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वह वाक्य जिसके बारे में लेख है",
  },
  {
    kicker: '1.3 · supporting details', title: "सहायक ब्योरे", sub: "वह तथ्य खोजना जो प्रश्न माँगता है",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वे विवरण जो इसे दिखाते हैं",
  },
  {
    kicker: '1.4 · promotional material', title: "प्रचार सामग्री", sub: "एक पर्चा: वह किसके लिए है, और क्या चाहता है",
    body: `
      <p class="lede">प्रचार सामग्री (Promotional Material) पढ़ने के चार कार्य-प्रकारों में से एक है: कोई विज्ञापन, पर्चा, ब्रोशर, या वेब पेज जो कुछ बेचता या न्योता देता है।</p>
      <p>ब्रसेल्स का यह पर्चा Atlas के लिए लिखा गया है (सामुदायिक भवन काल्पनिक है):</p>
      ${passage(M.FLYER.lines)}
      <p>इसका उद्देश्य (लाल रोशन) पंक्ति ${M.FLYER.purpose + 1} में है: यह दादा-दादी और नाती-पोतों को साथ मिलकर पारिवारिक व्यंजन पकाने का न्योता देता है। यह सीधे नाती-पोते से ${fr('tu')} (${fr("Ta grand-mère")}, ${fr("Viens")}) में बात करता है, और इसका उदाहरण बेल्जियम का है: ${fr("la carbonnade")}, बीयर में धीमी आँच पर पका गोमांस।</p>
      <p>प्रचार के पाठ छोटी पंक्तियों में विवरण ठूँस देते हैं, और प्रश्न उन्हीं के बाद आते हैं: कब (${fr("le samedi de 10 h à 12 h")}; फ़्रेंच घंटे ${fr("10 h")} की तरह लिखती है), कितना (${fr('gratuit')}), नाम कैसे लिखाएँ (${fr("à l’accueil ou par téléphone")}), और कितनी जगहें (${M.FLYER.pairs} जोड़ियाँ)। छोटे अक्षरों में लिखी बात पढ़ें: ${fr("places limitées")} (सीमित जगहें) वह पंक्ति है जिससे प्रश्न आपसे अनुमान लगवाता है (जल्दी नाम लिखाएँ)।</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "पर्चा क्या चाहता है",
  },
  {
    kicker: '1.5 · audio and chart', title: "ऑडियो और चार्ट", sub: "एक रेडियो रिपोर्ट और उसके बगल में एक सर्वेक्षण",
    body: `
      <p class="lede">ऑडियो और चार्ट सुनने का एक कार्य-प्रकार है: आप एक चार्ट पढ़ते हैं, फिर उसी विषय पर एक ऑडियो स्रोत सुनते हैं, और प्रश्न हर एक के बारे में और दोनों को साथ लेकर पूछे जाते हैं।</p>
      <p>चार्ट (क्यूबेक सिटी के ${M.SURVEY.n} परिवारों का एक काल्पनिक सर्वेक्षण):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>अब रिपोर्ट, एक रिपोर्टर और एक निवासी के साथ (Atlas के लिए लिखी गई; क्यूबेक की आवाज़ें):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>ध्यान दें कि ऑडियो चार्ट के साथ क्या करता है। वह ${M.SURVEY.rows[0][1]}% को शब्दों में बदल देता है (${fr("près de deux familles sur trois")}, लगभग हर तीन में से दो) और सबसे छोटे स्तंभ को अलग से उठाता है (चित्र में लाल): ${fr("moins d’une famille sur quatre")} मोहल्ले की गतिविधियों में भाग लेता है (${M.SURVEY.rows[M.CHART_KEY][1]}%)। फिर निवासी वह कारण देता है जो चार्ट नहीं दे सकता: ${fr("la semaine, on travaille fort")}।</p>
      <p>क्यूबेक की फ़्रेंच शब्दों में दिखती है: ${fr("le souper")} रात का खाना है (क्यूबेक में, बेल्जियम और स्विट्ज़रलैंड की तरह, ${fr("déjeuner, dîner, souper")} नाश्ता, दोपहर का खाना, रात का खाना हैं), ${fr("travailler fort")} का अर्थ है कड़ी मेहनत करना, और ${fr('pis')} ${fr('puis')} (तब) का बोलचाल का रूप है। जो प्रश्न स्रोतों को मिलाते हैं (${fr("Selon le tableau et l’audio, …")}) ठीक इसी को पुरस्कृत करते हैं: चार्ट से संख्या, आवाज़ से स्पष्टीकरण।</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '1.6 · agreement', title: "संगति", sub: "लिंग और वचन, संज्ञा से बाहर की ओर",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "संज्ञा बदलती है; उसके शब्द उसके पीछे चलते हैं",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être और avoir", sub: "होना और रखना, और जहाँ फ़्रेंच दूसरी क्रिया लेती है",
    body: `
      <p class="lede">फ़्रेंच की दो सबसे ज़्यादा इस्तेमाल होने वाली क्रियाएँ, दोनों अनियमित, और दोनों वहाँ इस्तेमाल होती हैं जहाँ अंग्रेज़ी में उनकी उम्मीद नहीं होती।</p>
      <p>बोर्ड दोनों को वर्तमान में, एक-एक व्यक्ति करके चलाता है:</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>जहाँ अंग्रेज़ी <i>to be</i> कहती है, वहाँ फ़्रेंच अक्सर <i>to have</i> कहती है:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>क्लासिक चूक उम्र की है: ${fr("J’ai seize ans")}, कभी ${fr("je suis seize")} नहीं। एक साथ सीखने लायक़ अन्य: ${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}। ${fr('être')} के बाद पेशा या राष्ट्रीयता आने पर फ़्रेंच उपपद हटा देती है (${fr("Elle est avocate")}), पर ${fr('c’est')} के बाद उसे रखती है (${fr("C’est une avocate")})।</p>
      <p>${fr("On")} (सामान्य लोग, या बातचीत में, हम) तृतीय पुरुष एकवचन लेता है: ${fr("on est")}, ${fr("on a")}। बोलचाल में आप ${fr('on')} को ${fr('nous')} से कहीं ज़्यादा बार सुनेंगे।</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Être और avoir, एक-एक व्यक्ति के लिए",
  },
  {
    kicker: '1.8 · family vocabulary', title: "एक परिवार को नाम देना", sub: "रिश्तेदार, और ख़ून से परे के रिश्ते",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "“moi” से हर रिश्तेदार तक",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "क्या पसंद है और क्या सोचते हैं, यह कहना", sub: "aimer, adorer, détester, और उनके साथ आने वाला उपपद",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "सुनें: विरोध के साथ एक राय")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "उपपद पसंद वाली क्रिया के पीछे चलता है",
  },
  {
    kicker: '1.10 · circumlocution', title: "जब आपके पास शब्द न हो", sub: "घुमाकर कहना और भावार्थ",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "शब्द की जगह एक वर्णन",
  },
  {
    kicker: '1.11 · pronunciation', title: "उच्चारण", sub: "मौन अक्षर, liaison, नासिक्य स्वर",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "सुनें")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)}, जैसे ${fr(b)} में`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "वह टुकड़ा जिसके बारे में हर नियम है",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
  {
    kicker: "परीक्षा · बहुविकल्पीय", title: "बहुविकल्पीय कैसे काम करता है", sub: "पाँच-पाँच के ग्यारह सेट",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "अटलांटिक दुनिया: यूरोप, अफ़्रीका और अमेरिका। फ़्रेंच, फ़्रांस और बेल्जियम से औपनिवेशिक साम्राज्यों के ज़रिए उत्तरी अमेरिका, कैरिबियन, अफ़्रीका और हिंद महासागर में फैली।", facts: () => [["में आधिकारिक", `${M.COUNTRIES} countries`], ["बोलने वाले (OIF, 2022)", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "आधिकारिक दर्जे के बिना रोज़मर्रा के जीवन में फ़्रेंच: माग़रिब में वह स्कूल, व्यापार और मीडिया की भाषा है; माली, बुर्किना फ़ासो और नाइजर उसे कामकाजी भाषा के रूप में रखते हैं; लुइज़ियाना में वह एक विरासत की भाषा है, जो फ़्रेंच इमर्शन स्कूलों में पढ़ाई जाती है।", facts: () => [['places', "मोरक्को, अल्जीरिया, ट्यूनीशिया, माली, बुर्किना फ़ासो, नाइजर, लुइज़ियाना"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr}): ${p.def}।`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas के लिए लिखा गया एक लेख। मुख्य विचार वाक्य 2 है, वाक्य 1 नहीं; बाक़ी वे विवरण हैं जो उसे दिखाते हैं।", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "मुख्य विचार और उसके ब्योरे" : p.main > 0.5 && p.back < 0.5 ? "मुख्य विचार" : "अभी कुछ नहीं"]]; } },
  flyer: { text: "Atlas के लिए लिखा गया एक पर्चा: प्रचार सामग्री। उसकी उद्देश्य-पंक्ति न्योता देती है; छोटी पंक्तियाँ वे विवरण रखती हैं जो प्रश्न माँगता है।", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit (मुफ़्त)"]] },
  chart: { text: `${M.SURVEY.n} परिवारों का एक सर्वेक्षण (काल्पनिक): वे रविवार को क्या करते हैं। एक से ज़्यादा उत्तर की अनुमति थी, इसलिए स्तंभ मिलाकर 100% से ज़्यादा होते हैं।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "वह पंक्ति जिसे रिपोर्ट अलग से उठाती है: मोहल्ले की गतिविधियाँ, जिनमें हर चार में से एक से भी कम परिवार भाग लेता है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक रिपोर्टर और एक निवासी, Atlas के लिए लिखा गया, क्यूबेक की फ़्रेंच में बोला गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "टाइलों के रूप में एक वाक्य। संज्ञा (नीली) लिंग और वचन तय करती है; उपपद और विशेषण दोनों में उसके अनुसार चलते हैं, क्रिया वचन में। बटन: पहले लिंग, फिर वचन; लाल का अर्थ स्त्रीलिंग या बहुवचन है।", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "वर्तमान काल में être और avoir। Avoir उम्र, भूख, प्यास, ठंड, ज़रूरत और डर भी बताता है: j’ai seize ans, j’ai faim।", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "तीन पीढ़ियों का एक परिवार: पीछे दादा-दादी, फिर उनके बच्चे, फिर पोते-पोतियाँ।", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“moi” से एक रिश्तेदार तक का रिश्ता, उसी नाम से जिस नाम से वक्ता उसे बुलाता।", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "adorer के साथ एक राय। पसंद की क्रिया किसी चीज़ के बारे में सामान्य रूप से बात करती है, इसलिए उपपद le, la या les होता है, des नहीं।", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "घुमा-फिराकर कहना: वाक्य आगे चलता है, जहाँ शब्द होना था वहाँ एक वर्णन के साथ।", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `वह शब्द जो वक्ता के पास नहीं है (“${M.GAP.missing}”)। अंग्रेज़ी पर चले जाने से बात हाथ से जाती है; वर्णन करने से बनी रहती है।`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["टुकड़ा", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले से कभी देखे नहीं गए। कम से कम एक सांस्कृतिक तुलना का न्योता देता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "एक सेट का स्रोत: पढ़ने वाले भाग में एक पाठ (लेख, चार्ट, साहित्यिक पाठ, विज्ञापन), सुनने वाले भाग में एक रिकॉर्डिंग।", facts: () => [["परीक्षा में सेट", `${M.EXAM.sets}`]] },
  five: { text: "हर सेट में पाँच प्रश्न, सब फ़्रेंच में, स्रोत के क्रम में।", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
