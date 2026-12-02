// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "संगीत पढ़ना", sub: "कागज़ पर सुर और लय",
    body: `
      <p class="lede">लिखा हुआ संगीत एक ग्राफ़ है: पन्ने पर <b>ऊपर</b> जाने का अर्थ ऊँचा सुर है, और <b>बाएँ से दाएँ</b> जाने का अर्थ समय है।</p>
      <p>आकृति C मेजर स्केल बजाती है। हर स्वर स्टाफ़ पर एक सीढ़ी ऊपर बैठता है, और उसकी कुंजी कीबोर्ड पर दाईं ओर की अगली सफ़ेद कुंजी है।</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "C मेजर स्केल, C4 से C5, क्वार्टर नोट में" })}
      <p>संगीत केवल सात अक्षर-नाम इस्तेमाल करता है, ${T.LETTERS.split('').join(' ')}, फिर दोबारा शुरू होता है। स्केल का आठवाँ स्वर फिर C है, एक <b>सप्तक (octave)</b> ऊँचा।</p>
      <p>यह अध्याय स्टाफ़ और क्लेफ़, स्वर कितनी देर टिकते हैं, मीटर, शार्प और फ़्लैट, और गति तथा तीव्रता के शब्दों को समेटता है। कोई भी उदाहरण सुनने के लिए <b>Play</b> दबाइए, या आकृति का कोई हिस्सा खोलिए।</p>
`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "स्टाफ़ पर ऊपर, कीबोर्ड पर ऊपर",
  },
  {
    kicker: '5.1', title: "स्टाफ़ और क्लेफ़", sub: "रेखाएँ, खाली स्थान, ट्रेबल और बास",
    body: `
      <p class="lede"><b>स्टाफ़</b> में पाँच रेखाएँ और चार खाली स्थान होते हैं। हर रेखा या खाली स्थान एक अक्षर है। शुरुआत में <b>क्लेफ़</b> बताता है कि कौन-सा।</p>
      ${tbl(['clef', "रेखाएँ (नीचे से ऊपर)", "खाली स्थान (नीचे से ऊपर)"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>ट्रेबल क्लेफ़</b> ऊँचे स्वरों के लिए है: बाँसुरी, वायलिन, गायक की धुन, पियानो-वादक का दायाँ हाथ। <b>बास क्लेफ़</b> नीचे स्वरों के लिए है: ट्यूबा, चेलो, पियानो-वादक का बायाँ हाथ। दोनों मिलकर <b>ग्रैंड स्टाफ़</b> बनाते हैं।</p>
      <p><b>मध्य C</b> एक छोटी अतिरिक्त रेखा पर बैठता है, जिसे <b>लेजर रेखा</b> कहते हैं, ट्रेबल स्टाफ़ के ठीक नीचे और बास स्टाफ़ के ठीक ऊपर।</p>
`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "दोनों क्लेफ़ की रेखाएँ और खाली स्थान",
  },
  {
    kicker: '5.2', title: "स्वर-मान", sub: "हर स्वर कितनी देर टिकता है",
    body: `
      <p class="lede">स्वर का आकार बताता है कि वह कितनी देर टिकता है, <b>बीट</b> में गिना हुआ। जब चौथाई स्वर को एक बीट मिलती है:</p>
      ${tbl(['note', 'beats', "कितने मिलकर एक पूर्ण स्वर भरते हैं"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>हर मान अपने पहले वाले का आधा है। स्वर के बाद का <b>बिंदु</b> उसके मान का आधा और जोड़ देता है: बिंदु वाला आधा स्वर ${M.dotted(2)} बीट टिकता है।</p>
      <p>हर स्वर-मान का एक समान <b>विराम</b> होता है, उतनी ही लंबी एक खामोशी।</p>
      ${listen('C5w', { bpm: 90, text: "एक पूर्ण स्वर" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "चार चौथाई स्वर" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "आठ अष्टमांश स्वर" })}
`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "एक पूर्ण स्वर, बँटा हुआ",
  },
  {
    kicker: '5.3', title: "मीटर और टाइम सिग्नेचर", sub: "मापों में समूहित बीट",
    body: `
      <p class="lede">बीट <b>माप</b> कहलाने वाले समूहों में आती हैं, जिन्हें बार रेखाओं से अलग किया जाता है। शुरुआत में <b>समय-चिह्न</b> बताता है कि वे कैसे समूहित हैं।</p>
      <ul class="rules"><li><b>ऊपर की संख्या:</b> हर माप में कितनी बीट हैं।</li><li><b>नीचे की संख्या:</b> किस स्वर को एक बीट मिलती है (4 का अर्थ चौथाई स्वर)।</li></ul>
      ${tbl(["टाइम सिग्नेचर", "एक माप में बीट", "कैसा लगता है"], [['2/4', '2', "एक मार्च: मज़बूत कमज़ोर"], ['3/4', '3', "एक वाल्ट्ज़: मज़बूत कमज़ोर कमज़ोर"], ['4/4', '4', "ज़्यादातर पॉप गीत: मज़बूत कमज़ोर मध्यम कमज़ोर"]])}
      <p>हर माप की पहली बीट, <b>डाउनबीट</b>, सबसे प्रबल होती है। आकृति में ${M.BEATS_RUN} बीट 2/4, 3/4 और 4/4 के ${M.MEASURES.join(', ')} माप बनाती हैं।</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "3/4 के दो माप, डाउनबीट पर ज़ोर" })}
`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "2, 3 और 4 बीट के माप",
  },
  {
    kicker: '5.4', title: "शार्प, फ़्लैट और की सिग्नेचर", sub: "स्वर को आधे सोपान से खिसकाना",
    body: `
      <p class="lede"><b>आधा सोपान (half step)</b> कीबोर्ड पर एक कुंजी से ठीक अगली कुंजी तक की दूरी है, काली हो या सफ़ेद।</p>
      <ul class="rules"><li><b>शार्प (♯):</b> स्वर को आधा सोपान ऊपर उठाता है। F♯ वह काली कुंजी है जो F के ठीक दाईं ओर है।</li><li><b>फ़्लैट (♭):</b> स्वर को आधा सोपान नीचे करता है। B♭ वह काली कुंजी है जो B के ठीक बाईं ओर है।</li><li><b>नैचुरल (♮):</b> शार्प या फ़्लैट को रद्द करता है।</li></ul>
      <p>स्वर के बगल में लिखा शार्प या फ़्लैट <b>अस्थायी चिह्न (accidental)</b> कहलाता है; वह माप के अंत तक चलता है।</p>
      <p><b>की सिग्नेचर</b> इसके बदले हर पंक्ति की शुरुआत में शार्प या फ़्लैट रख देता है, ताकि वे पूरी रचना पर लागू हों:</p>
      ${tbl(['key', "की सिग्नेचर"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}
`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "अस्थायी चिह्न और की सिग्नेचर",
  },
  {
    kicker: '5.5', title: "गति और तीव्रता", sub: "कितना तेज़ और कितना ज़ोर से",
    body: `
      <p class="lede"><b>टेम्पो</b> बीट की गति है। संगीतकार इसे इतालवी शब्दों में, या प्रति मिनट बीट में लिखते हैं।</p>
      ${tbl(['word', 'means', "उदाहरण के लिए"], M.TEMPOS.map(([w, d, b]) => [w, d, `${b} बीट प्रति मिनट`]))}
      <p><b>डायनेमिक्स</b> बताते हैं कि कितना ज़ोर से या धीमे बजाना है:</p>
      ${tbl(['sign', "इतालवी", 'means'], M.DYN)}
      <p><b>क्रेसेंडो</b> का अर्थ है धीरे-धीरे ज़्यादा ज़ोर से; <b>डिक्रेसेंडो</b> (या डिमिन्वेंडो) का अर्थ है धीरे-धीरे ज़्यादा धीमे।</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "एक क्रेसेंडो, फिर एक डिक्रेसेंडो" })}
`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "गति और तीव्रता",
  },
];

export const PLATES = {
  keyboard: { text: "एक सप्तक में सात सफ़ेद कुंजियाँ, A से G नाम की, और उनके बीच पाँच काली कुंजियाँ।", facts: () => [["प्रति सप्तक सफ़ेद कुंजियाँ", '7'], ["प्रति सप्तक काली कुंजियाँ", '5']] },
  staff0: { text: "ट्रेबल स्टाफ़।", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "C मेजर स्केल, C से C तक।", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "ट्रेबल क्लेफ़, ऊँचे स्वरों के लिए।", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "बास क्लेफ़, नीचे स्वरों के लिए।", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "स्टाफ़ पर एक स्वर: उसकी रेखा या खाली स्थान उसका अक्षर बताता है।", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}: ${M.count(v)} मिलकर एक पूर्ण स्वर भरते हैं।`, facts: () => [["हर एक की बीट", `${v.beats}`], ["एक पूर्ण स्वर में", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: हर माप में ${m.beats} बीट, पहली प्रबल।`, facts: s => [['now', `${m.beats} में से बीट ${M.beatAt(s).b % m.beats + 1}`], ["आकृति में माप", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "एक ट्रेबल स्टाफ़।", facts: () => [['clef', 'treble']] },
  kb4: { text: "कुंजियों का एक सप्तक, C से C। हर कुंजी अगली से आधा सोपान दूर है।", facts: () => [["एक सप्तक में आधे सोपान", '12']] },
  changed: { text: "स्वर, अस्थायी चिह्न से बदला हुआ।", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `${T.keyName(k)} की की सिग्नेचर।`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "तीन टेम्पो पर तीन बीट।", facts: () => M.TEMPOS.map(([w, , b]) => [w, `${b} प्रति मिनट`]) },
  dynamics: { text: "आठ स्वर, पहले ज़्यादा ज़ोर से, फिर धीमे।", facts: () => [['from', 'p'], ['to', 'f'], ["वापस", 'p']] },
};
