// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "तर्कों का मूल्यांकन", sub: "क्या दावे को अच्छी तरह सहारा मिला है?",
    body: `
      <p class="lede"><b>तर्क</b> (argument) आपको यकीन दिलाने की कोशिश करता है कि कोई दावा सच है। उसे मानने से पहले जाँचिए कि वह कितनी अच्छी तरह बना है।</p>
      <p>यह अध्याय एक तर्क को तौलता है, जो एक विद्यार्थी की स्कूल बोर्ड को लिखी चिट्ठी से है: “${M.CLAIM}” आकृति उसे इमारत की तरह बनाती है: ऊपर दावा, उसे थामते कारण, नीचे प्रमाण।</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "एक तर्क, बनाते हुए",
  },
  {
    kicker: "5.1 · कक्षा 6", title: "दावे, कारण और प्रमाण", sub: "तर्क के तीन भाग",
    body: `
      <p class="lede"><b>दावा</b> (claim) वह है जिस पर लेखक चाहता है कि आप यकीन करें। <b>कारण</b> बताते हैं कि वह सच क्यों है। <b>प्रमाण</b> (तथ्य, संख्याएँ, उदाहरण, विशेषज्ञ के कथन) दिखाता है कि हर कारण सच है।</p>
      <p>चिट्ठी तीन कारण देती है। “${r1.reason}”: इसका प्रमाण यह है कि ${r1.evidence}। “${r2.reason}”: ${r2.evidence}।</p>
      <p>तीसरे कारण, “${r3.reason},” के पास कोई प्रमाण नहीं है, और वह सबके लिए सच भी नहीं है। आकृति में उसके नीचे कुछ नहीं है और वह झुकता है। जब आप किसी तर्क को परखें, तो हर कारण के लिए प्रमाण देखिए; प्रमाण के बिना कारण दावे को नहीं थामता।</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "एक कारण जिसके नीचे कुछ नहीं",
  },
  {
    kicker: "5.2 · कक्षा 8", title: "प्रासंगिक और पर्याप्त प्रमाण", sub: "क्या यह ठीक बैठता है, और क्या यह काफ़ी है?",
    body: `
      <p class="lede">अच्छा प्रमाण <b>प्रासंगिक</b> होता है: वह उसी कारण के बारे में होता है जिसका वह समर्थन करता है। और वह <b>पर्याप्त</b> होता है: उसकी इतनी मात्रा होती है कि वह कायल कर सके।</p>
      <p>कारण “${r1.reason},” के लिए तीन प्रमाण दिए गए हैं। ${M.OFFERED.map(o => `“${o.text}” ${o.relevant ? 'relevant' : 'irrelevant'} है।`).join(' ')}</p>
      <p>एक प्रासंगिक तथ्य मदद करता है; अलग-अलग तरह के स्रोतों से दो (एक विशेषज्ञ की खोज और एक स्थानीय सर्वे) कहीं ज़्यादा मज़बूत पक्ष बनाते हैं। अप्रासंगिक प्रमाण, चाहे कितना भी सच हो, कुछ नहीं जोड़ता: आकृति में वह गिर जाता है। जो तर्क आप पढ़ें उनमें इस पर नज़र रखिए, क्योंकि यह तर्क को उससे लंबा और मज़बूत दिखा सकता है जितना वह है।</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "जो प्रमाण ठीक बैठता है, और जो गिर जाता है",
  },
  {
    kicker: "5.3 · कक्षा 6", title: "तथ्य और राय", sub: "जो जाँचा जा सकता है, और जिस पर बहस हो सकती है",
    body: `
      <p class="lede"><b>तथ्य</b> को जाँचकर सही या गलत साबित किया जा सकता है। <b>राय</b> एक विश्वास या निर्णय है जिस पर लोग असहमत हो सकते हैं।</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "एक तथ्य है" : "एक राय है"}.`).join(' ')}</p>
      <p>राय वाले शब्द इसे पकड़ा देते हैं: <i>best, worst, should, amazing</i>। तर्कों को दोनों चाहिए: दावा आम तौर पर राय होता है, और प्रमाण तथ्य होने चाहिए। जिस तर्क का “प्रमाण” और राय है, वह कमज़ोर है।</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "तथ्यों को राय से अलग करना",
  },
  {
    kicker: "5.4 · कक्षा 7", title: "दृष्टिकोण और पक्षपात", sub: "लेखक क्या छोड़ देता है",
    body: `
      <p class="lede">हर तर्क का एक <b>दृष्टिकोण</b> होता है। वह <b>पक्षपाती</b> होता है जब वह एक पक्ष को अनुचित ढंग से रखता है: दूसरे पक्ष को छोड़कर, या भावनाओं से भरे शब्द इस्तेमाल करके।</p>
      <p>देर से शुरू करने के पक्ष में: ${M.FOR.join('; ')}। विरोध में: ${M.AGAINST.join('; ')}। निष्पक्ष लेखक दोनों को तौलता है और फिर भी एक पक्ष में तर्क देता है। पक्षपाती लेखक दूसरे पक्ष को छोड़ देता है, और तराज़ू झुक जाती है।</p>
      <p><b>भावनाओं से भरी भाषा</b> (loaded language) वे शब्द हैं जो अपनी तेज़ भावना के लिए चुने जाते हैं: ${M.LOADED.map(w => `“${w.plain}” की जगह “${w.loaded}”`).join(', ')}। पूछिए कि लेखक का उद्देश्य क्या है, क्या छूटा है, और क्या शब्द निष्पक्ष हैं।</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "एक झुकी हुई तराज़ू",
  },
  {
    kicker: "5.5 · कक्षा 8", title: "तर्क-दोष", sub: "ऐसी सोच जो सिर्फ़ समर्थन जैसी दिखती है",
    body: `
      <p class="lede"><b>तर्क-दोष</b> (fallacy) सोच की एक गलती है। वह कायल करने वाला लग सकता है, पर दावे को साबित नहीं करता।</p>
      <table class="data"><tr><th>तर्क-दोष</th><th>उदाहरण</th><th>दोष</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>हर एक दावे के नीचे स्तंभ जैसा दिखता है, पर कोई भी वज़न नहीं उठा सकता। जब आपको कोई मिले, तो उसका नाम लीजिए और दोष समझाइए।</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "पाँच स्तंभ जो ढह जाते हैं",
  },
];

export const PLATES = {
  evidence: { text: "प्रमाण: हर कारण के नीचे के तथ्य।", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "कारण: दावा सच क्यों है। एक के नीचे कोई प्रमाण नहीं है।", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "कोई प्रमाण नहीं"]) },
  claim: { text: "दावा: चिट्ठी बोर्ड से जिस पर यकीन कराना चाहती है।", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "एक कारण, समर्थन की प्रतीक्षा में।", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "कारण के लिए दिया गया प्रमाण, एक-एक टुकड़ा करके।", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["यह टुकड़ा", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "तथ्य: ऐसे कथन जिन्हें जाँचा जा सकता है।", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "राय: ऐसे निर्णय जिनसे लोग असहमत हो सकते हैं।", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "शुरू होने के समय के बारे में चिट्ठियों के कथन।", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["यह वाला", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "तराज़ू की धुरी।", facts: () => [] },
  beam: { text: "डंडी: जब दोनों पक्ष तौले जाते हैं तो सीधी रहती है।", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "वह पक्ष जो लेखक रखता है।", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "वह पक्ष जो पक्षपाती लेखक छोड़ देता है।", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "दावा, उस पर टिका जो समर्थन जैसा दिखता है।", facts: () => [] },
  fallacies: { text: "पाँच आम तर्क-दोष।", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "जिस तर्क-दोष की जाँच हो रही है: वह ढह जाता है।", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
