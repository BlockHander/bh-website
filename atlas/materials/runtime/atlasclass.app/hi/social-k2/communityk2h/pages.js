// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "मेरा समुदाय", sub: "जगहें, मददगार और आना-जाना",
    body: `
      <p class="lede"><b>समुदाय</b> वह जगह है जहाँ लोग साथ रहते, काम करते और खेलते हैं।</p>
      <p>यह घर, स्कूल और दुकानें हैं। सबसे बढ़कर, यह <b>लोग</b> हैं।</p>
      <p>पड़ोसी एक-दूसरे की मदद करते हैं।</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "हमारी गली",
  },
  {
    kicker: '4.1', title: "समुदाय की जगहें", sub: "जहाँ लोग रहते, सीखते, काम करते और खेलते हैं",
    body: `
      <p class="lede">समुदाय की हर जगह का एक काम होता है।</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b>: ${what}।</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "कस्बे की जगहें",
  },
  {
    kicker: '4.2', title: "समुदाय के मददगार", sub: "वे लोग जिनका काम हम सबकी मदद करता है",
    body: `
      <p class="lede">बहुत-से लोग पूरे समुदाय की मदद के लिए काम करते हैं।</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b> ${what}।</li>`).join('')}</ul>
      <p>आप भी मदद कर सकते हैं: दयालु बनिए, और नियमों का पालन कीजिए।</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "दमकल गाड़ी निकलती है",
  },
  {
    kicker: '4.3', title: "शहर, उपनगर और गाँव", sub: "तीन तरह के समुदाय",
    body: `
      <p class="lede">सभी समुदाय एक जैसे नहीं होते।</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>गाँवों के खेत वह बहुत-सा खाना उगाते हैं जो शहर के लोग खाते हैं।</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "शहर से गाँव तक",
  },
  {
    kicker: '4.4', title: "आना-जाना", sub: "लोग और सामान एक जगह से दूसरी जगह जाते हैं",
    body: `
      <p class="lede">लोगों को एक जगह से दूसरी जगह जाना होता है।</p>
      <p>वे पैदल चलते हैं, साइकिल चलाते हैं, कार चलाते हैं, या बस या रेलगाड़ी लेते हैं।</p>
      <p>बस एक साथ बहुत-से लोगों को ले जाती है। वह बस-अड्डों पर रुकती है। यहाँ ${M.WAITING4.join(', then ')} लोग चढ़ते हैं: कुल ${M.RIDERS4} सवारियाँ।</p>
      <p>ट्रक, रेलगाड़ियाँ, जहाज़ और हवाई जहाज़ <b>सामान</b> भी ले जाते हैं, जैसे खाना और खिलौने।</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "बस का रास्ता",
  },
  {
    kicker: '4.5', title: "इसे बेहतर बनाना", sub: "अपने समुदाय के लिए मिलकर काम करना",
    body: `
      <p class="lede">लोग अपने समुदाय को एक बेहतर जगह बना सकते हैं।</p>
      <p>यहाँ पड़ोसी पार्क की सफ़ाई करते हैं। वे कचरे के ${M.TRASH5} टुकड़े उठाते हैं। फिर वे ${M.TREES5} नए पेड़ लगाते हैं।</p>
      <p>जब हम मिलकर काम करते हैं, तो बड़ा काम भी हो जाता है।</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "पार्क की सफ़ाई",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "एक गली में घर, एक स्कूल और एक दुकान।", facts: () => [['places', '5']] },
  people0: { text: "यहाँ रहने और काम करने वाले लोग।", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "हर जगह का एक काम होता है।", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "जिस जगह का नाम अभी बताया गया है।", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "दमकल गाड़ी यहाँ इंतज़ार करती है।", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "यहाँ किसी को मदद चाहिए।", facts: () => [['called', "दमकल केंद्र"]] },
  truck2: { text: "दमकलकर्मी मदद के लिए गाड़ी चलाकर जाते हैं।", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "दमकलकर्मी लोगों को सुरक्षित रखते हैं।", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "समुदाय में और भी मददगार।", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `शहर: ${M.KINDS3[0][1]}।`, facts: () => [['kind', 'city']] },
  suburb3: { text: `उपनगर: ${M.KINDS3[1][1]}।`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `ग्रामीण: ${M.KINDS3[2][1]}।`, facts: () => [['kind', 'rural']] },
  car3: { text: "कार शहर से गाँव की ओर जाती है।", facts: s => [["अब यहाँ", M.kind3(s.c)]] },
  route4: { text: "बस बार-बार वही चक्कर लगाती है।", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "लोग बस-अड्डों पर इंतज़ार करते हैं।", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "एक बस बहुत-से लोगों को ले जाती है।", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "पार्क सबके लिए है।", facts: () => [["साझा है", "समुदाय"]] },
  bin5: { text: "कचरा कूड़ेदान में डालिए।", facts: s => [["उठाए", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "घास पर कचरा।", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "पड़ोसी मिलकर काम कर रहे हैं।", facts: () => [['neighbors', '3']] },
  trees5: { text: "पार्क के लिए नए पेड़।", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs
