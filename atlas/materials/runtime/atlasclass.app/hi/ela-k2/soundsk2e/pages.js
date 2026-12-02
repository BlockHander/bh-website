// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "अक्षर और ध्वनियाँ", sub: "वर्णमाला, छपाई और शब्दों की ध्वनियाँ",
    body: `
      <p class="lede">वर्णमाला में ${M.ABC.length} अक्षर होते हैं।</p>
      <p>हर अक्षर का एक <b>नाम</b> होता है। हर अक्षर एक <b>ध्वनि</b> को भी दर्शाता है। हम ध्वनियों को जोड़कर शब्द बनाते हैं।</p>
      <p>लाल टाइल के साथ अक्षर बोलिए: a, b, c, और z तक।</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "वर्णमाला",
  },
  {
    kicker: "1.1 · किंडरगार्टन", title: "हम पृष्ठ कैसे पढ़ते हैं", sub: "बाएँ से दाएँ, ऊपर से नीचे",
    body: `
      <p class="lede">हम <b>बाएँ से दाएँ</b> पढ़ते हैं।</p>
      <p>पंक्ति के अंत में हम अगली पंक्ति में <b>नीचे</b> जाते हैं। फिर हम बाईं ओर से दोबारा शुरू करते हैं।</p>
      <p>दो शब्दों के बीच एक <b>खाली जगह</b> होती है। इस पृष्ठ में ${M.LINES1.length} पंक्तियाँ और ${M.WORDS1} शब्द हैं।</p>
      <p>लाल रेखा दिखाती है कि हम किस शब्द पर हैं।</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "पृष्ठ पढ़ना",
  },
  {
    kicker: "1.2 · किंडरगार्टन", title: "बड़े और छोटे अक्षर", sub: "बड़े अक्षर और छोटे अक्षर",
    body: `
      <p class="lede">हर अक्षर के दो रूप होते हैं: <b>बड़ा</b> अक्षर और <b>छोटा</b> अक्षर।</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} जोड़ियाँ हैं। हर जोड़ी का नाम और ध्वनि एक ही होती है।</p>
      <p>देखिए, हर छोटा अक्षर अपने बड़े अक्षर के नीचे कैसे जाता है।</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "बड़े और छोटे अक्षरों का मिलान",
  },
  {
    kicker: "1.3 · किंडरगार्टन", title: "तुकबंदी वाले शब्द", sub: "एक जैसी अंतिम ध्वनियाँ",
    body: `
      <p class="lede">शब्दों में <b>तुक</b> तब होती है जब वे एक जैसी ध्वनियों पर खत्म होते हैं।</p>
      <p>नीली टाइलें -at बोलती हैं। वे वहीं रहती हैं। सिर्फ़ पहला अक्षर बदलता है।</p>
      <p>${list(M.RHYMES3)}: इन सबमें तुक है।</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "-at पर खत्म होने वाले शब्द",
  },
  {
    kicker: "1.4 · किंडरगार्टन", title: "भागों पर ताली बजाइए", sub: 'syllables',
    body: `
      <p class="lede">कुछ शब्दों में एक भाग होता है। कुछ में ज़्यादा। इन भागों को <b>सिलेबल</b> (अक्षांश) कहते हैं।</p>
      <p>हर भाग के लिए एक बार ताली बजाइए।</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "सिलेबल पर ताली बजाना",
  },
  {
    kicker: "1.5 · किंडरगार्टन और कक्षा 1", title: "शब्द की ध्वनियाँ", sub: "हर ध्वनि के लिए एक चिप",
    body: `
      <p class="lede">किसी शब्द को धीरे-धीरे बोलिए। हर ध्वनि को सुनिए।</p>
      <p>जितनी ध्वनियाँ सुनाई दें, उतने चिप खानों में सरकाइए।</p>
      <p><b>${M.WORDS5[0].w}</b> में ${M.WORDS5[0].sounds.length} ध्वनियाँ हैं: ${snd(M.WORDS5[0].sounds)}।</p>
      <p><b>${M.WORDS5[1].w}</b> में ${M.WORDS5[1].sounds.length} ध्वनियाँ हैं: ${snd(M.WORDS5[1].sounds)}।</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "ध्वनि-डिब्बे",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "वर्णमाला के 26 अक्षर, क्रम से।", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "वह अक्षर जो अभी हम बोल रहे हैं।", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "तीन पंक्तियों के शब्दों वाला एक पृष्ठ।", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "वह शब्द जिसे हम अभी पढ़ रहे हैं।", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "बड़े अक्षर, ऊपर की पंक्ति में।", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "छोटे अक्षर, अपने बड़े अक्षरों की ओर ऊपर जाते हुए।", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "एक बड़ा अक्षर और उसका छोटा अक्षर।", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "अंत -at वही रहता है।", facts: () => [['ending', '-at']] },
  onset3: { text: "पहला अक्षर शब्द को बदल देता है।", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "इन सब शब्दों में तुक है।", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: हर ध्वनि के लिए एक अक्षर।`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "हर ध्वनि के लिए एक गोटी।", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: हर ध्वनि के लिए एक अक्षर।`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "हर ध्वनि के लिए एक गोटी।", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};
