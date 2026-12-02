// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "राग, संगति और बनावट", sub: "धुन, उसके नीचे क्या है, और परतें कैसे चढ़ती हैं",
    body: `
      <p class="lede"><b>राग (melody)</b> अकेले स्वरों की एक रेखा है जो एक के बाद एक सुनाई देकर धुन बनाती है: वह हिस्सा जिसे आप गुनगुनाते हैं।</p>
      <p>यह बीथोवन की नौवीं सिम्फ़नी (1824) से “Ode to Joy” की थीम है। उसके स्वरों से होकर एक रेखा खींचिए और आपको उसकी <b>रूपरेखा (contour)</b>, यानी आकार दिखता है: वह चढ़ती है, गिरती है, फिर चढ़ती है और ठहर जाती है।</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "C मेजर में Ode to Joy" })}
      <p>धुन <b>वाक्यांशों</b>, यानी संगीत के वाक्यों में बँटी होती है। यह ${M.beats(M.ODE) / 4} मापों का एक ही वाक्यांश है; यह ${sh(M.ODE.at(-1)[0])} पर ठहरकर समाप्त होता है, मानो साँस ले रहा हो।</p>
      <p>यह अध्याय राग और उससे जुड़ने वाली चीज़ों के बारे में है: <b>संगति (harmony)</b> (उसके नीचे के कॉर्ड), <b>बनावट (texture)</b> (एक साथ कितनी परतें बजती हैं) और <b>स्वर-गुण (timbre)</b> (हर ध्वनि का रंग)।</p>
`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "“Ode to Joy” की रूपरेखा",
  },
  {
    kicker: '7.1', title: "सोपान और छलाँगें", sub: "धुन कैसे चलती है",
    body: `
      <p class="lede">एक स्वर से अगले तक, धुन <b>दोहरा</b> सकती है, <b>सोपान</b> से चल सकती है (अगले अक्षर-नाम तक), या <b>छलाँग</b> लगा सकती है (एक या अधिक छोड़ देना)।</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Ode to Joy”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>जो धुन ज़्यादातर सोपान से चलती है उसे <b>संयुक्त (conjunct)</b> कहते हैं: सहज और गाने में आसान। जिसमें कई छलाँगें हों वह <b>वियुक्त (disjunct)</b> है: उछलती हुई और नाटकीय।</p>
      <p>“Twinkle, Twinkle” ${M.biggestLeap(M.TWINKLE)}वें की एक छलाँग से शुरू होता है, ${sh(M.TWINKLE[1][0])} से ऊपर ${sh(M.TWINKLE[2][0])} तक, फिर सोपान से नीचे उतर आता है। छलाँग के बाद अक्सर उलटी दिशा में एक सोपान आता है, जो रेखा को संतुलित करता है।</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}
`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "सोपान और छलाँगें",
  },
  {
    kicker: '7.2', title: "संगति", sub: "धुन के नीचे कॉर्ड",
    body: `
      <p class="lede"><b>संगति</b> एक ही समय में बजते दो या अधिक स्वर हैं, और यह भी कि धुन के नीचे कॉर्ड कैसे चलते हैं।</p>
      <p>“Twinkle, Twinkle” को अध्याय 6 के केवल तीन प्राथमिक कॉर्ड, I, IV और V, से संगति दी जा सकती है। धुन का हर स्वर अपने नीचे के कॉर्ड का हिस्सा है:</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>जो स्वर सहजता से घुल-मिल जाते हैं वे <b>संवादी (consonant)</b> हैं। जो टकराते हैं और आगे बढ़ना चाहते हैं वे <b>विवादी (dissonant)</b> हैं। विवादी होना बुरा नहीं है: वह तनाव पैदा करता है, और संवादी की ओर उसका <b>समाधान (resolution)</b> मंज़िल पर पहुँचने जैसा लगता है।</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "धुन और कॉर्ड साथ-साथ" })}
`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "“Twinkle” के नीचे कॉर्ड",
  },
  {
    kicker: '7.3', title: "बनावट", sub: "कितनी परतें, और उनका आपस में संबंध",
    body: `
      <p class="lede">संगीत में <b>बनावट (texture)</b> यह है कि ध्वनि की परतें आपस में कैसे बैठती हैं। इसके तीन मुख्य प्रकार हैं:</p>
      ${tbl(['texture', "आप क्या सुनते हैं", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["एक व्यक्ति अकेले गा रहा है", "एक गायक, गिटार पर कॉर्ड बजाते हुए", "एक राउंड, हर आवाज़ अपनी रेखा"][i]]))}
      <p>गोलाकार गीत “Row, Row, Row Your Boat” में ${M.ROUND_VOICES} समूह वही धुन गाते हैं, हर एक पिछले के ${M.ROUND_WAIT} माप बाद शुरू करता है। हर आवाज़ एक पूरी धुन है, इसलिए बनावट बहुस्वरी है।</p>
      ${listen(M.ROW, { bpm: 150, text: "एक आवाज़" })} ${listen(M.round(), { bpm: 150, text: `${M.ROUND_VOICES} आवाज़ों में एक राउंड` })}
      <p>पतली बनावटें साफ़ और सरल सुनाई देती हैं; मोटी बनावटें समृद्ध और व्यस्त। संगीतकार अक्सर नया खंड दिखाने के लिए बनावट बदलते हैं।</p>
`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "एक, दो और तीन परतें",
  },
  {
    kicker: '7.4', title: "टिम्बर", sub: "ध्वनि का रंग",
    body: `
      <p class="lede"><b>स्वर-गुण (timbre)</b> (“टैम-बर” बोलिए) वह है जो बाँसुरी और ट्रंपेट को अलग सुनाता है, भले ही वे एक ही स्वर बराबर ज़ोर से बजाएँ।</p>
      <p>ऑर्केस्ट्रा के वाद्य चार परिवारों में बँटते हैं, इस आधार पर कि वे ध्वनि कैसे बनाते हैं:</p>
      ${tbl(['family', "ध्वनि बनाता है", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["धनुष या उँगली से तारों को कंपित करना", "छेद या रीड (पत्ती) में हवा फूँकना", "वादक के होंठों का कप जैसे मुखनली में गुनगुनाना", "पीटा, हिलाया या रगड़ा जाना"][i], eg]))}
      <p>आकृति हर एक के लिए एक सरल तरंग खींचती है। चिकनी तरंग शुद्ध और मुलायम सुनाई देती है; बहुत-सी तीखी लहरों वाली तरंग चमकदार और भिनभिनाती सुनाई देती है।</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "बाँसुरी" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "ट्रम्पेट" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "डोरियाँ" })}
`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "चार परिवार, चार तरंगें",
  },
];

export const PLATES = {
  staff7: { text: "एक ट्रेबल स्टाफ़।", facts: () => [['lines', '5']] },
  ode: { text: "C मेजर में “Ode to Joy” की धुन।", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "रूपरेखा: नोटों से होकर गुज़रती एक रेखा, जो धुन का आकार दिखाती है।", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "“Ode to Joy” स्वर-ऊँचाई बनाम समय के रूप में।", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "“Twinkle, Twinkle” स्वर-ऊँचाई बनाम समय के रूप में।", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["सबसे बड़ी छलाँग", `${M.biggestLeap(M.TWINKLE)}वाँ`]] },
  tune: { text: "धुन, हर नोट के लिए एक ब्लॉक; ऊँचे स्वर का ब्लॉक ऊँचा।", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "धुन के नीचे के कॉर्ड: I, IV और V।", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["आकृति में परतें", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}।`, facts: () => [['includes', eg]] }])),
  wave: { text: "बजते हुए परिवार की एक सरल तरंग: बाँसुरी के लिए चिकनी, पीतल के वाद्य के लिए तीखी।", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
