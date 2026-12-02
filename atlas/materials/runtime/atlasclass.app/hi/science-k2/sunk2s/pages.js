// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "सूर्य का प्रकाश, गरमाहट और मौसम", sub: "सूरज ज़मीन को गरम करता है",
    body: `
      <p class="lede">सूरज की रोशनी चीज़ों को गरम करती है।</p>
      <p>एक कक्षा दो थर्मामीटर बाहर रखती है। एक धूप में है। एक छाया में है।</p>
      <p>सुबह दोनों ${M.START0}° दिखाते हैं। दोपहर को धूप वाला ${M.SUN0}° दिखाता है। छाया वाला ${M.SHADE0}° दिखाता है।</p>
      <p>जब चीज़ें <b>ज़्यादा गरम</b> होती हैं तो लाल रेखा ऊपर चढ़ती है।</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "धूप में और छाया में",
  },
  {
    kicker: "2.1 · कक्षा K", title: "सूरज चीज़ों को गरम करता है", sub: "रेत, चट्टान और पानी",
    body: `
      <p class="lede">सूरज रेत, एक चट्टान और पानी पर चमकता है।</p>
      <p>एक कक्षा सुबह उन्हें जाँचती है। तीनों ${M.START1}° हैं।</p>
      <p>दोपहर में वे फिर जाँचते हैं:</p>
      <table class="data"><tr><th>चीज़</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>दोपहर में</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>तीनों धूप में ज़्यादा गरम हो गए। कुछ दूसरों से ज़्यादा गरम हुए।</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "धूप में रेत, चट्टान और पानी",
  },
  {
    kicker: '2.2 · Kindergarten', title: "थोड़ी छाया बनाओ", sub: "ठंडा रहने के लिए धूप को रोको",
    body: `
      <p class="lede">खेल के मैदान की एक जगह बहुत गरम हो जाती है।</p>
      <p>कक्षा एक <b>छाया</b> बनाती है। वह धूप को रोकती है।</p>
      <p>धूप में वह जगह ${M.OPEN2}° है। छाया के नीचे वह ${M.UNDER2}° है।</p>
      <p>पेड़, छाता या छत, सब छाया बना सकते हैं।</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "गरम जगह पर एक छाया",
  },
  {
    kicker: "2.3 · किंडरगार्टन", title: "मौसम क्या है?", sub: "ऊपर देखो और थर्मामीटर देखो",
    body: `
      <p class="lede"><b>मौसम</b> यह है कि आज आकाश और हवा कैसे हैं।</p>
      <p>वह ${M.KINDS3.slice(0, -1).join(", ")} या ${M.KINDS3.at(-1)} हो सकता है। वह हवादार भी हो सकता है।</p>
      <p>हम आकाश को देखते हैं। हम थर्मामीटर पढ़कर देखते हैं कि कितनी गरमी है।</p>
      <p>मौसम एक दिन से दूसरे दिन बदल सकता है।</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "चार तरह का मौसम",
  },
  {
    kicker: "2.4 · किंडरगार्टन", title: "मौसम में पैटर्न होते हैं", sub: "दिन गिनो",
    body: `
      <p class="lede">एक कक्षा ${M.MONTH4} में हर दिन का मौसम दर्ज करती है।</p>
      <table class="data"><tr><th>मौसम</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>दिन</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>${cap(M.most4)} दिन सबसे ज़्यादा आए। ${cap(M.least4)} दिन सबसे कम आए।</p>
      <p>कुछ पैटर्न हर साल लौट आते हैं। गर्मी में गरमी होती है। सर्दी में ठंड होती है।</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `${M.MONTH4} में हमारा मौसम`,
  },
  {
    kicker: "2.5 · किंडरगार्टन", title: "तूफ़ानों के लिए तैयार रहो", sub: "पूर्वानुमान बताता है कि क्या आने वाला है",
    body: `
      <p class="lede"><b>पूर्वानुमान</b> हमें बताता है कि मौसम कैसा होगा।</p>
      <p>यह पूर्वानुमान कहता है कि तूफ़ान आ रहा है। परिवार उसके आने से पहले अंदर चला जाता है।</p>
      <p>तूफ़ान तेज़ हवा, भारी बारिश और बिजली ला सकते हैं। जब बादलों की गड़गड़ाहट सुनाई दे, तो अंदर चले जाओ।</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "एक तूफ़ान आ रहा है",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "सूरज की रोशनी ज़मीन को गरम करती है।", facts: () => [["पर चमकता है", "खुली ज़मीन"]] },
  inSun0: { text: "यह धूप में रखा है।", facts: s => [['now', `${M.sun0(s.c)}°`], ["दोपहर में", `${M.SUN0}°`]] },
  inShade0: { text: "यह छाया के नीचे रखा है।", facts: s => [['now', `${M.shade0(s.c)}°`], ["दोपहर में", `${M.SHADE0}°`]] },
  sun1: { text: "सूरज तीनों पर चमकता है।", facts: () => [['morning', `हर एक ${M.START1}°`]] },
  sand1: { text: "धूप में रेत।", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["दोपहर में", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "धूप में एक चट्टान।", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["दोपहर में", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "धूप में पानी।", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["दोपहर में", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "दोपहर का सूरज सीधे नीचे चमकता है।", facts: () => [["खुली ज़मीन पर", `${M.OPEN2}°`]] },
  shade2: { text: "छाया धूप को रोकती है।", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "धूप में"]] },
  spot2: { text: "छाया के नीचे की जगह ज़्यादा ठंडी रहती है।", facts: s => [['now', `${M.ground2(s.c)}°`], ["धूप में", `${M.OPEN2}°`], ["छाया में", `${M.UNDER2}°`]] },
  sky3: { text: "आकाश एक दिन से दूसरे दिन बदलता है।", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "थर्मामीटर बताता है कि कितनी गरमी है।", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `${M.MONTH4} के हर दिन के लिए एक निशान।`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `${cap(M.most4)} दिन सबसे ज़्यादा आए।`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "तूफ़ान में अंदर रहना सुरक्षित है।", facts: () => [["अंदर जाओ", "तूफ़ान से पहले"]] },
  family5: { text: "उन्होंने पूर्वानुमान सुना और तैयार हो गए।", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "अंदर जाते हुए"]] },
  storm5: { text: "काले बादल, बारिश और बिजली।", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "पूर्वानुमान हमें आने वाला मौसम बताता है।", facts: s => [['says', M.stage5(s.c)]] },
};
