// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "Atlas के लिए लिखा गया") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "Atlas के लिए लिखा गया प्रश्न 2 का प्रॉम्प्ट")}<p>अपने उत्तर में आपको निम्नलिखित करना चाहिए:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "भाषा-शैली विश्लेषण निबंध", sub: "प्रश्न 2: लेखक क्या करता है, और क्यों",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "एक चयन, और वह किसलिए है",
  },
  {
    kicker: "Q2 · प्रॉम्प्ट", title: "प्रॉम्प्ट", sub: "स्थिर शब्दावली, और उससे पहले की पंक्ति",
    body: `
      <p class="lede">प्रश्न 2 का हर प्रॉम्प्ट वही शब्द इस्तेमाल करता है। केवल कोष्ठक वाले भाग हर साल बदलते हैं।</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "स्थिर प्रॉम्प्ट शब्दावली, AP English Language CED")}
      <p>इसके नीचे पाँच कार्य आते हैं, जो हर साल वही रहते हैं:</p>
      ${tasks}
      <p>“Read the passage carefully” से पहले की पंक्ति <b>पृष्ठभूमि</b> है: एक-दो वाक्य कि गद्यांश किसने लिखा, कब, किसके लिए, और किस अवसर पर। इसे साक्ष्य मानें। यह गद्यांश का एक शब्द पढ़ने से पहले ही आपको रेटोरिकल स्थिति थमा देती है, और आपसे उसका उपयोग करने की अपेक्षा की जाती है। इस अध्याय के गद्यांश के लिए एक प्रॉम्प्ट यह है:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "Atlas के लिए लिखा गया प्रश्न 2 का प्रॉम्प्ट")}
      ${tbl(["पृष्ठभूमि से", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>कार्य-वाक्य का अंत भी ध्यान से पढ़ें। “To convey his message about the crisis” बताता है कि हर चयन को किससे जोड़ना है। कुछ प्रॉम्प्ट संदेश को सीधे नाम दे देते हैं, जैसे CED का नमूना: “to convey her message that perseverance can make a difference.” जो थीसिस केवल इसी वाक्यांश को दोहराती है, वह प्रश्न को दोहराती है। आपकी थीसिस को बताना होगा कि लेखक वहाँ तक कैसे पहुँचता है।</p>
      <p>${pace} मिनट बिताने का एक तरीका:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>आकृति पृष्ठभूमि वाली पंक्ति को लाल रंग से जलाती है। उसके चार तथ्य एक-एक करके कार्ड से उठते हैं और रेटोरिकल स्थिति के पटल पर आ बैठते हैं।</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "पृष्ठभूमि वाली पंक्ति, साक्ष्य के रूप में पढ़ी गई",
  },
  {
    kicker: "Q2 · रेटोरिकल स्थिति", title: "स्थिति के लिए पढ़ना", sub: "प्रेरक घटना (exigence), श्रोता-वर्ग, उद्देश्य, संदर्भ",
    body: `
      <p class="lede">चयन खोजने से पहले, गद्यांश को एक बार उसकी स्थिति के लिए पढ़ें। किसी चयन को केवल उसी के सामने समझाया जा सकता है।</p>
      <p>किसी पाठ की <b>रेटोरिकल स्थिति</b> उसकी प्रेरक घटना (exigence), उद्देश्य, श्रोता-वर्ग, लेखक, संदर्भ और संदेश, सब मिलाकर होती है।</p>
      <ul>
        <li><b>प्रेरक घटना (exigence)</b> वह है जो लेखक को लिखने के लिए प्रेरित करती है, और अभी लिखने के लिए।</li>
        <li><b>उद्देश्य</b> वह है जो लेखक पाना चाहता है। एक पाठ के एक से अधिक उद्देश्य हो सकते हैं।</li>
        <li><b>श्रोता-वर्ग</b> के साझा और व्यक्तिगत विश्वास, मूल्य, ज़रूरतें और पृष्ठभूमियाँ होती हैं।</li>
        <li><b>संदर्भ</b> समय, स्थान और अवसर है।</li>
      </ul>
      ${tbl(['', "Roosevelt, 1933"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>उद्देश्य को केवल प्रॉम्प्ट में नहीं, गद्यांश में भी खोजें। Roosevelt उसे दो बार बताते हैं। वे “convinced that you will again give that support to leadership” हैं (वाक्य 7), और वे अंत करते हैं: “This Nation asks for action, and action now” (वाक्य ${SENT.length})। बीच की हर बात को उसी अनुरोध की तैयारी के रूप में पढ़ा जा सकता है।</p>
      <p>फिर पूछें कि यह श्रोता-वर्ग क्या मानता है, किससे डरता है और उसे क्या चाहिए। लेखक इसी तस्वीर को ध्यान में रखकर चयन करते हैं। Roosevelt के श्रोता अपनी बचत और नौकरियाँ खो चुके थे, बैंकों पर अविश्वास करते थे, और पहले भी नेताओं से सुधार के वादे सुन चुके थे। आशा स्वीकार करने से पहले उन्हें ईमानदारी चाहिए थी। श्रोता-वर्ग के बारे में यही एक वाक्य गद्यांश के लगभग हर चयन को समझा देगा।</p>
      <p>आकृति में प्रेरक घटना संदर्भ की ज़मीन से लाल रंग में उठती है। लेखक एक संदेश के साथ उत्तर देता है, और जब वह श्रोता-वर्ग तक पहुँचता है तो उनके ऊपर उद्देश्य नीले रंग में प्रकट होता है।</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "कौन, किससे, अभी क्यों",
  },
  {
    kicker: "Q2 · चयन", title: "अलंकार नहीं, चयन", sub: "नाम लें कि लेखक क्या करता है, और क्यों",
    body: `
      <p class="lede"><b>रेटोरिकल चयन</b> वह हर निर्णय है जो लेखक श्रोता-वर्ग तक पहुँचने के लिए लेता है: क्या शामिल करना है, किस क्रम में, किन शब्दों में, और किस प्रकार के वाक्य में। आपका निबंध बताता है कि लेखक क्या करता है, और क्यों।</p>
      <ul>
        <li><b>साक्ष्य और उदाहरण</b>: तथ्य, किस्से, ब्योरों की सूची, किसी ऐसे पाठ का संकेत जिसे श्रोता-वर्ग जानता है।</li>
        <li><b>तुलनाएँ</b>: उपमाएँ, रूपक, सादृश्य और किस्से, जो तभी काम करते हैं जब श्रोता-वर्ग उन्हें साझा करे और समझे।</li>
        <li><b>शब्द-चयन और वाक्य-रचना</b>: शब्दों का चुनाव और वाक्य की संरचना, जो तय करते हैं कि श्रोता-वर्ग लेखक को कैसे देखता है।</li>
        <li><b>विकास की विधियाँ</b>: वर्णन, कारण और प्रभाव, तुलना और अंतर, परिभाषा, चित्रण।</li>
        <li><b>व्यवस्था</b>: क्या पहले आता है, क्या रोका जाता है, गद्यांश कहाँ मुड़ता है।</li>
      </ul>
      <p>आम गलती है अलंकार-शिकार (device hunting): “Roosevelt uses anaphora, metaphor and pathos.” केवल नाम लगा देना कुछ नहीं समझाता। रूब्रिक में 1-अंक वाले निबंध का वर्णन वह है जो “rhetorical choices with little or no explanation” का ज़िक्र करे। अलंकार का नाम पता हो तो लिखें, पर अपना वाक्य ऐसी क्रिया पर बनाएँ जो बताए कि लेखक क्या करता है।</p>
      ${tbl(['sentence', 'Roosevelt…', "एक लेबल, अगर आप चाहें", "यह क्यों काम करता है"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>चयनों का वर्णन करने वाली क्रियाएँ: concedes, catalogs, contrasts, redefines, blames, alludes, delays, repeats, praises, mocks, warns, invites। इनमें से हर एक सीधे एक “क्यों” तक ले जाती है।</p>
      <p>आकृति पाँचों चयनों को बारी-बारी से चलाती है। हर हाइलाइट एक लाल टैग उठाता है जो बताता है कि Roosevelt क्या करते हैं, और नीले धागे उसे उनके उद्देश्य और श्रोताओं से जोड़ते हैं।</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "पाँच चयन, एक-एक करके",
  },
  {
    kicker: "Q2 · रूब्रिक पंक्ति A", title: "चयनों का विश्लेषण करने वाली थीसिस", sub: "पंक्ति A: एक अंक, और उसे क्या दिलाता है",
    body: `
      <p class="lede">पंक्ति A एक अंक की है, उस उत्तर के लिए जो “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>रूब्रिक के निर्णय-नियम कहते हैं कि थीसिस को अंक नहीं मिलता यदि वह:</p>
      <ul>
        <li>केवल प्रॉम्प्ट को दोहराती है;</li>
        <li>लेखक के रेटोरिकल चयनों को संबोधित नहीं करती;</li>
        <li>गद्यांश का वर्णन करती या उसे दोहराती है, बजाय ऐसा दावा करने के जिसके बचाव की ज़रूरत हो।</li>
      </ul>
      <p>और बाकी सब पर वह उदार है। थीसिस एक वाक्य से अधिक की हो सकती है, यदि वाक्य पास-पास हों। वह निबंध में कहीं भी आ सकती है। उसका बचाव-योग्य होना ज़रूरी है: गद्यांश में कम से कम कुछ साक्ष्य होना चाहिए जो उसका समर्थन कर सके। उसे निबंध की संरचना का पूर्वावलोकन देना या उसके बिंदु गिनाना ज़रूरी नहीं है, और शेष निबंध उसका अच्छी तरह समर्थन न भी करे, तब भी उसे अंक मिल जाता है।</p>
      ${tbl(["थीसिस (Atlas के लिए लिखी गई)", "पंक्ति A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0: श्रेणियों का नाम लेती है, पर यह नहीं कि Roosevelt क्या करते हैं या क्यों"]])}
      <p>अंक दिलाने वाली थीसिस तीन काम करती है: वह बताती है कि लेखक क्या करता है (नुकसान स्वीकारता है, फिर दोष हटाता है), वह उन चयनों का उद्देश्य बताती है (भरोसा, फिर समर्थन), और वह श्रोता-वर्ग का नाम लेती है (एक डरा हुआ राष्ट्र)। एक व्यावहारिक ढाँचा: <i>[क्या करके], [लेखक] [किसके साथ] [क्या हासिल करता है]।</i></p>
      <p>आकृति में थीसिस को दो खंभों पर टिकना होता है, एक चयन और एक उद्देश्य। प्रश्न को दोहराने वाली किसी पर नहीं टिकती और गिर जाती है। सार देने वाली केवल उद्देश्य तक पहुँचती है और झुक जाती है। विश्लेषणात्मक थीसिस दोनों को पाटती है और खड़ी रहती है।</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "थीसिस एक चयन और एक उद्देश्य पर टिकती है",
  },
  {
    kicker: "Q2 · संगठन", title: "निबंध को संगठित करना", sub: "गद्यांश की गति के अनुसार, या चयन के अनुसार",
    body: `
      <p class="lede">दो योजनाएँ अच्छी तरह काम करती हैं। अपना पहला मुख्य अनुच्छेद लिखने से पहले एक चुन लें।</p>
      <p><b>गद्यांश की गति के अनुसार।</b> गद्यांश का क्रम पकड़कर चलें, हर चरण के लिए एक मुख्य अनुच्छेद, और समझाएँ कि हर कदम अगले की तैयारी कैसे करता है। Roosevelt का गद्यांश पाँच चरणों में चलता है:</p>
      ${tbl(['sentences', "Roosevelt"], MOVES.map(m => [range(m), m.name]))}
      <p>यह योजना तर्क-क्रम को दिखाई देने वाला बनाती है, क्योंकि निबंध का क्रम गद्यांश के अपने क्रम का प्रतिबिंब होता है। संक्रमण लगभग खुद लिख जाते हैं: “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>चयन के अनुसार।</b> हर अनुच्छेद को एक चयन दें और पूरे गद्यांश से उसके उदाहरण जुटाएँ: ${BODIES.choice.map(b => `${b.name} (वाक्य ${b.s.join(', ')})`).join('; ')}। रूब्रिक इसकी अनुमति देता है; उत्तर “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message” का पता लगा सकता है। जोखिम यह है कि अलंकारों की सूची बन जाए जिनके बीच कोई तर्क-क्रम न हो। हर अनुच्छेद का अंत उसके चयन को अगले से जोड़कर करें।</p>
      <p>दोनों में से जो भी हो, हर मुख्य अनुच्छेद किसी चयन के बारे में दावा करता है, उसे साक्ष्य से समर्थन देता है, और विवेचन से समझाता है। संक्रमणों से दिखाएँ कि एक दावा अगले तक कैसे ले जाता है, केवल यह नहीं कि वह अगला आता है: “Secondly” के बजाय “Having shown…”, “Only then…”, “That trust lets him…”।</p>
      <p>आकृति तीन मुख्य अनुच्छेदों को उन वाक्यों से जोड़ती है जिन्हें वे उद्धृत करते हैं। गति के अनुसार संगठित करने पर धागे क्रम से चलते हैं। चयन के अनुसार संगठित करने पर वे पूरे गद्यांश में फैल जाते हैं।</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "तीन अनुच्छेदों के लिए दो योजनाएँ",
  },
  {
    kicker: "Q2 · साक्ष्य", title: "साक्ष्य: छोटे, समाहित उद्धरण", sub: "एक दावा, और वे शब्द जो उसे सिद्ध करते हैं",
    body: `
      <p class="lede">प्रश्न 2 में आपका साक्ष्य गद्यांश के अपने शब्द हैं। संक्षिप्त उद्धरण दें और हर उद्धरण को अपने वाक्य में बुन लें।</p>
      <ul>
        <li><b>वे शब्द उद्धृत करें जो चयन को वहन करते हैं</b>: कुछ शब्द, एक वाक्यांश, अधिक से अधिक एक उपवाक्य। लंबे उद्धरण विवेचन को जगह नहीं देते, और अंक विवेचन में हैं।</li>
        <li>उद्धरण को <b>समाहित करें</b> ताकि वह आपके वाक्य के व्याकरण का हिस्सा बने, जैसे लेखक स्रोत-सामग्री को अपने विचारों में पिरोते हैं।</li>
        <li><b>ठीक वैसा ही उद्धृत करें।</b> जो शब्द छोड़ें उन्हें दीर्घवृत्त ( … ) से चिह्नित करें और जो बदलें उन्हें कोष्ठक [ ] से।</li>
        <li>अगर पाठक के काम आए तो <b>बताएँ कि कहाँ</b>: “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "a dropped quotation (written for Atlas)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "an embedded quotation (written for Atlas)")}
      <p>पहला वाक्य उद्धरण पर रुक जाता है और एक लेबल जोड़ देता है। दूसरा ${M.EMBED_WORDS} शब्द चुनता है, वाक्य को अपना रखता है, और पहले से ही आधा विवेचन बन चुका है।</p>
      <p>विशिष्ट साक्ष्य वह है जिसके शब्दों का महत्व हो। रूब्रिक के 3- और 4-अंक वाले निबंध “focus on the importance of specific words and details from the passage.” पूरा अनुच्छेद नहीं, “withered leaves” या “money changers” उद्धृत करें, और फिर बताएँ कि वही शब्द क्यों।</p>
      <p>आकृति में एक छोटा लाल उद्धरण आपके वाक्य के खाली स्थान में गिरता है और शब्द उसके चारों ओर बंद हो जाते हैं। एक लंबा उद्धरण वाक्य के बगल में उतरकर उसे रोक देता है।</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "आपके वाक्य के भीतर एक उद्धरण",
  },
  {
    kicker: "Q2 · विवेचन", title: "Commentary (टिप्पणी-विश्लेषण)", sub: "चयन, प्रभाव, उद्देश्य, श्रोता-वर्ग",
    body: `
      <p class="lede"><b>विवेचन (commentary)</b> आपका तर्क है: वह समझाता है कि साक्ष्य का कोई अंश आपके दावे का समर्थन कैसे करता है, और आपके तर्क-क्रम के लिए क्यों मायने रखता है। रेटोरिकल विश्लेषण में यह तर्क चार कड़ियों में चलता है।</p>
      ${tbl(['link', 'ask', "Roosevelt"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>साथ रखने पर कड़ियाँ विश्लेषण का एक वाक्य बनाती हैं (Atlas के लिए लिखा गया):</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>कमज़ोर विवेचन पहली कड़ी पर रुक जाता है:</p>
      <ul>
        <li>“This shows that things were bad.” यह उद्धरण को दूसरे शब्दों में दोहराता है।</li>
        <li>“This appeals to pathos.” यह प्रभाव को नाम देता है, पर यह नहीं बताता कि कौन-सी भावना, किसमें, किस उद्देश्य से।</li>
        <li>“This makes the reader want to keep reading.” यह अब तक लिखे हर पाठ पर फिट होता है।</li>
      </ul>
      <p>तर्क को वहन करने वाले शब्द: <i>so that, because, which lets him, by …ing, in order to, only after</i>। अगर आपका कोई वाक्य किसी दूसरे गद्यांश के निबंध में भी रखा जा सके, तो वह अभी इस गद्यांश पर विवेचन नहीं है।</p>
      <p>आकृति में एक नीला धागा चयन से उसके प्रभाव तक, फिर उद्देश्य तक, और फिर श्रोताओं तक खिंचता है। धागे के पहुँचते ही हर पड़ाव अपना प्रश्न पूछता है।</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "विवेचन की चार कड़ियाँ",
  },
  {
    kicker: "Q2 · रूब्रिक पंक्ति B", title: "पंक्ति B: साक्ष्य और विवेचन", sub: "चार अंक, एक अनुच्छेद जो स्तर-दर-स्तर सुधरता है",
    body: `
      <p class="lede">पंक्ति B अधिकतम ${ROWS[1].max} अंक की है, रूब्रिक में सबसे अधिक। यह पूरे निबंध को अंक देती है; यहाँ एक अनुच्छेद उसकी जगह है, जिसे स्तरों के ऊपर की ओर दोबारा लिखा गया है (सब Atlas के लिए लिखे गए)।</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "thesis को दोहराता है, दी गई जानकारी दोहराता है, या अप्रासंगिक है", ''], ['1', "अधिकतर सामान्य", "साक्ष्य का सार देता है; यह नहीं समझाता कि वह तर्क का समर्थन कैसे करता है"], ['2', "कुछ विशिष्ट, प्रासंगिक प्रमाण", "कुछ समझाता है, पर कोई तर्क-क्रम नहीं, या दोषपूर्ण"], ['3', "line of reasoning के सभी दावों के लिए विशिष्ट प्रमाण", "कुछ समझाता है; समझाता है कि कम से कम एक चयन उद्देश्य में कैसे योगदान देता है"], ['4', "line of reasoning के सभी दावों के लिए विशिष्ट प्रमाण", "लगातार समझाता है; समझाता है कि कई चयन उद्देश्य में कैसे योगदान देते हैं"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}: कोई साक्ष्य नहीं, कोई चयन नहीं`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: सार और एक लेबल; साक्ष्य सामान्य है`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: विशिष्ट उद्धरण, पर “pathos” और “emotional” बहुत कम समझाते हैं`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: एक चयन उद्देश्य से जुड़ा, एक तर्क-क्रम में`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: चयन अपने ब्योरों और क्रम के ज़रिए समझाया गया, और अगले दावे से जुड़ा`)}
      <p>रूब्रिक के दो नोट। जिस लेखन में व्याकरण या वर्तनी की ऐसी गलतियाँ हों जो संप्रेषण में बाधा डालें, वह चौथा अंक नहीं पा सकता। और चौथे अंक के लिए कई चयन चाहिए, पर वे एक ही चयन के कई उदाहरण हो सकते हैं, यदि हर एक उद्देश्य में कुछ जोड़ता हो।</p>
      <p>आकृति अनुच्छेद को खंड-दर-खंड बनाती है: धूसर दोहराव, सार, लाल उद्धरण, व्याख्या, उद्देश्य से जुड़ाव की नीली कड़ी, आगे की ओर नीली कड़ी। लाल स्तंभ अंक गिनता है।</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "एक अनुच्छेद, पाँच स्तर",
  },
  {
    kicker: "Q2 · रूब्रिक पंक्ति C", title: "पंक्ति C: परिष्कार (sophistication)", sub: "जटिलता, संदर्भ और एक जीवंत शैली",
    body: `
      <p class="lede">पंक्ति C एक अंक की है, उस उत्तर के लिए जो “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.”</p>
      <p>रूब्रिक इसे पाने के तीन तरीके बताता है:</p>
      <ol>
        <li>रेटोरिकल स्थिति को देखते हुए लेखक के रेटोरिकल चयनों का महत्व या प्रासंगिकता समझाना;</li>
        <li>गद्यांश की जटिलताओं या तनावों का उद्देश्य या कार्य समझाना;</li>
        <li>ऐसी शैली अपनाना जो लगातार जीवंत और प्रभावशाली हो।</li>
      </ol>
      <p>यह उस निबंध को नहीं मिलता जो केवल इशारा करता है। भव्य शुरुआतें (“Since the beginning of time…”) गिनी नहीं जातीं। न ही अन्य मतों के संकेत (“While some may argue…”), चयनों को उनके आपसी संबंध के बिना एक-एक करके जाँचना, अति-सरल की गई जटिलताएँ, या जटिल भाषा जो विश्लेषण में मदद नहीं करती। परिष्कार तर्क का हिस्सा होना चाहिए, कोई वाक्यांश या संदर्भ नहीं।</p>
      <p>Roosevelt के गद्यांश में एक वास्तविक <b>तनाव</b> है। उन्हें “${M.TENSION.candor}” स्वीकार करना है, बिना उस भय को बढ़ावा दिए जिसे वे राष्ट्र का असली दुश्मन कहते हैं। वे इसे एक दावे से सुलझाते हैं, कि संकट “comes from ${M.TENSION.hinge}”: बुरी खबर अच्छी खबर भी है, क्योंकि लोगों की विफलता को लोग ठीक कर सकते हैं। जो निबंध समझाता है कि इस संतुलन को थामने के लिए चयन साथ कैसे काम करते हैं, उसने सूची की पहली दो बातें कर दी हैं।</p>
      <p>व्यापक संदर्भ तब मदद करता है जब वह किसी चयन को समझाए। यह अंश उस अनुरोध की तैयारी करता है जो Roosevelt भाषण के अंत के निकट करते हैं, “${M.LATER.power}” के लिए। जो श्रोता यह मान चुका है कि संकट लोगों द्वारा पैदा आपात स्थिति है, वह यह शक्ति देने को तैयार है।</p>
      <p>शैली की योजना बनाना सबसे कठिन रास्ता है। सटीक क्रियाएँ और स्पष्ट वाक्य जो विश्लेषण को वहन करते हैं, उधार की शब्दावली से अधिक मूल्यवान हैं।</p>
      <p>आकृति में साफ़गोई और आत्मविश्वास एक ही शहतीर से लटकते हैं। वह डगमगाता है, फिर अपनी धुरी पर सीधा ठहर जाता है, लाल रंग में जलता हुआ: “${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "एक तनाव, थमा हुआ",
  },
  {
    kicker: "Q2 · भूमिका और निष्कर्ष", title: "भूमिका और निष्कर्ष", sub: "विश्लेषण को ढाँचा दें, फिर उसे फैलाएँ",
    body: `
      <p class="lede">भूमिका गद्यांश को उसकी स्थिति में रखती है और थीसिस बताती है। निष्कर्ष बताता है कि चयन क्यों मायने रखते थे।</p>
      <p><b>भूमिका</b> श्रोता-वर्ग से विषय और लेखक का परिचय कराती है, थीसिस प्रस्तुत कर सकती है, और संदर्भ देकर पाठक को दिशा दे सकती है। प्रश्न 2 में इसका मतलब है दो या तीन वाक्य, इतिहास का अनुच्छेद नहीं:</p>
      <ol>
        <li>स्थिति, पृष्ठभूमि और गद्यांश से: कौन, कब, किससे, किस दबाव में;</li>
        <li>काम को क्या कठिन बनाता था (यहाँ: श्रोता पहले भी वादे सुन चुके थे);</li>
        <li>थीसिस।</li>
      </ol>
      <p>ऐसी शुरुआतें छोड़ें जो किसी भी निबंध को शुरू कर सकती हैं: शब्दकोश की परिभाषाएँ, “Throughout history…”, “In this essay I will…”।</p>
      <p><b>निष्कर्ष</b> तर्क को एक एकीकृत अंत तक लाता है। वह तर्क के महत्व को व्यापक संदर्भ में समझा सकता है, संबंध बना सकता है, या निहितार्थ बता सकता है। आपके मुख्य अनुच्छेदों का सार वह कुछ नहीं जोड़ता जो पाठक अभी पढ़ चुका है। निष्कर्ष का उपयोग पीछे हटकर देखने के लिए करें: चयन मिलकर क्या हासिल करते हैं, और इस स्थिति को उनकी ज़रूरत क्यों थी? अक्सर यहीं पंक्ति C का कोई विचार पूरा होता है।</p>
      ${draft(ESSAY[0].text, "नमूना निबंध की भूमिका (Atlas के लिए लिखी गई)")}
      <p>नमूने की भूमिका दो वाक्यों में तारीख़, श्रोता-वर्ग की हालत और कठिनाई देती है, फिर उसकी थीसिस। उसका निष्कर्ष, अगले पृष्ठों पर, उस तनाव को समझाता है जिसे चयन सुलझाते हैं।</p>
      <p>आकृति नमूना निबंध के अनुच्छेदों को एक-एक करके उठाती है। भूमिका और निष्कर्ष मुख्य भाग को ढाँचा देते हैं, और उनके धागे भी गद्यांश तक पीछे पहुँचते हैं।</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "मुख्य भाग के चारों ओर का ढाँचा",
  },
  {
    kicker: "Q2 · गद्यांश", title: "अनुच्छेद", sub: "Roosevelt, 1933: एक प्रॉम्प्ट, और पाठ",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "गद्यांश, पंक्ति-दर-पंक्ति",
  },
  {
    kicker: "Q2 · एक नमूना निबंध", title: "एक नमूना निबंध", sub: "Roosevelt का गद्यांश, विश्लेषित",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "हर उद्धरण का एक धागा है",
  },
  {
    kicker: "Q2 · नमूने को अंक दिए गए", title: "नमूना, अंकित", sub: `पंक्ति-दर-पंक्ति: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">नमूना ${EXAM.points} में से ${M.TOTAL} अंक पाता है। रूब्रिक की शब्दावली में, पंक्ति-दर-पंक्ति कारण यह हैं।</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>पंक्ति A.</b> भूमिका का अंतिम वाक्य दो चयनों (नुकसान स्वीकारना, उनका कारण प्रकृति से बैंकरों की ओर हटाना), उनके उद्देश्य (श्रोता-वर्ग द्वारा “can correct” किया जा सकने वाला संकट) और माँगी जा रही प्रतिक्रिया (“action, and action now” के लिए समर्थन) का नाम लेता है। यह गद्यांश से बचाव-योग्य है और प्रश्न को नहीं दोहराता।</p>
      <p><b>पंक्ति B.</b> हर दावे का विशिष्ट साक्ष्य है: नुकसान की ${M.LOSSES}-उपवाक्य वाली सूची, “plague of locusts,” “money changers.” विवेचन लगातार है: हर उद्धरण के बाद बताया गया है कि वह क्या करता है (प्राकृतिक आपदा को “rules out” करता है, “separates himself from the optimists”) और इस श्रोता-वर्ग के लिए यह क्यों मायने रखता है। मुख्य अनुच्छेद एक तर्क-क्रम बनाते हैं, क्योंकि हर एक पिछले से खुलता है (“Having admitted the damage…”, “Roosevelt then widens the blame…”)। कई चयन समझाए गए हैं, इसलिए चौथा अंक मिलता है।</p>
      <p><b>पंक्ति C.</b> निष्कर्ष गद्यांश के एक तनाव को समझाता है, ईमानदारी बनाम आश्वासन, और बताता है कि चयन उसे कैसे सुलझाते हैं। यह विचार अंत की कोई सजावट नहीं है: मुख्य अनुच्छेद इसे बनाते हैं, साफ़गोई से दोष तक, और फिर पुनर्स्थापना तक।</p>
      <p>इसे क्या घटाएगा? विवेचन की जगह लेबल (“This is a metaphor”) रख दें और पंक्ति B 1 या 2 पर गिर जाती है। निष्कर्ष का तनाव हटा दें और पंक्ति C के छूटने की संभावना है, हालाँकि पंक्ति A और B फिर भी अंक पाएँगी।</p>
      <p>आकृति छह अंकों को उनकी पंक्तियों में गिराती है।</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "छह अंक, पंक्ति-दर-पंक्ति",
  },
  {
    kicker: "Q2 · जाल (traps)", title: "आम जाल", sub: "और हर एक का उपाय",
    body: `
      <p class="lede">प्रश्न 2 पर ज़्यादातर कम अंक मुट्ठी भर आदतों से आते हैं। हर एक विश्लेषण जैसी दिखती है और होती नहीं।</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>सार की ओर बहाव</b>: ऐसा अनुच्छेद जो गद्यांश को क्रम से दोबारा सुनाता है (“Then he says…”) बिना यह बताए कि सुनाया गया भाग क्या करता है। हर मुख्य अनुच्छेद लेखक के चयन की क्रिया से शुरू करें।</li>
        <li><b>अलंकार-शिकार (device hunting)</b>: तीन शब्दों पर तीन अनुच्छेद। पाठक चयन के कार्य को पुरस्कृत करते हैं, उसके नाम को नहीं।</li>
        <li><b>सामान्य प्रभाव</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” श्रोता-वर्ग का नाम लें और बताएँ कि चयन उन्हें क्या मानने या करने पर लाता है।</li>
        <li><b>छोड़ा हुआ उद्धरण</b>: गद्यांश का एक वाक्य जिसके चारों ओर आपका कुछ नहीं। कुछ शब्द समाहित करें।</li>
        <li><b>अपीलों वाला निबंध</b>: ethos, pathos और logos पर एक-एक अनुच्छेद। अपीलें चयनों के प्रभाव हैं, निबंध की योजना नहीं।</li>
        <li>साथ ही: यह बहस करना कि लेखक सही है या नहीं (प्रश्न 2 पूछता है कि गद्यांश कैसे काम करता है, यह नहीं कि आप सहमत हैं); पृष्ठभूमि वाली पंक्ति को अनदेखा करना; और आख़िरी अनुच्छेद से पहले समय खत्म हो जाना। तीन छोटे मुख्य अनुच्छेदों वाला पूरा निबंध, लंबे पहले अनुच्छेद वाले अधूरे निबंध से बेहतर है।</li>
      </ul>
      <p>आकृति तर्क-क्रम को गद्यांश से थीसिस तक पत्थरों की सीढ़ी के रूप में बिछाती है। एक-एक करके कोई जाल-पत्थर लाल होकर डूब जाता है।</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "कदम जैसे दिखने वाले पत्थर",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `Roosevelt के पहले उद्घाटन भाषण की शुरुआत: ${SENT.length} वाक्यों और ${M.PARAS} अनुच्छेदों में ${M.WORDS} शब्द, पंक्ति-दर-पंक्ति बिछे हुए। हर धूसर पट्टी पाठ की एक पंक्ति का एक हिस्सा है।`, facts: () => [['delivered', "4 मार्च 1933"], ['length', `${M.WORDS} words`], ["प्रश्न 2 के गद्यांश", `${EXAM.words[0]}–${EXAM.words[1]} शब्द`]] },
  choice: { text: "अब हाइलाइट किया गया चयन: Roosevelt क्या करते हैं, और वे शब्द जो यह करते हैं।", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["Roosevelt", c.name], ["शब्द", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "उद्देश्य: लेखक क्या पाना चाहता है। आपके निबंध का हर चयन इससे जुड़ा होता है।", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "श्रोता-वर्ग: वे श्रोता जिनके विश्वासों, भयों और ज़रूरतों को लेखक ध्यान में रखता है।", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "प्रॉम्प्ट-कार्ड। कार्य-वाक्य और पाँच बिंदु हर साल वही रहते हैं; कोष्ठक वाले स्थान, लेखक और संदेश, बदलते हैं।", facts: () => [['task', "analyze the rhetorical choices"], ['changes', "पृष्ठभूमि, लेखक, संदेश"]] },
  background: { text: "पृष्ठभूमि वाली पंक्ति: कौन, कब, किससे और किस अवसर पर। यह रेटोरिकल स्थिति है, गद्यांश से पहले आपको थमाई गई।", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "रेटोरिकल स्थिति, गद्यांश पढ़ने से पहले पृष्ठभूमि से भरी गई।", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "संदर्भ: वह समय, स्थान और अवसर जिसमें पाठ लिखा या बोला गया।", facts: () => [["Roosevelt", M.SITUATION.context]] },
  writer: { text: "लेखक: कौन बोल रहा है, और किस स्थिति से। Roosevelt एक नए राष्ट्रपति के रूप में बोलते हैं, पद सँभालने के दिन।", facts: () => [["Roosevelt", M.SITUATION.writer]] },
  exigence: { text: "प्रेरक घटना (exigence): जो लेखक को लिखने के लिए प्रेरित करती है, और अभी लिखने के लिए।", facts: () => [["Roosevelt", M.SITUATION.exigence]] },
  crowd: { text: "श्रोता-वर्ग: साझा और व्यक्तिगत विश्वास, मूल्य, ज़रूरतें और पृष्ठभूमियाँ, जिनका उत्तर लेखक के चयन देते हैं।", facts: () => [["Roosevelt", M.SITUATION.audience]] },
  message: { text: "संदेश: पाठ अपने श्रोता-वर्ग से क्या कहता है।", facts: () => [["Roosevelt", "संकट वास्तविक है, मनुष्य-निर्मित है, और कार्रवाई से दूर हो सकता है"]] },
  aim: { text: "उद्देश्य: लेखक पाठ से क्या हासिल करना चाहता है। एक पाठ के एक से अधिक उद्देश्य हो सकते हैं।", facts: () => [["Roosevelt", M.SITUATION.purpose]] },
  posts: { text: "पंक्ति A की थीसिस किस पर टिकी है: कम से कम एक रेटोरिकल चयन जो लेखक करता है, और वह उद्देश्य या प्रभाव जिसकी वह सेवा करता है।", facts: () => [["अंक पाती है", "एक बचाव-योग्य थीसिस जो लेखक के रेटोरिकल चयनों का विश्लेषण करती है"]] },
  thesisplank: { text: "वह थीसिस जिसे अब रूब्रिक के सामने परखा जा रहा है।", facts: s => { const t = th(s); return [['thesis', t.text], ["पंक्ति A", t.ok ? "1 अंक" : "0 अंक"], ["क्योंकि वह", t.why]]; } },
  movements: { text: "गद्यांश की गति: पाँच चरण, क्रम से। निबंध उनका अनुसरण कर सकता है, हर चरण के लिए एक अनुच्छेद।", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "तीन मुख्य अनुच्छेद और हर एक जिन वाक्यों को उद्धृत करता है।", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "गति के अनुसार" : "चयन के अनुसार"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: वाक्य ${b.s.join(', ')}`])]; } },
  sentence: { text: "आपका वाक्य। आपके शब्द दावा और विवेचन करते हैं; उद्धरण उनके भीतर बैठता है।", facts: () => [["आपके शब्द", "दावा और विवेचन"], ["लेखक के", "कुछ, ठीक वैसे ही उद्धृत"]] },
  embed: { text: "आपके वाक्य में समाहित एक छोटा उद्धरण: केवल वे शब्द जिनके चयन को आप समझाएँगे।", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "छोड़ा हुआ उद्धरण: गद्यांश का एक लंबा हिस्सा जिसके चारों ओर आपका कुछ नहीं। यह वह जगह घेरता है जो विवेचन को चाहिए।", facts: () => [['instead', "कुछ शब्द उद्धृत करें, और उन्हें समझाएँ"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["Roosevelt", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["Roosevelt", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["Roosevelt", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["Roosevelt", CHAIN[3].ex]] },
  gauge: { text: "पंक्ति B: साक्ष्य और विवेचन, पूरे निबंध के लिए 0 से 4 तक अंक।", facts: s => [["यह अनुच्छेद", pts(band(s).pts)]] },
  para: { text: "अब दिखाए गए स्तर का अनुच्छेद, उसमें जो कुछ है उससे बना।", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `गद्यांश की धुरी: संकट “${M.TENSION.hinge}” से आता है। लोगों द्वारा पैदा संकट को लोग ही दूर कर सकते हैं।`, facts: () => [['sentence', '13'], ['resolves', "साफ़गोई बनाम आत्मविश्वास"]] },
  beam: { text: "वह तनाव जिसे Roosevelt को थामना है: संकट के बारे में ईमानदार रहना, भय को बढ़ाए बिना।", facts: () => [["पंक्ति C", "गद्यांश की जटिलताओं या तनावों का उद्देश्य या कार्य समझाएँ"]] },
  candor: { text: `साफ़गोई: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "नुकसान की सूची, वाक्य 10"]] },
  confidence: { text: `आत्मविश्वास: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” वाक्य 4"]] },
  essaystrip: { text: "गद्यांश, छोटा करके: निबंध से निकला हर धागा एक ऐसे वाक्य पर खत्म होता है जिसे वह उद्धृत करता है।", facts: s => [["अब उद्धृत", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "भूमिका और निष्कर्ष: एक छोर पर स्थिति और थीसिस, दूसरे पर महत्व।", facts: () => [['introduction', "स्थिति, कठिनाई, थीसिस"], ['conclusion', "वह तनाव जिसे चयन सुलझाते हैं"]] },
  body: { text: "मुख्य अनुच्छेद: हर एक गद्यांश के एक चरण के बारे में एक दावा, अपने साक्ष्य और विवेचन के साथ।", facts: s => { const p = ep(s); return [['paragraph', p.key], ["वाक्यों को उद्धृत करता है", p.s.join(', ')]]; } },
  rowA: { text: "पंक्ति A, थीसिस: 0 या 1।", facts: () => [["नमूना", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "पंक्ति B, साक्ष्य और विवेचन: 0 से 4।", facts: () => [["नमूना", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "पंक्ति C, परिष्कार (sophistication): 0 या 1।", facts: () => [["नमूना", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "तर्क-क्रम: दावे जो एक-एक करके गद्यांश से थीसिस तक ले जाते हैं।", facts: () => [["हर चरण", "एक दावा, उसका साक्ष्य, उसका विवेचन"]] },
  trap: { text: "एक जाल: ऐसा कदम जो विश्लेषण जैसा दिखता है और है नहीं।", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
