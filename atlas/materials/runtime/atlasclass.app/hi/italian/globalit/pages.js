// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "वैश्विक संदर्भ", sub: "प्राकृतिक दुनिया, परिवर्तन, और तर्क-प्रधान निबंध",
    body: `
      <p class="lede">अंतिम इकाई पूछती है कि दुनिया के बड़े प्रश्न (जलवायु, परिवहन, इतिहास, नीति) इतालवीभाषी समुदायों तक कैसे पहुँचते हैं, और लोग उनके बारे में क्या करते हैं।</p>
      <p>इसके आवश्यक प्रश्न: ${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} और ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")} (वैश्विक घटनाएँ इतालवीभाषी समुदायों को कैसे प्रभावित करती हैं, और उन्हें समझने तथा उनका जवाब देने में व्यक्तियों की क्या भूमिका है?)</p>
      <p>आकृति छह स्थान चिह्नित करती है, हर एक उस देश के साथ रोशन जिसमें वह है। तीन इटली की प्राकृतिक दुनिया के हैं, एक स्विट्ज़रलैंड के साथ साझा है, और दो समुद्र पार हैं, क्योंकि इतालवी इतिहास छोड़कर जाने का भी इतिहास है: 1870 के दशक से पहले विश्व युद्ध तक की महान प्रवासन लहर में लगभग चौदह मिलियन इतालवी चले गए, कई अर्जेंटीना, ब्राज़ील और संयुक्त राज्य अमेरिका।</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>इकाई के अनुशंसित संदर्भ हैं: वैश्विक संचार, प्राकृतिक दुनिया, इतिहास, नीति और योजना, और परिवहन। यह पाठ्यक्रम का शिखर भी है: यह हर व्याख्यात्मक अधिगम उद्देश्य का और हर उस कौशल का अभ्यास कराती है जिस पर <b>तर्कपूर्ण निबंध</b> को अंक मिलते हैं। इस अध्याय का दूसरा भाग एक निबंध को उसके स्रोतों से अंतिम प्रारूप तक बनाता है।</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "छह स्थान, देश में और विदेश में",
  },
  {
    kicker: '6.1 · audio report', title: "दो बार सुनी गई एक ऑडियो रिपोर्ट", sub: "पहले सार, फिर विवरण और रवैया",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (चित्र में ${p.name === 'first play' ? 'blue' : 'red'}): ${p.listen}। ${p.notes.map(it).join(', ')} जैसे नोट्स।</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "दो बार सुनना, दो तरह के नोट्स",
  },
  {
    kicker: '6.2 · article and chart', title: "लेख और चार्ट", sub: "एक केबल कार, शब्दों में और संख्याओं में",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "वह मोहल्ला जो केबल कार से छूट गया",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "दो स्रोतों को जोड़ना", sub: "लेख में एक दावा, चार्ट में एक संख्या",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "हर दावा अपनी संख्या से जुड़ा",
  },
  {
    kicker: '6.4 · words in context', title: "एक शब्द जो आपको नहीं पता", sub: "वाक्य को उसे परिभाषित करने देना",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "शब्द के आसपास के सुराग़",
  },
  {
    kicker: '6.5 · real conditions', title: "अगर ऐसा होता है: se + वर्तमान", sub: "वे शर्तें जो सच हो सकती हैं",
    body: `
      <p class="lede">तर्क शर्तों पर चलते हैं: अगर यह किया गया, तो वह होगा। इतालवी ${it('se')} (${it("il periodo ipotetico")}) के बाद के काल से बताती है कि शर्त कितनी संभव है।</p>
      <p><b>वास्तविक</b> शर्त, जो हो सकती है, ${it('se')} के बाद वर्तमान (या भविष्य) लेती है, और परिणाम में भविष्य, आदेश या वर्तमान: ${it(M.REAL.words.join(' '))} (${M.REAL.en}) आकृति में शर्त (नीला) ऊपर उठती है, और परिणाम (लाल) उसके पीछे आता है।</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")} (भविष्य)</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")} (आदेश)</li>
        <li>${it("Se piove, il fiume cresce.")} (वर्तमान: जो हमेशा होता है)</li>
      </ul>
      <p>इतालवी दोनों ओर भविष्य भी रख सकती है: ${it("Se pioverà, annulleremo la gita.")} वह कभी ${it('se')} के बाद सशर्त नहीं रखती: ${it("se pioverebbe")} एक क्लासिक ग़लती है। निबंध में, वास्तविक शर्तें ऐसे पूर्वानुमान करती हैं जिनका आप बचाव कर सकें: ${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "शर्त, फिर उसका परिणाम",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "अगर ऐसा होता: se + अपूर्ण संभावनार्थक", sub: "कल्पना करना, प्रस्ताव रखना, पछताना",
    body: `
      <p class="lede"><b>काल्पनिक</b> शर्त, जो अभी सच नहीं है या असंभव-सी है, ${it('se')} के बाद अपूर्ण संभावनार्थक (${it("congiuntivo imperfetto")}) लेती है और परिणाम में सशर्त।</p>
      <p>आकृति का उत्तोलक एक वाक्य को वास्तविक से काल्पनिक में पलटता है; पहले शर्त बदलती है, फिर परिणाम:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>तथ्य नहीं बदले; उन्हें देखने का वक्ता का नज़रिया बदला। पहला वाक्य ज़्यादा बसों को एक वास्तविक संभावना मानता है, दूसरा उसे ऐसी चीज़ मानता है जो शहर के पास नहीं है।</p>
      <p>अतीत की ऐसी शर्त जो पूरी नहीं हुई, पूर्ण संभावनार्थक लेती है, और परिणाम में सशर्त (वर्तमान या भूत): ${it(M.PAST.it)} (${M.PAST.en})</p>
      <p>निबंध में, प्रस्ताव रखने का स्वाभाविक तरीक़ा काल्पनिक है: ${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} यह वह संरचना भी है जिसे भाषा-नियंत्रण वाली पंक्ति नोटिस करती है।</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "एक लीवर: वास्तविक या काल्पनिक",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "अपूर्ण संभावनार्थक", sub: "लगभग हर क्रिया के लिए एक नियम",
    body: `
      <p class="lede">अपूर्ण संभावनार्थक imperfetto पर बनता है, इसलिए इसकी अपनी अनियमित क्रियाएँ बहुत कम हैं।</p>
      <p>${it('imperfetto')} का धातु-रूप (${it("parla-vo, ave-vo, dormi-vo")}) लें और ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")} जोड़ें। बोर्ड एक बार में एक पुरुष रोशन करता है:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>लंबे imperfetto धातु-रूप वाली क्रियाएँ उसे रखती हैं: ${it("fare → facevo → facessi")}, ${it("dire → dicevo → dicessi")}, ${it("bere → bevevo → bevessi")}। असली अनियमित कम हैं: ${it("essere → fossi")}, ${it("dare → dessi")}, ${it("stare → stessi")}।</p>
      <p>${it('se')} के अलावा यह कहाँ आता है:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "तीन क्रियाएँ, एक-एक पुरुष करके",
  },
  {
    kicker: '6.8 · cohesive devices', title: "संयोजक", sub: "दो विचारों के बीच का शब्द",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "वही उपवाक्य, अलग संबंध",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "प्रश्न और तीन स्रोत", sub: "एक ऑडियो, एक लेख, एक चार्ट",
    body: `
      <p class="lede">तर्कपूर्ण निबंध (परीक्षा का 15%, 10 अंक, 55 मिनट) एक प्रश्न और अलग-अलग मत रखने वाले तीन स्रोत देता है, जिनमें से एक ऑडियो है जो दो बार सुना जाता है। आप एक पक्ष लेते हैं और तीनों के साथ उसका बचाव करते हैं।</p>
      <p>परीक्षा के स्थायी शब्दों में एक पूरा अभ्यास प्रश्न (CED पृ. 100), Atlas के लिए लिखा गया (शहर और उसकी संख्याएँ काल्पनिक हैं)। ऐतिहासिक केंद्र को बंद करना एक इतालवी प्रश्न है: ज़्यादातर इतालवी शहर एक ${it('ZTL')}, एक ${it("zona a traffico limitato")} रखते हैं, जहाँ निजी कारों को परमिट चाहिए।</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Fonte 1 सुनिए", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>पक्ष चुनने से पहले तीनों पढ़ें, और ध्यान रखें कि हर एक किस काम का है: ऑडियो आवाज़ें देता है (एक दुकानदार, डॉक्टर, बुज़ुर्ग निवासी), लेख एक आपत्ति, और चार्ट वे संख्याएँ जो दोनों को परखती हैं।</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "तीन स्रोत, बाँटे हुए",
  },
  {
    kicker: '6.10 · claims and evidence', title: "दावों को स्रोतों से जोड़ना", sub: "हर स्रोत का उपयोग, हर दावे का समर्थन",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "हर दावा अपने प्रमाण से जुड़ा",
  },
  {
    kicker: '6.11 · organizing the essay', title: "निबंध, अनुच्छेद-दर-अनुच्छेद", sub: "एक हल किया हुआ अंतिम मसौदा",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "पाँच अनुच्छेद, बिछाए हुए",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "निबंध को अंक कैसे मिलते हैं", sub: `पाँच पंक्तियों में ${M.TOTAL} बिंदु`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "पाँच पंक्तियाँ, दस अंक",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "55 मिनट", sub: "उलटी गिनती, दो बार सुनना, योजना, लेखन, संशोधन",
    body: `
      <p class="lede">परीक्षा में निबंध के लिए ${M.MINUTES} मिनट होते हैं। ऑडियो चलने से पहले, ${M.COUNTDOWN} मिनट की उलटी गिनती आती है: प्रतीक्षा करते समय प्रश्न और दो लिखित स्रोत पढ़ें।</p>
      <p>आकृति एक सुझाई गई योजना के साथ घड़ी चलाती है (Atlas का बँटवारा; सिर्फ़ उलटी गिनती College Board की है):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} मिनट</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>उलटी गिनती के दौरान, हर लिखित स्रोत में एक तथ्य रेखांकित करें जिसका आप उपयोग कर सकें और एक जिसका आपको उत्तर देना पड़े।</li>
        <li>दो बार सुनने का वैसे ही उपयोग करें जैसे रिपोर्ट वाले पन्ने ने किया: पहले सार, फिर ब्योरे और वक्ताओं के रवैये।</li>
        <li>लिखने से पहले कागज़ पर योजना बनाएँ: एक वाक्य में पक्ष, तीन दावे, हर एक के लिए एक स्रोत, एक रियायत।</li>
        <li>शुरू से इतालवी में लिखें; अंग्रेज़ी से अनुवाद करने में समय लगता है और भाषा-नियंत्रण वाली पंक्ति में दिखता है।</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "योजना पर चलती घड़ी",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "कागज़ की उभरी राहत में यूरोप और अमेरिका: इटली, और वे देश जहाँ इतालवी प्रवासी बसे।", facts: () => [["स्थान टिकाए गए", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "समय-पट्टी पर रिकॉर्डिंग, दो बार चलाई गई: पहली बार (नीला) सार के लिए, दूसरी बार (लाल) विवरण और रवैये के लिए।", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "दूसरी बार सुनना" : 'first play']]; } },
  radio: { text: "ऑडियो रिपोर्ट: वेनिस, ऊँचे ज्वार और MOSE अवरोध (Atlas के लिए लिखी गई)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "केबल कार से पहले (कागज़ी) और बाद (नीला) हर मोहल्ले से केंद्र तक के मिनट (काल्पनिक)।", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "बिना स्टेशन वाला मोहल्ला: लगभग कोई बदलाव नहीं। लेख की शिकायत, एक संख्या में।", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} मिनट`]]; } },
  cable: { text: "केबल कार: पहाड़ी मोहल्लों को मेट्रो से जोड़ते चार स्टेशन।", facts: () => [['stations', '4']] },
  ties: { text: "लेख का हर दावा चार्ट की उस पंक्ति से जुड़ा जो उसे पुष्ट करती है।", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "एक अज्ञात शब्द (लाल) और उसके सुराग़ (नीले): वह कितने समय चलता है, और क्या पैदा करता है।", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "एक वास्तविक शर्त: se + वर्तमान, फिर भविष्य। यह हो सकती है।", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "वही वाक्य, वास्तविक या काल्पनिक: se + अपूर्ण संभावनार्थक, फिर सशर्त।", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "वक्ता का चुनाव: शर्त को संभव मानना, या असंभव।", facts: () => [['real', "se + वर्तमान"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "अपूर्ण संभावनार्थक: imperfetto का धातु-रूप और -ssi, -ssi, -sse, -ssimo, -ste, -ssero।", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "दो उपवाक्यों के बीच एक संयोजक: उसे बदलें तो संबंध बदल जाता है।", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "निबंध का प्रश्न: उस पर एक पक्ष लें।", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "तीन स्रोत: एक ऑडियो रिपोर्ट (दो बार सुनी जाने वाली), एक राय-लेख, एक चार्ट।", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "तीन दावे, हर एक उन स्रोतों से जुड़ा जो उसका समर्थन करते हैं। हर स्रोत कम से कम एक बार इस्तेमाल हुआ।", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "निबंध के पाँच अनुच्छेद, क्रम से।", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `अंकन-दिशानिर्देशों की पाँच पंक्तियाँ, कुल ${M.TOTAL} अंक।`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} मिनट: ${M.COUNTDOWN} मिनट की उलटी गिनती, फिर एक सुझाई गई योजना।`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "घड़ी कहाँ है।", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
