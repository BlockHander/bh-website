// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "डिक्शनरी, समुच्चय और फ़ाइलें", sub: "कुंजी से चीज़ें खोजना",
    body: `
      <p class="lede"><b>डिक्शनरी</b> (<code>dict</code>) <b>कुंजी–मान जोड़ियाँ</b> रखती है: उसे कुंजी दें और वह मान लौटाती है। जहाँ सूची स्थिति से अनुक्रमित होती है, वहाँ डिक्शनरी हर उस चीज़ से अनुक्रमित होती है जो कुंजी हो सकती है, जैसे कोई शब्द।</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>शब्द गिनना इसका क्लासिक उपयोग है। <code>counts.get(w, 0)</code> <code>w</code> खोजता है, और अगर वह अभी नहीं है तो 0 देता है, और <code>counts[w] = … + 1</code> नई गिनती उसी कुंजी के नीचे रखता है। चित्र डिक्शनरी को पास दर पास बढ़ाता है:</p>
      ${tbl(['w', "बाद में counts"], countRows)}
      <p>दूसरा <code>"the"</code> अपनी कुंजी पहले से मौजूद पाता है, इसलिए नई जोड़ी बनाने के बजाय उसकी गिनती 2 हो जाती है। डिक्शनरी की कुंजियाँ अद्वितीय होती हैं।</p>
      <p>डिक्शनरी कितनी भी जोड़ियाँ रखे, कुंजी लगभग उतने ही समय में खोज लेती है, जबकि सूची में खोज सूची बढ़ने पर धीमी होती जाती है। अगला पृष्ठ दिखाता है कैसे।</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "शब्द गिनना",
  },
  {
    kicker: '5.1', title: "हैशिंग", sub: "डिक्शनरी कुंजी कैसे खोजती है",
    body: `
      <p class="lede">डिक्शनरी अपनी जोड़ियाँ <b>हैश टेबल</b> में रखती है, खानों की एक पंक्ति। कुंजी रखने या खोजने के लिए Python कुंजी का <b>हैश</b>, एक संख्या, निकालता है और उससे एक खाना चुनता है, ताकि खोजने के बजाय सीधे वहीं जा सके।</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>चित्र ${M.SLOTS} खानों की तालिका और सबसे सरल नियम इस्तेमाल करता है: खाना = hash % ${M.SLOTS}। छोटे int का हैश वह int खुद होता है (<code>hash(12)</code> ${h12} है, <code>hash(-3)</code> ${hm3}), इसलिए 12 खाना ${mods[0]} में जाता है। लेकिन 20 % ${M.SLOTS} भी ${mods[1]} है: एक <b>टकराव</b>। चित्र 20 को अगले खाली खाने, ${M.PLACED[1].slot}, पर ले जाता है, और फिर 5 को अपना खाना ${mods[2]} भरा मिलता है और वह ${M.PLACED[2].slot} पर चला जाता है।</p>
      <p><code>colors[${M.LOOK}]</code> खोजना वही रास्ता दोहराता है: हैश, खाना ${M.PLACED[2].home} पर जाना, वहाँ दूसरी कुंजी पाना, आगे बढ़ना, और ${M.LOOK} पाना। कम टकरावों के साथ यह तालिका के आकार की परवाह किए बिना एक-दो चरण है।</p>
      <p>यह एक सरल चित्र है। Python की असली तालिका अगले खाने के बजाय खानों के एक उलझे क्रम पर कूदती है, और दो-तिहाई भर जाने पर बढ़ती है (हर कुंजी को फिर से हैश करके), ताकि टकराव कम रहें। स्ट्रिंग के भी हैश होते हैं, उनके अक्षरों से निकाले गए।</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "अपने खाने खोजती कुंजियाँ",
  },
  {
    kicker: '5.2', title: "डिक्शनरी का उपयोग", sub: "खोजना, जोड़ना, बदलना, हटाना",
    body: `
      <p class="lede"><code>d[key]</code> मान पाता है; <code>d[key] = value</code> जोड़ी जोड़ता है, या कुंजी पहले से हो तो मान बदल देता है; <code>del d[key]</code> एक हटाता है।</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "बाद में ages"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> Bo का मान बदलता है; यह दूसरा <code>"Bo"</code> नहीं जोड़ता। वर्ग कोष्ठक से ऐसी कुंजी माँगना जो नहीं है <code>KeyError</code> उठाता है, जैसा आखिरी पंक्ति करती है।</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> त्रुटि के बजाय डिफ़ॉल्ट देता है, और सादा <code>get(key)</code> None देता है। <code>setdefault</code> जोड़ी तभी जोड़ता है जब कुंजी न हो। <code>key in d</code> कुंजी की जाँच करता है, मान की नहीं।</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "जोड़ी गई, बदली गई, हटाई गई जोड़ियाँ",
  },
  {
    kicker: '5.3', title: "डिक्शनरी पर लूप करना", sub: "कुंजियाँ, मान और आइटम",
    body: `
      <p class="lede">डिक्शनरी पर <code>for</code> लूप उसकी कुंजियाँ देता है। <code>d.values()</code> मान देता है, और <code>d.items()</code> हर जोड़ी को टपल के रूप में देता है, जिसे लूप अनपैक कर सकता है।</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>लूप हर जोड़ी को <code>item</code> और <code>n</code> में अनपैक करता है, और जिन आइटमों का कुछ नहीं बचा उन्हें इकट्ठा करता है। <code>sum(stock.values())</code> मानों को जोड़ता है: ${outLines(T.items)[0].split(' ').at(-1)}।</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>Python 3.7 से डिक्शनरी अपनी कुंजियाँ उसी क्रम में रखती है जिसमें वे जोड़ी गई थीं, इसलिए “b” “a” से पहले आता है। <code>sorted(d)</code> कुंजियाँ क्रमबद्ध करके देता है। डिक्शनरी पर लूप करते समय कुंजियाँ न जोड़ें, न हटाएँ: Python <code>RuntimeError</code> उठाता है। इसके बजाय <code>list(d)</code> पर लूप करें।</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "हर जोड़ी, अनपैक की हुई",
  },
  {
    kicker: '5.4', title: "सेट", sub: "अद्वितीय आइटम, कोई क्रम नहीं",
    body: `
      <p class="lede"><b>सेट</b> ऐसे आइटम रखता है जिनमें न दोहराव है, न क्रम: बिना मानों वाली कुंजियों की डिक्शनरी। <code>x in s</code> की जाँच तेज़ है, हैशिंग से, जैसे डिक्शनरी की कुंजियों के लिए।</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "दोनों में मौजूद आइटम (प्रतिच्छेदन)"], ["<code>a | b</code>", "किसी एक में मौजूद आइटम (संघ)"], ["<code>a - b</code>", "a में पर b में नहीं वाले आइटम (अंतर)"], ["<code>a &lt;= b</code>", "True अगर a का हर आइटम b में है (उपसमुच्चय)"]])}
      <p><code>set([3, 1, 3, 2])</code> दोहराया हुआ 3 हटा देता है। चित्र हर सेट को बिना इंडेक्स संख्याओं के आइटमों की एक पंक्ति के रूप में खींचता है, क्योंकि सेट में कोई स्थिति नहीं होती: <code>a[0]</code> एक <code>TypeError</code> है।</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>अलग-अलग आइटम खोजने का सेट सबसे तेज़ तरीका है: “banana” में ${so[0].split(' ')[0]} अलग अक्षर हैं। खाली सेट <code>set()</code> है, क्योंकि <code>{}</code> खाली डिक्शनरी है।</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "दोनों, कोई एक, केवल एक",
  },
  {
    kicker: '5.5', title: "क्या कुंजी हो सकता है", sub: "हैश करने योग्य मान",
    body: `
      <p class="lede">कुंजी <b>हैश करने योग्य</b> होनी चाहिए: उसका हैश कभी बदलना नहीं चाहिए, वरना डिक्शनरी गलत खाने में देखेगी। जो मान बदल नहीं सकते, जैसे ints, स्ट्रिंग और उनके टपल, हैश करने योग्य हैं। सूचियाँ, डिक्शनरियाँ और सेट नहीं हैं।</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>निर्देशांकों का टपल ग्रिड के वर्ग के लिए अच्छी कुंजी बनता है। उसकी जगह सूची रखने पर <code>TypeError</code> उठता है: सूची रखे जाने के बाद बदल सकती थी, और उसके साथ उसका हैश भी।</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>बराबर मानों के हैश बराबर होते हैं, इसलिए कुंजी को उसके बराबर किसी भी मान से खोजा जा सकता है, केवल उसी ऑब्जेक्ट से नहीं। मानों पर ऐसा कोई नियम नहीं: डिक्शनरी के मान कुछ भी हो सकते हैं, सूचियाँ भी।</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "कुंजी के रूप में टपल",
  },
  {
    kicker: '5.6', title: "नेस्टेड डेटा", sub: "डिक्शनरियों की सूचियाँ",
    body: `
      <p class="lede">असली डेटा नेस्टेड होता है: रिकॉर्डों की सूची, हर रिकॉर्ड फ़ील्डों की डिक्शनरी। बाहर से भीतर की ओर, चरण दर चरण इंडेक्स करें।</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> और <code>people[0]</code> एक ही डिक्शनरी, पहले रिकॉर्ड, को दर्शाते हैं, और <code>people[0]["name"]</code> उसका नाम है। लूप बारी-बारी से हर रिकॉर्ड लेता है और उसका <code>"born"</code> फ़ील्ड जोड़ता है, और <code>//</code> पूर्ण संख्या वाला औसत देता है, ${recAvg}।</p>
      <p>चित्र सूची खींचता है, जो ${val(T.records, 'people').split('{').length - 1} डिक्शनरियों को दर्शाती है, जिनमें से हर एक अपने मानों को दर्शाती है: वही फ़्रेम-और-तीर का चित्र, बस एक स्तर और गहरा। JSON, जिस प्रारूप में ज़्यादातर वेब डेटा आता है, ऐसी ही सूचियों और डिक्शनरियों पर सीधे बैठता है (Python का <code>json</code> मॉड्यूल उसे पढ़ता और लिखता है)।</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "रिकॉर्डों की सूची",
  },
  {
    kicker: '5.7', title: "फ़ाइलें पढ़ना और लिखना", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> टेक्स्ट फ़ाइल खोलता है, और फ़ाइल पर <code>for</code> लूप उसकी पंक्तियाँ एक-एक करके देता है, हर एक नई पंक्ति पर खत्म। <code>with</code> अपना ब्लॉक खत्म होने पर फ़ाइल बंद कर देता है, त्रुटि के बाद भी।</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>फ़ाइल <code>scores.txt</code> में नाम और स्कोर की ${M.FILE.length} पंक्तियाँ हैं। हर पंक्ति से नई पंक्ति हटाई जाती है, अल्पविराम पर बाँटी जाती है और अनपैक की जाती है; <code>int</code> स्कोर के पाठ को संख्या बना देता है। कुल इस तरह बढ़ता है: ${totals.join(', ')}।</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>मोड <code>"w"</code> फ़ाइल को लिखने के लिए खोलता है, उसमें जो था उसे बदलकर (<code>"a"</code> अंत में जोड़ता है)। <code>write</code> नई पंक्ति नहीं जोड़ता, इसलिए <code>
</code> खुद लिखें। <code>read()</code> पूरी फ़ाइल को एक स्ट्रिंग के रूप में देता है।</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>जो फ़ाइल मौजूद नहीं है उसे खोलने पर <code>FileNotFoundError</code> उठता है (अध्याय 6 बताता है कि उसे कैसे पकड़ें)। <code>"scores.txt"</code> जैसा सापेक्ष नाम उस फ़ोल्डर में खोजा जाता है जिससे प्रोग्राम चलता है।</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "एक फ़ाइल, पंक्ति दर पंक्ति",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `${M.SLOTS} खानों की हैश टेबल। कुंजी खाना hash(key) % ${M.SLOTS} में जाती है; अगर उस खाने में दूसरी कुंजी है, तो वह आगे बढ़ती है (यहाँ, अगले खाने पर)। कुंजी खोजना वही रास्ता दोहराता है।`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (खाना ${P.home} भरा था)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "जो कुंजी रखी या खोजी जा रही है। उसका हैश, उसके मान से निकाली गई संख्या, तय करता है कि पहले कहाँ देखना है।", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["पहुँचती है", `slot ${ha(s).P.slot}`]] },
  file: { text: `वह फ़ाइल जिसे प्रोग्राम पढ़ता है, पाठ की ${M.FILE.length} पंक्तियाँ। खुली फ़ाइल पर for लूप हर पास में एक पंक्ति लेता है।`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
