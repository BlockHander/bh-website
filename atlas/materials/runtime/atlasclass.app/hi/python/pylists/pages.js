// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "सूचियाँ, टपल और स्ट्रिंग", sub: "अनुक्रम, और एक सूची के दो नाम",
    body: `
      <p class="lede"><b>सूची</b> मानों का अनुक्रम क्रम से रखती है, वर्ग कोष्ठक में लिखी जाती है। int या स्ट्रिंग के विपरीत, सूची <b>बदल</b> सकती है: आइटम जोड़े, हटाए और बदले जा सकते हैं, और वह फिर भी वही सूची रहती है।</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code> सूची की प्रतिलिपि नहीं बनाता। यह <code>b</code> को उसी सूची ऑब्जेक्ट को दर्शाने वाला बनाता है जिसे <code>a</code>, इसलिए <code>b.append(4)</code> उस एक सूची को बदलता है जिसे दोनों नाम देखते हैं: चित्र उसमें दो तीर खींचता है। एक ऑब्जेक्ट के दो नाम <b>एलियास</b> हैं।</p>
      <p><code>a[:]</code> पूरी सूची का स्लाइस है (पृष्ठ 4.1), जो उन्हीं आइटमों की नई सूची बनाता है। <code>c</code> उस प्रतिलिपि को दर्शाता है, इसलिए उसमें 5 जोड़ने से <code>a</code> अछूता रहता है। <code>list(a)</code> और <code>a.copy()</code> उसी तरह की प्रतिलिपि बनाते हैं।</p>
      <p><b>टपल</b> (पृष्ठ 4.4) ऐसा अनुक्रम है जो बदल नहीं सकता, और <b>स्ट्रिंग</b> अक्षरों का अनुक्रम है जो वह भी नहीं बदल सकता। तीनों में इंडेक्सिंग, स्लाइसिंग, <code>len</code>, <code>in</code> और <code>for</code> साझा हैं।</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "दो नाम, एक सूची",
  },
  {
    kicker: '4.1', title: "इंडेक्सिंग और स्लाइसिंग", sub: "0 से शुरू होती स्थितियाँ, और उनके बीच की खिड़कियाँ",
    body: `
      <p class="lede">हर आइटम का एक <b>इंडेक्स</b> होता है, 0 से गिनी उसकी स्थिति। <code>nums[0]</code> पहला आइटम है और <code>nums[len(nums) - 1]</code> आखिरी; ऋणात्मक इंडेक्स अंत से गिनते हैं, इसलिए <code>nums[-1]</code> भी आखिरी है।</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p><b>स्लाइस</b> <code>nums[start:stop]</code> इंडेक्स <code>start</code> से <code>stop</code> तक, stop शामिल नहीं, आइटमों की नई सूची है, <code>range</code> की तरह। इंडेक्सों को आइटमों के बीच बाड़ के खूँटों की तरह सोचें: चित्र उन्हें नीले रंग में खींचता है, और स्लाइस उनके बीच जो है उसे लेता है। इसलिए ${sl(0)}, ${M.SLICES[0].idx.length} आइटम।</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "शुरुआत से"], ["<code>s[start:]</code>", "अंत तक"], ["<code>s[-k:]</code>", "अंतिम k आइटम"], ["<code>s[::step]</code>", "हर step-वाँ आइटम"], ["<code>s[::-1]</code>", "हर आइटम, उलटे क्रम में"]])}
      <p>तीसरी संख्या <b>कदम</b> है: ${sl(4)}। ऋणात्मक कदम के साथ स्लाइस पीछे की ओर चलता है, और ${code('nums[::-1]')} उलटी की गई सूची है। चित्र आइटमों को उसी क्रम में क्रमांकित करता है जिसमें स्लाइस उन्हें लेता है।</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>स्लाइस अपनी सीमाओं को सूची तक काट लेता है, इसलिए ${code('nums[1:10]')} बस अंत पर रुक जाता है। अंत के पार का इंडेक्स त्रुटि है: 3 की सूची में इंडेक्स 0, 1 और 2 हैं।</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "बाड़ के खूँटों के बीच एक स्लाइस",
  },
  {
    kicker: '4.2', title: "सूची बदलना", sub: "जो मेथड उसे वहीं बदलती हैं",
    body: `
      <p class="lede"><b>मेथड</b> ऐसा फ़ंक्शन है जो किसी ऑब्जेक्ट का होता है, डॉट से कॉल किया जाता है: <code>xs.append(5)</code>। सूची की मेथड उस सूची को <b>वहीं</b> बदलती हैं; कोई नई सूची नहीं बनती।</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "बाद में xs"], methodRows)}
      <p><code>append</code> अंत में जोड़ता है और <code>insert(i, x)</code> इंडेक्स i पर, बाकी को आगे खिसकाते हुए। किसी इंडेक्स को मान देने से एक आइटम बदल जाता है। <code>pop()</code> आखिरी आइटम हटाकर उसे लौटाता है, इसलिए <code>last</code> ${val(T.methods, 'last')} है; <code>remove(x)</code> x के बराबर पहला आइटम हटाता है। <code>sort()</code> आइटमों को क्रम में रखता है।</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>सूची बदलने वाली मेथड <code>None</code> लौटाती हैं, इसलिए <code>print(ys.sort())</code> ${so[0]} प्रिंट करता है, और <code>ys = ys.sort()</code> सूची खो देगा। बिल्ट-इन <code>sorted</code> अपने आर्गुमेंट को अछूता छोड़ता है और नई क्रमबद्ध सूची लौटाता है।</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code> और <code>max</code> संख्याओं की किसी भी सूची पर काम करते हैं; <code>+</code> और <code>*</code> नई सूचियाँ बनाते हैं; <code>index(x)</code> खोजता है कि x पहली बार कहाँ है।</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "एक सूची, वहीं बदली गई",
  },
  {
    kicker: '4.3', title: "सूची पर लूप करना", sub: "हर आइटम बारी-बारी से",
    body: `
      <p class="lede"><code>for t in temps</code> <code>t</code> को सूची के हर आइटम से क्रम से बाँधता है। संचयक (पृष्ठ 2.5) के साथ लूप कुल, गिनती या सबसे बड़ा मान खोज सकता है।</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code> पहले आइटम, ${bests[0]}, से शुरू होता है। हर पास अगले तापमान की अब तक के सबसे अच्छे से तुलना करता है और बड़े को रखता है: <code>best</code> इस तरह चलता है ${bests.join(', then ')}। बिल्ट-इन <code>max(temps)</code> वही उत्तर देता है; लूप दिखाता है कि वह कैसे काम करता है।</p>
      <p><code>best</code> को 0 के बजाय पहले आइटम से शुरू करना ऋणात्मक संख्याओं की सूची के लिए लूप को सही रखता है।</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code> हर आइटम को उसके इंडेक्स के साथ देता है, जब स्थिति भी मायने रखती हो। सूची के आइटम बदलने के लिए उसके इंडेक्सों पर लूप करें, <code>for i in range(len(xs))</code>, और <code>xs[i]</code> को मान दें: लूप चर को मान देने से केवल वह नाम फिर से बँधता है।</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "अब तक का सबसे बड़ा",
  },
  {
    kicker: '4.4', title: "टपल", sub: "निश्चित अनुक्रम, और अनपैकिंग",
    body: `
      <p class="lede"><b>टपल</b> कोष्ठक में अनुक्रम है जो बनने के बाद बदल नहीं सकता। यह उन मानों के लिए ठीक है जो साथ होते हैं, जैसे किसी बिंदु के दो निर्देशांक।</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>अनपैकिंग</b> अनुक्रम के आइटमों को एक साथ कई नामों को देती है: <code>x, y = point</code> x को ${val(T.tuples, 'x')} और y को ${val(T.tuples, 'y')} देता है। <code>a, b = b, a</code> का दायाँ भाग किसी भी नाम के बदलने से पहले बना टपल है, इसलिए वह उन्हें बदल देता है, बिना किसी अस्थायी नाम के। आखिरी पंक्ति टपल बदलने की कोशिश करती है और विफल होती है।</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>टपल कोष्ठक से नहीं, अल्पविराम से बनता है: <code>(5)</code> बस 5 है, और एक आइटम का टपल <code>(5,)</code> है। स्ट्रिंग भी अनुक्रम हैं, <code>len</code>, <code>in</code> और स्लाइसिंग के साथ: <code>"Ada"[::-1]</code> ${code(sg[1].split(' ')[2])} है।</p>
      <p>क्योंकि टपल बदल नहीं सकता, वह डिक्शनरी की कुंजी हो सकता है (अध्याय 5), और फ़ंक्शन कई मान लौटाने के लिए एक लौटा सकता है: <code>return lo, hi</code>।</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "एक टपल, अनपैक किया हुआ",
  },
  {
    kicker: '4.5', title: "String मेथड", sub: "हर एक नई स्ट्रिंग बनाती है",
    body: `
      <p class="lede">स्ट्रिंग बदल नहीं सकती, इसलिए स्ट्रिंग की मेथड कभी अपनी स्ट्रिंग नहीं बदलती: वह नई लौटाती है। मेथड जुड़ती चलती हैं, हर एक पिछली के परिणाम पर काम करती है।</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code> दोनों सिरों के स्पेस हटाता है। <code>split(",")</code> स्ट्रिंग को हर अल्पविराम पर काटकर स्ट्रिंगों की सूची बनाता है, और <code>" ".join(...)</code> उलटा करता है, स्ट्रिंगों की सूची को बीच में स्पेस रखकर जोड़ता है। <code>line</code> खुद कभी नहीं बदलती; चित्र उसे रखे रखता है, और हर मेथड का परिणाम नया ऑब्जेक्ट है।</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "स्ट्रिंग बड़े अक्षरों में, या छोटे अक्षरों में"], ["<code>s.strip()</code>", "सिरों के स्पेस के बिना"], ["<code>s.split(sep)</code>", "हर sep के बीच के भागों की सूची"], ["<code>sep.join(parts)</code>", "भाग, sep से जुड़े हुए"], ["<code>s.replace(a, b)</code>", "हर a की जगह b"], ["<code>s.find(t)</code>", "वह इंडेक्स जहाँ t पहली बार शुरू होता है, या −1"], ["<code>s.count(t)</code>", "t कितनी बार आता है"]])}
      <p><code>clean.find("Love")</code> ${fnd} है: “Love” इंडेक्स ${fnd} से शुरू होता है। <code>count("a")</code> ${cnt} है, क्योंकि “Ada” का बड़ा A, a से अलग अक्षर है।</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "नई स्ट्रिंग, एक-एक करके",
  },
  {
    kicker: '4.6', title: "लिस्ट कंप्रीहेंशन", sub: "एक व्यंजक में बनी सूची",
    body: `
      <p class="lede"><b>लिस्ट कंप्रीहेंशन</b> लूप से एक पंक्ति में सूची बनाता है: <code>[expression for name in sequence if condition]</code>।</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code> <code>nums</code> का हर वह <code>n</code> रखता है जिसके लिए <code>n % 2 == 0</code> है: ${outLines(T.comp)[0]}। <code>squares</code> में कोई शर्त नहीं है और वह हर मान को बदल देता है। पहला कंप्रीहेंशन वही करता है जो यह लूप करता है:</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>कंप्रीहेंशन तब इस्तेमाल करें जब हर आइटम एक व्यंजक से बनता हो; जब बॉडी को कई चरण चाहिए, तब लूप ज़्यादा स्पष्ट है।</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "छानें, फिर बदलें",
  },
  {
    kicker: '4.7', title: "सूचियों की सूचियाँ", sub: "एक ग्रिड, और एक साझा row",
    body: `
      <p class="lede">सूची में सूचियाँ हो सकती हैं। rows का ग्रिड row सूचियों की सूची है, और <code>grid[r][c]</code> row r का कॉलम c पर आइटम है।</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>कंप्रीहेंशन हर row के लिए एक बार <code>[0] * 3</code> चलाता है, इसलिए <code>grid</code> में दो अलग row सूचियाँ हैं, और <code>grid[0][1] = 5</code> केवल पहली को बदलता है।</p>
      <p><code>[[0] * 3] * 2</code> अलग है: यह एक row बनाता है और उसका <i>रेफ़रेंस</i> दोहराता है। <code>bad</code> के दोनों खाने उसी एक सूची को दर्शाते हैं (चित्र के दो तीर मिलते हैं), इसलिए <code>bad[0][1]</code> बदलने से “दोनों rows” बदल जाती हैं। यह फिर एलियासिंग है, अध्याय के पहले पृष्ठ से।</p>
      <p>ग्रिड पर लूप करने के लिए लूप नेस्ट करें: <code>for row in grid:</code> और उसके भीतर <code>for x in row:</code>।</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "दो rows, या एक row दो बार",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "सूची nums: छह आइटम, हर एक अपने इंडेक्स पर, 0 से गिना हुआ (उसके नीचे), या अंत से ऋणात्मक इंडेक्स से (उसके भी नीचे)। स्लाइस जो आइटम लेता है वे ऊपर उठते हैं, उसी क्रम में क्रमांकित जिसमें वह उन्हें लेता है।", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "start और stop आइटमों के बीच बाड़ के खूँटों की तरह रहते हैं: स्लाइस उनके बीच का सब कुछ लेता है, इसलिए उसमें stop − start आइटम होते हैं।", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "कदम के साथ, आइटम इसके बजाय क्रमांकित होते हैं"]] },
};
