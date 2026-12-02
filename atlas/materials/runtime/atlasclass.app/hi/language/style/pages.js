// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, first inaugural address, March 4, 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, address to Congress, December 8, 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, inaugural address, January 20, 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>शब्द</th><th>निहितार्थ</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>चिह्न</th><th>यह दोनों भागों के बारे में क्या कहता है</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: 'Style', sub: "शब्द-चयन, तुलनाएँ, वाक्य-विन्यास और विराम-चिह्न",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "एक वाक्य, तीन तरह के चुनाव",
  },
  {
    kicker: "7.A · वाच्यार्थ और निहितार्थ", title: "शब्द-चयन (diction): शब्द का अर्थ क्या है, और वह क्या सुझाता है", sub: "वाच्यार्थ, निहितार्थ और लेखक के बारे में पाठक की धारणा",
    body: `
      <p class="lede">शब्दों के दो पहलू होते हैं: <b>वाच्यार्थ (denotation)</b>, यानी शब्दकोश का अर्थ, और <b>निहितार्थ (connotation)</b>, यानी उनके साथ आने वाली भावनाएँ और जुड़ाव।</p>
      <p>आकृति एक ही वाच्यार्थ (${M.DENOTE}) वाले पाँच शब्दों को एक पैमाने पर रखती है। किसी को thrifty कहें तो आप उसकी प्रशंसा करते हैं; stingy कहें तो उसी आदत का आरोप लगाते हैं। शब्द कहाँ बैठता है, यह पाठक का निर्णय है, पर क्रम में कोई संदेह नहीं:</p>
      ${scaleTable}
      <p><b>शब्द-चयन (diction)</b> लेखक का शब्दों का चुनाव है। Paine अपने पहले <i>Crisis</i> लेख की शुरुआत, जो Washington की सेना के New Jersey से पीछे हटने के समय लिखा गया था, दो प्रसिद्ध पदबंधों से करते हैं:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>Summer soldier का वाच्यार्थ है वह जो गर्मियों में सेवा करता है। काम निहितार्थ करता है: वह जो तभी सेवा करे जब आसान हो। “Sunshine patriot” देशभक्ति के बारे में यही कहता है, और “shrink” पीछे हटने को छोटा और कायरतापूर्ण बना देता है।</p>
      <p>शब्द-चयन सबसे साफ़ संशोधन में दिखता है। National Archives में Roosevelt के युद्ध-संदेश का टाइप किया हुआ मसौदा रखा है: उसकी पहली पंक्ति थी “a date which will live in world history.” उन्होंने उसे हाथ से बदला। उनका दिया हुआ भाषण:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>दोनों संस्करणों का वाच्यार्थ है कि वह तारीख याद रखी जाएगी। केवल “infamy” कहता है कि वह कलंक के रूप में याद रखी जाएगी, और कलंक Japan पर डालता है।</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "एक अर्थ, पाँच भावनाएँ",
  },
  {
    kicker: "7.A · वर्णनात्मक और सटीक शब्द", title: "वर्णनात्मक और सटीक शब्द", sub: "पक्ष लेने वाले विशेषक; ऐसे शब्द जो एक ही पाठ छोड़ते हैं",
    body: `
      <p class="lede">वर्णनात्मक शब्द, जैसे विशेषण और क्रिया-विशेषण, एक साथ दो काम करते हैं: वे जिसका वर्णन करते हैं उसे सीमित या संशोधित करते हैं, और उसके प्रति लेखक का दृष्टिकोण बताते हैं।</p>
      <p>Roosevelt कह सकते थे कि Pearl Harbor पर हमला हुआ। उन्होंने कहा कि उस पर “suddenly and deliberately” हमला हुआ। “Suddenly” वर्णन करता है; “deliberately” आरोप लगाता है। उसी भाषण में आगे उन्होंने Congress से युद्ध घोषित करने को कहा “since the unprovoked and dastardly attack by Japan.” Congress के मतदान से पहले ही दो विशेषण घटना का नैतिक निष्कर्ष तय कर देते हैं।</p>
      <p><b>सटीक</b> शब्द-चयन भ्रम घटाता है और श्रोता-पाठक वर्ग को लेखक का दृष्टिकोण समझने में मदद कर सकता है। अस्पष्ट शब्द पाठक को अर्थों में से चुनने के लिए छोड़ देता है; सटीक शब्द उनके लिए चुन देता है। आकृति Atlas के लिए लिखे एक वाक्य में तीन क्रियाएँ आज़माती है: “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "एक पाठ" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>नियम पर बहस कर रहे लेखक को चाहिए कि पाठक जाने कि कौन-सा नियम। “Changed” उसे छिपाता है; “banned” उसे बताता है, और यह भी बताता है कि लेखक कहाँ खड़ा है।</p>
      <p>शब्द-चयन का विश्लेषण करते समय शब्द को उद्धृत करें, बताएँ कि वाच्यार्थ से परे वह क्या सुझाता है, और बताएँ कि इससे तर्क को क्या मिलता है: “deliberately” एक हमले को अपराध में बदल देता है, जिससे युद्ध एक विकल्प नहीं बल्कि प्रतिक्रिया बन जाता है।</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "एक अस्पष्ट क्रिया, एक सटीक क्रिया",
  },
  {
    kicker: "7.A · स्वर", title: "स्वर (tone): लेखक का रुख़", sub: "शब्द-चयन और उसके निहितार्थों से पढ़ा गया",
    body: `
      <p class="lede">लेखक का <b>स्वर (tone)</b> किसी विषय के बारे में लेखक का रुख़ या भावना है, जो शब्द-चयन और लेखन-शैली के ज़रिए पहुँचती है।</p>
      <p>पाठक स्वर का अनुमान शब्द-चयन से लगाते हैं, खासकर शब्दों के सकारात्मक, नकारात्मक या दूसरे निहितार्थों से। Roosevelt ने मार्च 1933 में पद संभाला, जब देश भर में बैंक डूब रहे थे:</p>
      ${q(M.FDR33, FDR33)}
      <p>आकृति अपने नौ शब्दों और पदबंधों को तराज़ू पर तौलती है: ${M.TONE_POS} के निहितार्थ सकारात्मक हैं (truth, boldness, endurance, revival), ${M.TONE_NEG} के नकारात्मक (shrinking, terror, paralysis)। डंडी आत्मविश्वास की ओर झुकती है। यही स्वर है: स्पष्टवादी और दृढ़। वे डर का नाम लेते हैं, फिर उसे “nameless, unreasoning, unjustified” कहकर ख़ारिज कर देते हैं।</p>
      <p>स्वर को सटीक शब्दों से नाम दें, जैसा परीक्षा करती है। “सकारात्मक” नहीं बल्कि <i>resolute</i>, <i>reverent</i>, <i>admiring</i>, <i>urgent</i>; “नकारात्मक” नहीं बल्कि <i>indignant</i>, <i>contemptuous</i>, <i>sardonic</i>, <i>grave</i>, <i>wry</i>। और यह भी कहें कि किसके प्रति: Roosevelt राष्ट्र के बारे में आश्वस्त हैं और डर के प्रति तिरस्कारपूर्ण।</p>
      <p>आकृति के भार पाठक के निर्णय हैं, माप नहीं। स्वर के दावे को मज़बूत साक्ष्य (evidence) बनाता है: उद्धृत शब्द, और वे क्या सुझाते हैं।</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "तौले गए शब्द, एक स्वर बनाते हुए",
  },
  {
    kicker: "7.A · स्वर में बदलाव", title: "स्वर में बदलाव और विडंबना", sub: "जब रुख़ पलटता है, और जब वह उल्टा कहता है",
    body: `
      <p class="lede">किसी पाठ के एक भाग से दूसरे भाग में लेखक के स्वर का बदलना यह संकेत दे सकता है कि लेखक किसी विषय पर अपने दृष्टिकोण को सीमित (qualify), परिष्कृत या पुनर्विचारित कर रहा है।</p>
      <p>Douglass अपनी नई मालकिन Sophia Auld का, जैसा उन्होंने उन्हें पहली बार जाना, Baltimore में इस तरह वर्णन करते हैं (कुछ वाक्य छोड़े गए हैं):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>आकृति स्वर को सात वाक्यों पर एक रेखा के रूप में खींचती है। वह गर्मजोशी से शुरू होती है, फिर कब्ज़े पर “But, alas!” पर मुड़ती है और गिर जाती है। यह बदलाव ही तर्क है: दासता ने उन्हें भ्रष्ट कर दिया। वही चेहरा, आवाज़ और आँख आख़िरी वाक्य में लौटते हैं, हर एक बदली हुई (“that cheerful eye … that voice … that angelic face”), ताकि पाठक एक ही व्यक्ति में बदलाव होते देखे।</p>
      <p>बदलाव <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i> जैसे शब्दों पर, नए अनुच्छेद पर, और जहाँ शब्द-चयन का रजिस्टर बदलता है वहाँ देखें।</p>
      <p><b>विडंबना (irony)</b>: लेखक शैलीगत चुनावों से जटिल या विडंबनापूर्ण दृष्टिकोण का संकेत दे सकते हैं। विडंबना किसी तर्क और पाठकों की अपेक्षाओं या मूल्यों के बीच के अंतर से उभर सकती है। Swift ने एक शांत, जनहित-चिंतक योजनाकार की आवाज़ में सुझाव दिया कि Ireland के गरीब अपने बच्चों को भोजन के रूप में बेचें:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” और “not … the least objection” एक समझदार आदमी के शब्द-चयन हैं। प्रस्ताव राक्षसी है। विनम्र स्वर और भयावहता के बीच का अंतर ही प्रहार है: उस समाज पर जो गरीबों को पहले से ही वस्तु मानता था।</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "स्वर “But, alas!” पर मुड़ता है",
  },
  {
    kicker: "7.A · तुलनाएँ", title: "तुलनाएँ: उपमा, रूपक, सादृश्य", sub: "जो श्रोता-पाठक वर्ग जानता है उसे ले जाकर उस तक पहुँचाना जो वह नहीं जानता",
    body: `
      <p class="lede">तुलना लेखक के विषय को ऐसी चीज़ के बगल में रखती है जिसे श्रोता-पाठक वर्ग पहले से जानता है, ताकि उस परिचित चीज़ के बारे में श्रोता-पाठक वर्ग की भावनाएँ पार चली जाएँ।</p>
      <ul>
        <li><b>उपमा (simile)</b> ${C[0].how}: “${C[0].text}” (${C[0].who})। आकृति नरक से अत्याचार तक एक तख़्ता बिछाती है, और जो गुण पार जाता है वह वही है जो Paine चाहते हैं कि उनके पाठक युद्ध के बारे में महसूस करें: यह किसी बुरी चीज़ के विरुद्ध लड़ाई है, और यह लंबी होगी।</li>
        <li><b>रूपक (metaphor)</b> ${C[1].how}: “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater” (${C[1].who})। समाज समुदाय नहीं रहता, बल्कि एक कारोबार बन जाता है जो आपकी आज़ादी के बदले आपका दोपहर का खाना देता है।</li>
        <li><b>सादृश्य (analogy)</b> ${C[2].how}: “${C[2].text} …” (${C[2].who})। आकृति दोनों को छोटे-छोटे हिस्सों के उसी पैटर्न में तोड़ती है जो स्थिर नहीं रहते।</li>
      </ul>
      <p>पाठ्यक्रम तुलनाओं में किस्सों को भी गिनता है: एक छोटी कहानी जो बड़े मामले की जगह खड़ी होती है।</p>
      <p>प्रभावी तुलनाएँ श्रोता-पाठक वर्ग द्वारा साझा और समझी जानी चाहिए ताकि वे लेखक के उद्देश्य को आगे बढ़ाएँ। 1854 में Thoreau के पाठक German Confederation को जानते थे, जो दर्जनों राज्यों का ढीला संघ था जिसकी सीमाएँ बदलती रहती थीं; आज के अधिकांश पाठकों को उसे खोजना पड़ता है, और सादृश्य अपनी धार खो देता है। 1933 में Roosevelt ऐसे श्रोता-पाठक वर्ग से कह सकते थे “the money changers have fled from their high seats in the temple of our civilization”, जो उस Gospel कथा को जानता था जिसमें Jesus उन्हें बाहर निकालते हैं।</p>
      <p>किसी तुलना का विश्लेषण करने के लिए: दोनों चीज़ों के नाम बताएँ, उस गुण का नाम बताएँ जो पार जाता है, और बताएँ कि वह गुण उस श्रोता-पाठक वर्ग के लिए उद्देश्य की सेवा क्यों करता है।</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "पुल पर से क्या गुज़रता है",
  },
  {
    kicker: "7.A · वाक्य-विन्यास", title: "वाक्य-विन्यास (syntax): लंबाई, पैटर्न और क्रम", sub: "समानांतरता, दोहराव, प्रतिपक्ष, छोटे वाक्य, प्रश्न",
    body: `
      <p class="lede"><b>वाक्य-विन्यास (syntax)</b> शब्दों को पदबंधों, उपवाक्यों और वाक्यों में सजाने का तरीका है। शब्द-चयन की तरह वह भी स्वर को वहन करता है।</p>
      <ul>
        <li><b>समानांतर संरचना (parallel structure)</b> समान वज़न वाले विचारों को एक ही व्याकरणिक रूप देती है। Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty” (${JFK})। आकृति में पाँचों पदबंध एक ही आकार की पाँच पंक्तियाँ हैं। यह पैटर्न प्रतिबद्धता को पूर्ण सुनाता है, और दोहराया गया “any” उसे असीम बनाता है।</li>
        <li>लगातार वाक्यों की शुरुआत में <b>दोहराव (repetition)</b> (anaphora) दबाव बनाता है। Pearl Harbor के अगले दिन Roosevelt: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” हर वाक्य एक नया हमला है; दोहराव उन्हें एक ही अभियान बना देता है।</li>
        <li><b>प्रतिपक्ष (antithesis)</b> विरोधी विचारों को समानांतर रूप में रखता है। Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” <b>चियाज़्मस (chiasmus)</b> दूसरी बार क्रम उलट देता है: “ask not what your country can do for you—ask what you can do for your country.” आकृति मेल खाते शब्दों को आर-पार जोड़ती है।</li>
        <li><b>वाक्य की लंबाई</b>। लंबे वाक्यों के बाद एक छोटा वाक्य ज़ोर से लगता है। Roosevelt: “Hostilities exist.”</li>
        <li><b>अलंकारिक प्रश्न (rhetorical questions)</b> पाठक से जवाब दिलवाते हैं। Emerson: “Is it so bad then to be misunderstood?” वे गलत समझे गए लोगों की सूची से जवाब देते हैं: Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton।</li>
        <li><b>उलटा क्रम</b> वज़न वहाँ रखता है जहाँ उसकी उम्मीद नहीं होती। Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>परीक्षा में कभी सिर्फ़ युक्ति का नाम बताकर न रुकें। बताएँ कि पैटर्न क्या करता है: बराबर वज़न, संचय, विरोधाभास, ज़ोर।</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "पाँच पदबंध, एक आकार",
  },
  {
    kicker: "7.B · स्वतंत्र और आश्रित उपवाक्य", title: "स्वतंत्र और आश्रित उपवाक्य", sub: "जो अकेला खड़ा हो सकता है, और जिसे उससे टिकना पड़ता है",
    body: `
      <p class="lede">लेखक अपने विचार वाक्यों में व्यक्त करते हैं। वाक्य उपवाक्यों से बनते हैं, जिनमें से कम से कम एक स्वतंत्र होना चाहिए।</p>
      <p><b>उपवाक्य (clause)</b> शब्दों का वह समूह है जिसमें एक कर्ता और एक क्रिया हो। <b>स्वतंत्र उपवाक्य (independent clause)</b> एक वाक्य के रूप में अकेला खड़ा हो सकता है। <b>आश्रित उपवाक्य (dependent clause)</b> में भी कर्ता और क्रिया होती है, लेकिन वह ऐसे शब्द से शुरू होता है जो उसे किसी दूसरे उपवाक्य पर टिका देता है: एक अधीनस्थ संयोजक (<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>) या एक संबंधवाचक सर्वनाम (<i>who</i>, <i>which</i>, <i>that</i>)। अपने आप में वाक्य की तरह विराम-चिह्न लगाने पर आश्रित उपवाक्य एक <b>अपूर्ण वाक्य (fragment)</b> होता है।</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>आकृति में “I was gladdened” अपने कर्ता और अपनी क्रिया पर अपने दम खड़ा है। “Whilst I was saddened” में भी कर्ता और क्रिया है, लेकिन “whilst” उसे मुख्य उपवाक्य से जोड़ देता है; अलग करने पर वह गिर जाता है। वाक्य का मुख्य विचार स्वतंत्र उपवाक्य में है: Douglass ने क्या पाया, यह नहीं कि उन्होंने क्या खोया।</p>
      <p>इसके बाद वाक्य के चार प्रकार हैं:</p>
      <table class="data"><tr><th>प्रकार</th><th>उपवाक्य</th></tr><tr><td>सरल (simple)</td><td>एक स्वतंत्र</td></tr><tr><td>संयुक्त (compound)</td><td>दो या अधिक स्वतंत्र</td></tr><tr><td>मिश्र (complex)</td><td>एक स्वतंत्र, एक या अधिक आश्रित</td></tr><tr><td>संयुक्त-मिश्र (compound-complex)</td><td>दो या अधिक स्वतंत्र, एक या अधिक आश्रित</td></tr></table>
      <p>पाठ्यक्रम आपसे जटिल उपवाक्य-संरचनाओं को पढ़ने और विश्लेषित करने को कहता है; वह समय-सीमा वाले निबंधों में उन्हें लिखने की अपेक्षा नहीं करता। स्पष्ट वाक्य अंक दिलाते हैं; अलंकृत वाक्य नहीं, जब तक वे विश्लेषण को बेहतर न बनाएँ।</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "एक खड़ा है, एक टिका है",
  },
  {
    kicker: "7.B · समन्वय और अधीनता", title: "समन्वय और अधीनता", sub: "बराबर विचार, और एक मुख्य विचार अपनी शर्त के साथ",
    body: `
      <p class="lede">अधीनता और समन्वय का उपयोग वाक्य में विचारों के बीच इच्छित संबंध व्यक्त करने के लिए होता है।</p>
      <p><b>समन्वय (coordination)</b> समान दर्जे के उपवाक्यों को एक समन्वयक संयोजक (<i>for, and, nor, but, or, yet, so</i>) या अर्धविराम से जोड़ता है। लेखक अक्सर इसका उपयोग विचारों के बीच संतुलन या समानता दिखाने के लिए करते हैं। <b>अधीनता (subordination)</b> एक उपवाक्य को दूसरे पर निर्भर बनाती है। लेखक अक्सर इसका उपयोग असंतुलन या असमानता दिखाने के लिए करते हैं: स्वतंत्र उपवाक्य मुख्य विचार वहन करता है, आश्रित उपवाक्य उसकी शर्त, कारण, समय या रियायत।</p>
      <p>आकृति Atlas के लिए लिखे दो उपवाक्यों को चबूतरों पर रखती है, और मुख्य विचार को लाल टोपी देती है:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” मुख्य विचार: ${b.main}।</li>`).join('')}</ul>
      <p>तथ्य वही, तर्क तीन। पहला दोनों के साथ न्यायसंगत है। दूसरा आश्वस्त करता है। तीसरा चेतावनी देता है। कौन-सा उपवाक्य मुख्य है, यह पाठक को बताता है कि लेखक क्या मनवाना चाहता है।</p>
      <p>Paine संतुलन बनाते हैं: “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” कोई भी आधा नहीं जीतता; कठिनाई और सांत्वना साथ थामी जाती हैं, जो वही मनोदशा है जो उन्हें सैनिकों से चाहिए। Douglass अधीनता का उपयोग करते हैं: अपनी शिक्षिका को खोने की बात “whilst” वाले उपवाक्य में है, उससे मिली सीख मुख्य उपवाक्य में।</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "कौन-सा उपवाक्य ऊँचा खड़ा है",
  },
  {
    kicker: "7.B · ज़ोर के लिए व्यवस्था", title: "स्थान: periodic और cumulative वाक्य", sub: "मुख्य उपवाक्य कहाँ जाता है, और वाक्य कहाँ उतरता है",
    body: `
      <p class="lede">वाक्य में उपवाक्यों, पदबंधों और शब्दों की व्यवस्था विचारों पर ज़ोर दे सकती है, और पाठ में वाक्यों की व्यवस्था भी।</p>
      <p>वाक्य का अंत उसकी बल-स्थिति है: जो सबसे अंत में आता है, वही पाठक अपने साथ ले जाता है। आकृति Atlas के लिए लिखे उन्हीं टुकड़ों को दो क्रमों के बीच घुमाती है:</p>
      <ul>
        <li><b>periodic वाक्य</b> मुख्य उपवाक्य को अंत तक रोके रखता है: “Through three days of rain, against every forecast, while the town slept, the dam held.” ब्योरे रोमांच बनाते हैं; मुख्य उपवाक्य उसे मुक्त करता है।</li>
        <li><b>cumulative</b> (loose) वाक्य पहले मुख्य उपवाक्य कहता है और उसके बाद ब्योरे जमा होने देता है: “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Roosevelt का युद्ध-संदेश periodic क्रम का उपयोग करके विजय को अंतिम शब्द बनाता है:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Kennedy का उद्घाटन भाषण cumulative क्रम का उपयोग करके एक-एक पदबंध करके एक पीढ़ी का वर्णन करता है:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>यही तर्क वाक्यों के बीच भी काम करता है। Emerson एक अनुच्छेद को उसके सबसे छोटे, सबसे उद्धरण-योग्य वाक्य पर समाप्त करते हैं: “To be great is to be misunderstood.” जो विचार आप याद रखवाना चाहते हैं उसे वाक्य के अंत और अनुच्छेद के अंत में रखें।</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "मुख्य उपवाक्य, अंत में या शुरू में",
  },
  {
    kicker: "7.C · जोड़ने वाले विराम-चिह्न", title: "संबंध दिखाने वाले विराम-चिह्न", sub: "अर्धविराम, कोलन, डैश, अल्पविराम",
    body: `
      <p class="lede">लेखक वाक्य में विचारों के बीच संबंध दिखाने के लिए विराम-चिह्नों का रणनीतिक उपयोग करते हैं। दो उपवाक्यों के बीच का चिह्न इस बारे में एक दावा है कि वे कैसे जुड़े हैं।</p>
      ${jointTable}
      <p>आकृति उपवाक्यों के चार असली जोड़े जोड़ती है, हर एक में एक चिह्न:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Paine का कोलन निभाया गया वादा है: उसके बाद का उपवाक्य समझाता है कि जो हमें सस्ते में मिलता है उसकी हम कम कद्र क्यों करते हैं। Roosevelt का डैश अपने बाद के तीन विशेषणों पर वज़न डालता है। अर्धविराम कहता है कि दोनों उपवाक्य बराबर के साझेदार हैं; Paine का “yet” फिर दूसरे को पहले के विरुद्ध मोड़ देता है।</p>
      <p>कोलन सूची या श्रृंखला भी शुरू कर सकता है, और Paine ज़ोर के लिए उन्हें ढेर करते हैं:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>अपने लेखन में बचने की दो गलतियाँ: <b>comma splice</b>, यानी दो स्वतंत्र उपवाक्यों को केवल अल्पविराम से जोड़ना (“The bridge is old, it is safe”); और आश्रित उपवाक्य से पहले अर्धविराम (“The bridge is safe; although it is old”)। पहली को अर्धविराम, पूर्णविराम, या अल्पविराम और संयोजक से ठीक करें; दूसरी को अल्पविराम से ठीक करें।</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "उपवाक्यों के बीच चार जोड़",
  },
  {
    kicker: "7.C · बीच में आने वाले अंश और ज़ोर", title: "कोष्ठक, डैश और अन्य चिह्न", sub: "अतिरिक्त टिप्पणियाँ, उद्धरण-चिह्न, तिरछे अक्षर और बड़े अक्षर",
    body: `
      <p class="lede">विराम-चिह्न (अल्पविराम, कोलन, अर्धविराम, डैश, हाइफ़न, कोष्ठक, उद्धरण-चिह्न या अंत-चिह्न) स्पष्टता लाकर, व्यवस्थित करके, ज़ोर देकर, उद्देश्य बताकर, जानकारी जोड़कर या स्वर में योगदान देकर लेखक के उद्देश्य को आगे बढ़ाते हैं।</p>
      <p><b>पारंथिक अंश (parenthetical elements)</b>, भले ही वे जिसका वर्णन करते हैं उसे समझने के लिए ज़रूरी नहीं, वाक्यों में बाधा डालकर अतिरिक्त जानकारी देते हैं जो श्रोता-पाठक वर्ग की ज़रूरतें पूरी कर सकती है या लेखक का उद्देश्य आगे बढ़ा सकती है। कसौटी: अतिरिक्त टिप्पणी को निकाल दें और वाक्य फिर भी खड़ा रहे। आकृति Atlas के लिए लिखे एक वाक्य के साथ यही करती है, फिर टिप्पणी को तीन तरह से वापस रखती है:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” सूचित करता है। “The new law—passed without a hearing—takes effect today” आरोप लगाता है।</p>
      <p>Paine एक ही वाक्य में लगभग हर औज़ार का उपयोग करते हैं:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>अल्पविराम सेना को अलग करते हैं; कोष्ठक कर को अलग करते हैं, मानो वह कम बड़ा अपराध हो; उद्धरण-चिह्न दिखाते हैं कि “to bind us in all cases whatsoever” Parliament की अपनी भाषा है (1766 का Declaratory Act), इसलिए आरोप Britain के अपने शब्दों में है; बड़े अक्षर उसे चिल्लाकर कहते हैं।</p>
      <p>कुछ डिज़ाइन विशेषताएँ, जैसे तिरछे या मोटे अक्षर, ज़ोर पैदा करती हैं। Thoreau दो शब्दों को तिरछा करते हैं ताकि संदेह हल्का सुनाई दे और अर्थ उलटा हो: अधिकांश लोगों ने “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” अंत-चिह्न भी स्वर वहन करते हैं: “Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "एक अतिरिक्त टिप्पणी, निकाली गई और वापस रखी गई",
  },
  {
    kicker: "8.C · व्याकरण और यांत्रिकी", title: "स्पष्टता के लिए व्याकरण और यांत्रिकी", sub: "विशेषक, अन्वय, संदर्भ और समानांतर रूप",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "विशेषक को अपनी संज्ञा मिल जाती है",
  },
  {
    kicker: "8.A · आपकी अपनी शैली", title: "शैली के साथ लिखना", sub: "आपके तर्क के अनुकूल शब्द, तुलनाएँ और वाक्य",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "वह शब्द चुनना जो बात कह दे",
  },
  {
    kicker: "7.A · पढ़ने के प्रश्न", title: "शैली पर पढ़ने के प्रश्न", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">खंड I में ${E.minutes} मिनट में ${E.mcq} प्रश्न हैं, जिनमें से ${E.reading} पढ़ने के अंशों पर हैं। शैली के प्रश्न आपको किसी शब्द, वाक्य या पैटर्न की ओर इशारा करते हैं और पूछते हैं कि वह क्या करता है।</p>
      <p>आम प्रश्न-कथन:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>एक तरीका:</p>
      <ol>
        <li><b>उसे खोजें और उसके आसपास के वाक्य दोबारा पढ़ें।</b> किसी शब्द का निहितार्थ और बदलाव का अर्थ संदर्भ पर निर्भर करते हैं।</li>
        <li>विकल्प देखने से पहले <b>चुनाव का नाम खुद लें</b>: “warm diction turning dark”, “three parallel clauses”, “a concession first”।</li>
        <li><b>उसे उद्देश्य से जोड़ें।</b> सही उत्तर इस अंश में एक कार्य का नाम बताता है: वह ज़ोर देता है, विरोधाभास दिखाता है, रियायत देता है, आरोप लगाता है।</li>
      </ol>
      <p>गलत उत्तर कैसे बनते हैं: सही वर्णन पर गलत कार्य; साक्ष्य के लिए बहुत अतिवादी स्वर-शब्द (जहाँ पाठ <i>disappointed</i> है वहाँ <i>furious</i>); आधा सही (बदलाव का पहला हिस्सा पर दूसरा नहीं); ऐसा दावा जो अंश कभी करता ही नहीं।</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "जहाँ रुख़ मुड़ता है",
  },
  {
    kicker: "8.A · लेखन प्रश्न", title: "शैली पर लेखन प्रश्न", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">खंड I के बाकी ${E.writing} प्रश्न आपको एक विद्यार्थी का मसौदा देते हैं, क्रमांकित वाक्यों के साथ, और कहते हैं कि उसे लेखक की तरह सुधारें।</p>
      <p>आम प्रश्न-कथन:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” जिसमें विकल्प (A) “(as it is now)” होता है।</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>एक तरीका, जैसे आकृति हर संस्करण को खाली जगह में आज़माती है:</p>
      <ol>
        <li><b>पहले प्रश्न-कथन में लक्ष्य पढ़ें।</b> हर प्रश्न एक बताता है: स्वर, संबंध, ज़ोर, उद्देश्य। वही एकमात्र कसौटी है; चारों संस्करण व्याकरणिक रूप से सही हो सकते हैं।</li>
        <li><b>हर संस्करण को लक्ष्य पर परखें।</b> जो बहुत अधिक कहता है (कोई दावा जोड़ता है) या बहुत कम (संबंध खो देता है) वह अच्छा पढ़ा जाने पर भी विफल होता है।</li>
        <li><b>“(as it is now)” को विकल्प में बनाए रखें।</b> यह एक असली विकल्प है, और कभी-कभी मूल ही सबसे अच्छा संस्करण होता है।</li>
        <li><b>मसौदे से मेल बैठाएँ।</b> सही संस्करण लेखक के श्रोता-पाठक वर्ग, रजिस्टर और तर्क-क्रम (line of reasoning) से मेल खाता है।</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "जो संस्करण फिट बैठता है",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Atlas के लिए लिखा गया एक वाक्य: एक आश्रित उपवाक्य, एक अल्पविराम और एक स्वतंत्र उपवाक्य।", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "आश्रित उपवाक्य: एक कर्ता और एक क्रिया (“the debate ended”), पर “after” उसे मुख्य उपवाक्य पर टिका देता है। वह पहले या बाद में आ सकता है।", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "शब्द-चयन: वही कार्य, दो रुख़। “Approved” तटस्थ है; “forced through” आरोप लगाता है।", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "शुरुआती आश्रित उपवाक्य के बाद का अल्पविराम बताता है कि वह कहाँ समाप्त होता है और मुख्य उपवाक्य कहाँ शुरू होता है।", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "हाँ: उपवाक्य पहले आता है" : "नहीं: उपवाक्य बाद में आता है"]] },
  scale: { text: "निहितार्थ का पैमाना, नकारात्मक से तटस्थ होते हुए सकारात्मक तक। स्थान पाठक का निर्णय हैं; मुद्दा क्रम है।", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "वाच्यार्थ: शब्दकोश का वह अर्थ जो पाँचों शब्दों में साझा है।", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "पाँच शब्द, एक वाच्यार्थ। हर एक वर्णित व्यक्ति के प्रति अलग रुख़ वहन करता है।", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "वह शब्द जो अभी तौला जा रहा है, और उसका निहितार्थ कहाँ बैठता है।", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Atlas के लिए लिखा एक वाक्य, जिसकी क्रिया खुली है।", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "क्रिया। अस्पष्ट क्रिया पाठक को अर्थों में से चुनने के लिए छोड़ देती है; सटीक क्रिया उनके लिए चुन देती है।", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "पाठक वाक्य का क्या अर्थ निकाल सकता है।", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "स्वर के लिए एक तराज़ू: एक ओर सकारात्मक निहितार्थ, दूसरी ओर नकारात्मक। झुकाव ही रुख़ है, जैसा पाठक उसे आँकता है।", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Roosevelt के पहले उद्घाटन भाषण में सकारात्मक निहितार्थ वाले शब्द: truth, boldness, endurance, revival।", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "नकारात्मक निहितार्थ वाले शब्द: जिनका नाम Roosevelt ख़ारिज करने के लिए लेते हैं।", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Douglass के Narrative, अध्याय VI के सात वाक्य, हर ब्लॉक अपने वाक्य जितना लंबा (बीच के कुछ वाक्य छोड़े गए हैं)।", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”: वह वाक्य जहाँ स्वर प्रशंसा से शोक और आरोप में बदलता है।", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "स्वर जैसा पाठक उसे सुनता है, रेखा के ऊपर गर्म और नीचे गहरा। पाठक का निर्णय, खींचा हुआ।", facts: () => [["मोड़ से पहले", "प्रशंसा भरा, गर्मजोशी वाला"], ['after', "कड़वा, शोकाकुल"]] },
  cmpbase: { text: "दो चीज़ें अगल-बगल: लेखक का विषय और कुछ जिसे श्रोता-पाठक वर्ग पहले से जानता है।", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "विषय: जिसे लेखक चाहता है कि श्रोता-पाठक वर्ग अलग तरह से देखे।", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "परिचित चीज़: उसके गुण, और उसके बारे में श्रोता-पाठक वर्ग की भावनाएँ, ही पार जाते हैं।", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "तुलना स्वयं: उपमा कहती है like, रूपक कहता है is, सादृश्य पूरा संबंध पार ले जाता है।", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "समानांतर संरचना: एक ही व्याकरणिक आकार के पाँच पदबंध, क्रिया + “any” + संज्ञा।", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "दोहराया गया शब्द “any”: वह प्रतिबद्धता को असीम बनाता है।", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "उलटे क्रम में प्रतिपक्ष (चियाज़्मस): “your country” और “you” जगह बदलते हैं।", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "अकेले खड़ा होना: वाक्य को क्या करने में सक्षम होना चाहिए।", facts: () => [['needs', "कम से कम एक स्वतंत्र उपवाक्य"]] },
  independent: { text: "स्वतंत्र उपवाक्य: एक कर्ता और एक क्रिया, और कुछ ऐसा नहीं जो उसे दूसरे उपवाक्य पर टिकाए। वह अकेला एक वाक्य हो सकता है।", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "आश्रित उपवाक्य: एक कर्ता और एक क्रिया, पर “whilst” उसे मुख्य उपवाक्य पर निर्भर बना देता है। अकेला होने पर वह अपूर्ण वाक्य (fragment) है।", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "अलग किया हुआ: एक अपूर्ण वाक्य" : 'attached']]; } },
  pedestals: { text: "वाक्य में हर उपवाक्य का कितना वज़न है: समन्वय में बराबर, अधीनता में असमान।", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "दो स्वतंत्र विचार, Atlas के लिए लिखे गए।", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "मुख्य विचार: वह उपवाक्य जिस पर वाक्य सबसे अधिक ज़ोर देता है। अधीनता में वह स्वतंत्र उपवाक्य होता है।", facts: s => [["मुख्य विचार", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "जोड़ने वाला शब्द: समन्वयक संयोजक उपवाक्यों को बराबर रखता है; अधीनस्थ संयोजक उन्हें दर्जा देता है।", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "पहले शब्द से अंतिम शब्द तक का वाक्य। अंत बल-स्थिति है।", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "मुख्य उपवाक्य, एक स्वतंत्र उपवाक्य। अंत में हो तो वह एक मुक्ति है; शुरू में हो तो आगे आने वाली बात का ढाँचा।", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "विशेषक: दो पदबंध और एक आश्रित उपवाक्य, जो ब्योरा जोड़ते हैं।", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "चार वाक्य, हर एक में दो भाग अलग-अलग चिह्न से जुड़े।", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}: ${j.job}।`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "अतिरिक्त टिप्पणी के बिना वाक्य, Atlas के लिए लिखा गया: फिर भी पूर्ण।", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "पारंथिक अंश (parenthetical element): अतिरिक्त जानकारी जो वाक्य में बाधा डालती है। ज़रूरी नहीं, पर वह श्रोता-पाठक वर्ग की ज़रूरतें पूरी कर सकती है या उद्देश्य आगे बढ़ा सकती है।", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "वे चिह्न जो अतिरिक्त टिप्पणी को अलग करते हैं। वही शब्द, अलग आवाज़।", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "विशेषक: शुरुआती पदबंध अपने बाद की पहली संज्ञा का वर्णन करता है। जिसका वर्णन वह करता है उसे उसके ठीक बाद रखें।", facts: s => [['phrase', M.MOD.mod], ["से जुड़ता है", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "Dangling संस्करण: पदबंध फ़ोन पर जा गिरता है।", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "ठीक किया गया संस्करण: जल्दी में जो व्यक्ति है वह पदबंध के ठीक बाद आता है।", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "एक विद्यार्थी के मसौदे का वाक्य, जिसका रेखांकित भाग सुधार के लिए खुला है।", facts: () => [['test', "वह लक्ष्य जो प्रश्न बताता है"]] },
  versions: { text: "चार संस्करण। केवल एक वही करता है जो प्रश्न माँगता है; बाकी बहुत अधिक या बहुत कम कहते हैं।", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
