// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "राय लिखना", sub: "एक राय, कारण और तथ्य",
    body: `
      <p class="lede">किसी <b>राय</b> वाले लेख में आप बताते हैं कि आप क्या सोचते हैं, और पाठकों को सहमत कराने की कोशिश करते हैं। अच्छा राय लेखन किसी इमारत की तरह बना होता है।</p>
      ${essay(M.OPINION)}
      <p>आकृति में पहले तथ्य नीचे रखे जाते हैं, कारण तथ्यों पर खड़े होते हैं, और राय सबसे ऊपर टिकी होती है। तथ्य हटा दो, तो पूरी चीज़ डगमगा जाती है।</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "कारणों पर बनी एक राय",
  },
  {
    kicker: "5.1 · कक्षा 3–4", title: "तथ्य या राय", sub: "जो जाँचा जा सकता है, और जो कोई सोचता है",
    body: `
      <p class="lede">किसी <b>तथ्य</b> को सही या गलत साबित किया जा सकता है। <b>राय</b> वह है जो कोई सोचता या महसूस करता है। लोग उससे असहमत हो सकते हैं।</p>
      ${rows(['statement', "तथ्य या राय"], M.SORT)}
      <p><i>${M.OPINION_WORDS.join('</i>, <i>')}</i> जैसे शब्द अक्सर राय का संकेत देते हैं।</p>
      <p>राय वाला लेख एक <b>राय कथन</b> से शुरू होता है: एक साफ़ वाक्य जो बताता है कि आप क्या सोचते हैं। “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "तथ्य और राय, छाँटे हुए",
  },
  {
    kicker: "5.2 · कक्षा 3–5", title: "कारण और तथ्य", sub: "आप ऐसा क्यों सोचते हैं, और आपको कैसे पता है",
    body: `
      <p class="lede"><b>कारण</b> बताता है कि आप अपनी राय <i>क्यों</i> रखते हैं। हर कारण को सहारा देने के लिए <b>तथ्यों और ब्योरों</b> की ज़रूरत होती है।</p>
      ${rows(['reason', "तथ्य और ब्योरे"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>दो या तीन मज़बूत कारण बहुत सारे कमज़ोर कारणों से बेहतर होते हैं। उन्हें समझदारी से क्रम में रखें, जैसे सबसे मज़बूत कारण को अंत के लिए बचाकर।</p>
      <p>तथ्य किताबों, लेखों, साक्षात्कारों या आपके खुद नापे हुए आँकड़ों से आ सकते हैं। (यहाँ की संख्याएँ एक काल्पनिक स्कूल की हैं।)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "कारणों के नीचे तथ्य",
  },
  {
    kicker: "5.3 · कक्षा 3–4", title: "भूमिका, मुख्य भाग और निष्कर्ष", sub: "राय वाले निबंध का ढाँचा",
    body: `
      <p class="lede">राय वाले निबंध में एक शुरुआत, एक बीच और एक अंत होता है।</p>
      ${rows(['part', "यह क्या करता है"], M.PARTS)}
      <p><b>भूमिका</b> एक आकर्षक शुरुआत से पाठक का ध्यान खींचती है, फिर राय बताती है:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>हर <b>मुख्य</b> अनुच्छेद एक कारण को उसके तथ्यों के साथ देता है। <b>निष्कर्ष</b> राय को नए शब्दों में फिर से कहता है:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "भाग, क्रम से",
  },
  {
    kicker: "5.4 · कक्षा 3–5", title: "संयोजक शब्द", sub: "राय को उसके कारणों से जोड़ना",
    body: `
      <p class="lede"><b>संयोजक शब्द</b> आपकी राय, कारणों और उदाहरणों को जोड़ते हैं, ताकि पाठक आपकी सोच के साथ चल सके।</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["संयोजक शब्द", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>कक्षा 3 के लेखक <i>because</i>, <i>therefore</i>, <i>since</i> और <i>for example</i> का प्रयोग करते हैं। कक्षा 4 में <i>for instance</i>, <i>in order to</i> और <i>in addition</i> जुड़ते हैं; कक्षा 5 में <i>consequently</i> और <i>specifically</i>।</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "संयोजक शब्द विचारों को जोड़ते हैं",
  },
  {
    kicker: "5.5 · कक्षा 3–5", title: "संशोधन और संपादन", sub: "मसौदे को बेहतर बनाना",
    body: `
      <p class="lede">पहला मसौदा सिर्फ़ एक शुरुआत है। <b>संशोधन</b> विचारों को ज़्यादा साफ़ और मज़बूत बनाता है। <b>संपादन</b> गलतियाँ ठीक करता है।</p>
      <p>खुद से पूछकर संशोधन करें: क्या मेरी राय साफ़ है? क्या हर कारण के साथ कोई तथ्य है? क्या मैंने <i>good</i>, <i>stuff</i> और <i>fun</i> जैसे अस्पष्ट शब्द इस्तेमाल किए?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>फिर <b>CUPS</b> से संपादन करें:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>अपना लिखा ज़ोर से पढ़ें, या किसी साथी से बदलकर पढ़ें। गलतियाँ देखने से ज़्यादा सुनने में आसानी से पकड़ में आती हैं।</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "कमज़ोर वाक्यों की जगह मज़बूत वाक्य",
  },
];

export const PLATES = {
  plFacts: { text: "तथ्य और ब्योरे: नींव।", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "कारण, हर एक अपने तथ्यों पर।", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "राय, कारणों पर टिकी हुई।", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "तथ्य को जाँचा जा सकता है; राय वह है जो कोई सोचता है।", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "हर कथन अपने डिब्बे में गिरता है।", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "राय वाला निबंध, भाग-दर-भाग।", facts: () => M.PARTS },
  lkIdeas: { text: "वे विचार जिन्हें संयोजक शब्द जोड़ते हैं।", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "संयोजक शब्द।", facts: () => [['because', "कारण बताता है"], ["उदाहरण के लिए", "उदाहरण देता है"]] },
  rvPage: { text: "पहला मसौदा।", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "संशोधित वाक्य: ठोस, तथ्यों के साथ।", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};
