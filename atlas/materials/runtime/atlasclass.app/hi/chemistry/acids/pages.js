// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "अम्ल और क्षार", sub: "प्रोटॉन, दिए और लिए गए",
    body: `
      <p class="lede">अम्ल एक प्रोटॉन, यानी H<sup>+</sup> आयन, देता है। क्षार उसे ले लेता है। इस अध्याय की हर अभिक्रिया यही एक चाल है।</p>
      <p>आकृति में सोडियम हाइड्रॉक्साइड ब्यूरेट से ऐसीटिक अम्ल में टपकता है। हर OH<sup>−</sup> ${HA} के एक अणु से प्रोटॉन ले लेता है, और ग्राफ़ क्षार डालने के साथ pH दर्ज करता है: पहले धीरे-धीरे, फिर अम्ल समाप्त होने पर अचानक तेज़ चढ़ाव, और फिर दोबारा धीरे-धीरे।</p>
      <p>अध्याय की शुरुआत जल से होती है, जो प्रोटॉन स्वयं आपस में देता है, और pH पैमाने से। फिर प्रबल और दुर्बल अम्ल, संरचना अम्ल की प्रबलता कैसे तय करती है, अनुमापन, और बफर: ऐसे मिश्रण जो अम्ल या क्षार मिलाने पर भी अपना pH स्थिर रखते हैं। अंत में यह कि pH घुलने वाली चीज़ों को कैसे बदलता है।</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "अनुमापन, जैसा वह होता है",
  },
  {
    kicker: '8.1', title: "जल, pH और pOH", sub: "जल स्वयं को प्रोटॉन देता है",
    body: `
      <p class="lede">शुद्ध जल में कभी-कभी एक अणु दूसरे को प्रोटॉन दे देता है:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>साम्य स्थिरांक <b>जल का आयनिक गुणनफल स्थिरांक</b> है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>शुद्ध जल में आयन जोड़ों में बनते हैं, इसलिए [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M। विलयन <b>उदासीन</b> होता है जब दोनों बराबर हों, <b>अम्लीय</b> जब [${H3O}] अधिक हो, <b>क्षारीय</b> जब [${OH}] अधिक हो। हर जलीय विलयन में दोनों आयन होते हैं, और उनका गुणनफल हमेशा <i>K</i><sub>w</sub> होता है।</p>
      <p>इतनी छोटी सांद्रताएँ लघुगणक में दी जाती हैं: <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]। <i>K</i><sub>w</sub> का −log लेने पर 25 °C पर pH + pOH = 14.00 मिलता है: आकृति में लाल और नीली पट्टियाँ हमेशा जुड़कर 14 होती हैं। pH की एक इकाई [${H3O}] में 10 गुना अंतर है।</p>
      <p><b>उदाहरण।</b> [${H3O}] = ${sci(x1)} M: pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M। pH में उतने दशमलव स्थान होते हैं जितने सांद्रता में सार्थक अंक हों।</p>
      <table class="data">
        <tr><th>तापमान</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>शुद्ध जल का pH</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>आयनन ऊष्मा अवशोषित करता है, इसलिए तापमान बढ़ने पर <i>K</i><sub>w</sub> बढ़ता है। 50 °C पर जल का pH ${f(M.neutralPH(M.KW_T[2][1]))} है और वह फिर भी उदासीन है, क्योंकि [${H3O}] अब भी [${OH}] के बराबर है। pH 7 केवल 25 °C पर उदासीन का अर्थ रखता है।</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "स्वतः आयनन और pH पैमाना",
  },
  {
    kicker: '8.2', title: "प्रबल अम्ल और क्षार", sub: "पूर्णतः आयनित",
    body: `
      <p class="lede"><b>प्रबल अम्ल</b> जल में पूरी तरह आयनित हो जाता है। अम्ल का कोई अणु नहीं बचता, केवल आयन:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>इसलिए [${H3O}] सीधे अम्ल की सांद्रता के बराबर है। बायाँ जार ${M.ION.c.toFixed(2)} M HCl है: इसकी सभी ${M.ION.n} सूत्र इकाइयाँ ${H3O} और Cl<sup>−</sup> बन गई हैं, और इसका pH = −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)} है।</p>
      <p>जानने योग्य प्रबल अम्ल: HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub> और H<sub>2</sub>SO<sub>4</sub> (इसका पहला प्रोटॉन)। प्रबल क्षार: समूह 1 के हाइड्रॉक्साइड (LiOH, NaOH, KOH …) और Ca, Sr तथा Ba के हाइड्रॉक्साइड। ये पूरी तरह वियोजित होते हैं, और हर Ba(OH)<sub>2</sub> दो OH<sup>−</sup> देता है।</p>
      <table class="data">
        <tr><th>विलयन</th><th>[${H3O}] या [${OH}]</th><th>pH</th></tr>
        <tr><td>${M.EX2.hno3.toFixed(3)} M HNO<sub>3</sub></td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>${M.EX2.baoh2.toFixed(4)} M Ba(OH)<sub>2</sub></td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>क्षार के लिए पहले [${OH}] निकालिए, फिर pOH, फिर pH = 14.00 − pOH।</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "प्रबल अम्ल और दुर्बल अम्ल साथ-साथ",
  },
  {
    kicker: '8.3', title: "दुर्बल अम्ल और क्षार", sub: "साम्य पर थोड़े आयनित",
    body: `
      <p class="lede"><b>दुर्बल अम्ल</b> केवल आंशिक रूप से आयनित होता है। इसके अधिकांश अणु साबुत रहते हैं, और आयनन एक साम्य है जिसका <b>अम्ल वियोजन स्थिरांक</b> <i>K</i><sub>a</sub> होता है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>उदाहरण।</b> दायाँ जार ${M.ION.c.toFixed(2)} M ऐसीटिक अम्ल है। मान लीजिए <i>x</i> = [${H3O}] = [${AC}]। चूँकि <i>K</i><sub>a</sub> छोटा है, <i>x</i>, ${M.ION.c.toFixed(2)} की तुलना में छोटा है, और</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>शॉर्टकट जाँचिए: <i>x</i>, ${f(100 * M.APPROX_X / M.ION.c, 1)} का ${M.ION.c.toFixed(2)}% है, यानी 5% से कम, इसलिए इसे छोड़ना सुरक्षित था (ठीक-ठीक हल करने पर pH ${f(M.WEAK_PH)} आता है)। <b>प्रतिशत आयनन</b>, 100<i>x</i>/[HA]<sub>0</sub>, ${f(M.WEAK_PCT, 1)}% है। सांद्रता HCl जितनी ही है, पर pH ${f(M.p(M.APPROX_X))} है, ${f(M.STRONG_PH)} नहीं। जार में किसी भी क्षण ${M.ION.n} अणुओं में से अधिकतम एक अलग होता है; समय पर औसत लें तो ${f(M.WEAK_PCT, 1)}%।</p>
      <p>अम्ल को दस गुना तनु करके ${M.DILUTE.c.toFixed(3)} M करने पर प्रतिशत आयनन बढ़कर ${f(M.DILUTE_PCT, 1)}% हो जाता है, हालाँकि [${H3O}] घटता है।</p>
      <p><b>दुर्बल क्षार</b> जल से प्रोटॉन लेता है, और उसका <b>क्षार वियोजन स्थिरांक</b> <i>K</i><sub>b</sub> होता है। ${M.NH3.c.toFixed(2)} M NH<sub>3</sub> के लिए <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}।</p>
      <p>किसी अम्ल और उसके संयुग्मी क्षार के लिए <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>: ऐसीटेट का <i>K</i><sub>b</sub> ${sci(M.KB_AC)} है। अम्ल जितना प्रबल, उसका संयुग्मी क्षार उतना दुर्बल।</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "प्रबल अम्ल और दुर्बल अम्ल साथ-साथ",
  },
  {
    kicker: '8.4', title: "अम्ल–क्षार अभिक्रियाएँ", sub: "प्रोटॉन एक से दूसरे के पास जाता है",
    body: `
      <p class="lede"><b>ब्रोंस्टेड–लोरी</b> अभिक्रिया में अम्ल प्रोटॉन देता है और क्षार उसे लेता है। आकृति में हाइड्रॉक्साइड ऐसीटिक अम्ल से प्रोटॉन लेता है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>अम्ल का बचा हुआ भाग, ${AC}, उसका <b>संयुग्मी क्षार</b> है; क्षार अपना <b>संयुग्मी अम्ल</b>, H<sub>2</sub>O, बन जाता है। संयुग्मी युग्म में एक H<sup>+</sup> का अंतर होता है। नीला बादल ऋणावेश है: यह हाइड्रॉक्साइड पर शुरू होता है और अंत में ऐसीटेट के दो O परमाणुओं में साझा हो जाता है। जल अम्ल या क्षार, दोनों की तरह काम कर सकता है: यह <b>उभयधर्मी</b> है।</p>
      <p>अम्ल की प्रबल क्षार से, या क्षार की प्रबल अम्ल से अभिक्रिया लगभग पूर्ण होती है। इसलिए पहले स्टॉइकियोमेट्री करें, फिर कोई साम्य। जिस बिंदु पर मोल बराबर हों:</p>
      <table class="data">
        <tr><th>मिश्रण</th><th>नेट आयनिक समीकरण</th><th>विलयन</th></tr>
        <tr><td>प्रबल अम्ल + प्रबल क्षार</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>उदासीन, pH 7</td></tr>
        <tr><td>दुर्बल अम्ल + प्रबल क्षार</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>क्षारीय: A<sup>−</sup> दुर्बल क्षार है</td></tr>
        <tr><td>प्रबल अम्ल + दुर्बल क्षार</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>अम्लीय: BH<sup>+</sup> दुर्बल अम्ल है</td></tr>
      </table>
      <p>दुर्बल अम्ल और क्षार अणुओं के रूप में लिखे जाते हैं, प्रबल आयनों के रूप में, और Na<sup>+</sup> जैसे दर्शक आयन छोड़ दिए जाते हैं।</p>
      <p><b>आंशिक उदासीनीकरण।</b> ${M.MIX4.va.toFixed(1)} mL ${M.MIX4.ca.toFixed(2)} M ${HA} को ${M.MIX4.vb.toFixed(1)} mL ${M.MIX4.cb.toFixed(2)} M NaOH के साथ मिलाइए: ${(M.mix4.na * 1000).toFixed(1)} mmol अम्ल, ${(M.mix4.nb * 1000).toFixed(1)} mmol OH<sup>−</sup>। क्षार समाप्त हो जाता है, और ${(M.mix4.HA * 1000).toFixed(1)} mmol ${HA} तथा ${(M.mix4.A * 1000).toFixed(1)} mmol ${AC} बचता है: एक दुर्बल अम्ल अपने संयुग्मी क्षार के साथ, यानी <b>बफर</b> (8.8), जिसका pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)} है।</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "एक प्रोटॉन हाथ बदलता है",
  },
  {
    kicker: '8.5', title: "अनुमापन", sub: "वक्र को पढ़ना",
    body: `
      <p class="lede"><b>अनुमापन</b> में ज्ञात सांद्रता का क्षार अम्ल में तब तक मिलाया जाता है जब तक वह उसके सारे अम्ल से अभिक्रिया न कर ले: यह <b>तुल्यता बिंदु</b> है, जहाँ मिलाए गए क्षार के मोल = शुरू में अम्ल के मोल।</p>
      <p>यहाँ ${T.Va.toFixed(1)} mL ${T.Ca.toFixed(3)} M ${HA} को ${T.Cb.toFixed(3)} M NaOH से अनुमापित किया गया है। तुल्यता बिंदु इस पर है</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>मिलाया गया NaOH</th><th>फ्लास्क में</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>केवल दुर्बल अम्ल</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, अर्ध-तुल्यता</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, तुल्यता</td><td>केवल ${M.EQ_A.toFixed(4)} M ${AC}</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>आधिक्य OH<sup>−</sup>, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>तुल्यता से पहले फ्लास्क में अम्ल और उसका संयुग्मी क्षार दोनों होते हैं, यानी बफर, इसलिए pH धीरे-धीरे चढ़ता है। आधे रास्ते पर आधा अम्ल बदल चुका होता है और [HA] = [A<sup>−</sup>], इसलिए pH = p<i>K</i><sub>a</sub> (नीला): यहीं से वक्र पर p<i>K</i><sub>a</sub> पढ़िए। तुल्यता पर केवल ऐसीटेट बचता है, जो दुर्बल क्षार है: [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M, इसलिए pH ${f(M.PH_EQ)} है, जो 7 से ऊपर है। फ्लास्क में फिनॉल्फ्थेलीन pH ${T.ind} से ऊपर गुलाबी (यहाँ लाल) हो जाता है, ठीक तीखे उछाल पर।</p>
      <p>प्रबल अम्ल का प्रबल क्षार से अनुमापन pH 7 पर तुल्यता पर पहुँचता है; दुर्बल क्षार का प्रबल अम्ल से अनुमापन 7 से नीचे। H<sub>2</sub>SO<sub>3</sub> जैसा द्विक्षारकीय अम्ल दो तुल्यता बिंदु दिखाता है, और दूसरे के लिए पहले जितना ही और क्षार चाहिए।</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "NaOH से अनुमापित एक दुर्बल अम्ल",
  },
  {
    kicker: '8.6', title: "संरचना और अम्ल की प्रबलता", sub: "कुछ प्रोटॉन आसानी से क्यों निकलते हैं",
    body: `
      <p class="lede">कोई अम्ल अपना प्रोटॉन कितनी आसानी से त्यागता है, यह इस पर निर्भर करता है कि H कितनी मज़बूती से बँधा है और प्रोटॉन के निकल जाने के बाद संयुग्मी क्षारक कितना स्थायी है।</p>
      <p><b>H–X अम्ल।</b> समूह 17 में ऊपर से नीचे जाने पर हैलोजन परमाणु बड़ा होता जाता है, H–X बंध लंबा और दुर्बल होता जाता है, और अम्ल प्रबल होता जाता है। यहाँ बंध की प्रबलता ध्रुवता पर भारी पड़ती है: F सबसे अधिक विद्युत ऋणात्मक है, फिर भी HF ही अकेला दुर्बल अम्ल है।</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>H–X बंध एन्थैल्पी (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>जल में</th>${M.HX.map(([, , k]) => `<td>${k ? `दुर्बल, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>ऑक्सोअम्ल</b>, जिनमें H किसी O पर होता है। अधिक विद्युत ऋणात्मक केंद्रीय परमाणु O–H बंध से इलेक्ट्रॉन घनत्व खींच लेता है और पीछे बचे ऋणात्मक आवेश को स्थिर करता है:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>X की विद्युत ऋणात्मकता</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>केंद्रीय परमाणु पर अधिक O परमाणु होने से भी यही प्रभाव और अधिक प्रबलता से होता है। आकृति में प्रत्येक अम्ल अपना प्रोटॉन (लाल) त्यागता है, और नीले बादल दिखाते हैं कि संयुग्मी क्षारक का ऋणात्मक आवेश कहाँ है: ClO<sup>−</sup> में एक O पर, ClO<sub>2</sub><sup>−</sup> में दो पर और ClO<sub>3</sub><sup>−</sup> में तीन पर बँटा हुआ। अनुनाद से फैला हुआ आवेश अधिक स्थायी होता है, इसलिए HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) दुर्बल है, HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) कहीं अधिक प्रबल है, और HClO<sub>3</sub> तथा HClO<sub>4</sub> प्रबल हैं।</p>
      <p><b>कार्बोक्सिलिक अम्ल।</b> ऐसीटिक अम्ल (p<i>K</i><sub>a</sub> ${PKA}) एथेनॉल (p<i>K</i><sub>a</sub> लगभग 16) से कहीं प्रबल अम्ल है, जबकि दोनों O–H से H त्यागते हैं: ऐसीटेट का आवेश अनुनाद द्वारा दो O परमाणुओं में बँटा होता है, जबकि एथॉक्साइड का आवेश एक पर रहता है।</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl, HClO₂ और HClO₃ प्रोटॉन खोते हैं",
  },
  {
    kicker: '8.7', title: "pH और pKa", sub: "कौन-सा रूप प्रबल होता है",
    body: `
      <p class="lede">किसी विलयन के pH की तुलना उसमें मौजूद अम्ल के p<i>K</i><sub>a</sub> से कीजिए, तो पता चल जाता है कि अम्ल का कौन-सा रूप बहुमत में है।</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: अधिकांश प्रोटॉनित</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: अधिकांश अप्रोटॉनित</td></tr>
      </table>
      <p>p<i>K</i><sub>a</sub> से pH में प्रत्येक एक इकाई का अंतर [A<sup>−</sup>]/[HA] में 10 गुना और बदलाव लाता है। ऐसीटिक अम्ल (p<i>K</i><sub>a</sub> ${PKA}) के लिए pH ${f(M.PKA - 1)} पर अम्ल रूप ${f(100 * M.fracHA(M.PKA - 1), 0)}% होता है; pH ${f(M.PKA + 1)} पर ${f(100 * M.fracHA(M.PKA + 1), 0)}%।</p>
      <p>आकृति में लाल रेखा pH को बदलती है। काला वक्र ऐसीटिक अम्ल के अभी भी प्रोटॉनित रहे अंश को दिखाता है, नीला वक्र ऐसीटेट के रूप में अंश को; ये p<i>K</i><sub>a</sub> पर कटते हैं। बीस अणुओं वाली ट्रे गिनती रखती है।</p>
      <p><b>सूचक।</b> अम्ल–क्षार सूचक एक दुर्बल अम्ल HIn होता है, जिसके दोनों रूपों के रंग अलग होते हैं। यह सूचक के p<i>K</i><sub>a</sub> ± 1 के आसपास रंग बदलता है। अनुमापन के लिए ऐसा सूचक चुनिए जिसके परास में तुल्यता बिंदु का pH आता हो:</p>
      <table class="data">
        <tr><th>सूचक</th><th>जिस pH पर रंग बदलता है</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>NaOH से ऐसीटिक अम्ल का अनुमापन (तुल्यता pH ${f(M.PH_EQ)} पर) करने के लिए फ़ीनॉल्फ्थेलीन चाहिए; मेथिल रेड तुल्यता बिंदु से बहुत पहले ही रंग बदल देगा।</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "pH के सापेक्ष ऐसीटिक अम्ल और ऐसीटेट",
  },
  {
    kicker: '8.8', title: "बफ़र", sub: "pH को स्थिर रखना",
    body: `
      <p class="lede"><b>बफ़र</b> में एक दुर्बल अम्ल और उसका संयुग्मी क्षारक, दोनों बड़ी मात्रा में होते हैं। थोड़ा प्रबल अम्ल या क्षार मिलाने पर इसका pH मुश्किल से बदलता है।</p>
      <p>दोनों साझेदार एक-एक प्रकार के घुसपैठिए को सँभालते हैं, और प्रबल अम्ल या क्षार को दुर्बल में बदल देते हैं:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>जार का आयतन ${M.BUF.V.toFixed(2)} L है और उसमें प्रत्येक के ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol हैं; बनाया गया प्रत्येक अणु ${M.BUF.mol.toFixed(3)} mol दर्शाता है, और प्रत्येक नीला बादल एक ऐसीटेट को दर्शाता है। तीन H<sub>3</sub>O<sup>+</sup> गिरते हैं और सोख लिए जाते हैं; फिर तीन OH<sup>−</sup>।</p>
      <table class="data">
        <tr><th>1.00 L में मिलाएँ</th><th>बफ़र</th><th>शुद्ध जल</th></tr>
        <tr><td>कुछ नहीं</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>HCl के साथ ऐसीटेट घटकर ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol रह जाता है और ऐसीटिक अम्ल बढ़कर ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol हो जाता है। मिलाया गया अम्ल अब दुर्बल अम्ल है, जो मुश्किल से आयनित होता है, और साझेदारों का अनुपात लगभग नहीं बदला है, इसलिए pH केवल ${f(M.PKA - M.BUF_ACID)} घटता है। जल में वही अम्ल pH को पाँच इकाई घटा देता है।</p>
      <p>प्रबल अम्ल और उसका लवण, जैसे HCl के साथ NaCl, बफ़र नहीं है: Cl<sup>−</sup> इतना दुर्बल क्षारक है कि H<sub>3</sub>O<sup>+</sup> को सोख नहीं सकता।</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "बफ़र अम्ल और क्षार को सोख लेता है",
  },
  {
    kicker: '8.9', title: "हेंडरसन–हैसलबाख समीकरण", sub: "अनुपात से pH",
    body: `
      <p class="lede"><i>K</i><sub>a</sub> व्यंजक के दोनों पक्षों का −log लीजिए और pH के लिए हल कीजिए:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>बफ़र का pH उसके साझेदारों के <i>अनुपात</i> से तय होता है। बराबर मात्राएँ हों तो pH = p<i>K</i><sub>a</sub>; अम्ल से दस गुना क्षारक हो तो p<i>K</i><sub>a</sub> + 1; दसवाँ भाग हो तो p<i>K</i><sub>a</sub> − 1। आकृति में अनुपात बदलता है और बिंदु p<i>K</i><sub>a</sub> से गुज़रती ढाल 1 वाली रेखा पर ऊपर-नीचे खिसकता है।</p>
      <p>प्रबल अम्ल या क्षार मिलाने पर होने वाली किसी भी अभिक्रिया के बाद की मात्राओं का उपयोग कीजिए। दोनों साझेदार एक ही आयतन में हैं, इसलिए मोलों का अनुपात मोलरता के अनुपात जितना ही काम करता है।</p>
      <p><b>उदाहरण।</b> ${EX9A()} </p>
      <p><b>बफ़र बनाना।</b> ऐसीटिक अम्ल और सोडियम ऐसीटेट से pH ${M.EX9.target.toFixed(2)} के लिए:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>ऐसा अम्ल चुनिए जिसका p<i>K</i><sub>a</sub> वांछित pH के लगभग 1 के भीतर हो। बफ़र को जल से तनु करने पर अनुपात, और इसलिए pH, नहीं बदलता।</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "साझेदारों के अनुपात के सापेक्ष pH",
  },
  {
    kicker: '8.10', title: "बफ़र क्षमता", sub: "बफ़र कितना सह सकता है",
    body: `
      <p class="lede"><b>बफ़र क्षमता</b> यह है कि pH में तीव्र परिवर्तन होने से पहले बफ़र कितना प्रबल अम्ल या क्षार सह सकता है। यह दोनों साझेदारों की मात्रा के साथ बढ़ती है।</p>
      <p>आकृति के दोनों बफ़रों का pH समान, ${PKA}, है, क्योंकि प्रत्येक में ${HA} और ${AC} की मात्राएँ बराबर हैं। एक में प्रत्येक साझेदार ${M.CAP.lo.toFixed(3)} M है, दूसरे में ${M.CAP.hi.toFixed(2)} M। दोनों में HCl डाला जाता है। प्रत्येक H<sub>3</sub>O<sup>+</sup> एक ऐसीटेट को खर्च कर देता है; ऐसीटेट समाप्त होने पर अगले अम्ल के पास अभिक्रिया करने को कुछ नहीं बचता और pH तेज़ी से गिरता है। तनु बफ़र प्रति लीटर ${M.CAP.lo.toFixed(3)} mol पर समाप्त हो जाता है, सांद्र बफ़र ${M.CAP.hi.toFixed(2)} पर।</p>
      <table class="data">
        <tr><th>प्रति लीटर ${M.CAP.ex.toFixed(3)} mol HCl के बाद</th><th>pH</th></tr>
        <tr><td>${M.CAP.lo.toFixed(3)} M बफ़र</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>${M.CAP.hi.toFixed(2)} M बफ़र</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>शुद्ध जल</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>अनुपात भी मायने रखता है। बफ़र की अम्ल के प्रति क्षमता उसमें A<sup>−</sup> की मात्रा है; क्षार के प्रति क्षमता HA की मात्रा है। बराबर मात्राओं पर यह दोनों का समान रूप से प्रतिरोध करता है; HA से अधिक A<sup>−</sup> होने पर यह क्षार से अधिक अम्ल सह लेता है।</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "दो बफ़र, समान pH, दस गुने के अंतर पर",
  },
  {
    kicker: '8.11', title: "pH और विलेयता", sub: "अम्ल दुर्बल क्षारों के लवण घोल देता है",
    body: `
      <p class="lede">जिस लवण का ऋणायन दुर्बल क्षारक होता है, वह pH घटने पर बेहतर घुलता है।</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> दुर्बल अम्ल HF का संयुग्मी क्षारक है। अम्ल में H<sub>3</sub>O<sup>+</sup> F<sup>−</sup> को HF के रूप में विलयन से बाहर कर देता है। इससे [F<sup>−</sup>] घटता है, इसलिए <i>Q</i>, <i>K</i><sub>sp</sub> से नीचे आ जाता है और अधिक ठोस घुल जाता है (ला शातेलिए)। आकृति में, उदासीन जल में क्रिस्टल कभी-कभी एक आयन खोता है और उसे वापस ले लेता है; अम्ल में, निकलने वाला प्रत्येक F<sup>−</sup> HF के रूप में पकड़ लिया जाता है और क्रिस्टल घुल जाता है।</p>
      <table class="data">
        <tr><th>अम्ल में अधिक विलेय</th><td>क्षारीय ऋणायनों के लवण: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>pH से अप्रभावित</th><td>प्रबल अम्लों के संयुग्मी क्षारकों के लवण: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>यही तर्क उलटी दिशा में भी चलता है: pH बढ़ाने से OH<sup>−</sup>, एक उभयनिष्ठ आयन, जुड़ता है और Mg(OH)<sub>2</sub> कम विलेय हो जाता है। यहाँ परिवर्तन की दिशा मायने रखती है; किसी दिए गए pH पर विलेयता की गणना की आवश्यकता नहीं है।</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "उदासीन जल और अम्ल में CaF₂",
  },
];
function EX9A() {
  return `एक बफ़र में ${M.EX9.A.toFixed(2)} M CH<sub>3</sub>COONa और ${M.EX9.HA.toFixed(2)} M ${HA} है: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}।`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `ब्यूरेट अनुमापक का मापा हुआ आयतन देता है। इसमें ${T.Cb.toFixed(3)} M NaOH है; मिलाया गया आयतन पैमाने से पढ़ा जाता है।`, facts: s => [["NaOH मिलाया गया", `${M.titrV(s).toFixed(1)} mL`], ["मिलाए गए OH⁻ के mol", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL, ${T.Ca.toFixed(3)} M ऐसीटिक अम्ल (${(T.Ca * T.Va).toFixed(2)} mmol) में फ़ीनॉल्फ्थेलीन की एक बूँद, जो pH ${T.ind} से ऊपर गुलाबी हो जाती है।`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["शेष CH₃COOH", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["बना CH₃COO⁻", `${Math.min(nA, nB).toFixed(2)} mmol`], ["आधिक्य OH⁻", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "अनुमापन वक्र: बफ़र क्षेत्र में धीमी वृद्धि, तुल्यता बिंदु पर तीव्र उछाल, फिर आधिक्य क्षारक की धीमी वृद्धि।", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "तुल्यता के आधे रास्ते पर आधा अम्ल ऐसीटेट बन चुका होता है: [HA] = [A⁻], इसलिए pH = pKa। इसी तरह वक्र से pKa पढ़ा जाता है।", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "तुल्यता पर सारा अम्ल अभिक्रिया कर चुका होता है। केवल ऐसीटेट, एक दुर्बल क्षारक, बचता है, इसलिए pH 7 से ऊपर होता है।", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "द्रव जल। 25 °C पर किसी भी क्षण लगभग एक अरब में केवल दो अणु आयनित होते हैं।", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "स्वतः आयनन: एक जल अणु दूसरे को प्रोटॉन (लाल) देता है, जिससे H₃O⁺ और OH⁻ बनते हैं। इसकी उलटी क्रिया, उदासीनीकरण, साम्य पर उतनी ही बार होती है।", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "25 °C पर pH और pOH: विलयन कोई भी हो, pH + pOH = 14.00, क्योंकि [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴।", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "प्रबल अम्ल पूरी तरह आयनित होता है: जार में H₃O⁺ और Cl⁻ हैं, HCl के कोई अणु नहीं।", facts: () => [["[HCl] औपचारिक", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "दुर्बल अम्ल थोड़ा ही आयनित होता है; अणु टूटते और फिर जुड़ते रहते हैं, यह एक साम्य है। नीला बादल एसीटेट आयन को दिखाता है, जब तक वह मौजूद है।", facts: s => [["अभी आयनित", `${M.ionizedNow(s)} of ${M.ION.n}`], ["औसतन", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "एसिटिक अम्ल, CH₃COOH, अपने O–H का H हाइड्रॉक्साइड को दे देता है और एसीटेट, CH₃COO⁻, बन जाता है, जो उसका संयुग्मी क्षार है। आवेश दोनों O परमाणुओं में बँटा रहता है।", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "हाइड्रॉक्साइड, एक प्रबल क्षार, प्रोटॉन ले लेता है और जल बन जाता है, जो उसका संयुग्मी अम्ल है।", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "प्रोटॉन, H⁺। यह अम्ल से क्षार के पास जाता है; ब्रोन्स्टेड–लोरी अभिक्रिया में और कुछ साथी नहीं बदलता।", facts: () => [['acid', "H⁺ देता है"], ['base', "H⁺ लेता है"]] },
  hocl: { text: "हाइपोक्लोरस अम्ल। H के निकलने के बाद ClO⁻ का ऋणावेश एक O पर रहता है: यह दुर्बल अम्ल है।", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["Cl पर O परमाणु", '1']] },
  hclo2: { text: "क्लोरस अम्ल। ClO₂⁻ का आवेश अनुनाद के कारण दो O परमाणुओं में बँटा होता है: यह कहीं अधिक प्रबल अम्ल है।", facts: () => [["Ka", '1.1 × 10⁻²'], ["Cl पर O परमाणु", '2']] },
  hclo3: { text: "क्लोरिक अम्ल। ClO₃⁻ का आवेश तीन O परमाणुओं में फैला होता है: यह प्रबल अम्ल है।", facts: () => [["Ka", "बड़ा (प्रबल)"], ["Cl पर O परमाणु", '3']] },
  fractions: { text: "pH के सापेक्ष एसिटिक अम्ल का प्रत्येक रूप में अंश। जहाँ pH = pKa है, वहाँ दोनों बराबर होते हैं।", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "चुने गए pH पर एसिटिक अम्ल के बीस अणु: कितने अपना प्रोटॉन रखे हुए हैं।", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `20 में से ${Math.round(20 * M.fracHA(pH))}`]]; } },
  buffer: { text: "एसिटिक अम्ल–एसीटेट बफ़र। एसीटेट (नीले बादल) मिलाए गए H₃O⁺ को ले लेता है; एसिटिक अम्ल मिलाए गए OH⁻ को प्रोटॉन देता है।", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "पहले प्रबल अम्ल, फिर प्रबल क्षार, एक बार में 0.010 mol। प्रत्येक जल और बफ़र के एक दुर्बल साथी में बदल जाता है।", facts: s => [["कुल मिलाकर ग्रहण किए गए प्रोटॉन", `${M.bufNet(s)}`]] },
  gauge: { text: "बफ़र का pH (लाल) और उतने ही मिलावट वाले शुद्ध जल का pH (धूसर), साथ-साथ।", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]): pKa से गुज़रती, ढाल 1 वाली सीधी रेखा।", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["लघुगणकीय अनुपात", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "एसिटिक अम्ल (धूसर) और एसीटेट (नीला) की सांद्रताएँ, जिनका योग हमेशा 0.20 M रहता है।", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "प्रत्येक साथी 0.050 M वाला बफ़र। यह pH 4.74 के पास तब तक टिकता है जब तक प्रति लीटर 0.050 mol एसीटेट समाप्त नहीं हो जाता।", facts: s => { const x = M.capX(s); return [["मिलाया गया HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "प्रत्येक साथी 0.50 M वाला बफ़र: वही pH, दस गुना क्षमता।", facts: s => { const x = M.capX(s); return [["मिलाया गया HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "प्रत्येक बफ़र में बचा एसीटेट। अम्ल के लिए क्षमता यही मात्रा है: शून्य होते ही बफ़र समाप्त हो जाता है।", facts: s => { const x = M.capX(s); return [["0.050 M बफर", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["0.50 M बफर", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "उदासीन जल में CaF₂: कुछ आयन क्रिस्टल से निकलते हैं और लौट आते हैं। विघटन और अवक्षेपण संतुलित रहते हैं और बहुत कम घुलता है।", facts: () => [['pH', '7']] },
  acid: { text: "अम्ल में CaF₂: निकलने वाला प्रत्येक F⁻ H₃O⁺ से मिलकर HF बन जाता है, इसलिए वह लौट नहीं सकता और क्रिस्टल घुलता रहता है।", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
