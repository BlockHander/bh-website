// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "सारणिक", sub: "एक आव्यूह अंतरिक्ष को कितना खींचता है",
    body: `
      <p class="lede">एक वर्ग आव्यूह के पास एक संख्या होती है जो बताती है कि वह अंतरिक्ष को कितना खींचता है: उसका <b>सारणिक</b>। ${tex.inline(String.raw`A = ${mt(A)}`)} को इकाई घन पर लगाइए तो घन एक तिरछा बक्सा बन जाता है, जिसे <b>समांतर षट्फलक</b> कहते हैं, और <i>A</i> के स्तंभ उसके किनारे होते हैं। उसका आयतन ${tex.inline(String.raw`|\det A| = ${M.D3}`)} है।</p>
      <p>केवल घन का ही नहीं, हर क्षेत्र का आयतन इसी गुणक से गुणा होता है: आयतन 2 वाली एक गेंद आयतन ${2 * M.D3} वाली टेढ़ी गेंद बन जाती है। समतल में, 2 × 2 सारणिक क्षेत्रफलों को गुणा करता है।</p>
      <p>चिह्न बताता है कि आव्यूह अंतरिक्ष की हस्तता (handedness) को बनाए रखता है (धनात्मक) या उसे दर्पण-प्रतिबिंब में बदल देता है (ऋणात्मक)। और सारणिक 0 होने का अर्थ है कि आव्यूह अंतरिक्ष को चपटा कर देता है, ठीक तभी जब उसे पलटा नहीं जा सकता। यही एक परीक्षण, ${tex.inline(String.raw`\det A \ne 0`)}, व्युत्क्रमणीय आव्यूह प्रमेय की सूची में जुड़ जाता है।</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "इकाई घन आयतन 5 वाला बक्सा बन जाता है",
  },
  {
    kicker: '3.1', title: "2 × 2 सारणिक एक क्षेत्रफल के रूप में", sub: "ad − bc, आयत से काटा गया",
    body: `
      <p class="lede">${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} के लिए, ${tex.inline(String.raw`\det A = ad - bc`)}, और ${tex.inline(String.raw`|\det A|`)} स्तंभों ${tex.inline(String.raw`\langle a, c\rangle`)} और ${tex.inline(String.raw`\langle b, d\rangle`)} पर बने समांतर चतुर्भुज का क्षेत्रफल है।</p>
      <p>चित्र इसे ${tex.inline(String.raw`A = ${mt(M.AR)}`)} के लिए जाँचता है। समांतर चतुर्भुज को घेरने वाला आयत ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)} है। समांतर चतुर्भुज के बाहर क्षेत्रफल ${tex.inline(String.raw`\tfrac12 ac`)} वाले दो त्रिभुज, क्षेत्रफल ${tex.inline(String.raw`\tfrac12 bd`)} वाले दो त्रिभुज और क्षेत्रफल <i>bc</i> वाले दो छोटे आयत हैं:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>इन संख्याओं के साथ, ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}। बायाँ पक्ष फैलाने पर इस स्थिति के किसी भी समांतर चतुर्भुज के लिए सूत्र सिद्ध हो जाता है।</p>
      <p>संकेतन: सारणिक को सीधी रेखाओं से भी लिखा जाता है, ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}। आव्यूह रूपांतरण ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} हर क्षेत्रफल को ${tex.inline(String.raw`|\det A|`)} से गुणा करता है: यह इकाई वर्ग को इस समांतर चतुर्भुज पर भेजता है, और कोई भी आकृति नन्हे वर्गों से ढकी जा सकती है।</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc: आयत में से उसके कोने घटाए गए",
  },
  {
    kicker: '3.2', title: "सहखंड प्रसार", sub: "किसी भी कोटि के सारणिक",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> सारणिक (<i>n</i> − 1) × (<i>n</i> − 1) वाले सारणिकों से बनता है। <i>A</i> की पंक्ति <i>i</i> और स्तंभ <i>j</i> हटाइए तो <b>उपसारणिक</b> ${tex.inline('A_{ij}')} मिलता है; <b>सहखंड</b> ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)} है, जिसमें चिह्न शतरंज की बिसात की तरह होते हैं। तब, पहली पंक्ति के अनुदिश,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>शुरुआती आव्यूह के लिए:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>किसी भी पंक्ति या किसी भी स्तंभ के अनुदिश प्रसार करने पर वही संख्या मिलती है, इसलिए सबसे अधिक शून्य वाली को चुनिए। <b>त्रिकोणीय</b> आव्यूह के लिए, पहले स्तंभ के अनुदिश बार-बार प्रसार करने पर केवल विकर्ण का गुणनफल बचता है: ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}।</p>
      <p>सहखंड प्रसार एक परिभाषा है, विधि नहीं: 25 × 25 सारणिक में ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} पद होते हैं। पंक्ति समानयन (अगला पृष्ठ) में लगभग ${tex.inline(String.raw`\tfrac23 n^3`)} संक्रियाएँ लगती हैं, जो <i>n</i> = 25 के लिए मोटे तौर पर दस हज़ार हैं।</p>
      <p>चित्र में, बक्से का तीसरा किनारा पहले के समांतर खिसकता है। बक्सा झुकता है, पर उसका आयतन ${M.D3} ही रहता है: एक स्तंभ का गुणज दूसरे में जोड़ने से सारणिक कभी नहीं बदलता।</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "बक्सा झुकता है; उसका आयतन 5 ही रहता है",
  },
  {
    kicker: '3.3', title: "सारणिकों के गुणधर्म", sub: "पंक्ति संक्रियाएँ क्या करती हैं",
    body: `
      <p class="lede">हर पंक्ति संक्रिया सारणिक को एक निश्चित ढंग से बदलती है:</p>
      <ul>
        <li><b>प्रतिस्थापन</b> (एक पंक्ति का गुणज दूसरी में जोड़ना): कोई परिवर्तन नहीं।</li>
        <li><b>अदला-बदली</b> (दो पंक्तियों की अदला-बदली): चिह्न पलट जाता है।</li>
        <li>किसी पंक्ति को <i>k</i> से <b>गुणा करना</b>: सारणिक <i>k</i> से गुणा हो जाता है।</li>
      </ul>
      <p>चूँकि ${tex.inline(String.raw`\det A^T = \det A`)}, यही स्तंभ संक्रियाओं के लिए भी सही है, जिसे चित्र दिखाता है। ${tex.inline(String.raw`${mt(M.PR)}`)} से शुरू करके, यह दूसरे स्तंभ को उसमें से पहले स्तंभ का ⅓ घटाकर बदलता है। समांतर चतुर्भुज सीधा खड़ा हो जाता है, और उसका क्षेत्रफल ${M.det2(M.PR)} ही रहता है। फिर यह दूसरे स्तंभ को दोगुना करता है, और क्षेत्रफल दोगुना होकर ${g(M.det2(M.PR_SCALED))} हो जाता है।</p>
      <p>इससे गणना की व्यावहारिक विधि मिलती है: केवल प्रतिस्थापन और अदला-बदली का उपयोग करके पंक्ति समानयन से सोपानी रूप <i>U</i> तक पहुँचिए, और फिर ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}, जहाँ <i>r</i> अदला-बदलियों की संख्या है।</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>और यह मुख्य तथ्य को समझाता है: पंक्ति समानयन किसी अशून्य सारणिक को कभी 0 नहीं बनाता, और न 0 को अशून्य, इसलिए <b>A व्युत्क्रमणीय है ठीक तभी जब det A ≠ 0</b>। जिस आव्यूह की दो पंक्तियाँ बराबर हों, कोई पंक्ति शून्य हो, या स्तंभ आश्रित हों, उसका सारणिक 0 होता है। यह भी ध्यान दीजिए कि <i>n</i> × <i>n</i> आव्यूह के लिए ${tex.inline(String.raw`\det(kA) = k^n \det A`)}: हर पंक्ति गुणित होती है।</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "प्रतिस्थापन क्षेत्रफल को वही रखता है; गुणा करना उसे दोगुना करता है",
  },
  {
    kicker: '3.4', title: "गुणनफल का सारणिक", sub: "खिंचाव के गुणक गुणा होते हैं",
    body: `
      <p class="lede">समान क्रम के वर्ग आव्यूहों के लिए,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>खिंचाव के रूप में देखें तो यह आश्चर्य की बात नहीं। <i>AB</i> पहले <i>B</i> लगाता है, फिर <i>A</i>। <i>B</i> हर क्षेत्रफल को ${tex.inline(String.raw`|\det B|`)} से गुणा करता है, फिर <i>A</i> ${tex.inline(String.raw`|\det A|`)} से गुणा करता है। चित्र में,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>इकाई वर्ग पहले क्षेत्रफल ${M.det2(M.PB)} वाला समांतर चतुर्भुज बनता है, फिर क्षेत्रफल ${M.det2(M.PAB)} वाला।</p>
      <p>परिणाम: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, क्योंकि ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}; और ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}। पर योग ऐसा व्यवहार नहीं करते: ${tex.inline(String.raw`\det(A + B)`)} प्रायः ${tex.inline(String.raw`\det A + \det B`)} के बराबर नहीं होता। उदाहरण के लिए ${tex.inline(String.raw`\det I + \det I = 2`)}, जबकि 2 × 2 आव्यूहों के लिए ${tex.inline(String.raw`\det(2I) = 4`)}।</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "क्षेत्रफल ×2, फिर ×3: कुल मिलाकर ×6",
  },
  {
    kicker: '3.5', title: "अभिविन्यास: ऋणात्मक सारणिक", sub: "दर्पण-प्रतिबिंब",
    body: `
      <p class="lede">क्षेत्रफल कभी ऋणात्मक नहीं होता, पर सारणिक हो सकते हैं। चिह्न <b>अभिविन्यास</b> को दर्ज करता है। पहले स्तंभ से दूसरे स्तंभ की ओर वामावर्त जाने पर, जैसे <b>e</b>₁ से <b>e</b>₂ तक, सारणिक धनात्मक होता है; दक्षिणावर्त जाने पर ऋणात्मक।</p>
      <p>चित्र तादात्म्य आव्यूह को आव्यूहों ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)} से होते हुए परावर्तन ${tex.inline(String.raw`${mt(M.REF)}`)} की ओर खिसकाता है। सारणिक 1 से घटकर 0 तक जाता है, जहाँ झंडा एक ऊर्ध्वाधर रेखा पर पिचक जाता है, और फिर −1 तक, जहाँ वह उलटा पढ़ा जाने वाला होकर फिर प्रकट होता है। आव्यूहों के किसी भी सतत पथ को, जो एक अभिविन्यास से दूसरे तक जाए, सारणिक 0 से होकर गुज़रना ही पड़ता है: केवल खींचने और घुमाने से बाएँ हाथ को दाहिना हाथ बनाने का कोई तरीका नहीं है।</p>
      <p>दो स्तंभों की अदला-बदली किनारों का क्रम बदल देती है, इसलिए चिह्न पलट जाता है। तीन विमाओं में चिह्न बताता है कि स्तंभ दक्षिणहस्त समुच्चय बनाते हैं, जैसे ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}, या वामहस्त समुच्चय। भौतिकी का <b>सदिश गुणनफल</b> यहीं से आता है: ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}, एक चिह्नित आयतन।</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "det 0 से होकर दर्पण-प्रतिबिंब तक",
  },
  {
    kicker: '3.6', title: "क्रेमर का नियम", sub: "सारणिकों के अनुपात के रूप में हल",
    body: `
      <p class="lede">व्युत्क्रमणीय <i>n</i> × <i>n</i> आव्यूह <i>A</i> के लिए, ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} के हल की प्रविष्टियाँ हैं</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>जहाँ ${tex.inline(String.raw`A_i(\mathbf{b})`)} वह <i>A</i> है जिसमें स्तंभ <i>i</i> को <b>b</b> से बदल दिया गया है। ${tex.inline(String.raw`A = ${mt(M.CA)}`)} और ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)} के लिए:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>चित्र दिखाता है कि ऐसा क्यों होता है, ${tex.inline('x_1')} के लिए। ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} पर बने नीले समांतर चतुर्भुज का क्षेत्रफल det <i>A</i> है। उसकी पहली भुजा को ${tex.inline(String.raw`x_1\mathbf{a}_1`)} तक खींचिए तो क्षेत्रफल ${tex.inline('x_1')} से गुणा हो जाता है। अब उस भुजा को ${tex.inline(String.raw`\mathbf{a}_2`)} के अनुदिश तब तक खिसकाइए जब तक वह ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)} तक न पहुँचे: यह एक अपरूपण है, जो क्षेत्रफल को वही रखता है। इसलिए <b>b</b> और ${tex.inline(String.raw`\mathbf{a}_2`)} पर बना समांतर चतुर्भुज, जिसका क्षेत्रफल ${tex.inline(String.raw`\det A_1(\mathbf{b})`)} है, नीले वाले का ${tex.inline('x_1')} गुना है।</p>
      <p>क्रेमर का नियम 2 × 2 और 3 × 3 निकायों और उपपत्तियों के लिए अच्छा साधन है: यह दिखाता है कि प्रविष्टियाँ बदलने पर हल कैसे बदलता है। बड़े निकायों के लिए यह बहुत धीमा है; कंप्यूटर पंक्ति समानयन करते हैं। <i>I</i> के स्तंभों पर लगाने से यह <b>सहखंडज सूत्र</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)} देता है, जो 2 × 2 के लिए जाना-पहचाना अदला-बदली-और-ऋण वाला नियम है।</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "क्षेत्रफलों के अनुपात के रूप में x₁",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "A द्वारा ले जाया गया इकाई घन: A के तीन स्तंभों पर बना बक्सा। उसका आयतन 1 से बढ़कर |det A| = 5 हो जाता है।", facts: s => { const X = M.openAt(P('open', s)); return [["अभी आयतन", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "e₁, e₂, e₃ के प्रतिबिंब: A के स्तंभ ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩ पूरे रूप में।", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "⟨3, 1⟩ और ⟨1, 2⟩ पर बना समांतर चतुर्भुज। उसका क्षेत्रफल 3·2 − 1·1 = 5 है।", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "A के दो स्तंभ: ⟨a, c⟩ और ⟨b, d⟩।", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "समांतर चतुर्भुज को घेरने वाला आयत, (a + b) गुणा (c + d)।", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "समांतर चतुर्भुज के बाहर क्या है: चार त्रिभुज और दो वर्ग, कुल 7 वर्ग इकाई।", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "A के स्तंभों पर बना बक्सा, जिसके तीसरे स्तंभ की जगह a₃ + s·a₁ है। किसी किनारे के अनुदिश झुकने से आधार और ऊँचाई वही रहते हैं, इसलिए आयतन भी।", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "स्तंभ; तीसरा स्तंभ पहले के समांतर खिसकता है।", facts: s => { const X = M.cofAt(P('cof', s)); return [["तीसरा स्तंभ", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "किसी स्तंभ संक्रिया से पहले [[3, 1], [1, 2]] का समांतर चतुर्भुज।", facts: () => [['area', '5']] },
  pPar: { text: "उस क्षण के आव्यूह का समांतर चतुर्भुज।", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "पहला स्तंभ ⟨3, 1⟩ स्थिर; दूसरा सीधा खड़ा किया गया, फिर दोगुना।", facts: s => { const X = M.propsAt(P('props', s)); return [["स्तंभ 2", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "इकाई वर्ग, क्षेत्रफल 1।", facts: () => [['area', '1']] },
  mSq: { text: "इकाई वर्ग B के अंतर्गत, फिर A के अंतर्गत भी। उसका क्षेत्रफल दोनों खिंचाव गुणकों का गुणनफल है।", facts: s => [["अब क्षेत्रफल", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "पहले का झंडा: बाएँ से दाएँ पढ़ने पर, डंडा बाईं ओर।", facts: () => [['det', '1']] },
  rFlag: { text: "[[1 − 2t, 0], [0, 1]] के अंतर्गत झंडा। t = ½ पर वह एक रेखा है (det 0); t = 1 पर वह दर्पण-प्रतिबिंब है (det −1)।", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "पहला स्तंभ ⟨1, 0⟩ से ⟨0, 0⟩ होते हुए ⟨−1, 0⟩ तक जाता है: उससे दूसरे स्तंभ की ओर का घुमाव वामावर्त से दक्षिणावर्त हो जाता है।", facts: s => [["स्तंभ 1", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "A के स्तंभों पर बना समांतर चतुर्भुज, क्षेत्रफल det A = 5।", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "उसकी पहली भुजा x₁a₁ = 2a₁ तक खींची गई, फिर a₂ के अनुदिश b तक खिसकाई गई। खींचने से क्षेत्रफल दोगुना हुआ; खिसकाने से वही रहा।", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["पहली भुजा", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂: निकाय का दायाँ पक्ष।", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂, वह किनारा जो दोनों समांतर चतुर्भुजों में उभयनिष्ठ है।", facts: () => [['a₂', '⟨1, 3⟩']] },
};
