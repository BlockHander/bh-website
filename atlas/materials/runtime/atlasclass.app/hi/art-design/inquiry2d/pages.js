// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "निर्णय का नियम (2026-27)", "यदि नहीं"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "हर उत्तर हाँ", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "रूब्रिक कहता है"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "निरंतर अन्वेषण", sub: "जाँच, अभ्यास, प्रयोग और संशोधन",
    body: `
      <p class="lede">AP 2-D Art and Design पोर्टफ़ोलियो में कोई लिखित परीक्षा नहीं है। स्कोर का ${M.SI.share}% एक खंड से आता है: ${M.SI.images} छवियों की एक <b>Sustained Investigation</b>, यानी आपके चुने हुए प्रश्न से निर्देशित एक वर्ष का रचना-कार्य।</p>
      <p>रूब्रिक इसे परिभाषित करता है: sustained investigation है ${q(`समय के साथ सामग्री, प्रक्रियाओं और विचारों का जाँच-आधारित और गहन अध्ययन`)}। CED इसे ${q("एक ही मार्गदर्शक जाँच से जुड़ी कृति")} कहता है। इसमें अभ्यास, प्रयोग और संशोधन शामिल हैं, और उससे सामग्री, प्रक्रियाओं और विचारों के कुशल संश्लेषण की अपेक्षा की जाती है।</p>
      <p>चित्र एक काल्पनिक विद्यार्थी की ${M.SI.images} छवियों से एक दीवार भरता है, उस क्रम में जो उसने चुना। लाल धागा उसकी जाँच है: एक प्रश्न जो उन सब में चलता है। हर प्रिंट एक लाल चक्र पर पारभासी नीली चादरों की परतें लगाता है, दिन का वह घंटा जब उसने उसे बनाया; छवियों में परतों की संख्या और क्रम बदलते हैं, क्योंकि वह यही जाँच रही थी।</p>
      <p>यह अध्याय इस खंड को शुरू से अंत तक देखता है: यह क्या माँगता है; जाँच थीम से कैसे अलग है; संभावनाएँ कैसे उत्पन्न करें और उन पर शोध कैसे करें; रूब्रिक के अनुसार अभ्यास, प्रयोग और संशोधन क्या हैं; सामग्री, प्रक्रियाएँ और विचार कैसे संबंधित हैं; रूब्रिक की चार पंक्तियों में से हर एक को अंक कैसे मिलते हैं; लेखन और हर छवि के फ़ील्ड; स्रोतों का उल्लेख और AI के नियम; और वर्ष की योजना। Selected Works, यानी बाकी ${M.SW.share}%, अध्याय 7 में है।</p>
`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "पंद्रह छवियाँ, एक जाँच",
  },
  {
    kicker: '6.1', title: "खंड क्या माँगता है", sub: "15 छवियाँ: कृतियाँ, प्रक्रिया और ब्योरे",
    body: `
      <p class="lede">आप ${M.SI.images} डिजिटल छवियाँ जमा करते हैं। उनका मूल्यांकन साथ में, प्रमाण के एक समूह के रूप में होता है, एक-एक करके नहीं।</p>
      <p>CED के अनुसार ${M.SI.images} छवियों को यह दर्शाना होगा:</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>छवियाँ <b>तैयार कृतियाँ</b>, <b>प्रक्रिया-दस्तावेज़ीकरण</b> (अध्ययन, परीक्षण, चल रहा काम) और <b>ब्योरे</b> हो सकती हैं। ब्योरे की छवियाँ तभी जमा करें जब अभ्यास, प्रयोग और संशोधन, या संश्लेषण के प्रमाण के रूप में किसी कृति का नज़दीकी दृश्य देखना ज़रूरी हो। प्रक्रिया की छवियों से आपकी जाँच, सोच और रचना की झलक मिलनी चाहिए। स्कोरिंग दिशानिर्देश कहते हैं कि तैयार कृतियों और प्रक्रिया-दस्तावेज़ीकरण का मूल्यांकन एक ही मानदंड से किया जाए।</p>
      <p>कोई <b>अनिवार्य क्रम नहीं</b> है। छवियों को ऐसे क्रम में रखें कि जाँच का विकास सबसे अच्छा दिखे, और सोचें कि वे आपके लिखे से कैसे जुड़ती हैं। चित्र में काल्पनिक विद्यार्थी की ${M.SI.images} में ${M.KIND_N('work')} कृतियाँ, ${M.KIND_N('process')} प्रक्रिया की छवियाँ और ${M.KIND_N('detail')} ब्योरे की हैं; टैग उन्हें चिह्नित करते हैं जिनका आकार उसने N/A दर्ज किया है।</p>
      <p>कोई भी 2-D रूप चलेगा: ग्राफ़िक डिज़ाइन, डिजिटल इमेजिंग, फ़ोटोग्राफ़ी, कोलाज, वस्त्र डिज़ाइन, बुनाई, फ़ैशन डिज़ाइन, फ़ैशन चित्रण, चित्रकला और प्रिंटमेकिंग संभावनाओं में हैं, वैसे ही वीडियो या फ़िल्म के स्थिर चित्र और मिश्रित छवियाँ भी। काम कक्षा से या आपके अपने समय से आ सकता है, और एक से अधिक विद्यालय-वर्ष में फैला हो सकता है। इस खंड की कृतियाँ Selected Works में भी जमा की जा सकती हैं, पर ज़रूरी नहीं।</p>
`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "कृतियाँ, प्रक्रिया और एक ब्योरा",
  },
  {
    kicker: '6.2', title: "जाँच, थीम नहीं", sub: "रूब्रिक का पहला निर्णय-नियम",
    body: `
      <p class="lede">रूब्रिक की पंक्ति A एक प्रश्न से शुरू होती है, और कई पोर्टफ़ोलियो वहीं रुक जाते हैं: क्या लिखित प्रमाण <i>खोज और अन्वेषण का वर्णन करके</i> किसी जाँच को पहचानता है?</p>
      <p>रूब्रिक जोड़ता है: ${q("कोई प्रश्न या कथन जो केवल थीम या टॉपिक को पहचानता है, वह जाँच नहीं है।")} इसकी शब्दावली अंतर को सटीक बनाती है:</p>
      <ul>
        <li><b>जाँच (inquiry)</b>: ${q(M.TERMS.inquiry)}।</li>
        <li><b>थीम (theme)</b>: ${q(M.TERMS.theme)}।</li>
      </ul>
      <p>थीम बताती है कि कृति <i>किस बारे में</i> है। जाँच बताती है कि रचना करके आप क्या <i>खोज निकालेंगे</i>: आप कौन-सी सामग्री, प्रक्रिया या विचार परखेंगे, और क्या बदल सकता है। प्रश्नवाचक चिह्न से जाँच नहीं बनती (${q(M.STATEMENTS[2].text)} केवल एक थीम का नाम बताता है), और जाँच का प्रश्न होना भी ज़रूरी नहीं: कोई कथन भी बता सकता है कि क्या खोजा जाएगा।</p>
      <p>चित्र छह काल्पनिक कथनों को द्वार से गुज़ारता है:</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>जाँच</b>" : "थीम या टॉपिक"]))}
      <p>कसौटी महत्वाकांक्षा या लंबाई नहीं है। छोटी जाँच भी पास होती है यदि वह खोज और अन्वेषण का वर्णन करती है; किसी विषय पर लंबा, भावभरा अनुच्छेद फिर भी विफल रहता है।</p>
`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "जाँच, या थीम?",
  },
  {
    kicker: '6.2', title: "बढ़ते प्रश्न", sub: "जाँच को गढ़ना और परिष्कृत करना (कौशल 1.B, 2.A)",
    body: `
      <p class="lede">जाँच आम तौर पर पोर्टफ़ोलियो के विकास की शुरुआत में, आपके अपने अनुभवों और विचारों से गढ़ी जाती है, और फिर पूरे समय विकसित होती रहती है। प्रश्न लगातार गढ़े, दर्ज किए, विकसित किए और परखे जाते हैं।</p>
      <p>CED इसे खोजने के तरीके गिनाता है: अपने अनुभवों के दस्तावेज़ों पर विचार करें; पिछले और मौजूदा काम, ज्ञान, कौशल, इरादों और लक्ष्यों के बारे में सोचें; सामग्री, प्रक्रियाओं और विचारों के बारे में पूछें; <i>क्या हो अगर</i>, <i>कैसे</i>, <i>क्यों</i> से शुरू होने वाले खुले प्रश्न लिखें; मिलते-जुलते प्रश्नों को समूहित करें; और उन्हें <b>खोज की संभावना</b> के आधार पर परखें और क्रम दें। सहपाठियों से प्रतिक्रिया लें कि क्या एक-दूसरे के प्रश्न एक वर्ष के रचना-कार्य को टिकाए रख सकते हैं।</p>
      <p>रचना फिर प्रश्न का उत्तर देती है और उसे बदल देती है। चित्र में एक काल्पनिक विद्यार्थी ${M.QUESTS[0].when} में ${q(M.QUESTS[0].q)} से शुरू करती है। उसके परीक्षण दिखाते हैं कि ${M.QUESTS[0].found}, इसलिए ${M.QUESTS[1].when} तक वह पूछती है ${q(M.QUESTS[1].q)} समीक्षा से पता चलता है कि ${M.QUESTS[1].found}, और ${M.QUESTS[2].when} तक उसका प्रश्न है ${q(M.QUESTS[2].q)}</p>
      <p>हर संस्करण पिछले से संकरा और ज़्यादा परखने योग्य है, और हर बदलाव किसी ऐसी बात से आया जो कृति ने उजागर की। चित्रों और लेखन में दर्ज वह राह ही वही है जिसे रूब्रिक ऐसी जाँच कहता है जो investigation को <b>दिशा देती</b> है: ${q(M.TERMS.guides)}।</p>
`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "एक प्रश्न, रचना द्वारा संशोधित",
  },
  {
    kicker: '6.3', title: "संभावनाएँ उत्पन्न करना", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "नौ संभावनाएँ, एक आगे बढ़ाई गई",
  },
  {
    kicker: '6.3', title: "शोध, परंपराएँ और संदर्भ", sub: "सामग्री, प्रक्रियाओं और विचारों की जाँच (कौशल 1.C–1.E)",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "एक सामग्री, तीन स्रोत, दो प्रश्न",
  },
  {
    kicker: '6.4', title: "अभ्यास, प्रयोग, संशोधन", sub: "रूब्रिक के तीन शब्द, परिभाषित",
    body: `
      <p class="lede">पंक्ति B का स्कोर अभ्यास, प्रयोग और संशोधन पर तय होता है, और रूब्रिक हर एक को परिभाषित करता है। लिखते समय उसके शब्द ठीक वैसे ही इस्तेमाल करें।</p>
      ${tbl(['term', "रूब्रिक की शब्दावली", "आकृति में"], [["<b>अभ्यास</b>", q(M.TERMS.practice), `एक रेखा-अध्ययन ${M.PRACTICE_N} बार आज़माया; रेखा स्थिर होती जाती है`], ["<b>प्रयोग</b>", q(M.TERMS.experimentation), "एक आकृति, हर टाइल में एक चर बदला"], ["<b>संशोधन</b>", q(M.TERMS.revision), "मूल्यांकन के लिए रुकने के बाद बदला गया एक प्रिंट"]])}
      <p>CED और ब्योरा जोड़ता है। अभ्यास को सीखने और विकास में सहायक होना चाहिए। प्रयोग <i>क्या हो अगर…?</i> जैसे सरल प्रश्न से शुरू हो सकता है; इसमें कुछ अलग आज़माना शामिल है, और नतीजे चौंका सकते हैं। संशोधन सहज (काम करते हुए त्वरित बदलाव) या सुव्यवस्थित (रुककर मूल्यांकन करने के बाद ठोस बदलाव) हो सकता है, और वह अक्सर कृति की <b>वास्तविक और वांछित स्थितियों</b> को मिलाने पर आधारित होता है।</p>
      <p>चित्र के प्रयोग एक बार में एक चर बदलते हैं: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}। एक बार में एक चीज़ बदलना ही नतीजे को पढ़ने योग्य बनाता है: आप कह सकते हैं कि अंतर किस कारण से हुआ।</p>
      <p>तीनों तभी पंक्ति B में गिने जाते हैं जब वे जाँच से संबंधित हों। पंद्रह असंबंधित प्रयोग जिज्ञासा दिखाते हैं, sustained investigation नहीं।</p>
`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "अभ्यास, प्रयोग, संशोधन",
  },
  {
    kicker: '6.4', title: "प्रक्रिया-दस्तावेज़ीकरण", sub: "विकास और रचनाकार होने का प्रमाण",
    body: `
      <p class="lede">पूरी जाँच के दौरान आप चित्रों और शब्दों से अपने अभ्यास, प्रयोग और संशोधन को दर्ज करते हैं। उस रिकॉर्ड से आप वे छवियाँ चुनते हैं जो उसे सबसे अच्छी तरह दिखाती हैं।</p>
      <p>रूब्रिक की शब्दावली: <b>प्रक्रिया-दस्तावेज़ीकरण</b> है ${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>इसमें आपके इस्तेमाल किए कोई भी अध्ययन या अन्वेषणात्मक सामग्री शामिल हो सकती है, बशर्ते वे साफ़ तौर पर आपका रचनाकार होना और विचारों, सामग्री और प्रक्रियाओं का विकास दिखाएँ।</li>
        <li>प्रक्रिया की छवियों में अभ्यास, प्रयोग और संशोधन, या संश्लेषण का प्रमाण होना चाहिए: आपकी जाँच, सोच और रचना की झलक।</li>
        <li>प्रक्रिया दर्ज करने वाली या ब्योरा दिखाने वाली छवि के लिए आकार में N/A लिखें। तैयार कृति के लिए इंच में ऊँचाई × चौड़ाई × गहराई दें; डिजिटल या वर्चुअल कृति के लिए इच्छित प्रदर्शन का आकार।</li>
        <li>स्कोरिंग दिशानिर्देश चेताते हैं: अकेला प्रक्रिया-दस्तावेज़ीकरण रचनाकार होना सिद्ध नहीं करता। पाठक प्रक्रिया की छवियों और कृतियों के बीच दृश्य संबंध और संश्लेषण खोजते हैं।</li>
      </ul>
      <p>चित्र एक काल्पनिक कृति का अनुसरण करता है: एक ${M.STAGES.slice(0, -1).join(', a ')}, फिर ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in का तैयार प्रिंट, और उस जगह का ब्योरा जहाँ तीन परतें एक-दूसरे को ढकती हैं, वह प्रमाण जिसे पूरी छवि बहुत छोटी होने से नहीं दिखा सकती।</p>
      <p>साथ-साथ तस्वीरें लें। CED चेताता है कि अस्पष्ट, फ़ोकस से बाहर, कंट्रास्ट की कमी वाली, विकृत, बहुत हल्की या गहरी, या ध्यान भटकाने वाली पृष्ठभूमि वाली छवियाँ सफलता में सहायक नहीं होतीं।</p>
`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "चरण, एक कृति, एक ब्योरा",
  },
  {
    kicker: '6.5', title: "सामग्री, प्रक्रियाएँ और विचार", sub: "असंबंधित, संबंधित, संश्लेषित",
    body: `
      <p class="lede">हर कृति तीन तरह के घटकों से बनती है, और पंक्ति C पूछती है कि वे कैसे संबंधित हैं।</p>
      ${tbl(['component', "रूब्रिक की शब्दावली"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>शब्दावली जोड़ती है: ${q(M.AI_NOT_MATERIAL)}</p>
      <p>CED तीन संभावनाएँ बताता है: सामग्री, प्रक्रियाएँ और विचार किसी कृति में दृश्य रूप से असंबंधित या कटे हुए हो सकते हैं; वे संबंधित या जुड़े हुए हो सकते हैं; या वे <b>संश्लेषित</b> हो सकते हैं, जो है ${q(M.TERMS.synthesis)}। चित्र तीनों तलों को इन अवस्थाओं से गुज़ारता है, जो पंक्ति C के तीन स्कोर-बिंदु हैं।</p>
      <p>कम स्पष्ट घटकों के बारे में लिखें। CED का उदाहरण: ज़मीन पर मिले काग़ज़ पर जले हुए तिनके से बना पेड़ का चित्र। ${q("काग़ज़ पर चारकोल")} और ${q('drawing')} लिखने के बजाय, सामग्री ${q("मिले हुए काग़ज़ पर जला हुआ तिनका")} और प्रक्रियाएँ ${q("खोज-बटोर, जलाना, पुनर्चक्रण और अवलोकन से चित्रण")} लिखें। दूसरा संस्करण दिखाता है कि सामग्री और प्रक्रिया विचार को कैसे वहन करती हैं।</p>
      <p>संश्लेषण की ओर बढ़ने का CED का उदाहरण: डिजिटल फ़ोटोग्राफ़ी से पर्यावरण पर मानवीय नकारात्मक प्रभावों की जाँच करने वाला विद्यार्थी <b>एंथोटाइप (anthotype)</b> प्रक्रिया अपना सकता है, जिसमें पौधों से बनी प्रकाश-संवेदी सामग्री से क्षणभंगुर छवियाँ बनती हैं, ताकि सामग्री और प्रक्रिया खुद वही कहें जो विचार कहता है।</p>
`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "तीन घटक एक साथ आते हुए",
  },
  {
    kicker: '6.6', title: "पंक्ति A: जाँच", sub: "जाँच का लिखित और दृश्य प्रमाण",
    body: `
      <p class="lede">पंक्ति A आपका लेखन-प्रश्न 1 का उत्तर और फिर छवियाँ पढ़ती है। इसके निर्णय-नियम क्रम से चलते हैं, स्कोर-बिंदु 1 से शुरू करके; पहला "नहीं" स्कोर तय करता है।</p>
      ${rule('A')}
      <p>पहला नियम पृष्ठ 6.2 की टिप्पणी लिए है: जो प्रश्न या कथन केवल थीम या टॉपिक को पहचानता है, वह जाँच नहीं है, और छवियाँ कितनी भी सशक्त हों, उसे 1 मिलता है। नियम 2 पूछता है कि क्या छवियाँ जाँच का अन्वेषण दिखाती हैं; <b>अन्वेषण (exploration)</b> है ${q("जाँच द्वारा निर्देशित प्रयोग और खोज की यात्रा")}। नियम 3 पूछता है कि क्या जाँच विकास को <b>दिशा देती</b> है: क्या वह निर्देशित प्रयोग, संयोजन के चुनावों, सामग्री के निर्णयों या वैचारिक गहराई का नेतृत्व करती है जिससे दिखने वाला परिवर्तन होता है।</p>
      ${desc('A')}
      <p>चित्र तीन काल्पनिक पोर्टफ़ोलियो को सीढ़ी से उतारता है। जिस पोर्टफ़ोलियो की जाँच स्पष्ट है और जिसकी छवियाँ उसका अन्वेषण करती हैं, पर जिसका काम जल्दी बदलना बंद कर देता है, वह नियम 3 पर रुकता है: स्कोर 2।</p>
`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "पंक्ति A, निर्णय-दर-निर्णय",
  },
  {
    kicker: '6.6', title: "पंक्ति B: अभ्यास, प्रयोग, संशोधन", sub: "दृश्य प्रमाण, और उसका वर्णन करने वाला लेखन",
    body: `
      <p class="lede">पंक्ति B आपका लेखन-प्रश्न 2 का उत्तर छवियों के साथ पढ़ती है। इसे दोनों तरह के प्रमाण चाहिए, और सर्वोच्च स्कोर के लिए हर एक को कुछ खास करना होता है।</p>
      ${rule('B')}
      ${desc('B')}
      <p>इस सीढ़ी का चढ़ाव देखें। 2 के लिए, अभ्यास, प्रयोग और संशोधन का दृश्य और लिखित प्रमाण जाँच से <i>संबंधित</i> होना चाहिए। 3 के लिए, छवियों को <i>विकास दर्शाना</i> होगा (${q(M.TERMS.development)}) और लेखन को <i>बताना</i> होगा कि जाँच किन तरीकों से विकसित हुई। जो लेखन चरण गिनाता है ("मैंने एक प्रिंट बनाया, फिर एक और") वह संबंधित है; जो लेखन बताता है कि हर परीक्षण ने क्या दिखाया और उसके कारण अगला काम कैसे बदला, वह विकास का वर्णन करता है।</p>
      <p>मज़बूत प्रक्रिया-छवियाँ विकास को दिखाई देने योग्य बनाती हैं: कृति के बगल में वह परीक्षण जिसने उसे बदला, या पहले और बाद।</p>
`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "पंक्ति B, निर्णय-दर-निर्णय",
  },
  {
    kicker: '6.6', title: "पंक्ति C और D: संश्लेषण और 2-D कौशल", sub: "केवल छवियों पर स्कोर",
    body: `
      <p class="lede">पंक्ति C और D का निर्णय दृश्य प्रमाण से होता है। पंक्ति C में लिखित प्रमाण का स्कोर नहीं होता, पर उत्तर पढ़ने से दृश्य संबंधों के प्रमाण की समझ बन सकती है।</p>
      <p><b>पंक्ति C: सामग्री, प्रक्रियाएँ और विचार।</b></p>
      ${rule('C')}
      <p><b>पंक्ति D: 2-D कौशल।</b> स्तर परिभाषित हैं: प्रारंभिक का अर्थ है ${M.LEVELS.rudimentary}; मध्यम, ${M.LEVELS.moderate}; अच्छा, ${M.LEVELS.good}; उन्नत, ${M.LEVELS.advanced}।</p>
      ${rule('D')}
      <p>पंक्ति D का तीसरा नियम वही है जिसकी योजना बनानी चाहिए: 3 के लिए <b>सभी कृतियों में अच्छे से उन्नत कौशलों का दायरा</b> चाहिए, केवल एक शानदार कृति नहीं। कमज़ोर कृतियों के बीच एक उन्नत कृति 2 पर रुक जाती है।</p>
      <p>2-D कौशल हैं तत्त्व (${M.ELEMENTS.join(', ')}) और सिद्धांत (${M.PRINCIPLES.join(', ')})। स्कोरिंग दिशानिर्देश जोड़ते हैं: ${q("स्वचालित छवि-निर्माण कौशल का प्रमाण नहीं है।")} मूल्यांकन के मानदंड सभी माध्यमों पर समान रूप से लागू होते हैं।</p>
`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "पंक्ति C और D",
  },
  {
    kicker: '6.6', title: "पंक्तियाँ कैसे जुड़ती हैं", sub: "स्वतंत्र पंक्तियाँ, भारित; प्रमाणों का बाहुल्य",
    body: `
      <p class="lede">${M.SI.images} छवियों का मूल्यांकन चार मानदंडों के आधार पर सामूहिक रूप से होता है, हर एक का स्कोर अलग से 1 से 3 पर।</p>
      <p>सामान्य स्कोरिंग टिप्पणियाँ: हर पंक्ति को रूब्रिक के मानदंडों, निर्णय-नियमों और <b>प्रमाणों के बाहुल्य (preponderance of evidence)</b> से स्वतंत्र रूप से स्कोर करें; स्कोर-बिंदु 1 से शुरू करें; पंक्तियों में स्कोर अलग हो सकते हैं। शब्दावली बाहुल्य को ${q(M.TERMS.preponderance)} के रूप में परिभाषित करती है। चित्र की काल्पनिक पंक्ति में, ${M.PREP.of} में से ${M.PREP.k} छवियाँ मानदंड दिखाती हैं: आधे से अधिक। एक शानदार छवि पूरी पंक्ति नहीं उठाती; और एक कमज़ोर छवि उसे डुबोती भी नहीं।</p>
      <p>खंड का स्कोर चार पंक्तियों के सापेक्ष भार से निकलता है:</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "जाँच", `${W.A}%`], ['B', "अभ्यास, प्रयोग और संशोधन", `${W.B}%`], ['C', "सामग्री, प्रक्रियाएँ और विचार (संश्लेषण)", `${W.C}%`], ['D', "2-D कौशल", `${W.D}%`]])}
      <p>पंक्ति B और C मिलकर खंड का ${W.B + W.C}% वहन करती हैं। चित्र अलग-अलग पैटर्न वाले तीन काल्पनिक पोर्टफ़ोलियो को बारी-बारी दिखाता है: पंक्तियाँ सचमुच स्वतंत्र हैं, इसलिए कोई पोर्टफ़ोलियो जाँच में 1 और संश्लेषण में 3 पा सकता है।</p>
      <p>हर खंड को कम से कम ${M.READERS} पाठक पढ़ते हैं। खंड के स्कोर मिलकर 1 से 5 का AP स्कोर कैसे बनाते हैं, यह अध्याय 7 में है।</p>
`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "चार पंक्तियाँ, भारित",
  },
  {
    kicker: '6.7', title: "लेखन और फ़ील्ड", sub: "850 अक्षरों के दो प्रश्न; हर छवि के पाँच फ़ील्ड",
    body: `
      <p class="lede">आप दो प्रश्नों के उत्तर देते हैं, हर एक अधिकतम ${M.SI.prompt} अक्षर, रिक्त स्थान सहित। वर्तनी, व्याकरण और विराम-चिह्नों का मूल्यांकन नहीं होता; प्रासंगिकता का होता है।</p>
      <p><b>प्रश्न 1</b> (पंक्ति A में स्कोर): ${q(M.PROMPTS[0])}</p>
      <p><b>प्रश्न 2</b> (पंक्ति B में स्कोर): ${q(M.PROMPTS[1])}</p>
      <p>सबसे सफल उत्तर छवियों से साफ़ तौर पर जुड़े होते हैं, प्रश्नों को सीधे और पूरी तरह संबोधित करते हैं, और अभ्यास, प्रयोग और संशोधन के माध्यम से जाँच-आधारित sustained investigation का प्रमाण देते हैं।</p>
      <p>हर छवि के लिए आप ये भी बताते हैं:</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} अक्षर, रिक्त स्थान सहित` : "प्रक्रिया या ब्योरे की छवियों के लिए N/A"]))}
      <p>प्रक्रियाओं के लिए यहाँ ${F('proc').max} अक्षर मिलते हैं, जबकि Selected Works में ${M.SW_PROC}: हर छवि के पीछे के परीक्षणों और बदलावों को नाम देने की जगह।</p>
      <p>प्रश्न 1 का एक काल्पनिक उत्तर, ${M.SAMPLE1_LEN} अक्षर: ${q(M.SAMPLE1)} यह एक प्रक्रिया का नाम लेता है जिसे एक विचार पर परखा गया, बताता है कि क्या खोजा गया, और कैसे शोध और एक AI चैट ने प्रश्नों को आकार दिया, छवियों को नहीं।</p>
`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "दो प्रश्न और पाँच फ़ील्ड",
  },
  {
    kicker: '6.8', title: "ईमानदारी, स्रोत और AI", sub: "Artistic Integrity Agreement और 2026-27 के AI नियम",
    body: `
      <p class="lede">जमा की गई सारी कृति आपकी अपनी मौलिक रचना होनी चाहिए। जमा करते समय आप प्रमाणित करते हैं: ${q(M.AFFIRM)}</p>
      <p><b>पहले से मौजूद कृतियाँ।</b> कोई भी प्रस्तुति जो किसी भी तरह की पहले से मौजूद तस्वीरों, छवियों या कृतियों का उपयोग करती है, उसे दोनों करना होगा:</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>स्रोत को छवि-संदर्भ फ़ील्ड में उद्धृत करें। <b>स्वचालित छवि-निर्माण</b> है ${q(M.TERMS.automated)} यह पहले से मौजूद स्रोत-सामग्री गिना जाता है, इसे उद्धृत और रूपांतरित करना होगा, और यह अंतिम कृति का मुख्य दृश्य घटक नहीं हो सकता।</p>
      <p><b>AI</b>, जैसा 2026-27 के स्कोरिंग दिशानिर्देश कहते हैं:</p>
      ${tbl(['allowed', "अनुमति नहीं"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>यदि जमा की गई अंतिम कलाकृति में जनरेटिव AI की छवि दिखती है, तो पाठक उसे प्रमाण के रूप में श्रेय नहीं देते और केवल विद्यार्थी द्वारा बनाए हिस्सों को स्कोर करते हैं। पहले से मौजूद कृतियों का उल्लेख न करना, अंतिम कलाकृति के लिए जनरेटिव AI का उपयोग करना, या किसी और के काम को अपना बताना College Board को स्कोर रद्द करने की ओर ले जा सकता है। एक ही कलाकृति एक से अधिक AP Art and Design पोर्टफ़ोलियो में जमा नहीं की जा सकती।</p>
`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "जहाँ AI की अनुमति है",
  },
  {
    kicker: '6.9', title: "वर्ष की योजना", sub: "पहली संभावनाओं से मई की समय-सीमा तक",
    body: `
      <p class="lede">AP Digital Portfolio ${M.OPENS} में खुलता है। समय-सीमा ${M.DEADLINE} है। इन दोनों के बीच एक वर्ष का रचना-कार्य है, और परीक्षणों तथा संशोधनों को गिनने पर ${M.SI.images} छवियाँ सुनने से कम लगती हैं।</p>
      <p>चित्र एक काल्पनिक योजना को महीने-दर-महीने बिछाता है:</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>वे आदतें जो हर पंक्ति में काम आती हैं:</p>
      <ul>
        <li><b>जाँच जल्दी लिखें, और उसे संशोधित करते रहें।</b> हर संस्करण पर तारीख़ डालें और लिखें कि उसे किसने बदला। वह रिकॉर्ड प्रश्न 1 का अधिकांश है।</li>
        <li><b>हर चरण की तस्वीर लें</b>, अच्छी रोशनी और फ़ोकस में, ताकि आप बाद में प्रक्रिया की छवियाँ चुन सकें, यह चाहने के बजाय कि काश वे होतीं।</li>
        <li><b>प्रयोग करते समय एक बार में एक चीज़ बदलें</b>, और लिखें कि हर परीक्षण ने क्या दिखाया। वह रिकॉर्ड प्रश्न 2 का अधिकांश है।</li>
        <li><b>रूब्रिक को साथ-साथ इस्तेमाल करें।</b> CED सुझाता है कि उसे पूरे साल निर्माणात्मक रूप से, सहपाठियों और शिक्षक के साथ समीक्षाओं में लागू करें।</li>
        <li><b>आख़िरी महीना चयन और क्रम-निर्धारण के लिए छोड़ें।</b> विकास को सबसे अच्छा दिखाने वाली ${M.SI.images} छवियाँ चुनें, उन्हें ऐसे क्रम में रखें जो उसे कहे, और सीमाओं के भीतर लिखें।</li>
      </ul>
`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "एक वर्ष, महीने-दर-महीने",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `पंक्ति ${row}, ${M.RULES[row].name}: ${M.RULES[row].steps.length} निर्णय, स्कोर-बिंदु 1 से पढ़े गए।`;
export const PLATES = {
  thread: { text: "जाँच: एक मार्गदर्शक प्रश्न जो पूरे खंड में, छवि-दर-छवि चलता है।", facts: s => [["दिखाई गई छवियाँ", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `स्कोर का ${M.SI.share}%`]] },
  works: { text: "तैयार कृतियाँ: हर प्रिंट घंटे की लाल चक्री पर पारभासी चादरों की परतें लगाता है (काल्पनिक)।", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "ऊँचाई × चौड़ाई × गहराई, इंच में"]] },
  process: { text: "प्रक्रिया की छवियाँ: अध्ययन और परीक्षण। तैयार कृतियों के समान मानदंड से मूल्यांकित।", facts: () => [["प्रक्रिया की छवियाँ", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "एक ब्योरा: नज़दीकी दृश्य, केवल तब जमा किया जाता है जब वह ऐसा प्रमाण दिखाए जो पूरी छवि नहीं दिखा सकती।", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "काल्पनिक कथन जो विद्यार्थी प्रश्न 1 के लिए लिख सकता है, एक बार में एक।", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "पंक्ति A का पहला निर्णय: क्या लिखित प्रमाण खोज और अन्वेषण का वर्णन करके किसी जाँच को पहचानता है?", facts: () => [["जाँच नहीं", "ऐसा प्रश्न या कथन जो केवल थीम या टॉपिक को पहचानता है"]] },
  inquiryTray: { text: "ऐसे कथन जो बताते हैं कि क्या खोजा और अन्वेषित किया जाएगा।", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "ऐसे कथन जो केवल एक विषय का नाम बताते हैं: थीम या टॉपिक। पंक्ति A 1 देती है।", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "जिस कथन का निर्णय हो रहा है।", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "थीम या टॉपिक"], ['why', st.why]]; } },
  questions: { text: "एक काल्पनिक जाँच के तीन संस्करण, हर एक रचना में मिली बातों से परिष्कृत।", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "संस्करणों के बीच की रचना: अभ्यास और प्रयोग जो प्रश्न का उत्तर देते हैं और उसे बदल देते हैं।", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "एक स्केचबुक: अनुभवों का दस्तावेज़ीकरण कलाकार के लिए संसाधन बन जाता है।", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "थंबनेल: त्वरित संभावनाएँ, हर एक उन्हीं हिस्सों की अलग व्यवस्था।", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "जो आगे बढ़ाई गई: बड़ी करके अध्ययन बनाई गई।", facts: () => [['pursued', '1']] },
  material: { text: `एक चुनी हुई सामग्री, ${M.MATERIAL.name}।`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "शोध: जानकारी खोजना या सत्यापित करना। अप्रत्यक्ष (कृति का अध्ययन) या प्रत्यक्ष (किसी से बात करना)।", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `अभ्यास: “${M.TERMS.practice}”।`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "रेखा स्थिर होती जाती है"]] },
  experiment: { text: `प्रयोग: “${M.TERMS.experimentation}”।`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `संशोधन: “${M.TERMS.revision}”।`, facts: () => [["पर आधारित", "कृति की वास्तविक और वांछित स्थितियाँ"]] },
  stages: { text: "प्रक्रिया-दस्तावेज़ीकरण: विकास का प्रमाण जो रचनाकार होना दर्शाने के लिए इस्तेमाल होता है।", facts: () => M.STAGES.slice(0, -1).map(x => [x, "आकार N/A"]) },
  final: { text: "वह तैयार कृति जिस तक चरण ले गए (काल्पनिक)।", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "ब्योरे की छवि: वह नज़दीकी दृश्य जहाँ तीन परतें एक-दूसरे को ढकती हैं।", facts: () => [['size', 'N/A']] },
  materials: { text: `सामग्री: ${M.MPI[0].def}।`, facts: () => [["सामग्री नहीं", "AI औज़ार (स्कोरिंग के उद्देश्य से)"]] },
  processes: { text: `प्रक्रियाएँ: ${M.MPI[1].def}।`, facts: () => [["फ़ील्ड की सीमा", `प्रति छवि ${F('proc').max} अक्षर`]] },
  ideas: { text: `विचार: ${M.MPI[2].def}।`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "संश्लेषण: तीनों का एक एकीकृत परिणाम में मेल।", facts: () => [["पंक्ति C", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["सब हाँ", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "स्कोर-बिंदु 1 से 3। पहला \"नहीं\" अपने बगल का स्कोर देता है।", facts: ruleFacts(r) }],
    [`token${r}`, { text: "नियमों से नीचे उतरता एक काल्पनिक पोर्टफ़ोलियो।", facts: ruleFacts(r) }],
  ])),
  weights: { text: "चार पंक्तियों का खंड-भार।", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "हर पंक्ति का स्कोर उसके अपने मानदंड पर, 1 से 3। पंक्तियों में स्कोर अलग हो सकते हैं।", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "बाहुल्य: प्रमाणों के आधे से अधिक।", facts: () => [["दिखाती है", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `दो प्रश्न, हर एक अधिकतम ${M.SI.prompt} अक्षर, रिक्त स्थान सहित।`, facts: () => [["प्रश्न 1", "पंक्ति A"], ["प्रश्न 2", "पंक्ति B"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "हर 15 छवि के लिए आप जो बताते हैं।", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "प्रक्रिया या ब्योरे के लिए N/A"]) },
  phases: { text: "कलात्मक प्रक्रिया, शोध से जमा की जाने वाली अंतिम कलाकृति तक।", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "जनरेटिव AI: शुरुआती चरणों में अनुमत; जमा की जाने वाली अंतिम कलाकृति में निषिद्ध।", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "गैर-जनरेटिव AI का उपयोग सभी चरणों में विद्यार्थी द्वारा बनाई छवियों को संपादित करने के लिए किया जा सकता है।", facts: () => [['allowed', "सभी चरण"]] },
  source: { text: "पहले से मौजूद छवि: पूरा श्रेय दिया गया, और विद्यार्थी के अपने अभ्यास, प्रयोग और संशोधन से स्पष्ट रूप से रूपांतरित।", facts: () => [['field', `छवि-संदर्भ, ${F('cite').max} अक्षर`]] },
  months: { text: "विद्यालय-वर्ष, अगस्त से मई।", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "महीने-दर-महीने बनाई गई छवियाँ (एक काल्पनिक योजना)।", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "2027 की जमा करने की समय-सीमा।", facts: () => [['deadline', M.DEADLINE]] },
};
