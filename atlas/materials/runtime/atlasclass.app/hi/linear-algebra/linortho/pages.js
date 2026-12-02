// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const XS = M.DATA.map(p => p[0]), YS = M.DATA.map(p => p[1]);
const DA = XS.map(x => [1, x]);

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "लंबकोणीयता और न्यूनतम वर्ग", sub: "निकटतम बिंदु वही है जो लंबवत हो",
    body: `
      <p class="lede">पाँच मापन, ${M.DATA.map(p => `(${p[0]}, ${p[1]})`).join(', ')}, और कोई रेखा उन सभी से होकर नहीं जाती। आव्यूह रूप में, हर बिंदु से होकर जाने वाली रेखा ${tex.inline("y = \\beta_0 + \\beta_1 x")} के लिए निकाय का कोई हल नहीं है। तो <i>सर्वोत्तम</i> रेखा कौन-सी है?</p>
      <p>चित्र आँकड़ों के केंद्र से होकर एक परीक्षण रेखा झुलाता है और हर बिंदु पर जो चूक जाता है उसे खींचता है, यानी <b>अवशेष</b>। मानक उत्तर, <b>न्यूनतम वर्ग</b>, वह रेखा चुनता है जो अवशेषों के वर्गों के योग को न्यूनतम करती है: यहाँ ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}, कुल वर्गित त्रुटि ${n(M.SSE)} के साथ।</p>
      <p>इसके पीछे एक ज्यामितीय तथ्य है। किसी रेखा या तल का किसी दिए गए बिंदु के निकटतम बिंदु <b>लंब</b> गिराने से मिलता है, और रैखिक बीजगणित किसी भी संख्या की विमाओं में लंब गिरा सकता है। लेजेंडर ने यह विधि 1805 में प्रकाशित की; गाउस इसका उपयोग यह पूर्वानुमान लगाने के लिए कर चुके थे कि खोया हुआ बौना ग्रह सेरेस कहाँ फिर दिखेगा, और वह 1801 के अंत में फिर पाया गया।</p>`,
    cam: cam('open', 13.5, { az: 4, dy: 0.2 }), lit: 'oRes', look: {}, scene: 'open',
    fig: "परीक्षण रेखा, और जो उससे चूक जाता है",
  },
  {
    kicker: '6.1', title: "आंतरिक गुणनफल, लंबाई और लंबकोणीयता", sub: "u · v और बीच का कोण",
    body: `
      <p class="lede">${tex.inline('\\mathbb{R}^n')} में <b>u</b> और <b>v</b> का <b>आंतरिक गुणनफल</b> (अदिश गुणनफल) ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = \mathbf{u}^T\mathbf{v} = u_1v_1 + \cdots + u_nv_n`)} है। यह <b>लंबाई</b> ${tex.inline(String.raw`\|\mathbf{v}\| = \sqrt{\mathbf{v} \cdot \mathbf{v}}`)}, <b>दूरी</b> ${tex.inline(String.raw`\|\mathbf{u} - \mathbf{v}\|`)}, और कोण देता है:</p>
      <div class="eq">${tex(String.raw`\mathbf{u} \cdot \mathbf{v} = \|\mathbf{u}\|\,\|\mathbf{v}\|\cos\theta`)}</div>
      <p>चित्र में, ${tex.inline(String.raw`\mathbf{u} = ${cv(M.U)}`)} जिसके साथ ${tex.inline(String.raw`\|\mathbf{u}\| = \sqrt{10}`)}, और लंबाई ${M.VLEN} का <b>v</b> घूमता है। जब तक θ न्यून कोण है तब तक गुणनफल धनात्मक है, समकोण पर शून्य, और उसके आगे ऋणात्मक। <b>u</b> और <b>v</b> <b>लंबकोणीय</b> हैं जब ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{v} = 0`)}, जैसे ${tex.inline(String.raw`\langle -1, 3\rangle`)} के लिए: ${tex.inline('3(-1) + 1(3) = 0')}। तब पाइथागोरस प्रमेय लागू होता है: ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\|^2 = \|\mathbf{u}\|^2 + \|\mathbf{v}\|^2`)}।</p>
      <p>कोण सूत्र से दो असमिकाएँ निकलती हैं: ${tex.inline(String.raw`|\mathbf{u} \cdot \mathbf{v}| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`)} (कॉशी–श्वार्ज़) और ${tex.inline(String.raw`\|\mathbf{u} + \mathbf{v}\| \le \|\mathbf{u}\| + \|\mathbf{v}\|`)} (त्रिभुज असमिका)।</p>
      <p>उपसमष्टि <i>W</i> के लंबकोणीय सभी सदिशों का समुच्चय उसका <b>लंबकोणीय पूरक</b> ${tex.inline('W^\\perp')} है, जो एक उपसमष्टि भी है; चित्र में, स्लेटी रेखा Span{<b>u</b>} का पूरक है। ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} का हर समीकरण कहता है कि <i>A</i> की एक पंक्ति <b>x</b> के लंबकोणीय है, इसलिए</p>
      <div class="eq">${tex(String.raw`(\operatorname{Row} A)^\perp = \operatorname{Nul} A, \qquad (\operatorname{Col} A)^\perp = \operatorname{Nul} A^T`)}</div>
      <p>इसीलिए अध्याय 4 में, सममित आव्यूह की शून्य रेखा उसके स्तंभ समष्टि पर लंबवत खड़ी थी।</p>`,
    cam: cam('inner', 11, { az: 4, dy: 0.2 }), lit: 'iV', look: {}, scene: 'inner',
    fig: "समकोण पर u · v का चिह्न बदलता है",
  },
  {
    kicker: '6.2', title: "रेखा पर लंबकोणीय प्रक्षेप", sub: "ŷ = (y · u / u · u) u",
    body: `
      <p class="lede">अशून्य <b>u</b> दिए जाने पर, कोई भी <b>y</b> एक अंश <b>u</b> के अनुदिश और एक अंश उसके लंबकोणीय में बँट जाता है: ${tex.inline(String.raw`\mathbf{y} = \hat{\mathbf{y}} + \mathbf{z}`)}। ${tex.inline(String.raw`(\mathbf{y} - c\mathbf{u}) \cdot \mathbf{u} = 0`)} की माँग करने पर गुणज मिलता है:</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{\mathbf{y} \cdot \mathbf{u}}{\mathbf{u} \cdot \mathbf{u}}\,\mathbf{u}`)}</div>
      <p>${tex.inline(String.raw`\mathbf{y} = ${cv(M.PY)}`)} और ${tex.inline(String.raw`\mathbf{u} = ${cv(M.PU)}`)} के लिए: ${tex.inline(String.raw`\mathbf{y} \cdot \mathbf{u} = 5`)} और ${tex.inline(String.raw`\mathbf{u} \cdot \mathbf{u} = 5`)}, इसलिए ${tex.inline(String.raw`\hat{\mathbf{y}} = ${cv(M.PYH)}`)} और ${tex.inline(String.raw`\mathbf{z} = ${cv(M.PZ)}`)}। जाँच: ${tex.inline(String.raw`\mathbf{z} \cdot \mathbf{u} = -2 + 2 = 0`)}। <b>y</b> से रेखा की दूरी ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt5`)} है।</p>
      <p>चित्र में <b>y</b> भटकता है, और ŷ रेखा के अनुदिश पीछे-पीछे चलता है ताकि बिंदुदार <b>z</b> उससे सदैव समकोण पर मिले।</p>
      <p>प्रक्षेप <b>लंबकोणीय आधार</b> के साथ सबसे सरल हैं, यानी ऐसा आधार जिसके सदिश युग्मशः लंबकोणीय हों। तब किसी भी <b>y</b> के भार सीधे आंतरिक गुणनफलों से मिलते हैं, ${tex.inline(String.raw`c_j = \frac{\mathbf{y} \cdot \mathbf{u}_j}{\mathbf{u}_j \cdot \mathbf{u}_j}`)}, पंक्ति समानयन के बिना। यदि सदिशों की लंबाई भी 1 हो तो आधार <b>लंबसामान्य</b> है, और लंबसामान्य स्तंभों वाले आव्यूह <i>U</i> के लिए ${tex.inline("U^TU = I")} होता है: वह लंबाइयों और कोणों को सुरक्षित रखता है, ${tex.inline(String.raw`\|U\mathbf{x}\| = \|\mathbf{x}\|`)}। वर्ग वाला <b>लंबकोणीय आव्यूह</b> है, जिसके लिए ${tex.inline("U^{-1} = U^T")}।</p>`,
    cam: cam('pline', 10.5, { az: 4, dy: 0.2 }), lit: 'pHat', look: {}, scene: 'pline',
    fig: "ŷ वहाँ है जहाँ y से डाला गया लंब गिरता है",
  },
  {
    kicker: '6.3', title: "लंबकोणीय प्रक्षेप", sub: "उपसमष्टि में सर्वोत्तम सन्निकटन",
    body: `
      <p class="lede">यही किसी भी उपसमष्टि <i>W</i> के लिए लंबकोणीय आधार ${tex.inline(String.raw`\{\mathbf{u}_1, \dots, \mathbf{u}_p\}`)} के साथ काम करता है: हर आधार सदिश पर प्रक्षेप कीजिए और जोड़ दीजिए।</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \operatorname{proj}_W \mathbf{y} = \frac{\mathbf{y} \cdot \mathbf{u}_1}{\mathbf{u}_1 \cdot \mathbf{u}_1}\mathbf{u}_1 + \cdots + \frac{\mathbf{y} \cdot \mathbf{u}_p}{\mathbf{u}_p \cdot \mathbf{u}_p}\mathbf{u}_p`)}</div>
      <p>चित्र का तल ${tex.inline(String.raw`\mathbf{u}_1 = ${cv(M.W1)}`)} और ${tex.inline(String.raw`\mathbf{u}_2 = ${cv(M.W2)}`)} से विस्तारित है, जो लंबकोणीय हैं (${tex.inline('-4 + 5 - 1 = 0')})। ${tex.inline(String.raw`\mathbf{y} = ${cv(M.WY)}`)} के लिए,</p>
      <div class="eq">${tex(String.raw`\hat{\mathbf{y}} = \frac{9}{30}\mathbf{u}_1 + \frac{3}{6}\mathbf{u}_2 = ${cv(M.WYH)}, \qquad \mathbf{z} = \mathbf{y} - \hat{\mathbf{y}} = ${cv(M.WZ)}`)}</div>
      <p>और <b>z</b> दोनों ${tex.inline('\\mathbf{u}_1')} और ${tex.inline('\\mathbf{u}_2')} के लंबकोणीय है, इसलिए पूरे तल के।</p>
      <p><b>सर्वोत्तम सन्निकटन प्रमेय।</b> ŷ, <i>W</i> का वह बिंदु है जो <b>y</b> के निकटतम है: <i>W</i> के हर अन्य <b>v</b> के लिए ${tex.inline(String.raw`\|\mathbf{y} - \hat{\mathbf{y}}\| < \|\mathbf{y} - \mathbf{v}\|`)}। कारण पाइथागोरस है: ${tex.inline(String.raw`\mathbf{y} - \mathbf{v} = (\mathbf{y} - \hat{\mathbf{y}}) + (\hat{\mathbf{y}} - \mathbf{v})`)}, दो लंबकोणीय अंशों का योग, इसलिए उसकी लंबाई का वर्ग उनके वर्गों का योग है। यहाँ <b>y</b> से तल की दूरी ${tex.inline(String.raw`\|\mathbf{z}\| = \sqrt{9.8} \approx ${M.norm(M.WZ).toFixed(2)}`)} है।</p>
      <p><i>U</i> के स्तंभों के रूप में लंबसामान्य आधार के साथ, सूत्र ${tex.inline(String.raw`\operatorname{proj}_W \mathbf{y} = UU^T\mathbf{y}`)} बन जाता है।</p>`,
    cam: cam('pplane', 11, { az: -30, el: 38, dy: 0.3 }), lit: 'wHat', look: {}, scene: 'pplane',
    fig: "y, तल में उसकी छाया ŷ, और सीधा खड़ा z",
  },
  {
    kicker: '6.4', title: "ग्राम–श्मिट प्रक्रिया", sub: "आधार को लंबकोणीय बनाना",
    body: `
      <p class="lede">किसी भी आधार को लंबकोणीय बनाया जा सकता है: पहला सदिश रखिए, फिर हर बाद वाले सदिश में से उसका उन सदिशों पर प्रक्षेप घटाइए जो पहले ही बन चुके हैं। ${tex.inline(String.raw`\mathbf{x}_1 = ${cv(M.X1)}`)} और ${tex.inline(String.raw`\mathbf{x}_2 = ${cv(M.X2)}`)} के लिए:</p>
      <div class="eq">${tex(String.raw`\mathbf{v}_1 = \mathbf{x}_1, \qquad \mathbf{v}_2 = \mathbf{x}_2 - \frac{\mathbf{x}_2 \cdot \mathbf{v}_1}{\mathbf{v}_1 \cdot \mathbf{v}_1}\mathbf{v}_1 = ${cv(M.X2)} - \frac{4}{5}${cv(M.X1)} = ${cv(M.GV2)}`)}</div>
      <p>जाँच: ${tex.inline(String.raw`\mathbf{v}_1 \cdot \mathbf{v}_2 = -1.2 + 1.2 = 0`)}। चित्र में, ${tex.inline('\\mathbf{x}_2')} अपनी छाया ${tex.inline('\\mathbf{x}_1')} पर डालता है और समकोण पर खड़ा हो जाता है। विस्तार कभी नहीं बदलता: ${tex.inline('\\mathbf{v}_2')}, ${tex.inline('\\mathbf{x}_1')} और ${tex.inline('\\mathbf{x}_2')} का संयोजन है।</p>
      <p>अधिक सदिशों के साथ, हर नया ${tex.inline('\\mathbf{v}_k')} अपना प्रक्षेप हर पहले के ${tex.inline('\\mathbf{v}_j')} पर घटाता है। हरेक को उसकी लंबाई से भाग देने पर लंबसामान्य आधार मिलता है: यहाँ ${tex.inline(String.raw`\mathbf{q}_1 = \tfrac{1}{\sqrt5}${cv(M.X1)}`)} और ${tex.inline(String.raw`\mathbf{q}_2 = \tfrac{1}{\sqrt5}${cv([-1, 2])}`)}।</p>
      <p><b>QR गुणनखंडन।</b> प्रक्रिया को आव्यूहों के रूप में दर्ज करने पर ${tex.inline("A = QR")} मिलता है, जिसमें <i>Q</i> के स्तंभ लंबसामान्य हैं और <i>R</i> ऊपरी त्रिकोणीय है, ${tex.inline("R = Q^TA")}:</p>
      <div class="eq">${tex(String.raw`${mt([M.X1, M.X2].map((_, i) => [M.X1[i], M.X2[i]]))} = \begin{bmatrix} \frac{2}{\sqrt5} & -\frac{1}{\sqrt5} \\ \frac{1}{\sqrt5} & \frac{2}{\sqrt5} \end{bmatrix}\begin{bmatrix} \sqrt5 & \frac{4}{\sqrt5} \\ 0 & \frac{3}{\sqrt5} \end{bmatrix}`)}</div>
      <p>कंप्यूटर न्यूनतम वर्ग की समस्याएँ हल करने और आइगेनमान निकालने के लिए QR का उपयोग करते हैं।</p>`,
    cam: cam('gram', 10, { az: 4, dy: 0.2 }), lit: 'gV2', look: {}, scene: 'gram',
    fig: "x₂ अपनी x₁ पर पड़ी छाया खो देता है और समकोण पर खड़ा हो जाता है",
  },
  {
    kicker: '6.5', title: "न्यूनतम वर्ग", sub: "प्रसामान्य समीकरण A<sup>T</sup>Ax̂ = A<sup>T</sup>b",
    body: `
      <p class="lede">जब ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} का कोई हल न हो, तो अगली सबसे अच्छी बात ऐसा ${tex.inline('\\hat{\\mathbf{x}}')} है जो ${tex.inline('A\\hat{\\mathbf{x}}')} को <b>b</b> के यथासंभव निकट कर दे: <b>न्यूनतम वर्ग हल</b>। ${tex.inline('A\\hat{\\mathbf{x}}')}, Col <i>A</i> में घूमता है, इसलिए 6.3 के अनुसार निकटतम <b>b</b> का प्रक्षेप है, और त्रुटि ${tex.inline(String.raw`\mathbf{b} - A\hat{\mathbf{x}}`)}, <i>A</i> के हर स्तंभ के लंबकोणीय है। यह कहता है ${tex.inline(String.raw`A^T(\mathbf{b} - A\hat{\mathbf{x}}) = \mathbf{0}`)}:</p>
      <div class="eq">${tex(String.raw`A^TA\hat{\mathbf{x}} = A^T\mathbf{b}`)}</div>
      <p>ये <b>प्रसामान्य समीकरण</b> हैं। शुरुआती (काल्पनिक) आँकड़ों से होकर जाने वाली रेखा ${tex.inline("y = \\beta_0 + \\beta_1x")} के लिए, <i>A</i> में 1 का एक स्तंभ और <i>x</i>-मानों का एक स्तंभ होता है:</p>
      <div class="eq">${tex(String.raw`A = ${mt(DA)}, \quad \mathbf{y} = ${cv(YS)}, \quad A^TA = ${mt(M.ATA)}, \quad A^T\mathbf{y} = ${cv(M.ATY)}`)}</div>
      <p>${tex.inline(String.raw`${mt(M.ATA)}\boldsymbol\beta = ${cv(M.ATY)}`)} को हल करने पर ${tex.inline(`\\beta_0 = ${M.B0},\\ \\beta_1 = ${M.B1}`)} मिलता है: रेखा ${tex.inline(`y = ${M.B0} + ${M.B1}x`)}। उसके अवशेष −0.4, 0.8, −1, 1.2 और −0.6 हैं; उनके वर्गों का योग ${n(M.SSE)} है।</p>
      <p>चित्र हर वर्गित अवशेष को एक वास्तविक वर्ग के रूप में खींचता है। जैसे-जैसे परीक्षण रेखा झूलती है, नीली रेखा के दोनों ओर कुल क्षेत्रफल बढ़ता है और उसी पर सबसे कम होता है। यही प्रसामान्य समीकरण परवलयों, तलों और ऐसे किसी भी मॉडल को फ़िट करते हैं जो अपने अज्ञात गुणांकों में रैखिक हो।</p>`,
    cam: cam('lsq', 13.5, { az: 4, dy: 0.2 }), lit: 'lSq', look: {}, scene: 'lsq',
    fig: "वर्ग न्यूनतम वर्ग रेखा पर सबसे छोटे होते हैं",
  },
  {
    kicker: '6.6', title: "सममित आव्यूह और SVD", sub: "हर आव्यूह: एक घुमाव, एक खिंचाव और एक घुमाव",
    body: `
      <p class="lede"><b>सममित</b> आव्यूह (${tex.inline("A^T = A")}) के संभव सर्वोत्तम आइगेन सदिश होते हैं। <b>स्पेक्ट्रमी प्रमेय</b>: उसके आइगेनमान वास्तविक होते हैं, भिन्न आइगेनमानों के आइगेन सदिश लंबकोणीय होते हैं, और उसे ${tex.inline("A = PDP^T")} के रूप में लिखा जा सकता है जिसमें <i>P</i> लंबकोणीय है। वह अंतरिक्ष को लंब अक्षों के अनुदिश खींचता है।</p>
      <p>कोई भी आव्यूह, वर्ग हो या न हो, सममित आव्यूह ${tex.inline('A^TA')} के द्वारा यही व्यवहार पाता है। ${tex.inline(String.raw`A = ${mt(M.SA)}`)} के लिए,</p>
      <div class="eq">${tex(String.raw`A^TA = ${mt(M.SATA)}, \quad \text{eigenvalues } 45 \text{ and } 5, \quad \mathbf{v}_1 = \tfrac{1}{\sqrt2}${cv([1, 1])},\ \mathbf{v}_2 = \tfrac{1}{\sqrt2}${cv([1, -1])}`)}</div>
      <p><b>सिंगुलर मान</b> वर्गमूल हैं, ${tex.inline(String.raw`\sigma_1 = \sqrt{45} = 3\sqrt5 \approx ${M.SIG[0].toFixed(2)}`)} और ${tex.inline(String.raw`\sigma_2 = \sqrt5 \approx ${M.SIG[1].toFixed(2)}`)}। लंब ${tex.inline("\\mathbf{v}_1, \\mathbf{v}_2")} लंब सदिशों ${tex.inline(String.raw`A\mathbf{v}_i = \sigma_i\mathbf{u}_i`)} पर पहुँचते हैं, जिनके साथ ${tex.inline(String.raw`\mathbf{u}_1 = \tfrac{1}{\sqrt{10}}${cv([1, 3])}`)} और ${tex.inline(String.raw`\mathbf{u}_2 = \tfrac{1}{\sqrt{10}}${cv([3, -1])}`)} हैं: चित्र के दीर्घवृत्त की अक्षें। यही <b>सिंगुलर मान वियोजन</b> है:</p>
      <div class="eq">${tex(String.raw`A = U\Sigma V^T, \qquad \Sigma = \begin{bmatrix} 3\sqrt5 & 0 \\ 0 & \sqrt5 \end{bmatrix}`)}</div>
      <p>दाएँ से बाएँ पढ़िए: ${tex.inline('V^T')} घुमाता है, Σ अक्षों के अनुदिश खींचता है, <i>U</i> फिर घुमाता है। हर <i>m</i> × <i>n</i> आव्यूह का एक SVD होता है। केवल सबसे बड़े सिंगुलर मान रखने पर आव्यूह का सर्वोत्तम निम्न-रैंक सन्निकटन मिलता है, इसी तरह SVD चित्रों को संपीड़ित करता है और आँकड़ों में मुख्य दिशाएँ ढूँढ़ता है (मुख्य घटक विश्लेषण)।</p>`,
    cam: cam('svd', 13.5, { az: 4, dy: 0.2 }), lit: 'vAxes', look: {}, scene: 'svd',
    fig: "वृत्त के लंब v₁, v₂ दीर्घवृत्त की अक्षों पर पहुँचते हैं",
  },
];

export const PLATES = {
  oData: { text: "पाँच बिंदु, काल्पनिक आँकड़े। उन सभी से होकर जाने वाली रेखा एक असंगत निकाय को हल कर देगी।", facts: () => [["x̄, ȳ", `${M.XBAR}, ${M.YBAR}`]] },
  oLine: { text: "(2, 3) से होकर जाने वाली परीक्षण रेखा, जिसकी प्रवणता न्यूनतम वर्ग प्रवणता 0.8 के आसपास झूल रही है।", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [['line', `y = ${g(b0)} + ${g(b1)}x`], ["वर्गों का योग", g(M.sse(b0, b1))]]; } },
  oRes: { text: "अवशेष, yᵢ − ŷᵢ। न्यूनतम वर्ग उनके वर्गों के योग को न्यूनतम करता है, सबसे अच्छी स्थिति में 3.6।", facts: s => { const [b0, b1] = M.trial(P('open', s)); return [["वर्गों का योग", g(M.sse(b0, b1))], ["न्यूनतम संभव", g(M.SSE)]]; } },
  iPerp: { text: "Span{u}⊥: हर v जिसके लिए u · v = 0, ⟨−1, 3⟩ से होकर जाने वाली रेखा।", facts: () => [["u · ⟨−1, 3⟩", '0']] },
  iU: { text: "u = ⟨3, 1⟩।", facts: () => [['‖u‖', '√10 ≈ 3.16']] },
  iV: { text: "v, लंबाई 2, घूमता हुआ। u · v = ‖u‖‖v‖cos θ: न्यून θ के लिए धनात्मक, 90° पर 0, उसके आगे ऋणात्मक।", facts: s => { const v = M.vAt(P('inner', s)); return [['v', ang(v)], ["u · v", g(M.dot(M.U, v))], ['θ', `${g(M.angleDeg(M.U, v), 1)}°`]]; } },
  pLine: { text: "u = ⟨2, 1⟩ से विस्तारित रेखा L।", facts: () => [["u · u", '5']] },
  pY: { text: "y, ⟨1, 3⟩ के आसपास भटकता हुआ।", facts: s => [['y', ang(M.yAt(P('pline', s)))]] },
  pHat: { text: "ŷ = (y · u / u · u) u: L का वह बिंदु जो y के निकटतम है।", facts: s => { const y = M.yAt(P('pline', s)); return [["y · u", g(M.dot(y, M.PU))], ['ŷ', ang(M.proj(y, M.PU))]]; } },
  pZ: { text: "z = y − ŷ, y का L के लंबकोणीय अंश। उसकी लंबाई y से L की दूरी है।", facts: s => { const y = M.yAt(P('pline', s)), z = M.sub(y, M.proj(y, M.PU)); return [['z', ang(z)], ["z · u", g(M.dot(z, M.PU))], ['‖z‖', g(M.norm(z))]]; } },
  wPlane: { text: "लंबकोणीय सदिशों u₁ = ⟨2, 5, −1⟩ और u₂ = ⟨−2, 1, 1⟩ से विस्तारित तल W (छोटा करके खींचा गया)।", facts: () => [["u₁ · u₂", '0']] },
  wY: { text: "y, तल के लंब ⟨1, 2, 3⟩ से होकर ऊपर-नीचे जाता हुआ। उसकी छाया ŷ अपनी जगह रहती है।", facts: s => [['y', ang(M.wyAt(P('pplane', s)))]] },
  wHat: { text: "ŷ = (9/30)u₁ + (3/6)u₂ = ⟨−0.4, 2, 0.2⟩, W का वह बिंदु जो y के निकटतम है।", facts: () => [['ŷ', ang(M.WYH)]] },
  wZ: { text: "z = y − ŷ, u₁ और u₂ दोनों के लंबकोणीय। y = ⟨1, 2, 3⟩ पर वह ⟨1.4, 0, 2.8⟩ है, लंबाई √9.8।", facts: s => { const y = M.wyAt(P('pplane', s)), z = M.sub(y, M.WYH); return [["z · u₁", g(M.dot(z, M.W1))], ["z · u₂", g(M.dot(z, M.W2))], ['‖z‖', g(M.norm(z))]]; } },
  gLine: { text: "x₁ = ⟨2, 1⟩, v₁ के रूप में रखा गया, और उससे विस्तारित रेखा।", facts: () => [['v₁', '⟨2, 1⟩']] },
  gX2: { text: "x₂ = ⟨1, 2⟩, x₁ से लगभग 37° पर।", facts: () => [["x₁ · x₂", '4']] },
  gShadow: { text: "x₂ का x₁ पर प्रक्षेप: (4/5)x₁ = ⟨1.6, 0.8⟩।", facts: () => [['coefficient', '4/5']] },
  gV2: { text: "x₂ में से उसकी छाया (का एक भाग) घटाया गया। पूरी छाया हटाने पर, v₂ = ⟨−0.6, 1.2⟩, v₁ के लंबकोणीय।", facts: s => { const v = M.gramAt(P('gram', s)); return [['v₂', ang(v)], ["v₁ · v₂", g(M.dot(M.X1, v))]]; } },
  lData: { text: "पाँच आँकड़ा बिंदु।", facts: () => [['n', '5']] },
  lBest: { text: "ŷ = 1.4 + 0.8x, A<sup>T</sup>Aβ = A<sup>T</sup>y से।", facts: () => [['β₀', `${M.B0}`], ['β₁', `${M.B1}`], ["वर्गों का योग", g(M.SSE)]] },
  lTrial: { text: "(2, 3) से होकर जाने वाली एक परीक्षण रेखा।", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [['slope', g(b1)]]; } },
  lSq: { text: "हर अवशेष एक वर्ग के रूप में खींचा गया। उनका कुल क्षेत्रफल वर्गित अवशेषों का योग है।", facts: s => { const [b0, b1] = M.trial(P('lsq', s)); return [["कुल क्षेत्रफल", g(M.sse(b0, b1))], ["न्यूनतम संभव", g(M.SSE)]]; } },
  vCircle: { text: "इकाई वृत्त (स्लेटी) और उस क्षण के आव्यूह के अंतर्गत उसका प्रतिबिंब (लाल), I से A = [[3, 0], [4, 5]] तक।", facts: s => { const B = M.svdAt(P('svd', s)); return [['matrix', JSON.stringify(B.map(r => r.map(x => +x.toFixed(2))))]]; } },
  vAxes: { text: "v₁ = ⟨1, 1⟩/√2 और v₂ = ⟨1, −1⟩/√2 के प्रतिबिंब। पूरे रूप में वे σ₁u₁ और σ₂u₂ हैं: लंब, दीर्घवृत्त की अक्षें।", facts: s => { const B = M.svdAt(P('svd', s)), p = M.app(B, M.SV[0]), q = M.app(B, M.SV[1]); return [['‖Av₁‖', g(M.norm(p))], ['‖Av₂‖', g(M.norm(q))], ["Av₁ · Av₂", g(M.dot(p, q))]]; } },
};
