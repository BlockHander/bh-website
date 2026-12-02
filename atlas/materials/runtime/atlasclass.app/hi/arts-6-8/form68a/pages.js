// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "संगीत की शैलियाँ और रूप", sub: "रचना कैसे बनी है, और उसकी शैली कहाँ से आती है",
    body: `
      <p class="lede"><b>रूप</b> संगीत की रचना की योजना है: उसके खंड, और वे किस क्रम में आते हैं।</p>
      <p>संगीतकार खंडों को अक्षरों से नाम देते हैं। वही संगीत वही अक्षर पाता है; नया संगीत अगला अक्षर। “Twinkle, Twinkle” के तीन खंड हैं:</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>इसलिए इसका रूप <b>${M.TW_FORM.join(' ')}</b> है। अंत में A का लौटना उसे पूर्ण महसूस कराता है।</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>रूप को सुनने का अर्थ है <b>दोहराव</b> (कुछ लौटता है) और <b>विरोधाभास</b> (कुछ नया) को सुनना। यह अध्याय छोटे रूपों से पूरे गीतों तक जाता है, फिर इतिहास भर की संगीत शैलियों तक।</p>
`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "“Twinkle” A B A के रूप में",
  },
  {
    kicker: '8.1', title: "द्विभागी और त्रिभागी रूप", sub: "A B, और A B A",
    body: `
      <p class="lede">दो सबसे सरल रूपों में दो या तीन खंड होते हैं।</p>
      ${tbl(['form', 'letters', "क्या होता है"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>द्विभागी</b> रूप प्रश्न और उत्तर जैसा लगता है। हर खंड अक्सर दोहराया जाता है: A A B B।</p>
      <p><b>त्रिभागी</b> रूप सैंडविच की तरह है: विरोधी B, A के दो टुकड़ों के बीच बैठा है। बहुत-सी लोरियाँ, मिनुएट और पॉप बैलेड त्रिभागी हैं।</p>
      <p>दोनों में फ़र्क करने के लिए अंत में सुनिए: क्या शुरुआती संगीत लौटता है?</p>
`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "द्विभागी और त्रिभागी",
  },
  {
    kicker: '8.2', title: "रोन्डो, और थीम और रूपांतर", sub: "एक थीम जो लौटती है, एक थीम जो बदलती है",
    body: `
      <p class="lede">दो लंबे रूप एक मुख्य थीम के इर्द-गिर्द बने होते हैं।</p>
      ${tbl(['form', 'letters', "क्या होता है"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p><b>रोन्डो</b> में A टेक जैसी थीम है जिसके पास आप बार-बार घर की तरह लौटते हैं; B और C छोटी सैर हैं।</p>
      <p><b>थीम और रूपांतर</b> में थीम पहले प्रस्तुत की जाती है, फिर बदलावों के साथ दोहराई जाती है: नई लय, अलंकरण, एक माइनर स्केल, एक नया वाद्य। नीचे की धुन फिर भी पहचानी जा सकती है। मोत्सार्ट ने “Twinkle, Twinkle” की धुन पर बारह रूपांतर लिखे (K. 265, लगभग 1781–82)।</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "थीम, पहली पंक्ति" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "अष्टमांश स्वरों में एक रूपांतर (इस पुस्तक के लिए लिखा गया)" })}
`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "एक रोन्डो और रूपांतरों का एक समूह",
  },
  {
    kicker: '8.3', title: "पद और टेक", sub: "अधिकांश लोकप्रिय गीतों का रूप",
    body: `
      <p class="lede">अधिकांश पॉप, रॉक, कंट्री और हिप-हॉप गीत <b>पद–टेक रूप</b> का प्रयोग करते हैं।</p>
      ${tbl(['section', "यह क्या है"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>एक सामान्य क्रम: ${M.SONG.map(s => s[0]).join(', ')}। टेक ${M.choruses} बार आती है, इसलिए वही हिस्सा है जो सबको याद रहता है और जिसके साथ सब गाते हैं।</p>
      <p>पद अपना संगीत साझा करते हैं पर कहानी नए शब्दों से कहते हैं। सेतु विरोधाभास देता है, ताकि आख़िरी टेक ताज़ा लगे। अक्षरों में, यह गीत ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')} है, प्रस्तावना और समापन को छोड़कर।</p>
`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "एक पद–टेक गीत",
  },
  {
    kicker: '8.4', title: "12 माप का ब्लूज़", sub: "एक कॉर्ड-पैटर्न जो हज़ारों गीतों के पीछे है",
    body: `
      <p class="lede"><b>ब्लूज़</b> 1800 के दशक के अंत और 1900 के दशक की शुरुआत में अमेरिकी दक्षिण में अफ़्रीकी अमेरिकियों के काम के गीतों और आध्यात्मिक गीतों से उपजा। इसका सबसे प्रसिद्ध रूप <b>12 माप का ब्लूज़</b> है: केवल तीन कॉर्ड पर बारह माप।</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>${M.BLUES.length} मापों में से I को ${M.bars('I')}, IV को ${M.bars('IV')} और V को ${M.bars('V')} मिलते हैं। शब्द भी अक्सर पंक्तियों का अनुसरण करते हैं: एक पंक्ति गाई जाती है, दोहराई जाती है, फिर उसका उत्तर दिया जाता है।</p>
      <p>जैज़, रॉक एंड रोल और रिदम एंड ब्लूज़ सब इसी से उपजे; शुरुआती रॉक एंड रोल गीतों ने 12 मापों का यह पैटर्न बार-बार इस्तेमाल किया।</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "C में 12 माप का ब्लूज़" })}
`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "बारह माप, तीन कॉर्ड",
  },
  {
    kicker: '8.5', title: "समय के पार शैलियाँ", sub: "युग और विधाएँ",
    body: `
      <p class="lede"><b>शैली</b> या <b>विधा</b> संगीत का एक परिवार है जिसकी कुछ विशेषताएँ साझा होती हैं: उसके वाद्य, लय, रूप और वे लोग जिनके लिए वह बना।</p>
      ${tbl(["पश्चिमी शास्त्रीय संगीत का युग", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["लोकप्रिय शैली", "आकार लिया", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "1800 के दशक के अंत से 1900 के दशक की शुरुआत" : n === 'jazz' ? "1900 के दशक की शुरुआत" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>हर संस्कृति की अपनी परंपराएँ भी होती हैं: इंडोनेशिया में घंटों के गैमेलन वाद्य-वृंद, मेक्सिको में मारियाची, पश्चिमी अफ़्रीका के बोलते ढोल। जब आपका सामना अनजाने संगीत से हो, तो पूछिए: इसे किसने बनाया, किस अवसर के लिए, और यह कौन-से वाद्य, लय और रूप इस्तेमाल करता है?</p>
`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "युग और विधाएँ",
  },
];

export const PLATES = {
  twinkleForm: { text: "“Twinkle, Twinkle” खंडों में।", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} रूप: ${d}।`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "रोन्डो रूप: A थीम नए खंडों के बीच लौटती है।", facts: () => [['letters', M.RONDO.join(' ')], ["A जितनी बार सुनाई देता है", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "थीम और रूपांतर: थीम, फिर उसके बदले हुए रूप।", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "एक पद–टेक गीत, उसके खंड उतने लंबे खींचे गए हैं जितनी देर वे चलते हैं।", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "12 माप का ब्लूज़: चार-चार मापों की तीन पंक्तियाँ।", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "पश्चिमी शास्त्रीय संगीत के युग, पूर्णांकित तिथियों के साथ।", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "चार लोकप्रिय शैलियाँ, लगभग उस समय के साथ जब हर एक ने आकार लिया।", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};
