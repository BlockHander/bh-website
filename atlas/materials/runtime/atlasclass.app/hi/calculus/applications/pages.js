// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "समाकलन के अनुप्रयोग", sub: "टुकड़ों को जोड़ना",
    body: `
      <p class="lede">एक निश्चित समाकल पतले कतरों को जोड़ता है। कतरा क्या है, यह बदल दीजिए, तो वही समाकल औसत, कुल परिवर्तन, क्षेत्रफल, आयतन या लंबाई नापता है।</p>
      <p>आकृति ${tex.inline(String.raw`y = \sqrt{x}`)} और ${tex.inline(String.raw`y = x/2`)} के बीच के क्षेत्र को रेखा <i>y</i> = −1 के चारों ओर घुमाती है। ठोस का हर कतरा एक <b>वॉशर</b> है, यानी छेद वाली चकती, जिसकी मोटाई ${tex.inline('dx')} है, बाहरी त्रिज्या ${tex.inline(String.raw`R = \sqrt{x} + 1`)} और भीतरी त्रिज्या ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)} है। सबको जोड़िए:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>इस अध्याय का हर पृष्ठ यही तीन चरण दोहराता है:</p>
      <ul class="rules">
        <li>एक कतरा खींचिए, और उसका आकार <i>x</i> (या <i>y</i>) के पदों में लिखिए</li>
        <li>पता कीजिए कि कतरे कहाँ से शुरू और कहाँ खत्म होते हैं</li>
        <li>उस परास पर एक कतरे के आकार का समाकलन कीजिए</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "एक क्षेत्र जो ठोस बन गया",
  },
  {
    kicker: '8.1', title: "औसत मान", sub: "समान क्षेत्रफल वाली ऊँचाई",
    body: `
      <p class="lede"><i>f</i> का [<i>a</i>, <i>b</i>] पर <b>औसत मान</b> उस आयत की ऊँचाई है जो [<i>a</i>, <i>b</i>] पर बना है और जिसका क्षेत्रफल <i>f</i> के नीचे के क्षेत्र के बराबर है:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>[0, 3] पर ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)} के लिए: ${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}, इसलिए ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}।</p>
      <p>कारण: <i>f</i> को <i>n</i> बराबर टुकड़ों के मध्य पर लीजिए और औसत निकालिए। यह माध्य रीमान योग को <i>b</i> − <i>a</i> से भाग देने पर मिलता है, इसलिए यह समाकल सूत्र की ओर जाता है:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>माध्य</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>चूँकि <i>f</i> संतत है, वह कहीं न कहीं अपने औसत मान तक पहुँचता है (समाकलों के लिए माध्य मान प्रमेय): ${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} पर ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}। इसे औसत <i>परिवर्तन दर</i> ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)} से न मिलाइए।</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "अधिकाधिक प्रतिदर्शों का औसत",
  },
  {
    kicker: '8.2', title: "रेखा के अनुदिश गति", sub: "विस्थापन और कुल दूरी",
    body: `
      <p class="lede">स्थिति में परिवर्तन पाने के लिए वेग का समाकलन कीजिए। तय की गई दूरी पाने के लिए चाल, |<i>v</i>|, का समाकलन कीजिए।</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>एक कण का 0 ≤ <i>t</i> ≤ 4 पर ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s है, और वह <i>x</i> = 0 से शुरू होता है। यह <i>t</i> = 1 और <i>t</i> = 3 पर शून्य है, जहाँ कण पलट जाता है। वहीं बाँट दीजिए:</p>
      <table class="data">
        <tr><th>अंतराल</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>गति</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>विस्थापन</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m: पीछे की ओर का हिस्सा आगे के एक हिस्से को काट देता है। <b>दूरी</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m: हर हिस्सा गिना जाता है। कण <i>x</i> = ${f(M.px(4))} पर रुकता है।</p>
      <p>यही बात एक स्तर नीचे भी लागू होती है: ${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}।</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "v(t) के नीचे चिह्नित क्षेत्रफल",
  },
  {
    kicker: '8.3', title: "संदर्भ में संचयन", sub: "अंदर आने की दर, बाहर जाने की दर",
    body: `
      <p class="lede">ऐसी राशि जो ज्ञात मान से शुरू होती है और ज्ञात दर से बदलती है: शुरुआती मान जमा दर का समाकल।</p>
      <p><i>t</i> = 0 पर एक टंकी में ${M.TK.A0} L पानी है। पानी ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} की दर से आता है और ${tex.inline(String.raw`D(t) = 1 + t`)} की दर से निकलता है, दोनों लीटर प्रति मिनट में, 0 ≤ <i>t</i> ≤ ${M.TK.T} के लिए।</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>मात्रक जाँच: L/min × min = L। <i>t</i> = ${M.TK.T} पर: ${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L।</p>
      <p><b>टंकी सबसे भरी कब होती है?</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)}, जो <i>t</i> = ${M.TK_TMAX} पर शून्य होता है और + से − में बदलता है। सिरों से तुलना कीजिए:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>नीला क्षेत्र (आवक जावक से ज़्यादा) पानी जोड़ता है; लाल क्षेत्र उसे घटाता है।</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "भरती और खाली होती टंकी",
  },
  {
    kicker: '8.4', title: "वक्रों के बीच का क्षेत्रफल", sub: "ऊपर का घटा नीचे, x में",
    body: `
      <p class="lede">क्षेत्र को ऊर्ध्वाधर पट्टियों में काटिए। हर पट्टी की ऊँचाई (ऊपर − नीचे) और चौड़ाई ${tex.inline('dx')} है; उन्हें जोड़िए।</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} और ${tex.inline(String.raw`y = x^2`)} वहाँ मिलते हैं जहाँ ${tex.inline(String.raw`4x - x^2 = x^2`)}: <i>x</i> = 0 और <i>x</i> = 2 पर। इनके बीच <i>x</i> = 1 लेकर जाँचिए: 3 बनाम 1, इसलिए ${tex.inline(String.raw`4x - x^2`)} ऊपर है।</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>ऊपर में से नीचे घटाने पर कभी ऋणात्मक नहीं आता, इसलिए क्षेत्रफल भी ऋणात्मक नहीं होता, चाहे क्षेत्र <i>x</i>-अक्ष के नीचे ही क्यों न जाए। सीमाएँ वहाँ से आती हैं जहाँ वक्र मिलते हैं, वहाँ से नहीं जहाँ वे अक्ष को काटते हैं।</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "सरकती हुई पट्टी",
  },
  {
    kicker: '8.5', title: "y में क्षेत्रफल", sub: "दायाँ घटा बायाँ",
    body: `
      <p class="lede">जब वक्र <i>y</i> के पदों में <i>x</i> के रूप में दिए हों, तो क्षैतिज कतरे काटिए: लंबाई (दाएँ − बाएँ), मोटाई ${tex.inline('dy')}।</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} और ${tex.inline(String.raw`x = y + 2`)} वहाँ मिलते हैं जहाँ ${tex.inline(String.raw`y^2 = y + 2`)}: <i>y</i> = −1 और <i>y</i> = 2 पर। रेखा दाईं ओर है।</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p><i>x</i> में इसके लिए दो समाकल लगते हैं, क्योंकि निचला किनारा <i>x</i> = 1 पर बदलता है (${tex.inline(String.raw`-\sqrt{x}`)} से रेखा तक):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>वही चर चुनिए जिसकी पट्टियाँ हमेशा दो समान वक्रों के बीच चलती हों।</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "y में पट्टियाँ",
  },
  {
    kicker: '8.6', title: "दो से अधिक कटान बिंदु", sub: "जहाँ वक्र कटते हैं वहाँ बाँटिए",
    body: `
      <p class="lede">यदि वक्र अंतराल के भीतर एक-दूसरे को काटते हैं, तो वहाँ ऊपर और नीचे की भूमिका बदल जाती है। हर कटान बिंदु पर बाँटिए, या |<i>f</i> − <i>g</i>| का समाकलन कीजिए।</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} और ${tex.inline(String.raw`g(x) = x`)} वहाँ मिलते हैं जहाँ ${tex.inline(String.raw`x^3 - 4x = 0`)}: <i>x</i> = −2, 0, 2। [−2, 0] पर <i>f</i> ऊपर है (<i>x</i> = −1 पर: 2 बनाम −1); [0, 2] पर <i>g</i> ऊपर है।</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>बिना बाँटे, दोनों टुकड़े एक-दूसरे को काट देते हैं:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>कैलकुलेटर पर निरपेक्ष मान का समाकलन कीजिए; हाथ से करते समय पहले हर कटान बिंदु ढूँढिए।</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "दो टुकड़े जो एक-दूसरे को निरस्त करते हैं",
  },
  {
    kicker: '8.7', title: "अनुप्रस्थ काट: वर्ग और आयत", sub: "आधार पर खड़ी पट्टिकाएँ",
    body: `
      <p class="lede">जिस ठोस के कतरों का क्षेत्रफल <i>A</i>(<i>x</i>) ज्ञात हो, उसका आयतन ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)} होता है: हर पट्टी क्षेत्रफल × मोटाई है।</p>
      <p>आधार ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)} के नीचे और <i>x</i>-अक्ष के ऊपर का क्षेत्र है। <i>x</i>-अक्ष के लंबवत कतरे आधार पर खड़े <b>वर्ग</b> हैं, इसलिए हर भुजा वहाँ आधार की चौड़ाई है, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}।</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>उन <b>आयतों</b> के लिए जिनकी ऊँचाई आधार की आधी है, ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} और ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}।</p>
      <p>भुजा आधार के आर-पार की दूरी (ऊपर − नीचे) है, फर्श से ऊपर की कोई ऊँचाई नहीं।</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "आधार पर वर्गाकार पट्टिकाएँ",
  },
  {
    kicker: '8.8', title: "अनुप्रस्थ काट: त्रिभुज और अर्धवृत्त", sub: "वही आधार, अन्य आकार",
    body: `
      <p class="lede">केवल क्षेत्रफल का सूत्र बदलता है। उसे आधार के आर-पार की भुजा <i>s</i>(<i>x</i>) के पदों में लिखिए, फिर समाकलन कीजिए।</p>
      <table class="data">
        <tr><th>अनुप्रस्थ काट</th><th>क्षेत्रफल</th><th>इस आधार पर <i>V</i></th></tr>
        ${row("वर्ग, भुजा <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("समबाहु त्रिभुज, भुजा <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("समद्विबाहु समकोण त्रिभुज, भुजा <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("अर्धवृत्त, व्यास <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>आधार वही है जो पहले था, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}, इसलिए हर आयतन गुणक गुणा ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)} है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>व्यास <i>s</i> वाले अर्धवृत्त की त्रिज्या <i>s</i>/2 है, इसलिए उसका क्षेत्रफल ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)} है। <i>s</i> को त्रिज्या मान लेना आम चूक है।</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "त्रिभुज और अर्धवृत्त",
  },
  {
    kicker: '8.9', title: "चक्रिका विधि", sub: "क्षेत्र को अक्ष के परितः घुमाना",
    body: `
      <p class="lede">किसी क्षेत्र को ऐसी अक्ष के चारों ओर घुमाइए जिसे वह अपनी पूरी लंबाई में छूता हो। अक्ष के लंबवत हर कतरा क्षेत्रफल ${tex.inline(String.raw`\pi R^2`)} वाली एक <b>चकती</b> है।</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4, के नीचे के क्षेत्र को <i>x</i>-अक्ष के चारों ओर घुमाने पर: <i>x</i> पर त्रिज्या वक्र की ऊँचाई है, ${tex.inline(String.raw`R = \sqrt{x}`)}।</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b><i>y</i>-अक्ष के चारों ओर</b>, क्षैतिज कतरे काटिए और <i>y</i> में समाकलन कीजिए। ${tex.inline(String.raw`x = y^2`)} और <i>y</i>-अक्ष के बीच का क्षेत्र, 0 ≤ <i>y</i> ≤ 2, त्रिज्या ${tex.inline('y^2')} वाली चकतियाँ देता है: ${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}।</p>
      <p>कतरे हमेशा अक्ष के लंबवत होते हैं, इसलिए आप अक्ष के अनुदिश समाकलन करते हैं।</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "x-अक्ष के परितः चक्रिकाएँ",
  },
  {
    kicker: '8.10', title: "अन्य अक्षों के परितः चक्रिकाएँ", sub: "त्रिज्या अक्ष से दूरी है",
    body: `
      <p class="lede">किसी भी अक्ष के लिए त्रिज्या अक्ष से वक्र तक की दूरी होती है: रेखा <i>y</i> = <i>k</i> के लिए ${tex.inline(String.raw`|f(x) - k|`)}, <i>x</i> = <i>h</i> के लिए ${tex.inline(String.raw`|h - x(y)|`)}।</p>
      <p>इसी क्षेत्र को (${tex.inline(String.raw`y = \sqrt{x}`)} के नीचे, 0 ≤ <i>x</i> ≤ 4) ऊर्ध्वाधर रेखा <i>x</i> = 4 के परितः घुमाइए। कट क्षैतिज हैं, इसलिए <i>y</i> में 0 से 2 तक समाकलन कीजिए। ऊँचाई <i>y</i> पर क्षेत्र वक्र ${tex.inline(String.raw`x = y^2`)} से अक्ष <i>x</i> = 4 तक फैला है:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>क्षेत्र अपने पूरे किनारे (<i>x</i> = 4, 0 ≤ <i>y</i> ≤ 2) पर अक्ष को छूता है, इसलिए कोई छेद नहीं है: वॉशर नहीं, डिस्क।</p>
      <p>त्रिज्या को (दूर वाली) − (पास वाली) लिखिए ताकि वह धनात्मक आए; वर्ग करने से चिह्न की भूल छिप जाती है, पर गलत दूरी नहीं छिपती।</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "x = 4 के परितः चक्रिकाएँ",
  },
  {
    kicker: '8.11', title: "वॉशर विधि", sub: "छेद वाली चक्रिका",
    body: `
      <p class="lede">जब क्षेत्र अक्ष को नहीं छूता, तो हर कट एक <b>वॉशर</b> होता है: बाहरी डिस्क में से भीतरी डिस्क घटाई हुई।</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = \sqrt{x}`)} और ${tex.inline(String.raw`y = x/2`)} के बीच का क्षेत्र (वे <i>x</i> = 0 और 4 पर मिलते हैं), <i>x</i>-अक्ष के परितः। बाहरी त्रिज्या दूर वाला वक्र ${tex.inline(String.raw`R = \sqrt{x}`)} है; भीतरी पास वाला ${tex.inline(String.raw`r = x/2`)} है।</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>पहले हर त्रिज्या का वर्ग कीजिए, फिर घटाइए। ${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} से ${f(M.WX.minusSquared)} मिलता है, जो एक अलग ठोस का आयतन है।</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "x-अक्ष के परितः वॉशर",
  },
  {
    kicker: '8.12', title: "अन्य अक्षों के परितः वॉशर", sub: "हर त्रिज्या अक्ष से मापिए",
    body: `
      <p class="lede">दोनों त्रिज्याएँ दिए गए अक्ष से नापिए, <i>x</i>-अक्ष से नहीं।</p>
      <p>वही क्षेत्र, <i>y</i> = −1 के परितः घुमाया गया। रेखा क्षेत्र के नीचे है, इसलिए हर ऊँचाई में 1 जोड़िए:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p><i>x</i>-अक्ष के परितः वॉशर आयतन का दोगुना: छेद और वलय दोनों बढ़ गए।</p>
      <p>क्षेत्र के ऊपर <i>y</i> = 2 के परितः भूमिकाएँ बदल जाती हैं। रेखा <i>y</i> = <i>x</i>/2 अब अधिक दूर है: ${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}, ${tex.inline(String.raw`r = 2 - \sqrt{x}`)} और ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}।</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "y = −1 के परितः वॉशर",
  },
  {
    kicker: "8.13 · BC", title: "चाप की लंबाई", sub: "और तय की गई दूरी",
    body: `
      <p class="lede">वक्र का छोटा टुकड़ा लगभग सीधा होता है: ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}। टुकड़ों को जोड़िए:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>[0, 3] पर ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)} के लिए, ${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>नीचे से जीवाएँ: हर बहुभुज वक्र से छोटा है, और उसके पास आता जाता है।</p>
      <table class="data"><tr><th>जीवाएँ</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>लंबाई</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>${tex.inline(String.raw`(x(t), y(t))`)} पर एक कण ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)} चलता है, जो उसकी चाल का समाकल है। <i>x</i> = <i>t</i> के साथ, ${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)}, चाल ${tex.inline(String.raw`\sqrt{1 + t}`)} है और वह <i>t</i> = 3 तक वही ${g(M.AL.len)} चलता है।</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "वक्र के पास आती जीवाएँ",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "औसत निकाला जा रहा फलन, और [0, 3] पर उसके नीचे का क्षेत्रफल, 7.5।", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f को n बराबर टुकड़ों के मध्य बिंदुओं पर लिया गया। उनका माध्य (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx है: चौड़ाई पर एक रीमान योग।", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["प्रतिदर्शों का माध्य", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "लाल रेखा नमूनों का माध्य है; वह औसत मान 2.5 पर टिकती है। बिंदु वह जगह है जहाँ f उसे छूता है, x = c।", facts: s => [["अभी का माध्य", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3: t = 1 से पहले और t = 3 के बाद धनात्मक (आगे गति), बीच में ऋणात्मक।", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "अक्ष के ऊपर का क्षेत्रफल आगे की गति गिनता है, नीचे का पीछे की। चिह्न सहित जोड़ने पर विस्थापन मिलता है; सबको धनात्मक गिनने पर दूरी।", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "कण की स्थिति x(0) और अब तक के चिह्नित क्षेत्रफल का योग है। वह वहाँ मुड़ता है जहाँ v = 0।", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "लीटर प्रति मिनट में दो दरें। जहाँ वे कटती हैं (t = 4), मात्रा बढ़ना बंद करके घटने लगती है।", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "वक्रों के बीच का क्षेत्रफल पानी में शुद्ध परिवर्तन है: नीला जहाँ R > D (वृद्धि), लाल जहाँ D > R (हानि)।", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "मात्रा = आरंभिक मात्रा + शुद्ध परिवर्तन। t = 4 पर सबसे भरा, जहाँ R − D धनात्मक से ऋणात्मक होता है।", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `t = 4 पर ${f(M.TK_MAX, 2)} L`]]; } },
  axCurves: { text: "ऊपर y = 4x − x², नीचे y = x²। वे x = 0 और x = 2 पर मिलते हैं, जो सीमाएँ हैं।", facts: () => [['meet', "x = 0, 2"], ["ऊपर − नीचे", "4x − 2x²"]] },
  axRegion: { text: "अब तक का क्षेत्रफल 0 से x तक (ऊपर − नीचे) का समाकल है।", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["अब तक का क्षेत्रफल", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "एक ऊर्ध्वाधर पट्टी: ऊँचाई ऊपर − नीचे, चौड़ाई dx। उसका क्षेत्रफल (f − g) dx है।", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² दाईं ओर खुलता है; रेखा x = y + 2 y = −1 और y = 2 के बीच उसके दाईं ओर है।", facts: () => [['meet', '(1, −1), (4, 2)'], ["दायाँ − बायाँ", "y + 2 − y²"]] },
  ayRegion: { text: "y में जोड़ने पर एक समाकल काफ़ी है। x में जोड़ने पर दो चाहिए, x = 1 पर बाँटकर।", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["अब तक का क्षेत्रफल", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "एक क्षैतिज पट्टी: लंबाई दायाँ − बायाँ, मोटाई dy।", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x और g(x) = x तीन बार कटते हैं: x = −2, 0, 2।", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "लाल: f ऊपर। नीला: g ऊपर। f − g का चिह्नित समाकल नीले को ऋणात्मक गिनता है, इसलिए दोनों कट जाते हैं।", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["अब तक ∫(f − g) dx", f(M.mxSigned(x))], ["अब तक ∫|f − g| dx", f(M.mxAbs(x))]]; } },
  mStrip: { text: "पट्टी हमेशा निचले वक्र से ऊपरी वक्र तक जाती है, चाहे वह कोई भी हो।", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["ऊपर", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "आधार फर्श पर है: y = 2 − x²/2 और x-अक्ष के बीच का क्षेत्र। x पर उसकी चौड़ाई वहाँ के वर्ग की भुजा है।", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 से 2"]] },
  sqSlabs: { text: "मोटाई dx और आयतन s² dx की परतें। सीमा में उनका योग समाकल है।", facts: () => [["दिखाई गई पट्टिकाएँ", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "x पर अनुप्रस्थ काट: भुजा s(x) का वर्ग।", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "आधार पर खड़े समबाहु त्रिभुज: क्षेत्रफल (√3/4)s²।", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "आधार पर खड़े अर्धवृत्त, व्यास s: त्रिज्या s/2, क्षेत्रफल (π/8)s²।", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "उसी x पर वही चौड़ाई s(x), उस पर दो अलग आकृतियाँ।", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "क्षेत्र x-अक्ष के परितः पूरा घुमाया गया। उसका आयतन π∫R² dx है, R = √x के साथ।", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "0 से 4 तक y = √x के नीचे का क्षेत्र। वह पूरी लंबाई में अक्ष को छूता है, इसलिए कट पूरी डिस्क हैं।", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "x पर एक डिस्क: त्रिज्या √x, क्षेत्रफल πx, आयतन πx dx।", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "घूर्णन पूरा होने की प्रतीक्षा है"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "क्षेत्र रेखा x = 4 के परितः घुमाया गया। उसके लंबवत कट क्षैतिज हैं, इसलिए y में समाकलन कीजिए।", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "वही क्षेत्र, y = √x के नीचे। y के पदों में वह x = y² से x = 4 तक फैला है।", facts: () => [['y', "0 से 2"]] },
  dvDisc: { text: "ऊँचाई y पर एक क्षैतिज डिस्क: उसकी त्रिज्या अक्ष x = 4 से वक्र x = y² तक की दूरी है।", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "घूर्णन पूरा होने की प्रतीक्षा है"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "√x और x/2 के बीच का क्षेत्र x-अक्ष के परितः घुमाया गया: एक कटोरा जिसमें से शंकु निकाला गया है।", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["π∫(R − r)² नहीं", f(M.WX.minusSquared)]] },
  wxRegion: { text: "y = √x (अक्ष से दूर) और y = x/2 (पास) के बीच। वे x = 0 और x = 4 पर मिलते हैं।", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "x पर एक वॉशर: बाहरी त्रिज्या √x, भीतरी x/2। क्षेत्रफल π(R² − r²)।", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "घूर्णन पूरा होने की प्रतीक्षा है"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "वही क्षेत्र y = −1 (लाल रेखा) के परितः। दोनों त्रिज्याएँ उसी रेखा से नापी जाती हैं।", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "वही क्षेत्र जो पिछले पृष्ठ पर था; केवल अक्ष खिसका है।", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "x पर एक वॉशर: बाहरी त्रिज्या √x + 1, भीतरी x/2 + 1।", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "घूर्णन पूरा होने की प्रतीक्षा है"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2), इसलिए dy/dx = √x और √(1 + (dy/dx)²) = √(1 + x)।", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "समान दूरी वाले बिंदुओं के बीच n जीवाएँ। हर जीवा अपने चाप से छोटी है, इसलिए कुल भी छोटा है, और वह 14/3 की ओर बढ़ता है।", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t, y = (2/3)t^(3/2)। इसकी चाल √(x′² + y′²) = √(1 + t) है; अब तक की दूरी उसका समाकल है।", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
