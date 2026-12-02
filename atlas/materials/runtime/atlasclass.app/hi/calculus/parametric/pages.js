// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ang = th => ({ 0: '0', [Math.PI / 2]: 'π/2', [2 * Math.PI / 3]: '2π/3', [Math.PI]: 'π', [3 * Math.PI / 2]: '3π/2' })[th];
const WRONG_SQ = M.simpson(th => 0.5 * (M.R(th) - M.RC) ** 2, -M.THT, M.THT);   // ½∫(R − r)², the mistake

export const PAGES = [
  {
    kicker: "अध्याय 9", title: "प्राचलिक, ध्रुवीय और सदिश", sub: "समय में खींचे गए वक्र",
    body: `
      <p class="lede">अब तक वक्र एक आलेख था, <i>y</i> जो <i>x</i> का फलन है। इस अध्याय में एक बिंदु गति करता है, और उसके <i>x</i> और <i>y</i> हर एक समय के फलन हैं।</p>
      <p>यह पूरी इकाई <b>केवल BC</b> के लिए है: AP Calculus BC यूनिट 9।</p>
      <p>आकृति पथ के हर बिंदु को उसके समय <i>t</i> के अनुसार कागज़ से ऊपर उठाती है, पथ <i>x</i> = <i>t</i>², <i>y</i> = <i>t</i>³ − 3<i>t</i> के लिए। कागज़ पर बना पथ अंतरिक्ष में एक वक्र की छाया है, और छाया जो ऊँचाई भूल जाती है वही समय है।</p>
      <p>अध्याय में तीन भाषाएँ चलती हैं: <b>प्राचलिक समीकरण</b> (<i>x</i> और <i>y</i> को <i>t</i> के रूप में), <b>सदिश</b> (स्थिति, वेग और त्वरण तीरों के रूप में) और <b>ध्रुवीय निर्देशांक</b> (कोण θ पर दूरी <i>r</i>)। प्रश्न पुराने ही हैं (ढलान, अवतलता, लंबाई, क्षेत्रफल), बस नई भाषाओं में पूछे गए।</p>`,
    cam: { target: [2, 0, 1.3], az: -40, el: 24, dist: 25 }, lit: 'lifted', look: {}, scene: 'lift',
    fig: "एक पथ और उसका समय-निर्धारण",
  },
  {
    kicker: '9.1', title: "प्राचलिक समीकरण", sub: "x और y, दोनों t से चलते हैं",
    body: `
      <p class="lede">समीकरणों का एक युग्म <i>x</i> = <i>f</i>(<i>t</i>), <i>y</i> = <i>g</i>(<i>t</i>) प्राचल <i>t</i> के हर मान के लिए एक बिंदु देता है। जैसे-जैसे <i>t</i> बदलता है, बिंदु एक दिशा में वक्र खींचता है। यहाँ −2 ≤ <i>t</i> ≤ 2:</p>
      <div class="eq">${tex(String.raw`x = t^2,\quad y = t^3 - 3t`)}</div>
      ${rows(["<i>t</i>", '−2', '−1', '0', '1', '2'], [["<i>x</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.X(t)))], ["<i>y</i>", ...[-2, -1, 0, 1, 2].map(t => g(M.Y(t)))]])}
      <p>बिंदु (4, −2) से शुरू होता है, (1, 2) तक ऊपर जाता है, <i>t</i> = 0 पर मूलबिंदु से गुज़रता है, (1, −2) तक नीचे जाता है और वापस (4, 2) तक चढ़ता है। यह (3, 0) पर दो बार आता है, <i>t</i> = −√3 और <i>t</i> = √3 पर: प्राचलिक वक्र स्वयं को काट सकता है, जो किसी फलन का आलेख नहीं कर सकता।</p>
      <p><b>प्राचल का विलोपन</b>: <i>y</i> = <i>t</i>(<i>t</i>² − 3), इसलिए <i>y</i>² = <i>t</i>²(<i>t</i>² − 3)² = <i>x</i>(<i>x</i> − 3)²। उस समीकरण में वही बिंदु हैं पर दिशा और समय खो गए हैं; कागज़ पर बने शंकु दिशा सँजोते हैं, और ऊपर उठा वक्र समय सँजोता है।</p>`,
    cam: { target: [2, 0, 1.1], az: -24, el: 14, dist: 22 }, lit: 'path', look: {}, scene: 'lift',
    fig: "x = t², y = t³ − 3t",
  },
  {
    kicker: '9.2', title: "प्राचलिक वक्र का ढलान", sub: "dy/dx = (dy/dt)/(dx/dt)",
    body: `
      <p class="lede">थोड़े समय <i>dt</i> में बिंदु <i>dx</i> आड़े और <i>dy</i> ऊपर चलता है। ढलान उनका अनुपात है, और <i>dt</i> कट जाता है:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \qquad \frac{dx}{dt} \ne 0`)}</div>
      <p>लूप के लिए, <i>dx</i>/<i>dt</i> = 2<i>t</i> और <i>dy</i>/<i>dt</i> = 3<i>t</i>² − 3। <i>t</i> = ${M.TS} पर बिंदु (${M.X(M.TS)}, ${M.Y(M.TS)}) है, जहाँ <i>dx</i>/<i>dt</i> = ${M.DX(M.TS)} और <i>dy</i>/<i>dt</i> = ${M.DY(M.TS)}:</p>
      <div class="eq">${tex(String.raw`\left.\frac{dy}{dx}\right|_{t=${M.TS}} = \frac{${M.DY(M.TS)}}{${M.DX(M.TS)}} = ${g(M.slope(M.TS))}`)}</div>
      <p>स्पर्श रेखा: <i>y</i> − ${M.Y(M.TS)} = ${g(M.slope(M.TS))}(<i>x</i> − ${M.X(M.TS)})। नीले तीर प्रति इकाई समय में बढ़त <i>dx</i>/<i>dt</i> और उठान <i>dy</i>/<i>dt</i> हैं।</p>
      <p><b>क्षैतिज स्पर्श रेखा</b>: <i>dy</i>/<i>dt</i> = 0 जबकि <i>dx</i>/<i>dt</i> ≠ 0, <i>t</i> = ±${M.TH} पर, यानी बिंदु (1, −2) और (1, 2)। <b>ऊर्ध्वाधर स्पर्श रेखा</b>: <i>dx</i>/<i>dt</i> = 0 जबकि <i>dy</i>/<i>dt</i> ≠ 0, <i>t</i> = 0 पर, यानी मूलबिंदु। (3, 0) पर दो स्पर्श रेखाएँ हैं, ढलान ±√3 ≈ ±${f(M.slope(M.TC))}, हर बार गुज़रने के लिए एक।</p>`,
    cam: { target: [16.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'sTangent', look: {}, scene: 'slope',
    fig: "प्रति इकाई समय पर उठान बटा दूरी",
  },
  {
    kicker: '9.3', title: "द्वितीय अवकलज", sub: "ढलान का अवकलन कीजिए, फिर दोबारा dx/dt से भाग दीजिए",
    body: `
      <p class="lede"><i>d</i>²<i>y</i>/<i>dx</i>² बताता है कि ढलान <i>x</i> की प्रति इकाई कितनी तेज़ी से बदलती है। ढलान का <i>t</i> के सापेक्ष अवकलन कीजिए, फिर एक बार और <i>dx</i>/<i>dt</i> से भाग दीजिए:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{dx/dt}`)}</div>
      <p>लूप के लिए ${tex.inline(String.raw`\frac{dy}{dx} = \frac{3t^2 - 3}{2t} = \tfrac32 t - \tfrac32 t^{-1}`)} है, जिसका <i>t</i>-अवकलज ${tex.inline(String.raw`\tfrac32 + \tfrac{3}{2t^2}`)} है; 2<i>t</i> से भाग देने पर:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = \frac{3(t^2+1)}{4t^3}`)}</div>
      <p><i>t</i> = ${M.TS} पर यह 15/32 ≈ ${f(M.d2(M.TS), 3)} है, धनात्मक: अवतल ऊपर की ओर। इसका चिह्न <i>t</i> के चिह्न जैसा है: लाल आधा भाग (<i>t</i> &gt; 0) ऊपर की ओर मुड़ता है, नीला आधा भाग (<i>t</i> &lt; 0) नीचे की ओर मुड़ता है।</p>
      <p><b>जाल</b>: <i>t</i> = ${M.TS} पर (<i>d</i>²<i>y</i>/<i>dt</i>²)/(<i>d</i>²<i>x</i>/<i>dt</i>²) = 6<i>t</i>/2 = ${g(M.D2Y(M.TS) / M.D2X())} है। यह <i>d</i>²<i>y</i>/<i>dx</i>² नहीं है।</p>`,
    cam: { target: [30.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'cUp', look: {}, scene: 'concave',
    fig: "ऊपर की ओर मुड़ना, नीचे की ओर मुड़ना",
  },
  {
    kicker: '9.4', title: "चाप की लंबाई", sub: "चाल को जोड़ना",
    body: `
      <p class="lede">समय <i>dt</i> में बिंदु ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt`)} दूरी चलता है। इन्हें जोड़िए:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`)}</div>
      <p>यह वक्र को केवल एक बार तभी गिनता है जब <i>t</i> के <i>a</i> से <i>b</i> तक जाने पर वह एक ही बार खींचा जाए। लूप −√3 ≤ <i>t</i> ≤ √3 के लिए एक बार खींचा जाता है:</p>
      <div class="eq">${tex(String.raw`L = \int_{-\sqrt3}^{\sqrt3} \sqrt{4t^2 + (3t^2 - 3)^2}\,dt`)}</div>
      <p>जो ${f(M.LOOP_L, 3)} है। कोई प्रतिअवकलज दिखाई नहीं देता: अधिकांश AP चाप-लंबाइयों की तरह यह कैलकुलेटर से निकाला जाने वाला समाकल है। लाल जीवाएँ दिखाती हैं कि सूत्र कहाँ से आता है: हर एक ${tex.inline(String.raw`\sqrt{\Delta x^2 + \Delta y^2}`)} है, जो ${tex.inline(String.raw`\sqrt{x'^2 + y'^2}\,\Delta t`)} के निकट है, और उनका कुल योग नीचे से बढ़ते हुए लंबाई तक पहुँचता है।</p>
      ${rows(['chords', ...[2, 4, 8, 24].map(String)], [['total', ...[2, 4, 8, 24].map(n => f(M.chordLen(n), 3))]])}`,
    cam: { target: [44.1, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'aChords', look: {}, scene: 'arc',
    fig: "जीवाएँ, जो लंबाई के निकट आती जाती हैं",
  },
  {
    kicker: '9.5', title: "सदिश-मान फलन", sub: "स्थिति, वेग, त्वरण",
    body: `
      <p class="lede">गतिमान बिंदु को एक ही वस्तु के रूप में लिखिए, उसका स्थिति सदिश <b>r</b>(<i>t</i>) = ⟨<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)⟩। इसके अवकलज घटक-दर-घटक लिए जाते हैं:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf r(t) &= \langle t^2,\ t^3 - 3t\rangle \\ \mathbf v(t) = \mathbf r'(t) &= \langle 2t,\ 3t^2 - 3\rangle \\ \mathbf a(t) = \mathbf v'(t) &= \langle 2,\ 6t\rangle \end{aligned}`)}</div>
      <p><i>t</i> = ${M.TS} पर: <b>r</b> = ⟨${M.X(M.TS)}, ${M.Y(M.TS)}⟩, <b>v</b> = ⟨${M.DX(M.TS)}, ${M.DY(M.TS)}⟩, <b>a</b> = ⟨${M.D2X()}, ${M.D2Y(M.TS)}⟩। <b>चाल</b> वेग की लंबाई है:</p>
      <div class="eq">${tex(String.raw`|\mathbf v(${M.TS})| = \sqrt{${M.DX(M.TS)}^2 + ${M.DY(M.TS)}^2} = \sqrt{${M.DX(M.TS) ** 2 + M.DY(M.TS) ** 2}} \approx ${f(M.speed(M.TS), 3)}`)}</div>
      <p>वेग पथ की स्पर्श रेखा की दिशा में होता है और उसी ओर संकेत करता है जिधर कण जा रहा है; इसकी ढलान ${M.DY(M.TS)}/${M.DX(M.TS)}, 9.2 का <i>dy</i>/<i>dx</i> है। त्वरण मोड़ के भीतर की ओर, अवतल पक्ष की ओर संकेत करता है; इसका <b>v</b> के अनुदिश कोई भी भाग चाल को बदलता है।</p>`,
    cam: { target: [58.3, 0.3, 0], az: -8, el: 6, dist: 23 }, lit: 'vVel', look: {}, scene: 'vec',
    fig: "r, v और a",
  },
  {
    kicker: '9.6', title: "सदिश फलनों का समाकलन", sub: "वेग से वापस स्थिति तक",
    body: `
      <p class="lede">सदिश फलन का समाकलन घटक-दर-घटक किया जाता है। वेग से वापस स्थिति पर जाने के लिए एक प्रारंभिक बिंदु भी चाहिए, जो +<i>C</i> का काम करता है:</p>
      <div class="eq">${tex(String.raw`\mathbf r(b) = \mathbf r(a) + \int_a^b \mathbf v(t)\,dt`)}</div>
      <p>लुढ़कते पहिये की परिधि के एक बिंदु का <b>v</b>(<i>t</i>) = ⟨1 − cos <i>t</i>, sin <i>t</i>⟩ है और वह <b>r</b>(0) = ⟨0, 0⟩ से शुरू होता है। <i>t</i> = π पर वह कहाँ है?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} x(\pi) &= 0 + \int_0^\pi (1 - \cos t)\,dt = \pi \\ y(\pi) &= 0 + \int_0^\pi \sin t\,dt = 2 \end{aligned}`)}</div>
      <p>अतः <b>r</b>(π) = ⟨π, 2⟩, और किसी भी <i>t</i> के लिए <b>r</b>(<i>t</i>) = ⟨<i>t</i> − sin <i>t</i>, 1 − cos <i>t</i>⟩।</p>
      <p>आकृति यही समाकल एक योग के रूप में करती है: ${M.STEPS} छोटे चरण <b>v</b>(<i>t</i><sub><i>k</i></sub>)Δ<i>t</i> सिरे से सिरा मिलाकर रखे गए हैं। ${M.STEPS / 2} चरणों के बाद योग ⟨${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][0], 3)}, ${f(M.sumPath(M.STEPS / 2)[M.STEPS / 2][1], 3)}⟩ है, जबकि यथार्थ मान ⟨π, 2⟩ है; ${M.STEPS} के बाद यह ⟨2π, 0⟩ पर पहुँचता है। कोई और प्रारंभ पूरे पथ को खिसका देगा: समाकल केवल विस्थापन देता है।</p>`,
    cam: { target: [73.3, 1.0, 0], az: -6, el: 6, dist: 17 }, lit: 'iSteps', look: {}, scene: 'integ',
    fig: "वेग, जोड़ा हुआ",
  },
  {
    kicker: '9.7', title: "समतल में गति", sub: "चाल, दूरी और विस्थापन",
    body: `
      <p class="lede">9.6 का परिधि-बिंदु एक गतिमान कण है: त्रिज्या 1 का पहिया एक रेडियन प्रति सेकंड की दर से दाईं ओर लुढ़कता है, और बिंदु चक्रज बनाता है।</p>
      <div class="eq">${tex(String.raw`\begin{aligned} |\mathbf v| &= \sqrt{(1 - \cos t)^2 + \sin^2 t} \\ &= \sqrt{2 - 2\cos t} = 2\left|\sin\tfrac t2\right| \end{aligned}`)}</div>
      <p><i>t</i> = 0 और 2π पर चाल 0 है, जहाँ बिंदु ज़मीन को छूता है: वह क्षण भर रुकता है, फिर सीधे ऊपर उठता है। शीर्ष पर, <i>t</i> = π पर, यह ${f(M.cspeed(M.CTM), 0)} के उच्चतम मान पर पहुँचती है, जो नाभि की चाल की दुगुनी है। जब तक <i>dy</i>/<i>dt</i> = sin <i>t</i> &gt; 0 है, यह ऊपर जाता है, और कभी बाएँ नहीं जाता: <i>dx</i>/<i>dt</i> = 1 − cos <i>t</i> ≥ 0।</p>
      ${rows(["एक चाप, 0 ≤ <i>t</i> ≤ 2π", "का समाकल", 'value'], [["तय की गई दूरी", "चाल |<b>v</b>|", `∫ 2 sin(<i>t</i>/2) <i>dt</i> = ${f(M.ARCH, 0)}`], ['displacement', "वेग <b>v</b>", `⟨2π, 0⟩, लंबाई ${f(M.CT1, 3)}`]])}
      <p>दूरी चाल का समाकल है; विस्थापन वेग का समाकल है। त्वरण <b>a</b> = ⟨sin <i>t</i>, cos <i>t</i>⟩ की लंबाई हर क्षण 1 है और वह परिधि-बिंदु से नाभि की ओर संकेत करता है।</p>`,
    cam: { target: [87.5, 1.0, 0.3], az: -10, el: 9, dist: 21 }, lit: 'wVel', look: {}, scene: 'wheel',
    fig: "लुढ़कते पहिये के किनारे का बिंदु",
  },
  {
    kicker: '9.8', title: "ध्रुवीय निर्देशांक", sub: "एक कोण पर एक दूरी",
    body: `
      <p class="lede">किसी बिंदु को ध्रुव (मूलबिंदु) से उसकी दूरी <i>r</i> और उसकी किरण द्वारा धनात्मक <i>x</i>-अक्ष के साथ बनाए गए कोण θ से नाम दिया जा सकता है।</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x = r\cos\theta,\quad y = r\sin\theta \\ r^2 = x^2 + y^2,\quad \tan\theta = \tfrac yx \end{gathered}`)}</div>
      <p>ध्रुवीय वक्र <i>r</i> को θ के फलन के रूप में देता है। हृदयाभ <i>r</i> = 2 + 2 cos θ:</p>
      ${rows(['θ', ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(ang)], [["<i>r</i>", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => g(M.R(th)))], ["(<i>x</i>, <i>y</i>)", ...[0, Math.PI / 2, 2 * Math.PI / 3, Math.PI, 3 * Math.PI / 2].map(th => `(${g(M.PX(th) + 0)}, ${g(M.PY(th) + 0)})`)]])}
      <p>वक्र को उसके नीचे दिए <i>r</i> बनाम θ के आलेख से पढ़िए: वहाँ हर ऊँचाई ऊपर की नीली किरण की लंबाई है। θ के 0 से π तक जाने पर <i>r</i> 4 से घटकर 0 हो जाता है और बिंदु फिसलकर ध्रुव तक आ जाता है; π से 2π तक यह फिर 4 तक बढ़ता है और निचला आधा भाग बनाता है।</p>
      <p>ऋणात्मक <i>r</i> का अर्थ है किरण के अनुदिश पीछे की ओर चलना, सामने वाले चतुर्थांश में: (−2, π/3) बिंदु (−1, −√3) है। इस हृदयाभ में ऐसा कभी नहीं होता।</p>`,
    cam: { target: [101.4, -2.3, 0], az: -5, el: 5, dist: 33 }, lit: 'pRay', look: {}, scene: 'polar',
    fig: "r = 2 + 2 cos θ",
  },
  {
    kicker: '9.9', title: "ध्रुवीय वक्रों के ढलान", sub: "θ प्राचल है",
    body: `
      <p class="lede">ध्रुवीय वक्र θ में एक प्राचलिक वक्र है: <i>x</i> = <i>r</i> cos θ, <i>y</i> = <i>r</i> sin θ। अतः <i>dy</i>/<i>dx</i> = (<i>dy</i>/<i>d</i>θ)/(<i>dx</i>/<i>d</i>θ), प्रत्येक गुणनफल नियम से:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{\dfrac{dr}{d\theta}\sin\theta + r\cos\theta}{\dfrac{dr}{d\theta}\cos\theta - r\sin\theta}`)}</div>
      <p>हृदयाभ पर θ = π/2 पर <i>r</i> = ${f(M.R(M.THS), 0)} और <i>dr</i>/<i>d</i>θ = −2 sin θ = ${f(M.DR(M.THS), 0)} है:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dx} = \frac{(-2)(1) + (2)(0)}{(-2)(0) - (2)(1)} = ${f(M.pslope(M.THS), 0)}`)}</div>
      <p><b><i>dr</i>/<i>d</i>θ ढलान नहीं है।</b> इसका चिह्न बताता है कि बिंदु ध्रुव से दूर जा रहा है (<i>dr</i>/<i>d</i>θ &gt; 0) या उसकी ओर आ रहा है (&lt; 0): किरण पर नीला तीर। θ = π/2 पर यह 2 इकाई प्रति रेडियन की दर से पास आ रहा है।</p>
      <p>क्षैतिज स्पर्श रेखा के लिए <i>dy</i>/<i>d</i>θ = 0 चाहिए। θ = π/3 पर <i>r</i> = 3 और <i>dr</i>/<i>d</i>θ = −√3 है, इसलिए <i>dy</i>/<i>d</i>θ = −√3·(√3/2) + 3·(1/2) = 0: हृदयाभ का शीर्ष, (${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)})।</p>`,
    cam: { target: [117.4, 0, 0], az: -6, el: 6, dist: 22 }, lit: 'qRay', look: {}, scene: 'pslope',
    fig: "स्पर्श रेखा, किरण और dr/dθ",
  },
  {
    kicker: '9.10', title: "ध्रुवीय में क्षेत्रफल", sub: "आयत नहीं, फाँकें",
    body: `
      <p class="lede">ध्रुवीय क्षेत्रफल को ध्रुव से निकलती पतली फाँकों में काटा जाता है। त्रिज्या <i>r</i> और कोण Δθ की फाँक वृत्त का त्रिज्यखंड है, जिसका क्षेत्रफल ½<i>r</i>²Δθ है। इन्हें जोड़िए:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta r^2\,d\theta`)}</div>
      <p>हृदयाभ का प्रथम चतुर्थांश वाला क्षेत्र, 0 ≤ θ ≤ π/2, (2 + 2 cos θ)² = 6 + 8 cos θ + 2 cos 2θ का उपयोग करके:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_0^{\pi/2}(2 + 2\cos\theta)^2\,d\theta \\ &= \tfrac12\Big[6\theta + 8\sin\theta + \sin 2\theta\Big]_0^{\pi/2} \\ &= \tfrac{3\pi}{2} + 4 \approx ${f(M.AQ, 3)} \end{aligned}`)}</div>
      ${rows(['wedges', ...M.WEDGE_NS.filter(n => n !== 16).map(String)], [["½Σ<i>r</i>²Δθ", ...M.WEDGE_NS.filter(n => n !== 16).map(n => f(M.wedgeSum(n), 3))]])}
      <p>पूरे हृदयाभ का, 0 से 2π तक, क्षेत्रफल 6π ≈ ${f(M.AFULL)} है। सीमाएँ कोण हैं, और उन्हें क्षेत्र को ठीक एक बार घेरना चाहिए: वृत्त <i>r</i> = 3 cos θ, 0 ≤ θ ≤ π से एक बार खिंचता है, इसलिए 0 से 2π इसे दो बार गिन लेगा।</p>`,
    cam: { target: [131.4, 0, 0], az: -6, el: 8, dist: 22 }, lit: 'rWedges', look: {}, scene: 'parea',
    fig: "चतुर्थांश को भरती फाँकें",
  },
  {
    kicker: '9.11', title: "ध्रुवीय वक्रों के बीच क्षेत्रफल", sub: "बाहरी का वर्ग घटा भीतरी का वर्ग",
    body: `
      <p class="lede">दो ध्रुवीय वक्रों के बीच हर फाँक बाहरी वक्र का त्रिज्यखंड है, जिसमें से भीतरी वक्र का त्रिज्यखंड निकाल दिया गया है:</p>
      <div class="eq">${tex(String.raw`A = \frac12\int_\alpha^\beta \left(R^2 - r^2\right)d\theta`)}</div>
      <p>हृदयाभ <i>R</i> = 2 + 2 cos θ के भीतर और वृत्त <i>r</i> = 3 के बाहर का क्षेत्र लीजिए। वे वहाँ मिलते हैं जहाँ 2 + 2 cos θ = 3, यानी cos θ = ½ और θ = ±π/3:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} A &= \tfrac12\int_{-\pi/3}^{\pi/3}\left[(2 + 2\cos\theta)^2 - 9\right]d\theta \\ &= \tfrac12\Big[-3\theta + 8\sin\theta + \sin 2\theta\Big]_{-\pi/3}^{\pi/3} \\ &= \tfrac{9\sqrt3 - 2\pi}{2} \approx ${f(M.AB, 3)} \end{aligned}`)}</div>
      <p>पहले वर्ग कीजिए, फिर घटाइए। ½∫(<i>R</i> − <i>r</i>)² <i>d</i>θ से ${f(WRONG_SQ, 3)} मिलता है, जो बहुत छोटा है: फाँक का क्षेत्रफल उसकी त्रिज्या के वर्ग के साथ बढ़ता है। हर बार: आलेख खींचिए, हल कीजिए कि वक्र कहाँ मिलते हैं, तय कीजिए कि कौन बाहरी है, समाकलन कीजिए।</p>`,
    cam: { target: [144.5, 0, 0], az: -6, el: 6, dist: 24 }, lit: 'bRegion', look: {}, scene: 'between',
    fig: "एक के भीतर, दूसरे के बाहर",
  },
];

const pt = (x, y) => `(${f(x)}, ${f(y)})`;
export const PLATES = {
  // lift
  path: { text: "कागज़ पर पथ: −2 ≤ t ≤ 2 के लिए हर बिंदु (t², t³ − 3t)। शंकु यात्रा की दिशा दिखाते हैं, जो कार्तीय समीकरण नहीं दिखा सकता।", facts: s => [['t', f(s.lift)], ["(x, y)", pt(M.X(s.lift), M.Y(s.lift))], ["कार्तीय रूप", "y² = x(x − 3)²"]] },
  lifted: { text: "हर बिंदु अपने t के अनुपाती ऊँचाई तक कागज़ से उठा हुआ। ऊपर से देखने पर यह अंतरिक्ष वक्र पथ है; बगल से देखने पर इसकी ऊँचाई घड़ी है। परदा दोनों को जोड़ता है।", facts: s => [['t', f(s.lift)], ['height', `${f((s.lift - M.T0) * 0.75)} (t की प्रति इकाई 0.75)`]] },
  particle: { text: "गतिमान बिंदु, कागज़ पर और उठे हुए वक्र पर। यह (3, 0) से दो बार गुज़रता है, t = ±√3 पर, अलग-अलग ऊँचाइयों पर: वही स्थान, दो अलग समयों पर।", facts: s => [['t', f(s.lift)], ["x = t²", f(M.X(s.lift))], ["y = t³ − 3t", f(M.Y(s.lift))]] },
  // slope
  sCurve: { text: "फिर वही लूप। किसी बिंदु पर इसकी ढलान इस बात से आती है कि x और y समय में कितनी तेज़ी से बदलते हैं, किसी सूत्र y = f(x) से नहीं, जो इस वक्र के पास है ही नहीं।", facts: s => [['t', f(s.slope)], ["(x, y)", pt(M.X(s.slope), M.Y(s.slope))]] },
  sTangent: { text: "गतिमान बिंदु पर स्पर्श रेखा। इसकी ढलान (dy/dt)/(dx/dt) है; यह जहाँ dy/dt = 0 है वहाँ समतल पड़ी होती है और जहाँ dx/dt = 0 है वहाँ सीधी खड़ी होती है।", facts: s => [['dy/dt', f(M.DY(s.slope))], ['dx/dt', f(M.DX(s.slope))], ['dy/dx', Math.abs(M.DX(s.slope)) < 1e-6 ? "अपरिभाषित (ऊर्ध्वाधर)" : f(M.slope(s.slope))]] },
  sRates: { text: "क्षैतिज दूरी dx/dt और ऊर्ध्वाधर उठान dy/dt, दोनों प्रति इकाई समय, पैमाने के अनुसार बनाए गए। उनका अनुपात ढलान है; समय की इकाई कट जाती है।", facts: s => [["dx/dt = 2t", f(M.DX(s.slope))], ["dy/dt = 3t² − 3", f(M.DY(s.slope))]] },
  sSpecial: { text: "(1, 2) और (1, −2) पर क्षैतिज स्पर्श रेखाएँ, जहाँ dy/dt = 0 (t = ∓1) और dx/dt ≠ 0। मूलबिंदु पर ऊर्ध्वाधर स्पर्श रेखा, जहाँ dx/dt = 0 (t = 0) और dy/dt = −3 ≠ 0।", facts: () => [["t = −1", "dy/dt = 0, dx/dt = −2"], ["t = 1", "dy/dt = 0, dx/dt = 2"], ["t = 0", "dx/dt = 0, dy/dt = −3"]] },
  // concave
  cUp: { text: "0 < t ≤ 2 के लिए खिंचा आधा भाग। यहाँ d²y/dx² = 3(t² + 1)/(4t³) > 0: वक्र ऊपर की ओर मुड़ता है और अपनी स्पर्श रेखाओं के ऊपर रहता है।", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave > 1e-3 ? f(M.d2(s.concave), 3) : "(दूसरे अर्धभाग का बिंदु)"]] },
  cDown: { text: "−2 ≤ t < 0 के लिए खिंचा आधा भाग, जो लाल आधे भाग का x-अक्ष में प्रतिबिंब है। यहाँ t³ < 0 है, इसलिए d²y/dx² < 0: अवतल नीचे की ओर।", facts: s => [['t', f(s.concave)], ['d²y/dx²', s.concave < -1e-3 ? f(M.d2(s.concave), 3) : "(दूसरे अर्धभाग का बिंदु)"]] },
  cTangent: { text: "बिंदु के चलने पर स्पर्श रेखा घूमती है। d²y/dx² मापता है कि इसकी ढलान x की प्रति इकाई कितनी तेज़ी से बदलती है: ढलान की t-दर, dx/dt से भाग देकर।", facts: s => [['t', f(s.concave)], ['dy/dx', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.slope(s.concave))], ["d/dt (dy/dx)", f(1.5 + 1.5 / s.concave ** 2)], ['d²y/dx²', Math.abs(s.concave) < 1e-6 ? 'undefined' : f(M.d2(s.concave), 3)]] },
  // arc
  aLoop: { text: "t = −√3 से t = √3 तक का लूप: यह (3, 0) से शुरू और समाप्त होता है और बीच में ठीक एक बार खिंचता है। इसकी लंबाई चाल का कैलकुलेटर से निकाला जाने वाला समाकल है।", facts: () => [['length', f(M.LOOP_L, 4)], ['integrand', "√(4t² + (3t² − 3)²)"]] },
  aChords: { text: "t में समान अंतर पर स्थित बिंदुओं के बीच सीधी जीवाएँ। हर एक √(Δx² + Δy²) है; सीधी रेखा सबसे छोटा मार्ग है, इसलिए कुल योग हमेशा लंबाई से थोड़ा कम रहता है, और जीवाएँ छोटी होने पर उसके निकट आता जाता है।", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["कम है", f(M.LOOP_L - M.chordLen(s.arc), 4)]] },
  // vec
  vCurve: { text: "−2 ≤ t ≤ 2 के लिए r(t) = ⟨t², t³ − 3t⟩ के अनुदिश गतिमान कण।", facts: s => [['t', f(s.vec)], ['r(t)', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`]] },
  vPos: { text: "स्थिति सदिश, मूलबिंदु से कण तक। इसके घटक x(t) और y(t) हैं।", facts: s => [['r', `⟨${f(M.X(s.vec))}, ${f(M.Y(s.vec))}⟩`], ["मूलबिंदु से दूरी", f(Math.hypot(M.X(s.vec), M.Y(s.vec)))]] },
  vVel: { text: "वेग r′(t), कण से खींचा गया। हमेशा पथ की स्पर्श रेखा की दिशा में; इसकी लंबाई चाल है।", facts: s => [['v', `⟨${f(M.DX(s.vec))}, ${f(M.DY(s.vec))}⟩`], ["चाल |v|", f(M.speed(s.vec))], ["v का ढलान", Math.abs(M.DX(s.vec)) < 1e-6 ? 'vertical' : f(M.slope(s.vec))]] },
  vAcc: { text: "त्वरण v′(t)। यह पथ के मोड़ के भीतर की ओर संकेत करता है। जहाँ इसका v के अनुदिश भाग है (a · v > 0) वहाँ कण की चाल बढ़ रही है; v के विरुद्ध हो तो घट रही है।", facts: s => { const t = s.vec, dot = M.DX(t) * 2 + M.DY(t) * 6 * t; return [['a', `⟨2, ${f(M.D2Y(t))}⟩`], ["a · v", f(dot)], ["चाल है", dot > 1e-6 ? 'increasing' : dot < -1e-6 ? 'decreasing' : "क्षणभर के लिए स्थिर"]]; } },
  // integ
  iPath: { text: "यथार्थ स्थिति r(t) = ⟨t − sin t, 1 − cos t⟩ = r(0) + ∫₀ᵗ v dt, जहाँ r(0) = ⟨0, 0⟩।", facts: () => [['r(π)', "⟨π, 2⟩ = ⟨3.142, 2⟩"], ['r(2π)', "⟨2π, 0⟩ = ⟨6.283, 0⟩"]] },
  iSteps: { text: `हर तीर v(tₖ)·Δt है: एक छोटे समय-अंतराल के मध्य पर वेग गुणा अंतराल। सिरे से पूँछ जोड़कर रखने पर ये विस्थापन का योग देते हैं, यानी एक साथ हर घटक के लिए रीमान योग।`, facts: s => { const k = Math.min(Math.floor(s.integ), M.STEPS), [x, y] = M.sumPath(k)[k]; return [["रखे गए कदम", `${k} of ${M.STEPS}`], ['sum', `⟨${f(x, 3)}, ${f(y, 3)}⟩`], ["यथार्थ r(t)", `⟨${f(M.CX(k * M.CT1 / M.STEPS), 3)}, ${f(M.CY(k * M.CT1 / M.STEPS), 3)}⟩`]]; } },
  iEnds: { text: "आरंभ r(0) प्रारंभिक प्रतिबंध है: v का समाकल केवल स्थिति में परिवर्तन देता है। खुले वृत्त r(π) = ⟨π, 2⟩ और r(2π) = ⟨2π, 0⟩ को दर्शाते हैं।", facts: () => [['r(0)', '⟨0, 0⟩'], ["∫₀^π v dt", "⟨π, 2⟩"], ["∫₀^2π v dt", "⟨2π, 0⟩"]] },
  // wheel
  wWheel: { text: "त्रिज्या 1 का एक पहिया बिना फिसले लुढ़क रहा है: इसकी नाभि 1 इकाई प्रति सेकंड की गति से दाईं ओर चलती है और पहिया 1 रेडियन प्रति सेकंड से घूमता है। नाभि (t, 1) पर है।", facts: s => [['t', f(s.wheel)], ['hub', pt(s.wheel, 1)]] },
  wTrace: { text: "अब तक बना चक्रज। एक चाप, 0 ≤ t ≤ 2π, की लंबाई 8 है, जबकि इसके सिरे केवल 2π ≈ 6.283 दूर हैं।", facts: s => [["अब तक तय दूरी", f(M.cdist(s.wheel), 3)], ["अब तक का विस्थापन", f(Math.hypot(M.CX(s.wheel), M.CY(s.wheel)), 3)]] },
  wPoint: { text: "किनारे का बिंदु। जहाँ यह ज़मीन को छूता है वहाँ इसका वेग शून्य है: लुढ़कते पहिये का निचला बिंदु क्षण भर के लिए विरामावस्था में होता है।", facts: s => [['r(t)', `⟨${f(M.CX(s.wheel))}, ${f(M.CY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))]] },
  wVel: { text: "वेग ⟨1 − cos t, sin t⟩। इसकी लंबाई 2|sin(t/2)| ज़मीन पर 0 और शीर्ष पर 2 है।", facts: s => [['v', `⟨${f(M.CVX(s.wheel))}, ${f(M.CVY(s.wheel))}⟩`], ['speed', f(M.cspeed(s.wheel))], ['moving', M.CVY(s.wheel) > 1e-3 ? "ऊपर और दाएँ" : M.CVY(s.wheel) < -1e-3 ? "नीचे और दाएँ" : M.cspeed(s.wheel) > 1e-3 ? "दाएँ, क्षैतिज" : "विरामावस्था में"]] },
  wAcc: { text: "त्वरण ⟨sin t, cos t⟩: लंबाई हमेशा 1, दिशा हमेशा नाभि की ओर। इसे वेग के पैमाने के तीन-चौथाई पर बनाया गया है।", facts: s => [['a', `⟨${f(M.CAX(s.wheel))}, ${f(M.CAY(s.wheel))}⟩`], ['|a|', '1.00']] },
  // polar
  pCurve: { text: "हृदयाभ r = 2 + 2 cos θ, जिसे θ के 0 से 2π तक बढ़ने पर खींचा जा रहा है। यह ध्रुव को एक बार, θ = π पर छूता है, जहाँ r = 0।", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))]] },
  pRay: { text: "धनात्मक x-अक्ष से कोण θ पर किरण, और उस पर दूरी r पर स्थित बिंदु: x = r cos θ, y = r sin θ।", facts: s => [['θ', `${f(s.polar)} rad`], ['r', f(M.R(s.polar))], ["(x, y)", pt(M.PX(s.polar), M.PY(s.polar))]] },
  pGraph: { text: "वही फलन r = 2 + 2 cos θ सामान्य अक्षों पर: θ आड़ा, r ऊपर। हर ऊँचाई ध्रुवीय चित्र में किरण की लंबाई है।", facts: s => [['θ', f(s.polar)], ['r', f(M.R(s.polar))], ['dr/dθ', f(M.DR(s.polar))]] },
  // pslope
  qCurve: { text: "हृदयाभ, जिसमें x = (2 + 2 cos θ) cos θ और y = (2 + 2 cos θ) sin θ: θ में एक प्राचलिक वक्र।", facts: s => [['θ', f(s.pslope)], ["(x, y)", pt(M.PX(s.pslope), M.PY(s.pslope))]] },
  qTangent: { text: "गतिमान बिंदु पर स्पर्श रेखा, ढलान (dy/dθ)/(dx/dθ)। ध्रुव (θ = π) पर दोनों 0 हैं: इस सूत्र से उस नुकीले बिंदु पर स्पर्श रेखा का ढलान नहीं मिलता।", facts: s => [['dx/dθ', f(M.DXT(s.pslope))], ['dy/dθ', f(M.DYT(s.pslope))], ['dy/dx', Math.abs(M.DXT(s.pslope)) < 1e-6 ? 'undefined' : f(M.pslope(s.pslope))]] },
  qRay: { text: "बिंदु तक की किरण, और उसके साथ तीर के रूप में dr/dθ: r बढ़ने पर बाहर की ओर, घटने पर भीतर की ओर। यह स्पर्श रेखा की दिशा के बारे में कुछ नहीं बताता।", facts: s => [['r', f(M.R(s.pslope))], ['dr/dθ', f(M.DR(s.pslope))], ["इसलिए बिंदु है", M.DR(s.pslope) > 1e-6 ? "ध्रुव से दूर जा रहा है" : M.DR(s.pslope) < -1e-6 ? "ध्रुव की ओर आ रहा है" : "क्षण भर के लिए स्थिर दूरी पर"]] },
  qSpecial: { text: "θ = π/3: r = 3, dy/dθ = 0, शीर्ष पर क्षैतिज स्पर्श रेखा। θ = π/2: r = 2, ढलान (−2)/(−2) = 1।", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 1)}, ${f(M.PY(M.THT), 3)}), ढलान 0`], ["θ = π/2", "(0, 2), ढलान 1"]] },
  // parea
  rCurve: { text: "पूरा हृदयाभ: ½∫₀^2π (2 + 2 cos θ)² dθ = 6π।", facts: () => [['area', `6π ≈ ${f(M.AFULL, 3)}`]] },
  rRegion: { text: "θ = 0 से θ = π/2 तक की किरणों द्वारा हृदयाभ तक बनाया गया क्षेत्र।", facts: () => [['area', `3π/2 + 4 ≈ ${f(M.AQ, 4)}`]] },
  rWedges: { text: "हर फाँक एक वृत्तीय त्रिज्यखंड है जिसकी त्रिज्या उस टुकड़े के मध्य कोण पर r है: क्षेत्रफल ½r²Δθ। फाँकों का योग ½∫r² dθ का रीमान योग है।", facts: s => { const n = M.WEDGE_NS[s.parea]; return [['wedges', `${n}`], ["Δθ", f(Math.PI / 2 / n, 4)], ['sum', f(M.wedgeSum(n), 4)], ['exact', f(M.AQ, 4)]]; } },
  // between
  bOuter: { text: "−π/3 < θ < π/3 के लिए हृदयाभ बाहरी वक्र है, जहाँ 2 + 2 cos θ > 3।", facts: s => [['θ', f(s.between)], ['R', f(M.R(s.between))]] },
  bInner: { text: "वृत्त r = 3, क्षेत्र की भीतरी सीमा।", facts: () => [['r', '3']] },
  bMeet: { text: "दोनों को बराबर रखिए: 2 + 2 cos θ = 3, cos θ = ½, θ = ±π/3। ये समाकल की सीमाएँ हैं।", facts: () => [["θ = π/3", `(${f(M.PX(M.THT), 2)}, ${f(M.PY(M.THT), 3)})`], ["θ = −π/3", `(${f(M.PX(-M.THT), 2)}, ${f(M.PY(-M.THT), 3)})`]] },
  bRegion: { text: "θ = −π/3 से किरण द्वारा बनाया गया: हर पतली फाँक ½(R² − r²)Δθ है, यानी बाहरी त्रिज्यखंड में से भीतरी त्रिज्यखंड घटाने पर।", facts: s => [['θ', f(s.between)], ["R² − r²", f(M.R(s.between) ** 2 - 9)], ["अब तक का क्षेत्रफल", f(M.abSoFar(s.between), 3)], ['total', `(9√3 − 2π)/2 ≈ ${f(M.AB, 3)}`]] },
};
