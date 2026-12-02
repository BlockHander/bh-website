// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "केंद्रक", sub: "जहाँ पिंड संतुलित होता है",
    body: `
      <p class="lede">किसी पिंड के हर हिस्से का भार होता है, पर संतुलन के लिए हम उस सबकी जगह एक ही बल ले सकते हैं: कुल भार, जो <b>गुरुत्व केंद्र</b> <i>G</i> पर लगता है।</p>
      <p>एकसमान मोटाई और पदार्थ की समतल प्लेट के लिए, <i>G</i> उसके क्षेत्रफल का <b>केंद्रक</b> होता है, यानी क्षेत्रफल की औसत स्थिति:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>प्लेट को पिन से लटकाएँ तो वह तब तक घूमती है जब तक <i>G</i> पिन के ठीक नीचे नहीं आ जाता, क्योंकि कहीं और होने पर उसके भार का पिन के परितः आघूर्ण होता। ऊर्ध्वाधर रेखा खींच लें, फिर दूसरे छेद से लटकाएँ, और दोनों रेखाएँ <i>G</i> पर मिलती हैं।</p>
      <p>इस L-प्लेट की भुजाएँ ${LP.a} m लंबी और ${LP.t} m चौड़ी हैं। इसे खड़े भाग (${f(LP.parts[0].A, 2)} m²) और आधार (${f(LP.parts[1].A, 2)} m²) में बाँटें:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>और समरूपता से <i>ȳ</i> = ${f(LP.y, 3)} m। वह बिंदु कोने के खाली स्थान में है, धातु से बाहर: केंद्रक का पिंड के भीतर होना ज़रूरी नहीं है।</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "दो छेदों से लटकी L-प्लेट",
  },
  {
    kicker: '8.1', title: "समाकलन से केंद्रक", sub: "पतली पट्टियाँ जोड़ें",
    body: `
      <p class="lede">वक्र या ढालू किनारे वाले क्षेत्रफल को पतली पट्टियों में काटें और योगों को समाकलन बनने दें:</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>आधार <i>b</i> और ऊँचाई <i>h</i> के त्रिभुज में, ऊँचाई <i>y</i> पर पट्टी की चौड़ाई <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i> होती है, इसलिए d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>आधार से एक-तिहाई ऊँचाई पर, त्रिभुज का आकार चाहे जो हो: आधार के पास की चौड़ी पट्टियाँ औसत को नीचे खींच लेती हैं।</p>
      <p>त्रिज्या <i>r</i> की अर्धवृत्ताकार चकती के लिए यही समाकलन उसके व्यास से ऊपर <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> देता है। इंजीनियर शायद ही दो बार समाकलन करते हैं: सारणियों में मानक आकृतियों के केंद्रक दिए होते हैं और संयुक्त क्षेत्रफल उन्हीं से बनाए जाते हैं।</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "पतली पट्टी से घिरा त्रिभुज",
  },
  {
    kicker: '8.2', title: "संयुक्त क्षेत्रफल", sub: "वे आकृतियाँ जो आप पहले से जानते हैं",
    body: `
      <p class="lede">अधिकतर परिच्छेद आयतों, त्रिभुजों और वृत्तों से बने होते हैं। हर एक का क्षेत्रफल और केंद्रक निकालें, फिर भारित औसत लें। छेद को <b>ऋणात्मक क्षेत्रफल</b> गिना जाता है।</p>
      <p>यह T-परिच्छेद ${TS.ww} × ${TS.wh} mm के वेब पर रखा ${TS.fw} × ${TS.ft} mm का फ्लैंज है। <i>ỹ</i> को तल से नापें:</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>समरूपता से <i>x̄</i> वेब की केंद्र रेखा पर है। दोनों भागों के क्षेत्रफल बराबर हैं, इसलिए केंद्रक उनके केंद्रकों के ठीक बीच में है।</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "भागों में खोला गया T-परिच्छेद",
  },
  {
    kicker: '8.3', title: "क्षेत्रफल का जड़त्व आघूर्ण", sub: "क्षेत्रफल किसी अक्ष से कितनी दूर फैला है",
    body: `
      <p class="lede">बीम अपने पदार्थ को खींचकर और दबाकर झुकने का विरोध करती है, और बंकन अक्ष से दूर का पदार्थ कहीं अधिक काम करता है। इसका माप <b>क्षेत्रफल का द्वितीय आघूर्ण</b> है, या क्षेत्रफल का जड़त्व आघूर्ण:</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>हर पट्टी अक्ष से अपनी दूरी <i>y</i> के वर्ग के अनुसार गिनी जाती है। <i>b</i> चौड़े और <i>h</i> गहरे आयत के लिए, उसके केंद्रक से गुज़रते अक्ष के परितः:</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>${PK.b} × ${PK.h} mm के तख्ते को चपटा रखें तो <i>Ī</i> = ${e6(PK.flat)} mm⁴। उसे किनारे पर खड़ा करें तो <i>Ī</i> = ${e6(PK.edge)} mm⁴: ${f(PK.edge / PK.flat, 0)} गुना, यानी 200/50 का वर्ग। इसीलिए फर्श की धरनें किनारे पर खड़ी लगाई जाती हैं।</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "चपटे से किनारे पर घुमाया गया तख्ता",
  },
  {
    kicker: '8.4', title: "समांतर अक्ष प्रमेय", sub: "जड़त्व आघूर्ण को खिसकाना",
    body: `
      <p class="lede">सारणियाँ हर आकृति का <i>Ī</i> उसके अपने केंद्रक अक्ष के परितः देती हैं। इसे <i>d</i> दूरी पर समांतर अक्ष पर ले जाने के लिए:</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p><i>Ad</i>² पद कभी ऋणात्मक नहीं होता, इसलिए <i>I</i> केंद्रक अक्ष के परितः सबसे कम होता है।</p>
      <p>8.2 का T-परिच्छेद, अपने केंद्रक अक्ष के परितः, जो 80 mm ऊपर है: हर भाग उससे ${f(Math.abs(WEB.d), 0)} mm दूर है।</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>फ्लैंज का अपना <i>Ī</i> बहुत छोटा है, पर वह अक्ष से दूर स्थित है: लगभग सारा काम <i>Ad</i>² पद करता है।</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "T-परिच्छेद, भाग-दर-भाग",
  },
  {
    kicker: '8.5', title: "घूर्णन त्रिज्या", sub: "और बीम I आकार की क्यों होती हैं",
    body: `
      <p class="lede"><b>घूर्णन त्रिज्या</b> किसी परिच्छेद को एक संख्या में समेट देती है: वह दूरी जिस पर पूरा क्षेत्रफल एक पतली पट्टी में इकट्ठा हो तो भी उसका <i>I</i> वही रहेगा।</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>${IB.A} mm² इस्पात लें। ठोस वर्गाकार छड़ (${f(SQ.s)} mm भुजा) के रूप में <i>I</i> = ${e6(SQ.I)} mm⁴ और <i>k</i> = ${f(SQ.k)} mm। इसे ${IB.hw + 2 * IB.tf} mm गहरी I-बीम में ढालें, जिसमें ${IB.bf} × ${IB.tf} mm के फ्लैंज और ${IB.tw} mm का वेब है:</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>वही इस्पात मोड़ने में ${f(IB.ratio)} गुना कठिन हो जाता है, <i>k</i> = ${f(IB.k)} mm के साथ। फ्लैंज वहाँ हैं जहाँ बंकन प्रतिबल सबसे अधिक है; वेब बस उन्हें दूर-दूर थामे रखता है।</p>
      <p>पदार्थों की यांत्रिकी में <i>k</i> यह भी तय करता है कि स्तंभ कितना पतला है, और इसलिए वह कितनी आसानी से बकल होता है।</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "वर्गाकार छड़ से ढली I-बीम",
  },
];

export const PLATES = {
  cg: { text: "किसी भी छेद से लटकाने पर प्लेट तब तक घूमती है जब तक केंद्रक G पिन के नीचे नहीं आ जाता।",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "ऊँचाई y पर एक पट्टी dA; आधार से शीर्ष तक जोड़ने पर उनकी औसत ऊँचाई h/3 आती है।",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["पट्टी की चौड़ाई", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "T को वेब और फ्लैंज के रूप में, हर एक के अपने केंद्रक सहित; दोनों मिलकर 80 mm ऊपर।",
    facts: () => [['web', `${WEB.y} mm पर ${WEB.A} mm²`], ['flange', `${FL.y} mm पर ${FL.A} mm²`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "अक्ष वहीं रहता है; तख्ता घुमाने से उसका क्षेत्रफल अक्ष से दूर चला जाता है।",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["किनारे पर", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "हर भाग का अपना केंद्रक अक्ष, और T के केंद्रक अक्ष से उसकी दूरी d।",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "इस्पात का वही क्षेत्रफल, उसके फ्लैंज अक्ष से दूर खिसके हुए।",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
