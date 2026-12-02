// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कला और रचनात्मकता", sub: "एक समुदाय क्या बनाता है, और क्या कहता है",
    body: `
      <p class="lede">यूनिट 3 पूछती है कि कला दैनिक जीवन को कैसे आकार देती है, किसी संस्कृति के दृष्टिकोणों को कैसे प्रतिबिंबित करती और चुनौती देती है, और इतिहास को कैसे दर्ज करती है।</p>
      <p>चित्र जर्मनी, ऑस्ट्रिया और स्विट्ज़रलैंड को रोशन करता है और उन पर कला के पाँच स्थान चिह्नित करता है:</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>Vienna Secession के दरवाज़े के ऊपर उसका आदर्श-वाक्य खड़ा है: ${de(M.MOTTO)} (हर युग को उसकी कला। कला को उसकी स्वतंत्रता।) यह आठ शब्दों में एक दृष्टिकोण है: कला को अपने समय की होना चाहिए, और किसी को उसे यह नहीं बताना चाहिए कि उसे क्या होना है।</p>
      <p>यूनिट के संदर्भ हैं वास्तुकला, कलात्मक विरासत, सौंदर्य और सौंदर्यशास्त्र, फ़ैशन और डिज़ाइन, साहित्य, और दृश्य तथा प्रदर्शन कलाएँ। इसके मुख्य सवालों में से एक, CED की जर्मन में: ${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>यह यूनिट दो बार मायने रखती है। इसके पढ़ने के कौशल (डेटा, रुझान, पाठ कैसे बना है) पूरे बहुविकल्पीय खंड में चलते हैं, और कोर्स प्रोजेक्ट इसी पर आधारित है: परीक्षा के दिन आप जो Project Presentation देते हैं वह इसी अध्याय में बनती है।</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "कला के पाँच स्थान",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "उत्पाद के रूप में एक कुर्सी", sub: "Bauhaus, उसकी कार्यशालाएँ, और वे क्यों मायने रखती हैं",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "सुनें: Bauhaus के बारे में एक वाक्य")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "एक दृष्टिकोण पर खड़ी कुर्सी",
  },
  {
    kicker: '3.2 · data points', title: "आँकड़े पढ़ना", sub: "एक चार्ट और उस पर बात करने वाली रिपोर्ट",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '3.3 · patterns and trends', title: "पैटर्न और रुझान", sub: "क्या बदलता है, और कब मुड़ता है",
    body: `
      <p class="lede">रुझान कई डेटा बिंदुओं की मिली-जुली दिशा है। रुझान के सवाल पूछते हैं कि किस ओर, कब मुड़ा और कितना।</p>
      <p>चित्र एक शहर के संग्रहालय के छह वर्षों के आगंतुक दिखाता है, हज़ारों में (काल्पनिक):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>इसे एक मोड़ वाली कहानी की तरह पढ़ें। आगंतुक ${T.years[lo]} में ${T.v[0]} हज़ार से घटकर ${T.v[lo]} हज़ार रह गए (लाल), फिर उसके बाद हर साल बढ़े, और ${T.years[up]} में ${T.years[0]} के स्तर को पार कर गए।</p>
      <p>रुझानों की जर्मन को एक समूह के रूप में सीखना फ़ायदेमंद है:</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")} (बढ़ना); ${de("sinken, abnehmen, zurückgehen")} (गिरना); ${de("gleich bleiben")} (स्थिर रहना)।</li>
        <li>${de("den Höchststand / Tiefststand erreichen")} (चरम पर पहुँचना / सबसे निचले स्तर पर पहुँचना); ${de('übertreffen')} (पार करना); ${de("sich erholen")} (उबरना)।</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")}; ${de("um 20 Prozent")} (20 प्रतिशत से); ${de("sieben von zehn")}।</li>
        <li>जर्मन दशमलव अल्पविराम से और हज़ार बिंदु से लिखती है: ${de("1.200 Jugendliche")}, ${de("41,5 Prozent")}।</li>
      </ul>
      <p>एक सामान्य विकल्प: ${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")} यहाँ सही है। इसके जाल: ${de("sind ständig gesunken")} (वे केवल एक बार गिरे) और ${de("sind gleich geblieben")} (वे कभी नहीं गिरे)।</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "एक गिरावट, फिर उबरना",
  },
  {
    kicker: '3.4 · how an article is organized', title: "लेख कैसे बनता है", sub: "शुरुआती खिंचाव, पृष्ठभूमि, विस्तार, आवाज़, निष्कर्ष",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "हर वाक्य और उसका काम",
  },
  {
    kicker: '3.5 · literary text', title: "एक साहित्यिक पाठ", sub: "Rilke, और एक कविता का आकार",
    body: `
      <p class="lede">Literary Text पढ़ने का एक कार्य-प्रकार है: एक कविता, एक कहानी, एक दृश्य। सवाल पूछते हैं कि इसका क्या अर्थ है और यह कैसे बना है।</p>
      <p>Rainer Maria Rilke, जिनका जन्म 1875 में Prague में हुआ, ने इसे Paris में लगभग 1902 में लिखा, Jardin des Plantes के चिड़ियाघर में एक तेंदुए को देखने के बाद:</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "कविता सुनिए", 'lecture')}
      <p>संरचना भीतर की ओर बढ़ती है, एक बार में एक छंद (चित्र में लाल):</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>पहला छंद पिंजरे को भीतर से बाहर कर देता है: सलाखें उसके पास से गुज़रती लगती हैं, वह उनके पास से नहीं, जब तक कि ${de("tausend Stäbe")} हों और उनके पीछे ${de("keine Welt")}। दूसरा उसकी चहलक़दमी को एक ${de("Mitte")} के चारों ओर नृत्य बना देता है, जहाँ एक महान संकल्प सुन्न खड़ा है। तीसरा एक छवि को भीतर आने देता है, और वह उसके हृदय में मर जाती है। इसकी अंतिम पंक्ति दूसरी पंक्तियों से एक पाद छोटी है: कविता अचानक रुक जाती है, जैसे छवि रुक जाती है।</p>
      <p>ऐसी कविता पर सवाल:</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")} पुनरावृत्ति (${de("die Wiederholung")}: ${de("tausend Stäbe … tausend Stäben")})।</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")} शक्ति जिसके पास जाने की कोई जगह नहीं।</li>
        <li>साहित्य की शब्दावली: ${de("der Vers")} (पंक्ति), ${de("die Strophe")} (छंद), ${de("der Reim")}, ${de("die Stimmung")} (मनोदशा), ${de("der Vergleich")} (उपमा)।</li>
        <li>पुराने पाठों में पुरानी वर्तनी सामान्य है: ${de('daß')} आज का ${de('dass')} है।</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "सलाखें, एक घेरा, एक छवि",
  },
  {
    kicker: '3.6 · promotional material', title: "एक पोस्टर", sub: "शीर्षक, ब्योरे, और कार्रवाई का आह्वान",
    body: `
      <p class="lede">प्रचार सामग्री इसलिए बनती है कि आप कुछ करें। इसकी संरचना लगभग हमेशा एक जैसी होती है: ध्यान खींचने वाली सुर्ख़ी, जानकारी देने वाले ब्योरे, कार्रवाई का आह्वान।</p>
      <p>Atlas के लिए लिखा गया एक पोस्टर (बाज़ार काल्पनिक है):</p>
      ${passage(M.POSTER.lines)}
      <p>सुर्ख़ी (नीली) आयोजन का नाम बताती है; पंक्तियाँ 2 से 5 वे तथ्य हैं जो पाठक को चाहिए (क्या, कब, कितना, बच्चों के लिए क्या); पंक्ति ${M.POSTER.call + 1} (लाल) कार्रवाई का आह्वान है: ${de(M.POSTER.lines[M.POSTER.call])} औपचारिक ${de("Sie")} पर ध्यान दें: अनजान वयस्कों को संबोधित करने वाला जर्मन पोस्टर आम तौर पर यह दूरी बनाए रखता है, चाहे वह मित्रवत हो।</p>
      <p>पोस्टरों के सवाल श्रोता (${de("An wen richtet sich das Plakat?")}: क्षेत्र के शिल्पकार और परिवार), उद्देश्य, ब्योरों और अनुमान पर जाते हैं: ${de("Anmeldung nötig")} (पंजीकरण ज़रूरी) संकेत देता है कि बच्चों की कार्यशाला में सीमित जगहें हैं। जानने योग्य दो संक्षिप्त रूप: ${de("e. V.")} (${de("eingetragener Verein")}, एक पंजीकृत संघ) और 24 घंटे वाली घड़ी के साथ ${de("Uhr")}।</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "पोस्टर आपसे क्या करने को कहता है",
  },
  {
    kicker: '3.7 · relative clauses', title: "der, die, das से विचारों को जोड़ना", sub: "संबंधवाचक सर्वनाम, और अंत में क्रिया",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "क्रिया अंत में खिसकती है",
  },
  {
    kicker: '3.8 · comparisons', title: "तुलना करना", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">तुलना कला का वर्णन करने का व्याकरण है: यह इमारत, वह शैली, तब और अब।</p>
      <p>चित्र में गिरजाघर (नीला) संग्रहालय के बगल में अपनी ऊँचाई बदलता है, और लाल रेखा संग्रहालय की ऊँचाई दर्शाती है:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>तुलनात्मक रूप ${de('-er')} जोड़ता है और ${de('als')} लेता है: ${de("schöner als")}, ${de("moderner als")}। कई छोटे विशेषण उमलाउट भी जोड़ते हैं: ${de("alt, älter")}; ${de("groß, größer")}।</li>
        <li>समानता: ${de("so … wie")}; ${de("nicht so … wie")} कम कहने का विनम्र तरीक़ा है।</li>
        <li>उच्चतम रूप: क्रिया के बाद ${de("am … -sten")} (${de("Dieses Bild gefällt mir am besten")}), या संज्ञा से पहले ${de("der, die, das … -ste")} (${de("das höchste Gebäude")})।</li>
        <li>अनियमित रूप: ${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}।</li>
      </ul>
      <p>याद रखने योग्य एक वास्तविक उदाहरण: ${de("Das Ulmer Münster ist höher als der Kölner Dom.")} Ulm की मीनार ${M.TOWERS.ulm} मी की है, 1890 से, जब तक 2025 में Barcelona की Sagrada Família ने इसे पीछे नहीं छोड़ा, दुनिया की सबसे ऊँची गिरजाघर-मीनार; Cologne की मीनारें ${M.TOWERS.koeln} मी की हैं।</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "नीचा, उतना ही ऊँचा, और ऊँचा",
  },
  {
    kicker: '3.9 · register', title: "रजिस्टर", sub: "एक मित्र, या निर्णायकों का पैनल",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `सुनें: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '3.10 · research strategies', title: "प्रोजेक्ट पर शोध", sub: "स्रोतों से कारकों तक",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "हर स्रोत एक कारक से जुड़ा",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "Project Presentation", sub: `तैयारी के ${M.PRES.prep} मिनट, बोलने के ${M.PRES.talk}`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "सुनें: एक शुरुआत")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "पाँच भाग, बोलने के क्रम में",
  },
  {
    kicker: '3.12 · rate and intonation', title: "गति और स्वर-उतार", sub: "कथन प्रश्न कैसे बन जाता है",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "सुनें: प्रश्न" : "सुनें: कथन")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "स्वर की ऊँचाई, अक्षर-दर-अक्षर",
  },
  {
    kicker: '3.13 · word stress', title: "शब्द-बल", sub: "मूल, आगत शब्द, उपसर्ग",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "सुनें")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "बलयुक्त अक्षर, शब्द-दर-शब्द",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "काग़ज़ की उभरी आकृति के रूप में मध्य यूरोप। Liechtenstein और Luxembourg, जहाँ जर्मन भी आधिकारिक है, इस नक़्शे की टाइलों के लिए बहुत छोटे हैं।", facts: () => [["स्थान टिकाए गए", `${M.SITES.length}`]] },
  dach: { text: "जर्मनी, ऑस्ट्रिया और स्विट्ज़रलैंड: तीनों में जर्मन एक आधिकारिक भाषा है (स्विट्ज़रलैंड में फ़्रेंच, इतालवी और रोमांश के साथ)।", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.de})।`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "ओपेरा: सबसे निचली पट्टी, जिसे रिपोर्ट Vienna जैसे शहर में चौंकाने वाली पाती है।", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक रिपोर्टर और एक युवा श्रोता, Atlas के लिए लिखा गया, ऑस्ट्रियाई जर्मन में बोला गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "वह वर्ष जब रुझान टूटता है: सबसे निचला बिंदु, जिसके बाद हर वर्ष ऊपर जाता है।", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["फिर से ऊपर " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas के लिए लिखा एक लेख, वाक्य-दर-वाक्य: हर एक क्या करता है।", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Rilke, Der Panther: चार-चार पंक्तियों के तीन छंद, abab तुकांत, जो दृष्टि से चाल और फिर हृदय की ओर बढ़ते हैं।", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "सलाखें, जो उसके पास से गुज़रती लगती हैं: “als ob es tausend Stäbe gäbe”.", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "तेंदुआ एक केंद्र के चारों ओर चक्कर काटता है जहाँ एक महान संकल्प सुन्न खड़ा है; कभी-कभी एक छवि भीतर आती है, और उसके हृदय में मर जाती है।", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "Atlas के लिए लिखा एक पोस्टर: शीर्षक, ब्योरे, कार्रवाई का आह्वान।", facts: () => [["कार्रवाई का आह्वान", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "पहला वाक्य: यह चित्रकार का नाम बताता है, वह संज्ञा जिसकी ओर संबंधवाचक सर्वनाम लौटेगा।", facts: () => [['', M.REL.a]] },
  joined: { text: "संबंधवाचक उपवाक्य वाला एक वाक्य: der, der Maler की ओर लौटता है, और रूपांतरित क्रिया अंत में जाती है।", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "एक काल्पनिक संग्रहालय (बाएँ) और गिरजाघर (दाएँ)।", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "संग्रहालय की ऊँचाई, आगे ले जाई गई: गिरजाघर की चोटी के नीचे, niedriger als; बराबर, so hoch wie; ऊपर, höher als।", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "शैली दूरी के रूप में: मित्र के लिए du, पैनल के लिए Sie।", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `एक अभ्यास-विषय के लिए शोध: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `पाँच भागों में प्रस्तुति: ${M.PRES.talk} मिनट, कम से कम ${M.PRES.factors} कारक।`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "वही शब्द कथन और प्रश्न के रूप में: केवल आख़िरी अक्षर की स्वर-ऊँचाई अलग है।", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
