// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "सामग्री", sub: "चीज़ें किससे बनी होती हैं",
    body: `
      <p class="lede">हर चीज़ किसी न किसी चीज़ से बनी होती है। वह जिससे बनी होती है, वही उसका <b>पदार्थ</b> है।</p>
      <p>यहाँ ${M.MATS.length} पदार्थ हैं: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}।</p>
      <p>हर एक के अपने <b>गुण</b> होते हैं। क्या वह कठोर है या नरम? क्या वह मुड़ता है? क्या तुम उसके आर-पार देख सकते हो?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "पाँच पदार्थ",
  },
  {
    kicker: "7.1 · कक्षा 2", title: "गुण के अनुसार छाँटना", sub: "एक बार में एक परीक्षण",
    body: `
      <p class="lede">वैज्ञानिक चीज़ों को उनके गुणों के अनुसार छाँटते हैं।</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} हाँ: ${yesOf(t.key).join(', ')}।</li>`).join('')}</ul>
      <p>हर परीक्षण उन्हीं गुटकों को नए तरीके से छाँटता है।</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "पाँच गुटके छाँटना",
  },
  {
    kicker: "7.2 · कक्षा 2", title: "ठोस और द्रव", sub: "अपना आकार बनाए रखना, या बर्तन का आकार ले लेना",
    body: `
      <p class="lede">गुटका एक <b>ठोस</b> है। तुम उसे कहीं भी रखो, वह अपना आकार बनाए रखता है।</p>
      <p>पानी एक <b>द्रव</b> है। वह उस बर्तन का आकार ले लेता है जिसमें वह रखा हो।</p>
      <p>ऊँचे गिलास से ${M.WATER_ML} mL पानी चौड़े कटोरे में उँडेलो। अब वह नीचा और चौड़ा दिखता है। पर वह वही पानी है, और उतना ही है।</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "वही पानी, दो आकार",
  },
  {
    kicker: "7.3 · कक्षा 2", title: "काम के लिए सबसे अच्छा पदार्थ", sub: "परखकर देखो",
    body: `
      <p class="lede">उछलने वाली गेंद के लिए कौन-सा पदार्थ सबसे अच्छा है? एक कक्षा तीन गेंदों को परखती है।</p>
      <p>वे हर गेंद को ${M.DROP_CM} cm की ऊँचाई से गिराते हैं। वे देखते हैं कि वह कितनी ऊँची उछलकर लौटती है।</p>
      <table class="data"><tr><th>गेंद</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>उछाल (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>रबड़ सबसे ऊँचा उछलता है। उछलने वाली गेंद के लिए वही सबसे अच्छा पदार्थ है।</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "तीन गेंदें गिराई गईं",
  },
  {
    kicker: "7.4 · कक्षा 2", title: "छोटे टुकड़े, नई चीज़ें", sub: "खोलो, फिर दोबारा बनाओ",
    body: `
      <p class="lede">यहाँ एक मीनार में ${M.BLOCKS4} गुटके हैं।</p>
      <p>मीनार को अलग-अलग कर दो। उन्हीं ${M.BLOCKS4} गुटकों से एक पुल बनाओ।</p>
      <p>कई बड़ी चीज़ें छोटे टुकड़ों से बनी होती हैं। उन्हीं टुकड़ों से कुछ नया बनाया जा सकता है।</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "मीनार पुल बन जाती है",
  },
  {
    kicker: "7.5 · कक्षा 2", title: "गरम करना और ठंडा करना", sub: "कुछ बदलाव वापस हो जाते हैं, कुछ नहीं",
    body: `
      <p class="lede">गर्मी किसी पदार्थ को बदल सकती है। ठंडक भी बदल सकती है।</p>
      <p>बर्फ़ के टुकड़े को गरम करो, तो वह पिघलकर पानी बन जाता है। पानी को ठंडा करो, तो वह फिर जमकर बर्फ़ बन जाता है। यह बदलाव <b>वापस</b> हो सकता है।</p>
      <p>अंडे को पकाओ, तो वह सफ़ेद और सख़्त हो जाता है। उसे ठंडा करो, तो भी वह पका ही रहता है। यह बदलाव वापस नहीं हो सकता।</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "बर्फ़ और अंडा, गरम और ठंडा किए गए",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "हर पदार्थ के अपने गुण होते हैं।", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "बाईं ओर हाँ। दाईं ओर नहीं।", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "वही गुटके, हर बार नए तरीके से छाँटे गए।", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "ठोस अपना आकार बनाए रखते हैं।", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "द्रव उस बर्तन का आकार ले लेता है जिसमें वह रखा हो।", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "कटोरा" : "गिलास"]] },
  stick3: { text: "हर गेंद को एक ही ऊँचाई से गिराया जाता है।", facts: () => [["यहाँ से गिराई गई", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `${b.name.toLowerCase()} की गेंद।`, facts: () => [["यहाँ से गिराई गई", `${M.DROP_CM} cm`], ["उछलकर लौटी", `${b.cm} cm`]] }])),
  blocks4: { text: "वही टुकड़े, नया आकार।", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "एक पुल" : "एक मीनार"]] },
  ice5: { text: "गरमी से पिघलती है। ठंड से जमती है। वह वापस हो सकती है।", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["बर्फ़ पिघल गई", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "हमेशा के लिए पक गया। वह वापस नहीं हो सकता।", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "कच्चा या पकता हुआ"]] },
};
