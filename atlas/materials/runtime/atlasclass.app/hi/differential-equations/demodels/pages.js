// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "स्वायत्त समीकरण और मॉडल", sub: "जहाँ कोई राशि स्थिर हो जाती है",
    body: `
      <p class="lede">जब दर केवल राशि पर निर्भर करती है, ${t(String.raw`y' = f(y)`)}, तो समीकरण <b>स्वायत्त</b> कहलाता है। इसका दीर्घकालिक व्यवहार इसे हल किए बिना पढ़ा जा सकता है।</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>जहाँ <i>f</i>(<i>y</i>) = 0 है (<i>y</i> = 0, 2 और 6 पर) वहाँ दर शून्य है, और जो हल वहाँ से शुरू होता है वहीं रहता है। उनके बीच <i>f</i> का चिह्न बताता है कि <i>y</i> बढ़ता है या घटता है। बाईं ओर तीरों का स्तंभ, यानी <b>कला रेखा</b>, यह सब कुछ समेटे है: 2 से नीचे शुरू कीजिए तो आप 0 पर पहुँचते हैं; 2 से ऊपर शुरू कीजिए तो 6 पर।</p>
      <p>अध्याय दरों से मॉडल बनाता है (2.1), कला रेखाएँ (2.2) और स्थायित्व (2.3) पढ़ता है, प्राचल बदलने पर एक साम्य बिंदु को लुप्त होते देखता है (2.4), और एक अरैखिक मॉडल को यथातथ हल करता है (2.5)।</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "हल और उनकी कला रेखा",
  },
  {
    kicker: '2.1', title: "मॉडल बनाना", sub: "अंदर आने की दर घटा बाहर जाने की दर",
    body: `
      <p class="lede">कई मॉडल एक संतुलन से आते हैं: किसी राशि के बदलने की दर उसके अंदर आने की दर घटा बाहर जाने की दर के बराबर होती है।</p>
      <p>एक टंकी में ${M.VOL} L जल है। प्रति लीटर ${M.CIN} kg नमक वाला नमकीन घोल ${M.FLOW} L/min की दर से अंदर आता है, और हिलाया हुआ मिश्रण ${M.FLOW} L/min की दर से बाहर निकलता है। टंकी में <i>Q</i>(<i>t</i>) kg नमक होने पर:</p>
      <ul>
        <li>अंदर: ${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>बाहर: ${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min।</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>समीकरण रैखिक और वियोज्य है, और इसका हल ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)} है। ${M.T_CHECK} min बाद टंकी में ${f(M.Q_CHECK)} kg है; वह अपनी ${M.QMAX} kg की सीमा के आधे पर ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min में पहुँचता है।</p>
      <p>सीमा के लिए हल करने की ज़रूरत नहीं: नमक का जमा होना तब रुकता है जब अंदर और बाहर बराबर हों, ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}। यह अंदर बहने वाली सांद्रता, ${M.CIN} kg/L, गुणा ${M.VOL} L है।</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "साम्य बिंदु और कला रेखा", sub: "f का चिह्न बताता है किस ओर",
    body: `
      <p class="lede">${t(String.raw`y' = f(y)`)} के लिए, <i>f</i> को <i>y</i> के विरुद्ध आलेखित कीजिए। इसके शून्य <b>साम्य हल</b> हैं, वे अचर <i>y</i>* जिनके लिए <i>f</i>(<i>y</i>*) = 0 है।</p>
      <p>अक्ष के ऊपर <i>f</i> &gt; 0 है, इसलिए <i>y</i> बढ़ता है: अक्ष पर तीर दाईं ओर है। उसके नीचे <i>y</i> घटता है: तीर बाईं ओर है। तीरों और साम्य बिंदुओं वाला यह अक्ष कला रेखा है।</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 से 2</td><td>2 से 6</td><td>&gt; 6</td></tr>
        <tr><th><i>f</i> का चिह्न</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> की गति</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>हल रेखा के साथ तब तक चलता है जब तक वह किसी साम्य बिंदु के पास न पहुँचे, और उसे कभी छूता या पार नहीं करता: अद्वितीयता इसे मना करती है, क्योंकि साम्य बिंदु स्वयं एक हल है। लाल बिंदु वह हल है जो 2.05 से शुरू होकर 6 की ओर चढ़ता है। वह वहाँ सबसे तेज़ चलता है जहाँ |<i>f</i>| सबसे बड़ा है।</p>
      <p>क्योंकि <i>f</i> में <i>t</i> नहीं है, किसी हल को समय में खिसकाने पर दूसरा हल मिलता है। इसीलिए ढाल क्षेत्र का हर स्तंभ एक जैसा है।</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) और कला रेखा",
  },
  {
    kicker: '2.3', title: "स्थायित्व", sub: "साम्य बिंदु पर f का ढाल",
    body: `
      <p class="lede">साम्य <b>स्थायी</b> है यदि उसके पास से शुरू होने वाले हल उसके पास रहें और उसकी ओर बढ़ें, और <b>अस्थायी</b> है यदि वे दूर चले जाएँ।</p>
      <p><i>y</i>* के पास, <i>f</i> को उसकी स्पर्श रेखा से बदल दीजिए: ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}। तब साम्य से दूरी इस समीकरण का पालन करती है</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>यदि ${t(String.raw`f'(y^*) < 0`)} हो तो यह घटती है और यदि ${t(String.raw`f'(y^*) > 0`)} हो तो बढ़ती है। यहाँ ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>6 के पास, अंतर ${t('e^{-1.2t}')} की तरह बंद होता है: वह हर ${f(Math.LN2 / 1.2)} समय मात्रक में आधा हो जाता है। 2 के पास, अंतर हर ${f(Math.LN2 / 0.4)} में दोगुना हो जाता है।</p>
      <p>यदि ${t(String.raw`f'(y^*) = 0`)} हो तो यह परीक्षण कुछ नहीं कहता। ${t(String.raw`y' = (y - 1)^2`)} के लिए, <i>y</i> 1 के दोनों ओर बढ़ता है: <b>अर्धस्थायी</b>, नीचे से आकर्षित करता हुआ और ऊपर से प्रतिकर्षित करता हुआ।</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "ढाल f′(y*)",
  },
  {
    kicker: '2.4', title: "द्विभाजन", sub: "किसी जनसंख्या की कटाई",
    body: `
      <p class="lede">मछलियों की जनसंख्या लॉजिस्टिक रूप से बढ़ती है, और एक मत्स्य-उद्योग प्रति वर्ष <i>H</i> मछलियाँ निकालता है:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>साम्य बिंदु ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)} को हल करते हैं। द्विघात सूत्र से,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p><i>H</i> = ${M.H_ROUND} के साथ वे ${f(M.EQ_ROUND[0], 0)} और ${f(M.EQ_ROUND[1], 0)} हैं। ऊपरी वाला स्थायी है, मत्स्य-उद्योग की स्थिर अवस्था। निचला अस्थायी है: उसके नीचे धकेली गई जनसंख्या ढह जाती है।</p>
      <p><i>H</i> बढ़ने पर दोनों पास आते हैं, और ${t(String.raw`H = rK/4 = ${M.HMAX}`)} पर, वृद्धि दर के शिखर पर, वे मिलकर लुप्त हो जाते हैं। इससे बड़ी किसी भी कटाई के लिए हर <i>P</i> पर <i>P</i>′ &lt; 0 होता है, और जनसंख्या समाप्त हो जाती है, चाहे वह कितनी भी बड़ी शुरू हो।</p>
      <p>जब कोई प्राचल किसी मान को पार करता है तो साम्य बिंदुओं में अचानक आया परिवर्तन <b>द्विभाजन</b> कहलाता है; यह प्रकार, जिसमें दो साम्य बिंदु मिलकर गायब हो जाते हैं, सैडल-नोड द्विभाजन है। आकृति साम्य बिंदुओं को <i>H</i> के विरुद्ध खींचती है: स्थायी शाखा ठोस रेखा में, अस्थायी बिंदीदार में।</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "कटाई H के विरुद्ध साम्य बिंदु",
  },
  {
    kicker: '2.5', title: "एक अरैखिक मॉडल", sub: "वर्ग अवरोध के विरुद्ध गिरना",
    body: `
      <p class="lede">स्काइडाइवर की चालों पर, वायु प्रतिरोध चाल के वर्ग के साथ बढ़ता है। द्रव्यमान <i>m</i> = ${M.MASS} kg और अवरोध गुणांक <i>c</i> = ${M.CD} kg/m के लिए:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>यह स्वायत्त है, और इसकी कला रेखा में <i>v</i> &gt; 0 के लिए एक साम्य बिंदु है: ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s, स्थायी।</p>
      <p>यह वियोज्य भी है। आंशिक भिन्नों के साथ, ${t(String.raw`\int \frac{dv}{g - kv^2}`)} से मिलता है</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>छोटे <i>t</i> के लिए, tanh <i>x</i> ≈ <i>x</i>, इसलिए <i>v</i> ≈ <i>gt</i>: शुरू में गिरना मुक्त होता है (बिंदीदार रेखा)। स्काइडाइवर अंतिम वेग का 90% तब पाता है जब ${t(String.raw`\tanh x = 0.9`)}, <i>t</i> ≈ ${f(M.T90)} s पर।</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "ढाल केवल y पर निर्भर करता है, इसलिए खंडों का हर स्तंभ एक जैसा है।", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "अचर हल y = 0, 2, 6, जहाँ ढाल शून्य है।", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "छह हल। 2 से नीचे शुरू होने वाले 0 में डूबते हैं, ऊपर वाले 6 तक चढ़ते या उतरते हैं। कोई भी साम्य बिंदु को पार नहीं करता।",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "कला रेखा: y-अक्ष, f के चिह्न के तीरों सहित, स्थायी साम्य बिंदुओं के लिए भरे बिंदु, अस्थायी के लिए खाली।",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `${M.VOL} L की एक भली-भाँति हिलाई गई टंकी। अंतर्वाह और बहिर्वाह बराबर हैं, इसलिए आयतन कभी नहीं बदलता।`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `${M.CIN} kg/L का नमकीन घोल ${M.FLOW} L/min पर अंदर आता है; मिश्रण ${M.FLOW} L/min पर बाहर निकलता है, टंकी की सांद्रता Q/${M.VOL} पर।`,
    facts: () => [["अंदर आता नमक", `${M.RATE_IN} kg/min`], ["बाहर जाता नमक", `Q/${M.TAU} kg/min`]] },
  salt: { text: "टंकी में घुला नमक, अंतर्वाह की सांद्रता की ओर बढ़ता हुआ।",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `हल Q = ${M.QMAX}(1 − e^(−t/${M.TAU}))।`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["सीमा का आधा, इस पर", `${ff(M.T_HALF)} min`]] },
  now: { text: "स्पर्श रेखा का ढाल वही दर है जो समीकरण देता है: 1 − Q/20 kg/min, टंकी भरने के साथ छोटा होता हुआ।",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `अंदर और बाहर बराबर तब होते हैं जब Q/${M.TAU} = ${M.RATE_IN}, ${M.QMAX} kg पर।`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "समीकरण का दायाँ पक्ष, f(y) = −0.05y(y − 2)(y − 6), y के फलन के रूप में। इसके शून्य साम्य बिंदु हैं।",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "y-अक्ष पर तीर: जहाँ ग्राफ़ अक्ष के ऊपर है वहाँ दाईं ओर (y बढ़ता हुआ), जहाँ नीचे है वहाँ बाईं ओर।", facts: () => [["ऊपर की ओर", '(−∞, 0), (2, 6)'], ["नीचे की ओर", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "भरा हुआ: स्थायी (तीर दोनों ओर से अंदर की ओर)। खाली: अस्थायी (तीर दूर की ओर)।", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "y = 2.05 से शुरू होने वाला हल: अक्ष पर उसका मान, और उसके ऊपर उसकी दर f(y)।",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "f के शून्यों पर उसकी स्पर्श रेखाएँ। ढलान नीचे की ओर हो तो स्थायी, ऊपर की ओर हो तो अस्थायी।", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "ऊपरी साम्य 500(1 + √(1 − H/125)): स्थायी, जहाँ जनसंख्या टिकती है।", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "निचला साम्य 500(1 − √(1 − H/125)): अस्थायी, एक देहली।", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `H = ${M.HMAX} पर दोनों साम्य बिंदु P = ${M.K_H / 2} पर मिलते हैं, और उसके आगे कोई नहीं है।`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "वर्तमान कटाई के लिए कला रेखा, ऊर्ध्वाधर खींची हुई: साम्य बिंदुओं के बीच ऊपर की ओर, बाहर नीचे की ओर।",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "कोई नहीं: पतन"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}), विरामावस्था से।`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "हवा के बिना, v = gt। पहले एक-दो सेकंड स्काइडाइवर इसके बहुत पास रहता है।", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `भार और अवरोध v = √(mg/c) पर संतुलित होते हैं। बिंदु इसका 90% है, ${ff(0.9 * M.VT, 1)} m/s।`, facts: () => [['terminal', `${M.VT} m/s`], ["90% पर", `${ff(M.T90)} s`]] },
  dragNow: { text: "त्वरण 9.8 − v²/320, वक्र का ढाल।", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
