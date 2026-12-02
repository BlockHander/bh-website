// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes, steps and counts come from model.js (and ../theory.js); every score plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 14 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(sh).join(' ');
const sc = (ns, label) => score({ clef: 'treble', notes: `${q(ns.slice(0, 4))} | ${q(ns.slice(4))}`, under: ns.map(sh), play: true, bpm: 110, label });

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "स्केल, अंतराल और कॉर्ड", sub: "राग और संगति के निर्माण-खंड",
    body: `
      <p class="lede"><b>स्केल</b> क्रम में चढ़ते स्वरों का एक समूह है, एक सप्तक में, किसी शुरुआती स्वर से ऊपर उसी अक्षर तक। ज़्यादातर धुनें किसी एक स्केल से बनती हैं।</p>
      <p>स्वरों के बीच की सीढ़ियाँ दो आकार की होती हैं। <b>अर्ध सोपान</b> (H) एक कुंजी से ठीक अगली कुंजी तक है; <b>पूर्ण सोपान</b> (W) एक कुंजी छोड़ देता है। <b>मेजर स्केल</b> हमेशा एक ही पैटर्न इस्तेमाल करता है:</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "C मेजर स्केल")}
      <p>C से शुरू करने पर यह पैटर्न केवल सफ़ेद कुंजियाँ इस्तेमाल करता है। अर्ध सोपान वहाँ पड़ते हैं जहाँ बीच में कोई काली कुंजी नहीं है: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} और ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}।</p>
`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "C मेजर स्केल, कदम-दर-कदम",
  },
  {
    kicker: '6.1', title: "दूसरे सुरों में मेजर स्केल", sub: "वही पैटर्न, एक नया शुरुआती स्वर",
    body: `
      <p class="lede">मेजर पैटर्न को किसी भी स्वर से शुरू कीजिए और वह फिर भी “मेजर” सुनाई देता है, बस ऊँचा या नीचा। पर हो सकता है उसे काली कुंजियों की ज़रूरत पड़े।</p>
      <p>G से शुरू करें तो पैटर्न ${M.MAJOR.join(' ')} से ${L(M.G_MAJ)} मिलता है। 7वाँ स्वर <b>${sh(M.black(M.G_MAJ)[0])}</b> होना चाहिए, F नहीं, ताकि उसके पहले पूर्ण सोपान और बाद में अर्ध सोपान रहे।</p>
      ${sc(M.G_MAJ, "G मेजर स्केल")}
      <p>इसीलिए G मेजर सुर की की सिग्नेचर में एक शार्प है। D मेजर को दो चाहिए: ${M.black(M.D_MAJ).map(sh).join(' and ')}।</p>
      <p>सुर कोई भी हो, पहला स्वर, <b>टॉनिक</b>, घर जैसा लगता है: उस पर ख़त्म होने वाली धुन पूरी लगती है।</p>
`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G मेजर को F♯ चाहिए",
  },
  {
    kicker: '6.2', title: "माइनर स्केल", sub: "एक अलग पैटर्न, एक गहरी ध्वनि",
    body: `
      <p class="lede"><b>नैचुरल माइनर स्केल</b> सोपानों का एक अलग पैटर्न इस्तेमाल करता है:</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "A नैचुरल माइनर स्केल")}
      <p>इसका तीसरा स्वर मेजर की तुलना में आधा सोपान नीचे है, जो माइनर को उसकी ध्वनि देता है। बहुत-से श्रोता मेजर को चमकदार और माइनर को गहरा या उदास सुनते हैं, हालाँकि दोनों में संगीत खुश या उदास हो सकता है।</p>
      <p>A माइनर वही स्वर इस्तेमाल करता है जो C मेजर करता है, बस ${sh(M.A_MIN[0])} से शुरू होकर। इस तरह की-सिग्नेचर साझा करने वाले सुर <b>संबंधी (relative)</b> सुर कहलाते हैं: A माइनर C मेजर का संबंधी माइनर है।</p>
`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A नैचुरल माइनर",
  },
  {
    kicker: '6.3', title: "अंतराल", sub: "दो स्वरों के बीच की दूरी",
    body: `
      <p class="lede"><b>अंतराल</b> दो स्वरों के बीच की दूरी है। उसका नाम बताने के लिए नीचे के स्वर से ऊपर के स्वर तक अक्षर-नाम गिनिए, दोनों को गिनते हुए।</p>
      ${tbl(["C से ऊपर", "गिने गए अक्षर", 'interval', "अर्धस्वर"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>C से ऊपर E तक C, D, E आते हैं: तीन अक्षर, इसलिए यह एक 3rd है। साथ बजाए गए दो स्वर <b>हार्मोनिक</b> अंतराल बनाते हैं; एक के बाद एक बजाए जाएँ तो <b>मेलोडिक</b> अंतराल।</p>
      <p>अर्ध सोपान एक ही संख्या वाले अंतरालों में फ़र्क बताते हैं: <b>मेजर 3rd</b> ${M.M3} अर्ध सोपान का होता है, <b>माइनर 3rd</b> ${M.m3} का।</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "C से ऊपर हर अंतराल" })}
`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "C से ऊपर के अंतराल",
  },
  {
    kicker: '6.4', title: "ट्रायड", sub: "तीसरे अंतरालों में एक के ऊपर एक रखे तीन स्वर",
    body: `
      <p class="lede"><b>कॉर्ड</b> साथ बजते तीन या अधिक स्वर हैं। बुनियादी कॉर्ड <b>ट्रायड</b> है: एक <b>मूल स्वर (root)</b>, उसके ऊपर 3rd पर का स्वर, और उसके ऊपर 5th पर का स्वर।</p>
      <p>स्टाफ़ पर, अपनी मूल स्थिति में ट्रायड स्नोमैन जैसा दिखता है: एक के ऊपर एक तीन रेखाओं पर तीन स्वर, या तीन खाली स्थानों पर।</p>
      ${tbl(['triad', 'notes', "तीसरे अंतराल, अर्ध सोपानों में"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p><b>मेजर</b> ट्रायड एक मेजर 3rd के ऊपर एक माइनर 3rd रखता है (${M.M3} + ${M.m3})। <b>माइनर</b> ट्रायड उलटा है (${M.m3} + ${M.M3})।</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "मेजर और माइनर ट्रायड" })}
`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "मेजर और माइनर ट्रायड",
  },
  {
    kicker: '6.5', title: "प्राथमिक कॉर्ड", sub: "I, IV और V",
    body: `
      <p class="lede">स्केल के हर स्वर पर एक ट्रायड बनाइए और आपको उस सुर के कॉर्ड मिलते हैं, जिन्हें स्केल में उनकी जगह के लिए रोमन अंकों से नाम दिया जाता है।</p>
      <p>इनमें से तीन ज़्यादातर काम करते हैं। C मेजर में वे हैं:</p>
      ${tbl(['chord', "जिस पर बना", 'notes'], M.PRIMARY.map(c => [c.num, `${M.NUMBER[c.d] ?? '1st'} स्वर, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>तीनों मिलकर स्केल का हर स्वर समेट लेते हैं (${M.covered.map(n => T.show(n + '4', false)).join(' ')}), इसलिए वे उस सुर की लगभग किसी भी सरल धुन को संगति दे सकते हैं। अनगिनत लोक, रॉक और कंट्री गीत केवल I, IV और V का प्रयोग करते हैं।</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}
`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "C मेजर में I, IV और V",
  },
];

const staffP = { text: "एक ट्रेबल स्टाफ़।", facts: () => [['lines', '5']] };
const kbP = { text: "एक कीबोर्ड: हर कुंजी अगली से आधा सोपान दूर है।", facts: () => [["एक सप्तक में आधे सोपान", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "C मेजर स्केल।", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "G मेजर स्केल।", facts: () => [['notes', L(M.G_MAJ)], ["काली कुंजियाँ", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "A नैचुरल माइनर स्केल।", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "यहाँ हर अंतराल का निचला स्वर: C।", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "ऊपर का स्वर, हर बार एक सीढ़ी ऊँचा।", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["ऊपर का स्वर", sh(n)], ['interval', M.NUMBER[i.size]], ["अर्धस्वर", `${i.semis}`]]; } },
  triads: { text: "एक ट्रायड: मूल स्वर, तीसरा और पाँचवाँ।", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "C मेजर के तीन प्राथमिक कॉर्ड।", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};
