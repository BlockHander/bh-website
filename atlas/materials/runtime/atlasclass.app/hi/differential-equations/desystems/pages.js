// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });
const mat = A => String.raw`\begin{pmatrix} ${A[0].join(' & ')} \\ ${A[1].join(' & ')} \end{pmatrix}`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "रैखिक निकाय", sub: "कला-आरेख और आइगेनमान",
    body: `
      <p class="lede">साथ-साथ बदलती दो राशियाँ, हर एक की दर दोनों से तय होती है, एक निकाय बनाती हैं। आव्यूह के साथ लिखने पर रैखिक निकाय एक ही समीकरण है:</p>
      <div class="eq">${tex(String.raw`\mathbf{x}' = A\mathbf{x}, \qquad A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)}</div>
      <p>तल का हर बिंदु एक अवस्था (<i>x</i>₁, <i>x</i>₂) है, और निकाय उसे एक वेग देता है: धूसर तीर। हल एक ऐसा पथ है जो उनका अनुसरण करता है, एक <b>प्रक्षेप पथ</b>, और वे सब मिलकर <b>कला-आरेख</b> हैं।</p>
      <p>यहाँ हर प्रक्षेप पथ सर्पिल होकर मूलबिंदु में समाता है। अध्याय दिखाता है कि <i>A</i> के आइगेनमान चित्र को कैसे तय करते हैं: सैडल बिंदु (6.2), नोड (6.3), सर्पिल या केंद्र (6.4), और उन सबका एक मानचित्र (6.5)।</p>`,
    cam: cam('spiral', 22, { az: 14, el: 8 }), lit: 'spRun', look: {}, scene: 'spiral',
    fig: "एक सर्पिल अभिगामी",
  },
  {
    kicker: '6.1', title: "समीकरणों के निकाय", sub: "और कला-तल",
    body: `
      <p class="lede">कोई भी उच्च कोटि का समीकरण प्रथम कोटि के निकाय के रूप में लिखा जा सकता है। अध्याय 3 की कमानी के लिए, ${t(String.raw`y'' + 0.5y' + 4y = 0`)}, मान लीजिए ${t(String.raw`x_1 = y`)} और ${t(String.raw`x_2 = y'`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x_1' &= x_2 \\ x_2' &= -4x_1 - 0.5x_2 \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf{x}' = ${mat(M.A_CV)}\mathbf{x}`)}</div>
      <p>अवस्था (<i>y</i>, <i>y</i>′), स्थिति और वेग साथ-साथ, <b>कला-तल</b> (बाएँ) में एक बिंदु है। जैसे कमानी झूलती है, बिंदु भीतर की ओर चक्कर काटता है, और जब भी द्रव्यमान झूले के शीर्ष या तल पर होता है (<i>y</i>′ = 0), <i>y</i>-अक्ष को पार करता है। दाईं पट्टिका उसके पहले निर्देशांक को समय के विरुद्ध खींचती है: वही अवमंदित तरंग जो अध्याय 3 में थी।</p>
      <p>कला-तल समय को छोड़ देता है, पर एक नज़र में दिखाता है कि हर आरंभिक अवस्था कहाँ जाती है। निकाय सीधे भी उठते हैं: दो जुड़ी टंकियाँ, दो प्रतिस्पर्धी प्रजातियाँ, दो-लूप परिपथ की धाराएँ।</p>
      <p>अध्याय 3 का सिद्धांत यहाँ भी लागू होता है। ${t(String.raw`\mathbf{x}' = A\mathbf{x}`)} के हलों को जोड़ा और गुणा किया जा सकता है, और दो स्वतंत्र हल सबको बना देते हैं।</p>`,
    cam: pair('convP', 'convT', 36), lit: 'cvRun', look: {}, scene: 'convert',
    fig: "कला-तल में y″ + 0.5y′ + 4y = 0",
  },
  {
    kicker: '6.2', title: "आइगेनमान और सैडल बिंदु", sub: "सीधी रेखा वाले हल",
    body: `
      <p class="lede">ऐसे हल खोजिए जो एक निश्चित रेखा के साथ चलते हैं: ${t(String.raw`\mathbf{x} = e^{\lambda t}\mathbf{v}`)}। प्रतिस्थापन से ${t(String.raw`\lambda e^{\lambda t}\mathbf{v} = e^{\lambda t}A\mathbf{v}`)} मिलता है, इसलिए</p>
      <div class="eq">${tex(String.raw`A\mathbf{v} = \lambda\mathbf{v}, \qquad \det(A - \lambda I) = 0`)}</div>
      <p>λ एक <b>आइगेनमान</b> है और <b>v</b> एक <b>आइगेनसदिश</b>। ${t(String.raw`A = ${mat(M.A_SA)}`)} के लिए: ${t(String.raw`(1 - \lambda)^2 - 4 = 0`)}, इसलिए λ = 3 के साथ ${t(String.raw`\mathbf{v}_1 = (1, 2)`)}, और λ = −1 के साथ ${t(String.raw`\mathbf{v}_2 = (1, -2)`)}।</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{3t}\begin{pmatrix}1\\2\end{pmatrix} + c_2e^{-t}\begin{pmatrix}1\\-2\end{pmatrix}`)}</div>
      <p>${t(String.raw`\mathbf{v}_2`)} से जाने वाली नीली रेखा पर हल मूलबिंदु की ओर सिकुड़ते हैं; ${t(String.raw`\mathbf{v}_1`)} से जाने वाली रेखा पर वे उससे दूर बढ़ते हैं। हर दूसरा हल दोनों करता है: वह ${t(String.raw`\mathbf{v}_2`)} के साथ भीतर आता है जब तक ${t('e^{-t}')} पद रहता है, फिर ${t(String.raw`\mathbf{v}_1`)} के साथ बाहर निकल जाता है। विपरीत चिह्न के वास्तविक आइगेनमान <b>सैडल बिंदु</b> बनाते हैं, जो हमेशा अस्थायी होता है।</p>
      <p>लाल हल (−1.2, 2.6) से शुरू होता है: ${t(String.raw`c_1 = ${f(M.SA_P[0] / 2 + M.SA_P[1] / 4)}`)}, ${t(String.raw`c_2 = ${f(M.SA_P[0] / 2 - M.SA_P[1] / 4).replace('−', '-')}`)}।</p>`,
    cam: cam('saddle', 22, { az: -6 }), lit: 'saRun', look: {}, scene: 'saddle',
    fig: "एक सैडल बिंदु: λ = 3, −1",
  },
  {
    kicker: '6.3', title: "नोड", sub: "एक ही चिह्न के दो आइगेनमान",
    body: `
      <p class="lede">${t(String.raw`A = ${mat([['-3', '\\sqrt2'], ['\\sqrt2', '-2']])}`)} के लिए: ${t(String.raw`\lambda^2 + 5\lambda + 4 = 0`)}, इसलिए λ = −1 के साथ ${t(String.raw`\mathbf{v}_1 = (1, \sqrt2)`)} और λ = −4 के साथ ${t(String.raw`\mathbf{v}_2 = (-\sqrt2, 1)`)}।</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = c_1e^{-t}\mathbf{v}_1 + c_2e^{-4t}\mathbf{v}_2`)}</div>
      <p>दोनों पद क्षय होते हैं, इसलिए हर हल मूलबिंदु पर जाता है: एक <b>स्थायी नोड</b>, या अभिगामी। ${t('e^{-4t}')} पद बहुत तेज़ी से मिटता है, इसलिए मूलबिंदु के पास जो बचता है वह ${t(String.raw`c_1e^{-t}\mathbf{v}_1`)} है: प्रक्षेप पथ <b>धीमे</b> आइगेनसदिश ${t(String.raw`\mathbf{v}_1`)} की स्पर्श रेखा के साथ पहुँचते हैं। दूर, पीछे की ओर चलाने पर, वे तेज़ वाले के समांतर चलते हैं।</p>
      <p>(−2.6, 1.2) से लाल हल पहले ${t(String.raw`\mathbf{v}_1`)} रेखा की ओर तेज़ी से गिरता है, फिर उसके साथ-साथ खिसककर भीतर आता है।</p>
      <p>दोनों आइगेनमान धनात्मक होने पर तीर उलट जाते हैं: एक <b>अस्थायी नोड</b>, या स्रोत। दोहराया हुआ आइगेनमान तारा (यदि दो स्वतंत्र आइगेनसदिश हों) या अनुचित नोड (यदि केवल एक हो) देता है, जो नोड और सर्पिलों के बीच की सीमा है।</p>`,
    cam: cam('node', 22, { az: 6 }), lit: 'noRun', look: {}, scene: 'node',
    fig: "एक स्थायी नोड: λ = −1, −4",
  },
  {
    kicker: '6.4', title: "सम्मिश्र आइगेनमान", sub: "सर्पिल और केंद्र",
    body: `
      <p class="lede">${t(String.raw`A = ${mat([['-\\tfrac12', '1'], ['-1', '-\\tfrac12']])}`)} के लिए: ${t(String.raw`(\lambda + \tfrac12)^2 + 1 = 0`)}, इसलिए ${t(String.raw`\lambda = -\tfrac12 \pm i`)}। चलने के लिए कोई वास्तविक रेखा नहीं है।</p>
      <p>सम्मिश्र हल ${t(String.raw`e^{\lambda t}\mathbf{v}`)} फिर भी काम करता है, और उसके वास्तविक व काल्पनिक भाग दो वास्तविक हल हैं। ${t(String.raw`\lambda = \alpha \pm i\beta`)} के साथ वे ${t(String.raw`e^{\alpha t}`)} गुणा ${t(String.raw`\cos\beta t`)} और ${t(String.raw`\sin\beta t`)} के संयोजन हैं: दर β से घूर्णन, जबकि दूरी ${t(String.raw`e^{\alpha t}`)} से बदलती है।</p>
      <div class="eq">${tex(String.raw`\mathbf{x} = e^{-t/2}\begin{pmatrix} c_1\cos t + c_2\sin t \\ -c_1\sin t + c_2\cos t \end{pmatrix}`)}</div>
      <p>यहाँ α = −½ &lt; 0: एक <b>सर्पिल अभिगामी</b>। एक चक्कर में 2π लगता है, और हर चक्कर दूरी को ${t(String.raw`e^{-\pi}`)} ≈ ${f(Math.exp(-Math.PI), 3)} के गुणक से घटा देता है। घूमने की दिशा एक तीर से मिलती है: (1, 0) पर ${t(String.raw`\mathbf{x}' = (-\tfrac12, -1)`)} नीचे की ओर है, इसलिए सर्पिल दक्षिणावर्त घूमता है।</p>
      <p>यदि α &gt; 0 तो सर्पिल खुलता जाता है (स्रोत)। यदि α = 0, जैसे ${t(String.raw`x_1' = x_2,\ x_2' = -x_1`)} के लिए, तो प्रक्षेप पथ <b>केंद्र</b> के चारों ओर बंद दीर्घवृत्त हैं: अवमंदनरहित कमानी।</p>`,
    cam: cam('spiral', 22, { az: -6 }), lit: 'spFamily', look: {}, scene: 'spiral',
    fig: "λ = −½ ± i",
  },
  {
    kicker: '6.5', title: "अनुरेख–सारणिक तल", sub: "हर आरेख एक ही मानचित्र पर",
    body: `
      <p class="lede">2 × 2 आव्यूह के आइगेनमान केवल उसके <b>अनुरेख</b> <i>T</i> = <i>a</i> + <i>d</i> और <b>सारणिक</b> <i>D</i> = <i>ad</i> − <i>bc</i> पर निर्भर करते हैं:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{T}{2} \pm \sqrt{\frac{T^2}{4} - D}`)}</div>
      <div class="eq">${tex(String.raw`T = \lambda_1 + \lambda_2, \qquad D = \lambda_1\lambda_2`)}</div>
      <p>इसलिए एक बिंदु (<i>T</i>, <i>D</i>) आरेख तय कर देता है:</p>
      <ul>
        <li><i>D</i> &lt; 0: विपरीत चिह्न के वास्तविक आइगेनमान, एक <b>सैडल बिंदु</b>।</li>
        <li>परवलय ${t("T^2 = 4D")} के नीचे <i>D</i> &gt; 0: वास्तविक, एक ही चिह्न, एक <b>नोड</b>; <i>T</i> &lt; 0 हो तो अभिगामी, <i>T</i> &gt; 0 हो तो स्रोत।</li>
        <li>परवलय के ऊपर: सम्मिश्र, एक <b>सर्पिल</b>; <i>T</i> &lt; 0 हो तो अभिगामी, <i>T</i> &gt; 0 हो तो स्रोत, <i>T</i> = 0 पर <b>केंद्र</b>।</li>
      </ul>
      <p>मूलबिंदु ठीक तब स्थायी होता है जब <i>T</i> &lt; 0 और <i>D</i> &gt; 0, यानी ऊपर बाएँ। लाल बिंदु हर क्षेत्र से होकर एक लूप में घूमता है, और दाईं पट्टिका उसके आव्यूह का आरेख फिर से खींचती है: देखिए, बिंदु के परवलय पार करने पर नोड सर्पिल में बदलता है, और <i>T</i> = 0 पार करने पर अभिगामी स्रोत में।</p>`,
    cam: pair('trdet', 'live', 45), lit: 'tdNow', look: {}, scene: 'trdet',
    fig: "अनुरेख, सारणिक और आरेख",
  },
];

const ff = (x, n = 2) => f(x, n);
const ev = A => M.eig2(A).map(([re, im]) => im ? `${ff(re)} ${im > 0 ? '+' : '−'} ${ff(Math.abs(im))}i` : ff(re)).join(', ');
const run = (tab, key, T) => s => { const p = M.pos(tab, M.grow(M.clk(s, key), T)); return [['x₁', ff(p[0])], ['x₂', ff(p[1])]]; };
export const PLATES = {
  spField: { text: "हर बिंदु पर वह दिशा जिसमें अवस्था चलती है: (−½x₁ + x₂, −x₁ − ½x₂)।", facts: () => [['eigenvalues', ev(M.A_SP)]] },
  spFamily: { text: "छह आरंभिक बिंदुओं से प्रक्षेप पथ, हर एक दक्षिणावर्त सर्पिल होकर मूलबिंदु में समाता हुआ।", facts: () => [["हर चक्कर में सिकुड़न", ff(Math.exp(-Math.PI), 3)]] },
  spRun: { text: "एक हल, (2.6, 0) से, अपने पथ-चिह्न के साथ।", facts: run(M.SP_TAB, 'spiral', M.SP_T) },
  cvField: { text: "निकाय के रूप में कमानी का दिशा क्षेत्र: जब y′ > 0 हो तो अवस्था दाईं ओर चलती है।", facts: () => [['eigenvalues', ev(M.A_CV)]] },
  cvRun: { text: "कमानी की अवस्था (y, y′), झूला मिटने के साथ भीतर की ओर सर्पिल होती हुई।", facts: s => { const p = M.pos(M.CV_TAB, M.grow(M.clk(s, 'convert'), M.CV_T)); return [['y', ff(p[0])], ['y′', ff(p[1])]]; } },
  cvTime: { text: "उसका पहला निर्देशांक y समय के विरुद्ध: अध्याय 3 का झूला।", facts: s => [['t', ff(M.grow(M.clk(s, 'convert'), M.CV_T), 1)]] },
  saField: { text: "A = [[1, 1], [4, 1]] का क्षेत्र।", facts: () => [['eigenvalues', ev(M.A_SA)]] },
  saFamily: { text: "प्रक्षेप पथ v₂ के साथ भीतर आते हैं और v₁ के साथ बाहर निकलते हैं: अतिपरवलय जैसे वक्र।", facts: () => [['type', "सैडल बिंदु, अस्थायी"]] },
  saEigen: { text: "आइगेनसदिश रेखाएँ। उन पर हल सीधे चलते हैं: v₁ = (1, 2) के साथ बाहर, v₂ = (1, −2) के साथ भीतर।", facts: () => [["v₁, λ = 3", '(1, 2)'], ["v₂, λ = −1", '(1, −2)']] },
  saRun: { text: "(−1.2, 2.6) से हल: 0.05e^(3t)v₁ − 1.25e^(−t)v₂।", facts: run(M.SA_TAB, 'saddle', M.SA_T) },
  noField: { text: "A = [[−3, √2], [√2, −2]] का क्षेत्र।", facts: () => [['eigenvalues', ev(M.A_NO)]] },
  noFamily: { text: "हर प्रक्षेप पथ मूलबिंदु पर समाप्त होता है, v₁ की स्पर्श रेखा के साथ पहुँचता हुआ।", facts: () => [['type', "स्थायी नोड"]] },
  noEigen: { text: "λ = −1 के लिए v₁ = (1, √2), धीमी दिशा; λ = −4 के लिए v₂ = (−√2, 1), तेज़ दिशा। वे लंबवत हैं, क्योंकि A सममित है।", facts: () => [['v₁', '(1, √2)'], ['v₂', '(−√2, 1)']] },
  noRun: { text: "(−2.6, 1.2) से हल: यह अपना v₂ भाग तेज़ी से खो देता है, फिर v₁ के साथ खिसककर भीतर आता है।", facts: run(M.NO_TAB, 'node', M.NO_T) },
  parabola: { text: "T² = 4D: जहाँ आइगेनमान बराबर होते हैं। इसके नीचे वे वास्तविक हैं, ऊपर सम्मिश्र।", facts: () => [["उस पर", "λ = T/2, दो बार"]] },
  tdAxes: { text: "D = 0 सैडल बिंदुओं को बाकी से अलग करता है; T = 0 (D = 0 के ऊपर) अभिगामियों को स्रोतों से अलग करता है और केंद्रों को धारण करता है।", facts: () => [['stable', "T < 0, D > 0"]] },
  tdNow: { text: "गतिमान आव्यूह [[T/2, 1], [T²/4 − D, T/2]], जिसे इसी अनुरेख और सारणिक के लिए बनाया गया है।",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['T', ff(T)], ['D', ff(D)], ['eigenvalues', ev(M.matOf(T, D))], ['type', M.kindOf(T, D)]]; } },
  livePortrait: { text: "गतिमान आव्यूह का कला-आरेख, हर फ़्रेम में फिर से खींचा गया। लाल बिंदु समय में आगे बढ़ते हैं; नीली रेखाएँ आइगेनसदिश हैं, जब वे वास्तविक हों।",
    facts: s => { const [T, D] = M.tdAt(M.clk(s, 'trdet')); return [['type', M.kindOf(T, D)]]; } },
};
