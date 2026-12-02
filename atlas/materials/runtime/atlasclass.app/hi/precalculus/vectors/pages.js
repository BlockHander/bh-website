// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const n = (x, d = 3) => String(+x.toFixed(d));                                                    // a number inside LaTeX
const vec = v => `⟨${g(v[0])}, ${g(v[1])}⟩`;
const mt = A => String.raw`\begin{bmatrix} ${n(A[0][0])} & ${n(A[0][1])} \\ ${n(A[1][0])} & ${n(A[1][1])} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${n(v[0])} \\ ${n(v[1])} \end{bmatrix}`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

// worked numbers
const DXR = M.avg(M.mx, M.R_A, M.R_B), DYR = M.avg(M.my, M.R_A, M.R_B);
const DXR2 = M.avg(M.mx, M.R_A2, M.R_B2), DYR2 = M.avg(M.my, M.R_A2, M.R_B2);
const SEGD = [M.SEG.B[0] - M.SEG.A[0], M.SEG.B[1] - M.SEG.A[1]];
const UV = M.VW, UMV = [M.VU[0] - M.VV[0], M.VU[1] - M.VV[1]], PQ = [M.P_TO[0] - M.P_FROM[0], M.P_TO[1] - M.P_FROM[1]];
const PA = M.vp(M.V_A), PB = M.vp(M.V_B), DP = [PB[0] - PA[0], PB[1] - PA[1]], AVV = M.scale(1 / (M.V_B - M.V_A), DP);
const DA = M.det(M.MA), ADJ = [[M.MA[1][1], -M.MA[0][1]], [-M.MA[1][0], M.MA[0][0]]];
const S1 = M.stateN(1), S2 = M.stateN(2), S3 = M.stateN(3);

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "प्राचल, सदिश और आव्यूह", sub: "गति, दिशा और रूपांतरण",
    body: `
      <p class="lede">अब तक हर फलन एक निविष्ट लेता था और एक निर्गत देता था। यह अध्याय उन चीज़ों का वर्णन करता है जो चलती हैं और जिन्हें चलाया जाता है: पथ पर चलता एक बिंदु, लंबाई और दिशा वाला एक तीर, संख्याओं का एक ग्रिड जो पूरे तल को घुमाता या खींचता है।</p>
      <p>इकाई 4 AP Precalculus पाठ्यक्रम का भाग है, पर AP परीक्षा में इसका मूल्यांकन नहीं होता।</p>
      <p>आकृति में बिंदु आठ के आकार में चलता है। इसकी स्थिति समय के दो फलनों की जोड़ी है, ${tex.inline(String.raw`x = 3\sin t`)} और ${tex.inline(String.raw`y = 2\sin 2t`)}, और नीला तीर दिखाता है कि वह हर क्षण किस ओर जा रहा है। <i>y</i> बनाम <i>x</i> का आलेख यह वक्र कभी नहीं खींच सकता: यह मूलबिंदु पर स्वयं को काटता है।</p>
      <p>तीन औज़ार अध्याय को आगे ले जाते हैं: <b>प्राचलिक फलन</b> (बिंदु के निर्देशांक, हर एक प्राचल <i>t</i> का फलन), <b>सदिश</b> (परिमाण और दिशा वाली राशियाँ) और <b>आव्यूह</b> (संख्याओं के विन्यास जो सदिशों पर काम करते हैं)। रास्ते में वे वक्र आते हैं जिन्हें <i>x</i> और <i>y</i> के समीकरण किसी एक के लिए हल किए बिना खींचते हैं: वृत्त, दीर्घवृत्त, परवलय और अतिपरवलय।</p>`,
    cam: cam('open', 14.5, { az: -10, el: 6 }), lit: 'oPoint', look: {}, scene: 'open',
    fig: "एक पथ, और जिस ओर वह जाता है",
  },
  {
    kicker: '4.1', title: "प्राचलिक फलन", sub: "t के हर मान के लिए एक बिंदु",
    body: `
      <p class="lede"><b>प्राचलिक फलन</b> किसी बिंदु के दोनों निर्देशांक एक तीसरे चर, प्राचल <i>t</i>, के पदों में देता है: ${tex.inline(String.raw`f(t) = (x(t), y(t))`)}। जैसे-जैसे <i>t</i> किसी अंतराल में चलता है, बिंदु एक वक्र बनाता है, एक दिशा में।</p>
      <p>${tex.inline(String.raw`${M.PT0} \le t \le ${M.PT1}`)} के लिए ${tex.inline(String.raw`x(t) = t^2 - 1`)} और ${tex.inline(String.raw`y(t) = 2t`)} लें। मानों की सारणी बिंदु देती है; <i>t</i> के क्रम में जोड़ने पर वे वक्र देते हैं:</p>
      ${rows(["<i>t</i>", ...M.P_T.map(t => g(t))], [["<i>x</i>(<i>t</i>)", ...M.P_T.map(t => g(M.px(t)))], ["<i>y</i>(<i>t</i>)", ...M.P_T.map(t => g(M.py(t)))]])}
      <p>बिंदु (${g(M.px(M.PT0))}, ${g(M.py(M.PT0))}) से शुरू होता है, <i>t</i> = 0 पर बाईं ओर और ऊपर (${g(M.px(0))}, 0) तक जाता है, फिर दाईं ओर और ऊपर (${g(M.px(M.PT1))}, ${g(M.py(M.PT1))}) तक। वक्र पर शंकु उस दिशा को दर्ज करते हैं, जो अकेला वक्र नहीं करता।</p>
      <p>यह वक्र <i>x</i> के किसी फलन का आलेख नहीं है: <i>x</i> = ${g(M.px(2))} पर दो बिंदु हैं, ${g(M.py(-2))} और ${g(M.py(2))}। प्राचलिक वक्र को ऐसा करने की छूट है। <b>प्राचल का विलोपन</b> <i>x</i> और <i>y</i> में एक समीकरण वापस देता है: ${tex.inline(String.raw`t = y/2`)} से,</p>
      <div class="eq">${tex(String.raw`x = \left(\frac{y}{2}\right)^2 - 1 = \frac{y^2}{4} - 1`)}</div>
      <p>वह समीकरण बिंदुओं को रखता है पर समय खो देता है: वह अब नहीं बताता कि बिंदु <i>t</i> = 1 पर कहाँ है, या वह किस ओर जाता है।</p>`,
    cam: cam('param', 14, { az: -8 }), lit: 'pPoint', look: {}, scene: 'param',
    fig: "x = t² − 1, y = 2t",
  },
  {
    kicker: '4.2', title: "समतल में गति का मॉडल बनाने वाले प्राचलिक फलन", sub: "x(t) से बाएँ-दाएँ, y(t) से ऊपर-नीचे",
    body: `
      <p class="lede">जब <i>t</i> समय हो, तो प्राचलिक फलन तल में किसी कण की गति है। हर निर्देशांक अलग से पढ़ा जा सकता है: <i>x</i>(<i>t</i>) बाएँ-दाएँ की स्थिति है, <i>y</i>(<i>t</i>) ऊपर-नीचे की।</p>
      <p>यहाँ के कण के लिए ${tex.inline(String.raw`${M.MT0} \le t \le ${M.MT1}`)} पर ${tex.inline(String.raw`x(t) = t^2 - 4t + 5`)} और ${tex.inline(String.raw`y(t) = t^3 - 6t^2 + 9t`)} हैं:</p>
      ${rows(["<i>t</i>", ...M.M_T.map(String)], [["<i>x</i>(<i>t</i>)", ...M.M_T.map(t => g(M.mx(t)))], ["<i>y</i>(<i>t</i>)", ...M.M_T.map(t => g(M.my(t)))]])}
      <p>पथ के नीचे के दो आलेख गति को अलग-अलग बताते हैं:</p>
      <ul>
        <li><i>x</i>(<i>t</i>) ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_X} के लिए घटता है और ${M.TURN_X} &lt; <i>t</i> &lt; ${M.MT1} के लिए बढ़ता है: कण पहले <b>बाईं ओर</b>, फिर <b>दाईं ओर</b> जाता है। इसका सबसे बायाँ बिंदु (${g(M.mx(M.TURN_X))}, ${g(M.my(M.TURN_X))}) है, <i>x</i>(<i>t</i>) के निम्नतम पर।</li>
        <li><i>y</i>(<i>t</i>) ${M.MT0} &lt; <i>t</i> &lt; ${M.TURN_Y[0]} के लिए बढ़ता है, ${M.TURN_Y[0]} &lt; <i>t</i> &lt; ${M.TURN_Y[1]} के लिए घटता है और ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} के लिए फिर बढ़ता है: <b>ऊपर</b>, <b>नीचे</b>, <b>ऊपर</b>। इसकी सबसे अधिक ऊँचाई, ${g(M.my(1))}, दो बार आती है, <i>t</i> = 1 और <i>t</i> = 4 पर।</li>
      </ul>
      <p>साथ मिलाकर: ${M.TURN_Y[1]} &lt; <i>t</i> &lt; ${M.MT1} के लिए दोनों निर्देशांक बढ़ते हैं, इसलिए कण दाईं ओर और ऊपर जाता है। 1 &lt; <i>t</i> &lt; 2 के लिए यह बाईं ओर और नीचे जाता है। एक निर्देशांक में मोड़ रुकना नहीं है: <i>t</i> = ${M.TURN_X} पर कण अपनी बाएँ-दाएँ दिशा उलट देता है जबकि अब भी नीचे जा रहा है।</p>`,
    cam: cam('motion', 23, { az: -6, dy: 0.3 }), lit: 'mPoint', look: {}, scene: 'motion',
    fig: "एक कण, और उसके दो निर्देशांक",
  },
  {
    kicker: '4.3', title: "प्राचलिक फलन और परिवर्तन दरें", sub: "Δx/Δt, Δy/Δt, और उनका अनुपात",
    body: `
      <p class="lede">समय के किसी अंतराल में हर निर्देशांक की अपनी <b>औसत परिवर्तन दर</b> होती है। उनका अनुपात <i>x</i> के सापेक्ष <i>y</i> की औसत परिवर्तन दर है: दोनों स्थितियों के बीच जीवा की ढलान।</p>
      <div class="eq">${tex(String.raw`\frac{\Delta y}{\Delta x} = \frac{\Delta y / \Delta t}{\Delta x / \Delta t} = \frac{y(b) - y(a)}{x(b) - x(a)}`)}</div>
      <p>4.2 के कण के लिए ${tex.inline(String.raw`${M.R_A} \le t \le ${M.R_B}`)} पर: यह (${g(M.mx(M.R_A))}, ${g(M.my(M.R_A))}) से (${g(M.mx(M.R_B))}, ${g(M.my(M.R_B))}) तक जाता है, इसलिए</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \frac{\Delta x}{\Delta t} = \frac{${n(M.mx(M.R_B))} - ${n(M.mx(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DXR)} \\ \frac{\Delta y}{\Delta t} = \frac{${n(M.my(M.R_B))} - ${n(M.my(M.R_A))}}{${M.R_B} - ${M.R_A}} = ${n(DYR)} \\ \frac{\Delta y}{\Delta x} = \frac{${n(DYR)}}{${n(DXR)}} = ${n(DYR / DXR)} \end{gathered}`)}</div>
      <p>औसतन कण प्रति सेकंड ${g(DXR)} इकाई दाईं ओर और ${g(DYR)} इकाई ऊपर चला, और दाईं ओर हर इकाई के लिए ${g(DYR / DXR)} इकाई ऊपर। ${tex.inline(String.raw`${M.R_A2} \le t \le ${M.R_B2}`)} पर दरें ${g(DXR2)} और ${g(DYR2)} हैं: बाईं ओर और ऊपर, और जीवा की ढलान ${tex.inline(String.raw`-\tfrac{4}{3}`)} है।</p>
      <p>चिह्न दिशा देते हैं: धनात्मक Δ<i>x</i>/Δ<i>t</i> दाईं ओर है, धनात्मक Δ<i>y</i>/Δ<i>t</i> ऊपर की ओर। जब Δ<i>x</i> = 0 हो तो अनुपात अपरिभाषित होता है और जीवा खड़ी हो जाती है, जैसे [1, 3] पर, जहाँ <i>x</i> ${g(M.mx(1))} से शुरू और समाप्त होता है।</p>
      <p>आकृति एक-सेकंड के अंतराल [<i>t</i>, <i>t</i> + 1] को पथ पर सरकाती है। अंतराल जितना छोटा होगा, उसकी जीवा उस दिशा के उतने निकट आती है जिधर कण उस क्षण जा रहा है।</p>`,
    cam: cam('rates', 14.5, { az: 8 }), lit: 'rChord', look: {}, scene: 'rates',
    fig: "एक-सेकंड के अंतरालों पर जीवाएँ",
  },
  {
    kicker: '4.4', title: "प्राचलिक रूप से परिभाषित वृत्त और रेखाएँ", sub: "गोल घूमना, और सीधे जाना",
    body: `
      <p class="lede">(<i>h</i>, <i>k</i>) के परितः त्रिज्या <i>r</i> के वृत्त पर कोण <i>t</i> पर बिंदु ${tex.inline(String.raw`(h + r\cos t,\ k + r\sin t)`)} है। जैसे <i>t</i> 0 से 2π तक चलता है, यह एक बार <b>वामावर्त</b> घूमता है, सबसे दाएँ बिंदु से शुरू होकर।</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.CIRC.h} + ${M.CIRC.r}\cos t \\ y(t) = ${M.CIRC.k} + ${M.CIRC.r}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>यह वृत्त ${tex.inline(String.raw`(x - ${M.CIRC.h})^2 + (y - ${M.CIRC.k})^2 = ${M.CIRC.r ** 2}`)} है, क्योंकि ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)}। ज्या पद का चिह्न बदलने, ${tex.inline(String.raw`y(t) = ${M.CIRC.k} - ${M.CIRC.r}\sin t`)}, पर वही वृत्त <b>दक्षिणावर्त</b> बनता है; <i>t</i> को [0, π] पर चलाने पर केवल आधा बनता है।</p>
      <p>(<i>x</i>₁, <i>y</i>₁) से (<i>x</i>₂, <i>y</i>₂) तक का <b>खंड</b> एक स्थिर गति से बनता है जब <i>t</i> 0 से 1 तक चलता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = x_1 + (x_2 - x_1)\,t \\ y(t) = y_1 + (y_2 - y_1)\,t \end{gathered}`)}</div>
      <p><i>A</i>(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])}) से <i>B</i>(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])}) तक: ${tex.inline(String.raw`x(t) = ${n(M.SEG.A[0])} + ${SEGD[0]}t`)}, ${tex.inline(String.raw`y(t) = ${n(M.SEG.A[1])} + ${SEGD[1]}t`)}। <i>t</i> = ½ पर बिंदु मध्य बिंदु (${g(M.sx(0.5))}, ${g(M.sy(0.5))}) है। इसके बजाय समय अंतराल [<i>t</i>₁, <i>t</i>₂] पर, <i>t</i> को ${tex.inline(String.raw`\frac{t - t_1}{t_2 - t_1}`)} से बदलें।</p>
      <p><i>t</i> को हर वास्तविक मान लेने देने से खंड पूरी <b>रेखा</b> तक बढ़ जाता है। इसकी ढलान दरों का अनुपात है, ${SEGD[1]}/${SEGD[0]} = ${g(SEGD[1] / SEGD[0])}, हर <i>t</i> पर वही: यही इसे रेखा बनाता है।</p>`,
    cam: cam('circ', 14.5, { az: -8 }), lit: 'cTurn', look: {}, scene: 'circ',
    fig: "एक वृत्त और एक खंड, प्राचलित",
  },
  {
    kicker: '4.5', title: "अप्रत्यक्ष रूप से परिभाषित फलन", sub: "x और y में एक समीकरण, किसी के लिए हल नहीं किया हुआ",
    body: `
      <p class="lede"><i>x</i> और <i>y</i> में एक समीकरण वक्र को <b>अप्रत्यक्ष रूप से</b> परिभाषित करता है: वक्र वह हर बिंदु है जिसके निर्देशांक समीकरण को सत्य बनाते हैं। किसी भी चर को दूसरे के फलन के रूप में लिखना आवश्यक नहीं।</p>
      <div class="eq">${tex(String.raw`x^2 - xy + y^2 = ${M.IMP_C}`)}</div>
      <p>बिंदु जाँचने के लिए उसे प्रतिस्थापित करें: (1, 2) से 1 − 2 + 4 = 3 मिलता है, इसलिए यह वक्र पर है; (1, 1) से 1 मिलता है, इसलिए नहीं है। वक्र पूर्णांक निर्देशांकों वाले छह बिंदुओं से गुज़रता है, आकृति पर चिह्नित।</p>
      <p>किसी दिए गए <i>x</i> के ऊपर के बिंदु खोजने के लिए <i>y</i> के लिए हल करें। <i>y</i> में द्विघात के रूप में, ${tex.inline(String.raw`y^2 - xy + (x^2 - 3) = 0`)}, इसलिए</p>
      <div class="eq">${tex(String.raw`y = \frac{x \pm \sqrt{12 - 3x^2}}{2}`)}</div>
      <p><i>x</i> = 1 पर यह ${tex.inline(String.raw`(1 \pm 3)/2`)} है: <i>y</i> = ${g(M.yUp(1))} या ${g(M.yDn(1))}। आकृति में ऊर्ध्वाधर रेखा <i>x</i> = <i>a</i> वक्र को −${M.IMP_X} &lt; <i>a</i> &lt; ${M.IMP_X} के लिए दो बार काटती है, इसलिए <i>y</i>, <i>x</i> का फलन नहीं है; ऊपरी और निचला आधा हर एक है। वे वहाँ जुड़ते हैं जहाँ वर्गमूल 0 है, <i>x</i> = ±${M.IMP_X} पर: सबसे दायाँ बिंदु (${M.IMP_X}, ${g(M.yUp(M.IMP_X))}) है और सबसे बायाँ (−${M.IMP_X}, ${g(M.yUp(-M.IMP_X))})। उनसे परे ${tex.inline(String.raw`12 - 3x^2 < 0`)} और कोई बिंदु नहीं है।</p>
      <p><i>x</i> और <i>y</i> की अदला-बदली समीकरण को अपरिवर्तित छोड़ती है, इसलिए वक्र रेखा <i>y</i> = <i>x</i> के आर-पार सममित है: इसका शीर्ष बिंदु (1, 2) है, (2, 1) का दर्पण प्रतिबिंब। वक्र एक दीर्घवृत्त है, 45° झुका हुआ।</p>`,
    cam: cam('impl', 14.5, { az: 8 }), lit: 'iLine', look: {}, scene: 'impl',
    fig: "x² − xy + y² = 3, x = a से कटा हुआ",
  },
  {
    kicker: '4.6', title: "शंकु परिच्छेद", sub: "परवलय, दीर्घवृत्त, अतिपरवलय",
    body: `
      <p class="lede">द्विशंकु को किसी तल से काटें तो कटाव का किनारा एक <b>शंकु परिच्छेद</b> है: दीर्घवृत्त (तल समतल हो तो वृत्त), परवलय यदि तल शंकु की भुजा के समांतर हो, अतिपरवलय यदि वह दोनों भागों को काटे। हर एक का <i>x</i> और <i>y</i> में द्वितीय घात का समीकरण होता है।</p>
      <p>मानक रूप में, शीर्ष या केंद्र (<i>h</i>, <i>k</i>) पर, परवलय, दीर्घवृत्त और अतिपरवलय हैं</p>
      <div class="eq">${tex(String.raw`\begin{gathered} (x - h)^2 = 4p(y - k) \\ \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1 \\ \frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1 \end{gathered}`)}</div>
      ${rows(['', 'here', 'features'], [
        ['parabola', tex.inline(String.raw`x^2 = 4y`), `शीर्ष (0, 0), नाभि (0, ${M.PARA.p}), नियता <i>y</i> = −${M.PARA.p}`],
        ['ellipse', tex.inline(String.raw`\tfrac{x^2}{9} + \tfrac{y^2}{4} = 1`), `केंद्र (0, 0), अक्ष ${2 * M.ELL.a} और ${2 * M.ELL.b}, नाभियाँ (±√5, 0)`],
        ['hyperbola', tex.inline(String.raw`\tfrac{x^2}{4} - y^2 = 1`), `शीर्ष (±${M.HYP.a}, 0), अनंतस्पर्शी <i>y</i> = ±½<i>x</i>`]])}
      <p>हर शंकु परिच्छेद दूरी के गुण वाले बिंदुओं का समुच्चय भी है, जिसे आकृति <i>P</i> के चलने पर मापती है। परवलय पर, <i>P</i> नाभि से उतना ही दूर है जितना नियता से। दीर्घवृत्त पर, दोनों नाभियों से दूरियों का योग ${2 * M.ELL.a} है, दीर्घ अक्ष। अतिपरवलय पर, उनका अंतर ${2 * M.HYP.a} है। दोनों के लिए, नाभियाँ केंद्र से दूरी <i>c</i> पर हैं, दीर्घवृत्त के लिए ${tex.inline(String.raw`c^2 = a^2 - b^2`)} और अतिपरवलय के लिए ${tex.inline(String.raw`c^2 = a^2 + b^2`)} के साथ।</p>
      <p>अतिपरवलय की शाखाएँ केंद्र से दूर रेखाओं ${tex.inline(String.raw`y - k = \pm\frac{b}{a}(x - h)`)} के निकट पहुँचती हैं। जो समीकरण मानक रूप में नहीं है उसे <b>वर्ग पूरा करके</b> वहाँ लाया जाता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + 4y^2 - 2x - 8y + 1 = 0 \\ \Leftrightarrow\; (x - 1)^2 + 4(y - 1)^2 = 4 \\ \Leftrightarrow\; \frac{(x - 1)^2}{4} + (y - 1)^2 = 1 \end{gathered}`)}</div>
      <p>(1, 1) पर केंद्रित एक दीर्घवृत्त। दोनों चरों में समान चिह्न के वर्ग पद दीर्घवृत्त देते हैं, विपरीत चिह्नों के साथ अतिपरवलय; केवल एक चर में वर्ग परवलय देता है।</p>`,
    cam: cam('conic', 22.5, { az: -6, dy: -0.1 }), lit: 'kEll', look: {}, scene: 'conic',
    fig: "तीन शंकु परिच्छेद, और वे दूरियाँ जो उन्हें परिभाषित करती हैं",
  },
  {
    kicker: '4.7', title: "अप्रत्यक्ष रूप से परिभाषित फलनों का प्राचलन", sub: "उस वक्र के लिए एक प्राचल जिसका कोई नहीं है",
    body: `
      <p class="lede">समीकरण से दिए गए वक्र को अक्सर प्राचलिक फलन से भी बनाया जा सकता है, जो दिशा और आरंभ बिंदु जोड़ता है। युक्ति एक सर्वसमिका है जो समीकरण में पहले से मौजूद है।</p>
      <p>दीर्घवृत्त ${tex.inline(String.raw`\frac{x^2}{9} + \frac{y^2}{4} = 1`)} के लिए ${tex.inline(String.raw`\frac{x}{3} = \cos t`)} और ${tex.inline(String.raw`\frac{y}{2} = \sin t`)} रखें; तब समीकरण ${tex.inline(String.raw`\cos^2 t + \sin^2 t = 1`)} पढ़ता है, जो हर <i>t</i> के लिए सत्य है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x(t) = ${M.ELL.a}\cos t \\ y(t) = ${M.ELL.b}\sin t \\ 0 \le t \le 2\pi \end{gathered}`)}</div>
      <p>आकृति हर बिंदु को दो वृत्तों से बनाती है: कोण <i>t</i> की किरण त्रिज्या ${M.ELL.a} के वृत्त से मिलती है, जो <i>x</i> देता है, और त्रिज्या ${M.ELL.b} के वृत्त से, जो <i>y</i> देता है। बिंदु (${M.ELL.a}, 0) से शुरू होता है और वामावर्त जाता है।</p>
      ${rows(['curve', 'parametrization'], [
        ["<i>y</i> = <i>f</i>(<i>x</i>)", tex.inline(String.raw`x = t,\ y = f(t)`)],
        ["<i>x</i> = <i>g</i>(<i>y</i>)", tex.inline(String.raw`x = g(t),\ y = t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\cos t,\ y = k + b\sin t`)],
        [tex.inline(String.raw`\frac{(x - h)^2}{a^2} - \frac{(y - k)^2}{b^2} = 1`), tex.inline(String.raw`x = h + a\sec t,\ y = k + b\tan t`)]])}
      <p>अतिपरवलय ${tex.inline(String.raw`\sec^2 t - \tan^2 t = 1`)} का उपयोग करता है। प्राचलन कभी अद्वितीय नहीं होता: ${tex.inline(String.raw`-4 \le t \le 4`)} के लिए ${tex.inline(String.raw`x = \tfrac{t^2}{4} - 1,\ y = t`)} वही वक्र बनाता है जो 4.1 का ${tex.inline(String.raw`x = t^2 - 1,\ y = 2t`)}, आधी गति से चढ़ता हुआ। 4.5 के झुके दीर्घवृत्त का भी एक है, ${tex.inline(String.raw`x = \sqrt{3}\cos t - \sin t,\ y = \sqrt{3}\cos t + \sin t`)}: प्रतिस्थापित करने पर ${tex.inline(String.raw`3\cos^2 t + 3\sin^2 t = 3`)} मिलता है।</p>`,
    cam: cam('eparam', 15, { az: -8 }), lit: 'ePoint', look: {}, scene: 'eparam',
    fig: "दीर्घवृत्त, दो वृत्तों से",
  },
  {
    kicker: '4.8', title: "सदिश", sub: "एक लंबाई और एक दिशा",
    body: `
      <p class="lede"><b>सदिश</b> का एक परिमाण और एक दिशा होती है, और कुछ नहीं: वह कहाँ खींचा गया है यह मायने नहीं रखता। तल में उसे उसके घटकों से लिखा जाता है, ${tex.inline(String.raw`\mathbf{v} = \langle a, b \rangle = a\mathbf{i} + b\mathbf{j}`)}, आर-पार का परिवर्तन और ऊपर का परिवर्तन।</p>
      <p><i>P</i>(${g(M.P_FROM[0])}, ${g(M.P_FROM[1])}) से <i>Q</i>(${g(M.P_TO[0])}, ${g(M.P_TO[1])}) तक का सदिश ${vec(PQ)} है, अंत में से आरंभ घटाकर। इसका <b>परिमाण</b> ${tex.inline(String.raw`\sqrt{${PQ[0]}^2 + (${PQ[1]})^2} = ${M.len(PQ)}`)} है, और उससे भाग देने पर उसकी दिशा में <b>मात्रक सदिश</b> मिलता है, ${vec(M.scale(1 / M.len(PQ), PQ))}। परिमाण <i>r</i> और दिशा कोण θ का सदिश ${tex.inline(String.raw`\langle r\cos\theta, r\sin\theta \rangle`)} है।</p>
      <p><b>u</b> = ${vec(M.VU)} और <b>v</b> = ${vec(M.VV)} के साथ:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{u} + \mathbf{v} = \langle ${UV[0]}, ${UV[1]} \rangle \\ \mathbf{u} - \mathbf{v} = \langle ${UMV[0]}, ${n(UMV[1])} \rangle \\ ${M.VK}\mathbf{u} = \langle ${M.VK * M.VU[0]}, ${M.VK * M.VU[1]} \rangle \qquad |\mathbf{u} + \mathbf{v}| = ${M.len(UV)} \end{gathered}`)}</div>
      <p>जोड़ना उन्हें <b>शीर्ष से पुच्छ</b> रखना है: <b>v</b> को वहाँ से शुरू होने तक सरकाएँ जहाँ <b>u</b> समाप्त होता है, और योग एक के आरंभ से दूसरे के अंत तक चलता है। <i>k</i> से गुणा लंबाई को |<i>k</i>| से गुणा करता है और <i>k</i> &lt; 0 होने पर दिशा उलट देता है।</p>
      <p><b>अदिश गुणनफल</b> संगत घटकों को गुणा करके जोड़ता है: ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = ${M.VU[0]}(${M.VV[0]}) + ${M.VU[1]}(${M.VV[1]}) = ${M.VDOT}`)}। यह दो सदिशों के बीच का कोण देता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \cos\theta = \frac{\mathbf{u} \cdot \mathbf{v}}{|\mathbf{u}|\,|\mathbf{v}|} = \frac{${M.VDOT}}{\sqrt{10}\,\sqrt{5}} = \frac{1}{\sqrt{2}} \\ \theta = ${Math.round(M.VANG)}^\circ \end{gathered}`)}</div>
      <p>0 का अदिश गुणनफल का अर्थ है कि सदिश लंबवत हैं: ⟨1, −3⟩ · <b>u</b> = 3 − 3 = 0।</p>`,
    cam: cam('vec', 14.5, { az: 8 }), lit: 'aSum', look: {}, scene: 'vec',
    fig: "u + v, शीर्ष से पुच्छ",
  },
  {
    kicker: '4.9', title: "सदिश-मान फलन", sub: "एक स्थिति सदिश जो चलता है",
    body: `
      <p class="lede"><b>सदिश-मान फलन</b> ${tex.inline(String.raw`\mathbf{p}(t) = \langle x(t), y(t) \rangle`)} सदिश के रूप में लिखा प्राचलिक फलन है: मूलबिंदु से समय <i>t</i> पर कण तक का तीर।</p>
      <p>यहाँ ${tex.inline(String.raw`${M.VT0} \le t \le ${M.VT1}`)} के लिए ${tex.inline(String.raw`\mathbf{p}(t) = \langle 2t,\ 4t - t^2 \rangle`)} है। इसका <i>x</i>-घटक हमेशा बढ़ता है, इसलिए कण हमेशा दाईं ओर जाता है; इसका <i>y</i>-घटक <i>t</i> = 2 पर ${g(M.vy(2))} तक चढ़ता है, फिर गिरता है। <i>t</i> = 2 पर कण मूलबिंदु से ${tex.inline(String.raw`|\mathbf{p}(2)| = \sqrt{4^2 + 4^2} = 4\sqrt{2}`)} दूर है।</p>
      <p>दो समयों के बीच स्थिति का परिवर्तन भी एक सदिश है, <b>विस्थापन</b>: ${tex.inline(String.raw`\mathbf{p}(b) - \mathbf{p}(a)`)}। <i>t</i> = ${M.V_A} से <i>t</i> = ${M.V_B} तक:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \mathbf{p}(${M.V_B}) - \mathbf{p}(${M.V_A}) = \langle ${PB[0]}, ${PB[1]} \rangle - \langle ${PA[0]}, ${PA[1]} \rangle \\ = \langle ${DP[0]}, ${DP[1]} \rangle \end{gathered}`)}</div>
      <p>लगे हुए ${M.V_B - M.V_A} सेकंड से भाग देने पर, वह <b>p</b> की <b>औसत परिवर्तन दर</b> है, ${vec(AVV)} प्रति सेकंड: औसतन ${g(AVV[0])} इकाई दाईं ओर और ऊँचाई में कोई शुद्ध परिवर्तन नहीं, भले कण बीच में चढ़ा और गिरा।</p>
      <p>आकृति में लाल तीर अगले एक सेकंड का विस्थापन है, ${tex.inline(String.raw`\mathbf{p}(t + 1) - \mathbf{p}(t)`)}। इसका <i>x</i>-घटक हमेशा 2 है; इसका <i>y</i>-घटक, ${tex.inline(String.raw`3 - 2t`)}, घटता है और ऋणात्मक हो जाता है जब पथ शिखर पर पहुँच जाता है।</p>`,
    cam: cam('vfun', 14.5, { az: -8 }), lit: 'fDisp', look: {}, scene: 'vfun',
    fig: "p(t), और एक सेकंड में उसका परिवर्तन",
  },
  {
    kicker: '4.10', title: "आव्यूह", sub: "पंक्तियाँ गुणा स्तंभ",
    body: `
      <p class="lede"><b>आव्यूह</b> संख्याओं का आयताकार विन्यास है; <i>m</i> × <i>n</i> आव्यूह में <i>m</i> पंक्तियाँ और <i>n</i> स्तंभ होते हैं। दो आव्यूहों को तब गुणा किया जा सकता है जब पहले के उतने स्तंभ हों जितनी दूसरे की पंक्तियाँ: (<i>m</i> × <i>n</i>)(<i>n</i> × <i>p</i>) एक <i>m</i> × <i>p</i> है।</p>
      <p>गुणनफल की हर प्रविष्टि एक अदिश गुणनफल है: पहले की पंक्ति <i>i</i> और दूसरे के स्तंभ <i>j</i> का। इसके साथ</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A = ${mt(M.MA)}, \quad B = ${mt(M.MB)} \\ AB = ${mt(M.MAB)}, \quad BA = ${mt(M.MBA)} \end{gathered}`)}</div>
      <p><i>AB</i> की ऊपर-बाईं प्रविष्टि ${tex.inline(String.raw`${M.MA[0][0]}(${M.MB[0][0]}) + ${M.MA[0][1]}(${M.MB[1][0]}) = ${M.MAB[0][0]}`)} है। क्रम मायने रखता है: <i>AB</i> ≠ <i>BA</i>।</p>
      <p>2 × 2 आव्यूह का <b>सारणिक</b> एक संख्या है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc \\ \det A = ${M.MA[0][0]}(${M.MA[1][1]}) - ${M.MA[0][1]}(${M.MA[1][0]}) = ${DA} \end{gathered}`)}</div>
      <p>इसका निरपेक्ष मान उस <b>समांतर चतुर्भुज का क्षेत्रफल</b> है जिसे इसके दो स्तंभ फैलाते हैं, यहाँ ⟨${M.MA[0][0]}, ${M.MA[1][0]}⟩ और ⟨${M.MA[0][1]}, ${M.MA[1][1]}⟩: ${DA} वर्ग इकाई, जिसकी पुष्टि आकृति के नीचे के ग्रिड वर्ग करते हैं। दूसरे स्तंभ को पहले के अनुदिश सरकाने से आकार बदलता है पर आधार या ऊँचाई नहीं, इसलिए क्षेत्रफल ${DA} रहता है, और ad − bc भी। सारणिक गुणा होते हैं: ${tex.inline(String.raw`\det(AB) = \det A \cdot \det B = ${DA}(${M.det(M.MB)}) = ${M.det(M.MAB)}`)}।</p>`,
    cam: cam('mat', 14.5, { az: 8 }), lit: 'dArea', look: {}, scene: 'mat',
    fig: "सारणिक, क्षेत्रफल के रूप में",
  },
  {
    kicker: '4.11', title: "आव्यूह का प्रतिलोम और सारणिक", sub: "आव्यूह को पलटना, जब पलटा जा सके",
    body: `
      <p class="lede"><b>तत्समक</b> ${tex.inline(String.raw`I = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}`)} जिससे गुणा हो उसे नहीं बदलता। <i>A</i> का <b>प्रतिलोम</b> वह आव्यूह ${tex.inline(String.raw`A^{-1}`)} है जिसके साथ ${tex.inline(String.raw`AA^{-1} = A^{-1}A = I`)}। 2 × 2 आव्यूह के लिए, विकर्ण की अदला-बदली करें, बाकी दो प्रविष्टियों को ऋणात्मक करें और सारणिक से भाग दें:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} \\ ${mt(M.MA)}^{-1} = \frac{1}{${DA}}${mt(ADJ)} \\ = ${mt(M.MAI)} \end{gathered}`)}</div>
      <p>प्रतिलोम ठीक तब मौजूद होता है जब <b>det <i>A</i> ≠ 0</b>। आकृति में <i>A</i> इकाई वर्ग को क्षेत्रफल ${DA} के समांतर चतुर्भुज में ले जाता है, और ${tex.inline(String.raw`A^{-1}`)} उसे घर वापस ले जाता है, क्षेत्रफलों को उसी गुणक से सिकोड़ते हुए: ${tex.inline(String.raw`\det(A^{-1}) = 1/${DA}`)}। आव्यूह ${tex.inline(mt(M.MS))} का सारणिक ${M.det(M.MS)} है: इसके स्तंभ एक ही दिशा में हैं, यह वर्ग को एक रेखा पर चपटा कर देता है, और कोई आव्यूह उसे फिर नहीं फैला सकता।</p>
      <p>प्रतिलोम एक निकाय हल करता है। ${tex.inline(String.raw`3x + y = ${M.SYS_B[0]}`)} और ${tex.inline(String.raw`x + 2y = ${M.SYS_B[1]}`)}, <i>A</i>⟨<i>x</i>, <i>y</i>⟩ = ⟨${M.SYS_B[0]}, ${M.SYS_B[1]}⟩ है, इसलिए</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \begin{bmatrix} x \\ y \end{bmatrix} = A^{-1}${cv(M.SYS_B)} \\ = \frac{1}{${DA}}\begin{bmatrix} ${ADJ[0][0]}(${M.SYS_B[0]}) ${ADJ[0][1] < 0 ? '-' : '+'} ${Math.abs(ADJ[0][1])}(${M.SYS_B[1]}) \\ ${n(ADJ[1][0])}(${M.SYS_B[0]}) + ${ADJ[1][1]}(${M.SYS_B[1]}) \end{bmatrix} = ${cv(M.SYS_X)} \end{gathered}`)}</div>
      <p>जाँच: 3(${g(M.SYS_X[0])}) + ${g(M.SYS_X[1])} = ${M.SYS_B[0]} और ${g(M.SYS_X[0])} + 2(${g(M.SYS_X[1])}) = ${M.SYS_B[1]}। जब det = 0 होता है तो निकाय का कोई हल नहीं होता या अनंत हल होते हैं, ठीक एक कभी नहीं।</p>`,
    cam: cam('inv', 21, { dx: 0.5, az: -6 }), lit: 'nSquare', look: {}, scene: 'inv',
    fig: "A, फिर A⁻¹; और बिना प्रतिलोम वाला एक आव्यूह",
  },
  {
    kicker: '4.12', title: "रैखिक रूपांतरण और आव्यूह", sub: "स्तंभ वे हैं जहाँ i और j जाते हैं",
    body: `
      <p class="lede">तल का <b>रैखिक रूपांतरण</b> हर सदिश ⟨<i>x</i>, <i>y</i>⟩ को ⟨<i>ax</i> + <i>by</i>, <i>cx</i> + <i>dy</i>⟩ पर भेजता है। यह आव्यूह ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} से गुणा है, और यह दो सदिशों पर इसके प्रभाव से तय होता है: इसका पहला स्तंभ वह है जहाँ ${tex.inline(String.raw`\mathbf{i} = \langle 1, 0 \rangle`)} जाता है, दूसरा वह जहाँ ${tex.inline(String.raw`\mathbf{j} = \langle 0, 1 \rangle`)} जाता है।</p>
      <p>रैखिक रूपांतरण मूलबिंदु को स्थिर रखता है, रेखाओं को सीधी और समांतर रेखाओं को समांतर रखता है, और योग तथा गुणजों का सम्मान करता है: ${tex.inline(String.raw`L(\mathbf{u} + \mathbf{v}) = L(\mathbf{u}) + L(\mathbf{v})`)}, ${tex.inline(String.raw`L(k\mathbf{u}) = kL(\mathbf{u})`)}।</p>
      <p>तल को θ से वामावर्त घुमाने पर <b>i</b> ⟨cos θ, sin θ⟩ पर और <b>j</b> ⟨−sin θ, cos θ⟩ पर जाता है, इसलिए</p>
      <div class="eq">${tex(String.raw`\begin{gathered} R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\ R_{${M.ROT}^\circ}${cv(M.LP)} = ${mt(M.R90)}${cv(M.LP)} = ${cv(M.app(M.R90, M.LP))} \end{gathered}`)}</div>
      ${rows(['transformation', 'matrix', 'det'], [
        [`${M.ROT}° से घूर्णन`, tex.inline(mt(M.R90)), String(M.det(M.R90))],
        ["<i>x</i>-अक्ष के आर-पार परावर्तन", tex.inline(mt(M.REFL_X)), g(M.det(M.REFL_X))],
        [`${M.DIL} से प्रसरण`, tex.inline(mt([[M.DIL, 0], [0, M.DIL]])), String(M.DIL ** 2)],
        ["2 से क्षैतिज खिंचाव", tex.inline(mt([[2, 0], [0, 1]])), '2']])}
      <p>सारणिक वह गुणक है जिससे रूपांतरण हर क्षेत्रफल को बदलता है। घूर्णन और परावर्तन क्षेत्रफल रखते हैं (|det| = 1); ${M.DIL} से प्रसरण उन्हें ${M.DIL ** 2} से गुणा करता है। ऋणात्मक सारणिक का अर्थ है कि तल पलट गया है: <b>i</b> और <b>j</b> मूलबिंदु के चारों ओर अपना क्रम बदल लेते हैं।</p>`,
    cam: cam('lin', 14.5, { az: -8 }), lit: 'lCols', look: {}, scene: 'lin',
    fig: "एक घूर्णन, उसके स्तंभों से",
  },
  {
    kicker: '4.13', title: "फलनों के रूप में आव्यूह", sub: "संयोजन गुणा है",
    body: `
      <p class="lede">आव्यूह एक फलन है: सदिश भीतर, सदिश बाहर। एक के बाद दूसरा रूपांतरण करना <b>संयोजन</b> है, और उसका आव्यूह गुणनफल है, जिसमें पहले लगाया गया <b>दाईं</b> ओर लिखा जाता है।</p>
      <p>मान लें <i>A</i> तल को 90° घुमाता है और <i>B</i> उसे क्षैतिज रूप से 2 गुना खींचता है। पहले <i>A</i>, फिर <i>B</i> लगाना ${tex.inline(String.raw`B(A\mathbf{x}) = (BA)\mathbf{x}`)} है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} BA = ${mt(M.CB)}${mt(M.CA)} = ${mt(M.CBA)} \\ AB = ${mt(M.CAB)} \end{gathered}`)}</div>
      <p>⟨${M.CP[0]}, ${M.CP[1]}⟩ का अनुसरण करें: <i>A</i> उसे ${vec(M.app(M.CA, M.CP))} पर घुमाता है, फिर <i>B</i> उसे ${vec(M.app(M.CBA, M.CP))} तक खींचता है, जो ${tex.inline(String.raw`BA${cv(M.CP)}`)} के समान है। दूसरे क्रम में, <i>AB</i> उसे ${vec(M.app(M.CAB, M.CP))} पर भेजता है: पहले खींचना और दूसरे घुमाना एक अलग फलन है।</p>
      <p><b>प्रतिलोम</b> आव्यूह प्रतिलोम फलन है: यह रूपांतरण को पलटता है, और केवल तब मौजूद है जब det ≠ 0। संयोजन उलटे क्रम में पलटा जाता है, ${tex.inline(String.raw`(BA)^{-1} = A^{-1}B^{-1} = ${mt(M.CBAI)}`)}: पहले खिंचाव हटाएँ, फिर घुमाव। उसी रूपांतरण को <i>n</i> बार लगाना घात ${tex.inline(String.raw`A^n`)} है; चार चौथाई घुमाव एक पूरा घुमाव बनाते हैं, इसलिए ${tex.inline(String.raw`A^4 = I`)}।</p>
      <p>आव्यूह उन चीज़ों पर भी काम करते हैं जो स्थितियाँ नहीं हैं। सदिश कई अवस्थाओं में से हर एक की मात्रा रख सकता है, और आव्यूह उन्हें अवस्थाओं के बीच, चरण-दर-चरण, चला सकता है। वह अगला पृष्ठ है।</p>`,
    cam: cam('comp', 14.5, { az: 8 }), lit: 'cmSquare', look: {}, scene: 'comp',
    fig: "घुमाएँ, फिर खींचें: BA",
  },
  {
    kicker: '4.14', title: "संदर्भों का मॉडल बनाने वाले आव्यूह", sub: "एक संक्रमण आव्यूह, चरण-दर-चरण",
    body: `
      <p class="lede"><b>संक्रमण आव्यूह</b> मात्राओं को अवस्थाओं के बीच चलाता है। हर स्तंभ बताता है कि एक अवस्था की सामग्री एक चरण में कहाँ जाती है, इसलिए हर स्तंभ का योग 1 है। <b>अवस्था सदिश</b> को आव्यूह से गुणा करने पर अगली अवस्था मिलती है।</p>
      <p>एक बाइक-शेयर में दो स्टेशन हैं (काल्पनिक संख्याएँ)। हर रात <i>A</i> की ${g(M.TM[0][0] * 100)}% बाइकें रुकती हैं और ${g(M.TM[1][0] * 100)}% <i>B</i> तक चलाई जाती हैं; <i>B</i> की ${g(M.TM[1][1] * 100)}% रुकती हैं और ${g(M.TM[0][1] * 100)}% <i>A</i> जाती हैं। हर एक पर ${M.S0[0]} बाइकों के साथ:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} T = ${mt(M.TM)} \\ T${cv(M.S0)} = ${cv(S1)} \\ T^2${cv(M.S0)} = ${cv(S2)} \end{gathered}`)}</div>
      <p>तीसरी रात ${vec(S3)} देती है। <i>n</i> रातों बाद अवस्था ${tex.inline(String.raw`T^n\mathbf{s}_0`)} है। कुल ${M.TOTAL} रहता है, क्योंकि हर स्तंभ का योग 1 है। एक रात पीछे जाने के लिए, प्रतिलोम से गुणा करें: ${tex.inline(String.raw`T^{-1} = ${mt(M.TMI)}`)}, और ${tex.inline(String.raw`T^{-1}${cv(S1)} = ${cv(M.S0)}`)}।</p>
      <p>आकृति में पट्टियाँ एक <b>स्थिर अवस्था</b> की ओर बसती हैं, वह अवस्था जिसे <i>T</i> अपरिवर्तित छोड़ता है: ${tex.inline(String.raw`T\mathbf{s} = \mathbf{s}`)}। उसके लिए, हर रात <i>A</i> छोड़ने वाली बाइकें आने वालों के बराबर होनी चाहिए: ${tex.inline(String.raw`0.2a = 0.3b`)}, ${tex.inline(String.raw`a + b = ${M.TOTAL}`)} के साथ, इसलिए ${vec(M.STEADY)}। यहाँ उससे अंतर हर रात आधा हो जाता है: ${M.STEADY[0]} − <i>a</i> चलता है ${[M.S0, S1, S2, S3].map(s => g(M.STEADY[0] - s[0])).join(', ')}।</p>`,
    cam: cam('markov', 14.5, { az: -8 }), lit: 'mkA', look: {}, scene: 'markov',
    fig: "दो स्टेशनों पर बाइकें, रात-दर-रात",
  },
];

// ---------- the breakdowns: one per assembly ----------
const P = (scene, s) => M.phase(scene, s);
const at = (fx, fy, t) => `(${g(fx(t), 2)}, ${g(fy(t), 2)})`;
const mtxt = A => `[[${g(A[0][0], 2)}, ${g(A[0][1], 2)}], [${g(A[1][0], 2)}, ${g(A[1][1], 2)}]]`;
const tOpen = s => 2 * Math.PI * P('open', s), tParam = s => M.PT0 + (M.PT1 - M.PT0) * M.head(P('param', s)), tMotion = s => 4 * M.head(P('motion', s));
const tRates = s => M.slide3(P('rates', s)), tCirc = s => 2 * Math.PI * P('circ', s), tEll = s => 2 * Math.PI * P('eparam', s);
export const PLATES = {
  // opener
  oPath: { text: "0 ≤ t ≤ 2π के लिए हर बिंदु (3 sin t, 2 sin 2t)। यह मूलबिंदु से दो बार गुज़रता है, t = 0 और t = π पर, हर बार अलग दिशा में; शंकु यात्रा की दिशा दिखाते हैं।", facts: () => [["x का परिसर", `−${M.OPEN.a} से ${M.OPEN.a}`], ["y का परिसर", `−${M.OPEN.b} से ${M.OPEN.b}`]] },
  oPoint: { text: "समय t पर बिंदु। इसका x प्रति चक्कर एक बार आगे-पीछे जाता है जबकि इसका y दो बार, और यही पथ को आठ में मोड़ता है।", facts: s => [['t', g(tOpen(s), 2)], ["(x, y)", at(M.ox, M.oy, tOpen(s))]] },
  oDir: { text: `बिंदु जिस ओर जा रहा है: अगले ${M.OPEN.dt} s में इसकी स्थिति का परिवर्तन, ${M.OPEN.dt} से भाग दिया हुआ। छोटे अंतराल लगभग वही तीर देते हैं।`, facts: s => { const [a, b] = M.odir(tOpen(s)); return [['Δx/Δt', g(a, 2)], ['Δy/Δt', g(b, 2)]]; } },
  // 4.1
  pPath: { text: "−2 ≤ t ≤ 2 के लिए वक्र x = t² − 1, y = 2t। t का विलोपन x = y²/4 − 1 देता है, दाईं ओर खुलता एक परवलय।", facts: () => [['start', at(M.px, M.py, M.PT0)], ['end', at(M.px, M.py, M.PT1)]] },
  pTable: { text: "सारणी की पाँच पंक्तियाँ, t = −2 से 2। t के क्रम में जोड़ने पर वे वक्र और उसकी दिशा का रेखाचित्र बनाती हैं।", facts: () => M.P_T.map(t => [`t = ${g(t)}`, at(M.px, M.py, t)]) },
  pPoint: { text: "बिंदु (x(t), y(t)) जैसे t बढ़ता है। यह पूरे समय ऊपर जाता है, क्योंकि y = 2t बढ़ता है; यह t = 0 तक बाईं ओर और उसके बाद दाईं ओर जाता है।", facts: s => [['t', g(tParam(s), 2)], ["(x, y)", at(M.px, M.py, tParam(s))]] },
  // 4.2
  mPath: { text: "0 ≤ t ≤ 4 पर कण का पथ, हर पूरे सेकंड पर उसकी स्थिति के साथ।", facts: () => M.M_T.map(t => [`t = ${t}`, at(M.mx, M.my, t)]) },
  mPoint: { text: "कण। उसकी बाएँ-दाएँ गति x(t) से और ऊपर-नीचे की गति y(t) से, अलग-अलग पढ़ें।", facts: s => { const t = tMotion(s); return [['t', g(t, 2)], ["(x, y)", at(M.mx, M.my, t)], ['moving', `${M.goesX(t)}, ${M.goesY(t)}`]]; } },
  mX: { text: "t के विरुद्ध x(t) = t² − 4t + 5। t = 2 तक घटता, उसके बाद बढ़ता: कण पहले बाईं ओर, फिर दाईं ओर जाता है। निम्नतम, x = 1, सबसे बायाँ बिंदु है।", facts: s => [['x(t)', g(M.mx(tMotion(s)), 2)]] },
  mY: { text: "t के विरुद्ध y(t) = t³ − 6t² + 9t। t = 1 तक बढ़ता, t = 3 तक घटता, फिर बढ़ता: ऊपर, नीचे, ऊपर।", facts: s => [['y(t)', g(M.my(tMotion(s)), 2)]] },
  // 4.3
  rPath: { text: "4.2 का कण, x = t² − 4t + 5, y = t³ − 6t² + 9t।", facts: () => [['p(2)', at(M.mx, M.my, 2)], ['p(4)', at(M.mx, M.my, 4)]] },
  rWorked: { text: `t = ${M.R_A} से t = ${M.R_B} तक जीवा। Δx/Δt = ${g(DXR)}, Δy/Δt = ${g(DYR)}, इसलिए इसकी ढलान ${g(DYR / DXR)} है।`, facts: () => [['Δx/Δt', g(DXR)], ['Δy/Δt', g(DYR)], ['Δy/Δx', g(DYR / DXR)]] },
  rChord: { text: "p(t) से p(t + 1) तक जीवा। इसकी ढलान उस एक सेकंड पर x के सापेक्ष y की औसत परिवर्तन दर है: (Δy/Δt)/(Δx/Δt)।", facts: s => { const a = tRates(s), b = a + 1, dx = M.mx(b) - M.mx(a), dy = M.my(b) - M.my(a); return [['interval', `[${g(a, 2)}, ${g(b, 2)}]`], ['Δy/Δx', Math.abs(dx) < 1e-6 ? "अपरिभाषित (ऊर्ध्वाधर)" : g(dy / dx, 2)]]; } },
  rLegs: { text: "आर-पार का परिवर्तन, Δx, और ऊपर का परिवर्तन, Δy, उस सेकंड पर। एक सेकंड पर वे औसत दरें Δx/Δt और Δy/Δt भी हैं।", facts: s => { const a = tRates(s); return [["Δx", g(M.mx(a + 1) - M.mx(a), 2)], ["Δy", g(M.my(a + 1) - M.my(a), 2)]]; } },
  // 4.4
  cCircle: { text: `(${M.CIRC.h}, ${M.CIRC.k}) के परितः त्रिज्या ${M.CIRC.r} का वृत्त: (x − ${M.CIRC.h})² + (y − ${M.CIRC.k})² = ${M.CIRC.r ** 2}। शंकु वामावर्त दिशा दिखाते हैं।`, facts: () => [['centre', `(${M.CIRC.h}, ${M.CIRC.k})`], ['radius', `${M.CIRC.r}`]] },
  cTurn: { text: "बिंदु (h + r cos t, k + r sin t) और उसकी त्रिज्या। कोण t दाईं ओर की दिशा से वामावर्त मापा जाता है।", facts: s => [['t', g(tCirc(s), 2)], ["(x, y)", at(M.cx, M.cy, tCirc(s))]] },
  cSeg: { text: `A से B तक खंड: 0 ≤ t ≤ 1 के लिए x = −3 + 8t, y = −2 + 4t। इसकी ढलान ${SEGD[1]}/${SEGD[0]} है।`, facts: () => [['A', `(${g(M.SEG.A[0])}, ${g(M.SEG.A[1])})`], ['B', `(${g(M.SEG.B[0])}, ${g(M.SEG.B[1])})`]] },
  cMove: { text: "बिंदु A + t(B − A), A (t = 0) से B (t = 1) तक एक स्थिर गति से चलता हुआ।", facts: s => { const t = M.smooth(0.04, 0.92, P('circ', s)); return [['t', g(t, 2)], ["(x, y)", at(M.sx, M.sy, t)]]; } },
  // 4.5
  iCurve: { text: "x² − xy + y² = 3 वाले सभी बिंदु: एक दीर्घवृत्त, 45° झुका हुआ, y = x के आर-पार सममित।", facts: () => [["x से", `−${M.IMP_X} से ${M.IMP_X}`], ['rightmost', `(${M.IMP_X}, ${g(M.yUp(M.IMP_X))})`]] },
  iPts: { text: "पूर्णांक निर्देशांकों वाले छह बिंदु। हर एक समीकरण को यथार्थ रूप से संतुष्ट करता है।", facts: () => M.IMP_PTS.map(([x, y]) => [`(${g(x)}, ${g(y)})`, `${g(M.imp(x, y))}`]) },
  iLine: { text: "रेखा x = a वक्र को y = (a ± √(12 − 3a²))/2 पर काटती है: एक x के लिए y के दो मान, ऊपरी (लाल) और निचला (नीला)।", facts: s => { const a = M.impA(P('impl', s)); return [['a', g(a, 2)], ["ऊपरी y", g(M.yUp(a), 2)], ["निचला y", g(M.yDn(a), 2)]]; } },
  // 4.6
  kPara: { text: "y = x²/4, या x² = 4y। हर बिंदु P नाभि (0, 1) और नियता y = −1 से बराबर दूरी पर है।", facts: s => { const x = 3 * Math.sin(2 * Math.PI * P('conic', s)), y = M.para(x); return [["नाभि तक", g(M.dist([x, y], [0, M.PARA.p]), 2)], ["नियता तक", g(y + M.PARA.p, 2)]]; } },
  kEll: { text: `x²/9 + y²/4 = 1। किसी भी बिंदु P से नाभियों (±√5, 0) तक की दूरियों का योग ${2 * M.ELL.a} है, दीर्घ अक्ष की लंबाई।`, facts: s => { const t = 2 * Math.PI * P('conic', s), p = [M.ex(t), M.ey(t)], a = M.dist(p, [-M.ELL_C, 0]), b = M.dist(p, [M.ELL_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ + d₂", g(a + b, 2)]]; } },
  kHyp: { text: `x²/4 − y² = 1, अनंतस्पर्शियों y = ±x/2 के बीच दो शाखाएँ। किसी भी बिंदु P से नाभियों (±√5, 0) तक की दूरियों का अंतर ${2 * M.HYP.a} है।`, facts: s => { const y = 1.8 * Math.sin(2 * Math.PI * P('conic', s)), p = [M.hypX(y), y], a = M.dist(p, [-M.HYP_C, 0]), b = M.dist(p, [M.HYP_C, 0]); return [['d₁', g(a, 2)], ['d₂', g(b, 2)], ["d₁ − d₂", g(a - b, 2)]]; } },
  // 4.7
  eCurve: { text: "दीर्घवृत्त x²/9 + y²/4 = 1, (3, 0) से वामावर्त बना, x = 3 cos t, y = 2 sin t से।", facts: () => M.E_T.map((t, i) => [["t = 0", "t = π/2", "t = π", "t = 3π/2"][i], at(M.ex, M.ey, t)]) },
  eCircles: { text: "त्रिज्या 3 और 2 के वृत्त और कोण t की किरण। बड़ा वृत्त बिंदु का x देता है, छोटा उसका y।", facts: s => [['t', g(tEll(s), 2)]] },
  ePoint: { text: "बिंदु (3 cos t, 2 sin t): ठीक वहाँ के नीचे या ऊपर जहाँ किरण बड़े वृत्त से मिलती है, और उसके बराबर ऊँचाई पर जहाँ वह छोटे वृत्त से मिलती है।", facts: s => [['t', g(tEll(s), 2)], ["(x, y)", at(M.ex, M.ey, tEll(s))]] },
  // 4.8
  aU: { text: "u = ⟨3, 1⟩: 3 आर-पार, 1 ऊपर। इसका दिशा कोण लगभग 18.4° है।", facts: () => [['|u|', `√10 ≈ ${M.len(M.VU).toFixed(3)}`]] },
  aV: { text: "v = ⟨1, 2⟩। इसे हिलाने से यह नहीं बदलता: जहाँ भी खींचा जाए वही लंबाई और दिशा।", facts: () => [['|v|', `√5 ≈ ${M.len(M.VV).toFixed(3)}`]] },
  aSum: { text: "u + v = ⟨3 + 1, 1 + 2⟩ = ⟨4, 3⟩, u के आरंभ से v के शीर्ष तक, जब v वहाँ शुरू होता है जहाँ u समाप्त होता है।", facts: () => [["u + v", vec(UV)], ["|u + v|", `${M.len(UV)}`]] },
  aAngle: { text: "u और v के बीच का कोण, अदिश गुणनफल से: cos θ = 5/(√10 · √5) = 1/√2।", facts: () => [["u · v", `${M.VDOT}`], ['θ', `${Math.round(M.VANG)}°`]] },
  // 4.9
  fPath: { text: "कण का पथ, p(t) = ⟨2t, 4t − t²⟩, हर पूरे सेकंड पर उसकी स्थिति के साथ।", facts: () => [0, 1, 2, 3, 4].map(t => [`p(${t})`, vec(M.vp(t))]) },
  fPos: { text: "स्थिति सदिश p(t): इसके घटक कण के निर्देशांक हैं।", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t)', vec(M.vp(t).map(v => +v.toFixed(2)))], ['|p(t)|', g(M.len(M.vp(t)), 2)]]; } },
  fDisp: { text: "अगले सेकंड का विस्थापन, p(t + 1) − p(t) = ⟨2, 3 − 2t⟩: हमेशा 2 दाईं ओर; जब तक 3 − 2t > 0 ऊपर, उसके बाद नीचे।", facts: s => { const t = M.slide9(P('vfun', s)); return [['t', g(t, 2)], ['p(t + 1) − p(t)', `⟨2, ${g(3 - 2 * t, 2)}⟩`]]; } },
  // 4.10
  dArea: { text: `आव्यूह के स्तंभों पर समांतर चतुर्भुज। इसका क्षेत्रफल |ad − bc| है: हर क्षण ${DA}, क्योंकि एक भुजा को दूसरी के अनुदिश सरकाने पर आधार और ऊँचाई वही रहते हैं।`, facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [['matrix', mtxt(A)], ["ad − bc", g(M.det(A), 2)]]; } },
  dCols: { text: "आव्यूह के दो स्तंभ, मूलबिंदु से सदिशों के रूप में खींचे गए। लाल ⟨3, 1⟩ ही रहता है; नीला उसके अनुदिश सरकता है।", facts: s => { const A = M.sheared(M.shear(P('mat', s))); return [["स्तंभ 1", vec([A[0][0], A[1][0]])], ["स्तंभ 2", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  // 4.11
  nSquare: { text: `इकाई वर्ग और उसके भीतर का कागज़, I से A तक और वापस ले जाया गया। A हर क्षेत्रफल को ${DA} से गुणा करता है; A⁻¹ उसे ${DA} से भाग देता है।`, facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [['matrix', mtxt(A)], ['area', g(M.det(A), 2)]]; } },
  nCols: { text: "i और j कहाँ पहुँचते हैं: ले जाने वाले आव्यूह के स्तंभ।", facts: s => { const A = M.lerpM(M.I2, M.MA, M.invU(P('inv', s))); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  nSing: { text: "आव्यूह [[2, 1], [4, 2]]: इसके स्तंभ ⟨2, 4⟩ और ⟨1, 2⟩ एक रेखा पर हैं, इसलिए वर्ग क्षेत्रफल 0 के खंड में चपटा हो जाता है। कई बिंदु एक ही बिंदु पर पहुँचते हैं, इसलिए कुछ उन्हें वापस नहीं भेज सकता।", facts: () => [['det', `${M.det(M.MS)}`], ['inverse', 'none']] },
  // 4.12
  lSquare: { text: "इकाई वर्ग और उसके चारों ओर का ग्रिड, तल के साथ घुमाए गए। लंबाइयाँ, कोण और क्षेत्रफल बने रहते हैं।", facts: s => [['θ', `${g(M.rotDeg(P('lin', s)), 1)}°`], ['det', '1']] },
  lCols: { text: "i और j के प्रतिबिंब। वे आव्यूह के स्तंभ हैं: ⟨cos θ, sin θ⟩ और ⟨−sin θ, cos θ⟩।", facts: s => { const A = M.rot(M.rotDeg(P('lin', s))); return [['L(i)', `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ['L(j)', `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  lPoint: { text: `⟨3, 1⟩ = 3i + j, इसलिए इसका प्रतिबिंब 3L(i) + L(j) है। ${M.ROT}° पर वह 3⟨0, 1⟩ + ⟨−1, 0⟩ = ⟨−1, 3⟩ है।`, facts: s => { const p = M.app(M.rot(M.rotDeg(P('lin', s))), M.LP); return [['image', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.13
  cmSquare: { text: "इकाई वर्ग A (चौथाई घुमाव) से, फिर B (हर x को दोगुना) से। परिणाम एकल आव्यूह BA के अंतर्गत वर्ग है।", facts: s => { const u = P('comp', s); return [['stage', M.compStage(u)], ['matrix', mtxt(M.compM(u))]]; } },
  cmCols: { text: "i और j के प्रतिबिंब: अब तक के आव्यूह के स्तंभ। BA के अंतर्गत वे ⟨0, 1⟩ और ⟨−2, 0⟩ हैं।", facts: s => { const A = M.compM(P('comp', s)); return [["i →", `⟨${g(A[0][0], 2)}, ${g(A[1][0], 2)}⟩`], ["j →", `⟨${g(A[0][1], 2)}, ${g(A[1][1], 2)}⟩`]]; } },
  cmPoint: { text: "⟨1, 2⟩ को A ने ⟨−2, 1⟩ पर घुमाया, फिर B ने ⟨−4, 1⟩ तक खींचा। दूसरे क्रम, AB, में यह ⟨−2, 2⟩ पर पहुँचता।", facts: s => { const p = M.app(M.compM(P('comp', s)), M.CP); return [['now', `⟨${g(p[0], 2)}, ${g(p[1], 2)}⟩`]]; } },
  // 4.14
  mkA: { text: `हर सुबह A पर बाइकें। A की बाइकों में से ${g(M.TM[0][0] * 100)}% रुकती हैं; B की ${g(M.TM[0][1] * 100)}% आती हैं।`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["A पर", g(M.stateN(d)[0], 2)]]; } },
  mkB: { text: `हर सुबह B पर बाइकें। B की बाइकों में से ${g(M.TM[1][1] * 100)}% रुकती हैं; A की ${g(M.TM[1][0] * 100)}% आती हैं।`, facts: s => { const d = M.nightOf(P('markov', s)); return [['night', `${d}`], ["B पर", g(M.stateN(d)[1], 2)]]; } },
  mkSteady: { text: `स्थिर अवस्था ⟨${M.STEADY[0]}, ${M.STEADY[1]}⟩: ${M.STEADY[0]} का ${g(M.TM[1][0] * 100)}% A छोड़ता है, और ${M.STEADY[1]} का ${g(M.TM[0][1] * 100)}% आता है, हर दिशा में ${g(M.TM[1][0] * M.STEADY[0])}।`, facts: () => [["T s", vec(M.app(M.TM, M.STEADY))]] },
};
