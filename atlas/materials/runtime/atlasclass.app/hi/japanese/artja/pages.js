// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the audio scripts, the sample
// presentation) is written for Atlas except Bashō's haiku (public domain), set inside lang="ja" so translation leaves it
// alone, with furigana on harder kanji, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const MUSEUM_REPORT = [
  ['A', 'みどり市美術館の、春から夏にかけての来館者数です。'],
  ['A', '一番多かったのは八月で、二千六百人でした。夏休みに、子ども向けのワークショップを開いたからです。'],
  ['A', '五月も、ゴールデンウィークがあったので、二千人をこえました。'],
  ['A', '一方、六月は雨が多く、九百人しかいませんでした。'],
];

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कला और रचनात्मकता", sub: "एक समुदाय क्या बनाता है, और क्या कहता है",
    body: `
      <p class="lede">Unit 3 asks how art and creativity shape a community’s life and values, and how the arts carry a community’s history.</p>
      <p>The figure pins five places of artistic heritage, each a UNESCO World Heritage Site, in the order they were inscribed:</p>
      <table class="data">${M.SITES.map(s => row([ja(rb(s.ja, s.read)), s.name, `${s.year}`, s.what])).join('')}</table>
      <p>The unit’s learning objectives turn to how texts are built: reading data and trends, seeing how an article or a poem is organized. Its speaking skills are for presenting: cohesive devices, research, examples, pace and intonation. Its free-response tasks are the <b>Project Presentation</b> and the <b>Project Q&amp;A</b>.</p>
      <p>The essential question: ${ja('芸術と創造性は、地域社会の生活と価値観にどのような影響を与えますか。')} (How do art and creativity influence a community’s life and values?)</p>`,
    cam: { target: [ST.map - 1.6, 0, 2.2], az: 0, el: 62, dist: 46 }, lit: 's0', look: {}, scene: 'map',
    fig: "कलात्मक धरोहर के पाँच स्थान",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "एक कटोरा चाय", sub: "चाय-समारोह: उपज, व्यवहार और दृष्टिकोण के रूप में",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. The tea ceremony shows all three in one room.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${ja(rb(p.ja, p.read))}, ${p.eg}.</li>`).join('')}</ul>
      <p>In the figure the bowl (blue) passes from host to guest over the tatami, and both stand on the perspective (red). The guest turns the bowl before drinking so as not to drink from its front, and admires it afterward: the practice treats a plain, hand-made object as worth attention.</p>
      <p>The perspective explains the rest. If this gathering will never come again, each movement is done with care and each guest is the most important one. That is the move the presentation rubric’s cultural-understanding row rewards: from what people do (the set movements) to why (${ja('一期一会')}).</p>
      ${one('お茶の時間は一度しかないので、心をこめておもてなしをします。', "सुनें: दृष्टिकोण, एक वाक्य में")}`,
    cam: { target: [ST.tea, 1, 0], az: -20, el: 30, dist: 32 }, lit: 'perspective', look: {}, scene: 'tea',
    fig: "दृष्टिकोण पर टिका एक कटोरा",
  },
  {
    kicker: '3.2 · data points', title: "आँकड़े पढ़ना", sub: "एक लेख और उसका चार्ट",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: the questions ask about the chart, the article, and both.</p>
      <p>A hypothetical survey of ${M.SURVEY.n} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>The article beside it might say: ${ja('茶道をやったことがある高校生は、五人に一人もいません。')} Under one in five has tried the tea ceremony: that is the red bar, ${M.SURVEY.rows[M.SURVEY_KEY][2]}%. Matching the article’s words to the chart’s numbers is the skill:</p>
      <ul>
        <li>${ja('五人に一人')} = 20%; ${ja('〜もいません')} = not even that many.</li>
        <li>${ja('半分以上')} (more than half): origami and calligraphy.</li>
        <li>${ja('最も多い')} / ${ja('一番多い')} (the most), ${ja('最も少ない')} (the fewest): origami, flower arranging.</li>
      </ul>
      <p>Read the chart’s title first: it says who was asked and what was counted. A choice that is true of the world but not shown in the chart is wrong.</p>`,
    cam: { target: [ST.survey, 3.2, 0], az: -10, el: 18, dist: 38 }, lit: 'key', look: {}, scene: 'survey',
    fig: "वह पट्टी जिसके बारे में लेख बात करता है",
  },
  {
    kicker: '3.3 · patterns and trends', title: "पैटर्न और रुझान", sub: "कब चढ़ता है, कब गिरता है, और क्यों",
    body: `
      <p class="lede">रुझान वाला प्रश्न पूछता है कि समय के साथ क्या बदलता है, और ऑडियो या लेख आमतौर पर कारण बताता है।</p>
      <p>एक काल्पनिक संग्रहालय के आगंतुक:</p>
      <table class="data"><tr>${M.MUSEUM.months.map(m => `<th>${ja(m)}</th>`).join('')}</tr><tr>${M.MUSEUM.n.map(v => `<td>${v.toLocaleString('en-US')}</td>`).join('')}</tr></table>
      ${say(MUSEUM_REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>शिखर (लाल) ${M.MUSEUM.en_m[M.PEAK]} है, ${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')}, जिसे गर्मियों की कार्यशालाएँ समझाती हैं; सबसे निचला ${M.MUSEUM.en_m[M.LOW]} है, ${M.MUSEUM.n[M.LOW].toLocaleString('en-US')}, जिसे बारिश समझाती है। पैटर्न दो शिखरों का है, हर एक किसी छुट्टी पर।</p>
      <p>रुझान के शब्द: ${ja('増える')} (बढ़ना), ${ja('減る')} (घटना), ${ja('〜をこえる')} (से अधिक होना), ${ja('〜しかない')} (केवल, इससे अधिक नहीं), ${ja('〜にかけて')} (… से … तक), ${ja('一方')} (दूसरी ओर)।</p>`,
    cam: { target: [ST.museum, 3.2, 0], az: -10, el: 18, dist: 36 }, lit: 'peak', look: {}, scene: 'museum',
    fig: "दो शिखर, हर एक किसी छुट्टी पर",
  },
  {
    kicker: '3.4 · how an article is organized', title: "लेख कैसे बनता है", sub: "आकर्षक आरंभ, पृष्ठभूमि, समस्या, प्रतिक्रिया, स्वर, निष्कर्ष",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles follow a shape, and knowing it tells you where to look.</p>
      <p>An article written for Atlas (the town and the artisan are hypothetical; the UNESCO listing is real): <b lang="ja">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(([n, ls]) => row([n, `sentence ${ls.map(i => i + 1).join(', ')}`])).join('')}</table>
      <p>The figure lights each part in turn. The turn comes at ${ja('しかし')} (however, sentence 4): before it, what washi is; after it, the problem and the answer. ${ja('そこで')} (so, in response) introduces the solution. A quotation in ${ja('「」')} gives a human voice, and the last line states the point.</p>
      <p>Questions on structure ask ‘What is the purpose of the quotation?’ or ‘How does the author develop the article?’ Name the part, not just its content.</p>`,
    cam: { target: [ST.article, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "लेख के भाग, बारी-बारी से",
  },
  {
    kicker: '3.5 · literary text', title: "एक haiku", sub: "Bashō, 古池や",
    body: `
      <p class="lede">The Literary Text task type can be a story, an essay or a poem. Japanese poetry is built on counted beats (morae, Chapter 1).</p>
      <p>${M.HAIKU.poet}, ${M.HAIKU.year}:</p>
      <p lang="ja" style="font-size:20px">${rb('古池', 'ふるいけ')}や　${rb('蛙', 'かわず')}${rb('飛', 'と')}びこむ　${rb('水', 'みず')}の${rb('音', 'おと')}</p>
      <p>${M.HAIKU.en.join(' / ')}</p>
      <p>The figure sets it as three rows of beats: ${M.HAIKU.kana.map(r => r.length).join(', ')}. Two features every haiku question can ask about:</p>
      <ul>
        <li>The <b>season word</b> (${ja('季語')}, blue): ${ja(M.HAIKU.kigo)}, the frog, places the poem in ${M.HAIKU.season}.</li>
        <li>The <b>cutting word</b> (${ja('切れ字')}, red): ${ja(M.HAIKU.kireji)} after the pond. It pauses, like a dash, and sets the still pond against the sudden sound.</li>
      </ul>
      <p>Notice what the poem leaves out: no feeling is named. The tone (calm, then a single sound, then calm again) is in the arrangement, and that is what a tone question would ask you to infer.</p>
      ${one("ふるいけや　かわずとびこむ　みずのおと", "सुनें: haiku")}`,
    cam: { target: [ST.haiku + 1.5, 0.5, 0], az: 0, el: 50, dist: 30 }, lit: 'haiku', look: {}, scene: 'haiku',
    fig: "पाँच, सात, पाँच",
  },
  {
    kicker: '3.6 · how a kanji is built', title: "अपने हिस्सों से kanji", sub: "दो घटक, एक अक्षर",
    body: `
      <p class="lede">Most kanji are built from smaller parts, and the parts are clues to an unfamiliar character’s meaning or sound.</p>
      <p>In the figure two part tiles slide together and the character they make rises (red):</p>
      <table class="data">${M.KANJI.map(k => row([`${ja(k.parts.join(' + '))}`, `${k.pn.join(' + ')}`, ja(rb(k.k, k.read)), k.en])).join('')}</table>
      <ul>
        <li>The left-hand part often names the category: ${ja('亻')} people, ${ja('氵')} water (${ja("海, 泳")}), ${ja('言')} speech (${ja("話, 語")}), ${ja('木')} trees and wood (${ja("林, 机")}).</li>
        <li>The other part often hints at the sound: ${ja('青')} (sei) in ${ja('晴')} (sei, clear weather) and ${ja('静')} (sei, quiet).</li>
      </ul>
      <p>On the exam, a question may ask what a kanji means in context (the course description’s sample asks about ${ja('寮')}, dormitory). Parts plus the sentence around it usually narrow it to one choice.</p>`,
    cam: { target: [ST.kanji + 0.6, 0.4, 0], az: 0, el: 56, dist: 34 }, lit: 'k0', look: {}, scene: 'kanji',
    fig: "दो भाग, एक वर्ण",
  },
  {
    kicker: '3.7 · describing a work', title: "वर्णन करने वाले शब्द", sub: "い-विशेषण और な-विशेषण",
    body: `
      <p class="lede">Describing a work of art needs adjectives, and Japanese has two kinds that change form differently.</p>
      <table class="data"><tr><th></th>${M.ADJ_COLS.map(c => `<th>${c}</th>`).join('')}</tr>${M.ADJ.map(a => row([`${ja(a.a)} (${a.kind}) ${a.en}`, ...a.forms.map(ja)])).join('')}</table>
      <ul>
        <li><b>い-adjectives</b> change their own ending: ${ja('〜くない')} (not), ${ja('〜かった')} (was). ${ja('いい')} borrows ${ja('よ')}: ${ja("よくない, よかった")}.</li>
        <li><b>な-adjectives</b> take ${ja('な')} before a noun and ${ja('じゃない')}, ${ja('だった')} after. ${ja('きれい')} and ${ja('きらい')} end in い but are な-adjectives.</li>
      </ul>
      <p>The exam asks for examples that explain an opinion, and adjectives carry them: ${ja('この絵は色が明るくて、とても楽しい感じがします。')} The te-form of an い-adjective (${ja('明るくて')}) joins two descriptions; for a な-adjective it is ${ja('で')}: ${ja('静かで、きれいな庭')}.</p>`,
    cam: { target: [ST.adj - 0.8, 0, 0.4], az: 0, el: 58, dist: 28 }, lit: 'adjboard', look: {}, scene: 'adj',
    fig: "पाँच विशेषणों के तीन रूप",
  },
  {
    kicker: '3.8 · noun-modifying clauses', title: "उपवाक्य पहले आता है", sub: "पूरे वाक्य से किसी चीज़ का वर्णन",
    body: `
      <p class="lede">English puts a describing clause after the noun (<i>the kimono that my grandmother made</i>). Japanese puts it before, with no word for <i>that</i>.</p>
      <table class="data">${M.CLAUSES.map(c => row([ja(c.clause.join('') + c.noun), c.en])).join('')}</table>
      <p>In the figure the clause (red) starts where English puts it, after the noun (blue), and moves in front of it. The verb at the end of the clause is in the plain form: ${ja('作った')}, never ${ja('作りました')}, even in a polite sentence. The clause’s subject takes ${ja('が')} (or ${ja('の')}): ${ja('祖母が作った着物')}.</p>
      <p>Clauses are cohesive devices: they fold two sentences into one. ${ja('祖母が着物を作りました。その着物は美しいです。')} becomes ${ja('祖母が作った着物は美しいです。')} The course description names relative clauses first among cohesive devices.</p>
      <p>When reading, a long clause can hide the noun: find the noun after the plain verb, then read back.</p>`,
    cam: { target: [ST.clause, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'c0', look: {}, scene: 'clause',
    fig: "उपवाक्य अपनी संज्ञा के आगे चला जाता है",
  },
  {
    kicker: '3.9 · cohesive devices', title: "विचारों को जोड़ना", sub: "वे शब्द जो बताते हैं कि आप कहाँ जा रहे हैं",
    body: `
      <p class="lede">संयोजक श्रोता को बताते हैं कि अगला वाक्य पिछले से कैसे जुड़ा है। प्रस्तुति और दोनों लेखन कार्य इनके उपयोग को आँकते हैं।</p>
      <p>आकृति एक छोटा वर्णन वाक्य-दर-वाक्य बनाती है, हर वाक्य एक संयोजक (लाल) से जुड़ा: ${ja(M.CONN.map(c => (c.c ? c.c + '、' : '') + c.s).join(''))}</p>
      <table class="data">${M.CONN.filter(c => c.c).map(c => row([ja(c.c), c.en])).join('')}${M.MORE_CONN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>दो सावधानियाँ। ${ja('しかし')} और ${ja('でも')} दोनों का अर्थ <i>लेकिन</i> है; ${ja('しかし')} लेखन और औपचारिक बोलचाल के लिए है, ${ja('でも')} बातचीत के लिए। और संयोजक का तर्क से मेल होना चाहिए: ${ja('だから')} कारण के बाद आता है, विरोध के बाद कभी नहीं।</p>
      <p>रूब्रिक की संगठन वाली पंक्ति ‘जोड़ने वाले साधनों की विविधता’ माँगती है: ${ja('そして')} को पाँच बार दोहराने के बजाय कई अलग-अलग साधन इस्तेमाल करें।</p>`,
    cam: { target: [ST.conn, 0.6, 0], az: 0, el: 50, dist: 36 }, lit: 'conn', look: {}, scene: 'conn',
    fig: "बारी-बारी से जुड़े वाक्य",
  },
  {
    kicker: '3.10 · research strategies', title: "प्रोजेक्ट पर शोध", sub: "स्रोतों से कारकों तक",
    body: `
      <p class="lede">The Project Presentation asks you to explain at least three factors, each supported by your research. Use research strategies to gather information and evidence.</p>
      <p>The figure ties each source (blue) to the factor it supports (red when tied), for a project on washi:</p>
      <table class="data">${M.RESEARCH.map(r => row([`${r.src} (${ja(r.ja)})`, r.factor])).join('')}</table>
      <ul>
        <li>Start from the project packet’s sources, then find one or two of your own, ideally in Japanese.</li>
        <li>Note for each source one fact and one perspective: what it shows people value.</li>
        <li>Cite as you speak: ${ja('〜によると')} (according to …), ${ja('〜の記事では')} (in … article), ${ja('グラフを見ると')} (looking at the chart).</li>
      </ul>
      <p>A factor with no source behind it is an opinion; the rubric’s task-execution row wants ‘relevant details’ for each.</p>`,
    cam: { target: [ST.research, 1.4, 0], az: 0, el: 24, dist: 36 }, lit: 'research', look: {}, scene: 'research',
    fig: "हर कारक एक स्रोत से जुड़ा",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "Project Presentation", sub: `तैयारी के ${M.PRES.prep} मिनट, बोलने के ${M.PRES.talk}`,
    body: `
      <p class="lede">परीक्षा का प्रश्न 1: प्रोजेक्ट के विषय पर ${M.PRES.talk} मिनट की मौखिक प्रस्तुति, ${M.PRES.prep} मिनट तैयारी के बाद, आपके पास आपका Personalized Project Reference रखा हो। परीक्षा का ${M.PRES.weight}%, ${M.PRES.points} अंक।</p>
      <p>पाँच भागों की एक रूपरेखा (आकृति हर भाग को बारी-बारी से बाहर फिसलाती है), हर एक के लिए एक नमूना वाक्य, Atlas के लिए लिखा गया:</p>
      <table class="data">${M.PRES.parts.map(p => row([`${ja(p.ja)} ${p.name}`, ja(p.say)])).join('')}</table>
      <p>रूब्रिक की पंक्तियाँ:</p>
      <table class="data">${M.PRES.rows.map(([n, p]) => row([n, `${p} points`])).join('')}</table>
      <p>सांस्कृतिक समझ वह जगह है जहाँ सबसे ज़्यादा अंक कटते हैं: ऊपर का निष्कर्ष एक उपज (washi) को एक दृष्टिकोण (${ja('物を大切にする')}, चीज़ों को मूल्य देना और सावधानी से बरतना) से जोड़ता है। अपने तीन मिनट की तैयारी में उस वाक्य की योजना बनाएँ।</p>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'pres', look: {}, scene: 'pres',
    fig: "भाषण के पाँच खंड",
  },
  {
    kicker: '3.12 · register in a presentation', title: "तीन मिनट, सही रजिस्टर में", sub: "वे वाक्यांश जो भाषण खोलते और बंद करते हैं",
    body: `
      <p class="lede">Adopt an appropriate register for the audience. A presentation is formal: です・ます throughout, with keigo at the opening and closing.</p>
      <p>The figure runs the three minutes as a strip, filling section by section:</p>
      <table class="data">${M.CLOCK.map(c => row([`${c.from}–${c.to} से.`, c.name, ja(c.say)])).join('')}</table>
      <ul>
        <li>${ja('〜と申します')}: humble ‘my name is’. ${ja('発表いたします')}: humble ‘I will present’.</li>
        <li>${ja('以上です')} (that is all) signals the end; ${ja('ご清聴ありがとうございました')} thanks the audience for listening.</li>
        <li>Spend most of the time on the factors: an opening and closing of about ${M.CLOCK[0].to} seconds each leaves over two minutes for content.</li>
      </ul>
      ${say([['A', M.CLOCK[0].say], ['A', M.CLOCK[3].say]], "सुनें: एक आरंभ और एक समापन", 'lecture')}`,
    cam: { target: [ST.clock, 1.2, 0.4], az: 0, el: 30, dist: 40 }, lit: 'clock', look: {}, scene: 'clock',
    fig: "तीन मिनट, खंड-दर-खंड",
  },
  {
    kicker: '3.13 · rate and intonation', title: "गति और स्वर-उतार", sub: "そうですか के दो अर्थ कैसे होते हैं",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. Intonation can change what a sentence does.</p>
      <p>The figure raises the beats of ${ja('そうですか')} to its pitch: first falling, then rising on the last beat (red).</p>
      <ul>
        <li>Falling: ${M.TONE.fall}</li>
        <li>Rising: ${M.TONE.rise}</li>
      </ul>
      <p>A question ending in ${ja('か')} rises; in casual speech the rise alone makes the question (${ja('行く？')}). A statement falls at the end.</p>
      <p>Rate: the delivery row rewards speech that is ‘clear and confident, with appropriate pacing.’ Japanese gives every beat its time (Chapter 1), so rushing swallows long vowels and small ${ja('っ')}. Pause at ${ja('、')} and between sections; a steady pace with clear beats beats a fast one.</p>
      ${say([['A', 'そうですか。'], ['B', 'そうですか？']], "सुनें: गिरता, फिर चढ़ता")}`,
    cam: { target: [ST.tone, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'tone', look: {}, scene: 'tone',
    fig: "आख़िरी धड़कन चढ़ती है",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "कागज़ की राहत में जापान, कला और स्थापत्य के पाँच विश्व धरोहर स्थल चिह्नित।", facts: () => [['sites', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.ja} (${p.read})।`, facts: () => [['here', p.eg]] }])),
  survey: { text: `${M.SURVEY.n} विद्यार्थियों का एक सर्वेक्षण (काल्पनिक)। एक से ज़्यादा उत्तर की अनुमति थी, इसलिए पट्टियाँ मिलकर 100% से अधिक होती हैं।`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "वह पंक्ति जिसकी चर्चा लेख करता है: पाँच में से एक से कम विद्यार्थी ने चाय-समारोह आज़माया है।", facts: () => [[M.SURVEY.rows[M.SURVEY_KEY][1], `${M.SURVEY.rows[M.SURVEY_KEY][2]}%`]] },
  museum: { text: "महीने के अनुसार एक संग्रहालय के आगंतुक (काल्पनिक)।", facts: () => M.MUSEUM.n.map((v, i) => [M.MUSEUM.en_m[i], v.toLocaleString('en-US')]) },
  peak: { text: "सबसे ऊँचा महीना: गर्मियों की छुट्टियाँ और बच्चों की कार्यशालाएँ।", facts: () => [[M.MUSEUM.en_m[M.PEAK], M.MUSEUM.n[M.PEAK].toLocaleString('en-US')]] },
  article: { text: "washi पर Atlas के लिए लिखा गया एक लेख, उसके भाग बारी-बारी से जलते हैं।", facts: s => { const k = M.articleU(M.U(s, 'article')).k; return [['part', M.ARTICLE.parts[k][0]], ['sentences', M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')]]; } },
  haiku: { text: `${M.HAIKU.poet}, ${M.HAIKU.year}: ${M.HAIKU.text.join(' ')}.`, facts: () => [['beats', M.HAIKU.kana.map(r => r.length).join('-')], ["ऋतु-शब्द", `${M.HAIKU.kigo} (${M.HAIKU.season})`], ["काटने वाला शब्द", M.HAIKU.kireji]] },
  ...Object.fromEntries(M.KANJI.map((k, i) => [`k${i}`, { text: `${k.parts.join(' + ')} = ${k.k}: ${k.en}.`, facts: () => [['reading', k.read]] }])),
  adjboard: { text: "तीन रूपों में पाँच विशेषण। い-विशेषण अपना ही अंत बदलते हैं; な-विशेषण な, じゃない, だった जोड़ते हैं।", facts: s => { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return [[a.a, a.forms.join(' · ')]]; } },
  ...Object.fromEntries(M.CLAUSES.map((c, i) => [`c${i}`, { text: `${c.clause.join('')}${c.noun}: ${c.en}.`, facts: () => [['clause', c.clause.join('')], ['noun', c.noun]] }])),
  conn: { text: "संयोजकों से जुड़े चार वाक्य।", facts: () => M.CONN.filter(c => c.c).map(c => [c.c, c.en]) },
  research: { text: "हर स्रोत उस कारक से जुड़ा है जिसका वह समर्थन करता है।", facts: () => M.RESEARCH.map(r => [r.src, r.factor]) },
  pres: { text: `पाँच खंडों की प्रस्तुति: ${M.PRES.talk} मिनट, ${M.PRES.points} अंक।`, facts: s => { const k = M.presU(M.U(s, 'pres')).k; return [['section', M.PRES.parts[k].name], ['says', M.PRES.parts[k].say]]; } },
  clock: { text: "प्रस्तुति के तीन मिनट, खंड-दर-खंड।", facts: s => { const t = M.clockU(M.U(s, 'clock')).t; return [['elapsed', `${Math.round(t)} s`]]; } },
  tone: { text: "そうですか: गिरता हो तो ख़बर ग्रहण करता है; चढ़ता हो तो पूछता है।", facts: s => [['now', M.toneU(M.U(s, 'tone')).k ? 'rising' : 'falling']] },
};
