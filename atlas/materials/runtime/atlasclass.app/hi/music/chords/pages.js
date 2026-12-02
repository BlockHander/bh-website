// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "ट्रायड और सेवेंथ कॉर्ड", sub: "कॉर्ड के गुण, रोमन अंक, उलटाव और फ़िगर्ड बास",
    body: `
      <p class="lede">कॉर्ड तीन या अधिक स्वरों का एक साथ सुनाई देना है। जिस संगीत का यह पाठ्यक्रम अध्ययन करता है, उसमें कॉर्ड थर्ड को एक के ऊपर एक रखकर बनते हैं, और चार संकेत किसी भी कॉर्ड को नाम देते हैं: उसका रूट, उसका गुण, कुंजी में उसकी स्केल-डिग्री, और बास में कौन-सा स्वर है।</p>
      <p>यह आकृति C मेजर में चार कॉर्ड बजाती है। हर कॉर्ड स्टाफ़ पर एक ढेर है (हर स्वर पिछले के ऊपर अगली रेखा या स्थान पर) और कीबोर्ड पर कुंजियों का एक समूह, रूट लाल में।</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "C मेजर में I, vi, IV, V7 और I, रोमन अंकों के साथ पूर्ण और अर्ध नोटों के ढेर के रूप में" })}
      <p>यह अध्याय कॉर्ड को तीन तरह से नाम देता है। <b>गुण</b> (मेजर, माइनर, डिमिनिश्ड, ऑगमेंटेड; सेवेंथ कॉर्ड की पाँच किस्में) ढेर के अंतरालों का वर्णन करता है। <b>रोमन अंक</b> रूट की स्केल-डिग्री बताता है और अपने केस तथा चिह्नों से गुण भी। <b>अरबी अंक</b>, जो फ़िगर्ड बास नामक बारोक संक्षिप्त लिपि से आते हैं, दिखाते हैं कि कॉर्ड का कौन-सा सदस्य बास में है।</p>
      <p>परीक्षा तीनों माँगती है, नोटेशन में भी और कान से भी: उसके लगभग आधे बहुविकल्पी प्रश्न सुनकर हल होते हैं, और हार्मोनिक डिक्टेशन तथा फ़िगर्ड-बास के प्रश्नों के उत्तर रोमन अंकों और फ़िगर में दिए जाते हैं।</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "चार कॉर्ड, थर्ड में एक के ऊपर एक",
  },
  {
    kicker: '3.1', title: "कॉर्ड क्या है", sub: "थर्ड का ढेर; रूट, थर्ड, फ़िफ़्थ और सेवेंथ",
    body: `
      <p class="lede"><b>कॉर्ड</b> तीन या अधिक स्वर हैं जो साथ-साथ बजते हैं। यह शब्द उन स्वरों को भी शामिल करता है जो एक के बाद एक सुनाई देते हैं पर जिन्हें कान एक मान लेता है, अक्सर <b>आर्पेजियो</b> (एक-एक स्वर करके बजाया गया कॉर्ड)।</p>
      <p>पश्चिमी संगीत दो बुनियादी किस्में इस्तेमाल करता है, दोनों <b>थर्ड के ढेर</b> से बनी: स्टाफ़ की पास-पास की रेखाओं पर, या पास-पास के स्थानों पर रखे स्वर।</p>
      <ul>
        <li><b>ट्रायड</b> में तीन अलग स्वर होते हैं: एक थर्ड और फिर एक थर्ड।</li>
        <li><b>सेवेंथ कॉर्ड</b> में चार होते हैं: ऊपर एक और थर्ड।</li>
      </ul>
      <p>इस तरह रखे जाने पर हर <b>कॉर्ड सदस्य</b> का एक नाम होता है। सबसे निचला स्वर, जिस पर कॉर्ड बना है, <b>रूट</b> है; उसके ऊपर <b>थर्ड</b>, <b>फ़िफ़्थ</b> और, सेवेंथ कॉर्ड में, <b>सेवेंथ</b> आते हैं, जिनके नाम रूट से ऊपर उनके अंतरालों पर रखे गए हैं। आकृति में ${names(G7)}, ${sh(G7[0])} से ऊपर बनते हैं: ${M.STACK_IVL.slice(1).map((iv, i) => `${M.ROLES[i + 1]} ${sh(G7[i + 1])} उसके ऊपर ${iv.long} है`).join(', ')}।</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "सेवेंथ कॉर्ड"], play: true, bpm: 88, label: "एक C मेजर ट्रायड और एक G सेवेंथ कॉर्ड, हर एक पहले आर्पेजियो में और फिर एक साथ बजाया गया" })}
      <p>सदस्यों के नाम स्वरों के साथ बने रहते हैं, कॉर्ड को चाहे जैसे फैलाया या बदला जाए: ${sh(G7[0])} इस कॉर्ड का रूट किसी भी सप्तक और किसी भी आवाज़ में रहता है। दोहराया गया स्वर (वही अक्षर दो बार) कोई नया सदस्य नहीं जोड़ता।</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "रूट, थर्ड, फ़िफ़्थ, सेवेंथ",
  },
  {
    kicker: '3.1', title: "ट्रायड के गुण", sub: "मेजर, माइनर, डिमिनिश्ड, ऑगमेंटेड",
    body: `
      <p class="lede">ट्रायड के दो थर्ड में से हर एक मेजर (चार अर्धस्वर) या माइनर (तीन) हो सकता है। इन चार संयोजनों से ट्रायड के चार <b>गुण</b> बनते हैं, और हर एक की अपनी ध्वनि है।</p>
      ${tbl(['quality', 'symbol', "निचला थर्ड", "ऊपरी थर्ड", 'fifth', "C पर"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d या °", A: "A या +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>मेजर और माइनर ट्रायड में परफ़ेक्ट फ़िफ़्थ साझा होता है और अंतर थर्ड में होता है: मेजर में नीचे मेजर थर्ड, माइनर में माइनर थर्ड। डिमिनिश्ड ट्रायड दो माइनर थर्ड को ऊपर-नीचे रखता है, इसलिए उसका फ़िफ़्थ डिमिनिश्ड होता है; ऑगमेंटेड ट्रायड दो मेजर थर्ड रखता है, इसलिए उसका फ़िफ़्थ ऑगमेंटेड होता है। आकृति रूट को C पर रखती है और केवल थर्ड बदलती है, जो स्टाफ़ के पास ब्लॉकों के रूप में बढ़ते-घटते हैं।</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "C पर मेजर, माइनर, डिमिनिश्ड और ऑगमेंटेड ट्रायड" })}
      <p>कान से: मेजर चमकदार और स्थिर लगता है; माइनर गहरा पर फिर भी स्थिर; डिमिनिश्ड अपने कर्कश फ़िफ़्थ के कारण तनावपूर्ण; ऑगमेंटेड अस्थिर, मानो कई दिशाओं में जा सकता हो।</p>
      <p>लीड शीट ट्रायड को उसके रूट के अक्षर और गुण के संक्षिप्त रूप से नाम देती हैं: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}। डिमिनिश्ड ट्रायड C° भी लिखा जाता है, और ऑगमेंटेड Caug।</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "वही चार, उलटे क्रम में" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "दो थर्ड, चार गुण",
  },
  {
    kicker: '3.2', title: "मेजर में डायटोनिक ट्रायड", sub: "हर स्केल-डिग्री पर एक ट्रायड; रोमन अंक",
    body: `
      <p class="lede">किसी कुंजी की स्केल की हर डिग्री पर बना ट्रायड, जो केवल कुंजी के स्वरों का उपयोग करता है, <b>डायटोनिक</b> ट्रायड कहलाता है। एक कुंजी में सात होते हैं, और एक <b>रोमन अंक</b> हर एक को उसके रूट की डिग्री से नाम देता है।</p>
      <p>केस गुण दिखाता है: मेजर ट्रायड के लिए <b>बड़ा अक्षर</b>, माइनर के लिए <b>छोटा अक्षर</b>; ° वाला छोटा अंक डिमिनिश्ड है, + वाला बड़ा अंक ऑगमेंटेड। हर मेजर कुंजी में पैटर्न यही रहता है:</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["D मेजर में", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "D मेजर के सात डायटोनिक ट्रायड, उनके रोमन अंकों के साथ" })}
      <p>तीन मेजर (I, IV, V), तीन माइनर (ii, iii, vi), एक डिमिनिश्ड (vii°)। गुण इस बात से आते हैं कि स्केल के अर्धस्वर कहाँ पड़ते हैं, कुंजी से नहीं: C मेजर में केवल सफ़ेद कुंजियों पर यही पैटर्न मिलता है।</p>
      <p>कॉर्ड को उनके रूट की स्केल-डिग्री से भी नाम दिया जाता है: <b>टॉनिक</b> ट्रायड (I), <b>सुपरटॉनिक</b> (ii), <b>मीडिएंट</b> (iii), <b>सबडॉमिनेंट</b> (IV), <b>डॉमिनेंट</b> (V), <b>सबमीडिएंट</b> (vi) और <b>लीडिंग-टोन</b> ट्रायड (vii°)।</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "D मेजर के ट्रायड",
  },
  {
    kicker: '3.2', title: "माइनर में डायटोनिक ट्रायड", sub: "उठा हुआ लीडिंग टोन V को मेजर और vii° को डिमिनिश्ड बनाता है",
    body: `
      <p class="lede">माइनर कुंजियाँ स्केल के एक से अधिक रूप इस्तेमाल करती हैं। ${deg(5)} और ${deg(7)} पर बने कॉर्ड सामान्यतः हार्मोनिक माइनर का <b>उठा हुआ लीडिंग टोन</b> लेते हैं; बाकी नैचुरल माइनर से आते हैं।</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["D माइनर में", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "D माइनर के सात डायटोनिक ट्रायड, V और vii डिमिनिश्ड में C शार्प के साथ" })}
      <p>D माइनर में लीडिंग टोन ${sh(M.LT_MINOR)} है, जिसे एक्सिडेंटल के रूप में लिखा जाता है क्योंकि वह की सिग्नेचर में नहीं है। यह डॉमिनेंट को <b>मेजर</b> (${names(T.roman(M.MIN_KEY, 'V').notes)}) बनाता है, इसलिए वह टॉनिक की ओर वैसे ही खिंचता है जैसे मेजर में V, और ${deg(7)} पर बना ट्रायड <b>डिमिनिश्ड</b> (${names(T.roman(M.MIN_KEY, 'viio').notes)}) होता है, यानी लीडिंग-टोन ट्रायड।</p>
      <p>उठे हुए स्वर के बिना, नैचुरल माइनर एक माइनर <b>v</b> (${names(M.NATURAL_V.notes)}) और सबटॉनिक ${sh(M.SUBTONIC)} पर एक मेजर <b>VII</b> (${names(M.NATURAL_VII.notes)}) देता है। दोनों आते हैं, पर कम बार: माइनर v में लीडिंग टोन नहीं होता, और VII आमतौर पर III की ओर जाता है।</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i, फिर V–i" })}
      <p>मीडिएंट मेजर (III) रहता है क्योंकि वह सामान्यतः नैचुरल ${deg(7)} इस्तेमाल करता है; उठे हुए स्वर के साथ वह ऑगमेंटेड (${names(M.III_AUG)}) हो जाता, जो दुर्लभ है। तो माइनर में: i, ii°, III, iv, V, VI, vii°।</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "D माइनर के ट्रायड",
  },
  {
    kicker: '3.3', title: "उलटाव", sub: "रूट पोज़ीशन, पहला उलटाव, दूसरा उलटाव",
    body: `
      <p class="lede">कॉर्ड के स्वरों को किसी भी क्रम और दूरी में सजाया जा सकता है। मायने रखता है <b>बास</b>, यानी सबसे निचला स्वर: वही कॉर्ड की <b>स्थिति</b> तय करता है।</p>
      <ul>
        <li><b>रूट पोज़ीशन</b>: रूट बास में है।</li>
        <li><b>पहला उलटाव</b>: थर्ड बास में है।</li>
        <li><b>दूसरा उलटाव</b>: फ़िफ़्थ बास में है।</li>
      </ul>
      <p>आकृति एक E माइनर ट्रायड को उलटती है, उसके सबसे निचले स्वर को एक सप्तक ऊपर ले जाकर: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}। कॉर्ड हर बार वही रहता है, E माइनर; केवल बास बदलता है।</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "रूट पोज़ीशन, पहले उलटाव और दूसरे उलटाव में एक E माइनर ट्रायड" })}
      <p>केवल बास गिना जाता है। ऊपरी स्वर किसी भी क्रम या सप्तक में हो सकते हैं, और कॉर्ड की स्थिति वही रहती है:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "बास में G के साथ E माइनर, दो तरह से सजाया गया: दोनों पहला उलटाव" })}
      <p>उलटाव रूट पोज़ीशन से हल्के सुनाई देते हैं, और दूसरा उलटाव सबसे कम स्थिर होता है। स्थिति जानने के लिए कॉर्ड को थर्ड में लिखकर उसका रूट खोजें, फिर पूछें कि कौन-सा सदस्य सबसे नीचे है।</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "एक ट्रायड, तीन बास",
  },
  {
    kicker: '3.3', title: "फ़िगर्ड बास", sub: "अरबी अंक: बास से ऊपर के अंतराल",
    body: `
      <p class="lede">बारोक संगीतकार केवल एक बास रेखा लिखते थे और उसके नीचे संख्याएँ, और कीबोर्ड वादक कॉर्ड भर देता था। ये संख्याएँ, <b>फ़िगर</b>, बास से ऊपर के अंतराल हैं, और हम आज भी उलटावों को नाम देने में इनका उपयोग करते हैं।</p>
      <p>हर फ़िगर बास से ऊपर किसी कॉर्ड सदस्य तक का अंतराल अक्षरों के हिसाब से गिनता है। सप्तक मायने नहीं रखते: एक दसवाँ 3 गिना जाता है, एक बारहवाँ 5 (कोई भी सप्तक-समतुल्य चलेगा)। आकृति में तीन स्वर, ${names(M.FIG_UP)}, टिके रहते हैं जबकि बास चलता है, और उसके ऊपर उनके अंतराल फ़िगर बन जाते हैं:</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `${sh(n)} तक`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "G के बास के ऊपर D, G और B, फिर B, फिर D: फ़िगर 5/3, 6/3 और 6/4" })}
      <p>पूरे फ़िगर को उनके सार तक छोटा कर दिया जाता है और रोमन अंक के बाद लिखा जाता है:</p>
      ${tbl(['position', "पूरा फ़िगर", 'written', "G में G मेजर"], [["रूट पोज़ीशन", '5/3', 'none', rn('I')], ["पहला उलटाव", '6/3', '6', rn('I6')], ["दूसरा उलटाव", '6/4', '6/4', rn('I64')]])}
      <p>इसलिए एक अंक में सब कुछ होता है: C में V<sup>6</sup> वह G मेजर ट्रायड (V) है जिसका थर्ड, B, बास में है। अंक और फ़िगर मिलकर रूट की स्केल-डिग्री, गुण और बास स्वर को नाम देते हैं।</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "बास से ऊपर के अंतराल",
  },
  {
    kicker: '3.3', title: "फ़िगर्ड बास को पूरा करना", sub: "फ़िगर में एक्सिडेंटल; लीड-शीट संकेत",
    body: `
      <p class="lede">फ़िगर्ड बास को <b>पूरा करना</b> यानी उसके हर निहित कॉर्ड को बनाना है: फ़िगर को हर बास स्वर से ऊपर के अंतराल के रूप में पढ़ें, कुंजी में लिखें, और कॉर्ड को रोमन अंक दें।</p>
      <p>दो चिह्न किसी स्वर को की सिग्नेचर से बदल देते हैं:</p>
      <ul>
        <li><b>स्लैश</b> या <b>प्लस</b> (6+) वाला फ़िगर उस स्वर को एक अर्धस्वर ऊपर उठाता है।</li>
        <li>बिना किसी संख्या के <b>अकेला एक्सिडेंटल</b> बास से ऊपर के <b>थर्ड</b> पर लागू होता है: A के नीचे ♯ का अर्थ C♯ है।</li>
      </ul>
      <p>आकृति D माइनर (एक फ़्लैट) में इस बास रेखा को कॉर्ड-दर-कॉर्ड पूरा करती है:</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "D माइनर में एक फ़िगर्ड बास: D, E (उठे हुए 6 के साथ), F (6 के साथ), G, A (शार्प के साथ), D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "कोई नहीं (5/3)", c.fig === '6+' ? "एक 3rd और एक उठा हुआ 6th" : c.fig === '♯' ? "एक उठा हुआ 3rd और एक 5th" : c.fig === '6' ? "एक 3rd और एक 6th" : "एक 3rd और एक 5th", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "D माइनर में पूरा किया हुआ रूप: i, vii डिमिनिश्ड 6, i6, iv, V, i, ऊपर लीड-शीट संकेतों के साथ" })}
      <p>उठे हुए स्वर लीडिंग टोन हैं, ${sh(M.LT_MINOR)}: फ़िगर वह देते हैं जो हार्मोनिक माइनर को चाहिए और सिग्नेचर में नहीं है।</p>
      <p><b>लीड-शीट संकेत</b>, जो पॉप और जैज़ संगीत में राग के ऊपर छपे होते हैं, कॉर्ड को उसके रूट के अक्षर और गुण से नाम देते हैं, कुंजी का उल्लेख किए बिना: Dm यानी D माइनर, A यानी A मेजर। जब बास रूट नहीं होता तो स्लैश बास जोड़ देता है: Dm/F, F के ऊपर D माइनर ट्रायड है, D माइनर में i<sup>6</sup> वाला वही कॉर्ड।</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "पूरा किया हुआ फ़िगर्ड बास",
  },
  {
    kicker: '3.4', title: "सेवेंथ कॉर्ड के गुण", sub: "मेजर, डॉमिनेंट, माइनर, हाफ़-डिमिनिश्ड और फ़ुली डिमिनिश्ड सेवेंथ",
    body: `
      <p class="lede">सेवेंथ कॉर्ड एक ट्रायड है जिसके ऊपर एक और थर्ड है, यानी रूट से ऊपर सातवाँ। उसका गुण दोनों पर निर्भर करता है: ट्रायड के गुण पर और सेवेंथ के आकार पर।</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "E पर"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>दो-अक्षर वाले नाम भी इसी तरह पढ़े जाते हैं: पहला अक्षर ट्रायड है, दूसरा सेवेंथ। <b>मेजर-मेजर</b> (MM7, या M7): मेजर ट्रायड और मेजर सेवेंथ। <b>मेजर-माइनर</b> (Mm7): मेजर ट्रायड और माइनर सेवेंथ, जिसे <b>डॉमिनेंट सेवेंथ</b> कहते हैं जब वह ${deg(5)} पर बना हो और डॉमिनेंट का काम करे। <b>माइनर-माइनर</b> (mm7, या m7)। <b>हाफ़-डिमिनिश्ड</b> (ø7, डिमिनिश्ड-माइनर): डिमिनिश्ड ट्रायड और माइनर सेवेंथ। <b>फ़ुली डिमिनिश्ड</b> (°7, डिमिनिश्ड-डिमिनिश्ड): डिमिनिश्ड ट्रायड और डिमिनिश्ड सेवेंथ, तीन माइनर थर्ड एक के ऊपर एक।</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "E पर पाँच सेवेंथ-कॉर्ड गुण" })}
      <p>कान से, पहले सेवेंथ सुनें: मेजर सेवेंथ सप्तक से एक अर्धस्वर नीचे का तीखा, पास का विसंवाद है, माइनर सेवेंथ नरम होता है। फिर उसके नीचे का ट्रायड सुनें। बराबर माइनर थर्ड से बना फ़ुली डिमिनिश्ड सेवेंथ सबसे तनावपूर्ण और सममित है।</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "तीन थर्ड, पाँच गुण",
  },
  {
    kicker: '3.4', title: "डायटोनिक सेवेंथ कॉर्ड", sub: "डॉमिनेंट सेवेंथ; विसंवाद के रूप में सेवेंथ",
    body: `
      <p class="lede">स्केल की हर डिग्री पर एक सेवेंथ कॉर्ड कुंजी के डायटोनिक सेवेंथ कॉर्ड देता है। उन्हें ट्रायड की तरह नाम दिया जाता है, अंक के बाद 7 लगाकर।</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "C मेजर के डायटोनिक सेवेंथ कॉर्ड" })}
      <p>मेजर और माइनर दोनों में (उठे हुए लीडिंग टोन के साथ), ${deg(5)} पर बना कॉर्ड मेजर-माइनर सेवेंथ है: <b>डॉमिनेंट सेवेंथ</b>, V<sup>7</sup>। लीडिंग-टोन सेवेंथ मेजर में हाफ़-डिमिनिश्ड (vii<sup>ø7</sup>) और माइनर में फ़ुली डिमिनिश्ड (vii<sup>°7</sup>) होता है। सुपरटॉनिक सेवेंथ मेजर में माइनर (ii<sup>7</sup>) और माइनर में हाफ़-डिमिनिश्ड (ii<sup>ø7</sup>) होता है।</p>
      <p>रूट से ऊपर का सातवाँ एक विसंवाद है, इसलिए कॉर्ड का सेवेंथ एक <b>कॉर्ड विसंवाद</b> है: ऐसा सदस्य जिसमें <b>रिज़ॉल्व</b> होने की स्वाभाविक खिंचाव है, सामान्यतः सीढ़ी-दर-सीढ़ी नीचे। C में V<sup>7</sup>–I (आकृति) में, सेवेंथ ${sh(M.RES_SEVENTH)}, ${sh(T.transpose(M.RES_SEVENTH, '-m2'))} पर उतरता है जबकि लीडिंग टोन ${sh(M.RES_LT)}, C पर चढ़ता है।</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "C मेजर में V7 से I: F उतरकर E पर आता है, B चढ़कर C पर" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "सेवेंथ उतरता है",
  },
  {
    kicker: '3.5', title: "सेवेंथ-कॉर्ड के उलटाव और फ़िगर", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">चार सदस्यों के साथ सेवेंथ कॉर्ड की ट्रायड से एक स्थिति अधिक होती है: <b>तीसरा उलटाव</b>, जिसमें सेवेंथ बास में होता है।</p>
      ${tbl(['bass', 'position', "पूरा फ़िगर", 'written', "C में G7"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>लिखे हुए फ़िगर वे अंतराल रखते हैं जो रूट और सेवेंथ का स्थान बताते हैं। पहले उलटाव में सेवेंथ बास से ऊपर <b>5</b> है और रूट <b>6</b>; दूसरे में सेवेंथ <b>3</b> और रूट <b>4</b>; तीसरे में रूट बास से ऊपर <b>2</b> है (सेवेंथ स्वयं) और थर्ड <b>4</b>।</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "बास स्टाफ़ पर रूट पोज़ीशन में, पहले, दूसरे और तीसरे उलटाव में G7" })}
      <p>आकृति G7 को उसकी चारों स्थितियों में घुमाती है, बास लाल में। ध्यान दें उस सेकंड (G के विरुद्ध F) पर जो हर उलटाव में दिखता है: उलटा किया गया सेवेंथ एक सेकंड होता है।</p>
      <p>क्योंकि उसके सेवेंथ को उतरना ही है, V<sup>4</sup><sub>2</sub> (सेवेंथ बास में) I<sup>6</sup> में रिज़ॉल्व होता है, बास टॉनिक ट्रायड के थर्ड तक नीचे उतरता है:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "C में V4/2 का I6 में रिज़ॉल्व होना: बास में F उतरकर E पर आता है" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7, चार बास",
  },
  {
    kicker: '3.5', title: "किसी भी कॉर्ड को नाम देना", sub: "रूट, गुण, स्केल-डिग्री और बास, कागज़ पर और कान से",
    body: `
      <p class="lede">इस अध्याय का हर नाम एक ही प्रश्न का उत्तर देता है: रूट क्या है, गुण क्या है, रूट कुंजी की कौन-सी डिग्री पर है, और बास में कौन-सा सदस्य है?</p>
      <p>स्वरों से नाम तक:</p>
      <ol>
        <li>स्वरों को थर्ड के ढेर में दोबारा सजाएँ (अक्षर एक रेखा या स्थान की दूरी पर)। ढेर का सबसे निचला स्वर <b>रूट</b> है।</li>
        <li><b>गुण</b> के लिए थर्ड (और सेवेंथ) को नापें।</li>
        <li><b>रोमन अंक</b> के लिए कुंजी में रूट की डिग्री खोजें, गुण के अनुसार बड़े या छोटे अक्षर में।</li>
        <li><b>फ़िगर</b> के लिए देखें कि कौन-सा सदस्य सबसे नीचे है।</li>
      </ol>
      <p>नाम से स्वरों तक, पीछे की ओर काम करें। ${sh(DIM43.bass)} के ऊपर 4/3 स्थिति में एक हाफ़-डिमिनिश्ड सेवेंथ: 4/3 में बास फ़िफ़्थ होता है, इसलिए रूट एक डिमिनिश्ड फ़िफ़्थ नीचे है, ${sh(DIM43_ROOT)}। ${names(DIM43_NOTES)} को एक के ऊपर एक रखें और ${sh(DIM43.bass)} को सबसे नीचे रखें: C मेजर में यह ${rn(DIM43_NUM)} है।</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "C में vii हाफ़-डिमिनिश्ड 4/3, F के ऊपर, I6 की ओर बढ़ता हुआ" })}
      <p>कान से, बास वह रेखा है जिसे पकड़ना है: हर कॉर्ड का सबसे निचला स्वर गाएँ और तय करें कि वह रूट है या नहीं। फिर गुण: मेजर या माइनर, सेवेंथ के साथ या बिना। किसी प्रगति में संदर्भ विकल्पों को घटा देता है: मेजर कुंजी में मेजर ट्रायड I, IV या V होता है।</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "बजाएँ: C में I, ii⁶₅, V⁷, I" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "रूट, गुण, बास",
  },
];

export const PLATES = {
  progression: { text: "C मेजर के चार कॉर्ड, हर एक थर्ड के ढेर के रूप में लिखा हुआ। रूट पोज़ीशन: रूट सबसे निचला स्वर है, इसलिए हर कॉर्ड का नाम उसके ढेर के सबसे नीचे है।", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "बजता हुआ कॉर्ड, दबी कुंजियों में: उसका रूट लाल। थर्ड का ढेर हर बार एक कुंजी-अक्षर छोड़ता है: C, E, G में D और F छूट जाते हैं।", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "कॉर्ड के सदस्य, रूट से थर्ड में एक के ऊपर एक। हर एक का नाम रूट से ऊपर उसके अंतराल पर है, चाहे वह किसी भी सप्तक या आवाज़ में हो।", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "कीबोर्ड पर थर्ड का ढेर हर दूसरा अक्षर लेता है: G, B, D, F में A, C और E छूट जाते हैं।", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "एक रूट, C; केवल थर्ड और फ़िफ़्थ हिलते हैं। हर गुण थर्ड की एक अलग जोड़ी है।", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["लीड शीट", M.leadSym('C', c.q)]]; } },
  thirds: { text: "ट्रायड के दो थर्ड ब्लॉकों के रूप में, उनकी ऊँचाई हर एक के अर्धस्वर: मेजर थर्ड 4 है, माइनर थर्ड 3। मिलकर वे फ़िफ़्थ बनाते हैं: परफ़ेक्ट फ़िफ़्थ के लिए 7 अर्धस्वर, डिमिनिश्ड के लिए 6, ऑगमेंटेड के लिए 8।", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["निचला थर्ड", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["ऊपरी थर्ड", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "मेजर और माइनर ट्रायड एक कुंजी से अलग होते हैं: थर्ड, एक अर्धस्वर के अंतर पर।", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "D मेजर के सात ट्रायड, डिग्री 1 से 7 पर, हर स्वर कुंजी से। बड़े अक्षर के अंक मेजर हैं, छोटे अक्षर के माइनर, ° डिमिनिश्ड।", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "कीबोर्ड पर D मेजर के ट्रायड: F♯ और C♯ की सिग्नेचर से आते हैं।", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "D माइनर के सात ट्रायड। V और vii° हार्मोनिक माइनर का उठा हुआ लीडिंग टोन, C♯ (नीला), लेते हैं; बाकी नैचुरल माइनर इस्तेमाल करते हैं।", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D माइनर: B♭ सिग्नेचर से, V और vii° में C♯ एक्सिडेंटल के रूप में जोड़ा गया।", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "वही E माइनर ट्रायड तीन स्थितियों में। बास में रखा सदस्य, लाल में, स्थिति को नाम देता है।", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "बास, यानी दबी हुई सबसे निचली कुंजी, लाल में; कॉर्ड का बाकी हिस्सा नीले में।", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "G मेजर ट्रायड के तीन स्वर जो अपनी जगह रहते हैं, जबकि उनके नीचे बास बदलता है।", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "बास G मेजर ट्रायड के हर सदस्य को बारी-बारी से लेता है: रूट, थर्ड, फ़िफ़्थ।", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "हर ऊपरी स्वर बास से ऊपर अक्षरों के हिसाब से नापा गया; सप्तक हटा दिए जाते हैं, इसलिए एक दसवाँ 3 है और एक बारहवाँ 5। फ़िगर वही सूचीबद्ध करता है जो बचता है।", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} से ${sh(e.n)} तक`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "दिया हुआ: D माइनर में एक बास रेखा जिसके नीचे फ़िगर हैं। कोई फ़िगर न हो तो 5/3 कॉर्ड; 6+ छठे को उठाता है; अकेला ♯ थर्ड को उठाता है।", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "हर कॉर्ड अपने बास और फ़िगर से, तीन ऊपरी आवाज़ों में बना। उठे हुए स्वर (नीले) लीडिंग टोन, C♯, हैं।", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["बास, फ़िगर", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["लीड शीट", c.sym]]; } },
  seventh: { text: "E पर एक सेवेंथ कॉर्ड: ट्रायड और रूट से ऊपर एक सेवेंथ। पाँच गुण, एक रूट।", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "कॉर्ड के तीन थर्ड ब्लॉकों के रूप में: लाल मेजर (4 अर्धस्वर), नीला माइनर (3)। उनके पास की छड़ सेवेंथ है, 11, 10 या 9 अर्धस्वर।", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name} (${c.seventh.semis} अर्धस्वर)`]]; } },
  keysS: { text: "कुंजियों पर पाँच गुण: ऊपरी स्वर एक-एक अर्धस्वर नीचे खिसकते हैं।", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "C मेजर में V7 से I। सेवेंथ (लाल) एक सीढ़ी उतरता है, लीडिंग टोन (नीला) टॉनिक तक चढ़ता है, बास G से C तक छलाँग लगाता है।", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "कॉर्ड का सेवेंथ एक ऐसा विसंवाद है जो कॉर्ड का ही हिस्सा है। उससे रिज़ॉल्व होने की अपेक्षा की जाती है, लगभग हमेशा सीढ़ी-दर-सीढ़ी नीचे।", facts: () => [["V7 का सेवेंथ", sh(M.RES_SEVENTH)], ["में रिज़ॉल्व होता है", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["G से ऊपर का अंतराल", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 अपनी चारों स्थितियों में। हर उलटाव सबसे निचले स्वर को एक सप्तक ऊपर ले जाता है; बास (लाल) स्थिति और फ़िगर को नाम देता है।", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "बास की कुंजी लाल में: G, B, D, फिर F, कॉर्ड का सेवेंथ, V⁴₂ के लिए।", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
