// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "सुनें", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "भाषा और संस्कृति", sub: "एक भाषा अपने बोलने वालों को कैसे ढोती है",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "इतालवी कहाँ बोली जाती है",
  },
  {
    kicker: '2.1 · tu and Lei', title: "दूरी के रूप में शिष्टता-स्तर", sub: "तीन श्रोताओं से वही प्रश्न",
    body: `
      <p class="lede">रजिस्टर यह है कि आप किसी के साथ कितने औपचारिक हैं, और इतालवी में यह क्रिया में ही बुना होता है। आकृति इसे दूरी के रूप में खींचती है।</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>एक ही प्रश्न, तीन दूरियाँ। दोस्त के लिए अंतर छोटा है: ${it('tu')}, ${it('vieni')}। किसी बुज़ुर्ग पड़ोसी के लिए वह बढ़ जाता है: ${it("Lei")}, जो अन्य पुरुष की क्रिया (${it('viene')}) लेता है, वही रूप जो <i>वह (स्त्री)</i> के लिए होता है। प्रधानाचार्य के लिए वह फिर बढ़ता है, ${it("Lei")} के ऊपर एक उपाधि (${it('professoressa')}) के साथ।</p>
      <p>किसी को औपचारिक रूप से लिखते समय ${it("Lei")} और उसके सर्वनामों (${it("La ringrazio")}, ${it("Le scrivo")}) को बड़े अक्षर से लिखें: यह पन्ने पर सम्मान जताता है।</p>
      <p>पढ़ते समय भी रजिस्टर साक्ष्य है। जो पाठ अपने पाठक से ${it('tu')} (${it("Sei appena arrivato…?")}) में बात करता है, वह युवाओं या हमउम्रों के लिए है; जो ${it("Lei")} (${it("Gentile cliente, La informiamo che…")}) का उपयोग करता है, वह औपचारिक है, अक्सर कोई व्यवसाय या संस्था। इच्छित श्रोता (${it("A chi si rivolge il testo?")}) वाले प्रश्नों का उत्तर अक्सर <i>आप</i> के रूप से मिल जाता है।</p>
      <p>${it("Lei")} से ${it('tu')} पर जाना अपने आप में एक छोटी घटना है: ${it("Diamoci del tu!")} (आइए tu का प्रयोग करें), जिसका प्रस्ताव आमतौर पर बड़ा या वरिष्ठ व्यक्ति रखता है।</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "'आप' कहने के चार तरीक़े", sub: "एक व्यक्ति या कई, क़रीबी या औपचारिक",
    body: `
      <p class="lede">इतालवी में <i>आप</i> के चार रूप हैं, और आपको सभी को पहचानना है; दो लगभग सारा काम करते हैं।</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>प्रयोग</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} और ${it("Loro")} अन्य पुरुष के रूप लेते हैं, क्योंकि वे शिष्टाचार की उपाधियों (<i>आपकी श्रीमान-कृपा</i>) के रूप में शुरू हुए थे, जो व्याकरण में स्त्रीलिंग हैं।</li>
        <li>किसी समूह के लिए आज ${it('voi')} ही आम रूप है, दुकान या दफ़्तर में भी: ${it("Signori, cosa prendete?")} ${it("Loro")} बहुत औपचारिक सेवा में बचा है: ${it("I signori desiderano?")}</li>
        <li>दक्षिण के कुछ हिस्सों में बुज़ुर्ग वक्ता आज भी एक व्यक्ति को सम्मान से संबोधित करने के लिए ${it('voi')} का उपयोग करते हैं, एक रूप जिसकी जगह मानक इतालवी ने ${it("Lei")} से ले ली। आप इसे नेपल्स में रखी फ़िल्मों में सुन सकते हैं।</li>
      </ul>
      <p>अपने बोलने और लिखने के लिए स्थिति के अनुसार ${it('tu')} या ${it("Lei")} चुनें और उसके साथ जाने वाली क्रियाएँ और सर्वनाम बनाए रखें (${it('ti')} के साथ ${it('tu')}, ${it("La, Le")} के साथ ${it("Lei")})। उत्तर के बीच में बदल जाना वह ग़लती है जो रूब्रिक पकड़ता है।</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "सुनिए: एक अजनबी से Lei में")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "चार रूप, एक बार में एक पंक्ति",
  },
  {
    kicker: '2.3 · the intended audience', title: "यह किसके लिए है?", sub: "एक लेख और एक चार्ट",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "वह पंक्ति जो अपने पाठक का नाम लेती है",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "दो दृष्टिकोण", sub: "एक ऑडियो रिपोर्ट",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "रिपोर्ट सुनिए", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "दो नज़रिए, एक गाँठ",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "कविता में लहजा", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">साहित्यिक पाठ एक पठन कार्य का प्रकार है: कविता, कहानी या दृश्य। लहजे वाले प्रश्न पूछते हैं कि आवाज़ क्या महसूस करती है, और साक्ष्य शब्दों में उतना ही है जितना रूप में।</p>
      ${verse(M.POEM.lines)}
      <p>जाकोमो लेओपार्दी (1798–1837) ने ये पंद्रह पंक्तियाँ 1819 में अपने गृहनगर रेकानाती में लिखीं, जो मार्के में है; ये इतालवी स्कूलों में सबसे ज़्यादा पढ़ी जाने वाली पंक्तियों में हैं। कवि एक सुनसान पहाड़ी (${it("ermo colle")}) पर एक बाड़ के पीछे बैठा है जो क्षितिज को छिपाती है (आकृति में नीली)। क्योंकि वह देख नहीं सकता, वह कल्पना करता है: अंतहीन विस्तार, अतिमानवीय मौन, अनंतता। विचार उस विशालता में डूब जाता है, और ${it("il naufragar m’è dolce in questo mare")}: इस समुद्र में जहाज़ का डूबना उसे मीठा लगता है (लाल)।</p>
      <p>स्वर शांत स्नेह (${it("Sempre caro mi fu")}) से भय के एक क्षण (${it("il cor non si spaura")}: हृदय लगभग डर जाता है) से होकर मीठे समर्पण तक जाता है। रूप मदद करता है: वाक्य पंक्तियों के अंत से आगे बह जाते हैं (${it("interminati / Spazi")}), इसलिए पाठक भी हर सीमा के पार चलता रहता है।</p>
      <p>कविता में मिलने वाले पुराने रूप: ${it('cuore')} के लिए ${it('cor')}, ${it('pensiero')} के लिए ${it('pensier')}, ${it('vado')} के लिए ${it('vo')}। इन्हें पहचानिए; लिखिए नहीं।</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "बाड़ और उसके पार का समुद्र",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "कहानी सुनाना", sub: "दृश्य imperfetto में, घटनाएँ passato prossimo में",
    body: `
      <p class="lede">इतालवी में कहानी एक साथ दो भूतकाल इस्तेमाल करती है। ${it('imperfetto')} दृश्य रचता है; ${it("passato prossimo")} कथानक को आगे बढ़ाता है।</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "कहानी सुनें")}
      <p>आकृति की समय रेखा पर imperfetti अवधियाँ हैं (नीली): ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} चल रहे थे, बिना शुरुआत या अंत दिखे। passati prossimi खंभे हैं (लाल): ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} हुए, एक के बाद एक, दृश्य के भीतर।</p>
      <ul>
        <li><b>Imperfetto</b>: पृष्ठभूमि, वर्णन, समय और मौसम (${it("era, faceva freddo")}), जो चल रहा था (${it('riempiva')}), जो पहले हुआ करता था।</li>
        <li><b>Passato prossimo</b>: क्रम से पूरी हुई घटनाएँ, ख़ासकर ${it('all’improvviso')} के बाद।</li>
      </ul>
      <p>एक क्षेत्रीय टिप्पणी: लिखित कथा में, और दक्षिण के बड़े हिस्से (सिसिली, कालाब्रिया) की रोज़ की बोलचाल में, वही घटनाएँ ${it("passato remoto")} में सुनाई जाती हैं: ${it("suonò il campanello, mio zio aprì la porta")}। आप इसे साहित्यिक पाठों में पढ़ेंगे; अपने बोलने और लिखने में, हाल की घटनाओं के लिए passato prossimo हमेशा सही है।</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "पट्टियाँ और खंभे",
  },
  {
    kicker: '2.7 · forming the past', title: "भूतकाल बनाना", sub: "festeggiare, और avere या essere का चुनाव",
    body: `
      <p class="lede">बोर्ड एक नियमित क्रिया को दोनों भूतकालों में, एक-एक पुरुष करके, संयुग्मित करता है।</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>Passato prossimo दो शब्दों का होता है: वर्तमान काल का एक सहायक और एक भूतकालिक कृदंत (${it("-are → -ato, -ere → -uto, -ire → -ito")})। सहायक ही कठिन हिस्सा है:</p>
      <ul>
        <li>ज़्यादातर क्रियाएँ ${it('avere')} लेती हैं: ${it("ho festeggiato, abbiamo mangiato")}।</li>
        <li>गति या अवस्था-परिवर्तन की क्रियाएँ, और आत्मवाचक क्रियाएँ, ${it('essere')} लेती हैं, और तब कृदंत विशेषण की तरह कर्ता से मेल खाता है: ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>आम अनियमित कृदंत: ${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}।</li>
      </ul>
      <p>हर काल के संकेत देने वाले शब्द:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>संकेत मदद करते हैं, पर अर्थ तय करता है: ${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "मुहावरे", sub: "ऐसी अभिव्यक्तियाँ जिनका अर्थ शब्दों से ज़्यादा है",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "पाँच मुहावरे, एक-एक करके",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "एक चीज़, तीन शब्द", sub: "इटली और स्विट्ज़रलैंड में इतालवी",
    body: `
      <p class="lede">इतालवी एक भाषा है जिसकी क्षेत्रीय शब्दावलियाँ हैं। परीक्षा के स्रोत इतालवीभाषी दुनिया भर से आते हैं, इसलिए एक ही चीज़ के एक सेट के दो स्रोतों में अलग नाम हो सकते हैं।</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>रेखाएँ तीखी नहीं हैं (रोम ${it('cocomero')} कहता है और मिलान ${it('anguria')}, और दोनों हर जगह समझे जाते हैं), पर वक्ता का शब्द अक्सर बता देता है कि वह कहाँ बड़ा हुआ।</p>
      <p>तिचिनो की स्विस इतालवी के अपने रोज़ के शब्द हैं, जो अक्सर जर्मन और फ़्रांसीसी से ढले हैं:</p>
      <table class="data"><tr><th>तिचिनो</th><th>इटली</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>क्षेत्रीय शब्द ग़लतियाँ नहीं हैं: CED आपसे ‘लक्ष्य भाषा के विविध वक्ताओं’ को समझने को कहता है। अपने लेखन के लिए मानक शब्द इस्तेमाल करें, और जब आप कोई शब्द बिल्कुल न जानते हों, तो उसका वर्णन करें (घुमा-फिराकर कहना, अध्याय 1)।</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "एक-एक पंक्ति करके",
  },
  {
    kicker: '2.10 · written conventions', title: "सही लिखना", sub: "उच्चारण-चिह्न, अपॉस्ट्रोफ़ी, छोटे अक्षर",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "एक-एक चिह्न करके",
  },
  {
    kicker: '2.11 · organization', title: "एक व्यवस्थित निबंध", sub: "अनुच्छेद और उन्हें जोड़ने वाले शब्द",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "पाँच अनुच्छेद, बाँटे हुए",
  },
  {
    kicker: '2.12 · integrating sources', title: "स्रोतों को बुनना", sub: "हर स्रोत एक दावे से जुड़ा",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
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
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "दो उत्सव, पंक्ति-दर-पंक्ति जुड़े",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "कागज़ की उभरी राहत में इटली और उसके पड़ोसी। इतालवी इटली भर में और उसकी सीमाओं के पार बोली जाती है; दूसरी भाषाएँ उसके बगल में खड़ी हैं।", facts: () => [["इटली में संरक्षित अल्पसंख्यक भाषाएँ", `${M.MINORITIES.length}`]] },
  general: { text: "इटली: इतालवी राष्ट्रीय भाषा है, कई क्षेत्रीय भाषाओं और बोलियों के साथ।", facts: () => [["अल्पसंख्यक भाषाएँ (क़ानून 482/1999)", M.MINORITIES.join(', ')]] },
  partial: { text: "इटली के बाहर इतालवी: स्विट्ज़रलैंड की एक राष्ट्रीय भाषा (तिचिनो और ग्राउबुंडेन की घाटियाँ), इस्त्रिया (स्लोवेनिया और क्रोएशिया) में सह-आधिकारिक।", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "इटली के दो क्षेत्र जहाँ दूसरी आधिकारिक भाषा है: दक्षिण तिरोल में जर्मन, आओस्ता घाटी में फ़्रांसीसी।", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "एक वक्ता और एक श्रोता: उनके बीच की दूरी रजिस्टर है, जो इससे तय होती है कि श्रोता कौन है।", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "parlare, prendere और essere के वर्तमान काल में “आप” के रूप।", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Atlas के लिए लिखा एक लेख, नेपल्स आ रहे विनिमय छात्रों के लिए: उसकी पहली पंक्ति अपने पाठक का नाम लेती है।", facts: () => [['audience', "इरास्मस छात्र, tu से संबोधित"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas के लिए लिखी गई एक ऑडियो रिपोर्ट के दो दृष्टिकोण, और वह एक बिंदु जो उनमें साझा है (लाल गाँठ)।", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["वे सहमत हैं", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}। नीला: पहाड़ी और बाड़ जो क्षितिज को छिपाती हैं; लाल: अनंत में डूबता विचार।`, facts: () => [['tone', "शांत, फिर विस्मित, फिर मीठे ढंग से समर्पित"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "समय रेखा पर एक शाम, Befana की पूर्व संध्या।", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "दृश्य, imperfetto में: जो चल रहा था, बिना शुरुआत या अंत दिखे।", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "घटनाएँ, passato prossimo में: पूरी हुईं, क्रम से।", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "Passato prossimo और imperfetto में Festeggiare।", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: शब्दशः, “${d.lit}”।`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "एक चीज़, तीन शब्द: इटली का उत्तर, केंद्र और दक्षिण।", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "जल्दबाज़ी में टाइप किया गया एक प्रश्न, हर बार एक नियम ठीक किया गया।", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "एक निबंध के अनुच्छेद, हर एक संयोजक से शुरू।", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "तीन स्रोत, हर एक अपने समर्थित दावे से जुड़ा और उद्धृत।", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left} और ${M.COMPARE.right}।`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
