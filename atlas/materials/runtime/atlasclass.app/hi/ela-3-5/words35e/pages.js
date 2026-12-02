// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "शब्द अध्ययन", sub: "उपसर्ग, प्रत्यय, मूल और लंबे शब्द",
    body: `
      <p class="lede">कई लंबे शब्द छोटे भागों से बने होते हैं। अगर आप भागों को जानते हैं, तो अक्सर शब्द का अर्थ निकाल सकते हैं।</p>
      <p>आकृति में <b>${B.pre}</b> उपसर्ग और <b>${B.suf}</b> प्रत्यय मूल शब्द <b>${B.root}</b> पर सरकते हैं। साथ मिलकर वे <b>${B.word}</b> बनाते हैं: ${B.means}।</p>
      <p>यह अध्याय शब्दों के भाग दिखाता है, लंबे शब्द को अक्षरांशों (syllables) में कैसे तोड़ें, और किसी नए शब्द के आसपास के शब्द उसे समझने में कैसे मदद करते हैं।</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "तीन भागों से बना एक शब्द",
  },
  {
    kicker: "1.1 · कक्षा 3", title: "उपसर्ग", sub: "शब्द के आगे जोड़ा गया एक भाग",
    body: `
      <p class="lede"><b>उपसर्ग</b> (prefix) शब्द का वह भाग है जो मूल शब्द की शुरुआत में जोड़ा जाता है। यह शब्द का अर्थ बदल देता है।</p>
      <p>मूल शब्द अपने आप में एक शब्द होता है, जैसे <b>heat</b>। उसमें <b>pre</b> जोड़िए, जिसका अर्थ है “पहले,” और आपको <b>preheat</b> मिलता है: पहले गरम करना।</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>उपसर्ग वाला कोई नया शब्द पढ़ने के लिए उपसर्ग को ढकिए, मूल शब्द पढ़िए, फिर उपसर्ग का अर्थ उसके आगे लगा दीजिए।</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "मूल शब्दों से जुड़ते उपसर्ग",
  },
  {
    kicker: "1.2 · कक्षा 3", title: "प्रत्यय", sub: "शब्द के अंत में जोड़ा गया एक भाग",
    body: `
      <p class="lede"><b>प्रत्यय</b> (suffix) शब्द का वह भाग है जो मूल शब्द के अंत में जोड़ा जाता है। यह अर्थ बदलता है, और अक्सर शब्द का प्रकार भी।</p>
      ${rows(['suffix', 'meaning', 'example', "शब्द का प्रकार"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> और <b>careless</b> का मूल शब्द एक है पर अर्थ उलटे हैं। फ़र्क प्रत्यय से आता है।</p>
      <p>उपसर्ग और प्रत्यय एक ही शब्द पर लग सकते हैं: <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>।</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "मूल शब्दों से जुड़ते प्रत्यय",
  },
  {
    kicker: "1.3 · कक्षा 4–5", title: "यूनानी और लैटिन मूल", sub: "एक मूल, कई शब्द",
    body: `
      <p class="lede"><b>मूल</b> (root) शब्द का मुख्य भाग है, पर वह आम तौर पर अकेला नहीं खड़ा हो सकता। कई अंग्रेज़ी मूल यूनानी और लैटिन से आते हैं।</p>
      <p>${R.from} मूल <b>${R.root}</b> का अर्थ है “${R.means}।” यह केंद्र के चारों ओर के हर शब्द में है:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>जानने लायक कुछ और मूल:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>जब आपको कोई नया शब्द मिले, तो कोई ऐसा मूल खोजिए जिसे आप जानते हैं। <b>Company</b> और <b>companion</b> का मूल एक है, इसलिए एक को जानना दूसरे में मदद करता है।</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "मूल graph और उसके शब्द",
  },
  {
    kicker: "1.4 · कक्षा 3–4", title: "लंबे शब्दों में अक्षरांश", sub: "उसे ऐसे भागों में तोड़िए जिन्हें आप बोल सकें",
    body: `
      <p class="lede"><b>अक्षरांश</b> (syllable) शब्द का वह भाग है जिसमें एक स्वर-ध्वनि होती है। लंबे शब्द को अक्षरांशों में तोड़िए और एक-एक भाग पढ़िए।</p>
      <p>आकृति में हर शब्द अलग हो जाता है, और हर अक्षरांश के ऊपर उसकी स्वर-ध्वनि के लिए एक लाल बिंदु उठता है: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}।</p>
      <ul class="rules">
        <li>शब्द पर ताली बजाइए, या ठोड़ी के नीचे हाथ रखिए: हर थाप एक अक्षरांश है।</li>
        <li>स्वरों के बीच के दो व्यंजन आम तौर पर बँट जाते हैं: <b>rab·bit</b>, <b>fan·tas·tic</b>।</li>
        <li><b>बंद</b> (closed) अक्षरांश व्यंजन पर खत्म होता है और उसमें छोटा स्वर होता है: <b>${M.TYPES4.closed[0]}</b>। <b>खुला</b> (open) अक्षरांश अपने स्वर पर खत्म होता है और उसमें दीर्घ स्वर होता है: <b>${M.TYPES4.open[0]}</b>, जैसे <b>ro·bot</b> में।</li>
        <li>उपसर्ग और प्रत्यय अक्सर अपने आप में अक्षरांश होते हैं: <b>re·fill</b>, <b>care·ful</b>।</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "अक्षरांशों में बँटते शब्द",
  },
  {
    kicker: "1.5 · कक्षा 4–5", title: "संदर्भ-संकेत", sub: "उस शब्द के आसपास के शब्द जिसे आप नहीं जानते",
    body: `
      <p class="lede"><b>संदर्भ</b> (context) किसी शब्द के आसपास के शब्द और वाक्य हैं। वे अक्सर संकेत देते हैं कि नए शब्द का अर्थ क्या है।</p>
      <p>“${M.CTX.words.join(' ')}” <b>treacherous</b> का क्या अर्थ है? संकेत-शब्द उसकी ओर इशारा करते हैं: ढीले पत्थर और फिसलन भरी बर्फ़। तो <b>treacherous</b> का अर्थ है <b>${M.CTX.means}</b>।</p>
      <p>संकेत अलग-अलग तरह के होते हैं:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>अपने अंदाज़े की जाँच कीजिए: शब्द की जगह अपना अर्थ रखिए और वाक्य फिर से पढ़िए। अगर वह ठीक बैठता है, तो आप शायद सही हैं।</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "नए शब्द की ओर इशारा करते संकेत-शब्द",
  },
  {
    kicker: "1.6 · कक्षा 3–5", title: "अर्थ की बारीकियाँ", sub: "ऐसे शब्द जो पास हैं पर एक जैसे नहीं",
    body: `
      <p class="lede">कुछ शब्दों का अर्थ लगभग एक जैसा होता है। उनमें से चुनना वाक्य के कहने को बदल देता है।</p>
      <p>ये चार शब्द बताते हैं कि कोई व्यक्ति कितना निश्चित है। वे सबसे कम निश्चित से सबसे ज़्यादा निश्चित की ओर चढ़ते हैं: <b>${M.SURE.join('</b>, <b>')}</b>।</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” का अर्थ है कि वह बिलकुल निश्चित नहीं है। “Sam <b>knew</b> the dog took the sock” का अर्थ है कि वह पक्का जानता है।</p>
      <ul class="rules">
        <li><b>पर्यायवाची</b> (synonyms) मिलते-जुलते अर्थ वाले शब्द हैं: <i>${M.SIZE6[0]}</i> और <i>${M.SIZE6[1]}</i>। वे शायद ही कभी बिलकुल एक जैसे होते हैं: tiny, small से छोटा है।</li>
        <li><b>विलोम</b> (antonyms) उलटे अर्थ वाले शब्द हैं: <i>careful</i> और <i>careless</i>।</li>
        <li><b>समरूप शब्द</b> (homographs) एक ही तरह लिखे जाते हैं पर उनके अर्थ अलग होते हैं: उड़ने वाला <i>bat</i> (चमगादड़) और बेसबॉल का <i>bat</i> (बल्ला)।</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "wondered से knew तक",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["मूल शब्द", B.root], ['suffix', B.suf]] },
  pfRows: { text: "हर उपसर्ग अपने मूल शब्द पर सरकता है और उसका अर्थ बदल देता है।", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "हर प्रत्यय अपने मूल शब्द के अंत पर सरकता है।", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: “${R.means}” के लिए ${R.from}।`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "एक तीली पर हर शब्द का मूल एक ही है।", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "हर अक्षरांश में एक स्वर-ध्वनि है: एक लाल बिंदु।", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "लाल शब्द नया है; नीले शब्द संकेत हैं।", facts: () => [["नया शब्द", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "ढीले पत्थर और फिसलन भरी बर्फ़: रास्ता खतरनाक है।", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "हर सीढ़ी बताती है कि बोलने वाला ज़्यादा निश्चित है।", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "चुना गया शब्द पाठक को बताता है कि Sam कितना निश्चित है।", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};
