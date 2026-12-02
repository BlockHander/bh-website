// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "तरंग फलन", sub: "बॉर्न का नियम और श्रोडिंगर समीकरण",
    body: `
      <p class="lede">क्वांटम यांत्रिकी में किसी कण के बारे में जो कुछ भी जाना जा सकता है, वह एक सम्मिश्र-मान फलन में समाया है, उसका <b>तरंग फलन</b> Ψ(<i>x</i>, <i>t</i>)। यह किसी माध्यम में तरंग नहीं है, और इसे सीधे मापा नहीं जा सकता। यह प्रायिकताएँ देता है।</p>
      <p>आकृति एक सम्मिश्र तरंग को हेलिक्स के रूप में खींचती है: उसका वास्तविक भाग पृष्ठ पर ऊपर की ओर, उसका काल्पनिक भाग आपकी ओर। प्रत्येक बिंदु का एक परिमाण और एक कला होती है, और समय बीतने के साथ कला घूमती है।</p>
      <p>यह अध्याय नियम रखता है: Ψ का क्या अर्थ है (बॉर्न का नियम), उससे औसत कैसे मिलते हैं (प्रत्याशा मान), संवेग कैसे आता है (संकारक के रूप में), Ψ समय में कैसे बदलता है (श्रोडिंगर समीकरण), और वे विशिष्ट अवस्थाएँ जिनकी प्रायिकताएँ कभी नहीं बदलतीं (स्थिर अवस्थाएँ)।</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "एक सम्मिश्र तरंग, हेलिक्स के रूप में खींची गई",
  },
  {
    kicker: '2.1', title: "बॉर्न का नियम", sub: "|Ψ|² एक प्रायिकता घनत्व है",
    body: `
      <p class="lede">मैक्स बॉर्न की व्याख्या (1926): समय <i>t</i> पर कण के <i>a</i> और <i>b</i> के बीच मिलने की प्रायिकता वहाँ |Ψ|<sup>2</sup> के नीचे का क्षेत्रफल है,</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>अतः |Ψ|<sup>2</sup> <i>प्रति इकाई लंबाई</i> प्रायिकता है, और Ψ की इकाई 1/√लंबाई है। चूँकि कण कहीं तो है, कुल 1 होना चाहिए। जो तरंग फलन इसे संतुष्ट करता है वह <b>प्रसामान्यीकृत</b> है:</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>प्रसामान्यीकरण।</b> 0 से <i>L</i> तक के डिब्बे के भीतर Ψ = <i>A x</i>(<i>L</i> − <i>x</i>) लें, बाहर शून्य। तब ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2}, इसलिए <i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>)।</p>
      <p><b>उदाहरण।</b> आकृति की अवस्था चौड़ाई <i>L</i> के डिब्बे के निम्नतम स्तर में एक कण है, ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>)। उसके पहले चतुर्थांश में मिलने की संभावना:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>एक चौथाई से कम, क्योंकि दीवार के पास |ψ|<sup>2</sup> छोटा है। एक मापन एक निश्चित स्थान देता है; बॉर्न का नियम बताता है कि समान रूप से तैयार किए गए अनेक कणों में प्रत्येक स्थान कितनी बार निकलता है।</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "|ψ|² के नीचे का क्षेत्रफल एक प्रायिकता है",
  },
  {
    kicker: '2.2', title: "प्रत्याशा मान", sub: "अनेक मापनों का औसत",
    body: `
      <p class="lede">एक ही अवस्था Ψ में तैयार किए गए अनेक कणों पर <i>x</i> मापें। परिणाम बिखरते हैं, और उनका आयतचित्र |Ψ|<sup>2</sup> को भरता है। उनका औसत <b>प्रत्याशा मान</b> है:</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>और उनका प्रसार मानक विचलन है</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ वह नहीं है जो कोई एक मापन देने की अपेक्षा रखता है; वह ऐसा स्थान भी हो सकता है जहाँ कण कभी नहीं मिलता (एक निस्पंद)।</p>
      <p><b>उदाहरण।</b> डिब्बे की निम्नतम अवस्था, |ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>${M.L} nm चौड़े डिब्बे में इलेक्ट्रॉन के लिए σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm। आकृति ${M.EXP.n} मापन खींचती है: गणना बढ़ने पर उनका माध्य और प्रसार इन्हीं मानों पर टिक जाता है।</p>
      <p>यही विधि <i>x</i> के किसी भी फलन पर काम करती है: उदाहरण के लिए ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i>।</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "मापन |ψ|² को भरते हैं",
  },
  {
    kicker: '2.3', title: "संवेग एक संकारक के रूप में", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">निश्चित तरंग संख्या की तरंग, Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>, का डी ब्रॉग्ली संवेग <i>p</i> = ħ<i>k</i> होता है। इसका अवकलन करने पर वह <i>k</i> नीचे आ जाता है:</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>अतः क्वांटम यांत्रिकी में संवेग एक <b>संकारक</b> बन जाता है, Ψ पर क्रिया करने वाला निर्देश:</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>समतल तरंग <i>p̂</i> का एक <b>आइगेन फलन</b> है: उस पर क्रिया करने से वही फलन एक संख्या, यानी उसके संवेग, से गुणित होकर वापस मिलता है। ध्यान दें कि हर जगह |Ψ|<sup>2</sup> = 1: निश्चित संवेग का अर्थ है पूरी तरह अज्ञात स्थिति, जैसा अनिश्चितता सिद्धांत माँगता है।</p>
      <p><b>उदाहरण।</b> λ = ${M.PW.lam} nm वाले इलेक्ट्रॉन का <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup> है, अतः</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>वास्तविक तरंग फलन, जैसे डिब्बे में अप्रगामी तरंग, का ⟨<i>p</i>⟩ = 0 होता है: ऊपर का समाकल तब विशुद्ध काल्पनिक होता है, और प्रत्याशा मान वास्तविक होना चाहिए, इसलिए वह लुप्त हो जाता है। यह <i>e</i><sup><i>ikx</i></sup> और <i>e</i><sup>−<i>ikx</i></sup> के बराबर भागों से बना है, जो बाईं और दाईं ओर चलते हैं।</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "एक निश्चित संवेग: e^(ikx)",
  },
  {
    kicker: '2.4', title: "श्रोडिंगर समीकरण", sub: "Ψ समय में कैसे बदलता है",
    body: `
      <p class="lede">एर्विन श्रोडिंगर का समीकरण (1926) क्वांटम यांत्रिकी के लिए वही है जो यांत्रिकी के लिए <i>F</i> = <i>ma</i> है: अभी का Ψ और स्थितिज ऊर्जा <i>V</i>(<i>x</i>) दी हो, तो यह हर बाद के क्षण पर Ψ निर्धारित कर देता है।</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>दायाँ पक्ष <b>हैमिल्टोनियन</b> है, कुल-ऊर्जा संकारक <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>, जो Ψ पर क्रिया करता है।</p>
      <p>मुक्त कण (<i>V</i> = 0) के लिए समतल तरंग इसे हल करती है यदि ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>, यानी <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i>। चूँकि ω, <i>k</i><sup>2</sup> की तरह बढ़ता है, तरंग संख्या दोगुनी करने से कला चार गुना तेज़ घूमती है (आकृति में दोनों हेलिक्स)। शृंग <b>कला वेग</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i> से चलते हैं, जो कण की चाल का आधा है। ${M.PW.lam} nm के इलेक्ट्रॉन के लिए: <i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s, शृंग ${sci(M.PW_VPH)} m/s पर। (अध्याय 4 दिखाता है कि पैकेट, यानी स्वयं कण, पूरी चाल से चलता है।)</p>
      <p>समीकरण रैखिक है: यदि Ψ<sub>1</sub> और Ψ<sub>2</sub> हल हैं, तो कोई भी <i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub> भी हल है। यही दो झिरियों के पीछे का <b>अध्यारोपण सिद्धांत</b> है। और यह कुल प्रायिकता को हर समय 1 रखता है, इसलिए एक बार प्रसामान्यीकृत तरंग फलन प्रसामान्यीकृत ही रहता है।</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "दोगुना k, चार गुना ω",
  },
  {
    kicker: '2.5', title: "स्थिर अवस्थाएँ", sub: "चरों का पृथक्करण",
    body: `
      <p class="lede">जब <i>V</i> समय पर निर्भर नहीं करता, तो Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>) आज़माएँ। समीकरण दो भागों में बँट जाता है: φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup>, और ψ को <b>समय-स्वतंत्र श्रोडिंगर समीकरण</b> संतुष्ट करना होता है</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>इसके हल निश्चित ऊर्जा की अवस्थाएँ हैं। प्रत्येक में केवल कला घूमती है, इसलिए |Ψ|<sup>2</sup> = |ψ|<sup>2</sup> कभी नहीं बदलता: एक <b>स्थिर अवस्था</b> (आकृति का ऊपरी भाग)। इसमें प्रत्येक प्रत्याशा मान स्थिर रहता है।</p>
      <p>जो कुछ भी गतिमान है वह भिन्न ऊर्जाओं की स्थिर अवस्थाओं का अध्यारोपण है। उनमें से दो के लिए,</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>जो आवर्त काल <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) के साथ आगे-पीछे हिलोरें लेता है (नीचे)।</p>
      <p><b>उदाहरण।</b> ${M.L} nm के डिब्बे में इलेक्ट्रॉन की <i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV और <i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV है (अध्याय 3)। (ψ<sub>1</sub> + ψ<sub>2</sub>)/√2 में:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ मध्य के दोनों ओर ${M.XAMP.toFixed(3)}<i>L</i> तक झूलता है। ऊर्जा का मापन ${M.E1.toFixed(3)} eV या ${M.E2.toFixed(3)} eV देता है, प्रत्येक आधे समय, औसत ${M.E_MEAN.toFixed(3)} eV कभी नहीं।</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "एक स्थिर अवस्था, और दो जो हिलोरें लेती हैं",
  },
];

export const PLATES = {
  wave1: { text: "एक समतल तरंग e^(i(kx − ωt)), हेलिक्स के रूप में खींची गई: वास्तविक भाग ऊपर, काल्पनिक भाग आपकी ओर। बाएँ सिरे का तीर x = 0 पर ψ है, सम्मिश्र तल में एक बिंदु के रूप में, ω पर घूमता हुआ।", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "हर जगह 1"]] },
  wave2: { text: "दोगुनी तरंग संख्या की एक तरंग: दोगुना संवेग, चार गुना ऊर्जा, इसलिए उसकी कला चार गुना तेज़ घूमती है।", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "समतल तरंग का प्रायिकता घनत्व: हर x पर समान। निश्चित संवेग स्थिति को पूरी तरह अज्ञात छोड़ देता है।", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "अनंत वर्ग कूप की दीवारें: कण उनके पार नहीं हो सकता, इसलिए वहाँ ψ शून्य है।", facts: () => [['width', 'L']] },
  psi: { text: "स्वयं तरंग फलन। उसका मान प्रायिकता नहीं है; वह ऋणात्मक, या सम्मिश्र, हो सकता है।", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "प्रायिकता घनत्व |ψ|²: प्रति इकाई लंबाई प्रायिकता। इसका कुल क्षेत्रफल 1 है।", facts: () => [['peak', "x = L/2 पर 2/L"], ['area', '1']] },
  area: { text: "कण के 0 और b के बीच मिलने की प्रायिकता: b तक |ψ|² के नीचे का क्षेत्रफल।", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "मापी गई स्थितियों का एक आयतचित्र, प्रत्येक उसी अवस्था के एक नए कण से, इस प्रकार पैमाने पर कि उसका क्षेत्रफल 1 हो।", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|², वह वक्र जिसके निकट आयतचित्र पहुँचता है जैसे-जैसे मापन जमा होते हैं।", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "मापनों का चालू माध्य, ⟨x⟩ = ∫x|ψ|² dx = L/2 के निकट पहुँचता हुआ।", facts: s => { const n = M.expN(s.c); return [["अब तक का माध्य", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "माध्य के दोनों ओर एक मानक विचलन, σx के निकट पहुँचता हुआ।", facts: s => { const n = M.expN(s.c); return [["अब तक का प्रसार", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "निम्नतम अवस्था Ψ₁ = φ₁(x)e^(−iE₁t/ħ)। इसका आकार कभी नहीं बदलता; केवल इसकी कला घूमती है।", facts: () => [["E₁ (1 nm, इलेक्ट्रॉन)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²: कला कट जाती है, इसलिए प्रायिकता घनत्व हर क्षण समान है।", facts: () => [["समय में बदलता है", 'no']] },
  super: { text: "(φ₁ + φ₂)/√2 के लिए |Ψ|²। क्रॉस पद (E₂ − E₁)/ħ पर घूमता है, इसलिए प्रायिकता एक ओर से दूसरी ओर हिलोरें लेती है।", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["अब ⟨x⟩", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt, कूप के मध्य के परितः झूलता हुआ।", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
