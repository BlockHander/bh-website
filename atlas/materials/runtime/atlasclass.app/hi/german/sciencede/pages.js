// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="de"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]), [`<span lang="de">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Quelle 1): written for Atlas, the electrician hypothetical
const QUELLE1 = [
  ['A', "Immer mehr Mieterinnen und Mieter fragen, ob sie ein kleines Solarmodul an den Balkon hängen dürfen."],
  ['B', "Technisch ist das einfach: Man steckt das Gerät in die Steckdose, und der Strom fließt direkt in die Wohnung. Aber es muss sicher befestigt sein, gerade bei Wind."],
  ['A', "Manche Vermieter sagen nein, weil sie Schäden an der Fassade fürchten."],
];

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "विज्ञान और प्रौद्योगिकी", sub: "संदर्भ में शब्द, जुड़े हुए स्रोत और निबंध",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${de(p.city)} में ${p.name} (${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "विज्ञान के पाँच स्थान",
  },
  {
    kicker: '4.1 · words in context', title: "संदर्भ से शब्द", sub: "अज्ञात शब्द को उसके पड़ोसी शब्दों से पढ़ना",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${de(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => de(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less often because a sensor measures the soil’s moisture, it must be to ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${de('bewässern')} stands second, after a plural subject, and ends in <i>-n</i>: a verb in the present, something farmers do.</li>
        <li><b>The word inside the word</b>: ${de('be-')} + ${de("Wasser")} + <i>-n</i>. Inside ${de('bewässern')} is ${de("Wasser")}, water. German builds long words from short ones you already know (next page).</li>
        <li><b>Cause and contrast words</b>: ${de('weil')}, ${de('aber')}, ${de('sondern')}, ${de("das heißt")} (that is) often explain the word for you.</li>
      </ul>
      <p>Word-in-context questions look like ${de("Was bedeutet das Wort „bewässern“ in diesem Zusammenhang?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 84 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "पड़ोसी शब्द आपको शब्द बता देते हैं",
  },
  {
    kicker: '4.2 · compound nouns', title: "यौगिक संज्ञाएँ", sub: "छोटे शब्दों से बने लंबे शब्द",
    body: `
      <p class="lede">जर्मन एक नए विचार को एक शब्द के रूप में लिखती है: ${de("der Handschuh")}, यानी हाथ का जूता, दस्ताना है। यौगिक को अलग-अलग कीजिए और आप उसे पढ़ सकते हैं।</p>
      <p>आकृति में दो संज्ञाएँ एक में बंद होती हैं, और उनके साथ एक उपपद आता है। वह हमेशा <b>अंतिम</b> संज्ञा का उपपद होता है (लाल); पहली संज्ञा (नीली) केवल दायरा सीमित करती है:</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>अंतिम संज्ञा वह चीज़ है; उससे पहले वाली बताती हैं कि किस तरह की। ${de("Ein Kraftwerk")} एक तरह का ${de("Werk")} है, ${de("Kraft")} का नहीं।</li>
        <li>कभी-कभी एक जोड़ने वाला अक्षर उन्हें जोड़ता है: ${de("Sonne")} + <i>n</i> + ${de("Energie")}, ${de("Forschung")} + <i>s</i> + ${de("Labor")}।</li>
        <li>पूरे शब्द का केवल पहला अक्षर बड़ा होता है: ${de("der Datenschutz")}, <i>DatenSchutz</i> नहीं।</li>
      </ul>
      <p>इस इकाई के पठनों में आपको मिलने वाले यौगिक:</p>
      ${table(M.LONG)}
      <p>लंबा शब्द पढ़ना हो तो अंत से शुरू कीजिए: ${de("das Handyladegerät")} एक ${de("Gerät")} (उपकरण) है जो एक ${de("Handy")} को ${de('lädt')} (चार्ज करता है)।</p>`,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "अंतिम संज्ञा तय करती है",
  },
  {
    kicker: '4.3 · cognates', title: "सजातीय शब्द और झूठे मित्र", sub: "जब अंग्रेज़ी जैसा दिखने वाला शब्द मदद करता है, और जब झूठ बोलता है",
    body: `
      <p class="lede">जर्मन और अंग्रेज़ी बहनें हैं, और विज्ञान दोनों में लैटिन और ग्रीक शब्द जोड़ता है। ज़्यादातर मिलते-जुलते शब्द मदद करते हैं; कुछ मशहूर भटका देते हैं।</p>
      <p>आकृति में हर जर्मन शब्द अपने अंग्रेज़ी जैसे दिखने वाले शब्द से बँधा है। सच्चे सजातीय नीले हो जाते हैं; झूठे मित्र लाल हो जाते हैं, अपने असली अर्थ के साथ:</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["जर्मन", "जैसा दिखता है", 'means'])}
      <p>सच्चे सजातीय जो तकनीकी जर्मन को आसान बनाते हैं: ${M.TRUE.map(de).join(', ')}। झूठे मित्र जो ज़ुबानी याद रखने चाहिए:</p>
      ${table(M.FALSE)}
      <p>परीक्षा में भटकाने वाला विकल्प अक्सर झूठा मित्र होता है: ऐसा विकल्प जो ${de("Er bekommt eine Nachricht")} को “वह एक संदेश बन जाता है” पढ़ता है, “उसे एक संदेश मिलता है” की जगह। जब कोई मिलता-जुलता शब्द वाक्य को अजीब बना दे, तो दूसरा अर्थ आज़माइए।</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "सच्चे और झूठे मिलते-जुलते शब्द",
  },
  {
    kicker: '4.4 · article and chart', title: "एक लेख और एक चार्ट को जोड़ना", sub: "एक ही तथ्य शब्दों में और संख्याओं में",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the cooperative is hypothetical) is about plug-in solar panels on balconies, which Germans call a ${de("Balkonkraftwerk")}, a balcony power station:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${de("vier von fünf Haushalten")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]} %. Questions on the pair work the same way:</p>
      <ul>
        <li>${de("Laut der Grafik …")} reads one number; ${de("Laut dem Artikel und der Grafik …")} needs both.</li>
        <li>The article rounds (${de("vier von fünf")}, ${de("mehr als die Hälfte")}, ${de("jeder Dritte")}); the chart is exact. Match the claim to the bar.</li>
        <li>German writes a decimal comma and a space before the percent sign: ${de('81,5 %')}.</li>
      </ul>`,
    cam: { target: [ST.chart - 1.5, 2.2, 0], az: -8, el: 16, dist: 60 }, lit: 'link', look: {}, scene: 'chart',
    fig: "एक वाक्य, अपनी पट्टी से बंधा",
  },
  {
    kicker: '4.5 · the interview', title: "एक इंटरव्यू सुनना", sub: "सवाल और जवाब, आपस में जुड़े हुए",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "इंटरव्यू सुनें", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "सवाल, जवाब, सवाल, जवाब",
  },
  {
    kicker: '4.6 · instructional guidance', title: "निर्देश और सलाह", sub: "चरण सुनना, चरण देना",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "निर्देश सुनें", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "पाँच चरण, क्रम से",
  },
  {
    kicker: '4.7 · the imperative', title: "आज्ञार्थ", sub: "Sie, du और ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "उदाहरण के लिए"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "आदेशों की तीन पंक्तियाँ",
  },
  {
    kicker: '4.8 · separable verbs', title: "वियोज्य क्रियाएँ", sub: "उपसर्ग अंत में जाता है",
    body: `
      <p class="lede">बहुत-सी तकनीकी क्रियाएँ दो हिस्सों में आती हैं: ${de('einschalten')} (चालू करना), ${de('aufladen')} (चार्ज करना), ${de('herunterladen')} (डाउनलोड करना)। मुख्य उपवाक्य में क्रिया दूसरे स्थान पर होती है और उसका उपसर्ग बिल्कुल अंत में जाता है।</p>
      <p>आकृति में क्रिया का मूल रूप (उपसर्ग लाल, नीली क्रिया से जुड़ा) अलग हो जाता है: क्रिया वाक्य में अपनी जगह लेती है और उपसर्ग अंत तक खिसक जाता है।</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>आम वियोज्य उपसर्ग, जो हर एक अपने आप में भी एक शब्द है:</p>
      ${table(M.SEP)}
      <ul>
        <li><b>बलाघात</b> आपको बताता है: वियोज्य उपसर्गों पर बल होता है (${de('EINschalten')}); अवियोज्य उपसर्ग, ${M.INSEP.map(de).join(', ')}, पर कभी बल नहीं होता और वे कभी अलग नहीं होते (${de("Ich verstehe das Gerät")})।</li>
        <li><b>आश्रित उपवाक्य में</b> क्रिया अंत में जाती है और उपसर्ग उससे फिर जुड़ जाता है: ${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>कृदंत</b> उनके बीच <i>ge</i> रखता है: ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}।</li>
      </ul>
      <p>सुनते समय, उपवाक्य के अंत तक रुकिए: उपसर्ग अर्थ को पूरी तरह बदल सकता है (${de("Er ruft an")}, वह फ़ोन करता है; ${de("Er ruft aus")}, वह पुकारता है)।</p>`,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "उपसर्ग अंत में चला जाता है",
  },
  {
    kicker: '4.9 · the passive', title: "कर्मवाच्य", sub: "werden और एक कृदंत, वाक्य के बीच के हिस्से को घेरते हुए",
    body: `
      <p class="lede">वैज्ञानिक और तकनीकी जर्मन अक्सर यह छोड़ देती है कि क्रिया कौन करता है। कर्मवाच्य यही करता है: ${de('werden')} का एक रूप और भूतकालिक कृदंत।</p>
      <p>आकृति में वाक्य घूम जाता है। ${de("Das Handy")} (नीला) आगे आ जाता है; ${de('wird')} दूसरा स्थान लेता है; कृदंत ${de('recycelt')} अंत में जाता है। क्रिया के दोनों हिस्से (लाल) बाकी सब कुछ कोष्ठक की तरह घेर लेते हैं, यानी ${de("Satzklammer")}:</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>काल</b> ${de('werden')} से तय होता है: ${de('wird')} (वर्तमान), ${de('wurde')} (सामान्य भूत), ${de("ist … worden")} (पूर्ण; कर्मवाच्य में werden का कृदंत ${de('worden')} है, ${de('geworden')} नहीं)।</li>
        <li><b>कर्ता</b>, अगर नामित हो, ${de('von')} के साथ आता है: ${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>भविष्य नहीं।</b> ${de("Das Handy wird recycelt")} कर्मवाच्य है (रीसायकल किया जाता है); ${de("Das Handy wird alt")} werden को अकेले इस्तेमाल करता है (बूढ़ा हो जाता है); ${de("Ich werde das Handy recyceln")} भविष्य है (अंत में क्रिया का मूल रूप)।</li>
      </ul>
      <p>पढ़ने का सुझाव: ${de("es wurde entdeckt")}, ${de("es wird erwartet")}, ${de("man sagt")} बिना यह नाम लिए बताते हैं कि क्या पाया गया या अपेक्षित था। किसने किया यह पूछने वाले प्रश्न का पाठ में कोई उत्तर न हो सकता है, और सही विकल्प यही कहता है।</p>`,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "क्रिया का कोष्ठक",
  },
  {
    kicker: '4.10 · integrating sources', title: "तीनों स्रोतों का उपयोग", sub: "आपकी राय के लिए प्रमाण, हवाले के साथ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, एक ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Quelle 1 सुनिए", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "हर स्रोत एक दावे से बंधा",
  },
  {
    kicker: '4.11 · organization', title: "निबंध को संगठित करना", sub: "पाँच अनुच्छेद, एक राय",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow throughout, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.de}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="de">Immer mehr Menschen wollen ihren Strom selbst erzeugen, auch wenn sie zur Miete wohnen. Ich bin der Meinung, dass Mieterinnen und Mieter ein Balkonkraftwerk installieren dürfen sollten, aber nur mit klaren Regeln für die Sicherheit.</blockquote>
      <blockquote lang="de">Erstens senken die Module die Stromkosten. Laut der Infografik (Quelle 3) nennen ${M.SURVEY.rows[0][1]} % der Haushalte das Stromsparen als Grund. Im Artikel (Quelle 2) liest man außerdem, dass ein Modul genug Strom für den Kühlschrank und das WLAN liefert. Deshalb ist ein Balkonkraftwerk gerade für Mieter mit wenig Geld sinnvoll.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), two sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${de('deshalb')} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and which side it supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "निबंध, अनुच्छेद-दर-अनुच्छेद",
  },
  {
    kicker: '4.12 · cohesive devices', title: "संयोजक और शब्द-क्रम", sub: "कुछ क्रिया को दूसरे स्थान पर रखते हैं, कुछ अंत में भेजते हैं",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas. In German, the connector you choose also decides where the verb goes.</p>
      <p>The figure keeps one idea after ${de(M.LINK.first)} and changes the connector (red). Watch the verb (red, labelled):</p>
      ${table(M.LINK.turns.map(t => [t.text, t.what]))}
      <ul>
        <li><b>Adverbs</b> such as ${de('deshalb')}, ${de('trotzdem')}, ${de('außerdem')} take first place, so the verb stays second and the subject moves behind it: ${de("Deshalb lernen die Schüler weniger")}, never <i>Deshalb die Schüler lernen</i>.</li>
        <li><b>Subordinating conjunctions</b> such as ${de('weil')}, ${de('dass')}, ${de('obwohl')}, ${de('wenn')} send the verb to the end, after a comma.</li>
        <li><b>Coordinating conjunctions</b> ${de("und, aber, oder, denn, sondern")} change nothing: ${de("…, denn die Schüler lernen weniger.")}</li>
      </ul>
      ${table(M.CONNECTORS)}
      <p>Variety counts: the rubric’s top organization score names cohesive devices used effectively, and an essay that says ${de('und')} and ${de('auch')} throughout reads as limited. Mixing ${de('weil')} and ${de('deshalb')} also shows Row E that you control German word order.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0], az: 0, el: 44, dist: 30 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "संयोजक क्रिया को हिलाता है",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "निबंध को अंक कैसे मिलते हैं", sub: "पाँच पंक्तियाँ, दस अंक",
    body: `
      <p class="lede">खंड I का प्रश्न 3: ${M.ESSAY.minutes} मिनट, परीक्षा का ${M.ESSAY.weight}, ${M.ESSAY.points} अंकों के लिए पाँच पंक्तियों पर अंकित।</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "सर्वोच्च अंक के लिए क्या चाहिए"])}
      <p>आकृति एक नमूना निबंध के लिए बोर्ड भरती है: ${M.ESSAY.points} में से ${M.SCORED.reduce((a, b) => a + b, 0)}। उसने स्पष्ट पक्ष लिया, तीनों स्रोतों का उपयोग किया और वह सुसंगठित था, पर उसने ज़्यादातर स्रोतों का सारांश दिया, यह समझाए बिना कि वे पक्ष का समर्थन कैसे करते हैं (पंक्ति C), और उसके भाषा-नियंत्रण में एक अंक छूट गया।</p>
      <p>परीक्षा के दिन यह कार्य कैसे चलता है:</p>
      <ul>
        <li>ऑडियो चलने से पहले ${M.ESSAY.countdown} मिनट की उलटी गिनती चलती है: उसके दौरान निर्देश, प्रश्न और दो छपे स्रोत पढ़िए।</li>
        <li>ऑडियो स्रोत ${M.ESSAY.plays} बार चलता है। पहली बार मुख्य बिंदु पर नोट्स लीजिए, दूसरी बार ब्योरों और संख्याओं पर।</li>
        <li>पंक्ति A के लिए CED की टिप्पणियाँ: शर्त वाला पक्ष (‘it depends …’) अगर प्रश्न का उत्तर देता है तो भी अंक कमाता है; अंग्रेज़ी में लिखा निबंध कुछ नहीं कमाता।</li>
        <li>पंक्ति E नकल को पुरस्कृत नहीं करती: पुनर्कथन के बिना स्रोतों से सीधे उठाई गई भाषा आपके खिलाफ़ गिनी जाती है। स्रोतों के तथ्य अपनी जर्मन में रखिए।</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "रूब्रिक, पंक्ति-दर-पंक्ति भरा हुआ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "कागज़ की राहत-आकृति में मध्य यूरोप। जर्मन जर्मनी, ऑस्ट्रिया, स्विट्ज़रलैंड, लिष्टेनस्टाइन और लक्ज़मबर्ग में एक आधिकारिक भाषा है।", facts: () => [["स्थान टिकाए गए", `${M.PLACES.length}`]] },
  dach: { text: "जर्मनी, ऑस्ट्रिया और स्विट्ज़रलैंड, जहाँ ज़्यादातर जर्मन-भाषी रहते हैं। स्विट्ज़रलैंड की चार राष्ट्रीय भाषाएँ हैं; जर्मन सबसे ज़्यादा बोली जाती है।", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "एक अज्ञात शब्द वाला वाक्य। उसके पड़ोसी शब्द संकेत हैं: विषय, व्याकरण, कारण-सूचक शब्द।", facts: () => [["अंग्रेज़ी में", M.CONTEXT.en]] },
  unknown: { text: "अज्ञात शब्द: bewässern, be- + Wasser: सींचना या सिंचाई करना।", facts: () => [["से पढ़ा गया", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}। अंतिम संज्ञा उपपद तय करती है।`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "अंग्रेज़ी के मिलते-जुलते शब्दों से बँधे जर्मन शब्द। सच्चे सजातीय (नीले) का अर्थ वही है; झूठे मित्र (लाल) का नहीं।", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Atlas के लिए लिखा गया एक लेख; सहकारी संस्था काल्पनिक है। वाक्य 2 वह है जिसे चार्ट मापता है।", facts: () => [["जुड़ा हुआ वाक्य", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `एक सर्वे (काल्पनिक): ${M.SURVEY.place}। एक से ज़्यादा उत्तर मान्य थे।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "संबंध: लेख का “vier von fünf” चार्ट का पहला स्तंभ है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "एक रेडियो मेज़बान और एक हिमनद शोधकर्ता, Atlas के लिए लिखे गए, स्विस आवाज़ों में।", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "इंटरव्यू की बारियाँ, क्रम से: सवाल नीले, जवाब काग़ज़ी।", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "निर्देश Sie आदेशों के रूप में, क्रम से। लाल कदम बताता है कि क्या नहीं करना है।", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "आज्ञार्थ: Sie क्रिया के बाद अपना सर्वनाम रखता है; du उसे और -st को छोड़ देता है; ihr सर्वनाम छोड़ देता है।", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: मुख्य उपवाक्य में उपसर्ग अंत में जाता है।`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "कर्तृवाच्य से कर्मवाच्य: कर्म कर्ता बन जाता है, werden दूसरे स्थान पर है, कृदंत अंत में जाता है।", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "क्रिया का कोष्ठक (Satzklammer): चलित क्रिया दूसरी, कृदंत अंतिम, बाकी सब उनके बीच।", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "Argumentative Essay के तीन स्रोत: दो बार सुना गया एक Hörtext, एक Artikel और एक Infografik। पंक्ति B: दो स्रोत 1 अंक कमाते हैं, तीनों 2।", facts: s => [["दावे से बंधा", `3 में से ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}`]] },
  position: { text: "राय: प्रश्न का एक स्पष्ट उत्तर, दावों द्वारा थामा हुआ (Row A, 1 अंक)।", facts: () => [['here', M.POSITION]] },
  paras: { text: "पाँच अनुच्छेदों में एक निबंध: राय के साथ भूमिका, स्रोतों के साथ तीन मुख्य अनुच्छेद, निष्कर्ष।", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "संयोजक शब्द-क्रम तय करता है: deshalb क्रिया को दूसरे स्थान पर रखता है (कर्ता उसके बाद चला जाता है); weil उसे अंत में भेजता है।", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "संयोजक से पहले का वाक्य।", facts: () => [['', M.LINK.first]] },
  rubric: { text: `Argumentative Essay का रूब्रिक: पंक्तियाँ A से E, ${M.ESSAY.points} अंक।`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
