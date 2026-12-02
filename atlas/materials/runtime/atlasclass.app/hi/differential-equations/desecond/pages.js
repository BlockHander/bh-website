// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "द्वितीय कोटि के रैखिक समीकरण", sub: "कमानियाँ और अभिलक्षणिक समीकरण",
    body: `
      <p class="lede">कमानी पर लटका द्रव्यमान एक ऐसे समीकरण का पालन करता है जिसमें द्वितीय अवकलज है: त्वरण स्थिति और वेग पर निर्भर करता है। अचर गुणांकों वाले द्वितीय कोटि के रैखिक समीकरण कमानियों, परिपथों, थोड़ा झूलते लोलकों और भूकंप में इमारतों का वर्णन करते हैं।</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>इन सबको एक ही तरीके से हल किया जा सकता है: ${t("y = e^{rt}")} का अनुमान लगाइए, और समीकरण <i>r</i> के लिए एक द्विघात बन जाता है। इसके मूल, वास्तविक, सम्मिश्र या पुनरावृत्त, तय करते हैं कि द्रव्यमान रेंगकर विराम पर लौटता है या उसे पार करके झूलता है।</p>
      <p>लाल गुटका कमानी से लटका है, जिसमें <i>m</i> = ${M.MS} kg, <i>k</i> = ${M.KS} N/m और थोड़ा अवमंदन <i>c</i> = ${M.CS} N·s/m है। 1 m ऊपर खींचकर छोड़ने पर वह अपने बगल के कागज़ पर समय के विरुद्ध अपनी स्थिति स्वयं खींचता है।</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "y(t) खींचती हुई एक अवमंदित कमानी",
  },
  {
    kicker: '3.1', title: "कमानी–द्रव्यमान समीकरण", sub: "दो बलों के साथ न्यूटन का नियम",
    body: `
      <p class="lede"><i>y</i> को विराम स्थिति से मापिए। संतुलित बलों के अलावा दो बल कार्य करते हैं।</p>
      <ul>
        <li><b>कमानी</b> खिंचाव के अनुपात में वापस खींचती है: −<i>ky</i> (हुक का नियम)। नीला तीर।</li>
        <li><b>अवमंदक</b> (हवा, घर्षण, डैशपॉट) गति का विरोध करता है: −<i>cy</i>′। धूसर तीर।</li>
      </ul>
      <p>न्यूटन का द्वितीय नियम, <i>my</i>″ = −<i>ky</i> − <i>cy</i>′, पुनर्व्यवस्थित होकर यह बनता है</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>यह <b>रैखिक</b> है (<i>y</i> और उसके अवकलज पहली घात में आते हैं) और <b>समघात</b> है (दायाँ पक्ष 0 है)। इसे दो आरंभिक प्रतिबंध चाहिए, आरंभिक स्थिति और आरंभिक वेग: यहाँ <i>y</i>(0) = 1, <i>y</i>′(0) = 0।</p>
      <p>अवमंदन के बिना द्रव्यमान ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s पर झूलता, आवर्त ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s। यहाँ का अवमंदन झूले को थोड़ा धीमा करके ${f(M.SPRING.w, 3)} rad/s कर देता है और उसे ${t('e^{-t/4}')} से घटा देता है।</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "अभिलक्षणिक समीकरण", sub: "दो वास्तविक मूल",
    body: `
      <p class="lede">${t(String.raw`ay'' + by' + cy = 0`)} में ${t("y = e^{rt}")} आज़माइए। हर अवकलज एक <i>r</i> नीचे ले आता है, और ${t('e^{rt}')} कभी शून्य नहीं होता, इसलिए</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>${t(String.raw`y'' + 5y' + 6y = 0`)} के लिए यह ${t(String.raw`(r + 2)(r + 3) = 0`)} है: <i>r</i> = −2 और −3। दोनों चरघातांकी हल हैं, और उनका हर संयोजन भी:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>आरंभिक प्रतिबंध बैठाइए: ${t(String.raw`c_1 + c_2 = 1`)} और ${t(String.raw`-2c_1 - 3c_2 = 0`)} से ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)} मिलता है।</p>
      <p>आकृति हर क्षण दोनों पदों को एक के ऊपर एक रखती है: नीला ${t('3e^{-2t}')} और धूसर ${t('-2e^{-3t}')} मिलकर लाल हल बनाते हैं। तेज़ पद पहले मिटता है, इसलिए बड़े <i>t</i> के लिए ${t(String.raw`y \approx 3e^{-2t}`)}: शून्य के सबसे पास का मूल तय करता है कि हल कितना धीरे स्थिर होता है।</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "सम्मिश्र मूल", sub: "क्षय गुणा दोलन",
    body: `
      <p class="lede">${t(String.raw`y'' + 2y' + 5y = 0`)} के लिए, अभिलक्षणिक समीकरण ${t(String.raw`r^2 + 2r + 5 = 0`)} के मूल ${t(String.raw`r = -1 \pm 2i`)} हैं।</p>
      <p>यूलर का सूत्र ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} ${t(String.raw`e^{(-1 + 2i)t}`)} को ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)} में बदल देता है, और उसके वास्तविक व काल्पनिक भाग दोनों वास्तविक हल हैं। मूल ${t(String.raw`\lambda \pm i\mu`)} के लिए:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p><i>y</i>(0) = 1 और <i>y</i>′(0) = 0 से: ${t("c_1 = 1")} और ${t(String.raw`-c_1 + 2c_2 = 0`)}, इसलिए ${t(String.raw`c_2 = \tfrac12`)}।</p>
      <p>वास्तविक भाग λ = −1 <b>आवरण</b> (नीला) ${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)} तय करता है, जिसके भीतर झूले सिकुड़ते हैं। काल्पनिक भाग μ = 2 <b>अर्ध-आवृत्ति</b> तय करता है: हल हर ${t(String.raw`2\pi/\mu = \pi`)} पर आवरण को छूता है।</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "पुनरावृत्त मूल", sub: "दूसरे हल को t का गुणक मिलता है",
    body: `
      <p class="lede">${t(String.raw`y'' + 4y' + 4y = 0`)} के लिए, ${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}: एक मूल, <i>r</i> = −2, दो बार। यह केवल एक चरघातांकी, ${t('e^{-2t}')}, देता है, और द्वितीय कोटि के समीकरण को दो स्वतंत्र हल चाहिए।</p>
      <p>दूसरा ${t('te^{-2t}')} है। जाँचिए: ${t("y = te^{-2t}")} के साथ,</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(इसे खोजने वाली विधि, <b>कोटि ह्रास</b>, ${t(String.raw`y = v(t)e^{-2t}`)} आज़माती है और ${t(String.raw`v'' = 0`)} पाती है।) इसलिए</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p><i>y</i>(0) = 1, <i>y</i>′(0) = 0 के साथ, ${t(String.raw`y = (1 + 2t)e^{-2t}`)}। सभी लाल वक्र अलग-अलग ढालों के साथ 1 से शुरू होते हैं; गुणक <i>t</i> हल को चढ़ने या एक बार शून्य पार करने देता है, पर कभी दोलन नहीं करने देता।</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2, दो बार",
  },
  {
    kicker: '3.5', title: "अध्यारोपण और व्रोन्स्कियन", sub: "दो हल सबको बना देते हैं",
    body: `
      <p class="lede">यदि ${t('y_1')} और ${t('y_2')} किसी रैखिक समघात समीकरण को हल करते हैं, तो ${t(String.raw`c_1y_1 + c_2y_2`)} भी करता है: <b>अध्यारोपण का सिद्धांत</b>।</p>
      <p>वे हर हल देते हैं, एक <b>मूल समुच्चय</b>, ठीक तब जब उनका <b>व्रोन्स्कियन</b> शून्य न हो:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>यही ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}, ${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} को किसी भी आरंभिक मान के लिए हल करने की शर्त है। एबेल के प्रमेय से, किसी अंतराल पर <i>W</i> या तो कभी शून्य नहीं होता या हमेशा शून्य होता है।</p>
      <p>${t(String.raw`y'' + 4y = 0`)} के लिए, ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}। हर हल ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)} है, और वह एक ही तरंग है:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>उदाहरण के लिए ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)}, ${t(String.raw`\tan\delta = \tfrac43`)} के साथ, δ ≈ ${f(M.EX5_D, 3)}। आकृति में (${t('c_1')}, ${t('c_2')}) एक दीर्घवृत्त के चारों ओर घूमता है; लाल तरंग अपनी आवृत्ति रखती है, और केवल उसकी ऊँचाई <i>R</i> और विस्थापन δ बदलते हैं।</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "अवमंदन", sub: "अल्प, क्रांतिक और अति",
    body: `
      <p class="lede">${t(String.raw`my'' + cy' + ky = 0`)} के लिए मूल ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)} हैं, और ${t(String.raw`c^2 - 4mk`)} का चिह्न गति को छाँटता है।</p>
      <p>तीन द्रव्यमान, हर एक <i>m</i> = 1 और <i>k</i> = 4, 1 ऊपर खींचकर छोड़े जाते हैं। क्रांतिक अवमंदन ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)} है।</p>
      <table class="data">
        <tr><th><i>c</i></th><th>मूल</th><th>गति</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>अल्प-अवमंदित: आगे निकलता है, दोलन करता है</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}, दो बार</td><td>क्रांतिक अवमंदित</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}, ${f(O.roots[1][0], 3)}</td><td>अति-अवमंदित: आगे नहीं निकलता, धीमा</td></tr>
      </table>
      <p>क्रांतिक अवमंदन बिना आगे निकले सबसे तेज़ लौटता है। अधिक अवमंदन तेज़ नहीं, धीमा होता है: अति-अवमंदित द्रव्यमान को शून्य के सबसे पास का उसका मूल, ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)}, रोके रखता है, जबकि क्रांतिक के लिए यह −2 है। इसीलिए कारों के शॉक अब्ज़ॉर्बर क्रांतिक के पास ट्यून किए जाते हैं।</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "अल्प, क्रांतिक और अति",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `${M.KS} N/m कठोरता वाली कमानी पर ${M.MS} kg का द्रव्यमान, हल्के अवमंदन के साथ। ऊपर धनात्मक है; 0 वह जगह है जहाँ वह विराम में लटकता है।`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "समय के विरुद्ध उसकी स्थिति: एक सिकुड़ता हुआ दोलन।", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "हुक का नियम: कमानी −ky से विराम की ओर वापस धकेलती है, द्रव्यमान जितना विराम से दूर, उतना अधिक।", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "अवमंदन वेग का −cy′ से विरोध करता है: हर झूले के ऊपरी और निचले छोर पर शून्य, विराम से गुज़रते समय सबसे अधिक।", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "r = −2 से आया पद। यह हर आधे समय मात्रक में e के गुणक से क्षय होता है।", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "r = −3 से आया पद: ऋणात्मक, और अधिक तेज़ी से समाप्त।", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "उनका योग, y(0) = 1 और y′(0) = 0 वाला हल। यह समतल शुरू होता है, क्योंकि 3(−2) + (−2)(−3) = 0।", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "गतिमान समय पर: नीली पट्टी 3e^(−2t) है, धूसर पट्टी −2e^(−3t) उसके ऊपर, और लाल बिंदु उनका योग।",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t), मूलों के वास्तविक भाग से तय। हल इनके बीच रहता है।", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "पूरा हल e^(−t)(cos 2t + ½ sin 2t)।", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "हल, समय बीतने के साथ खिंचता हुआ।", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "जहाँ हल आवरण को छूता है, π की दूरी पर: अर्ध-आवर्त 2π/μ।", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "पुनरावृत्त मूल −2 के दो आधार हल।", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "y(0) = 1, y′(0) = 0 वाला हल।", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "1 से शुरू होने वाले हल, ढाल b − 2 के साथ। पर्याप्त बड़ा b द्रव्यमान को स्थिर होने से पहले चढ़ने देता है; ऋणात्मक b उसे एक बार 0 पार कराता है।",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t, y″ + 4y = 0 को हल करता है: इसका द्वितीय अवकलज −4 cos 2t है।", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t भी इसे हल करता है, और cos 2t का गुणज नहीं है।", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "गतिमान c₁ और c₂ के लिए c₁ cos 2t + c₂ sin 2t: हमेशा आवर्त π की तरंग।",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "रेखाएँ ±R, R = √(c₁² + c₂²): तरंग की ऊँचाई।", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}: c² = 1 < 16। यह आगे निकलता है और e^(−t/2) के भीतर ${ff(U.w, 3)} rad/s पर दोलन करता है।`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}: c² = 16 = 4mk। यह बिना आगे निकले जितना तेज़ हो सके उतना तेज़ लौटता है: y = (1 + 2t)e^(−2t)।`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}: c² = 36 > 16। दो वास्तविक मूल; धीमा वाला, ${ff(O.roots[0][0], 3)}, इसे रेंगकर लौटाता है।`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
