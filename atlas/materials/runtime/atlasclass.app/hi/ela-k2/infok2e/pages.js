// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "सीखने के लिए पढ़ना", sub: "तथ्य देने वाली किताबें",
    body: `
      <p class="lede">कुछ किताबें कहानियाँ सुनाती हैं। दूसरी किताबें असली चीज़ों के बारे में <b>तथ्य</b> सिखाती हैं।</p>
      ${text}
      <p>यह अध्याय दिखाता है कि ऐसी किताब से कैसे सीखा जाए।</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "सिखाने वाली किताबें",
  },
  {
    kicker: "5.1 · कक्षा K से कक्षा 2", title: "पूछिए और उत्तर दीजिए", sub: "कौन, क्या, कब, कहाँ",
    body: `
      <p class="lede">पढ़ते समय प्रश्न पूछिए। फिर शब्दों में उत्तर खोजिए।</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "प्रश्न और उत्तर",
  },
  {
    kicker: "5.2 · कक्षा K और कक्षा 1", title: "मुख्य विषय", sub: "और मुख्य विवरण",
    body: `
      <p class="lede"><b>मुख्य विषय</b> वह है जिसके बारे में पाठ ज़्यादातर है।</p>
      <p>यहाँ मुख्य विषय <b>${M.TOPIC2.toLowerCase()}</b> है।</p>
      <p><b>मुख्य विवरण</b> वे तथ्य हैं जो विषय के बारे में और बताते हैं:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "एक विषय और उसके विवरण",
  },
  {
    kicker: "5.3 · कक्षा 1 और 2", title: "पृष्ठ के भाग", sub: "पाठ की विशेषताएँ",
    body: `
      <p class="lede">सिखाने वाली किताबों में ऐसे भाग होते हैं जो आपकी मदद करते हैं।</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b> ${d}।</li>`).join('')}</ul>
      <p>पढ़ने से पहले इन भागों को देखिए।</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "शीर्षक, चित्र, कैप्शन, मोटे अक्षर वाला शब्द",
  },
  {
    kicker: "5.4 · कक्षा 1 और 2", title: "सिखाने वाले चित्र", sub: "एक आरेख",
    body: `
      <p class="lede"><b>आरेख</b> नामों वाला एक चित्र है। यह वह दिखा सकता है जो अकेले शब्द नहीं दिखा सकते।</p>
      <p>यह आरेख दिखाता है कि मेंढक कैसे बढ़ता है: ${M.CYCLE4.map(s => s[0]).join(', ')}।</p>
      <p>तीर क्रम दिखाते हैं। वे गोल घूमते हैं, क्योंकि मेंढक फिर से अंडे देता है।</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "मेंढक का जीवन-चक्र",
  },
  {
    kicker: "5.5 · कक्षा 2", title: "कदम क्रम से", sub: "first, next, then, last",
    body: `
      <p class="lede">कुछ पाठ बताते हैं कि कोई काम कैसे करें। कदम क्रम से चलते हैं।</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>first, next, then और last जैसे शब्द क्रम दिखाते हैं।</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "बीज बोना",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "तथ्य सिखाने वाली किताबें।", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `जो किताब हमने पढ़ी: ${M.HEADING}।`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "किताब का एक वाक्य।", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "पढ़ते समय पूछने वाले प्रश्न।", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "वे शब्द जो प्रश्न का उत्तर देते हैं।", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "पाठ ज़्यादातर किस बारे में है।", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "विषय के बारे में तथ्य।", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "हर विवरण विषय के बारे में बताता है।", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "सिखाने वाली किताब का एक पृष्ठ।", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "शीर्षक बताता है कि पृष्ठ किस बारे में है।", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "चित्र एक टैडपोल दिखाता है।", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "कैप्शन चित्र के बारे में बताता है।", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "पृष्ठ के शब्द।", facts: () => [['lines', '4']] },
  bold3: { text: "मोटे अक्षर वाला शब्द ज़रूरी होता है।", facts: () => [['word', M.BOLD3]] },
  now3: { text: "पृष्ठ का वह भाग जिसे हम देख रहे हैं।", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}: ${d}।`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "तीर क्रम दिखाते हैं।", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "वह चरण जिसे हम देख रहे हैं।", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "वह कदम जिस पर हम हैं।", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
