// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कला और रचनात्मकता", sub: "एक समुदाय क्या बनाता है, और क्या कहता है",
    body: `
      <p class="lede">इकाई 3 पूछती है कि कला दैनिक जीवन को कैसे आकार देती है, कैसे किसी संस्कृति के दृष्टिकोणों को दर्शाती और चुनौती देती है, और कैसे इतिहास दर्ज करती है।</p>
      <p>चित्र स्पैनिश-भाषी दुनिया भर में कलात्मक विरासत के पाँच स्थान पिन करता है:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>इकाई के संदर्भ हैं वास्तुकला, कलात्मक विरासत, सौंदर्य और सौंदर्यशास्त्र, फ़ैशन और डिज़ाइन, साहित्य, और दृश्य और प्रदर्शन कलाएँ। इसके आवश्यक प्रश्न, CED की स्पैनिश में: ${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} और ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>यह इकाई दो बार मायने रखती है। इसके पठन कौशल (आँकड़े, रुझान, पाठ कैसे बना है) पूरे बहुविकल्पीय खंड में चलते हैं। और College Board की 2026–27 की पाठ्यक्रम परियोजना इस पर आधारित है, संगीत को लेंस बनाकर: परीक्षा के दिन आप जो Project Presentation देते हैं वह इसी अध्याय में बनती है।</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "कलात्मक धरोहर के पाँच स्थान",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "एक वाद्य, उत्पाद के रूप में", sub: "cajón, peña, और वे क्यों मायने रखते हैं",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "सुनें: cajón के बारे में एक वाक्य")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "एक दृष्टिकोण पर खड़ा एक वाद्य",
  },
  {
    kicker: '3.2 · data points', title: "आँकड़े पढ़ना", sub: "एक चार्ट और उस पर बात करने वाली रिपोर्ट",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '3.3 · patterns and trends', title: "पैटर्न और रुझान", sub: "क्या बदलता है, और कब मुड़ता है",
    body: `
      <p class="lede">रुझान कई आँकड़ा-बिंदुओं की मिली-जुली दिशा है। रुझान के प्रश्न पूछते हैं कि किस ओर, कब मुड़ा, और कितना।</p>
      <p>चित्र एक नगर संग्रहालय के छह वर्षों के आगंतुक हज़ारों में दिखाता है (काल्पनिक):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>इसे मोड़ वाली कहानी की तरह पढ़ें। आगंतुक ${T.years[lo]} (लाल) में ${T.v[0]} हज़ार से ${T.v[lo]} हज़ार तक गिरे, फिर हर वर्ष बढ़े, और ${T.years[up]} में ${T.years[0]} के स्तर को पार कर गए।</p>
      <p>रुझानों की स्पैनिश को एक समूह के रूप में सीखना उचित है:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")} (बढ़ना); ${es("disminuir, bajar, caer")} (गिरना); ${es("mantenerse estable")} (स्थिर रहना)।</li>
        <li>${es("alcanzar su punto más alto / más bajo")} (चरम पर पहुँचना / सबसे नीचे जाना); ${es('superar')} (पार करना); ${es('recuperarse')} (सँभलना)।</li>
        <li>${es("el doble, la mitad, un tercio")}; ${es("en un 20 %")} (20% से); ${es("de cada diez, siete")}।</li>
      </ul>
      <p>एक विशिष्ट विकल्प: ${es("El número de visitantes se recuperó y superó el nivel anterior.")} यहाँ सही। इसके जाल: ${es("disminuyó de forma constante")} (वह केवल एक बार गिरा) और ${es("se mantuvo estable")} (वह कभी नहीं गिरा)।</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "एक गिरावट, फिर उबरना",
  },
  {
    kicker: '3.4 · how an article is organized', title: "लेख कैसे बनता है", sub: "शुरुआती खिंचाव, पृष्ठभूमि, विस्तार, आवाज़, निष्कर्ष",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "हर वाक्य और उसका काम",
  },
  {
    kicker: '3.5 · literary text', title: "एक साहित्यिक पाठ", sub: "बेकर, और कविता का आकार",
    body: `
      <p class="lede">Literary Text एक पठन कार्य-प्रकार है: एक कविता, एक कहानी, एक दृश्य। प्रश्न पूछते हैं कि इसका क्या अर्थ है और यह कैसे बना है।</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“एक नज़र के लिए, एक दुनिया; एक मुस्कान के लिए, एक स्वर्ग; एक चुंबन के लिए… मैं नहीं जानता कि एक चुंबन के लिए तुम्हें क्या दे दूँ!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "कविता सुनिए", 'lecture')}
      <p>संरचना एक <b>क्रमिक वृद्धि (gradation)</b> है, चित्र में सीढ़ियों के रूप में खींची गई: हर पंक्ति बड़े उपहार के लिए अधिक देती है (एक नज़र, एक दुनिया; एक मुस्कान, एक स्वर्ग)। पहली दो पंक्तियाँ पूरी तरह समानांतर हैं (नीला)। तीसरी वैसे ही शुरू होती है और फिर टूट जाती है (लाल): चुंबन के लिए कोई इतना बड़ा मूल्य नहीं, और कविता अपना ही ढाँचा छोड़कर यह कहती है।</p>
      <p>इस जैसी कविता पर प्रश्न:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} समानांतरता (${es('paralelismo')})।</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} यह ढाँचे के लिए बहुत बड़ी भावना दिखाता है।</li>
        <li>साहित्य की शब्दावली: ${es("el verso")} (पंक्ति), ${es("la estrofa")} (पद), ${es("el tono")}, ${es("la metáfora")}, ${es("la exclamación")}।</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "हर उपहार पिछले से बड़ा",
  },
  {
    kicker: '3.6 · promotional material', title: "एक पोस्टर", sub: "शीर्षक, ब्योरे, और कार्रवाई का आह्वान",
    body: `
      <p class="lede">प्रचार सामग्री आपसे कुछ करवाने के लिए बनाई जाती है। उसकी संरचना लगभग हमेशा समान होती है: ध्यान खींचने वाली शीर्ष-पंक्ति, जानकारी देने वाले ब्योरे, कार्रवाई का आह्वान।</p>
      <p>Atlas के लिए लिखा गया एक पोस्टर (उत्सव काल्पनिक है):</p>
      ${passage(M.POSTER.lines)}
      <p>शीर्ष-पंक्ति (नीला) आयोजन का नाम बताती है; पंक्ति 3 से 5 वे तथ्य हैं जो पाठक को चाहिए (कब, कहाँ, कितना, बच्चों के लिए क्या); पंक्ति ${M.POSTER.call + 1} (लाल) कार्रवाई का आह्वान है: ${es(M.POSTER.lines[M.POSTER.call])} अनौपचारिक ${es('tú')} (${es("¿Tocas…? ¡Inscríbete!")}) पर ध्यान दें: पोस्टर अपने पड़ोसियों से मित्रों की तरह बात करता है।</p>
      <p>पोस्टरों के प्रश्न श्रोताओं (${es("यह किसे संबोधित है?")}: मोहल्ले के संगीतकार और परिवार), उद्देश्य, ब्योरों और अनुमान के बारे में होते हैं: ${es("hasta completar el aforo")} (जब तक भर न जाए) सुझाता है कि जल्दी पहुँचना समझदारी है।</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "पोस्टर आपसे क्या करने को कहता है",
  },
  {
    kicker: '3.7 · relative pronouns', title: "que से विचार जोड़ना", sub: "संबंधवाचक सर्वनाम, जुड़ाव के साधन के रूप में",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("फ्रीदा काहलो")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "दो वाक्य एक बनते हैं",
  },
  {
    kicker: '3.8 · transitions', title: "संक्रमण (transitions)", sub: "वे शब्द जो श्रोता को बताते हैं कि आप कहाँ जा रहे हैं",
    body: `
      <p class="lede">संक्रमण शब्द दिशा-सूचक हैं: हर एक श्रोता को बताता है कि अगला विचार पिछले से कैसे जुड़ा है। बोर्ड उन्हें भूमिका के अनुसार, एक बार में एक पंक्ति, समूहित करता है।</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>दो सावधानियाँ:</p>
      <ul>
        <li>${es("Aunque")} वाक्य के भीतर उपवाक्य जोड़ता है (${es("Aunque es caro, vale la pena.")}); ${es("sin embargo")} विराम या अर्धविराम के बाद नया वाक्य शुरू करता है।</li>
        <li>${es("Ya que")} पहले या बाद में कारण देता है; ${es("por eso")} बाद में परिणाम देता है।</li>
      </ul>
      <p>प्रस्तुति के लिए, वे संक्रमण शब्द जोड़ें जो भाषण को संरचना देते हैं: ${es("En primer lugar…")}, ${es("Otro factor importante es…")}, ${es("Por último…")}, ${es("Para concluir…")}। बोले जाने पर, वे वही करते हैं जो कागज़ पर अनुच्छेद करते हैं।</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "सुनें: भाषण में संक्रमण-शब्द")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "संक्रमण-शब्द, एक-एक काम के अनुसार",
  },
  {
    kicker: '3.9 · comparisons', title: "तुलना करना", sub: "más, menos और tan … como",
    body: `
      <p class="lede">तुलना कला का वर्णन करने का व्याकरण है: यह इमारत, वह शैली, तब और अब।</p>
      <p>चित्र में गिरजाघर (नीला) संग्रहालय के पास ऊँचाई बदलता है, और लाल रेखा संग्रहालय की ऊँचाई दर्शाती है:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>असमानता: ${es("más / menos + विशेषण + que")}। समानता: ${es("tan + विशेषण + como")}; संज्ञाओं के साथ, ${es("tanto, tanta, tantos, tantas + संज्ञा + como")} (${es("tantos cuadros como")})।</li>
        <li>उत्तमावस्था: ${es("el / la / los / las + más + विशेषण + de")}: ${es("la obra más famosa del museo")}।</li>
        <li>चार अनियमित रूप: ${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}। (${es("Mayor")} और ${es('menor')} आयु के लिए हैं; आकार के लिए, ${es("más grande")}।)</li>
        <li>संख्याओं के साथ, ${es("más de")}: ${es("más de cien cuadros")}।</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "ज़्यादा ऊँचा, उतना ही ऊँचा, कम ऊँचा",
  },
  {
    kicker: '3.10 · register', title: "रजिस्टर", sub: "एक मित्र, या निर्णायकों का पैनल",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `सुनें: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '3.11 · research strategies', title: "प्रोजेक्ट पर शोध", sub: "स्रोतों से कारकों तक",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "सुनें: एक शुरुआत")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "पाँच भाग, बोलने के क्रम में",
  },
  {
    kicker: '3.13 · rate and intonation', title: "गति और स्वर-उतार", sub: "कथन प्रश्न कैसे बन जाता है",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "सुनें: प्रश्न" : "सुनें: कथन")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "स्वर की ऊँचाई, अक्षर-दर-अक्षर",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "अटलांटिक के दोनों ओर की स्पैनिश-भाषी दुनिया।", facts: () => [["चिह्नित स्थल", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.es})।`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "फ़्लामेंको: दूसरी सबसे छोटी पट्टी, जिसे रिपोर्ट पारिवारिक स्मृति से समझाती है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक युवा श्रोता, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "वह वर्ष जब रुझान टूटता है: सबसे निचला बिंदु, जिसके बाद हर वर्ष ऊपर जाता है।", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["फिर से ऊपर " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas के लिए लिखा एक लेख, वाक्य-दर-वाक्य: हर एक क्या करता है।", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Bécquer, Rima XXIII: चार पंक्तियाँ, एक क्रमिक वृद्धि और एक टूटन।", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "क्रमिक वृद्धि: हर पंक्ति अधिक देती है। तीसरी और चौथी (लाल) ढाँचा तोड़ती हैं: कोई मूल्य पर्याप्त नहीं।", facts: s => [["दिखाई गई पंक्तियाँ", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Atlas के लिए लिखा एक पोस्टर: शीर्षक, ब्योरे, कार्रवाई का आह्वान।", facts: () => [["कार्रवाई का आह्वान", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "सापेक्ष उपवाक्य वाला एक वाक्य: que दोहराए गए कर्ता की जगह लेता है।", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "दूसरा वाक्य। इसका कर्ता पहले वाक्य के कर्ता को दोहराता है, इसलिए यह एक संबंधवाचक उपवाक्य बन सकता है।", facts: () => [['', M.REL.b]] },
  transitions: { text: "काम के अनुसार समूहों में रखे संक्रमण-शब्द।", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "एक काल्पनिक संग्रहालय (बाएँ) और गिरजाघर (दाएँ)।", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "संग्रहालय की ऊँचाई, आगे ले जाई गई: उसके ऊपर, más alto; बराबर, tan alto como; नीचे, menos alto।", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "शैली-स्तर दूरी के रूप में: मित्र के लिए tú, पैनल के लिए ustedes (या usted)।", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `एक अभ्यास-विषय के लिए शोध: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `पाँच भागों में प्रस्तुति: ${M.PRES.talk} मिनट, कम से कम ${M.PRES.factors} कारक।`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "वही शब्द कथन और प्रश्न के रूप में: केवल आख़िरी अक्षर की स्वर-ऊँचाई अलग है।", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
