// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>प्रकार</th><th>दावे ‘${M.TOPIC}’ के लिए</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "दावे और प्रमाण", sub: "थीसिस, प्रमाण और शर्तों के साथ कथन",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "एक तर्क, ज़मीन से बनाया हुआ",
  },
  {
    kicker: "3.A · दावे", title: "दावे और प्रमाण", sub: "एक स्थिति जिसे बचाव चाहिए, और वह जो उसका बचाव करता है",
    body: `
      <p class="lede">दावा वह स्थिति है जिस पर कोई पाठक उचित रूप से संदेह कर सकता है। प्रमाण वह है जो उस संदेह को दूर करता है।</p>
      <p>लेखक अपनी स्थितियाँ एक या अधिक दावों के ज़रिए रखते हैं जिन्हें बचाव चाहिए, और वे उन दावों का बचाव प्रमाण और/या तर्क से करते हैं। दो कसौटियाँ दावे को पाठ की बाकी हर चीज़ से अलग करती हैं:</p>
      <ul>
        <li><b>दावे पर बहस हो सकती है।</b> ‘The first bell rings at 7:25’ एक तथ्य है: समय-सारणी देखिए और बात खत्म। ‘The first bell rings too early’ एक दावा है: कोई असहमत हो सकता है, इसलिए उसे समर्थन चाहिए।</li>
        <li><b>दावे को बचाव चाहिए।</b> प्रभावी दावे रुचि जगाते हैं और बचाव माँगते हैं, किसी ऐसे स्पष्ट, ज्ञात तथ्य को केवल कह देने के बजाय जिसे किसी बचाव या औचित्य की ज़रूरत नहीं।</li>
      </ul>
      <p>आकृति में लाल स्तंभ एक दावा है जिसके नीचे कुछ नहीं: एक राय, डोलती हुई। फिर प्रमाण के दो ब्लॉक खिसककर आते हैं, और वह खड़ा हो जाता है।</p>
      <p>लेखक के दावे अलग-अलग आकार के होते हैं। थीसिस सबसे बड़ी है: मुख्य, सबको समेटने वाला दावा। उसके नीचे समर्थक दावे होते हैं, अक्सर मुख्य अनुच्छेदों के विषय-वाक्य। और एक अकेला वाक्य भी अपना एक छोटा दावा लिए हो सकता है। पठन-प्रश्न आपसे तीनों आकारों के दावे खोजने को कहते हैं, और उन्हें उनके समर्थन में दिए गए प्रमाण से अलग पहचानने को।</p>
      <p>एक और भेद: <b>तर्क (reasoning)</b> वह सोच है जो प्रमाण को दावे से जोड़ती है (‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’)। तर्क के बिना प्रमाण तथ्यों का ढेर है; प्रमाण के बिना तर्क तार्किक आकार वाली एक राय है।</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "एक दावा, और वह किस पर खड़ा है",
  },
  {
    kicker: "3.A · प्रमाण के प्रकार", title: "प्रमाण के प्रकार", sub: "तथ्य, किस्से, आँकड़े, गवाही …",
    body: `
      <p class="lede">पाठ्यक्रम प्रमाण के ${N} प्रकार गिनाता है। आकृति में हर एक का आकार अलग है; हर एक बारी-बारी से उठता है।</p>
      <p>Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments. यहाँ एक ही दावे ‘${M.TOPIC}’ के लिए हर प्रकार का एक नमूना है (सब Atlas के लिए लिखे गए; लोग और संख्याएँ काल्पनिक हैं):</p>
      ${evTable}
      <p>कुछ जोड़ियाँ आसानी से गड्डमड्ड हो जाती हैं:</p>
      <ul>
        <li><b>किस्सा (anecdote)</b> घटनाओं के क्रम वाली कहानी है; <b>उदाहरण (example)</b> किसी सामान्य बात का एक मामला है, कहानी के साथ या बिना।</li>
        <li><b>व्यक्तिगत अवलोकन</b> वह है जो लेखक ने दूसरों के साथ होते देखा; <b>व्यक्तिगत अनुभव</b> वह है जो लेखक के साथ हुआ।</li>
        <li><b>गवाही (testimony)</b> किसी प्रत्यक्षदर्शी का बयान है; <b>विशेषज्ञ राय (expert opinion)</b> प्रशिक्षण से निकला निर्णय है। जो नर्स सिरदर्द के मामलों की गिनती करती है वह गवाही देती है; जो नींद-शोधकर्ता बताता है कि क्यों, वह राय देता है।</li>
        <li><b>उपमा (analogy)</b> अकेले कुछ सिद्ध नहीं करती। वह तुलना से समझाती है, और उतनी ही अच्छी है जितनी समानता वह दावा करती है।</li>
      </ul>
      <p>परीक्षा में आपसे पूछा जाएगा कि कोई गद्यांश किस प्रकार का प्रमाण इस्तेमाल करता है, और, अधिकतर, कि वह वहाँ क्या काम करता है।</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "प्रमाण के बारह प्रकार",
  },
  {
    kicker: "3.A · प्रमाण जो काम करता है", title: "उद्देश्य वाला प्रमाण", sub: "स्पष्ट करना, समझाना, मनोदशा बनाना, उदाहरण देना, जोड़ना या बढ़ाना",
    body: `
      <p class="lede">लेखक किसी काम के लिए प्रमाण चुनते हैं। हर अंश से पूछिए: यह यहाँ क्या कर रहा है?</p>
      <p>लेखक प्रमाण को रणनीतिक और सोद्देश्य ढंग से किसी बात को <b>illustrate</b> (चित्रित करना), <b>clarify</b> (स्पष्ट करना), <b>set a mood</b> (मनोदशा बनाना), <b>exemplify</b> (उदाहरण देना), <b>associate</b> (जोड़ना) या <b>amplify</b> (बढ़ाना) के लिए इस्तेमाल करते हैं। रणनीतिक रूप से चुना गया प्रमाण एक साथ तीन काम करता है: वह तर्क की वैधता और तर्कसंगति को मज़बूत करता है, पाठकों की भावनाओं और मूल्यों से जुड़ता है, और लेखक की विश्वसनीयता बढ़ाता है।</p>
      <p>Jacob Riis, 1890 में यह तर्क देते हुए कि New York की झुग्गी-इमारतें अपने किराएदारों की जान ले रही थीं, कुछ ही वाक्यों में तीन प्रकार के प्रमाण इस्तेमाल करते हैं:</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), अध्याय 5 (एक पाद-टिप्पणी चिह्न हटाया गया)")}
      ${''}
      <ul>
        <li><b>आँकड़े</b> बढ़ाते हैं: 68.28 बनाम 46.20 ‘many children die here’ को एक नापे हुए, तुलना-योग्य अधिक्य में बदल देता है।</li>
        <li>स्रोत, एक सरकारी आयोग, विश्वसनीयता बनाता है: संख्याएँ लेखक का अनुमान नहीं हैं।</li>
        <li>तीसरा वाक्य तर्क है, प्रमाण नहीं: वह पाठक को बताता है कि बच्चों की मौतें किसी मोहल्ले की सेहत क्यों नापती हैं।</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, अध्याय 5")}
      <p>तुलना सावधानी से चुनी गई है: ‘the same class of people’, ज़्यादा भीड़ में, बेहतर इमारतों में। वह उस पाठक को उत्तर देती है जो किराएदारों को दोष देता, और कारण को आवास पर टिका देती है। शवगाड़ी का ‘only twice’ आना एक ब्योरा है जो वह मनोदशा बनाता है जो अकेले आँकड़े नहीं बना सकते थे।</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "हर प्रकार किसलिए है",
  },
  {
    kicker: "4.A · पर्याप्त प्रमाण", title: "काफ़ी, और मुद्दे पर", sub: "प्रासंगिक, विशिष्ट, पर्याप्त",
    body: `
      <p class="lede">प्रभावी तर्क में पर्याप्त प्रमाण होता है; प्रमाण तब पर्याप्त है जब उसकी मात्रा और गुणवत्ता तर्क को उपयुक्त समर्थन दें।</p>
      <p>मात्रा और गुणवत्ता दोनों गिनी जाती हैं। तीन कमज़ोर अंश मिलकर एक मज़बूत अंश के बराबर नहीं होते। प्रमाण के हर अंश को चार प्रश्नों से परखिए:</p>
      <ul>
        <li><b>प्रासंगिक</b>: क्या वह इसी दावे से जुड़ा है, या उसके बगल की किसी चीज़ से? आकृति में दावा 2 है ‘${M.SAG.claim}’ उसका एक ब्लॉक (लाल) है ‘${M.SAG.weak}’ शायद सच, पर पैसों के बारे में, सड़कों के बारे में नहीं। सावधान पाठक उसे किनारे कर देता है, जैसे आकृति उसे बाहर खींच लेती है, और दावा बहुत कम पर टिका रह जाता है: वह झुक जाता है, और उसके साथ थीसिस भी लुढ़कती है।</li>
        <li><b>विशिष्ट</b>: क्या वह कोई समय, जगह, संख्या, व्यक्ति बताता है? ‘Many students are tired’ सामान्य है; ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ विशिष्ट है।</li>
        <li><b>सटीक और विश्वसनीय</b>: क्या वह सच है, और क्या उसका स्रोत जानने की स्थिति में है?</li>
        <li><b>प्रतिनिधि</b>: क्या वह सामान्य है, या एक चौंकाने वाला मामला जिसे पैटर्न का वेश पहनाया गया है? एक दुर्घटना किस्सा है, प्रवृत्ति नहीं।</li>
      </ul>
      <p>निबंध का रूब्रिक (पंक्ति B) यही पैमाना इस्तेमाल करता है। जो प्रमाण ‘mostly general’ है वह ${M.RUBRIC.rowB} में से ${M.RUBRIC.general} अंक पाता है; ${M.RUBRIC.specific} या ${M.RUBRIC.rowB} के लिए ‘specific evidence to support all claims in a line of reasoning’ चाहिए।</p>
      <p>फिर एक प्रासंगिक, विशिष्ट ब्लॉक (नीला) खिसककर आता है, और दावा 2 फिर बराबर खड़ा हो जाता है।</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "अप्रासंगिक ब्लॉक बाहर खींचिए",
  },
  {
    kicker: "3.B · थीसिस", title: "Thesis", sub: "मुख्य, सबको समेटने वाला दावा",
    body: `
      <p class="lede">थीसिस वह मुख्य, सबको समेटने वाला दावा है जिसका बचाव या सिद्धि लेखक प्रमाण से समर्थित तर्क के सहारे करना चाहता है।</p>
      <p>हर तर्क की एक थीसिस होती है, पर हर तर्क उसे एक वाक्य में नहीं कहता। लेखक की थीसिस ज़रूरी नहीं कि एक वाक्य हो या स्पष्ट कथन हो, और उसे पहचानने के लिए पाठ को गहराई से पढ़ना पड़ सकता है; जब वह सीधे कही गई हो, तो उसे <b>थीसिस कथन (thesis statement)</b> कहते हैं।</p>
      <p>Henry David Thoreau का ‘Civil Disobedience’ (1849) एक प्रसिद्ध आदर्श-वाक्य से शुरू होता है, पर वह आदर्श-वाक्य ठीक-ठीक उनकी थीसिस नहीं है:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>कुछ अनुच्छेद बाद वे उसे उस बात तक संकरा करते हैं जिसके लिए वे वास्तव में तर्क देंगे:</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>थीसिस खोजने के लिए पूछिए: इस पाठ की बाकी हर चीज़ किसे सिद्ध करने के लिए है? थीसिस अक्सर भूमिका में होती है, पर वह देर से भी आ सकती है, दो वाक्यों में फैली हो सकती है, या निहित हो सकती है। थीसिस विषय (सरकार) या प्रसंग (हमें कितनी सरकार चाहिए) भी नहीं है; वह उस पर लेखक की स्थिति है।</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "थीसिस अपने दावों पर टिकती है",
  },
  {
    kicker: "3.B · ढाँचे का पूर्वावलोकन", title: "पूर्वावलोकन देने वाली थीसिस", sub: "आने वाले दावे, क्रम से",
    body: `
      <p class="lede">थीसिस कथन तर्क के तर्क-क्रम (line of reasoning) का पूर्वावलोकन दे सकता है: आने वाले दावे, और उनका क्रम।</p>
      <p>आकृति में थीसिस किसी दावे के होने से पहले ही तीन भूतिया स्तंभ उठाए रहती है: वादे। फिर दावे उनमें उठकर भरते हैं, पहले, फिर, अंत में।</p>
      <p>Mary Wollstonecraft अपने पाठकों को बताती हैं कि उनकी किताब कैसे बनेगी:</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Introduction")}
      ${''}
      <p>John Stuart Mill एक अध्याय के आरंभ में यही करते हैं, और उसी साँस में अपनी स्थिति भी कहते हैं:</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), अध्याय 2")}
      ${''}
      <p>दो परिकल्पनाएँ ये हैं कि दबाई गई राय सच हो सकती है, और यह कि झूठी हो तब भी उसे दबाना नुकसान करता है। हर एक अध्याय की एक शाखा बनती है।</p>
      <p>पूर्वावलोकन की अनुमति है, अनिवार्यता नहीं। CED स्पष्ट है: इसका मतलब यह नहीं कि थीसिस कथन को तर्क के बिंदु, विश्लेषण किए जाने वाले पहलू, या इस्तेमाल होने वाले विशिष्ट प्रमाण सूचीबद्ध करने ही चाहिए। जो थीसिस केवल सूची बनाती है (‘This essay will discuss X, Y and Z’) वह स्थिति लिए बिना पूर्वावलोकन देती है, और कोई अंक नहीं पाती।</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "थीसिस अपने दावों का वादा करती है",
  },
  {
    kicker: "4.B · बचाव-योग्य थीसिस", title: "बचाव माँगने वाली थीसिस", sub: "न तथ्य, न प्रॉम्प्ट, न दोनों पक्ष",
    body: `
      <p class="lede">हर निबंध में रूब्रिक की पंक्ति A एक अंक की है: ऐसी थीसिस जो प्रॉम्प्ट के उत्तर में बचाव-योग्य स्थिति रखती है।</p>
      <p>आकृति एक प्रॉम्प्ट ‘${M.PROMPT}’ के लिए चार संभावित थीसिस आज़माती है। केवल एक को अपने नीचे दावे चाहिए:</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>रूब्रिक के निर्णय-नियम अंक चूकने के तरीके गिनाते हैं: थीसिस केवल प्रॉम्प्ट को दोहराती है; वह कोई स्थिति नहीं लेती, या स्थिति अस्पष्ट है या अनुमान से निकालनी पड़ती है; वह किसी स्पष्ट तथ्य को कहती है, ऐसा दावा नहीं जिसे बचाव चाहिए; या वह बस कहती है कि पक्ष और विपक्ष दोनों हैं।</p>
      <p>अंक पाने वाली थीसिस लिखने के लिए:</p>
      <ul>
        <li><b>प्रॉम्प्ट का पूछा प्रश्न हल कीजिए</b>, अपने शब्दों में, एक पक्ष के साथ।</li>
        <li><b>उसे बहस-योग्य बनाइए</b>: कोई समझदार पाठक असहमत हो सके।</li>
        <li>यदि हो सके तो <b>एक कारण जोड़िए</b> (‘because …’)। थीसिस तर्क-क्रम स्थापित कर सकती है, पर अंक पाने के लिए ज़रूरी नहीं।</li>
        <li><b>उसे वहाँ रखिए जहाँ पाठक उसे पाए</b>। वह कहीं भी हो सकती है, और वाक्य पास-पास हों तो एक से अधिक वाक्य की हो सकती है, पर भूमिका का अंत सुरक्षित जगह है।</li>
      </ul>
      <p>थीसिस जटिल हो सकती है और फिर भी बाड़ पर नहीं बैठती: ‘Later start times help most students, but only if bus routes are redrawn to match’ एक स्थिति लेती है और उसे शर्तों से सीमित करती है।</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "केवल एक को थामना पड़ता है",
  },
  {
    kicker: "4.A · दावा, प्रमाण, टिप्पणी", title: "मुख्य अनुच्छेद", sub: "दावा, प्रमाण और उन्हें जोड़ने वाली टिप्पणी",
    body: `
      <p class="lede">प्रमाण का प्रभावी उपयोग टिप्पणी के सहारे प्रमाण और उसके समर्थित दावे के बीच तार्किक संबंध स्थापित करता है।</p>
      <p>एक मुख्य अनुच्छेद के तीन काम करने वाले हिस्से होते हैं, और आकृति उन्हें ऊपर-नीचे रखती है: ऊपर दावा, नीचे प्रमाण, और बीच में <b>टिप्पणी (commentary)</b> (लाल)। टिप्पणी के बिना दावा अपने प्रमाण के ऊपर बिना जुड़े तैरता है। टिप्पणी ही उन्हें बाँधती है।</p>
      <ol class="passage">
        <li><b>दावा।</b> ${M.PARA.claim}</li>
        <li><b>प्रमाण।</b> ${M.PARA.evidence} (एक काल्पनिक ज़िला)</li>
        <li><b>टिप्पणी।</b> ${M.PARA.commentary}</li>
      </ol>
      <p>टिप्पणी प्रमाण का सार नहीं है (‘This shows that crashes went down’)। वह <i>so what</i> का उत्तर देती है: यह प्रमाण इस दावे को क्यों सिद्ध करता है, वह क्या खारिज करता है, और पाठक को अब क्या मानना चाहिए। एक काम की कसौटी: प्रमाण को ढक दीजिए; यदि बचा हुआ वाक्य अब भी कुछ ऐसा समझाता है जो अकेले प्रमाण ने नहीं कहा था, तो वह टिप्पणी है।</p>
      <p>पंक्ति B इसे सीधे आँकती है। जो उत्तर ‘summarizes the evidence but does not explain how the evidence supports the argument’ वह ${M.RUBRIC.general} अंक पाता है; जो ‘consistently explains how the evidence supports a line of reasoning’ वह ${M.RUBRIC.rowB} पाता है।</p>
      <p>मुख्य अनुच्छेद के लिए एक मोटा अनुपात: एक दावा, प्रमाण के एक या दो अंश, और टिप्पणी कम से कम उतनी जितना प्रमाण।</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "टिप्पणी प्रमाण को दावे से बाँधती है",
  },
  {
    kicker: "4.A · स्रोतों का उपयोग", title: "स्रोत, पिरोए गए और उद्धृत", sub: "उद्धरण, भावानुवाद, सार; हर एक का श्रेय दें",
    body: `
      <p class="lede">लेखक स्रोत-सामग्री को अपने तर्क से इस तरह जोड़ते हैं कि एक या अधिक स्रोतों से उद्धृत, भावानुवादित या संक्षेपित जानकारी को अपने विचारों में वाक्य-रचना के स्तर पर पिरो देते हैं।</p>
      <p>आकृति में तीन काल्पनिक स्रोत हर एक तर्क में एक धागा (लाल) भेजता है, और हर धागा एक उद्धरण-सूचना पर खत्म होता है। स्रोत को भीतर लाने के तीन तरीके:</p>
      <ul>
        <li><b>उद्धरण (Quotation)</b>: स्रोत के ठीक वही शब्द, आपके वाक्य के भीतर: Crash records show that the change ‘coincided with a decline’ (Source A)।</li>
        <li><b>भावानुवाद (Paraphrase)</b>: एक अंश आपके शब्दों में दोबारा कहा गया, लगभग मूल जितना लंबा।</li>
        <li><b>सार (Summary)</b>: स्रोत का मुख्य बिंदु, कहीं छोटा।</li>
      </ul>
      <p>जो भी इस्तेमाल करें, लेखक स्रोत-सामग्री को टिप्पणी के सहारे अपने तर्क-क्रम में ठीक से जोड़कर लाते हैं, और दूसरों के शब्दों, विचारों, चित्रों, पाठों और अन्य बौद्धिक संपदा को <b>श्रेय-निर्देश (attribution)</b>, उद्धरण-सूचना या संदर्भ के ज़रिए स्वीकार करना चाहिए।</p>
      <p>स्रोतों में से चुनना (संश्लेषण निबंध, अध्याय 5, इसे पूरा समझाता है):</p>
      <ul>
        <li>कुछ स्रोत दूसरों से अधिक भरोसेमंद या विश्वसनीय होते हैं। पूछिए कि किसने लिखा, वह क्या जानता है, और उसे क्या लाभ होगा।</li>
        <li><b>स्थिति (position)</b> और <b>दृष्टिकोण (perspective)</b> अलग चीज़ें हैं। दो स्रोत एक ही स्थिति अलग दृष्टिकोणों से ले सकते हैं: यातायात-सुरक्षा का शोधकर्ता और बस चलाने वाला अभिभावक, दोनों अलग कारणों से स्कूल देर से शुरू होने के पक्ष में हो सकते हैं।</li>
        <li>सबसे मज़बूत तर्क अपनी सामग्री के पूर्वाग्रहों और सीमाओं को पहचानते हैं और उन्हें ध्यान में रखते हैं। कोई स्रोत दूसरी स्थितियों पर जितना विचार करता है या नहीं करता, वह उतना ही दर्शाता है कि वह कितना पूर्वाग्रही है।</li>
        <li><b>संश्लेषण (Synthesis)</b> के लिए दूसरों के तर्कों पर विचार, उनकी व्याख्या और उन्हें अपने तर्क में समेटना ज़रूरी है: सबसे प्रासंगिक जानकारी चुनिए और उपयुक्त, विशिष्ट स्रोत-सामग्री को अपने तर्क के हिस्से के रूप में जोड़िए, स्रोतों का एक-एक करके दौरा नहीं।</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "हर स्रोत पिरोया और टैग किया हुआ",
  },
  {
    kicker: "3.C · दावे को सीमित करना", title: "संशोधकों से सीमित करना", sub: "दावे को उतना काटना जितना प्रमाण सह सके",
    body: `
      <p class="lede">क्योंकि तर्क प्रायः जारी चर्चा का हिस्सा होते हैं, प्रभावी तर्क अक्सर दावों, तर्क और प्रमाण को निरपेक्ष शब्दों में कहने से बचते हैं।</p>
      <p>किसी विषय या मुद्दे की जटिलताओं की समझ का अभाव <b>अतिसरलीकरण (oversimplification)</b> या <b>सामान्यीकरण (generalizations)</b> की ओर ले जा सकता है। आकृति में दावा ‘${M.QUALIFY.absolute}’ दोनों ओर अपने समर्थन से आगे निकल जाता है, और यह अति (लाल) लटक जाती है। संशोधक उसे उतना छाँट देते हैं जितना स्तंभ सह सकें: ‘${M.QUALIFY.qualified}’</p>
      <p>लेखक रणनीतिक रूप से शब्दों, वाक्यांशों और उपवाक्यों को <b>संशोधक (modifiers)</b> की तरह इस्तेमाल कर सकते हैं ताकि तर्क का दायरा सीमित या शर्तबद्ध हो:</p>
      <table class="data">
        <tr><th>शब्द</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>वाक्यांश</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>उपवाक्य</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau ‘Civil Disobedience’ की कुछ पंक्तियों बाद ही सटीकता से सीमित करते हैं:</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’: हर संशोधक दावे का आकार ठीक-ठीक तय करता है। ‘All governments are inexpedient’ का खंडन करना आसान होता; ‘all governments are sometimes inexpedient’ को नकारना कठिन है।</p>
      <p>सीमित करना कमज़ोर करना नहीं है। सीमित दावा वह है जिसका लेखक पूरा बचाव कर सके; निरपेक्ष दावा उस एक अपवाद को न्योता देता है जो उसे गिरा दे। ज़रूरत से ज़्यादा सीमित करना (‘it might perhaps sometimes be possible’) उलटी विफलता है: ऐसा दावा जो मायने रखने के लिए बहुत छोटा है।</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "अपने समर्थन के नाप का छाँटा हुआ",
  },
  {
    kicker: "3.C · प्रतितर्क", title: "प्रतितर्क, स्वीकृति, खंडन", sub: "दूसरे पक्ष को उत्तर देना",
    body: `
      <p class="lede">लेखक अपनी विश्वसनीयता तब बढ़ाते हैं जब वे विरोधी तर्कों और विरोधाभासी प्रमाण का निराकरण करते हैं, खंडन करते हैं या उन्हें स्वीकार करते हैं।</p>
      <p><b>प्रतितर्क (counterargument)</b> एक विरोधी दावा है, या आपके विरुद्ध प्रमाण। आकृति में वह बगल से (लाल) धक्का देता है। लेखक उसे तीन तरह से उत्तर दे सकता है, और CED हर एक को परिभाषित करता है:</p>
      <ul>
        <li><b>स्वीकार करना (Concede)</b>: किसी प्रतिस्पर्धी स्थिति या दावे को पूरा या आंशिक रूप से सही मानना, यह मानना कि वह किसी भिन्न परिस्थिति में सही है, या अपने तर्क की सीमाएँ स्वीकार करना। आकृति एक टुकड़ा छोड़ देती है।</li>
        <li><b>खंडन करना (Rebut)</b>: किसी तर्क और उसके प्रमाण पर एक विपरीत दृष्टिकोण देना, या वैकल्पिक प्रमाण देना, यह प्रस्तावित करने के लिए कि प्रतिस्पर्धी दावा पूरा या आंशिक रूप से अमान्य है। आकृति टेक लगाती है।</li>
        <li><b>निराकरण करना (Refute)</b>: प्रमाण के सहारे यह सिद्ध करना कि किसी प्रतिस्पर्धी स्थिति या दावे का पूरा या कुछ हिस्सा अमान्य है। खंडन उत्तर देता है; निराकरण सिद्ध करता है।</li>
      </ul>
      <p>Thomas Paine, 1776 में अमेरिकी स्वतंत्रता के पक्ष में तर्क देते हुए, दो अनुच्छेदों में तीनों करते हैं:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ और ‘say some’ प्रतितर्कों का परिचय देते हैं; ‘Nothing can be more fallacious’ और दूध-और-माँस की उपमा पहले का खंडन करते हैं। ‘Is true … is admitted’ संरक्षण के तथ्य को स्वीकार करता है, और मोड़ (‘from the same motive’) उसका खंडन करता है जिसे वह सिद्ध करने के लिए माना गया था: Britain ने अपने व्यापार की रक्षा की, America की नहीं।</p>
      <p>प्रतितर्कों का परिचय देने के लिए संक्रमण इस्तेमाल हो सकते हैं: <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>, उसके बाद मोड़: <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>। सभी तर्क किसी प्रतितर्क को स्पष्ट रूप से संबोधित नहीं करते।</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "एक धक्का, एक टुकड़ा छोड़ा गया, एक टेक",
  },
  {
    kicker: "4.C · अपने दावे को सीमित करना", title: "अपने लेखन में स्वीकार करना", sub: "एक बात मानना, फिर उसे मोड़ देना",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address (विदाई भाषण), 17 जनवरी 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "आइज़नहावर")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "उतना स्वीकार कीजिए जितना वहन कर सकें, फिर टेक लगाइए",
  },
  {
    kicker: "3.C · वैकल्पिक दृष्टिकोण", title: "एक जारी बातचीत", sub: "प्रमाण जो समर्थन करता है, पूरक है या खंडित करता है",
    body: `
      <p class="lede">किसी विषय पर जारी बातचीत में प्रभावी ढंग से उतरने का अर्थ है उन स्थितियों से जुड़ना जिन पर पहले ही विचार और बहस हो चुकी है।</p>
      <p>Mill दूसरे पक्ष को जानने का पक्ष बाद के अधिकांश लेखकों से बेहतर रखते हैं:</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), अध्याय 2")}
      ${''}
      <p>प्रमाण और स्रोत लेखक की थीसिस का या तो <b>समर्थन</b> करेंगे, <b>पूरक</b> होंगे, या <b>खंडन</b> करेंगे। आकृति में तीन नए ब्लॉक आते हैं:</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>समर्थन पहले से कहे दावे पर वज़न जोड़ता है; पूरक एक नया कारण जोड़ता है; खंडन थीसिस के उस हिस्से के नीचे आता है जिसने बहुत ज़्यादा दावा किया था (लाल), और वह लटक जाता है। नए प्रमाण पर विचार और उसका उपयोग थीसिस कथन में संशोधन और/या तर्क-क्रम में बदलाव माँग सकता है। इसलिए ‘${M.REVISED.before}’ बन जाता है ‘${M.REVISED.after}’</p>
      <p><b>वैकल्पिक दृष्टिकोण (alternative perspective)</b> मुद्दे को देखने का एक अलग तरीका है (बस चालक का, कोच का, रात की पाली वाले अभिभावक का), केवल उल्टी स्थिति नहीं। एक का नाम लेना और दिखाना कि आपका दावा कहाँ अब भी टिकता है, या कहाँ नहीं, दावे को सीमित करने का एक तरीका है, और यह उन कदमों में से एक है जिन्हें परिष्कृत विचार का अंक (पंक्ति C) पुरस्कृत करता है: ‘identifying and exploring complexities or tensions’।</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "नया प्रमाण, और संशोधित थीसिस",
  },
  {
    kicker: "3.A · पठन-प्रश्न", title: "दावों पर पठन-प्रश्न", sub: "दावा, प्रमाण, और वह किस काम आता है",
    body: `
      <p class="lede">खंड I का लगभग आधा हिस्सा दो गद्यांशों पर पठन-प्रश्न हैं। दावों और प्रमाण के प्रश्न कुछ पहचानने योग्य रूपों में आते हैं।</p>
      <ul>
        <li><b>दावा पहचानना</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ या ‘the writer’s position on …’। वह विकल्प चुनिए जो गद्यांश द्वारा बचाव की जा रही स्थिति कहता है, कोई एक ब्योरा या विषय नहीं।</li>
        <li><b>प्रमाण का कार्य</b>: ‘The example in the third paragraph serves primarily to …’। उत्तर बताता है कि प्रमाण दावे के लिए क्या करता है (चित्रित करता है, समर्थन करता है, खंडन करता है, सीमित करता है), केवल यह नहीं कि वह क्या कहता है।</li>
        <li><b>प्रमाण का प्रकार</b>: ‘In lines 20–24 the writer relies chiefly on …’ (किस्सा, आँकड़े, विशेषज्ञ गवाही, उपमा)।</li>
        <li><b>थीसिस और उसका पूर्वावलोकन</b>: ‘Which of the following best describes the overarching thesis?’ या ‘The first paragraph prepares the reader for …’।</li>
        <li><b>सीमित करना</b>: ‘The writer qualifies the claim in line 9 by …’, या ‘the phrase “at best” serves to …’ (सीमित करना, स्वीकार करना, मान लेना)।</li>
        <li><b>प्रतितर्क</b>: ‘In lines 30–35 the writer addresses the objection that …’; ‘the writer concedes that … but argues …’।</li>
      </ul>
      <p>मदद करने वाली आदतें:</p>
      <ul>
        <li>विकल्प पढ़ने से पहले अपने शब्दों में कहिए कि वे पंक्तियाँ तर्क में क्या कर रही हैं।</li>
        <li>कोई विकल्प गद्यांश के बारे में सच होकर भी प्रश्न के लिए गलत हो सकता है: वह किसी दूसरे अनुच्छेद का वर्णन करता है, या यह कि प्रमाण क्या कहता है, यह नहीं कि क्या करता है।</li>
        <li>क्रियाओं और आकार पर ध्यान दीजिए। ‘Proves’, ‘always’, ‘rejects entirely’ प्रायः गद्यांश से ज़्यादा ज़ोरदार होते हैं; ‘suggests’, ‘acknowledges’, ‘qualifies’ अक्सर एक सावधान लेखक से मेल खाते हैं।</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "हर हिस्सा खोजें और वह क्या थामता है",
  },
  {
    kicker: "4.A · लेखन-प्रश्न", title: "प्रमाण पर लेखन-प्रश्न", sub: "कौन सा प्रमाण दावे का सबसे अच्छा समर्थन करता है",
    body: `
      <p class="lede">लेखन-प्रश्न आपको क्रमांकित वाक्यों वाला एक छात्र का मसौदा देते हैं और कहते हैं कि उसे वैसे संशोधित कीजिए जैसा लेखक चाहता है। दावे-और-प्रमाण वाले प्रश्न सबसे आम में से हैं।</p>
      <ul>
        <li><b>सबसे अच्छा समर्थन</b>: ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ उत्तर उसी दावे के लिए विशिष्ट और प्रासंगिक होता है, पूरे निबंध के सामान्य विषय के लिए नहीं।</li>
        <li><b>स्थिति सबसे अच्छी तरह स्थापित करना</b>: ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ पहले पूरा मसौदा पढ़िए: सही रूप वह दावा कहता है जिसका बाकी मसौदा बचाव करता है।</li>
        <li><b>स्वीकृति का विस्तार करना</b> या <b>प्रतितर्क प्रस्तुत करना</b>: उत्तर उसी मुद्दे पर दूसरे पक्ष का दावा निष्पक्षता से कहता है।</li>
        <li><b>दावे को सीमित करना</b>: उत्तर एक ऐसे संशोधक से उसका दायरा सीमित करता है जिसे मसौदे का प्रमाण उचित ठहराता है।</li>
      </ul>
      <p>आकृति में एक दावे (लाल) ‘${M.SAG.claim}’ के नीचे की खाली जगह के लिए तीन विकल्प दिए गए हैं:</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>बहुत सामान्य ब्लॉक विषय पर है पर दावे तक नहीं पहुँचता: थका होना असुरक्षित होने के बराबर नहीं है। दावे से बाहर वाला ब्लॉक एक अलग लाभ के बारे में है। केवल तीसरा किशोर चालकों और सुरक्षा के बारे में है, और गिने जाने लायक विशिष्ट है।</p>
      <p>जाल दोहराते रहते हैं: ऐसा विकल्प जो सच है पर दावे से बाहर है; जो प्रासंगिक है पर अस्पष्ट; जो जीवंत है पर प्रतिनिधि नहीं; जो उलटी स्थिति का समर्थन करता है; जो केवल दावे को नए शब्दों में दोहराता है।</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "कौन सा ब्लॉक दावे में बैठता है?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["अक्सर इसके लिए", e.use], ["उदाहरण के लिए", e.eg]] });
export const PLATES = {
  evidence: { text: "प्रमाण: जिस पर दावे खड़े हैं। यहाँ हर प्रकार का अपना आकार है; इन तीन दावों के नीचे छह प्रकार के छह अंश।", facts: () => [["यहाँ के प्रकार", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "दावे: थीसिस के सच होने के कारण, हर एक ऐसी स्थिति जिसे अपना बचाव चाहिए। निबंध में अक्सर किसी मुख्य अनुच्छेद का विषय-वाक्य।", facts: () => [['claims', `${M.ARCH.length}`], ["हर एक किस पर", "प्रमाण के 2 अंश"]] },
  thesis: { text: "थीसिस: मुख्य, सबको समेटने वाला दावा जिसका बचाव करने के लिए पूरा तर्क है। वह दावों पर टिकी है, सीधे प्रमाण पर नहीं।", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "नीचे उतरता हुआ"]] },
  claim1: { text: "एक दावा: ऐसी स्थिति जिस पर पाठक संदेह कर सकता है। प्रमाण के बिना वह केवल एक राय है।", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "उसका प्रमाण: यहाँ आँकड़े और एक विशेषज्ञ की राय। प्रमाण और/या तर्क ही दावे का बचाव करते हैं।", facts: () => [['kinds', "आँकड़े, विशेषज्ञ राय"]] },
  kinds: { text: `CED की सूची के ${N} प्रकार के प्रमाण, हर टाइल पर एक। हर एक बारी-बारी उठता है।`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "प्रासंगिक प्रमाण: वह उस दावे से जुड़ा है जिसके नीचे वह खड़ा है।", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "अप्रासंगिक प्रमाण: शायद सच, पर इस दावे के अलावा किसी और चीज़ के बारे में। उसे हटाने से दावे की ज़रूरत की कोई चीज़ नहीं बदलती, और दिखता है कि उसे असल में किसने थाम रखा था।", facts: () => [["वह कहता है", M.SAG.weak], ["दावा इस बारे में है", "सड़क सुरक्षा, पैसा नहीं"]] },
  strong: { text: "प्रासंगिक, विशिष्ट प्रमाण: इसी दावे के बारे में, समय, जगह या संख्या के साथ। जिसकी दावे को शुरू से ज़रूरत थी।", facts: () => [['sufficient', "मात्रा और गुणवत्ता साथ-साथ"]] },
  sagclaim: { text: "एक थीसिस के एक हिस्से के नीचे दो दावे। दावा उतना ही समतल है जितना उसका सबसे कमज़ोर समर्थन, और थीसिस उसके साथ झुक जाती है।", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "पूर्वावलोकन देने वाली थीसिस: उसके भूतिया स्तंभ वे दावे हैं जिनका वह वादा करती है, उसी क्रम में जिसमें वह उनका नाम लेती है।", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "नहीं: थीसिस पूर्वावलोकन दे सकती है, देना ज़रूरी नहीं"]] },
  ppillars: { text: "दावे, हर एक उस जगह में उठता हुआ जिसका थीसिस ने वादा किया था। तर्क-क्रम पूर्वावलोकन का अनुसरण करता है।", facts: s => [["अपनी जगह पर", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "प्रॉम्प्ट। थीसिस को उसका उत्तर देना है, अपनी एक स्थिति में, उसे दोहराना नहीं।", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "दावे और प्रमाण: केवल बचाव-योग्य थीसिस को उनकी ज़रूरत है। तथ्य पहले से ज़मीन पर टिका है।", facts: () => [["किसे ज़रूरत है", "एक स्थिति जिस पर कोई विवाद कर सकता है"]] },
  candidate: { text: "एक संभावित थीसिस, पंक्ति A पर परखी जा रही।", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "दावा: विषय-वाक्य, एक स्थिति जिसे यह अनुच्छेद सिद्ध करेगा।", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "प्रमाण: विशिष्ट, प्रासंगिक समर्थन (यहाँ एक काल्पनिक ज़िले के दुर्घटना-रिकॉर्ड)।", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "टिप्पणी: लेखक की व्याख्या कि प्रमाण दावे को कैसे और क्यों सिद्ध करता है। उसके बिना दावा तैरता है।", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "आपका तर्क: स्रोत उसमें इस्तेमाल हुए हैं, उसकी जगह नहीं।", facts: () => [["उद्धृत स्रोत", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (काल्पनिक)।`, facts: () => [["इससे लाया गया", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "उद्धरण-सूचना: हर उद्धरण, भावानुवाद या सार अपने स्रोत को श्रेय दिया हुआ। संश्लेषण निबंध में, (Source A) या स्रोत का विवरण।", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "एक दावा जिसमें एक समर्थन कम है, खाली जगह की ओर झुका हुआ।", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["क्या यह बैठता है?", c.key === 'fit' ? "हाँ: दावे पर और विशिष्ट" : c.key === 'general' ? "नहीं: विषय पर, दावे तक पहुँचने के लिए बहुत अस्पष्ट" : "नहीं: एक दूसरे लाभ के बारे में"]] }])),
  qpillars: { text: "समर्थन: दो दावे अपने प्रमाण पर। दावा इतना चौड़ा हो सकता है, इससे अधिक नहीं।", facts: () => [['evidence', "4 अंश"]] },
  qslab: { text: "सीमित दावा, संशोधकों से उतना छाँटा गया जितना प्रमाण थाम सके।", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "अति: एक निरपेक्ष दावा जो अपने समर्थन से आगे निकल गया। एक अपवाद उसे गिरा देगा।", facts: () => [['absolute', M.QUALIFY.absolute], ["इससे छाँटें", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "एक तर्क: एक थीसिस के नीचे दो दावे।", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "एक प्रतितर्क: एक विरोधी दावा, या विरोधाभासी प्रमाण, जो थीसिस पर दबाव डालता है।", facts: () => [["इससे प्रस्तुत", "some argue, critics claim, it is said"]] },
  concede: { text: "एक स्वीकृति: दूसरे पक्ष के किसी हिस्से को सही मानना, या किसी और परिस्थिति में सही मानना, या अपने तर्क की सीमा मानना।", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "एक खंडन: एक विपरीत दृष्टिकोण या वैकल्पिक प्रमाण जो दिखाता है कि प्रतिस्पर्धी दावा, या उसका एक हिस्सा, अमान्य है। जिस प्रमाण से यह सिद्ध हो जाए, वह निराकरण है।", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "थीसिस, नए प्रमाण से पहले और बाद में।", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "थीसिस ने क्या ज़्यादा दावा किया: “every” high school। खंडित करने वाला प्रमाण दिखाता है कि वह कहाँ नहीं टिकता।", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `नया प्रमाण जो थीसिस का ${e.name.toLowerCase()}।`, facts: () => [['', e.text]] }])),
};
