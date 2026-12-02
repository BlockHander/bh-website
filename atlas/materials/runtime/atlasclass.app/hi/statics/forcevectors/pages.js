// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "बल सदिश", sub: "बल क्या है, और बल कैसे जुड़ते हैं",
    body: `
      <p class="lede"><b>स्थैतिकी</b> उन पिंडों का अध्ययन है जिनमें त्वरण नहीं होता: पुल, क्रेन, अलमारियाँ, हड्डियाँ। इसकी हर समस्या एक ही माँग पर आ टिकती है: पिंड पर लगे बल संतुलित होने चाहिए।</p>
      <p>तो पहले, बल क्या है। बल एक <b>सदिश</b> है: उसका एक <b>परिमाण</b> (कितना ज़ोरदार, न्यूटन में), एक <b>दिशा</b> (कोण, या वह रेखा जिसके अनुदिश वह लगता है) और एक <b>अनुप्रयोग बिंदु</b> (जहाँ वह पिंड पर लगता है) होता है।</p>
      <p>अदिश, जैसे द्रव्यमान या लंबाई, का केवल परिमाण होता है। दो अदिश संख्याओं की तरह जुड़ते हैं; दो बल नहीं। 300 N का खिंचाव और 400 N का खिंचाव मिलकर, उनके बीच के कोण के अनुसार, 100 N से 700 N तक कुछ भी हो सकते हैं।</p>
      <p>आकृति में ${M.EYE.F} N का एक बल आँख-बोल्ट को खींचता है जबकि उसकी दिशा ${M.EYE.a0}° से ${M.EYE.a1}° तक घूमती है, <i>x</i> अक्ष से वामावर्त नापी गई। परिमाण कभी नहीं बदलता; बोल्ट पर प्रभाव बदलता है।</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "आँख-बोल्ट पर एक बल",
  },
  {
    kicker: '1.1', title: "समांतर चतुर्भुज नियम", sub: "दो बलों को जोड़ना",
    body: `
      <p class="lede">एक बिंदु पर लगने वाले दो बल उस समांतर चतुर्भुज के विकर्ण की तरह जुड़ते हैं जो वे बनाते हैं। वह विकर्ण <b>परिणामी</b> <b>F</b><sub>R</sub> है।</p>
      <p>समांतर चतुर्भुज का आधा भाग त्रिभुज है: <b>F</b><sub>2</sub> को खिसकाएँ ताकि उसकी पुच्छ <b>F</b><sub>1</sub> के शीर्ष पर आ जाए (शीर्ष से पुच्छ), और <b>F</b><sub>R</sub> पहली पुच्छ से अंतिम शीर्ष तक जाता है। तब त्रिभुज के दो नियम उत्तर देते हैं:</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>जहाँ φ त्रिभुज की दो भुजाओं के बीच का कोण है, यहाँ 180° − ${P.between}° = ${P.inner}°।</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>sine नियम से <b>F</b><sub>R</sub>, <b>F</b><sub>1</sub> से ${f(P.alpha)}° आगे आता है, यानी ${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}° पर। ध्यान दें कि ${f(P.R)} N, ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N से कम है: कोण पर लगे बल आंशिक रूप से एक-दूसरे के विरुद्ध काम करते हैं।</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "समांतर चतुर्भुज नियम",
  },
  {
    kicker: '1.2', title: "आयताकार घटक", sub: "एक बल दो के रूप में",
    body: `
      <p class="lede">समतल में कोई भी बल दो लंबवत <b>घटकों</b> से बदला जा सकता है जो जुड़कर उसे लौटा दें: <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b>।</p>
      <p><i>x</i> अक्ष से कोण θ हो तो <i>F</i><sub>x</sub> = <i>F</i> cos θ और <i>F</i><sub>y</sub> = <i>F</i> sin θ। चित्र अक्सर कोण की जगह ढलान का त्रिभुज देते हैं, और तब त्रिकोणमिति की ज़रूरत नहीं पड़ती: हर घटक बल गुणा अपनी भुजा बटा कर्ण है।</p>
      <p>यह ${C.F} N का बल ${C.rise}-${C.run}-${C.hyp} की ढलान के अनुदिश है:</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>जाँच: √(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N, और कोण tan⁻¹(3/4) = ${f(C.a, 2)}° है।</p>
      <p>घटक का चिह्न उसकी दिशा बताता है: बाईं ओर इंगित करने वाले बल का <i>F</i><sub>x</sub> ऋणात्मक होता है। चिह्न को संख्या में रखें, किसी ऐसे चित्र में नहीं जिसे आप भूल जाएँगे।</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "500 N का बल और उसके घटक",
  },
  {
    kicker: '1.3', title: "कई बलों को जोड़ना", sub: "घटकों का योग करें",
    body: `
      <p class="lede">तीन या अधिक बलों के लिए समांतर चतुर्भुज थकाऊ हो जाता है। हर बल को घटकों में बाँटें, <i>x</i> भागों को जोड़ें, <i>y</i> भागों को जोड़ें, और एक परिणामी फिर से बनाएँ।</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>योग</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> 12-5-13 की ढलान के अनुदिश नीचे और दाईं ओर है, इसलिए उसके भाग 260(12/13) = 240 N और −260(5/13) = −100 N हैं।</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>अतः <i>F</i><sub>R</sub> = ${f(M.SUMR)} N, <i>x</i> अक्ष से ${f(M.SUMA)}° ऊपर। आकृति में बल शीर्ष से पुच्छ तक खिसकाए गए हैं और लाल परिणामी बहुभुज को बंद करता है: वही उत्तर, खींचकर दिखाया गया।</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "शीर्ष से पुच्छ तक जोड़े गए तीन बल",
  },
  {
    kicker: '1.4', title: "3D में कार्तीय सदिश", sub: "तीन घटक और तीन कोण",
    body: `
      <p class="lede">अंतरिक्ष में बल के तीन घटक होते हैं, <b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b>, उस डिब्बे की कोरें जिसका विकर्ण बल है।</p>
      <p>उसकी दिशा <b>निर्देशांक दिशा कोणों</b> α, β, γ से दी जाती है, जो वह +<i>x</i>, +<i>y</i> और +<i>z</i> अक्षों से बनाता है। उनकी cosine मान इकाई सदिश <b>u</b> = <b>F</b>/<i>F</i> के भाग हैं, इसलिए वे आपस में बँधे हैं:</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>इस ${CA.F} N के बल के लिए α = ${CA.alpha}° और β = ${CA.beta}° है। तब cos²γ = 1 − 0.25 − 0.5 = 0.25, इसलिए cos γ = ±0.5; वह ऊपर की ओर है, अतः γ = ${f(CA.gamma, 0)}°।</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>स्थैतिकी में <i>z</i> ऊपर की ओर खींचा जाता है, जैसा यहाँ है। 3D बलों को जोड़ना ठीक वैसे ही होता है जैसे 1.3 में, बस एक तीसरे स्तंभ के साथ।</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "900 N का बल और उसके घटकों का डिब्बा",
  },
  {
    kicker: '1.5', title: "रेखा के अनुदिश बल", sub: "स्थिति सदिश और F = F u",
    body: `
      <p class="lede">केबल और स्ट्रट अपनी लंबाई के अनुदिश खींचते हैं। जब चित्र कोणों की जगह दो बिंदु देता है, तो बल को उसके परिमाण गुणा रेखा के अनुदिश इकाई सदिश के रूप में लिखें।</p>
      <p>एक रस्सी ${PL.A[2]} m ऊँचे खंभे के शीर्ष, A (${PL.A.join(', ')}) m, से एक लंगर B (${PL.B.join(', ')}) m तक जाती है, और ${f(PL.F / 1000)} kN से खींचती है। A से B तक का <b>स्थिति सदिश</b> शीर्ष में से पुच्छ घटाने पर मिलता है:</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>इकाई सदिश के लिए लंबाई से भाग दें, और बल से गुणा करें:</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>केबल खंभे के शीर्ष को लंगर की ओर खींचती है: बाहर, बगल में और नीचे। ${f(-PL.Fv[2], 0)} N का नीचे की ओर का भाग ही कारण है कि रस्सी से थमे खंभों को मज़बूत नींव चाहिए।</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "खंभे से उसके लंगर तक जाती रस्सी",
  },
  {
    kicker: '1.6', title: "अदिश गुणनफल", sub: "रेखा के अनुदिश बल का कितना भाग लगता है",
    body: `
      <p class="lede">दो सदिशों का <b>अदिश गुणनफल</b>, <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ, स्थैतिकी की दो ज़रूरतें पूरी करता है: दो रेखाओं के बीच का कोण, और रेखा के अनुदिश बल का भाग।</p>
      <p>एक बल <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N एक पाइप पर लगता है जो (${D.u.join(', ')}) के अनुदिश है, इसलिए उसका इकाई सदिश <b>u</b> = (2/7, 3/7, 6/7) है। पाइप के अनुदिश भाग:</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>बल का परिमाण √(300² + 200² + 600²) = ${f(D.Fm, 0)} N है, इसलिए बल और पाइप के बीच का कोण cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}° है, और आर-पार का भाग √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N है।</p>
      <p>पाइप के अनुदिश भाग उसे लंबाई की दिशा में खींचता है; आर-पार का भाग उसे मोड़ता है। अध्याय 3 में इसी गुणनफल से किसी अक्ष के परितः आघूर्ण निकाला जाता है।</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "पाइप पर प्रक्षेपित बल",
  },
];

export const PLATES = {
  eyebolt: { text: `एक बल, जानने योग्य तीन बातें: ${M.EYE.F} N, <i>x</i> अक्ष से उसका कोण, और वह आँख-बोल्ट जिस पर वह लगता है। यहाँ केवल कोण बदलता है।`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "एक बिंदु पर दो बल, और उनका परिणामी: उनके बनाए समांतर चतुर्भुज का विकर्ण, या शीर्ष-से-पुच्छ त्रिभुज की तीसरी भुजा।",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N, ${P.a1}° पर`], ["<i>F</i><sub>2</sub>", `${P.F2} N, ${P.a2}° पर`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N, ${f(P.aR)}° पर`]] },
  components: { text: "बल और दो लंबवत घटक जो जुड़कर उसे लौटा देते हैं। 3-4-5 ढलान पर वे बल के 4/5 और 3/5 हैं।",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "गसेट प्लेट पर तीन बल, शीर्ष से पुच्छ तक खिसकाए गए। परिणामी बहुभुज को बंद करता है; उसके घटक उनके घटकों के योग हैं।",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "अंतरिक्ष में बल उस डिब्बे का विकर्ण है जो उसके तीन घटक बनाते हैं। उसके दिशा कोणों की cosine मान उसके इकाई सदिश के भाग हैं।",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "खंभे पर केबल का बल A से B की ओर है। उसका इकाई सदिश r<sub>AB</sub> को केबल की लंबाई से भाग देने पर मिलता है।",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "बल पाइप के अनुदिश भाग (F · u) और उसके आर-पार भाग में बँटता है। दोनों लंबवत हैं और जुड़कर F लौटा देते हैं।",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["पाइप के अनुदिश", `${f(D.par)} N`], ["उसके आर-पार", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
