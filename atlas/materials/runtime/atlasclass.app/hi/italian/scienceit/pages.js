// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="it"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="it">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fonte 1): written for Atlas, the teacher hypothetical
const FONTE1 = [
  ['A', "In molte scuole si discute se i cellulari debbano restare fuori dall’aula."],
  ['B', "Da quando mettiamo via i telefoni all’inizio della lezione, i ragazzi si concentrano di più. Ma quando dobbiamo cercare qualcosa, li tiriamo fuori con il permesso."],
  ['A', "Alcuni genitori, però, vogliono che i figli possano chiamarli in caso di emergenza."],
];

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "विज्ञान और प्रौद्योगिकी", sub: "संदर्भ में शब्द, जुड़े हुए स्रोत और निबंध",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Italian-speaking communities, and it asks more of your Italian: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Science is part of Italian culture’s products: Alessandro Volta’s electric pile, announced in 1800 (the <i>volt</i> is named for him); Guglielmo Marconi’s radio, which won him a share of the 1909 Nobel Prize in Physics; Olivetti’s Programma 101, a desktop computer shown in New York in 1965.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${it(s.it)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${it(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "एक राय के नीचे तीन स्रोत",
  },
  {
    kicker: '4.1 · words in context', title: "संदर्भ से शब्द", sub: "अज्ञात शब्द को उसके पड़ोसी शब्दों से पढ़ना",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${it(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => it(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${it("Irrigare")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${it('irrigano')} follows a plural subject and ends in <i>-ano</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${it('perché')}, ${it('ma')}, ${it('invece')}, ${it('cioè')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${it('l’irrigazione')}).</li>
      </ul>
      <p>Word-in-context questions look like ${it("Che cosa significa la parola «irrigano» nel contesto dell’articolo?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "पड़ोसी शब्द आपको शब्द बता देते हैं",
  },
  {
    kicker: '4.2 · word formation', title: "शब्दों को खोलना", sub: "उपसर्ग, मूल और प्रत्यय",
    body: `
      <p class="lede">तकनीकी इतालवी ऐसे हिस्सों से बनी है जिन्हें एक बार सीखकर आप हर जगह पढ़ सकते हैं।</p>
      <p>आकृति तीन शब्दों को तोड़ती है, उनके उपसर्ग लाल और मूल (root) नीले:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>इस इकाई के पाठों में सबसे ज़्यादा काम करने वाले हिस्से:</p>
      ${table(M.AFFIX, ['part', 'means', "उदाहरण के लिए"])}
      <p>कोई ऐसा शब्द जो आपने कभी नहीं देखा, जैसे ${it('riutilizzabile')}, इस तरह खुलता है: ${it('ri-')} (फिर से) + ${it('utilizz-')} (उपयोग) + ${it('-abile')}: दोबारा इस्तेमाल होने लायक। इतालवी ऐसे प्रत्ययों को भी पसंद करती है जो आकार और भाव बदल देते हैं: ${it("il telefonino")} (एक मोबाइल फ़ोन, शाब्दिक अर्थ छोटा फ़ोन), ${it("il portone")} (बड़ा मुख्य दरवाज़ा), ${it("una casetta")}। इसे पिछले पृष्ठ के संदर्भ-संकेतों के साथ मिलाएँ, और ज़्यादातर नए शब्द खुद खुल जाते हैं।</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "उपसर्ग, मूल, प्रत्यय",
  },
  {
    kicker: '4.3 · cognates', title: "सजातीय शब्द और झूठे मित्र", sub: "जब अंग्रेज़ी जैसा दिखने वाला शब्द मदद करता है, और जब झूठ बोलता है",
    body: `
      <p class="lede">विज्ञान और प्रौद्योगिकी सजातीय शब्दों (cognates) से भरे हैं, इतालवी शब्द जो अंग्रेज़ी जैसे दिखते हैं क्योंकि दोनों लैटिन या यूनानी से आए हैं। ज़्यादातर मदद करते हैं; कुछ भटकाते हैं (${it("i falsi amici")})।</p>
      <p>आकृति में हर इतालवी शब्द अपने अंग्रेज़ी जैसे दिखने वाले शब्द से जुड़ा है। सच्चे सजातीय शब्द नीले हो जाते हैं; झूठे शब्द लाल, अपने असली अर्थ के साथ:</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["इतालवी", "जैसा दिखता है", 'means'])}
      <p>झूठे मित्र जो बार-बार आते हैं:</p>
      ${table(M.FALSE)}
      <p>परीक्षा में अक्सर भटकाने वाला विकल्प झूठा मित्र ही होता है: ऐसा विकल्प जो ${it('attuale')} को “actual” (वास्तविक) पढ़ता है जबकि पाठ में अर्थ “current” (वर्तमान) है। जब कोई सजातीय शब्द वाक्य को अजीब बना दे, तो दूसरा अर्थ आज़माएँ।</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "सच्चे और झूठे मिलते-जुलते शब्द",
  },
  {
    kicker: '4.4 · article and chart', title: "एक लेख और एक चार्ट को जोड़ना", sub: "एक ही तथ्य शब्दों में और संख्याओं में",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${it("quasi otto studenti su dieci")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${it("Secondo il grafico, …")} reads one number; ${it("Secondo l’articolo e il grafico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${it("quasi otto su dieci")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${it(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "एक वाक्य, अपनी पट्टी से बंधा",
  },
  {
    kicker: '4.5 · the interview', title: "एक इंटरव्यू सुनना", sub: "सवाल और जवाब, आपस में जुड़े हुए",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "इंटरव्यू सुनें", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "सवाल, जवाब, सवाल, जवाब",
  },
  {
    kicker: '4.6 · instructional guidance', title: "निर्देश और सलाह", sub: "चरण सुनना, चरण देना",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "निर्देश सुनें", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "पाँच चरण, क्रम से",
  },
  {
    kicker: '4.7 · the imperative', title: "आज्ञाएँ", sub: "tu और Lei, सकारात्मक और नकारात्मक",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tu, affirmative</b>: like the present tense (${it("spegni, dormi")}), except that -are verbs end in <i>-a</i>: ${it("salva, guarda")}. Short irregulars: ${M.IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</li>
        <li><b>Tu, negative</b>: ${it('non')} + the infinitive: ${it("non spegnere, non salvare, non fare")}. This is the form students most often get wrong.</li>
        <li><b>Lei</b>, affirmative and negative: the present subjunctive (two pages on): ${it("spenga, non spenga")}.</li>
        <li><b>Pronouns</b> attach to the end of a tu command (${it('Spegnilo!')}, and with the short forms the consonant doubles: ${it('Dimmi!')}, ${it("Fammi vedere")}) but go before a Lei command: ${it("Lo spenga, per favore.")}</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${it('tu')}; a teacher, an official or the reader of a formal text gets ${it("Lei")}. Printed instructions and signs often use the infinitive: ${it("Non fumare")}, ${it("Spegnere il cellulare")}.</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "आदेशों की चार पंक्तियाँ",
  },
  {
    kicker: '4.8 · the subjunctive', title: "सिफ़ारिशों के बाद subjunctive", sub: "एक ट्रिगर उपवाक्य को पलट देता है",
    body: `
      <p class="lede">कुछ क्रियाएँ और अभिव्यक्तियाँ एक स्विच की तरह काम करती हैं: उनके बाद वाले उपवाक्य की क्रिया subjunctive में चली जाती है (${it("il congiuntivo")})।</p>
      <p>आकृति में चार लीवर हैं। तीन दबाए गए हैं, और उपवाक्य की क्रिया ${it(M.CLAUSE.ind)} से ${it(M.CLAUSE.subj)} (लाल) में बदल जाती है; चौथा बंद रहता है, और क्रिया indicative में ही रहती है (नीली):</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>ट्रिगर</b> इस इकाई में: सलाह और अनुरोध (${it("consigliare, chiedere, suggerire che")}), इच्छाएँ (${it("volere, sperare, preferire che")}), और अव्यक्तिक निर्णय (${it("è importante, è necessario, è meglio, bisogna che")})।</li>
        <li><b>दो कर्ता।</b> स्विच तभी चलता है जब उपवाक्य का कर्ता नया हो: ${it("Voglio che tu spenga il cellulare")} पर ${it("Voglio spegnere il cellulare")}।</li>
        <li><b>तथ्य indicative में ही रहते हैं</b>: ${it("so che")}, ${it("è vero che")}, ${it("è chiaro che")}।</li>
        <li>तीनों एकवचन रूप एक जैसे हैं (${it("che io parli, che tu parli, che lui parli")}), इसलिए इतालवी में अक्सर कर्ता सर्वनाम रखा जाता है: ${it("che tu")}।</li>
      </ul>
      <p>बनाने का तरीका: वर्तमान काल का io रूप लें, <i>-o</i> हटाएँ, और स्वर बदल दें (-are क्रियाओं में <i>i</i>, -ere और -ire क्रियाओं में <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io, वर्तमान", 'congiuntivo'])}
      <p>अनियमित रूप: ${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}।</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "स्विच दबाएँ, मूड बदलें",
  },
  {
    kicker: '4.9 · si', title: "Si: कोई विशेष व्यक्ति नहीं", sub: "अव्यक्तिक और कर्मवाच्य si",
    body: `
      <p class="lede">वैज्ञानिक और तकनीकी इतालवी में अक्सर यह नहीं बताया जाता कि काम कौन करता है। ${it("Si")} इसका तरीका है।</p>
      <p>संज्ञा के साथ क्रिया संज्ञा के अनुसार चलती है, जैसे ${it('piacere')} में। आकृति में संज्ञा (नीली) बहुवचन बनती है और क्रिया (लाल) उसके पीछे चलती है: ${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}।</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>कर्मवाच्य si</b> (${it("si passivante")}): ${it("si + क्रिया + संज्ञा")}, क्रिया संज्ञा के अनुसार एकवचन या बहुवचन: ${it("si cercano volontari")}। विज्ञापन इसे एक शब्द में समेट देते हैं: ${it("Vendesi")}, ${it("Affittasi")}, ${it("Cercasi")}।</li>
        <li><b>अव्यक्तिक si</b>: कोई संज्ञा नहीं, क्रिया एकवचन: ${it("si lavora molto")}, ${it("si dice che…")} (लोग कहते हैं कि…)।</li>
      </ul>
      <p>पढ़ने का सुझाव: किसी लेख में ${it("si è scoperto")}, ${it("si prevede")}, ${it("si stima")} बिना नाम लिए बताते हैं कि क्या खोजा गया, अपेक्षित था या अनुमानित है। जिस प्रश्न में पूछा जाए कि यह किसने किया, उसका उत्तर पाठ में न हो सकता है, और सही विकल्प यही कहता है।</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "क्रिया संज्ञा के पीछे चलती है",
  },
  {
    kicker: '4.10 · integrating sources', title: "तीनों स्रोतों का उपयोग", sub: "आपकी राय के लिए प्रमाण, हवाले के साथ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "Fonte 1 सुनिए", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "हर स्रोत एक दावे से बंधा",
  },
  {
    kicker: '4.11 · organization', title: "निबंध को संगठित करना", sub: "पाँच अनुच्छेद, एक राय",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.it}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="it">Oggi quasi tutti gli studenti hanno un cellulare in tasca. Anche se il telefono può distrarre, credo che le scuole debbano limitarne l’uso, non vietarlo, perché serve anche per imparare.</blockquote>
      <blockquote lang="it">È vero che il cellulare distrae: secondo il sondaggio di Bari (Fonte 3), il ${M.SURVEY.rows[0][1]}% degli studenti lo usa per mandare messaggi durante le lezioni. Tuttavia, lo stesso grafico mostra che il ${M.SURVEY.rows[2][1]}% lo usa per cercare informazioni, e nell’articolo (Fonte 2) alcuni ragazzi spiegano che ne hanno bisogno per il dizionario. Quindi una regola chiara, come mettere via il telefono e tirarlo fuori con il permesso (Fonte 1), è meglio di un divieto totale.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${it('quindi')} draws the conclusion from the evidence). And ${it("credo che le scuole debbano")}: in Italian an opinion with ${it("credo che")} takes the subjunctive.</p>
      <p>Build the paragraphs around your claims, not around the sources: an essay organized as source-by-source summaries loses the organization point.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "निबंध, अनुच्छेद-दर-अनुच्छेद",
  },
  {
    kicker: '4.12 · cohesive devices', title: "विचारों को जोड़ना", sub: "ऐसे संक्रमण जो पाठक को बताते हैं कि आगे क्या आता है",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "एक संयोजक, चार दिशाएँ",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "निबंध को अंक कैसे मिलते हैं", sub: "पाँच पंक्तियाँ, दस अंक",
    body: `
      <p class="lede">खंड I का प्रश्न 3: ${M.ESSAY.minutes} मिनट, परीक्षा का ${M.ESSAY.weight}, पाँच पंक्तियों पर ${M.ESSAY.points} अंकों के लिए आँका जाता है।</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "सर्वोच्च अंक के लिए क्या चाहिए"])}
      <p>आकृति एक नमूना निबंध के लिए बोर्ड भरती है: ${M.ESSAY.points} में से ${M.SCORED.reduce((a, b) => a + b, 0)}। उसने स्पष्ट पक्ष लिया, तीनों स्रोतों का उपयोग किया और अपने दावे समझाए, पर उसके संगठन और भाषा-नियंत्रण में अंक छूट गए।</p>
      <p>परीक्षा के दिन यह कार्य कैसे चलता है:</p>
      <ul>
        <li>ऑडियो चलने से पहले ${M.ESSAY.countdown} मिनट की उलटी गिनती में आप प्रश्न और दो छपे स्रोत पढ़ते हैं (CED पृ. 100)।</li>
        <li>ऑडियो स्रोत ${M.ESSAY.plays} बार चलता है। पहली बार मुख्य बिंदु पर नोट्स लें, दूसरी बार विवरण और संख्याओं पर।</li>
        <li>एक शर्तों वाला पक्ष (${it('dipende…')}) भी पक्ष का अंक कमाता है, यदि वह प्रश्न का उत्तर देता है; अंग्रेज़ी में लिखा निबंध कुछ नहीं कमाता।</li>
        <li>Row B उन स्रोतों को गिनता है जो पक्ष का समर्थन करने में इस्तेमाल हुए, इसलिए जिस स्रोत का केवल सारांश दें वह उस स्रोत से कम मदद करता है जिससे आप तर्क करें।</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "रूब्रिक, पंक्ति-दर-पंक्ति भरा हुआ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "तर्कपूर्ण निबंध (Argumentative Essay) के तीन स्रोत: दो बार सुनी गई एक ऑडियो रिपोर्ट, एक लेख और एक चार्ट। Row B: दो स्रोतों पर 1 अंक, तीनों पर 2।", facts: s => [["दावे से बंधा", `3 में से ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}`]] },
  position: { text: "राय: प्रश्न का एक स्पष्ट उत्तर, दावों द्वारा थामा हुआ (Row A, 1 अंक)।", facts: () => [['here', M.POSITION]] },
  csentence: { text: "एक अज्ञात शब्द वाला वाक्य। उसके पड़ोसी शब्द संकेत हैं: विषय, व्याकरण, कारण-सूचक शब्द।", facts: () => [["अंग्रेज़ी में", M.CONTEXT.en]] },
  unknown: { text: "अज्ञात शब्द: irrigano, irrigare से, यानी पानी देना या सींचना।", facts: () => [["से पढ़ा गया", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "इतालवी शब्द अपने अंग्रेज़ी जैसे दिखने वाले शब्दों से जुड़े हैं। सच्चे सजातीय शब्द (नीले) का अर्थ वही है; झूठे मित्र (लाल) का नहीं।", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "Atlas के लिए लिखा गया एक लेख; स्कूल काल्पनिक है। वाक्य 2 वही है जिसे चार्ट मापता है।", facts: () => [["जुड़ा हुआ वाक्य", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `एक सर्वे (काल्पनिक): ${M.SURVEY.place}। एक से ज़्यादा उत्तर मान्य थे।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "संबंध: लेख का “quasi otto su dieci” चार्ट की पहली पट्टी है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "एक रेडियो मेज़बान और एक इंजीनियर, Atlas के लिए लिखा गया, स्विस इतालवी आवाज़ों में।", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "इंटरव्यू की बारियाँ, क्रम से: सवाल नीले, जवाब काग़ज़ी।", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "क्रम से आज्ञाओं के रूप में निर्देश। नकारात्मक tu आज्ञा (लाल) non + क्रिया का मूल रूप है।", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "आज्ञाएँ: tu सकारात्मक वर्तमान काल के क़रीब है; tu नकारात्मक non + क्रिया का मूल रूप है; Lei वर्तमान subjunctive लेता है।", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "ट्रिगर: सलाह, इच्छाएँ और निर्णय अगले उपवाक्य को subjunctive में रखते हैं; तथ्य के कथन नहीं रखते।", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "ट्रिगर के बाद का उपवाक्य। इसकी क्रिया का मूड बदलता है; बाक़ी वैसा ही रहता है।", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "कर्मवाच्य si: क्रिया बाद आने वाली संज्ञा के अनुसार चलती है।", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "पाँच अनुच्छेदों में एक निबंध: राय के साथ भूमिका, स्रोतों के साथ तीन मुख्य अनुच्छेद, निष्कर्ष।", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "संयोजक पाठक को बताता है कि अगला वाक्य क्या करेगा: जोड़ना, विरोध दिखाना, निष्कर्ष निकालना, उदाहरण देना।", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Argumentative Essay का रूब्रिक: पंक्तियाँ A से E, ${M.ESSAY.points} अंक।`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
