// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "व्याकरण और वाक्य", sub: "वाक्य कैसे बनते हैं",
    body: `
      <p class="lede">व्याकरण उन ढाँचों का समूह है जो शब्दों को वाक्य बनाते हैं। ढाँचों को जानने से आप वाक्य संयोग से नहीं, इरादे से बना पाते हैं।</p>
      <p>यह अध्याय वाक्यों को खोलकर देखता है: उपवाक्यों में, प्रकारों में, और उनके शब्द जो काम करते हैं उनमें। आकृति एक वाक्य से शुरू होती है:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "एक वाक्य, दो उपवाक्य",
  },
  {
    kicker: "8.1 · कक्षा 7", title: "पदबंध और उपवाक्य", sub: "शब्दों के समूह, कर्ता और क्रिया के साथ और उनके बिना",
    body: `
      <p class="lede"><b>उपवाक्य</b> (clause) शब्दों का वह समूह है जिसमें कर्ता और क्रिया होती है। <b>पदबंध</b> (phrase) शब्दों का वह समूह है जिसमें यह जोड़ी नहीं होती।</p>
      <p>“${M.SENTENCE}” में दो उपवाक्य हैं। “${ind.text}” एक <b>स्वतंत्र उपवाक्य</b> है: ${ind.why}। “${dep.text}” एक <b>आश्रित उपवाक्य</b> है: ${dep.why}। <i>when, because, although, if</i> और <i>since</i> जैसे शब्द आश्रित उपवाक्य शुरू करते हैं।</p>
      <p>पदबंध ब्योरा जोड़ते हैं पर वाक्य नहीं बना सकते: ${M.PHRASES.map(p => `“${p}”`).join(', ')}। अकेला आश्रित उपवाक्य एक <b>टुकड़ा</b> (fragment) है: “When the bell rang.” उसे किसी स्वतंत्र उपवाक्य से जोड़िए।</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "क्रियाओं से जुड़े कर्ता",
  },
  {
    kicker: "8.2 · कक्षा 7", title: "वाक्यों के चार प्रकार", sub: "सरल, संयुक्त, मिश्र, मिश्र-संयुक्त",
    body: `
      <p class="lede">वाक्यों के नाम उनमें मौजूद उपवाक्यों से तय होते हैं।</p>
      <table class="data"><tr><th>प्रकार</th><th>उपवाक्य</th><th>उदाहरण</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>दो स्वतंत्र उपवाक्यों को अल्पविराम और एक समुच्चयबोधक (<i>${M.FANBOYS.join(', ')}</i>) से जोड़िए, या अर्धविराम से। उन्हें सिर्फ़ अल्पविराम से जोड़ना <b>comma splice</b> बनाता है। चारों प्रकारों को मिलाने से लेखन पढ़ने में आसान होता है और आप दिखा पाते हैं कि विचार आपस में कैसे जुड़े हैं।</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "उपवाक्यों के अनुसार वाक्य",
  },
  {
    kicker: "8.3 · कक्षा 8", title: "क्रिया-रूप (Verbals)", sub: "gerund, participle और infinitive",
    body: `
      <p class="lede"><b>verbal</b> क्रिया का वह रूप है जो वाक्य के किसी दूसरे भाग का काम करता है।</p>
      ${M.VERBALS.map(v => `<p>एक <b>${v.name}</b> (“${v.form}”) ${v.job} का काम करता है: ${v.ex}</p>`).join('')}
      <p>Gerund और present participle एक जैसे दिखते हैं (दोनों <i>-ing</i> पर खत्म होते हैं)। उन्हें काम से अलग पहचानिए: gerund किसी चीज़ का नाम बताता है (“Swimming is…”); participle संज्ञा का वर्णन करता है (“the swimming dog”)।</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "एक क्रिया, तीन काम",
  },
  {
    kicker: "8.4 · कक्षा 8", title: "कर्तृवाच्य और कर्मवाच्य", sub: "कार्य कौन करता है, और पहले कौन आता है",
    body: `
      <p class="lede"><b>कर्तृवाच्य</b> (active voice) में कर्ता काम करता है। <b>कर्मवाच्य</b> (passive voice) में कर्ता काम को पाता है।</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>कर्मवाच्य <i>be</i> का एक रूप और past participle (<i>was chased</i>) इस्तेमाल करता है, और करने वाला “by” वाले अंश में चला जाता है, या गायब हो जाता है: “The window was broken.” किसने तोड़ी?</p>
      <p>कर्तृवाच्य आम तौर पर ज़्यादा साफ़ और मज़बूत होता है। कर्मवाच्य तब इस्तेमाल कीजिए जब करने वाला अज्ञात या गैर-ज़रूरी हो (“The museum was built in 1902”) या जब आप चाहें कि पाठक उस पर ध्यान दे जिस पर काम हुआ।</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "करने वाला जगह बदलता है",
  },
  {
    kicker: "8.5 · कक्षा 7", title: "गलत जगह रखे विशेषण-अंश (Misplaced modifiers)", sub: "वर्णन करने वाले शब्द गलत जगह पर",
    body: `
      <p class="lede"><b>modifier</b> किसी दूसरे शब्द का वर्णन करता है। उसे उस शब्द के पास रखिए जिसका वह वर्णन करता है, वरना वाक्य कुछ ऐसा कहता है जो आपने नहीं चाहा था।</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>यहाँ “driving to school” “a deer” के पास बैठा है, इसलिए लगता है कि हिरण गाड़ी चला रहा है। उसे उस व्यक्ति के पास ले जाइए जो गाड़ी चला रहा था:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p><b>dangling modifier</b> के पास वाक्य में वर्णन करने के लिए कुछ होता ही नहीं: “Walking home, the rain started.” (बारिश चल नहीं रही थी।) इसे ठीक करने के लिए बताइए कि यह किसने किया: “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "modifier को हिलाना",
  },
];

export const PLATES = {
  dependent: { text: "आश्रित उपवाक्य: एक कर्ता और क्रिया, पर पूरा विचार नहीं।", facts: () => [['clause', dep.text]] },
  independent: { text: "स्वतंत्र उपवाक्य: एक पूरा विचार।", facts: () => [['clause', ind.text]] },
  pairs: { text: "हर उपवाक्य का कर्ता उसकी क्रिया से जुड़ा।", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "उपवाक्य के खंड: ऊँचे वाले स्वतंत्र, छोटे वाले आश्रित।", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "जो वाक्य-प्रकार दिखाया जा रहा है।", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `क्रिया “${M.VERB}”।`, facts: () => [] },
  jobs: { text: "तीन काम जो एक verbal कर सकता है।", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "क्रिया, उस रूप में जो काम करता है।", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "कार्य करने वाला: कुत्ता।", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "कार्य को पाने वाली: गेंद।", facts: () => [] },
  verbpart: { text: "क्रिया: कर्तृवाच्य में “chased”, कर्मवाच्य में “was chased”।", facts: () => [] },
  words: { text: "वाक्य का बाकी हिस्सा।", facts: () => [] },
  modifier: { text: "modifier “driving to school”।", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I (सही)" : "a deer (गलत)"]] },
  target: { text: "वह शब्द जिससे modifier जुड़ता है।", facts: () => [] },
};
