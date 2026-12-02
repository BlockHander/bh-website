// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "व्याकरण और नियम", sub: "पद-भेद, काल, अल्पविराम और उद्धरण चिह्न",
    body: `
      <p class="lede">व्याकरण यह है कि शब्द मिलकर वाक्य कैसे बनाते हैं। नियम (कन्वेंशन) कैपिटल अक्षरों, विराम-चिह्नों और वर्तनी के तय किए हुए नियम हैं।</p>
      ${ex(SENT)}
      <p>आकृति में, इस वाक्य के हर शब्द का एक काम है। देखिए कि पहले संज्ञाएँ एक साथ ऊपर उठती हैं, फिर क्रियाएँ, फिर वर्णन करने वाले शब्द।</p>
      <p>इन कामों को जानने से आप साफ़ और सही वाक्य लिख पाते हैं।</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "एक वाक्य, शब्द-दर-शब्द",
  },
  {
    kicker: "7.1 · कक्षा 3–5", title: "पद-भेद", sub: "हर शब्द का काम",
    body: `
      <p class="lede">वाक्य का हर शब्द एक <b>पद-भेद</b> है: अपने अलग काम वाले शब्द का एक प्रकार।</p>
      ${rows(["पद-भेद", 'job', 'examples'], M.POS)}
      <p>“${SENT}” में संज्ञाएँ <i>dog</i>, <i>ball</i> और <i>yard</i> हैं; क्रिया <i>chased</i> है; <i>quickly</i> एक क्रिया-विशेषण है; <i>across the yard</i> एक <b>संबंधबोधक पदबंध</b> है।</p>
      <p><i>A</i>, <i>an</i> और <i>the</i> <b>आर्टिकल</b> हैं, विशेषण का एक छोटा प्रकार।</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "अपने काम के अनुसार ऊपर उठे शब्द",
  },
  {
    kicker: "7.2 · कक्षा 3–5", title: "क्रिया के काल", sub: "काम कब होता है",
    body: `
      <p class="lede">क्रिया का <b>काल</b> बताता है कि काम कब होता है: भूत में, वर्तमान में या भविष्य में।</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li><b>प्रगतिशील (प्रोग्रेसिव)</b> काल चलते हुए काम को दिखाते हैं: “I was walking when it started to rain.”</li>
        <li><b>पूर्ण (परफ़ेक्ट)</b> काल किसी और समय से पहले पूरा हो चुका काम दिखाते हैं: “By noon, I had walked two miles.”</li>
      </ul>
      <p>बहुत-सी आम क्रियाएँ <b>अनियमित</b> होती हैं: उनका भूतकाल <i>-ed</i> पर खत्म नहीं होता। ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}।</p>
      <p>काल को स्थिर रखिए। कहानी के बीच में भूत से वर्तमान पर मत जाइए, जब तक समय सचमुच न बदले।</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "walk, भूत से भविष्य तक",
  },
  {
    kicker: "7.3 · कक्षा 3", title: "संगति", sub: "कर्ता और क्रिया, सर्वनाम और वे संज्ञाएँ जिनकी जगह वे लेते हैं",
    body: `
      <p class="lede">क्रिया को अपने कर्ता से <b>मेल खाना</b> चाहिए। एक कर्ता के साथ एकवचन क्रिया आती है; एक से ज़्यादा के साथ बहुवचन क्रिया।</p>
      ${rows(['subject', 'verb', "कितने"], M.AGREE)}
      <p>तरकीब: वर्तमान काल में एकवचन कर्ता की क्रिया आमतौर पर <i>-s</i> पर खत्म होती है। “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>सर्वनामों</b> को भी मेल खाना चाहिए। सर्वनाम उस संज्ञा से मेल खाता है जिसकी जगह वह आता है:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> Maya (एक लड़की) की जगह आता है; <i>their</i> kids (एक से ज़्यादा) की जगह आता है।</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "एक कर्ता और उसकी क्रिया, मेल खाते हुए",
  },
  {
    kicker: "7.4 · कक्षा 3–4", title: "संयुक्त और मिश्र वाक्य", sub: "विचारों को जोड़ना, और रन-ऑन से बचना",
    body: `
      <p class="lede"><b>सरल वाक्य</b> में एक कर्ता और एक क्रिया होती है। <b>संयुक्त वाक्य</b> दो को अल्पविराम और योजक से जोड़ता है।</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>जोड़ने वाले शब्द <b>समुच्चयबोधक योजक</b> हैं: ${M.FANBOYS.join(', ')}।</p>
      <p><b>मिश्र वाक्य</b> ऐसे विचार को जोड़ता है जो अकेला खड़ा नहीं हो सकता, <i>because</i>, <i>when</i> और <i>although</i> जैसे शब्दों से:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>रन-ऑन</b> दो वाक्यों को बिना किसी जोड़ के ठूँस देता है: <i>${M.RUNON}</i></li>
        <li><b>अधूरा वाक्य (फ्रैगमेंट)</b> वाक्य का एक हिस्सा है जिसे पूरा वाक्य मानकर लिखा गया है: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "दो वाक्य जुड़े हुए",
  },
  {
    kicker: "7.5 · कक्षा 3–5", title: "अल्पविराम", sub: "जहाँ पाठक रुकता है",
    body: `
      <p class="lede"><b>अल्पविराम</b> पाठक को बताता है कि कहाँ रुकना है, और विचारों को आपस में मिलने से बचाता है।</p>
      ${rows(["अल्पविराम लगाइए", 'example'], M.COMMAS)}
      <p>सूची के अंत में <i>and</i> से पहले का अल्पविराम अकसर सीरियल कॉमा कहलाता है। बहुत-से लेखक इसका उपयोग आख़िरी दो चीज़ों को अलग रखने के लिए करते हैं।</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "सूची में अल्पविराम",
  },
  {
    kicker: "7.6 · कक्षा 3–4", title: "उद्धरण-चिह्न", sub: "ठीक वही दिखाना जो किसी ने कहा",
    body: `
      <p class="lede"><b>उद्धरण चिह्न</b> बोलने वाले के ठीक शब्दों के चारों ओर लगते हैं। वे जोड़ी में आते हैं: एक खोलने के लिए, एक बंद करने के लिए।</p>
      ${rows(["जब बोलने वाले का परिचय आता है", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>अल्पविराम और पूर्ण विराम बंद उद्धरण चिह्न के <b>भीतर</b> जाते हैं। प्रश्न चिह्न और विस्मयादिबोधक चिह्न भी, अगर वे बोलने वाले के शब्दों के हैं।</li>
        <li>उद्धरण की शुरुआत कैपिटल अक्षर से कीजिए।</li>
        <li>हर बार जब कोई दूसरा व्यक्ति बोले, नया अनुच्छेद शुरू कीजिए।</li>
      </ul>
      <p>छोटी रचनाओं (गीत, कविताएँ, कहानियाँ) के शीर्षक भी उद्धरण चिह्नों में लिखे जाते हैं।</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "बोले गए शब्दों के चारों ओर उद्धरण चिह्न",
  },
  {
    kicker: "7.7 · कक्षा 3–4", title: "भ्रम में डालने वाले शब्द, कैपिटल अक्षर और स्वामित्व-सूचक", sub: "छोटी बातें जो पाठक देखते हैं",
    body: `
      <p class="lede">कुछ शब्द सुनने में एक जैसे होते हैं पर उनकी वर्तनी अलग होती है और अर्थ भी अलग। अर्थ देखकर चुनिए।</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>कैपिटल अक्षर</b> वाक्यों और नामों की शुरुआत में लगते हैं, और शीर्षकों के महत्वपूर्ण शब्दों में: <i>The Cat in the Hat</i>।</li>
        <li><b>स्वामित्व-सूचक</b> दिखाता है कि कोई चीज़ किसकी है: एक लड़की की साइकिल (<i>girl’s</i>), दो लड़कियों की साइकिलें (<i>girls’</i>)।</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "एक वाक्य: ऊपर उठे शब्दों का पद-भेद एक ही है।", facts: s => { const p = M.pos1(s.c); return [["अभी दिख रहा है", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "समय, भूत से भविष्य तक।", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "क्रिया walk, हर काल में।", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "कर्ता: वाक्य जिसके बारे में है, कौन या क्या।", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["कितने", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "क्रिया कर्ता से मेल खाने के लिए बदलती है।", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "एक सरल वाक्य।", facts: () => [['sentence', M.A4]] },
  cpB: { text: "एक और सरल वाक्य।", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "एक अल्पविराम और एक योजक उन्हें जोड़ते हैं।", facts: () => [["जोड़ने वाले शब्द", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "तीन चीज़ों की एक सूची।", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "सूची की चीज़ों के बीच अल्पविराम।", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "बोलने वाले के ठीक शब्द।", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "उनके चारों ओर उद्धरण चिह्न खुलते और बंद होते हैं।", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "तीन वाक्य, हर एक में एक शब्द छूटा हुआ।", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "तीन शब्द जो सुनने में एक जैसे हैं।", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};
