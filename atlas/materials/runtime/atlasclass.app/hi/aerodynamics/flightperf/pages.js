// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "हवाई जहाज़ का निष्पादन", sub: "चार बल",
    body: `
      <p class="lede">अब तक की सारी बातें पूरे हवाई जहाज़ पर लगने वाले चार बलों में मिल जाती हैं: <b>उत्थापक बल (lift)</b>, <b>भार (weight)</b>, <b>प्रणोद (thrust)</b> और <b>कर्षण (drag)</b>। स्थिर, समतल उड़ान में वे जोड़ियों में संतुलित होते हैं:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>यह अध्याय एक काल्पनिक चार-सीटों वाले हवाई जहाज़ को देखता है: ${f(A.W / 1000, 0)} kN, अध्याय 4 के ${A.b} m गुणा ${f(A.S / A.b, 1)} m के पंख के साथ (<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)})। समुद्र तल पर ${A.Vcr} m/s से क्रूज़ करते हुए, ${f(A.W / 1000, 0)} kN को थामने के लिए उसे केवल ${f(A.Dcr, 0)} N प्रणोद चाहिए: उत्थापक-कर्षण अनुपात ${f(A.W / A.Dcr, 1)}।</p>
      <p>निष्पादन यह पूछता है कि इन संतुलनों से क्या निकलता है: वह कितना धीमा उड़ सकता है, कितनी दूर तक ग्लाइड कर सकता है, कितनी तंग मोड़ ले सकता है।</p>
      <p class="hintline">प्रणोद और कर्षण को उत्थापक बल और भार से 5 गुना बड़ा खींचा गया है।</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "50 m/s पर समतल क्रूज़",
  },
  {
    kicker: '6.1', title: "कर्षण ध्रुवीय (drag polar)", sub: "सर्वोत्तम उत्थापक-कर्षण अनुपात",
    body: `
      <p class="lede">पूरे हवाई जहाज़ का कर्षण गुणांक एक ऐसा भाग है जो उत्थापक बल पर निर्भर नहीं करता (त्वचा घर्षण और दाब कर्षण, अध्याय 3) और अध्याय 4 का प्रेरित कर्षण:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>पूरे हवाई जहाज़ के लिए दक्षता <i>e</i> अकेले पंख की दक्षता से कम होती है, क्योंकि धड़ और पूँछ उत्थापक बल के वितरण को बिगाड़ते हैं। यहाँ <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0} और <i>e</i> = ${A.e} है, जो स्थिर-पहिये वाले प्रशिक्षक विमान के विशिष्ट मान हैं, इसलिए <i>K</i> = ${f(A.K, 4)}।</p>
      <p>मूल बिंदु से ध्रुवीय वक्र के किसी बिंदु तक की रेखा की ढलान <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i> है। सबसे ढालू रेखा वक्र को ठीक छूती है, जहाँ कर्षण के दोनों भाग बराबर होते हैं:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>इस हवाई जहाज़ के लिए यह <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)} और (<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)} है। एयरलाइनर 17 से 20 तक पहुँचते हैं, और सर्वोत्तम ग्लाइडर 50 या उससे अधिक।</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "कर्षण ध्रुवीय और उसकी स्पर्श रेखा",
  },
  {
    kicker: '6.2', title: "चाल के सापेक्ष कर्षण", sub: "न्यूनतम कर्षण की चाल",
    body: `
      <p class="lede">समतल उड़ान में उत्थापक बल को हर चाल पर भार के बराबर होना चाहिए। धीमा उड़ें तो पंख को अधिक <i>C<sub>L</sub></i> चाहिए, इसलिए प्रेरित कर्षण बढ़ता है; तेज़ उड़ें तो परजीवी कर्षण गतिक दाब के साथ बढ़ता है:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>पहला भाग <i>V</i>² के अनुसार बढ़ता है, दूसरा 1/<i>V</i>² के अनुसार घटता है। उनका योग वहाँ सबसे कम है जहाँ वे बराबर हैं, सर्वोत्तम <i>L</i>/<i>D</i> पर:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>समुद्र तल पर इस हवाई जहाज़ के लिए <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s है और वहाँ कर्षण ${f(A.Dmin, 0)} N है, यानी भार भाग ${f(A.LDmax, 1)}। उस चाल से कम पर, और धीमा उड़ने के लिए <i>अधिक</i> प्रणोद चाहिए: यह <b>उलटे नियंत्रण का क्षेत्र (region of reversed command)</b> है, जो पायलटों को धीमे अंतिम अवतरण में मिलता है।</p>
      <p class="hintline">हवाई जहाज़ ${f(A.Vs, 1)} m/s पर अवरोधित होता है, जो वक्र का बायाँ किनारा है (6.4)।</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "परजीवी, प्रेरित और कुल कर्षण",
  },
  {
    kicker: '6.3', title: "ग्लाइड करना", sub: "इंजन बंद, कितनी दूर",
    body: `
      <p class="lede">इंजन बंद होने पर हवाई जहाज़ ऊँचाई के बदले चाल लेता है। पथ के अनुदिश गुरुत्व का खिंचाव कर्षण को संतुलित करता है, और भार का शेष भाग उत्थापक बल थामता है:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>ग्लाइड कोण केवल <i>L</i>/<i>D</i> पर निर्भर है, भार पर नहीं। सबसे चपटा ग्लाइड (<i>L</i>/<i>D</i>)<sub>max</sub> पर है: γ = ${f(A.gamma / M.DEG, 1)}°, इसलिए ${f(G.h / 1000, 0)} km ऊँचाई से यह हवाई जहाज़ ${f(G.dist / 1000, 1)} km ग्लाइड कर सकता है, लगभग ${f(A.Vmd, 0)} m/s पर उड़ते हुए और ${f(A.sink, 1)} m/s से नीचे उतरते हुए।</p>
      <p>भारी हवाई जहाज़ उसी कोण पर ग्लाइड करता है, बस तेज़। 2001 में अटलांटिक के ऊपर ईंधन खत्म हो जाने पर एक Airbus A330 (Air Transat 236) लगभग 120 km ग्लाइड करके अज़ोरेस में उतरा।</p>
      <p class="hintline">वास्तविक कोण पर खींचा गया। कर्षण 5 गुना बड़ा खींचा गया है।</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "सर्वोत्तम उत्थापक-कर्षण अनुपात पर ग्लाइड",
  },
  {
    kicker: '6.4', title: "अवरोधन की चाल और मोड़", sub: "तीखा मोड़ जल्दी अवरोधित क्यों होता है",
    body: `
      <p class="lede">हवाई जहाज़ सबसे धीमा वहाँ उड़ सकता है जहाँ पंख <i>C<sub>L,</sub></i><sub>max</sub> पर पहुँचता है (अध्याय 2)। स्वच्छ अवस्था में <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax} के साथ:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>जो समुद्र तल पर ${f(A.Vs, 1)} m/s (${f(kt(A.Vs), 0)} नॉट) है। फ़्लैप <i>C<sub>L,</sub></i><sub>max</sub> बढ़ाते हैं ताकि धीमे उतरा जा सके।</p>
      <p>मुड़ने के लिए हवाई जहाज़ φ से झुकता है। उत्थापक बल भीतर की ओर झुकता है; उसका ऊर्ध्वाधर भाग फिर भी भार को थामे रखे, इसलिए उत्थापक बल भार का <i>n</i> गुना हो जाता है, जो <b>भार गुणक (load factor)</b> है, और अवरोधन की चाल भी उसके साथ बढ़ती है:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>झुकाव φ</th><th><i>n</i></th><th>अवरोधन की चाल</th><th>${M.TURN.V} m/s पर त्रिज्या</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>60° पर पंख दुगना भार उठाता है और ${f((Math.SQRT2 - 1) * 100, 0)}% तेज़ अवरोधित होता है, इसीलिए कम चाल पर तीखा मोड़ ख़तरनाक होता है।</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "झुका हुआ मोड़",
  },
];

export const PLATES = {
  forces: { text: `उत्थापक बल और भार प्रणोद और कर्षण से लगभग ${f(A.W / A.Dcr, 0)} गुना बड़े हैं। यही अनुपात, L/D, बाकी अध्याय का आधार है।`,
    facts: () => [["भार = उत्थापक बल", `${f(A.W, 0)} N`], ["50 m/s पर प्रणोद = कर्षण", `${f(A.Dcr, 0)} N`], ["क्रूज़ में C_L", f(M.CLat(A.Vcr), 3)], ["क्रूज़ में L/D", f(A.W / A.Dcr, 1)]] },
  polar: { text: `वक्र का हर बिंदु एक उत्थापक गुणांक पर हवाई जहाज़ है, इसलिए एक चाल पर। लाल रेखा मूल बिंदु से उस तक जाती है; उसकी ढलान L/D है। नीली रेखा वह सबसे ढालू रेखा है जो फिर भी वक्र को छूती है।`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["सर्वोत्तम L/D", `C_L ${f(A.CLmd, 3)} पर ${f(A.LDmax, 2)}`]]; } },
  drag: { text: `परजीवी कर्षण V² के अनुसार बढ़ता है; प्रेरित कर्षण 1/V² के अनुसार घटता है। लाल कुल कर्षण का न्यूनतम वहाँ है जहाँ वे मिलते हैं।`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `प्रणोद न होने पर, पथ के अनुदिश झुका भार ही हवाई जहाज़ को उसके कर्षण के विरुद्ध आगे खींचता है।`,
    facts: () => [["सर्वोत्तम L/D", f(A.LDmax, 2)], ["ग्लाइड कोण γ", `${f(A.gamma / M.DEG, 2)}°`], ["सर्वोत्तम ग्लाइड की चाल", `${f(A.Vmd, 1)} m/s`], ["अवतरण दर", `${f(A.sink, 2)} m/s`], [`${f(G.h, 0)} m से`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `लाल उत्थापक बल पंखों के साथ झुकता है। उसका ऊर्ध्वाधर भाग स्याही वाले भार को संतुलित करता है; उसका भीतर की ओर वाला भाग, नीला, वह बल है जो हवाई जहाज़ को मोड़ता है।`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["झुकाव φ", `${f(phi / M.DEG, 1)}°`], ["भार गुणक n", f(n, 3)], ["अवरोधन की चाल", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["50 m/s पर त्रिज्या", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
