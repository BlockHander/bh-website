// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "अध्याय 9", title: "शब्दावली", sub: "शब्दों के अर्थ का पता लगाना",
    body: `
      <p class="lede">अच्छे पाठक हर शब्द नहीं जानते। वे जानते हैं कि जो शब्द नहीं जानते, उनका पता कैसे लगाया जाए।</p>
      <p>तीन औज़ार ज़्यादातर काम करते हैं: शब्द के आसपास का <b>संदर्भ</b>, वे <b>भाग</b> जिनसे वह बना है, और आपके जाने हुए शब्दों से उसके <b>संबंध</b>। आकृति संदर्भ से शुरू होती है:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "संकेत अज्ञात शब्द की ओर उड़ते हैं",
  },
  {
    kicker: "9.1 · कक्षा 6", title: "संदर्भ-संकेत", sub: "शब्द के आसपास के शब्द",
    body: `
      <p class="lede"><b>संदर्भ-संकेत</b> पास के शब्दों या वाक्यों में छिपे वे इशारे हैं जो आपको किसी शब्द का अर्थ समझने में मदद करते हैं।</p>
      <p>आकृति में “no rain had fallen for a year” आपको बताता है कि <i>arid</i> का अर्थ ${C.meaning} है। संकेत कई तरह के होते हैं:</p>
      <table class="data"><tr><th>संकेत</th><th>उदाहरण</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>संकेत देने वाले शब्द मदद करते हैं: <i>or, that is, such as, for example, unlike, but</i>। अनुमान लगाने के बाद उसे परखिए: शब्द की जगह अपना अर्थ रखकर देखिए कि वाक्य अब भी सही बैठता है या नहीं।</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "तीन संकेत, एक अर्थ",
  },
  {
    kicker: "9.2 · कक्षा 6", title: "मूल शब्द और उपसर्ग-प्रत्यय", sub: "वे भाग जिनसे शब्द बनते हैं",
    body: `
      <p class="lede">अंग्रेज़ी के बहुत-से शब्द ग्रीक और लैटिन भागों से बने हैं। <b>मूल</b> मुख्य अर्थ रखता है; उसके पहले का <b>उपसर्ग</b> और बाद का <b>प्रत्यय</b> उस अर्थ को बदलते हैं।</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>एक भाग जान लेने पर आप उसका प्रयोग करने वाले हर शब्द का अर्थ खोल सकते हैं: <i>vis</i> <i>vision</i>, <i>visible</i> और <i>visitor</i> में है; <i>tele</i> <i>television</i> और <i>telescope</i> में है।</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "एक शब्द जुड़कर बनता है",
  },
  {
    kicker: "9.3 · कक्षा 7", title: "शब्द-परिवार", sub: "एक मूल, कई शब्द",
    body: `
      <p class="lede">जो शब्द एक मूल साझा करते हैं, वे एक <b>शब्द-परिवार</b> बनाते हैं। मूल जानने से आपको उन सभी में बढ़त मिल जाती है।</p>
      <p>लैटिन मूल <i>${M.ROOT.root}</i> का अर्थ है “${M.ROOT.means}।” ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}।</p>
      <p>शब्दकोश अनुमान की पुष्टि करता है: वह सटीक अर्थ, शब्द-भेद और अक्सर शब्द की उत्पत्ति (उसकी <b>व्युत्पत्ति</b>) बताता है। अनुमान लगाने के लिए मूल का प्रयोग कीजिए, फिर जाँचने के लिए शब्दकोश का।</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "port परिवार",
  },
  {
    kicker: "9.4 · कक्षा 7", title: "अर्थ की बारीकियाँ", sub: "मिलते-जुलते शब्द, अलग-अलग ताक़त",
    body: `
      <p class="lede">मिलते-जुलते <b>वाच्यार्थ</b> (शब्दकोश के अर्थ) वाले शब्द ताक़त और भावना में अलग हो सकते हैं।</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: सब एक अच्छी भावना का नाम हैं, हल्की से लेकर प्रबल तक। सैंडविच के बारे में “ecstatic” कहना हास्यास्पद लगता है; चैंपियनशिप जीतने के बाद “content” कहना बहुत शांत लगता है।</p>
      <p>वह शब्द चुनिए जिसकी ताक़त आपके मतलब से मेल खाती हो। भावना के साथ भी यही सच है: <i>thrifty</i> पैसे बचाने के लिए किसी की प्रशंसा करता है; <i>stingy</i> उसी के लिए उसकी आलोचना करता है।</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "कमज़ोर से ज़्यादा ताक़तवर तक",
  },
  {
    kicker: "9.5 · कक्षा 8", title: "सादृश्य", sub: "शब्दों के बीच संबंध",
    body: `
      <p class="lede"><b>सादृश्य</b> शब्दों के दो जोड़ों की तुलना करता है जो एक ही तरह से जुड़े होते हैं। “A : B :: C : D” को “A is to B as C is to D” पढ़िए, यानी A का B से वही संबंध है जो C का D से है।</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>इसे हल करने के लिए पहले जोड़े का संबंध एक वाक्य में कहिए (“a nest is where a bird lives”), फिर वह जोड़ा खोजिए जो उसी वाक्य में बैठता हो (“a hive is where a bee lives”)। आम संबंध: भाग और पूर्ण, विलोम, पर्यायवाची, कारण और प्रभाव, औज़ार और उसका उपयोग।</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "एक संबंध, दो जोड़े",
  },
];

export const PLATES = {
  sentence: { text: "अज्ञात शब्द के आसपास का वाक्य।", facts: () => [] },
  clues: { text: "संदर्भ-संकेत: “no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "अज्ञात शब्द।", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "शब्द के दूसरे भाग: उपसर्ग, प्रत्यय, दूसरा मूल।", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "मूल: शब्द के अर्थ का केंद्र।", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `मूल “${M.ROOT.root}”: ${M.ROOT.means}।`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "मूल पर बने शब्द।", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "जो शब्द पढ़ा जा रहा है।", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "अच्छी भावना के चार शब्द, सबसे कमज़ोर से सबसे ताक़तवर तक।", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "वाक्य के लिए चुना गया शब्द।", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "पहला जोड़ा: वह संबंध तय करता है।", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "दूसरा जोड़ा: उसे वही संबंध साझा करना होगा।", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "वह संबंध जो दोनों जोड़े साझा करते हैं।", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};
