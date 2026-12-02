// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>क्रम</th><th>प्रश्न</th><th>रेटिंग</th><th>कुल</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>कृति</th><th>खुला भाग</th><th>जो प्रश्न उसने उठाया</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>परंपरा</th><th>कैसे बनती है</th><th>विद्यार्थी की कृति</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "जिज्ञासा और अन्वेषण", sub: "प्रश्न, प्रलेखन, संदर्भ और परंपराएँ",
    body: `<p class="lede">हर AP 3-D पोर्टफ़ोलियो किसी ऐसी चीज़ से शुरू होता है जिसके बारे में विद्यार्थी सोचता है। College Board इस सोच को <b>inquiry</b> (जिज्ञासा) कहता है, और उससे चलने वाली कृति को <b>sustained investigation</b>।</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED, AP Art and Design Rubric Terminology")}
      <p>आकृति एक काल्पनिक विद्यार्थी की जिज्ञासा की एक कड़ी दिखाती है। पहली कृति एक ठोस ब्लॉक और एक प्रश्न है: क्या हो अगर उसे खोल दिया जाए? हर उत्तर एक नया प्रश्न उठाता है, और हर नई कृति ब्लॉक को और खोलती है, उसके फलक के ${pc(M.removed(P[0].v))} से ${pc(M.removed(P[P.length - 1].v))} तक। लाल धागा जिज्ञासा है: वह हर कृति से गुज़रता है और उन्हें एक अन्वेषण में बाँधता है।</p>
      <p>यह अध्याय Big Idea 1, <b>Investigate materials, processes, and ideas</b> है, और Big Idea 2 की शुरुआत भी: अनुभव कैसे प्रलेखित प्रश्न बनते हैं; विषय जिज्ञासा क्यों नहीं है; प्रश्न कैसे बनाएँ और क्रमबद्ध करें; जिज्ञासा अभ्यास, प्रयोग और संशोधन को कैसे दिशा देती है; संदर्भ व्याख्या को कैसे आकार देता है; कृति को कला और डिज़ाइन की परंपराओं से कैसे जोड़ें; सामग्रियाँ, प्रक्रियाएँ और विचार कैसे चुनें; और प्रतिक्रिया से कृति का मूल्यांकन कैसे करें।</p>
      <p>इनमें से कुछ भी लिखित परीक्षा नहीं है। यह वही तरीका है जिससे Sustained Investigation (${M.SI.images} चित्र) बनता है, और उसके रूब्रिक की पंक्ति A, Inquiry, उस पर अंक देती है।</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "छह कृतियों में एक जिज्ञासा",
  },
  {
    kicker: '4.1', title: "अनुभव प्रश्न जगाते हैं", sub: "कलाकार जो बनाते हैं, उसके पीछे क्या, क्यों और कैसे है",
    body: `<p class="lede">अन्वेषण किसी भी रचना से पहले शुरू होता है: आपके साथ घटी किसी ऐसी चीज़ से जिसे इतने ध्यान से देखा गया कि उसके बारे में पूछा जा सके।</p>
      ${q("An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.", 'CED')}
      <p>आकृति में लाल रूप अनुभव है: ${M.EXPERIENCE}। उसे हाथ में लेने से ऐसे प्रश्न उठते हैं जिन पर एक मूर्तिकार काम कर सकता है: एक छेद भारी पत्थर को हल्का क्यों दिखाता है? क्या हो अगर ब्लॉक को जानबूझकर घिसकर खोला जाए? ऐसे ही प्रश्नों से शुरुआती आकृति की जिज्ञासा की कड़ी शुरू हुई।</p>
      <ul>
        <li><b>वास्तविक परिवेश</b>: एक सैर, रोज़ गुज़रने वाली इमारत, रसोई का कोई औज़ार, आपकी दादी का कपड़ा तह करने का तरीका।</li>
        <li><b>कल्पना</b>: कोई जीव, कोई ऐसी जगह जो हो नहीं सकती, कोई अमूर्त विचार जैसे वज़न या अभाव।</li>
        <li><b>संवाद</b>: बातचीत, कहानी, संदेश, समालोचना।</li>
        <li><b>शोध</b>: पढ़ना, संग्रहालय की यात्रा, किसी दूसरे क्षेत्र के विशेषज्ञ से बात करना।</li>
      </ul>
      <p>CED स्रोत के बारे में स्पष्ट है: विद्यार्थियों को ‘should formulate their inquiry based on their own experiences and ideas.’ प्रॉम्प्टों की सूची से उधार ली गई जिज्ञासा के पीछे कोई अनुभव नहीं होता, और यह अक्सर दिख जाता है।</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "एक अनुभव",
  },
  {
    kicker: '4.2', title: "डॉक्यूमेंटेशन", sub: "जानकारी दर्ज करना, ताकि वह संसाधन बने",
    body: `<p class="lede">जिस अनुभव को आप दर्ज नहीं करते, वह फीका पड़ जाता है। उसका प्रलेखन उसे ऐसी सामग्री बनाता है जिस पर आप लौट सकें, जिसकी तुलना कर सकें और जिस पर आगे बना सकें।</p>
      ${q("Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.", 'CED')}
      <p>आकृति में पत्थर का ${M.FORMATS.length} तरीकों से, एक के बाद एक (नीले में) प्रलेखन होता है: ${M.FORMATS.join(', ')}। फिर रिकॉर्ड एक ढेर में जमा हो जाते हैं। CED हर तरह के प्रलेखन के लिए एक ही पंक्ति दोहराता है: वह ‘becomes a resource for the artist/designer’, और ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>3-D के विद्यार्थी के लिए यह व्यावहारिक है: मिट्टी का एक त्वरित मॉडल रूप को रेखाचित्र से बेहतर दर्ज करता है; पत्थर को तीन ओर से खींची तस्वीर उसकी गहराई दर्ज करती है; घिसी सतह का नमूना उसकी बनावट दर्ज करता है। प्रक्रिया का प्रलेखन ${M.SI.images} Sustained Investigation चित्रों में शामिल हो सकता है।</p>
      <p>उसी सीखने के उद्देश्य से तीन और शब्द:</p>
      ${q("Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).", 'CED')}
      ${q("Interpretation is understanding based on personal experiences and perspectives.", 'CED')}
      ${q("Feedback is information about how someone responds to a work of art or design.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "इसे दर्ज करने के छह तरीके",
  },
  {
    kicker: "SI", title: "एक जिज्ञासा, विषय नहीं", sub: "पंक्ति A का पहला निर्णय-नियम",
    body: `<p class="lede">पंक्ति A खोने का सबसे आम तरीका है खोज को दिशा देने वाला प्रश्न पूछने के बजाय कोई विषय बता देना।</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Sustained Investigation rubric, row A, decision rules")}
      <p>यदि उत्तर नहीं है, तो पंक्ति A में 1 अंक मिलता है, कृति चाहे जैसी दिखे। रूब्रिक के शब्द रेखा को साफ़ करते हैं: <b>theme</b> ‘${M.TERMS.theme}’ है; <b>exploration</b> ‘${M.TERMS.exploration}’ है।</p>
      <p>आकृति में (दोनों पंक्तियाँ काल्पनिक), नीली पंक्ति एक विषय है, ‘${M.THEME.name}’: ${M.THEME.works.join(', ')}। हर एक संतुलन के बारे में है, पर कोई भी पिछली से नहीं निकलती; आप उन्हें फेंट सकते हैं। लाल पंक्ति एक जिज्ञासा है: ‘${M.INQ.q}’ हर कृति उसका उत्तर कम पर खड़े होकर देती है, अपने आधार के ${pc(M.INQ.contact[0])} से ${pc(M.INQ.contact[M.INQ.contact.length - 1])} तक, और हर एक पिछली से ज़्यादा झुकी है। क्रम मायने रखता है, क्योंकि हर कृति वह है जो विद्यार्थी ने पिछली से सीखा।</p>
      <ul>
        <li>विषय: ‘My investigation is about nature.’ जिज्ञासा: ‘How can a form built from leaves keep its shape as they dry?’</li>
        <li>विषय: ‘Identity.’ जिज्ञासा: ‘What if a portrait were made only of objects a person carries every day?’</li>
      </ul>
      <p>पंक्ति A का पहला प्रॉम्प्ट, शब्दशः (अधिकतम ${M.SI.prompt} अक्षर, रिक्त स्थानों सहित):</p>
      ${q(M.PROMPT1, "Sustained Investigation, writing prompt 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "एक विषय, और एक जिज्ञासा",
  },
  {
    kicker: '4.4', title: "प्रश्न बनाना और क्रमबद्ध करना", sub: "क्या हो अगर, कैसे, क्यों: और किसमें खोजने को सबसे ज़्यादा है",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "प्रश्न, समूहित और क्रमबद्ध",
  },
  {
    kicker: '4.5', title: "जिज्ञासा अन्वेषण को कैसे दिशा देती है", sub: "प्रश्न, अभ्यास, प्रयोग, संशोधन, सीख",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.", 'CED')}
      ${q("Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "जिज्ञासा आगे ले जाती है, चक्कर दर चक्कर",
  },
  {
    kicker: '4.6', title: "प्रश्न निखारे जाते हैं", sub: "हर कृति एक प्रश्न का उत्तर देती है और अगला पूछती है",
    body: `<p class="lede">जिज्ञासा शुरुआत में बनती है, पर स्थिर नहीं रहती: अन्वेषण उसे बदलता है।</p>
      ${q("Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.", 'CED')}
      <p>CED के पोर्टफ़ोलियो पृष्ठ भी यही कहते हैं: जिज्ञासा ‘is typically formulated at the beginning of portfolio development’ और ‘further developed by students throughout the sustained investigation.’</p>
      <p>शुरुआती आकृति की छह कृतियाँ (काल्पनिक), हर ब्लॉक के कितने फलक को खोला गया और हर एक ने कौन-सा प्रश्न पीछे छोड़ा:</p>
      ${pathTable}
      <p>अंतिम स्तंभ ऊपर से नीचे पढ़ें: पहला प्रश्न एक वस्तु (ब्लॉक) के बारे में है, अंतिम एक संबंध (ढाँचा और रिक्त स्थान) के बारे में। यही बदलाव अन्वेषण की खोज है, और प्रॉम्प्ट 1 यही वर्णन करने को कहता है: आपने जिज्ञासा को कैसे विकसित और परिष्कृत किया। आकृति में, कृतियों के ऊपर का प्रश्न हर कृति के उठने पर बदलता है।</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "प्रश्न निखारे गए, कृति दर कृति",
  },
  {
    kicker: '4.7', title: "संदर्भ", sub: "कब, कहाँ, कैसे, क्यों और किसके द्वारा",
    body: `<p class="lede">मूर्ति कभी अकेली नहीं देखी जाती। वह कहाँ खड़ी है, कितनी बड़ी है, और किसने किसके लिए बनाई, ये सब उसका अर्थ बदलते हैं।</p>
      ${q("संदर्भ वह जानकारी है कि कृति कब, कहाँ, कैसे, क्यों और किसके द्वारा बनाई और देखी गई। संदर्भ प्रभावित करता है कि रचनाकार और दर्शक कृति की व्याख्या कैसे करते हैं।", 'CED')}
      <p>आकृति में (काल्पनिक), वही मेहराब (लाल) दो बार देखा जाता है। गैलरी में चबूतरे पर, छोटा, वह ‘${M.CTX[0].reads[0]}’ या ‘${M.CTX[0].reads[1]}’ पढ़ा जाता है। बाहर ${M.CTX[1].scale} गुना आकार में, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, वह ‘${M.CTX[1].reads[0]}’ बन जाता है: एक दर्शक उसमें से गुज़रता है। रूप के बारे में कुछ नहीं बदला; संदर्भ (नीला) बदला।</p>
      <ul>
        <li><b>कब</b> और <b>कहाँ</b>: वर्ष, बनाने की जगह और दिखाने की जगह।</li>
        <li><b>कैसे</b>: सामग्रियाँ और प्रक्रियाएँ, और उनसे बनने वाला पैमाना और परिवेश।</li>
        <li><b>क्यों</b> और <b>किसके द्वारा</b>: रचनाकार का उद्देश्य, और वह किसके लिए बनी।</li>
      </ul>
      <p>3-D कृति के लिए संदर्भ में उसके चारों ओर का स्थान शामिल है: चबूतरा कृति को अलग करके देखने के लिए रखता है; फ़र्श या ज़मीन उसे दर्शकों के बीच रखती है।</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "एक कृति, दो संदर्भ",
  },
  {
    kicker: '4.8', title: "दर्शक और व्याख्या", sub: "लोग कृति में क्या लाते हैं, और यह कैसे पता करें",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "दर्शक क्या लाते हैं",
  },
  {
    kicker: '4.9', title: "कला और डिज़ाइन की परंपराएँ", sub: "तुलना करना, फिर अपनाना या चुनौती देना",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "अपनाना, या चुनौती देना",
  },
  {
    kicker: '4.10', title: "सामग्रियाँ, प्रक्रियाएँ और विचार चुनना", sub: "निहित और व्याख्यायित; एक चुनाव अगले तक ले जाता है",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "एक चुनाव, और उससे उठते प्रश्न",
  },
  {
    kicker: '4.11', title: "मूल्यांकन, समालोचना और प्रतिक्रिया", sub: "घटक, जुड़ाव और दृश्य प्रमाण",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "जुड़ावों का मूल्यांकन",
  },
  {
    kicker: '4.12', title: "जिज्ञासा और अन्वेषण, संक्षेप में", sub: "समय के साथ जिज्ञासा पर आधारित गहन अध्ययन",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "पूरा अन्वेषण",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "एक पंक्ति में छह चबूतरे: कृतियों का क्रम ही अन्वेषण का क्रम है।", facts: () => [['works', `${P.length}`]] },
  works: { text: "छह काल्पनिक कृतियाँ, हर एक चौकोर छिद्र वाला ब्लॉक; हर छिद्र पिछले से चौड़ा है।", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["उसका प्रश्न", P[k].q]]; } },
  thread: { text: "जिज्ञासा: प्रश्न पूछने की सोची-समझी प्रक्रिया जो समय के साथ खोज और अन्वेषण को दिशा देती है। वह हर कृति से गुज़रती है।", facts: s => [["अभी पूछा जा रहा है", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "एक कार्य-मेज़: जहाँ किसी अनुभव के रिकॉर्ड रखे और दोबारा देखे जाते हैं।", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "परिवेश, कल्पना, संवाद, शोध"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "चार चबूतरों की दो पंक्तियाँ: पीछे एक विषय, सामने एक जिज्ञासा।", facts: () => [["हर पंक्ति में कृतियाँ", '4']] },
  themerow: { text: `एक विषय: ‘${M.THEME.name}’। एक ही विषय पर चार कृतियाँ, बिना किसी ज़रूरी क्रम के। अकेला विषय जिज्ञासा नहीं है।`, facts: () => [['works', M.THEME.works.join(', ')], ["पंक्ति A", "कोई जिज्ञासा पहचानी न जाए तो 1 अंक"]] },
  inquiryrow: { text: `एक जिज्ञासा: ‘${M.INQ.q}’ हर कृति उसका उत्तर अपने आधार के कम हिस्से को छुआकर देती है, और ज़्यादा झुकती है।`, facts: () => [["संपर्क में आधार", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "जहाँ प्रश्न छाँटे जाते हैं।", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "खोज की संभावना के लिए सबसे ऊँचा क्रम पाने वाला प्रश्न: वह अन्वेषण को दिशा देता है।", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "हर स्तंभ तीन सहपाठियों की रेटिंग का योग है: प्रश्न की खोज की संभावना।", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["चक्कर", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "कृति, हर चक्कर के साथ बदलती हुई: दिखाई देता बदलाव ही रूब्रिक के लिए जिज्ञासा के दिशा देने का तरीका है।", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "जिज्ञासा, अन्वेषण को पड़ाव से पड़ाव ले जाती हुई।", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "हर पड़ाव पर छोड़ा गया एक रिकॉर्ड: प्रलेखन कलाकार के लिए संसाधन बनता है।", facts: () => [["प्रति चक्कर", `${M.STATIONS.length}`]] },
  context: { text: "संदर्भ: कृति कब, कहाँ, कैसे, क्यों और किसके द्वारा बनाई और देखी गई।", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "एक काल्पनिक मेहराब, अपरिवर्तित: केवल उसका परिवेश और आकार अलग हैं।", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "रूप बनाने की चार सामान्य परंपराएँ, जिन्हें कई संस्कृतियों और कालों ने अपनाया।", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "एक काल्पनिक विद्यार्थी की कृति: तीन छड़ों पर अलग-अलग थमी खुली कुंडलियाँ, ताकि भीतर का स्थान रूप का हिस्सा हो।", facts: () => [['built', "छल्ला दर छल्ला, कुछ हटाया नहीं गया"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "तीन पंक्तियों में सजी एक स्टूडियो मेज़: सामग्रियाँ, प्रक्रियाएँ और विचार।", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "सामग्रियों के नमूने। हर एक के निहित गुण हैं (देखे जा सकने वाले, भौतिक) और व्याख्यायित गुण (संदर्भ से तय)।", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "प्रक्रियाएँ: कृति बनाने में प्रयुक्त क्रियाएँ और निर्णय।", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "विचार: कृति बनाने में प्रयुक्त अवधारणाएँ, जो दृश्य रूप में या लिखित में स्पष्ट होती हैं।", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "एक सामग्री जो प्रश्न उठाती है: उसका उपयोग कैसे हो सकता है (प्रक्रिया)? वह क्या दर्शाती है (विचार)?", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "एक काल्पनिक कृति: एक पट्टी, एक खड़ा हिस्सा, और एक छल्ला जो शुरू में उनसे अलग तैरता है।", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "खड़े हिस्से पर टिका" : "अलग तैरता"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "घटकों के बीच के संबंध। कमज़ोर संबंध को मज़बूत करने से कृति संश्लेषण की ओर बढ़ती है।", facts: s => [['pairs', `${M.LINKS}`], ["कमज़ोर वाला", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "विचार और सामग्री"]] },
};
