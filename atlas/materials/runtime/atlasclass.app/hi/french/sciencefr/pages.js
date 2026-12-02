// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="fr"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="fr">${M.SURVEY.title}</span>`, '%']);
const pct = k => M.SURVEY.rows[k][1];
// the essay's audio source (Source 1), in Senegalese voices: written for Atlas, the speakers hypothetical
const SOURCE1 = [
  ['A', "Au Sénégal, le paiement par téléphone fait désormais partie de la vie quotidienne, du taxi au marché."],
  ['B', "Moi, je paie presque tout avec mon téléphone. C’est rapide, et je n’ai plus peur de perdre mon portefeuille."],
  ['A', "Mais quand le réseau tombe en panne, certains commerçants ne peuvent plus rien vendre. C’est pourquoi beaucoup gardent toujours un peu d’argent liquide."],
];

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "विज्ञान और प्रौद्योगिकी", sub: "संदर्भ में शब्द, जुड़े हुए स्रोत और निबंध",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in French-speaking communities, and it asks more of your French: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${M.QUESTIONS.map(([f, e]) => `${fr(f)} (${e})`).join('; ')}.</p>
      <p>The francophone world gives the unit its examples: ${M.FACTS.map(f => `<b>${f.who}</b>, ${f.what}`).join('; ')}.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${fr(s.fr)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${fr(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "एक राय के नीचे तीन स्रोत",
  },
  {
    kicker: '4.1 · words in context', title: "संदर्भ से शब्द", sub: "अज्ञात शब्द को उसके पड़ोसी शब्दों से पढ़ना",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence, from a fishing port in Senegal (written for Atlas), has one word you may not know (red): ${fr(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => fr(M.CONTEXT.words[k].replace(/[.,]$/, ''))).join(', ')}. Something measured in meters, that keeps fishermen in port: ${fr("la houle")} must be ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A port, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${fr("la houle")} has an article, so it is a noun, and ${fr("dépasse trois mètres")} (goes over three meters) says it can be measured.</li>
        <li><b>Cause and restatement words</b>: ${fr("parce que")}, ${fr('donc')}, ${fr('mais')}, ${fr('c’est-à-dire')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know, or beside a synonym (${fr("les vagues")}, the waves).</li>
      </ul>
      <p>Word-in-context questions look like ${fr("Que signifie le mot « houle » dans le contexte de l’article ?")} or ${fr("Que veut dire l’expression « … » ?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 52 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "पड़ोसी शब्द आपको शब्द बता देते हैं",
  },
  {
    kicker: '4.2 · word formation', title: "शब्दों को खोलना", sub: "उपसर्ग, मूल और प्रत्यय",
    body: `
      <p class="lede">तकनीकी फ़्रेंच ऐसे हिस्सों से बनी है जिन्हें आप एक बार सीखकर हर जगह पढ़ सकते हैं।</p>
      <p>चित्र तीन शब्दों को तोड़ता है, उनके उपसर्ग लाल और मूल नीले:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>इस यूनिट के पाठों में सबसे ज़्यादा काम करने वाले हिस्से:</p>
      ${table(M.AFFIX, ['part', 'means', "उदाहरण के लिए"])}
      <p>दो टिप्पणियाँ। क्रिया-विशेषण प्रत्यय ${fr('-ment')} स्त्रीलिंग विशेषण पर लगता है (${fr('lente')} → ${fr('lentement')}), लेकिन क्रिया के मूल पर ${fr('-ment')} संज्ञा बनाता है (${fr('développer')} → ${fr("le développement")})। और कोई ऐसा शब्द जो आपने कभी नहीं देखा, जैसे ${fr('réutilisable')}, यों टूटता है: ${fr('ré-')} (फिर से) + ${fr('utilis-')} (उपयोग) + ${fr('-able')}: दोबारा इस्तेमाल करने योग्य। पिछले पृष्ठ के संदर्भ-संकेतों के साथ, ज़्यादातर नए शब्द अपना अर्थ खुद खोल देते हैं।</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "उपसर्ग, मूल, प्रत्यय",
  },
  {
    kicker: '4.3 · cognates', title: "सजातीय शब्द और faux amis", sub: "जब अंग्रेज़ी जैसा दिखने वाला शब्द मदद करता है, और जब झूठ बोलता है",
    body: `
      <p class="lede">फ़्रेंच और अंग्रेज़ी हज़ारों शब्द साझा करती हैं, ज़्यादातर लैटिन के रास्ते और 1066 के बाद इंग्लैंड में बोली गई फ़्रेंच के रास्ते। ज़्यादातर सजातीय शब्द मदद करते हैं; ${fr("faux amis")} (झूठे दोस्त) भटकाते हैं।</p>
      <p>चित्र में हर फ़्रेंच शब्द अपने अंग्रेज़ी जैसे दिखने वाले शब्द से जुड़ा है। सच्चे सजातीय शब्द नीले हो जाते हैं; झूठे लाल हो जाते हैं, अपने असली अर्थ के साथ:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["फ़्रांसीसी", "जैसा दिखता है", 'means'])}
      <p>faux amis जो बार-बार आते हैं:</p>
      ${table(M.FALSE)}
      <p>परीक्षा में, भटकाने वाला विकल्प अक्सर यही झूठा दोस्त होता है: एक विकल्प जो ${fr('actuellement')} को “actually” पढ़ता है जबकि पाठ का अर्थ “फ़िलहाल” है। जब कोई सजातीय शब्द वाक्य को अजीब बना दे, तो दूसरा अर्थ आज़माएँ।</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "सच्चे और झूठे मिलते-जुलते शब्द",
  },
  {
    kicker: '4.4 · article and chart', title: "एक लेख और एक चार्ट को जोड़ना", sub: "एक ही तथ्य शब्दों में और संख्याओं में",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the vendor is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}; more than one answer allowed):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${fr("plus de deux clients sur trois")} is the chart’s ${pct(M.CHART_KEY)}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${fr("Selon l’infographie, …")} reads one number; ${fr("D’après l’article et l’infographie, …")} needs both.</li>
        <li>The article rounds and paraphrases (${fr("plus de deux sur trois")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4 mentions only ${fr("certains clients âgés")} who pay cash, but the chart’s ${fr(M.SURVEY.rows[1][0])} bar is ${pct(1)}%: cash is far from gone.</li>
      </ul>
      <p>Numbers in French: a decimal comma (${fr('3,5 %')}), a space before the percent sign, and fractions in words: ${fr("la moitié")} (half), ${fr("un tiers")} (a third), ${fr("un quart")} (a quarter).</p>`,
    cam: { target: [ST.chart + 1.2, 2.2, 0], az: -8, el: 16, dist: 50 }, lit: 'link', look: {}, scene: 'chart',
    fig: "एक वाक्य, अपनी पट्टी से बंधा",
  },
  {
    kicker: '4.5 · the interview', title: "एक इंटरव्यू सुनना", sub: "सवाल और जवाब, आपस में जुड़े हुए",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "इंटरव्यू सुनें", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "सवाल, जवाब, सवाल, जवाब",
  },
  {
    kicker: '4.6 · instructional guidance', title: "निर्देश और सलाह", sub: "चरण सुनना, चरण देना",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "निर्देश सुनें", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "पाँच चरण, क्रम से",
  },
  {
    kicker: '4.7 · the imperative', title: "आज्ञार्थ", sub: "tu, nous और vous, विधिवाचक और निषेधात्मक",
    body: `
      <p class="lede">The French imperative has three persons and no subject pronoun. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>The forms</b> are the present tense’s ${fr('tu')}, ${fr('nous')} and ${fr('vous')} forms without the pronoun: ${fr("choisis, choisissons, choisissez")}.</li>
        <li><b>-er verbs drop the s</b> of the ${fr('tu')} form: ${fr("tu fermes")} → ${fr("Ferme !")}; ${fr("tu vas")} → ${fr("Va !")} The s comes back before ${fr('y')} and ${fr('en')}: ${fr("Vas-y !")}, ${fr('Parles-en.')}</li>
        <li><b>Four irregulars</b> borrow subjunctive-like forms: ${M.IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join('; ')}. ${fr("Veuillez")} + infinitive is the formal “please” of written instructions: ${fr("Veuillez éteindre votre téléphone.")}</li>
        <li><b>The negative</b> wraps the same form in ${fr("ne … pas")}: ${fr("Ne fermez pas")}. Unlike Spanish, nothing changes mood.</li>
        <li><b>Pronouns</b> follow an affirmative command, with a hyphen, and ${fr('me')}, ${fr('te')} become ${fr('moi')}, ${fr('toi')}: ${fr('Éteins-le')}, ${fr('Déconnecte-toi')}. In the negative they go back in front: ${fr("Ne l’éteins pas")}.</li>
      </ul>
      <p>Choose the person for your audience: a friend gets ${fr('tu')}; a teacher, an official or the reader of a formal text gets ${fr('vous')}. Printed rules often use the infinitive: ${fr("Ne pas fumer.")}</p>`,
    cam: { target: [ST.commands - 1, 0, 0.4], az: 0, el: 56, dist: 40 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "आदेशों की चार पंक्तियाँ",
  },
  {
    kicker: '4.8 · the subjunctive', title: "il faut que के बाद सब्जंक्टिव", sub: "एक ट्रिगर उपवाक्य को पलट देता है",
    body: `
      <p class="lede">कुछ क्रियाएँ और अभिव्यक्तियाँ एक स्विच दबा देती हैं: उनके बाद के उपवाक्य की क्रिया सब्जंक्टिव में चली जाती है।</p>
      <p>चित्र में चार लीवर हैं। तीन दबाए जाते हैं, और उपवाक्य की क्रिया ${fr(M.CLAUSE.ind)} से ${fr(M.CLAUSE.subj)} (लाल) में बदल जाती है; चौथा बंद रहता है, और क्रिया इंडिकेटिव में रहती है (नीली):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>इस यूनिट के <b>ट्रिगर</b>: आवश्यकता (${fr("il faut que, il est nécessaire que")}), सिफ़ारिशें और अनुरोध (${fr("recommander, conseiller, demander que")}), इच्छाएँ (${fr("vouloir, souhaiter, préférer que")}) और निर्णय (${fr("il est important, il vaut mieux que")})।</li>
        <li><b>दो कर्ता।</b> स्विच तभी काम करता है जब उपवाक्य में नया कर्ता हो: ${fr("Je veux que tu éteignes ton portable")} लेकिन ${fr("Je veux éteindre mon portable")}।</li>
        <li><b>तथ्य इंडिकेटिव में रहते हैं</b>: ${fr("il est vrai que")}, ${fr("je sais que")}। ${fr("espérer que")} भी: ${fr("J’espère que tu viens")}, स्पेनिश जानने वाले के लिए एक जाल।</li>
      </ul>
      <p>बनाना: वर्तमान काल का ${fr('ils')} रूप लें, <i>-ent</i> हटाएँ, और ${fr("-e, -es, -e, -ions, -iez, -ent")} जोड़ें। लीवरों के बगल की तालिका यह ${fr('éteindre')} के लिए करती है, एक बार में एक पुरुष: मूल ${fr('éteign-')} हर पुरुष में दिखता है, जबकि -er क्रिया में केवल ${fr('nous')} और ${fr('vous')} अलग सुनाई देते हैं (${fr("que nous parlions")})।</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils, वर्तमान", 'subjunctive'])}
      <p>ये सात अनियमित क्रियाएँ पक्की याद रखें: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}।</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "स्विच दबाएँ, मूड बदलें",
  },
  {
    kicker: '4.9 · on and the passive', title: "on और सर्वनामिक कर्मवाच्य", sub: "कोई विशेष व्यक्ति नहीं",
    body: `
      <p class="lede">वैज्ञानिक और तकनीकी फ़्रेंच अक्सर यह छोड़ देती है कि काम कौन करता है। ${fr("On")} और सर्वनामिक कर्मवाच्य इसी के तरीक़े हैं।</p>
      <p>${fr('se')} के साथ क्रिया उस संज्ञा से मेल खाती है जिसके पीछे वह आती है। चित्र में संज्ञा (नीली) बहुवचन बन जाती है और क्रिया (लाल) उसके पीछे चलती है: ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}।</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + तृतीय पुरुष एकवचन: सामान्य रूप से लोग, कोई, या (बोलचाल में) हम: ${fr("on dit que…")} (लोग कहते हैं कि…), ${fr("on a découvert…")}।</li>
        <li><b>सर्वनामिक कर्मवाच्य</b>: ${fr('se')} + क्रिया, यह बताने के लिए कि चीज़ें आम तौर पर कैसे की जाती हैं: ${fr("ça ne se fait pas")} (ऐसा नहीं किया जाता), ${fr("ce mot s’écrit avec deux l")}।</li>
        <li><b>être के साथ कर्मवाच्य</b> + भूतकालिक कृदंत, जो मेल खाता है: ${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>पढ़ने की सलाह: किसी लेख में ${fr("on a découvert")}, ${fr("on estime que")}, ${fr("il a été démontré que")} यह बताते हैं कि क्या पाया गया या माना गया, बिना यह बताए कि किसने। "किसने किया" पूछने वाले सवाल का उत्तर पाठ में न हो सकता है, और सही विकल्प यही कहता है।</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "क्रिया संज्ञा के पीछे चलती है",
  },
  {
    kicker: '4.10 · integrating sources', title: "तीनों स्रोतों का उपयोग", sub: "आपकी राय के लिए प्रमाण, हवाले के साथ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "स्रोत 1 सुनें", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "हर स्रोत एक दावे से बंधा",
  },
  {
    kicker: '4.11 · organization', title: "निबंध को संगठित करना", sub: "पाँच अनुच्छेद, एक राय",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name} : ${p.fr}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="fr">Aujourd’hui, au Sénégal comme ailleurs, on peut presque tout payer avec un téléphone. Pourtant, je pense que le paiement mobile doit compléter l’argent liquide, et non le remplacer, car tout le monde n’y a pas accès de la même façon.</blockquote>
      <blockquote lang="fr">Il est vrai que le paiement mobile simplifie la vie : selon l’enquête menée au marché de Thiès (Source 3), ${pct(0)} % des clients paient avec leur téléphone. De plus, la vendeuse explique qu’elle garde moins d’argent liquide sur elle (Source 2). Cependant, la même enquête montre que ${pct(1)} % des clients utilisent encore les espèces, et le reportage (Source 1) rappelle qu’une panne de réseau peut bloquer toutes les ventes. Par conséquent, supprimer l’argent liquide exclurait une partie des clients au lieu de les aider.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${fr("par conséquent")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized ‘around source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "निबंध, अनुच्छेद-दर-अनुच्छेद",
  },
  {
    kicker: '4.12 · cohesive devices', title: "विचारों को जोड़ना", sub: "ऐसे संक्रमण जो पाठक को बताते हैं कि आगे क्या आता है",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "एक संयोजक, चार दिशाएँ",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "निबंध को अंक कैसे मिलते हैं", sub: "पाँच पंक्तियाँ, दस अंक",
    body: `
      <p class="lede">Section I का प्रश्न 3: ${M.ESSAY.minutes} मिनट, परीक्षा का ${M.ESSAY.weight}, पाँच पंक्तियों पर ${M.ESSAY.points} अंकों के लिए अंकित।</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "सर्वोच्च अंक के लिए क्या चाहिए"])}
      <p>चित्र एक नमूना निबंध के लिए तालिका भरता है: ${M.ESSAY.points} में से ${M.SCORED.reduce((a, b) => a + b, 0)}। इसने स्पष्ट राय रखी, तीनों स्रोत इस्तेमाल किए और अपने दावे समझाए, लेकिन इसके संगठन और भाषा-नियंत्रण में अंक छूट गए।</p>
      <p>परीक्षा के दिन यह कार्य कैसे चलता है:</p>
      <ul>
        <li>प्रश्न हमेशा एक ही तरह से शुरू होता है: ${fr(M.ESSAY.stem)} स्रोतों के नाम ${fr("Source 1 : audio")}, ${fr("Source 2 : article")} और ${fr("Source 3 : infographie")} हैं।</li>
        <li>ऑडियो चलने से पहले ${M.ESSAY.countdown} मिनट की उलटी गिनती में आप प्रश्न और दो छपे स्रोत पढ़ते हैं।</li>
        <li>ऑडियो स्रोत ${M.ESSAY.plays} बार चलता है। पहली बार मुख्य बिंदु पर नोट्स लें, दूसरी बार विवरण और संख्याओं पर।</li>
        <li>Row A के लिए CED के नोट: योग्यता-युक्त राय (‘यह निर्भर करता है…’) भी अंक पाती है यदि वह प्रश्न का उत्तर देती है; अंग्रेज़ी में लिखे निबंध को कुछ नहीं मिलता।</li>
        <li>Row C इस बात को पुरस्कृत करता है कि प्रमाण दावे का समर्थन कैसे करता है; जो निबंध केवल स्रोतों का सारांश देता है वह 1 अंक पर रहता है।</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "रूब्रिक, पंक्ति-दर-पंक्ति भरा हुआ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Argumentative Essay के तीन स्रोत: दो बार सुनी जाने वाली एक ऑडियो रिपोर्ट, एक लेख और एक इन्फ़ोग्राफ़िक। Row B: दो स्रोत 1 अंक दिला सकते हैं, तीनों 2 अंक।", facts: s => [["दावे से बंधा", `3 में से ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}`]] },
  position: { text: "राय: प्रश्न का एक स्पष्ट उत्तर, दावों द्वारा थामा हुआ (Row A, 1 अंक)।", facts: () => [['here', M.POSITION]] },
  csentence: { text: "एक अज्ञात शब्द वाला वाक्य। इसके पड़ोसी शब्द ही संकेत हैं: विषय, व्याकरण, माप।", facts: () => [["अंग्रेज़ी में", M.CONTEXT.en]] },
  unknown: { text: `अज्ञात शब्द: la houle, ${M.CONTEXT.gloss}।`, facts: () => [["से पढ़ा गया", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "फ़्रेंच शब्द अपने अंग्रेज़ी जैसे दिखने वाले शब्दों से जुड़े हैं। सच्चे सजातीय शब्द (नीले) का अर्थ एक ही है; faux amis (लाल) का नहीं।", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Atlas के लिए लिखा गया एक लेख; विक्रेता काल्पनिक है। वाक्य 2 वह है जिसे चार्ट मापता है।", facts: () => [["जुड़ा हुआ वाक्य", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `एक सर्वे (काल्पनिक): ${M.SURVEY.place}। एक से ज़्यादा उत्तर मान्य थे।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `संबंध: लेख का “plus de deux clients sur trois” चार्ट की पहली पट्टी है, ${pct(M.CHART_KEY)}%।`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "एक रेडियो होस्ट और एक इंजीनियर, Atlas के लिए लिखा गया, बेल्जियम की आवाज़ों में।", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "इंटरव्यू की बारियाँ, क्रम से: सवाल नीले, जवाब काग़ज़ी।", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "tu आदेशों के रूप में निर्देश, क्रम से। निषेधात्मक आदेश (लाल) उसी रूप को ne … jamais में लपेटता है।", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "आज्ञार्थ: वर्तमान के tu, nous और vous रूप बिना सर्वनाम के; -er क्रियाएँ tu रूप का s हटा देती हैं।", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "ट्रिगर: आवश्यकता, सिफ़ारिशें और इच्छाएँ अगले उपवाक्य को सब्जंक्टिव में रखती हैं; तथ्य के कथन नहीं।", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "ट्रिगर के बाद का उपवाक्य। इसकी क्रिया का मूड बदलता है; बाक़ी वैसा ही रहता है।", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre वर्तमान इंडिकेटिव और सब्जंक्टिव में। सब्जंक्टिव का मूल ils रूप का है (éteign-)।", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "सर्वनामिक कर्मवाच्य: क्रिया se से पहले की संज्ञा से मेल खाती है।", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "पाँच अनुच्छेदों में एक निबंध: राय के साथ भूमिका, स्रोतों के साथ तीन मुख्य अनुच्छेद, निष्कर्ष।", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "संयोजक पाठक को बताता है कि अगला वाक्य क्या करेगा: जोड़ना, विरोध दिखाना, निष्कर्ष निकालना, उदाहरण देना।", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Argumentative Essay का रूब्रिक: पंक्तियाँ A से E, ${M.ESSAY.points} अंक।`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
