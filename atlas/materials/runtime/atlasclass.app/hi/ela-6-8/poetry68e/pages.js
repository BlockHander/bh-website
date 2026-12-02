// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कविता और अलंकारिक भाषा", sub: "एक चीज़ को दूसरी के रूप में कहना",
    body: `
      <p class="lede">कवि थोड़े शब्दों में बहुत अर्थ भर देते हैं। वे तुलना करते हैं, ध्वनियाँ दोहराते हैं, और शब्द उनके अर्थ के साथ-साथ उनकी भावना के लिए भी चुनते हैं।</p>
      <p>जो भाषा अपने शाब्दिक शब्दों से ज़्यादा अर्थ रखती है, वह <b>अलंकारिक भाषा</b> है। जब Robert Burns लिखते हैं कि उनका प्रेम “like a red, red rose” है, तो उनका मतलब यह नहीं कि उसकी पंखुड़ियाँ हैं। उनका मतलब है कि वह सुंदर और ताज़ा है, जैसे गुलाब होता है। आकृति दिखाती है कि ये गुण गुलाब से प्रिय तक पहुँचते हैं।</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "गुण तुलना के पार जाते हैं",
  },
  {
    kicker: "3.1 · कक्षा 6", title: "उपमा और रूपक", sub: "तुलनाएँ, “like” के साथ और उसके बिना",
    body: `
      <p class="lede"><b>उपमा</b> दो असमान चीज़ों की तुलना <i>like</i> या <i>as</i> के प्रयोग से करती है। <b>रूपक</b> तुलना सीधे करता है, यह कहकर कि एक चीज़ दूसरी <i>है</i>।</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), पंक्तियाँ 1–4")}
      <p>Burns दो उपमाओं का प्रयोग करते हैं। उनका प्रेम गुलाब जैसा है (सुंदर, “newly sprung”) और एक धुन जैसा (मधुर, सुर में)।</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, पंक्ति 1")}
      <p>Dickinson की तुलना में <i>like</i> नहीं है: आशा सीधे “the thing with feathers” है। यह रूपक है। किसी तुलना को समझाने के लिए <b>मुख्य विषय</b> (${simile.main}; ${metaphor.main}), <b>तुलना का विषय</b> (${simile.comp}; ${metaphor.comp}) और जो गुण पार जाते हैं, उनके नाम बताइए।</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "ऊपर उपमा, नीचे रूपक",
  },
  {
    kicker: "3.2 · कक्षा 7", title: "विस्तारित रूपक और मानवीकरण", sub: "वह तुलना जो चलती रहती है, और मानवीय गुण दी गई चीज़ें",
    body: `
      <p class="lede"><b>विस्तारित रूपक</b> एक ही तुलना को कई पंक्तियों तक ले जाता है।</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” पहली बार 1891 में प्रकाशित, पद 1–2")}
      <p>पक्षी कविता से कभी बाहर नहीं जाता। उसके ${M.BIRD_WORDS.slice(0, 1)}, वह ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, वह ${M.BIRD_WORDS[3]}, वह “sweetest in the gale” है, और उसने “kept so many warm”। हर विवरण आशा के बारे में कुछ कहता है: वह हमारे भीतर रहती है, कठिन समय में चलती रहती है और दूसरों को सुकून देती है।</p>
      <p><b>मानवीकरण</b> किसी अमानवीय चीज़ को मानवीय गुण देता है। Robert Frost की “Nothing Gold Can Stay” में प्रकृति को स्त्री का सर्वनाम मिलता है: “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "पक्षी, पंक्ति दर पंक्ति",
  },
  {
    kicker: "3.3 · कक्षा 7", title: "कविता की ध्वनियाँ", sub: "तुक, तुक-योजना और अनुप्रास",
    body: `
      <p class="lede">कविताएँ सुनने के लिए बनी होती हैं। दोहराई गई ध्वनियाँ पंक्तियों को जोड़ती हैं और शब्दों को उभारती हैं।</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>अंत्य तुक</b> पंक्तियों की अंतिम ध्वनियों को दोहराती है: ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}। <b>तुक-योजना</b> हर नई अंतिम ध्वनि को अगला अक्षर देती है: यह कविता <i>${M.SCHEME}</i> है, तुक वाली पंक्तियों के चार जोड़े, यानी <b>दोहे</b>।</p>
      <p><b>अनुप्रास</b> पास-पास के शब्दों में पहली व्यंजन ध्वनि को दोहराता है: “${M.FROST[M.ALLIT[0].line]}” (${M.ALLIT[0].sound}) और “${M.FROST[M.ALLIT[1].line]}” (${M.ALLIT[1].sound})। दोहराई गई ध्वनियाँ पंक्ति को धीमा करती हैं और उसे याद रखना आसान बनाती हैं।</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "दोहे और अनुप्रास",
  },
  {
    kicker: "3.4 · कक्षा 6", title: "अर्थ-छाया और स्वर", sub: "वह भावना जो शब्द अपने साथ लाता है",
    body: `
      <p class="lede">किसी शब्द का <b>वाच्यार्थ</b> उसका शब्दकोश वाला अर्थ है। उसका <b>अर्थ-छाया (connotation)</b> वह भावना या विचार है जो उसके साथ आता है।</p>
      <p>एक वाक्य को तीन तरह से आज़माइए: “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `<i>${t.w}</i> के साथ, यह ${t.feel} लगता है।`).join(' ')}</p>
      <p>तीनों क्रियाओं का मतलब है कि हवा चली। केवल अर्थ-छाया बदलती है, और उसके साथ <b>स्वर</b>, यानी लेखक का वह रुख़ जिसे पाठक महसूस करता है। कवि इसे ध्यान में रखकर शब्द चुनते हैं: Dickinson का तूफ़ान “sore” है, और वह पक्षी को “abash” करेगा; दोनों शब्द तूफ़ान को केवल ताक़तवर नहीं, क्रूर महसूस कराते हैं।</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "एक वाक्य, तीन स्वर",
  },
  {
    kicker: "3.5 · कक्षा 8", title: "रूप अर्थ कैसे बनाता है", sub: "पंक्तियाँ, पद और संरचना",
    body: `
      <p class="lede">कविता का <b>रूप</b>, यानी उसकी पंक्तियाँ, पद और ढाँचा, उसके कहे का हिस्सा है।</p>
      <p>“Nothing Gold Can Stay” में चार दोहों में आठ छोटी पंक्तियाँ हैं। हर दोहा किसी सुनहरी चीज़ से एक कदम नीचे उतरता है: ${M.STEPS.map(s => s.fall).join('; ')}। आख़िरी पंक्ति, “${M.FROST[7]}”, वह ढर्रा बताती है जो कदमों ने दिखाया।</p>
      <p>रूप अर्थ से मेल खाता है। पंक्तियाँ छोटी हैं, जैसे सुनहरे क्षण होते हैं; कविता शुरू होते ही लगभग ख़त्म हो जाती है। Dickinson की कविता अलग ढंग से काम करती है: चार-चार पंक्तियों के तीन पद (<b>चौपदी</b>)। पहला बताता है कि आशा क्या है, दूसरा उसे तूफ़ान में परखता है, और तीसरा कहता है कि उसने बदले में कभी “a crumb” भी नहीं माँगा।</p>
      <p>रूप का विश्लेषण करने के लिए पूछिए: कविता कैसे बँटी है, एक भाग से अगले में क्या बदलता है, और कवि ने इसे इस तरह क्यों बनाया होगा?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "चार कदम नीचे",
  },
];

export const PLATES = {
  comp: { text: "तुलना के विषय: कवि किससे तुलना करता है।", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "मुख्य विषय: तुलनाएँ किसके बारे में हैं।", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "वे गुण जो हर तुलना पार ले जाती है।", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "Dickinson की कविता: उसके चार-चार पंक्तियों वाले तीन पदों में से पहले दो।", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "वे पंक्तियाँ जो पक्षी को चलाए रखती हैं: विस्तारित रूपक।", facts: s => [["अब तक चिह्नित", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "Frost की कविता: आठ पंक्तियाँ, चार दोहे।", facts: () => [["तुक-योजना", M.SCHEME]] },
  rhymes: { text: "अंत्य तुकें, जोड़ों में जुड़ी हुई।", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "अनुप्रास: दोहराई गई पहली ध्वनियाँ।", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "एक वाक्य, जिसमें क्रिया के लिए खाली जगह है।", facts: () => [] },
  word: { text: "क्रिया: हर बार वही वाच्यार्थ, अलग अर्थ-छाया।", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "वाक्य जो स्वर देता है, शांत से धमकाने वाले तक।", facts: () => [] },
  steps: { text: "चार दोहे चार कदम नीचे के रूप में।", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "कोई सुनहरी चीज़, जो हर कदम पर अपना सोना खोती है।", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};
