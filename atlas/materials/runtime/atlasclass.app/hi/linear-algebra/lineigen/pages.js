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
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "आइगेनमान और आइगेन सदिश", sub: "वे दिशाएँ जिनमें आव्यूह केवल खींचता है",
    body: `
      <p class="lede">एक सदिश <b>x</b> को इकाई वृत्त पर एक बार घुमाइए और ${tex.inline(String.raw`A = ${mt(A)}`)} के लिए ${tex.inline(String.raw`A\mathbf{x}`)} को देखिए। प्रतिबिंब एक दीर्घवृत्त पर चलता है, और लगभग हमेशा <b>x</b> से भिन्न दिशा में होता है: आव्यूह उसे घुमा देता है।</p>
      <p>लगभग हमेशा। ${tex.inline(String.raw`\langle 1, 1\rangle`)} के अनुदिश, ${tex.inline(String.raw`A\mathbf{x}`)} <b>x</b> की ही दिशा में होता है, पाँच गुना लंबा; ${tex.inline(String.raw`\langle 1, -2\rangle`)} के अनुदिश, दोगुना लंबा। ये दिशाएँ आव्यूह के <b>आइगेन सदिश</b> हैं (जर्मन <i>eigen</i>, "अपना"), और 5 तथा 2 उसके <b>आइगेनमान</b> हैं।</p>
      <p>इन दिशाओं में एक जटिल आव्यूह किसी संख्या से सादे गुणन की तरह काम करता है। इससे घात निकालना आसान हो जाता है, इसलिए आइगेनमान तय करते हैं कि बार-बार दोहराई जाने वाली प्रक्रियाएँ कहाँ पहुँचती हैं: जनसंख्याएँ, कंपन, मौसम, वेब पृष्ठों की रैंकिंग।</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Ax केवल नीली रेखाओं पर ही x के साथ एक सीध में होता है",
  },
  {
    kicker: '5.1', title: "आइगेन सदिश और आइगेनमान", sub: "Ax = λx",
    body: `
      <p class="lede"><i>n</i> × <i>n</i> आव्यूह <i>A</i> का <b>आइगेन सदिश</b> एक <b>अशून्य</b> सदिश <b>x</b> है जिसके लिए किसी अदिश λ पर ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} हो, और तब λ <i>A</i> का <b>आइगेनमान</b> कहलाता है। (शून्य सदिश को छोड़ दिया जाता है, क्योंकि हर λ के लिए ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)}।)</p>
      <p>जाँचना बस एक गुणन है:</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>ज्ञात λ के लिए आइगेन सदिश ढूँढ़ना ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} को हल करना है। λ = 5 के लिए, ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)}, जिसकी दोनों पंक्तियाँ ${tex.inline("x_1 = x_2")} कहती हैं। हल ${tex.inline("A - \\lambda I")} का शून्य समष्टि बनाते हैं, जो λ का <b>आइगेन समष्टि</b> नामक उपसमष्टि है: यहाँ ${tex.inline(String.raw`\langle 1, 1\rangle`)} से होकर जाने वाली रेखा।</p>
      <p>चित्र बारह सदिशों को <b>x</b> से <i>A</i><b>x</b> की ओर ले जाता है। उनमें से दस बढ़ते हुए घूम जाते हैं; नीली रेखाओं पर के चार केवल खिंचते हैं। और λ = 0 आइगेनमान तभी है जब ${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} का कोई अशून्य हल हो, अर्थात जब <i>A</i> व्युत्क्रमणीय न हो।</p>
      <p>भिन्न आइगेनमानों के आइगेन सदिश सदैव रैखिकतः स्वतंत्र होते हैं। <b>त्रिकोणीय</b> आव्यूह के आइगेनमान उसकी विकर्ण प्रविष्टियाँ होते हैं।</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "अधिकांश सदिश घूम जाते हैं; आइगेन सदिश केवल खिंचते हैं",
  },
  {
    kicker: '5.2', title: "अभिलक्षणिक समीकरण", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λ आइगेनमान तभी है जब ${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} का कोई अशून्य हल हो, जो ठीक तभी होता है जब ${tex.inline("A - \\lambda I")} व्युत्क्रमणीय न हो:</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>यह <b>अभिलक्षणिक समीकरण</b> है। हमारे आव्यूह के लिए,</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>इसलिए आइगेनमान ${M.L2} और ${M.L1} हैं। चित्र λ को 0 से ${M.LMAX} तक खिसकाता है। बाईं ओर, ${tex.inline("A - \\lambda I")} के स्तंभ चिह्नित क्षेत्रफल ${tex.inline('p(\\lambda)')} वाला समांतर चतुर्भुज बनाते हैं; दाईं ओर, ${tex.inline('p(\\lambda)')} का ग्राफ़ है। λ = ${M.L2} और λ = ${M.L1} पर समांतर चतुर्भुज एक रेखाखंड में सिमट जाता है और ग्राफ़ शून्य को काटता है।</p>
      <p>2 × 2 आव्यूह के लिए, ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)}, जहाँ <b>अनुरेख</b> tr <i>A</i> विकर्ण का योग है: आइगेनमानों का योग अनुरेख के बराबर होता है (${M.L2} + ${M.L1} = ${M.TR}) और गुणनफल सारणिक के बराबर (${M.L2} × ${M.L1} = ${M.DET})। <i>n</i> × <i>n</i> आव्यूह का बहुपद घात <i>n</i> का होता है, इसलिए अधिकतम <i>n</i> आइगेनमान होते हैं; दोहराया जाने वाला मूल अपनी <b>बहुलता</b> के साथ गिना जाता है।</p>
      <p>दो आव्यूह <b>समरूप</b> कहलाते हैं यदि किसी व्युत्क्रमणीय <i>P</i> के लिए ${tex.inline("B = P^{-1}AP")} हो। समरूप आव्यूहों का अभिलक्षणिक बहुपद एक ही होता है, इसलिए आइगेनमान भी वही होते हैं।</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "क्षेत्रफल det(A − λI), λ = 2 और 5 पर 0 है",
  },
  {
    kicker: '5.3', title: "विकर्णन", sub: "A = PDP⁻¹",
    body: `
      <p class="lede">यदि <i>n</i> × <i>n</i> आव्यूह के <i>n</i> स्वतंत्र आइगेन सदिश हों, तो उन्हें <i>P</i> के स्तंभों में रखिए और आइगेनमानों को उसी क्रम में <i>D</i> के विकर्ण पर। तब स्तंभ-दर-स्तंभ ${tex.inline("AP = PD")}, इसलिए</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>दाएँ से बाएँ पढ़िए: ${tex.inline('P^{-1}')} किसी सदिश के निर्देशांक आइगेन सदिश आधार में निकालता है, <i>D</i> हर निर्देशांक को उसके आइगेनमान से खींचता है, और <i>P</i> परिणाम को वापस मानक निर्देशांकों में बदल देता है। चित्र में, ${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} और ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} पर बना खाना एक दिशा में ${M.L1} गुना और दूसरी में ${M.L2} गुना खिंचता है, और कभी अपरूपित नहीं होता: आइगेन सदिश आधार में <i>A</i> विकर्ण है।</p>
      <p>लाभ घातों में है। ${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")}, और सामान्यतः</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>इसलिए ${tex.inline('A^{10}')} में नौ के बजाय दो आव्यूह गुणनफल लगते हैं। <i>n</i> भिन्न आइगेनमानों वाला <i>n</i> × <i>n</i> आव्यूह सदैव विकर्णनीय होता है। दोहराए गए आइगेनमानों वाला आव्यूह विकर्णनीय न भी हो: ${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} में λ = 1 दो बार है पर केवल एक स्वतंत्र आइगेन सदिश है, इसलिए उसे विकर्णित नहीं किया जा सकता।</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "आइगेन सदिश आधार में A केवल खींचता है: 5 और 2 गुना",
  },
  {
    kicker: '5.4', title: "सम्मिश्र आइगेनमान", sub: "छद्मवेश में घूर्णन",
    body: `
      <p class="lede">तल का घूर्णन किसी दिशा को अछूता नहीं छोड़ता, इसलिए उसके कोई वास्तविक आइगेन सदिश नहीं होते। उसके अभिलक्षणिक समीकरण के मूल इसके बजाय सम्मिश्र होते हैं। प्रारूपिक स्थिति है</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>क्योंकि ${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)}, जो ${tex.inline(String.raw`a - \lambda = \pm bi`)} पर 0 होता है। ${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} लिखिए और φ को बिंदु (<i>a</i>, <i>b</i>) के कोण के लिए लीजिए: तब <i>C</i> φ से घूर्णन है और उसके बाद <i>r</i> से पैमाना-परिवर्तन।</p>
      <p>चित्र ${tex.inline(String.raw`C = ${mt(M.C)}`)} लेता है, जिसमें ${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}, ${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)} और ${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)} हैं। ${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)} से शुरू करके, हर चरण ${M.CPHI.toFixed(0)}° घुमाता है और ${M.CR.toFixed(3)} से सिकोड़ता है: बिंदु मूलबिंदु की ओर सर्पिल बनाते जाते हैं। ${M.STEPS} चरणों के बाद लंबाई ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)} है।</p>
      <p>सम्मिश्र आइगेनमानों वाले वास्तविक 2 × 2 आव्यूह के लिए यही सामान्य चित्र है: उपयुक्त आधार में वह घूर्णन-पैमाना-परिवर्तन होता है। ${tex.inline("|\\lambda| < 1")} के साथ उसके घात भीतर की ओर सर्पिल बनाते हैं, ${tex.inline("|\\lambda| > 1")} के साथ बाहर की ओर, और ${tex.inline("|\\lambda| = 1")} के साथ वे एक बंद वक्र पर सदा घूमते रहते हैं। वास्तविक आव्यूह के सम्मिश्र आइगेनमान सदैव संयुग्मी युग्मों में आते हैं।</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "32° घुमाव, 0.943 तक सिकुड़न: एक सर्पिल",
  },
  {
    kicker: '5.5', title: "असतत गतिक निकाय", sub: "जहाँ बार-बार के चरण स्थिर होते हैं",
    body: `
      <p class="lede"><b>असतत गतिक निकाय</b> ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)} है: हर चरण के बाद की अवस्था, पिछली अवस्था पर आव्यूह का गुणा होती है। यदि आइगेन सदिश आधार में ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} हो, तो</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>इसलिए लंबे समय में सबसे बड़ा आइगेनमान जीतता है, और उसका आइगेन सदिश वह दिशा है जिसमें निकाय स्थिर होता है।</p>
      <p><b>मार्कोव शृंखला</b> इसका प्रायिकता रूप है। मान लीजिए धूप वाले दिन के बाद धूप की प्रायिकता 0.9 है, और बारिश वाले दिन के बाद धूप की प्रायिकता 0.5 है (काल्पनिक संख्याएँ)। अवस्था ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)} के साथ,</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p><i>P</i> जैसे <b>प्रसंभाव्य आव्यूह</b> का हर स्तंभ एक प्रायिकता सदिश होता है, इसलिए λ = 1 सदैव एक आइगेनमान होता है। उसका आइगेन सदिश, जिसका योग 1 हो ऐसे पैमाने पर, <b>स्थिर अवस्था</b> है: ${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} से ${tex.inline("0.1q_1 = 0.5q_2")} मिलता है, इसलिए ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)}। दूसरा आइगेनमान ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)} है, इसलिए बारिश वाले दिन से शुरू करने पर <b>q</b> तक का अंतर हर दिन 0.4 के गुणक से सिकुड़ता है: ${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}। लंबे समय में, 6 में से 5 दिन धूप वाले होते हैं, आज चाहे जैसा हो।</p>
      <p>वेब पृष्ठों की Google की मूल रैंकिंग, <b>PageRank</b> (Brin और Page, 1998), एक मार्कोव शृंखला की स्थिर अवस्था है: एक काल्पनिक सर्फ़र जो प्रायः वर्तमान पृष्ठ से कोई यादृच्छिक लिंक चुनता है और कभी-कभी किसी यादृच्छिक पृष्ठ पर कूद जाता है। किसी पृष्ठ की रैंक वह लंबे समय का अंश है जो सर्फ़र वहाँ बिताता है।</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "बारिश वाले दिन से, पूर्वानुमान ⟨5/6, 1/6⟩ पर स्थिर हो जाता है",
  },
];

export const PLATES = {
  oCircle: { text: "इकाई वृत्त (स्लेटी) और A के अंतर्गत उसका प्रतिबिंब (लाल): एक दीर्घवृत्त। उसकी दीर्घ अक्ष किसी भी आइगेन सदिश के अनुदिश नहीं है।", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "⟨1, 1⟩ और ⟨1, −2⟩ से होकर जाने वाली रेखाएँ। जब x इनमें से किसी पर हो, तो Ax भी उस पर होता है।", facts: () => [["⟨1, 1⟩ के अनुदिश", "Ax = 5x"], ["⟨1, −2⟩ के अनुदिश", "Ax = 2x"]] },
  oX: { text: "इकाई वृत्त पर x (स्याही) और Ax (लाल)। उनके बीच का कोण केवल आइगेन-दिशाओं पर 0 होता है।", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "आइगेन समष्टि: Nul(A − 5I), ⟨1, 1⟩ से होकर जाने वाली रेखा, और Nul(A − 2I), ⟨1, −2⟩ से होकर जाने वाली रेखा।", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "बारह इकाई सदिश, 30° के अंतर पर, Av की ओर कुछ दूर तक और वापस ले जाए गए। आइगेन-रेखाओं से बाहर, हर एक घूमता है।", facts: s => [["अब का आव्यूह", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "चार इकाई आइगेन सदिश, ±⟨1, 1⟩/√2 और ±⟨1, −2⟩/√5। वे अपनी रेखाओं पर ही रहते हैं, 5 और 2 गुना खिंचे हुए।", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "A − λI = [[4 − λ, 1], [2, 3 − λ]] के स्तंभों पर बना समांतर चतुर्भुज। उसका चिह्नित क्षेत्रफल (4 − λ)(3 − λ) − 2 है।", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5)। इसके मूल आइगेनमान हैं।", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "बिंदु (λ, p(λ)), मूल नीले रंग में चिह्नित।", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "v₁ = ⟨1, 1⟩ और v₂ = ⟨1, −2⟩ से होकर जाने वाली रेखाएँ: P के स्तंभ।", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "½v₁ और ½v₂ पर बना खाना (स्लेटी) और उस क्षण के आव्यूह के अंतर्गत उसका प्रतिबिंब (लाल)। वह रेखाओं के अनुदिश खिंचता है और कभी अपरूपित नहीं होता।", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["v₁ के अनुदिश खिंचाव", g(r1)], ["v₂ के अनुदिश खिंचाव", g(r2)]]; } },
  dVecs: { text: "v₁ और v₂, आधे किए हुए, A द्वारा ले जाए गए: Av₁ = 5v₁, Av₂ = 2v₂।", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "C = [[0.8, −0.5], [0.5, 0.8]] के अंतर्गत x₀ = ⟨3, 0⟩ की कक्षा: मूलबिंदु की ओर एक सर्पिल।", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀। हर चरण उसकी लंबाई को |λ| = √0.89 ≈ 0.943 से गुणा करता है और उसे लगभग 32° घुमाता है।", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "हर प्रायिकता सदिश ⟨धूप, बारिश⟩, प्रविष्टियाँ ≥ 0 और योग 1। P अवस्था को इसी रेखाखंड पर रखता है।", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩: λ = 1 के लिए P का आइगेन सदिश, जिसका योग 1 हो ऐसे पैमाने पर। Pq = q।", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩ (आज बारिश) और उसके बाद के पूर्वानुमान xₖ = Pᵏx₀।", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "आज का पूर्वानुमान xₖ। q से उसकी दूरी पहले दिन की दूरी की 0.4ᵏ गुना है।", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["q तक का अंतर", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
