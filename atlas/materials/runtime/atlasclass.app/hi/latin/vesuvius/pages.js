// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas के लिए लिखा गया अनुवाद।";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`प्लिनी, <i>Letters</i> ${cite}.${a}${b > a ? `–${b}` : ''} (The Latin Library)। ${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "प्लिनी: वेसुवियस का विस्फोट", sub: "पत्र 6.16 और 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "नेपल्स की खाड़ी",
  },
  {
    kicker: '2.1', title: "इतिहासकार के लिए एक पत्र", sub: "पत्र 6.16.1–3: प्लिनी क्यों लिखता है",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "तुम चाहते हो कि मैं तुम्हें अपने चाचा की मृत्यु के बारे में लिखूँ, ताकि तुम उसे भावी पीढ़ियों को अधिक सच्चाई से सौंप सको। मैं आभारी हूँ; क्योंकि मैं देखता हूँ कि यदि तुम उसकी मृत्यु को प्रसिद्ध करो तो उसके सामने अमर कीर्ति रखी जाएगी। क्योंकि यद्यपि वह सबसे सुंदर भूमियों के विनाश में मरा, जैसे जातियाँ और नगर एक यादगार विपदा में, मानो वह सदा जीवित रहने वाला हो, और यद्यपि उसने स्वयं बहुत-से टिकने वाले ग्रंथ रचे, फिर भी तुम्हारे लेखन की अनंतता उसकी चिरस्थायिता में बहुत जोड़ेगी। मैं तो उन्हें धन्य मानता हूँ जिन्हें देवताओं की देन से या तो लिखने योग्य काम करना या पढ़ने योग्य बात लिखना मिला है, और सबसे धन्य उन्हें जिन्हें दोनों। इनकी गिनती में मेरा चाचा अपनी और तुम्हारी, दोनों की पुस्तकों से होगा। इसलिए मैं और भी खुशी से स्वीकार करता हूँ, बल्कि माँगता भी हूँ, जो तुम आदेश देते हो।")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "पत्र 6.16, खंड-दर-खंड",
  },
  {
    kicker: '2.1', title: "चीड़ जैसा बादल", sub: "पत्र 6.16.4–6: सातवाँ घंटा",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "वह मिसेनम में था और स्वयं बेड़े की कमान सँभाल रहा था। सितंबर की कलेंड्स से नौवें दिन, लगभग सातवें घंटे, मेरी माँ उसे बताती है कि एक बादल दिख रहा है, आकार और रूप दोनों में असाधारण। उसने धूप ली थी, फिर ठंडा स्नान, लेटे-लेटे भोजन किया था और अध्ययन कर रहा था; वह अपने जूते माँगता है, उस जगह चढ़ता है जहाँ से वह चमत्कार सबसे अच्छा दिख सकता था। एक बादल उठ रहा था (दूर से देखने वालों को पता नहीं था कि किस पर्वत से; बाद में पता चला कि वह वेसुवियस था) जिसकी समानता और आकार को चीड़ से अच्छा कोई पेड़ व्यक्त नहीं कर सकता था। क्योंकि, मानो एक बहुत लंबे तने पर ऊँचा उठा हुआ, वह कुछ शाखाओं में फैल जाता था, मुझे लगता है क्योंकि ताज़ा झोंके से उठाया गया, फिर झोंका कमज़ोर होने पर बिना सहारे के, या अपने ही भार से हारकर, वह बगल में फैलकर पतला होता जा रहा था, कभी सफ़ेद, कभी गंदा और धब्बेदार, इस पर निर्भर कि उसने मिट्टी उठाई थी या राख।")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "चीड़ जैसा बादल",
  },
  {
    kicker: '2.1', title: "विद्वान बचावकर्ता बन जाता है", sub: "पत्र 6.16.7–12: खतरे की ओर",
    body: `
      <p class="lede">बड़ा प्लिनी बादल का अध्ययन करने निकलता है और बचाव का नेतृत्व करने लगता है। प्लिनी इस बदलाव को एक वाक्य में बताता है: ${la("Vertit ille consilium")}, “वह अपनी योजना बदल देता है।”</p>
      ${P16(7, 11, "एक अत्यंत विद्वान व्यक्ति को यह बड़ी बात लगी, और ऐसी जिसे और निकट से जाना जाए। वह एक हल्का जहाज़ तैयार करने का आदेश देता है; मुझे साथ आने का अवसर देता है, यदि मैं चाहूँ; मैंने उत्तर दिया कि मैं अध्ययन करना पसंद करूँगा, और संयोग से उसने स्वयं मुझे लिखने को कुछ दिया था। वह घर से निकल रहा था; उसे तास्कस की पत्नी रेक्तिना का पत्र मिलता है, जो सिर पर मँडराते खतरे से भयभीत थी (क्योंकि उसका विला पर्वत के नीचे था, और जहाज़ों के सिवा कोई भागने का रास्ता नहीं था): वह उससे प्रार्थना कर रही थी कि उसे इतने बड़े संकट से बचाए। वह अपनी योजना बदल देता है, और जो उसने विद्वान की भावना से शुरू किया था उसे वह वीर की भावना से पूरा करता है। वह चतुष्पंक्ति जहाज़ों को उतारता है और स्वयं सवार होता है, केवल रेक्तिना ही नहीं बल्कि बहुतों की सहायता के लिए (क्योंकि सुंदर तट घनी बस्ती वाला था)। वह वहाँ जल्दी पहुँचता है जहाँ से दूसरे भाग रहे हैं, और सीधा मार्ग और सीधी पतवार लिए संकट की ओर बढ़ता है, भय से इतना मुक्त कि उसने उस विपदा की सारी हलचलें, सारे आकार, जैसे उसकी आँखों ने पकड़े, बोलकर लिखवाए। जहाज़ों पर अब राख गिर रही थी, जितना पास जाते, उतनी गर्म और घनी; अब झामा पत्थर भी, और काले, जले और आग से टूटे पत्थर; अब अचानक उथला पानी, और पर्वत के ढहने से अवरुद्ध तट। थोड़ी देर हिचकने के बाद कि पीछे मुड़ जाए या नहीं, फिर उसने नाविक से, जो उसे ऐसा करने की सलाह दे रहा था, कहा: “भाग्य वीरों का साथ देता है: पोम्पोनियानस की ओर चलो।”")}
      <p>नक्शे पर लाल रेखा उसका पीछा करती है: खुली खाड़ी के पार पर्वत के नीचे के तट की ओर, उथले पानी और गिरते पत्थरों से मोड़ी गई, और दक्षिण में हवा के साथ स्टाबिए तक, जहाँ उसका मित्र पोम्पोनियानस हवा बदलने की प्रतीक्षा कर रहा था (6.16.12)। एक <b>liburnica</b> (हल्का, तेज़ जहाज़) बेड़े के बड़े युद्धपोत ${la('quadriremes')} बन जाता है: एक वैज्ञानिक की सैर से नौसैनिक बचाव तक।</p>
      <p>प्लिनी बड़े प्लिनी के साहस को शैली से गढ़ता है:</p>
      <ul>
        <li><b>विरोधोक्ति (Antithesis)</b>: ${la("properat illuc unde alii fugiunt")}, वह वहाँ जल्दी पहुँचता है जहाँ से दूसरे भागते हैं; ${la("quod studioso animo incohaverat obit maximo")}, विद्वान के रूप में शुरू किया, वीर के रूप में पूरा किया।</li>
        <li><b>Polyptoton</b> (एक शब्द का दूसरे रूप में दोहराव): ${la("rectumque cursum recta gubernacula")}।</li>
        <li><b>पुनरावृत्ति (Anaphora)</b>: ${la("iam … iam … iam")} (खंड 11), संकट कदम-दर-कदम पास आता हुआ, तुलनात्मक रूप ${la("calidior et densior")} के साथ।</li>
        <li>उसका सूत्र-वाक्य, ${la("Fortes fortuna iuvat")}, एक कहावत है (टेरेंस और अन्यों में): भाग्य साहसी का साथ देता है।</li>
      </ul>
      <p>विद्वान भी बना रहता है: वह भीतर जाते हुए ${la("omnes illius mali motus omnes figuras")} पर टिप्पणियाँ बोलकर लिखवाता है। इस बीच कथावाचक प्लिनी ने घर पर रहकर पढ़ना चुना (खंड 7): एक ब्योरा जो 6.20 में मायने रखता है।</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "बड़े प्लिनी का स्टाबिए तक सफ़र",
  },
  {
    kicker: '2.2', title: "स्टाबिए: गिरते घर में शांति", sub: "पत्र 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "इस बीच वेसुवियस पर्वत से कई जगह बहुत चौड़ी लपटें और ऊँची आग चमक रही थीं, जिनकी चमक और उजाला रात के अँधेरे से और बढ़ रहा था। वह कहता रहा, उनके भय के उपाय के रूप में, कि ये घबराए देहातियों द्वारा छोड़ी गई आग और सुनसान में जलते छोड़े गए विला हैं। फिर उसने विश्राम किया और ऐसी नींद सोया जो सचमुच पूरी थी; क्योंकि उसकी साँस, जो उसके डील-डौल के कारण भारी और ऊँची थी, चौखट के पास से गुज़रने वालों को सुनाई देती थी। पर वह आँगन जिससे उसके कक्ष में जाया जाता था अब तक राख और झामा पत्थर के मिश्रण से इतना ऊँचा भर चुका था कि यदि वह शयनकक्ष में और देर रुकता तो निकलने का रास्ता बंद हो जाता। जगाए जाने पर वह बाहर आता है और पोम्पोनियानस और बाकी लोगों से मिलता है, जो जागे हुए थे। वे साथ मिलकर विचार करते हैं कि छत के नीचे रुकें या खुले में भटकें। क्योंकि इमारतें बार-बार और भारी झटकों से हिल रही थीं और, मानो नींव से उखड़कर, कभी इधर, कभी उधर जाती और लौटती दिखती थीं। दूसरी ओर, खुले आसमान के नीचे हल्के और छिद्रयुक्त झामा पत्थरों के गिरने का डर था; फिर भी खतरों की तुलना ने यही चुना; और उसके साथ तर्क ने तर्क पर, औरों में भय ने भय पर जीत पाई। वे सिरों पर तकिये रखकर उन्हें कपड़ों से बाँध लेते हैं; यही गिरती चीज़ों के विरुद्ध उनका बचाव था।")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "स्टाबिए में आँगन का भरना",
  },
  {
    kicker: '2.2', title: "बड़े प्लिनी की मृत्यु", sub: "पत्र 6.16.17–22",
    body: `
      <p class="lede">भोर में कहीं और, स्टाबिए में किसी भी रात से अधिक काला है। बड़ा प्लिनी तट पर उतरता है, एक चादर पर लेटता है, और वहीं मर जाता है।</p>
      ${P16(17, 20, "अब कहीं और दिन था; वहाँ, सभी रातों से अधिक काली और घनी रात; फिर भी बहुत-सी मशालें और तरह-तरह की रोशनियाँ उसे चीर रही थीं। उन्होंने तय किया कि तट पर निकलें और पास से देखें कि क्या समुद्र अब कुछ होने देता है; वह अब भी उफनता और प्रतिकूल बना था। वहाँ, बिछी हुई चादर पर लेटकर उसने एक बार और फिर ठंडा पानी माँगा और पिया। फिर लपटें और लपटों का अग्रदूत गंधक की गंध औरों को भगा देती हैं, उसे जगा देती हैं। दो छोटे दासों का सहारा लेकर वह उठा और तुरंत गिर पड़ा, जैसा मैं समझता हूँ, गाढ़े धुएँ से साँस रुकने और श्वास-नली बंद होने से, जो उसमें स्वभाव से कमज़ोर, संकरी और अक्सर सूजी रहती थी। जब दिन लौटा (वह उस दिन से तीसरा था जिसे उसने अंतिम बार देखा था), उसका शरीर पूरा, अक्षत और ढका हुआ मिला, ठीक वैसे ही जैसे वह कपड़े पहने था: उसकी दशा मृत से अधिक विश्राम करते व्यक्ति जैसी थी।")}
      <p>प्लिनी इसे संयम से सुनाता है। बड़ा प्लिनी कार्रवाई में नहीं, चुपचाप मरता है: ${la("innitens servolis duobus assurrexit et statim concidit")}। प्लिनी अपनी आवाज़ में कारण देता है (${la("ut ego colligo")}, “जैसा मैं समझता हूँ”): वह वहाँ नहीं था, और यह कहता है। अंतिम चित्र, ${la("habitus corporis quiescenti quam defuncto similior")}, पिछली रात की शांति की ओर लौटता है: वह सोया हुआ लगता है।</p>
      <p><b>तीसरा दिन।</b> रोमन दोनों सिरे गिनते थे: जिस दिन उसे अंतिम बार देखा गया उससे ${la('tertius')} हमारी गिनती में दो दिन बाद है। उसका शरीर खुले में वहीं मिला जहाँ वह गिरा था।</p>
      ${P16(21, 22, "इस बीच मिसेनम में मैं और मेरी माँ — पर इसका इतिहास से कोई लेना-देना नहीं, और तुमने उसकी मृत्यु के सिवा कुछ जानना नहीं चाहा। इसलिए मैं समाप्त करूँगा। मैं एक बात जोड़ूँगा: कि मैंने वह सब बताया है जिसमें मैं उपस्थित था और जो मैंने तुरंत सुना, जब बातें सबसे सच्चाई से याद की जाती हैं। तुम जो सबसे महत्त्वपूर्ण है उसे चुन लोगे; क्योंकि पत्र लिखना एक बात है, इतिहास दूसरी; मित्र को लिखना एक बात है, सबको दूसरी। विदा।")}
      <p>खंड 21 वाक्य के बीच में टूट जाता है (<b>aposiopesis</b>): ${la("Interim Miseni ego et mater —")}। प्लिनी स्वयं को रोक लेता है, और टैसिटस ने और माँगा, जिससे हमारे पास 6.20 है। समापन इस विवरण को एक प्रत्यक्षदर्शी का बताकर (${la("omnia me quibus interfueram")}) इसे इतिहासकार को सौंप देता है।</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "स्टाबिए के तट पर",
  },
  {
    kicker: '2.3', title: "मिसेनम: लिवी पढ़ता एक युवक", sub: "पत्र 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "मुझे नहीं पता कि इसे दृढ़ता कहूँ या अविवेक (क्योंकि मैं अठारहवें वर्ष में था): मैं टाइटस लिवी की एक पुस्तक माँगता हूँ और, मानो फ़ुर्सत में, पढ़ता हूँ, और जो अंश-संग्रह शुरू किया था उसे भी बनाता रहता हूँ। देखो: मेरे चाचा का एक मित्र जो हाल ही में स्पेन से उसके पास आया था, जब मेरी माँ और मुझे बैठे और मुझे पढ़ते भी देखता है, तो उसके धैर्य और मेरी निश्चिंतता को डाँटता है। फिर भी मैं उतने ही ध्यान से अपनी पुस्तक में लगा रहता हूँ।")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "इसके अलावा, हमने देखा कि समुद्र अपने भीतर खिंच रहा है और मानो भूकंप से पीछे धकेला जा रहा है। निश्चय ही तट आगे बढ़ आया था और सूखी रेत पर बहुत-से समुद्री जीव छोड़ गया था। दूसरी ओर एक काला और भयानक बादल, अग्निमय साँस की ऐंठती, काँपती धाराओं से फटा हुआ, लपटों के लंबे आकारों में खुल रहा था; ये बिजली जैसे थे, और बड़े।")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "मिसेनम पर पीछे हटा समुद्र",
  },
  {
    kicker: '2.4', title: "अँधेरे में भागना", sub: "पत्र 6.20.11–20",
    body: `
      <p class="lede">बादल समुद्र और नगर पर उतर आता है। प्लिनी और उसकी माँ सड़क छोड़कर ऐसे अँधेरे में बैठते हैं जो दीया बुझे बंद कमरे जैसा है।</p>
      ${P20(12, 14, "तब मेरी माँ विनती करती, आग्रह करती, आदेश देती है कि मैं किसी भी तरह भाग जाऊँ; वह कहती थी कि एक युवक भाग सकता है; वह, वर्षों और शरीर से भारी, अच्छी तरह मर जाएगी यदि वह मेरी मृत्यु का कारण न बनी। मैंने इसके विपरीत कहा कि मैं उसके साथ ही बचूँगा, अन्यथा नहीं; फिर उसका हाथ पकड़कर उसे कदम तेज़ करने को विवश करता हूँ। वह अनिच्छा से मानती है और स्वयं को कोसती है कि वह मुझे रोक रही है। अब राख, हालाँकि अब भी विरल। मैं पीछे देखता हूँ: एक घना अँधेरा हमारी पीठ पर मँडरा रहा था, जो धरती पर किसी धारा की तरह बहकर हमारा पीछा कर रहा था। “चलो मुड़ जाएँ,” मैं कहता हूँ, “जब तक देख सकते हैं, ताकि साथ चलती भीड़ अँधेरे में हमें सड़क पर गिराकर कुचल न दे।” हम मुश्किल से बैठे ही थे, और रात आ गई: चाँदहीन या बादलों वाली रात जैसी नहीं, बल्कि बंद जगहों जैसी जब दीया बुझा दिया जाए। आप स्त्रियों की चीखें, शिशुओं का रोना, पुरुषों की पुकारें सुन सकते थे; कोई माता-पिता को, कोई बच्चों को, कोई जीवनसाथियों को आवाज़ों से ढूँढ रहा था, आवाज़ों से पहचान रहा था; ये अपनी किस्मत पर, वे अपनों की किस्मत पर विलाप कर रहे थे; ऐसे भी थे जो मृत्यु के भय से मृत्यु की प्रार्थना करते थे।")}
      <p>शैली पढ़ें:</p>
      <ul>
        <li><b>Asyndeton</b>: ${la("orare hortari iubere")}, तीन क्रियाएँ, बीच में “और” नहीं, ऐतिहासिक infinitive में (तेज़ कार्रवाई के लिए मुख्य क्रिया के रूप में प्रयुक्त infinitive)।</li>
        <li><b>उपमा</b>: ${la("torrentis modo")}, बादल धारा की तरह बहता है; ${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}, अँधेरा दो प्रकार की रातों से नापा गया।</li>
        <li><b>Tricolon और पुनरावृत्ति</b>: ${la("ululatus feminarum, infantum quiritatus, clamores virorum")}; ${la("alii … alii … alii")}; ${la("vocibus requirebant, vocibus noscitabant")}।</li>
        <li><b>विरोधाभास</b>: ${la("metu mortis mortem precarentur")}।</li>
      </ul>
      <p>कुछ ने सोचा कि देवता चले गए और दुनिया की अंतिम रात आ गई है (6.20.15)। जो उजाला लौटा वह आग था, फिर फिर अँधेरा, और इतनी भारी राख कि उन्हें खड़े रहकर उसे बार-बार झाड़ना पड़ा (6.20.16)। प्लिनी अपनी एक सांत्वना मानता है: ${la("me cum omnibus, omnia mecum perire")}, “कि मैं सबके साथ मर रहा था, और सब मेरे साथ” (6.20.17)।</p>
      ${P20(18, 18, "आख़िरकार वह अँधेरा पतला होकर मानो धुएँ या कोहरे में विलीन हो गया; जल्द ही सच्चा दिन; सूरज भी चमका, पर पीला, जैसा वह ग्रहण में आमतौर पर होता है। अब भी काँपती आँखों को सब कुछ बदला हुआ दिखा, और गहरी राख से ऐसा ढका जैसे बर्फ़ से।")}
      <p>वे मिसेनम लौटते हैं और ${la("spe ac metu")}, आशा और भय के साथ, बड़े प्लिनी की ख़बर की प्रतीक्षा करते हैं। पत्र टैसिटस को “इतिहास के योग्य बिल्कुल नहीं,” ${la("nequaquam historia digna")}, एक कहानी सौंपकर समाप्त होता है: विनम्र, और यह जानते हुए कि वह पढ़ी जाएगी।</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "काला बादल उनका पीछा करता है",
  },
  {
    kicker: '2.4', title: "प्लिनी को पढ़ना: एक वाक्य, शब्द-दर-शब्द", sub: "कृदंत, उपवाक्य और वे कारक जिन पर वे टिके हैं",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11, शब्द-दर-शब्द",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "नेपल्स की खाड़ी: केप मिसेनम और सोरेंटो प्रायद्वीप के बीच की खाड़ी। प्लिनी इसके तट के मोड़ को sinus कहता है।", facts: () => [["मिसेनम से स्टाबिए", `लगभग ${M.CROSS_KM} किमी, सीधी रेखा में`], ["मिसेनम से वेसुवियस", `लगभग ${M.VESUV_KM} किमी`]] },
  land: { text: "कैम्पानिया का तट, आज की तटरेखा से सरल किया हुआ। 79 ई. में हरकुलेनियम और पोम्पेई के पास का तट और भीतर था; विस्फोट ने उसे बाहर धकेल दिया।", facts: () => [] },
  vesuvius: { text: "वेसुवियस, खाड़ी के चारों ओर की भूमि के लगभग बीच में और उस पर लगभग हर जगह से दिखता। उसका स्तंभ बढ़ता हुआ खींचा गया है।", facts: () => [['date', `${M.DATE} अगस्त 79 ई. (पांडुलिपियाँ)`]] },
  places: { text: "खाड़ी के नगर: मिसेनम (बेड़ा), पुतेओली और नेपोलिस उत्तर में; हरकुलेनियम, पोम्पेई और स्टाबिए, दबे हुए, दक्षिण और पूर्व में।", facts: () => [] },
  elder: { text: "बड़े प्लिनी का सफ़र: खाड़ी के पार पर्वत के नीचे के तट की ओर, फिर, तट के अवरुद्ध होने पर, दक्षिण में स्टाबिए तक।", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "भतीजे की भाग-दौड़: माँ के साथ मिसेनम से बाहर, फिर अँधेरे में भीड़ से बचने के लिए सड़क से हटकर।", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "पत्र 6.16: हर खंड के लिए एक पट्टी, जो खंड के शब्दों जितनी लंबी है।", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "चौखट: प्लिनी इसलिए लिखता है कि टैसिटस ने माँगा, ताकि उसका चाचा टैसिटस के इतिहास में जीवित रहे।", facts: () => [['to', "टैसिटस"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "कथा: सातवें घंटे के बादल से तीसरे दिन मिले शरीर तक।", facts: () => [['sections', '4-20']] },
  mountain: { text: "मिसेनम से वेसुवियस: बादल एक ऐसे पर्वत से उठा जिसका नाम अब तक कोई नहीं जानता था।", facts: () => [] },
  cloud: { text: "चीड़ जैसा बादल: एक लंबा तना, फिर शाखाएँ जो बगल में फैलती और पतली होती हैं (6.16.5-6)।", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "बादल से गिरती राख और झामा पत्थर: सफ़ेद या गंदा और धब्बेदार, जैसा उसने मिट्टी या राख उठाई थी।", facts: () => [] },
  hours: { text: "रोमन दिन: दिन के उजाले के बारह घंटे, गर्मियों में सर्दियों से लंबे। सातवाँ दोपहर को शुरू हुआ।", facts: () => [["दिन, 24 अगस्त", `${f1h(M.DAY_H)} h`], ["एक रोमन घंटा", `लगभग ${Math.round(M.HOUR_MIN)} मिनट`]] },
  villa: { text: "स्टाबिए में पोम्पोनियानस का घर: आँगन (area) से लगा शयनकक्ष (cubiculum)।", facts: () => [] },
  sleeper: { text: "सोया हुआ बड़ा प्लिनी: उसकी भारी साँस दरवाज़े पर सुनाई देती है (6.16.13)।", facts: () => [] },
  area: { text: "आँगन राख और झामा पत्थर से भरता है जब तक शयनकक्ष का दरवाज़ा अवरुद्ध हो जाता (6.16.14)।", facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% रास्ता तय`]] },
  others: { text: "खुले में, घर के लोग गिरते झामा पत्थर के विरुद्ध कपड़ों से तकिये बाँधते हैं (6.16.16)।", facts: () => [] },
  shore: { text: "तट: बड़ा प्लिनी चादर पर लेटता है, ठंडा पानी पीता है, दो दासों का सहारा लेकर उठता है और गिर पड़ता है (6.16.18-19)।", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "तीसरा दिन, पहले दिन को गिनकर" : `दिन ${M.FOUND}, पहले दिन को गिनकर`)]] },
  sulfur: { text: "लपटें और उनका अग्रदूत गंधक की गंध औरों को भगा देती हैं (6.16.18)।", facts: () => [] },
  road: { text: "मिसेनम से बाहर की सड़क, जहाँ परिवार इमारतों से आगे निकलकर रुकता है (6.20.8)।", facts: () => [] },
  sea: { text: "समुद्र खिंचा हुआ, तट आगे बढ़ा, सूखी रेत पर समुद्री जीव छूटे हुए (6.20.9)।", facts: () => [] },
  family: { text: "प्लिनी और उसकी माँ: वह उससे उसे छोड़ जाने को कहती है; वह उसका हाथ पकड़कर उसे तेज़ चलाता है (6.20.12)।", facts: () => [["उसकी आयु", n0(M.AGE)]] },
  crowd: { text: "वह भीड़ जो परिवार के पीछे आती है, अपनी योजना की जगह दूसरे की योजना को पसंद करती हुई (6.20.7)।", facts: () => [] },
  carts: { text: "समतल ज़मीन पर विपरीत दिशाओं में चलती गाड़ियाँ, पत्थरों से टेकने पर भी स्थिर नहीं (6.20.8)।", facts: () => [] },
  blackcloud: { text: "काला बादल, धरती पर धारा की तरह बहता (6.20.13), फिर दीया बुझे बंद कमरे जैसा अँधेरा (6.20.14)।", facts: () => [] },
  line11: { text: "पत्र 6.16.11 शब्द-पट्टियों के रूप में: सफ़र का अंत।", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus: deponent क्रिया का भूतकालिक कृदंत, इसलिए अर्थ में कर्तृवाच्य, inquit के कर्ता का वर्णन करता हुआ।", facts: () => [] },
  dative: { text: "gubernatori … monenti: संप्रदान एकवचन, संज्ञा और उसका कृदंत अप्रत्यक्ष आज्ञा ut ita faceret को घेरते हुए।", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
