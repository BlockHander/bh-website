// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "सूचनात्मक और कथात्मक लेखन", sub: "समूहों में तथ्य, और क्रम में कहानियाँ",
    body: `
      <p class="lede">सूचनात्मक लेखन पाठक को किसी विषय के बारे में सिखाता है। कथात्मक लेखन कहानी सुनाता है। दोनों को योजना चाहिए।</p>
      <p>${M.TOPIC.toLowerCase()} पर रिपोर्ट लिखने से पहले अपने तथ्य छाँटिए। आकृति में हर तथ्य अपने उप-विषय के डिब्बे में गिरता है: ${M.GROUPS.join(', ')}।</p>
      <p>हर डिब्बा एक अनुच्छेद बनता है। बस यह एक कदम नोटों के ढेर को रिपोर्ट में बदल देता है।</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "उप-विषयों में छँटे तथ्य",
  },
  {
    kicker: "6.1 · कक्षा 3–5", title: "परिचय दीजिए और समूह बनाइए", sub: "रिपोर्ट का ढाँचा",
    body: `
      <p class="lede">सूचनात्मक लेखन <b>विषय का परिचय देकर</b> शुरू होता है, फिर <b>संबंधित जानकारी को एक साथ समूहों</b> में रखता है।</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>हर समूह को अपना अनुच्छेद मिलता है, और अक्सर अपना <b>शीर्षक</b> भी। चित्र, आरेख और चार्ट भी समझाने में मदद कर सकते हैं।</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>यह परिचय विषय का नाम बताता है और तीनों समूहों की झलक देता है।</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "तीन उप-विषय, तीन अनुच्छेद",
  },
  {
    kicker: "6.2 · कक्षा 4–5", title: "विषय का विकास कीजिए", sub: "तथ्य, परिभाषाएँ, उदाहरण और उद्धरण",
    body: `
      <p class="lede">अनुच्छेद तब मज़बूत बनता है जब आप उसके विचार का <b>विकास</b> अलग-अलग तरह की जानकारी से करते हैं।</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>अलग-अलग तरह की जानकारी मिलाइए। परिभाषा नए शब्द में पाठक की मदद करती है; उदाहरण तथ्य को आसानी से कल्पना में लाता है; किसी विशेषज्ञ का उद्धरण वज़न जोड़ता है।</p>
      <p>अंत में एक <b>समापन कथन</b> लिखिए जो विषय का सार बताए: “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "एक विषय, परत-दर-परत बनता हुआ",
  },
  {
    kicker: "6.3 · कक्षा 4–5", title: "सटीक शब्द", sub: "ठीक वही शब्द, लगभग सही वाला नहीं",
    body: `
      <p class="lede"><b>सटीक</b> शब्द ठीक वही कहते हैं जो आप कहना चाहते हैं। वे पाठक को देखने, सुनने और समझने में मदद करते हैं।</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>सूचनात्मक लेखन <b>विषय-विशिष्ट शब्दावली</b> भी इस्तेमाल करता है, यानी उस विषय के शब्द: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}। हर शब्द को पहली बार इस्तेमाल करते समय समझाइए।</p>
      <p>कहानियों में मज़बूत क्रियाएँ और इंद्रियों वाले शब्द यही काम करते हैं: “the dog went” नहीं, बल्कि “the dog bolted.”</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "अस्पष्ट शब्द, बदले हुए",
  },
  {
    kicker: "6.4 · कक्षा 3–5", title: "कहानी लिखना", sub: "एक कथावाचक, पात्र और क्रम से घटनाएँ",
    body: `
      <p class="lede"><b>कथात्मक लेखन</b> (narrative) असली या कल्पित घटनाएँ सुनाता है। <b>स्थिति</b> तैयार करके शुरू कीजिए: कौन, कहाँ, और क्या हो रहा है।</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>कथावाचक और पात्रों का परिचय जल्दी दीजिए। फिर घटनाओं को ऐसे क्रम में खुलने दीजिए जो समझ में आए, ताकि हर एक अगली तक ले जाए।</p>
      <p>सबसे अच्छी कहानियाँ किसी <b>समस्या</b> के इर्द-गिर्द होती हैं। यहाँ वह Maya का ऊँची डाइव से डर है।</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "एक कहानी, घटना-दर-घटना",
  },
  {
    kicker: "6.5 · कक्षा 3–5", title: "बताओ मत, दिखाओ", sub: "संवाद और वर्णन",
    body: `
      <p class="lede">पाठक को बताने की जगह कि पात्र कैसा महसूस करता है, उसे कामों, संवादों और ब्योरों से <b>दिखाइए</b>।</p>
      ${sample(M.TELL)}
      <p>यह बताता है। यह दिखाता है:</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>पाठक खुद समझ लेता है कि Maya घबराई हुई है, और उसके साथ वह महसूस करता है। <b>संवाद</b> (पात्र जो कहते हैं) और <b>वर्णन</b> (वे जो करते हैं और जो आप देख, सुन या महसूस कर सकते हैं) दिखाने का काम करते हैं।</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "किसी पात्र के आसपास के उभारने वाले ब्योरे",
  },
  {
    kicker: "6.6 · कक्षा 3–5", title: "संक्रमण और अंत", sub: "समय में आगे बढ़ना, और अच्छी तरह खत्म करना",
    body: `
      <p class="lede"><b>संक्रमण शब्द</b> (transitions) पाठक को बताते हैं कि चीज़ें कब होती हैं, और कहानी को जगहों और लोगों के बीच आगे बढ़ने में मदद करते हैं।</p>
      ${rows(["दिखाने के लिए", 'transitions'], M.TRANSITIONS)}
      <p>आकृति में Maya की कहानी एक रेखा पर चलती है और उसके पापा की दूसरी पर। <i>Meanwhile</i> और <i>at the same moment</i> उनके बीच छलाँग लगाते हैं।</p>
      <p>एक <b>निष्कर्ष</b> के साथ खत्म कीजिए जो घटनाओं से निकलता हो और पूर्णता का एहसास देता हो:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "संक्रमण शब्दों से जुड़ी घटनाओं की दो रेखाएँ",
  },
];

export const PLATES = {
  gbBoxes: { text: "हर उप-विषय के लिए एक डिब्बा: हर एक अनुच्छेद बनता है।", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "तथ्य, हर एक अपने उप-विषय में छँटा हुआ।", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "वह विषय जिसका अनुच्छेद विकास करता है।", facts: () => [['topic', "how octopuses hide"]] },
  dvPieces: { text: "हर तरह की जानकारी विषय में कुछ जोड़ती है।", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "अस्पष्ट शब्द: लगभग सही।", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "सटीक शब्द: बिलकुल सही।", facts: () => M.PRECISE.map(p => [p[1], "की जगह " + p[0]]) },
  tlEvents: { text: "घटनाएँ, क्रम से।", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya कहानी से होकर गुज़रती है।", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "एक वाक्य जो बताता है।", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya, सीढ़ी के ऊपर।", facts: () => [['feeling', "घबराई हुई (दिखाया गया, बताया नहीं)"]] },
  swShow: { text: "वे ब्योरे जो दिखाते हैं कि वह कैसा महसूस कर रही है।", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "एक साथ होती घटनाओं की दो रेखाएँ।", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "माया", t.join(' → ')]) },
  trToken: { text: "कहानी अब कहाँ है, और वह संक्रमण जो उसे वहाँ ले गया।", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
