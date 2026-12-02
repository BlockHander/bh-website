// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "प्रणोदित दोलन", sub: "कमानी को धक्का देना, और अनुनाद",
    body: `
      <p class="lede">झूले को उसके झूलने के ताल में धक्का दीजिए और वह हर बार ऊँचा जाता है। प्रणोदित समीकरण दाएँ पक्ष में एक चालक पद जोड़ देता है:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>लाल द्रव्यमान का <i>m</i> = 1 और <i>k</i> = 1 है, इसलिए वह स्वाभाविक रूप से ω₀ = 1 rad/s पर झूलता है, और उसे cos <i>t</i> से धकेला जाता है, ठीक उसी आवृत्ति पर, बिना किसी अवमंदन के। उसका झूला हर चक्र में एक निश्चित मात्रा से बढ़ता है, बिना किसी सीमा के।</p>
      <p>अध्याय विशिष्ट हल दो तरीकों से खोजता है (4.1, 4.2), फिर देखता है कि चालक बल कमानी के साथ क्या करता है: स्पंद (4.3), अनुनाद (4.4) और अवमंदित निकाय की स्थिर अनुक्रिया (4.5)।</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "अनिर्धारित गुणांक", sub: "उत्तर के रूप का अनुमान लगाइए",
    body: `
      <p class="lede">प्रणोदित रैखिक समीकरण का हर हल एक विशिष्ट हल <i>Y</i> और अप्रणोदित समीकरण के व्यापक हल का योग होता है:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>जब प्रणोदन बहुपद, चरघातांकी, ज्या या कोज्या, या इनके गुणनफल हो, तो <i>Y</i> का वही रूप होता है, अज्ञात गुणांकों के साथ:</p>
      <table class="data">
        <tr><th>प्रणोदन</th><th>अनुमान</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td>घात <i>n</i> का बहुपद</td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} या ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>यदि अनुमान का कोई पद पहले से अप्रणोदित समीकरण को हल करता है, तो अनुमान को <i>t</i> (या ${t('t^2')}) से गुणा कीजिए।</p>
      <p>${t(String.raw`y'' + 3y' + 2y = 2t + 3`)} के लिए, <i>Y</i> = <i>At</i> + <i>B</i> आज़माइए: ${t(String.raw`3A + 2At + 2B = 2t + 3`)}, इसलिए <i>A</i> = ${M.UA}, <i>B</i> = ${M.UB}, और <i>Y</i> = <i>t</i>। मूल −1 और −2 के साथ,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>चरघातांकी पद मिट जाते हैं, इसलिए हर हल अंत में नीली रेखा <i>Y</i> = <i>t</i> के साथ आ जाता है। <i>y</i>(0) = 1, <i>y</i>′(0) = 0 से: ${t(String.raw`y = t + e^{-t}`)}।</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "प्राचल विचरण", sub: "किसी भी प्रणोदन के लिए एक विशिष्ट हल",
    body: `
      <p class="lede">जब प्रणोदन उन रूपों में से कोई नहीं होता, जैसे sec <i>t</i>, तो अचरों को बदलने दीजिए: ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)} खोजिए।</p>
      <p>${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} की शर्त <i>Y</i>′ को सरल रखती है, और फिर समीकरण ${t(String.raw`y'' + p y' + q y = g`)} देता है</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>${t(String.raw`y'' + y = \sec t`)} के लिए ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)} लीजिए, <i>W</i> = 1 के साथ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>आकृति दोनों टुकड़ों को एक गतिमान <i>t</i> पर ऊपर-नीचे रखती है: धूसर ${t(String.raw`u_1\cos t`)}, फिर नीला ${t(String.raw`u_2\sin t`)}, और अंत में लाल <i>Y</i>। यह विधि किसी भी संतत <i>g</i> के लिए काम करती है; कीमत है दो समाकलन जो कठिन हो सकते हैं।</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "स्पंद", sub: "प्राकृतिक आवृत्ति के पास चालन",
    body: `
      <p class="lede">एक अवमंदनरहित कमानी, ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)}, विरामावस्था से शुरू होती है। उसकी प्राकृतिक आवृत्ति 1 है; धक्का ${M.BW} पर है।</p>
      <p>अनिर्धारित गुणांक ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)} देते हैं, और आरंभिक प्रतिबंध स्वाभाविक गति जोड़ देते हैं:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>दूसरा रूप ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)} से आता है। यह औसत आवृत्ति 0.9 पर एक तेज़ तरंग है, एक धीमे आवरण ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)} के भीतर।</p>
      <p>झूला तब बढ़ता है जब धक्का और गति ताल में हों, फिर ताल से बाहर होते-होते शून्य तक मिट जाता है, हर ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} समय मात्रक पर। दो गिटार के तार, थोड़े बेसुरे, ध्वनि में यही पैटर्न बनाते हैं: एक स्वर जो उभरता और मद्धम होता है।</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "स्पंद: ω = 0.8, ω₀ = 1",
  },
  {
    kicker: '4.4', title: "अनुनाद", sub: "ठीक प्राकृतिक आवृत्ति पर चालन",
    body: `
      <p class="lede">${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)} के लिए अनुमान ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} विफल होता है: वह अप्रणोदित समीकरण को हल करता है। <i>t</i> से गुणा कीजिए।</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>विरामावस्था से, <i>F</i> = ω₀ = 1 के साथ, यही पूरा हल है: ${t(String.raw`y = \tfrac{t}{2}\sin t`)}। आवरण ±<i>t</i>/2 (नीला) बिना सीमा के बढ़ता है। यह ω → ω₀ पर स्पंदों की सीमा है: स्पंद आवर्त ${t(String.raw`2\pi/|\omega_0 - \omega|`)} अनंत हो जाता है, और झूले को मद्धम होने का मौका ही नहीं मिलता।</p>
      <p>हर चक्र में धक्का वेग के ताल में रहता है, इसलिए वह हमेशा धनात्मक कार्य करता है, और ऊर्जा बढ़ती रहती है। किसी वास्तविक संरचना में कुछ न कुछ हार मान लेता है: अवमंदन आयाम को सीमित कर देता है (4.5), या कमानी हुक के नियम का पालन करना बंद कर देती है, या टूट जाती है।</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "अवमंदित प्रणोदित गति", sub: "क्षणिक, स्थिर अवस्था और अनुक्रिया वक्र",
    body: `
      <p class="lede">अवमंदन जोड़िए: ${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}। समघात भाग अब मिट जाता है, यह <b>क्षणिक</b> है, और जो बचता है वह <b>स्थिर अवस्था</b> है, चालक आवृत्ति पर एक तरंग:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>जहाँ पश्चता ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)} है। ऊपरी पट्टिका <i>A</i> को ω के विरुद्ध खींचती है; निचली पट्टिका गतिमान ω के लिए प्रणोदन (नीला) और अनुक्रिया (लाल) दिखाती है।</p>
      <ul>
        <li>धीमा चालन: <i>A</i> → <i>F</i>/<i>k</i> = 1, ताल में (φ → 0)।</li>
        <li>ω₀ के पास: <i>A</i> का शिखर ω ≈ ${f(M.W_PEAK, 3)} पर <i>A</i> ≈ ${f(M.A_PEAK)} के साथ है; ठीक ω = 1 पर, <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)} और φ = π/2।</li>
        <li>तेज़ चालन: <i>A</i> → 0, और द्रव्यमान धक्के के विपरीत चलता है (φ → π)।</li>
      </ul>
      <p>कम अवमंदन शिखर को ऊँचा और संकरा बनाता है। यही समीकरण एक RLC परिपथ, ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)}, को चलाता है, जिसमें द्रव्यमान की जगह प्रेरकत्व, अवमंदन की जगह प्रतिरोध और कठोरता की जगह 1/<i>C</i> है: रेडियो अपने शिखर को किसी स्टेशन की आवृत्ति पर रखकर उसी स्टेशन से मिलता है।</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) और स्थिर अवस्था",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "कमानी पर एक अवमंदनरहित द्रव्यमान, m = 1 और k = 1: प्राकृतिक आवृत्ति 1 rad/s, आवर्त 2π।", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "चालक बल cos t, ठीक प्राकृतिक आवृत्ति पर।", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "रेखाएँ ±t/2। अनुक्रिया हर झूले में एक बार इन्हें छूती है।", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t: हर झूला पिछले से थोड़ा बड़ा।", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t: At + B आज़माइए, और t के पदों व अचरों का मिलान करने पर A = 1, B = 0 मिलता है।", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "अन्य आरंभिक प्रतिबंधों के हल। चरघातांकी पद मिट जाते हैं, इसलिए वे सब रेखा से मिल जाते हैं।", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "y(0) = 1, y′(0) = 0 वाला हल: c₁ = 1, c₂ = 0।", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "एक और हल, जब c₁ और c₂ एक वृत्त पर घूमते हैं।", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "y″ + y = 0 के हल। उनका व्रोन्स्कियन cos²t + sin²t = 1 है।", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t, ±π/2 पर अपरिभाषित है, इसलिए हल उनके बीच रहता है।", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "प्राचल विचरण से प्राप्त विशिष्ट हल।", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t) (धूसर) और u₂ sin t = t sin t (नीला), Y बनाने के लिए एक के ऊपर एक रखे हुए।",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t)। नीला बिंदु वह है जहाँ यह t = 10π पर शून्य पर लौटता है।`, facts: () => [['amplitude', ff(M.BAMP)], ["शांत हर", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "पूरा हल: आवरण के भीतर 0.9 की एक तरंग।", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "समय बीतने के साथ अनुक्रिया।", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "चालक आवृत्ति के विरुद्ध स्थिर अवस्था का आयाम, c = 0.25 के लिए।", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `सबसे बड़ी अनुक्रिया, ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)} पर।`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "वर्तमान चालक आवृत्ति और उसका आयाम।", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "धक्का, cos ωt।", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "क्षणिक के बाद जो बचता है: वही आवृत्ति, A(ω) से मापी हुई और φ से विलंबित।", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
