// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "समकालीन जीवन", sub: "रोज़मर्रा का जीवन, और समुदायों में उसकी तुलना",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "एक दिन, दो समुदाय",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "पंक्तियों के बीच पढ़ना", sub: "एक साहित्यिक पाठ: वह जो दिखाता है पर कहता कभी नहीं",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "कहानी सुनें", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>वाक्य ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "कहानी क्या संकेत देती है",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "दो स्रोतों से निष्कर्ष निकालना", sub: "एक चार्ट, एक रिपोर्ट, और दोनों से क्या निकलता है",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "स्तंभों से होकर रुझान",
  },
  {
    kicker: '5.3 · instructional guidance', title: "निर्देश-मार्गदर्शन", sub: "निर्देशों का एक सेट, सुना हुआ: क्या करना है, और क्यों",
    body: `
      <p class="lede">निर्देशात्मक मार्गदर्शन सुनने का एक कार्य-प्रकार है: एक रिकॉर्डिंग जो बताती है कि कोई काम कैसे करना है। प्रश्न पूछते हैं कि क्या करना है, किस क्रम में, और किसी कदम के पीछे का कारण।</p>
      <p>एक दौड़ के आयोजक का संदेश (Atlas के लिए लिखा गया; स्पेन से बोला गया):</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "गाइड सुनें", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>चरण <b>आदेश</b> हैं (${es("inscríbete, recoge, bebe, para, avisa")}); निषेधात्मक आदेश subjunctive रूप लेता है (${es("no estrenes")})। क्रम बताने वाले शब्दों पर ध्यान दें: ${es("primero, antes de, después, por último, si…")}।</p>
      <p>लाल चरण को अनुमान चाहिए। ${es(M.STEPS[M.STEP_INFER].es)} कोई कारण नहीं देता; आप उसे जोड़ते हैं: नए जूतों से छाले पड़ सकते हैं, इसलिए ऐसे जूते पहनें जिन्हें आप पहले से घिस चुके हैं। ${es("¿Por qué se recomienda no estrenar zapatillas?")} जैसा प्रश्न ठीक इसी की अपेक्षा करता है: निर्देश से उसके उद्देश्य तक का कदम।</p>
`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "पाँच चरण, एक जिसे पंक्तियों के बीच पढ़ना है",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "संदेह और निश्चय", sub: "प्रेरक शब्द तय करता है कि कौन-सा भाव (mood) आएगा",
    body: `
      <p class="lede">वही उपवाक्य अपने सामने की क्रिया के साथ भाव बदलता है। निश्चितता indicative रखती है; शक और खंडन subjunctive लेते हैं।</p>
      <p>चित्र का हर लीवर एक प्रेरक है; जैसे ही उसे दबाया जाता है, उपवाक्य की क्रिया पलट जाती है:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} समय-सारिणी स्वस्थ है</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjunctive</b>: ${M.MORE_DOUBT.subj.map(es).join(', ')}।</li>
        <li><b>Indicative</b>: ${M.MORE_DOUBT.ind.map(es).join(', ')}।</li>
      </ul>
      <p>जाल निषेध में है: ${es("creo que es")} लेकिन ${es("no creo que sea")}; ${es("dudo que sea")} लेकिन ${es("no dudo que es")}। पूछें कि क्या वक्ता उपवाक्य को सच के रूप में रखता है। अगर हाँ, तो indicative; अगर उस पर शक है, उसका खंडन है या वह सिर्फ़ संभव है, तो subjunctive।</p>
      <p>राय वाले कार्यों में इसकी लगातार ज़रूरत पड़ती है: ${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>
`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "एक लीवर उपवाक्य को पलट देता है",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "दूसरों के बारे में भावनाएँ", sub: "que + subjunctive, या infinitive",
    body: `
      <p class="lede">जब आप किसी और के किए पर प्रतिक्रिया देते हैं, तो उपवाक्य subjunctive लेता है। जब आप खुद जो करते हैं उस पर प्रतिक्रिया देते हैं, तो infinitive इस्तेमाल करें।</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) दो कर्ता, ${es('yo')} महसूस करता है और ${es('tú')} आता है: ${es('que')} + subjunctive (लाल)।</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) एक कर्ता: infinitive (नीला)।</li>
      </ul>
      <p>भावना और निर्णय के प्रेरक:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>वर्तमान subjunctive के रूप स्वर बदल देते हैं: <i>-ar</i> क्रियाएँ <i>e</i> लेती हैं (${es("hablar → hable, hables")}), <i>-er/-ir</i> क्रियाएँ <i>a</i> लेती हैं (${es("comer → coma; vivir → viva")}), जो yo रूप पर बने हैं (${es("tener → tengo → tenga; venir → vengo → venga")})।</p>
      <p>प्रोजेक्ट Q&A में ${es("Me sorprendió que…")} या ${es("Es una pena que…")} से प्रतिक्रिया देना उन संरचनाओं की विविधता दिखाता है जिन्हें भाषा-नियंत्रण वाली पंक्ति पुरस्कृत करती है।</p>
`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "दो कर्ता या एक",
  },
  {
    kicker: '5.6 · future and conditional', title: "योजनाएँ और परिकल्पनाएँ", sub: "क्या होगा, और क्या होता",
    body: `
      <p class="lede">भविष्य काल समय-रेखा पर एक योजना रखता है; conditional उसके ऊपर एक संभावना तैराता है।</p>
      <p>चित्र में दो योजनाएँ पट्टी पर उतरती हैं (नीला) और एक परिकल्पना उसके ऊपर मँडराती है (लाल):</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>दोनों पूरे infinitive पर बने हैं, हर एक के अंत का एक सेट:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>कुछ क्रियाएँ दोनों में धातु को छोटा कर देती हैं: ${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')} (${es("tendré, tendría")})।</p>
      <p>वर्तमान या भविष्य के बारे में एक परिकल्पना के लिए ढाँचा है ${es('si')} + imperfect subjunctive, फिर conditional: ${es(M.PLANS[2].es)} जिस बात का आपको भरोसा है उसके लिए भविष्य काल इस्तेमाल करें (${es("En veinte años, la música seguirá…")}), जो आप कल्पना करते हैं उसके लिए conditional, और आप Q&A के “अगर ऐसा हो तो” प्रश्नों का सही भाव में उत्तर देते हैं।</p>
`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "रेखा पर योजनाएँ, उसके ऊपर एक इच्छा",
  },
  {
    kicker: '5.7 · por and para', title: "Por और para", sub: "रास्ता, और लक्ष्य",
    body: `
      <p class="lede">दोनों का अनुवाद <i>के लिए</i> होता है, लेकिन वे अलग दिशाओं में देखते हैं: ${es('para')} आगे किसी लक्ष्य की ओर इशारा करता है; ${es('por')} रास्ते, कारण या अदला-बदली को देखता है।</p>
      <p>चित्र में एक यात्री ${es("por el centro")} चलता है (नीला, तय किया गया रास्ता) ${es("para Lima")} की ओर जाते हुए (लाल, गंतव्य):</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>एक झटपट परीक्षण: अगर आप <i>के उद्देश्य से</i>, <i>की ओर</i> या <i>(समय-सीमा) तक</i> कह सकते हैं, तो यह ${es('para')} है; अगर आप <i>से होकर</i>, <i>के कारण</i>, <i>के बदले में</i> या <i>के माध्यम से</i> कह सकते हैं, तो यह ${es('por')} है।</p>
      <p>${es('por')} के साथ स्थिर अभिव्यक्तियाँ पूरी सीख लेने लायक हैं: ${es("por eso")} (इसीलिए), ${es("por ejemplo")}, ${es("por fin")}, ${es("por lo tanto")} (इसलिए), ${es("por un lado… por otro…")}। आखिरी तीन वे जोड़ने वाले साधन हैं जिन्हें रूब्रिक खोजता है।</p>
`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "कस्बे से होकर, लक्ष्य की ओर",
  },
  {
    kicker: '5.8 · register', title: "रजिस्टर", sub: "जिससे आप बात कर रहे हैं, उससे आप कितने क़रीब खड़े हैं",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "दोस्त के लिए क़रीब, साक्षात्कारकर्ता के लिए दूर",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "बोलते-बोलते चूक सुधारना", sub: "निगरानी, सुधार, और स्वाभाविक भराव-शब्द",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "सुनें: एक चूक और उसका सुधार")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "एक चूक, नोटिस की गई और सुधारी गई",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "बोलते समय स्रोतों का उल्लेख", sub: "यह बताना कि हर विचार कहाँ से आया",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es("¿Cómo encontraste la información?")} or ${es("¿Qué fuente te ayudó más?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es("una entrevista con un músico de la comunidad, así que es una opinión de primera mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "हर स्रोत वक्ता से जुड़ा",
  },
  {
    kicker: '5.11 · cultural comparison', title: "सांस्कृतिक तुलना करना", sub: "दो समुदाय, पंक्ति-दर-पंक्ति",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "स्पेन", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "दो स्तंभ, पंक्ति-दर-पंक्ति जुड़े",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Project Q&A, विस्तार से", sub: "चार प्रश्न, हर एक 40 सेकंड, 9 अंक",
    body: `
      <p class="lede">आपकी प्रस्तुति के बाद, एक रिकॉर्ड किया गया वार्ताकार ${M.QA.qs.length} ऐसे प्रश्न पूछता है जो आपने नहीं देखे। आप हर एक को ${M.QA.plays} बार सुनते हैं, फिर ${M.QA.seconds} सेकंड उत्तर देते हैं। यह परीक्षा का 15% है और ${M.QA.points} अंक।</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>स्कोरिंग दिशानिर्देशों की चार पंक्तियाँ:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>हर उत्तर के लिए एक आकार, ${M.QA.seconds} सेकंड में लगभग चार वाक्य: ${M.QA.shape.join(' → ')}। पहले वाक्य में प्रश्न का उत्तर दें; एक कारण दें; अपने शोध से एक उदाहरण (उसका हवाला दें); और वापस जोड़ें, अधिमानतः किसी दृष्टिकोण से या अपने समुदाय से।</p>
      <p>ऊपर का प्रश्न 3 सीधे तुलना माँगता है; रूब्रिक को कम से कम एक उत्तर में उसकी ज़रूरत है, इसलिए अगर कोई प्रश्न न माँगे, तो उसे खुद लाएँ। प्रश्न 4 (${es('¿seguirá…?')}) भविष्य को न्योता देता है; एक “अगर ऐसा हो तो” conditional को।</p>
`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "एक प्रश्न, फिर 40 सेकंड",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "मैड्रिड में एक आम दिन: नाश्ता, तीसरे पहर के बीच मुख्य भोजन, दोपहर का नाश्ता, देर से रात का खाना। समय परिवार के हिसाब से बदलते हैं।", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "तुलना के लिए, एक अमेरिकी क़स्बे में एक सामान्य दिन।", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas के लिए लिखी गई एक कहानी। यह कभी नहीं कहती कि Lucía प्रवास कर रही है, या कि कोई दुखी है: यह दोनों दिखाती है।", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "अनुमान और उसके सुराग़" : p.clue > 0.5 && p.back < 0.5 ? "वह पंक्ति जो उसका संकेत देती है" : "अभी कुछ नहीं"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "वह निष्कर्ष जिसका चार्ट समर्थन करता है: हिस्सेदारी उम्र के साथ गिरती है। रिपोर्ट कारण देती है।", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "ऑडियो रिपोर्ट: कोरदोबा, अर्जेंटीना का एक संवाददाता और एक विद्यार्थी (Atlas के लिए लिखी गई)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "पाँच चरणों के रूप में एक दौड़-गाइड, हर एक आदेश। लाल वाला अपना कारण आपके अनुमान के लिए छोड़ देता है।", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["चरण बाहर", `${n} of ${M.STEPS.length}`], ['inferred', "पहले नए जूतों को आज़माकर ढीला करें"]]; } },
  levers: { text: "प्रेरक शब्द। निश्चय के लिए घुमाने पर उपवाक्य indicative में रहता है; संदेह या इनकार के लिए वह subjunctive लेता है।", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "उपवाक्य: हर बार वही शब्द, केवल क्रिया का भाव (mood) बदलता है।", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "दो कर्ता: एक व्यक्ति महसूस करता है, दूसरा करता है। Que + subjunctive।", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "एक कर्ता: वही व्यक्ति महसूस करता है और करता है। Infinitive।", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "समय, अभी से थोड़ा पहले से बाद तक।", facts: () => [['future', "योजनाएँ: होगा"], ['conditional', "परिकल्पनाएँ: होता"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "एक योजना, भविष्य में" : "एक परिकल्पना, conditional में, रेखा के ऊपर क्योंकि वह शायद न हो"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por: से होकर का रास्ता, कारण, अदला-बदली, साधन।", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para: गंतव्य, उद्देश्य, समय-सीमा, पानेवाला।", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "आप और वह व्यक्ति जिसे आप संबोधित करते हैं। यह अंतर रजिस्टर है: tú के लिए पास, usted के लिए दूर।", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "एक बोला हुआ वाक्य: चूक बनी रहती है (वह कही जा चुकी है), और सुधार उसके बाद आता है।", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "आपके स्रोत: एक लेख, एक साक्षात्कार, एक चार्ट।", facts: () => [['sources', '3']] },
  speaker: { text: "आप, प्रस्तुति देते हुए: हर विचार अपने स्रोत के नाम के साथ आता है।", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "ज़ोर से बोला गया एक उल्लेख।", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left}, ${M.COMPARE.right} के मुक़ाबले, पंक्ति-दर-पंक्ति जुड़ी हुई।`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "चार प्रश्न, हर एक दो बार सुना जाता है, पहले से कभी देखा नहीं होता।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "हर उत्तर के लिए चालीस सेकंड: लगभग चार वाक्य।", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
