// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कला और रचनात्मकता", sub: "एक समुदाय क्या बनाता है, और क्या कहता है",
    body: `
      <p class="lede">इकाई 3 पूछती है कि कला रोज़मर्रा के जीवन को कैसे आकार देती है, किसी संस्कृति के दृष्टिकोणों को कैसे प्रतिबिंबित करती और चुनौती देती है, समुदाय उसकी क़द्र कैसे करते हैं, और वह इतिहास कैसे दर्ज करती है।</p>
      <p>आकृति फ़्रेंच-भाषी दुनिया में कला और उत्सवों के पाँच स्थान टिकाती है:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>इकाई के संदर्भ हैं वास्तुकला, कलात्मक विरासत, सौंदर्य और सौंदर्यशास्त्र, फ़ैशन और डिज़ाइन, साहित्य, और दृश्य तथा प्रदर्शन कलाएँ। इसके दो मूल प्रश्न, CED की फ़्रेंच में: ${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} और ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>यह इकाई दो बार मायने रखती है। इसके पठन-कौशल (आँकड़े, रुझान, पाठ कैसे बना है) पूरे बहुविकल्पीय खंड में चलते हैं। और यहीं कोर्स प्रोजेक्ट बनता है: शोध, एक रूपरेखा, और वह Project Presentation जो आप परीक्षा के दिन देते हैं।</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "कला और उत्सवों के पाँच स्थान",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "एक वाद्य, उत्पाद के रूप में", sub: "कोरा, ग्रियो, और वे क्यों मायने रखते हैं",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "सुनें: कोरा के बारे में एक वाक्य")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "एक दृष्टिकोण पर खड़ा एक वाद्य",
  },
  {
    kicker: '3.2 · data points', title: "आँकड़े पढ़ना", sub: "एक चार्ट और उस पर बात करने वाली रिपोर्ट",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '3.3 · patterns and trends', title: "पैटर्न और रुझान", sub: "क्या बदलता है, और कब मुड़ता है",
    body: `
      <p class="lede">रुझान कई आँकड़ों की साझा दिशा है। रुझान के प्रश्न पूछते हैं कि किस ओर, कब मुड़ा, और कितना।</p>
      <p>आकृति एक शहर के कला संग्रहालय के छह वर्षों के आगंतुक, हज़ार में दिखाती है (काल्पनिक):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>इसे एक मोड़ वाली कहानी की तरह पढ़ें। आगंतुक ${T.v[0]} हज़ार से गिरकर ${T.years[lo]} में ${T.v[lo]} हज़ार रह गए (लाल), फिर उसके बाद हर साल बढ़े, और ${T.years[up]} में ${T.years[0]} के स्तर से आगे निकल गए।</p>
      <p>रुझानों की फ़्रेंच को एक समूह के रूप में सीखना अच्छा है:</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")} (बढ़ना); ${fr("diminuer, baisser, chuter")} (गिरना); ${fr("rester stable")} (स्थिर रहना)।</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")} (शिखर पर पहुँचना / सबसे नीचे जाना); ${fr('dépasser')} (आगे निकलना); ${fr("se redresser, reprendre")} (उबरना)।</li>
        <li>${fr("le double, la moitié, un tiers")}; ${fr("une hausse de 20 %")}, ${fr("une baisse de 20 %")}; ${fr("sept sur dix")}।</li>
      </ul>
      <p>एक आम विकल्प: ${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} यहाँ सही है। इसके जाल: ${fr("a diminué de façon constante")} (यह केवल एक बार गिरा) और ${fr("est restée stable")} (यह कभी नहीं गिरा)। फ़्रेंच संख्याओं में दशमलव-चिह्न अल्पविराम होता है और हज़ारों के लिए रिक्त स्थान: ${fr('1 000')}, ${fr('2,5 %')}।</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "एक गिरावट, फिर उबरना",
  },
  {
    kicker: '3.4 · how an article is organized', title: "लेख कैसे बनता है", sub: "शुरुआती खिंचाव, पृष्ठभूमि, विस्तार, आवाज़, निष्कर्ष",
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr("Comment l’article est-il organisé ?")} or ${fr("Quel est le rôle de la troisième phrase ?")}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr("d’abord… ensuite… enfin")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "हर वाक्य और उसका काम",
  },
  {
    kicker: '3.5 · literary text', title: "एक साहित्यिक पाठ", sub: "Hugo, और कविता का आकार",
    body: `
      <p class="lede">Literary Text एक पठन-कार्य है: एक कविता, एक कहानी, एक दृश्य। प्रश्न पूछते हैं कि इसका क्या अर्थ है और यह कैसे बना है।</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "कविता सुनिए", 'lecture')}
      <p>(“कल, भोर में, जिस घड़ी देहात उजला होता है, मैं निकल पड़ूँगा। देखो, मैं जानता हूँ कि तुम मेरी राह देख रही हो…”)</p>
      <p>संरचना <b>भविष्य काल में कही गई एक यात्रा</b> है, जिसे आकृति में तीन क़दमों में खींचा गया है, हर छंद के लिए एक: निकल पड़ना (${fr("je partirai, j’irai")}), स्वयं चलना (${fr("je marcherai")}), पहुँचना। ग्यारह पंक्तियों तक पाठक मान सकता है कि यह कोई प्रेमी है जो किसी से मिलने जा रहा है। पंक्ति 11 इसे मोड़ देती है (लाल): ${fr("je mettrai sur ta tombe")}। जो ‘तुम’ राह देख रही है, वह मर चुकी है। Hugo ने कविता पर 3 सितंबर 1847 की तारीख़ डाली, जो उनकी बेटी Léopoldine की मृत्यु की चौथी बरसी की पूर्व-संध्या थी।</p>
      <p>इस जैसी कविता पर प्रश्न:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} सामान्य भविष्य काल (${fr("le futur simple")})।</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} कि वह व्यक्ति मर चुका है: कविता का मोड़।</li>
        <li>साहित्य की शब्दावली: ${fr("le vers")} (पंक्ति), ${fr("la strophe")} (छंद), ${fr("le ton")}, ${fr("la répétition")}, ${fr('l’anaphore')} (${fr("j’irai… j’irai")})।</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "तीन छंद, एक यात्रा",
  },
  {
    kicker: '3.6 · promotional material', title: "एक पोस्टर", sub: "शीर्षक, ब्योरे, और कार्रवाई का आह्वान",
    body: `
      <p class="lede">प्रचार-सामग्री आपसे कुछ करवाने के लिए बनाई जाती है। इसकी संरचना लगभग हमेशा वही होती है: ध्यान खींचने वाला शीर्षक, जानकारी देने वाले ब्योरे, कार्रवाई का आह्वान।</p>
      <p>Atlas के लिए लिखा एक पोस्टर (उत्सव काल्पनिक है):</p>
      ${passage(M.POSTER.lines)}
      <p>शीर्षक (नीला) आयोजन का नाम बताता है; पंक्तियाँ 3 से 5 वे तथ्य हैं जो पाठक को चाहिए (कब, कहाँ, कितना, बच्चों के लिए क्या); पंक्ति ${M.POSTER.call + 1} (लाल) कार्रवाई का आह्वान है: ${fr(M.POSTER.lines[M.POSTER.call])} ध्यान दें ${fr('vous')}: फ़्रेंच विज्ञापन आम तौर पर जनता को ${fr('vous')} कहकर संबोधित करता है, जो एक साथ शिष्ट और बहुवचन है, जबकि स्पेनिश पोस्टर अक्सर ${fr('tú')} कहेगा।</p>
      <p>समय और तारीख़ें फ़्रेंच तरीक़े से पढ़ें: ${fr("14 h")} यानी दोपहर 2 बजे, और दिन महीने से पहले आता है (${fr("le 1er juin")}, पहली तारीख़ के लिए ${fr('1er')} के साथ)। पोस्टरों के प्रश्न श्रोता (${fr("À qui s’adresse l’affiche ?")}), उद्देश्य, ब्योरों और अनुमान के बाद आते हैं: ${fr("dans la limite des places disponibles")} (जब तक जगह है) संकेत देता है कि जल्दी पहुँचना समझदारी है।</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "पोस्टर आपसे क्या करने को कहता है",
  },
  {
    kicker: '3.7 · relative pronouns', title: "qui और que से विचार जोड़ना", sub: "संबंधवाचक सर्वनाम, जुड़ाव के साधन के रूप में",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr("le griot")} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr("l’artiste qui expose")}), ${fr('que')} its object (${fr("le tableau que nous avons vu")}). ${fr("Que")} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr("Dont")} replaces ${fr('de')} + a noun: ${fr("parler de ce peintre")} → ${fr("le peintre dont je t’ai parlé")}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr("les fresques que j’ai vues")}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "दो वाक्य एक बनते हैं",
  },
  {
    kicker: '3.8 · transitions', title: "संक्रमण (transitions)", sub: "वे शब्द जो श्रोता को बताते हैं कि आप कहाँ जा रहे हैं",
    body: `
      <p class="lede">संक्रमण-शब्द दिशा-सूचक हैं: हर एक श्रोता को बताता है कि अगला विचार पिछले से कैसे जुड़ता है। पटल उन्हें काम के अनुसार समूहों में रखता है, एक बार में एक पंक्ति।</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>दो सावधानियाँ:</p>
      <ul>
        <li>${fr("Bien que")} (हालाँकि) के साथ संभावनार्थ (subjunctive) आता है: ${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")} (भले ही) के साथ निश्चयार्थ (indicative): ${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} वह कारण देता है जिसे श्रोता पहले से मानता है; ${fr("parce que")} नई जानकारी देता है; ${fr("c’est pourquoi")} और ${fr('donc')} परिणाम बताते हैं।</li>
      </ul>
      <p>प्रस्तुति के लिए वे संक्रमण-शब्द जोड़ें जो भाषण को ढाँचा देते हैं: ${fr("Tout d’abord…")}, ${fr("Un autre facteur important est…")}, ${fr('Enfin…')}, ${fr("Pour conclure…")}। बोलने में वे वही करते हैं जो काग़ज़ पर अनुच्छेद करते हैं।</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "सुनें: भाषण में संक्रमण-शब्द")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "संक्रमण-शब्द, एक-एक काम के अनुसार",
  },
  {
    kicker: '3.9 · comparisons', title: "तुलना करना", sub: "plus, moins और aussi … que",
    body: `
      <p class="lede">तुलना कला का वर्णन करने का व्याकरण है: यह इमारत, वह शैली, तब और अब।</p>
      <p>आकृति में गिरजाघर (नीला) संग्रहालय के बग़ल में अपनी ऊँचाई बदलता है, और लाल रेखा संग्रहालय की ऊँचाई चिह्नित करती है:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>विशेषणों के साथ: ${fr("plus / moins / aussi + विशेषण + que")}। विशेषण फिर भी संज्ञा के अनुसार बदलता है: ${fr("La tour est plus haute que le musée.")}</li>
        <li>संज्ञाओं के साथ: ${fr("plus de / moins de / autant de + संज्ञा + que")} (${fr("autant de tableaux que")}); क्रियाओं के साथ, ${fr("plus que, moins que, autant que")} (${fr("Elle peint plus que moi.")})।</li>
        <li>जब विशेषण संज्ञा के बाद आता है, तब उत्कृष्टतावाचक में निश्चयवाचक शब्द दोहराया जाता है: ${fr("l’œuvre la plus célèbre du musée")}। ध्यान दें, उसके बाद ${fr('de')} (में / का) आता है, ${fr('dans')} नहीं।</li>
        <li>अनियमित रूप: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}। ${fr("Meilleur")} विशेषण है (एक बेहतर फ़िल्म), ${fr('mieux')} क्रिया-विशेषण (वह बेहतर गाती है)।</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "ज़्यादा ऊँचा, उतना ही ऊँचा, कम ऊँचा",
  },
  {
    kicker: '3.10 · register', title: "Tu या vous", sub: "एक दोस्त, या एक निर्णायक-मंडल",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `सुनें: ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '3.11 · research strategies', title: "प्रोजेक्ट पर शोध", sub: "स्रोतों से कारकों तक",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr("D’après un article de…")}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "हर स्रोत एक कारक से जुड़ा",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Project Presentation", sub: `तैयारी के ${M.PRES.prep} मिनट, बोलने के ${M.PRES.talk}`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "सुनें: एक शुरुआत")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "पाँच भाग, बोलने के क्रम में",
  },
  {
    kicker: '3.13 · rate and intonation', title: "गति और स्वर-उतार", sub: "कथन प्रश्न कैसे बन जाता है",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "सुनें: प्रश्न" : "सुनें: कथन")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "स्वर की ऊँचाई, अक्षर-दर-अक्षर",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "अटलांटिक के दोनों ओर की फ़्रेंच-भाषी दुनिया: फ़्रांस, पश्चिम अफ़्रीका, हैती और क्यूबेक।", facts: () => [["स्थान टिकाए गए", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.fr})।`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "संग्रहालय: वह पट्टी जिसे रिपोर्ट अलग से उठाती है, और स्कूल की सैर से समझाती है।", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक युवा मॉन्ट्रियलवासी, Atlas के लिए लिखा गया, क्यूबेक की फ़्रेंच में।", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "वह वर्ष जब रुझान टूटता है: सबसे निचला बिंदु, जिसके बाद हर वर्ष ऊपर जाता है।", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["फिर से ऊपर " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas के लिए लिखा एक लेख, वाक्य-दर-वाक्य: हर एक क्या करता है।", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »: तीन छंद, बारह पंक्तियाँ, भविष्य काल में कही गई एक यात्रा।", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "यात्रा, एक बार में एक छंद। तीसरा (लाल) कविता को मोड़ देता है: राह देखने वाला क़ब्र में है।", facts: s => [["दिखाए गए छंद", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Atlas के लिए लिखा एक पोस्टर: शीर्षक, ब्योरे, कार्रवाई का आह्वान।", facts: () => [["कार्रवाई का आह्वान", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "संबंधवाचक उपवाक्य वाला एक वाक्य: qui दोहराए गए कर्ता की जगह लेता है।", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "दूसरा वाक्य। इसका कर्ता पहले वाक्य के कर्ता को दोहराता है, इसलिए यह एक संबंधवाचक उपवाक्य बन सकता है।", facts: () => [['', M.REL.b]] },
  transitions: { text: "काम के अनुसार समूहों में रखे संक्रमण-शब्द।", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "एक काल्पनिक संग्रहालय (बाएँ) और गिरजाघर (दाएँ)।", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "संग्रहालय की ऊँचाई, आर-पार ले जाई गई: उसके ऊपर, plus haut; बराबर, aussi haut que; नीचे, moins haut।", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "दूरी के रूप में शिष्टता-स्तर: दोस्त के लिए tu, निर्णायक-मंडल के लिए vous।", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `एक अभ्यास-विषय के लिए शोध: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `पाँच भागों में प्रस्तुति: ${M.PRES.talk} मिनट, कम से कम ${M.PRES.factors} कारक।`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "वही शब्द कथन और प्रश्न के रूप में: केवल आख़िरी अक्षर की स्वर-ऊँचाई अलग है।", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
