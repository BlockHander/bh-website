// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "लिखना", sub: "राय, तथ्य और कहानियाँ",
    body: `
      <p class="lede">लेखक अपने विचारों को वाक्यों में लिखते हैं।</p>
      <p>हर वाक्य एक <b>बड़े अक्षर</b> से शुरू होता है। वह <b>पूर्ण विराम</b>, प्रश्नचिह्न या विस्मयादिबोधक चिह्न पर खत्म होता है।</p>
      <p>हम यह बताने के लिए लिखते हैं कि हम क्या सोचते हैं, तथ्य सिखाने के लिए, और कहानियाँ सुनाने के लिए।</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "लेखन का एक पृष्ठ",
  },
  {
    kicker: "6.1 · किंडरगार्टन और कक्षा 1", title: "मैं क्या सोचता हूँ", sub: "राय लिखना",
    body: `
      <p class="lede"><b>राय</b> वह है जो आप सोचते हैं या जो आपको पसंद है।</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>अपनी राय बताइए। कारण दीजिए। फिर उसे खत्म कीजिए।</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "राय और उसके कारण",
  },
  {
    kicker: "6.2 · कक्षा 2", title: "संयोजक शब्द", sub: "because, and, also",
    body: `
      <p class="lede"><b>संयोजक शब्द</b> आपके विचारों को जोड़ते हैं।</p>
      <p><b>Because</b> किसी राय को उसके कारण से जोड़ता है: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> एक और कारण जोड़ता है: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "विचारों को जोड़ना",
  },
  {
    kicker: "6.3 · किंडरगार्टन से कक्षा 2", title: "सिखाने के लिए लिखना", sub: "एक विषय और तथ्य",
    body: `
      <p class="lede">कुछ लेखन सिखाता है। वह किसी <b>विषय</b> के बारे में <b>तथ्य</b> बताता है।</p>
      <p>पहले विषय का नाम बताइए। फिर उसके बारे में तथ्य दीजिए। अंत में एक समापन वाक्य लिखिए।</p>
      <p>यहाँ विषय ${M.TOPIC3.toLowerCase()} है। इसके बारे में ${M.INFO3.filter(([r]) => r === 'fact').length} तथ्य हैं।</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "एक विषय और उसके तथ्य",
  },
  {
    kicker: "6.4 · किंडरगार्टन से कक्षा 2", title: "कहानी सुनाना", sub: "first, next, then, last",
    body: `
      <p class="lede">कहानी बताती है कि क्या हुआ, <b>क्रम से</b>।</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>first, next, then और last जैसे समय बताने वाले शब्द क्रम को दिखाते हैं।</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "चार चरणों में एक कहानी",
  },
  {
    kicker: "6.5 · कक्षा 1 और 2", title: "इसे बेहतर बनाइए", sub: "ब्योरे जोड़िए",
    body: `
      <p class="lede">अच्छे लेखक अपना लिखा दोबारा पढ़ते हैं और उसे बेहतर बनाते हैं।</p>
      <p>पहली कोशिश: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>कैसा कुत्ता? कहाँ? ब्योरे जोड़िए: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} शब्द बढ़कर ${M.AFTER5.length} हो गए। अब पढ़ने वाला इसकी तस्वीर बना सकता है।</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "ब्योरे जोड़ना",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "वाक्यों का एक पृष्ठ।", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "पृष्ठ का पहला वाक्य।", facts: () => [["शुरू होता है", "बड़े अक्षर से"], ["खत्म होता है", "पूर्ण विराम पर"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["संयोजक शब्द", w]] }], [`link2${r}`, { text: `“${w}” दोनों भागों को जोड़ता है।`, facts: () => [['word', w]] }]]),
  topic3: { text: `विषय ${M.TOPIC3.toLowerCase()} है।`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "एक विषय-वाक्य, फिर तथ्य।", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "अंत लेखन को पूरा करता है।", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "चरण क्रम से आते हैं।", facts: () => [["समय बताने वाले शब्द", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "वह चरण जो हम सुना रहे हैं।", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "पहली कोशिश के शब्द।", facts: () => [["पहली कोशिश", M.BEFORE5.join(' ')]] },
  added5: { text: "ब्योरे बताते हैं कि कैसा और कहाँ।", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
