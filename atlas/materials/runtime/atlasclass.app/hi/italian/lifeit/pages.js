// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "समकालीन जीवन", sub: "रोज़मर्रा का जीवन, और समुदायों में उसकी तुलना",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "एक दिन, दो समुदाय",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "पंक्तियों के बीच पढ़ना", sub: "एक साहित्यिक पाठ: वह जो दिखाता है पर कहता कभी नहीं",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "कहानी सुनें", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>वाक्य ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "कहानी क्या संकेत देती है",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "दो स्रोतों से निष्कर्ष निकालना", sub: "एक चार्ट, एक रिपोर्ट, और दोनों से क्या निकलता है",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "स्तंभों से होकर रुझान",
  },
  {
    kicker: '5.3 · instructional guidance', title: "निर्देश-मार्गदर्शन", sub: "निर्देशों का एक सेट, सुना हुआ: क्या करना है, और क्यों",
    body: `
      <p class="lede">निर्देशात्मक मार्गदर्शन सुनने का एक कार्य-प्रकार है: एक रिकॉर्डिंग जो बताती है कि कोई काम कैसे करें। प्रश्न पूछते हैं कि क्या करना है, किस क्रम में, और किसी चरण के पीछे का कारण।</p>
      <p>एक दौड़ के आयोजक का संदेश (Atlas के लिए लिखा गया):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "गाइड सुनें", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>ये चरण <b>आदेश</b> हैं (${it("iscriviti, ritira, bevi, fermati, avvisa")}); निषेधात्मक tu आदेश ${it('non')} + क्रिया का मूल रूप है (${it("non mettere")})। उन शब्दों को सुनें जो उन्हें क्रम देते हैं: ${it("prima, entro, poi, infine, se…")}।</p>
      <p>लाल चरण को अनुमान चाहिए। ${it(M.STEPS[M.STEP_INFER].it)} कोई कारण नहीं देता; आप उसे जोड़ते हैं: नए जूतों से छाले पड़ सकते हैं, इसलिए वे जूते पहनें जो आप पहले ही घिस चुके हैं। ${it("Perché si consiglia di non mettere scarpe nuove?")} जैसा प्रश्न निर्देश से उसके उद्देश्य तक ठीक यही कदम अपेक्षित करता है।</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "पाँच चरण, एक जिसे पंक्तियों के बीच पढ़ना है",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "राय, संदेह और निश्चितता", sub: "प्रेरक शब्द तय करता है कि कौन-सा भाव (mood) आएगा",
    body: `
      <p class="lede">वही उपवाक्य अपने सामने वाली क्रिया के साथ भाव बदलता है। इतालवी में निश्चितता निश्चयार्थक रखती है, और राय व संदेह दोनों संभावनार्थक लेते हैं (${it("il congiuntivo")})।</p>
      <p>आकृति का हर उत्तोलक एक प्रेरक है; जैसे ही उसे घुमाया जाता है, उपवाक्य की क्रिया पलट जाती है:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} आहार स्वास्थ्यप्रद है</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>: ${M.MORE_DOUBT.subj.map(it).join(', ')}।</li>
        <li><b>निश्चयार्थक</b>: ${M.MORE_DOUBT.ind.map(it).join(', ')}।</li>
      </ul>
      <p>अंग्रेज़ी और स्पेनिश बोलने वालों के लिए चौंकाने वाली बात ${it("credo che")} और ${it("penso che")} है: राय को तथ्य की तरह प्रस्तुत नहीं किया जाता, इसलिए मानक इतालवी उसे संभावनार्थक में रखती है: ${it("Credo che sia vero")}। आप बोलचाल में निश्चयार्थक सुनेंगे, पर परीक्षा में congiuntivo नियंत्रण दिखाता है। ${it("Secondo me")} प्रश्न से ही बच निकलता है: ${it("Secondo me la dieta è sana")}।</p>
      <p>राय वाले कार्यों को इसकी लगातार ज़रूरत होती है: ${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "एक लीवर उपवाक्य को पलट देता है",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "दूसरों के बारे में भावनाएँ", sub: "che + संभावनार्थक, या di + क्रिया का मूल रूप",
    body: `
      <p class="lede">जब आप किसी और के काम पर प्रतिक्रिया देते हैं, तो उपवाक्य संभावनार्थक लेता है। जब आप अपने ही किए पर प्रतिक्रिया देते हैं, तो ${it('di')} + क्रिया का मूल रूप इस्तेमाल करें।</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) दो कर्ता, ${it('io')} महसूस करता है और ${it('tu')} आता है: ${it('che')} + congiuntivo (लाल)।</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) एक कर्ता: ${it('di')} + क्रिया का मूल रूप (नीला)।</li>
      </ul>
      <p>भावना और निर्णय के प्रेरक:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>वर्तमान संभावनार्थक रूप स्वर बदलते हैं: <i>-are</i> क्रियाएँ <i>i</i> लेती हैं (${it("parlare → parli")}), <i>-ere/-ire</i> क्रियाएँ <i>a</i> लेती हैं (${it("prendere → prenda; dormire → dorma")}), जो io रूप (${it("venire → vengo → venga; fare → faccio → faccia")}) पर बने हैं। तीनों एकवचन रूप एक जैसे हैं, इसीलिए ${it("che tu venga")} अपना ${it('tu')} रखता है।</p>
      <p>प्रोजेक्ट प्रश्नोत्तर में, ${it("Mi ha sorpreso che…")} या ${it("È un peccato che…")} से प्रतिक्रिया देना संरचनाओं की वह विविधता दिखाता है जिसे भाषा-नियंत्रण वाली पंक्ति पुरस्कृत करती है।</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "दो कर्ता या एक",
  },
  {
    kicker: '5.6 · future and conditional', title: "योजनाएँ और परिकल्पनाएँ", sub: "क्या होगा, और क्या होता",
    body: `
      <p class="lede">भविष्य समय-रेखा पर एक योजना रखता है; सशर्त उसके ऊपर एक संभावना तैराता है।</p>
      <p>आकृति में, दो योजनाएँ पट्टी पर उतरती हैं (नीली) और एक परिकल्पना उसके ऊपर मँडराती है (लाल):</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>दोनों क्रिया के मूल रूप पर बने हैं (-are क्रियाएँ अपना <i>a</i> बदलकर <i>e</i> कर लेती हैं: ${it("parlare → parler-")}), हर एक के अंतों का एक ही समूह:</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>कुछ क्रियाएँ दोनों में धातु-रूप छोटा कर लेती हैं: ${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')} (${it("avrò, avrei")})। वर्तनी ध्वनि बनाए रखती है: ${it("cercare → cercherò")}, ${it("mangiare → mangerò")}।</p>
      <p>दो इतालवी आदतें: रोज़ की बोलचाल अक्सर निकट भविष्य के लिए वर्तमान का उपयोग करती है (${it("Domani parto")}), और सशर्त अनुरोध को नरम करता है (${it("Vorrei un caffè")}, ${it("Potrebbe ripetere?")})। किसी परिकल्पना के लिए, ${it('se')} + congiuntivo imperfetto, फिर सशर्त: ${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "रेखा पर योजनाएँ, उसके ऊपर एक इच्छा",
  },
  {
    kicker: '5.7 · prepositions', title: "स्थान के पूर्वसर्ग", sub: "a, in, da, per, और उन्हें जोड़ने वाला उपपद",
    body: `
      <p class="lede">इतालवी के स्थान वाले छोटे शब्द इससे चलते हैं कि उनके बाद क्या आता है, सिर्फ़ अर्थ से नहीं: ${it("a Roma")} पर ${it("in Italia")}।</p>
      <p>आकृति में एक यात्री ${it("da Milano")} से निकलता है, ${it("per Firenze")} (नीला, रास्ता) से गुज़रता है और ${it("a Napoli")} (लाल, गंतव्य) पहुँचता है:</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>निश्चित उपपद से पहले, पाँच पूर्वसर्ग उसके साथ मिलकर एक शब्द बन जाते हैं (${it("le preposizioni articolate")}):</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>तो ${it("vado al cinema")}, ${it("torno dall’ufficio")}, ${it("il libro della professoressa")}, ${it("nel 2027")}। विशेषण या विशेषक वाला क्षेत्र या देश भी उपपद लेता है: ${it("in Italia")} पर ${it("nell’Italia del Sud")}।</p>
      <p>साबुत सीखने लायक़ स्थिर अभिव्यक्तियाँ: ${it("a casa")}, ${it("in centro")}, ${it("da solo")}, ${it("per esempio")}, ${it("di solito")}।</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "से, होकर, को",
  },
  {
    kicker: '5.8 · register', title: "रजिस्टर", sub: "जिससे आप बात कर रहे हैं, उससे आप कितने क़रीब खड़े हैं",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "दोस्त के लिए क़रीब, साक्षात्कारकर्ता के लिए दूर",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "बोलते-बोलते चूक सुधारना", sub: "निगरानी, सुधार, और स्वाभाविक भराव-शब्द",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "सुनें: एक चूक और उसका सुधार")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "एक चूक, नोटिस की गई और सुधारी गई",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "बोलते समय स्रोतों का उल्लेख", sub: "यह बताना कि हर विचार कहाँ से आया",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it("Come hai trovato le informazioni?")} or ${it("Quale fonte ti è stata più utile?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it("un’intervista a un musicista della comunità, quindi un’opinione di prima mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "हर स्रोत वक्ता से जुड़ा",
  },
  {
    kicker: '5.11 · cultural comparison', title: "सांस्कृतिक तुलना करना", sub: "दो समुदाय, पंक्ति-दर-पंक्ति",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "इटली", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "दो स्तंभ, पंक्ति-दर-पंक्ति जुड़े",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Project Q&A, विस्तार से", sub: "चार प्रश्न, हर एक 40 सेकंड, 9 अंक",
    body: `
      <p class="lede">आपकी प्रस्तुति के बाद, एक रिकॉर्ड किया हुआ वार्ताकार आपसे ${M.QA.qs.length} प्रश्न पूछता है जो आपने पहले नहीं देखे। आप हर एक को ${M.QA.plays} बार सुनते हैं, फिर ${M.QA.seconds} सेकंड तक उत्तर देते हैं। यह परीक्षा का 15% है और ${M.QA.points} अंक का।</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>अंक-निर्देशों की चार पंक्तियाँ:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>हर उत्तर के लिए एक ढाँचा, ${M.QA.seconds} सेकंड में लगभग चार वाक्य: ${M.QA.shape.join(' → ')}। पहले वाक्य में प्रश्न का उत्तर दें; एक कारण दें; अपने शोध से एक उदाहरण (उसका हवाला दें); और वापस जोड़ें, आदर्श रूप से किसी दृष्टिकोण से या अपने समुदाय से।</p>
      <p>ऊपर का प्रश्न 3 सीधे तुलना माँगता है; रूब्रिक को वह कम से कम एक उत्तर में चाहिए, इसलिए यदि कोई प्रश्न न माँगे, तो उसे ख़ुद लाएँ। प्रश्न 4 (${it("sarà ancora…?")}) भविष्य को न्योता देता है; एक “क्या हो अगर” सशर्त को न्योता देता है; ${it("Penso che…")} congiuntivo को न्योता देता है।</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "एक प्रश्न, फिर 40 सेकंड",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "इटली में एक आम दिन: नाश्ता, एक के आसपास दोपहर का भोजन, दोपहर का नाश्ता, साढ़े आठ के आसपास रात का भोजन। समय परिवार और क्षेत्र के अनुसार बदलता है।", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "तुलना के लिए, एक अमेरिकी क़स्बे में एक सामान्य दिन।", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas के लिए लिखी एक कहानी। वह कभी नहीं कहती कि जूलिया प्रवास कर रही है, या कि कोई दुखी है: वह दोनों दिखाती है।", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "अनुमान और उसके सुराग़" : p.clue > 0.5 && p.back < 0.5 ? "वह पंक्ति जो उसका संकेत देती है" : "अभी कुछ नहीं"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "वह निष्कर्ष जिसका चार्ट समर्थन करता है: हिस्सेदारी उम्र के साथ गिरती है। रिपोर्ट कारण देती है।", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "ऑडियो रिपोर्ट: एक संवाददाता और बोलोन्या का एक छात्र (Atlas के लिए लिखी गई)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "पाँच चरणों के रूप में एक दौड़-गाइड, हर एक आदेश। लाल वाला अपना कारण आपके अनुमान के लिए छोड़ देता है।", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["चरण बाहर", `${n} of ${M.STEPS.length}`], ['inferred', "पहले नए जूतों को आज़माकर ढीला करें"]]; } },
  levers: { text: "प्रेरक। निश्चितता के लिए घुमाने पर उपवाक्य निश्चयार्थक रहता है; राय या संदेह के लिए वह congiuntivo लेता है।", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "उपवाक्य: हर बार वही शब्द, केवल क्रिया का भाव (mood) बदलता है।", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "दो कर्ता: एक व्यक्ति महसूस करता है, दूसरा करता है। Che + congiuntivo।", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "एक कर्ता: वही व्यक्ति महसूस करता है और करता है। Di + क्रिया का मूल रूप।", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "समय, अभी से थोड़ा पहले से बाद तक।", facts: () => [['futuro', "योजनाएँ: होगा"], ['condizionale', "परिकल्पनाएँ: होता"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "एक योजना, भविष्य में" : "एक परिकल्पना, conditional में, रेखा के ऊपर क्योंकि वह शायद न हो"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "वहाँ जाने का रास्ता: da (से) जहाँ यात्रा शुरू होती है, per (होकर) वह शहर जिससे वह गुज़रती है।", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "गंतव्य: शहर से पहले a, देश या क्षेत्र से पहले in।", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "आप और वह व्यक्ति जिसे आप संबोधित करते हैं। दूरी ही रजिस्टर है: tu के लिए क़रीब, Lei के लिए दूर।", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "एक बोला हुआ वाक्य: चूक बनी रहती है (वह कही जा चुकी है), और सुधार उसके बाद आता है।", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "आपके स्रोत: एक लेख, एक साक्षात्कार, एक चार्ट।", facts: () => [['sources', '3']] },
  speaker: { text: "आप, प्रस्तुति देते हुए: हर विचार अपने स्रोत के नाम के साथ आता है।", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "ज़ोर से बोला गया एक उल्लेख।", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left}, ${M.COMPARE.right} के मुक़ाबले, पंक्ति-दर-पंक्ति जुड़ी हुई।`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "चार प्रश्न, हर एक दो बार सुना जाता है, पहले से कभी देखा नहीं होता।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "हर उत्तर के लिए चालीस सेकंड: लगभग चार वाक्य।", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
