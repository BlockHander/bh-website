// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "लाप्लास रूपांतरण", sub: "कलन को बीजगणित में बदलना",
    body: `
      <p class="lede">लाप्लास रूपांतरण समय <i>t</i> के फलन को एक नए चर <i>s</i> के फलन में बदल देता है। अवकलज <i>s</i> से गुणा बन जाते हैं, इसलिए अवकल समीकरण एक बीजगणित की समस्या बन जाता है।</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>ऊपरी पट्टिका ${t(String.raw`f(t) = e^{t/2}`)} के लिए ${t(String.raw`e^{-st}f(t)`)} दिखाती है; उसका लाल क्षेत्रफल एक संख्या है। <i>s</i> बदलिए और क्षेत्रफल बदल जाता है: निचली पट्टिका हर क्षेत्रफल को एक ऊँचाई के रूप में दर्ज करती है। वह वक्र ही रूपांतरण है।</p>
      <p>रूपांतरण वहाँ चमकता है जहाँ पिछला अध्याय जूझता था: चालू-बंद होने वाला प्रणोदन (5.3), अचानक प्रहार (5.4), और किसी भी निवेश के प्रति अनुक्रिया (5.5)।</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "हर s के लिए एक क्षेत्रफल",
  },
  {
    kicker: '5.1', title: "परिभाषा और सारणी", sub: "सामान्य फलनों के रूपांतरण",
    body: `
      <p class="lede">${t(String.raw`f(t) = e^{at}`)} के लिए समाकल ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)} है, जो केवल तब परिमित होता है जब <i>s</i> &gt; <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p><i>a</i> = ½ और <i>s</i> = ${M.S_EX} के साथ, लाल क्षेत्रफल ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)} है। जैसे-जैसे <i>s</i> ½ की ओर घटता है, समाकल्य अधिक धीरे क्षय होता है, क्षेत्रफल बढ़ता है, और ½ पर वह अनंत हो जाता है: वह बिंदीदार रेखा।</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>रूपांतरण रैखिक है, और ${t('e^{at}')} से गुणा करने पर वह खिसक जाता है: ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}। खंडशः समाकलन से वह नियम मिलता है जो इसे उपयोगी बनाता है:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>समाकल तब मौजूद होता है जब <i>f</i> खंडशः संतत हो और किसी ${t(String.raw`Ce^{at}`)} से तेज़ न बढ़े।</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "आरंभिक मान समस्याओं को हल करना", sub: "रूपांतरित कीजिए, हल कीजिए, प्रतिलोम लीजिए",
    body: `
      <p class="lede">समीकरण को, आरंभिक प्रतिबंधों सहित, रूपांतरित कीजिए, <i>Y</i>(<i>s</i>) के लिए हल कीजिए, फिर सारणी से <i>y</i>(<i>t</i>) वापस पढ़िए।</p>
      <p>${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)} के लिए:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>हर टुकड़ा सारणी में है, इसलिए</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>आरंभिक प्रतिबंध शुरू में ही डाल दिए गए, इसलिए कोई अचर बैठाने को नहीं बचता। ${t(String.raw`s^2 - s - 2`)} के मूल, यानी <i>Y</i> के <b>ध्रुव</b>, अभिलक्षणिक समीकरण के मूल हैं: हर ध्रुव <i>p</i> एक पद ${t('e^{pt}')} देता है। 2 पर स्थित ध्रुव हल को बढ़ाता है; <i>t</i> = 2 तक वह ${f(M.yivp(2))} होता है, लगभग सब नीले पद से।</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "सोपान फलन", sub: "चालू-बंद होने वाला प्रणोदन",
    body: `
      <p class="lede">इकाई सोपान ${t('u_c(t)')} <i>t</i> = <i>c</i> से पहले 0 और बाद में 1 होता है। एक स्पंद जो 1 से 4 तक चालू रहता है, ${t(String.raw`u_1(t) - u_4(t)`)} है।</p>
      <p>किसी फलन को <i>c</i> से विलंबित करने पर उसका रूपांतरण ${t('e^{-cs}')} से गुणा हो जाता है:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)} के लिए:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>और ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)}, ${t(String.raw`1 - e^{-t}`)} का रूपांतरण है। इसे 1 और 4 से खिसकाने पर:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>प्रणोदन चालू रहने तक अनुक्रिया 1 की ओर चढ़ती है, <i>t</i> = 4 पर ${f(M.ystep(M.OFF), 3)} तक पहुँचती है, फिर क्षय होती है। एक ही सूत्र समय के तीनों खंडों को समेट लेता है।</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "आवेग", sub: "डेल्टा फलन",
    body: `
      <p class="lede">हथौड़े का प्रहार लगभग शून्य समय में एक परिमित आवेग देता है। <i>t</i> = <i>c</i> पर आदर्श प्रहार <b>डेल्टा फलन</b> δ(<i>t</i> − <i>c</i>) है: <i>c</i> को छोड़कर हर जगह शून्य, कुल क्षेत्रफल 1 के साथ।</p>
      <p>यह क्षेत्रफल 1 वाले उत्तरोत्तर ऊँचे और संकरे स्पंदों की सीमा है, और इसका रूपांतरण उनके रूपांतरणों की सीमा है:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)} वाले एक द्रव्यमान पर, जो विरामावस्था में है, <i>t</i> = π पर प्रहार होता है:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>प्रहार तक कुछ नहीं होता। फिर द्रव्यमान आवेग के आकार के बराबर वेग 1 से विरामावस्था छोड़ता है, और झूलकर स्थिर हो जाता है। वह <i>t</i> = π + π/4 पर सबसे ऊँचा उठता है, ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)} तक।</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "t = π पर एक प्रहार",
  },
  {
    kicker: '5.5', title: "संवलन", sub: "किसी भी निवेश के प्रति अनुक्रिया",
    body: `
      <p class="lede">गुणनफल का रूपांतरण रूपांतरणों का गुणनफल नहीं होता, पर <b>संवलन</b> का रूपांतरण होता है:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>विरामावस्था से ${t(String.raw`y'' + 2y' + 2y = g(t)`)} के लिए, ${t(String.raw`Y = H(s)G(s)`)} <b>स्थानांतरण फलन</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)} के साथ। इसका प्रतिलोम ${t(String.raw`h(t) = e^{-t}\sin t`)} 5.4 की आवेग अनुक्रिया है, और</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>इसे प्रहारों के योग की तरह पढ़िए: हर पिछले समय τ पर निवेश एक छोटा आवेग ${t(String.raw`g(\tau)\,d\tau`)} है, और समय <i>t</i> पर उसका प्रभाव उसका ${t(String.raw`h(t - \tau)`)} गुना है।</p>
      <p>ऊपरी पट्टिका पलटी हुई अनुक्रिया ${t(String.raw`h(t - \tau)`)} को स्पंद ${t(String.raw`g = u_1 - u_4`)} के साथ खिसकाती है; उनके गुणनफल का लाल क्षेत्रफल <i>y</i>(<i>t</i>) है, जो नीचे खींचा गया है। एक <i>h</i> हर निवेश की अनुक्रिया दे देता है।</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) गुणा f(t) = e^(t/2): मिलकर e^(−(s − ½)t), जो s > ½ होने पर क्षय होता है।", facts: s => [['s', ff(sAt(s))], ["क्षय दर", ff(sAt(s) - M.A1)]] },
  area: { text: "इसके नीचे 0 से ∞ तक का क्षेत्रफल। इसका मान F(s) है।", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½): हर बिंदु ऊपर की पट्टिका का एक क्षेत्रफल है।", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "s = ½ पर समाकल्य क्षय होना बंद कर देता है और क्षेत्रफल अनंत है। रूपांतरण केवल s > ½ के लिए मौजूद है।", facts: () => [['s', '½']] },
  sNow: { text: "वर्तमान s, और क्षेत्रफल एक ऊँचाई के रूप में।", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "ध्रुव s = 2 से आया पद: गुणांक 1/3, बढ़ता हुआ।", facts: () => [["t = 2 पर", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "ध्रुव s = −1 से आया पद: गुणांक 2/3, क्षय होता हुआ।", facts: () => [["t = 2 पर", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "उनका योग, यानी हल: y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0।", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "क्षय होता पद (धूसर) और बढ़ता पद (नीला), गतिमान t पर एक के ऊपर एक।",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "प्रणोदन: t = 1 से t = 4 तक 1, अन्यथा 0।", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "पूरा हल, एक सूत्र में।", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "समय बीतने के साथ अनुक्रिया: वह तभी शुरू होती है जब प्रणोदन शुरू होता है।", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "y″ + 2y′ + 2y = δ(t − π) वाला एक द्रव्यमान, विरामावस्था में।", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "t = π पर आवेग, तीर के रूप में खींचा गया क्योंकि उसकी कोई ऊँचाई नहीं, केवल क्षेत्रफल है: 1।", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "अनुक्रिया: शून्य, फिर e^(−(t−π)) sin(t − π)।", facts: () => [["शिखर पर", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "निवेश स्पंद g।", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ): उलटी की गई आवेग अनुक्रिया, जिसकी शुरुआत τ = t पर है।", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ)। इसका क्षेत्रफल, ∫₀ᵗ h(t − τ)g(τ) dτ, समय t पर अनुक्रिया है।", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "हर t के लिए y = h ∗ g: स्पंद के प्रति अनुक्रिया।", facts: () => [["सर्वाधिक ऊँची", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "वर्तमान t और उसका क्षेत्रफल, एक ऊँचाई के रूप में।", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
