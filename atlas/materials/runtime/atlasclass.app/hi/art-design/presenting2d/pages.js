// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "चुने हुए कार्य और प्रस्तुति", sub: "संश्लेषण, समीक्षा, लेखन और स्कोर",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("कलाकार और डिज़ाइनर यह चुनाव करते हैं कि अपना काम कैसे प्रस्तुत करें। उनके चुनाव दर्शक की व्याख्या को प्रभावित करते हैं।", "CED, Big Idea 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "पाँच कृतियाँ और उनका लेखन",
  },
  {
    kicker: '7.1', title: "Selected Works क्या माँगता है", sub: "पाँच कृतियाँ; संबंधित, असंबंधित, या दोनों",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["स्कोरिंग मानदंड"], [["ऐसी कृतियाँ बनाएँ जो 2-D कौशल दर्शाएँ"], ["ऐसी कृतियाँ बनाएँ जो सामग्री, प्रक्रियाओं और विचारों का संश्लेषण दर्शाएँ"], ["प्रयुक्त सामग्री, प्रक्रियाओं और विचारों को लेखन में पहचानें"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "संबंधित, असंबंधित, या दोनों",
  },
  {
    kicker: '7.2', title: "संश्लेषण", sub: "असंबंधित, संबंधित, संश्लेषित",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "तीन घटक, एक कृति",
  },
  {
    kicker: '7.2', title: "सामग्री, प्रक्रियाएँ और विचार", sub: "हर शब्द का अर्थ, और संश्लेषण का वर्णन",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "रूब्रिक की परिभाषा", "उदाहरण के लिए"], [["सामग्री", `“${M.MPI[0].def}”`, "गौआश, मिला हुआ गत्ता, साइनोटाइप काग़ज़, धागा, फ़ोन के कैमरे का सेंसर"], ["प्रक्रियाएँ", `“${M.MPI[1].def}”`, "काटना, परतें लगाना, मास्क करना, छापना, सीना, स्कैन करना; और वैचारिक: इकट्ठा करना, क्रम में रखना, अनुवाद करना, मिटाना"], ["विचार", `“${M.MPI[2].def}”`, "इंतज़ार एक साझा रस्म की तरह; स्मृति जो घिस जाती है; नक़्शा एक तरह के चित्र की तरह"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "सामग्री, प्रक्रियाएँ, विचार",
  },
  {
    kicker: '7.3', title: "Selected Works का रूब्रिक", sub: "तीन मानदंडों पर 1 से 5 तक एक स्कोर",
    body: `
      <p class="lede">Selected Works को 1 से 5 तक एक समग्र स्कोर मिलता है। तीन मानदंड साथ पढ़े जाते हैं: A, लिखित प्रमाण; B, 2-D कौशल; C, सामग्री, प्रक्रियाएँ और विचार।</p>
      ${tbl(['', "A. लिखित प्रमाण", "B. 2-D कौशलों का दृश्य प्रमाण", "C. सामग्री, प्रक्रियाओं और विचारों के बीच दृश्य संबंध"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>स्तंभ पढ़ें। <b>A</b> एक ही बार बदलता है, 2 और 3 के बीच: “may identify” “identifies” बन जाता है। <b>B</b> हर कदम पर एक स्तर चढ़ता है: बहुत कम या नहीं, प्रारंभिक, मध्यम, अच्छा, उन्नत। <b>C</b> 1 और 2 दोनों पर “little to no evidence” है, फिर स्पष्ट पर अस्पष्ट, स्पष्ट, और केवल 5 पर “evident and demonstrate synthesis.”</p>
      <p>सामान्य स्कोरिंग टिप्पणी:</p>
      ${q("रूब्रिक लागू करते समय प्रमाणों के बाहुल्य के आधार पर स्कोर दें। उत्तर सभी मानदंड पूरे न करे, यह संभव है। यदि लिखित प्रमाण कृतियों से पूरी तरह असंबंधित है, तो अधिकतम संभव स्कोर 2 है।", "2026 स्कोरिंग दिशानिर्देश, Selected Works")}
      <p><b>बाहुल्य (preponderance)</b> को रूब्रिक की शब्दावली में “more than half” के रूप में परिभाषित किया गया है। ${n} कृतियों का एक समूह के रूप में स्कोर होता है, इसलिए स्कोर वहाँ है जहाँ अधिकांश प्रमाण बैठता है, सर्वश्रेष्ठ या सबसे कमज़ोर कृति पर नहीं। चित्र में, जिन टाइलों पर एक काल्पनिक पोर्टफ़ोलियो का प्रमाण बैठता है वे हल्के लाल रंग की हैं, और नीचे का चिह्न बताता है कि उससे कौन-सा स्कोर मिलता है।</p>
`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "तीन मानदंड, पाँच स्तर",
  },
  {
    kicker: '7.3', title: "निर्णय-नियम", sub: "लिखित-प्रमाण का द्वार, कौशल के स्तर, संश्लेषण",
    body: `
      <p class="lede">रूब्रिक के निर्णय-नियम बताते हैं कि उसे कैसे पढ़ें, तीन चरणों में।</p>
      <p><b>A. लिखित प्रमाण की समीक्षा करें।</b></p>
      ${q("यदि लिखित प्रमाण सामग्री, प्रक्रियाओं और विचारों को नहीं पहचानता, तो पोर्टफ़ोलियो केवल स्कोर-बिंदु 1 और 2 के योग्य है। यदि लिखित प्रमाण सामग्री, प्रक्रियाओं और विचारों को पहचानता है, तो पोर्टफ़ोलियो सभी पाँच स्कोर-बिंदुओं के योग्य है।", "निर्णय-नियम A")}
      <p>यह एक द्वार है, चित्र की नीली दीवार। कृति कितनी भी मज़बूत हो, जो लेखन तीनों को नहीं पहचानता वह स्कोर को 2 पर सीमित कर देता है। जो लेखन “completely unrelated to the works” है वह भी 2 पर सीमित है।</p>
      <p><b>B. 2-D कौशलों की समीक्षा करें</b> और उनकी उपलब्धि का स्तर खोजें:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. लिखित प्रमाण पढ़ें, फिर सामग्री, प्रक्रियाओं और विचारों के बीच दृश्य संबंधों का मूल्यांकन करें</b>:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>चित्र ${M.CASES.length} काल्पनिक पोर्टफ़ोलियो चलाता है। एक ही अच्छी कृति (स्तर 4) वाले दो पोर्टफ़ोलियो ${M.swScore('identifies', 4)} और ${M.swScore('missing', 4)} पाते हैं: दूसरे ने अपने विचार वाले फ़ील्ड में केवल शीर्षक छोड़े। स्कोरिंग केवल उस पर भी ध्यान देती है जो विद्यार्थी ने बनाया: “Automated imagery is not evidence of skill,” और अंतिम कृति में जनरेटिव AI की छवि को श्रेय नहीं मिलता; पाठक केवल विद्यार्थी द्वारा बनाए हिस्सों को स्कोर करते हैं।</p>
`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "लिखित-प्रमाण का द्वार",
  },
  {
    kicker: '7.4', title: "लिखित फ़ील्ड", sub: "हर कृति के पाँच फ़ील्ड, और उनकी सीमाएँ",
    body: `
      <p class="lede">${n} कृतियों में से हर एक के लिए आप पाँच छोटे फ़ील्ड भरते हैं। हर एक की अक्षरों में सीमा है, “including spaces.”</p>
      ${tbl(['field', "Selected Works", "Sustained Investigation"], [["विचार दृश्य रूप से स्पष्ट", `${lim('ideas')}`, '—'], ["प्रयुक्त सामग्री", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["प्रयुक्त प्रक्रियाएँ", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["डिजिटल औज़ार", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["छवि का संदर्भ", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Sustained Investigation से दो अंतर: Selected Works हर कृति में <b>दृश्य रूप से स्पष्ट विचार</b> माँगता है, और उसका प्रक्रियाओं का फ़ील्ड छोटा है (${lim('processes')} अक्षर, ${M.limit('processes', 'SI')} नहीं)। Sustained Investigation हर कृति का आकार और ${M.SI.prompt}-अक्षर के दो प्रश्न भी माँगता है (अध्याय 6)।</p>
      <p>CED बताता है कि पाठक किसे पुरस्कृत करते हैं:</p>
      ${q("मूल्यांकन के लिहाज़ से सबसे सफल उत्तर वे हैं जो जमा की गई कृतियों की छवियों से साफ़ तौर पर जुड़े हैं, प्रश्नों को सीधे और पूरी तरह संबोधित करते हैं, और कृति में दिखे सामग्री, प्रक्रियाओं और विचारों के कुशल संश्लेषण का और प्रमाण देते हैं। उत्तरों में सही वर्तनी, व्याकरण या विराम-चिह्नों का मूल्यांकन नहीं होता।", "CED, Selected Works खंड")}
      <p>चित्र में हर पट्टी उतनी लंबी है जितनी उसका फ़ील्ड अनुमति देता है। वर्तनी नहीं गिनी जाती, पर प्रासंगिकता गिनी जाती है: फ़ील्ड को अपने ही प्रश्न का उत्तर देना चाहिए, अपने बगल की कृति के बारे में।</p>
`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "पाँच फ़ील्ड और उनकी सीमाएँ",
  },
  {
    kicker: '7.4', title: "मज़बूत प्रमाण लिखना", sub: "विशिष्ट, कम दिखने वाला, और कृति में देखा गया",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "एक कमज़ोर प्रविष्टि, फिर एक मज़बूत",
  },
  {
    kicker: '7.4', title: "स्रोत, उल्लेख और AI", sub: "कलात्मक ईमानदारी: उद्धृत करें और रूपांतरित करें",
    body: `
      <p class="lede">जमा की गई सारी कृति विद्यार्थी की मौलिक रचना होनी चाहिए। जो कुछ भी आपने इस्तेमाल किया जो पहले से मौजूद था, उसे श्रेय देना और आपके द्वारा बदला जाना ज़रूरी है।</p>
      <p>जमा करते समय आप पुष्टि करते हैं: “I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” जो कृति “preexisting photographs, images, or works of any kind” इस्तेमाल करती है, उसे दोनों करना होगा:</p>
      <ul>
        <li>“Give full credit to any preexisting work” (<b>छवि-संदर्भ</b> फ़ील्ड, ${lim('citation')} अक्षर तक);</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>चित्र में, एक उद्धृत स्रोत तस्वीर (नीली) पट्टियों में कटती है, खिसकाई जाती है, फैलाई जाती है और उस पर चित्रित की जाती है (लाल): रूपांतरण कृति में ही दिखता है, केवल लेखन में दावा नहीं किया जाता।</p>
      <p><b>AI</b>, 2026 के स्कोरिंग दिशानिर्देशों के अनुसार:</p>
      ${tbl(['allowed', "अनुमति नहीं"], [["शुरुआती चरणों में जनरेटिव AI: शोध, विचार-मंथन, अभ्यास, प्रयोग, संशोधन", "जमा की जाने वाली अंतिम कलाकृति बनाने के लिए जनरेटिव AI"], ["अपनी ही छवियों को संपादित करने के लिए गैर-जनरेटिव AI, किसी भी चरण में", "अंतिम कृति में संपादन सॉफ़्टवेयर के भीतर की जनरेटिव सुविधाएँ: “Any AI feature that generates or inserts new content … is treated as generative.”"]])}
      <p>पहले से मौजूद छवियों में “imagery generated by tools or systems” भी शामिल है: उसे भी उद्धृत और स्पष्ट रूप से रूपांतरित करना होगा। स्रोतों को श्रेय न देने या अंतिम कृति के लिए जनरेटिव AI का उपयोग करने पर स्कोर रद्द हो सकता है। और एक ही कलाकृति एक से अधिक AP Art and Design पोर्टफ़ोलियो में जमा नहीं की जा सकती।</p>
`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "उद्धृत स्रोत, रूपांतरित",
  },
  {
    kicker: '7.5', title: "समीक्षा", sub: "वर्णन, विश्लेषण, व्याख्या, मूल्यांकन",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "देखने के चार तरीके",
  },
  {
    kicker: '7.5', title: "संदर्भ और प्रस्तुति", sub: "कब, कहाँ, कैसे, क्यों, किसके द्वारा; दर्शकों को कृति दिखाना",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("संदर्भ वह जानकारी है कि कृति कब, कहाँ, कैसे, क्यों और किसके द्वारा बनाई और देखी गई। संदर्भ प्रभावित करता है कि रचनाकार और दर्शक कृति की व्याख्या कैसे करते हैं।", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "बनाई गई, और देखी गई",
  },
  {
    kicker: '7.6', title: "2-D कृति की फ़ोटोग्राफ़ी", sub: "समान रोशनी, लेंस के सामने सीधा, किनारों तक कटा",
    body: `
      <p class="lede">पाठक केवल आपकी छवियाँ देखते हैं। अँधेरी, तिरछी, अव्यवस्थित तस्वीर में अच्छी कृति का स्कोर उस पर होता है जो तस्वीर दिखाती है।</p>
      ${q("पोर्टफ़ोलियो के लिए कला और डिज़ाइन की कृतियों और प्रक्रिया-दस्तावेज़ीकरण की डिजिटल तस्वीर लेते समय, पठनीयता सुनिश्चित करने के लिए हर छवि की रोशनी, फ़ोकस और समग्र स्पष्टता जाँचना ज़रूरी है।", 'CED')}
      <p>CED गिनाता है कि क्या मदद नहीं करता: ऐसी छवियाँ जो ${M.BAD_IMAGES.slice(0, -1).join(', ')} हों, या जिनमें ${M.BAD_IMAGES.at(-1)} हो। चित्र एक काल्पनिक ${M.PHOTO.W} × ${M.PHOTO.H} इंच की कृति के साथ आम सुधारों से गुज़रता है:</p>
      <ul>
        <li><b>समान रोशनी।</b> बाईं ओर ${M.PHOTO.ANG}° पर, केंद्र से ${M.PHOTO.L} इंच दूर एक लैंप दूर के किनारे को उतनी रोशनी का ${pc(M.ONE_LAMP)} देता है जितनी पास के किनारे को मिलती है (व्युत्क्रम-वर्ग नियम, कोण से गुणा)। दाईं ओर एक वैसा ही लैंप हर बिंदु को केंद्र के लगभग ${pc(M.TWO_LAMP - 1)} के भीतर ले आता है। सीधी धूप से बाहर, खिड़की की विसरित दिन की रोशनी भी चलती है।</li>
        <li><b>लेंस के सामने सीधा।</b> कृति को ${M.PHOTO.cam} इंच दूर कैमरे की ओर ${M.PHOTO.tilt}° झुकाएँ तो उसका दूर का किनारा पास के किनारे से ${pc(1 - M.KEY)} संकरा आता है: कीस्टोन। कैमरे को कृति की केंद्र-रेखा पर रखें, लेंस को सतह के समानांतर।</li>
        <li><b>किनारों तक कटा।</b> फ़्रेम भरें, फिर दीवार, ईज़ल और अपना हाथ काट दें: कोई ध्यान भटकाने वाली पृष्ठभूमि नहीं।</li>
        <li><b>रंग में सटीक और फ़ोकस में।</b> तस्वीर को कृति के प्रत्यक्ष रूप से मिलाएँ (व्हाइट बैलेंस, कोई फ़िल्टर नहीं), और उसे तीक्ष्ण रखें। आप पुष्टि करते हैं कि आपकी छवियाँ “accurately represent my actual work.”</li>
      </ul>
      <p>CED की फ़ाइल-सलाह: उच्च-रिज़ॉल्यूशन फ़ाइल में संपादित करें, फिर एक प्रति सहेजें जो AP Digital Portfolio की विशिष्टताओं (apstudents.org/digitalportfolio पर) को पूरा करती हो, और छवियों को “in more than one location” रखें।</p>
`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "रोशनी, कोण, कटाई",
  },
  {
    kicker: '7.7', title: "पोर्टफ़ोलियो स्कोर कैसे बनता है", sub: "दो खंड, भारित; पाठक; 2025 के स्कोर",
    body: `
      <p class="lede">हर खंड को अपना स्कोर मिलता है; दोनों को भारित करके 1 से 5 तक एक AP स्कोर में जोड़ा जाता है।</p>
      ${tbl(['part', "अपने खंड में भार", "AP स्कोर में हिस्सा"], [...M.SI_ROWS.map(r => [`Sustained Investigation, पंक्ति ${r.key}: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works (एक समग्र स्कोर, 1–5)", '—', `${M.SW.weight}%`]])}
      <p>इसलिए Selected Works का भार Sustained Investigation की किसी एक पंक्ति से अधिक है: ${M.SW.weight}%, जबकि पंक्ति B या C का ${M.ofTotal(SIR('B').w)}%।</p>
      <p><b>पाठक।</b> पोर्टफ़ोलियो का स्कोर कॉलेज के शिक्षक और अनुभवी AP अध्यापक करते हैं। दोनों खंडों के लिए, “multiple readers independently score student work” (हर खंड को कम से कम ${M.READERS} पाठक पढ़ते हैं), और यदि उनके स्कोर अलग हों, तो “an experienced reading leader adjudicates and assigns a final score.” स्कोर “are weighted and converted into a composite AP score on a 1–5 scale.” AP स्कोर मानदंड-आधारित होते हैं, वक्र पर नहीं।</p>
      <p><b>2025 के स्कोर</b>, AP 2-D Art and Design (${M.N2025.toLocaleString('en-US')} विद्यार्थी):</p>
      ${tbl(["AP स्कोर", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}% ने 3 या उससे अधिक पाया। सबसे आम स्कोर 3 था।</p>
`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "भार और 2025 के स्कोर",
  },
  {
    kicker: '7.8', title: "पाँच चुनना", sub: "सबसे मज़बूत संश्लेषण, सबसे मज़बूत कौशल, विचार दिखाई देता है",
    body: `
      <p class="lede">शायद आपके पास जगहों से ज़्यादा तैयार कृतियाँ हैं। वे ${n} चुनें जो उसे सबसे अच्छी तरह दिखाएँ जिसे रूब्रिक पुरस्कृत करता है, क्योंकि पूरे समूह का स्कोर साथ होता है।</p>
      <ul>
        <li><b>पहले संश्लेषण।</b> स्तर 5 ऐसे संबंध माँगता है जो “evident and demonstrate synthesis” हों। जिस सुंदर कृति की सामग्री और विचार का आपस में कोई संबंध नहीं, वह निचले स्तर का प्रमाण है।</li>
        <li><b>कौशल।</b> अच्छे से उन्नत 2-D कौशल वाली कृतियाँ चुनें: तत्त्वों और सिद्धांतों पर स्पष्ट पकड़।</li>
        <li><b>विचार, दृश्य।</b> CED चाहता है “visual evidence of the written idea in all five works.” यदि आप इंगित नहीं कर सकते कि विचार कहाँ दिखता है, तो दूसरी कृति चुनें या लेखन बदलें।</li>
        <li><b>एकरूपता।</b> स्कोर प्रमाणों के बाहुल्य, यानी आधे से अधिक, का अनुसरण करता है। चार मज़बूत और एक कमज़ोर कृति के साथ अधिकांश प्रमाण मज़बूत है; तीन और दो के साथ बहुमत एक ही कृति पर टिका है। विविधता के लिए कृति जोड़ने के बजाय सबसे कमज़ोर को बदलें।</li>
        <li><b>संबंधित या नहीं</b> आपका फ़ैसला है; दोनों की अनुमति है। संबंधित समूह दायरा दिखा सकता है; असंबंधित समूह को कृति-दर-कृति खड़ा होना होगा।</li>
        <li><b>फिर लेखन</b>: हर फ़ील्ड, सभी ${n} कृतियों के लिए, सामग्री, प्रक्रियाओं और विचारों को पहचानते हुए। इसके बिना समूह 2 पर सीमित है।</li>
      </ul>
      <p>चित्र ${M.POOL.length} काल्पनिक उम्मीदवारों को छाँटता है, हर एक पर उसके कौशल और संश्लेषण के स्तर लिखे; दोनों में सबसे मज़बूत ${n}, जिनके विचार दिखाई देते हैं, दीवार पर चढ़ती हैं। Selected Works में आपकी Sustained Investigation की कृतियाँ शामिल हो सकती हैं। ${M.DEADLINE} से पहले तस्वीरें लेने और लिखने का समय छोड़ें।</p>
`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "दस उम्मीदवार, पाँच चुनी गईं",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n} Selected Works: हर एक तैयार कृति, बाकियों के साथ एक समूह के रूप में स्कोर होती है।`, facts: s => [['now', `कृति ${M.cycle(s, 'wall', n).k + 1} / ${n}`], ["खंड का भार", `${M.SW.weight}%`]] },
  motif: { text: "एक साझा आकृति: लाल वृत्त तीन कृतियों को जोड़ता है। बाकी दो असंबंधित हैं, जिससे समूह एक मेल बनता है, जिसकी CED अनुमति देता है।", facts: () => [['allowed', "संबंधित, असंबंधित, या दोनों"]] },
  cards: { text: "हर कृति के बगल में लिखित प्रमाण: दृश्य रूप से स्पष्ट विचार, सामग्री, प्रक्रियाएँ, डिजिटल औज़ार, छवि-संदर्भ।", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `सामग्री: ${M.MPI[0].def}।`, facts: () => [["लिखित फ़ील्ड", `${lim('materials')} characters`]] },
  proc: { text: `प्रक्रियाएँ: ${M.MPI[1].def}।`, facts: () => [["लिखित फ़ील्ड", `${lim('processes')} characters`]] },
  idea: { text: `विचार: ${M.MPI[2].def}।`, facts: () => [["लिखित फ़ील्ड", `${lim('ideas')} characters`]] },
  links: { text: "घटकों के बीच दिखाई देने वाले जुड़ाव: कृति संबंधित है, पर हर भाग को अब भी निकाला जा सकता है।", facts: () => [["रूब्रिक का स्तर", "3 से 4: स्पष्ट"]] },
  whole: { text: "संश्लेषण: “coalescence/integration of materials, processes, and ideas.” मिला-जुला प्रभाव अलग-अलग भागों से बड़ा है।", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["रूब्रिक का स्तर", '5']] },
  rubric: { text: "रूब्रिक: पंक्तियाँ A (लिखित प्रमाण), B (2-D कौशल), C (सामग्री, प्रक्रियाएँ, विचार); स्तंभ पाँच स्कोर-बिंदु। लाल: जहाँ प्रमाण बैठता है।", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "निर्णय-नियम A: जो लेखन सामग्री, प्रक्रियाओं और विचारों को नहीं पहचानता, वह केवल स्कोर-बिंदु 1 और 2 छोड़ता है; पूरी तरह असंबंधित लेखन स्कोर को 2 पर सीमित करता है।", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "स्कोर: जहाँ दृश्य प्रमाण बैठता है, जब तक लिखित-प्रमाण का नियम उसे सीमित न करे।", facts: s => [["दृश्य प्रमाण", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "हर फ़ील्ड की सीमा, अक्षरों में, रिक्त स्थान सहित।", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `एक काल्पनिक कृति, ${M.WORK}, के लिए प्रविष्टियाँ: पहले कमज़ोर समूह, फिर मज़बूत।`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "पहले से मौजूद एक तस्वीर। इसे इस्तेमाल करना अनुमत है, यदि इसे उद्धृत और स्पष्ट रूप से रूपांतरित किया जाए।", facts: () => [['must', "पूरा श्रेय दें"]] },
  transform: { text: "विद्यार्थी का काम: स्रोत पट्टियों में कटा, खिसकाया, फैलाया और उस पर चित्रित किया गया। बदलाव कृति में दिखता है।", facts: () => [['must', "केवल नकल से आगे बढ़ें"]] },
  cite: { text: "छवि-संदर्भ: स्रोत कहाँ से आया, कृति के अपने फ़ील्ड में।", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "एक काल्पनिक विद्यार्थी-कृति: हल्के बोर्ड पर एक लाल वृत्त, तीन धूसर पट्टियाँ, एक नीला वर्ग।", facts: () => [['components', "3 आकृतियाँ"]] },
  describe: { text: "वर्णन: जो है उसे इंगित और सूचीबद्ध करें, अभी उसका निर्णय किए बिना।", facts: () => [['found', "लाल वृत्त, धूसर पट्टियाँ, नीला वर्ग"]] },
  analyze: { text: "विश्लेषण: घटक एक-दूसरे से कैसे क्रिया करते हैं। विरोधाभास (लाल बनाम धूसर) और संतुलन (वर्ग बनाम वृत्त)।", facts: () => [['principles', "विरोधाभास, संतुलन, दोहराव"]] },
  viewers: { text: "व्याख्या: दर्शक कृति को अपने अनुभवों से पढ़ते हैं। रचनाकार भी एक दर्शक है।", facts: () => [['readings', "3, सब अलग"]] },
  criteria: { text: "मूल्यांकन: दृश्य प्रमाण का उपयोग करके कृति की मानदंडों से तुलना करें। पोर्टफ़ोलियो के लिए, रूब्रिक के।", facts: () => [['criteria', "संश्लेषण, 2-D कौशल, विचार स्पष्ट"]] },
  context: { text: "संदर्भ: कृति कब, कहाँ, कैसे, क्यों और किसके द्वारा बनाई और देखी गई।", facts: () => M.CONTEXT.map(c => [c, "बनाई गई · देखी गई"]) },
  workP: { text: `दीवार पर एक काल्पनिक ${M.PHOTO.W} × ${M.PHOTO.H} इंच की कृति। उसके धूसर रंग दिखाते हैं कि हर भाग को कितनी रोशनी मिलती है।`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["लैंप चालू", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `${M.PHOTO.ANG}° पर दो मेल खाते लैंप, हर तरफ़ एक, केंद्र से ${M.PHOTO.L} इंच दूर।`, facts: () => [["एक लैंप: दूर का किनारा", `पास के किनारे का ${pc(M.ONE_LAMP)}`], ["दो लैंप: किनारा", `केंद्र का ${pc(M.TWO_LAMP)}`]] },
  camera: { text: `कृति की केंद्र-रेखा पर कैमरा, ${M.PHOTO.cam} इंच दूर, लेंस सतह के समानांतर।`, facts: () => [[`${M.PHOTO.tilt}° झुका`, `दूर का किनारा ${pc(M.KEY)} चौड़ा`]] },
  photo: { text: "कैमरा जो दर्ज करता है। अंत में कृति के किनारों तक काटा गया, उसके चारों ओर दीवार के बिना।", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `AP स्कोर के भार: Selected Works ${M.SW.weight}%; Sustained Investigation की चार पंक्तियाँ ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}।`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `पाठक: हर खंड को कम से कम ${M.READERS} पाठक स्वतंत्र रूप से पढ़ते हैं; स्कोर अलग हों तो एक रीडिंग लीडर निर्णय करता है।`, facts: () => [["प्रति खंड पाठक", `कम से कम ${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design, 2025: ${M.N2025.toLocaleString('en-US')} विद्यार्थी। लाल: 3 और उससे ऊपर के स्कोर।`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "मेज़ पर बची उम्मीदवार कृतियाँ: कमज़ोर कौशल या संश्लेषण, या ऐसा विचार जो कृति में नहीं दिखता।", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `चुनी गईं ${n}: सबसे मज़बूत कौशल और संश्लेषण साथ, हर एक में उसका विचार दिखाई देता है।`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `कौशल ${M.POOL[i].skill} · संश्लेषण ${M.POOL[i].mpi}`]) },
};
