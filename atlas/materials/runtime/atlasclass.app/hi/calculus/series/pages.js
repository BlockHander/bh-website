// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole unit is AP Calculus BC only.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const T = s => tex(s), ti = s => tex.inline(s);
let HARM10 = 1; for (let s = 1; s <= 10; s += 1 / ++HARM10);   // the first n with Hₙ > 10

export const PAGES = [
  {
    kicker: "अध्याय 10", title: "अनंत श्रेणी", sub: "हमेशा जोड़ते जाना, और एक मान पर पहुँचना",
    body: `
      <p class="lede">अनंत श्रेणी अनंत संख्याओं को जोड़ती है। फिर भी इसका योग परिमित हो सकता है: जब चालू योग किसी एक संख्या पर स्थिर हो जाएँ, तो वही संख्या योग है।</p>
      <p>मीनार में पट्टियाँ ${M.GA}, 2, 4/3, 8/9, … ऊँचाई की रखी हैं, हर एक अपने नीचे वाली की दो-तिहाई ऊँची है। कोई अंतिम पट्टी नहीं है, फिर भी ढेर कभी ${M.GSUM} तक नहीं पहुँचता, और ${M.GSUM} के जितना चाहें उतना पास आ जाता है।</p>
      <p>यह अध्याय पूछता है कि अनंत योग कब मौजूद होता है (अभिसरण के परीक्षणों का एक समूह), आंशिक योग उससे कितना दूर हो सकता है (त्रुटि सीमाएँ), और फिर विचार को उलट देता है: e<sup><i>x</i></sup> और sin <i>x</i> जैसे फलन घात श्रेणियों के रूप में लिखे गए, ऐसे बहुपद जो कभी समाप्त नहीं होते।</p>
      <p>यह पूरी इकाई केवल AP Calculus BC के लिए है।</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "पदों की मीनार, उसके योग के नीचे",
  },
  {
    kicker: '10.1', title: "अभिसारी और अपसारी श्रेणी", sub: "योग एक सीमा है",
    body: `
      <p class="lede"><i>n</i>वाँ <b>आंशिक योग</b> <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i> एक साधारण योग है। श्रेणी ${ti(String.raw`\sum a_n`)}, <i>S</i> पर <b>अभिसरित</b> होती है यदि ${ti(String.raw`\lim_{n\to\infty} S_n = S`)}; यदि आंशिक योगों की कोई परिमित सीमा नहीं है, तो वह <b>अपसरित</b> होती है।</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)} लीजिए। हर पद इस प्रकार टूटता है: ${ti(String.raw`\frac1n - \frac1{n+1}`)}, इसलिए हर आंशिक योग का बीच का भाग कट जाता है:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>अतः <i>S</i><sub>4</sub> = ${f(M.teleS(4))}, <i>S</i><sub>99</sub> = ${f(M.teleS(99))}, और <i>S<sub>n</sub></i> → ${M.TELE_SUM}: श्रेणी ${M.TELE_SUM} पर अभिसरित होती है।</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} के आंशिक योग 1, 0, 1, 0, … हैं, जो कभी स्थिर नहीं होते: यह अपसरित होती है। ${ti(String.raw`\sum n`)} भी अपसरित होती है, जिसके आंशिक योग असीमित बढ़ते हैं।</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "आंशिक योग 1 की ओर बढ़ते हुए",
  },
  {
    kicker: '10.2', title: "गुणोत्तर श्रेणी", sub: "हर बार वही अनुपात",
    body: `
      <p class="lede"><b>गुणोत्तर श्रेणी</b> में हर पद से अगले पद तक एक ही अनुपात <i>r</i> से गुणा होता है: <i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯। यह ठीक तब अभिसरित होती है जब |<i>r</i>| &lt; 1, और तब</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>कारण: ${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)}, और <i>r<sup>N</sup></i> → 0 केवल तब जब |<i>r</i>| &lt; 1। जब |<i>r</i>| ≥ 1 हो, पद 0 की ओर नहीं घटते, और श्रेणी अपसरित होती है।</p>
      <p>मीनार ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)} है: <i>a</i> = ${M.GA}, <i>r</i> = 2/3, इसलिए योग ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)} है।</p>
      <table class="data">
        <tr><th><i>N</i> पट्टियाँ</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> हमेशा <b>पहला</b> पद होता है। ${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} 2 से शुरू होती है, इसलिए इसका योग ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)} है।</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "n-वाँ पद परीक्षण", sub: "ऐसे पद जो घटते नहीं",
    body: `
      <p class="lede">यदि किसी श्रेणी के पद 0 की ओर नहीं जाते, तो श्रेणी अपसरित होती है: यदि ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} या सीमा मौजूद नहीं है, तो ${ti(String.raw`\sum a_n`)} अपसरित होती है।</p>
      <p>कारण: यदि आंशिक योग <i>S</i> पर अभिसरित होते हैं, तो ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}।</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)} लीजिए। इसके पद ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)} की ओर जाते हैं, इसलिए यह अपसरित होती है। आकृति में हर नया पद लगभग ½ जोड़ता है (नीली पट्टियाँ समतल हो जाती हैं), और आंशिक योग एक सीधी ढलान पर चढ़ते हैं: <i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}, बिना किसी ऊपरी सीमा के।</p>
      <p>यह परीक्षण केवल <b>अपसरण</b> सिद्ध करता है। यदि <i>a<sub>n</sub></i> → 0 हो तो यह कुछ नहीं कहता: 1/<i>n</i> → 0, फिर भी ${ti(String.raw`\sum \frac1n`)} अपसरित होती है (10.5), जबकि 1/<i>n</i>² → 0 और ${ti(String.raw`\sum \frac1{n^2}`)} अभिसरित होती है। इसे पहले एक त्वरित जाँच के रूप में लगाइए, फिर कोई दूसरा परीक्षण चुनिए।</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "पद जो ½ पर स्थिर हो जाते हैं",
  },
  {
    kicker: '10.4', title: "समाकल परीक्षण", sub: "एक श्रेणी और एक क्षेत्रफल",
    body: `
      <p class="lede">यदि <i>x</i> ≥ 1 के लिए <i>f</i> धनात्मक, सतत और ह्रासमान है, और <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>), तो ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} और ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} दोनों अभिसरित होते हैं या दोनों अपसरित।</p>
      <p>पद <i>n</i> को [<i>n</i> − 1, <i>n</i>] पर चौड़ाई 1 की पट्टी के रूप में बनाइए। क्योंकि <i>f</i> ह्रासमान है, पट्टियाँ 2, 3, 4, … 1 से आगे वक्र के नीचे समा जाती हैं, इसलिए एक परिमित क्षेत्रफल उन सबको धारण करता है; और अनंत क्षेत्रफल उनके लिए बहुत बड़ा है।</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)} लीजिए। [1, ∞) पर <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) धनात्मक, सतत और ह्रासमान है, और</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>समाकल परिमित है, इसलिए श्रेणी अभिसरित होती है। समाकल योग <b>नहीं</b> है: पट्टियाँ योग को केवल ${ti(String.raw`\frac{\pi}{4}`)} और ${ti(String.raw`\frac12 + \frac{\pi}{4}`)} के बीच बाँधती हैं, यानी ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}। (वास्तव में <i>S</i> ≈ ${f(M.IT_SUM, 3)}।)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "y = 1/(x² + 1) के नीचे की पट्टियाँ",
  },
  {
    kicker: '10.5', title: "हरात्मक श्रेणी और p-श्रेणी", sub: "p > 1 होने पर अभिसरित होती है",
    body: `
      <p class="lede"><b><i>p</i>-श्रेणी</b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} अभिसरित होती है यदि <i>p</i> &gt; 1 और अपसरित होती है यदि <i>p</i> ≤ 1।</p>
      <p>यह समाकल परीक्षण से निकलता है: ${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} ठीक तब परिमित है जब <i>p</i> &gt; 1।</p>
      <p><b>हरात्मक श्रेणी</b> <i>p</i> = 1 है: ${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} अपसरित होती है, भले ही इसके पद 0 की ओर जाते हैं। इसके आंशिक योग (लाल) ln <i>n</i> की तरह बढ़ते हैं, इतने धीरे कि <i>H</i><sub>40</sub> = ${f(M.harmS(40))} है और 10 पार करने में ${HARM10.toLocaleString('en-US')} पद लगते हैं। पर वे कभी रुकते नहीं।</p>
      <p><i>p</i> = 2 अभिसरित होती है (नीली): <i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}, और योग ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)} है।</p>
      <table class="data">
        <tr><th>श्रेणी</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>अपसरित</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>अभिसरित</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>अभिसरित</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 और p = 2, चालीस पद",
  },
  {
    kicker: '10.6', title: "तुलना परीक्षण", sub: "किसी ज्ञात श्रेणी से तुलना",
    body: `      <p class="lede"><b>प्रत्यक्ष तुलना।</b> यदि 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i> हो: जब ${ti(String.raw`\sum b_n`)} अभिसारी हो, तो ${ti(String.raw`\sum a_n`)} भी अभिसारी होती है; जब ${ti(String.raw`\sum a_n`)} अपसारी हो, तो ${ti(String.raw`\sum b_n`)} भी अपसारी होती है।</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)}, और ${ti(String.raw`\sum \frac{1}{n^2}`)} अभिसारी है (एक <i>p</i>-श्रेणी), इसलिए ${ti(String.raw`\sum \frac{1}{n^2+3}`)} अभिसारी है: हर लाल पट्टी किसी नीली पट्टी के भीतर खड़ी है।</p>
      <p><b>सीमा तुलना।</b> यदि <i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0 हों और ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)} हो, जहाँ 0 &lt; <i>L</i> &lt; ∞, तो दोनों श्रेणियाँ या तो साथ-साथ अभिसारी होती हैं या साथ-साथ अपसारी।</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)}, ${ti(String.raw`\frac1{2^n}`)} से <b>बड़ी</b> है, इसलिए अभिसारी ${ti(String.raw`\sum \frac{1}{2^n}`)} से प्रत्यक्ष तुलना कुछ सिद्ध नहीं करती। लेकिन</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>धनात्मक और परिमित है, इसलिए ${ti(String.raw`\sum \frac{1}{2^n-1}`)} भी अभिसारी है। पदों के प्रमुख भागों से तुलना कीजिए: एक गुणोत्तर श्रेणी या एक <i>p</i>-श्रेणी।</p>`,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/n² के भीतर 1/(n² + 3)",
  },
  {
    kicker: '10.7', title: "एकांतर श्रेणी परीक्षण", sub: "बारी-बारी से बदलते चिह्न",
    body: `      <p class="lede">एक एकांतर श्रेणी ${ti(String.raw`\sum (-1)^{n+1} b_n`)}, जिसमें <i>b<sub>n</sub></i> &gt; 0 है, अभिसारी होती है यदि <i>b<sub>n</sub></i> घटते हुए हों और ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)}।</p>
      <p>हर क़दम पिछले क़दम से उलटी दिशा में जाता है और छोटा होता है, इसलिए आंशिक योग घटते झूलों में एक संख्या के आसपास टेढ़े-मेढ़े चलते हैं और उसके निकट पहुँचते जाते हैं।</p>
      <p>एकांतर हरात्मक श्रेणी 1 − ½ + ⅓ − ¼ + ⋯ लीजिए। यहाँ <i>b<sub>n</sub></i> = 1/<i>n</i> घटकर 0 की ओर जाता है, इसलिए यह अभिसारी है। (इसका योग ln 2 ≈ ${f(M.LN2, 4)} है, ln(1 + <i>x</i>) की श्रेणी से।)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>तीनों शर्तें जाँचिए: एकांतर चिह्न, घटता परिमाण (किसी <i>n</i> के बाद से भी चलेगा), सीमा 0। यदि <i>b<sub>n</sub></i> 0 की ओर नहीं जाता, तो यह परीक्षण न लगाइए: <i>n</i>वें पद का परीक्षण कहता है कि श्रेणी अपसारी है।</p>`,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "टेढ़े-मेढ़े चलकर ln 2 तक",
  },
  {
    kicker: '10.8', title: "अनुपात परीक्षण", sub: "हर पद की तुलना पिछले पद से",
    body: `      <p class="lede">मान लीजिए ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}। यदि <i>L</i> &lt; 1 हो तो श्रेणी (निरपेक्ष रूप से) अभिसारी है; यदि <i>L</i> &gt; 1 या <i>L</i> = ∞ हो तो अपसारी है; यदि <i>L</i> = 1 हो तो परीक्षण से निष्कर्ष नहीं निकलता।</p>
      <p>जब <i>L</i> &lt; 1 होता है, तो पद अंततः कम से कम उतनी तेज़ी से घटते हैं जितनी तेज़ी से 1 से छोटे अनुपात वाली गुणोत्तर श्रेणी।</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)} लीजिए:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1, इसलिए श्रेणी अभिसारी है (इसका योग ${f(M.RAT_SUM)} है)। लाल बिंदु अनुपात हैं, ${f(M.ratQ(1), 3)}, ${f(M.ratQ(2), 3)}, ${f(M.ratQ(3), 3)}, …, जो ⅓ पर टिक जाते हैं, 1 पर बनी धूसर रेखा से काफ़ी नीचे।</p>
      <p>अनुपात परीक्षण भाज्य और घात वाले पदों, जैसे <i>n</i>! और 3<sup><i>n</i></sup>, के लिए उपयुक्त है। यह <i>p</i>-श्रेणियों पर विफल रहता है: ${ti(String.raw`\sum\frac1n`)} और ${ti(String.raw`\sum\frac1{n^2}`)} दोनों से <i>L</i> = 1 मिलता है, फिर भी एक अपसारी है और दूसरी अभिसारी।</p>`,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "अनुपात ⅓ पर स्थिर होते हुए",
  },
  {
    kicker: '10.9', title: "निरपेक्ष या सप्रतिबंध अभिसरण", sub: "चिह्नों के साथ और उनके बिना",
    body: `      <p class="lede">${ti(String.raw`\sum a_n`)} <b>निरपेक्ष रूप से अभिसारी</b> होती है यदि ${ti(String.raw`\sum |a_n|`)} अभिसारी हो। निरपेक्ष अभिसरण से अभिसरण सिद्ध होता है। जो श्रेणी अभिसारी हो जबकि ${ti(String.raw`\sum |a_n|`)} अपसारी हो, वह <b>सप्रतिबंध अभिसारी</b> कहलाती है।</p>
      <p>एकांतर हरात्मक श्रेणी अभिसारी है (एकांतर श्रेणी परीक्षण से), लेकिन उसके परिमाण हरात्मक श्रेणी बनाते हैं, जो अपसारी है: इसलिए वह सप्रतिबंध अभिसारी है।</p>
      <table class="data">
        <tr><th>30 पदों के बाद</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)} (नीला)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)} (लाल)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} निरपेक्ष रूप से अभिसारी है, क्योंकि ${ti(String.raw`\sum 1/n^2`)} अभिसारी है।</p>
      <p>इसलिए पहले ${ti(String.raw`\sum |a_n|`)} का परीक्षण कीजिए। यदि वह अभिसारी हो: निरपेक्ष। यदि नहीं, तो चिह्नित श्रेणी का परीक्षण कीजिए; यदि वह अभिसारी हो: सप्रतिबंध।</p>`,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "चिह्नों के साथ और बिना",
  },
  {
    kicker: '10.10', title: "एकांतर श्रेणी की त्रुटि-सीमा", sub: "अगले पद से अधिक दूर नहीं",
    body: `      <p class="lede">यदि कोई एकांतर श्रेणी एकांतर श्रेणी परीक्षण की शर्तें पूरी करती है, तो <i>n</i> पदों पर रुकने से त्रुटि अधिक से अधिक छोड़े गए पहले पद के बराबर होती है:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>योग हमेशा दो क्रमागत आंशिक योगों <i>S<sub>n</sub></i> और <i>S</i><sub><i>n</i>+1</sub> के बीच रहता है (नीली पट्टी), और उनके बीच ठीक <i>b</i><sub><i>n</i>+1</sub> का अंतर होता है।</p>
      <p>1 − ½ + ⅓ − ¼ + ⋯ के लिए:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)} है, और वास्तविक त्रुटि ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)} है, जो ${f(M.ERR_BOUND, 1)} के भीतर है। अगला पद, +⅕, धनात्मक है, इसलिए <i>S</i><sub>4</sub> अल्पानुमान है।</p>
      <p>${M.ERR_TOL} के भीतर रहने के लिए आपको ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)} चाहिए, इसलिए <i>n</i> = ${M.ERR_NEED} पद।</p>`,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S, S₄ और S₅ के बीच स्थित है",
  },
  {
    kicker: '10.11', title: "टेलर बहुपद", sub: "एक बिंदु पर अवकलजों का मिलान",
    body: `      <p class="lede"><i>x</i> = <i>a</i> के परितः <i>f</i> के लिए घात <i>n</i> का टेलर बहुपद <i>a</i> पर <i>f</i> और उसके पहले <i>n</i> अवकलजों से मेल खाता है:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>अर्थात्, ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}: (<i>x</i> − <i>a</i>)<sup><i>k</i></sup> का गुणांक <i>k</i>वाँ अवकलज भाग <i>k</i>! है। <i>a</i> = 0 के परितः इसे मैक्लॉरिन बहुपद भी कहते हैं।</p>
      <p>0 के परितः <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> लीजिए। हर अवकलज e<sup><i>x</i></sup> है, इसलिए हर <i>f</i><sup>(<i>k</i>)</sup>(0) = 1 है:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p><i>x</i> = 1 पर: <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)}, जबकि e ≈ ${f(M.TE, 4)}। आकृति में हर नई घात (लाल) 0 के आसपास अधिक चौड़े विस्तार में e<sup><i>x</i></sup> के निकट रहती है, और 0 से दूर सबसे खराब होती है।</p>`,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "eˣ के टेलर बहुपद",
  },
  {
    kicker: '10.12', title: "लैग्रेंज त्रुटि-सीमा", sub: "Pₙ कितना दूर हो सकता है",
    body: `      <p class="lede">यदि <i>a</i> और <i>x</i> के बीच हर <i>z</i> के लिए |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i> हो, तो</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>e के लिए <i>P</i><sub>3</sub>(1) = 8/3 की त्रुटि की सीमा निकालिए। चौथा अवकलज e<sup><i>z</i></sup> है, जो [0, 1] पर अधिक से अधिक e &lt; ${M.LAG_M} है, इसलिए <i>M</i> = ${M.LAG_M} लीजिए:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>वास्तविक त्रुटि, e − 8/3 = ${f(M.TE - M.TP, 4)}, सीमा से कम है। आकृति दोनों को [0, 1] पर बड़ा करके दिखाती है: वास्तविक त्रुटि e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>) (लाल) पूरे समय ${M.LAG_M}<i>x</i>⁴/4! (नीला) से नीचे रहती है।</p>
      <p>(<i>n</i> + 1)वाँ अवकलज और (<i>n</i> + 1)! का उपयोग कीजिए, <i>n</i>वें का कभी नहीं; <i>M</i> को <i>a</i> से <i>x</i> तक पूरे अंतराल को ढकना चाहिए।</p>`,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "त्रुटि, अपनी सीमा के भीतर",
  },
  {
    kicker: '10.13', title: "अभिसरण की त्रिज्या और अंतराल", sub: "घात श्रेणी कहाँ अभिसरित होती है",
    body: `
      <p class="lede">एक घात श्रेणी ${ti(String.raw`\sum c_n (x-a)^n`)}, |<i>x</i> − <i>a</i>| &lt; <i>R</i> के लिए अभिसरित होती है, यानी <b>अभिसरण त्रिज्या</b> के भीतर, और |<i>x</i> − <i>a</i>| &gt; <i>R</i> के लिए अपसरित होती है। हर सिरे की अलग से जाँच करनी होती है।</p>
      <p>${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)} लीजिए। अनुपात परीक्षण:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>यह तब 1 से कम होता है जब |<i>x</i> − 2| &lt; 3, इसलिए <i>R</i> = ${M.IR}: श्रेणी (${M.IA}, ${M.IB}) पर अभिसरित होती है। अब सिरे:</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}, हरात्मक</td><td>अपसरित</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}, एकांतर</td><td>अभिसरित</td></tr>
      </table>
      <p>अभिसरण अंतराल [${M.IA}, ${M.IB}) है। इसके भीतर आंशिक योग श्रेणी के योग पर टिक जाते हैं; बाहर वे दूर भागते जाते हैं।</p>`,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "[−1, 5) पर अभिसरण",
  },
  {
    kicker: '10.14', title: "टेलर और मैकलॉरिन श्रेणी", sub: "वह बहुपद जो कभी खत्म नहीं होता",
    body: `      <p class="lede"><i>a</i> के परितः <i>f</i> की <b>टेलर श्रेणी</b> हर पद रखती है: ${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}। 0 के परितः यह <b>मैक्लॉरिन श्रेणी</b> है।</p>
      <p>sin <i>x</i> के लिए 0 पर अवकलज 0, 1, 0, −1 दोहराते हैं, इसलिए केवल विषम घातें बचती हैं:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>यह हर <i>x</i> के लिए अभिसारी है। दो पद sin ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)} देते हैं, जबकि सही मान ${f(Math.sin(M.SIN_X), 6)} है।</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>सभी <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>सभी <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>`,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "sin x की मैकलॉरिन श्रेणी",
  },
  {
    kicker: '10.15', title: "फलनों को घात श्रेणी के रूप में निरूपित करना", sub: "पुरानी से नई श्रेणी",
    body: `      <p class="lede">ज्ञात श्रेणियों से नई श्रेणियाँ बनती हैं: प्रतिस्थापन कीजिए, <i>x</i> की घातों से गुणा कीजिए, या पद-दर-पद अवकलन या समाकलन कीजिए। त्रिज्या वही रहती है; अंतिम बिंदु बदल सकते हैं।</p>
      <p>${ti(String.raw`\frac{1}{1-u} = \sum u^n`)} में <i>u</i> = −<i>x</i>² रखने पर:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>0 से समाकलन कीजिए (arctan 0 = 0, इसलिए अचर 0 है):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p><i>x</i> = ½ पर, तीन पद ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)} देते हैं (arctan ½ = ${f(M.AT_TRUE, 4)})। ${ti(String.raw`\frac1{1-x}`)} का अवकलन करने पर ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)} मिलता है।</p>`,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "गुणोत्तर श्रेणी से arctan x",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `हर पट्टिका Σ 3(2/3)ⁿ का एक पद है, जो अपने नीचे की पट्टिका की दो-तिहाई ऊँची है। N पट्टिकाओं के बाद ढेर की ऊँचाई आंशिक योग S_N है।`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["सबसे नई पट्टी", f(M.geo(N - 1), 3)], ["ऊँचाई S_N", f(M.geoS(N), 3)], ["भरना शेष", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `आंशिक योगों की सीमा: a/(1 − r) = 3/(1 − 2/3) = 9। हर पट्टिका बची हुई दूरी का एक-तिहाई भाग ढकती है, इसलिए दूरी हर बार 2/3 गुना घटती है और कभी बंद नहीं होती।`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["अब का अंतर", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `वही आंशिक योग ग्राफ़ के रूप में: S_n बनाम n। वे बढ़ते हैं, हर क़दम पिछले का दो-तिहाई होता है, और 9 पर स्थिर हो जाते हैं।`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `पद 1/(n(n + 1)) = 1/n − 1/(n + 1): 1/2, 1/6, 1/12, … ये इतनी तेज़ी से 0 की ओर घटते हैं कि योग परिमित रहता है।`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1): हर आंशिक योग का बीच का भाग कट जाता है। n → ∞ पर वे 1 के निकट पहुँचते हैं, इसलिए श्रेणी 1 पर अभिसरित होती है।`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2, 0 नहीं। जिस श्रेणी के पद 0 की ओर नहीं जाते, वह अभिसारी नहीं हो सकती: यह nवें पद का परीक्षण है।`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `हर आंशिक योग पिछले से लगभग 1/2 अधिक है, इसलिए वे बिना सीमा के बढ़ते जाते हैं। श्रेणी अपसारी है।`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `y = 1/(x² + 1) के नीचे 1 से b तक का क्षेत्रफल arctan b − π/4 है, जो b → ∞ पर π/2 − π/4 = π/4 की ओर जाता है। परिमित क्षेत्रफल: श्रेणी अभिसारी है।`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["1 से b तक क्षेत्रफल", f(M.itArea(b), 4)], ["1 से ∞ तक क्षेत्रफल", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `पट्टी n, [n − 1, n] पर खड़ी है और उसकी ऊँचाई 1/(n² + 1) है। धूसर पहली पट्टी 1/2 है; नीली पट्टियाँ 2, 3, 4, … सभी 1 के बाद वक्र के नीचे समा जाती हैं, इसलिए योग 1/2 + π/4 से कम है।`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["पट्टियाँ 1 से " + N, f(M.sum(M.itf, N), 4)], ["∞ तक योग", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `हरात्मक श्रेणी 1 + 1/2 + 1/3 + ⋯ (p = 1)। इसके आंशिक योग ln n + 0.577 (हल्का वक्र) का अनुसरण करते हैं और हमेशा बढ़ते रहते हैं, बस धीरे-धीरे।`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯ (p = 2)। इसके आंशिक योग π²/6 पर स्थिर हो जाते हैं।`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²: p = 2 वाली एक p-श्रेणी, इसलिए यह अभिसारी है। इसके नीचे रहने वाली कोई भी धनात्मक श्रेणी भी अभिसारी होती है।`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) हमेशा 1/n² से नीचे रहता है। इसकी पट्टियाँ नीली पट्टियों के भीतर खड़ी हैं, इसलिए इसका योग π²/6 से कम है: यह अभिसारी है।`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `हर क़दम अगला पद है: 1/2 नीचे, 1/3 ऊपर, 1/4 नीचे, … हर पद पिछले से छोटा है और वे 0 की ओर घटते हैं, इसलिए यह टेढ़ा-मेढ़ा रास्ता ln 2 के पास सिमटता जाता है।`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 और S₅ = 47/60 के बीच b₅ = 1/5 का अंतर है, और योग ln 2 इन दोनों के बीच स्थित है। इसलिए S₄ में त्रुटि अधिकतम 1/5 है।`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["सीमा b₅", f(M.ERR_BOUND, 4)], ["वास्तविक त्रुटि", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ: 1/3, 2/9, 3/27, … 3 की घातें जल्दी ही ऊपर के n पर भारी पड़ जाती हैं।`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `हर बिंदु एक पद और उससे पिछले पद का अनुपात (n + 1)/(3n) है। ये 1/3 पर टिक जाते हैं, जो 1 वाली रेखा से नीचे है, इसलिए श्रेणी अभिसरित होती है।`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["सीमा L", '1/3 < 1']]; } },
  absSums: { text: `चिह्न हटा दें तो एकांतर समांतर श्रेणी (हार्मोनिक श्रेणी) बस हार्मोनिक श्रेणी बन जाती है, जो अपसारी है। इसलिए अभिसरण निरपेक्ष नहीं है।`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `चिह्नों के साथ, श्रेणी एकांतर श्रेणी परीक्षण से (ln 2 पर) अभिसरित होती है। यह अभिसरित होती है, पर निरपेक्ष रूप से नहीं: सप्रतिबंध रूप से।`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ। इसके सभी अवकलज eˣ हैं, इसलिए 0 पर हर एक का मान 1 है, और टेलर गुणांक 1/k! हैं।`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `0 के परितः eˣ का टेलर बहुपद। हर घात xᵏ/k! जोड़ती है और 0 पर एक और अवकलज से मेल खाती है, इसलिए यह अधिक चौड़े विस्तार में सटीक बैठता है।`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `[0, 1] पर P₃ के लिए लैग्रेंज परिबंध: M·x⁴/4!, जहाँ M = 3, क्योंकि वहाँ चौथा अवकलज eˣ अधिकतम e < 3 है। वास्तविक त्रुटि इससे ऊपर कभी नहीं जा सकती।`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["सीमा 3x⁴/24", f(M.lagBound(x), 4)], ["x = 1 पर", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `वास्तविक त्रुटि eˣ − P₃(x), बड़ी करके दिखाई गई। यह 0 से शुरू होती है, 0 के पास x⁴/24 की तरह बढ़ती है, और x = 1 पर e − 8/3 है, जो परिबंध से काफ़ी कम है।`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `अंतराल के भीतर श्रेणी का योग −ln(1 − (x − 2)/3) = ln(3/(5 − x)) है। −1 के बाईं ओर का धुँधला भाग वह फलन है जहाँ श्रेणी उस तक नहीं पहुँचती।`,
    facts: () => [["x = −1 पर", f(M.intF(-1), 4)], ["x = 2 पर", '0'], ["x = 5 पर", 'undefined']] },
  intSums: { text: `N पदों वाले आंशिक योग। (−1, 5) के भीतर पद जोड़ने से वे योग के पास आते जाते हैं; बाहर |x − 2|/3 > 1 है और पद बढ़ते हैं, इसलिए वे और दूर तक झूलते हैं।`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["x = 4 पर", f(M.intP(N, 4), 4)], ["x = 4 पर योग", f(M.intF(4), 4)], ["x = 6 पर", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `केंद्र 2, त्रिज्या 3, अनुपात परीक्षण से। अंत्य बिंदु −1 पर एकांतर हार्मोनिक श्रेणी मिलती है (अभिसरित, भरा बिंदु); अंत्य बिंदु 5 पर हार्मोनिक श्रेणी मिलती है (अपसारी, खाली बिंदु)।`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sin x। इसके अवकलज sin, cos, −sin, −cos के क्रम में दोहराते हैं, इसलिए 0 पर वे बार-बार 0, 1, 0, −1 होते हैं।`,
    facts: () => [["sin 0", '0'], ["0 पर अवकलज", '0, 1, 0, −1, …']] },
  sinP: { text: `sin x का मैक्लॉरिन बहुपद, केवल विषम घातें, एकांतर चिह्नों के साथ। हर नया पद सन्निकटन को आगे बढ़ाता है; पूरी श्रेणी हर x के लिए sin x के बराबर है।`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sin 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯: गुणोत्तर श्रेणी जिसका सार्व अनुपात −x² है। यह केवल |x| < 1 के लिए 1/(1 + x²) के बराबर है; बाहर पद बढ़ते हैं।`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["x = 0.5 पर", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯, 0 से पद-दर-पद समाकलित की गई गुणोत्तर श्रेणी। यह −1 ≤ x ≤ 1 के लिए arctan x के बराबर है: समाकलन से दोनों अंत्य बिंदु मिल गए।`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["x = 0.5 पर", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
