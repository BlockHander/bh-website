// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "संयुक्त, अस्पष्ट और प्रतिलोम फलन", sub: "शृंखला नियम और उसके साथी",
    body: `
      <p class="lede">अधिकांश फलन एक फलन को दूसरे में डालकर बनते हैं। उनके अवकलज एक ही नियम से आते हैं: परिवर्तन की दरें शृंखला के अनुदिश गुणा होती हैं।</p>
      <p>बड़े गियर को एक बार घुमाइए तो बीच की धुरी का छोटा गियर ${M.DU_DX} बार घूमता है; वह धुरी अपने हर चक्कर पर अंतिम गियर को ${M.DY_DU} बार घुमाती है। इसलिए अंतिम गियर पहले से ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} गुना तेज़ घूमता है।</p>
      <p>यही <b>शृंखला नियम</b> है। अध्याय का शेष भाग इसका उपयोग उन वक्रों का अवकलन करने (<b>अप्रत्यक्ष अवकलन</b>) के लिए करता है जो फलन हैं ही नहीं, किसी <b>प्रतिलोम</b> की ढलान बिना सूत्र के निकालने के लिए, और अवकलजों के अवकलज लेने के लिए।</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "एक गियर-श्रेणी: दरें गुणित होती हैं",
  },
  {
    kicker: '3.1', title: "शृंखला नियम", sub: "दरें गुणित होती हैं",
    body: `
      <p class="lede">यदि <i>y</i>, <i>u</i> पर और <i>u</i>, <i>x</i> पर निर्भर है, तो <i>y</i>, <i>x</i> के साथ दोनों दरों के गुणनफल से बदलता है।</p>
      <p>दाँत गिनिए। <i>x</i> गियर के ${G.Nx} दाँत ${G.Nu} दाँतों वाले पिनियन के ${G.Nx} दाँतों को धकेलते हैं, इसलिए <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}। <i>u</i> धुरी का ${G.Nu2} दाँतों वाला गियर ${G.Ny} दाँतों वाले <i>y</i> गियर को चलाता है: <i>dy</i>/<i>du</i> = ${M.DY_DU}।</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>फलन संकेतन में, <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)) के लिए:</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>बाहरी फलन का अवकलज, <b>भीतरी फलन पर मान निकालकर</b>, गुणा भीतरी फलन का अवकलज। उदाहरण के लिए ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}।</p>
      <p>गियर स्थिर दर से घूमते हैं; अधिकांश शृंखलाएँ ऐसी नहीं होतीं। नियम फिर भी हर क्षण सही रहता है, जहाँ शृंखला उस क्षण होती है वहाँ की दरें लेकर।</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "ग्राफ़ पर शृंखला नियम", sub: "दो से एक ढलान",
    body: `
      <p class="lede"><i>h</i>(<i>x</i>) = sin(<i>x</i>²) के लिए भीतरी फलन <i>u</i> = <i>x</i>² है, बाहरी sin <i>u</i>। लाल बिंदु तीनों आलेखों पर एक साथ चलता है।</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p><i>x</i> = ${M.X0} पर:</p>
      <table class="data">
        <tr><td>भीतरी, <i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>बाहरी, <i>u</i> = ${U0} पर</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>संयुक्त</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>दो गलतियों से बचिए: <i>f</i>′ को <i>g</i>(<i>x</i>) पर लेना है, <i>x</i> पर नहीं; और गुणक 2<i>x</i> भूल जाने पर cos(<i>x</i>²) मिलता है, जो बीच वाले आलेख की ढलान है, सही वाले की नहीं।</p>
      <p>जहाँ <i>x</i>² = π/2 है वहाँ बीच का आलेख समतल है, इसलिए दाईं ओर का भी: <i>h</i> का शिखर <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)} पर है।</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sin u, y = sin(x²)",
  },
  {
    kicker: '3.3', title: "अप्रत्यक्ष अवकलन", sub: "y को हल किए बिना ढलान",
    body: `      <p class="lede">वृत्त <i>x</i>² + <i>y</i>² = ${M.R * M.R} किसी एक फलन का आलेख नहीं है, पर इसके हर बिंदु पर स्पर्श रेखा होती है। दोनों पक्षों का <i>x</i> के सापेक्ष अवकलन कीजिए, और <i>y</i> को <i>x</i> का फलन मानिए।</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p>पद <i>y</i>² का अवकलज 2<i>y</i> · <i>dy</i>/<i>dx</i> आता है: यह शृंखला नियम है, जिसमें <i>y</i> भीतरी फलन है। फिर <i>dy</i>/<i>dx</i> के लिए हल कीजिए।</p>
      <p>(${M.P0[0]}, ${M.P0[1]}) पर ढलान −${M.P0[0]}/${M.P0[1]} = ${f(CS0)} है, और स्पर्श रेखा है</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>उस बिंदु तक त्रिज्या की ढलान ${M.P0[1]}/${M.P0[0]} है: स्पर्श रेखा उसके लंबवत है, जैसा ज्यामिति कहती है। जहाँ <i>y</i> = 0 है, यानी (±${M.R}, 0) पर, सूत्र में शून्य से भाग होता है: वहाँ स्पर्श रेखाएँ ऊर्ध्वाधर हैं।</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "एक वक्र जिसे कोई सूत्र हल नहीं कर सकता", sub: "डेकार्ट का फ़ोलियम",
    body: `      <p class="lede">वक्र <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> अपने ऊपर ही लौट आता है। <i>y</i> के लिए हल करना निराशाजनक है; अप्रत्यक्ष अवकलन सहज है।</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>6<i>xy</i> पर गुणन नियम दो पद देता है। <i>y</i>′ वाले पदों को एक ओर इकट्ठा कीजिए और गुणनखंड निकालिए:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>(${M.FOL_P[0]}, ${M.FOL_P[1]}) पर, जो वक्र पर है क्योंकि 27 + 27 = 54: <i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)}, अतः स्पर्श रेखा <i>y</i> = −<i>x</i> + 6 है।</p>
      <p>स्पर्श रेखा <b>क्षैतिज</b> होती है जहाँ अंश शून्य हो और हर शून्य न हो: 2<i>y</i> = <i>x</i>², (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}) पर। यह <b>ऊर्ध्वाधर</b> होती है जहाँ हर शून्य हो: (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])})। मूल बिंदु पर दोनों शून्य हैं और वक्र स्वयं को काटता है।</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "प्रतिलोम फलनों के अवकलज", sub: "उत्थान और क्षैतिज दूरी की अदला-बदली",
    body: `      <p class="lede"><i>f</i>⁻¹ का आलेख, रेखा <i>y</i> = <i>x</i> में <i>f</i> के आलेख का परावर्तन है। परावर्तन हर उत्थान और क्षैतिज दूरी को आपस में बदल देता है, इसलिए ढलानें अपने व्युत्क्रम बन जाती हैं।</p>
      <p>यदि <i>f</i>(<i>a</i>) = <i>b</i> है, तो</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p><i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i> के लिए, <i>f</i>⁻¹ का कोई सूत्र लिए बिना (<i>f</i>⁻¹)′(${M.IB}) ज्ञात कीजिए:</p>
      <table class="data">
        <tr><td>1. किस <i>a</i> के लिए <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. वहाँ <i>f</i> की ढलान</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. व्युत्क्रम लीजिए</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>जाल है 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}: <i>f</i>′ को ${M.IA} पर लेना चाहिए, उस बिंदु पर जो (${M.IB}, ${M.IA}) पर परावर्तित होता है। जहाँ <i>f</i>′(<i>a</i>) = 0 है, वहाँ <i>f</i>⁻¹ की स्पर्श रेखा ऊर्ध्वाधर होती है।</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x, y = x पर पलटा हुआ",
  },
  {
    kicker: '3.6', title: "प्रतिलोम त्रिकोणमितीय फलन", sub: "त्रिभुज से ढलान",
    body: `      <p class="lede">मान लीजिए <i>y</i> = arcsin <i>x</i>, अतः sin <i>y</i> = <i>x</i>, जहाँ −π/2 ≤ <i>y</i> ≤ π/2। अप्रत्यक्ष अवकलन करने पर cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>त्रिभुज cos <i>y</i> को वापस <i>x</i> में बदल देता है: कर्ण 1, सम्मुख भुजा <i>x</i>, आसन्न भुजा √(1 − <i>x</i>²), जो धनात्मक है क्योंकि |<i>y</i>| ≤ π/2। यही चरण बाकी के लिए भी काम करते हैं:</p>
      <table class="data">
        <tr><th>फलन</th><th>अवकलज</th><th><i>x</i> = ${M.TX} पर</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>भीतरी फलन होने पर शृंखला नियम जोड़िए: ${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}।</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x और arctan x",
  },
  {
    kicker: '3.7', title: "विधि का चयन", sub: "सबसे बाहरी संक्रिया को पढ़िए",
    body: `      <p class="lede">अवकलन से पहले पूछिए कि फलन का मान निकालते समय <b>अंतिम</b> संक्रिया कौन-सी है। वही बताती है कि पहले कौन-सा नियम लगाना है।</p>
      <table class="data">
        <tr><th>फलन है</th><th>प्रयोग कीजिए</th></tr>
        <tr><td>गुणनफल <i>uv</i></td><td>गुणन नियम</td></tr>
        <tr><td>भागफल <i>u</i>/<i>v</i></td><td>भागफल नियम</td></tr>
        <tr><td>फलन का फलन</td><td>शृंखला नियम</td></tr>
      </table>
      <p>अक्सर दो रास्ते चलते हैं। <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1) के लिए: भागफल नियम, या <i>x</i>(<i>x</i>² + 1)<sup>−1</sup> पर गुणन नियम:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>दोनों सरल होकर (1 − <i>x</i>²)/(<i>x</i>² + 1)² बनते हैं, अतः <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}। नीला <i>q</i>′ लाल स्पर्श रेखा की ढलान है: ±1 पर शून्य, जहाँ <i>q</i> मुड़ता है।</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "उच्च कोटि के अवकलज", sub: "अवकलज का अवकलज",
    body: `      <p class="lede">अवकलज <i>f</i>′ का भी अपना अवकलज है: <i>f</i>″, यानी <b>द्वितीय अवकलज</b>, या <i>d</i>²<i>y</i>/<i>dx</i>²। यह मापता है कि ढलान कितनी तेज़ी से बदलती है।</p>
      <p><i>f</i>(<i>x</i>) = sin 2<i>x</i> के लिए, हर चरण शृंखला नियम है और एक और गुणनखंड ${M.W} बाहर लाता है:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>अतः <i>f</i>″ = −4<i>f</i>, और यह क्रम हर चार चरण पर दोहराता है। <i>x</i> = π/12 पर, जहाँ 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>हर परत पर स्पर्श रेखा की ढलान अगली परत की ऊँचाई है।</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x, और दो अवकलज",
  },
  {
    kicker: '3.9', title: "अप्रत्यक्ष रूप से द्वितीय अवकलज", sub: "ढलान का फिर से अवकलन कीजिए",
    body: `      <p class="lede">वृत्त के लिए <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i> है। इसका भागफल नियम से अवकलन कीजिए, यह याद रखते हुए कि <i>y</i>, <i>x</i> पर निर्भर है:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p><i>y</i>′ = −<i>x</i>/<i>y</i> रखिए, अंश और हर को <i>y</i> से गुणा कीजिए, और <i>x</i>² + <i>y</i>² = ${M.R * M.R} का उपयोग कीजिए:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>(${M.P0[0]}, ${M.P0[1]}) पर: <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}। ऋणात्मक: अवतल नीचे की ओर।</p>
      <p>चिह्न केवल <i>y</i> पर निर्भर करता है: ऊपरी अर्धभाग (लाल) नीचे की ओर अवतल है, निचला (नीला) ऊपर की ओर अवतल। काली परवलय का उस बिंदु पर वही मान, ढलान और द्वितीय अवकलज है, इसलिए वह वहाँ वृत्त से सटी रहती है; किनारों के पास, जहाँ <i>y</i> → 0, <i>y</i>″ असीमित रूप से बढ़ता है और परवलय संकरी हो जाती है।</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "x² + y² = 25 की अवतलता",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `निवेश। इसमें ${G.Nx} दाँते हैं; हर चक्कर में यह ${G.Nx} दाँते उस बिंदु से आगे धकेलता है जहाँ यह अगले गियर से मिलता है।`,
    facts: s => [["अब तक के चक्कर, x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `दो गियर एक ही धुरी पर हैं, इसलिए वे साथ घूमते हैं। ${G.Nu}-दाँतों वाला पिनियन x गियर से ${G.Nx}/${G.Nu} = ${M.DU_DX} गुना तेज़ चलाया जाता है; ${G.Nu2}-दाँतों वाला गियर इसे आगे पहुँचाता है।`,
    facts: s => [["अब तक के चक्कर, u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `निर्गम। u धुरी का हर चक्कर अपने ${G.Ny} दाँतों में से ${G.Nu2} को धकेलता है: ${M.DY_DU} चक्कर। x गियर के सापेक्ष: ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}।`,
    facts: s => [["अब तक के चक्कर, y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "भीतरी फलन u = x²। इसकी स्पर्श रेखा की ढलान, g′(x) = 2x, बताती है कि x के हिलने पर u कितनी तेज़ी से बदलता है।",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "बाहरी फलन y = sin u। इसकी ढलान x पर नहीं, u = g(x) पर पढ़ी जाती है: यहाँ बिंदु u के वर्तमान मान पर है।",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "संयुक्त फलन h(x) = sin(x²)। इसकी ढलान बाकी दो ढलानों का गुणनफल है: बाहरी की u पर, गुणा भीतरी की x पर।",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}: हर बिंदु मूल बिंदु से ${M.R} दूरी पर है। यह ऊर्ध्वाधर रेखा परीक्षण में विफल रहता है, इसलिए यह दो फलन हैं, y = ±√(25 − x²), पर अप्रत्यक्ष अवकलन दोनों को एक साथ सँभाल लेता है।`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "d²y/dx² = −25/y³ का चिह्न y के चिह्न के विपरीत है: ऊपर ऋणात्मक (नीचे की ओर अवतल), नीचे धनात्मक (ऊपर की ओर अवतल)।",
    facts: s => { const [, y] = circ(s); return [["y अभी", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "बिंदु वृत्त के चारों ओर दौड़ता है। इसकी स्पर्श रेखा की ढलान −x/y है, जो त्रिज्या की ढलान y/x का ऋणात्मक व्युत्क्रम है: स्पर्श रेखा त्रिज्या के लंबवत है।",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["त्रिज्या की ढलान y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "एक परवलय जिसका उस बिंदु पर वही मान, ढलान और द्वितीय अवकलज है जो वृत्त का है। जहाँ y″ बड़ा है वहाँ परवलय संकरी है; वह किनारों के चारों ओर वृत्त का पीछा नहीं कर सकती।",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy। प्रथम चतुर्थांश में एक लूप और दो भुजाएँ जो रेखा x + y = −2 के निकट पहुँचती हैं। न ऊर्ध्वाधर रेखा परीक्षण, न कोई साफ़ y = …; अप्रत्यक्ष ढलान मूल बिंदु को छोड़कर हर जगह काम करती है।`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "क्षैतिज स्पर्श रेखा: ढलान का अंश 2y − x² शून्य है। ऊर्ध्वाधर स्पर्श रेखा: इसका हर y² − 2x शून्य है। दोनों में बिंदु का वक्र पर होना भी आवश्यक है।",
    facts: () => [["क्षैतिज यहाँ", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["ऊर्ध्वाधर यहाँ", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "बिंदु लूप के चारों ओर दौड़ता है। इसकी स्पर्श रेखा की ढलान इसके x और y पर अप्रत्यक्ष सूत्र से मिलती है; किसी समीकरण y = … की ज़रूरत नहीं पड़ी।",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x, सदा वर्धमान (f′ = 3x² + 1 > 0), इसलिए इसका प्रतिलोम है। (${M.IA}, ${M.IB}) पर इसकी स्पर्श रेखा की ढलान ${M.invp(M.IA)} है।`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `प्रतिलोम। यह (${M.IB}, ${M.IA}) से गुज़रता है, और वहाँ इसकी स्पर्श रेखा की ढलान 1/${M.invp(M.IA)} है।`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "y = x में परावर्तन हर बिंदु (x, y) को (y, x) पर भेज देता है। इस रेखा के गिर्द आधा चक्कर घुमाना, पृष्ठ से बाहर और फिर वापस, ठीक यही करता है।",
    facts: () => [["(a, b) बन जाता है", "(b, a)"], ["ढलान m बन जाती है", '1/m']] },
  flip: { text: `f की एक प्रतिलिपि, अपने ढलान त्रिभुज (क्षैतिज दूरी ${f(run)}, उत्थान ${f(rise)}) के साथ, y = x के गिर्द घूमती है और f⁻¹ पर आ बैठती है। क्षैतिज दूरी उत्थान बन जाती है: ढलान ${M.invp(M.IA)}, 1/${M.invp(M.IA)} बन जाती है।`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["पहले: उत्थान/क्षैतिज दूरी", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["बाद में: उत्थान/क्षैतिज दूरी", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x, [−1, 1] पर परिभाषित, जिसके मान [−π/2, π/2] में हैं। इसकी ढलान कभी 1 से कम नहीं होती और सिरों पर, जहाँ स्पर्श रेखा ऊर्ध्वाधर है, असीमित रूप से बढ़ती है।",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x, हर x के लिए परिभाषित, जिसके मान −π/2 और π/2 के बीच हैं। इसकी ढलान 1/(1 + x²) x = 0 पर सबसे बड़ी, यानी 1, है।",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "कोण y के लिए sin y = x है: सम्मुख भुजा x बटा कर्ण 1। पाइथागोरस तीसरी भुजा देता है, अतः cos y = √(1 − x²), और dy/dx = 1/cos y।",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["सम्मुख भुजा = x", f(x, 3)], ["आसन्न भुजा = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1): एक भागफल। भागफल नियम और (x² + 1)⁻¹ के साथ गुणन नियम एक ही अवकलज देते हैं।",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["स्पर्श रेखा की ढलान", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)²। हर x पर इसकी ऊँचाई वहाँ q की ढलान के बराबर है: −1 और 1 के बीच धनात्मक, जहाँ q बढ़ता है।",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q है", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x। इसकी स्पर्श रेखा की ढलान बीच वाली परत की ऊँचाई है।",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x: शृंखला नियम 2 को बाहर लाता है। इसकी ढलान पीछे वाली परत की ऊँचाई है।",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["ढलान = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x): जहाँ f धनात्मक है वहाँ ढलान घट रही है (नीचे की ओर अवतल), और उलटा भी।",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
