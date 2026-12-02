// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "आवश्यकताएँ, इच्छाएँ, वस्तुएँ और सेवाएँ", sub: "पैसा, चुनाव और बचत",
    body: `
      <p class="lede">लोग <b>पैसे</b> से चीज़ें खरीदते हैं।</p>
      <p>यहाँ एक सेब की कीमत ${$(M.PRICE0)} है। खरीदार विक्रेता को एक क्वार्टर देता है। विक्रेता खरीदार को एक सेब देता है।</p>
      <p>कीमत यह है कि किसी चीज़ पर कितना पैसा लगता है। (इस अध्याय की कीमतें कल्पित हैं।)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `${$(M.PRICE0)} का एक सेब`,
  },
  {
    kicker: '5.1', title: "ज़रूरतें और इच्छाएँ", sub: "जो हमारे पास होना ही चाहिए, और जो हम चाहेंगे",
    body: `
      <p class="lede"><b>ज़रूरतें</b> वे चीज़ें हैं जो जीने के लिए हमारे पास होनी ही चाहिए।</p>
      <p>खाना, पानी, कपड़े और घर ज़रूरतें हैं।</p>
      <p class="lede"><b>इच्छाएँ</b> वे चीज़ें हैं जो हम पाना चाहेंगे। हम उनके बिना भी जी सकते हैं।</p>
      <p>एक खिलौना और एक वीडियो गेम इच्छाएँ हैं।</p>
      <p>पहले ज़रूरतों का ध्यान रखिए। फिर इच्छाओं के बारे में सोचिए।</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "ज़रूरतों और इच्छाओं को छाँटना",
  },
  {
    kicker: '5.2', title: "वस्तुएँ और सेवाएँ", sub: "जो चीज़ें हम खरीदते हैं, और हमारे लिए किए गए काम",
    body: `
      <p class="lede"><b>वस्तुएँ</b> वे चीज़ें हैं जिन्हें आप छू सकते हैं और इस्तेमाल कर सकते हैं। रोटी, सेब और जूते वस्तुएँ हैं।</p>
      <p class="lede"><b>सेवाएँ</b> वे काम हैं जो लोग आपके लिए करते हैं। बाड़ पर रंग करना, बाल काटना और पढ़ाना सेवाएँ हैं।</p>
      <p><b>उत्पादक</b> वस्तुएँ बनाता है या सेवाएँ देता है। <b>उपभोक्ता</b> उन्हें खरीदता और इस्तेमाल करता है। आप एक उपभोक्ता हैं!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "एक नानबाई और एक पेंटर",
  },
  {
    kicker: '5.3', title: "चुनाव करना", sub: "हर चीज़ के लिए पर्याप्त पैसा नहीं",
    body: `
      <p class="lede">हम वह सब कुछ नहीं पा सकते जो हम चाहते हैं। इसलिए हमें <b>चुनना</b> पड़ता है।</p>
      <p>मेरे पास ${$(M.HAVE3)} हैं। गेंद की कीमत ${$(M.BALL3)} है। किताब की कीमत ${$(M.BOOK3)} है।</p>
      <p>${$(M.HAVE3)} एक के लिए काफ़ी है, दोनों के लिए नहीं। अगर मैं गेंद खरीदता हूँ, तो मैं किताब छोड़ देता हूँ।</p>
      <p>हर चुनाव का मतलब कुछ छोड़ना होता है।</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "गेंद या किताब",
  },
  {
    kicker: '5.4', title: "पैसा कमाना", sub: "लोग आय कमाने के लिए काम करते हैं",
    body: `
      <p class="lede">लोग पैसा कमाने के लिए नौकरियों में <b>काम</b> करते हैं। जो पैसा वे कमाते हैं उसे <b>आय</b> कहते हैं।</p>
      <p>यह मज़दूर डिब्बों को दुकान में ले जाता है। हर डिब्बे के लिए मज़दूरी ${$(M.PAY4)} है। ${M.BOXES4} डिब्बों के बाद मज़दूर ने ${$(M.BOXES4 * M.PAY4)} कमाए हैं।</p>
      <p>लोग अपनी आय से ज़रूरतें और इच्छाएँ खरीदते हैं।</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} डिब्बे, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "बचत", sub: "पैसा बाद में इस्तेमाल करने के लिए रखना",
    body: `
      <p class="lede"><b>बचाना</b> यानी पैसा बाद में इस्तेमाल करने के लिए रखना।</p>
      <p>एक पतंग की कीमत ${$(M.KITE5)} है। हर हफ़्ते जार में ${$(M.SAVE5)} डालिए। ${M.WEEKS5} हफ़्तों के बाद ${$(M.KITE5)} हो जाते हैं: पतंग के लिए काफ़ी।</p>
      <p>लोग पैसा <b>बैंक</b> में भी बचाते हैं। बैंक पैसे को सुरक्षित रखता है।</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "पतंग के लिए बचत",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "विक्रेता सेब बेचता है।", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "खरीदार वस्तुओं के लिए पैसे देता है।", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "सेब एक वस्तु है।", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "एक क्वार्टर।", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "ज़रूरतें: जीने के लिए हमारे पास होनी ही चाहिए।", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "इच्छाएँ: पाकर अच्छा लगे।", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "नानबाई वस्तुओं का उत्पादक है।", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "रोटी एक वस्तु है।", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "पेंटर एक सेवा देता है।", facts: s => [["रंगे गए तख़्ते", `${M.painted2(s.c)}`]] },
  fence2: { text: "बाड़ पर रंग करना एक सेवा है।", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "दो चीज़ें जो मैं चाहता हूँ।", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "मेरा चुनाव।", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "जो मैं छोड़ता हूँ।", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "एक चीज़ के लिए काफ़ी।", facts: () => [["मेरे पास है", $(M.HAVE3)], ["दोनों की कीमत", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "एक काम: डिब्बे ले जाना।", facts: s => [["ले जाए गए डिब्बे", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "मज़दूर आय कमाता है।", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `हर डिब्बे के लिए ${$(M.PAY4)}।`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "बचत करने के लिए एक जार।", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "हर हफ़्ते एक क्वार्टर।", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "लक्ष्य।", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "बैंक पैसे को सुरक्षित रखता है।", facts: () => [['money', "सुरक्षित रखा गया"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
