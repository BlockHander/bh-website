// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "एक अच्छा नागरिक होना", sub: "मतदान, नेता और प्रतीक",
    body: `
      <p class="lede"><b>नागरिक</b> किसी समुदाय या देश का सदस्य होता है।</p>
      <p>अच्छे नागरिक नियमों का पालन करते हैं, दूसरों की मदद करते हैं और अपने समुदाय का ध्यान रखते हैं।</p>
      <p>बहुत-से स्कूलों में हर सुबह झंडा फहराया जाता है।</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "झंडा ऊपर चढ़ता है",
  },
  {
    kicker: '6.1', title: "एक अच्छा नागरिक", sub: "ईमानदार, निष्पक्ष, दयालु और मददगार",
    body: `
      <p class="lede">अच्छे नागरिक दूसरे लोगों की परवाह करते हैं।</p>
      <ul class="rules">
        <li><b>ईमानदार:</b> सच बोलें।</li>
        <li><b>निष्पक्ष:</b> बारी-बारी से करें और बाँटें।</li>
        <li><b>दयालु:</b> जिसे ज़रूरत हो, उसकी मदद करें।</li>
        <li><b>ज़िम्मेदार:</b> अपने काम करें, और चीज़ों का ध्यान रखें।</li>
      </ul>
      <p>एक साथी की ${M.BOOKS1} किताबें गिर गईं। एक मददगार उन्हें उठाकर लौटा देता है।</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "मदद का हाथ",
  },
  {
    kicker: '6.2', title: "मतदान", sub: "एक व्यक्ति, एक वोट",
    body: `
      <p class="lede">जब किसी समूह को चुनना हो, तो लोग <b>वोट</b> दे सकते हैं।</p>
      <p>हर व्यक्ति को <b>एक</b> वोट मिलता है। हर वोट बराबर गिना जाता है।</p>
      <p>यह कक्षा कक्षा के पालतू जानवर के लिए वोट देती है: ${A} या ${B}। ${M.VOTERS2} बच्चे वोट देते हैं। ${A} को ${M.VOTES2[0]} वोट मिलते हैं। ${B} को ${M.VOTES2[1]}।</p>
      <p>जिस विकल्प को सबसे ज़्यादा वोट मिलते हैं वह जीतता है: ${M.CHOICES2[M.WINNER2]}।</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A} या ${B}?`,
  },
  {
    kicker: '6.3', title: "नेता और सरकार", sub: "कस्बा, राज्य और देश",
    body: `
      <p class="lede"><b>सरकार</b> उन लोगों का समूह है जो कानून बनाते हैं और किसी कस्बे, राज्य या देश को चलाते हैं।</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b> ${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''} का नेतृत्व करता है।</li>`).join('')}</ul>
      <p>सरकार सेवाएँ भी देती है: सड़कें, स्कूल, पार्क और दमकलकर्मी।</p>
      <p>बड़े नागरिक इन नेताओं को चुनने के लिए वोट देते हैं।</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "कौन कहाँ नेतृत्व करता है",
  },
  {
    kicker: '6.4', title: "हमारे देश के प्रतीक", sub: "झंडा, और भी बहुत कुछ",
    body: `
      <p class="lede"><b>प्रतीक</b> ऐसी चीज़ है जो किसी और चीज़ को दर्शाती है।</p>
      <p>संयुक्त राज्य के झंडे में ${M.STRIPES4} पट्टियाँ हैं: ${M.RED4} लाल और ${M.WHITE4} सफ़ेद। वे उन ${M.STRIPES4} उपनिवेशों को दर्शाती हैं जो पहले राज्य बने।</p>
      <p>उसमें नीले रंग पर ${M.STARS4} सफ़ेद तारे हैं: ${M.STARS4} राज्यों में से हर एक के लिए एक।</p>
      <p>दूसरे प्रतीक: गंजा उकाब, स्टैच्यू ऑफ़ लिबर्टी और लिबर्टी बेल।</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} पट्टियाँ, ${M.STARS4} तारे`,
  },
  {
    kicker: '6.5', title: "स्वतंत्रता दिवस", sub: "हमारे देश का जन्मदिन",
    body: `
      <p class="lede">संयुक्त राज्य का एक जन्मदिन है: <b>4 जुलाई</b>।</p>
      <p>4 जुलाई, ${M.Y0} को ${M.STRIPES4} उपनिवेशों के नेताओं ने कहा कि वे ग्रेट ब्रिटेन से आज़ाद हैं। उन्होंने इसे <b>स्वतंत्रता की घोषणा</b> में लिखा।</p>
      <p>${M.Y0} से ${M.Y1} तक ${M.YEARS5} वर्ष होते हैं। ${M.Y1} में देश ${M.YEARS5} वर्ष का हो जाता है।</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} से ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "हमारा स्कूल।", facts: () => [['flag', "हर दिन फहरता है"]] },
  pole0: { text: "झंडा खंभे पर ऊपर चढ़ता है।", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "शीर्ष पर" : "ऊपर जाते हुए"]] },
  flag0: { text: "संयुक्त राज्य का झंडा।", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "एक साथी जिसे मदद चाहिए।", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "गिरी हुई किताबें।", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "हाथ में" : "फ़र्श पर"]] },
  helper1: { text: "एक अच्छा नागरिक मदद करता है।", facts: () => [['is', "दयालु और मददगार"]] },
  votes2: { text: "हर किसी का एक वोट।", facts: s => [["डाले गए वोट", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `${A} के लिए वोट।`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `${B} के लिए वोट।`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "मेयर किसी कस्बे या शहर का नेतृत्व करता है।", facts: () => [["काम करता है", M.LEVELS3[0][2]]] },
  state3: { text: "गवर्नर राज्य का नेतृत्व करता है।", facts: () => [["काम करता है", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "राष्ट्रपति देश का नेतृत्व करते हैं।", facts: () => [["काम करता है", "व्हाइट हाउस"]] },
  pin3: { text: "अभी जिस नेता का नाम है।", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "13 उपनिवेशों के लिए पट्टियाँ; 50 राज्यों के लिए तारे।", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `${M.Y0} से ${M.Y1} तक।`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "स्वतंत्रता की घोषणा।", facts: () => [['adopted', `4 जुलाई, ${M.Y0}`]] },
  now5: { text: "1776 के बाद के वर्ष।", facts: s => [['year', `${M.year5(s.c)}`], ["तब से वर्ष", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs
