// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "परिवार: तब और अब", sub: "बीता हुआ, अभी और समय-रेखाएँ",
    body: `
      <p class="lede">हर परिवार की एक कहानी होती है। उसमें से कुछ बहुत पहले घटी थी।</p>
      <p>एक परिवार से मिलिए। ${G[0]} की उम्र ${G[1]} है। ${P[0]} की उम्र ${P[1]} है। ${C[0]}? मेरी उम्र ${C[1]} है।</p>
      <p>${G[0]} माँ के पैदा होने से बहुत पहले बच्ची थीं। उन्हें याद है कि तब ज़िंदगी कैसी थी।</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "तीन लोग, एक परिवार",
  },
  {
    kicker: '2.1', title: "पीढ़ियाँ", sub: "दादा-दादी, माता-पिता, बच्चे",
    body: `
      <p class="lede"><b>पीढ़ी</b> एक परिवार के वे सभी लोग हैं जो लगभग एक ही समय पैदा हुए।</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>सबसे बुज़ुर्ग पीढ़ी सबसे पहले आई। मेरे दादा-दादी मेरे माता-पिता के माता-पिता हैं। अभी तक मैं सबसे आख़िर में आया हूँ।</p>
      <p>सारे परिवार अलग-अलग होते हैं। कुछ बड़े होते हैं। कुछ छोटे होते हैं। कुछ दादा-दादी के साथ रहते हैं, और कुछ नहीं।</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "एक वंश-वृक्ष",
  },
  {
    kicker: '2.2', title: "बीता हुआ, अभी और आने वाला", sub: "कल, आज, कल",
    body: `
      <p class="lede">समय एक ही दिशा में चलता है: बीते हुए से, अभी तक, और आने वाले तक।</p>
      <ul class="rules">
        <li><b>बीता हुआ समय</b> पहले ही घट चुका है। बीता हुआ कल बीते समय में है।</li>
        <li><b>वर्तमान</b> अभी है। आज वर्तमान है।</li>
        <li><b>भविष्य</b> अभी घटा नहीं है। आने वाला कल भविष्य में है।</li>
      </ul>
      <p>एक हफ़्ते में ${M.DAYS2.length} दिन होते हैं। देखिए, आज कैसे आगे बढ़ता है। उसके पीछे के दिन बीते समय में बदल जाते हैं।</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "एक हफ़्ता, एक बार में एक दिन",
  },
  {
    kicker: '2.3', title: "मेरी समय-रेखा", sub: "चीज़ें उसी क्रम में जिसमें वे घटीं",
    body: `
      <p class="lede"><b>समय-रेखा</b> चीज़ों को क्रम में रखती है, पहली से आख़िरी तक।</p>
      <p>यह एक बच्चे की समय-रेखा है, जन्म से ${M.AGE3} वर्ष की उम्र तक:</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "जन्म के समय" : `उम्र ${a}`}:</b> ${t}.</li>`).join('')}</ul>
      <p>बाईं ओर की चीज़ें पहले घटीं।</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `जन्म से ${M.AGE3} वर्ष की उम्र तक`,
  },
  {
    kicker: '2.4', title: "तब और अब", sub: "रोज़ की ज़िंदगी कैसे बदली है",
    body: `
      <p class="lede">बहुत पहले लोगों को भी वही चीज़ें चाहिए थीं जो हमें चाहिए। वे उन्हें दूसरे तरीकों से करते थे।</p>
      <table class="data"><tr><th>चाहिए</th><th>बहुत पहले</th><th>आज</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>कुछ चीज़ें बदलती हैं। कुछ वैसी ही रहती हैं: परिवार आज भी साथ खाना खाते हैं और कहानियाँ सुनाते हैं।</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "बहुत पहले और आज",
  },
  {
    kicker: '2.5', title: "अतीत के सुराग़", sub: "हम बहुत पहले के बारे में कैसे पता लगाते हैं",
    body: `
      <p class="lede">हम अतीत के बारे में <b>सुराग़ों</b> से सीखते हैं।</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>ध्यान से देखिए। पूछिए: इसे किसने बनाया? कब? यह मुझे क्या बताता है?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "चार सुराग़",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "इस परिवार की सबसे बुज़ुर्ग व्यक्ति।", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "दादी की बेटी, और मेरी माँ।", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "सबसे छोटा: मैं।", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "सबसे बुज़ुर्ग पीढ़ी।", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "मेरे माता-पिता की पीढ़ी।", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "सबसे छोटी पीढ़ी: मैं और मेरा भाई।", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "हर रेखा एक माता या पिता को एक बच्चे से जोड़ती है।", facts: s => [["दिखाई गई पीढ़ियाँ", `${M.gen1(s.c)}`]] },
  week2: { text: "एक हफ़्ते में 7 दिन होते हैं।", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "आज वर्तमान है।", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "एक बच्चे की ज़िंदगी, क्रम से।", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "हर बिंदु कुछ ऐसा है जो घटा।", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "निशान अब तक की उम्र दिखाता है।", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "बहुत पहले।", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "आज।", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "वही ज़रूरत, तब और अब।", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "सुराग़ हमें बहुत पहले के बारे में सीखने में मदद करते हैं।", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "हर सुराग़ कहानी का एक अलग हिस्सा बताता है।", facts: () => M.CLUES5.map(([k]) => [k, "एक सुराग़"]) },
  glass5: { text: "हर सुराग़ को ध्यान से देखिए।", facts: s => [["देख रहे हैं", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs
