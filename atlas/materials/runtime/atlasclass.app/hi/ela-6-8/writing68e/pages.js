// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "सूचनात्मक और कथात्मक लेखन", sub: "स्पष्ट समझाना, और कहानी अच्छी तरह सुनाना",
    body: `
      <p class="lede">सूचनात्मक लेखन किसी विषय को इस तरह समझाता है कि पाठक उसे समझ ले। वर्णनात्मक लेखन कहानी इस तरह सुनाता है कि पाठक उसे जी ले।</p>
      <p>दोनों क्रम पर निर्भर हैं। सूचनात्मक निबंध अपने तथ्यों को खंडों में छाँटता है; कहानी अपनी घटनाओं को एक क्रम में रखती है और तय करती है कि किन क्षणों को सबसे ज़्यादा शब्द मिलें। आकृति ${M.TOPIC.toLowerCase()} के बारे में तथ्यों को निबंध के खंडों में छाँटने से शुरू होती है।</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "तथ्य खंडों में",
  },
  {
    kicker: "7.1 · कक्षा 6", title: "सूचनात्मक निबंध को व्यवस्थित करना", sub: "एक भूमिका, खंड और एक उपसंहार",
    body: `
      <p class="lede">सूचनात्मक निबंध अपने विषय का परिचय देता है, संबंधित जानकारी को खंडों में समूहित करता है, और उपसंहार पर समाप्त होता है।</p>
      <p>विषय, ${M.TOPIC.toLowerCase()}, तीन खंडों में बँटता है: ${M.SECTIONS.join(', ')}। ${M.SECTIONS.map((sct, i) => `${sct} के अंतर्गत: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}।`).join(' ')}</p>
      <p>हर खंड एक अनुच्छेद बनता है, जिसके विषय वाक्य पाठक को बताता है कि वह क्या समेटता है। लंबी रिपोर्ट में शीर्षक मदद कर सकते हैं। उपसंहार खंडों को एक साथ बाँधता है: ये तथ्य क्यों मायने रखते हैं?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "तीन खंड",
  },
  {
    kicker: "7.2 · कक्षा 7", title: "विषय को विकसित करना", sub: "तथ्य, परिभाषाएँ, विवरण, उदाहरण, उद्धरण",
    body: `
      <p class="lede">विषय को अलग-अलग प्रकार के <b>प्रासंगिक</b> आधार से विकसित किया जाता है।</p>
      <table class="data"><tr><th>प्रकार</th><th>समुद्री कछुओं के बारे में</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p><b>सटीक भाषा</b> का प्रयोग कीजिए: <i>hatchling</i>, “baby turtle thing” नहीं। ऐसे शब्द को परिभाषित कीजिए जिसे आपका पाठक न जानता हो। और औपचारिक शैली रखिए: सूचनात्मक निबंध समझाता है; वह गपशप नहीं करता।</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "पाँच तरह के आधार",
  },
  {
    kicker: "7.3 · कक्षा 6", title: "कहानी को क्रम से सुनाना", sub: "कथावाचक, पात्र, क्रम",
    body: `
      <p class="lede">वर्णनात्मक रचना स्थिति और कथावाचक को स्थापित करके शुरू होती है, फिर घटनाओं से एक स्पष्ट क्रम में गुज़रती है।</p>
      <p>कहानी: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}।</p>
      <p>कथावाचक ${M.NARRATOR} है। हर घटना अगली की ओर ले जाती है: टैग Maya को Alder Lane भेजता है; ग़ायब नंबर उसे एक पड़ोसी के पास भेजता है; पड़ोसी उसे Birch Street भेजता है। स्पष्ट कारणों वाली कहानी ऐसी लगती है जैसे वह कहीं जा रही हो।</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "पाँच घटनाएँ, क्रम से",
  },
  {
    kicker: "7.4 · कक्षा 7", title: "गति, संवाद और वर्णन", sub: "वहाँ धीमा होना जहाँ ज़रूरी है",
    body: `
      <p class="lede"><b>गति</b> यह है कि कहानी कितनी तेज़ी से आगे बढ़ती है। अच्छे लेखक साधारण बातों का सार देते हैं और महत्वपूर्ण क्षणों पर धीमे हो जाते हैं।</p>
      <p>खोज को कुछ वाक्यों में कहा जा सकता है। दरवाज़े वाला क्षण एक पूरे पृष्ठ का हक़दार है: ${M.SLOW.join(', ')}। ठोस <b>वर्णन</b> (दृश्य, ध्वनियाँ, भावनाएँ) और <b>संवाद</b> समय को धीमा करते हैं, ताकि पाठक उस क्षण को वैसे महसूस करे जैसे Maya करती है।</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>हर दृश्य के बारे में पूछिए: क्या यह जल्दी से निकल जाने का क्षण है, या उसमें जीने का?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "मुख्य क्षण, खींचा हुआ",
  },
  {
    kicker: "7.5 · कक्षा 8", title: "समय में बदलाव, और अंत", sub: "संक्रमण जो पाठक को ले चलते हैं",
    body: `
      <p class="lede">जब कहानी समय या जगह में छलाँग लगाती है, तो <b>संक्रमण</b> पाठक को बताता है। पीछे की छलाँग <b>फ़्लैशबैक</b> है।</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” पाठक को अतीत में गिरा देता है; “Now” उसे वापस ले आता है। फ़्लैशबैक समझाता है कि खोया हुआ कुत्ता Maya के लिए इतना मायने क्यों रखता है: वह खुद एक पालतू खो चुकी है।</p>
      <p>वर्णनात्मक रचना का <b>उपसंहार</b> जो हुआ उस पर विचार करता है। केवल “and then I went home” नहीं, बल्कि Maya ने क्या समझा: “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "अतीत में, और वापस",
  },
];

export const PLATES = {
  topic: { text: "निबंध का विषय।", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "खंड: विषय के हर भाग के लिए एक।", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "तथ्य, हर एक अपने खंड में रखा हुआ।", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "विषय, अपने आधार के केंद्र में।", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "पाँच तरह के आधार।", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "वह आधार जो अभी जोड़ा जा रहा है।", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "कहानी की घटनाएँ, क्रम से।", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "हर घटना, अगली की ओर ले जाती हुई।", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya, कथावाचक।", facts: () => [["दृष्टिकोण", M.NARRATOR]] },
  summarized: { text: "जल्दी में बताई गई घटनाएँ, सार के रूप में।", facts: () => [] },
  moment: { text: "मुख्य क्षण, धीमा किया हुआ।", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "कहानी का वर्तमान।", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "अतीत: एक फ़्लैशबैक।", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "संक्रमण जो पाठक को एक समय से दूसरे में ले जाते हैं।", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "कहानी कहाँ है, क्षण दर क्षण।", facts: s => [["अब यहाँ", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
