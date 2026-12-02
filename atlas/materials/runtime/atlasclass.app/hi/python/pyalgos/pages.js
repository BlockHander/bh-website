// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "खोज, क्रमबद्धता और दक्षता", sub: "प्रोग्राम कितना काम करता है",
    body: `
      <p class="lede"><b>एल्गोरिदम</b> किसी समस्या को हल करने की चरण दर चरण विधि है। कई एल्गोरिदम एक ही समस्या हल करते हैं, और कुछ दूसरों से बहुत कम काम करते हैं। सबसे सरल खोज हर आइटम को बारी-बारी से जाँचती है: <b>लीनियर सर्च</b>।</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>पहला कॉल तीन आइटम जाँचने के बाद इंडेक्स ${linHit} पर 9 पा लेता है; दूसरा हर आइटम जाँचता है, कोई 5 नहीं पाता और ${linMiss} लौटाता है। <i>n</i> आइटमों की सूची के लिए लीनियर सर्च में अधिकतम <i>n</i> जाँचें लगती हैं: सूची दुगुनी करें तो सबसे बुरी स्थिति भी दुगुनी हो जाती है।</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code> और <code>index</code> आपके लिए लीनियर सर्च करते हैं। यह अध्याय पूछता है कि काम <i>n</i> के साथ कैसे बढ़ता है, और उसे कम कैसे किया जाए।</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "हर आइटम को बारी-बारी से जाँचना",
  },
  {
    kicker: '7.1', title: "बाइनरी सर्च", sub: "क्रमबद्ध सूची को आधा करना",
    body: `
      <p class="lede">यदि सूची <b>क्रमबद्ध</b> है, तो खोज बीच के आइटम को देखकर सूची का आधा भाग एक साथ बाहर कर सकती है। इसे दोहराना <b>बाइनरी सर्च</b> है।</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code> और <code>hi</code> उस भाग को दर्शाते हैं जो अभी खोज में है। बीच का आइटम, ${code(`nums[${M.PROBES[0].mid}]`)}, ${M.PROBES[0].v} है, जो ${M.TARGET} से छोटा है, इसलिए ${M.TARGET} केवल उसके दाईं ओर हो सकता है: <code>lo</code> उसके आगे चला जाता है। अगली जाँच, ${M.PROBES[1].v}, भी बहुत छोटी है। तीसरी जाँच इंडेक्स ${M.FOUND} पर ${M.TARGET} पा लेती है: ${M.NUMS.length} आइटमों के लिए ${M.PROBES.length} जाँचें।</p>
      <p>हर जाँच सीमा को आधा कर देती है, इसलिए <i>n</i> आइटमों के लिए अधिकतम लगभग log₂ <i>n</i> जाँचें चाहिए: ${fmt(G[1].n)} आइटमों के लिए ${G[1].bin}, दस लाख के लिए ${big.bin}, जहाँ लीनियर सर्च को दस लाख जाँचें लग सकती हैं। कीमत यह है कि सूची को क्रमबद्ध रखना पड़ता है।</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>Python का <code>bisect</code> मॉड्यूल यह आपके लिए करता है: <code>bisect_left</code> बताता है कि कोई मान कहाँ है, या कहाँ जाएगा (13 के लिए ${bs[1]})।</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "हर जाँच में आधा बाहर",
  },
  {
    kicker: '7.2', title: "सिलेक्शन सॉर्ट", sub: "सबसे छोटा खोजें, उसे अगले स्थान पर रखें",
    body: `
      <p class="lede"><b>Selection sort</b> सबसे छोटे आइटम को खोजकर उसे आगे बदल देता है, फिर बाकी में से सबसे छोटे को दूसरे स्थान पर, और इसी तरह आगे।</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>चित्र हर मान को एक पट्टी के रूप में दिखाता है। पास 1 के बाद सबसे छोटा, ${sel[1].xs[0]}, आगे आ जाता है; हर पास के बाद एक और पट्टी (नीली) अपनी अंतिम जगह पर होती है, और अभी हिली पट्टियाँ लाल होती हैं। पास 2 कुछ नहीं हिलाता, क्योंकि ${sel[2].xs[1]} पहले से दूसरे स्थान पर था।</p>
      <p>पास 1 में ${sel[0].xs.length - 1} जोड़ियों की तुलना होती है, पास 2 में एक कम, और इसी तरह: कुल मिलाकर <i>n</i>(<i>n</i> − 1)/2 तुलनाएँ, क्रम चाहे जो हो। ${sel[0].xs.length} आइटमों के लिए यह ${sel[0].xs.length * (sel[0].xs.length - 1) / 2} है; 1,000 आइटमों के लिए ${fmt(G[2].pairs)}। काम <i>n</i>² के साथ बढ़ता है।</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "हर पास में बाकी में से सबसे छोटा",
  },
  {
    kicker: '7.3', title: "इन्सर्शन सॉर्ट", sub: "हर आइटम को उसकी जगह पर सरकाएँ",
    body: `
      <p class="lede"><b>Insertion sort</b> सूची के अगले भाग को क्रमबद्ध रखता है। हर पास अगला आइटम लेता है और उसे बड़े आइटमों से आगे बाईं ओर सरकाकर उनके बीच उसकी जगह पर रख देता है।</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>पास <i>k</i> के बाद, पहले <i>k</i> + 1 आइटम (नीले) आपस में क्रम में होते हैं, हालाँकि बाद के आइटम अब भी उनके बीच आ सकते हैं: पास 3 में 1 पूरी तरह सबसे आगे सरक जाता है। पास 2 कुछ नहीं हिलाता, क्योंकि 8 अपने से पहले हर आइटम से पहले ही बड़ा है।</p>
      <p>लगभग क्रमबद्ध सूची पर हर आइटम थोड़ा ही सरकता है, इसलिए insertion sort तेज़ होता है, लगभग <i>n</i> चरण। उलटी सूची पर हर आइटम पूरा सरकता है: लगभग <i>n</i>²/2 चरण, selection sort की तरह।</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "हर आइटम अपनी जगह पर सरका",
  },
  {
    kicker: '7.4', title: "मर्ज सॉर्ट", sub: "बाँटिए, सॉर्ट कीजिए, मर्ज कीजिए",
    body: `
      <p class="lede"><b>Merge sort</b> रिकर्सिव है (पृष्ठ 3.6): सूची को आधा-आधा बाँटें, हर आधे को छाँटें, फिर बार-बार छोटा अगला आइटम लेकर दोनों क्रमबद्ध आधों को <b>मर्ज</b> करें।</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>2 से कम आइटमों का भाग पहले से क्रमबद्ध है: यही आधार स्थिति है। चित्र हर मर्ज को कॉल लौटने के साथ दिखाता है: पहले जोड़ियाँ (<code>xs[0:2]</code>, <code>xs[2:4]</code>), फिर बायाँ आधा <code>xs[0:4]</code>, फिर दायाँ आधा, फिर पूरी सूची। अभी मर्ज हुआ भाग नीला है।</p>
      <p>${mer[0].xs.length} आइटमों को आधा-आधा करने पर log₂ ${mer[0].xs.length} = 3 स्तरों में अकेले आइटम मिल जाते हैं, और हर स्तर के मर्ज मिलकर सभी <i>n</i> आइटमों को छूते हैं। इसलिए merge sort में लगभग <i>n</i> log₂ <i>n</i> चरण लगते हैं: दस लाख आइटमों के लिए लगभग 20 मिलियन, जबकि selection sort के लिए आधा ट्रिलियन।</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "क्रमबद्ध आधे, मर्ज किए हुए",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "काम n के साथ कैसे बढ़ता है",
    body: `
      <p class="lede"><b>Big-O संकेतन</b> बताता है कि इनपुट बढ़ने पर एल्गोरिदम के चरण कैसे बढ़ते हैं, स्थिर गुणकों को छोड़कर: लीनियर सर्च O(<i>n</i>) है, बाइनरी सर्च O(log <i>n</i>), selection sort O(<i>n</i>²), merge sort O(<i>n</i> log <i>n</i>)।</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "लीनियर सर्च", "बाइनरी सर्च", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>चित्र छोटे <i>n</i> के लिए वक्र खींचता है: <i>n</i>² (लाल) जल्दी ही बाकियों से आगे निकल जाता है। तालिका दिखाती है कि यह क्यों मायने रखता है: दस लाख आइटमों पर बाइनरी सर्च को ${big.bin} जाँचें चाहिए और <i>n</i>² छँटाई को लगभग ${fmt(big.pairs)} तुलनाएँ। एक अरब सरल चरण प्रति सेकंड पर यह लगभग 8 मिनट है, जबकि <i>n</i> log <i>n</i> के लिए एक सेकंड का छोटा-सा अंश।</p>
      <p>Big-O का अर्थ आमतौर पर <b>सबसे बुरी स्थिति</b> होता है। तेज़ कंप्यूटर गति को एक स्थिरांक से गुणा करता है; बेहतर एल्गोरिदम वक्र बदल देता है।</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "चरण गिनना", sub: "कोड से Big-O पढ़ना",
    body: `
      <p class="lede">सरल कोड का Big-O उसके लूपों से पढ़ा जा सकता है। <i>n</i> आइटमों पर एक लूप O(<i>n</i>) है। लूप के भीतर लूप, दोनों आइटमों पर, O(<i>n</i>²) है।</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>यह <i>n</i> आइटमों की जोड़ियाँ गिनता है: हर <code>i</code> के लिए भीतरी लूप उसके बाद के आइटमों पर चलता है। <i>n</i> = 4 के साथ यह 3 + 2 + 1 = ${pc} है, जो <i>n</i>(<i>n</i> − 1)/2 = ${pf} से मेल खाता है। हर जोड़ी की तुलना करना, जैसा सरल डुप्लिकेट जाँच करती है, O(<i>n</i>²) है।</p>
      <p>छिपे लूपों से सावधान रहें: <code>x in a_list</code>, <code>a_list.index(x)</code> और <code>a_list.remove(x)</code> हर एक सूची पर लूप करता है, इसलिए इनमें से किसी को लूप के भीतर रखने से O(<i>n</i>²) हो जाता है। <code>x in a_set</code> और डिक्शनरी की खोज किसी भी आकार पर लगभग बराबर समय लेती है (अध्याय 5), इसलिए पहले सूची को सेट में बदलने से अक्सर समस्या हल हो जाती है।</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "लूप के भीतर लूप",
  },
  {
    kicker: '7.7', title: "व्यवहार में छँटाई", sub: "sorted, sort और key",
    body: `
      <p class="lede">असली प्रोग्रामों में Python की अपनी छँटाई इस्तेमाल करें: <code>sorted(xs)</code> नई क्रमबद्ध सूची लौटाता है, और <code>xs.sort()</code> उसी सूची को छाँटता है। यह <b>Timsort</b> है, merge sort और insertion sort का मेल: सबसे बुरी स्थिति में O(<i>n</i> log <i>n</i>), और आंशिक रूप से क्रम में सूचियों पर तेज़।</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code> शब्द के बजाय हर शब्द की लंबाई से छाँटता है। <code>min</code> और <code>max</code> भी key लेते हैं।</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>Python की छँटाई <b>स्थिर</b> है: समान key वाले आइटम अपना क्रम बनाए रखते हैं। “pear” “kiwi” से आगे रहता है (दोनों 4 अक्षर के), और (“b”, 2) (“a”, 2) से आगे। <code>lambda p: p[1]</code> एक पंक्ति का फ़ंक्शन है जो हर जोड़ी का दूसरा आइटम देता है। <code>reverse=True</code> सबसे बड़े को पहले रखकर छाँटता है।</p>
      <p>छँटाइयों को खुद लिखना उन्हें समझने का तरीका है; व्यवहार में बिल्ट-इन छँटाई तेज़ है और पहले से परखी हुई है।</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "लंबाई से छाँटा गया, स्थिर रूप से",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `इंडेक्स ${S.done[0]} से ${S.done[1] - 1}`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `क्रमबद्ध सूची जिसमें ${M.TARGET} खोजा जा रहा है। lo से hi के बाहर के आइटम बाहर हो चुके हैं (नीचे किए गए); mid, जाँचा जा रहा आइटम, लाल है।`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (में है ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "पट्टियों के रूप में सूची। हर पास बचे हुए सबसे छोटे आइटम को अगली जगह पर बदल देता है (नीला: अंतिम)।"),
  insertionBars: sortPlate('insertion', "पट्टियों के रूप में सूची। हर पास अगले आइटम को क्रमबद्ध अगले भाग में बाईं ओर सरकाकर उसकी जगह पर रखता है (नीला)।"),
  mergeBars: sortPlate('merge', "पट्टियों के रूप में सूची। हर मर्ज दो क्रमबद्ध पड़ोसी भागों को एक क्रमबद्ध भाग में जोड़ता है (नीला)।"),
  curves: { text: "log₂ n, n, n log₂ n और n² के लिए n के मुकाबले चरण। छोटे n के लिए वे पास-पास हैं; n बढ़ने पर n² आगे निकल जाता है।", facts: s => M.CURVES.map(C => [C.name, `${C.f(ga(s).n).toFixed(1)}, n = ${ga(s).n.toFixed(1)} पर`]) },
  n: { text: "एक इनपुट आकार n, और उस पर हर एल्गोरिदम के चरण।", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
