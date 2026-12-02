// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>औसत दैनिक आगंतुक</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>सड़क बंद होने से पहले</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>सड़क बंद रहने के दौरान</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>बदलाव</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>अंक</th><th>साक्ष्य</th><th>टिप्पणी</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>कब</th><th>क्या</th><th>मिनट</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "संश्लेषण निबंध", sub: "प्रश्न 1: छह स्रोत, आपका पक्ष",
    body: `
      <p class="lede">प्रश्न 1 आपको एक ही बहस पर छह स्रोत देता है और उस पर आपका पक्ष माँगता है। स्रोत आपके साक्ष्य हैं; तर्क आपका अपना होना चाहिए।</p>
      <p>आकृति लघु रूप में निबंध है। छह स्रोत कागज़ के कार्ड के रूप में मेज़ पर रखे हैं: चार पाठ, एक चार्ट और एक चित्र। आपका <b>पक्ष (position)</b> लाल पिन है। जब भी आप उसके समर्थन में किसी स्रोत का उपयोग करते हैं, उस कार्ड से पिन तक एक धागा चलता है। रूब्रिक को कम से कम ${E.minSources} धागे चाहिए, और हर धागा आपकी अपनी व्याख्या से बँधा होना चाहिए।</p>
      <p>परीक्षा का अपना वर्णन: छह स्रोत, उनमें से ${E.visual} दृश्य, जिनमें से कम से कम एक मात्रात्मक (चार्ट, ग्राफ़, तालिका), पाठ वाले स्रोत लगभग ${E.words} शब्दों के प्रत्येक। आपको कम से कम ${E.minSources} से सामग्री का <b>संश्लेषण (synthesize)</b> करना है, और अपना पक्ष विकसित करना है। CED के शब्दों में संश्लेषण का अर्थ है “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>यह प्रश्न ${E.points} अंकों का है, तीन पंक्तियों में अंकित: पंक्ति A, थीसिस (0–1); पंक्ति B, साक्ष्य और टिप्पणी (0–4); पंक्ति C, परिष्कार (sophistication) (0–1)। तीनों निबंध मिलकर परीक्षा के अंकों का ${Math.round(100 * E.weight)}% हैं।</p>
      <p>यह अध्याय Atlas के लिखे एक प्रॉम्प्ट पर पहली पढ़ाई से पूरे निबंध तक चलता है, पंक्ति-दर-पंक्ति अंकित: प्रॉम्प्ट, घड़ी, स्रोतों को पढ़ना और छाँटना, एक थीसिस, टिप्पणी के साथ साक्ष्य, उद्धरण देना, एक तर्क-क्रम, एक चार्ट, असहमत स्रोत, और रूब्रिक की तीन पंक्तियाँ।</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "छह स्रोत, एक पक्ष",
  },
  {
    kicker: "Q1 · प्रॉम्प्ट", title: "प्रॉम्प्ट और उसके स्थिर शब्द", sub: "दो जगहें बदलती हैं; बाकी सब हर साल एक जैसा रहता है",
    body: `
      <p class="lede">हर संश्लेषण प्रॉम्प्ट एक ही ढाँचे से बना होता है। केवल दो हिस्से बदलते हैं: विषय का परिचय, और वह विशिष्ट विषय जिस पर आप पक्ष लेते हैं।</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED, प्रश्न 1 के लिए प्रॉम्प्ट के स्थिर शब्द")}
      <p>CED के अपने नमूने इन जगहों को eminent domain (“develops your position on ${M.TOPICS[0].subject}”) और सार्वजनिक पुस्तकालयों (“${M.TOPICS[1].subject}”) से भरते हैं। ढाँचे के नीचे प्रॉम्प्ट हर साल वही चार कार्य गिनाता है: एक बचाव-योग्य पक्ष वाली थीसिस; कम से कम तीन स्रोतों से साक्ष्य, जिन्हें Source A, Source B आदि से, या कोष्ठक में दिए विवरण से उद्धृत किया गया हो; टिप्पणी जो समझाए कि साक्ष्य आपके तर्क-क्रम का समर्थन कैसे करता है; और उचित व्याकरण तथा विराम-चिह्न।</p>
      <p>चूँकि ढाँचा कभी नहीं बदलता, उसे अभी एक बार पढ़ लें और अपना समय जगहों पर लगाएँ। दूसरी जगह आपका काम है: “develops your position on” के बाद जो भी आता है, आपकी थीसिस को उसी का उत्तर देना है। यह Atlas का नमूना प्रॉम्प्ट है, जिसे आगे का अध्याय इस्तेमाल करता है (यह और इसके छह स्रोत काल्पनिक हैं):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Atlas का नमूना प्रॉम्प्ट")}
      <p>ध्यान दें कि “develops your position on whether towns should close their main streets to cars” क्या माँगता है: हाँ, ना, या शर्त वाली हाँ या ना, तर्क के साथ। वह आपसे बहस को समझाने को नहीं कहता।</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "वही ढाँचा, नई जगहें",
  },
  {
    kicker: "Q1 · घड़ी", title: "पंद्रह मिनट पढ़ने के, चालीस लिखने के", sub: "पढ़ने की अवधि, और निबंध की योजना",
    body: `
      <p class="lede">खंड II तीन निबंधों के लिए ${E.sectionMin / 60 | 0} घंटे ${E.sectionMin % 60} मिनट का है, और उसमें ${E.readingMin} मिनट की <b>पढ़ने की अवधि (reading period)</b> शामिल है। CED प्रति निबंध लगभग ${E.perEssay} मिनट सुझाता है।</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} मिनट: खंड ठीक पढ़ने की अवधि और तीन निबंध है। संश्लेषण परीक्षा का सबसे लंबा पाठ है (लगभग ${E.words} शब्दों के चार पाठ, एक चार्ट और एक चित्र), इसलिए उसके स्रोत पढ़ने का स्वाभाविक समय पढ़ने की अवधि है। आकृति खंड को एक घड़ी वाले फ़ीते के रूप में चलाती है, और उसके नीचे प्रश्न 1 की योजना:</p>
      ${timeTable}
      <p>यह Atlas की सुझाई योजना है, नियम नहीं; तीनों निबंधों में अपना समय आप खुद संभालते हैं। वह किसकी रक्षा करती है:</p>
      <ul>
        <li><b>पेंसिल लेकर पढ़ें।</b> हर स्रोत के लिए उसका दावा कुछ शब्दों में, प्रॉम्प्ट पर उसका रुख़, और एक पंक्ति या संख्या जो आप इस्तेमाल कर सकते हैं, लिख लें।</li>
        <li><b>लिखने से पहले तय करें।</b> पक्ष और तीन कारण चुनने के पाँच मिनट उस निबंध के बीस मिनट बचाते हैं जो बीच में अपना मन बदल लेता है।</li>
        <li><b>रूब्रिक के लिए दोबारा पढ़ें।</b> क्या हर मुख्य अनुच्छेद ने किसी स्रोत को उद्धृत किया और उसकी व्याख्या की? क्या कम से कम तीन स्रोत अक्षर या विवरण से उद्धृत हैं?</li>
      </ul>
      <p>यदि समय कम पड़े, तो टिप्पणी सहित एक पूरा अनुच्छेद दो और सारांशों से अधिक मूल्यवान है।</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "एक घड़ी पर खंड",
  },
  {
    kicker: "Q1 · स्रोतों को पढ़ना", title: "छह स्रोत, ऊपर से पढ़े गए", sub: "परिचयात्मक पंक्ति: कौन, कहाँ और क्यों",
    body: `
      <p class="lede">प्रॉम्प्ट आपको “the introductory information for each source” पढ़ने को कहता है। यह हर स्रोत पर सबसे पहले पढ़ने की चीज़ है, और सबसे कम इस्तेमाल की जाती है।</p>
      <p>हर स्रोत एक पंक्ति से शुरू होता है जो बताती है कि उसे किसने लिखा या बनाया, वह कहाँ और कब छपा। वह पंक्ति साक्ष्य के बारे में आपका साक्ष्य है। आकृति में हर कार्ड बारी-बारी से उठता है और उसकी परिचयात्मक पंक्ति पहले पढ़ी जाती है। Atlas के छह (काल्पनिक):</p>
      <ul>${M.SOURCES.map(s => `<li>स्रोत ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}।</li>`).join('')}</ul>
      <p>हर एक को अलंकारिक रूप से पढ़ें: कौन बोल रहा है, किससे, और नतीजे में उसका क्या हित है? CED इस बारे में सीधा है।</p>
      <ul>
        <li>कुछ स्रोत दूसरों से अधिक विश्वसनीय होते हैं। कई शहरों का अध्ययन करने वाला योजनाकार (Source C) एक दुकानदार के एक मौसम (Source A) से अधिक जानता है; पर एक मालिक अपनी दुकान को किसी से बेहतर जानती है।</li>
        <li>सबसे मज़बूत तर्क अपने स्रोतों के <b>पूर्वाग्रहों और सीमाओं</b> को पहचानते और स्वीकारते हैं और उन्हें ध्यान में रखते हैं। पर्यटन कार्यालय (Source E) चाहता है कि शहर अच्छा दिखे, और उसने गर्मियों का एक शनिवार चुना; योजना कार्यालय (Source B) ने वही पायलट चलाया जिसकी वह रिपोर्ट दे रहा है।</li>
        <li>कोई स्रोत दूसरे पक्षों पर किस हद तक विचार करता है, यह उसके <b>पूर्वाग्रह (bias)</b> को दर्शाता है। Okafor (Source A) आगंतुकों के खर्च का कभी ज़िक्र नहीं करते; Lin (Source C) जीतने वालों और हारने वालों को तौलती हैं।</li>
      </ul>
      <p>पूर्वाग्रह किसी स्रोत को फेंक देने का कारण नहीं है। यह यह बताने का कारण है कि वह क्या दिखा सकता है और क्या नहीं, जो एक तरह की टिप्पणी है जिसे रूब्रिक पुरस्कृत करता है।</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B एक चार्ट है; उसकी संख्याएँ मात्रात्मक स्रोत को पढ़ने वाले पृष्ठ पर हैं।</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "पहले ऊपर की पंक्ति पढ़ें",
  },
  {
    kicker: "Q1 · स्रोतों को छाँटना", title: "समर्थन करते हैं, जटिल बनाते हैं, चुनौती देते हैं", sub: "हर स्रोत कहाँ खड़ा है, और कहाँ से",
    body: `
      <p class="lede">पक्ष लेने से पहले स्रोतों को एक अस्थायी पक्ष के विरुद्ध छाँटें। साक्ष्य और स्रोत या तो किसी थीसिस का समर्थन करेंगे, उसके पूरक होंगे, या उसका खंडन करेंगे।</p>
      <p>“Main Street बंद करें” वाला पक्ष आज़माएँ। आकृति में छह कार्ड तीन ढेरों में खिसक जाते हैं:</p>
      <table class="data"><tr><th>ढेर</th><th>स्रोत</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>बीच का ढेर सबसे समृद्ध है। Lin (Source C) और Hale (Source D) हाँ या ना नहीं कहते; वे कहते हैं <i>yes, if</i>। इन्हीं शर्तों में निबंध को “यह अच्छा है” या “यह बुरा है” से आगे कहने को कुछ मिलता है।</p>
      <p><b>पक्ष (position)</b> और <b>दृष्टिकोण (perspective)</b> अलग चीज़ें हैं। Okafor (Source A) और Abernathy (Source F) दोनों बंदी को चुनौती देते हैं, पर अलग दृष्टिकोणों से: एक दुकानदार जो बिक्री को लेकर चिंतित है, और एक निवासी जो सड़क तक पहुँच ही नहीं सकी। एक ही पक्ष वाले स्रोत आपको दो अलग कारण, और दो अलग उत्तर दे सकते हैं।</p>
      <p>छँटाई आपके अस्थायी पक्ष की परीक्षा भी लेती है। यदि आपके विरुद्ध का ढेर अपेक्षा से भारी है, तो उसे बदल दें: CED कहता है कि नया साक्ष्य थीसिस या तर्क-क्रम में संशोधन की माँग कर सकता है। जो निबंध बातचीत में उतरता है, वह पहले से रखे गए पक्षों से जुड़ता है, उस ढेर को अनदेखा नहीं करता जिससे वह असहमत है।</p>
      <p>तर्क करने के लिए कोई एक सही ढेर नहीं है। एक बचाव-योग्य निबंध बंद करने के पक्ष में, उसके विरुद्ध, या शर्तों के साथ बंद करने के पक्ष में तर्क दे सकता है, बशर्ते स्रोत उसे साक्ष्य दें।</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "तीन ढेर",
  },
  {
    kicker: "Q1 · रूब्रिक पंक्ति A", title: "पक्ष लेना", sub: "पंक्ति A, थीसिस: एक अंक",
    body: `
      <p class="lede">पंक्ति A एक अंक उस थीसिस को देती है जो “responds to the prompt with a thesis that presents a defensible position.” यहाँ ज़्यादातर अंक एक ही तीन तरीकों से खोए जाते हैं।</p>
      <p>आकृति उसी प्रश्न पर तीन इरादे की गई थीसिस आज़माती है। केवल एक पिन को खड़ा रखती है।</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>रूब्रिक के निर्णय-नियम कहते हैं कि उत्तर को अंक नहीं मिलता यदि वह:</p>
      <ul>
        <li>केवल प्रॉम्प्ट को दोहराता है;</li>
        <li>कोई पक्ष नहीं लेता, या पक्ष अस्पष्ट है या उसका अनुमान लगाना पड़ता है;</li>
        <li>टालमटोल करता है या दूसरों के तर्कों का सार देता है पर विद्यार्थी के अपने का नहीं (“some people say it’s good, some people say it’s bad”);</li>
        <li>कोई स्पष्ट तथ्य बताता है, ऐसा दावा करने के बजाय जिसके बचाव की ज़रूरत हो (“Millbrook closed Main Street for one summer.”)।</li>
      </ul>
      <p><b>बचाव-योग्य (defensible)</b> थीसिस वह है जिससे कोई समझदार पाठक असहमत हो सकता है, और जिसके लिए स्रोत कम से कम न्यूनतम साक्ष्य देते हैं। आपको उस साक्ष्य को थीसिस में ही उद्धृत करने की ज़रूरत नहीं।</p>
      <p>रूब्रिक की अन्य टिप्पणियाँ, जिन्हें ठीक-ठीक जानना उचित है:</p>
      <ul>
        <li>थीसिस एक से अधिक वाक्य की हो सकती है, यदि वाक्य पास-पास हों, और वह उत्तर में कहीं भी हो सकती है। फिर भी उसे पहले अनुच्छेद के अंत में रखें, जहाँ पाठक देखता है।</li>
        <li>वह तर्क-क्रम का पूर्वावलोकन दे सकती है, पर ज़रूरी नहीं; थीसिस को आने वाले बिंदुओं की सूची नहीं देनी होती।</li>
        <li>अंक थीसिस के लिए दिया जाता है, चाहे बाकी निबंध उसका समर्थन करे या नहीं।</li>
      </ul>
      <p>एक सीमित पक्ष (“close it, but only once …”) भी पक्ष है, और अक्सर अधिक मज़बूत। जिस पक्ष में कोई ओर ही नहीं, वह नहीं।</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "एक पिन जो खड़ा है",
  },
  {
    kicker: "Q1 · साक्ष्य और टिप्पणी", title: "साक्ष्य, सारांश नहीं", sub: "स्रोत तभी टिकता है जब आप उसे अपने दावे से बाँधें",
    body: `
      <p class="lede">स्रोत अपने आप में तर्क नहीं है। वह साक्ष्य तब बनता है जब आप समझाते हैं कि वह क्या दिखाता है और क्यों उससे आपके दावे का समर्थन होता है। वह व्याख्या <b>टिप्पणी (commentary)</b> है।</p>
      <p>आकृति में Source B का धागा गिरे हुए दावे के नीचे ढीला लटका है: यह सारांश है। फिर टिप्पणी (लाल गाँठ) उसे बाँध देती है, और दावा खड़ा हो जाता है। CED: साक्ष्य का प्रभावी उपयोग साक्ष्य और उसके समर्थित दावे के बीच तार्किक संबंध बनाने के लिए टिप्पणी का उपयोग करता है। लेखक टिप्पणी के ज़रिए स्रोत-सामग्री को अपने तर्क-क्रम में समाहित करके उसे प्रस्तुत करते हैं।</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "एक विद्यार्थी का मसौदा, सारांश (Atlas द्वारा लिखा)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "वही साक्ष्य टिप्पणी के साथ (Atlas द्वारा लिखा)")}
      <p>दूसरा संस्करण तीन काम करता है जो पहला नहीं करता:</p>
      <ul>
        <li>वह <b>अपने दावे</b> से शुरू होता है, स्रोत से नहीं: पाठक जानता है कि संख्या वहाँ क्यों है।</li>
        <li>वह चार्ट का वर्णन करने के बजाय वह <b>विशिष्ट ब्योरा</b> चुनता है जो मायने रखता है (सप्ताह के दिन, प्रतिशत)।</li>
        <li>वह यह कहकर समाप्त होता है कि तर्क के लिए <b>साक्ष्य का क्या अर्थ है</b>।</li>
      </ul>
      <p>एक उपयोगी परीक्षा: स्रोत वाला वाक्य ढक दें। यदि जो बचे वह कुछ नहीं कहता, तो अनुच्छेद पूरा सारांश है। CED के शब्दों में संश्लेषण के लिए दूसरों के तर्कों पर विचार, व्याख्या और उन्हें अपने तर्क में समाहित करना ज़रूरी है।</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "टिप्पणी धागे को बाँधती है",
  },
  {
    kicker: "Q1 · उद्धरण देना", title: "स्रोतों को उद्धृत करना", sub: "स्रोत C, या कोष्ठक में दिया विवरण",
    body: `
      <p class="lede">स्रोत के हर उपयोग को उद्धरण (citation) चाहिए, चाहे आप उसे उद्धृत करें, भावानुवाद करें या उसका सार दें। लेखकों को दूसरों के शब्दों, विचारों, चित्रों और अन्य कार्यों को स्वीकार करना चाहिए।</p>
      <p>प्रॉम्प्ट दो रूप स्वीकार करता है: “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” विवरण वह लेबल है जो स्रोत-सूची में कोष्ठक में होता है, जैसे (Lin article)। दोनों ठीक हैं; एक चुनें और उसी पर टिके रहें।</p>
      <p>स्रोत को लाने के तीन तरीके, हर एक अब भी उद्धृत (आकृति उनसे गुज़रती है):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>उद्धरण दें (quote)</b> जब सटीक शब्द मायने रखते हों: कोई चौंकाने वाला पदबंध, या ऐसा दावा जो आप दिखाना चाहते हैं कि स्रोत ने सचमुच किया। उद्धरण छोटे रखें और उन्हें अपने वाक्य में बिठाएँ।</li>
        <li><b>भावानुवाद करें (paraphrase)</b> जब विचार शब्दों से अधिक मायने रखता हो। वह अब भी स्रोत का विचार है: उसे उद्धृत करें।</li>
        <li><b>सार दें (summarize)</b> स्रोत को एक उपवाक्य में स्थापित करने के लिए, फिर अपना वाक्य इस पर खर्च करें कि उसका अर्थ क्या है।</li>
      </ul>
      <p>जब तर्क को मदद मिले तो वक्ता का नाम लें: “Okafor, who has sold hardware on Main Street for twenty-two years, …” परिचयात्मक पंक्ति को विश्वसनीयता का साक्ष्य बना देता है। चित्र को उद्धृत करना भी वैसा ही है: “the tourism office’s photograph (Source E) shows …”।</p>
      <p>रूब्रिक पंक्ति B के लिए स्रोत गिनता है, इसलिए जिन्हें भी आप इस्तेमाल करें उन्हें दिखाई दें। उद्धरण-रहित भावानुवाद वह स्रोत है जिसे पाठक गिन नहीं सकता।</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "उद्धरण दें, भावानुवाद करें, सार दें: उद्धृत करें",
  },
  {
    kicker: "Q1 · तर्क-क्रम", title: "कम से कम तीन स्रोत, एक तर्क-क्रम", sub: "दावे जो कदम-दर-कदम थीसिस तक ले जाते हैं",
    body: `
      <p class="lede">पंक्ति B <b>तर्क-क्रम (line of reasoning)</b> को पुरस्कृत करती है: दावों का एक क्रम, हर एक साक्ष्य से समर्थित, जो मिलकर थीसिस तक ले जाते हैं। तीन स्रोत न्यूनतम हैं; लक्ष्य यह क्रम है।</p>
      <p>आकृति में हर दावा थीसिस की ओर एक पायदान है, और हर पायदान दो स्रोतों के धागों से थामा गया है। स्रोतों की गिनती बीच में कहीं ${E.minSources} तक पहुँच जाती है; क्रम तब तक पूरा नहीं होता जब तक हर दावा थामा न जाए। नमूना निबंध की योजना:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: स्रोत ${c.src.join(' and ')}।</li>`).join('')}</ol>
      <p>संश्लेषण करते समय लेखक कई स्रोतों के तर्कों का सहारा लेते हैं, सबसे प्रासंगिक जानकारी रणनीतिक रूप से चुनते हैं, और उपयुक्त तथा विशिष्ट स्रोत-सामग्री को अपने तर्क के हिस्से के रूप में जोड़ते हैं। इसका अर्थ है:</p>
      <ul>
        <li><b>स्रोत से नहीं, दावे से संगठित करें।</b> प्रति स्रोत एक अनुच्छेद (“Source A says … Source B says …”) स्रोतों का दौरा है। प्रति दावा एक अनुच्छेद, जिसमें दो स्रोत संवाद में हों, संश्लेषण है।</li>
        <li><b>स्रोतों को साथ इस्तेमाल करें।</b> आकृति का दूसरा पायदान ऐसे स्रोत को जोड़ता है जो पक्ष को चुनौती देता है (A) और ऐसे को जो उसका जवाब देता है (C)। जो स्रोत एक ही अनुच्छेद में सहमत हों, असहमत हों या एक-दूसरे को सीमित करें, वे सबसे स्पष्ट संश्लेषण हैं।</li>
        <li><b>दावों को क्रम दें।</b> योजना बंद करने के पक्ष से, उसकी लागत तक, फिर लागत का जवाब देने वाली शर्तों तक जाती है। हर दावे को उससे पहले वाला चाहिए।</li>
        <li><b>जितना चाहिए उतना इस्तेमाल करें।</b> सभी छह स्रोत ज़रूरी नहीं। अच्छी तरह इस्तेमाल हुए तीन, छह के ज़िक्र से बेहतर हैं।</li>
      </ul>
      <p>संक्रमण (transitions) क्रम को आगे ले जाते हैं: “More visitors do not mean every shop gains.” “The same is true of access.” हर एक बताता है कि अगला दावा पिछले से कैसे जुड़ता है।</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "हर पायदान थामा हुआ",
  },
  {
    kicker: "Q1 · एक मात्रात्मक स्रोत", title: "चार्ट पढ़ना", sub: "वह क्या मापता है, क्या दिखाता है, और क्या नहीं",
    body: `
      <p class="lede">कम से कम एक स्रोत मात्रात्मक होता है: चार्ट, ग्राफ़ या तालिका। उसे उसी तरह पढ़ें जैसे पाठ को: उसे किसने बनाया, वह क्या दावा करता है, और उसकी संख्याएँ किसका समर्थन कर सकती हैं और किसका नहीं।</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>उसे क्रम से पढ़ें:</p>
      <ul>
        <li><b>शीर्षक और अक्ष।</b> वह <i>visitors</i> गिनता है, यानी सड़क पर लोग। वह बिक्री नहीं मापता, न यह कि कौन खर्च कर रहा था।</li>
        <li><b>तुलना।</b> पहले बनाम दौरान, सप्ताह के दिनों और सप्ताहांत के लिए अलग-अलग।</li>
        <li><b>गणित करें।</b> सप्ताह के दिन: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}, जो ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])} है। सप्ताहांत: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, या ${M.pct(M.CH_PCT[1])}। सप्ताहांत की बढ़त लोगों और प्रतिशत, दोनों में बड़ी है, पर वह “double” नहीं है।</li>
        <li><b>सीमाएँ।</b> एक गर्मी, उसी कार्यालय से जिसने पायलट चलाया। गर्मियों में वैसे भी भीड़ हो सकती है; चार्ट में तुलना के लिए कोई दूसरी सड़क नहीं है।</li>
      </ul>
      <p>फिर उसे साक्ष्य के रूप में, टिप्पणी के साथ इस्तेमाल करें, और दावे को उतने में रखें जितना वह दिखाता है:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>चार्ट से ज़रूरत से ज़्यादा दावा करना (“the closure doubled business”) उसके दुरुपयोग का सबसे आम तरीका है। एक सही छोटा दावा एक गलत बड़े दावे से बेहतर साक्ष्य है।</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "पहले और दौरान",
  },
  {
    kicker: "Q1 · असहमत स्रोत", title: "रियायत और खंडन", sub: "जो सच है उसे मानें, फिर बाकी का जवाब किसी स्रोत से दें",
    body: `
      <p class="lede">स्रोत असहमत होंगे, और सबसे मज़बूत निबंध इसका उपयोग करते हैं। लेखक अपनी विश्वसनीयता तब बढ़ाते हैं जब वे विरोधी तर्कों और विरोधाभासी साक्ष्य का खंडन करते हैं, उनका जवाब देते हैं या उन्हें स्वीकारते हैं।</p>
      <p>CED दोनों चालों को परिभाषित करता है:</p>
      <ul>
        <li><b>रियायत देना (concede)</b> का अर्थ है किसी प्रतिस्पर्धी दावे को पूरा या आंशिक रूप से सही मानना, यह मानना कि वह अलग परिस्थितियों में सही है, या अपने ही तर्क की सीमाएँ स्वीकारना।</li>
        <li><b>खंडन करना (rebut)</b> का अर्थ है किसी तर्क और उसके साक्ष्य पर विपरीत दृष्टिकोण रखना, या वैकल्पिक साक्ष्य देना जो दिखाए कि प्रतिस्पर्धी दावा पूरी तरह या आंशिक रूप से अमान्य है।</li>
      </ul>
      <p>आकृति में Source A आपके दावे के विरुद्ध ज़ोर लगाता है और वह झुक जाता है। आप एक हिस्से की रियायत देते हैं (वह फन्नी: <i>for most shops</i>), और Source C पलटकर ज़ोर लगाता है। दावा फिर खड़ा हो जाता है, अधिक संकरा और अधिक स्थिर।</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Atlas द्वारा लिखा: रियायत दें, फिर किसी स्रोत से खंडन करें")}
      <p>ध्यान देने की तीन बातें:</p>
      <ul>
        <li>रियायत <b>विशिष्ट</b> और उद्धृत है, किसी अस्पष्ट “some may disagree” जैसी नहीं।</li>
        <li>खंडन <b>एक और स्रोत</b> का उपयोग करता है, इसलिए दोनों संवाद में हैं: संश्लेषण।</li>
        <li>दावा <b>सीमित</b> होकर निकलता है। तर्क एक जारी विमर्श का हिस्सा हैं, इसलिए प्रभावी तर्क अक्सर निरपेक्ष शब्दों से बचते हैं; <i>most</i>, <i>often</i>, <i>only if</i> जैसे विशेषक दावे को उतने तक सीमित करते हैं जितना साक्ष्य समर्थन करता है।</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "रियायत दें, फिर खंडन करें",
  },
  {
    kicker: "Q1 · रूब्रिक पंक्ति B", title: "पंक्ति B, कदम-दर-कदम", sub: "साक्ष्य और विवेचन: 0 से 4 अंक",
    body: `
      <p class="lede">पंक्ति B छह में से चार अंकों की है। हर ऊपर का कदम अधिक स्रोत और, सबसे बढ़कर, बेहतर टिप्पणी माँगता है।</p>
      ${rowB}
      <p>पंक्ति B पूरे निबंध को अंक देती है; यहाँ Atlas का लिखा एक अनुच्छेद सीढ़ी चढ़ता है ताकि आप हर कदम देख सकें। (संप्रेषण में बाधा डालने वाली त्रुटियों वाला लेखन चौथा अंक नहीं पा सकता।)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0: थीसिस दोहराता है; कोई स्रोत नहीं")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1: दो स्रोत, सारांश के रूप में")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2: तीन स्रोत; सरलीकृत व्याख्या, कोई तर्क-क्रम नहीं")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3: दावे के लिए तीन स्रोतों से विशिष्ट साक्ष्य; कुछ की व्याख्या करता है")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4: साक्ष्य के हर हिस्से की व्याख्या, और अनुच्छेद अगले दावे तक ले जाता है")}
      <p>3 से 4 तक साक्ष्य मुश्किल से बदलता है; टिप्पणी बदलती है। 3 एक सामान्यीकरण (“more customers for the town’s businesses”) पर समाप्त होता है जिसका खंडन उसका अपना Source C करता है। 4 हर ब्योरे को समझाता है और अनुच्छेद को अगले दावे की ओर मोड़ता है।</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "पंक्ति B, 0 से 4",
  },
  {
    kicker: "Q1 · रूब्रिक पंक्ति C", title: "Sophistication", sub: "पंक्ति C: तर्क का हिस्सा बनी जटिलता के लिए एक अंक",
    body: `
      <p class="lede">पंक्ति C एक अंक “sophistication of thought and/or a complex understanding of the rhetorical situation” के लिए देती है। यह पूरे तर्क से अर्जित होता है, किसी एक पदबंध से नहीं।</p>
      <p>संश्लेषण निबंध के लिए रूब्रिक के निर्णय-नियम इसे अर्जित करने के चार तरीके गिनाते हैं:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>संश्लेषण निबंध में पहले दो सबसे भरोसेमंद हैं। आकृति में, पक्ष दो ऐसे स्रोतों के बीच बैठता है जो एक-दूसरे के विरुद्ध खींचते हैं (अधिक आगंतुक, Source B; भीतर आने का रास्ता नहीं, Source F), और उनके चारों ओर एक व्यापक संदर्भ का घेरा फैलता है: यह प्रश्न कि सार्वजनिक सड़क किसके लिए है।</p>
      <p>उत्तर को अंक <i>नहीं</i> मिलता जब वह:</p>
      <ul>
        <li>संदर्भ में रखने का प्रयास करता है, पर मुख्यतः व्यापक सामान्यीकरणों के साथ (“Throughout history, people have always loved walking”);</li>
        <li>अन्य तर्कों का केवल संकेत या आभास देता है;</li>
        <li>ऐसे जटिल वाक्य या शब्दावली इस्तेमाल करता है जो तर्क को बेहतर नहीं बनाते।</li>
      </ul>
      <p>और रूब्रिक की टिप्पणी: अंक तभी दिया जाता है जब परिष्कार विद्यार्थी के तर्क का हिस्सा हो, केवल एक पदबंध या संदर्भ न हो। निष्कर्ष में एक “however” बारीक तर्क नहीं है; तनाव से बना और हर अनुच्छेद में उसी से सीमित किया गया पक्ष है।</p>
      <p>किसी मुद्दे की जटिलताओं की समझ की कमी अतिसरलीकरण की ओर ले जाती है। परिष्कार उसका उलटा है: यह देखना कि Source B के आगंतुक और Source F की निवासी, दोनों वास्तविक हैं, और ऐसी सड़क के पक्ष में तर्क देना जो दोनों को जवाब दे। यह <b>सीमा बताना</b> भी है: यह कहना कि आपका सबसे अच्छा स्रोत क्या साबित नहीं कर सकता।</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "संदर्भ में तनाव",
  },
  {
    kicker: "Q1 · एक पूरा निबंध", title: "एक नमूना निबंध, अंकित", sub: "Atlas का प्रॉम्प्ट, एक निबंध, पंक्ति-दर-पंक्ति",
    body: `
      <p class="lede">Main Street प्रॉम्प्ट पर Atlas का लिखा एक निबंध, लगभग 450 शब्दों का, उतनी लंबाई जितनी एक मज़बूत 40-मिनट का उत्तर छू सकता है। फिर अंक, पंक्ति-दर-पंक्ति।</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "अनुच्छेद 1")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "अनुच्छेद 2")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "अनुच्छेद 3")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "अनुच्छेद 4")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "अनुच्छेद 5")}
      <table class="data"><tr><th>पंक्ति</th><th>अंक</th><th>कारण</th></tr>
        <tr><td>A थीसिस</td><td>1 में से 1</td><td>रेखांकित वाक्य एक बचाव-योग्य, सीमित पक्ष लेता है (बंद करें, केवल पहुँच के साथ) जिसका स्रोत समर्थन करते हैं और जिस पर कोई पाठक विवाद कर सकता है। यह दोहराव नहीं है और “some say” जैसा भी नहीं।</td></tr>
        <tr><td>B साक्ष्य और टिप्पणी</td><td>4 में से 4</td><td>सभी छह स्रोत उद्धृत हैं; कम से कम तीन ज़रूरी हैं। हर मुख्य अनुच्छेद एक दावा करता है, विशिष्ट साक्ष्य देता है (संख्याएँ, उद्धृत पदबंध), और उसकी व्याख्या करता है। दावे एक क्रम बनाते हैं: लोग आते हैं; लाभ असमान है, पर ठीक हो सकता है; पहुँच को शुरू से बनाना होगा।</td></tr>
        <tr><td>C परिष्कार</td><td>1 में से 1</td><td>यह पूरे निबंध में स्रोतों के बीच के तनाव की पड़ताल करता है (आगंतुक बनाम पहुँच, Okafor बनाम Lin), अपने सबसे अच्छे साक्ष्य की सीमाएँ बताता है (Source B और E किसने बनाए, और कब), और बहस को एक व्यापक प्रश्न में रखता है: सार्वजनिक सड़क किसके लिए है।</td></tr></table>
      <p>${M.EXAM.points} में से ${M.EXAM.points}। ध्यान दें कि वह क्या नहीं करता: वह स्रोतों का क्रम से सार नहीं देता, वह चार्ट के दिखाए से अधिक दावा नहीं करता, और वह किसी उद्धरण को इस वाक्य के बिना कभी नहीं छोड़ता कि उसका अर्थ क्या है।</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "छह में से छह",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Atlas के नमूना प्रॉम्प्ट के छह स्रोत, सभी काल्पनिक: चार पाठ, एक चार्ट (Source B) और एक चित्र (Source E)।", facts: () => [['texts', "A, C, D, F"], ['visual', "B (मात्रात्मक), E"], ["कम से कम उद्धृत करें", `${E.minSources}`]] },
  pin: { text: "आपका पक्ष: वह दावा जिसका निबंध बचाव करता है। साक्ष्य का हर टुकड़ा उससे बँधा है।", facts: () => [["पंक्ति A", "एक बचाव-योग्य पक्ष, 1 अंक"]] },
  threads6: { text: "साक्ष्य के रूप में इस्तेमाल हुए हर स्रोत के लिए एक धागा। रूब्रिक के ऊँचे स्तरों को कम से कम तीन से विशिष्ट साक्ष्य चाहिए।", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "नमूना निबंध के अंक, हर अंक के लिए एक घन।", facts: () => [["पंक्ति A", "1 में से 1"], ["पंक्ति B", "4 में से 4"], ["पंक्ति C", "1 में से 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "स्थिर शब्द: हर संश्लेषण प्रॉम्प्ट का ढाँचा, हर साल वही।", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "दो जगहें जो बदलती हैं: विषय का परिचय (नीला), और वह विशिष्ट विषय जिसका उत्तर आपके पक्ष को देना है (लाल)।", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `खंड II: तीन निबंधों के लिए ${E.sectionMin} मिनट, जिसमें ${E.readingMin} मिनट की पढ़ने की अवधि शामिल है।`, facts: () => [["प्रति निबंध", `लगभग ${E.perEssay} मिनट (CED)`], ['weight', `परीक्षा का ${Math.round(100 * E.weight)}%`]] },
  plan: { text: "प्रश्न 1 के लिए Atlas की सुझाई योजना: पढ़ने की अवधि में पढ़ें, फिर एक छोटी योजना, मुख्य भाग, और दोबारा पढ़ना।", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "घड़ी, खंड पर घूमती हुई।", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `स्रोत ${s.key}, उसकी परिचयात्मक पंक्ति से पढ़ा गया (काल्पनिक)।`, facts: () => srcFacts(s) }])),
  reading: { text: "परिचयात्मक पंक्ति: स्रोत किसने बनाया, वह कहाँ छपा, और इसलिए उसका क्या हित हो सकता है।", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "एक अस्थायी पक्ष के विरुद्ध तीन ढेर: समर्थन करते हैं, जटिल बनाते हैं, चुनौती देते हैं।", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "एक अस्थायी पक्ष जिसके विरुद्ध स्रोत छाँटे जाएँ। स्रोतों के छँट जाने पर वह बदल सकता है।", facts: () => [['position', "Main Street को कारों के लिए बंद करें"]] },
  sorted: { text: "छह स्रोत, हर एक अपने रुख़ से रखा गया। Source A और F एक ही पक्ष साझा करते हैं पर अलग दृष्टिकोणों से।", facts: () => M.SOURCES.map(s => [`स्रोत ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "प्रॉम्प्ट का प्रश्न: क्या शहरों को अपनी मुख्य सड़कें कारों के लिए बंद करनी चाहिए।", facts: () => [["उसका उत्तर दें", "हाँ, ना, या शर्तों के साथ हाँ/ना"]] },
  thesis: { text: "इरादे की गई थीसिस। दोहराव समतल पड़ा रहता है; “some say, others say” दो जगहों के बीच डगमगाता है; बचाव-योग्य पक्ष खड़ा रहता है।", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["पंक्ति A", `${t.pts}`]]; } },
  srcB2: { text: "Source B, योजना कार्यालय का चार्ट, साक्ष्य के रूप में इस्तेमाल होने को तैयार।", facts: () => srcFacts(S('B')) },
  claim: { text: "आपका दावा: आपके पक्ष का एक कारण। वह तभी खड़ा रहता है जब साक्ष्य उससे बँधा हो।", facts: () => [['claim', "सड़क बंद होने से लोग शहर के केंद्र में आते हैं"]] },
  evthread: { text: "साक्ष्य। टिप्पणी के बिना सारांश के रूप में वह ढीला लटकता है: वह दावे के पास है पर उसे थामता नहीं।", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "टिप्पणी से बँधा"]] },
  commentary: { text: "टिप्पणी: आपकी व्याख्या कि साक्ष्य क्या दिखाता है और क्यों वह दावे का समर्थन करता है।", facts: () => [['CED', "साक्ष्य और दावे के बीच तार्किक संबंध बनाती है"]] },
  sentence: { text: "आपका वाक्य: आपके अपने शब्द स्रोत के शब्दों को ढोते हैं।", facts: () => [['rule', "स्रोत के हर उपयोग को उद्धृत किया जाता है"]] },
  borrowed: { text: "स्रोत से लिया हिस्सा: एक उद्धरण (सटीक शब्द), एक भावानुवाद (उसका विचार आपके शब्दों में), या एक सारांश (उसकी मुख्य बात, संक्षिप्त)।", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "उद्धरण: Source C, या कोष्ठक में दिया विवरण, (Lin article)।", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "छह स्रोत। तर्क-क्रम उतने इस्तेमाल करता है जितने उसे चाहिए: कम से कम तीन।", facts: s => [["अब तक उद्धृत", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "तर्क-क्रम: तीन दावे, हर एक अगले तक ले जाता है, हर एक दो स्रोतों से थामा हुआ।", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "वह थीसिस जिसकी ओर दावे ले जाते हैं।", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "साक्ष्य के धागे, एक-एक स्रोत करके।", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (काल्पनिक): ${C.title.toLowerCase()}, सड़क बंद होने से पहले (नीला) और उसके दौरान (लाल)।`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "अंतर, दौरान घटा पहले, और पहले के प्रतिशत के रूप में। यह आगंतुकों को मापता है, बिक्री को नहीं।", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "आपका दावा, एक असहमत स्रोत द्वारा परखा गया।", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "Source A विरोध करता है: एक हार्डवेयर दुकान की मालकिन जिसकी बिक्री पायलट के दौरान गिरी।", facts: () => srcFacts(S('A')) },
  concede: { text: "रियायत: जो हिस्सा सच है उसे मानें। दावा ज़्यादातर दुकानों तक सीमित हो जाता है, हर दुकान तक नहीं।", facts: () => [['CED', "किसी प्रतिस्पर्धी दावे को पूरा या उसका एक हिस्सा स्वीकार करना"]] },
  rebut: { text: "खंडन: एक और स्रोत (Lin, Source C) आपत्ति के बाकी हिस्से का जवाब देता है।", facts: () => [['CED', "वैकल्पिक साक्ष्य कि दावे का एक हिस्सा अमान्य है"]] },
  stair: { text: "पंक्ति B एक सीढ़ी के रूप में: हर कदम रूब्रिक का एक स्तर।", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "एक उत्तर, जो अपने साक्ष्य और टिप्पणी के सुधरने के साथ ऊपर चढ़ता है।", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "स्रोतों के आर-पार एक तनाव: अधिक आगंतुक (Source B) बनाम वे निवासी जो सड़क तक नहीं पहुँच सकते (Source F)।", facts: () => [["पंक्ति C का मार्ग", M.ROWC[0]]] },
  pin3: { text: "आपका पक्ष, दोनों स्रोतों के बीच थामा हुआ और दोनों से सीमित किया हुआ।", facts: () => [['position', "इसे बंद करें, पहुँच को शुरू से बनाकर"]] },
  ctx: { text: "व्यापक संदर्भ: बहस एक बड़े प्रश्न के हिस्से के रूप में।", facts: () => [["पंक्ति C का मार्ग", M.ROWC[1]]] },
};
