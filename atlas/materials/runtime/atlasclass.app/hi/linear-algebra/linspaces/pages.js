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
const fr = x => { for (const d of [1, 2, 3, 4, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.NA;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "सदिश समष्टि", sub: "विस्तार, आधार और विमा",
    body: `
      <p class="lede">अंतरिक्ष में दो सदिश ${tex.inline(String.raw`\mathbf{a} = ${cv(M.OA)}`)} और ${tex.inline(String.raw`\mathbf{b} = ${cv(M.OB)}`)} लीजिए, और हर संयोजन ${tex.inline(String.raw`s\mathbf{a} + t\mathbf{b}`)} बनाइए। ये संयोजन मूलबिंदु से होकर जाने वाला एक तल भरते हैं, ${tex.inline("x_1 - 2x_2 + x_3 = 0")}। चित्र में भार भटकते हैं, और लाल तीर तल से कभी बाहर नहीं जाता।</p>
      <p>वह तल अपने आप में एक <b>सदिश समष्टि</b> है: उसके दो सदिश जोड़िए, या एक को गुणा कीजिए, तो आप फिर भी तल में ही रहते हैं। यह ${tex.inline('\\mathbb{R}^3')} की एक <b>उपसमष्टि</b> है, जिसका <b>आधार</b> <b>a</b> और <b>b</b> हैं, दो सदिश जो उसका विस्तार करते हैं और कोई फ़ालतू नहीं बचता। इसलिए उसकी <b>विमा</b> 2 है।</p>
      <p>यह अध्याय इन शब्दों को सटीक बनाता है, और उन दो उपसमष्टियों को ढूँढ़ता है जो हर आव्यूह के पास होती हैं: वे सदिश जिन्हें वह शून्य पर भेजता है, और वे सदिश जहाँ वह पहुँच सकता है। उनकी विमाओं का योग सदैव स्तंभों की संख्या के बराबर होता है।</p>`,
    cam: cam('open', 10.5, { az: -30, el: 18, dy: 0.4 }), lit: 'oComb', look: {}, scene: 'open',
    fig: "हर s·a + t·b एक ही तल में रहता है",
  },
  {
    kicker: '4.1', title: "सदिश समष्टि और उपसमष्टि", sub: "योगों और गुणजों के अंतर्गत संवृत",
    body: `
      <p class="lede"><b>सदिश समष्टि</b> वस्तुओं का एक समुच्चय <i>V</i> है जिन्हें आप जोड़ और गुणा कर सकते हैं, दस नियमों (अभिगृहीतों) का पालन करते हुए: योग और गुणज <i>V</i> में ही रहते हैं; योग क्रमविनिमेय और साहचर्य है; एक शून्य सदिश है और हर <b>u</b> का एक ऋणात्मक है; और अदिश गुणन वितरित होता है तथा संख्याओं की तरह व्यवहार करता है। ${tex.inline('\\mathbb{R}^n')} आदर्श है, पर वस्तुएँ कुछ भी हो सकती हैं जो नियमों का पालन करें: अधिकतम घात <i>n</i> के बहुपद (${tex.inline('\\mathbb{P}_n')}), <i>m</i> × <i>n</i> आव्यूह, किसी अंतराल पर सतत फलन।</p>
      <p><i>V</i> की <b>उपसमष्टि</b> एक उपसमुच्चय <i>H</i> है जिसमें तीन गुण हैं:</p>
      <ul>
        <li><i>V</i> का शून्य सदिश <i>H</i> में है;</li>
        <li><i>H</i> योग के अंतर्गत संवृत है: <b>u</b>, <b>v</b>, <i>H</i> में हों तो <b>u</b> + <b>v</b>, <i>H</i> में है;</li>
        <li><i>H</i> अदिश गुणन के अंतर्गत संवृत है: <b>u</b>, <i>H</i> में हो तो हर अदिश <i>c</i> के लिए <i>c</i><b>u</b>, <i>H</i> में है।</li>
      </ul>
      <p>चित्र ${tex.inline('\\mathbb{R}^2')} में दो रेखाओं की जाँच करता है। मूलबिंदु से होकर जाने वाली ${tex.inline("y = x/2")} पर, दो बिंदुओं का योग वापस रेखा पर ही पड़ता है। ${tex.inline("y = x/2 + 1")} पर ऐसा कभी नहीं होता: योग ${tex.inline("y = x/2 + 2")} पर पड़ता है। वह रेखा मूलबिंदु से भी नहीं गुज़रती, जो अकेले ही उसे अयोग्य ठहरा देता है।</p>
      <p>कार्यकारी उदाहरण: <i>V</i> में किन्हीं ${tex.inline("\\mathbf{v}_1, \\dots, \\mathbf{v}_p")} के लिए, <b>विस्तार</b> ${tex.inline("\\operatorname{Span}\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_p\\}")} एक उपसमष्टि है, क्योंकि रैखिक संयोजनों का योग या गुणज एक और रैखिक संयोजन है। ${tex.inline('\\mathbb{R}^2')} की केवल उपसमष्टियाँ अकेला मूलबिंदु, मूलबिंदु से होकर जाने वाली रेखाएँ, और स्वयं ${tex.inline('\\mathbb{R}^2')} हैं।</p>`,
    cam: cam('sub', 15.5, { az: 4, dy: 0.2 }), lit: 'sSums', look: {}, scene: 'sub',
    fig: "योग 0 से होकर जाने वाली रेखा पर रहते हैं, और उसे छोड़ देते हैं जो उससे नहीं गुज़रती",
  },
  {
    kicker: '4.2', title: "शून्य समष्टि और स्तंभ समष्टि", sub: "आव्यूह क्या मिटाता है, और कहाँ पहुँचता है",
    body: `
      <p class="lede"><i>m</i> × <i>n</i> आव्यूह <i>A</i> दो उपसमष्टियाँ धारण करता है। <b>शून्य समष्टि</b> ${tex.inline("\\operatorname{Nul} A")} ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} के हलों का समुच्चय है, जो ${tex.inline('\\mathbb{R}^n')} की उपसमष्टि है। <b>स्तंभ समष्टि</b> ${tex.inline("\\operatorname{Col} A")} स्तंभों का विस्तार है, उन सभी <b>b</b> का समुच्चय जिनके लिए ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} का हल है, जो ${tex.inline('\\mathbb{R}^m')} की उपसमष्टि है।</p>
      <p>${tex.inline(String.raw`A = ${mt(A)}`)} लीजिए, जिसका तीसरा स्तंभ पहले दो का योग है। पंक्ति समानयन से मिलता है</p>
      <div class="eq">${tex(String.raw`${mt(A)} \sim \begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}`)}</div>
      <p>इसलिए ${tex.inline("x_1 = -x_3")}, ${tex.inline("x_2 = -x_3")} जिसमें ${tex.inline('x_3')} मुक्त है, और ${tex.inline(String.raw`\operatorname{Nul} A = \operatorname{Span}\left\{${cv(M.NULL)}\right\}`)}: लाल रेखा। पिवट स्तंभ 1 और 2 में हैं, इसलिए <i>A</i> के वे स्तंभ ${tex.inline("\\operatorname{Col} A")} का विस्तार करते हैं: नीला तल ${tex.inline("x_3 = x_1 + x_2")}।</p>
      <p>चित्र में एक बिंदु <b>x</b> पूरे अंतरिक्ष में घूमता है, और <i>A</i><b>x</b> (आधे पैमाने पर खींचा गया) उसके पीछे चलता है, तल से कभी बाहर नहीं जाता। तल से बाहर का सदिश <b>b</b>, जैसे ${tex.inline(String.raw`\langle 1, 1, 0\rangle`)}, ${tex.inline("A\\mathbf{x} = \\mathbf{b}")} को असंगत बना देता है।</p>
      <p>यही शब्द किसी भी <b>रैखिक रूपांतरण</b> <i>T</i> पर लागू होते हैं: उसका <b>कर्नेल</b> वह सब कुछ है जो <b>0</b> पर भेजा जाता है, और उसका <b>परिसर</b> वह सब कुछ है जहाँ वह पहुँचता है। ${tex.inline("T(\\mathbf{x}) = A\\mathbf{x}")} के लिए, वे Nul <i>A</i> और Col <i>A</i> हैं। क्योंकि यह <i>A</i> अपने परिवर्त के बराबर है, लाल रेखा संयोगवश तल के लंबवत है; अध्याय 6 बताता है क्यों।</p>`,
    cam: cam('nulcol', 10.5, { az: -36, el: 16, dy: 0.3 }), lit: 'nNul', look: {}, scene: 'nulcol',
    fig: "Nul A एक रेखा है, Col A एक तल",
  },
  {
    kicker: '4.3', title: "आधार", sub: "विस्तार के लिए पर्याप्त सदिश, कोई फ़ालतू नहीं",
    body: `
      <p class="lede">उपसमष्टि <i>H</i> का <b>आधार</b> सदिशों का वह समुच्चय है जो रैखिकतः स्वतंत्र हो और <i>H</i> का विस्तार करे। बहुत कम सदिश विस्तार नहीं कर सकते; बहुत अधिक स्वतंत्र नहीं हो सकते। आधार संतुलन बिंदु है।</p>
      <p>${tex.inline('\\mathbb{R}^n')} का <b>मानक आधार</b> तत्समक के स्तंभ ${tex.inline("\\mathbf{e}_1, \\dots, \\mathbf{e}_n")} हैं। पर ${tex.inline('\\mathbb{R}^n')} में कोई भी <i>n</i> स्वतंत्र सदिश भी आधार बनाते हैं (फिर से व्युत्क्रमणीय आव्यूह प्रमेय)। चित्र ${tex.inline("\\mathbf{e}_1, \\mathbf{e}_2")} की वर्गाकार जाली को ${tex.inline(String.raw`\mathbf{b}_1 = ${cv(M.B1)}`)} और ${tex.inline(String.raw`\mathbf{b}_2 = ${cv(M.B2)}`)} की तिरछी जाली में बदलता है। वे स्वतंत्र हैं, क्योंकि ${tex.inline(String.raw`\det ${mt(M.PB)} = ${n(M.PB[0][0] * M.PB[1][1] - M.PB[0][1] * M.PB[1][0])} \ne 0`)}, इसलिए उनकी जाली अब भी पूरे तल को ढकती है।</p>
      <p><b>विस्तारी समुच्चय प्रमेय।</b> यदि विस्तारी समुच्चय का एक सदिश बाकियों का संयोजन हो, तो उसे हटाने से विस्तार नहीं बदलता। हटाते जाइए और एक आधार बचता है। 4.2 के आव्यूह के लिए, स्तंभ 3 = स्तंभ 1 + स्तंभ 2, इसलिए</p>
      <div class="eq">${tex(String.raw`\operatorname{Col} A = \operatorname{Span}\left\{${cv(A.map(r => r[0]))}, ${cv(A.map(r => r[1]))}\right\}`)}</div>
      <p>सामान्यतः, <b><i>A</i> के पिवट स्तंभ Col <i>A</i> का आधार बनाते हैं</b>। उन्हें <i>A</i> से ही लीजिए, उसके सोपानी रूप से नहीं: पंक्ति संक्रियाएँ स्तंभों के बीच के निर्भरता संबंधों को सुरक्षित रखती हैं पर स्तंभ समष्टि को बदल देती हैं।</p>
      <p>Nul <i>A</i> के लिए, ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} को प्राचलिक रूप में हल करने पर हर मुक्त चर के लिए एक सदिश मिलता है, और वे सदिश अपने आप स्वतंत्र होते हैं: एक आधार।</p>`,
    cam: cam('basis', 12.5, { az: 4, dy: 0.2 }), lit: 'bGrid', look: {}, scene: 'basis',
    fig: "आधार की जाली अब भी तल को ढकती है",
  },
  {
    kicker: '4.4', title: "निर्देशांक पद्धतियाँ", sub: "वही सदिश, दूसरे शब्दों में",
    body: `
      <p class="lede">यदि ${tex.inline(String.raw`\mathcal{B} = \{\mathbf{b}_1, \dots, \mathbf{b}_n\}`)}, <i>V</i> का आधार है, तो <i>V</i> का हर <b>x</b>, भारों की ठीक एक सूची के लिए ${tex.inline(String.raw`c_1\mathbf{b}_1 + \cdots + c_n\mathbf{b}_n`)} है (दो भिन्न सूचियाँ <b>b</b> के बीच निर्भरता संबंध दे देंगी)। वे भार ${tex.inline('\\mathcal{B}')} <b>के सापेक्ष x के निर्देशांक</b> हैं:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = \begin{bmatrix} c_1 \\ \vdots \\ c_n \end{bmatrix}`)}</div>
      <p>चित्र इसे 4.3 के आधार से चलकर दिखाता है: ${tex.inline('\\mathbf{b}_1')} के ${M.XC[0]} कदम, फिर ${tex.inline('\\mathbf{b}_2')} के ${M.XC[1]}, पहुँचता है</p>
      <div class="eq">${tex(String.raw`${M.XC[0]}${cv(M.B1)} + ${M.XC[1]}${cv(M.B2)} = ${cv(M.XV)}`)}</div>
      <p>इसलिए ${tex.inline(String.raw`[\mathbf{x}]_{\mathcal{B}} = ${cv(M.XC)}`)}, जबकि उसी बिंदु के मानक निर्देशांक ${tex.inline(String.raw`${cv(M.XV)}`)} हैं। b-जाली पर, <b>x</b> एक कटान बिंदु पर बैठा है: 3 रेखाएँ आगे, 2 रेखाएँ ऊपर।</p>
      <p><b>निर्देशांक-परिवर्तन आव्यूह</b> ${tex.inline(String.raw`P_{\mathcal{B}} = [\,\mathbf{b}_1\ \mathbf{b}_2\,] = ${mt(M.PB)}`)} ${tex.inline('\\mathcal{B}')}-निर्देशांकों को मानक निर्देशांकों में बदलता है, ${tex.inline(String.raw`\mathbf{x} = P_{\mathcal{B}}[\mathbf{x}]_{\mathcal{B}}`)}। वापस जाने के लिए उसका व्युत्क्रम चाहिए:</p>
      <div class="eq">${tex(String.raw`[\mathbf{x}]_{\mathcal{B}} = P_{\mathcal{B}}^{-1}\mathbf{x} = ${mf(M.PBI)}${cv(M.XV)} = ${cv(M.app(M.PBI, M.XV))}`)}</div>
      <p>निर्देशांक किसी भी <i>n</i>-विमीय समष्टि को ${tex.inline('\\mathbb{R}^n')} जैसा दिखा देते हैं। आधार ${tex.inline("\\{1, t, t^2\\}")} के साथ ${tex.inline('\\mathbb{P}_2')} में, बहुपद ${tex.inline("3 - t + 4t^2")} के निर्देशांक ${tex.inline(String.raw`\langle 3, -1, 4\rangle`)} हैं, और बहुपदों को जोड़ना उनके निर्देशांक सदिशों को जोड़ना है। प्रतिचित्रण ${tex.inline(String.raw`\mathbf{x} \mapsto [\mathbf{x}]_{\mathcal{B}}`)} एक <b>तुल्याकारिता</b> है: एकैकी, आच्छादक और रैखिक।</p>`,
    cam: cam('coord', 14.5, { az: 4, dy: 0.2 }), lit: 'kWalk', look: {}, scene: 'coord',
    fig: "x = 3b₁ + 2b₂: निर्देशांक ⟨3, 2⟩",
  },
  {
    kicker: '4.5', title: "विमा और रैंक", sub: "रैंक + शून्यता = स्तंभों की संख्या",
    body: `
      <p class="lede">सदिश समष्टि <i>V</i> के हर आधार में सदिशों की संख्या समान होती है (आधार से अधिक सदिशों वाला समुच्चय आश्रित होना ही चाहिए)। वह संख्या <i>V</i> की <b>विमा</b> है: ${tex.inline("\\dim \\mathbb{R}^n = n")}, ${tex.inline("\\dim \\mathbb{P}_n = n + 1")}, मूलबिंदु से होकर जाने वाले तल की विमा 2 है, और ${tex.inline('\\{\\mathbf{0}\\}')} की विमा 0 है।</p>
      <p>आव्यूह के लिए, <b>रैंक</b> ${tex.inline("\\dim \\operatorname{Col} A")} है, पिवट स्तंभों की संख्या, और <b>शून्यता</b> ${tex.inline("\\dim \\operatorname{Nul} A")} है, मुक्त चरों की संख्या। हर स्तंभ इन दोनों में से एक होता है, इसलिए <i>m</i> × <i>n</i> आव्यूह के लिए:</p>
      <div class="eq">${tex(String.raw`\operatorname{rank} A + \dim \operatorname{Nul} A = n`)}</div>
      <p>यह <b>रैंक प्रमेय</b> है (इसे रैंक–शून्यता भी कहते हैं)। 4.2 के आव्यूह के लिए, ${tex.inline(`${M.RANK} + ${M.NULLITY} = 3`)}। चित्र <i>A</i> को एक घन भरने वाले ${M.LATTICE.length} बिंदुओं के जालक पर लगाता है। अंतरिक्ष पिचक जाता है: पूरा जालक 2-विमीय स्तंभ समष्टि पर पहुँचता है, और शून्य रेखा के लाल बिंदु मूलबिंदु पर पहुँचते हैं। एक विमा के बराबर खो जाता है, और वह ठीक शून्य समष्टि है।</p>
      <p>रैंक स्वतंत्र <b>पंक्तियों</b> को भी गिनती है: ${tex.inline("\\dim \\operatorname{Row} A = \\operatorname{rank} A")}, क्योंकि सोपानी रूप की अशून्य पंक्तियाँ पंक्ति समष्टि का आधार हैं और हर पिवट पर एक है। इसलिए ${tex.inline("\\operatorname{rank} A^T = \\operatorname{rank} A")}।</p>
      <p>दो त्वरित उपयोग। 5 × 7 आव्यूह की रैंक अधिकतम 5 है, इसलिए उसके शून्य समष्टि की विमा कम से कम 2 है: ${tex.inline("A\\mathbf{x} = \\mathbf{0}")} के अतुच्छ हल हैं। और <i>n</i> × <i>n</i> आव्यूह व्युत्क्रमणीय तभी है जब उसकी रैंक <i>n</i> हो, या उसका शून्य समष्टि ${tex.inline('\\{\\mathbf{0}\\}')} हो: व्युत्क्रमणीय आव्यूह प्रमेय की दो और प्रविष्टियाँ।</p>`,
    cam: cam('rank', 10.5, { az: -32, el: 18, dy: 0.4 }), lit: 'rLattice', look: {}, scene: 'rank',
    fig: "पूरा R³ एक तल पर पहुँचता है: 2 + 1 = 3",
  },
];

export const PLATES = {
  oPlane: { text: "a और b से विस्तारित, मूलबिंदु से होकर जाने वाला तल: हर बिंदु x₁ − 2x₂ + x₃ = 0 को संतुष्ट करता है। उसका अभिलंब a × b = ⟨2, −4, 2⟩ है।", facts: () => [['equation', "x₁ − 2x₂ + x₃ = 0"], ['dimension', '2']] },
  oVecs: { text: "a = ⟨2, 1, 0⟩ और b = ⟨0, 1, 2⟩। कोई भी दूसरे का गुणज नहीं है, इसलिए वे स्वतंत्र हैं: तल का आधार।", facts: () => [['a', ang(M.OA)], ['b', ang(M.OB)]] },
  oComb: { text: "भटकते भारों के साथ संयोजन s·a + t·b। s और t जो भी हों, वह x₁ − 2x₂ + x₃ = 0 को संतुष्ट करता है।", facts: s => { const w = M.owts(P('open', s)), v = M.comb(w, [M.OA, M.OB]); return [["s, t", `${g(w[0])}, ${g(w[1])}`], ["s·a + t·b", ang(v)], ["x₁ − 2x₂ + x₃", g(v[0] - 2 * v[1] + v[2])]]; } },
  sLine: { text: "y = x/2, ⟨2, 1⟩ के गुणज: मूलबिंदु से होकर जाने वाली रेखा, इसलिए एक उपसमष्टि।", facts: () => [["0 को समाहित करती है", 'yes'], ['closed', 'yes']] },
  sOff: { text: "y = x/2 + 1: वही दिशा, ऊपर खिसकी हुई। यह मूलबिंदु से नहीं गुज़रती, इसलिए यह उपसमष्टि नहीं है।", facts: () => [["0 को समाहित करती है", 'no'], ['closed', 'no']] },
  sSums: { text: "हर रेखा पर दो बिंदु और उनके योग। y = x/2 पर योग रेखा पर ही रहता है; y = x/2 + 1 पर खिसकाव जुड़ते हैं, और योग y = x/2 + 2 पर पड़ता है।", facts: s => { const [a, b] = M.subST(P('sub', s)), p = M.add(M.LOFF, M.scale(a, M.LD)), q = M.add(M.LOFF, M.scale(b, M.LD)), r = M.add(p, q); return [["खिसकी हुई रेखा पर योग", ang(r)], ["y − x/2", g(r[1] - r[0] / 2)]]; } },
  nCol: { text: "Col A, पिवट स्तंभों ⟨1, 0, 1⟩ और ⟨0, 1, 1⟩ से विस्तारित: तल x₃ = x₁ + x₂। Ax = b ठीक उन्हीं b के लिए संगत है जो उस पर हैं।", facts: () => [['basis', '⟨1, 0, 1⟩, ⟨0, 1, 1⟩'], ["विमा (रैंक)", `${M.RANK}`]] },
  nNul: { text: "Nul A, Ax = 0 के हल: ⟨−1, −1, 1⟩ का हर गुणज। लाल बिंदु उसके अनुदिश खिसकता है, और A उसके हर बिंदु को 0 पर भेजता है।", facts: s => { const x = M.scale(M.nullT(P('nulcol', s)), M.unit(M.NULL)); return [['x', ang(x)], ["Ax", ang(M.app(A, x).map(v => Math.abs(v) < 1e-9 ? 0 : v))], ["विमा (शून्यता)", `${M.NULLITY}`]]; } },
  nX: { text: "पूरे अंतरिक्ष में घूमता एक बिंदु x (स्याही) और आधे पैमाने पर Ax (नीला)। Ax तल x₃ = x₁ + x₂ पर रहता है।", facts: s => { const x = M.wander(P('nulcol', s)), y = M.app(A, x); return [['x', ang(x)], ["Ax", ang(y)], ["Ax का x₃ − x₁ − x₂", g(y[2] - y[0] - y[1])]]; } },
  bGrid: { text: "उस क्षण के आधार के लिए रेखाएँ c₁ = अचर और c₂ = अचर। R² का आधार सदैव ऐसी जाली देता है जो तल को ढकती है।", facts: s => { const B = M.basisAt(P('basis', s)); return [["det [b₁ b₂]", g(B[0][0] * B[1][1] - B[0][1] * B[1][0])]]; } },
  bVecs: { text: "आधार सदिश, e₁, e₂ से b₁ = ⟨2, 1⟩, b₂ = ⟨−1, 1⟩ तक ले जाए गए।", facts: s => { const B = M.basisAt(P('basis', s)); return [['b₁', ang([B[0][0], B[1][0]])], ['b₂', ang([B[0][1], B[1][1]])]]; } },
  kGrid: { text: "आधार {b₁, b₂} की जाली। उसके कटान बिंदु वे हैं जिनके B-निर्देशांक पूर्ण संख्याएँ हैं।", facts: () => [['P_B', '[[2, −1], [1, 1]]']] },
  kBasis: { text: "b₁ = ⟨2, 1⟩ और b₂ = ⟨−1, 1⟩, यात्रा के कदम।", facts: () => [['b₁', ang(M.B1)], ['b₂', ang(M.B2)]] },
  kWalk: { text: "0 से x तक की यात्रा: b₁ के 3 कदम (लाल), फिर b₂ के 2 (नीले)। कदमों की गिनती [x]_B है।", facts: s => { const [a, b] = M.walk(P('coord', s)); return [['c₁', g(a)], ['c₂', g(b)], ['at', ang(M.comb([a, b], [M.B1, M.B2]))]]; } },
  kX: { text: "मानक निर्देशांकों में x = ⟨4, 5⟩; [x]_B = ⟨3, 2⟩। एक बिंदु, दो वर्णन।", facts: () => [['x', ang(M.XV)], ['[x]_B', ang(M.XC)]] },
  rCol: { text: "Col A, तल x₃ = x₁ + x₂। उसकी विमा, 2, A की रैंक है।", facts: () => [['rank', `${M.RANK}`]] },
  rLattice: { text: "निर्देशांक −1, 0 या 1 वाले 27 बिंदु, A द्वारा ले जाए गए (¾ पैमाने पर खींचे गए)। पूरे रूप में हर एक Col A पर है।", facts: s => { const X = M.rankAt(P('rank', s)); return [["तल से बाहर", `${M.LATTICE.filter(p => { const y = M.app(X, p); return Math.abs(y[2] - y[0] - y[1]) > 1e-6; }).length} of ${M.LATTICE.length}`]]; } },
  rNul: { text: "⟨−1, −1, 1⟩ से होकर जाने वाली शून्य रेखा। उसके बिंदु, ±⟨−1, −1, 1⟩ (लाल), 0 पर पहुँचते हैं: वह विमा जो A खो देता है, शून्यता।", facts: () => [['nullity', `${M.NULLITY}`], ["रैंक + शून्यता", `${M.RANK + M.NULLITY}`]] },
};
