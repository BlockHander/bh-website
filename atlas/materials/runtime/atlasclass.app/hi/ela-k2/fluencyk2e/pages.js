// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "पहचाने जाने वाले शब्द और धाराप्रवाह पठन", sub: "वे शब्द जो आपको ज़बानी याद हैं, और सहज पढ़ना",
    body: `
      <p class="lede">कुछ शब्द बार-बार आते हैं।</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} और ${q(M.CARDS0[4])} लगभग हर किताब में होते हैं।</p>
      <p>इन्हें ज़बानी याद कर लीजिए। फिर आप इन्हें एक नज़र में पढ़ लेंगे, बिना ध्वनियाँ जोड़े।</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "शब्द-कार्ड",
  },
  {
    kicker: "3.1 · कक्षा K", title: "देखकर पढ़े जाने वाले शब्द", sub: "उन्हें जल्दी पहचानिए",
    body: `
      <p class="lede">${q(M.TARGET1)} वह शब्द है जो हमें सबसे ज़्यादा दिखता है।</p>
      <p>इस वाक्य को देखिए: <b>${M.WORDS1.join(' ')}</b></p>
      <p>इसमें ${q(M.TARGET1)} ${M.COUNT1} बार है। पहला बड़े T से शुरू होता है। फिर भी वह वही शब्द है।</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `${q(M.TARGET1)} खोजना`,
  },
  {
    kicker: "3.2 · कक्षा 1 और 2", title: "टेढ़े-मेढ़े शब्द", sub: "एक भाग को ज़बानी याद कीजिए",
    body: `
      <p class="lede">ज़्यादातर शब्द वही कहते हैं जो उनके अक्षर कहते हैं। कुछ में एक टेढ़ा-मेढ़ा भाग होता है।</p>
      <ul class="rules">${M.HEART2.map(h => `<li><b>${h.w}</b> में ${h.pieces[h.odd]} की ध्वनि /${h.says}/ है।</li>`).join('')}</ul>
      <p>शब्द के बाकी भाग की ध्वनियाँ जोड़ते हुए पढ़िए। लाल भाग को ज़बानी याद कर लीजिए।</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "टेढ़े-मेढ़े भाग",
  },
  {
    kicker: "3.3 · कक्षा 1 और 2", title: "सहज पढ़ना", sub: "शब्द समूहों में",
    body: `
      <p class="lede">अच्छा पढ़ना बोलने जैसा सुनाई देता है।</p>
      <p>हर शब्द के बाद मत रुकिए। जो शब्द साथ-साथ चलते हैं, उन्हें एक समूह में पढ़िए।</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>यानी ${M.PHR3.length} समूह हैं, ${M.PHR3.flat().length} ठहराव नहीं।</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "समूहों में शब्द",
  },
  {
    kicker: "3.4 · कक्षा 1 और 2", title: "भाव के साथ पढ़ना", sub: "अंत-चिह्न आपकी आवाज़ को बताता है",
    body: `
      <p class="lede">अंत में लगा चिह्न देखिए। वह आपकी आवाज़ को बताता है कि क्या करना है।</p>
      <ul class="rules">
        <li><b>पूर्ण विराम</b> (.): आवाज़ नीचे जाती है और रुकती है।</li>
        <li><b>प्रश्नवाचक चिह्न</b> (?): आवाज़ ऊपर जाती है।</li>
        <li><b>विस्मयादिबोधक चिह्न</b> (!): ज़ोर से बोलिए।</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "तीन अंत-चिह्न",
  },
  {
    kicker: "3.5 · कक्षा 1 और 2", title: "जाँचिए और ठीक कीजिए", sub: "क्या इसका मतलब बनता है?",
    body: `
      <p class="lede">अच्छे पाठक जाँचते हैं। क्या इसका मतलब बनता है?</p>
      <p>यहाँ एक पाठक कहता है “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}।” इसका मतलब नहीं बनता।</p>
      <p>तो पाठक रुकता है, शब्द को फिर से देखता है, और दोबारा पढ़ता है: <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "शब्द ठीक करने के लिए दोबारा पढ़ना",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "ज़बानी याद रखने वाले शब्द।", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "वह शब्द जो अभी पढ़ा जा रहा है।", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "एक वाक्य जिसमें देखकर पढ़े जाने वाले शब्द हैं।", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "वह शब्द जिसे हम अभी पढ़ रहे हैं।", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `हमें मिला हर ${q(M.TARGET1)}।`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: ${h.pieces[h.odd]} टेढ़ा-मेढ़ा भाग है।`, facts: () => [['sounds', `${h.pieces.length}`], ["टेढ़ा-मेढ़ा भाग", `${h.pieces[h.odd]} की ध्वनि /${h.says}/ है`]] }]]),
  words3: { text: "वाक्य के शब्द।", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "शब्दों का एक समूह जो साथ पढ़ा जाता है।", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["अंत-चिह्न", t.end]] }],
    [`voice4${r}`, { text: `आवाज़ ${t.voice}।`, facts: () => [["अंत-चिह्न", t.end]] }]]),
  sent5: { text: "पढ़ने के लिए वाक्य।", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} का मतलब नहीं बनता। ${q(M.RIGHT5)} का बनता है।`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "पाठक कहाँ है।", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
