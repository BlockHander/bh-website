// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} यदि नहीं, तो <b>${g.no}</b>।${i === row.gates.length - 1 ? "यदि हाँ, तो <b>3</b>।" : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>क्षेत्र, हर चित्र के लिए</th><th>सीमा</th><th>चित्र ${M.EX_I + 1} (काल्पनिक)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} अक्षर</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Size (height × width × depth)</td><td>इंच में</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>चित्र (काल्पनिक)</th><th>प्रकार</th><th>आकार</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>पंक्ति</th><th>मानदंड</th><th>कौशल</th><th>भार</th><th>अंक</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "The Sustained Investigation", sub: "अभ्यास, प्रयोग और संशोधन, अंकित",
    body: `<p class="lede">आपके AP 3-D Art and Design अंकों का बड़ा आधा हिस्सा सामग्री में किया गया एक लंबा शोध है: ${M.N_IMAGES} चित्र, एक ऐसे प्रश्न से निर्देशित जिसे आपने खुद चुना।</p>
      ${q("Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.", "CED, Sustained Investigation section")}
      <p>कोई लिखित परीक्षा नहीं है। पोर्टफ़ोलियो के दो खंड हैं: <b>Sustained Investigation</b> कुल अंकों का ${pc(M.SHARE.si)} है और <b>Selected Works</b> ${pc(M.SHARE.sw)} (अध्याय 6)। Sustained Investigation ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’ माँगता है।</p>
      <p>आकृति में एक काल्पनिक अन्वेषण के ${M.N_IMAGES} चित्र एक-एक करके लगते हैं, और एक लाल धागा, जिज्ञासा, उनमें से हर एक से गुज़रता है। कुछ तैयार कृतियाँ हैं, कुछ प्रक्रिया का प्रलेखन (नीले कार्ड: परीक्षण, रेखाचित्र), और दो क्लोज़-अप विवरण हैं।</p>
      <p>यह अध्याय बताता है कि क्या जमा करना है और हर चित्र के लिए क्या लिखना है; <b>अभ्यास</b>, <b>प्रयोग</b> और <b>संशोधन</b> का क्या अर्थ है; चित्रों को क्रम कैसे दें; दो लेखन-प्रॉम्प्ट; चार रूब्रिक पंक्तियाँ और उनके निर्णय-नियम; और रचनाकारिता और AI के नियम।</p>
      <p>कृति में एक स्कूल-वर्ष से ज़्यादा लग सकता है: CED कहता है कि पोर्टफ़ोलियो की कृतियाँ ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "पंद्रह छवियाँ, एक जाँच",
  },
  {
    kicker: "SI", title: "क्या जमा करना है, और हर चित्र के लिए क्या लिखना है", sub: "15 चित्र; सामग्रियाँ, प्रक्रियाएँ, डिजिटल औज़ार, आकार, उद्धरण",
    body: `<p class="lede">AP 3-D Art and Design Sustained Investigation के लिए विद्यार्थियों को ${M.N_IMAGES} डिजिटल चित्र जमा करने होते हैं जो दिखाएँ:</p>
      <ul>
        <li>Sustained investigation through practice, experimentation, and revision</li>
        <li>Sustained investigation of materials, processes, and ideas</li>
        <li>Synthesis of materials, processes, and ideas</li>
        <li>3-D skills</li>
      </ul>
      <p><b>हर चित्र</b> के लिए आप पाँच क्षेत्र भरते हैं। अक्षर-सीमाओं में रिक्त स्थान शामिल हैं। आकृति उन्हें काल्पनिक अन्वेषण के चित्र ${M.EX_I + 1} के लिए भरती है, और तीन लाल छड़ों से कृति को नापती है:</p>
      ${fieldTable}
      <p>Processes को सबसे ज़्यादा जगह मिलती है: यहाँ ${M.FIELDS[1][1]} अक्षर, जबकि Selected Works में ${M.SW_PROCESSES}। इसका उपयोग यह बताने में करें कि आपने क्या किया और किस क्रम में, जहाँ मदद करे वहाँ संख्याओं के साथ (कितनी इकाइयाँ, कौन-सा कोण)।</p>
      ${q("For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.", "CED, AP 3-D Art and Design Portfolio Exam")}
      <p>यदि आपने पहले से मौजूद स्रोत-सामग्री का उपयोग किया है, तो आपको उचित लिखित क्षेत्रों में स्रोत की पहचान और उद्धरण देना होगा। CED यह भी कहता है कि ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "हर चित्र के पाँच क्षेत्र",
  },
  {
    kicker: '5.2', title: "अभ्यास", sub: "वही सामग्री, प्रक्रिया या विचार, बार-बार",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "वही बर्तन, पाँच बार",
  },
  {
    kicker: '5.3', title: "प्रयोग", sub: "क्या हो अगर …?",
    body: `<p class="lede">अभ्यास दोहराता है; प्रयोग कुछ बदलकर पता लगाता है कि क्या होता है।</p>
      ${q("Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.", 'CED')}
      <p>आकृति में एक सरल ढेर किया रूप तीन तरह से परखा जाता है जबकि एक नीली प्रति, नियंत्रण, जैसी थी वैसी रहती है:</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? "परतें अलग-अलग फैल जाती हैं और रूप तैरते तलों का एक समूह बन जाता है।" : t.key === 'void' ? "एक डाट बाहर सरकती है और द्रव्यमान के आर-पार खाली स्थान खुल जाता है।" : `हर परत थोड़ी और घूमती है, ऊपर ${t.deg}° तक, और ब्लॉक एक ऐंठन बन जाता है।`}</li>`).join('')}</ul>
      <p>जब हो सके, एक बार में एक चीज़ बदलें, ताकि आपको पता रहे कि परिणाम किससे आया, और परीक्षण तब भी रखें जब वे विफल हों: जो विफल परीक्षण नई दिशा की ओर ले जाए वह सशक्त दृश्य प्रमाण है। 3-D कृति में प्रयोग सामग्रियों (वही रूप मिट्टी, तार, कार्ड में), प्रक्रियाओं (बनाने के बजाय तराशना) या विचारों (वही रूप मानव पैमाने पर) को परखते हैं।</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "क्या हो अगर …?",
  },
  {
    kicker: '5.4', title: "संशोधन", sub: "वास्तविक और इच्छित अवस्था को साथ लाना",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "वास्तविक, फिर इच्छित",
  },
  {
    kicker: '5.5', title: "अन्वेषण 15 चित्रों में कैसे विकसित होता है", sub: "क्रम, प्रक्रिया का प्रलेखन और विवरण",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.", "CED, Additional information about the Sustained Investigation section")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "अन्वेषण, क्रम में",
  },
  {
    kicker: '5.6', title: "लेखन-प्रॉम्प्ट 1: जिज्ञासा", sub: `${M.PROMPT_MAX} अक्षर, रिक्त स्थान सहित`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED, Writing prompt 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "उदाहरण अन्वेषण (काल्पनिक)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "प्रॉम्प्ट 1, फ़िट करने के लिए काटा गया",
  },
  {
    kicker: '5.7', title: "लेखन-प्रॉम्प्ट 2: यह कैसे विकसित हुआ", sub: `${M.PROMPT_MAX} अक्षर, रिक्त स्थान सहित`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED, Writing prompt 2")}
      <p>The CED gives a plan for it:</p>
      ${q("Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "प्रॉम्प्ट 2, फ़िट करने के लिए काटा गया",
  },
  {
    kicker: "SI", title: "पंक्ति A: जाँच", sub: `खंड का ${pc(A.weight)}; लिखित और दृश्य प्रमाण`,
    body: `<p class="lede">पंक्ति A पूछती है कि क्या कोई असली जिज्ञासा है, और क्या वह कृति में दिखती है।</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>प्रॉम्प्ट 1 के बाद क्रम से पढ़े जाने वाले निर्णय-नियम:</p>
      ${rules(A)}
      ${q("कोई प्रश्न या कथन जो केवल थीम या टॉपिक को पहचानता है, वह जाँच नहीं है।", "CED, row A decision rules")}
      <p>आकृति में रूब्रिक की हर पंक्ति द्वारों की एक गली है, हर निर्णय-नियम के लिए एक द्वार। एक काल्पनिक पोर्टफ़ोलियो (लाल) गली में चलता है; पहले ‘नहीं’ पर द्वार के आर-पार एक पट्टी गिरती है और पोर्टफ़ोलियो उस नियम के अंक पर चला जाता है। तीन पोर्टफ़ोलियो बारी-बारी से चलते हैं, 1, 2 और 3 पर समाप्त होते हुए।</p>
      <p>‘Guides’ की अपनी परिभाषा है: ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’। चित्रों में दिखाई देता बदलाव ही 2 को 3 बनाता है।</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "पंक्ति A: द्वार",
  },
  {
    kicker: "SI", title: "पंक्ति B: Practice, Experimentation, and Revision", sub: `खंड का ${pc(B.weight)}; लिखित और दृश्य प्रमाण`,
    body: `<p class="lede">पंक्ति B विकास पर ही अंक देती है: चित्र, फिर प्रॉम्प्ट 2।</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>निर्णय-नियम:</p>
      ${rules(B)}
      <p>ध्यान दें कि दृश्य और लिखित दोनों प्रमाण दो बार जाँचे जाते हैं। जो लेखन अन्वेषण से संबंधित नहीं है वह सशक्त चित्रों के होते हुए भी पंक्ति को 1 पर रोक देता है; और 3 के लिए विकास दिखाने वाले चित्र और उसका वर्णन करने वाला लेखन, दोनों चाहिए।</p>
      <p>विकास है ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’। पंद्रह अच्छी कृतियाँ जो कभी नहीं बदलतीं, इसे नहीं दिखातीं।</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "पंक्ति B: द्वार",
  },
  {
    kicker: "SI", title: "पंक्तियाँ C और D: संश्लेषण और 3-D कौशल", sub: `खंड का ${pc(C.weight)} और ${pc(D.weight)}; दृश्य प्रमाण`,
    body: `<p class="lede">अंतिम दो पंक्तियाँ चित्रों से पढ़ी जाती हैं।</p>
      <p><b>पंक्ति C: Materials, Processes, and Ideas.</b> 1: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2: ‘Visual relationships among materials, processes, and ideas are evident.’ 3: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.", "CED, row C decision rules")}
      <p><b>संश्लेषण</b> है ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ उदाहरण में तह करने की प्रक्रिया, कागज़ और भारहीनता का विचार, तीनों एक ही दिशा में इशारा करते हैं।</p>
      <p><b>पंक्ति D: 3-D Skills.</b> 1: ‘Visual evidence of rudimentary and moderate’ skills; 2: ‘moderate and good’; 3: ‘good and advanced’। रूब्रिक के अपने शब्द: rudimentary का अर्थ ‘emerging or undeveloped’ है, moderate ‘adequate’, good ‘proficient’, advanced ‘highly developed’।</p>
      ${rules(D)}
      <p>3-D कौशल हैं ‘the application of three-dimensional elements and principles’, अध्याय 1 और 2 की सूची। आकृति में पंक्तियाँ C और D अपने पोर्टफ़ोलियो अपने द्वारों से चलाती हैं।</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "पंक्ति C और D",
  },
  {
    kicker: "SI", title: "चारों पंक्तियाँ साथ", sub: "हर एक 1–3, अपने आप अंकित, फिर भारित",
    body: `<p class="lede">पाठक हर पंक्ति को अलग से अंक देता है; चारों अंकों का मेल खाना ज़रूरी नहीं।</p>
      ${q("When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.", "CED, Sustained Investigation rubric, general scoring notes")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>पंक्तियाँ बराबर नहीं गिनी जातीं। ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’:</p>
      ${rowTable}
      <p>पंक्तियाँ B और C मिलकर ${pc(B.weight + C.weight)} वहन करती हैं: विकास और संश्लेषण जिज्ञासा के कथन या अकेले कौशल से ज़्यादा मायने रखते हैं। आकृति में चारों गलियाँ एक साथ चलती हैं, और वही पोर्टफ़ोलियो अलग-अलग पंक्तियों में अलग अंकों पर पहुँच सकता है।</p>
      <p>College Board यह प्रकाशित नहीं करता कि पंक्तियों के अंक और Selected Works का अंक कैसे मिलकर 1–5 का अंतिम AP स्कोर बनते हैं, इसलिए यहाँ कोई परिवर्तन नहीं दिया गया है।</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "चार पंक्तियाँ, चार अंक",
  },
  {
    kicker: "SI", title: "रचनाकारिता और AI नीति", sub: "क्या अनुमत है, क्या नहीं, और क्या उद्धृत करना होगा",
    body: `<p class="lede">Fall 2026 से रूब्रिक साफ़ बताता है कि AI कहाँ आ सकता है और कहाँ नहीं।</p>
      <p><b>अनुमत</b>:</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>अनुमत नहीं</b>:</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>संपादन सॉफ़्टवेयर में बनी जनरेटिव AI सुविधाएँ भी अंतिम जमा कृति में निषिद्ध हैं: जो भी सुविधा नई सामग्री बनाती या जोड़ती है वह जनरेटिव गिनी जाती है।</li>
      </ul>
      <p>आकृति में एक जनरेटिव औज़ार (नीला) हर शुरुआती चरण में जाता है, और अंतिम कृति (लाल) से पहले रोक दिया जाता है, जो केवल विद्यार्थी की है।</p>
      <p><b>उद्धृत करें और वर्णन करें।</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ दोनों प्रॉम्प्ट पूछते हैं कि आपने AI का उपयोग कैसे किया; ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ यदि अंतिम कृति में जनरेटिव AI चित्र दिखते हैं, तो पाठक ‘do not credit it as evidence and score only the student-authored portions of the images’; और ‘Process documentation alone does not establish authorship of the images’।</p>
      <p>जमा करते समय आप पुष्टि करते हैं:</p>
      ${q("मैं एतद्द्वारा पुष्टि करता/करती हूँ कि इस पोर्टफ़ोलियो की सभी कृतियाँ मैंने बनाई हैं और ये छवियाँ मेरे वास्तविक काम को सही रूप में दर्शाती हैं।", "CED, AP Art and Design Student Artistic Integrity Agreement")}
      <p>एक ही कृति एक से ज़्यादा AP Art and Design Portfolio Exam के लिए जमा नहीं की जा सकती, और अंतिम जमा कृति के लिए जनरेटिव AI औज़ारों का उपयोग उन उल्लंघनों में से है जिनके लिए College Board अंक रद्द कर सकता है।</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "प्रक्रिया में AI, कृति में नहीं",
  },
  {
    kicker: "SI", title: "Sustained Investigation, एक पृष्ठ पर", sub: "क्या बनाएँ, लिखें और जाँचें",
    body: `<p class="lede">${M.N_IMAGES} चित्र, ${M.PROMPT_MAX} अक्षरों के दो प्रॉम्प्ट, चार पंक्तियाँ: पोर्टफ़ोलियो का ${pc(M.SHARE.si)}।</p>
      <ul>
        <li><b>जिज्ञासा</b>: सामग्रियों, प्रक्रियाओं और विचारों के बारे में एक प्रश्न जिसका उत्तर आप केवल बनाकर दे सकें; विषय नहीं। आमतौर पर शुरू में तय, पूरे में निखारा हुआ।</li>
        <li><b>अभ्यास</b> (दोहराना), <b>प्रयोग</b> (क्या हो अगर …?), <b>संशोधन</b> (सहज या व्यवस्थित, वास्तविक से इच्छित की ओर): तीनों को दृश्य बनाएँ।</li>
        <li><b>चित्र</b>: कृतियाँ और प्रक्रिया का प्रलेखन, उस क्रम में जो विकास को सबसे अच्छा दिखाए; विवरण केवल तब जब क्लोज़-अप प्रमाण हो।</li>
        <li><b>हर चित्र</b>: materials ${M.FIELDS[0][1]}, processes ${M.FIELDS[1][1]}, digital tools ${M.FIELDS[2][1]}, citation ${M.FIELDS[3][1]} अक्षर; आकार ऊँचाई × चौड़ाई × गहराई इंच में, या प्रक्रिया और विवरण चित्रों के लिए N/A।</li>
        <li><b>प्रॉम्प्ट 1</b> जिज्ञासा की पहचान करता है (पंक्ति A); <b>प्रॉम्प्ट 2</b> विकास का वर्णन करता है (पंक्ति B)।</li>
        <li><b>रूब्रिक</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}; हर पंक्ति 1–3, अंक 1 से शुरू करके अपने आप अंकित।</li>
        <li><b>रचनाकारिता</b>: अंतिम कृति में जनरेटिव AI नहीं; सभी पहले से मौजूद सामग्री को उद्धृत करें, AI चित्र भी, और उसे दिखते तौर पर रूपांतरित करें।</li>
      </ul>
      <p>कृतियाँ AP Digital Portfolio के माध्यम से अपलोड होती हैं, जो हर साल अगस्त में खुलता है। हर कृति की तस्वीर अच्छी रोशनी में, फ़ोकस में, सादी पृष्ठभूमि पर खींचें: CED चेतावनी देता है कि जो चित्र ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’। 2027 की समय-सीमा ${M.DEADLINE} है।</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "पूरा अन्वेषण",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `पंक्ति ${row.key}, ${row.name}: हर निर्णय-नियम के लिए एक द्वार। पहले ‘नहीं’ पर पोर्टफ़ोलियो उस नियम का अंक लेता है; हर द्वार से गुज़रने पर, 3।`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["यह पोर्टफ़ोलियो", t.drop > 0.9 ? `${t.sc}` : "नियमों पर चलता हुआ"]]; } });
export const PLATES = {
  wall: { text: "Sustained Investigation खंड: 15 डिजिटल चित्र, साथ-साथ पढ़े गए।", facts: () => [['images', `${M.N_IMAGES}`], ["पोर्टफ़ोलियो का हिस्सा", pc(M.SHARE.si)], ['prompts', `2, हर एक ${M.PROMPT_MAX} अक्षर`]] },
  images: { text: "एक काल्पनिक अन्वेषण के चित्र: कृतियाँ, प्रक्रिया का प्रलेखन (नीले कार्ड) और विवरण (स्याही के लेंस)।", facts: s => [["अब तक", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "जिज्ञासा: एक मार्गदर्शक प्रश्न जो अन्वेषण को एकजुट करता है, यहाँ हर चित्र से गुज़रते धागे के रूप में खींचा गया।", facts: () => [["जिज्ञासा (काल्पनिक)", M.INQUIRY]] },
  work: { text: `उदाहरण का चित्र ${M.EX_I + 1}: ${EX.what}।`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "आकार: ऊँचाई × चौड़ाई × गहराई, इंच में। प्रक्रिया और विवरण चित्रों के लिए “N/A”; डिजिटल या वर्चुअल कृति के लिए, इच्छित प्रदर्शन का आकार।", facts: () => [["ऊँ × चौ × ग", M.sizeStr(EX)]] },
  card: { text: "हर चित्र के लिखित क्षेत्र, उनकी सीमाओं के साथ (अक्षर, रिक्त स्थानों सहित)।", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "उसी कुंडली बर्तन के पिछले प्रयास: अभ्यास का रिकॉर्ड।", facts: () => [["डगमगाहट, पहले से आख़िरी तक", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "नियंत्रण: रूप अपरिवर्तित, ताकि हर परीक्षण की तुलना उसके शुरुआती बिंदु से की जा सके।", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "इच्छित अवस्था: कृति जैसी होनी चाहिए। संशोधन वास्तविक और इच्छित को साथ लाता है।", facts: () => [["त्वरित बदलाव", `हर एक अंतर का ${pc(M.QUICK)} कम करता है`]] },
  floor: { text: "उदाहरण अन्वेषण उसी क्रम में सजा है जिसमें उसके चित्र जमा किए जाते हैं। कोई ज़रूरी क्रम नहीं है।", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "कृतियाँ: स्तंभ बढ़ता है, घूमता है, झुकता है, फिर से संतुलित होता है, और अंत में एक तार से लटकता है।", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "प्रक्रिया का प्रलेखन: परीक्षण, रेखाचित्र और अध्ययन जो दिखाते हैं कि कृति कैसे विकसित हुई, और किसने बनाई।", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "विवरण: क्लोज़-अप, केवल वहाँ जहाँ नज़दीकी दृश्य ही प्रमाण है।", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "अभी दिखता चित्र, क्रम में चलते हुए।", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "लेखन-प्रॉम्प्ट 1: जिज्ञासा की पहचान करें और बताएँ कि वह कैसे विकसित और परिष्कृत हुई। एक खंड = 50 अक्षर।", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["मसौदा → अंतिम", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "लेखन-प्रॉम्प्ट 2: अन्वेषण अभ्यास, प्रयोग और संशोधन से कैसे विकसित हुआ।", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["मसौदा → अंतिम", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "हर प्रॉम्प्ट की सीमा, रिक्त स्थानों सहित। इससे आगे के स्याही खंड समाते नहीं।", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Sustained Investigation रूब्रिक: चार पंक्तियाँ, हर एक अपने आप 1–3 अंकित, खंड का अंक देने के लिए भारित।", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "शुरुआती चरण, जहाँ जनरेटिव AI का उपयोग हो सकता है (और उद्धृत व वर्णित होना चाहिए)।", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "अंतिम जमा कृति: विद्यार्थी द्वारा रचित। जनरेटिव AI इसे नहीं बना सकता, संपादन औज़ार के भीतर की किसी सुविधा से भी नहीं।", facts: () => [['attestation', "सभी कृतियाँ मेरे द्वारा बनाई गईं"]] },
  barrier: { text: "नियम: अंतिम जमा कृति बनाने के लिए जनरेटिव AI औज़ारों का उपयोग निषिद्ध है।", facts: () => [["यदि पाया गया", "श्रेय नहीं; केवल विद्यार्थी के रचे हिस्सों पर अंक"]] },
  genai: { text: "एक जनरेटिव AI औज़ार, हर शुरुआती चरण में बारी-बारी से जाता हुआ।", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: अनुमत` : "अंतिम कृति: अनुमत नहीं"]]; } },
};
