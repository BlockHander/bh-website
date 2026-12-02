// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "समकालीन जीवन", sub: "रोज़मर्रा का जीवन, और समुदायों में उसकी तुलना",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "एक दिन, दो समुदाय",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "पंक्तियों के बीच पढ़ना", sub: "एक साहित्यिक पाठ: वह जो दिखाता है पर कहता कभी नहीं",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "कहानी सुनें", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>वाक्य ${r.line + 1}: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "कहानी क्या संकेत देती है",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "दो स्रोतों से निष्कर्ष निकालना", sub: "एक चार्ट, एक रिपोर्ट, और दोनों से क्या निकलता है",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "स्तंभों से होकर रुझान",
  },
  {
    kicker: '5.3 · instructional guidance', title: "निर्देश-मार्गदर्शन", sub: "निर्देशों का एक सेट, सुना हुआ: क्या करना है, और क्यों",
    body: `
      <p class="lede">निर्देशात्मक मार्गदर्शन (Instructional Guidance) सुनने का एक कार्य-प्रकार है: एक रिकॉर्डिंग जो बताती है कि कुछ कैसे करना है। प्रश्न पूछते हैं कि क्या करना है, किस क्रम में, और किसी चरण के पीछे का कारण क्या है।</p>
      <p>डकार में एक मनोरंजक दौड़ के लिए एक दौड़-आयोजक का संदेश (Atlas के लिए लिखा गया; एक सेनेगली आवाज़):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "गाइड सुनें", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>ये चरण ${fr('vous')} रूप में <b>आदेश</b> हैं, जो बिना कर्ता का सीधा वर्तमान काल ही है: ${fr("vous buvez → buvez")}, ${fr("vous récupérez → récupérez")}। सर्वनामिक (reflexive) क्रिया अपना सर्वनाम क्रिया के बाद रखती है, योजक-चिह्न से जुड़ा (${fr("inscrivez-vous, arrêtez-vous")}); नकारात्मक में वह फिर आगे आ जाता है (${fr("ne vous arrêtez pas")})। चरणों का क्रम बताने वाले शब्दों पर कान दें: ${fr("d’abord, avant de, ensuite, enfin, si…")}।</p>
      <p>लाल चरण को अनुमान चाहिए। ${fr(M.STEPS[M.STEP_INFER].fr)} कोई कारण नहीं देता; आप उसे जोड़ते हैं: नए जूतों से छाले पड़ सकते हैं, इसलिए ऐसे जूतों में दौड़ें जिन्हें आप पहले पहन चुके हों। ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} जैसा प्रश्न निर्देश से उसके उद्देश्य तक ठीक इसी क़दम की अपेक्षा करता है।</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "पाँच चरण, एक जिसे पंक्तियों के बीच पढ़ना है",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "संदेह और निश्चय", sub: "प्रेरक शब्द तय करता है कि कौन-सा भाव (mood) आएगा",
    body: `
      <p class="lede">वही उपवाक्य अपने सामने की क्रिया के साथ भाव (mood) बदलता है। निश्चय indicative को बनाए रखता है; संदेह और इनकार subjunctive लेते हैं।</p>
      <p>चित्र का हर लीवर एक प्रेरक शब्द है; उसे घुमाने पर उपवाक्य की क्रिया पलट जाती है:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} यह समय-सारणी उचित है</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Subjunctive</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}।</li>
        <li><b>Indicative</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}।</li>
      </ul>
      <p>जाल नकारात्मक रूप है: ${fr("je crois qu’il est")} पर ${fr("je ne crois pas qu’il soit")}। पूछें कि क्या वक्ता उपवाक्य को सच के रूप में रखता है। हाँ, तो indicative; अगर उस पर संदेह है, उसका इनकार है या वह केवल संभव है, तो subjunctive।</p>
      <p>दो जोड़े मज़बूत विद्यार्थियों को भी पकड़ लेते हैं: ${fr("il est possible que")} subjunctive लेता है पर ${fr("il est probable que")} indicative; और ${fr("espérer que")}, भले ही इच्छा जैसा सुनाई दे, indicative लेता है (${fr("j’espère qu’il viendra")})।</p>
      <p>राय वाले कार्यों में इसकी लगातार ज़रूरत पड़ती है: ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "एक लीवर उपवाक्य को पलट देता है",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "दूसरों के बारे में भावनाएँ", sub: "que + subjunctive, या de + infinitive",
    body: `
      <p class="lede">जब आप किसी और के किए पर प्रतिक्रिया देते हैं, तो उपवाक्य subjunctive लेता है। जब आप अपने ही किए पर प्रतिक्रिया देते हैं, तो ${fr('de')} + क्रिया का मूल रूप (infinitive) इस्तेमाल करें।</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')} (${M.EMOTION.two.en}) दो कर्ता, ${fr('je')} महसूस करता है और ${fr('tu')} आते हैं: ${fr('que')} + subjunctive (लाल)।</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')} (${M.EMOTION.one.en}) एक कर्ता: ${fr('de')} + infinitive (नीला)।</li>
      </ul>
      <p>भावना और निर्णय के प्रेरक शब्द:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>वर्तमान subjunctive वर्तमान के ${fr('ils')} रूप पर बनता है: ${fr('-ent')} हटाएँ और ${M.SUBJ_END.map(fr).join(', ')} जोड़ें। ${fr("Ils finissent → que je finisse")}; ${fr("ils viennent → que tu viennes")} (पर ${fr("que nous venions")}, ${fr('nous')} रूप से)। कुछ क्रियाएँ अनियमित हैं: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}।</p>
      <p>${fr("avoir peur que")} के बाद, सावधानी वाली फ़्रेंच अक्सर एक ${fr('ne')} जोड़ती है जो नकार नहीं करता, <i>ne explétif</i>: ${fr("J’ai peur qu’il ne pleuve")} का अर्थ है “मुझे डर है कि बारिश होगी”। आप उसे पढ़ेंगे; उसका इस्तेमाल करना ज़रूरी नहीं।</p>
      <p>Project Q&A में ${fr("J’ai été surpris que…")} या ${fr("C’est dommage que…")} से प्रतिक्रिया देना वह संरचनात्मक विविधता दिखाता है जिसे भाषा-नियंत्रण वाली पंक्ति पुरस्कृत करती है।</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "दो कर्ता या एक",
  },
  {
    kicker: '5.6 · future and conditional', title: "योजनाएँ और परिकल्पनाएँ", sub: "क्या होगा, और क्या होता",
    body: `
      <p class="lede">भविष्य एक योजना को समय-रेखा पर रखता है; conditional एक संभावना को उसके ऊपर तैराता है।</p>
      <p>चित्र में दो योजनाएँ पट्टी पर उतरती हैं (नीली) और एक परिकल्पना उसके ऊपर मँडराती है (लाल):</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>दोनों क्रिया के मूल रूप (infinitive) पर बनते हैं (<i>-re</i> वाली क्रिया अपना <i>e</i> छोड़ देती है: ${fr("prendre → je prendrai")})। भविष्य ${fr('avoir')} के अंत लेता है; conditional imperfect के अंत लेता है:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>अनियमित धातु-रूप दोनों में साझा हैं: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')} (${fr("j’aurai, j’aurais")})।</p>
      <p>दो नियम जो अंग्रेज़ी में नहीं हैं। ${fr('si')} के बाद कभी भविष्य या conditional नहीं: ${fr(M.PLANS[2].fr)} (${fr('si')} + imperfect, फिर conditional)। भविष्य के लिए ${fr('quand')} के बाद, फ़्रेंच भविष्य इस्तेमाल करती है जहाँ अंग्रेज़ी वर्तमान: ${fr("Quand j’arriverai, je t’appellerai")} (जब मैं पहुँचूँगा/पहुँचूँगी, मैं आपको फ़ोन करूँगा/करूँगी)।</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "रेखा पर योजनाएँ, उसके ऊपर एक इच्छा",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "कितनी देर, और कितनी देर पहले", sub: "समय नापने के तीन तरीक़े",
    body: `
      <p class="lede">अंग्रेज़ी <i>for</i> दो अलग स्थितियों में कहती है; फ़्रेंच उन्हें अलग करती है, और <i>ago</i> के लिए एक तीसरा शब्द जोड़ती है।</p>
      <p>चित्र एक जीवन को वर्षों की पट्टी पर बिछाता है, आज दाईं ओर:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")} (नीला) passé composé के साथ एक ऐसे दौर को नापता है जो ख़त्म हो चुका है: डकार के साल पूरे हो चुके हैं।</li>
        <li>${fr("Il y a")} (नीला खंभा) अतीत में एक क्षण रखता है: <i>ago</i> (पहले)।</li>
        <li>${fr("Depuis")} (लाल) एक ऐसे दौर को नापता है जो अब भी चल रहा है, और इसलिए <b>वर्तमान</b> लेता है: ${fr("J’habite à Lyon depuis trois ans")}, जहाँ अंग्रेज़ी कहती है “I have lived”। ${fr("j’ai habité… depuis")} कहना क्लासिक ग़लती है।</li>
      </ul>
      <p>इसी विचार के दो और रूप हैं जो आप सुनेंगे: ${fr("Ça fait trois ans que j’habite à Lyon")} और ${fr("Il y a trois ans que j’habite à Lyon")} (दोनों वर्तमान के साथ)। ${fr("Depuis")} एक आरंभ-बिंदु के साथ ${fr("depuis quand ?")} का उत्तर भी देता है: ${fr("depuis 2023, depuis septembre")}।</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "सुनें: समय नापने के तीन तरीक़े")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "ख़त्म, पहले, अब भी चल रहा",
  },
  {
    kicker: '5.8 · register', title: "रजिस्टर", sub: "जिससे आप बात कर रहे हैं, उससे आप कितने क़रीब खड़े हैं",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "दोस्त के लिए क़रीब, साक्षात्कारकर्ता के लिए दूर",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "बोलते-बोलते चूक सुधारना", sub: "निगरानी, सुधार, और स्वाभाविक भराव-शब्द",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "सुनें: एक चूक और उसका सुधार")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "एक चूक, नोटिस की गई और सुधारी गई",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "बोलते समय स्रोतों का उल्लेख", sub: "यह बताना कि हर विचार कहाँ से आया",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr("une entrevue")}; in France ${fr("une interview")} or ${fr("un entretien")}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr("Comment avez-vous trouvé les informations ?")} or ${fr("Quelle source vous a le plus aidé ?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr("une interview avec un musicien de la communauté, donc un témoignage de première main")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "हर स्रोत वक्ता से जुड़ा",
  },
  {
    kicker: '5.11 · cultural comparison', title: "सांस्कृतिक तुलना करना", sub: "दो समुदाय, पंक्ति-दर-पंक्ति",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "फ़्रांस", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "दो स्तंभ, पंक्ति-दर-पंक्ति जुड़े",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Project Q&A, विस्तार से", sub: "चार प्रश्न, हर एक 40 सेकंड, 9 अंक",
    body: `
      <p class="lede">आपकी प्रस्तुति के बाद, एक रिकॉर्ड किया हुआ वार्ताकार ${M.QA.qs.length} ऐसे प्रश्न पूछता है जो आपने पहले नहीं देखे। आप हर प्रश्न ${M.QA.plays} बार सुनते हैं, फिर ${M.QA.seconds} सेकंड में उत्तर देते हैं। यह परीक्षा का 15% और ${M.QA.points} अंक है।</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>अंकन-दिशानिर्देशों की चार पंक्तियाँ:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>हर उत्तर के लिए एक ढाँचा, ${M.QA.seconds} सेकंड में लगभग चार वाक्य: ${M.QA.shape.join(' → ')}। पहले वाक्य में प्रश्न का उत्तर दें; एक कारण दें; अपने शोध से एक उदाहरण (उसका उल्लेख करें); वापस जोड़ें, आदर्श रूप से किसी दृष्टिकोण से या अपने समुदाय से।</p>
      <p>ऊपर का प्रश्न 3 सीधे तुलना माँगता है; रूब्रिक को वह कम से कम एक उत्तर में चाहिए, इसलिए अगर कोई प्रश्न न माँगे तो उसे ख़ुद लाएँ। प्रश्न 4 (${fr("sera-t-elle toujours… ?")}) भविष्य को न्योता देता है; एक “अगर ऐसा होता” ${fr('si')} + imperfect और conditional को न्योता देता है।</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "एक प्रश्न, फिर 40 सेकंड",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "पेरिस में एक सामान्य दिन: नाश्ता, लगभग साढ़े बारह बजे दोपहर का खाना, बच्चों के लिए दोपहर बाद का नाश्ता, लगभग आठ बजे रात का खाना। समय परिवार के अनुसार बदलता है।", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "तुलना के लिए, एक अमेरिकी क़स्बे में एक सामान्य दिन।", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas के लिए लिखी गई एक कहानी, जो डकार में रची गई है। वह कभी नहीं कहती कि Awa हमेशा के लिए जा रही है, या कि कोई उदास है: वह दोनों दिखाती है।", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "अनुमान और उसके सुराग़" : p.clue > 0.5 && p.back < 0.5 ? "वह पंक्ति जो उसका संकेत देती है" : "अभी कुछ नहीं"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "वह निष्कर्ष जिसका चार्ट समर्थन करता है: हिस्सेदारी उम्र के साथ गिरती है। रिपोर्ट कारण देती है।", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "ऑडियो रिपोर्ट: क्यूबेक सिटी से एक रिपोर्टर और एक विद्यार्थी (Atlas के लिए लिखी गई)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "पाँच चरणों के रूप में एक दौड़-गाइड, हर एक आदेश। लाल वाला अपना कारण आपके अनुमान के लिए छोड़ देता है।", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["चरण बाहर", `${n} of ${M.STEPS.length}`], ['inferred', "पहले नए जूतों को आज़माकर ढीला करें"]]; } },
  levers: { text: "प्रेरक शब्द। निश्चय के लिए घुमाने पर उपवाक्य indicative में रहता है; संदेह या इनकार के लिए वह subjunctive लेता है।", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "उपवाक्य: हर बार वही शब्द, केवल क्रिया का भाव (mood) बदलता है।", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "दो कर्ता: एक व्यक्ति महसूस करता है, दूसरा करता है। Que + subjunctive।", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "एक कर्ता: वही व्यक्ति महसूस करता है और करता है। De + infinitive।", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "समय, अभी से थोड़ा पहले से बाद तक।", facts: () => [['future', "योजनाएँ: होगा"], ['conditional', "परिकल्पनाएँ: होता"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "एक योजना, भविष्य में" : "एक परिकल्पना, conditional में, रेखा के ऊपर क्योंकि वह शायद न हो"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "वर्षों की पट्टी पर एक जीवन, आज दाईं ओर।", facts: () => [['from', `${-M.SPAN.from} वर्ष पहले`], ['to', 'now']] },
  pendant: { text: "Pendant: एक ऐसा दौर जो ख़त्म हो चुका है, passé composé के साथ।", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: अतीत में एक क्षण, पहले।", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: एक ऐसा दौर जो अब भी आज तक चल रहा है, इसलिए क्रिया वर्तमान में है।", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "आप और वह व्यक्ति जिससे आप बात कर रहे हैं। दूरी ही रजिस्टर है: tu के लिए क़रीब, vous के लिए दूर।", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "एक बोला हुआ वाक्य: चूक बनी रहती है (वह कही जा चुकी है), और सुधार उसके बाद आता है।", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "आपके स्रोत: एक लेख, एक साक्षात्कार, एक चार्ट।", facts: () => [['sources', '3']] },
  speaker: { text: "आप, प्रस्तुति देते हुए: हर विचार अपने स्रोत के नाम के साथ आता है।", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "ज़ोर से बोला गया एक उल्लेख।", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left}, ${M.COMPARE.right} के मुक़ाबले, पंक्ति-दर-पंक्ति जुड़ी हुई।`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "चार प्रश्न, हर एक दो बार सुना जाता है, पहले से कभी देखा नहीं होता।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "हर उत्तर के लिए चालीस सेकंड: लगभग चार वाक्य।", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
