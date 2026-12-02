// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "शोध और प्रस्तुति", sub: "प्रश्न, नोट, स्रोत और बोलना",
    body: `
      <p class="lede">शोध का मतलब है किसी असली प्रश्न का उत्तर खोजना, और फिर जो आपने सीखा उसे बाँटना।</p>
      ${ex(M.QUESTION)}
      <p>आकृति शोध-चक्र है। लाल टोकन परियोजना है, जो घूम रही है: पूछो, खोजो, नोट लो, बाँटो। अक्सर उत्तर से एक नया प्रश्न उठता है, और चक्र फिर से शुरू हो जाता है।</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "शोध-चक्र",
  },
  {
    kicker: "8.1 · कक्षा 3–5", title: "एक छोटी शोध परियोजना", sub: "प्रश्न से उत्तर तक",
    body: `
      <p class="lede">एक छोटी शोध परियोजना ऐसे प्रश्न से शुरू होती है जिसका उत्तर आप सचमुच जानना चाहते हैं, और तब खत्म होती है जब आप उसका उत्तर दे सकें।</p>
      ${rows(['step', "आप क्या करते हैं"], M.CYCLE)}
      <p>अच्छा शोध-प्रश्न बहुत बड़ा नहीं होता (“What are birds?”) और बहुत छोटा भी नहीं (“What color is a hummingbird?”)। उसका उत्तर देने के लिए कई तथ्य चाहिए।</p>
      <p>कई स्रोत इस्तेमाल कीजिए, ताकि आप जाँच सकें कि वे एक-दूसरे से मेल खाते हैं।</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "पूछो, खोजो, नोट लो, बाँटो",
  },
  {
    kicker: "8.2 · कक्षा 3–5", title: "नोट लेना", sub: "तथ्य इकट्ठा करना और उन्हें छाँटना",
    body: `
      <p class="lede">नोट छोटे होते हैं: बस वे तथ्य जो आपको चाहिए, कुछ शब्दों में। साथ-साथ उन्हें समूहों में छाँटते जाइए।</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>लिख लीजिए कि हर तथ्य कहाँ से आया। अंत में अपने <b>स्रोतों</b> की सूची बनाइए:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>जाँचिए कि क्या किसी स्रोत पर भरोसा किया जा सकता है। इसे किसने बनाया? क्या उन्हें विषय की जानकारी है? क्या यह नया है?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "स्रोतों से लिए नोट, छाँटे हुए",
  },
  {
    kicker: "8.3 · कक्षा 4–5", title: "अपने शब्दों में लिखना या उद्धरण देना", sub: "किसी स्रोत के विचारों का ईमानदारी से उपयोग",
    body: `
      <p class="lede">जब आप किसी स्रोत की बात इस्तेमाल करें, तो या तो उसे अपने शब्दों में लिखिए या ज्यों का त्यों उद्धृत कीजिए। दोनों में स्रोत का नाम बताइए।</p>
      ${ex(M.SOURCE3.join(' '))}
      <p><b>भावार्थ</b> (paraphrase) तथ्य वही रखता है पर शब्द बदल देता है: <i>${M.PARA3.join(' ')}</i></p>
      <p><b>उद्धरण</b> (quotation) ठीक वही शब्द उद्धरण-चिह्नों के अंदर इस्तेमाल करता है:</p>
      ${ex(M.QUOTE3)}
      <p>किसी के शब्दों को नकल करके अपने बताना <b>साहित्यिक चोरी</b> (plagiarism) है। यह एक तरह की बेईमानी है।</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "वही तथ्य, नए शब्दों में",
  },
  {
    kicker: "8.4 · कक्षा 3–5", title: "चर्चाएँ", sub: "समूह में बोलना और सुनना",
    body: `
      <p class="lede">अच्छी चर्चा में सबको अपनी बारी मिलती है, और हर व्यक्ति दूसरों की कही बात को आगे बढ़ाता है।</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>वाक्य की शुरुआतें मदद करती हैं:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>अंत में बताइए कि समूह ने क्या तय किया और वह अब भी किस बारे में सोच रहा है।</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "बारी-बारी से बोलना",
  },
  {
    kicker: "8.5 · कक्षा 3–5", title: "प्रस्तुति देना", sub: "किसी समूह से बोलना, दृश्य सामग्री के साथ",
    body: `
      <p class="lede">प्रस्तुति वह बाँटती है जो आपने सीखा। उसे क्रम से, तथ्यों और ब्योरों के साथ बताइए, और श्रोताओं को उसे देखने में मदद कीजिए।</p>
      ${rows(["करने के लिए", 'how'], M.TIPS)}
      <p>पोस्टर, आरेख या छोटे वीडियो जैसी <b>दृश्य सामग्री</b> को मुख्य विचारों को ज़्यादा साफ़ करना चाहिए, सिर्फ़ सजावट नहीं। आकृति में हर पैनल तब रोशन होता है जब वक्ता उस तक पहुँचता है।</p>
      <p>पहले ज़ोर से अभ्यास कीजिए। अपना समय नापिए।</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "एक वक्ता, एक पोस्टर, श्रोता",
  },
  {
    kicker: "8.6 · कक्षा 3–5", title: "श्रवण", sub: "किसी वक्ता के कारणों और प्रमाणों को सुनना",
    body: `
      <p class="lede">अच्छे श्रोता सिर्फ़ सुनते नहीं हैं। वे वक्ता की बात को <b>कारणों</b> और उनके <b>प्रमाणों</b> में छाँटते हैं।</p>
      ${rows(['heard', "यह है"], M.TALK.map(([k, t]) => [t, k]))}
      <p>फिर जो आपने सुना उसके बारे में एक प्रश्न पूछिए: “Where did you find that?” या “Can you give an example?”</p>
      <p>ऐसे कारण पर ध्यान दीजिए जिसके बाद कोई प्रमाण नहीं है। प्रश्न पूछने की जगह वही है।</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "कारण और प्रमाण, छाँटे हुए",
  },
];

export const PLATES = {
  cyStations: { text: "शोध परियोजना के चार चरण।", facts: () => M.CYCLE },
  cyProject: { text: "परियोजना, चक्र में घूमती हुई।", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "तथ्य कहाँ से आते हैं।", facts: () => M.SOURCES },
  ntCards: { text: "हर कार्ड पर एक तथ्य, समूहों में छाँटा हुआ।", facts: () => M.NOTES },
  paSource: { text: "स्रोत के ठीक वही शब्द।", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "वही तथ्य नए शब्दों में। सिर्फ़ नीले शब्द रखे गए हैं।", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "चर्चा का समूह।", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "बोलने का टोकन: जिसके पास है, वही बोलता है।", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "वक्ता।", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "दृश्य सामग्री, पैनल-दर-पैनल।", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "श्रोता।", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "एक छोटा भाषण देता वक्ता।", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "श्रोता, जो सुनी हुई बात को छाँट रहा है।", facts: () => [["में छाँटता है", "कारण, प्रमाण"]] },
  lsPoints: { text: "वक्ता ने जो कहा, छाँटा हुआ।", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
