// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "दृढ़ पिंड की समतलीय शुद्धगतिकी", sub: "पिंड का हर बिंदु कैसे चलता है",
    body: `
      <p class="lede">कण का एक ही वेग होता है। दृढ़ पिंड का हर बिंदु पर अलग वेग होता है, और इस अध्याय का काम कुछ संख्याओं से उन सबको निकालना है: एक बिंदु की गति और पिंड कितनी तेज़ घूमता है।</p>
      <p>समतल में गतिशील पिंड तीन में से एक काम करता है:</p>
      <ul>
        <li><b>स्थानांतरण</b>: उसकी हर रेखा अपनी दिशा बनाए रखती है, इसलिए हर बिंदु का वेग और त्वरण समान होता है। वह सरल रेखा या वक्र के अनुदिश चल सकता है (विशाल चक्र की गोंडोला)।</li>
        <li><b>स्थिर अक्ष के परितः घूर्णन</b>: हर बिंदु अक्ष के परितः वृत्त पर चलता है (फ्लाईव्हील, दरवाज़ा)।</li>
        <li><b>सामान्य समतलीय गति</b>: दोनों एक साथ (लोटता पहिया, योजक छड़)।</li>
      </ul>
      <p>${M.WH.r} m त्रिज्या का पहिया ${M.WH.v} m/s से बिना फिसले लोटता है, इसलिए वह ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)} से घूमता है। उसका संपर्क बिंदु उस क्षण विरामावस्था में है। हर दूसरा बिंदु ऐसे चलता है मानो पहिया संपर्क बिंदु के परितः घूम रहा हो: केंद्र ${M.WH.v} m/s से, ऊपरी बिंदु ${g(M.V_TOP)} m/s से, पहिये की चाल का दुगना, और धुरी के समतल वाले बिंदु ${g(M.V_SIDE, 2)} m/s से, 45° नीचे या ऊपर। किनारे पर एक बिंदु चक्रज बनाता है, और हर बार सड़क को छूने पर विरामावस्था में आता है।</p>`,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "ऊपरी बिंदु दुगनी तेज़ी से चलता है",
  },
  {
    kicker: '5.1', title: "स्थिर अक्ष के परितः घूर्णन", sub: "θ, ω और α, और उनसे चलने वाले बिंदु",
    body: `
      <p class="lede">स्थिर अक्ष के परितः घूमते पिंड को एक कोण θ से बताया जाता है, जैसे रेखा पर कण को एक स्थिति से। उसका <b>कोणीय वेग</b> और <b>कोणीय त्वरण</b> हैं</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>और α नियत होने पर अध्याय 1 के सूत्र यहाँ भी लागू होते हैं: ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}।</p>
      <p><i>r</i> त्रिज्या पर एक बिंदु वृत्त पर चलता है, इसलिए अध्याय 1 के अभिलंब और स्पर्शीय भाग उसकी गति देते हैं:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>${M.FW.r} m त्रिज्या का फ्लाईव्हील α = ${M.FW.al} rad/s² के साथ विरामावस्था से शुरू होता है। ${M.FW.T} s बाद, ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} और वह ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)} घूम चुका है, एक चक्कर से थोड़ा कम। तब उसके किनारे का एक बिंदु ${g(M.VR_FW, 2)} m/s से चलता है, जिसके साथ</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>जिसका लगभग सारा भाग धुरी की ओर है। फिर आकृति उसे बिना बल के चलने देती है और विराम में लाती है; ω बनाम <i>t</i> के आलेख पर ढाल α है और क्षेत्रफल घूमा हुआ कोण।</p>`,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "ढाल α, क्षेत्रफल θ",
  },
  {
    kicker: '5.2', title: "गियर और पट्टे", sub: "जहाँ वे छूते हैं वहाँ एक ही चाल",
    body: `
      <p class="lede">दो गियर जो जुड़े हैं, या पट्टे से जुड़ी दो घिरनियाँ जिनमें पट्टा फिसलता नहीं, एक ही चाल साझा करते हैं: संपर्क पर दाँते (या पट्टा) साथ-साथ चलते हैं। यही एक तथ्य उनके घूर्णनों को जोड़ता है।</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>गियर A, त्रिज्या ${M.GR.rA} m, ${M.GR.wA} rad/s से घूमता है और गियर B को चलाता है, त्रिज्या ${M.GR.rB} m। जहाँ दाँते मिलते हैं, दोनों किनारे ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)} से चलते हैं, इसलिए</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>विपरीत दिशा में। बड़ा गियर ${M.GR.rB / M.GR.rA} गुना धीमा घूमता है; दाँतों की संख्या भी उसी अनुपात में है (यहाँ 8 से 20), क्योंकि दाँते दोनों किनारों पर बराबर दूरी पर होते हैं। पट्टा, यदि क्रॉस न हो, दिशा पलटने के बजाय उसे बनाए रखता है।</p>`,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "किनारे की चाल समान, घूर्णन अलग",
  },
  {
    kicker: '5.3', title: "आपेक्षिक वेग", sub: "A के वेग से B का वेग",
    body: `
      <p class="lede">पिंड के किसी बिंदु A से देखने पर, कोई भी अन्य बिंदु B केवल A के परितः वृत्त पर चल सकता है, क्योंकि उनकी दूरी स्थिर है। इसलिए B का वेग A के वेग और A के परितः एक घूर्णन का योग है:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>समतल में, ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}: आपेक्षिक भाग ω गुना दूरी है, रेखा AB के लंबवत।</p>
      <p>एक स्लाइडर-क्रैंक: क्रैंक OA, ${M.SC.r} m, ${M.SC.w} rad/s की नियत चाल से वामावर्त घूमता है; छड़ AB, ${M.SC.l} m, स्लाइडर B को O से गुज़रती रेखा के अनुदिश चलाती है। θ = ${M.SC.deg}° पर, A क्रैंक के लंबवत ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} से चलता है, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}, और ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m। B केवल <i>x</i> के अनुदिश चलता है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>इसलिए ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (दक्षिणावर्त) और ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}: स्लाइडर O की ओर ${g(-C.vB, 2)} m/s से चलता है। B पर पतले तीर दोनों भागों को जोड़ते हैं। आलेख पूरे चक्कर में v<sub>B</sub> दिखाता है: दोनों मृत केंद्रों पर शून्य, जहाँ क्रैंक और छड़ एक सीध में होते हैं।</p>`,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "दो भाग मिलकर B का वेग बनाते हैं",
  },
  {
    kicker: '5.4', title: "तात्क्षणिक केंद्र", sub: "वह बिंदु जिसके परितः पिंड इस क्षण घूमता है",
    body: `
      <p class="lede">समतलीय गति में किसी भी क्षण किसी पिंड (जो स्थानांतरित नहीं हो रहा) का एक बिंदु होता है, शायद पिंड से बाहर, जिसका वेग शून्य होता है: उसका <b>शून्य वेग का तात्क्षणिक केंद्र</b>, IC। उस क्षण हर बिंदु ऐसे चलता है मानो पिंड IC के परितः घूम रहा हो:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>IC से खींची रेखा के समकोण पर। इसे ढूँढने के लिए दो बिंदुओं के वेगों के लंबवत रेखाएँ खींचें; वे IC पर मिलती हैं। लोटते पहिये का IC उसका संपर्क बिंदु है, जैसा शुरुआत में दिखा था।</p>
      <p>${M.LD.L} m की सीढ़ी का ऊपरी सिरा A दीवार पर और पाद B फर्श पर फिसलता है; B को ${M.LD.vB} m/s से बाहर खींचा जाता है। जब सीढ़ी फर्श से ${M.LD.deg}° बनाती है, तो v<sub>B</sub> के लंबवत रेखा B से होकर ऊर्ध्वाधर है और v<sub>A</sub> के लंबवत रेखा A से होकर क्षैतिज, इसलिए IC, B से ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m ऊपर और A से ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m बाहर है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>नीचे की ओर। मध्य बिंदु G, IC से सदैव ${M.LD.L / 2} m पर रहता है (कोने के साथ बनने वाले आयत के विकर्ण का आधा), इसलिए ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}, और G कोने के परितः वृत्त पर चलता है। सीढ़ी के फिसलने पर IC चलता है: यह केवल वेगों का केंद्र है, त्वरणों का नहीं।</p>`,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "गतिशील बिंदु के परितः घूमना",
  },
  {
    kicker: '5.5', title: "आपेक्षिक त्वरण", sub: "A के त्वरण से B का त्वरण",
    body: `
      <p class="lede">वेग नियम का अवकलन त्वरण नियम देता है। A से देखने पर बिंदु B, A के परितः वृत्त पर चलता है, इसलिए उसके आपेक्षिक त्वरण का एक स्पर्शीय और एक अभिलंब भाग होता है:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>पहले वेगों से ω निकालें; वह वर्ग में आता है। यहाँ IC मदद नहीं करता: उसका अपना त्वरण शून्य नहीं है।</p>
      <p>वही स्लाइडर-क्रैंक θ = ${M.SC.deg}° पर। क्रैंक एकसमान घूमता है, इसलिए A का त्वरण पूरा O की ओर है, ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}। पृष्ठ 5.3 के ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} के साथ, अभिलंब भाग ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)} है। B का त्वरण केवल <i>x</i> के अनुदिश है, इसलिए:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>इसलिए ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (वामावर्त) और ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}। आलेख एक चक्कर में a<sub>B</sub> दिखाता है: बाहरी मृत केंद्र पर सबसे अधिक, ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = O की ओर ${g(-M.crank(0).aB, 2)} m/s², और भीतरी पर कम, ${g(M.crank(Math.PI).aB, 2)} m/s²। पिस्टन इंजन इसी असमानता से हिलता है।</p>`,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "तीन भाग मिलकर B का त्वरण बनाते हैं",
  },
  {
    kicker: '5.6', title: "बिना फिसले लोटना", sub: "केंद्र और घूर्णन, आपस में जुड़े",
    body: `
      <p class="lede">बिना फिसले लोटता पहिया अपनी हर परिधि की दूरी चलने पर एक बार घूमता है, इसलिए उसका केंद्र और उसका घूर्णन आपस में बँधे हैं:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>संपर्क बिंदु का वेग शून्य होता है, पर त्वरण नहीं। G से संपर्क बिंदु C तक, जो सीधे <i>r</i> दूरी नीचे है, आपेक्षिक त्वरण नियम लगाएँ: α वाला भाग पीछे की ओर ${tex.inline(String.raw`\alpha r`)} है, जो ${tex.inline(String.raw`a_G`)} को ठीक काट देता है, और जो बचता है वह है</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>${M.RL.r} m त्रिज्या की चकती ${M.RL.v} m/s से लोट रही है और ${M.RL.a} m/s² से तेज़ हो रही है, इसलिए ω = ${M.W_RL} rad/s और α = ${M.AL_RL} rad/s²। उसका संपर्क बिंदु ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)} से ऊपर की ओर त्वरित होता है: वह भूमि से उठाया जा रहा है जबकि अगला नीचे आ रहा है। ऊपरी बिंदु का ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² आगे की ओर और ${g(-M.A_TOP[1])} m/s² नीचे की ओर है, कुल ${g(Math.hypot(...M.A_TOP), 2)} m/s²। आकृति के तेज़ होने पर ω² वाले भाग चाल के वर्ग से बढ़ते हैं जबकि a<sub>G</sub> वही रहता है।</p>`,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "स्थिर, पर त्वरित",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `${M.WH.r} m त्रिज्या का पहिया ${M.WH.v} m/s से बिना फिसले लोटता हुआ।`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "ऊर्ध्वाधर रेखा पर और धुरी के समतल वाले बिंदुओं के वेग। हर एक ω गुना उसकी भूमि संपर्क से दूरी है, उस रेखा के लंबवत।", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["धुरी के समतल में", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "संपर्क बिंदु: इस क्षण विरामावस्था में। तीरों के शीर्षों से गुज़रती बिंदीदार रेखा उससे मिलती है।", facts: () => [['v', '0']] },
  wCyc: { text: "किनारे का एक बिंदु। इसका पथ चक्रज है, हर बार भूमि छूने पर एक नुकीला बिंदु बनता है।", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `स्थिर धुरी पर ${M.FW.r} m त्रिज्या का फ्लाईव्हील।`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "किनारे का एक बिंदु। इसका वेग ωr है, किनारे के अनुदिश।", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "किनारे के बिंदु का त्वरण: किनारे के अनुदिश αr और धुरी की ओर ω²r।", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω बनाम t: 3 rad/s² से ऊपर, स्थिर, फिर 3 rad/s² से नीचे। छायांकित क्षेत्रफल घूमा हुआ कोण है।", facts: () => [["पूरी दौड़", `${g(6 * Math.PI, 2)} rad (3 चक्कर)`]] },
  gA: { text: `गियर A, त्रिज्या ${M.GR.rA} m, 8 दाँते।`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `गियर B, त्रिज्या ${M.GR.rB} m, 20 दाँते।`, facts: () => [['ω', `${g(M.W_B)} rad/s, दूसरी दिशा में`]] },
  gV: { text: "जहाँ दाँते मिलते हैं, दोनों किनारे साथ-साथ चलते हैं।", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `O के परितः ${M.SC.w} rad/s की नियत चाल से घूमता ${M.SC.r} m का क्रैंक।`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "A का वेग, क्रैंक के लंबवत, और B का, पथ-निर्देशक के अनुदिश।", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "B पर: v_A की प्रतिलिपि, फिर उसके शीर्ष से ω_AB × r_B/A। वे जुड़कर v_B बनाते हैं।", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "हर क्रैंक कोण के लिए स्लाइडर का वेग। दोनों मृत केंद्रों पर यह शून्य है।", facts: () => [["60° पर", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `${M.LD.L} m की सीढ़ी, जिसका पाद ${M.LD.vB} m/s से बाहर खींचा और फिर वापस धकेला जाता है।`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "तात्क्षणिक केंद्र: A और B के वेगों के लंबवत रेखाओं का मिलन। सीढ़ी के फिसलने पर यह चलता है।", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "दोनों सिरों के वेग, हर एक ω गुना IC से उसकी दूरी।", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "सीढ़ी का मध्य: कोने से सदैव L/2 पर, इसलिए वह वृत्त पर चलता है।", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "पृष्ठ 5.3 का स्लाइडर-क्रैंक।", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "A (O की ओर) और B (पथ-निर्देशक के अनुदिश) के त्वरण।", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "B पर: a_A की प्रतिलिपि, फिर α_AB × r_B/A, फिर −ω_AB² r_B/A। वे जुड़कर a_B बनाते हैं।", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "हर क्रैंक कोण के लिए स्लाइडर का त्वरण।", facts: () => [["60° पर", `${g(C.aB, 2)} m/s²`], ["0° पर", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `${M.RL.r} m त्रिज्या की चकती, लोटती हुई और ${M.RL.a} m/s² से तेज़ होती हुई।`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "केंद्र का त्वरण, फर्श के अनुदिश, और उसका वेग।", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "संपर्क बिंदु: उस क्षण विरामावस्था में, पर ω²r से सीधे ऊपर की ओर त्वरित।", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "ऊपरी बिंदु और केंद्र के समतल वाले दो बिंदु, हर एक a_G + α × r − ω² r।", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
