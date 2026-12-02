// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "ध्वनि-बोध (फ़ोनिक्स)", sub: "शब्दों की ध्वनियाँ जोड़ते हुए पढ़ना",
    body: `
      <p class="lede">कोई नया शब्द पढ़ने के लिए हर अक्षर की ध्वनि बोलिए।</p>
      <p>फिर ध्वनियों को साथ मिला दीजिए। इसे <b>मिलाना</b> कहते हैं।</p>
      <p>${M.BLEND0.join(', ')}। इन्हें और तेज़, और तेज़ बोलिए: <b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "c, a, t को मिलाना",
  },
  {
    kicker: "2.1 · कक्षा K", title: "छोटे स्वर", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} <b>स्वर</b> हैं। बाकी अक्षर व्यंजन हैं।</p>
      <p>यहाँ पहला अक्षर ${M.FRAME1[0]} है और आख़िरी ${M.FRAME1[1]}। केवल बीच का स्वर बदलता है।</p>
      <p>हर नया स्वर एक नया शब्द बनाता है: ${list(M.WORDS1)}।</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "एक ढाँचा, पाँच स्वर",
  },
  {
    kicker: "2.2 · कक्षा 1", title: "दो अक्षर, एक ध्वनि", sub: "sh, ch, ck",
    body: `
      <p class="lede">कभी-कभी दो अक्षर <b>एक ध्वनि</b> बनाते हैं।</p>
      <p>ship में <b>sh</b>, chin में <b>ch</b> और duck में <b>ck</b>, हर एक एक ही ध्वनि बनाता है।</p>
      <p>इसलिए ${M.DIG2[0].w} में ${M.DIG2[0].w.length} अक्षर हैं पर केवल ${M.DIG2[0].pieces.length} ध्वनियाँ। गोटियाँ गिनिए, अक्षर नहीं।</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "एक खाने में दो अक्षर",
  },
  {
    kicker: "2.3 · कक्षा 1", title: "मौन e", sub: "cap और cape",
    body: `
      <p class="lede">${M.PAIRS3[0][0]} के अंत में <b>e</b> जोड़िए, और वह <b>${M.PAIRS3[0][1]}</b> बोलता है।</p>
      <p>e सुनाई नहीं देता। लेकिन वह अपने पहले वाले स्वर से उसका अपना <b>नाम</b> बुलवाता है। वह <b>दीर्घ स्वर</b> है।</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "अंत में एक e",
  },
  {
    kicker: "2.4 · कक्षा 1 और 2", title: "स्वर-जोड़ियाँ", sub: "दो स्वर, एक दीर्घ ध्वनि",
    body: `
      <p class="lede">दो स्वर एक <b>जोड़ी</b> की तरह काम कर सकते हैं।</p>
      <p>साथ मिलकर वे एक दीर्घ स्वर की ध्वनि बनाते हैं।</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li>${t.w} में <b>${t.team}</b> की ध्वनि लंबी ${t.says} है</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "स्वर-जोड़ियाँ",
  },
  {
    kicker: "2.5 · कक्षा 1 और 2", title: "लंबे शब्द भागों में", sub: "हर भाग में एक स्वर ध्वनि",
    body: `
      <p class="lede">लंबा शब्द भागों में आसान हो जाता है।</p>
      <p>हर भाग में एक <b>स्वर</b> होता है। जब बीच में दो व्यंजन खड़े हों, तो शब्द को उनके बीच से बाँट दीजिए।</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}। हर भाग पढ़िए, फिर उन्हें साथ मिला दीजिए।</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "लंबे शब्दों को बाँटना",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "हर ध्वनि को अलग-अलग बोलिए।", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "ध्वनियाँ, जो मिलकर एक शब्द बनीं।", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "ये दो अक्षर वही रहते हैं।", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "बीच का छोटा स्वर।", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "पाँच स्वर।", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "एक ढाँचा, पाँच शब्द।", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: दो अक्षर एक ध्वनि बनाते हैं।`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "हर ध्वनि के लिए एक गोटी।", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} में छोटा स्वर है। ${b} में लंबा।`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "e मौन है। वह स्वर से उसका नाम बुलवाता है।", facts: () => [['vowel', a[1]], ['says', `उसका नाम, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} एक स्वर-जोड़ी है।`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: हर भाग में एक स्वर।`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};
