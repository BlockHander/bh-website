// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "विज्ञान और प्रौद्योगिकी", sub: "समाज कैसे बनाता, जोड़ता और तैयार होता है",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "टोक्यो से शिन-ओसाका",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "घटना से पहले तैयार", sub: "पूर्व-चेतावनी और अभ्यास",
    body: `
      <p class="lede">जापान वहाँ बसा है जहाँ चार विवर्तनिक प्लेटें मिलती हैं, और भूकंप को लेकर उसकी प्रौद्योगिकी और आदतें इसका साफ़ उदाहरण हैं कि उत्पाद और प्रथाएँ एक दृष्टिकोण पर कैसे टिकी होती हैं।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>उत्पाद</b> (नीला): ${M.EEW} से जापान मौसम विज्ञान एजेंसी ${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))} प्रसारित करती है, एक चेतावनी जो तेज़ झटके से कुछ सेकंड पहले फ़ोन, टीवी और रेडियो तक पहुँचती है। <b>प्रथा</b>: ${ja(rb('防災訓練', 'ぼうさいくんれん'))}, स्कूलों और मोहल्लों में अभ्यास, कई ${ja('9月1日')}, ${ja(rb('防災の日', 'ぼうさいのひ'))} (आपदा निवारण दिवस) को, जो ${M.BOUSAI.year} के महान कांतो भूकंप की वर्षगाँठ है।</p>
      <p><b>दृष्टिकोण</b> (लाल) वह है जो दोनों को अर्थ देता है: पहले से तैयारी करना, और एक-दूसरे के प्रति ज़िम्मेदारी लेना। जो प्रस्तुति चेतावनी का नाम लेती है वह एक उत्पाद का वर्णन करती है; जो यह समझाती है कि पूरा मोहल्ला मिलकर अभ्यास क्यों करता है वह एक दृष्टिकोण दिखाती है।</p>
      ${one('地震です。机の下に入ってください。', "सुनिए: अभ्यास की पहली बात")}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "दृष्टिकोण पर टिका एक अभ्यास",
  },
  {
    kicker: '4.2 · counters', title: "चीज़ों को गिनना", sub: "गणक-शब्द आकार पर निर्भर करता है",
    body: `
      <p class="lede">जापानी गणक-शब्दों से गिनती करता है: एक संख्या और उस तरह की चीज़ के लिए एक शब्द। चार्ट और तकनीकी पाठ इनसे भरे होते हैं।</p>
      <table class="data"><tr><th>गणक-शब्द</th><th>किसके लिए</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>चित्र में हर पंक्ति अपनी चीज़ें एक-एक करके जोड़ती है और उच्चारण साथ चलता है; जिन उच्चारणों में ध्वनि बदलती है वे लाल हो जाते हैं। बदलाव ध्वनियों का अनुसरण करते हैं, गणक-शब्द के अर्थ का नहीं: 1, 6, 8 और 10 <i>h</i>, <i>k</i>, <i>s</i> और <i>t</i> से पहले एक छोटे ${ja('っ')} में छोटे हो जाते हैं (${ja('いっぽん')}, ${ja('いっこ')}), और 3 के बाद <i>h</i> अक्सर सघोष हो जाता है (${ja('さんぼん')})।</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} तीन कंप्यूटर हैं।</li>
        <li>${ja('チケットを二枚ください。')} दो टिकट, कृपया।</li>
        <li>बिना किसी विशेष गणक-शब्द के, मूल शृंखला ${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')} (दस तक) का प्रयोग करें, जो लगभग हर चीज़ पर बैठती है।</li>
      </ul>
      <p>क्रम है संज्ञा, कारक-चिह्न, संख्या+गणक-शब्द, क्रिया: ${ja('ペンを二本買いました')}, “दो पेन” सामने नहीं।</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "गिनी गई चीज़ें, गणक-शब्द दर गणक-शब्द",
  },
  {
    kicker: '4.3 · numbers in charts', title: "बड़ी संख्याएँ", sub: "चार-चार के समूह में: 万 और 億",
    body: `
      <p class="lede">Identify data points, patterns and trends. In Japanese the first trap is the size of the number.</p>
      <p>English groups digits in threes (thousand, million); Japanese in fours: ${ja(rb('万', 'まん'))} is ten thousand and ${ja(rb('億', 'おく'))} is a hundred million. The figure splits 123,456,789 at the Japanese breaks (red): ${ja(M.jaNum(123456789))}, said ${ja("いちおく にせんさんびゃくよんじゅうごまん ろくせんななひゃくはちじゅうきゅう")}.</p>
      <table class="data">${M.BIG.map(b => row([b.n.toLocaleString('en-US'), ja(rb(b.ja, b.read))])).join('')}</table>
      <p>So a million is ${ja('百万')} (a hundred ten-thousands), and Japan’s population, about ${M.POP.toLocaleString('en-US')}, is ${ja(M.jaNum(M.POP) + '人')}, said ${ja('一億二千四百万人')}.</p>
      <p>Two habits for charts: count the zeros in fours from the right before reading a large number aloud, and watch the unit in the chart’s heading, ${ja('（万人）')} or ${ja('（億円）')}, which multiplies every number below it.</p>`,
    cam: { target: [ST.num, 0.6, 0.4], az: 0, el: 40, dist: 26 }, lit: 'breaks', look: {}, scene: 'num',
    fig: "123,456,789 = 1億2345万6789",
  },
  {
    kicker: '4.4 · words in context', title: "जिस शब्द को आप नहीं जानते, उसमें एक कांजी जिसे आप जानते हैं", sub: "यौगिक शब्द के हिस्सों से अर्थ",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)} (${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "एक कांजी, चार शब्द",
  },
  {
    kicker: '4.5 · connecting sources', title: "ऑडियो और चार्ट", sub: "फ़ोन के समय का एक सर्वेक्षण, और उस पर एक रिपोर्ट",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '4.6 · instructional guidance', title: "निर्देशों का पालन करना", sub: "एक टिकट मशीन, चरण दर चरण",
    body: `
      <p class="lede">सुनने वाले भाग में निर्देशात्मक मार्गदर्शन चरण क्रम से देता है; प्रश्न किसी एक चरण, क्रम या शर्त के बारे में पूछते हैं।</p>
      <p>ट्रांज़िट IC कार्ड रिचार्ज करने पर स्टेशन का मार्गदर्शन (Atlas के लिए लिखा गया):</p>
      ${say(M.GUIDE, "मार्गदर्शन सुनिए", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>चरणों का क्रम बताने वाले शब्द वही हैं जिन्हें सुनना है: ${ja('まず')} (पहले), ${ja('次に')} (फिर), ${ja('それから')} (उसके बाद), ${ja('最後に')} (अंत में)। अनुरोध-रूप ${ja('〜てください')} हर करने वाली बात को चिह्नित करता है, और ${ja('〜ないでください')} उस एक बात को जो नहीं करनी है (${ja('忘れないでください')}, कार्ड मत भूलिए)।</p>
      <p>अंत में एक अतिरिक्त तथ्य पसंदीदा प्रश्न होता है: ${ja('一万円札も使えます')}, दस हज़ार येन के नोट भी लिए जाते हैं। ${ja('も')} (भी) वह शब्द है जो इसे ले जाता है।</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "पाँच चरण क्रम में",
  },
  {
    kicker: '4.7 · the potential form', title: "यह आपको क्या करने देता है", sub: "सकना: 〜える, 〜られる, できる",
    body: `
      <p class="lede">प्रौद्योगिकी का वर्णन इससे होता है कि वह क्या संभव बनाती है, और जापानी में इसके लिए एक क्रिया-रूप है: संभावनार्थक।</p>
      <table class="data"><tr><th>समूह</th><th>कैसे</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>बोर्ड हर क्रिया (नीला) को उसके संभावनार्थक रूप (लाल) में बदलता है, एक-एक क्रिया करके:</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>जो काम आप कर सकते हैं उसके साथ आम तौर पर ${ja('が')} आता है: ${ja('このアプリで日本語の新聞が読めます')}। इस ऐप से आप जापानी अख़बार पढ़ सकते हैं।</li>
        <li>संभावनार्थक रूप खुद एक ru-क्रिया है: ${ja('読めない')} (पढ़ नहीं सकता), ${ja('読めました')} (पढ़ सकता था)।</li>
        <li>बोलचाल में ${ja('見られる')} अक्सर छोटा होकर ${ja('見れる')} हो जाता है; परीक्षा में पूरा रूप लिखें।</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "हर क्रिया और वह क्या कर सकती है",
  },
  {
    kicker: '4.8 · giving advice', title: "आपको … करना चाहिए", sub: "〜たほうがいい और 〜ないほうがいい",
    body: `
      <p class="lede">Use examples to provide advice or information. The everyday pattern for advice is ${ja('ほうがいい')}, “it is the better side.”</p>
      <table class="data">${M.ADVICE.map(a => row([ja(a.words.join('')), a.en, a.form])).join('')}</table>
      <p>In the figure the form before ${ja('ほうがいい')} (blue) lights red. The trap is the tense: advice to do something takes the past ${ja('た')} form, though it is about the future (${ja('寝たほうがいい')}); advice not to takes the plain negative (${ja('見ないほうがいい')}).</p>
      <ul>
        <li>Soften it with ${ja('〜と思います')} or ${ja('〜ですよ')}: ${ja('早く寝たほうがいいと思いますよ')}.</li>
        <li>Give the example the objective asks for: ${ja('たとえば、私は夜十時からスマホを使わないようにしています。')}</li>
        <li>Stronger: ${ja('〜てはいけません')} (must not); suggestion: ${ja('〜たらどうですか')} (why not …?).</li>
      </ul>`,
    cam: { target: [ST.advice, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'ad0', look: {}, scene: 'advice',
    fig: "ほうがいい से पहले क्या करें, और क्या नहीं",
  },
  {
    kicker: '4.9 · cohesive devices', title: "वाक्यों को जोड़ना", sub: "まず, それに, しかし, だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "वाक्यों के बीच संयोजक",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "आगत शब्द, जापानी ढंग से", sub: "छाँटे हुए, जोड़े हुए और जापान में बने",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "लंबे शब्द, छाँटे हुए",
  },
  {
    kicker: '4.11 · correspondence', title: "एक दोस्त का ईमेल", sub: "अनौपचारिक लेखन में, संदर्भ में कांजी",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "दो शब्द, संदर्भ से पढ़े गए",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "Project Presentation", sub: "तीन कारक, और उनके नीचे दृष्टिकोण",
    body: `
      <p class="lede">परीक्षा के दिन आप अपना शोध किया हुआ पाठ्यक्रम प्रोजेक्ट प्रस्तुत करते हैं: अपने Personalized Project Reference के साथ तैयारी के लिए ${M.PRES.prep} मिनट, फिर ${M.PRES.talk} मिनट की रिकॉर्डिंग। यह परीक्षा का ${M.PRES.weight}% (${M.PRES.points} अंक) है।</p>
      <p>CED कहता है कि ‘प्रासंगिक ब्योरों के साथ कम से कम तीन कारक’ समझाएँ और ‘सांस्कृतिक दृष्टिकोणों और सांस्कृतिक उत्पादों/प्रथाओं के बीच संबंध’ दिखाएँ। दोनों करने वाला एक ढाँचा, जो चित्र में भाग-दर-भाग खिसककर बाहर आता है:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>चलते-चलते स्रोत बताएँ: ${ja('〜によると')} (… के अनुसार), ${ja('資料1によると、…')}। पूरे समय ${ja('です・ます')} का प्रयोग करें; यह श्रोताओं के सामने भाषण है। रूब्रिक की पंक्तियाँ, अंकों के रूप में:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "परिचय, तीन कारक, निष्कर्ष",
  },
  {
    kicker: '4.13 · delivery', title: "छह मिनट", sub: "तैयारी और भाषण में समय कैसे बिताएँ",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "सुनें: एक शुरुआत")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "तैयारी के तीन मिनट, बोलने के तीन",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "मध्य होन्शू, टोक्यो से ओसाका तक: वह गलियारा जिसकी सेवा तोकाइदो शिनकानसेन करती है।", facts: () => [['opened', `1 अक्टूबर, ${M.OPENED}`]] },
  line: { text: "तोकाइदो शिनकानसेन, दुनिया की पहली तेज़ रफ़्तार रेलवे।", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "इसके चार स्टेशन।", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja})।`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "अभी कोई नहीं"]]; } }])),
  number: { text: "123,456,789, दाईं ओर से चार-चार के समूह में, जैसे जापानी इसे पढ़ता है।", facts: () => [["जापानी", M.jaNum(123456789)]] },
  breaks: { text: "万 (दस हज़ार) और 億 (दस करोड़): हर चार अंकों पर विराम।", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k} (${M.DEN.read}): ${M.DEN.en}। यह अर्थ वह हर उस शब्द के भीतर बनाए रखता है जिसे वह शुरू करता है।`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part} (${c.pen})`]] }])),
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')} विद्यार्थियों का सर्वेक्षण (काल्पनिक): रोज़ का स्मार्टफ़ोन समय।`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "वह पंक्ति जिसे रिपोर्ट अलग से उठाती है: लगभग पाँच में से एक विद्यार्थी रोज़ चार घंटे या उससे ज़्यादा फ़ोन इस्तेमाल करता है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2 घंटे या अधिक", `${M.OVER2}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक विद्यार्थी, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "ट्रांज़िट IC कार्ड रिचार्ज करना: पाँच चरण, क्रम में।", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "चरणों के बीच" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "संभावनार्थक रूप: u-क्रियाओं में u, e बन जाता है और る जुड़ता है; ru-क्रियाओं में られる जुड़ता है; する और 来る अनियमित हैं।", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "पाँच वाक्यों का एक छोटा भाषण, जो उनकी लंबाई से पट्टियों के रूप में खींचा गया है।", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "वे संयोजक जो वाक्यों को जोड़ते हैं: हर एक बताता है कि अगला वाक्य पिछले से कैसे जुड़ा है।", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}, ${l.parts.join('')} (${l.from}) से छाँटा हुआ।`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "दोस्तों के बीच एक ईमेल, Atlas के लिए लिखा गया: अनौपचारिक सामान्य रूप।", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "पाँच भागों में प्रस्तुति: एक परिचय, तीन कारक, और एक निष्कर्ष जो दृष्टिकोण का नाम लेता है।", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "कार्य के छह मिनट।", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "तैयारी: तीन मिनट, आपके Personalized Project Reference के साथ।", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "प्रस्तुति: तीन मिनट, रिकॉर्ड की गई।", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
