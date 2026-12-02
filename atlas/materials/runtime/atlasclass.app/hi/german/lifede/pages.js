// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "समकालीन जीवन", sub: "रोज़मर्रा का जीवन, और समुदायों में उसकी तुलना",
    body: `
      <p class="lede">इकाई 5 इस बारे में है कि लोग अब कैसे रहते हैं: स्कूल और काम, खान-पान और स्वास्थ्य, खेल, मीडिया, यात्रा। यही वह जगह भी है जहाँ पाठ्यक्रम आपसे तुलना करने को कहता है।</p>
      <p>इकाई के लिए CED के मूल प्रश्न:</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>आकृति बवेरिया के एक शहर में दो दिनों को आमने-सामने रखती है। ${de("ein Werktag")} (नीला) पर दुकानें ${M.clock(M.DAYS.work.shops[0])} से ${M.clock(M.DAYS.work.shops[1])} तक खुल सकती हैं; लोग ${de("Feierabend")} के लिए काम छोड़ते हैं, वह शाम जो आपकी अपनी होती है, और बहुत-से परिवार ${de("Abendbrot")} खाते हैं, यानी रोटी, पनीर और ठंडे मांस का ठंडा रात्रिभोज। ${de("ein Sonntag")} (लाल) पर दुकानें पूरे दिन बंद रहती हैं: एक बेकरी सुबह कुछ घंटे खुल सकती है, और दोपहर ${de("Kaffee und Kuchen")} और सैर के लिए होती है।</p>
      <p>2006 से हर जर्मन राज्य (${de("भूमि")}) अपनी दुकानों के घंटे खुद तय करता है: बर्लिन दुकानों को कार्यदिवसों में चौबीसों घंटे खुलने देता है, जबकि बवेरिया का कानून (अगस्त 2025 से) उन्हें अब भी 20:00 से 6:00 तक बंद रखता है। रविवार अलग है: मूल कानून (Basic Law) उसे ‘काम से विश्राम और आध्यात्मिक उन्नति’ (${de("der Arbeitsruhe und der seelischen Erhebung")}) के दिन के रूप में बनाए रखता है, और देश की लगभग हर दुकान बंद रहती है।</p>
      <p>अनुशंसित संदर्भों में ${M.CONTEXTS.join(', ')} शामिल हैं। इस अध्याय के लिए ज़रूरी व्याकरण: अंत में क्रिया वाले उपवाक्य, सहायक क्रियाएँ (modal verbs), दोतरफ़ा पूर्वसर्ग और भविष्य काल।</p>`,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "एक कामकाजी दिन और एक रविवार",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "पंक्तियों के बीच पढ़ना", sub: "कहानी क्या दिखाती है पर कहती कभी नहीं",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de("Was kann man aus dem Text schließen?")}, ${de("Was deutet … an?")}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de("Mia gibt ihr Handy für immer ab")}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: "संकेत देने वाली पंक्ति, पुष्टि करने वाली पंक्तियाँ",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "दो स्रोतों से निष्कर्ष निकालना", sub: "चार्ट बताता है क्या; ऑडियो बताता है क्यों",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "स्तंभों से होकर रुझान",
  },
  {
    kicker: '5.3 · instructional guidance', title: "निर्देश-मार्गदर्शन", sub: "कदम, और वह कारण जो कोई कदम छोड़ देता है",
    body: `
      <p class="lede">Instructional Guidance एक श्रवण-कार्य प्रकार है: कोई समझाता है कि कुछ कैसे किया जाए। प्रश्न पूछते हैं कि क्या करना है, किस क्रम में, और क्यों।</p>
      <p>जर्मनी में जो भी किसी फ़्लैट में रहने जाता है उसे नया पता दर्ज कराना होता है। असली नियमों पर Atlas के लिए लिखी गई एक मार्गदर्शिका (Bundesmeldegesetz: दो हफ़्ते के भीतर, मकान-मालिक की पुष्टि के साथ पंजीकरण):</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "गाइड सुनें", 'announcement')}
      <p>निर्देश ${de("Sie")} के साथ औपचारिक आदेश हैं: पहले क्रिया, फिर ${de("Sie")} (${de("Buchen Sie …")}, ${de("Bringen Sie … mit")})। वियोज्य क्रियाओं पर ध्यान दीजिए: ${de('mitbringen')} और ${de('mitnehmen')} टूट जाती हैं, और उनका उपसर्ग ${de('mit')} अंत में आ जाता है।</p>
      <p>कदम ${M.STEP_INFER + 1} (लाल) कोई कारण नहीं देता। आपको उसका अनुमान लगाना है: ${de("Meldebescheinigung")} पते का वह प्रमाण है जो बैंक, नियोक्ता या स्कूल माँगेगा। ${de("Warum soll man die Meldebescheinigung aufbewahren?")} जैसा प्रश्न ठीक यही परखता है।</p>`,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "पाँच कदम, एक का अनुमान लगाना है",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "अंत में क्रिया", sub: "weil, dass, ob क्रिया को वहाँ भेजते हैं; denn नहीं",
    body: `
      <p class="lede">जर्मन अपनी क्रियाओं को नियम से रखती है। मुख्य उपवाक्य में चलित क्रिया दूसरे स्थान पर होती है; आश्रित उपवाक्य में वह बिल्कुल अंत में जाती है।</p>
      <p>आकृति देखिए। दोनों उपवाक्य अपने शब्द साझा करते हैं; केवल जोड़ने वाला शब्द (नीला) बदलता है, और उसके साथ क्रिया (लाल) की जगह:</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>आश्रित संयोजक क्रिया को अंत में भेजते हैं: ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}। समानाधिकरण वाले क्रम को नहीं छेड़ते: ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}।</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")} (मुझे लगता है कि वह कल आ रही है।)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")} (क्या आप जानते हैं कि दुकान आज खुली है?)</li>
        <li>दो क्रियाओं के साथ, चलित क्रिया सबसे आख़िर में आती है: ${de("…, weil ich heute arbeiten muss.")}</li>
        <li>पहले आने वाला आश्रित उपवाक्य एक स्थान गिना जाता है, इसलिए मुख्य क्रिया अगली आती है: ${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>रोज़मर्रा की बोलचाल में आप ${de('weil')} को क्रिया दूसरे स्थान पर रखकर सुनेंगे (${de("weil ich bin müde")}); परीक्षा में उसे अंत में क्रिया के साथ लिखिए।</p>`,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "weil के बाद क्रिया अंत में खिसक जाती है",
  },
  {
    kicker: '5.5 · modal verbs', title: "सकना, पड़ना, सकने की अनुमति", sub: "सहायक क्रिया दूसरी, मूल रूप अंतिम",
    body: `
      <p class="lede">सहायक क्रियाएँ (modal verbs) अनुमति, बाध्यता और सामर्थ्य को ढोती हैं, यानी नियमों और योजनाओं की भाषा। वे एक ढाँचे के साथ आती हैं: सहायक क्रिया दूसरे स्थान पर, क्रिया का मूल रूप अंत में।</p>
      <p>बोर्ड उनमें से तीन को, एक-एक व्यक्ति के हिसाब से, चलाता है। एकवचन रूप अपना स्वर बदलते हैं और ${de('ich')} और ${de("er, sie, es")} में उनका कोई अंत नहीं होता:</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>बाकी: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}।</p>
      <p>बोर्ड के नीचे जर्मन रविवारों का एक नियम है: ${de(M.RULE.words.join(' ') + '.')} (${M.RULE.en}) एक संघीय शोर-नियम रिहायशी इलाकों में रविवार और छुट्टियों पर पूरे दिन, और कार्यदिवसों पर 20:00 से 7:00 तक, घास-कटाई की मशीनों पर रोक लगाता है। सहायक क्रिया (लाल) दूसरे स्थान पर है; क्रिया का मूल रूप (नीला) अंत में इंतज़ार करता है।</p>
      <p>दो जाल: ${de("müssen nicht")} का अर्थ <i>करना ज़रूरी नहीं</i> है (${de("Am Sonntag muss man nicht arbeiten")}), जबकि <i>नहीं करना चाहिए</i> ${de("nicht dürfen")} है। और ${de('möchten')} (चाहेंगे) चाहने का विनम्र तरीका है: ${de("Ich möchte einen Termin machen.")}</p>`,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "सहायक क्रियाएँ, व्यक्ति-दर-व्यक्ति",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "कहाँ तक, या कहाँ", sub: "वही पूर्वसर्ग, दो कारक",
    body: `
      <p class="lede">नौ पूर्वसर्ग किसी भी कारक को ले सकते हैं: ${M.WECHSEL.map(de).join(', ')}। प्रश्न तय करता है। ${de('Wohin?')} (कहाँ तक: किसी जगह की ओर गति) कर्म कारक लेता है; ${de('Wo?')} (कहाँ: कोई स्थान) संप्रदान कारक लेता है।</p>
      <p>आकृति में किताब थैले में उड़कर जाती है, और उपपद-टाइल (लाल) कहती है ${de('die')}: कर्म कारक। एक बार वहाँ पड़ जाने पर टाइल नीली हो जाती है और कहती है ${de('der')}: संप्रदान कारक।</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>क्रियाएँ जोड़ियों में आती हैं, एक रखने के लिए (कर्म कारक), एक वहाँ होने के लिए (संप्रदान कारक):</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>संक्षिप्त रूप कारक को छिपा देते हैं: ${de("in dem")} → ${de('im')} (संप्रदान), ${de("in das")} → ${de('ins')} (कर्म), ${de("an dem")} → ${de('am')}। इसलिए ${de("Ich gehe ins Kino")} पर ${de("Ich bin im Kino")}।</p>`,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "थैले में, फिर उसके अंदर",
  },
  {
    kicker: '5.7 · the future', title: "योजनाएँ", sub: "समय-सूचक शब्द के साथ वर्तमान, या werden",
    body: `
      <p class="lede">जर्मन भविष्य के बारे में ज़्यादातर वर्तमान काल में बात करती है: काम समय-सूचक शब्द करता है। ${de("Werden")} + क्रिया का मूल रूप भविष्यवाणियों, इरादों और दूर के भविष्य के लिए है।</p>
      <p>आकृति समय-पट्टी पर तीन योजनाएँ रखती है; पहली दो (नीली) वर्तमान में हैं, तीसरी (लाल) ${de('werden')} का उपयोग करती है:</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} अनियमित है: ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}। वह दूसरा स्थान लेता है और क्रिया के मूल रूप को अंत में भेज देता है, सहायक क्रिया की तरह: ${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>तैयार रखने लायक समय-सूचक शब्द: ${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}। इनमें से किसी एक के आगे आने पर क्रिया अगली आती है: ${de("Nächstes Jahr mache ich …")}</p>
      <p>Project Q&A में भविष्य के बारे में प्रश्न (${de("Glaubst du, dass … in zwanzig Jahren …?")}) इसे दिखाने का न्योता है: ${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>`,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "रेखा पर योजनाएँ",
  },
  {
    kicker: '5.8 · register in writing', title: "प्रिय अन्ना, महोदय/महोदया", sub: "आरंभ और अंत दूरी तय करते हैं",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sehr geehrte Frau Krüger")}, ${de("Sehr geehrter Herr Krüger")}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de("Sehr geehrte Damen und Herren, ich interessiere mich für …")}</li>
        <li>${de("Sie")}, ${de("Ihnen")} and ${de("Ihr")} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de("Mit freundlichen Grüßen")}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de("Tschüss")}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "पहले पास, फिर दूर",
  },
  {
    kicker: '5.9 · self-correction', title: "बोलते-बोलते चूक सुधारना", sub: "ध्यान दीजिए, कहिए, सही कहिए, आगे बढ़िए",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "सुनें: एक चूक और उसका सुधार")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "एक चूक, और उसका सुधार",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "बोलते समय स्रोतों का उल्लेख", sub: "स्रोत का नाम लीजिए, फिर उसका उपयोग कीजिए",
    body: `
      <p class="lede">Project Presentation और Q&A में, जिस शोध का आप नाम लेते हैं उसे अंक देने वाला श्रेय दे सकता है। ज़ोर से किया गया उद्धरण एक वाक्यांश लेता है।</p>
      <p>आकृति में हर स्रोत उठता है और उससे आप तक एक धागा चलता है:</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>इन वाक्यांशों से उठने वाले शब्द-क्रम का ध्यान रखिए। ${de("Laut")} संप्रदान कारक लेता है और वाक्य शुरू करता है, इसलिए क्रिया उसके बाद आती है: ${de("Laut Quelle 1 sind fast 30 Prozent …")}। ${de('dass')} के बाद क्रिया अंत में जाती है: ${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>विशिष्ट रहिए: ${de("ein Artikel aus der „Kleinen Zeitung“")} या ${de("ein Interview mit einer Lehrerin aus Graz")} श्रोता को ${de("eine Quelle")} से ज़्यादा बताता है। फिर कहिए कि वह क्या दिखाता है और आपके तर्क के लिए क्यों मायने रखता है।</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "एक स्रोत, जैसा उपयोग किया गया वैसा नामित",
  },
  {
    kicker: '5.11 · cultural comparison', title: "सांस्कृतिक तुलना करना", sub: "उत्पाद से उत्पाद, प्रथा से प्रथा, फिर क्यों",
    body: `
      <p class="lede">Project Q&A कम से कम एक उत्तर में सांस्कृतिक तुलना को पुरस्कृत करता है। अच्छी तुलना समान की समान से तुलना करती है, फिर नीचे के दृष्टिकोण तक पहुँचती है।</p>
      <p>आकृति ${M.COMPARE.left} को ${M.COMPARE.right} से पंक्ति-दर-पंक्ति जोड़ती है:</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>जर्मन में तुलना को अपने संयोजक चाहिए: ${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}। ${de("Während")} आश्रित संयोजक है, इसलिए उसकी क्रिया अंत में जाती है: ${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>यहाँ स्विट्ज़रलैंड जर्मनी के क़रीब है। ज़्यूरिख़ का एक विद्यार्थी (स्विस आवाज़):</p>
      ${say(M.ZURICH, "सुनिए: ज़्यूरिख़ में एक रविवार", 'interview', M.ZURICH_LANG)}
      <p>निष्पक्ष रहिए: ${de("in meiner Gemeinde")} या ${de("in meiner Familie")}, “अमेरिका में” नहीं। जो तुलना किसी दृष्टिकोण (${de("Das zeigt, dass …")}) पर खत्म होती है वह सांस्कृतिक समझ का अंक कमाती है।</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "दो रविवार, पंक्ति-दर-पंक्ति जुड़े",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Project Q&A, विस्तार से", sub: "चार प्रश्न, हर एक के लिए 40 सेकंड",
    body: `
      <p class="lede">आपके Project Presentation के बाद एक रिकॉर्ड किया हुआ संवादकर्ता चार ऐसे प्रश्न पूछता है जो आपने नहीं देखे। हर एक दो बार चलता है; आप ${M.QA.seconds} सेकंड तक उत्तर देते हैं। यह ${M.QA.points} अंकों और परीक्षा के 15% के बराबर है।</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>40 सेकंड भरने वाला ढाँचा: ${M.QA.shape.join(' → ')}। पहले वाक्य में उत्तर दीजिए, एक कारण दीजिए (${de("weil …")}, क्रिया अंत में), अपने शोध से एक उदाहरण (${de("Laut …")}), और उसे किसी दृष्टिकोण या अपने समुदाय से जोड़िए।</p>
      <table class="data"><tr><th>रूब्रिक पंक्ति</th><th>अंक</th><th>उन्हें क्या कमाता है</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>प्रश्न 3 सीधे तुलना माँगता है; प्रश्न 4 भविष्य के बारे में पूछता है, जिसके लिए ${de('werden')} या ${de('dass')}-उपवाक्य चाहिए। संवादकर्ता के रजिस्टर से मेल बिठाइए: ये प्रश्न ${de('du')} कहते हैं, इसलिए ऐसे उत्तर दीजिए जैसे किसी परिचित शिक्षक को देते हैं, विनम्रता से पर ${de("Sie")} के बिना।</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "एक प्रश्न, फिर 40 सेकंड",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "बवेरिया के एक शहर में एक कामकाजी दिन: दुकानें 6:00 से 20:00 तक खुल सकती हैं; Feierabend, फिर Abendbrot। समय परिवार के अनुसार बदलता है।", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `एक रविवार: कानून से दुकानें बंद। पुराने संघीय नियम के तहत, जो अब भी कई राज्यों के लिए आदर्श है, एक बेकरी अधिकतम ${M.BAKERY_SUNDAY} घंटे खुल सकती थी।`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas के लिए लिखी गई एक कहानी। वह कभी नहीं कहती कि मिया और उसके पिता में सुलह हो गई है: वह उसे दिखाती है।", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "अनुमान और उसके सुराग़" : p.clue > 0.5 && p.back < 0.5 ? "वह पंक्ति जो उसका संकेत देती है" : "अभी कुछ नहीं"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "चार्ट जिस निष्कर्ष का समर्थन करता है: हिस्सा हर बार बढ़ता है। रिपोर्ट एक कारण देती है।", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "ऑडियो रिपोर्ट: एक रिपोर्टर और ऑस्ट्रिया के ग्राट्स का एक विद्यार्थी (Atlas के लिए लिखी गई)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "नया पता दर्ज कराना, पाँच औपचारिक आदेशों के रूप में। लाल वाला अपना कारण आपके अनुमान पर छोड़ देता है।", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["चरण बाहर", `${n} of ${M.STEPS.length}`], ['inferred', "बैंक और नियोक्ता इसे माँगते हैं"]]; } },
  clause: { text: "दो उपवाक्य। denn के बाद क्रिया दूसरे स्थान पर रहती है; weil के बाद वह अपने उपवाक्य के अंत में जाती है।", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können, müssen, dürfen वर्तमान में। ich और er, sie, es में कोई अंत नहीं; एकवचन में नया स्वर।", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "रविवार का एक नियम: सहायक क्रिया दूसरी, क्रिया का मूल रूप अंतिम।", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "जगह। Wohin? in die Tasche (कर्म कारक)। Wo? in der Tasche (संप्रदान कारक)।", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "किताब: थैले में जाते हुए वह कर्म कारक लेती है; उसमें पड़ी हुई, संप्रदान कारक।", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "वाक्य: केवल उपपद का कारक बदलता है।", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "समय, अभी से थोड़ा पहले से बाद तक।", facts: () => [['present', "समय-सूचक शब्द के साथ योजनाएँ"], ['werden', "भविष्यवाणियाँ, इरादे, दूर का भविष्य"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "werden + क्रिया के मूल रूप वाली एक योजना।" : "वर्तमान काल में एक योजना: समय-सूचक शब्द उसे भविष्य बना देता है।", facts: () => [[q.de, q.en]] }])),
  pair: { text: "आप और आपका पाठक। यह अंतर ही रजिस्टर है: du के लिए पास, Sie के लिए दूर।", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "एक बोला हुआ वाक्य: चूक बनी रहती है (वह कही जा चुकी है), और सुधार उसके बाद आता है।", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "आपके स्रोत: एक लेख, एक साक्षात्कार, एक चार्ट।", facts: () => [['sources', '3']] },
  speaker: { text: "आप, प्रस्तुति देते हुए: हर विचार अपने स्रोत के नाम के साथ आता है।", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "ज़ोर से बोला गया एक उल्लेख।", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left}, ${M.COMPARE.right} के मुक़ाबले, पंक्ति-दर-पंक्ति जुड़ी हुई।`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "चार प्रश्न, हर एक दो बार सुना जाता है, पहले से कभी देखा नहीं होता।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "हर उत्तर के लिए चालीस सेकंड: लगभग चार वाक्य।", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
