// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "अवकलज", sub: "किसी बिंदु पर ढाल",
    body: `
      <p class="lede">अवकलज यह मापता है कि किसी फलन का मान एक निवेश पर कितनी तेज़ी से बदल रहा है: यानी एक बिंदु पर उसके आलेख की ढलान।</p>
      <p>ऊपर का आलेख <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i> है। लाल रेखा इसे वक्र जितनी ही तीव्रता से छूती है: यही <b>स्पर्श रेखा</b> है। नीचे का आलेख हर <i>x</i> पर स्पर्श रेखा की ढलान दिखाता है। यह एक नया फलन है, <b>अवकलज</b>, <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1।</p>
      <p>जहाँ <i>f</i> बढ़ता है, वहाँ <i>f</i> ′ धनात्मक होता है। जहाँ <i>f</i> घटता है, वहाँ <i>f</i> ′ ऋणात्मक होता है। शिखर और गर्त पर, <i>x</i> = ±1, स्पर्श रेखा क्षैतिज होती है और <i>f</i> ′ = 0 होता है।</p>
      <p>इस अध्याय में अवकलज को सीमा के रूप में परिभाषित किया गया है, आँकड़ों से उसका अनुमान लगाया गया है, यह देखा गया है कि वह कहाँ मौजूद नहीं होता, और ऐसे नियम बनाए गए हैं जिनसे उसे सीमा के बिना निकाला जा सकता है।</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "एक फलन और उसका अवकलज",
  },
  {
    kicker: '2.1', title: "परिवर्तन की दरें", sub: "छेदक रेखा से स्पर्श रेखा तक",
    body: `
      <p class="lede">एक गाड़ी <i>t</i> सेकंड बाद <i>s</i>(<i>t</i>) = <i>t</i>² मीटर पर है। <i>t</i> = ${SA} s पर उसकी चाल कितनी है?</p>
      <p>[${SA}, ${SA} + <i>h</i>] पर <b>औसत परिवर्तन दर</b> बिंदुओं <i>P</i> और <i>Q</i> से गुज़रने वाली <b>छेदक रेखा</b> की ढलान है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>औसत वेग (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>जैसे-जैसे <i>h</i> → 0, <i>Q</i> खिसककर <i>P</i> में मिल जाता है, छेदक रेखा स्पर्श रेखा बन जाती है, और औसत मान ${M.ds(SA)} के करीब पहुँचते हैं। <i>t</i> = ${SA} पर <b>तात्क्षणिक परिवर्तन दर</b> ${M.ds(SA)} m/s है, जो <i>P</i> पर स्पर्श रेखा की ढलान है।</p>
      <p>दर की इकाई है निर्गत की इकाई प्रति निवेश की इकाई: यहाँ मीटर प्रति सेकंड।</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "छेदक रेखा स्पर्श रेखा बन जाती है",
  },
  {
    kicker: '2.2', title: "अवकलज", sub: "अंतर भागफलों की सीमा",
    body: `
      <p class="lede"><i>x</i> = <i>a</i> पर <i>f</i> का अवकलज छेदक ढलानों की सीमा है, यदि वह सीमा मौजूद हो:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>दोनों रूप एक ही सीमा हैं, जहाँ <i>x</i> = <i>a</i> + <i>h</i>। जब यह मौजूद हो, तो <i>f</i>, <i>a</i> पर <b>अवकलनीय</b> कहलाता है।</p>
      <p><i>a</i> को बदलने दीजिए, तो <i>f</i> ′ एक फलन बन जाता है। <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i> के लिए, विस्तार कीजिए और <i>h</i> को काट दीजिए:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>), <i>y</i> ′, <i>dy</i>/<i>dx</i> और (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) सभी इसी के नाम हैं। <i>x</i> = ${PA} पर, <i>f</i> ′(${PA}) = ${M.dg(PA)}, इसलिए वहाँ स्पर्श रेखा ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)} है।</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ f का ढाल आलेखित करता है",
  },
  {
    kicker: '2.3', title: "अवकलजों का आकलन", sub: "मानों की सारणी से",
    body: `
      <p class="lede">सारणी से अवकलज का केवल अनुमान लगाया जा सकता है, निकटतम पाठ्यांकों के बीच छेदक रेखा की ढलान से। कॉफ़ी ठंडी हो रही है; <i>T</i> ′(${C.at}) का अनुमान लगाने के लिए <i>t</i> = ${C.at} के दोनों ओर के पाठ्यांक लीजिए:</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>संदर्भ में: <i>t</i> = ${C.at} min पर तापमान लगभग ${f(-M.ESTIMATE, 1)} °C प्रति मिनट की दर से गिर रहा है। इकाई: <i>T</i> की इकाई प्रति <i>t</i> की इकाई।</p>
      <p>नीले रंग में, <b>सममित अंतर भागफल</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> सिकुड़कर वास्तविक स्पर्श रेखा पर आ जाता है, जिसकी ढलान ${f(M.dT(C.at))} है।</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "T′(7) का आकलन",
  },
  {
    kicker: '2.4', title: "अवकलनीयता और सांतत्य", sub: "जहाँ अवकलज विफल होता है",
    body: `
      <p class="lede">यदि <i>f</i>, <i>a</i> पर अवकलनीय है, तो <i>f</i>, <i>a</i> पर संतत है। इसका विलोम सत्य नहीं है।</p>
      <p>अवकलज के लिए ज़रूरी है कि बाएँ (नीली) और दाएँ (लाल) से छेदक ढलानें <b>एक ही परिमित</b> संख्या के पास पहुँचें। <i>x</i> = 0 पर:</p>
      <table class="data">
        <tr><th></th><th>बायाँ</th><th>दायाँ</th></tr>
        <tr><td>कोना, |<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>नुकीला बिंदु, <i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>ऊर्ध्वाधर स्पर्श रेखा, <i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>उछाल</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>पहले तीन 0 पर संतत हैं पर वहाँ अवकलनीय नहीं हैं; उछाल वाला तो संतत भी नहीं है।</p>
      <p><b>एक जोड़।</b> <i>g</i>(<i>x</i>) = <i>x</i>², <i>x</i> ≤ ${M.PIECE.at} के लिए, और 2<i>x</i> − 1, <i>x</i> > ${M.PIECE.at} के लिए। <i>x</i> = ${M.PIECE.at} पर दोनों खंड ${M.PIECE.left(M.PIECE.at)} देते हैं, इसलिए <i>g</i> संतत है; ढलानें ${M.PIECE.dleft(M.PIECE.at)} और ${M.PIECE.dright(M.PIECE.at)} बराबर हैं, इसलिए <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}। पहले सांतत्य जाँचिए: उसके बिना ढलानों का मेल कोई मायने नहीं रखता।</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "x = 0 पर बाएँ और दाएँ छेदक",
  },
  {
    kicker: '2.5', title: "घात नियम", sub: "घात को नीचे लाइए, उसमें एक घटाइए",
    body: `
      <p class="lede">किसी भी वास्तविक संख्या <i>n</i> के लिए, ${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}।</p>
      <p><b>ऐसा क्यों, <i>n</i> = 3 के लिए।</b> भुजा <i>x</i> वाले घन को Δ<i>x</i> से बढ़ाइए:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>तीनों लाल पट्टिकाएँ 3<i>x</i>²Δ<i>x</i> हैं; नीली छड़ें और काला कोना Δ<i>x</i> से भी तेज़ी से लुप्त हो जाते हैं। <i>x</i> = ${M.CUBE.x} पर आयतन भुजा की प्रति इकाई ${M.cubeSlope} घन इकाई की दर से बढ़ता है।</p>
      <p>पहले मूलों और व्युत्क्रमों को घात के रूप में लिखिए:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>घात के रूप में</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>घातांक अचर होना चाहिए: 2<sup><i>x</i></sup> घात फलन नहीं है।</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³, खोलकर",
  },
  {
    kicker: '2.6', title: "योग और अचर गुणज", sub: "पद-दर-पद अवकलन कीजिए",
    body: `
      <p class="lede">अवकलज योग, अंतर और अचर गुणकों में से होकर गुज़रते हैं, और अकेले अचर का अवकलज 0 होता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>आकृति में, <i>u</i> = <i>x</i>²/2 (नीला) की ढलान <i>x</i> है और <i>v</i> = 3 − <i>x</i> (धूसर) की ढलान −1 है। हर <i>x</i> पर <i>u</i> + <i>v</i> (काला) की ढलान उनका योग, <i>x</i> − 1, है। अचर 3 <i>v</i> को झुकाए बिना ऊपर उठा देता है।</p>
      <p><b>उदाहरण।</b> पद-दर-पद:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>इसलिए <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}। −2 का कोई योगदान नहीं होता।</p>
      <p>पहले तोड़ लीजिए: (<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup> का अवकलज 1 − 3/<i>x</i>² है।</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "ढाल जुड़ते हैं",
  },
  {
    kicker: '2.7', title: "ज्या, कोज्या, eˣ और ln x", sub: "चार अवकलज जो आपको आने चाहिए",
    body: `
      <p class="lede"><i>x</i> रेडियन में हो तो:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sin <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sin <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>ऊपर।</b> नीला बिंदु sin <i>x</i> की ढलान आलेखित करता है, और cos <i>x</i> बनाता है: <i>x</i> = 0 पर 1, शिखरों पर 0, ±π पर −1।</p>
      <p><b>नीचे।</b> <i>e</i><sup><i>x</i></sup> अपना ही अवकलज है: उसकी ढलान उसकी ऊँचाई के बराबर है (बिंदुदार)। ln <i>x</i>, <i>y</i> = <i>x</i> में उसका दर्पण प्रतिबिंब है, इसलिए ढलानें व्युत्क्रम हैं: (<i>a</i>, <i>e</i><sup><i>a</i></sup>) पर <i>e</i><sup><i>a</i></sup>, (<i>e</i><sup><i>a</i></sup>, <i>a</i>) पर 1/<i>e</i><sup><i>a</i></sup>।</p>
      <p><b>उदाहरण।</b> 2.6 के नियमों से:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p><i>x</i> = ${M.MIX.at} पर: 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}।</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "sin x, eˣ और ln x के ढाल",
  },
  {
    kicker: '2.8', title: "गुणनफल नियम", sub: "अवकलजों का गुणनफल नहीं",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede"><i>f</i>·<i>g</i> को उस आयत का क्षेत्रफल मानिए जिसकी भुजाएँ <i>f</i> और <i>g</i> हैं।</p>
      <p><i>x</i> को Δ<i>x</i> से बढ़ाइए। क्षेत्रफल में एक लाल पट्टी <i>f</i>·Δ<i>g</i>, एक नीली पट्टी <i>g</i>·Δ<i>f</i>, और एक काला कोना Δ<i>f</i>·Δ<i>g</i> जुड़ता है। Δ<i>x</i> से भाग दीजिए और उसे 0 की ओर जाने दीजिए: पट्टियाँ <i>f g</i> ′ + <i>g f</i> ′ देती हैं, और कोना लुप्त हो जाता है।</p>
      <p><b>सारणी से।</b> <i>f</i>(2) = ${M.PROD.f}, <i>f</i> ′(2) = ${M.PROD.df}, <i>g</i>(2) = ${M.PROD.g}, <i>g</i> ′(2) = ${M.PROD.dg}। <i>h</i> = <i>f g</i> के लिए:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>न कि <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}। यही आकृति है: भुजाएँ ${M.PROD.f} और ${M.PROD.g}, जो <i>x</i> की प्रति इकाई ${M.PROD.df} और ${M.PROD.dg} की दर से बढ़ रही हैं।</p>
      <p><b>सूत्रों से।</b> (<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2)।</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "क्षेत्रफल f·g, बढ़ता हुआ",
  },
  {
    kicker: '2.9', title: "भागफल नियम", sub: "हर × अंश का अवकलज − अंश × हर का अवकलज",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">क्रम मायने रखता है: ऊपर के दोनों पदों की अदला-बदली करने से चिह्न उलट जाता है।</p>
      <p><b>उदाहरण।</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1): <i>f</i> = 3<i>x</i> + 1, <i>f</i> ′ = 3, <i>g</i> = <i>x</i>² + 1, <i>g</i> ′ = 2<i>x</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p><i>x</i> = ${M.QUOT.at} पर: <i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}। अवकलजों को भाग देना, 3/(2·1) = 3/2, गलत है, चिह्न में भी।</p>
      <p>नीला वक्र <i>q</i> ′ है। यह वहाँ शून्य को काटता है जहाँ स्पर्श रेखा समतल होती है: शिखर पर (<i>x</i> = ${f(M.QPEAK, 3)}) और तल पर (<i>x</i> = ${f(M.QLOW, 3)})।</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q और उसका ढाल q′",
  },
  {
    kicker: '2.10', title: "स्पर्शज्या, कोटिस्पर्शज्या, छेदक, कोटिछेदक", sub: "ज्या, कोज्या और भागफल नियम से",
    body: `
      <p class="lede">प्रत्येक को sin और cos के भागफल के रूप में लिखिए और 2.9 का उपयोग कीजिए। tan <i>x</i> = sin <i>x</i>/cos <i>x</i> के लिए अंश cos <i>x</i> · cos <i>x</i> − sin <i>x</i> · (−sin <i>x</i>) है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cot <i>x</i></td><td>sec <i>x</i></td><td>csc <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−csc² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−csc <i>x</i> cot <i>x</i></td></tr>
      </table>
      <p>“co-” वाले फलनों में ऋण चिह्न आता है।</p>
      <p>आकृति में tan <i>x</i> ±π/2 पर अनंतस्पर्शियों के बीच ऊपर चढ़ता है और कभी समतल नहीं होता: इसका ढलान sec² <i>x</i> (नीला) कभी 1 से कम नहीं होता, और केवल <i>x</i> = 0 पर 1 होता है। <i>x</i> = π/4 पर ढलान sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)} है।</p>
      <p><b>उदाहरण।</b> <i>x</i> = π/3 पर (sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}।</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x और उसका ढाल sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["बाएँ छेदक का ढाल", F(M.leftSlope(fn, h), 2)], ["दाएँ छेदक का ढाल", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x बढ़ता है, x = −1 पर मुड़ता है, घटता है, x = 1 पर मुड़ता है, और फिर बढ़ता है।", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "स्पर्श रेखा वक्र को एक बिंदु पर छूती है और वहाँ उसका ढलान वही होता है जो वक्र का है। इसका ढलान उस x पर अवकलज है।", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["ढाल f′(x) = x² − 1", F(M.dg(x))], ["इसलिए f है", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "फलन के रूप में अवकलज: प्रत्येक x पर इसकी ऊँचाई उस x पर f का ढलान है। यह x = ±1 पर शून्य है, जहाँ f मुड़ता है, और बीच में ऋणात्मक है, जहाँ f घटता है।", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "गाड़ी की स्थिति, s(t) = t² मीटर। अधिक तीखा यानी अधिक तेज़। P बिंदु t = 1 s दर्शाता है।", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "छेदक रेखा P को Q से जोड़ती है, जो h सेकंड बाद है। इसका ढलान उस अंतराल में औसत वेग है, 2 + h। जैसे-जैसे h घटता है, यह घूमकर स्पर्श रेखा बन जाती है।", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["ढाल Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "P पर स्पर्श रेखा: छेदक रेखाओं की सीमा। इसका ढलान, 2 m/s, क्षण t = 1 s पर गाड़ी का वेग है।", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "तालिका T = 22 + 68e^(−t/10) से बनी है, जो 22 °C के कमरे की ओर न्यूटन का शीतलन है। केवल तालिका से यह वक्र अज्ञात है।", facts: () => [["T′(7) यथातथ", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "पाँच पाठ्यांक। इनके बीच कुछ मापा नहीं गया है, इसलिए ढलान केवल अनुमानित किए जा सकते हैं।", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "t = 5 और t = 9 के पाठ्यांकों के बीच छेदक रेखा, जो 7 के दोनों ओर सबसे निकट हैं। इसका ढलान T′(7) का अनुमान है।", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "t = 7 पर केंद्रित छेदक रेखा, 7 − h से 7 + h तक। h = 2 पर यह तालिका की छेदक रेखा है; h घटने पर यह स्पर्श रेखा बन जाती है।", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|। सतत है, पर ढलान बाईं ओर −1 और दाईं ओर 1 है। छेदक रेखाएँ कभी एकमत नहीं होतीं, इसलिए 0 पर अवकलज नहीं है।", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3)। सतत है; दोनों ओर से वक्र विपरीत दिशाओं से ऊर्ध्वाधर आता है, ढलान → −∞ और +∞।", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3)। सतत है; दोनों छेदक रेखाएँ ऊर्ध्वाधर हो जाती हैं। स्पर्श रेखा है पर उसका ढलान अनंत है, इसलिए f′(0) नहीं है।", facts: failFacts('vert') },
  jump: { text: "एक उछाल: f(0) = 0, पर 0 के ठीक बाईं ओर आलेख 1 के पास है। सतत नहीं है, इसलिए अवकलनीय नहीं है; बाईं छेदक रेखाएँ असीमित बढ़ती हैं।", facts: failFacts('jump') },
  cube: { text: "भुजा x = 2 वाला घन: आयतन x³ = 8।", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "तीन पट्टिकाएँ, प्रत्येक x गुणा x गुणा Δx: मिलकर 3x²Δx, नए आयतन का वह भाग जो Δx के समानुपाती है। Δx से भाग देने पर: 3x²।", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "तीन छड़ें, प्रत्येक x गुणा Δx गुणा Δx। Δx से भाग देने पर भी इनमें Δx रहता है, इसलिए सीमा में ये लुप्त हो जाती हैं।", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "कोने का घन, हर ओर Δx: (Δx)³। Δx से भाग देने पर यह (Δx)² है, जो सीमा में लुप्त हो जाता है।", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2: ढाल x।", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x: हर जगह ढलान −1 की रेखा। 3 ऊँचाई तय करता है, ढलान नहीं।", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3। प्रत्येक x पर इसकी स्पर्श रेखा का ढलान अन्य दोनों ढलानों का योग है।", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "y = sin x की स्पर्श रेखा। इसका ढलान cos x है।", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sin x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "नीले बिंदु की ऊँचाई उसी x पर sin x का ढलान है। इसका पथ y = cos x है।", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ: हर बिंदु पर ढलान ऊँचाई के बराबर है। धूसर ऊर्ध्वाधर रेखा ऊँचाई है; लाल स्पर्श रेखा का ढलान वही है।", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x, y = eˣ का y = x के सापेक्ष प्रतिबिंब है, जो हर ढलान m को 1/m कर देता है। इसलिए x पर ln x का ढलान 1/x है।", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["ढाल 1/x", F(1 / x)]]; } },
  area: { text: `भुजाओं f(2) = ${M.PROD.f} और g(2) = ${M.PROD.g} वाला आयत: इसका क्षेत्रफल गुणनफल f·g = ${M.PROD.f * M.PROD.g} है।`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f वही रहता है, g बढ़ता है Δg = g′Δx से: एक पट्टी f·Δg। प्रति Δx: f·g′।", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g वही रहता है, f बढ़ता है Δf = f′Δx से: एक पट्टी g·Δf। प्रति Δx: g·f′।", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "कोना Δf·Δg = f′g′(Δx)²। Δx से भाग देने पर भी इसमें Δx रहता है, इसलिए सीमा में यह लुप्त हो जाता है।", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1), अपनी स्पर्श रेखा के साथ।", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "भागफल नियम से q′। जहाँ q बढ़ता है वहाँ धनात्मक, शिखर और तल पर शून्य, जहाँ घटता है वहाँ ऋणात्मक।", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sin x / cos x, जहाँ cos x = 0 वहाँ अपरिभाषित। अनंतस्पर्शियों के बीच सदा वर्धमान।", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x, tan x का ढलान। कभी 1 से कम नहीं।", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
