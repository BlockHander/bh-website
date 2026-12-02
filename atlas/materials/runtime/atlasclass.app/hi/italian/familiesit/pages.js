// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "परिवार और समुदाय", sub: "इतालवीभाषी दुनिया, और पाठ्यक्रम कैसे काम करता है",
    body: `
      <p class="lede">AP इतालवी संवाद का पाठ्यक्रम है: जो इतालवी आप पढ़ते और सुनते हैं उसे समझना, और असली जगहों पर असली ज़िंदगियों के बारे में अपनी बात समझाना।</p>
      <p>इतालवी ${M.OFFICIAL.length} राज्यों की आधिकारिक भाषा है: ${M.OFFICIAL.join(', ')}। स्विट्ज़रलैंड में यह चार राष्ट्रीय भाषाओं में से एक है, जो तिचिनो और ग्राउबुंडेन की इतालवी घाटियों में बोली जाती है। यह इस्त्रिया में, स्लोवेनिया और क्रोएशिया में, भी सह-आधिकारिक है, जहाँ एक ऐतिहासिक इतालवी समुदाय रहता है। और यह दुनिया भर में पहुँची: 1870 के दशक से 1970 के दशक के बीच इटली छोड़ने वाले परिवार इसे अर्जेंटीना, ब्राज़ील, संयुक्त राज्य अमेरिका, कनाडा और ऑस्ट्रेलिया ले गए।</p>
      <p>आकृति इतालवीभाषी दुनिया को एक-एक क्षेत्र करके रोशन करती है: ${M.AREAS.map(a => it(a.it)).join(', ')}, और ${M.MICRO.map(p => it(p.it)).join(' and ')} नीले रंग में चिह्नित। इटली में स्वयं ${M.REGIONS_IT} क्षेत्र हैं, और ${it("il Nord")} और ${it("il Sud")} के बीच का अंतर (खान-पान, लहजा, काम, यहाँ तक कि दिन की लय) एक विषय है जिस पर पाठ बार-बार लौटते हैं।</p>
      <p>College Board पाठ्यक्रम को <b>संवाद के तीन तरीक़ों</b> पर बनाता है:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>छह इकाइयाँ विषय हैं, व्याकरण के अध्याय नहीं: ${M.UNITS.join(', ')}। व्याकरण वहाँ पढ़ाया जाता है जहाँ वह किसी कार्य के काम आता है। यहाँ हर अध्याय एक विषय लेता है, उसके अधिगम उद्देश्य, उसके कार्य-प्रकारों के पाठ और ऑडियो, और वह व्याकरण जो उन कार्यों को चाहिए।</p>
      <p>इकाई 1 पूछती है: ${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")} (इतालवीभाषी समाजों में परिवार किससे बनता है?) और ${it("Come vivono il mondo di oggi le famiglie e le comunità?")} (परिवार और समुदाय आज की दुनिया को कैसे अनुभव करते हैं?)</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "इतालवी कहाँ बोली जाती है",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "उत्पाद, व्यवहार, दृष्टिकोण", sub: "लोग क्या बनाते हैं, क्या करते हैं, और क्यों",
    body: `
      <p class="lede">परीक्षा का हर सांस्कृतिक प्रश्न तीन शब्दों पर आ टिकता है जिन्हें CED ठीक-ठीक परिभाषित करता है।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.def}।</li>`).join('')}</ul>
      <p>आकृति एक उदाहरण बनाती है, ${it("il pranzo della domenica")}। <b>उत्पाद</b> भोजन और उसके व्यंजन हैं (नीला), उस क्रम में जिसमें इतालवी भोजन चलता है:</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p><b>प्रथा</b> जमघट है: दादा-दादी की मेज़ पर बच्चे, पोते-पोतियाँ और अक्सर चाचियाँ-मौसियाँ और चचेरे भाई-बहन, कॉफ़ी के बाद भी देर तक बैठे रहते हैं। दोनों के नीचे <b>दृष्टिकोण</b> है (लाल): ${M.PPP[2].eg}।</p>
      <p>दृष्टिकोण को वह ज़मीन बनाकर खींचा गया है जिस पर बाकी दो खड़े हैं, क्योंकि अंक-निर्देश उसे इसी तरह इस्तेमाल करते हैं। प्रोजेक्ट प्रस्तुति में, सांस्कृतिक समझ के शीर्ष अंक के लिए ऐसे उदाहरण चाहिए जो समझाएँ कि उत्पाद या प्रथाएँ दृष्टिकोणों से कैसे जुड़ी हैं। लज़ानिया का नाम लेने से कम अंक मिलते हैं; यह समझाने से अंक मिलता है कि दोपहर का भोजन सारी दोपहर चलता है क्योंकि रविवार परिवार का होता है।</p>
      <p>किसी भी उदाहरण पर खुद को परखें: चीज़ का नाम बताएँ (उत्पाद), आदत (प्रथा), और वह विश्वास जो दोनों को समझाता है (दृष्टिकोण)।</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "दृष्टिकोण पर खड़ा एक व्यवहार",
  },
  {
    kicker: '1.2 · the main idea', title: "मुख्य विचार के लिए पढ़ना", sub: "एक लेख: यह किस बारे में है, और क्यों लिखा गया?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वह वाक्य जिसके बारे में लेख है",
  },
  {
    kicker: '1.3 · supporting details', title: "सहायक ब्योरे", sub: "वह तथ्य खोजना जो प्रश्न माँगता है",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वे विवरण जो इसे दिखाते हैं",
  },
  {
    kicker: '1.4 · promotional material', title: "प्रचार सामग्री", sub: "एक पर्चा: वह किसके लिए है, और क्या चाहता है",
    body: `
      <p class="lede">प्रचार सामग्री पठन के चार कार्य-प्रकारों में से एक है: कोई विज्ञापन, पर्चा, ब्रोशर, या कोई वेब पन्ना जो बेचता या न्योता देता है।</p>
      <p>यह पर्चा Atlas के लिए लिखा गया था (आयोजन काल्पनिक है; सान साल्वारियो तूरिन का एक असली मोहल्ला है):</p>
      ${passage(M.FLYER.lines)}
      <p>इसका उद्देश्य (लाल रोशन) पंक्ति ${M.FLYER.purpose + 1} में है: ${it(M.FLYER.lines[M.FLYER.purpose])} यह पड़ोसियों को न्योता देता है कि वे एक पारिवारिक व्यंजन लाएँ और सड़क पर एक लंबी मेज़ पर साथ खाएँ। आदेश ${it('porta')} और ${it('siediti')} पाठक से ${it('tu')} के रूप में बात करते हैं, जैसा इतालवी विज्ञापन आमतौर पर करते हैं।</p>
      <p>प्रचार वाले पाठ ब्योरे छोटी पंक्तियों में ठूँसते हैं, और प्रश्न उन्हीं के पीछे जाते हैं: कब (${it("domenica, dalle 12:30 alle 17:00")}), कितना (${it('gratuita')}, मुफ़्त), कैसे जुड़ें (${it("prenotazione obbligatoria")}, बुकिंग ज़रूरी, 10 सितंबर तक), कितनी जगहें (${M.FLYER.seats}), और बारिश हो तो क्या (${it("in caso di pioggia")}: स्कूल का जिम)। कोई प्रश्न अनुमान लगाने को कह सकता है: बुकिंग की अंतिम तिथि और सीटों की तय संख्या, दोनों कहते हैं “जल्दी बुक करें”।</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "पर्चा क्या चाहता है",
  },
  {
    kicker: '1.5 · audio and chart', title: "ऑडियो और चार्ट", sub: "एक रेडियो रिपोर्ट और उसके बगल में एक सर्वेक्षण",
    body: `
      <p class="lede">ऑडियो और चार्ट सुनने का एक कार्य-प्रकार है: आप एक चार्ट पढ़ते हैं, फिर उसी विषय पर एक ऑडियो स्रोत सुनते हैं, और प्रश्न हर एक के और दोनों को साथ लेकर पूछे जाते हैं।</p>
      <p>चार्ट (बारी में तीन साल से छोटे बच्चों वाले ${M.SURVEY.n} परिवारों का एक काल्पनिक सर्वेक्षण; एक से अधिक उत्तर की अनुमति):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>अब रिपोर्ट, एक संवाददाता और एक माँ के साथ (Atlas के लिए लिखी गई):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>ध्यान दें कि ऑडियो चार्ट के साथ क्या करता है। वह ${M.SURVEY.rows[0][1]}% को शब्दों में बदल देता है (${it("sei famiglie su dieci")}, दस में से छह परिवार) और नीची पट्टी (आकृति में लाल) को अलग से उठाता है: ${it("meno di una famiglia su tre")} नर्सरी का उपयोग करता है (${M.SURVEY.rows[M.CHART_KEY][1]}%)। फिर माँ वे कारण बताती है जो चार्ट नहीं बता सकता: ${it("pochi posti e costa troppo")}, और ${it("la nonna")} में भरोसा।</p>
      <p>चार्ट की शब्दावली जो पूरी तरह याद हो: ${it("la percentuale")}, ${it("la maggioranza")}, ${it("la metà")} (आधा), ${it("un terzo")}, ${it('aumentare')} और ${it('diminuire')} (बढ़ना, गिरना)। जो प्रश्न स्रोतों को मिलाते हैं (${it("Secondo il grafico e l’audio, …")}) वे संख्या चार्ट से और स्पष्टीकरण आवाज़ से चाहते हैं।</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '1.6 · agreement and articles', title: "संगति", sub: "लिंग और वचन, संज्ञा से बाहर की ओर",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "संज्ञा बदलती है; उसके शब्द उसके पीछे चलते हैं",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere और avere", sub: "होना और रखना, और जहाँ वे जगह बदलते हैं",
    body: `
      <p class="lede">${it("Essere")} (होना) और ${it('avere')} (रखना) इतालवी की दो सबसे ज़्यादा इस्तेमाल होने वाली क्रियाएँ हैं, और दोनों भूतकाल बनाती हैं। बोर्ड उन्हें वर्तमान में, एक-एक पुरुष करके, संयुग्मित करता है:</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>जहाँ अंग्रेज़ी “to be” कहती है, इतालवी अक्सर “to have” कहती है:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>आयु, भूख, प्यास, ठंड, गर्मी, डर, सही होना: ${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}।</li>
        <li>${it('È')} (है) पर उच्चारण-चिह्न होता है; ${it('e')} (और) पर नहीं। ${it("Ho, hai, ha, hanno")} एक मौन <i>h</i> रखते हैं ताकि वे ${it('o')} (या), ${it('ai')} (को), ${it('a')} (को) और ${it('anno')} (साल) से भ्रमित न हों।</li>
        <li>बड़े L वाला ${it("Lei")} औपचारिक “आप” है, और ${it('lui')} तथा ${it('lei')} जैसी ही क्रिया लेता है: ${it("Lei è di Roma?")} (क्या आप रोम से हैं?, किसी ऐसे वयस्क से कहा गया जिसे आप नहीं जानते)।</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere और avere, एक-एक पुरुष करके",
  },
  {
    kicker: '1.8 · family vocabulary', title: "एक परिवार को नाम देना", sub: "रिश्तेदार, और जब अधिकारवाचक अपना उपपद छोड़ देता है",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "“io” से हर रिश्तेदार तक",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "क्या पसंद है और क्या सोचते हैं, यह कहना", sub: "piacere, और उसके जैसी क्रियाएँ",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "सुनें: विरोध के साथ एक राय")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "क्रिया पसंद की गई चीज़ के पीछे चलती है",
  },
  {
    kicker: '1.10 · circumlocution', title: "जब आपके पास शब्द न हो", sub: "घुमाकर कहना और भावार्थ",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "शब्द की जगह एक वर्णन",
  },
  {
    kicker: '1.11 · pronunciation', title: "बलाघात और दोहरे व्यंजन", sub: "आवाज़ कहाँ गिरती है, और कितनी देर टिकती है",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "सुनें")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "सुनें")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
  {
    kicker: "परीक्षा · बहुविकल्पीय", title: "बहुविकल्पीय कैसे काम करता है", sub: "पाँच-पाँच के ग्यारह सेट",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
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
  land: { text: "कागज़ की उभरी राहत में इटली और उसके पड़ोसी। इतालवी इटली, सान मारीनो, वेटिकन सिटी और स्विट्ज़रलैंड में आधिकारिक है, और इस्त्रिया में सह-आधिकारिक।", facts: () => [["में आधिकारिक", M.OFFICIAL.join(', ')], ["इटली के क्षेत्र", `${M.REGIONS_IT} (${M.SPECIAL} विशेष क़ानून के साथ)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "सान मारीनो और वेटिकन सिटी: दो इतालवीभाषी राज्य, हर एक पूरी तरह इटली से घिरा और टाइलों के रूप में दिखाने के लिए बहुत छोटा।", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it}): ${p.def}।`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas के लिए लिखा एक लेख। मुख्य विचार वाक्य 2 है, वाक्य 1 नहीं; उसके बाद के वाक्य वे ब्योरे हैं जो उसे दिखाते हैं।", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "मुख्य विचार और उसके ब्योरे" : p.main > 0.5 && p.back < 0.5 ? "मुख्य विचार" : "अभी कुछ नहीं"]]; } },
  flyer: { text: "Atlas के लिए लिखा गया एक पर्चा: प्रचार सामग्री। उसकी उद्देश्य-पंक्ति न्योता देती है; छोटी पंक्तियाँ वे विवरण रखती हैं जो प्रश्न माँगता है।", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita (मुफ़्त)"]] },
  chart: { text: `${M.SURVEY.n} परिवारों का एक सर्वेक्षण (काल्पनिक): माता-पिता के काम करते समय छोटे बच्चों की देखभाल कौन करता है। एक से अधिक उत्तर की अनुमति थी, इसलिए पट्टियों का योग 100% से ज़्यादा है।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "वह पंक्ति जिसे रिपोर्ट अलग से उठाती है: नर्सरी (asilo nido), जिसका उपयोग तीन में से एक से भी कम परिवार करते हैं।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक माँ, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "टाइलों के रूप में एक वाक्य। संज्ञा (नीली) लिंग और वचन तय करती है; उपपद और विशेषण दोनों में उसके अनुसार चलते हैं, क्रिया वचन में। बटन: पहले लिंग, फिर वचन; लाल का अर्थ स्त्रीलिंग या बहुवचन है।", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "वर्तमान काल में Essere और avere। Avere आयु, भूख, प्यास, ठंड, गर्मी और सही होना भी कहता है, जहाँ अंग्रेज़ी “to be” कहती है।", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "तीन पीढ़ियों का एक परिवार: पीछे दादा-दादी, फिर उनके बच्चे, फिर पोते-पोतियाँ।", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“io” से एक रिश्तेदार तक का संबंध, अधिकारवाचक के साथ और बिना उपपद के: एकवचन परिवार की संज्ञा।", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "piacere के साथ एक राय। जो पसंद किया जाता है वह कर्ता है: क्रिया उसी से मेल खाती है (piace, piacciono), पसंद करने वाले व्यक्ति से नहीं।", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "घुमा-फिराकर कहना: वाक्य आगे चलता है, जहाँ शब्द होना था वहाँ एक वर्णन के साथ।", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `वह शब्द जो वक्ता के पास नहीं है (“${M.GAP.missing}”)। अंग्रेज़ी पर चले जाने से बात हाथ से जाती है; वर्णन करने से बनी रहती है।`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले से कभी देखे नहीं गए। कम से कम एक सांस्कृतिक तुलना का न्योता देता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "एक सेट का स्रोत: पढ़ने वाले भाग में एक पाठ (लेख, चार्ट, साहित्यिक पाठ, विज्ञापन), सुनने वाले भाग में एक रिकॉर्डिंग।", facts: () => [["परीक्षा में सेट", `${M.EXAM.sets}`]] },
  five: { text: "हर सेट में पाँच प्रश्न, सब इतालवी में, स्रोत के क्रम में।", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
