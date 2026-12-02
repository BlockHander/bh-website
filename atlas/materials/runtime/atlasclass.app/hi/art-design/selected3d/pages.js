// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>हर कृति के लिए</th><th>सीमा</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>सभी पाँच क्षेत्र</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>क्षेत्र</th><th>काल्पनिक प्रविष्टि</th><th>उपयोग</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. कौशल</th><th>C. सामग्रियाँ, प्रक्रियाएँ, विचार</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "Selected Works और प्रस्तुति", sub: "दो दृश्य, संश्लेषण और लिखित प्रमाण",
    body: `<p class="lede">Selected Works खंड AP 3-D Art and Design पोर्टफ़ोलियो के अंकों का ${M.pc(M.SW.weight)} है: ${M.SW.works} तैयार कृतियाँ, हर एक ${M.SW.views} दृश्यों से खींची गई, कुल ${M.IMAGES} चित्र।</p>
      ${q("This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.", `${CED}, Selected Works Section`)}
      <p>जहाँ Sustained Investigation (${M.pc(M.SI.weight)}, ${M.SI.images} चित्र, अध्याय 5) एक ही जिज्ञासा से उगती कृतियों का समूह दिखाता है, वहीं Selected Works आपकी सबसे अच्छी तैयार कृतियाँ दिखाता है। आकृति में एक कैमरा पाँच काल्पनिक कृतियों में से हर एक के दो दृश्य बारी-बारी से लेता है, और बोर्ड ${M.IMAGES} चित्रों से भरता है: दृश्य 1 (लाल) ऊपर, दृश्य 2 (नीला) नीचे।</p>
      <p>हर कृति के लिए आप पाँच छोटे क्षेत्र भी लिखते हैं: दृश्य रूप से स्पष्ट विचार, सामग्रियाँ, प्रक्रियाएँ, कोई डिजिटल औज़ार, और चित्र का उद्धरण। पाँचों कृतियों पर एक साथ, समग्र रूप से, एक रूब्रिक पर 1 से 5 तक अंक मिलते हैं।</p>
      <p>यह अध्याय उसी क्रम में चलता है जिसमें आप काम करेंगे: पाँच चुनना, हर एक के दो दृश्य लेना, उन्हें अच्छी तरह खींचना, क्षेत्र लिखना, संश्लेषण का क्या अर्थ है, रूब्रिक और उसके निर्णय-नियम कैसे काम करते हैं, कलात्मक ईमानदारी, और जमा करना।</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "पाँच कृतियाँ, हर एक के दो दृश्य",
  },
  {
    kicker: "SW", title: "पाँच चुनना", sub: "संबंधित, असंबंधित, या दोनों",
    body: `<p class="lede">वे पाँच कृतियाँ चुनें जो संश्लेषण और 3-D कौशल को सबसे अच्छा दिखाती हैं। उन्हें एक साथ संबंधित होना ज़रूरी नहीं।</p>
      ${q("Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.", `${CED}, Selected Works Section`)}
      <p>आकृति तीनों में से गुज़रती है: एक मुड़े रूप (लाल) की पाँच विविधताएँ, पाँच कृतियाँ जिनमें कुछ भी समान नहीं, और परिवार की तीन के साथ दो अन्य। नीले निशान उन कृतियों को दर्शाते हैं जो Sustained Investigation में भी इस्तेमाल हुईं, जिसकी अनुमति है पर ज़रूरी नहीं।</p>
      <ul>
        <li><b>कोई भी माध्यम।</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ CED संभावनाओं में आकृतिमूलक या अमूर्त मूर्तिकला, वास्तुशिल्प मॉडल, धातु-कार्य, मृद्भांड, काँच-कार्य, संस्थापन, प्रदर्शन, असेंबलेज और 3-D कपड़ा व रेशा कलाओं को सूचीबद्ध करता है; वीडियो या फ़िल्म के स्थिर चित्र स्वीकार्य हैं।</li>
        <li><b>पहले 3-D कौशल।</b> 3-D पोर्टफ़ोलियो में संबंधित रेखाचित्र (मूर्ति का अवधारणा-रेखाचित्र, फ़र्श-योजना) शामिल हो सकते हैं, पर इस खंड के लिए CED कहता है कि पोर्टफ़ोलियो ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>रूब्रिक के लिए चुनें।</b> एक कमज़ोर कृति समग्र अंक को नीचे खींच लेती है। वे पाँच चुनें जिनमें सामग्री, प्रक्रिया और विचार सबसे साफ़ साथ काम करते हैं और जिनमें बनावट सबसे निपुण है, वे नहीं जो आपको सबसे ज़्यादा पसंद हैं या जिन पर सबसे लंबे समय तक काम किया।</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "संबंधित, असंबंधित, या दोनों",
  },
  {
    kicker: "SW", title: "हर कृति के दो दृश्य", sub: "एक तस्वीर गोलाकार रूप को क्यों नहीं दिखा सकती",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "दृश्य 2 कृति के चारों ओर घूमता है",
  },
  {
    kicker: '6.3', title: "3-D कृति की तस्वीर खींचना", sub: "रोशनी, फ़ोकस, स्पष्टता और सादी पृष्ठभूमि",
    body: `<p class="lede">मूल्यांकनकर्ता केवल आपकी तस्वीरें देखते हैं, इसलिए जहाँ तक अंकों का सवाल है, तस्वीरें ही कृति हैं।</p>
      ${q("पोर्टफ़ोलियो के लिए कला और डिज़ाइन की कृतियों और प्रक्रिया-दस्तावेज़ीकरण की डिजिटल तस्वीर लेते समय, पठनीयता सुनिश्चित करने के लिए हर छवि की रोशनी, फ़ोकस और समग्र स्पष्टता जाँचना ज़रूरी है।", CED)}
      ${q("Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.", `${CED}, Photographing Artwork`)}
      <p>आकृति चरणों को क्रम से चलाती है। कृति के पीछे का अव्यवस्था (धूसर) एक सादी सतह को जगह देता है। फ़्रेम (लाल) तब तक पास आता है जब तक कृति उसकी चौड़ाई का ${M.pc(M.PHOTO.work / M.PHOTO.wide)} की जगह ${M.pc(M.PHOTO.work / M.PHOTO.tight)} नहीं भर देती, और पूरी कृति अब भी उसके भीतर रहती है। फिर रोशनी, फ़ोकस और स्पष्टता जाँची जाती हैं।</p>
      <ul>
        <li><b>रोशनी</b> एक ओर से, कोमल की हुई, ताकि रूप अपनी रोशनी और छाया से दिखे; सपाट सामने की रोशनी 3-D कृति को सपाट दिखाती है।</li>
        <li><b>फ़ोकस</b> कृति पर, पूरा रूप साफ़; ट्राइपॉड और टाइमर हिलने से बचाते हैं।</li>
        <li><b>सादी पृष्ठभूमि</b>: एक दीवार या एक तटस्थ रंग की मुड़ी हुई कागज़ की चादर, चित्र में और कुछ नहीं।</li>
        <li><b>पूरी और बिना विकृति के</b>: कैमरा कृति के बराबर स्तर पर और इतना पीछे कि लेंस उसे खींचे नहीं।</li>
      </ul>
      <p>CED यह भी सलाह देता है कि उच्च-रिज़ॉल्यूशन फ़ाइल में संपादन करें और फिर प्रस्तुति के विनिर्देशों को पूरा करने वाली एक प्रति सहेजें, और चित्रों को एक से ज़्यादा जगह रखें।</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "साफ़, भरें, जाँचें",
  },
  {
    kicker: "SW", title: "लिखित फ़ील्ड", sub: "हर कृति के लिए पाँच छोटे उत्तर, कड़ी सीमाओं के साथ",
    body: `<p class="lede">पाँचों कृतियों में से हर एक के लिए आप लिखकर बताते हैं: दृश्य रूप से स्पष्ट विचार, सामग्रियाँ और प्रक्रियाएँ, साथ में डिजिटल औज़ार और चित्र का उद्धरण। हर सीमा अक्षर गिनती है, रिक्त स्थानों सहित।</p>
      ${fieldTable}
      <p>यानी प्रति कृति अधिकतम ${M.PER_WORK} अक्षर, सभी ${M.SW.works} के लिए ${M.ALL_WORKS}। ध्यान दें कि यहाँ प्रक्रियाओं को ${F('processes').max} अक्षर मिलते हैं, जबकि Sustained Investigation में हर चित्र के लिए ${M.SI_PROCESSES}।</p>
      <p>आकृति में हर पट्टी अपनी सीमा जितनी लंबी है, और लाल भराव एक काल्पनिक मुड़े गत्ते की मूर्ति के लिए एक काल्पनिक विद्यार्थी की प्रविष्टि है:</p>
      ${exTable}
      <ul>
        <li><b>क्या गिना जाता है।</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>विचार दिखना चाहिए।</b> क्षेत्र ‘Idea(s) visually evident’ है: वह विचार लिखें जो दर्शक कृति में देख सके, कोई पृष्ठभूमि-कथा नहीं जो कृति नहीं दिखाती।</li>
        <li><b>AI सामग्री नहीं है।</b> रूब्रिक की शब्दावली: ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "पाँच क्षेत्र, पाँच सीमाएँ",
  },
  {
    kicker: '6.5', title: "सामग्रियाँ और प्रक्रियाएँ लिखना", sub: "उसके लिए विशिष्ट शब्द जो दर्शक नहीं देख सकता",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "मिले हुए कागज़ पर जली टहनी",
  },
  {
    kicker: '6.6', title: "संश्लेषण", sub: "असंबंधित, संबंधित, संश्लेषित",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "अलग, संबद्ध, एक",
  },
  {
    kicker: "SW", title: "1–5 का रूब्रिक", sub: "लिखित प्रमाण, 3-D कौशल, और सामग्रियाँ, प्रक्रियाएँ और विचार",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "पाँच सीढ़ियाँ",
  },
  {
    kicker: "SW", title: "निर्णय-नियम", sub: "जब लेखन अंकों को 2 पर सीमित कर देता है",
    body: `<p class="lede">दो नियम लेखन को उत्कृष्ट कृति को भी रोकने देते हैं।</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}, Selected Works rubric, decision rule A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}, Selected Works rubric, General Scoring Notes`)}
      <p>आकृति तीन काल्पनिक पोर्टफ़ोलियो चलाती है। धूसर गेंद उस स्तंभ को दर्शाती है जिससे दृश्य प्रमाण मेल खाता है; लाल निशान सबसे ऊँचा अंक है जिस तक पोर्टफ़ोलियो पहुँच सकता है। जब कोई नियम लागू होता है तो 2 और 3 के बीच नीली दीवार खड़ी होती है:</p>
      <table class="data"><tr><th>काल्पनिक पोर्टफ़ोलियो</th><th>दृश्य प्रमाण</th><th>पहुँच सकता है</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>नियम दूसरी ओर भी चलता है: ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ हर कृति के लिए तीनों को पहचानना, उसके चित्रों से स्पष्ट रूप से संबंधित, पोर्टफ़ोलियो में अंकों की सबसे सस्ती सुरक्षा है।</p>
      <p><b>AI और रचनाकारिता।</b> ‘Automated imagery is not evidence of skill.’ रूब्रिक जनरेटिव AI की अनुमति केवल शुरू में देता है: ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, और ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ अनुमति नहीं: ‘Use of generative AI tools to create final submitted artwork is prohibited’, जिसमें ‘generative AI features embedded in digital editing tools’ भी शामिल हैं। यदि किसी अंतिम कृति में जनरेटिव चित्र हैं, तो मूल्यांकनकर्ता ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "2 पर सीमा",
  },
  {
    kicker: "SW", title: "कलात्मक ईमानदारी", sub: "उद्धृत करें, रूपांतरित करें, एक बार जमा करें",
    body: `<p class="lede">‘All submitted work must be the student’s original creation.’ स्रोत का उपयोग करने की अनुमति है; उसकी नकल करने की नहीं।</p>
      ${q("Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.", `${CED}, Selected Works Section`)}
      <p>आकृति नियम दिखाती है: पहले से मौजूद एक चित्र (नीला) उद्धृत किया जाता है, और उससे एक नया रूप (लाल) परत-दर-परत तब तक बनाया जाता है जब तक वह स्पष्ट रूप से एक अलग, त्रि-आयामी कृति न बन जाए। जो कृति पहले से मौजूद सामग्री का उपयोग करती है उसे यह करना होगा:</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (Image Citation क्षेत्र, ${F('citation').max} अक्षर);</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>हर कृति के लिए एक पोर्टफ़ोलियो।</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ कोई कृति आपके 3-D पोर्टफ़ोलियो के दोनों खंडों में आ सकती है, पर आपके 2-D या Drawing पोर्टफ़ोलियो में भी नहीं, और बाद के वर्ष में दोबारा जमा करना पूरी तरह अलग कृति होनी चाहिए।</p>
      <p><b>घोषणा।</b> जमा करते समय आप पुष्टि करते हैं:</p>
      ${q(M.ATTEST, `${CED}, Artistic Integrity Agreement`)}
      <p>पहले से मौजूद कृतियों का श्रेय न देना, अंतिम जमा कृति के लिए जनरेटिव AI औज़ारों का उपयोग करना, या दूसरे की कृति को अपनी बताना College Board को अंक रद्द करने की ओर ले जा सकता है।</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "उद्धृत, फिर रूपांतरित",
  },
  {
    kicker: "SW", title: "जमा करना", sub: "AP Digital Portfolio और समय-सीमा",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "दस चित्र, अपलोड किए गए",
  },
  {
    kicker: "SW", title: "सारांश: Selected Works", sub: "एक पृष्ठ पर खंड",
    body: `<p class="lede">${M.SW.works} कृतियाँ × ${M.SW.views} दृश्य = ${M.IMAGES} चित्र, पोर्टफ़ोलियो का ${M.pc(M.SW.weight)}, 1 से 5 तक साथ-साथ अंकित।</p>
      <ul>
        <li><b>चुनें</b> पाँच कृतियाँ जो संश्लेषण और 3-D कौशल को सबसे अच्छा दिखाती हैं: संबंधित, असंबद्ध या दोनों; वे Sustained Investigation में भी हो सकती हैं।</li>
        <li><b>दो दृश्य</b> हर एक के, पूरे, अलग जानकारी दिखाने के लिए चुने गए (गहराई, पिछला हिस्सा, रिक्त स्थान), अक्सर लगभग चौथाई चक्कर के अंतर पर; विवरण दृश्य नहीं है।</li>
        <li><b>तस्वीर खींचें</b> पठनीयता के लिए: रोशनी, फ़ोकस, समग्र स्पष्टता, सादी पृष्ठभूमि, कृति फ़्रेम को भरती हुई।</li>
        <li><b>लिखें</b> प्रति कृति पाँच क्षेत्र: दृश्य रूप से स्पष्ट विचार ${F('ideas').max}, सामग्रियाँ ${F('materials').max}, प्रक्रियाएँ ${F('processes').max}, डिजिटल औज़ार ${F('tools').max}, चित्र उद्धरण ${F('citation').max} अक्षर। विशिष्ट रहें: ‘${TS.materials}’, ‘${TP.materials}’ नहीं।</li>
        <li><b>संश्लेषण</b>: असंबद्ध, संबद्ध, संश्लेषित; रूब्रिक C ‘बहुत कम या नहीं’ से ‘evident and demonstrate synthesis’ तक चलता है।</li>
        <li><b>रूब्रिक</b>: A लिखित प्रमाण, B 3-D कौशल, C सामग्रियाँ, प्रक्रियाएँ और विचार, प्रमाण की प्रबलता पर आँके गए। जो लेखन सामग्रियों, प्रक्रियाओं और विचारों को नहीं पहचानता, या पूरी तरह असंबद्ध है, वह अंकों को ${M.CAP} पर सीमित कर देता है।</li>
        <li><b>ईमानदारी</b>: किसी भी स्रोत को उद्धृत करें और दिखते तौर पर रूपांतरित करें; अंतिम कृति में जनरेटिव AI नहीं; हर कृति के लिए एक पोर्टफ़ोलियो; घोषणा।</li>
        <li><b>जमा करें</b> AP Digital Portfolio के माध्यम से ${M.SUBMIT.due}, ${M.SUBMIT.time} तक।</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "पाँच काल्पनिक कृतियाँ, हर एक अलग रूप: ढेर की हुई, मेहराबदार, मुड़ी हुई, छेदी हुई और घुमाई हुई। Selected Works में वे संबंधित, असंबद्ध या दोनों हो सकती हैं।", facts: () => [['works', `${M.SW.works}`], ["दृश्य प्रत्येक", `${M.SW.views}`], ["अंकों का हिस्सा", M.pc(M.SW.weight)]] },
  images: { text: "दस चित्र: हर कृति के दो दृश्य, दृश्य 1 ऊपर और दृश्य 2 नीचे, जैसे कैमरे ने देखे।", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "कैमरा दृश्य 1 तीन-चौथाई कोण पर लेता है, फिर दृश्य 2 के लिए कृति के चारों ओर चौथाई चक्कर घूमता है।", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["दृश्यों के बीच अंतर", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["सभी चित्र", `${M.IMAGES}`]]; } },
  plinths: { text: "पाँच स्थान: Selected Works ठीक पाँच कृतियाँ हैं।", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "संबंधित कृतियों का समूह: एक मुड़ा रूप, ऊँचाई और घुमाव में बदला हुआ। संबंधित कृतियों की अनुमति है, ज़रूरी नहीं।", facts: s => [['now', set(s).name], ["परिवार में से", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "असंबद्ध कृतियाँ: हर एक का अपना रूप और विचार। असंबद्ध कृतियों की प्रस्तुति उतनी ही मान्य है जितनी संबंधित समूह की।", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Sustained Investigation खंड में भी प्रस्तुत कृतियाँ: वे हो सकती हैं, पर ज़रूरी नहीं।", facts: s => [["SI में भी", `${set(s).si.length}`]] },
  subject: { text: "एक काल्पनिक कृति जो खुद को छिपाती है: सामने से केवल तल; गोला और भुजा उसके पीछे हैं।", facts: () => [['parts', "सामने का तल, गोला, भुजा"]] },
  view1: { text: "दृश्य 1, सामने से सीधे: यह तल दिखाता है और उसके पीछे कुछ नहीं।", facts: () => [['angle', '0°']] },
  view2: { text: "दृश्य 2, कृति के चारों ओर घुमाया गया। कैमरे से d मुड़ा फलक अपनी असली गहराई का sin d दिखाता है।", facts: s => [["दृश्य 1 से", deg(v2(s))], ["दिखी हुई बगल", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "एक विवरण-शॉट: कृति के एक हिस्से का क्लोज़-अप। यह पूरी कृति का दूसरा दृश्य नहीं है।", facts: () => [['use', "दो दृश्यों में से एक नहीं"]] },
  sweep: { text: "कृति के पीछे और नीचे एक सादी, समान सतह, ताकि कुछ भी उससे होड़ न करे।", facts: () => [['tone', "एक तटस्थ रंग"]] },
  clutter: { text: "एक ध्यान भटकाने वाली पृष्ठभूमि: CED ‘distracting backgrounds’ को उन दोषों में गिनता है जो सफलता में सहायक नहीं होते।", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "चित्र में"]] },
  frame: { text: "तस्वीर का फ़्रेम: पूरी कृति उसके भीतर, उसे भरती हुई, कुछ कटा हुआ नहीं।", facts: s => [["कृति भरती है", `अपनी चौड़ाई का ${M.pc(M.fill(M.U(s, 'photo')))}`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "खींची जा रही कृति, पूरी, एक नीचे चबूतरे पर।", facts: () => [['check', "रोशनी, फ़ोकस, समग्र स्पष्टता"]] },
  photocam: { text: "कैमरा, कृति के बराबर स्तर पर और उसके सामने सीधा, ताकि कृति विकृत न हो।", facts: () => [['height', "कृति का मध्य"]] },
  limits: { text: "हर कृति के पाँच क्षेत्र, हर एक अपनी अक्षर-सीमा जितना लंबा, रिक्त स्थानों सहित।", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["प्रति कृति", `${M.PER_WORK}`]] },
  typed: { text: "एक काल्पनिक कृति के लिए एक काल्पनिक विद्यार्थी की प्रविष्टि, क्षेत्र दर क्षेत्र टाइप की गई।", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "जले सिरे वाली टहनी, कोयले की तरह इस्तेमाल हुई। ‘Burned twig’ वह बताता है जो ‘charcoal’ छिपाता है।", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "वह आधार जिस पर तीनों घटक खड़े हैं।", facts: () => [['components', "सामग्रियाँ, प्रक्रियाएँ, विचार"]] },
  components: { text: "एक सामग्री, एक प्रक्रिया और एक विचार: अलग हों तो असंबद्ध; सीध में और छूते हुए, संबद्ध।", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["रूब्रिक C", t.c]]; } },
  unified: { text: "एक संश्लेषित कृति: तीनों एक परिणाम में एकीकृत, संपूर्ण हिस्सों से बड़ा।", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["अंक", t.pts]]; } },
  steps: { text: "Selected Works रूब्रिक के पाँच अंक, हर एक अपने कौशल-स्तर के साथ।", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "रूब्रिक और उसके निर्णय-नियमों के अंतर्गत यह काल्पनिक पोर्टफ़ोलियो जो सबसे ऊँचा अंक पा सकता है।", facts: s => { const c = kase(s); return [['portfolio', c.name], ["पहुँच सकता है", `${M.best(c)}`]]; } },
  evidence: { text: "जहाँ केवल दृश्य प्रमाण पोर्टफ़ोलियो को रखेगा: वह स्तंभ जिसके वर्णनों से वह सबसे अच्छा मेल खाता है।", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "एक निर्णय-नियम: जो लेखन सामग्रियों, प्रक्रियाओं और विचारों को नहीं पहचानता, या कृतियों से पूरी तरह असंबद्ध है, वह अंकों को 2 पर सीमित कर देता है।", facts: s => [["अब लागू", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "पहले से मौजूद एक चित्र: Image Citation क्षेत्र में उसे पूरा श्रेय दिया जाना चाहिए।", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "विद्यार्थी की कृति: स्रोत जो अभ्यास, प्रयोग और संशोधन से एक नए, त्रि-आयामी रूप में दिखते तौर पर रूपांतरित हुआ।", facts: s => [["परतें बनीं", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio, जहाँ कृतियाँ अपलोड और जमा की जाती हैं, केवल डिजिटल रूप में।", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "दस चित्र: पाँच कृतियों में से हर एक के दो दृश्य।", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
