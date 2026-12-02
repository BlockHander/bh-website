// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "स्मार्ट कॉन्ट्रैक्ट", sub: "चेन पर रहने वाले प्रोग्राम",
    body: `
      <p class="lede">बिटकॉइन की स्क्रिप्ट केवल यह तय करती हैं कि कौन एक सिक्का खर्च कर सकता है। Ethereum (2015) किसी को भी <b>स्मार्ट कॉन्ट्रैक्ट</b> डिप्लॉय करने देता है: एक प्रोग्राम जिसका अपना पता, अपना बैलेंस और अपना स्टोरेज होता है, और जिसे हर नोड ठीक एक ही तरह चलाता है।</p>
      <p>कॉन्ट्रैक्ट अपने आप कुछ नहीं करता। वह तब चलता है जब कोई ट्रांज़ैक्शन उसके किसी फ़ंक्शन को कॉल करता है, और उसका स्टोरेज अगली कॉल के लिए नतीजा रखता है। Solidity में लिखा यह कॉन्ट्रैक्ट अपने कॉल करने वालों को गिनता है:</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>हर नोड हर कॉल चलाता है और उसे वही नया स्टोरेज मिलना चाहिए, इसलिए कॉन्ट्रैक्ट घड़ी नहीं पढ़ सकते, सिक्का नहीं उछाल सकते और वेब पेज नहीं ला सकते: चेन के बाहर की कोई भी चीज़ ट्रांज़ैक्शन के ज़रिए ही लानी पड़ती है।</p>
      <p>यह अध्याय उस मशीन को समझाता है जो इन्हें चलाती है (6.1), उसका खर्च चुकाना (6.2), एक क्लासिक बग (6.3), टोकन (6.4), और बेस चेन से ज़्यादा काम करने के दो तरीके (6.5, 6.6)।</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "increment() की तीन कॉल",
  },
  {
    kicker: '6.1', title: "EVM", sub: "एक स्टैक मशीन, हर चरण का भुगतान होता है",
    body: `
      <p class="lede">कॉन्ट्रैक्ट <b>Ethereum Virtual Machine</b> के लिए बाइटकोड में कंपाइल होते हैं: 256-बिट शब्दों वाली एक स्टैक मशीन, बिटकॉइन स्क्रिप्ट जैसी, पर लूप, स्टोरेज और अन्य कॉन्ट्रैक्ट को कॉल के साथ।</p>
      <p>हर ओपकोड अपने इनपुट स्टैक से निकालता है और नतीजा उस पर रखता है। आकृति एक ऐसा प्रोग्राम चलाती है जो (2 + 3) × 4 निकालता है:</p>
      ${tbl(['opcode', "इसके बाद स्टैक", "अब तक की गैस"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>हर ओपकोड की एक तय <b>गैस</b> लागत होती है: ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}। स्टोरेज में लिखना कहीं अधिक महँगा है (हज़ारों गैस), क्योंकि हर नोड को उसे हमेशा के लिए रखना पड़ता है।</p>
      <p>लूप की अनुमति है, इसलिए कोई प्रोग्राम कभी रुक न भी सकता है। गैस इसे हल करती है: ट्रांज़ैक्शन एक गैस सीमा तय करता है, और प्रोग्राम की गैस खत्म हो जाए तो उसे रोक दिया जाता है, उसके बदलाव पलट दिए जाते हैं, और इस्तेमाल हुई गैस का भुगतान फिर भी होता है।</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "बाइटकोड, स्टैक और गैस",
  },
  {
    kicker: '6.2', title: "गैस शुल्क", sub: "एक बेस फ़ी जो जला दी जाती है",
    body: `
      <p class="lede">ट्रांज़ैक्शन का शुल्क = इस्तेमाल हुई गैस × प्रति गैस कीमत। ether का एक सादा ट्रांसफ़र ${n0(M.TRANSFER_GAS)} गैस लेता है। London अपग्रेड (अगस्त 2021, EIP-1559) के बाद कीमत के दो भाग हैं:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>बेस फ़ी</b> प्रोटोकॉल तय करता है और उसे <b>जला</b> दिया जाता है, यानी किसी को दिए बिना नष्ट कर दिया जाता है। <b>टिप</b> ब्लॉक के प्रस्तावक को मिलती है। हर ब्लॉक का एक गैस लक्ष्य होता है, उसकी सीमा का आधा; अगले ब्लॉक की बेस फ़ी तब बढ़ती है जब ब्लॉक लक्ष्य से ज़्यादा भरा हो और तब घटती है जब कम भरा हो, अधिकतम 12.5% तक:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>आकृति में चार भरे ब्लॉक ${M.BASE0} gwei को बढ़ाकर ${M.BASES[4].toFixed(2)} gwei कर देते हैं (हर बार ×1.125); दो खाली ब्लॉक उसे हर बार 12.5% घटा देते हैं। ${n0(M.LIMIT)}-गैस की सीमा के साथ एक ब्लॉक में अधिकतम ${n0(M.MAX_TRANSFERS)} सादे ट्रांसफ़र आते हैं, यानी लगभग ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} प्रति सेकंड।</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "माँग के अनुसार चलती बेस फ़ी",
  },
  {
    kicker: '6.3', title: "रीएंट्रेंसी", sub: "वह बग जिसने Ethereum को बाँट दिया",
    body: `
      <p class="lede">जो कॉन्ट्रैक्ट ether भेजता है, वह नियंत्रण पाने वाले को सौंप देता है, जो कोई दूसरा कॉन्ट्रैक्ट हो सकता है और प्राप्त होने पर कोड चलाता है। अगर भेजने वाले ने अपनी स्थिति अभी अपडेट नहीं की है, तो वह कोड वापस भीतर कॉल कर सकता है।</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>वॉल्ट पहले भेजता है (लाल) और बाद में बैलेंस शून्य करता है (नीला)। हमलावर का कॉन्ट्रैक्ट भेजने के भीतर से ही फिर withdraw() कॉल करता है; उसका बैलेंस हर बार अब भी ${M.DEPOSIT} ETH दिखाता है, और आकृति में ${M.DRAIN.length} कॉल सारे ${M.VAULT} ETH ले लेती हैं।</p>
      <p>इसका हल: बाहर कॉल करने से पहले स्थिति अपडेट करें (“checks, effects, interactions”)।</p>
      <p>${M.DAO.date} को इस बग ने The DAO से लगभग ${M.DAO.eth} ETH निकाल लिए, जो एक कॉन्ट्रैक्ट द्वारा चलाया जाने वाला क्राउडफ़ंडेड वेंचर फ़ंड था। ${M.DAO.fork} को Ethereum ने फ़ंड लौटाने के लिए हार्ड फ़ोर्क किया। जिन्होंने फ़ोर्क ठुकराया, उन्होंने मूल चेन रखी, जो अब Ethereum Classic है।</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "बार-बार निकासी",
  },
  {
    kicker: '6.4', title: "टोकन", sub: "कॉन्ट्रैक्ट के भीतर एक बही-खाता",
    body: `
      <p class="lede"><b>टोकन</b> चेन का सिक्का नहीं है। वह एक कॉन्ट्रैक्ट है जो पतों से मात्राओं की एक तालिका रखता है और कॉल होने पर उसे बदलता है।</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p><b>ERC-20</b> मानक (प्रस्तावित 2015) नाम, transfer, balanceOf, approve और कुछ और तय करता है, ताकि वॉलेट और एक्सचेंज किसी भी टोकन को एक ही तरह सँभाल सकें। आकृति में ${M.SENDS.length} ट्रांसफ़र तीन धारकों के बीच टोकन ले जाते हैं; कुल ${M.SUPPLY} ही रहता है।</p>
      <p><b>ERC-721</b> टोकन नॉन-फ़ंजिबल होते हैं: हर एक की अपनी id और एक मालिक होता है, इसलिए तालिका मालिकों से मात्राओं की जगह id से मालिकों को जोड़ती है।</p>
      <p>क्योंकि टोकन केवल एक तालिका है, कॉन्ट्रैक्ट लिखने वाला उसके नियम तय करता है: कुछ और टोकन बना सकते हैं या खाते फ़्रीज़ कर सकते हैं। कोड पढ़ने से पता चलता है कि टोकन असल में क्या है।</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "एक कॉन्ट्रैक्ट में बैलेंस",
  },
  {
    kicker: '6.5', title: "रोलअप", sub: "कहीं और चलाओ, यहाँ निपटाओ",
    body: `
      <p class="lede">हर नोड हर ट्रांज़ैक्शन चलाता है, इसलिए बेस चेन धीमी है और उसकी जगह कम है। <b>रोलअप</b> ट्रांज़ैक्शन एक अलग चेन पर चलाता है और उन्हें संपीड़ित बैच में बेस चेन पर पोस्ट करता है, नतीजे वाली स्थिति की एक प्रतिबद्धता के साथ।</p>
      <p>क्योंकि डेटा बेस चेन पर है, कोई भी रोलअप की स्थिति फिर से बना सकता है, और उपयोगकर्ता हमेशा निकासी कर सकते हैं। सवाल यह है कि बेस चेन को कैसे पता चले कि बैच की नई स्थिति सही है:</p>
      ${tbl(['', "ऑप्टिमिस्टिक रोलअप", "ZK रोलअप"], [['assumes', "चुनौती न मिले तो वैध", 'nothing'], ['proof', "फ़्रॉड प्रूफ़, अगर कोई आपत्ति करे", "हर बैच के साथ एक वैधता प्रमाण"], ['withdrawal', `चुनौती की अवधि का इंतज़ार करता है (लगभग ${M.CHALLENGE_DAYS} दिन)`, "प्रमाण सत्यापित होते ही"]])}
      <p>आकृति में ${M.BATCH * M.BATCHES} रोलअप ट्रांज़ैक्शन ${M.BATCHES} पोस्टिंग बन जाते हैं। Dencun अपग्रेड (${M.BLOBS}, EIP-4844) के बाद रोलअप अपना डेटा सस्ते <b>ब्लॉब</b> के रूप में पोस्ट करते हैं, जिन्हें नोड लगभग 18 दिन रखते हैं।</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "कई ट्रांज़ैक्शन, एक बैच",
  },
  {
    kicker: '6.6', title: "पेमेंट चैनल", sub: "दो ट्रांज़ैक्शन, कई भुगतान",
    body: `
      <p class="lede">जो दो पक्ष अक्सर एक-दूसरे को भुगतान करते हैं, वे एक <b>चैनल</b> में धन लॉक कर सकते हैं: एक ऑन-चेन ट्रांज़ैक्शन सिक्कों को एक कॉन्ट्रैक्ट (या 2-of-2 मल्टीसिग) के अधीन रखता है जिसे दोनों के हस्ताक्षर चाहिए।</p>
      <p>फिर हर भुगतान उस धन का बस एक नया बँटवारा है, जिस पर दोनों हस्ताक्षर करते हैं और दोनों रखते हैं, पर प्रसारित नहीं करते। आकृति में Alice, Bob को ${M.PAY} ETH ${M.NPAY} बार भेजती है; बँटवारा ${M.CHAN[0].join(' | ')} से ${M.CHAN[M.NPAY].join(' | ')} हो जाता है। केवल अंतिम बँटवारा बंद करने वाले ट्रांज़ैक्शन में पोस्ट होता है।</p>
      <p>अगर कोई पक्ष अपने पक्ष में झुका पुराना बँटवारा पोस्ट कर दे, तो दूसरे के पास नया हस्ताक्षरित बँटवारा पोस्ट करने की एक अवधि होती है, और बिटकॉइन के <b>Lightning Network</b> में धोखा देने वाला चैनल का सब कुछ खो देता है। इसलिए हर पक्ष को चेन पर नज़र रखनी होती है, या ऐसा करने के लिए वॉचटावर को भुगतान करना होता है।</p>
      <p>चैनल जुड़कर नेटवर्क बनाते हैं: Alice, Carol तक चैनल के बिना भी Bob के ज़रिए भुगतान कर सकती है, हैश-लॉक्ड भुगतानों से जो पूरे रास्ते पर निपटते हैं या बिल्कुल नहीं।</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "चैनल के भीतर भुगतान",
  },
];

export const PLATES = {
  contract: { text: "एक कॉन्ट्रैक्ट: किसी पते पर कोड, जिसे हर नोड तब चलाता है जब भी उसे कॉल किया जाए।", facts: () => [['functions', 'increment()']] },
  storage: { text: "कॉन्ट्रैक्ट का स्टोरेज: एक संख्या, जो कॉल के बीच चेन पर रखी रहती है।", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "तीन ट्रांज़ैक्शन, हर एक increment() को कॉल करता है।", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "चलती हुई एक कॉल: count = count + 1।", facts: () => [['function', 'increment()']] },
  program: { text: "बाइटकोड, हर चरण में एक ओपकोड।", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "स्टैक: ऊपरी शब्द लाल है।", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "अब तक इस्तेमाल हुई गैस: हर ओपकोड की लागत तय है।", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["पूरा प्रोग्राम", M.GAS_TOTAL]] },
  basefee: { text: "हर ब्लॉक में बेस फ़ी, gwei प्रति गैस में। इसे जला दिया जाता है।", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "हर ब्लॉक में इस्तेमाल हुई गैस उसकी सीमा के हिस्से के रूप में; लक्ष्य 50% है।", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "वॉल्ट: बैलेंस शून्य करने से पहले भेजता है।", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "हमलावर का कॉन्ट्रैक्ट: ether मिलने पर वह फिर withdraw() को कॉल करता है।", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "वॉल्ट का ether: एक सिक्का हमलावर की जमा राशि है, बाकी दूसरों के हैं।", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → send → receive → withdraw, इससे पहले कि बैलेंस कभी शून्य हो।", facts: () => [["इसे खाली करने के लिए कॉल", M.DRAIN.length]] },
  balances: { text: "balanceOf: टोकन के धारकों और मात्राओं की तालिका।", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "पिछले ट्रांसफ़र से बदले दो बैलेंस।", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "रोलअप: एक अलग चेन जहाँ ट्रांज़ैक्शन चलते हैं।", facts: () => [["बैच का आकार", M.BATCH]] },
  txs: { text: "अगले बैच की प्रतीक्षा में रोलअप ट्रांज़ैक्शन।", facts: s => [["अब तक", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "बेस चेन, जो हर बैच का डेटा और स्थिति की प्रतिबद्धता रखती है।", facts: () => [["2024 से डेटा", 'blobs']] },
  batch: { text: "एक बैच: कई रोलअप ट्रांज़ैक्शन बेस चेन की एक पोस्टिंग में।", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice और Bob: दोनों हर नए बँटवारे पर हस्ताक्षर करते हैं।", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "चैनल का धन, Alice (नीला) और Bob (लाल) के बीच बँटा हुआ।", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["गोलक", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "चेन को दिखने वाले केवल दो ट्रांज़ैक्शन: खोलना और बंद करना।", facts: () => [["ऑन चेन", 2], ['payments', M.NPAY]] },
};
