// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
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
    kicker: "अध्याय 1", title: "परिवार और समुदाय", sub: "जापान, जापानी भाषा, और पाठ्यक्रम कैसे चलता है",
    body: `
      <p class="lede">AP जापानी संप्रेषण का पाठ्यक्रम है: जो जापानी आप पढ़ते और सुनते हैं उसे समझना, और असली जगहों पर असली जीवन के बारे में अपनी बात समझा पाना।</p>
      <p>जापानी जापान में लगभग ${M.PEOPLE} million लोग बोलते हैं, और Hawai‘i से São Paulo तक जापानी मूल के समुदाय भी। आकृति जापान के मुख्य क्षेत्रों को बारी-बारी से जलाती है: ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}।</p>
      <p>College Board पाठ्यक्रम को तीन <b>संप्रेषण-विधाओं</b> पर बनाता है:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>छह इकाइयाँ विषय हैं, व्याकरण के अध्याय नहीं: ${M.UNITS.join(', ')}। व्याकरण वहाँ आता है जहाँ किसी कार्य को उसकी ज़रूरत हो। यहाँ हर अध्याय एक विषय लेता है, उसके सीखने के उद्देश्य, उसके कार्य-प्रकारों के पाठ और ऑडियो, और उन कार्यों के लिए ज़रूरी व्याकरण और शब्दावली।</p>
      <p>इकाई 1 पूछती है: ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')} (जापानी-भाषी समाजों में परिवार किससे बनता है?) और परिवार तथा समुदाय आज की दुनिया को कैसे अनुभव करते हैं।</p>
      <p>पृष्ठ पर एक टिप्पणी: यहाँ जापानी AP पाठ्यक्रम की सूची के kanji तक सीमित रहती है, कठिन kanji के ऊपर छोटे kana (furigana) में पढ़ने के संकेत के साथ, जैसा जापानी पाठ्यपुस्तक छापती है।</p>`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "जहाँ जापानी बोली जाती है",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "उत्पाद, व्यवहार, दृष्टिकोण", sub: "लोग क्या बनाते हैं, क्या करते हैं, और क्यों",
    body: `
      <p class="lede">परीक्षा जिस भी सांस्कृतिक बिंदु को आँकती है, वह तीन शब्दों पर आ टिकता है जिनका CED ठीक-ठीक उपयोग करता है।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.def}।</li>`).join('')}</ul>
      <p>आकृति एक उदाहरण बनाती है, नव वर्ष (${ja(rb('お正月', 'おしょうがつ'))})। <b>उपज</b> है ${ja('おせち料理')}, एक के ऊपर एक रखे डिब्बों में भरे व्यंजन (नीले), हर एक के साथ एक मनोकामना जुड़ी:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>व्यवहार</b>: परिवार नव वर्ष के दिन इकट्ठा होता है, साथ में osechi खाता है और साल की पहली तीर्थ-यात्रा करता है, ${ja(rb('初詣', 'はつもうで'))}। दोनों के नीचे <b>दृष्टिकोण</b> (लाल) है: ${M.PPP[2].eg}।</p>
      <p>दृष्टिकोण को वह ज़मीन बनाकर दिखाया गया है जिस पर बाकी खड़े हैं, क्योंकि अंक-निर्देश उसे इसी तरह इस्तेमाल करते हैं: प्रस्तुति की सांस्कृतिक-समझ वाली पंक्ति ऐसे उदाहरण माँगती है जो ‘सांस्कृतिक दृष्टिकोणों और सांस्कृतिक उपजों/व्यवहारों के बीच संबंध’ दिखाएँ। व्यंजनों के नाम लेना वर्णन करता है; यह कहना कि हर एक क्यों खाया जाता है, समझाता है।</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "दृष्टिकोण पर खड़ा एक व्यवहार",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "एक वाक्य में तीन लिपियाँ", sub: "अर्थ के लिए kanji, व्याकरण के लिए hiragana, उधार-शब्दों के लिए katakana",
    body: `
      <p class="lede">हर विवरण-प्रश्न वाक्य को पढ़ने से शुरू होता है, और जापानी वाक्य तीन लिपियों को मिलाता है।</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)} (मैं एक अमेरिकी हाई-स्कूल विद्यार्थी हूँ।) आकृति हर लिपि को बारी-बारी से जलाती है:</p>
      <table class="data"><tr><th>लिपि</th><th>करती है</th><th>कितने</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>यह ढर्रा पढ़ने का एक औज़ार है। kanji की एक कड़ी आमतौर पर विषयवस्तु होती है (एक संज्ञा, एक क्रिया-मूल); उसके बाद का hiragana व्याकरण है (एक कण, एक अंत): ${ja('食べます')} kanji 食 ‘खाना’ + ${ja('べます')} है। Katakana उधार लिए शब्द की ओर इशारा करता है: ${ja('アメリカ')} (अमेरिका), ${ja('ホームステイ')} (homestay), ${ja('パーティー')} (पार्टी)। उसे ज़ोर से बोलें और अक्सर वह अंग्रेज़ी निकलता है।</p>
      <p>शब्दों के बीच कोई ख़ाली जगह नहीं होती, इसलिए kanji से hiragana में बदलाव वह जगह है जहाँ आपकी नज़र शब्दों की सीमाएँ पाती है। जब कोई kanji नया हो, तब भी उसके आसपास का संदर्भ और hiragana बताते हैं कि वह किस तरह का शब्द है।</p>`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "Kanji, hiragana, katakana",
  },
  {
    kicker: '1.3 · correspondence', title: "एक पत्र: उद्देश्य और विवरण", sub: "यह क्यों लिखा गया, और यह आपको क्या बताता है",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "वह वाक्य जिसके लिए पत्र है",
  },
  {
    kicker: '1.4 · instructional guidance', title: "निर्देश-मार्गदर्शन", sub: "एक मोहल्ला समझाता है कि कूड़ा कैसे बाहर रखें",
    body: `
      <p class="lede">निर्देशात्मक मार्गदर्शन (Instructional Guidance) एक सुनने वाला कार्य-प्रकार है: बोले गए निर्देश, नियम या कार्यक्रम। प्रश्न विवरण ठीक-ठीक चाहते हैं।</p>
      <p>एक मोहल्ला संघ नए निवासियों का स्वागत करता है (Atlas के लिए लिखा गया; शहर काल्पनिक है):</p>
      ${say(M.NOTICE, "घोषणा सुनें", 'announcement')}
      <p>घरेलू कूड़े को प्रकार के अनुसार छाँटना, हर एक का अपना दिन, पूरे जापान में एक वास्तविक व्यवहार है; हर शहर अपने दिन और नियम तय करता है। आकृति में सप्ताह सोमवार से रविवार तक चलता है (${ja(M.DAYS.join('・'))}), जलाने योग्य कूड़ा लाल और पुनर्चक्रण योग्य नीला:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>इस तरह के स्रोत पर प्रश्न पूछते हैं क्या, कब और कहाँ: सुबह ${M.BY} बजे तक बाहर (${ja('朝八時までに')}), सामुदायिक भवन के सामने तय जगह पर (${ja('公民館の前')}), रात पहले कभी नहीं। कारण भी ध्यान से सुनें: ${ja('カラスがごみを散らかしてしまいますから')}, कौए उसे बिखेर देते हैं। ${ja('から')} से दिया गया कारण ‘क्यों’ वाले प्रश्नों का पसंदीदा निशाना है।</p>
      <p>सप्ताह के दिन: ${ja('月・火・水・木・金・土・日')} (चाँद, आग, पानी, लकड़ी, धातु, धरती, सूरज), हर एक + ${ja('曜日')}।</p>`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "एक सप्ताह के कूड़े के दिन",
  },
  {
    kicker: '1.5 · audio and chart', title: "ऑडियो और चार्ट", sub: "एक रेडियो रिपोर्ट और उसके बगल में एक सर्वेक्षण",
    body: `
      <p class="lede">ऑडियो और चार्ट (Audio and Chart) एक सुनने वाला कार्य-प्रकार है: आप एक चार्ट पढ़ते हैं, फिर उसी विषय पर ऑडियो सुनते हैं, और प्रश्न हर एक के और दोनों के बारे में पूछते हैं।</p>
      <p>चार्ट (${M.SURVEY.n.toLocaleString('en-US')} हाई-स्कूल विद्यार्थियों का एक काल्पनिक सर्वेक्षण):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>अब रिपोर्ट, एक उद्घोषक और एक विद्यार्थी के साथ (Atlas के लिए लिखी गई):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>ऑडियो चार्ट की संख्याओं को शब्दों में बदलता है। ${M.SURVEY.rows[0][2]}% बन जाता है ${ja(rb('約四割', 'やくよんわり'))}, यानी लगभग दस में चार (${ja('割')} दसवाँ हिस्सा है); ${M.SURVEY.rows[M.CHART_KEY][2]}% बन जाता है ${ja('十人に一人ぐらい')}, यानी लगभग दस में एक (आकृति में लाल)। फिर विद्यार्थी वे कारण बताता है जो चार्ट नहीं बता सकता: देर तक काम करते माता-पिता, और रविवार की रात का पारिवारिक hot-pot।</p>
      <p>चार्ट के जानने योग्य शब्द: ${ja('約')} (लगभग), ${ja('割')} (दसवाँ हिस्सा), ${ja('半分')} (आधा), ${ja('増える')} (बढ़ना), ${ja('減る')} (घटना), ${ja('一方')} (दूसरी ओर)।</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '1.6 · particles and word order', title: "कण भूमिकाएँ ढोते हैं", sub: "क्रिया अंत में आती है; बाकी जगह बदल सकते हैं",
    body: `
      <p class="lede">अंग्रेज़ी शब्द-क्रम से दिखाती है कि किसने क्या किया। जापानी इसे कणों से दिखाती है, हर संज्ञा के बाद छोटे hiragana शब्द, और क्रिया को अंत में रखती है।</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} मेरी माँ हर सुबह रसोई में bento बनाती हैं।</p>
      <p>आकृति में हर संज्ञा अपने कण (लाल) के साथ चलती है, और खंड जगह बदलते हैं; क्रिया (नीली) अंत से कभी नहीं हिलती। तीनों क्रम का अर्थ एक ही है, क्योंकि कौन क्या करता है यह कण बताते हैं, स्थान नहीं:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>सामान्य क्रम है विषय, समय, स्थान, कर्म, क्रिया, और लिखने के लिए यही सबसे सुरक्षित क्रम है। पर जब आप सुनें, तो भूमिकाएँ बताने के लिए शब्द-क्रम की प्रतीक्षा न करें: ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')} पर कान लगाएँ। और वाक्य क्रिया तक ख़त्म नहीं होता: ${ja('作ります')} और ${ja('作りません')} (नहीं बनाती) केवल अंतिम अक्षरों में भिन्न हैं।</p>
      <p>वर्तनी पर ध्यान दें: विषय-कण ${ja('は')} लिखा जाता है पर <i>wa</i> बोला जाता है; कर्म-कण ${ja('を')} लिखा जाता है और <i>o</i> बोला जाता है।</p>`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "खंड जगह बदलते हैं; क्रिया अंत में रहती है",
  },
  {
    kicker: '1.7 · wa and ga', title: "は और が", sub: "विषय, और नई जानकारी",
    body: `
      <p class="lede">दोनों कर्ता के बाद आ सकते हैं, और अंतर यह है कि श्रोता पहले से क्या जानता है।</p>
      <table class="data"><tr><th>प्रश्न</th><th>उत्तर</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> कर्ता को ख़बर के रूप में चिह्नित करता है: <i>कौन?</i> या <i>क्या?</i> का उत्तर। प्रश्नवाचक शब्द ${ja('が')} लेते हैं (${ja('だれが')}, ${ja('何が')}), और उनके उत्तर भी।</li>
        <li><b>${ja('は')}</b> विषय को चिह्नित करता है, ऐसी चीज़ जो पहले से मेज़ पर है: ‘जहाँ तक मेरी दादी की बात है, …’। यह विरोधाभास भी रचता है: ${ja('祖母は来ませんでした')} संकेत देता है कि कोई और ज़रूर आया।</li>
        <li>पसंद, चाहत और क्षमता के बाद कर्म ${ja('が')} लेता है: ${ja('すしが好きです')}, ${ja('日本語が分かります')}। पृष्ठ 10 इसका उपयोग करता है।</li>
      </ul>
      <p>लिखने के लिए अंगूठे का नियम: किसी नई चीज़ का परिचय ${ja('が')} से दें, फिर उसके बारे में ${ja('は')} से बात करते रहें। ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')} (बहुत पहले एक गाँव में एक बूढ़ा आदमी था। वह बूढ़ा आदमी हर दिन पहाड़ पर जाता था।) जापानी कहानियाँ इसी तरह शुरू होती हैं, और कहानी वर्णन इसे पुरस्कृत करता है।</p>`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "कौन आया, और उसके बारे में क्या",
  },
  {
    kicker: '1.8 · family vocabulary', title: "मेरा परिवार और आपका", sub: "uchi और soto: एक परिवार, शब्दों के दो समूह",
    body: `
      <p class="lede">जापानी में ज़्यादातर रिश्तेदारों के लिए दो शब्द हैं: बाहरी व्यक्ति से बात करते समय अपने परिवार के लिए एक सादा, और किसी और के परिवार के लिए एक विनम्र।</p>
      <p>आकृति एक परिवार को दोनों तरह से नाम देती है: पहले वक्ता के अपने परिवार के रूप में (नीली रेखा के भीतर: ${ja(rb('内', 'うち'))}, <i>uchi</i>), फिर किसी और के परिवार के रूप में (लाल: ${ja(rb('外', 'そと'))}, <i>soto</i>)।</p>
      <table class="data"><tr><th></th><th>मेरे …</th><th>आपके …</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} मेरी माँ शिक्षिका हैं। ${ja('田中さんのお母さんは先生ですか。')} क्या Tanaka जी की माँ शिक्षिका हैं?</li>
        <li>परिवार के भीतर लोग एक-दूसरे को संबोधित करने के लिए विनम्र समूह का उपयोग करते हैं: बच्चा ${ja('お母さん！')} पुकारता है, ${ja('はは')} कभी नहीं।</li>
      </ul>
      <p>यह एक ऐसा व्यवहार है जो एक दृष्टिकोण दिखाता है: वक्ता अपने समूह को नीचा और श्रोता के समूह को ऊँचा रखते हैं। भीतर और बाहर के बीच की यही रेखा कंपनियों और स्कूलों में भी चलती है, और यही अध्याय 2 में शिष्टता के स्तरों की जड़ है। ईमेल उत्तर में अपनी माँ के लिए ${ja('母')} और अपने मित्र की माँ के लिए ${ja('お母さん')} का उपयोग उस रजिस्टर का हिस्सा है जिसे रूब्रिक आँकता है।</p>`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "एक परिवार, दो तरह से नामित",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "क्या पसंद है और क्या सोचते हैं, यह कहना", sub: "〜が好きです और 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "सुनें: कारण के साथ एक राय")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が पसंद की गई चीज़ को चिह्नित करता है",
  },
  {
    kicker: '1.10 · circumlocution', title: "जब आपके पास शब्द न हो", sub: "संज्ञा से पहले उपवाक्य से उसका वर्णन करें",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "शब्द की जगह एक वर्णन",
  },
  {
    kicker: '1.11 · pronunciation', title: "धड़कनें: mora", sub: "लंबे स्वर और छोटा っ हर एक एक धड़कन लेता है",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "सुनें")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "एक धड़कन ज़्यादा, एक शब्द अलग",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Project Q&A", sub: "चार प्रश्न, हर एक दो बार सुना जाता है, हर एक के लिए 40 सेकंड",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
  {
    kicker: "परीक्षा · बहुविकल्पीय", title: "बहुविकल्पीय कैसे काम करता है", sub: "पाँच-पाँच के ग्यारह सेट, अंग्रेज़ी में पूछे गए",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "एक स्रोत, पाँच प्रश्न",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "जापान और उसके पड़ोसी: चार मुख्य द्वीपों और कई छोटे द्वीपों का एक द्वीप-समूह, उत्तर के Hokkaido से दक्षिण के Okinawa तक।", facts: () => [['people', `लगभग ${M.PEOPLE} मिलियन`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}): ${p.def}।`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "एक वाक्य, तीन लिपियाँ: अर्थ के लिए kanji, व्याकरण के लिए hiragana, उधार लिए शब्दों के लिए katakana।", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "Atlas के लिए लिखा गया एक ईमेल: पत्राचार। इसका उद्देश्य वाक्य 2 है; बाकी विवरण हैं।", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "उद्देश्य और उसके ब्योरे" : p.main > 0.5 && p.back < 0.5 ? "उद्देश्य" : "अभी कुछ नहीं"]]; } },
  week: { text: "एक काल्पनिक शहर में कूड़े के दिनों का एक सप्ताह। जलाने योग्य कूड़ा लाल, पुनर्चक्रण योग्य नीला।", facts: () => [["तक बाहर", `सुबह ${M.BY}:00`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')} विद्यार्थियों का एक सर्वेक्षण (काल्पनिक): वे कितनी बार अपने परिवार के साथ रात का खाना खाते हैं।`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "वह पंक्ति जिसे रिपोर्ट अलग से उठाती है: लगभग दस में से एक विद्यार्थी परिवार के साथ रात का खाना लगभग कभी नहीं खाता।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक उद्घोषक और एक विद्यार्थी, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "खंडों में एक वाक्य: हर संज्ञा अपने कण (लाल) के साथ, क्रिया (नीली) अंत में। खंडों का क्रम बदल सकता है; अर्थ वही रहता है।", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "तीन पीढ़ियों का एक परिवार: पीछे दादा-दादी, माता-पिता, फिर बच्चे।", facts: s => [["के रूप में नामित", M.familyU(M.U(s, 'family')).soto > 0.5 ? "किसी और का (soto)" : "मेरा अपना (uchi)"]] },
  uchi: { text: "Uchi, भीतर का समूह: किसी बाहरी व्यक्ति से अपने परिवार के बारे में बात करते समय आप सादे शब्द (母, 父) इस्तेमाल करते हैं, विनम्र नहीं।", facts: () => [["मेरी माँ", "母 (はは)"], ["आपकी माँ", 'お母さん']] },
  suki: { text: "好き के साथ एक राय। 好き एक विशेषण है, इसलिए पसंद की गई चीज़ が लेती है, を नहीं।", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "घुमा-फिराकर कहना: वाक्य चलता रहता है, उस जगह एक वर्णन (संज्ञा से पहले का उपवाक्य) के साथ जहाँ शब्द होना चाहिए था।", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `वह शब्द जो वक्ता के पास नहीं है (“${M.GAP.missing}”)। अंग्रेज़ी पर चले जाने से बात हाथ से जाती है; वर्णन करने से बनी रहती है।`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["अंतर", m.why]] }]))),
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले से कभी देखे नहीं गए। कम से कम एक सांस्कृतिक तुलना का न्योता देता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "एक समूह का स्रोत: पढ़ने वाले भाग में एक पाठ (पत्र, लेख, चार्ट, पर्चा, साहित्यिक पाठ), सुनने वाले भाग में एक रिकॉर्डिंग।", facts: () => [["परीक्षा में सेट", `${M.EXAM.sets}`]] },
  five: { text: "हर सेट में पाँच प्रश्न, अंग्रेज़ी में, स्रोत के क्रम में।", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
