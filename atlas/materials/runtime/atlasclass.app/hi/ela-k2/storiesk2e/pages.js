// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "कहानियाँ पढ़ना", sub: "कौन, कहाँ, क्या होता है, और यह क्यों मायने रखता है",
    body: `
      <p class="lede">कहानी में लोग या जानवर होते हैं। उनके साथ चीज़ें घटती हैं।</p>
      ${story}
      <p>इस अध्याय में इसी एक कहानी को पाँच तरीकों से पढ़ा गया है।</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "कहानी का नक्शा",
  },
  {
    kicker: "4.1 · किंडरगार्टन", title: "कौन और कहाँ", sub: "पात्र और स्थान",
    body: `
      <p class="lede"><b>पात्र</b> वे होते हैं जिनके बारे में कहानी है।</p>
      <p>${M.TITLE} में पात्र ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')} हैं।</p>
      <p><b>स्थान और समय</b> वह है जहाँ और जब कहानी घटती है। यहाँ यह ${M.SETTING.where} है, ${M.SETTING.when} पर।</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "कहानी, अभिनय करके",
  },
  {
    kicker: "4.2 · किंडरगार्टन और कक्षा 1", title: "शुरुआत, बीच, अंत", sub: "कहानी को दोबारा सुनाना",
    body: `
      <p class="lede">किसी कहानी को <b>दोबारा सुनाने</b> के लिए, जो हुआ उसे क्रम से बताइए।</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>बड़ी घटनाओं का इस्तेमाल कीजिए। छोटी घटनाएँ छोड़ दीजिए।</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "कहानी के तीन कार्ड",
  },
  {
    kicker: "4.3 · कक्षा 1 और 2", title: "पात्र कैसा महसूस करते हैं", sub: "चीज़ें घटने पर भावनाएँ बदलती हैं",
    body: `
      <p class="lede">पात्रों की भी भावनाएँ होती हैं, बिल्कुल आपकी तरह।</p>
      <p>जब Pip की पतंग उड़ती है, तो वह खुश होती है। जब पतंग फँस जाती है, तो वह उदास होती है। कहानी कहती है, “She felt sad.”</p>
      <p>जब Bo मदद करता है, तो हालात सुधर जाते हैं। अंत में Pip फिर से खुश है।</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Pip की भावनाएँ",
  },
  {
    kicker: "4.4 · कक्षा 2", title: "समस्या और समाधान", sub: "कहानी-पर्वत",
    body: `
      <p class="lede">कई कहानियों में एक <b>समस्या</b> होती है। कहानी चढ़ते हुए उस तक पहुँचती है।</p>
      <p><b>समस्या:</b> ${M.PROBLEM}</p>
      <p><b>समाधान:</b> ${M.SOLUTION}</p>
      <p>शुरुआत कहानी को शुरू करती है। अंत उसे समेट देता है।</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "कहानी-पर्वत",
  },
  {
    kicker: "4.5 · कक्षा 2", title: "सीख", sub: "कहानी क्या सिखाती है",
    body: `
      <p class="lede">कई कहानियाँ एक <b>सीख</b> देती हैं।</p>
      <p>देखिए कि पात्र क्या करते हैं। Pip को मदद चाहिए। Bo उसकी मदद करता है। Pip धन्यवाद कहती है।</p>
      <p>तो सीख यह है: <b>${M.LESSON}</b></p>
      <p><b>नीतिकथा</b> एक छोटी कहानी होती है जो सीख देती है। इसके पात्र अक्सर बोलने वाले जानवर होते हैं।</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "घटनाएँ और सीख",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "हर कहानी में एक शुरुआत, एक बीच और एक अंत होता है।", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip, मुख्य पात्र।", facts: () => [['character', "चूहा Pip"]] },
  setting1: { text: "कहानी कहाँ और कब घटती है।", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip मुख्य पात्र है।", facts: () => [['who', "एक चूहा"]] },
  bo1: { text: "Bo, Pip का दोस्त है।", facts: () => [['who', "एक पक्षी"]] },
  kite1: { text: "कहानी इसी पतंग के बारे में है।", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "भाग, क्रम से।", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "वह भाग जिसे हम दोबारा सुना रहे हैं।", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "ऊपर का मतलब खुश। नीचे का मतलब उदास।", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "शुरू से अंत तक Pip कैसा महसूस करती है।", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Pip अभी कैसा महसूस कर रही है।", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "समस्या सबसे ऊपर है।", facts: () => [['top', "समस्या"]] },
  stops4: { text: "पर्वत पर चार पड़ाव।", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip, कहानी से गुज़रती हुई।", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "कहानी में क्या होता है।", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "कहानी क्या सिखाती है।", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "घटनाएँ सीख को दिखाती हैं।", facts: () => [['events', `${M.EVENTS5.length}`]] },
};
