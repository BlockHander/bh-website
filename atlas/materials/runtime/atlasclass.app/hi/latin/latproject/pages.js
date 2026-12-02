// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas के लिए लिखा गया अनुवाद।";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`ओविड, <i>मेटामॉर्फ़ोसिस</i> 8.${a}${b > a ? `–${b}` : ''} (The Latin Library)। ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "लैटिन काव्य और पाठ्यक्रम परियोजना", sub: "बिना तैयारी का काव्य, ओविड का डेडालस और प्रोजेक्ट निबंध",
    body: `
      <p class="lede">अंतिम इकाई के दो भाग हैं: और अधिक लैटिन काव्य, जिसे आपका शिक्षक चुनता है और जिसे बिना तैयारी पढ़ा जाता है, और पाठ्यक्रम प्रोजेक्ट, चार नए अंश जिन्हें आप ध्यान से पढ़ते हैं और परीक्षा में उन पर लिखते हैं।</p>
      <p>बहुविकल्पीय खंड का आधा हिस्सा <b>बिना तैयारी का पाठ (sight reading)</b> है: 52 में से 26 प्रश्न उन अंशों पर हैं जो आपने नहीं देखे, प्लिनी, वर्जिल और अन्य लेखकों के, कुछ परीक्षा के लिए लिखे गए। इनमें काव्य अक्सर डैक्टिलिक हेक्सामीटर में होता है। इसलिए यह अध्याय कविता को वैसे पढ़ता है जैसे परीक्षा माँगती है: पंक्ति दर पंक्ति, बिना टीका के, प्रत्ययों और छंद से शुरू करके।</p>
      <p>इसकी कविता CED द्वारा सुझाए गए Teacher’s Choice पाठों में से एक है: <b>डेडालस और इकारस</b> की ओविड की कथा (<i>मेटामॉर्फ़ोसिस</i> 8.183–235)। ओविड (43 BCE–17 CE) वर्जिल से एक पीढ़ी छोटे थे; उनका <i>मेटामॉर्फ़ोसिस</i>, जो लगभग 8 CE में पूरा हुआ, रूपांतरणों का एक महाकाव्य है, <i>एनीड</i> के ही छंद में, पर तेज़, अधिक चतुर और साम्राज्य से ज़्यादा भावना में रुचि रखने वाला। चित्र उड़ान का पीछा करता है: क्रीट से उत्तर की ओर, पीछे डीलोस और पारोस, बाईं ओर सामोस और दाईं ओर लेबिंथोस और कैलिम्ने, जब तक इकारस बहुत ऊँचा नहीं चढ़ता और उस समुद्र में नहीं गिरता जो उसका नाम धारण करता है।</p>
      <p>फिर <b>पाठ्यक्रम प्रोजेक्ट</b> (CED इकाई 6): पाठ्यक्रम से बाहर के ${P.passages} अंश, ${P.prose} गद्य और ${P.poetry} पद्य, जो हर गर्मी में जारी होते हैं; कक्षा में दो चेकपॉइंट; और परीक्षा में मुक्त-उत्तर प्रश्न 4 और 5। मिलाकर ये ${M.PROJECT_PTS} अंक हैं और आपके AP अंक का ${M.PROJECT_WEIGHT}%।</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "क्रीट से उड़ान",
  },
  {
    kicker: '6.1', title: "बिना तैयारी कविता पढ़ना", sub: "पहले क्रिया, फिर प्रत्यय, फिर छंद",
    body: `
      <p class="lede">बिना तैयारी के पद्य की एक पंक्ति कई दौर में पढ़िए: क्रियाएँ खोजिए, फिर हर प्रत्यय मिलाइए, फिर छंद को वह तय करने दीजिए जो प्रत्यय खुला छोड़ते हैं।</p>
      ${poem(188, 189, "उसने कहा, और अपना मन अज्ञात कलाओं में भेजता है, और प्रकृति को नया बनाता है। क्योंकि वह पंख क्रम से रखता है …")}
      <ol>
        <li><b>क्रियाएँ</b> (लाल): ${la('dixit')}, ${la('dimittit')}। उनके प्रत्यय कर्ता बताते हैं: वह, डेडालस।</li>
        <li><b>प्रत्यय</b>: ${la('animum')} कर्म कारक है, ${la('dimittit')} का कर्म; ${la('ignotas')} और ${la('artes')} (नीला) दोनों कर्म कारक बहुवचन स्त्रीलिंग हैं, इसलिए वे साथ जाते हैं, “अज्ञात कलाएँ”, और कर्म कारक के साथ ${la('in')} का अर्थ “में” है। यह जोड़ा पंक्ति के दूसरे आधे को घेरता है, ओविड और वर्जिल दोनों का पसंदीदा ढर्रा।</li>
        <li><b>छंद</b>: जब कोई प्रत्यय दो चीज़ें हो सकता है, तो छंद-विभाजन कीजिए। अंतिम -a कर्ता कारक में ह्रस्व और अपादान कारक एकवचन में दीर्घ होता है; छंद बताता है कि कौन-सा है।</li>
      </ol>
      <p>और आदतें जो काम आती हैं: एक <b>कृदंत (participle)</b> संज्ञा का होता है और अक्सर पूरे उपवाक्य को छिपाए रखता है (${la("motaque pependit in aura")}, “वह उस हवा में लटका जिसे उसने हिलाया था”); <b>-que</b> जिस शब्द पर है उसे पहले आए से जोड़ता है; बिना पूर्वसर्ग का <b>अपादान कारक</b> आम तौर पर साधन, ढंग या अपादान-निरपेक्ष होता है; कविता ${la('esse')} को छोड़ देती है और छोटे रूप इस्तेमाल करती है (${la('maduere')} = ${la('maduerunt')})।</p>
      <p><i>परीक्षा में:</i> बिना तैयारी वाले प्रश्न संदर्भ में शब्द का अर्थ, संज्ञा का कारक और प्रयोग, सर्वनाम किसका संदर्भ देता है, और किसी वाक्यांश का सबसे अच्छा अनुवाद पूछते हैं। कुछ भी उत्तर देने से पहले पूरा अंश एक बार पढ़ लीजिए।</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "ओविड की एक पंक्ति, बिना तैयारी पढ़ी हुई",
  },
  {
    kicker: '6.1', title: "डेडालस डैने बनाता है", sub: "मेटामॉर्फ़ोसिस 8.183–195",
    body: `
      <p class="lede">राजा मिनोस द्वारा क्रीट में बंद, आविष्कारक डेडालस तय करता है कि यदि भूमि और समुद्र बंद हैं, तो आकाश खुला है।</p>
      ${poem(183, 187, "इस बीच डेडालस, क्रीट और अपने लंबे निर्वासन से घृणा करता और अपने जन्मस्थान के प्रेम से छुआ हुआ, समुद्र से घिरा था। “भले ही वह भूमि और लहरें रोक दे,” उसने कहा, “आकाश कम से कम खुला है; हम उसी राह जाएँगे: मिनोस सब कुछ का स्वामी हो सकता है, पर हवा का स्वामी नहीं।”")}
      <p>मोड़ के साथ दोहराव पर ध्यान दें: ${la("possideat … non possidet")}, “वह स्वामी हो … वह स्वामी नहीं है”, और शब्द ${la('aera')}, हवा, जो अंत के लिए बचाया गया है। फिर काम:</p>
      ${poem(189, 195, "… क्योंकि वह पंख क्रम से रखता है, सबसे छोटे से शुरू करके, एक छोटे के बाद लंबा, ताकि आप सोचें कि वे ढलान पर उगे हैं: जैसे कभी चरवाहे की बाँसुरी असमान लंबाई की नरकटों से धीरे-धीरे ऊपर उठती है; फिर वह बीच के हिस्सों को धागे से और निचले हिस्सों को मोम से बाँधता है, और इस तरह सजाकर उन्हें हल्के वक्र में मोड़ता है, असली पक्षियों की नक़ल करने के लिए। बालक इकारस उसके पास खड़ा था …")}
      <p>चित्र डैना वैसे ही बनाता है जैसे ओविड: पंख (लाल) सबसे छोटे से ऊपर की ओर रखे गए, हर एक पिछले से लंबा (${la("longam breviore sequenti")}, अपादान-निरपेक्ष: “एक लंबा, एक छोटा बाद में आता हुआ”), बीच में धागा और आधार पर मोम (नीला), फिर हल्का वक्र। चरवाहे की बाँसुरी (${la('fistula')}) की <b>उपमा</b> आकार देती है: बढ़ती लंबाई की नरकटें।</p>
      <p>ओविड का <b>शब्द-क्रम</b> सावधानी का फल देता है: ${la("lino medias et ceris alligat imas")} दो जोड़ों को समानांतर रखता है (धागा–बीच, मोम–नीचे), बीच में क्रिया के साथ। और वह उपाधि देखिए जो कविता डेडालस को देती है: वह प्रकृति को नया बनाता है (${la("naturamque novat")})। कथा का प्रश्न यह है कि क्या उसे बनाना चाहिए।</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "सबसे छोटे से शुरू करके रखे गए पंख",
  },
  {
    kicker: '6.1', title: "ओविड का छंद-विभाजन", sub: "वही हेक्सामीटर, हल्का स्पर्श",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "मिनोस सब कुछ का स्वामी हो सकता है, पर हवा का स्वामी नहीं।")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "पंक्तियाँ 8.187–189 छंद-विभाजित",
  },
  {
    kicker: '6.2', title: "मध्य मार्ग", sub: "मेटामॉर्फ़ोसिस 8.200–216",
    body: `
      <p class="lede">डैने तैयार हैं। डेडालस उनका परीक्षण करता है, फिर अपने पुत्र को वह चेतावनी देता है जिस पर पूरी कथा घूमती है।</p>
      ${poem(203, 208, "वह अपने पुत्र को भी सिखाता है: “इकारस,” वह कहता है, “मैं तुझे चेताता हूँ कि मध्य राह पर दौड़, ताकि यदि तू बहुत नीचे जाए तो पानी तेरे पंख न दबा दे, या यदि बहुत ऊँचे तो आग उन्हें झुलसा न दे: दोनों के बीच उड़। और मैं तुझे बूटीज़ या हेलिके या ओरायन की खिंची तलवार को देखने का आदेश नहीं देता: मुझे अपना पथप्रदर्शक मानकर राह पकड़!”")}
      <p>चेतावनी का व्याकरण: ${la("moneo, ne … unda gravet … ignis adurat")}, संभावनार्थक क्रिया के साथ एक <b>नकारात्मक प्रयोजन</b> (या भय) उपवाक्य; दो शर्तें, ${la("si demissior ibis … si celsior")}, तुलनात्मक रूपों के साथ (“बहुत नीचे”, “बहुत ऊँचे”)। आज्ञार्थक रूप अंत में और छोटे आते हैं: ${la("inter utrumque vola")}; ${la("me duce carpe viam")}, एक अपादान-निरपेक्ष के साथ, ${la("me duce")}, “मेरे नेतृत्व में।”</p>
      <p>चित्र में डेडालस (नीला) हल्के मध्य पट्टे पर रहता है; इकारस (लाल) पीछे चलता है, सूर्य की ओर उठता है, और गिरता है। ओविड गिरने की तैयारी भावना के साथ करते हैं: डैने पहनाते समय बूढ़े के गाल भीगे हैं और उसके हाथ काँपते हैं (${la("genae maduere seniles, et patriae tremuere manus")}), और वह अपने पुत्र को ${la("non iterum repetenda")}, “न दोहराए जाने वाले चुंबन” देता है। फिर एक <b>उपमा</b>: वह आगे उड़ता है जैसे वह पक्षी जो अपने बच्चों को ऊँचे घोंसले से हवा में ले गया हो।</p>
      <p>एक मछुआरा, एक चरवाहा और एक किसान ऊपर देखते हैं और उन्हें देवता समझ बैठते हैं (8.217–220): ओविड विपत्ति से पहले ज़मीन से विस्मय दिखाते हैं।</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "समुद्र और सूर्य के बीच",
  },
  {
    kicker: '6.2', title: "इकारस का गिरना", sub: "मेटामॉर्फ़ोसिस 8.220–235",
    body: `
      <p class="lede">द्वीपों के पार, बालक अपनी साहसी उड़ान का आनंद लेने लगता है, अपने पथप्रदर्शक को छोड़ देता है और ऊपर चढ़ता है। सूर्य मोम को नरम करता है।</p>
      ${poem(223, 230, "जब बालक अपनी साहसी उड़ान से आनंदित होने लगा और अपने नेता को छोड़ बैठा और आकाश की चाह से खिंचकर अपनी राह ऊँची ले गया। झुलसाते सूर्य की निकटता सुगंधित मोम को, पंखों के बंधनों को, नरम करती है; मोम पिघल गया था: वह अपनी नंगी बाँहें हिलाता है, और चप्पुओं के बिना वह हवा नहीं पकड़ता, और उसका मुख, अपने पिता का नाम पुकारता, गहरे नीले जल द्वारा ले लिया जाता है, जिसने उसी से अपना नाम पाया।")}
      ${poem(231, 235, "पर अभागा पिता, अब पिता नहीं, बोला “इकारस,” उसने कहा, “इकारस, तू कहाँ है? मैं तुझे किस क्षेत्र में खोजूँ?” “इकारस” वह कहता रहा: उसने लहरों पर पंख देखे और अपनी ही कलाओं को कोसा, और देह को कब्र में रखा, और भूमि का नाम वहाँ दफ़नाए गए के नाम पर पड़ा।")}
      <p>देखिए कि अंत को मार्मिक क्या बनाता है: ${la("Icare")} की तीन बार <b>पुनरावृत्ति</b>, हर बार अलग क्रिया के साथ (${la("dixit, dixit, dicebat")}); विरोधाभास ${la("pater infelix, nec iam pater")}, “एक पिता जो अब पिता नहीं”; <b>रूपक</b> ${la("remigio … carens")}, “चप्पुओं से रहित”, उसकी बाँहें अब बिना फलक के चप्पू हैं; और <b>हेतु-कथा (aetiology)</b>, एक नाम की व्याख्या, दोनों अंतों में: इकारियाई सागर (${la("quae nomen traxit ab illo")}) और भूमि, इकारिया, जिसका नाम वहाँ दफ़नाए गए बालक पर पड़ा।</p>
      <p>और विडंबना: वह आविष्कारक जिसने “प्रकृति को नया बनाया” अपनी ही कलाओं को कोसता है (${la("devovitque suas artes")})। निबंध के लिए यह एक मज़बूत दावा है: ओविड मानव आविष्कार को एक साथ अद्भुत और ख़तरनाक दिखाते हैं।</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "इकारियाई सागर में",
  },
  {
    kicker: "प्रोजेक्ट", title: "पाठ्यक्रम प्रोजेक्ट", sub: "चार अंश, दो चेकपॉइंट",
    body: `
      <p class="lede">पाठ्यक्रम प्रोजेक्ट 2025 के CED के साथ नया है। हर गर्मी में AP Latin कार्यक्रम ${P.passages} प्रामाणिक लैटिन अंश जारी करता है जिन्हें विद्यार्थी साल भर पढ़ते हैं।</p>
      <ul>
        <li><b>अंश:</b> ${P.prose} गद्य और ${P.poetry} पद्य, हर एक ${P.words[0]}–${P.words[1]} शब्दों का, तरह-तरह के लेखकों, विषयों और कालों से। हर एक के साथ एक शीर्षक, एक स्रोत-परिचय, एक छोटी भूमिका, लैटिन पाठ, उन शब्दों की शब्दावली जो अनिवार्य शब्द-सूची में नहीं हैं, और एक संक्षिप्त टीका आती है। वे AP Digital Portfolio के माध्यम से शिक्षकों को जारी किए जाते हैं।</li>
        <li><b>चेकपॉइंट 1</b> (${P.cp1} अंक): एक अंश का लिखित मसौदा-सारांश।</li>
        <li><b>चेकपॉइंट 2</b> (${P.cp2} अंक): एक अंश की व्याख्या करने वाला उत्पाद या प्रस्तुति, पाठ के प्रमाणों से समर्थित।</li>
        <li>आपका शिक्षक दोनों चेकपॉइंट CED के रूब्रिक से आँकता है; मिलाकर वे आपके AP अंक का ${M.WEIGHT.checkpoints}% हैं।</li>
      </ul>
      <p>परीक्षा में, मुक्त-उत्तर प्रश्न 4 और 5 हर एक में एक अंश छापते हैं, एक गद्य और एक पद्य, जैसे कक्षा में दिया गया था पर उसके शीर्षक, स्रोत-परिचय, भूमिका, शब्दावली या टीका के बिना। आपको पहले से नहीं पता होगा कि कौन-से दो, इसलिए चारों तैयार कीजिए।</p>
      <p>अंश कैसे तैयार करें: उसका शाब्दिक अनुवाद कीजिए और हर रूप जाँचिए; 4–5 वाक्यों का सारांश लिखिए जो उसकी शुरुआत, बीच और अंत को समेटे; उसके मुख्य विचारों, उसके दृष्टिकोणों और उसके शैलीगत साधनों की सूची, हर एक के लिए लैटिन के साथ बनाइए; और भूमिका जो संदर्भ देती है उसे सीखिए। आप वह बड़ी रचना पढ़ सकते हैं जिससे वह आता है, लैटिन या अंग्रेज़ी में, पर आवश्यक नहीं, और परीक्षा इसका फल नहीं देती।</p>
      <p>Atlas उस साल के अंश नहीं छाप सकता (वे कक्षाओं को जारी होते हैं), इसलिए उसके अभ्यास FRQ उसी लंबाई और प्रकार के सार्वजनिक-डोमेन अंशों का उपयोग करते हैं।</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "दो गद्य, दो पद्य",
  },
  {
    kicker: "प्रोजेक्ट", title: "FRQ 4 और 5 लिखना", sub: "सारांश और लघु निबंध",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n} अंक</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n} अंक</li>` : `<li>${t}: ${n} अंक</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "ग्यारह अंक",
  },
];

export const PLATES = {
  flight: { text: "क्रीट से उड़ान, द्वीपों के बीच उत्तर की ओर; इकारस उस द्वीप के पास गिरता है जो बाद में इकारिया कहलाया (8.220-235)।", facts: () => [['from', "क्रीट"], ['falls', "इकारियाई सागर"]] },
  isles: { text: "वे द्वीप जिनका ओविड नाम लेते हैं: डीलोस और पारोस पीछे छूटे, बाईं ओर सामोस, दाईं ओर लेबिंथोस और कैलिम्ने।", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "मेटामॉर्फ़ोसिस 8.188 शब्द-पट्टिकाओं के रूप में: क्रियाएँ लाल, मेल खाता जोड़ा नीला।", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes: कर्म कारक बहुवचन स्त्रीलिंग, in का कर्म।", facts: () => [] },
  feathers: { text: "पंख, सबसे छोटे से क्रम से रखे गए, हर एक पिछले से लंबा (8.189-190)।", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "धागा पंखों को बीच में बाँधता है (8.193)।", facts: () => [] },
  wax: { text: "मोम उन्हें आधार पर बाँधता है (8.193); सूर्य उसे पिघलाएगा (8.226-227)।", facts: () => [] },
  panpipe: { text: "उपमा: असमान लंबाई की नरकटों की चरवाहे की बाँसुरी (8.191-192)।", facts: () => [] },
  ovidMeter: { text: "पंक्तियाँ 8.187-189 छंद-विभाजित: हर खंड एक अक्षर, दीर्घ ह्रस्व से दोगुना चौड़ा।", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "पाठक की लय, एक-एक अक्षर करके।", facts: () => [] },
  sea: { text: "बहुत नीचे, और फुहार पंखों को दबा देगी (8.205)।", facts: () => [] },
  sun: { text: "बहुत ऊँचे, और सूर्य उन्हें झुलसा देगा (8.205)।", facts: () => [] },
  middle: { text: "मध्य मार्ग: “medio … limite curras … inter utrumque vola” (8.203-206)।", facts: () => [] },
  daedalus: { text: "डेडालस आगे उड़ता है, एक पक्षी की तरह जो अपने बच्चों को घोंसले से ले जा रहा हो (8.213-215)।", facts: () => [] },
  icarus: { text: "इकारस अपने पथप्रदर्शक को छोड़ता है, चढ़ता है, और मोम पिघलने पर गिरता है (8.223-230)।", facts: () => [] },
  passages: { text: "चार प्रोजेक्ट अंश: दो गद्य और दो पद्य, हर एक 100-150 शब्दों का, हर गर्मी में जारी।", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "कक्षा के दो चेकपॉइंट, शिक्षक द्वारा आँके गए।", facts: () => [["चेकपॉइंट 1", `${P.cp1} points`], ["चेकपॉइंट 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "भाग A: सारांश, 4 अंक (CED की पंक्तियाँ)।", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "भाग B: लघु निबंध, 7 अंक (CED की पंक्तियाँ)।", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
