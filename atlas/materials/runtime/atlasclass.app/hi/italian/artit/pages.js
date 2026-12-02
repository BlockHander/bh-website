// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कला और रचनात्मकता", sub: "एक समुदाय क्या बनाता है, और क्या कहता है",
    body: `
      <p class="lede">इकाई 3 पूछती है कि कला रोज़मर्रा की ज़िंदगी को कैसे आकार देती है, कैसे किसी संस्कृति के दृष्टिकोणों को दर्शाती और उन्हें चुनौती देती है, समुदाय उसे कैसे मूल्य देते हैं और वह इतिहास को कैसे दर्ज करती है।</p>
      <p>आकृति इटली और इतालवी स्विट्ज़रलैंड में कलात्मक विरासत के छह स्थान चिह्नित करती है:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>इकाई के संदर्भ हैं: वास्तुकला, कलात्मक विरासत, सौंदर्य और सौंदर्यशास्त्र, फ़ैशन और डिज़ाइन, साहित्य, और दृश्य व प्रदर्शन कलाएँ। इसके आवश्यक प्रश्न, CED की इतालवी में: ${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} और ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>यह इकाई दो बार काम आती है। इसके पठन कौशल (आँकड़े, रुझान, पाठ की बनावट) पूरे बहुविकल्पीय खंड में चलते हैं। और इसके बोलने के कौशल (रजिस्टर, शोध, गति) वही हैं जिन पर प्रोजेक्ट प्रस्तुति को अंक मिलते हैं: अध्याय एक प्रस्तुति बनाने पर ख़त्म होता है।</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "कलात्मक विरासत के छह स्थान",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "एक वाद्य, उत्पाद के रूप में", sub: "वायलिन, कार्यशाला और ये क्यों मायने रखते हैं",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "सुनिए: क्रेमोना के बारे में एक वाक्य")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "एक दृष्टिकोण पर खड़ा एक वाद्य",
  },
  {
    kicker: '3.2 · data points', title: "आँकड़े पढ़ना", sub: "एक चार्ट और उस पर बात करने वाली रिपोर्ट",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '3.3 · patterns and trends', title: "पैटर्न और रुझान", sub: "क्या बदलता है, और कब मुड़ता है",
    body: `
      <p class="lede">रुझान कई आँकड़ों के बिंदुओं की मिली-जुली दिशा है। रुझान वाले प्रश्न पूछते हैं कि किस ओर, कब मोड़ आया और कितना।</p>
      <p>आकृति एक शहर के संग्रहालय के छह साल के दर्शक दिखाती है, हज़ारों में (काल्पनिक):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>इसे मोड़ वाली कहानी की तरह पढ़ें। दर्शक ${T.years[lo]} में ${T.v[0]} हज़ार से गिरकर ${T.v[lo]} हज़ार रह गए (लाल), फिर उसके बाद हर साल बढ़े और ${T.years[up]} में ${T.years[0]} के स्तर को पार कर गए।</p>
      <p>रुझानों की इतालवी एक समूह के रूप में सीखने लायक है:</p>
      <ul>
        <li>${it("aumentare, salire, crescere")} (बढ़ना); ${it("diminuire, scendere, calare")} (गिरना); ${it("rimanere stabile")} (स्थिर रहना)।</li>
        <li>${it("raggiungere il punto più alto / più basso")} (चरम पर पहुँचना / सबसे नीचे जाना); ${it('superare')} (आगे निकल जाना); ${it('riprendersi')} (उबरना)।</li>
        <li>${it("il doppio, la metà, un terzo")}; ${it("del 20%")} (20% से); ${it("sette su dieci")} (दस में सात)।</li>
      </ul>
      <p>एक आम विकल्प: ${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} यहाँ सही है। इसके जाल: ${it("è diminuito costantemente")} (यह सिर्फ़ एक बार गिरा) और ${it("è rimasto stabile")} (यह कभी नहीं गिरा)।</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "एक गिरावट, फिर उबरना",
  },
  {
    kicker: '3.4 · how an article is organized', title: "लेख कैसे बनता है", sub: "शुरुआती खिंचाव, पृष्ठभूमि, विस्तार, आवाज़, निष्कर्ष",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "हर वाक्य और उसका काम",
  },
  {
    kicker: '3.5 · literary text', title: "एक साहित्यिक पाठ", sub: "कोल्लोदी और शुरुआत की बनावट",
    body: `
      <p class="lede">साहित्यिक पाठ एक पठन कार्य का प्रकार है: कविता, कहानी या दृश्य। प्रश्न पूछते हैं कि उसका अर्थ क्या है और वह कैसे बना है।</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“एक समय की बात है… ‘एक राजा!’ मेरे छोटे पाठक तुरंत कहेंगे। नहीं, बच्चो, आप ग़लत हैं। एक समय की बात है, लकड़ी का एक टुकड़ा था। वह बढ़िया लकड़ी नहीं थी, बस लकड़ियों के ढेर का एक साधारण कुंदा था, जैसा सर्दियों में आग जलाने और कमरे गरम करने के लिए अंगीठियों और चूल्हों में डाला जाता है।”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "शुरुआत सुनिए", 'lecture')}
      <p>कार्लो कोल्लोदी (कार्लो लोरेंत्सिनी का उपनाम, जो फ़्लोरेंस के थे) ने 1883 में <i>Pinocchio</i> को पुस्तक के रूप में प्रकाशित किया। इसकी पहली पंक्तियाँ एक <b>उलटाव</b> के रूप में बनी हैं, जिसे आकृति में सीढ़ियों की तरह खींचा गया है: परीकथा का सूत्र ${it("C’era una volta")} एक अपेक्षा खड़ी करता है (नीला), कल्पित पाठक उसे राजा से पूरा करते हैं, और कथावाचक उसे पलट देता है (लाल): राजा नहीं, लकड़ी का टुकड़ा, और वह भी साधारण।</p>
      <p>इस तरह के अंश पर प्रश्न:</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} राजा वाली परीकथा की शुरुआत।</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} यह पाठक को चौंकाता है और कथावाचक को बच्चों से सीधे बात करती एक चंचल आवाज़ बनाता है।</li>
        <li>साहित्य की शब्दावली: ${it("il narratore")}, ${it("il racconto")}, ${it("il tono")}, ${it("la metafora")}, ${it("il verso")} (पद्य की एक पंक्ति), ${it("la strofa")} (पद्य-खंड)।</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "एक अपेक्षा, फिर एक उलटाव",
  },
  {
    kicker: '3.6 · promotional material', title: "एक पोस्टर", sub: "शीर्षक, ब्योरे, और कार्रवाई का आह्वान",
    body: `
      <p class="lede">प्रचार सामग्री इसलिए बनती है कि आप कुछ करें। उसकी बनावट लगभग हमेशा एक जैसी होती है: ध्यान खींचने वाला शीर्षक, जानकारी देने वाले ब्योरे, और कुछ करने का आह्वान।</p>
      <p>Atlas के लिए लिखा एक पोस्टर (उत्सव काल्पनिक है):</p>
      ${passage(M.POSTER.lines)}
      <p>शीर्षक (नीला) आयोजन का नाम बताता है; पंक्तियाँ 3 से 5 वे तथ्य हैं जो पाठक को चाहिए (कब, कहाँ, कितना, बच्चों के लिए क्या); पंक्ति ${M.POSTER.call + 1} (लाल) कार्रवाई का आह्वान है: ${it(M.POSTER.lines[M.POSTER.call])} अनौपचारिक ${it('tu')} (${it("Suoni…? Iscriviti!")}) पर ध्यान दें: पोस्टर अपने पड़ोसियों से दोस्तों की तरह बात करता है।</p>
      <p>पोस्टर के प्रश्न श्रोता (${it("A chi si rivolge?")}: मोहल्ले के संगीतकार और परिवार), उद्देश्य, ब्योरों और अनुमान के बारे में होते हैं: ${it("fino a esaurimento posti")} (जब तक सारी जगहें भर न जाएँ) सुझाता है कि जल्दी पहुँचना समझदारी है।</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "पोस्टर आपसे क्या करने को कहता है",
  },
  {
    kicker: '3.7 · relative pronouns', title: "che से विचारों को जोड़ना", sub: "संबंधवाचक सर्वनाम, जुड़ाव के साधन के रूप में",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("आर्टेमीज़िया जेंतिलेस्की")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "दो वाक्य एक बनते हैं",
  },
  {
    kicker: '3.8 · transitions', title: "संक्रमण (transitions)", sub: "वे शब्द जो श्रोता को बताते हैं कि आप कहाँ जा रहे हैं",
    body: `
      <p class="lede">संक्रमण शब्द दिशा-सूचक हैं: हर एक श्रोता को बताता है कि अगला विचार पिछले से कैसे जुड़ा है। बोर्ड उन्हें काम के अनुसार, एक-एक पंक्ति में समूहित करता है।</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>दो सावधानियाँ:</p>
      <ul>
        <li>${it("Anche se")} एक वाक्य के भीतर उपवाक्यों को जोड़ता है (${it("Anche se è caro, ne vale la pena.")}); ${it('tuttavia')} आमतौर पर पूर्णविराम या अर्धविराम के बाद नया वाक्य शुरू करता है।</li>
        <li>${it("Poiché")} कारण देता है; ${it('perciò')} और ${it('quindi')} उसके बाद परिणाम देते हैं।</li>
      </ul>
      <p>प्रस्तुति के लिए वे संक्रमण जोड़ें जो भाषण को ढाँचा देते हैं: ${it("Prima di tutto…")}, ${it("Un altro fattore importante è…")}, ${it('Infine…')}, ${it("Per concludere…")}। बोले जाने पर वे वही करते हैं जो कागज़ पर अनुच्छेद करते हैं।</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "सुनें: भाषण में संक्रमण-शब्द")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "संक्रमण-शब्द, एक-एक काम के अनुसार",
  },
  {
    kicker: '3.9 · comparisons', title: "तुलना करना", sub: "più, meno और come",
    body: `
      <p class="lede">तुलना कला का वर्णन करने का व्याकरण है: यह इमारत, वह शैली, तब और अब।</p>
      <p>आकृति में गिरजाघर (नीला) संग्रहालय के बगल में अपनी ऊँचाई बदलता है, और लाल रेखा संग्रहालय की ऊँचाई दिखाती है:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>असमानता: संज्ञा या सर्वनाम से पहले ${it("più / meno + विशेषण + di")}, जो अपने उपपद से जुड़ जाता है (${it("del duomo, della chiesa")}); दो विशेषणों, क्रियाओं या पदबंधों की तुलना करते समय ${it('che')} (${it("più bello che utile")}, ${it("più a Roma che a Milano")})।</li>
        <li>समानता: ${it('come')} या ${it("tanto … quanto")}: ${it("alto come il duomo")}, ${it("tanto alto quanto il duomo")}।</li>
        <li>उत्कृष्टतावाचक: ${it("il / la / i / le + più + विशेषण + di")}: ${it("l’opera più famosa del museo")}।</li>
        <li>नियमित रूपों के साथ चार अनियमित रूप: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}। क्रियाविशेषणों के लिए, ${it("bene → meglio")}, ${it("male → peggio")}।</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "ज़्यादा ऊँचा, उतना ही ऊँचा, कम ऊँचा",
  },
  {
    kicker: '3.10 · register', title: "रजिस्टर", sub: "एक मित्र, या निर्णायकों का पैनल",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `सुनें: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '3.11 · research strategies', title: "प्रोजेक्ट पर शोध", sub: "स्रोतों से कारकों तक",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "हर स्रोत एक कारक से जुड़ा",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Project Presentation", sub: `तैयारी के ${M.PRES.prep} मिनट, बोलने के ${M.PRES.talk}`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "सुनें: एक शुरुआत")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "पाँच भाग, बोलने के क्रम में",
  },
  {
    kicker: '3.13 · rate and intonation', title: "गति और स्वर-उतार", sub: "कथन प्रश्न कैसे बन जाता है",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "सुनें: प्रश्न" : "सुनें: कथन")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "स्वर की ऊँचाई, अक्षर-दर-अक्षर",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "कागज़ की उभरी राहत में इटली और इतालवी स्विट्ज़रलैंड।", facts: () => [["चिह्नित स्थल", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.it})।`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "ओपेरा: सबसे छोटी पट्टियों में से दूसरी, जिसे रिपोर्ट पारिवारिक स्मृति से समझाती है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक युवा श्रोता, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "वह वर्ष जब रुझान टूटता है: सबसे निचला बिंदु, जिसके बाद हर वर्ष ऊपर जाता है।", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["फिर से ऊपर " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas के लिए लिखा एक लेख, वाक्य-दर-वाक्य: हर एक क्या करता है।", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "कोल्लोदी, Pinocchio की शुरुआत: परीकथा का सूत्र, एक अनुमान और एक उलटाव।", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "अपेक्षा और उलटाव"]] },
  climb: { text: "उलटाव: दो पंक्तियाँ राजा की अपेक्षा बनाती हैं (नीला); अगली दो लकड़ी का टुकड़ा देती हैं (लाल)।", facts: s => [["दिखाई गई पंक्तियाँ", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Atlas के लिए लिखा एक पोस्टर: शीर्षक, ब्योरे, कार्रवाई का आह्वान।", facts: () => [["कार्रवाई का आह्वान", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "सापेक्ष उपवाक्य वाला एक वाक्य: che दोहराए गए कर्ता की जगह लेता है।", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "दूसरा वाक्य। इसका कर्ता पहले वाक्य के कर्ता को दोहराता है, इसलिए यह एक संबंधवाचक उपवाक्य बन सकता है।", facts: () => [['', M.REL.b]] },
  transitions: { text: "काम के अनुसार समूहों में रखे संक्रमण-शब्द।", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "एक काल्पनिक संग्रहालय (बाएँ) और गिरजाघर (दाएँ)।", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "संग्रहालय की ऊँचाई, आगे ले जाई गई: उसके ऊपर, più alto; बराबर, alto come; नीचे, meno alto।", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "रजिस्टर दूरी के रूप में: दोस्त के लिए tu, पैनल के लिए औपचारिक voi।", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `एक अभ्यास-विषय के लिए शोध: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `पाँच भागों में प्रस्तुति: ${M.PRES.talk} मिनट, कम से कम ${M.PRES.factors} कारक।`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "वही शब्द कथन और प्रश्न के रूप में: केवल आख़िरी अक्षर की स्वर-ऊँचाई अलग है।", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
