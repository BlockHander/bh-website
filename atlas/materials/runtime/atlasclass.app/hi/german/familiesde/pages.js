// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "परिवार और समुदाय", sub: "जर्मन-भाषी दुनिया, और पाठ्यक्रम कैसे चलता है",
    body: `
      <p class="lede">AP German संवाद का पाठ्यक्रम है: जो जर्मन आप पढ़ते और सुनते हैं उसे समझना, और असली जगहों के असली जीवन के बारे में अपनी बात समझा पाना।</p>
      <p>जर्मन ${M.COUNTRIES} देशों की आधिकारिक भाषा है: ${M.REGIONS.map(r => de(r.de)).join(', ')}, और ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')} (बेल्जियम का जर्मन-भाषी पूर्वी भाग), तथा ${de("Südtirol")} में, जो इटली का एक प्रांत है। आकृति उन्हें एक-एक करके रोशन करती है; सबसे छोटे पिन हैं। पाठ्यक्रम चाहता है कि आप इन जगहों को समुदायों की तरह जानें, सूची की तरह नहीं: लोग क्या बनाते हैं, क्या करते हैं, और क्यों।</p>
      <p>College Board पाठ्यक्रम को तीन <b>संवाद-विधाओं</b> पर खड़ा करता है:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>छह इकाइयाँ विषय हैं, व्याकरण के अध्याय नहीं: ${M.UNITS.join(', ')}। व्याकरण वहीं पढ़ाया जाता है जहाँ वह किसी कार्य के काम आता है। यहाँ हर अध्याय एक विषय लेता है, उसके सीखने के उद्देश्य, उसके कार्य-प्रकारों के पठन और ऑडियो, और उन कार्यों के लिए ज़रूरी व्याकरण।</p>
      <p>इकाई 1 पूछती है: ${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")} (परिवार और समुदाय आज की दुनिया को कैसे अनुभव करते हैं?)</p>
    `,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "जर्मन कहाँ बोली जाती है",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "उत्पाद, व्यवहार, दृष्टिकोण", sub: "लोग क्या बनाते हैं, क्या करते हैं, और क्यों",
    body: `
      <p class="lede">परीक्षा का हर सांस्कृतिक प्रश्न तीन शब्दों पर आ टिकता है, जिन्हें CED ठीक-ठीक परिभाषित करता है।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.def}।</li>`).join('')}</ul>
      <p>आकृति एक उदाहरण बनाती है। <b>उत्पाद</b> रविवार का केक है (नीला), जो अक्सर घर पर ही बनता है। <b>प्रथा</b> है ${de("Kaffee und Kuchen")}: रविवार की दोपहर लगभग तीन बजे परिवार, और अक्सर दादा-दादी भी, कॉफ़ी और केक के लिए मेज़ पर मिलते हैं। दोनों के नीचे <b>दृष्टिकोण</b> है (लाल): ${M.PPP[2].eg}।</p>
      <p>वह दृष्टिकोण कानून में लिखा है। जर्मनी में, मूल कानून (Basic Law) का अनुच्छेद 140 वाइमर संविधान का यह नियम बनाए रखता है कि रविवार विश्राम के दिन के रूप में सुरक्षित हैं, और अधिकांश दुकानें बंद रहती हैं; ऑस्ट्रिया भी रविवार को दुकानें बंद रखता है। इसका शब्द है ${de("die Sonntagsruhe")}, यानी रविवार की शांति।</p>
      <p>दृष्टिकोण को उस ज़मीन की तरह बनाया गया है जिस पर बाकी दोनों खड़े हैं, क्योंकि स्कोरिंग दिशानिर्देश उसे ऐसे ही इस्तेमाल करते हैं: सांस्कृतिक समझ में उच्च अंक के लिए ऐसे उदाहरण चाहिए जो समझाएँ कि उत्पाद या प्रथाएँ दृष्टिकोणों से कैसे जुड़ते हैं। केक का वर्णन करने से कम मिलता है; यह समझाने से अंक मिलता है कि दोपहर लंबी इसलिए है क्योंकि रविवार परिवार का होता है।</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "दृष्टिकोण पर खड़ा एक व्यवहार",
  },
  {
    kicker: '1.2 · the main idea', title: "मुख्य विचार के लिए पढ़ना", sub: "एक लेख: यह किस बारे में है, और क्यों लिखा गया?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वह वाक्य जिसके बारे में लेख है",
  },
  {
    kicker: '1.3 · supporting details', title: "सहायक ब्योरे", sub: "वह तथ्य खोजना जो प्रश्न माँगता है",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("स्मार्टफ़ोन")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "वे विवरण जो इसे दिखाते हैं",
  },
  {
    kicker: '1.4 · promotional material', title: "प्रचार सामग्री", sub: "एक पर्चा: वह किसके लिए है, और क्या चाहता है",
    body: `
      <p class="lede">Promotional Material चार पठन-कार्य प्रकारों में से एक है: विज्ञापन, फ़्लायर, ब्रोशर, या कोई वेब पेज जो कुछ बेचता या न्योता देता है।</p>
      <p>यह फ़्लायर Atlas के लिए लिखा गया था; ऑस्ट्रिया के ग्राट्स के लेन्ड जिले का रिपेयर कैफ़े काल्पनिक है (हालाँकि रिपेयर कैफ़े खुद जर्मन-भाषी देशों में आम हैं):</p>
      ${passage(M.FLYER.lines)}
      <p>इसका उद्देश्य (लाल रोशन) पंक्ति ${M.FLYER.purpose + 1} में है: ${de(M.FLYER.lines[M.FLYER.purpose])} यह लोगों को टूटी चीज़ें लाने और साथ मिलकर ठीक करने का न्योता देता है। आदेश-रूप ${de("साथ … लाइए")} पाठक को ${de('du')} कहकर संबोधित करता है, जैसा कि आम जनता के लिए बने अधिकांश विज्ञापन अब करते हैं।</p>
      <p>प्रचार-पाठ छोटी पंक्तियों में ब्योरे ठूँस देते हैं, और प्रश्न उन्हीं पर जाते हैं: कब (${de("jeden ersten Samstag im Monat")}), कितना (${de("Eintritt frei")}), कौन मदद करता है (${de('ehrenamtliche')} इलेक्ट्रीशियन, दर्ज़ी और बढ़ई), और सीमा (प्रति व्यक्ति ${M.FLYER.items} चीज़ें)। शीर्षक ${de("Wegwerfen? Nicht mit uns!")} (Throw it away? Not with us!) उस प्रथा के पीछे का दृष्टिकोण बताता है: चीज़ें सहेजने लायक हैं।</p>
    `,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "पर्चा क्या चाहता है",
  },
  {
    kicker: '1.5 · audio and chart', title: "ऑडियो और चार्ट", sub: "एक रेडियो रिपोर्ट और उसके बगल में एक सर्वेक्षण",
    body: `
      <p class="lede">Audio and Chart एक श्रवण-कार्य प्रकार है: आप एक चार्ट पढ़ते हैं, फिर उसी विषय पर एक ऑडियो स्रोत सुनते हैं, और प्रश्न हर एक के बारे में और दोनों को मिलाकर पूछे जाते हैं।</p>
      <p>चार्ट (वियना के ${M.SURVEY.n} परिवारों का एक काल्पनिक सर्वेक्षण):</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>अब रिपोर्ट, जिसमें एक रिपोर्टर और एक निवासी हैं (Atlas के लिए लिखी गई; ऑस्ट्रियाई आवाज़ें):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>ध्यान दीजिए कि ऑडियो चार्ट के साथ क्या करता है। वह ${M.SURVEY.rows[0][1]}% को शब्दों में बदल देता है (${de("fast zwei von drei")}, लगभग हर तीन में से दो) और सबसे छोटे स्तंभ (लाल) को अलग से उठाता है: ${de("weniger als jede fünfte")} परिवार किसी क्लब में सक्रिय है (${M.SURVEY.rows[M.CHART_KEY][1]}%)। फिर निवासी वह कारण देता है जो चार्ट नहीं दे सकता: ${de("Unter der Woche sind wir alle so eingespannt")} (हफ़्ते में हम सब इतने व्यस्त रहते हैं)।</p>
      <p>आवाज़ों में ऑस्ट्रिया को सुनिए: अभिवादन ${de("Grüß Gott")}, और ${de('fix')} ऑस्ट्रियाई अर्थ में “स्थिर, निश्चित”। जो प्रश्न स्रोतों को मिलाते हैं (${de("Laut der Tabelle und dem Bericht …")}) ठीक इसी को पुरस्कृत करते हैं: चार्ट से संख्या, आवाज़ से स्पष्टीकरण।</p>
    `,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "तीन लिंग, एक बहुवचन, और संज्ञा के बाद आने वाले शब्द",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "संज्ञा बदलती है; उसके शब्द उसके पीछे चलते हैं",
  },
  {
    kicker: '1.7 · the four cases', title: "चार कारक", sub: "उपपद बताता है कि कौन किसके साथ क्या करता है",
    body: `
      <p class="lede">जर्मन हर संज्ञा-पदबंध की वाक्य में भूमिका उसके उपपद पर चिह्नित करती है। ऐसे चार कारक हैं।</p>
      <p>आकृति के वाक्य में चारों हैं: ${de(M.SENTENCE.words.join(' ') + '.')} (${M.SENTENCE.en}) हर संज्ञा पुल्लिंग है, फिर भी उसका उपपद उसकी भूमिका के साथ बदलता है, और पीछे का बोर्ड वह रूप रोशन करता है जो वह लेता है:</p>
      <table class="data"><tr><th>कारक</th><th>प्रश्न</th><th>यहाँ</th><th>भूमिका</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>कर्म कारक (accusative) में केवल पुल्लिंग बदलता है: ${de("der → den")}। ${de("Die")} और ${de('das')} वैसे ही रहते हैं।</li>
        <li>पूर्वसर्ग एक निश्चित कारक लेते हैं: ${de("mit, bei, nach, von, zu, aus, seit")} संप्रदान कारक (dative) लेते हैं (${de("mit dem Opa")}); ${de("für, ohne, gegen, durch, um")} कर्म कारक (${de("für den Opa")})।</li>
        <li>संबंध कारक (genitive) ज़्यादातर लिखित रूप में है; बोलचाल में ${de('von')} + संप्रदान कारक अक्सर उसकी जगह लेता है (${de("der Ball von dem Nachbarn")}, ${de("vom Nachbarn")})।</li>
      </ul>
    `,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "हर उपपद अपने कारक को रोशन करता है",
  },
  {
    kicker: '1.8 · word order', title: "क्रिया दूसरे स्थान पर आती है", sub: "कुछ भी पहले आ सकता है; क्रिया कभी नहीं हिलती",
    body: `
      <p class="lede">जर्मन के कथन-वाक्य में चलित क्रिया दूसरा तत्व होती है। पहले क्या आए, यह आपकी पसंद है; क्रिया अपनी जगह रहती है, और अगर कोई और चीज़ आगे आ जाए तो कर्ता उसके पीछे चला जाता है।</p>
      <p>आकृति एक ही वाक्य के पदबंधों को स्थान 2 पर रखी क्रिया (लाल) के चारों ओर खिसकाती है:</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>पहले: ${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>तीनों का अर्थ है ${M.V2.en} तीसरा रूप केवल इसलिए संभव है क्योंकि कारक भूमिकाओं को चिह्नित करते हैं: ${de("den Enkel")} कर्म कारक में है, इसलिए वह जहाँ भी खड़ा हो, उसी से मिला जा रहा है। उसे पहले रखने से उस पर ज़ोर आता है (वह पोता है जिससे वह मिलने जाता है, कोई और नहीं)।</p>
      <ul>
        <li>पहले स्थान का तत्व लंबा हो सकता है: ${de("Jeden Sonntag nach dem Mittagessen besucht …")}; फिर भी वह एक ही गिना जाता है।</li>
        <li>${de("Und, aber, oder, denn, sondern")} गिनती से बाहर रहते हैं: ${de("…, aber am Sonntag besucht der Opa …")}।</li>
        <li>हाँ/नहीं वाले प्रश्न क्रिया को पहले रखते हैं: ${de("Besucht der Opa den Enkel?")} प्रश्नवाचक शब्द स्थान 1 लेते हैं: ${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>समय-सूचक पदबंध से शुरू करके क्रम उलट देना बोलने वाले कार्यों में संरचनाओं की विविधता दिखाने का एक तेज़ तरीका है।</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "सुनिए: पहले समय-सूचक पदबंध")}
    `,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "क्रिया दूसरा स्थान थामे रखती है",
  },
  {
    kicker: '1.9 · family vocabulary', title: "एक परिवार को नाम देना", sub: "रिश्तेदार, और लोगों के बनाए परिवार",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "“ich” से हर रिश्तेदार तक",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "क्या पसंद है और क्या सोचते हैं, यह कहना", sub: "gefallen, mögen, और कारण सहित राय",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "सुनें: विरोध के साथ एक राय")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "क्रिया पसंद की गई चीज़ के पीछे चलती है",
  },
  {
    kicker: '1.11 · circumlocution', title: "जब आपके पास शब्द न हो", sub: "घुमाकर कहना और भावार्थ",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "शब्द की जगह एक वर्णन",
  },
  {
    kicker: '1.12 · pronunciation', title: "उच्चारण और बलाघात", sub: "उमलाउट, ch, और बलयुक्त अक्षर",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "सुनें")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "बलयुक्त अक्षर, शब्द-दर-शब्द",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "Project Q&A", sub: "चार प्रश्न, हर एक दो बार सुना जाता है, हर एक के लिए 40 सेकंड",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
  {
    kicker: "परीक्षा · बहुविकल्पीय", title: "बहुविकल्पीय कैसे काम करता है", sub: "पाँच-पाँच के ग्यारह सेट",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "कागज़ की राहत-आकृति के रूप में मध्य यूरोप। जर्मन उत्तरी सागर और बाल्टिक से लेकर आल्प्स तक, महाद्वीप के बीच के हिस्से में बोली जाती है।", facts: () => [["में आधिकारिक", `${M.COUNTRIES} देश, और दक्षिण टिरोल (इटली)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["जर्मन", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["जर्मन", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.de}): ${p.def}।`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas के लिए लिखा गया एक लेख। मुख्य विचार वाक्य 2 है, वाक्य 1 नहीं; बाक़ी वे विवरण हैं जो उसे दिखाते हैं।", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "मुख्य विचार और उसके ब्योरे" : p.main > 0.5 && p.back < 0.5 ? "मुख्य विचार" : "अभी कुछ नहीं"]]; } },
  flyer: { text: "Atlas के लिए लिखा गया एक पर्चा: प्रचार सामग्री। उसकी उद्देश्य-पंक्ति न्योता देती है; छोटी पंक्तियाँ वे विवरण रखती हैं जो प्रश्न माँगता है।", facts: () => [['limit', `प्रति व्यक्ति ${M.FLYER.items} चीज़ें`], ['entry', "Eintritt frei (निःशुल्क)"]] },
  chart: { text: `${M.SURVEY.n} परिवारों का एक सर्वेक्षण (काल्पनिक): वे सप्ताहांत में क्या करते हैं। एक से ज़्यादा उत्तर की छूट थी, इसलिए स्तंभों का योग 100% से ज़्यादा है।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "वह पंक्ति जिसे रिपोर्ट अलग से उठाती है: क्लब, जिनमें पाँच में से एक से भी कम परिवार सक्रिय है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक रिपोर्टर और एक निवासी, Atlas के लिए लिखे गए, ऑस्ट्रियाई जर्मन में बोले गए।", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "टाइलों के रूप में एक वाक्य। संज्ञा (नीली) लिंग और वचन तय करती है; उपपद और विशेषण उसके पीछे चलते हैं, क्रिया उसके वचन के पीछे। घुंडियाँ: लिंग (लाल स्त्रीलिंग, नीली नपुंसकलिंग), फिर वचन (लाल बहुवचन)।", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "चारों कारकों वाला एक वाक्य। यहाँ हर संज्ञा पुल्लिंग है, इसलिए केवल उपपद दिखाता है कि हर एक की भूमिका क्या है।", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "हर कारक और लिंग में निश्चित उपपद। इसे सारणी की तरह सीखिए: पुल्लिंग का स्तंभ सबसे ज़्यादा बदलता है।", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "क्रिया दूसरे स्थान पर: आगे एक तत्व, फिर चलित क्रिया, फिर बाकी। जब कोई और चीज़ पहले आती है तो कर्ता क्रिया के पीछे चला जाता है।", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "तीन पीढ़ियों का एक परिवार: पीछे दादा-दादी, फिर उनके बच्चे, फिर पोते-पोतियाँ।", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“ich” से एक रिश्तेदार तक का संबंध, उसी नाम से जिससे वक्ता उसे पुकारेगा।", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "gefallen के साथ एक राय। जो पसंद है वह कर्ता है: क्रिया उसके अनुसार चलती है (gefällt, gefallen), और जिसे पसंद है वह व्यक्ति संप्रदान कारक में है (mir)।", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "घुमा-फिराकर कहना: वाक्य आगे चलता है, जहाँ शब्द होना था वहाँ एक वर्णन के साथ।", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `वह शब्द जो वक्ता के पास नहीं है (“${M.GAP.missing}”)। अंग्रेज़ी पर चले जाने से बात हाथ से जाती है; वर्णन करने से बनी रहती है।`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले से कभी देखे नहीं गए। कम से कम एक सांस्कृतिक तुलना का न्योता देता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "एक सेट का स्रोत: पढ़ने वाले भाग में एक पाठ (लेख, चार्ट, साहित्यिक पाठ, विज्ञापन), सुनने वाले भाग में एक रिकॉर्डिंग।", facts: () => [["परीक्षा में सेट", `${M.EXAM.sets}`]] },
  five: { text: "हर सेट में पाँच प्रश्न, सब जर्मन में, स्रोत के क्रम में।", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
