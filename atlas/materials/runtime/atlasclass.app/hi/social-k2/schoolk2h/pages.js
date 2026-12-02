// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "मैं और मेरा विद्यालय", sub: "समूह, नियम और बारी-बारी से करना",
    body: `
      <p class="lede">आप एक व्यक्ति हैं। आप एक कक्षा का हिस्सा भी हैं।</p>
      <p>इस कक्षा में ${M.KIDS0} बच्चे और एक शिक्षक हैं। लाल बच्चा <b>मैं</b> हूँ।</p>
      <p>जब मुझे बोलना होता है, तो मैं हाथ उठाता हूँ।</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "मेरी कक्षा",
  },
  {
    kicker: '1.1', title: "मैं समूहों का हिस्सा हूँ", sub: "मुझसे मेरे समुदाय तक",
    body: `
      <p class="lede">एक <b>समूह</b> कुछ लोगों का साथ होना है।</p>
      <p>मैं कई समूहों में हूँ। हर समूह पिछले से बड़ा है।</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>समूह में हर कोई उसकी मदद करता है, सिर्फ़ नेता नहीं।</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "मैं, और मेरे आसपास के समूह",
  },
  {
    kicker: '1.2', title: "हमारे नियम क्यों होते हैं", sub: "नियम हमें सुरक्षित और निष्पक्ष रखते हैं",
    body: `
      <p class="lede">एक <b>नियम</b> हमें बताता है कि क्या करना है।</p>
      <p>नियम हमें <b>सुरक्षित</b> रखते हैं। नियम चीज़ों को <b>निष्पक्ष</b> बनाने में मदद करते हैं।</p>
      <p>यहाँ नियम यह है: कतार में, एक-एक करके चलो। तब दरवाज़े पर कोई धक्का नहीं खाता।</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "एक-एक करके",
  },
  {
    kicker: '1.3', title: "कई जगहों पर नियम", sub: "विद्यालय में, घर पर, सड़क पर",
    body: `
      <p class="lede">नियम कई जगहों पर होते हैं, सिर्फ़ विद्यालय में नहीं।</p>
      <ul class="rules">
        <li><b>घर पर:</b> अपने खिलौने समेटकर रखो।</li>
        <li><b>पार्क में:</b> फिसलपट्टी पर बारी-बारी से चढ़ो।</li>
        <li><b>सड़क पर:</b> कारें स्टॉप साइन पर रुकती हैं। लोग क्रॉसवॉक पर सड़क पार करते हैं।</li>
      </ul>
      <p>पूरे कस्बे या देश के नियमों को <b>कानून</b> कहते हैं।</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "रुको, फिर पार करो",
  },
  {
    kicker: '1.4', title: "ज़िम्मेदार लोग", sub: "नेता हमें नियम मानने में मदद करते हैं",
    body: `
      <p class="lede">कुछ लोग <b>ज़िम्मेदार</b> होते हैं। उनके पास करने के लिए एक काम होता है।</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b> ${where} का ज़िम्मेदार है। ${who} ${job}।</li>`).join('')}</ul>
      <p>हम उनकी बात सुनते हैं। वे हमें सुरक्षित रखने में मदद करते हैं।</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "कौन कहाँ का ज़िम्मेदार है",
  },
  {
    kicker: '1.5', title: "बोलने की बारी", sub: "सुनिए, फिर बताइए",
    body: `
      <p class="lede">समूह में हम बोलने की <b>बारी</b> लेते हैं।</p>
      <p>एक बच्चा बोलने वाली छड़ी पकड़कर बोलता है। बाकी सब सुनते हैं। फिर छड़ी अगले बच्चे के पास जाती है।</p>
      <p>दोस्त अलग-अलग बातें सोच सकते हैं। यह ठीक है। हम सुनते हैं और दयालु रहते हैं।</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "घेरे में घूमती छड़ी",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "कक्षा साथ मिलकर सीखने की जगह है।", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "कक्षा के सब लोग।", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "एक बच्चा: मैं। बोलने के लिए मैं हाथ उठाता हूँ।", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "शिक्षक कक्षा को सीखने में मदद करते हैं।", facts: () => [["ज़िम्मेदार है", "कक्षा का"]] },
  me1: { text: "सबसे छोटा समूह सिर्फ़ मैं हूँ।", facts: () => [['people', '1']] },
  family1: { text: "मेरा परिवार: जिन लोगों के साथ मैं रहता हूँ।", facts: () => [['group', 'family']] },
  class1: { text: "मेरी कक्षा: मेरे सहपाठी और मेरे शिक्षक।", facts: () => [['group', 'class']] },
  school1: { text: "मेरा विद्यालय: सारी कक्षाएँ मिलाकर।", facts: () => [['group', 'school']] },
  town1: { text: "मेरा समुदाय: मेरे आसपास रहने और काम करने वाले लोग।", facts: () => [['group', 'community']] },
  door2: { text: "एक बार में सिर्फ़ एक बच्चा निकल सकता है।", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "नियम: कतार में, एक-एक करके चलो।", facts: s => [["पंक्ति में", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "क्रॉसवॉक दिखाता है कि सड़क कहाँ पार करनी है।", facts: () => [["पार करो", "क्रॉसवॉक पर"]] },
  stop3: { text: "स्टॉप साइन ड्राइवरों के लिए एक नियम है।", facts: () => [['drivers', 'stop']] },
  car3: { text: "कार रुकती है और इंतज़ार करती है।", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "दोनों ओर देखो। जब कारें रुक जाएँ, तब पार करो।", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["ज़िम्मेदार है", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["ज़िम्मेदार है", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "ऊपर: रुको" : 'down']] },
  circle5: { text: "एक बोलता है। बाकी सुनते हैं।", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "बोलने वाली छड़ी घेरे में घूमती है।", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
