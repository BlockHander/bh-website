// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "सूचनात्मक पाठ पढ़ना", sub: "मुख्य विचार, संरचना, प्रमाण और विवरण",
    body: `
      <p class="lede">सूचनात्मक पाठ असली दुनिया के बारे में तथ्य सिखाता है: लेख, पाठ्यपुस्तकें, वेबसाइटें, कैसे-करें गाइड।</p>
      ${text(M.BEES.join(' '), "“The Busy Hive”, Atlas के लिए लिखा गया")}
      <p>हर अच्छा लेख एक <b>मुख्य विचार</b> के चारों ओर बनता है, जिसे <b>मुख्य ब्योरे</b> सहारा देते हैं, जैसे मेज़ के ऊपरी तख़्ते को उसके पाए। यही आकृति है।</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "एक मुख्य विचार अपने मुख्य ब्योरों पर",
  },
  {
    kicker: "4.1 · कक्षा 3–5", title: "मुख्य विचार और मुख्य ब्योरे", sub: "यह ज़्यादातर किस बारे में है",
    body: `
      <p class="lede"><b>मुख्य विचार</b> वह सबसे महत्वपूर्ण बात है जो पाठ अपने विषय के बारे में कहता है। <b>मुख्य ब्योरे</b> उसे सहारा देते हैं।</p>
      <p>“The Busy Hive” का विषय शहद की मक्खियाँ हैं। मुख्य विचार है: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>हर ब्योरा मुख्य नहीं होता। “${M.BEES[4]}” दिलचस्प है, पर उसे हटा दें तो भी मुख्य विचार खड़ा रहता है। आकृति में वह दूर बह जाता है।</p>
      <p>मुख्य विचार खोजने के लिए पूछिए: ज़्यादातर वाक्य मुझे विषय के बारे में क्या बताते हैं? शीर्षक, पहला वाक्य और आख़िरी वाक्य देखिए।</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "मुख्य ब्योरे विचार को सहारा देते हैं",
  },
  {
    kicker: "4.2 · कक्षा 3–4", title: "पाठ की विशेषताएँ", sub: "शब्दों से आगे मदद",
    body: `
      <p class="lede"><b>पाठ की विशेषताएँ</b> पृष्ठ के वे हिस्से हैं जो आपको जानकारी खोजने और समझने में मदद करते हैं।</p>
      ${rows(['feature', "यह क्या करता है"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>पढ़ने से पहले, विशेषताओं पर नज़र डालिए ताकि पता चले कि पाठ में क्या आएगा। पढ़ने के बाद, उनसे कोई तथ्य जल्दी खोजिए।</p>
      <p>चित्र, आरेख, मानचित्र और चार्ट वह जानकारी देते हैं जो शब्द नहीं देते। उन्हें उतने ही ध्यान से पढ़िए जितना वाक्यों को।</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "एक पृष्ठ की विशेषताएँ",
  },
  {
    kicker: "4.3 · कक्षा 4–5", title: "पाठ की संरचना", sub: "पाठ कैसे व्यवस्थित है",
    body: `
      <p class="lede">लेखक जानकारी को ऐसे पैटर्न में सजाते हैं जिन्हें <b>पाठ-संरचनाएँ</b> कहते हैं। <b>संकेत शब्द</b> हर एक का पता दे देते हैं।</p>
      ${rows(['structure', "यह दिखाता है", "संकेत शब्द"], M.STRUCT)}
      <p>“The Busy Hive” एक वर्णन है: वह किसी एक विषय के बारे में तथ्य बताता है। व्यंजन-विधि एक क्रम है। नदियों में बाढ़ क्यों आती है, इस पर लेख कारण और प्रभाव है।</p>
      <p>संरचना जानने से नोट्स बनाना आसान होता है। क्रम को गिनती वाली सूची में लिखा जाता है; तुलना को वेन आरेख में।</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "व्यवस्थित करने के पाँच तरीके",
  },
  {
    kicker: "4.4 · कक्षा 3–5", title: "कारण और प्रभाव", sub: "कैसे और क्यों समझाना",
    body: `
      <p class="lede"><b>कारण</b> वह है जिससे कुछ होता है। <b>प्रभाव</b> वह है जो होता है। अकसर हर प्रभाव अगले का कारण बन जाता है।</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "“Where Rain Comes From”, Atlas के लिए लिखा गया")}
      <p>आकृति चरणों को डोमिनो की तरह गिराती है:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>जब आप विज्ञान की कोई प्रक्रिया या इतिहास का कोई समय समझाएँ, तो यह दिखाने के लिए कि किससे क्या हुआ, <i>because</i>, <i>so</i> और <i>as a result</i> शब्दों का उपयोग कीजिए।</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "हर प्रभाव अगले का कारण बनता है",
  },
  {
    kicker: "4.5 · कक्षा 3–5", title: "कारण और प्रमाण", sub: "लेखक अपनी बात को कैसे सहारा देता है",
    body: `
      <p class="lede">लेखक <b>मत</b> रखते हैं, और उन्हें <b>कारणों</b> से सहारा देते हैं। अच्छे कारण <b>प्रमाण</b> पर टिकते हैं: तथ्य, संख्याएँ, उदाहरण।</p>
      <p>मत: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>कोई नहीं दिया गया</i>"]))}
      <p>तीसरे कारण के पास कोई प्रमाण नहीं है, इसलिए वह कमज़ोर है। आकृति में उसका खंभा हिलता है।</p>
      <p>पढ़ते समय पूछिए: लेखक कौन-से कारण देता है, और हर एक को कौन-सा प्रमाण सहारा देता है? जिस कारण के पीछे कोई तथ्य न हो, वह सिर्फ़ एक राय है।</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "कारणों और प्रमाण पर टिका एक मत",
  },
  {
    kicker: "4.6 · कक्षा 4–5", title: "प्रत्यक्ष और परोक्ष विवरण", sub: "कौन वहाँ मौजूद था",
    body: `
      <p class="lede"><b>प्रत्यक्ष विवरण</b> उस व्यक्ति का लिखा होता है जो वहाँ मौजूद था। <b>परोक्ष विवरण</b> उस व्यक्ति का लिखा होता है जिसे बाद में उसके बारे में पता चला।</p>
      ${text(M.FIRST, "प्रत्यक्ष: एक डायरी का पन्ना, Atlas के लिए लिखा गया")}
      ${text(M.SECOND, "परोक्ष: एक समाचार लेख, Atlas के लिए लिखा गया")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "भावनाएँ और इंद्रियाँ", "तथ्य, संख्याएँ, तारीख़ें"], ['from', "वहाँ होने की याद", "रिकॉर्ड, साक्षात्कार, शोध"]])}
      <p>पूरी तस्वीर पाने के लिए दोनों पढ़िए। सिर्फ़ लड़की बताती है कि कैसा लगा; सिर्फ़ रिपोर्टर बताता है कि कितना खर्च हुआ। दो पाठों को मिलाने से आप किसी विषय पर ज़्यादा जानकारी के साथ लिख या बोल सकते हैं।</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "एक जो वहाँ था, एक जो नहीं था",
  },
];

export const PLATES = {
  mnIdea: { text: "मुख्य विचार: पूरा पाठ ज़्यादातर किस बारे में है।", facts: () => [["मुख्य विचार", M.MAIN]] },
  mnDetails: { text: "मुख्य ब्योरे जो मुख्य विचार को सहारा देते हैं।", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "दिलचस्प, पर उसके बिना भी मुख्य विचार खड़ा रहता है।", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "किसी लेख का एक पृष्ठ: पंक्तियाँ उसका पाठ हैं।", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "पृष्ठ की विशेषताएँ, एक-एक करके रोशन।", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "पाँच संरचनाएँ, हर एक एक आकृति: वर्णन, क्रम, तुलना और अंतर, कारण और प्रभाव, समस्या और समाधान।", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["संकेत शब्द", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "हर डोमिनो एक कदम है; हर गिरना अगले को गिराता है।", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "लेखक का मुख्य विचार।", facts: () => [['point', M.POINT]] },
  spReasons: { text: "वे कारण जो मुख्य विचार का समर्थन करते हैं।", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "कारणों के नीचे के तथ्य।", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "कोई प्रमाण नहीं"]) },
  acEvent: { text: "क्या हुआ: पुल खुल गया।", facts: () => [['event', "रिवरसाइड ब्रिज खुलता है"]] },
  acFirst: { text: "गवाह: वह वहाँ मौजूद थी।", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "रिपोर्टर: उसे बाद में पता चला।", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};
