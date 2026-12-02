// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "बल और त्वरण", sub: "ΣF = ma, किसी भी निर्देशांक में",
    body: `
      <p class="lede">बलगतिकी पूछती है कि किसी कण को त्वरित क्या करता है। न्यूटन का द्वितीय नियम एक पंक्ति में उत्तर देता है: किसी कण पर लगे बलों का सदिश योग उसके द्रव्यमान गुणा उसके त्वरण के बराबर होता है।</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>यह <b>जड़त्वीय निर्देश तंत्र</b> में लागू होता है: ऐसा तंत्र जो न त्वरित हो रहा हो और न घूम रहा हो। भूमि पर मशीनों और वाहनों के लिए पृथ्वी से जुड़ा निर्देश तंत्र पर्याप्त रूप से ठीक है।</p>
      <p>इस अध्याय की हर समस्या दो चित्रों से शुरू होती है। <b>मुक्त पिंड आरेख</b> कण को अलग करके उस पर लगने वाले हर बल को खींचता है: उसका भार, और जहाँ कुछ भी उसे छूता है वहाँ एक बल। उसके बगल का <b>बलगतिकी आरेख</b> केवल <i>m</i><b>a</b> खींचता है। नियम कहता है कि दोनों सदिश के रूप में बराबर हैं, इसलिए आपके चुने किसी भी दिशा में उनके घटक बराबर हैं।</p>
      <p>आनत तल पर रखे क्रेट पर तीन बल हैं, उनमें से कोई भी उसके त्वरण की दिशा में नहीं है, फिर भी वे जुड़कर ठीक ढलान के नीचे की ओर <i>m</i><b>a</b> बनाते हैं। वे निर्देशांक चुनना जिनसे यह योग आसान हो जाए (ढलान के अनुदिश और लंबवत, वक्र के अनुदिश और केंद्र की ओर, धुरी से बाहर की ओर) इस विषय का अधिकांश कौशल है।</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "मुक्त पिंड आरेख = बलगतिकी आरेख",
  },
  {
    kicker: '2.1', title: "गति के समीकरण", sub: "दो घटक, दो समीकरण",
    body: `
      <p class="lede">आयताकार निर्देशांकों में सदिश नियम तीन अदिश नियम बन जाता है, ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}, हर दिशा के लिए एक। जिस दिशा में कण नहीं चल सकता, वहाँ उसका त्वरण शून्य होता है, और वह समीकरण किसी अज्ञात बल को ज्ञात करता है।</p>
      <p>${M.PULL.m} kg के क्रेट को एक रस्सी ${M.PULL.P} N के बल से क्षैतिज के ऊपर ${M.PULL.deg}° पर μ<sub>k</sub> = ${M.PULL.mu} वाले फर्श पर खींचती है। वह फर्श से ऊपर नहीं उठ सकता, इसलिए <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>खिंचाव का ऊपर की ओर वाला भाग भार का ${g(M.PY)} N उठा लेता है, इसलिए फर्श कम धक्का देता है, और गतिज घर्षण, ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}, उस घर्षण से छोटा होता है जो क्षैतिज खिंचाव पर होता। फर्श के अनुदिश,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>क्रम मायने रखता है: घर्षण <i>N</i> पर निर्भर है, जो दूसरे समीकरण से मिला। भार <i>mg</i> है (<i>g</i> = ${M.G} m/s²), और यह न्यूटन में एक बल है; किलोग्राम में द्रव्यमान <i>m</i><b>a</b> वाले पक्ष का होता है।</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "30° पर खींचा गया क्रेट",
  },
  {
    kicker: '2.2', title: "झुके अक्ष: आनत तल", sub: "ढलान के अनुदिश और उसके लंबवत",
    body: `
      <p class="lede">ढलान पर क्रेट केवल उसी के अनुदिश चल सकता है, इसलिए <i>x</i> ढलान के नीचे और <i>y</i> उससे बाहर की ओर लें। तब <i>a<sub>y</sub></i> = 0 और पूरा त्वरण <i>x</i> में होता है। केवल भार को तोड़ना पड़ता है: ढलान के अनुदिश <i>mg</i> sin θ और उसके भीतर <i>mg</i> cos θ।</p>
      <p>${M.INC.m} kg के क्रेट को μ<sub>k</sub> = ${M.INC.mu} वाले ${M.INC.deg}° के आनत तल पर छोड़ा जाता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>द्रव्यमान कट जाता है: समान पदार्थ का कोई भी क्रेट उसी तरह फिसलता है। <i>a</i> नियत होने पर, ढलान पर ${M.INC.d} m चलने के बाद उसकी चाल ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)} होती है, छोड़ने के ${g(M.T2, 2)} s बाद।</p>
      <p>यह शुरू भी होता है या नहीं, यह स्थैतिक घर्षण का प्रश्न है: वह क्रेट को μ<sub>s</sub><i>N</i> तक थाम सकता है, इसलिए क्रेट तब तक टिका रहता है जब तक μ<sub>s</sub> ≥ tan θ। ${M.INC.deg}° के आनत तल पर इसका मतलब है कि μ<sub>s</sub> का मान ${g(M.MU_TIP, 3)} या अधिक होना चाहिए। फिसलना शुरू होने पर गतिज घर्षण कार्य संभालता है, और वह आमतौर पर कम होता है।</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "ढलान के अनुदिश और लंबवत अक्ष",
  },
  {
    kicker: '2.3', title: "जुड़े हुए कण", sub: "प्रत्येक के लिए एक मुक्त पिंड आरेख",
    body: `
      <p class="lede">डोरी या कड़ी से जुड़े पिंडों में से प्रत्येक का अपना मुक्त पिंड आरेख होता है। डोरी हर पिंड को समान तनाव <i>T</i> से खींचती है (यदि वह हल्की हो और घिरनी घर्षणरहित हो), और डोरी की शुद्धगतिकी (अध्याय 1.7) उनके त्वरणों को आपस में जोड़ती है।</p>
      <p>गुटका A (${M.PAIR.mA} kg) μ<sub>k</sub> = ${M.PAIR.mu} वाली मेज़ पर रखा है; किनारे की घिरनी पर से गुज़री डोरी गुटका B (${M.PAIR.mB} kg) को थामे है। B उसी <i>a</i> से गिरता है जिससे A फिसलता है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>दोनों समीकरणों को जोड़ने पर <i>T</i> हट जाता है:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>और दोनों में से किसी से भी ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)} मिलता है। तनाव B के भार (${g(M.PAIR.mB * M.G, 2)} N) से कम है, वरना B नीचे की ओर त्वरित नहीं होता; और A पर घर्षण (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N) से अधिक है, वरना A आगे की ओर त्वरित नहीं होता।</p>
      <p>दोनों गुटकों को एक निकाय मानने पर वही <i>a</i> एक पंक्ति में मिल जाता है, क्योंकि तनाव उसके भीतर का है; पर तनाव खुद निकालने के लिए अलग-अलग आरेखों में से एक चाहिए।</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "एक डोरी, दो मुक्त पिंड आरेख",
  },
  {
    kicker: '2.4', title: "बदलते बल", sub: "अपकर्ष और सीमांत वेग",
    body: `
      <p class="lede">जब बल गति पर निर्भर करता है, तो ΣF = <i>ma</i> एक अवकल समीकरण बन जाता है। रोज़मर्रा की चालों पर वायु अपकर्ष चाल के वर्ग के साथ बढ़ता है, ${tex.inline(String.raw`F_D = cv^2`)}। नीचे की ओर <i>v</i> वाले गिरते पिंड के लिए,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>चाल बढ़ने के साथ त्वरण घटता है, और <b>सीमांत वेग</b> पर वह शून्य हो जाता है, जहाँ अपकर्ष भार को संतुलित कर देता है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>उस ${M.DRAG.m} kg के स्काईडाइवर के लिए जो पेट के बल गिर रहा है (<i>c</i> = ${M.DRAG.c} kg/m, लगभग 194 km/h)। चरों को अलग करके विरामावस्था से समाकलन करने पर</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>चाल <i>v<sub>t</sub></i> तक ठीक-ठीक कभी नहीं पहुँचती, पर ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)} के बाद 5% के भीतर आ जाती है। अपकर्ष के बिना वही गिरावट तब तक ${g(M.G * M.T95, 0)} m/s पर होती।</p>
      <p>यही विधि स्प्रिंग बल −<i>kx</i> (<i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i> लें) या समय के साथ बदलते प्रणोद के लिए भी काम करती है: बल को उस चीज़ के फलन के रूप में लिखें जिस पर वह निर्भर है, फिर समाकलन करें।</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "अपकर्ष तब तक बढ़ता है जब तक वह भार के बराबर न हो जाए",
  },
  {
    kicker: '2.5', title: "अभिलंब और स्पर्शीय: बैंक वाला मोड़", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">पथ के अनुदिश और लंबवत, नियम ${tex.inline(String.raw`\sum F_t = m\dot v`)} और ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)} बनता है। वक्र पर चलते कण को वक्रता केंद्र की ओर नेट बल चाहिए; कुछ तो उसे देना होगा।</p>
      <p>${M.BANK.R} m त्रिज्या के मोड़ पर θ = ${M.BANK.deg}° से बैंक वाली सड़क पर, अभिलंब बल भीतर की ओर झुका होता है और अकेले इसे दे सकता है। घर्षण के बिना, ऊर्ध्वाधर और भीतर की ओर के समीकरण देते हैं</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>यही <b>अभिकल्पित चाल</b> है, लगभग ${g(M.V_DESIGN * 3.6, 0)} km/h। इससे तेज़ हो तो घर्षण को ढलान के नीचे की ओर होना पड़ता है ताकि वह कार को मोड़ने में मदद करे; इससे धीमी हो तो वह ढलान के ऊपर की ओर होता है ताकि कार को भीतर फिसलने से रोके। μ<sub>s</sub> = ${M.BANK.mu} के साथ, सीमा पर घर्षण सुरक्षित चालों का परास देता है:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>आकृति में चाल 8 से 30 m/s तक बढ़ती है और फिर लौटती है। घर्षण के तीर को ${g(M.V_DESIGN, 1)} m/s पर घटकर शून्य होते और दिशा बदलते देखें। ${g(M.V_MAX, 1)} m/s से ऊपर कोई भी घर्षण पर्याप्त नहीं होता, और कार ऊपर और बाहर की ओर फिसल जाती है।</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "बैंक वाला मोड़, पीछे से",
  },
  {
    kicker: '2.6', title: "ध्रुवीय निर्देशांक", sub: "भुजा केवल बगल की ओर धकेल सकती है",
    body: `
      <p class="lede">अध्याय 1.6 के ध्रुवीय घटकों के साथ, नियम बन जाता है</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>${M.COL.m} kg का एक कॉलर क्षैतिज तल में ${M.COL.w} rad/s की नियत चाल से घूमती भुजा पर बिना घर्षण के फिसल सकता है। भुजा कॉलर को बगल की ओर धकेल सकती है पर अपने अनुदिश नहीं, इसलिए ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p><i>r</i>₀ = ${M.COL.r0} m पर छोड़ा गया कॉलर बाहर की ओर फेंका जाता है जबकि उसे बाहर कोई नहीं धकेल रहा: घूमती भुजा के दृष्टिकोण से ऐसा लगता है, पर भूमि से वह केवल सीधा जाना चाहता है। ${M.COL.t} s बाद वह ${g(M.R6, 4)} m पर है और ${g(M.RD6, 3)} m/s से बाहर की ओर चल रहा है, और भुजा को उसे बगल की ओर इतना धकेलना पड़ता है</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>यह सब कोरिओलिस पद है, क्योंकि θ̈ = 0। कॉलर के बाहर की ओर तेज़ होने के साथ धक्का बढ़ता है, और वह 1 m की भुजा का सिरा ${g(M.T_OFF, 3)} s बाद छोड़ देता है।</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "घूमती भुजा पर कॉलर, ऊपर से",
  },
  {
    kicker: '2.7', title: "केंद्रीय बल गति", sub: "कक्षाएँ",
    body: `
      <p class="lede">जब एकमात्र बल किसी स्थिर केंद्र की ओर हो, जैसा उपग्रह के लिए गुरुत्व होता है, तो ${tex.inline(String.raw`F_\theta = 0`)}, और θ समीकरण का समाकलन ${tex.inline(String.raw`r^2\dot\theta = h`)} देता है, जो एक अचर है: उपग्रह तक की रेखा समान समय में समान क्षेत्रफल बुहारती है। उपग्रह पृथ्वी के सबसे निकट बिंदु पर सबसे तेज़ होता है।</p>
      <p><i>r</i> त्रिज्या की वृत्तीय कक्षा के लिए, गुरुत्व ही पूरा अभिलंब बल है:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>पृथ्वी के लिए ${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)}। ${M.ORB.h / 1000} km की ऊँचाई पर, <i>r</i> = ${M.R7 / 1000} km और</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>लगभग अंतर्राष्ट्रीय अंतरिक्ष स्टेशन की कक्षा। वहाँ गुरुत्व अब भी ${g(M.G7, 2)} m/s² है, जो भूमि पर उसके मान का लगभग 90% है; चालक दल इसलिए तैरता है क्योंकि वह और स्टेशन साथ-साथ गिरते हैं।</p>
      <p>उसी ऊँचाई से अधिक तेज़ प्रक्षेपण पृथ्वी को एक नाभि पर रखता हुआ दीर्घवृत्त देता है, जैसा आकृति में है; ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} पर पथ परवलय में खुल जाता है और उपग्रह बच निकलता है।</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "गुरुत्व सदैव केंद्र की ओर",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `${M.INC.deg}° का आनत तल, गतिज घर्षण गुणांक ${M.INC.mu}।`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `आनत तल पर नीचे फिसलता ${M.INC.m} kg का क्रेट।`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "इसका मुक्त पिंड आरेख: भार, आनत तल का अभिलंब बल और घर्षण। क्रेट पर, एक ही पैमाने पर खींचा गया।", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "बलगतिकी आरेख: एक तीर, ma, ढलान के नीचे। तीनों बल जुड़कर ठीक इतने ही होते हैं।", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `खुरदरे फर्श पर ${M.PULL.m} kg का क्रेट।`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "रस्सी का खिंचाव और उसके दो घटक।", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sin 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "भार नीचे, अभिलंब बल ऊपर। खिंचाव का ऊपर वाला भाग मतलब फर्श पर पूरा भार नहीं पड़ता।", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "गतिज घर्षण, μk N, गति के विरुद्ध।", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "त्वरण: आगे की ओर नेट बल को द्रव्यमान से भाग देने पर।", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `${M.INC.deg}° का आनत तल, μk = ${M.INC.mu}।`, facts: () => [] },
  iCrate: { text: `${M.INC.m} kg का क्रेट, विरामावस्था से छोड़ा गया।`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "झुके अक्षों के अनुदिश विभाजित भार: ढलान के नीचे और उसके भीतर।", facts: () => [["mg sin θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "अभिलंब बल mg cos θ को संतुलित करता है; घर्षण उसका μk गुना है, ढलान के ऊपर की ओर।", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "त्वरण, ढलान के नीचे। वेग उसी दर से उसके अनुदिश बढ़ता है।", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`${M.INC.d} m के बाद v`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "हल्की, घर्षणरहित घिरनी: यह डोरी की दिशा बदलती है, तनाव नहीं।", facts: () => [] },
  cA: { text: `गुटका A, ${M.PAIR.mA} kg: तनाव आगे, घर्षण पीछे।`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `गुटका B, ${M.PAIR.mB} kg: भार नीचे, तनाव ऊपर।`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "एक डोरी, एक तनाव, हर गुटके को घिरनी की ओर खींचता हुआ।", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "तनाव के अलावा के बल: B का भार, और A पर मेज़ का घर्षण।", facts: () => [] },
  cAcc: { text: "A और B का त्वरण परिमाण में समान है, डोरी से तय।", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `पेट के बल गिरता ${M.DRAG.m} kg का स्काईडाइवर।`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "भार वही रहता है; अपकर्ष v² के साथ बढ़ता है।", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "नेट बल को द्रव्यमान से भाग: शुरू में g, फिर घटता जाता है।", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "चाल v_t की ओर चढ़ती है और स्थिर हो जाती है।", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["के बाद 95%", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `${M.BANK.deg}° से बैंक वाली सड़क, ${M.BANK.R} m त्रिज्या से मुड़ती हुई।`, facts: () => [["अभिकल्पित चाल", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "पीछे से देखी गई कार, पृष्ठ के अंदर की ओर चलती हुई।", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "भार, अभिलंब बल और घर्षण (प्रति किलोग्राम)। अभिकल्पित चाल पर घर्षण शून्य होता है और वहीं पक्ष बदलता है।", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "ढलान के नीचे" : F < -1e-3 ? "ढलान के ऊपर" : ''}`]]; } },
  kAcc: { text: "v²/R, क्षैतिज, मोड़ के केंद्र की ओर। ढलान के अनुदिश नहीं।", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `क्षैतिज तल में ${M.COL.w} rad/s से घूमती भुजा।`, facts: () => [] },
  rCollar: { text: `धुरी से ${M.COL.r0} m पर छोड़ा गया ${M.COL.m} kg का कॉलर।`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "कॉलर पर भुजा का धक्का, F_θ = 2mṙθ̇: कॉलर के बाहर की ओर तेज़ होने पर यह बढ़ता है।", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "कॉलर का वेग: भुजा के अनुदिश बाहर की ओर, और उसके साथ घूमता हुआ।", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "पृथ्वी। GM = 3.986 × 10¹⁴ m³/s²।", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "दीर्घवृत्तीय कक्षा, और तुलना के लिए वृत्तीय कक्षा (धुँधली)।", facts: () => [["उत्केंद्रता (चित्रित)", g(M.E7, 3)]] },
  oSat: { text: "उपग्रह। पृथ्वी के पास यह सबसे तेज़ चलता है, दूर सबसे धीमा।", facts: () => [["वृत्तीय, 400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "गुरुत्व, एकमात्र बल: पृथ्वी के केंद्र की ओर, 1/r² की तरह कमज़ोर होता हुआ।", facts: () => [["400 km पर g", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
