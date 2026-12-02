// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "निर्णय और लूप", sub: "if, while और for",
    body: `
      <p class="lede">प्रोग्राम की पंक्तियाँ क्रम से, एक के बाद एक चलती हैं, जब तक कुछ प्रवाह को बदल न दे: <b>शर्त</b> जो तय करती है कि ब्लॉक चलेगा या नहीं, या <b>लूप</b> जो ब्लॉक को बार-बार चलाता है।</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>चित्र इसे चलाता है। जब तक <code>n</code> 0 से ऊपर है, लूप की बॉडी चलती है: <code>n % 10</code> अंतिम अंक है, जो <code>total</code> में जुड़ता है, और <code>n //= 10</code> उस अंक को हटा देता है। ${passes(T.digits, 3)} पास के बाद <code>n</code> 0 है, शर्त False है, और प्रोग्राम लूप के आगे बढ़कर ${outLines(T.digits)[0]} प्रिंट करता है, यानी ${n0} के अंकों का योग।</p>
      ${tbl(['pass', "उसके बाद n", "उसके बाद total"], digitRows)}
      <p>ऐसी तालिका, हर पास की एक पंक्ति और हर नाम का मान, <b>ट्रेस</b> है: लूप क्या करता है यह देखने और वह कहाँ गलत होता है यह खोजने का सबसे पक्का तरीका।</p>
      <p>लूप के भीतर की पंक्तियाँ उसकी <b>बॉडी</b> हैं, जिन्हें <b>इंडेंटेशन</b> से चिह्नित किया जाता है: Python में कोष्ठक नहीं होते, इसलिए इंडेंट खुद बताता है कि कौन-सी पंक्तियाँ <code>while</code> की हैं। हर स्तर पर चार स्पेस परंपरा है। ब्लॉक खोलने वाली पंक्ति कोलन पर खत्म होती है।</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "पास दर पास एक लूप",
  },
  {
    kicker: '2.1', title: "शर्तें", sub: "तुलनाएँ, and, or, not",
    body: `
      <p class="lede"><b>शर्त</b> वह व्यंजक है जिसका मान <code>True</code> या <code>False</code> होता है। तुलनाएँ <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> और <code>&gt;=</code> हर एक ऐसा मान देती है।</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code> मान देता है और <code>==</code> तुलना करता है: <code>age == 16</code> एक प्रश्न पूछता है, <code>age = 16</code> एक नाम बाँधता है। <code>and</code> तब True होता है जब दोनों पक्ष True हों, <code>or</code> तब जब कम से कम एक हो, और <code>not</code> मान को पलट देता है। <code>not</code> सबसे कसकर बाँधता है, फिर <code>and</code>, फिर <code>or</code>। Python <b>श्रृंखलाबद्ध</b> तुलनाएँ भी करने देता है: <code>13 &lt;= age &lt;= 19</code> का अर्थ <code>13 &lt;= age and age &lt;= 19</code> है।</p>
      <p><code>and</code> और <code>or</code> <b>शॉर्ट-सर्किट</b> करते हैं: उत्तर पता चलते ही वे रुक जाते हैं। पंक्ति 5 में <code>age == 16</code> पहले से True है, इसलिए <code>or</code> कभी <code>age / 0</code> का मूल्यांकन नहीं करता, और कोई ZeroDivisionError नहीं होता: यह ${bl[3]} प्रिंट करता है। सुरक्षित जाँच पहले रखना (<code>x != 0 and 10 / x &gt; 1</code>) एक आम सुरक्षा उपाय है। वे हमेशा True या False नहीं, बल्कि वह ऑपरेंड लौटाते हैं जिसने निर्णय किया: <code>"" or "guest"</code> और <code>0 and 5</code> ${outLines(T.operands)[0].split(' ').map(code).join(' and ')} हैं।</p>
      <p>कोई भी मान शर्त में आ सकता है। <b>Falsy</b> मान False गिने जाते हैं: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, खाली स्ट्रिंग और खाली कंटेनर। बाकी सब <b>truthy</b> हैं, स्ट्रिंग <code>"0"</code> भी: आखिरी पंक्ति ${bl[4]} प्रिंट करती है।</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "शर्तें",
  },
  {
    kicker: '2.2', title: "if, elif और else", sub: "पहली सही शर्त जीतती है",
    body: `
      <p class="lede"><code>if</code> अपना ब्लॉक तभी चलाता है जब उसकी शर्त सही हो। <code>elif</code> (“else if”) एक और जाँच जोड़ता है, जो तभी आज़माई जाती है जब उसके ऊपर की हर जाँच गलत रही, और <code>else</code> जो बचे उसे पकड़ लेता है।</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>जाँचें ऊपर से नीचे चलती हैं, और <b>पहली</b> सही जाँच जीतती है: उसका ब्लॉक चलता है, और शृंखला का बाकी हिस्सा छोड़ दिया जाता है। ${val(T.grade, 'score')} का स्कोर <code>score &gt;= 90</code> में विफल होता है, <code>score &gt;= 80</code> में पास होता है, और ${val(T.grade, 'grade')} पाता है; वह कम से कम 70 भी है, पर वह जाँच कभी की ही नहीं जाती। चित्र चार स्कोर सीढ़ी से नीचे गिराता है।</p>
      ${tbl(['score', "पहली सही जाँच", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>इसलिए जाँचों का क्रम मायने रखता है: <code>score &gt;= 70</code> पहले रखने पर हर पास होने वाले स्कोर को C मिलता। <code>if</code> को न <code>elif</code> चाहिए, न <code>else</code>; <code>else</code> के बिना, हर जाँच गलत होने पर कुछ नहीं चलता। अलग-अलग <code>if</code> कथन, <code>elif</code> शृंखला के विपरीत, हर एक की अलग से जाँच होती है।</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "एक if / elif / else शृंखला",
  },
  {
    kicker: '2.3', title: "while लूप", sub: "शर्त के गलत होने तक दोहराएँ",
    body: `
      <p class="lede"><code>while</code> लूप अपनी शर्त जाँचता है, शर्त सही हो तो बॉडी चलाता है, और फिर जाँचने लौटता है। जब जाँच गलत हो, प्रोग्राम लूप के बाद आगे बढ़ता है।</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p>हर पास में <code>n</code> दुगुना होता है: ${dbSeq.join(', ')}। ${dbSteps} पास के बाद वह ${dbN} है, जाँच <code>n &lt;= 20</code> गलत है, और लूप खत्म हो जाता है। बॉडी कभी 20 से ऊपर के <code>n</code> के साथ नहीं चलती, पर <code>n</code> उससे ऊपर पहुँच सकता है: जाँच हर पास के शुरू में ही होती है।</p>
      <p>हर पास को शर्त को गलत बनाने की ओर बढ़ना चाहिए। अगर बॉडी में कुछ <code>n</code> को नहीं बदलता, तो लूप कभी खत्म नहीं होता: <b>अनंत लूप</b> (चलते प्रोग्राम को Ctrl-C से रोकें)। अगर शर्त शुरू से गलत है, तो बॉडी शून्य बार चलती है।</p>
      <p>जब पासों की संख्या पहले से पता न हो तब <code>while</code> इस्तेमाल करें: जब तक यूज़र “quit” टाइप न करे, जब तक कोई मान काफ़ी करीब न आ जाए, जब तक अंक खत्म न हो जाएँ।</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "20 से आगे निकलने तक दुगुना करना",
  },
  {
    kicker: '2.4', title: "for लूप और range", sub: "हर आइटम के लिए एक पास",
    body: `
      <p class="lede"><code>for</code> लूप अनुक्रम के हर आइटम के लिए अपनी बॉडी एक बार चलाता है, लूप चर को बारी-बारी से हर एक से बाँधते हुए। <code>range</code> लूप के लिए पूर्णांकों का अनुक्रम बनाता है।</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … stop तक, stop शामिल नहीं"], ["<code>range(start, stop)</code>", "start, start + 1, … stop शामिल नहीं"], ["<code>range(start, stop, step)</code>", "start, start + step, …, stop से पहले रुकते हुए; ऋणात्मक step नीचे गिनता है"]])}
      <p>चित्र पूर्णांकों पर कूदता है। <code>stop</code> कभी शामिल नहीं होता, इसलिए <code>range(5)</code> में ठीक 5 मान हैं, 0 से 4, और <code>range(a, b)</code> में <code>b - a</code>। ${code('range(2, 11, 3)')} 8 पर रुकता है, क्योंकि अगला कदम, 11, 11 से कम नहीं है। ऋणात्मक कदम के साथ <code>range(10, 0, -3)</code> 0 से ऊपर रहते हुए नीचे गिनता है।</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>स्ट्रिंग भी एक अनुक्रम है: <code>for ch in "abc"</code> उसके अक्षर क्रम से लेता है। जब पास पता हों (हर आइटम, या <i>n</i> बार) तब <code>for</code> इस्तेमाल करें, और जब न हों तब <code>while</code>।</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "जमा करना", sub: "कुल और गिनती, पास दर पास बनते हुए",
    body: `
      <p class="lede">कई लूप उत्तर बनाते हैं: लूप से पहले तय किया गया नाम (<b>संचयक</b>), जो हर पास में अपडेट होता है, और उसके बाद इस्तेमाल होता है।</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code> और <code>count</code> 0 से शुरू होते हैं। लूप <code>k</code> = 1 से 5 तक जाता है; <code>if</code> केवल विषम को आगे जाने देता है, इसलिए <code>total</code> ${acSeq.slice(0, -1).join(', ')} बनता है, फिर ${acTotal} (${acKs.join(' + ')}) और <code>count</code> ${acCount}। चित्र हर नाम का बदलाव होते ही दिखाता है।</p>
      <p>इस पैटर्न के तीन भाग हैं, और हर गलती का एक क्लासिक लक्षण है। लूप से पहले संचयक तय करना भूल जाएँ तो पहला <code>+=</code> NameError उठाता है। उसे लूप के <i>भीतर</i> तय करें तो वह हर पास में फिर से शुरू होता है। उसे लूप के भीतर प्रिंट करें तो उत्तर के बजाय हर आंशिक कुल मिलता है।</p>
      <p>शुरुआती मान संक्रिया के अनुरूप होता है: योग या गिनती के लिए 0, गुणनफल के लिए 1, स्ट्रिंग बनाने के लिए <code>""</code>, और अधिकतम के लिए पहला आइटम (या <code>None</code>)।</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "विषम संख्याओं का योग और गिनती",
  },
  {
    kicker: '2.6', title: "नेस्टेड लूप", sub: "लूप के अंदर लूप",
    body: `
      <p class="lede">लूप की बॉडी में दूसरा लूप हो सकता है। भीतरी लूप बाहरी के हर एक पास के लिए अपने सभी पास चलाता है।</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>बाहरी लूप <code>row</code> को 1, 2 और 3 करता है। हर एक के लिए <code>line</code> खाली से शुरू होती है और भीतरी लूप हर पास में एक तारा जोड़ता है, कुल <code>row</code> पास, फिर पंक्ति प्रिंट होती है। भीतरी range बाहरी चर पर निर्भर है, जिससे त्रिभुज बनता है; भीतरी बॉडी कुल ${rows.join(' + ')} = ${passes(T.nested, 3)} बार चलती है।</p>
      <p>निश्चित range के साथ गिनती गुणा होती है: 10 पास वाला बाहरी लूप 10 वाले भीतरी लूप के चारों ओर भीतरी बॉडी को 100 बार चलाता है। यही गुणनफल नेस्टेड लूपों को बड़े डेटा पर धीमा बनाता है (अध्याय 7)।</p>
      <p>इंडेंटेशन दिखाता है कि पंक्ति किस लूप की है: <code>print(line)</code> बाहरी लूप की बॉडी में है, भीतरी की में नहीं, इसलिए हर row पर एक बार चलता है।</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "हर row के लिए एक भीतरी लूप",
  },
  {
    kicker: '2.7', title: "break और continue", sub: "लूप से जल्दी निकलना",
    body: `
      <p class="lede"><code>continue</code> मौजूदा पास का बाकी हिस्सा छोड़कर अगले पास पर जाता है। <code>break</code> लूप को तुरंत छोड़ देता है।</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code> अपने आप कभी नहीं रुकता: <code>break</code> ही बाहर निकलने का एकमात्र रास्ता है। ${j0 + 1} विषम है पर 7 का गुणज नहीं; ${j0 + 2} सम है, इसलिए <code>continue</code> उसके नीचे की जाँच छोड़ देता है; ${outLines(T.jump)[0]} विषम है और 7 का गुणज है, इसलिए <code>break</code> लूप खत्म करता है। Python लूप के बाद की पहली पंक्ति पर जाता है।</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>लूप में <code>else</code> ब्लॉक हो सकता है, जो तभी चलता है जब लूप बिना <code>break</code> के पूरा हुआ। यहाँ 2 से 6 तक कोई भाजक 7 को विभाजित नहीं करता, लूप खत्म हो जाता है, और <code>else</code> बताता है कि 7 अभाज्य है। <code>break</code> और <code>continue</code> केवल उसी सबसे भीतरी लूप पर असर डालते हैं जिसमें वे हैं।</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "छोड़ना, फिर रुकना",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "शर्तें, क्रम से जाँची गईं। पहली जो सही हो वही तय करती है; बाकी कभी नहीं जाँची जातीं।", facts: s => [['score', la(s).s], ["पहली सही", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "कोई नहीं: else"]] },
  links: { text: "अगर कोई जाँच गलत है, तो अगली पर; अगर सही है, तो उसका ब्लॉक चलता है और शृंखला खत्म हो जाती है।", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "चार ब्लॉक। किसी भी स्कोर के लिए ठीक एक चलता है।", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "जिस स्कोर को ग्रेड दिया जा रहा है, पहली सही शर्त तक गिरता हुआ।", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "पूर्णांक 0 से 12, जिन पर range गिनता है।", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "हर कदम अंतिम मान में step जोड़ता है: धनात्मक step के लिए आगे, ऋणात्मक के लिए पीछे।", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop: range उस तक पहुँचने से पहले खत्म हो जाता है, इसलिए वह कभी मानों में नहीं होता।", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
