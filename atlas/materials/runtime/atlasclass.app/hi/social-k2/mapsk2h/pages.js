// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "मानचित्र और ग्लोब", sub: "नक्शे की संकेत-सूचियाँ, दिशाएँ, ज़मीन और पानी",
    body: `
      <p class="lede"><b>ग्लोब</b> पृथ्वी का एक मॉडल है। वह पृथ्वी की तरह गोल होता है।</p>
      <p>नीला रंग पानी है। सफ़ेद रंग ज़मीन है। लाल पिन संयुक्त राज्य पर है।</p>
      <p>पृथ्वी का ज़्यादातर हिस्सा पानी से ढका है: 100 में से लगभग ${M.WATER} हिस्से।</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "ग्लोब के रूप में पृथ्वी",
  },
  {
    kicker: '3.1', title: "ऊपर से एक चित्र", sub: "नक्शा क्या है",
    body: `
      <p class="lede"><b>नक्शा</b> किसी जगह का चित्र है, जो ऊपर से देखा गया हो।</p>
      <p>सोचिए, एक चिड़िया किसी कस्बे के ऊपर उड़ रही है। उसे घरों, पेड़ों और सड़कों की छतें दिखती हैं।</p>
      <p>देखिए, कस्बा कैसे समतल हो जाता है। अब वह एक नक्शा है। आप अपने कमरे या स्कूल का भी नक्शा बना सकते हैं।</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "एक कस्बा, फिर उसका नक्शा",
  },
  {
    kicker: '3.2', title: "नक्शे की संकेत-सूची", sub: "चिह्नों का क्या मतलब है",
    body: `
      <p class="lede">नक्शा <b>चिह्नों</b> का उपयोग करता है: छोटी आकृतियाँ जो असली चीज़ों को दर्शाती हैं।</p>
      <p><b>नक्शे की संकेत-सूची</b> बताती है कि हर चिह्न का क्या मतलब है।</p>
      <table class="data"><tr><th>चिह्न</th><th>मतलब</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>संकेत-सूची में कोई चिह्न ढूँढ़िए। फिर उसे नक्शे पर ढूँढ़िए।</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "एक नक्शा और उसकी संकेत-सूची",
  },
  {
    kicker: '3.3', title: "किस ओर?", sub: "उत्तर, दक्षिण, पूर्व और पश्चिम",
    body: `
      <p class="lede">चार मुख्य <b>दिशाएँ</b> हैं: उत्तर, दक्षिण, पूर्व और पश्चिम।</p>
      <p>ज़्यादातर नक्शों में उत्तर ऊपर होता है। दक्षिण नीचे होता है। पूर्व दाईं ओर होता है। पश्चिम बाईं ओर होता है।</p>
      <p><b>दिशासूचक गुलाब</b> दिशाएँ दिखाता है।</p>
      <p>पार्क तक पहुँचने के लिए ${M.NORTH3} ब्लॉक उत्तर की ओर चलिए। फिर ${M.EAST3} ब्लॉक पूर्व की ओर चलिए।</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "पार्क तक की पैदल यात्रा",
  },
  {
    kicker: '3.4', title: "भूमि और जल", sub: "भू-आकृतियाँ और जलाशय",
    body: `
      <p class="lede">पृथ्वी पर कई तरह की ज़मीन और पानी है।</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b>: ${what}।</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "भूमि और जल",
  },
  {
    kicker: '3.5', title: "महाद्वीप और महासागर", sub: "सबसे बड़ी ज़मीन और सबसे बड़ा पानी",
    body: `
      <p class="lede">ज़मीन के सबसे बड़े टुकड़े <b>महाद्वीप</b> कहलाते हैं। इनकी संख्या ${M.CONTINENTS.length} है।</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}।</p>
      <p>पानी के सबसे बड़े भंडार <b>महासागर</b> कहलाते हैं। इनकी संख्या ${M.OCEANS.length} है।</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}।</p>
      <p>संयुक्त राज्य उत्तर अमेरिका महाद्वीप पर है।</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "ग्लोब घूमता है",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "ग्लोब पृथ्वी का एक छोटा, गोल मॉडल है।", facts: () => [['water', `100 में से लगभग ${M.WATER} हिस्से`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "संयुक्त राज्य, उत्तर अमेरिका में।", facts: () => [['continent', "उत्तरी अमेरिका"]] },
  town1: { text: "घरों, पेड़ों और एक सड़क वाला कस्बा।", facts: s => [["ऐसा दिखता है", M.flat1(s.c) > 0.5 ? "एक नक्शा" : "एक कस्बा"]] },
  school1: { text: "ऊपर से स्कूल बस एक आकृति है।", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "नक्शे के रूप में कस्बा।", facts: () => [["देखा जाता है", 'above']] },
  school2: { text: "स्कूल, एक चिह्न के रूप में।", facts: () => [['symbol', "लाल वर्ग"]] },
  key2: { text: "संकेत-सूची बताती है कि हर चिह्न का क्या मतलब है।", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "सड़कें एक-दूसरे को काटकर ब्लॉक बनाती हैं।", facts: () => [["पैदल चले गए ब्लॉक", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "यात्रा घर से शुरू होती है।", facts: () => [['start', 'home']] },
  park3: { text: "यात्रा पार्क पर खत्म होती है।", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "नक्शे में उत्तर ऊपर की ओर है।", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "पहले उत्तर, फिर पूर्व।", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "पर्वत, एक पहाड़ी, एक मैदान और एक द्वीप।", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "एक नदी, एक झील और समुद्र।", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "जिसका नाम अभी बताया गया है।", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "ग्लोब घूमता है, जैसे पृथ्वी हर दिन घूमती है।", facts: s => [["आपके सामने", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
