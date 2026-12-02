// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "तर्क लिखना", sub: "एक दावा, उसका आधार और दूसरा पक्ष",
    body: `
      <p class="lede">अध्याय 5 में आपने दूसरों के तर्कों को परखा था। अब आप खुद एक तर्क बनाते हैं।</p>
      <p>तर्क-निबंध एक <b>दावा</b> रखता है, उसे <b>कारणों</b> और <b>साक्ष्य</b> से सहारा देता है, दूसरे पक्ष का उत्तर देता है, और पाठक को याद दिलाकर समाप्त होता है कि दावा क्यों मायने रखता है। यह अध्याय एक ऐसे प्रश्न पर निबंध लिखता है जिस पर हर विद्यार्थी की राय है: स्कूल कब शुरू होना चाहिए?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "एक विषय, संकरा होकर दावा बना",
  },
  {
    kicker: "6.1 · कक्षा 6", title: "ऐसा दावा जिस पर तर्क किया जा सके", sub: "विषय से थीसिस तक",
    body: `
      <p class="lede">मज़बूत दावा <b>तर्कयोग्य</b> होता है (कोई असहमत हो सकता है), <b>विशिष्ट</b> होता है, और उसके साथ एक <b>कारण</b> होता है।</p>
      <p>एक विषय से शुरू कीजिए और उसे संकरा कीजिए: ${M.FUNNEL.slice(0, 3).join(' → ')} → एक दावा:</p>
      ${q(M.CLAIM)}
      <p>कुछ वाक्य दावे जैसे दिखते हैं पर होते नहीं। ${M.TESTS.map(t => `“${t.not}” ${t.why} है।`).join(' ')}</p>
      <p>आपका दावा आमतौर पर भूमिका के अंत में आता है, उन एक-दो वाक्यों के बाद जो पाठक को दिखाते हैं कि प्रश्न क्यों मायने रखता है।</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "दावे तक संकरा होना",
  },
  {
    kicker: "6.2 · कक्षा 6", title: "मुख्य अनुच्छेद", sub: "एक बिंदु, साक्ष्य और एक स्पष्टीकरण",
    body: `
      <p class="lede">हर मुख्य अनुच्छेद एक कारण को सिद्ध करता है। एक भरोसेमंद ढाँचा: एक <b>बिंदु</b> रखिए, <b>साक्ष्य</b> दीजिए, फिर <b>स्पष्ट</b> कीजिए कि साक्ष्य बिंदु को कैसे सिद्ध करता है।</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>स्पष्टीकरण वह भाग है जिसे लेखक सबसे ज़्यादा छोड़ देते हैं, और वही सबसे ज़रूरी है: साक्ष्य अपने आप नहीं बोलता। बताइए कि वह क्या दिखाता है और आपके दावे से कैसे जुड़ता है। अपने स्रोतों को श्रेय दीजिए (“The American Academy of Pediatrics recommended…”) ताकि पाठक उन पर भरोसा कर सकें।</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "बिंदु, साक्ष्य, स्पष्टीकरण",
  },
  {
    kicker: "6.3 · कक्षा 7", title: "प्रतिदावे और खंडन", sub: "दूसरे पक्ष को उत्तर देना",
    body: `
      <p class="lede"><b>प्रतिदावा</b> दूसरे पक्ष का सबसे मज़बूत बिंदु है। <b>खंडन</b> उसका उत्तर देता है।</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>दूसरे पक्ष का नाम लेने से आपका तर्क कमज़ोर नहीं होता; वह मज़बूत होता है। इससे पता चलता है कि आपने प्रश्न पर सोचा है, और यह पाठक की शंकाओं को पक्का होने से पहले ही उत्तर दे देता है। प्रतिदावे को निष्पक्षता से रखिए, फिर दिखाइए कि आपका दावा फिर भी कैसे टिकता है।</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "एक धक्का, और एक पलटवार",
  },
  {
    kicker: "6.4 · कक्षा 6", title: "संक्रमण (transitions)", sub: "भागों को जोड़ने वाले शब्द",
    body: `
      <p class="lede"><b>संक्रमण शब्द</b> दिखाते हैं कि निबंध का हर भाग अगले से कैसे जुड़ता है।</p>
      <table class="data"><tr><th>संक्रमण शब्द</th><th>यह संकेत देता है</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>इनके बिना निबंध अलग-अलग विचारों की सूची जैसा पढ़ा जाता है। इनके साथ पाठक हमेशा जानता है कि तर्क कहाँ जा रहा है। वह संक्रमण शब्द चुनिए जो असली संबंध का नाम ले: विरोध के लिए <i>however</i>, प्रभाव के लिए <i>as a result</i>, उदाहरण के लिए <i>for example</i>।</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "छह भाग, पाँच जोड़",
  },
  {
    kicker: "6.5 · कक्षा 7", title: "औपचारिक शैली और उपसंहार", sub: "ऐसा सुनाई देना जिसे गंभीरता से लिया जाए",
    body: `
      <p class="lede">तर्क <b>औपचारिक शैली</b> का प्रयोग करते हैं: कोई बोलचाल नहीं, सटीक शब्द, शांत स्वर, और “you know what I mean” जैसा कुछ नहीं।</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>उपसंहार</b> तर्क से निकलता है। दावे को नए शब्दों में दोहराइए, कारणों का सार दीजिए, और पाठक को यह बताकर छोड़िए कि यह क्यों मायने रखता है: “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "बोलचाल से औपचारिक तक",
  },
];

export const PLATES = {
  topics: { text: "विषय, कदम-दर-कदम संकरा होता हुआ।", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "दावा: तर्कयोग्य, विशिष्ट, कारण के साथ।", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "लेखक का विचार, गिरते हुए संकरा होता हुआ।", facts: s => [['step', `4 में से ${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)}`]] },
  paragraph: { text: "तीन भागों में एक मुख्य अनुच्छेद।", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "वह भाग जो अभी लिखा जा रहा है।", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "स्पष्टीकरण साक्ष्य को वापस बिंदु से जोड़ता है।", facts: () => [] },
  own: { text: "आपका दावा, अपनी जगह डटा हुआ।", facts: () => [] },
  counterclaim: { text: "प्रतिदावा: दूसरे पक्ष का सबसे मज़बूत बिंदु।", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "खंडन: प्रतिदावे को आपका उत्तर।", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "तर्क-निबंध के भाग, क्रम से।", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "संक्रमण शब्द जो हर भाग को अगले से जोड़ते हैं।", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "वही विचार, बोलचाल से औपचारिक तक।", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "आपका वाक्य, औपचारिक शैली की ओर चढ़ता हुआ।", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
