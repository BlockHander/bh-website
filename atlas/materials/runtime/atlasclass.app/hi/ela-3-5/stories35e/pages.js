// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper,” Aesop की एक नीतिकथा, Atlas के लिए दोबारा कही गई");

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "कहानियाँ पढ़ना", sub: "पात्र, कथानक, संदेश और दृष्टिकोण",
    body: `
      <p class="lede">कहानी में पात्र होते हैं, एक समस्या होती है, और घटनाएँ जो एक मोड़ तक बढ़ती हैं। इन सबके नीचे जीवन के बारे में एक संदेश होता है: कहानी का संदेश (theme)।</p>
      ${FABLE}
      <p>आकृति इस कहानी का <b>कथानक</b> (plot) है, जिसे पर्वत की तरह बनाया गया है। हर खंड एक भाग है, और खंड जितना ऊँचा, कहानी वहाँ उतनी ही तनावपूर्ण।</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "एक कथा-पर्वत",
  },
  {
    kicker: "2.1 · कक्षा 3–5", title: "पात्र", sub: "वे जो करते और कहते हैं, उससे पता चलता है कि वे कैसे हैं",
    body: `
      <p class="lede">किसी पात्र के <b>गुण</b> (traits) वे हैं जो वह भीतर से कैसा है: बहादुर, स्वार्थी, जिज्ञासु। लेखक शायद ही कभी आपको बताते हैं। वे आपको दिखाते हैं।</p>
      <p>तीन तरह के प्रमाण देखिए: पात्र क्या <b>करता</b> है, क्या <b>कहता</b> है, और क्या <b>सोचता या महसूस करता</b> है।</p>
      ${rows(['evidence', "कहानी से"], M.TRAIT.evidence)}
      <p>तीनों एक ही ओर इशारा करते हैं: चींटी <b>${M.TRAIT.trait}</b> है। टिड्डा ${M.OTHER.evidence[0]} और पूछता है, ${M.OTHER.evidence[1]} वह <b>${M.OTHER.trait}</b> है।</p>
      <p>फिर पूछिए कि पात्र ऐसा <b>क्यों</b> करता है (उसका उद्देश्य) और उसके काम कहानी को कैसे आगे बढ़ाते हैं। टिड्डे का पूरी गर्मी गाते रहने का फ़ैसला ही उसे सर्दी में भूखा छोड़ता है।</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "प्रमाण एक पात्र को गढ़ते हैं",
  },
  {
    kicker: "2.2 · कक्षा 3–5", title: "कथानक", sub: "घटनाएँ कैसे बनती जाती हैं",
    body: `
      <p class="lede"><b>कथानक</b> (plot) किसी कहानी की घटनाओं की शृंखला है। हर घटना अगली तक ले जाती है।</p>
      ${rows(['part', "नीतिकथा में"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>चरम बिंदु</b> (climax) मोड़ है, सबसे ज़्यादा तनाव का क्षण। यहाँ वह सर्दी है, जब टिड्डे के पास खाने को कुछ नहीं है। इसके बाद कहानी ढलकर <b>समाधान</b> (resolution) तक पहुँचती है, जहाँ समस्या सुलझ जाती है।</p>
      <p>लंबी कहानियाँ <b>अध्यायों</b> में बँट जाती हैं। हर अध्याय अपने से पहले वालों पर बनता है, जैसे हर खंड पिछले पर बनता है।</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "कथानक, भाग-दर-भाग",
  },
  {
    kicker: "2.3 · कक्षा 3–5", title: "संदेश और सारांश", sub: "घटनाओं के नीचे की सीख",
    body: `
      <p class="lede"><b>संदेश</b> (theme) जीवन के बारे में वह बात है जो कहानी सिखाती है। <b>विषय-वस्तु</b> (topic) बस यह है कि कहानी किस बारे में है।</p>
      <p>यहाँ विषय-वस्तु ${M.TOPIC} है। संदेश एक पूरा वाक्य है: <b>${M.THEME}</b></p>
      <p>संदेश खोजने के लिए मुख्य ब्योरों को देखिए और पूछिए कि वे मिलकर कौन-सी सीख बनते हैं। आकृति में तीन ब्योरे संदेश को स्तंभों की तरह थामे हैं:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p><b>सारांश</b> (summary) सबसे ज़रूरी घटनाओं को कुछ वाक्यों में बताता है, क्रम से, आपके अपने शब्दों में, बिना आपकी राय के:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "ब्योरों से थामा हुआ एक संदेश",
  },
  {
    kicker: "2.4 · कक्षा 3–5", title: "दृष्टिकोण (point of view)", sub: "कहानी कौन सुना रहा है",
    body: `
      <p class="lede"><b>कथावाचक</b> (narrator) वह आवाज़ है जो कहानी सुना रही है। कथावाचक का <b>दृष्टिकोण</b> (point of view) तय करता है कि आप क्या जानते हैं।</p>
      <ul class="rules">
        <li><b>प्रथम पुरुष</b> (first person): कथावाचक कहानी का एक पात्र है और <i>I</i> और <i>me</i> कहता है। आप सिर्फ़ वही जानते हैं जो वह पात्र जानता और महसूस करता है।</li>
        <li><b>अन्य पुरुष</b> (third person): कथावाचक कहानी के बाहर है और <i>he</i>, <i>she</i> और <i>they</i> कहता है। कथावाचक कई पात्रों को दिखा सकता है।</li>
      </ul>
      ${story([M.THIRD], "अन्य पुरुष")}
      ${story([M.FIRST], "वही क्षण प्रथम पुरुष में, टिड्डे का सुनाया हुआ (Atlas के लिए लिखा गया)")}
      <p>टिड्डे के सुनाने से उसका फ़ैसला समझदारी भरा लगता है। इसीलिए पाठक को पूछना चाहिए: यह किसका नज़रिया है? आपका अपना दृष्टिकोण किसी कथावाचक या पात्र के दृष्टिकोण से अलग हो सकता है।</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "पहले बाहर, फिर भीतर कथावाचक",
  },
  {
    kicker: "2.5 · कक्षा 3–5", title: "अनुमान और प्रमाण", sub: "पंक्तियों के बीच पढ़ना",
    body: `
      <p class="lede"><b>अनुमान</b> (inference) एक समझदारी भरा अंदाज़ा है। आप उसे पाठ के संकेतों और अपनी पहले की जानकारी से लगाते हैं।</p>
      ${story([M.INFER.text], "Atlas के लिए लिखा गया")}
      <p>पाठ कभी नहीं कहता कि कुत्ता खो गया है। पर संकेत (${M.INFER.clues.join(', ')}) और आपकी जानकारी (${M.INFER.know}) मिलकर यह बनाते हैं: <b>${M.INFER.then}</b></p>
      <p>जब आप किसी कहानी के बारे में प्रश्न का उत्तर दें, तो उसे सहारा दीजिए। ठीक वही शब्द उद्धरण-चिह्नों में <b>उद्धृत</b> कीजिए, या ब्योरे की ओर इशारा कीजिए, और समझाइए कि वह आपके उत्तर का समर्थन कैसे करता है।</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "संकेत और आपकी जानकारी",
  },
  {
    kicker: "2.6 · कक्षा 3–5", title: "कहानियों की तुलना", sub: "समान और अलग",
    body: `
      <p class="lede">दो बहुत अलग कहानियाँ एक ही संदेश साझा कर सकती हैं। उनकी तुलना दिखाती है कि हर कहानी अपने ढंग से क्या करती है।</p>
      ${story(M.SNOW, "“The Snow Day Plan,” Atlas के लिए लिखी गई")}
      <p>आकृति दोनों कहानियों को वेन आरेख में छाँटती है। बीच का साझा हिस्सा वह रखता है जो दोनों में समान है।</p>
      ${rows(['', "नीतिकथा", "The Snow Day Plan"], [['characters', "Ant and Grasshopper", "Ava and Max"], ['setting', "एक खेत, गर्मी से सर्दी तक", "एक घर, एक तूफ़ानी रात"], ["कहानी का प्रकार", "नीतिकथा (बोलने वाले जानवर)", "यथार्थवादी कथा"], ['theme', M.THEME, M.THEME]])}
      <p>कहानियों की तुलना उनके पात्रों, परिवेश, कथानकों और संदेशों से कीजिए। कई संस्कृतियों की नीतिकथाएँ, मिथक और लोककथाएँ अक्सर एक जैसी सीख देती हैं।</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "दो कहानियाँ, एक संदेश",
  },
];

export const PLATES = {
  mtEvents: { text: "हर खंड कथानक का एक भाग है; उसकी ऊँचाई बताती है कि कहानी वहाँ कितनी तनावपूर्ण है।", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "मोड़ का बिंदु: सबसे ऊँचा खंड।", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "पाठक घटनाओं से क्रम में गुज़रता है।", facts: s => [["अभी यहाँ", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "कहानी की वे पंक्तियाँ जो चींटी का गुण दिखाती हैं।", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["जिससे दिखता है", "काम और शब्द"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["जिससे दिखता है", M.OTHER.evidence[0]]] },
  chEvidence: { text: "प्रमाण का हर टुकड़ा पात्र तक गुण का एक भाग पहुँचाता है।", facts: () => [['kinds', "करता है, कहता है, सोचता या महसूस करता है"]] },
  thDetails: { text: "कहानी के मुख्य ब्योरे।", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "वह सीख जो ब्योरे मिलकर बनाते हैं।", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "कहानी की दुनिया और उसके पात्र।", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "कहानी सुनाने वाली आवाज़।", facts: s => [["दृष्टिकोण", M.pov4(s.c) > 0.5 ? "प्रथम पुरुष (I)" : "अन्य पुरुष (he, she)"]] },
  inClues: { text: "पाठ आपको क्या बताता है।", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "जीवन से आप पहले से क्या जानते हैं।", facts: () => [["मैं जानता हूँ", M.INFER.know]] },
  inInference: { text: "संकेत और आपकी जानकारी।", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "नीतिकथा।", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "यथार्थवादी कहानी।", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "दोनों कहानियों में जो साझा है।", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};
