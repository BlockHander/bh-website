// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "आव्यूह और रूपांतरण", sub: "हर आव्यूह अंतरिक्ष पर एक फलन है",
    body: `
      <p class="lede">अध्याय 1 में आव्यूह का उपयोग एक निकाय को संग्रहित करने के लिए हुआ था। यह अध्याय उसे दूसरी तरह पढ़ता है: आव्यूह एक मशीन है जो एक सदिश लेती है और दूसरा देती है, ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}। तल के हर सदिश को एक साथ देने पर, वह पूरे तल को हिला देती है।</p>
      <p>चित्र ग्राफ़ पेपर को बारी-बारी से तीन आव्यूहों से गुज़ारता है: एक अपरूपण, एक खिंचाव, फिर एक घुमाव। कागज़ को जैसे भी धकेला जाए, उसकी रेखाएँ सीधी रहती हैं, समांतर रेखाएँ समांतर रहती हैं और समान दूरी वाली रेखाएँ समान दूरी पर रहती हैं, और मूलबिंदु कभी नहीं हिलता। ये <b>रैखिक रूपांतरण</b> के लक्षण हैं।</p>
      <p>लाल और नीले तीर वहाँ हैं जहाँ दोनों इकाई सदिश ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} और ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} जा पहुँचते हैं। वे आव्यूह के स्तंभ हैं, और बाकी सब कुछ तय करते हैं: जाली का हर बिंदु एक के इतने कदम और दूसरे के इतने कदम होता है।</p>
      <p>कंप्यूटर 2D या 3D में जो कुछ भी बनाता है, फ़ॉन्ट से लेकर फ़िल्म के फ़्रेम तक, वह इसी तरह रखा जाता है, निर्देशांकों को आव्यूहों से गुणा करके।</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "तल, अपरूपित, खींचा हुआ और घुमाया हुआ",
  },
  {
    kicker: '2.1', title: "रैखिक रूपांतरण", sub: "योग और गुणज पार हो जाते हैं",
    body: `
      <p class="lede">${tex.inline(String.raw`\mathbb{R}^n`)} से ${tex.inline(String.raw`\mathbb{R}^m`)} में एक <b>रूपांतरण</b> <i>T</i> ${tex.inline(String.raw`\mathbb{R}^n`)} के हर सदिश <b>x</b> को ${tex.inline(String.raw`\mathbb{R}^m`)} में एक <b>प्रतिबिंब</b> ${tex.inline(String.raw`T(\mathbf{x})`)} देता है। यह <b>रैखिक</b> है जब, सभी सदिशों और अदिशों के लिए,</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>हर आव्यूह रूपांतरण ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} रैखिक होता है, क्योंकि ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} और ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}। रैखिक प्रतिचित्रण सदैव <b>0</b> को <b>0</b> पर भेजता है, इसलिए ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}, एक विस्थापन, रैखिक नहीं है।</p>
      <p>चित्र ${tex.inline(String.raw`A = ${mt(M.AL)}`)} को ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} और उनके योग ${tex.inline(cv(M.LW))} पर लगाता है:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p><b>u</b> और <b>v</b> पर बना समांतर चतुर्भुज <i>A</i><b>u</b> और <i>A</i><b>v</b> पर बने समांतर चतुर्भुज में चला जाता है, उसका विकर्ण विकर्ण में। रैखिकता यही कहती है, चित्र के रूप में: <b>रैखिक प्रतिचित्रण समांतर चतुर्भुजों को समांतर चतुर्भुजों में ले जाते हैं</b>। दोनों नियमों को मिलाने पर, ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}: रैखिक प्रतिचित्रण हर रैखिक संयोजन का सम्मान करता है। अभियंता इसे <b>अध्यारोपण सिद्धांत</b> कहते हैं।</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "रैखिक रूपांतरण का आव्यूह", sub: "उसके स्तंभ e₁ और e₂ के प्रतिबिंब हैं",
    body: `
      <p class="lede">हर सदिश इकाई सदिशों का संयोजन है, ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}, इसलिए रैखिकता से ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}। इकाई सदिश कहाँ जाते हैं, यह जान लेने से पता चलता है कि हर चीज़ कहाँ जाती है।</p>
      <p>इसलिए ${tex.inline(String.raw`\mathbb{R}^n`)} से ${tex.inline(String.raw`\mathbb{R}^m`)} में हर रैखिक रूपांतरण एक आव्यूह रूपांतरण है, अपने <b>मानक आव्यूह</b> द्वारा</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>आव्यूह ढूँढ़ने के लिए, पूछिए कि हर इकाई सदिश कहाँ पहुँचता है और उत्तरों को स्तंभों के रूप में लिखिए। चित्र के चार:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>घूर्णन के स्तंभ ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} और ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)} हैं, इसलिए उसकी सटीक प्रविष्टियाँ ${tex.inline(String.raw`\tfrac12`)} और ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)} हैं।</p>
      <p>कोई रूपांतरण <b>एकैकी</b> होता है यदि कोई दो सदिश एक प्रतिबिंब साझा न करें, जिसका आव्यूह के लिए अर्थ है कि उसके स्तंभ रैखिकतः स्वतंत्र हैं। वह <b>आच्छादक</b> होता है यदि ${tex.inline(String.raw`\mathbb{R}^m`)} का हर सदिश किसी का प्रतिबिंब हो, जिसका अर्थ है कि उसके स्तंभ ${tex.inline(String.raw`\mathbb{R}^m`)} का विस्तार करते हैं। प्रक्षेप इनमें से कुछ नहीं है: वह तल को <i>x</i>-अक्ष पर चपटा कर देता है, ⟨1, 0⟩ और ⟨1, 1⟩ को एक ही जगह भेजता है और अक्ष से बाहर कुछ नहीं पहुँचता।</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "चार मानक आव्यूह, उनके स्तंभों के द्वारा",
  },
  {
    kicker: '2.3', title: "आव्यूह संक्रियाएँ", sub: "गुणा करना यानी एक के बाद दूसरा करना",
    body: `
      <p class="lede">समान क्रम के आव्यूह प्रविष्टि-दर-प्रविष्टि जुड़ते हैं और अदिशों से प्रविष्टि-दर-प्रविष्टि गुणा होते हैं। रोचक संक्रिया गुणनफल है। पहले <i>B</i>, फिर <i>A</i> लगाने पर <b>x</b>, ${tex.inline(String.raw`A(B\mathbf{x})`)} बन जाता है; दोनों को एक साथ करने वाला एकल आव्यूह <b>गुणनफल</b> <i>AB</i> है, जिसके स्तंभ <i>B</i> के स्तंभों पर <i>A</i> का गुणा हैं:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>प्रविष्टि-दर-प्रविष्टि यह <b>पंक्ति–स्तंभ नियम</b> है: <i>AB</i> की (<i>i</i>, <i>j</i>) प्रविष्टि, <i>A</i> की पंक्ति <i>i</i> और <i>B</i> के स्तंभ <i>j</i> का अदिश गुणनफल है। <i>AB</i> तभी बनता है जब <i>A</i> के उतने स्तंभ हों जितनी <i>B</i> की पंक्तियाँ हों: <i>m</i> × <i>n</i> को <i>n</i> × <i>p</i> से गुणा करने पर <i>m</i> × <i>p</i> मिलता है।</p>
      <p>क्रम मायने रखता है। मान लीजिए <i>A</i> तल को 90° घुमाता है और <i>B</i> उसे अपरूपित करता है:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>पहले अपरूपण फिर घुमाव (<i>AB</i>, बाएँ) और पहले घुमाव फिर अपरूपण (<i>BA</i>, दाएँ) झंडे को अलग-अलग जगहों पर छोड़ते हैं। सामान्यतः ${tex.inline(String.raw`AB \ne BA`)}, और ${tex.inline(String.raw`AB = AC`)} का अर्थ ${tex.inline(String.raw`B = C`)} नहीं होता। जो सही रहता है: ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}, और तत्समक <i>I</i> कुछ नहीं बदलता।</p>
      <p><b>परिवर्त</b> ${tex.inline(String.raw`A^T`)} पंक्तियों और स्तंभों की अदला-बदली करता है, और गुणनफलों को उलट देता है: ${tex.inline(String.raw`(AB)^T = B^TA^T`)}। घात बार-बार के गुणनफल हैं: ${tex.inline(String.raw`A^k = A \cdots A`)}।</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB और BA: वही दो चालें, दो क्रमों में",
  },
  {
    kicker: '2.4', title: "आव्यूह का व्युत्क्रम", sub: "रूपांतरण को पूर्ववत करना",
    body: `
      <p class="lede">वर्ग आव्यूह <i>A</i> <b>व्युत्क्रमणीय</b> होता है जब कोई आव्यूह ${tex.inline('A^{-1}')} उसे पूर्ववत कर दे: ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}। तब ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} का हर <b>b</b> के लिए ठीक एक हल होता है, ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}।</p>
      <p>${tex.inline(String.raw`ad - bc \ne 0`)} वाले 2 × 2 आव्यूह ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} के लिए, विकर्ण की अदला-बदली कीजिए, बाकी का चिह्न बदलिए और ${tex.inline("ad - bc")} से भाग दीजिए। चित्र के आव्यूह के लिए ${tex.inline(`ad - bc = ${M.det(M.AI)}`)} है:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>चित्र में <i>A</i> झंडे को ले जाता है, और बिंदु <b>x</b> = ${vec(M.IX)} को <b>b</b> = ${vec(M.IB)} पर; फिर ${tex.inline('A^{-1}')} दोनों को वापस घर ले आता है।</p>
      <p>बड़े आव्यूहों के लिए, <i>A</i> को <i>I</i> के बगल में पंक्ति समानयित कीजिए: यदि <i>A</i>, <i>I</i> में समानयित हो जाए, तो वही चरण <i>I</i> को ${tex.inline('A^{-1}')} में बदल देते हैं, और यदि न हो, तो <i>A</i> का कोई व्युत्क्रम नहीं है।</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>व्युत्क्रम गुणनफलों को उलट देते हैं, जैसे मोज़े और जूते उतारना: ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}। साथ ही ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} और ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}।</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A, फिर A⁻¹ उसे घर वापस ले आता है",
  },
  {
    kicker: '2.5', title: "व्युत्क्रमणीय आव्यूह प्रमेय", sub: "कई प्रश्न, एक उत्तर",
    body: `
      <p class="lede">वर्ग <i>n</i> × <i>n</i> आव्यूह <i>A</i> के लिए, निम्नलिखित कथन या तो <b>सभी सत्य हैं या सभी असत्य</b>:</p>
      <ul>
        <li><i>A</i> व्युत्क्रमणीय है।</li>
        <li><i>A</i>, <i>I</i> में पंक्ति समानयित होता है; उसके <i>n</i> पिवट हैं।</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} का केवल तुच्छ हल है; स्तंभ रैखिकतः स्वतंत्र हैं; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} एकैकी है।</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} का हर <b>b</b> के लिए हल है; स्तंभ ${tex.inline(String.raw`\mathbb{R}^n`)} का विस्तार करते हैं; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} आच्छादक है।</li>
        <li>${tex.inline('A^T')} व्युत्क्रमणीय है; ${tex.inline(String.raw`\det A \ne 0`)} (अध्याय 3)।</li>
      </ul>
      <p>इसलिए वर्ग आव्यूहों के लिए, एकैकी और आच्छादक साथ-साथ आते हैं। चित्र दिखाता है कि विफल होना कैसा दिखता है। ${tex.inline(String.raw`S = ${mt(M.SG)}`)} के स्तंभ एक ही रेखा पर हैं, क्योंकि ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}। वह पूरे तल को उस रेखा (नीली) पर पिचका देता है: हर निर्गत ⟨2, 1⟩ का गुणज है, इसलिए उसके बाहर के किसी भी <b>b</b> के लिए ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} का कोई हल नहीं है।</p>
      <p>और वह एकैकी नहीं है: ${vec(M.SG_NULL)} (लाल) का हर गुणज <b>0</b> पर पहुँचता है, क्योंकि ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}। बिंदुओं की पूरी रेखाएँ एकल बिंदुओं में सिमट जाती हैं। कोई भी तल को फिर से फैला नहीं सकता: <i>S</i> का कोई व्युत्क्रम नहीं है।</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "अव्युत्क्रमणीय आव्यूह तल को चपटा कर देता है",
  },
  {
    kicker: '2.6', title: "LU गुणनखंडन", sub: "विलोपन, पुनः उपयोग के लिए सहेजा गया",
    body: `
      <p class="lede">अदला-बदली के बिना पंक्ति समानयन <i>A</i> को <i>LU</i> के रूप में लिखता है: <i>U</i> सोपानी रूप है, ऊपरी त्रिकोणीय, और <i>L</i> निचला त्रिकोणीय है जिसके विकर्ण पर 1 हैं, और वह विलोपन में प्रयुक्त गुणकों को धारण करता है।</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>यहाँ विलोपन ने पंक्ति 2 में से पंक्ति 1 का ${M.LL[1][0]} गुना घटाया, और वह ${M.LL[1][0]} <i>L</i> में बैठा है। रूपांतरणों के रूप में, <i>A</i> = <i>LU</i> का अर्थ है कि पहले <i>U</i> काम करता है (<i>x</i>-अक्ष के अनुदिश एक खिंचाव और अपरूपण), फिर <i>L</i> (<i>y</i>-अक्ष के अनुदिश एक अपरूपण), जैसा चित्र दिखाता है।</p>
      <p>${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)} के साथ ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} हल करने के लिए, दो त्रिकोणीय निकाय हल कीजिए, प्रत्येक को प्रतिस्थापन से:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>जाँच: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}। यह झंझट क्यों? <i>n</i> × <i>n</i> आव्यूह का गुणनखंडन करने में लगभग ${tex.inline(String.raw`\tfrac23 n^3`)} अंकगणितीय संक्रियाएँ लगती हैं, एक बार; फिर हर नए <b>b</b> पर केवल लगभग ${tex.inline('2n^2')} लगती हैं। इंजीनियरी सॉफ़्टवेयर, जो हज़ारों दाएँ पक्षों के लिए वही निकाय हल करता है (पुल पर भार, परिपथ के निवेश), एक बार गुणनखंडन करता है और <i>L</i> तथा <i>U</i> का पुनः उपयोग करता है।</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "पहले U, फिर L: साथ में A",
  },
  {
    kicker: '2.7', title: "कंप्यूटर ग्राफ़िक्स में आव्यूह", sub: "एक और निर्देशांक, और चालें गुणनफल बन जाती हैं",
    body: `
      <p class="lede">2 × 2 आव्यूह घुमा सकता है, परावर्तित कर सकता है, अपरूपित कर सकता है और खींच सकता है, पर कभी खिसका नहीं सकता: वह सदैव मूलबिंदु को स्थिर रखता है। ग्राफ़िक्स को खिसकाव भी चाहिए, इसलिए वह हर बिंदु को तीसरा निर्देशांक, 1, देता है। इन <b>समघात निर्देशांकों</b> में (<i>x</i>, <i>y</i>) ${tex.inline(String.raw`(x, y, 1)`)} है, और (<i>h</i>, <i>k</i>) से खिसकाव एक आव्यूह है:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>अब हर चाल 3 × 3 आव्यूह है, और चालों का क्रम एक गुणनफल है। झंडे को मूलबिंदु के बजाय बिंदु (${M.HC.join(', ')}) के परितः ${M.HDEG}° घुमाने के लिए: (${M.HC.join(', ')}) को मूलबिंदु पर खिसकाइए, घुमाइए, वापस खिसकाइए। दाएँ से बाएँ पढ़ने पर,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>एक कोने की जाँच कीजिए: झंडे का कोना (3, 1) पर ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)} पर जाता है, जो (2, 1) के परितः एक चौथाई घुमाव है।</p>
      <p>3D ग्राफ़िक्स चौथे निर्देशांक के साथ 4 × 4 आव्यूहों का उसी तरह उपयोग करता है; ग्राफ़िक्स चिप हर फ़्रेम में लाखों बिंदुओं को उनसे गुणा करती हैं। इस पुस्तक के चित्र इसी तरह बनाए गए हैं।</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "एक बिंदु के परितः घुमाव, एक 3 × 3 गुणनफल के रूप में",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "उस क्षण के आव्यूह द्वारा ले जाया गया ग्राफ़ पेपर। रेखाएँ सीधी, समांतर और समान दूरी पर रहती हैं; मूलबिंदु अपनी जगह रहता है।", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "e₁ (लाल) और e₂ (नीला) के प्रतिबिंब: आव्यूह के पहले और दूसरे स्तंभ।", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["स्तंभ 1", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["स्तंभ 2", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "A = [[2, −1], [1, 1]] द्वारा ले जाई गई जाली, I से बढ़ती हुई और वापस।", facts: s => [["अब का आव्यूह", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "A के काम करने से पहले u = ⟨1, 1⟩, v = ⟨1, −1⟩ और u + v = ⟨2, 0⟩।", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "u का प्रतिबिंब: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩।", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "v का प्रतिबिंब: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩।", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "u + v का प्रतिबिंब। यह Au और Av पर बने समांतर चतुर्भुज का विकर्ण है: A(u + v) = Au + Av।", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "लाल रंग में T(e₁) और नीले में T(e₂): उन्हें स्तंभों के रूप में पढ़ लीजिए।", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB: पहले अपरूपण (B), फिर घुमाव (A)। गुणनफल को दाएँ से बाएँ पढ़िए।", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "अब तक के गुणनफल के स्तंभ।", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["अब का आव्यूह", mstr(A)]]; } },
  pBA: { text: "BA: पहले घुमाव (A), फिर अपरूपण (B)। एक भिन्न आव्यूह, इसलिए भिन्न स्थान।", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "अब तक के गुणनफल के स्तंभ।", facts: s => [["अब का आव्यूह", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "A = [[2, 1], [1, 1]] के अंतर्गत कागज़, फिर A⁻¹ = [[1, −1], [−1, 2]] के अंतर्गत, जो उसे वापस ले आता है।", facts: s => [["अब का आव्यूह", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "उस क्षण के आव्यूह के स्तंभ।", facts: s => [["अब का आव्यूह", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ वह अकेला सदिश है जिसके लिए Ax = b = ⟨3, 2⟩; A⁻¹ उसे b से निकालता है।", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "बिंदुओं का 5 × 5 जालक, S = [[1, 2], [½, 1]] द्वारा ले जाया गया। हर बिंदु ⟨2, 1⟩ से होकर जाने वाली रेखा पर पहुँचता है।", facts: s => [["अब का आव्यूह", cur('imt', s, M.imtAt)], ["अब det", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "⟨−2, 1⟩ के गुणज। S उनमें से हर एक को 0 पर भेजता है: ⟨−2 + 2, −1 + 1⟩।", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "⟨2, 1⟩ के गुणजों की रेखा, जहाँ S का हर निर्गत पहुँचता है। उसके बाहर के सदिशों तक कभी नहीं पहुँचा जाता।", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "कागज़ U से, फिर L से गुज़रता है। उनका गुणनफल A = [[2, 1], [4, 5]] है।", facts: s => [["अब का आव्यूह", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "उस क्षण के आव्यूह के स्तंभ; अंत में, A के स्तंभ ⟨2, 4⟩ और ⟨1, 5⟩।", facts: s => [["अब का आव्यूह", cur('lu', s, M.luAt)]] },
  hFlag: { text: "झंडा, (2, 1) के परितः एकल 3 × 3 आव्यूह T(2, 1) R T(−2, −1) द्वारा घुमाया गया।", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "वह बिंदु जिसके परितः घुमाव है। वह अपनी जगह रहता है: 0 पर खिसकाया, घुमाया (0, 0 ही रहता है), वापस खिसकाया।", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "मूलबिंदु। 2 × 2 आव्यूह केवल उसी के परितः घुमा सकता है; समघात निर्देशांक किसी भी बिंदु के परितः घुमाते हैं।", facts: () => [["(0, 0) जाता है", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
