// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "व्याकरण और शब्द", sub: "शब्द साथ मिलकर कैसे काम करते हैं",
    body: `
      <p class="lede">शब्द खंडों जैसे होते हैं। हम उन्हें जोड़कर वाक्य बनाते हैं।</p>
      <p><b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b> में frog शब्द बताता है कि कौन। jumps शब्द बताता है कि frog क्या करता है।</p>
      <p>यह अध्याय शब्दों के प्रकार और अच्छे वाक्य बनाने के बारे में है।</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "खंडों का एक वाक्य",
  },
  {
    kicker: "7.1 · कक्षा K और कक्षा 1", title: "संज्ञा और क्रिया", sub: "नाम बताने वाले शब्द और काम बताने वाले शब्द",
    body: `
      <p class="lede"><b>संज्ञा</b> किसी व्यक्ति, जगह या चीज़ का नाम बताती है: ${of('noun')}।</p>
      <p><b>क्रिया</b> एक काम है, कुछ जो आप करते हैं: ${of('verb')}।</p>
      <p>देखिए हर शब्द अपनी ट्रे में कैसे जाता है।</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "संज्ञा और क्रिया छाँटना",
  },
  {
    kicker: "7.2 · कक्षा K और कक्षा 1", title: "एक से अधिक", sub: "-s या -es जोड़ना",
    body: `
      <p class="lede">एक से ज़्यादा बताने के लिए हम आमतौर पर <b>-s</b> जोड़ते हैं: ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}।</p>
      <p>जब शब्द का अंत s, x, ch या sh पर हो, तो <b>-es</b> जोड़िए: ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}।</p>
      <p>boxes बोलिए। अंत में अतिरिक्त भाग सुनाई देता है।</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "एक और एक से ज़्यादा",
  },
  {
    kicker: "7.3 · कक्षा K और कक्षा 1", title: "बड़े अक्षर और अंत-चिह्न", sub: "एक वाक्य को ठीक करना",
    body: `
      <p class="lede">इनके लिए <b>बड़े अक्षर</b> का प्रयोग कीजिए:</p>
      <ul class="rules">
        <li>वाक्य का पहला शब्द</li>
        <li>लोगों के नाम, जैसे Sam</li>
        <li>सप्ताह के दिन, जैसे Monday</li>
        <li>शब्द I</li>
      </ul>
      <p>बताने वाले वाक्य के अंत में <b>पूर्ण विराम</b> लगाइए: <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "बड़े अक्षर और अंत-चिह्न ठीक करना",
  },
  {
    kicker: "7.4 · कक्षा 1 और 2", title: "पूरे वाक्य", sub: "नाम बताने वाला भाग और काम बताने वाला भाग",
    body: `
      <p class="lede">एक पूरे वाक्य के दो भाग होते हैं।</p>
      <p><b>नाम बताने वाला भाग</b> बताता है कि कौन या क्या। <b>काम बताने वाला भाग</b> बताता है कि वे क्या करते हैं।</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” अकेला वाक्य नहीं है। पक्षी क्या करता है?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "वाक्य बनाना",
  },
  {
    kicker: "7.5 · कक्षा 1 और 2", title: "शब्द के भाग", sub: "पुराने शब्दों से नए शब्द",
    body: `
      <p class="lede"><b>उपसर्ग</b> शब्द की शुरुआत में लगता है। वह शब्द का अर्थ बदल देता है।</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>दो छोटे शब्द मिलकर भी एक नया शब्द बना सकते हैं, यानी <b>सामासिक शब्द</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "उपसर्ग और सामासिक शब्द",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” संज्ञा से पहले आता है।", facts: () => [['kind', "एक छोटा शब्द"]] },
  noun0: { text: "“frog” संज्ञा है: वाक्य किसके बारे में है।", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” क्रिया है: frog क्या करता है।", facts: () => [['kind', 'verb']] },
  end0: { text: "पूर्ण विराम वाक्य को समाप्त करता है।", facts: () => [['mark', '.']] },
  nouns1: { text: "संज्ञाएँ किसी व्यक्ति, जगह या चीज़ का नाम बताती हैं।", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "क्रियाएँ काम होती हैं।", facts: () => [['verbs', of('verb')]] },
  words1: { text: "छाँटने के लिए शब्द।", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `एक ${w}।`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `एक से ज़्यादा के लिए -${e} जोड़िए।`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "ठीक किया हुआ वाक्य।", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "पूर्ण विराम बताने वाले वाक्य को समाप्त करता है।", facts: () => [["अंत-चिह्न", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: नाम बताने वाला भाग।`, facts: () => [['tells', "कौन या क्या"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}: काम बताने वाला भाग।`, facts: () => [['tells', "वे क्या करते हैं"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `शब्द ${w}।`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["नया शब्द", `${p}${w}`]] }]]),
};
