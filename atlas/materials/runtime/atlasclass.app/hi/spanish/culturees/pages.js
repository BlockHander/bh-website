// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "सुनें", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "भाषा और संस्कृति", sub: "एक भाषा अपने बोलने वालों को कैसे ढोती है",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "vos और vosotros कहाँ बोले जाते हैं",
  },
  {
    kicker: '2.1 · tú and usted', title: "दूरी के रूप में शिष्टता-स्तर", sub: "तीन श्रोताओं से वही प्रश्न",
    body: `
      <p class="lede">रजिस्टर यह है कि आप किसी के साथ कितने औपचारिक हैं, और स्पैनिश में यह क्रिया में ही बना होता है। चित्र इसे दूरी के रूप में दिखाता है।</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>वही सवाल, तीन दूरियाँ। दोस्त से दूरी कम है: ${es('tú')}, ${es('vienes')}। किसी बुज़ुर्ग पड़ोसी से यह बढ़ जाती है: ${es('usted')}, जिसमें अन्य पुरुष की क्रिया लगती है (${es('viene')})। प्रिंसिपल से यह फिर बढ़ती है, ${es('usted')} के ऊपर एक पदवी (${es("señora directora")}) के साथ।</p>
      <p>पढ़ते समय रजिस्टर एक सबूत भी है। जो पाठ अपने पाठक को ${es('tú')} (${es("¿Vienes a estudiar…?")}) कहकर संबोधित करे, वह युवाओं या हमउम्रों के लिए है; जो ${es('usted')} (${es("Estimado cliente, le informamos…")}) इस्तेमाल करे, वह औपचारिक है, अक्सर कोई व्यवसाय या संस्था। अभिप्रेत पाठकवर्ग (${es("¿A quién va dirigido el texto?")}) वाले प्रश्नों का उत्तर अक्सर <i>आप</i> के रूप से मिल जाता है।</p>
      <p>और यह जगह के साथ बदलता है। कोलंबिया और कोस्टा रिका के कुछ हिस्सों में कई परिवार आपस में ${es('usted')} इस्तेमाल करते हैं, दूरी के बजाय स्नेह के संकेत के तौर पर। नियम यह नहीं है कि “usted ठंडा है”; नियम यह है कि “पहले सुनो, फिर वैसा ही बोलो।”</p>
`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "“आप” कहने के पाँच तरीके", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">परीक्षा में आपको ये पाँचों सुनने को मिलेंगे, क्योंकि उसके स्रोत पूरे स्पैनिश-भाषी संसार से आते हैं। आपको सबको पहचानना है, और अपने लिए एक ही प्रणाली लगातार इस्तेमाल करनी है।</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>प्रयोग</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>वर्तमान काल के ${es('vos')} रूपों में ज़ोर अंत पर पड़ता है: ${es('hablás')}, ${es('comés')}, ${es('vivís')}; और <i>आप हैं</i> के लिए ${es("vos sos")}।</li>
        <li>${es("Usted")} और ${es('ustedes')} अन्य पुरुष के रूप लेते हैं, क्योंकि ऐतिहासिक रूप से वे पदवियाँ थीं: ${es("vuestra merced")}, <i>आपकी कृपा</i>।</li>
        <li>${es('vosotros')} वाली पंक्ति (चित्र में नीली) सिर्फ़ स्पेन की है: ${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>अपने बोलने और लिखने के लिए कोई भी रूप सही है; एक ही वाक्य में उन्हें मिलाना सही नहीं है। दोस्तों के लिए ${es('tú')} (या ${es('vos')}) और औपचारिक के लिए ${es('usted')} चुनें, और अपने चुनाव के साथ आने वाली क्रियाएँ और सर्वनाम बनाए रखें (${es('te')} के साथ ${es('tú')}, ${es('le/lo/la')} के साथ ${es('usted')})।</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "सुनिए: vos, अर्जेंटीना से", 'es-AR')}
`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "पाँच रूप, एक बार में एक पंक्ति",
  },
  {
    kicker: '2.3 · the intended audience', title: "यह किसके लिए है?", sub: "एक लेख और एक चार्ट",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es("¿Vienes a estudiar a Medellín?")} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es("Nuestro consejo…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "वह पंक्ति जो अपने पाठक का नाम लेती है",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "दो दृष्टिकोण", sub: "एक ऑडियो रिपोर्ट",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "रिपोर्ट सुनिए", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "दो नज़रिए, एक गाँठ",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "कविता में लहजा", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">साहित्यिक पाठ पढ़ने का एक कार्य-प्रकार है: कविता, कहानी या दृश्य। लहजे वाले प्रश्न पूछते हैं कि आवाज़ क्या महसूस करती है, और प्रमाण शब्दों जितना ही रूप में भी होता है।</p>
      ${verse(M.POEM.lines)}
      <p>गुस्तावो अदोल्फो बेकेर (1836–1870) ने स्पैनिश में सबसे ज़्यादा उद्धृत प्रेम-कविताएँ लिखीं; Rimas उनकी मृत्यु के अगले साल छपी। पंक्ति दर पंक्ति: काली अबाबीलें लौटेंगी और तुम्हारी बालकनी पर अपने घोंसले लटकाएँगी (चित्र में नीला), लेकिन जो रुककर तुम्हारी सुंदरता और मेरी खुशी को निहारती थीं, जिन्होंने हमारे नाम सीखे थे, ${es("ésas… ¡no volverán!")} (लाल)।</p>
      <p>लहजा उदासीन-सा, पुरानी यादों वाला और हार मान चुका है, और यह रचना की बनावट से बनता है। हर पद लौटने का वादा करता है (${es('volverán')}) और अगला पद उसे छीन लेता है (${es("no volverán")})। तीन बिंदु (${es('Ésas…')}) चोट से पहले का ठहराव हैं। पुरानी वर्तनी पर ध्यान दें: बेकेर के संस्करणों में पूर्वसर्ग ${es('a')} एक्सेंट के साथ लिखा जाता था, ${es('á')}; आज उस पर एक्सेंट नहीं लगता।</p>
`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "क्या लौटता है, और क्या नहीं लौटेगा",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "कहानी सुनाना", sub: "दृश्य imperfect में, घटनाएँ preterite में",
    body: `
      <p class="lede">स्पैनिश की हर कहानी एक साथ दो भूतकाल इस्तेमाल करती है। Imperfect दृश्य रचता है; preterite कथानक को आगे बढ़ाता है।</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "कहानी सुनें")}
      <p>चित्र की समय-रेखा पर imperfect अवधियाँ हैं (नीला): ${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')} चल रही थीं, जिनकी शुरुआत या अंत दिखाई नहीं देता। Preterite खूँटियाँ हैं (लाल): ${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')} हुईं, दृश्य के भीतर एक के बाद एक।</p>
      <ul>
        <li><b>Imperfect</b>: पृष्ठभूमि, वर्णन, समय और मौसम (${es("era, hacía frío")}), जो चल रहा था (${es('preparaba')}), जो पहले होता रहता था।</li>
        <li><b>Preterite</b>: क्रम से पूरी हुई घटनाएँ, खासकर ${es("de repente")} के बाद।</li>
      </ul>
      <p>आखिरी पंक्ति में दोनों हैं: ${es("entró mi prima, que llegaba de Madrid")}। वह अंदर आई (एक घटना); वह मैड्रिड से आ रही थी (उसकी पृष्ठभूमि)। पढ़ते समय यह बदलाव बताता है कि क्रिया कब शुरू होती है; लिखते समय इसे सही रखना उन संरचनाओं की विविधता दिखाता है जिन्हें भाषा-नियंत्रण वाली पंक्ति पुरस्कृत करती है।</p>
`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "पट्टियाँ और खंभे",
  },
  {
    kicker: '2.7 · the two past tenses', title: "भूतकाल बनाना", sub: "celebrar, preterite और imperfect में",
    body: `
      <p class="lede">बोर्ड एक नियमित क्रिया को दोनों भूतकालों में, एक-एक पुरुष के हिसाब से, रूपांतरित करता है।</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Preterite में ${es('yo')} और ${es('él')} पर लिखित एक्सेंट होते हैं: ${es("celebré, celebró")}। इनके बिना ${es('celebro')} वर्तमान काल है।</li>
        <li>${es('nosotros')} का preterite वर्तमान काल जैसा ही है (${es('celebramos')}); संदर्भ तय करता है।</li>
        <li>${es('-er')} और ${es('-ir')} क्रियाओं के लिए imperfect का अंत ${es('-ía')} है: ${es("comía, vivíamos")}। Imperfect में सिर्फ़ तीन क्रियाएँ अनियमित हैं: ${es("ser (era), ir (iba), ver (veía)")}।</li>
      </ul>
      <p>हर काल के संकेत देने वाले शब्द:</p>
      <table class="data"><tr><td>preterite</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>imperfect</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>संकेत मदद करते हैं, लेकिन अर्थ तय करता है: ${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>
`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "मुहावरे", sub: "ऐसी अभिव्यक्तियाँ जिनका अर्थ शब्दों से ज़्यादा है",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "पाँच मुहावरे, एक-एक करके",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "एक चीज़, तीन शब्द", sub: "दुनिया में स्पैनिश",
    body: `
      <p class="lede">स्पैनिश एक ही भाषा है जिसकी क्षेत्रीय शब्दावलियाँ हैं। परीक्षा के स्रोत कई देशों से आते हैं, इसलिए एक ही चीज़ के नाम एक सेट के दो स्रोतों में अलग हो सकते हैं।</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>दो सावधानियाँ। एक शब्द अलग-अलग जगहों पर अलग चीज़ें बता सकता है: ${es('camión')} हर जगह ट्रक है, और मेक्सिको में शहर की बस भी। और क्षेत्रीय शब्द गलतियाँ नहीं हैं: CED चाहता है कि आप ‘लक्ष्य भाषा के बोलने वालों की विविधता’ को समझें, किसी एक मानक को नहीं।</p>
      <p>अपने लेखन के लिए एक रूप चुनें और उसी में रहें, और जब कोई क्षेत्रीय शब्द न पता हो, तो उसका वर्णन करें (घुमा-फिराकर कहना, अध्याय 1)।</p>
`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "एक-एक पंक्ति करके",
  },
  {
    kicker: '2.10 · written conventions', title: "सही लिखना", sub: "प्रश्नचिह्न, एक्सेंट, छोटे अक्षर",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es("Si llueve, ¿vamos al cine?")}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es("No sé dónde está")}; not when they don’t: ${es("El libro que leí")}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es("el lunes, en mayo, el español, los mexicanos")}. Countries and cities stay capitalized: ${es("México")}.</li>
        <li><b>Accents that tell words apart</b>: ${es("tú/tu, él/el, sí/si, más/mas")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "एक-एक चिह्न करके",
  },
  {
    kicker: '2.11 · organization', title: "एक व्यवस्थित निबंध", sub: "अनुच्छेद और उन्हें जोड़ने वाले शब्द",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "पाँच अनुच्छेद, बाँटे हुए",
  },
  {
    kicker: '2.12 · integrating sources', title: "स्रोतों को बुनना", sub: "हर स्रोत एक दावे से जुड़ा",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es("Esto demuestra que…")}, ${es("Por lo tanto,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es("Aunque la Fuente 2 afirma que…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "दावों से जुड़े स्रोत",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "सांस्कृतिक तुलना", sub: "रीति-रिवाज़ और उत्सव",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "दो उत्सव, पंक्ति-दर-पंक्ति जुड़े",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "अटलांटिक संसार। स्पैनिश इसके दोनों किनारों पर, और हर देश के भीतर भी, “आप” अलग तरह से कहती है।", facts: () => [["“आप” के रूप", `${M.YOU.length}`]] },
  general: { text: "Voseo आम है: vos बोलचाल में और अक्सर लिखने में भी रोज़मर्रा का अनौपचारिक “आप” है।", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "Voseo सिर्फ़ कुछ क्षेत्रों या रजिस्टरों में, tú के साथ (छोटे खानों के रूप में: पूरा देश नहीं)।", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros: स्पेन का अनौपचारिक बहुवचन “आप”। लैटिन अमेरिका हर समूह के लिए ustedes इस्तेमाल करता है।", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "एक वक्ता और एक श्रोता: उनके बीच की दूरी रजिस्टर है, जो इससे तय होती है कि श्रोता कौन है।", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "hablar, comer और ser के वर्तमान काल में “आप” के पाँच रूप।", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Atlas के लिए लिखा गया एक लेख, मेडेयिन आ रहे विद्यार्थियों के लिए: उसकी पहली पंक्ति अपने पाठक का नाम लेती है।", facts: () => [['audience', "पढ़ाई करने आ रहे विद्यार्थी, जिन्हें tú कहकर संबोधित किया गया"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas के लिए लिखी गई एक ऑडियो रिपोर्ट के दो दृष्टिकोण, और वह एक बिंदु जो उनमें साझा है (लाल गाँठ)।", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["वे सहमत हैं", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: पहले दो पद। नीला: जो लौटेगा; लाल: जो नहीं लौटेगा।`, facts: () => [['tone', "पुरानी यादों वाला, हार मान चुका"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "समय-रेखा पर एक शाम, Nochebuena के पहले पल से आख़िरी पल तक।", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "दृश्य, imperfect में: क्या चल रहा था, जिसकी शुरुआत या अंत दिखाई नहीं देता।", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "घटनाएँ, preterite में: पूरी हुई, क्रम से।", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "Celebrar, preterite और imperfect में।", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: शब्दशः, “${d.lit}”।`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "एक चीज़, तीन देशों के शब्द: स्पेन, मेक्सिको और अर्जेंटीना।", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "जल्दबाज़ी में टाइप किया गया एक प्रश्न, हर बार एक नियम ठीक किया गया।", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "एक निबंध के अनुच्छेद, हर एक संयोजक से शुरू।", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "तीन स्रोत, हर एक अपने समर्थित दावे से जुड़ा और उद्धृत।", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left} और ${M.COMPARE.right}।`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
