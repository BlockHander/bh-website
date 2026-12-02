// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "चरघातांकी और लघुगणकीय फलन", sub: "गुणा करके बढ़ना",
    body: `
      <p class="lede">कुछ राशियाँ हर चरण में एक ही मात्रा जोड़ने से बढ़ती हैं। कुछ अन्य राशियाँ हर चरण में एक ही गुणक से <b>गुणा</b> होने से बढ़ती हैं। दूसरी तरह की राशि धीरे शुरू होती है और फिर हर सरल रेखा को पीछे छोड़ देती है।</p>
      <p>नीला वक्र ${tex.inline("y = 2^x")} है: दाईं ओर 1 का हर कदम ऊँचाई को दोगुना कर देता है, <i>x</i> = −2 पर ${g(M.exp2(-2))} से <i>x</i> = 3 पर ${M.exp2(3)} तक। लाल वक्र इसे उलट देता है। ${tex.inline(String.raw`y = \log_2 x`)} पूछता है कि 2 की कौन-सी घात <i>x</i> देती है, इसलिए यह ${M.exp2(3)} को वापस 3 बना देता है।</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>दोनों वक्र बिंदुदार रेखा ${tex.inline("y = x")} के आर-पार एक-दूसरे के दर्पण प्रतिबिंब हैं: एक पर बिंदु (<i>x</i>, 2<sup><i>x</i></sup>) दूसरे पर (2<sup><i>x</i></sup>, <i>x</i>) है।</p>
      <p>यह अध्याय अनुक्रमों से चरघातांकी फलनों और उनके मॉडलों तक जाता है, फिर संयोजन और प्रतिलोम के रास्ते लघुगणकों, उनसे हल होने वाले समीकरणों और उन अर्ध-लघुगणकीय आलेखों तक पहुँचता है जो चरघातांकी आँकड़ों को सीधी रेखा में बदल देते हैं। यह AP Precalculus की इकाई 2 है।</p>`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ और log₂ x, एक-दूसरे के दर्पण प्रतिबिंब",
  },
  {
    kicker: '2.1', title: "समांतर और गुणोत्तर अनुक्रम", sub: "जोड़ना, या गुणा करना",
    body: `
      <p class="lede"><b>अनुक्रम</b> एक ऐसा फलन है जिसके निविष्ट पूर्ण संख्याएँ <i>n</i> हैं। <b>समांतर</b> अनुक्रम में हर पद एक ही <b>सार्व अंतर</b> <i>d</i> जोड़ता है; <b>गुणोत्तर</b> अनुक्रम में हर पद एक ही <b>सार्व अनुपात</b> <i>r</i> से गुणा होता है।</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>नीले बिंदु ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)} हैं और लाल बिंदु ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}। दोनों ${M.A0} से शुरू होते हैं। समांतर अनुक्रम हर चरण में ${M.D} चढ़ता है; गुणोत्तर अनुक्रम हर बार और अधिक चढ़ता है, और <i>n</i> = ${M.NSEQ} तक यह आगे निकल जाता है।</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>कोई भी ज्ञात पद आरंभ बिंदु का काम कर सकता है: ${tex.inline("a_n = a_k + d(n - k)")} और ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}। <b>उदाहरण।</b> यदि ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} और ${tex.inline(`a_${k5} = ${M.arith(k5)}`)} हैं, तो अंतर ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)} है। यदि ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} और ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)} हैं, तो ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}, अतः <i>r</i> = ${M.R}।</p>
      <p>यही दोनों पैटर्न, पूर्ण चरणों की जगह हर वास्तविक निविष्ट के लिए, रैखिक और चरघातांकी फलन हैं।</p>`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "3 जोड़ें, या 1.5 से गुणा करें",
  },
  {
    kicker: '2.2', title: "रैखिक और चरघातांकी परिवर्तन", sub: "समान चरण निविष्ट पर, समान अंतर या समान अनुपात निर्गत पर",
    body: `
      <p class="lede">समान लंबाई के निविष्ट अंतरालों पर <b>रैखिक</b> फलन समान <b>अंतर</b> से बदलता है; <b>चरघातांकी</b> फलन समान <b>अनुपात</b> से बदलता है। रैखिक परिवर्तन योगात्मक होता है, चरघातांकी परिवर्तन गुणात्मक।</p>
      <p>खिड़की [<i>x</i>, <i>x</i> + ${M.DX}] को दोनों वक्रों पर सरकाएँ। ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)} पर उत्थान हमेशा ${M.D} रहता है। ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)} पर उत्थान बढ़ता जाता है, पर दोनों ऊँचाइयों का अनुपात हमेशा ${M.R} रहता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>ये रूप एक ही बात कहते हैं। ${tex.inline("f(x) = b + mx")} <i>b</i> से शुरू होकर प्रति इकाई <i>m</i> जोड़ता है; ${tex.inline("g(x) = a r^x")} <i>a</i> से शुरू होकर प्रति इकाई <i>r</i> से गुणा करता है। समांतर अनुक्रम पूर्ण संख्याओं पर रैखिक फलन हैं, और गुणोत्तर अनुक्रम चरघातांकी फलन।</p>
      <p>लंबाई 2 के अंतराल पर रैखिक फलन ${2 * M.D} जोड़ता है, जो ${M.D} का दोगुना है, जबकि चरघातांकी फलन ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)} से गुणा करता है। दो बिंदु दिए होने पर रैखिक मॉडल ${tex.inline('f(x) = y_i + m(x - x_i)')} होता है और चरघातांकी मॉडल ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}।</p>`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "अंतर 3, अनुपात 1.5",
  },
  {
    kicker: '2.3', title: "चरघातांकी फलन", sub: "a·bˣ, और b क्या तय करता है",
    body: `
      <p class="lede"><b>चरघातांकी फलन</b> का रूप ${tex.inline("f(x) = a b^x")} होता है, जिसमें प्रारंभिक मान <i>a</i> ≠ 0 और आधार <i>b</i> &gt; 0, <i>b</i> ≠ 1 है। इसका आलेख (0, <i>a</i>) से गुज़रता है।</p>
      <p>लाल वक्र ${tex.inline("y = b^x")} है, जब <i>b</i> 2 से घटकर 1 से होता हुआ ${tex.inline(String.raw`\tfrac{1}{2}`)} तक जाता है और वापस आता है। <i>a</i> &gt; 0 के लिए:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>चरघातांकी वृद्धि</b>, हमेशा बढ़ता हुआ; ${tex.inline(String.raw`x \to \infty`)} पर ${tex.inline(String.raw`f(x) \to \infty`)} और ${tex.inline(String.raw`x \to -\infty`)} पर ${tex.inline(String.raw`f(x) \to 0`)}।</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>चरघातांकी ह्रास</b>, हमेशा घटता हुआ; अंतिम व्यवहार उलट जाता है।</li>
        <li>प्रांत: सभी वास्तविक संख्याएँ। परिसर: <i>y</i> &gt; 0। रेखा <i>y</i> = 0 एक क्षैतिज अनंतस्पर्शी है।</li>
        <li>हमेशा ऊपर की ओर अवतल, कोई चरम बिंदु नहीं और कोई नति-परिवर्तन बिंदु नहीं।</li>
      </ul>
      <p><i>b</i> = 1 पर वक्र समतल रेखा <i>y</i> = 1 बन जाता है, इसीलिए 1 को आधार के रूप में नहीं लिया जाता। यदि <i>a</i> &lt; 0 हो, तो आलेख अक्ष के नीचे पलट जाता है और उसकी अवतलता उलट जाती है।</p>
      <p><b>उदाहरण।</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)}, ${M.EX3.a} से शुरू होता है और हर इकाई पर आधा हो जाता है: ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}। जैसे-जैसे <i>x</i> बढ़ता है, यह 0 के निकट पहुँचता है पर उसे कभी छूता नहीं।</p>`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "b के 1 से गुज़रने पर bˣ",
  },
  {
    kicker: '2.4', title: "चरघातांकी व्यंजकों में हेर-फेर", sub: "खिसकाना भी खींचना है",
    body: `
      <p class="lede">घातांक के नियम किसी चरघातांकी फलन को तुल्य रूपों में लिखते हैं, और हर रूप आलेख के बारे में कुछ अलग दिखाता है।</p>
      <table class="data">
        <tr><th>गुणनफल</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>घात</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>ऋणात्मक घातांक</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>परिमेय घातांक</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>गुणनफल नियम से, ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}। इसलिए ${tex.inline("y = 2^x")} को बाईं ओर <i>k</i> खिसकाने (नीला) पर ठीक वही वक्र मिलता है जो उसे ऊर्ध्वाधर दिशा में ${tex.inline('2^k')} से खींचने (लाल) पर। आकृति में <i>k</i> 0 से 2 तक बदलता है: बिंदु (${M.X4}, ${2 ** M.X4}) बाईं ओर सरककर (${M.X4} − <i>k</i>, ${2 ** M.X4}) पर पहुँचता है और ऊपर उठकर (${M.X4}, ${tex.inline('2^{1+k}')}) हो जाता है, और दोनों लाल वक्र पर आ जाते हैं।</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>किसी चरघातांकी फलन का क्षैतिज स्थानांतरण हमेशा ऊर्ध्वाधर प्रसरण होता है। अन्य नियम और भी बताते हैं: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)}, ${tex.inline('2^x')} का <i>y</i>-अक्ष में परावर्तन है, और ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}। हर चरघातांकी फलन को 1 के अतिरिक्त किसी भी धनात्मक आधार में लिखा जा सकता है, प्राकृतिक आधार <i>e</i> ≈ ${f(Math.E, 4)} सहित।</p>`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "बाईं ओर k, या 2ᵏ गुना ऊपर",
  },
  {
    kicker: '2.5', title: "चरघातांकी मॉडल", sub: "स्थिर प्रतिशत परिवर्तन",
    body: `
      <p class="lede">चरघातांकी मॉडल उस राशि पर बैठता है जो समान समय में एक ही <b>अनुपात</b> से बदलती है: कोई जनसंख्या, कोई निवेश, कोई रेडियोधर्मी नमूना।</p>
      <p>कार्बन-14 की <b>अर्ध-आयु</b> ${M.HALF.toLocaleString('en-US')} वर्ष है: हर ${M.HALF.toLocaleString('en-US')} वर्ष में बचे हुए का आधा क्षय हो जाता है। <i>t</i> को वर्षों में लेने पर शेष प्रतिशत है</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>प्रति-इकाई रूप में लिखने पर वार्षिक गुणक मिलता है: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}। जिस नमूने में ${M.LEFT5}% बचा हो, वह लगभग ${Math.round(M.AGE5).toLocaleString('en-US')} वर्ष पुराना है, यानी एक और दो अर्ध-आयु के बीच (2.13 में दिखाया गया है कि <i>t</i> कैसे हल करें)।</p>
      <p>संदर्भ से अन्य रूप मिलते हैं:</p>
      <ul class="rules">
        <li><b>प्रतिशत दर</b> <i>r</i>: ${tex.inline("f(t) = a(1 + r)^t")} (वृद्धि) या ${tex.inline("a(1 - r)^t")} (ह्रास)।</li>
        <li><b>चक्रवृद्धि</b> साल में <i>n</i> बार: ${M.RATE5 * 100}% मासिक पर ${M.YRS5} वर्ष के लिए $${M.P5.toLocaleString('en-US')} बढ़कर ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)} होता है; सतत चक्रवृद्धि पर ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}।</li>
        <li><b>दो बिंदु</b> मॉडल ${tex.inline("y = y_i\\, b^{\\,x - x_i}")} तय कर देते हैं। ${M.TWO5[0][1].toLocaleString('en-US')} की एक काल्पनिक बस्ती जो ${M.TWO5[1][0]} वर्ष में ${M.TWO5[1][1].toLocaleString('en-US')} हो जाती है, उसमें ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)} होता है: प्रति वर्ष ${f((M.B5 - 1) * 100)}% वृद्धि।</li>
        <li><b>आँकड़े</b>: कैलकुलेटर पर चरघातांकी समाश्रयण वे <i>a</i> और <i>b</i> खोजता है जो प्रकीर्ण आलेख में सबसे अच्छा बैठते हैं।</li>
      </ul>
      <p>मॉडल उतना ही अच्छा होता है जितनी उसकी मान्यताएँ: वह आँकड़ों के बाहर बैठना बंद कर सकता है, या तब जब कोई वास्तविक सीमा (भोजन, स्थान) आ जाए।</p>`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "कार्बन-14, हर 5730 वर्ष में आधा",
  },
  {
    kicker: '2.6', title: "मॉडल चुनना: अवशिष्ट", sub: "मॉडल ने क्या छोड़ दिया",
    body: `
      <p class="lede"><b>अवशिष्ट</b> वास्तविक मान में से मॉडल द्वारा अनुमानित मान घटाने पर मिलता है। मॉडल तब उपयुक्त होता है जब उसके <b>अवशिष्ट आलेख</b> में कोई पैटर्न न दिखे।</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>गणनाएँ काल्पनिक हैं: हर घंटे गिनी गई एक जीवाणु संवर्धन की संख्या। उन पर दो मॉडल बैठाए गए हैं: न्यूनतम वर्ग रेखा ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)} (नीला) और चरघातांकी ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} (लाल)।</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("रैखिक अवशिष्ट", M.RES_LIN, r => f(r, 0))}
        ${tr("चरघातांकी अवशिष्ट", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>रेखा के अवशिष्ट धनात्मक, ऋणात्मक, फिर दोबारा धनात्मक चलते हैं: U आकार, यानी वक्रता का वह चिह्न जिसे रेखा नहीं पकड़ सकती। चरघातांकी के अवशिष्ट 0 के ऊपर-नीचे बिना किसी पैटर्न के बिखरे हैं, इसलिए चरघातांकी मॉडल बेहतर विकल्प है।</p>
      <p>चिह्न सीधे पढ़ा जाता है: धनात्मक अवशिष्ट का अर्थ है कि मॉडल वहाँ <b>कम आँकता</b> है, ऋणात्मक का अर्थ है कि वह <b>अधिक आँकता</b> है। घंटा 3 पर रेखा ${f(M.linHat(3), 0)} अनुमान लगाती है जबकि वास्तविक ${M.COUNTS[3]} है, यानी ${f(-M.RES_LIN[3], 0)} का अधिक आकलन।</p>`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "दो मॉडल, दो अवशिष्ट आलेख",
  },
  {
    kicker: '2.7', title: "फलनों का संयोजन", sub: "एक फलन का निर्गत, अगले का निविष्ट",
    body: `
      <p class="lede"><b>संयोजन</b> ${tex.inline('f(g(x))')}, जिसे ${tex.inline(String.raw`(f \circ g)(x)`)} भी लिखा जाता है, पहले <i>g</i> और फिर उसके परिणाम पर <i>f</i> लगाता है।</p>
      <p>यहाँ ${tex.inline("g(x) = x - 1")} और ${tex.inline("f(x) = 2^x")} हैं। बिंदुओं का अनुसरण नीचे की ओर करें: ऊपर की रेखा पर <i>x</i>, फिर <i>g</i>(<i>x</i>), यानी एक कम, फिर 2 की वह घात।</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>अतः ${tex.inline("f(g(x)) = 2^{x-1}")}। दूसरा क्रम एक अलग फलन है: ${tex.inline("g(f(x)) = 2^x - 1")}, और ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}, न कि ${M.f7(M.g7(M.X7))}। सामान्यतः ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}।</p>
      <ul class="rules">
        <li>${tex.inline('f(g(x))')} का प्रांत <i>g</i> के उन निविष्टों का समुच्चय है जिनके निर्गत <i>f</i> के प्रांत में हों।</li>
        <li><b>तत्समक फलन</b> ${tex.inline("I(x) = x")} कुछ नहीं बदलता: ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}।</li>
        <li>रूपांतरण संयोजन ही हैं: ${tex.inline('f(x - 1)')} निविष्ट के योगात्मक विस्थापन के साथ <i>f</i> का संयोजन है, ${tex.inline('3f(x)')} <i>f</i> के बाद 3 से गुणा का संयोजन है।</li>
        <li>किसी फलन का <b>वियोजन</b> उन खंडों को खोजता है जिन्हें संयोजित करना है: ${tex.inline("h(x) = (x^2 + 1)^3")}, ${tex.inline("g(x) = x^2 + 1")} और ${tex.inline("f(x) = x^3")} के साथ ${tex.inline('f(g(x))')} है।</li>
      </ul>
      <p>संयोजन सारणियों या आलेखों से भी पढ़े जा सकते हैं: <i>g</i>(<i>x</i>) खोजें, फिर उस मान को <i>f</i> के निविष्ट के रूप में देखें।</p>`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x, फिर x − 1, फिर 2 की वह घात",
  },
  {
    kicker: '2.8', title: "प्रतिलोम फलन", sub: "किसी फलन को पलटना",
    body: `
      <p class="lede">किसी फलन का <b>प्रतिलोम</b> ${tex.inline('f^{-1}')} उसे उलट देता है: यदि ${tex.inline("f(a) = b")} तो ${tex.inline("f^{-1}(b) = a")}, और ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}।</p>
      <p>निविष्ट और निर्गत की अदला-बदली आलेख को ${tex.inline("y = x")} के आर-पार परावर्तित करती है: <i>f</i> पर बिंदु (<i>a</i>, <i>b</i>) ${tex.inline('f^{-1}')} पर (<i>b</i>, <i>a</i>) बन जाता है। <i>f</i> का प्रांत ${tex.inline('f^{-1}')} का परिसर बन जाता है, और परिसर उसका प्रांत।</p>
      <p>प्रतिलोम फलन तभी होता है जब <i>f</i> <b>एकैकी</b> हो: हर निर्गत केवल एक निविष्ट से आए। नीली रेखा ${tex.inline("y = c")} पूरे परवलय ${tex.inline("y = x^2")} को ${tex.inline(String.raw`x = \pm\sqrt{c}`)} पर दो बार काटती है, इसलिए ${tex.inline('x^2')} का सभी वास्तविक संख्याओं पर कोई प्रतिलोम नहीं है। <b>प्रांत को सीमित करने</b> पर <i>x</i> ≥ 0 में वह आधा भाग बचता है जहाँ वह एकैकी है, और वहाँ प्रतिलोम ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)} (लाल) है।</p>
      <p><b>प्रतिलोम खोजना।</b> ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)} लिखें, <i>x</i> और <i>y</i> की अदला-बदली करें, और <i>y</i> के लिए हल करें:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>जाँच: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} और ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}। प्रतिलोम <i>f</i> को चरण-दर-चरण उलटे क्रम में पलटता है: ${-M.LIN8.b} जोड़ें, फिर ${M.LIN8.m} से भाग दें।</p>`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² (x ≥ 0 पर) और उसका दर्पण प्रतिबिंब √x",
  },
  {
    kicker: '2.9', title: "लघुगणकीय व्यंजक", sub: "वह घातांक जो पूछा गया है",
    body: `
      <p class="lede"><b>लघुगणक</b> ${tex.inline(String.raw`\log_b c`)} वह घातांक <i>a</i> है जो आधार <i>b</i> को <i>c</i> बना देता है, <i>b</i> &gt; 0, <i>b</i> ≠ 1 और <i>c</i> &gt; 0 के लिए:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>व्यंजक</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>क्योंकि</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>मान</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>दो आधारों के अपने नाम हैं: <b>साधारण लघुगणक</b> ${tex.inline(String.raw`\log x`)} का आधार 10 है, और <b>प्राकृतिक लघुगणक</b> ${tex.inline(String.raw`\ln x`)} का आधार <i>e</i> है। हमेशा ${tex.inline(String.raw`\log_b 1 = 0`)} और ${tex.inline(String.raw`\log_b b = 1`)}।</p>
      <p>आकृति में मान ${tex.inline("c = 10^u")} <b>लघुगणकीय पैमाने</b> (लाल) पर रखे गए हैं, अपने घातांकों ${tex.inline(String.raw`u = \log_{10} c`)} (नीला) के नीचे। पैमाने पर समान लंबाइयाँ समान अनुपात होती हैं: 1 से 10, 10 से 100 और 100 से 1000 तक की दूरी समान है। इसी तरह लघुगणकीय पैमाना बहुत भिन्न आकार के मानों को एक रेखा पर समेट लेता है।</p>
      <p>अनुमान पास की घातों से मिलते हैं: ${M.EST9} 10 और 100 के बीच है, इसलिए ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} 1 और 2 के बीच है; यह ${f(Math.log10(M.EST9), 3)} है।</p>`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "लघुगणकीय पैमाने पर घातांक",
  },
  {
    kicker: '2.10', title: "चरघातांकी फलनों के प्रतिलोम", sub: "लघुगणक bˣ को पलट देता है",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} एकैकी है, इसलिए उसका प्रतिलोम है, और वह प्रतिलोम लघुगणक ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)} है।</p>
      <p>${tex.inline("y = 2^x")} की सारणी की हर पंक्ति की अदला-बदली करें तो ${tex.inline(String.raw`y = \log_2 x`)} की सारणी बन जाती है। आकृति में लाल बिंदु ठीक यही करते हैं: हर (<i>x</i>, 2<sup><i>x</i></sup>) ${tex.inline("y = x")} के आर-पार उड़कर (2<sup><i>x</i></sup>, <i>x</i>) पर पहुँचता है।</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>इस तरह दोनों फलन अपनी विशेषताएँ आपस में बदल लेते हैं। ${tex.inline('b^x')} का प्रांत सभी वास्तविक संख्याएँ, परिसर <i>y</i> &gt; 0 और क्षैतिज अनंतस्पर्शी <i>y</i> = 0 है; ${tex.inline(String.raw`\log_b x`)} का प्रांत <i>x</i> &gt; 0, परिसर सभी वास्तविक संख्याएँ और ऊर्ध्वाधर अनंतस्पर्शी <i>x</i> = 0 है। हर एक दूसरे को पलट देता है:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>आधार <i>e</i> के लिए ${tex.inline('e^x')} और ${tex.inline(String.raw`\ln x`)} प्रतिलोम हैं: ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} और ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}।</p>`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "2ˣ की हर पंक्ति, अदला-बदली के बाद",
  },
  {
    kicker: '2.11', title: "लघुगणकीय फलन", sub: "निविष्ट को गुणा करें, निर्गत में जोड़ें",
    body: `
      <p class="lede"><b>लघुगणकीय फलन</b> का रूप ${tex.inline(String.raw`f(x) = a \log_b x`)} होता है, जिसमें <i>a</i> ≠ 0, <i>b</i> &gt; 0 और <i>b</i> ≠ 1 है। यह गुणात्मक परिवर्तन को योगात्मक परिवर्तन में बदल देता है।</p>
      <p>${tex.inline(String.raw`y = \log_2 x`)} पर निविष्ट के हर दोगुना होने पर निर्गत में 1 जुड़ता है: नीली सीढ़ी (1, 0) से (2, 1), (4, 2), (8, 3), (16, 4) तक चलती है। समान <b>अनुपात</b> वाले निविष्ट अंतरालों पर निर्गत समान <b>अंतर</b> से बदलते हैं: ठीक चरघातांकी का उलटा।</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p><i>a</i> &gt; 0 और <i>b</i> &gt; 1 के लिए:</p>
      <ul class="rules">
        <li>प्रांत <i>x</i> &gt; 0, परिसर सभी वास्तविक संख्याएँ; <i>x</i>-अंतःखंड (1, 0) है।</li>
        <li><i>y</i>-अक्ष एक ऊर्ध्वाधर अनंतस्पर्शी है: ${tex.inline(String.raw`x \to 0^+`)} पर ${tex.inline(String.raw`\log_b x \to -\infty`)}।</li>
        <li>हमेशा बढ़ता हुआ और हमेशा नीचे की ओर अवतल; ${tex.inline(String.raw`x \to \infty`)} पर ${tex.inline(String.raw`\log_b x \to \infty`)}, पर <i>x</i> की किसी भी धनात्मक घात से अधिक धीरे।</li>
        <li>कोई चरम बिंदु और कोई नति-परिवर्तन बिंदु नहीं। 0 &lt; <i>b</i> &lt; 1 के लिए यह हमेशा घटता है (और ऊपर की ओर अवतल होता है)।</li>
      </ul>
      <p>इसकी धीमी गति एक विशेषता है: निविष्ट के हर बार दोगुना होने पर निर्गत 1 बढ़ता है, इसलिए ${tex.inline(String.raw`\log_2 x`)} केवल <i>x</i> = ${2 ** 10} पर 10 तक पहुँचता है।</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "x को दोगुना करें, y में 1 जोड़ें",
  },
  {
    kicker: '2.12', title: "लघुगणकों में हेर-फेर", sub: "खींचना भी खिसकाना है",
    body: `
      <p class="lede">घातांक के हर नियम का एक लघुगणकीय जोड़ीदार है, क्योंकि लघुगणक एक घातांक है।</p>
      <table class="data">
        <tr><th>गुणनफल</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>भागफल</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>घात</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>आधार परिवर्तन</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>गुणनफल नियम से, ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}। ${tex.inline(String.raw`y = \log_2 x`)} को <i>y</i>-अक्ष की ओर गुणक 1/<i>k</i> से दबाने (नीला) पर वही वक्र मिलता है जो उसे ${tex.inline(String.raw`\log_2 k`)} से ऊपर उठाने (लाल) पर। जैसे-जैसे <i>k</i> 1 से 4 तक बढ़ता है, बिंदु (${M.X12}, 1) भीतर की ओर (${M.X12}/<i>k</i>, 1) तक आता है और ऊपर (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}) तक जाता है, दोनों लाल वक्र पर।</p>
      <p>अतः लघुगणक का क्षैतिज प्रसरण एक ऊर्ध्वाधर स्थानांतरण है, जो 2.4 का जोड़ीदार है। घात नियम ${tex.inline(String.raw`\log_b x^n`)} को <i>n</i> से ऊर्ध्वाधर प्रसरण बनाता है, और ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} को <i>x</i>-अक्ष में परावर्तन।</p>
      <p><b>उदाहरण।</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}; ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}; और आधार परिवर्तन से, ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}। हर लघुगणकीय फलन ${tex.inline(String.raw`\ln x`)} का एक अचर गुणज है।</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "1/k से भीतर, या log₂ k से ऊपर",
  },
  {
    kicker: '2.13', title: "चरघातांकी और लघुगणकीय समीकरण तथा असमिकाएँ", sub: "पलटें, फिर जाँचें",
    body: `
      <p class="lede">चरघातांकी समीकरण हल करने के लिए घात को अलग करें और लघुगणक लें; लघुगणकीय समीकरण हल करने के लिए लघुगणक को अलग करें और चरघातांकी रूप में लिखें। प्रतिलोम फलन को पलट देता है।</p>
      <p>आकृति ${tex.inline(`${M.A13} \\cdot 2^x = c`)} को हर स्तर <i>c</i> के लिए एक साथ हल करती है: वक्र नीली रेखा को ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)} पर काटता है। ${tex.inline(`c = ${M.LEVEL13}`)} पर:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p><b>असमिका</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} को केवल दिशा चाहिए: ${tex.inline('2^x')} बढ़ता हुआ है, इसलिए यह <i>x</i> &gt; ${M.solve13(M.LEVEL13)} के लिए सत्य है, अक्ष का लाल खंड। घटता हुआ फलन (0 और 1 के बीच का आधार) असमिका को उलट देता है।</p>
      <p><b>आधार <i>e</i> के साथ।</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} से ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)} मिलता है, इसलिए ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}।</p>
      <p><b>एक लघुगणकीय समीकरण।</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} मिलकर ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)} देता है, इसलिए ${tex.inline("x^2 - 2x = 8")} और <i>x</i> = 4 या <i>x</i> = −2। पर −2, ${tex.inline(String.raw`\log_2 x`)} के प्रांत से बाहर है: यह <b>अप्रासंगिक</b> है। एकमात्र हल <i>x</i> = 4 है। हल को हमेशा मूल समीकरण में जाँचें।</p>
      <p>यही चरण प्रतिलोम भी खोजते हैं: ${tex.inline(`y = ${M.A13} \\cdot 2^x`)} का ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)} है।</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "जहाँ 3 · 2ˣ एक स्तर से मिलता है",
  },
  {
    kicker: '2.14', title: "लघुगणकीय मॉडल", sub: "शुरू में तेज़ लाभ, फिर धीमे",
    body: `
      <p class="lede">लघुगणकीय मॉडल ${tex.inline(String.raw`y = a + b\ln x`)} उस राशि पर बैठता है जो शुरू में तेज़ी से और फिर और भी धीरे बढ़ती है, या जहाँ निविष्ट के समान <b>अनुपात</b> निर्गत में समान <b>अंतर</b> देते हैं।</p>
      <p>आँकड़े काल्पनिक हैं: एक टाइपिस्ट की गति, शब्द प्रति मिनट में, अभ्यास के हर सप्ताह के बाद। लघुगणकीय समाश्रयण देता है</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>सप्ताहों के हर दोगुना होने पर शब्द प्रति मिनट में ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} जुड़ता है: सप्ताह 1 से 2 में उतना ही जितना सप्ताह 4 से 8 में। सप्ताह 10 पर अनुमान ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)} है, जो आँकड़ों के परे <b>बहिर्वेशन</b> है, जिस पर कम भरोसा करना चाहिए।</p>
      <p>लघुगणकीय पैमाने कई वास्तविक राशियाँ मापते हैं, क्योंकि मान 10 की कई घातों में फैले होते हैं:</p>
      <ul class="rules">
        <li>डेसिबल में <b>ध्वनि स्तर</b>: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}। तीव्रता दोगुनी करने पर ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB जुड़ता है; 10 से गुणा करने पर 10 dB जुड़ता है।</li>
        <li><b>अम्लता</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}। ${tex.inline("[\\text{H}^+] = 10^{-3}")} वाले विलयन का pH 3 है; सांद्रता दस गुनी होने पर pH 1 घट जाता है।</li>
      </ul>
      <p>लघुगणकीय और चरघातांकी मॉडल एक-दूसरे के प्रतिलोम हैं: यदि <i>y</i> अपने <i>x</i> के साथ चरघातांकी रूप से बढ़ता है, तो <i>x</i> अपने <i>y</i> के साथ लघुगणकीय रूप से बढ़ता है।</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "टाइपिंग गति बनाम अभ्यास के सप्ताह",
  },
  {
    kicker: '2.15', title: "अर्ध-लघुगणकीय आलेख", sub: "चरघातांकी आँकड़े, सीधे किए हुए",
    body: `
      <p class="lede"><b>अर्ध-लघुगणकीय आलेख</b> में <i>x</i>-अक्ष रैखिक रहता है और <i>y</i> को लघुगणकीय पैमाने पर रखा जाता है। उस पर चरघातांकी आँकड़े एक सीधी रेखा पर आ जाते हैं।</p>
      <p>चरघातांकी मॉडल ${tex.inline("y = a b^x")} का लघुगणक लें:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>यह ${tex.inline(String.raw`\log_{10} y`)} में एक रेखा है, जिसकी ढाल ${tex.inline(String.raw`\log_{10} b`)} और ऊर्ध्वाधर अंतःखंड ${tex.inline(String.raw`\log_{10} a`)} है। कोई भी आधार <i>n</i> &gt; 1 इसी तरह काम करता है।</p>
      <p>2.6 की जीवाणु संख्याएँ (काल्पनिक) साधारण कागज़ पर ऊपर की ओर मुड़ती हैं और अर्ध-लघुगणकीय कागज़ पर एक रेखा में आ जाती हैं। उनकी सबसे उपयुक्त रेखा ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)} है, इसलिए</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>मॉडल ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} है: हर घंटे लगभग ${f((X.b - 1) * 100, 0)}% अधिक जीवाणु।</p>
      <p>अर्ध-लघुगणकीय आलेख एक औज़ार के साथ-साथ एक परीक्षण भी है: जो आँकड़े एक रेखा में आ जाएँ वे चरघातांकी हैं; जो फिर भी मुड़े रहें वे नहीं हैं, और उन्हें किसी दूसरे मॉडल की ज़रूरत है।</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "दो तरह के कागज़ पर वही संख्याएँ",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ: हर x के लिए धनात्मक, x = 0 पर 1, और दाईं ओर 1 के हर कदम पर दोगुना।", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x, 2 की वह घात जो x देती है। केवल x > 0 के लिए परिभाषित; यह (1, 0) और (2, 1) से गुज़रता है।", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "y = x में परावर्तन हर बिंदु के निर्देशांकों की अदला-बदली करता है, इसलिए यह किसी फलन के आलेख को उसके प्रतिलोम के आलेख में बदल देता है।", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "y = 2ˣ पर एक बिंदु और y = log₂ x पर उसका दर्पण प्रतिबिंब। धूसर जोड़ने वाली रेखा y = x को समकोण पर काटती है।", facts: st => { const u = M.open(s(st, 'open')); return [["2ˣ पर", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["log₂ x पर", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `एक समांतर अनुक्रम: ${M.A0} से शुरू करें, ${M.D} जोड़ें। इसके बिंदु एक रेखा पर हैं।`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `एक गुणोत्तर अनुक्रम: ${M.G0} से शुरू करें, ${M.R} से गुणा करें। हर उत्थान पिछले का ${M.R} गुना है।`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "n से n + 1 तक एक कदम। नीला उत्थान हमेशा समान रहता है; लाल उत्थान बढ़ता जाता है, पर हमेशा उसी गुणक से।", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: परिवर्तन की स्थिर दर, ${M.D} प्रति इकाई।`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: स्थिर अनुपात, ×${M.R} प्रति इकाई। इसकी परिवर्तन दर बढ़ती ही जाती है।`, facts: () => [["अनुपात प्रति इकाई", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "चौड़ाई 1 का एक अंतराल, सरकता हुआ। वह जहाँ भी हो, रेखा उतना ही चढ़ती है और चरघातांकी फलन उसी गुणक से बढ़ता है।", facts: st => { const x = M.win(s(st, 'lin')); return [["f में परिवर्तन", `+${f(M.lin(x + 1) - M.lin(x))}`], ["g में परिवर्तन", `+${f(M.expo(x + 1) - M.expo(x))}`], ["g का अनुपात", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ और y = (1/2)ˣ = 2⁻ˣ: वृद्धि और ह्रास, हर एक दूसरे का y-अक्ष में परावर्तन।", facts: () => [["x = 3 पर 2ˣ", '8'], ["x = 3 पर (1/2)ˣ", '0.125']] },
  expLive: { text: "b बदलने पर y = bˣ। 1 से ऊपर यह बढ़ता है, 1 से नीचे घटता है, और ठीक 1 पर यह अचर 1 है।", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "हर bˣ, x = 0 पर 1 है, क्योंकि b⁰ = 1। a · bˣ के लिए अंतःखंड a है।", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "बिंदु (1, 2) से गुज़रता y = 2ˣ।", facts: () => [["x = 1 पर", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ, जो गुणनफल नियम से 2ᵏ · 2ˣ के बराबर है।", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "नीला कदम k से बाईं ओर खिसकाता है; लाल 2ᵏ से ऊपर खींचता है। दोनों उसी नए वक्र पर पहुँचते हैं।", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["ऊपर ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): t वर्ष बाद बचे कार्बन-14 का प्रतिशत।`, facts: () => [['C(0)', `${M.C0}%`], ["वार्षिक गुणक", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `1, 2 और 3 अर्ध-आयु (${M.HALF}, ${2 * M.HALF} और ${3 * M.HALF} वर्ष) बाद 50%, 25% और 12.5% बचता है।`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "उम्र बढ़ता एक नमूना। बचा हुआ प्रतिशत मापकर और C(t) को t के लिए हल करके उसकी आयु मिलती है।", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "एक जीवाणु संवर्धन की काल्पनिक संख्याएँ, छह घंटे तक हर घंटे एक बार।", facts: () => [["घंटा 0", `${M.COUNTS[0]}`], ["घंटा 6", `${M.COUNTS[6]}`]] },
  residLin: { text: `न्यूनतम वर्ग रेखा ŷ = ${f(L.a)} + ${f(L.b)}x। यह आँकड़ों का मोड़ नहीं पकड़ पाती।`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `चरघातांकी समाश्रयण ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ।`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "रेखा के अवशिष्ट: सिरों पर धनात्मक और बीच में ऋणात्मक। पैटर्न का अर्थ है कि बेहतर मॉडल मौजूद है।", facts: () => [["घंटा 3", f(M.RES_LIN[3], 1)], ["घंटा 6", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "चरघातांकी के अवशिष्ट, दस गुना महीन पैमाने पर: छोटे और बिना पैटर्न के। यह मॉडल उपयुक्त है।", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "ऊपर की रेखा पर निविष्ट।", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1, पहले लगाया गया: हर निविष्ट 1 बाईं ओर खिसकता है।", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u, g के निर्गत पर लगाया गया। साथ मिलकर, f(g(x)) = 2^(x − 1)।", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x², जिसका प्रांत x ≥ 0 तक सीमित है: अब हर निर्गत एक ही निविष्ट से आता है।", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "परवलय का बायाँ आधा भाग। इसके साथ हर धनात्मक ऊँचाई दो निविष्टों, x और −x, से आती है, और कोई प्रतिलोम नहीं है।", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x: सीमित परवलय का y = x में परावर्तन।", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "क्षैतिज रेखा y = c, y = x² से x = ±√c पर मिलती है: दो निविष्ट, एक निर्गत।", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x, और f पर (√c, c) से f⁻¹ पर (c, √c) तक जोड़ने वाली रेखा: वही जोड़ी, निर्देशांकों की अदला-बदली के साथ।", facts: st => { const c = M.c8(s(st, 'inv')); return [["f पर", `(${f(Math.sqrt(c))}, ${f(c)})`], ["f⁻¹ पर", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "घातांक रेखा: log₁₀ c, 0 से 3 तक, समान दूरी पर।", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "एक लघुगणकीय पैमाना: 1 से 10, 10 से 100 और 100 से 1000 समान लंबाई लेते हैं, और 2 रास्ते के log₁₀ 2 ≈ 0.301 भाग पर स्थित है।", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "लघुगणकीय पैमाने पर एक मान c और उसके ऊपर उसका घातांक: c = 10^u ठीक तब जब u = log₁₀ c।", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ। क्षैतिज अनंतस्पर्शी y = 0, प्रतिलोम का ऊर्ध्वाधर अनंतस्पर्शी x = 0 बन जाता है।", facts: () => [['domain', "सभी वास्तविक संख्याएँ"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x, 2ˣ का प्रतिलोम।", facts: () => [['domain', "x > 0"], ['range', "सभी वास्तविक संख्याएँ"]] },
  swapMirror: { text: "x और y की अदला-बदली हर बिंदु का y = x में परावर्तन करती है।", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "2ˣ की सारणी की पंक्तियाँ। हर जोड़ी की अदला-बदली बिंदु को y = log₂ x पर पहुँचा देती है।", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x: बढ़ता हुआ, नीचे की ओर अवतल, ऊपर से असीमित, पर बहुत धीमा।", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "y-अक्ष, x = 0। x → 0⁺ पर log₂ x → −∞; फलन x ≤ 0 के लिए परिभाषित नहीं है।", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "निविष्ट 1 से 16 तक दोगुना होता है और निर्गत हर बार 1 बढ़ता है: निविष्ट में गुणात्मक परिवर्तन, निर्गत में योगात्मक परिवर्तन।", facts: () => [["निविष्ट में अनुपात", '× 2'], ["निर्गत में अंतर", '+ 1']] },
  logDot: { text: "x = 2^u पर एक बिंदु: उसकी ऊँचाई u है।", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "(2, 1) से गुज़रता y = log₂ x।", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x, गुणनफल नियम से।", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "नीला कदम y-अक्ष की ओर 1/k से दबाता है; लाल log₂ k से ऊपर उठाता है। दोनों नए वक्र पर पहुँचते हैं।", facts: st => { const k = M.k12(s(st, 'lshift')); return [["भीतर की ओर", `x = ${f(M.X12 / k)}`], ["ऊपर", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: हमेशा बढ़ता हुआ, इसलिए हर धनात्मक स्तर ठीक एक बार पाया जाता है।`, facts: () => [["x = 0 पर y", `${M.A13}`]] },
  solveLevel: { text: "स्तर y = c: समीकरण का दायाँ पक्ष।", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `प्रतिच्छेदन: 3 · 2ˣ = c ठीक तब जब x = log₂(c/3)।`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "जहाँ वक्र स्तर से ऊपर है: 3 · 2ˣ > c का हल समुच्चय, प्रतिच्छेदन के दाईं ओर का एक अंतराल।", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "काल्पनिक: अभ्यास के 8 सप्ताहों में से हर एक के बाद एक टाइपिस्ट की गति।", facts: () => [["सप्ताह 1", `${M.WPM[0]} wpm`], ["सप्ताह 8", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `लघुगणकीय समाश्रयण: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x। x के हर दोगुना होने पर समान मात्रा जुड़ती है।`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "सप्ताह x पर मॉडल का पूर्वानुमान।", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "साधारण अक्षों पर संख्याएँ, चरघातांकी मॉडल के साथ: ऊपर की ओर मुड़ता एक वक्र।", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "वही संख्याएँ, ऊर्ध्वाधर अक्ष लघुगणकीय पैमाने पर: 10, 100, 1000 समान दूरी पर।", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "अर्ध-लघुगणकीय कागज़ पर मॉडल एक सीधी रेखा है: ढाल log₁₀ b, अंतःखंड log₁₀ a।", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "मॉडल का एक क्षण, दोनों आलेखों पर बनाया हुआ।", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
