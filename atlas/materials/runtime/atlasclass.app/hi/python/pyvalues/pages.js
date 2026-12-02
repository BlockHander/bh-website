// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "मान, नाम और प्रकार", sub: "प्रोग्राम किसके साथ काम करता है",
    body: `
      <p class="lede">प्रोग्राम <b>मानों</b> के साथ काम करता है: संख्याएँ, पाठ, सही और गलत। Python में हर मान प्रकार वाला <b>ऑब्जेक्ट</b> है, और <b>नाम</b> (चर) किसी ऑब्जेक्ट को दर्शाता है।</p>
      ${pre(T.names.code, ['', "best उसी 42 को दर्शाता है", "एक नया ऑब्जेक्ट, 43; best नहीं बदला", '', "दो नाम, एक स्ट्रिंग"])}
      <p>चित्र ये पंक्तियाँ चलाता है। ${code("score = 42")} int ऑब्जेक्ट 42 बनाता है और नाम ${code('score')} को उससे बाँधता है। ${code("best = score")} दूसरे नाम को <i>उसी</i> ऑब्जेक्ट से बाँधता है: कुछ कॉपी नहीं होता। ${code("score = score + 1")} नया ऑब्जेक्ट, ${val(T.names, 'score')}, निकालता है और ${code('score')} को उसकी ओर इंगित करता है; ${code('best')} अब भी ${val(T.names, 'best')} को दर्शाता है।</p>
      <p>Python में <code>=</code> का यही अर्थ है: <b>असाइनमेंट नाम को ऑब्जेक्ट से बाँधता है</b>। यह ऑब्जेक्ट को कभी नहीं बदलता। ints और स्ट्रिंग बिल्कुल नहीं बदल सकते (वे <b>अपरिवर्तनीय</b> हैं), इसलिए उनके लिए यह अंतर कम दिखता है। यह सूचियों के लिए मायने रखता है (अध्याय 4), जहाँ एक सूची के दो नाम एक-दूसरे के बदलाव देखते हैं।</p>
      <p>नाम अक्षरों, अंकों और अंडरस्कोर से बनता है, अंक से शुरू नहीं होता, और अक्षर-रूप मायने रखता है (${code('score')} और ${code("स्कोर")} अलग नाम हैं)। Python के कीवर्ड (${code('if')}, ${code('for')}, ${code('def')}, ${code("सत्य")} …) नाम नहीं हो सकते। परंपरा से नाम अंडरस्कोर के साथ छोटे अक्षरों में होते हैं: ${code('next_year')}।</p>
      <p>यह Python 3 में पहले कॉलेज प्रोग्रामिंग कोर्स (जिसे अक्सर CS1 कहते हैं) के सात अध्यायों में से पहला है: मान और प्रकार, निर्णय और लूप, फ़ंक्शन, सूचियाँ, डिक्शनरी और फ़ाइलें, क्लास और अपवाद, और खोज और छँटाई। इन पृष्ठों का हर प्रोग्राम Python ${PYTHON} में चलाया गया था, और चित्र वही दोहराते हैं जो उसने किया।</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "नाम और ऑब्जेक्ट",
  },
  {
    kicker: '1.1', title: "प्रोग्राम और त्रुटियाँ", sub: "इंटरप्रेटर एक बार में एक पंक्ति चलाता है",
    body: `
      <p class="lede">Python प्रोग्राम <b>कथनों</b> की टेक्स्ट फ़ाइल है। <b>इंटरप्रेटर</b> (CPython, मानक वाला) पूरी फ़ाइल पढ़ता है, उसे बाइटकोड में बदलता है, और कथनों को क्रम से, ऊपर से नीचे चलाता है।</p>
      <p>कोड को इंटरप्रेटर में एक बार में एक पंक्ति टाइप किया जा सकता है (<b>इंटरैक्टिव शेल</b>, अपने <code>&gt;&gt;&gt;</code> प्रॉम्प्ट के साथ), या <code>.py</code> फ़ाइल में सहेजकर पूरा चलाया जा सकता है। पंक्ति में <code>#</code> के बाद का कुछ भी <b>टिप्पणी</b> है, लोगों के लिए; Python उसे अनदेखा करता है।</p>
      <p>प्रोग्राम तीन तरह से गलत होते हैं।</p>
      ${pre(T.syntax.code, ['', "गुम :"])}
      <p><b>सिंटैक्स त्रुटि</b> भाषा के नियम तोड़ती है। Python उसे फ़ाइल पढ़ते समय ही पकड़ लेता है, कुछ चलने से पहले: यह प्रोग्राम पंक्ति ${T.syntax.err.line + 1} पर ${code(T.syntax.err.type)} के साथ रुकता है, और उसकी पहली पंक्ति भी कभी प्रिंट नहीं होती।</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p><b>रन-टाइम त्रुटि</b> (<b>अपवाद</b>) प्रोग्राम चलते समय होती है। चित्र यह वाला चलाता है: पंक्ति ${T.crash.err.line + 1} से पहले की पंक्तियाँ चलती और प्रिंट होती हैं, फिर शून्य से भाग देने पर ${code(T.crash.err.type)} उठता है, और प्रोग्राम पंक्ति और त्रुटि का नाम बताने वाले <b>ट्रेसबैक</b> के साथ रुक जाता है। पंक्ति ${T.crash.code.length} कभी नहीं चलती। (अध्याय 6 दिखाता है कि अपवाद को पकड़ा कैसे जाए।)</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p><b>तर्क त्रुटि</b> बिना शिकायत के चलती है और गलत उत्तर देती है: 7 और 8 का औसत 7.5 है, ${outLines(T.logic)[0]} नहीं। भाग जोड़ से पहले आता है (पृष्ठ 1.3), इसलिए इसने 7 + 4.0 निकाला। केवल <b>परीक्षण</b>, यानी प्रोग्राम को ऐसे इनपुटों पर चलाना जिनके उत्तर पता हैं, तर्क त्रुटि खोजता है।</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "अपवाद रन को रोक देता है",
  },
  {
    kicker: '1.2', title: "प्रकार", sub: "int, float, str, bool और None",
    body: `
      <p class="lede">हर ऑब्जेक्ट का एक <b>प्रकार</b> होता है, जो तय करता है कि वह कौन-से मान रख सकता है और उसके साथ क्या किया जा सकता है। <code>type(x)</code> उसका नाम बताता है।</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "किसी भी आकार की पूर्ण संख्याएँ", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "भिन्नात्मक भाग वाली संख्याएँ", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "पाठ: अक्षरों का अनुक्रम", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "सत्य मान", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "एक मान जिसका अर्थ “कुछ नहीं” है", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>नाम का अपना कोई प्रकार नहीं होता; जिस ऑब्जेक्ट को वह दर्शाता है उसका होता है। Python <b>डायनामिक रूप से टाइप किया हुआ</b> है: वही नाम अभी int को और बाद में स्ट्रिंग को दर्शा सकता है, और प्रकार त्रुटि तभी दिखती है जब ऐसी पंक्ति चलती है जो उसे मिले प्रकार के साथ काम नहीं कर सकती।</p>
      <p><code>n == x</code> मानों की तुलना करता है: int 7, float 7.0 के बराबर है, इसलिए <code>ok</code> ${val(T.types, 'ok')} है। लेकिन स्ट्रिंग कभी संख्या के बराबर नहीं होती, इसलिए <code>s == n</code> ${outLines(T.types)[2]} है: <code>"7"</code> ऐसा पाठ है जो संयोग से संख्या जैसा दिखता है।</p>
      <p>यहाँ से चित्र छोटे मान (संख्याएँ, स्ट्रिंग, <code>True</code>, <code>None</code>) सीधे उस नाम के खाने में लिखता है जो उन्हें दर्शाता है, जैसा ज़्यादातर आरेख करते हैं; सूचियों और अन्य बदल सकने वाले ऑब्जेक्टों को अपने खाने और तीर मिलते हैं।</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "पाँच मान, चार प्रकार",
  },
  {
    kicker: '1.3', title: "अंकगणित", sub: '/, //, % and **',
    body: `
      <p class="lede">Python में सात अंकगणितीय संकारक हैं: <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (भाग), <code>//</code> (फ़्लोर डिवीज़न), <code>%</code> (शेषफल) और <code>**</code> (घात)।</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code> हमेशा float देता है, <code>6 / 3</code> (${ar6}) के लिए भी। <code>//</code> पूरे कूद गिनता है: ${code(`17 // 5`)} ${a17.q} है, और <code>%</code> जो बचता है वह देता है, ${a17.r}। साथ में वे हमेशा <code>(a // b) * b + a % b == a</code> को संतुष्ट करते हैं।</p>
      <p>चित्र संख्या रेखा पर कूदता है। फ़्लोर डिवीज़न <b>नीचे</b> की ओर पूर्णांकित करता है, ऋणात्मक अनंत की ओर, शून्य की ओर नहीं: ${code('-17 // 5')} ${m17.q} है (5 के चार कूद बाईं ओर −20 तक पहुँचते हैं, −17 के आगे), और शेषफल ${m17.r} है, −17 तक वापस ऊपर का रास्ता। Java और C यहाँ ${F.trunc} देते; Python शेषफल का चिह्न भाजक के चिह्न जैसा रखता है।</p>
      <p><b>प्राथमिकता</b>: पहले <code>**</code>, फिर <code>*</code> <code>/</code> <code>//</code> <code>%</code>, फिर <code>+</code> <code>-</code>; बराबर वाले बाएँ से दाएँ जाते हैं, सिवाय <code>**</code> के, जो दाएँ से बाएँ जाता है (<code>2 ** 3 ** 2</code> 2<sup>9</sup> = ${tower} है)। इसलिए ${code('2 + 3 * 4 ** 2')} 2 + 3 × 16 = ${arPrec} है। कोष्ठक इन सबको बदल देते हैं। <code>-</code> चिह्न <code>**</code> से ढीला बँधता है: <code>-2 ** 2</code> ${neg.replace('-', '−')} है।</p>
      <p>int और float साथ में float देते हैं (<code>1 + 2.0</code> ${ar1} है)। <code>x += 1</code> <code>x = x + 1</code> का संक्षिप्त रूप है, और यही <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code> और <code>**=</code> के लिए है।</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "फ़्लोर डिवीज़न",
  },
  {
    kicker: '1.4', title: "Float और int", sub: "करीब, और सटीक",
    body: `
      <p class="lede"><b>Float</b> 64 बिट में बाइनरी भिन्न (IEEE 754 double) के रूप में रखा जाता है: लगभग 15 से 17 सार्थक अंक। 0.1 जैसी ज़्यादातर दशमलव भिन्नों का कोई सटीक बाइनरी रूप नहीं होता, इसलिए float सबसे नज़दीकी उपलब्ध मान है।</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>चित्र संख्या रेखा पर 0.1 और 0.2 जोड़ता है, फिर उस जगह को बड़ा करता है जहाँ योग गिरता है। 0.3 के पास doubles एक-दूसरे से 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)} दूर हैं। वास्तविक संख्या 0.3 उनमें से दो के बीच पड़ती है और निचले, ${M.exact(L.near, 20)}…, के रूप में रखी जाती है; 0.1 और 0.2 की पूर्णांकन त्रुटियाँ योग को ${L.isNext ? "बिल्कुल अगला" : 'other'} वाले, ${M.exact(L.sum, 20)}…, तक ले जाती हैं, जो ${flSum} प्रिंट होता है।</p>
      <p>इसलिए ${code('0.1 + 0.2 == 0.3')} ${flEq} है। floats को कभी <code>==</code> से न परखें: परखें कि वे करीब हैं या नहीं (${code("abs(total - 0.3) < 1e-9")} ${flClose} है, जैसे <code>math.isclose(total, 0.3)</code>), और केवल दिखाने के लिए पूर्णांकित करें: ${code('round(total, 2)')} ${flRound} देता है। (<code>round</code> ठीक आधे को सम पड़ोसी की ओर भेजता है: <code>round(2.5)</code>, <code>round(3.5)</code> और <code>round(-2.5)</code> ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')} हैं।)</p>
      <p>ints की ऐसी कोई सीमा नहीं: Python हर अंक रखता है, चाहे कितने भी हों। ${code('2 ** 100')} ${flBig} है, ठीक-ठीक। (float केवल करीब पहुँच सकता है: <code>2.0 ** 100</code> ${code(flApprox)} प्रिंट होता है, उन ${flBig.length} अंकों में से ${flApprox.split('e')[0].replace('.', '').length}।)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2, बड़ा किया हुआ",
  },
  {
    kicker: '1.5', title: "डोरियाँ", sub: "अक्षर क्रम में, दोनों सिरों से इंडेक्स किए हुए",
    body: `
      <p class="lede"><b>स्ट्रिंग</b> (<code>str</code>) अक्षरों का अनुक्रम है, इकहरे या दोहरे उद्धरण चिह्नों में लिखी: <code>'Ada'</code> और <code>"Ada"</code> एक ही स्ट्रिंग हैं।</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code> अक्षरों की संख्या है, ${stLen}। हर अक्षर का एक <b>इंडेक्स</b> होता है, आगे से 0 से गिना हुआ, इसलिए आखिरी <code>len(word) - 1</code> पर है। ऋणात्मक इंडेक्स पीछे से गिनता है: <code>word[-1]</code> आखिरी अक्षर है। <code>word[i]</code> एक अक्षर की नई स्ट्रिंग देता है (Python में अलग अक्षर प्रकार नहीं है)।</p>
      <p><code>+</code> दो स्ट्रिंग जोड़ता है (<b>संयोजन</b>) और <code>*</code> एक को दोहराता है: ${code("word + \"!\" * 3")} ${stCat} है (<code>*</code> पहले, जैसे अंकगणित में)। <code>+</code> से स्ट्रिंग और संख्या को मिलाना त्रुटि है: <code>"Age: " + 16</code> <code>TypeError</code> उठाता है; पहले <code>str(16)</code> से बदलें।</p>
      <p>स्ट्रिंग <b>अपरिवर्तनीय</b> हैं: कोई संक्रिया स्ट्रिंग ऑब्जेक्ट को नहीं बदलती। आखिरी पंक्ति कोशिश करती है, और Python मना कर देता है: <i>${esc(errText(T.strings))}</i>। हर स्ट्रिंग संक्रिया (अध्याय 4 में और भी बहुत हैं) इसके बजाय नई स्ट्रिंग बनाती है। अंत के पार का इंडेक्स, जैसे <code>word[6]</code>, <code>IndexError</code> उठाता है।</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "दोनों सिरों से इंडेक्स",
  },
  {
    kicker: '1.6', title: "इनपुट और रूपांतरण", sub: "input() हमेशा स्ट्रिंग देता है",
    body: `
      <p class="lede"><code>input(prompt)</code> प्रॉम्प्ट प्रिंट करता है, यूज़र के पंक्ति टाइप करके Enter दबाने का इंतज़ार करता है, और जो टाइप किया गया उसे <b>स्ट्रिंग</b> के रूप में, नई पंक्ति के बिना, लौटाता है।</p>
      ${pre(T.input.code)}
      <p>यूज़र ने ${code(typed)} टाइप किया:</p>
      ${outPre(T.input)}
      <p><code>age</code> स्ट्रिंग ${val(T.input, 'age')} को दर्शाता है, संख्या को नहीं, इसलिए <code>age + "1"</code> दो स्ट्रिंग जोड़ता है: ${inCat}। अंकगणित करने के लिए पहले बदलें: <code>int(age)</code> int ${typed} है, और ${code("int(age) + 1")} ${inAdd} है।</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "एक int", `<code>int("16")</code> ${cv16} है; <code>int(16.9)</code> ${cv169} है और <code>int(-16.9)</code> ${cvNeg.replace('-', '−')} है (यह भिन्न हटा देता है)`], ["<code>float(x)</code>", "एक float", `<code>float("2.5")</code> ${cvF} है`], ["<code>str(x)</code>", "एक स्ट्रिंग", `<code>str(16)</code> <code>${esc(cvS)}</code> है`]])}
      <p>जो स्ट्रिंग माँगी गई संख्या जैसी नहीं दिखती उसे बदला नहीं जा सकता: <code>int("16.5")</code> और <code>int("sixteen")</code> <code>ValueError</code> उठाते हैं। असली प्रोग्राम जाँचता है कि यूज़र ने क्या टाइप किया, या त्रुटि पकड़ता है (अध्याय 6)।</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "input() क्या लौटाता है",
  },
  {
    kicker: '1.7', title: "प्रिंट करना और f-strings", sub: "sep, end और फ़ॉर्मेट स्पेक",
    body: `
      <p class="lede"><code>print</code> अपने आर्गुमेंट कंसोल पर लिखता है, एक स्पेस से अलग करके और अंत में नई पंक्ति के साथ। <code>sep=</code> और <code>end=</code> इन दोनों को बदलते हैं।</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')} उनके बीच एक स्पेस रखता है। ${code("sep=\" | \"")} के साथ, वह स्ट्रिंग उनके बीच जाती है। ${code("end=\" \"")} पंक्ति को नई पंक्ति के बजाय स्पेस से खत्म करता है, इसलिए अगला <code>print</code> उसी पंक्ति पर जारी रहता है: ${fmt[2]}।</p>
      <p><b>f-string</b>, यानी शुरुआती उद्धरण चिह्न से पहले <code>f</code> वाली स्ट्रिंग, कोष्ठकों में हर व्यंजक का मान पाठ में रखती है। कोलन के बाद <b>फ़ॉर्मेट स्पेक</b> आता है: <code>.1f</code> float को दशमलव बिंदु के बाद एक अंक के साथ, पूर्णांकित करके, दिखाता है, इसलिए ${val(T.format, 'score')} ${fmt[3].split(' ').at(-1)} दिखता है।</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>: दशमलव बिंदु के बाद तीन अंक। <code>,</code>: हज़ारों के बीच अल्पविराम। <code>.0%</code>: 100 से गुणा, प्रतिशत के रूप में। <code>5d</code>: int, 5 अक्षर चौड़ा, दाईं ओर संरेखित।</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "कंसोल",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "संख्या रेखा पर पूर्णांक, हर पाँचवाँ क्रमांकित।", facts: () => [['b', F.b]] },
  hops: { text: `a // b 0 से a की ओर b के पूरे कूद गिनता है, और उस आखिरी पर रुकता है जो a को पार नहीं करता। ऋणात्मक a के लिए यह पूर्णांक भाग से एक कूद आगे है: फ़्लोर डिवीज़न नीचे की ओर पूर्णांकित करता है।`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "जो कूद गिना जा रहा है।", facts: s => [["अब तक के कूद", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b: आखिरी पूरे कूद से a तक की दूरी। b धनात्मक हो तो यह कभी ऋणात्मक नहीं होती।", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a, जिस संख्या को भाग दिया जा रहा है।", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "0 से 0.5 तक की संख्या रेखा।", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1 और 0.2, हर एक अपने सबसे नज़दीकी double के रूप में रखा गया, कोई भी बिल्कुल सटीक नहीं।", facts: () => [["0.1 रखा गया है", M.exact(L.a, 22) + '…'], ["0.2 रखा गया है", M.exact(L.b, 22) + '…']] },
  grid: { text: `0.3 के पास के doubles, बड़े किए हुए। हर एक 2 की घात का पूर्ण संख्या गुणज है; यहाँ वे 2^${L.gapExp} दूर हैं, और उनके बीच कुछ नहीं है।`, facts: () => L.grid.map((v, i) => [['below', "0.3 रखा गया है", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `वास्तविक संख्या 0.3, नीचे के double से ऊपर वाले तक के रास्ते का लगभग ${Math.round(L.truthAt * 100)}%, इसलिए वह नीचे वाले तक पूर्णांकित होती है।`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "अभी नहीं"]] },
  chars: { text: `स्ट्रिंग "${M.WORD}": ${M.WORD.length} अक्षर, आगे से इंडेक्स 0 से ${M.WORD.length - 1} और पीछे से −1 से −${M.WORD.length}।`, facts: () => [...M.WORD].map((c, i) => [`[${i}] or [${i - M.WORD.length}]`, c]) },
  pointer: { text: "इंडेक्सिंग एक अक्षर पढ़ती है, और उसे लंबाई 1 की नई स्ट्रिंग के रूप में लौटाती है।", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "स्ट्रिंग अपरिवर्तनीय हैं: इंडेक्स को मान देना TypeError है। इसके बजाय नई स्ट्रिंग बनाएँ, जैसे \"J\" + word[1:]।", facts: () => [['error', esc(errText(T.strings))]] },
};
