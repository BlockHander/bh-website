// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "वैश्विक संदर्भ", sub: "प्राकृतिक दुनिया, इतिहास, और समुदाय कैसे मिलते हैं",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "जापान की प्राकृतिक विश्व धरोहर",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "बर्बादी पर अफ़सोस, और वह लोगों से क्या करवाता है",
    body: `
      <p class="lede">वैश्विक मुद्दे किसी समुदाय तक उसके अपने मूल्यों के रास्ते पहुँचते हैं। जापान में बर्बादी की बात एक शब्द पर घूमती है।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>उपज</b> (नीली) है ${ja(rb('風呂敷', 'ふろしき'))}: कपड़े का एक चौकोर टुकड़ा उपहार, bento या दो बोतलें लपेटता है, और दोबारा इस्तेमाल के लिए तह कर दिया जाता है। <b>व्यवहार</b> है कपड़े में लपेटना और ले जाना, और उसके आधुनिक रिश्तेदार: अपना थैला लाना, पानी की बोतल साथ रखना। दोनों के नीचे (लाल) ${ja('もったいない')} से नामित <b>दृष्टिकोण</b> है: ऐसी चीज़ को बर्बाद करना शर्म की बात है जिसका अब भी उपयोग है।</p>
      <p>प्रस्तुति में शब्द का नाम लेना ही नहीं, उसे समझाना भी मूल्यवान है: ${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')} (यह शब्द चीज़ों को सावधानी से बरतने की भावना दिखाता है।) वह वाक्य व्यवहार को दृष्टिकोण से जोड़ता है, और सांस्कृतिक-समझ वाली पंक्ति इसी को आँकती है।</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "もったいない पर टिका दोबारा उपयोग",
  },
  {
    kicker: '6.2 · audio and chart', title: "ऑडियो और चार्ट", sub: "लोग पर्यावरण के लिए क्या करते हैं",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसे रिपोर्ट समझाती है",
  },
  {
    kicker: '6.3 · point of view', title: "एक बातचीत", sub: "दो मित्र, दो दृष्टिकोण",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "बातचीत सुनिए")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "दो दृष्टिकोण, पंक्ति-दर-पंक्ति",
  },
  {
    kicker: '6.4 · organizing structures', title: "लेख कैसे बनता है", sub: "समस्या, कारण, प्रयास, लेखक का दृष्टिकोण",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "लेख के भाग, क्रम से",
  },
  {
    kicker: '6.5 · citing sources', title: "… के अनुसार", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `${c.en} के अनुसार, ${c.cen}।`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "एक स्रोत, एक दावा, एक ढाँचा",
  },
  {
    kicker: '6.6 · register', title: "तीन दूरियाँ", sub: "सादा, विनम्र, सम्मानसूचक",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "एक ही प्रश्न तीन दूरियों पर",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "Sonkeigo और kenjōgo", sub: "उनके लिए, और आपके लिए विशेष क्रियाएँ",
    body: `
      <p class="lede">Keigo के दो भाग हैं। ${ja(rb('尊敬語', 'そんけいご'))} (सम्मानसूचक) उस व्यक्ति के कार्यों के लिए है जिसका आप सम्मान करते हैं; ${ja(rb('謙譲語', 'けんじょうご'))} (विनम्रतासूचक) उनके प्रति आपके अपने कार्यों के लिए है।</p>
      <table class="data"><tr><th></th><th>सादा</th><th>सम्मानसूचक</th><th>विनम्रतासूचक</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>बोर्ड एक बार में एक क्रिया जलाता है, सम्मानसूचक लाल में और विनम्रतासूचक नीले में। बिना विशेष रूप वाली ज़्यादातर क्रियाएँ दो ढाँचों का पालन करती हैं: सम्मानसूचक ${ja('お＋stem＋になる')} (${ja('お待ちになる')}, प्रतीक्षा करना), विनम्रतासूचक ${ja('お＋stem＋する')} (${ja('お持ちする')}, मैं आपके लिए उठा लूँगा)।</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} आप क्या लेंगे, sensei? (उनका कार्य: सम्मानसूचक)</li>
        <li>${ja('私はコーヒーをいただきます。')} मैं कॉफ़ी लूँगा। (मेरा कार्य: विनम्रतासूचक)</li>
      </ul>
      <p>परीक्षा आपसे बहुत सारा keigo बनाने को नहीं कहेगी, पर उसे पढ़ना परखा जाता है: घोषणाएँ, संगठनों के पत्र और प्रचार-पाठ उसका उपयोग करते हैं, और ${ja('いらっしゃる')} या ${ja('申す')} किसी जानी-पहचानी क्रिया को छिपा सकते हैं।</p>`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "छह क्रियाएँ, तीन तरह से",
  },
  {
    kicker: '6.8 · raising and lowering', title: "ऊपर और नीचे", sub: "यह किसका कार्य है?",
    body: `
      <p class="lede">सम्मानसूचक और विनम्रतासूचक के बीच चुनाव एक प्रश्न पर निर्भर है: यह किसका कार्य है?</p>
      <p>आकृति में सम्मानसूचक वाक्य के लिए शिक्षक का आसन ऊपर उठता है, फिर विनम्रतासूचक के लिए आपका नीचे धँसता है। दोनों तरह से आपके बीच की दूरी बढ़ती है, और वही दूरी सम्मान है:</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>अपने लिए कभी सम्मानसूचक क्रियाएँ न इस्तेमाल करें: ${ja('私がいらっしゃいます')} एक क्लासिक गलती है।</li>
        <li>बाहरी लोगों से बात करते समय आपका अपना परिवार “आप” में गिना जाता है (अध्याय 1 की uchi/soto रेखा): ${ja('父が申しておりました')}, मेरे पिता ने ऐसा कहा।</li>
        <li>किसी व्यावसायिक ईमेल या दुकान की घोषणा में विनम्रतासूचक रूप हर जगह होते हैं: ${ja('お待ちしております')} (हमें आपकी यात्रा की प्रतीक्षा है), ${ja('ご案内いたします')} (हम आपका मार्गदर्शन करेंगे)।</li>
      </ul>`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "दूसरे को ऊपर उठाएँ, या खुद को नीचे करें",
  },
  {
    kicker: '6.9 · comparison', title: "तुलना करना", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">तुलनाएँ ज़्यादातर सांस्कृतिक और वैश्विक चर्चा को ढोती हैं: कौन बड़ा है, पुराना है, बेहतर है, ज़्यादा आम है।</p>
      <p>आकृति जापान के तीन सबसे ऊँचे पर्वतों को पैमाने पर उठाती है:</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>दो चीज़ें: ${ja('富士山は北岳より高いです。')} Fuji पर्वत Kitadake से ऊँचा है। (${ja('より')} = से, उस चीज़ के बाद जिससे तुलना की जा रही है।)</li>
        <li>पूछना: ${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')} (${M.PEAKS[1].m - M.PEAKS[2].m} मीटर से)</li>
        <li>तीन या अधिक: ${ja('日本の山の中で、富士山が一番高いです。')} जापान के पर्वतों में Fuji सबसे ऊँचा है (लाल)।</li>
        <li>बराबर: ${ja('〜と同じぐらい')} (लगभग … जितना); उतना नहीं: ${ja('〜ほど…ない')} (${ja('奥穂高岳は富士山ほど高くない')})।</li>
      </ul>
      <p>ये सांस्कृतिक तुलना (अगला पृष्ठ) और प्रश्नोत्तर के तुलना-प्रश्न के औज़ार हैं।</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "ऊँचा, और सबसे ऊँचा",
  },
  {
    kicker: '6.10 · cultural comparison', title: "समुदायों की तुलना", sub: "जापान और अमेरिका में स्कूल",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "दो स्कूल, बिंदु-दर-बिंदु जुड़े",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "एक आकार वाली राय", sub: "पक्ष, कारण, उदाहरण, निष्कर्ष",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "सुनें: पूरी राय")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "चार भाग, क्रम से",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "इसका क्या अर्थ था", sub: "जापान और दुनिया के चार क्षण",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "चार तारीख़ें, और उनका अर्थ",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "तुलना वाला प्रश्न", sub: "चार प्रश्न, जिनमें एक तुलना है",
    body: `
      <p class="lede">प्रोजेक्ट प्रश्नोत्तर में सांस्कृतिक-समझ वाली पंक्ति ‘कम से कम एक उत्तर में सांस्कृतिक तुलना, या सांस्कृतिक दृष्टिकोणों और सांस्कृतिक उपजों/व्यवहारों के बीच संबंध पर चिंतन’ माँगती है। इसके लिए योजना बनाएँ।</p>
      <p>पर्यावरण पर एक प्रस्तुति के बारे में एक अभ्यास समूह, हर प्रश्न ${M.QA.plays} बार सुना जाता है और उत्तर के लिए ${M.QA.seconds} सेकंड मिलते हैं (परीक्षा का ${M.QA.weight}%, ${M.QA.points} अंक):</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>प्रश्न 3 सीधे तुलना माँगता है; प्रश्न 4 चिंतन को आमंत्रित करता है। 40 सेकंड की एक तुलना: ${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>दोनों समुदायों का नाम लें, एक समानता या अंतर बताएँ, और उसे एक दृष्टिकोण से समझाएँ।</li>
        <li>${ja('です・ます')} बनाए रखें; वार्ताकार उसी का उपयोग करता है।</li>
        <li>यदि सूत्र छूट जाए, तो संरचना से दोबारा शुरू करें: ${ja('私の意見は〜です。なぜなら〜')}।</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "जापान, उत्तर के Shiretoko से दक्षिण के Iriomote तक।", facts: () => [["प्राकृतिक विश्व धरोहर स्थल", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja})।`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')} वयस्कों का एक सर्वेक्षण (काल्पनिक): वे पर्यावरण के लिए क्या करते हैं। एक से ज़्यादा उत्तर की अनुमति थी।`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `वह पंक्ति जिसे रिपोर्ट समझाती है: अपने थैले, ख़रीदारी-थैलों पर शुल्क लगने के बाद ${M.BAG} से बढ़ी।`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक ख़रीदार, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "Ken और Mai, दो मित्र: क़रीब हैं, इसलिए सादी बोलचाल।", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "बातचीत, पंक्ति-दर-पंक्ति: Ken की लाल में, Mai की नीली में।", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "Atlas के लिए लिखा गया एक लेख: एक समस्या, उसका कारण, अब तक के प्रयास, और लेखक का दृष्टिकोण।", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "अभी कुछ नहीं"]]; } },
  cite: { text: "हवाला: स्रोत によると के साथ, दावा सादे रूप में, फिर そうです।", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "दूरी के रूप में रजिस्टर: जितने दूर, क्रिया उतनी औपचारिक।", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "सम्मानसूचक क्रियाएँ दूसरे व्यक्ति के कार्य को ऊँचा करती हैं; विनम्रतासूचक क्रियाएँ आपके अपने कार्य को नीचा।", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "यह किसका कार्य है? उनका: सम्मानसूचक, उन्हें ऊपर उठाता है। आपका: विनम्रतासूचक, आपको नीचे करता है।", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "जापान के तीन सबसे ऊँचे पर्वत, पैमाने पर खींचे गए।", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "जापान (बाएँ) और अमेरिका (दाएँ) में स्कूल, बिंदु-दर-बिंदु जुड़े।", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "चार भागों में एक राय: पक्ष, कारण, उदाहरण, निष्कर्ष।", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "जापान और दुनिया, 1840 से 2030 तक।", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["जापानी में", e.ja]] }])),
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले कभी नहीं देखे गए। प्रश्न 3 तुलना माँगता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
