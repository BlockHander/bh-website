// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every color name and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "रंग", sub: "प्राथमिक, द्वितीयक, गर्म और ठंडे",
    body: `
      <p class="lede"><b>रंग-चक्र</b> रंगों को इंद्रधनुष के क्रम में एक वृत्त में रखता है।</p>
      <p>इस चक्र में ${M.WHEEL.length} रंग हैं: ${list(M.WHEEL)}। फिर यह वापस लाल पर आ जाता है।</p>
      <p>यह चक्र कलाकारों को रंग मिलाने और आपस में जँचने वाले रंग चुनने में मदद करता है। यहाँ हर फाँक बारी-बारी से आगे आती है।</p>`,
    cam: cam('open', 26, { el: 8 }), lit: 'w_red', look: {}, scene: 'open',
    fig: "रंग-चक्र",
  },
  {
    kicker: "2.1 · कक्षा K–2", title: "प्राथमिक रंग", sub: "लाल, पीला और नीला",
    body: `
      <p class="lede">रंगों के <b>प्राथमिक रंग</b> ${list(M.PRIMARY)} हैं।</p>
      <p>इन्हें दूसरे रंग मिलाकर नहीं बनाया जा सकता। हम इन्हीं से शुरू करते हैं।</p>
      <p>इन ${M.PRIMARY.length} से आप बहुत से दूसरे रंग मिला सकते हैं। इसीलिए चित्रकार इन्हें प्राथमिक कहते हैं: ये सबसे पहले आते हैं।</p>`,
    cam: cam('primary', 26, { dy: 0.2, el: 16 }), lit: 'drop', look: {}, scene: 'primary',
    fig: "रंग के तीन जार",
  },
  {
    kicker: "2.2 · कक्षा K–2", title: "द्वितीयक रंग मिलाना", sub: "दो प्राथमिक रंग मिलकर एक नया रंग बनाते हैं",
    body: `
      <p class="lede">दो प्राथमिक रंग मिलाइए और आपको एक <b>द्वितीयक रंग</b> मिलता है।</p>
      <ul class="rules">
        ${M.MIXES.map(([a, b, s]) => `<li>${a} + ${b} = <b>${s}</b></li>`).join('\n        ')}
      </ul>
      <p>रंग-चक्र पर हर द्वितीयक रंग उन दो प्राथमिक रंगों के बीच में होता है जिनसे वह बनता है।</p>
      <p>रंग से आज़माइए: किसी एक रंग को थोड़ा ज़्यादा डालने से मिश्रण बदल जाता है। ज़्यादा पीला डालने से पीला-नारंगी बनता है।</p>`,
    cam: cam('mix', 32), lit: 'mix_green', look: {}, scene: 'mix',
    fig: "दो प्राथमिक मिलकर एक द्वितीयक बनाते हैं",
  },
  {
    kicker: "2.3 · कक्षा 1–3", title: "गर्म और ठंडे रंग", sub: "चक्र के दो आधे भाग",
    body: `
      <p class="lede">रंग-चक्र दो आधे भागों में बँट जाता है।</p>
      <p><b>गर्म रंग</b> ${list(M.WARM)} हैं। ये हमें आग और सूरज की याद दिलाते हैं।</p>
      <p><b>ठंडे रंग</b> ${list(M.COOL)} हैं। ये हमें पानी, आसमान और पत्तों की याद दिलाते हैं।</p>
      <p>गर्म रंग चित्र को गर्म या जोश भरा महसूस करा सकते हैं। ठंडे रंग उसे शांत या ठंडा महसूस करा सकते हैं। गर्म रंग आगे आते हुए भी लगते हैं, और ठंडे रंग पीछे हटते हुए।</p>`,
    cam: cam('temp', 28), lit: 'warm', look: {}, scene: 'temp',
    fig: "गर्म और ठंडे",
  },
  {
    kicker: "2.4 · कक्षा 3–5", title: "टिंट और शेड", sub: "हल्का और गहरा",
    body: `
      <p class="lede">आप किसी रंग को हल्का या गहरा बना सकते हैं।</p>
      <p>किसी रंग में <b>सफ़ेद</b> मिलाइए तो आपको <b>टिंट</b> मिलता है। गुलाबी लाल का टिंट है।</p>
      <p>किसी रंग में <b>काला</b> मिलाइए तो आपको <b>शेड</b> मिलता है। गहरा लाल, लाल का शेड है।</p>
      <p>कोई रंग कितना हल्का या गहरा है, यही उसका <b>मान (वैल्यू)</b> है। यहाँ लाल के ${M.STEPS} टिंट और ${M.STEPS} शेड हैं। हर कदम पर थोड़ा और सफ़ेद या काला मिलता है।</p>`,
    cam: cam('value', 34), lit: 'pure', look: {}, scene: 'value',
    fig: "लाल के टिंट और शेड",
  },
  {
    kicker: "2.5 · कक्षा 3–5", title: "पूरक रंग", sub: "रंग-चक्र पर आमने-सामने",
    body: `
      <p class="lede"><b>पूरक रंग</b> रंग-चक्र पर एक-दूसरे के ठीक सामने होते हैं।</p>
      <ul class="rules">
        ${M.PAIRS.map(([a, b]) => `<li>${a} और ${b}</li>`).join('\n        ')}
      </ul>
      <p>पास-पास रखने पर पूरक रंग एक-दूसरे को और चमकदार दिखाते हैं। कलाकार इनसे किसी चीज़ को उभारते हैं, जैसे हरे पत्तों में लाल चिड़िया।</p>
      <p>हर जोड़ी में एक प्राथमिक रंग होता है और दूसरे दो प्राथमिक रंगों से बना द्वितीयक रंग।</p>`,
    cam: cam('comp', 26), lit: 'pair', look: {}, scene: 'comp',
    fig: "रंग-चक्र के ठीक आर-पार",
  },
];

// breakdowns, one per assembly in world.js
const hue = h => M.PRIMARY.includes(h)
  ? { text: `${h[0].toUpperCase() + h.slice(1)}: एक प्राथमिक रंग।`, facts: () => [['kind', 'primary'], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] }
  : { text: `${h[0].toUpperCase() + h.slice(1)}: एक द्वितीयक रंग।`, facts: () => [["इनसे मिलाकर बना", M.MIXES.find(m => m[2] === h).slice(0, 2).join(' + ')], ['complement', M.complement(h)], ['family', M.WARM.includes(h) ? 'warm' : 'cool']] };
export const PLATES = {
  ...Object.fromEntries(M.WHEEL.flatMap(h => [[`w_${h}`, hue(h)], [`c_${h}`, hue(h)]])),
  jars: { text: "रंगों के तीन प्राथमिक रंग।", facts: () => [['primaries', M.PRIMARY.join(', ')]] },
  drop: { text: "प्राथमिक रंग दूसरे रंगों को मिलाकर नहीं बनाया जा सकता।", facts: () => [["कितने", `${M.PRIMARY.length}`]] },
  mixpage: { text: "हर पंक्ति में दो प्राथमिक रंग मिलते हैं।", facts: () => [['mixes', `${M.MIXES.length}`]] },
  ...Object.fromEntries(M.MIXES.map(([a, b, s]) => [`mix_${s}`, { text: `${a} + ${b} = ${s}.`, facts: () => [['mix', `${a} + ${b}`], ['makes', s]] }])),
  warm: { text: "रंग-चक्र का गर्म आधा भाग।", facts: () => [['warm', M.WARM.join(', ')]] },
  cool: { text: "रंग-चक्र का ठंडा आधा भाग।", facts: () => [['cool', M.COOL.join(', ')]] },
  tints: { text: "सफ़ेद मिला हुआ लाल।", facts: () => [['tints', `${M.STEPS}`], ["बनाता है", 'lighter']] },
  shades: { text: "काला मिला हुआ लाल।", facts: () => [['shades', `${M.STEPS}`], ["बनाता है", 'darker']] },
  pure: { text: "लाल, बिना कुछ मिलाए।", facts: () => [['hue', 'red']] },
  ring: { text: "एक बार में एक कदम।", facts: s => { const v = M.valueAt(s.c); return [['step', v > 0 ? `tint ${v}` : v < 0 ? `shade ${-v}` : 'red']]; } },
  pair: { text: "पूरक रंग रंग-चक्र के ठीक आर-पार होते हैं।", facts: s => [['pair', M.PAIRS[M.compAt(s.c).k].join(' and ')]] },
};
