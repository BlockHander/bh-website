// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "वैश्विक संदर्भ", sub: "प्राकृतिक दुनिया, परिवर्तन, और तर्क-प्रधान निबंध",
    body: `
      <p class="lede">आख़िरी यूनिट पूछती है कि दुनिया के बड़े सवाल (जलवायु, परिवहन, इतिहास, नीति) स्पैनिश-भाषी समुदायों तक कैसे पहुँचते हैं, और लोग उनके बारे में क्या करते हैं।</p>
      <p>इसके मूल प्रश्न: ${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} और ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")} (वैश्विक परिघटनाएँ स्पैनिश-भाषी समुदायों को कैसे प्रभावित करती हैं, और उन्हें समझने और उनका उत्तर देने में व्यक्तियों की क्या भूमिका है?)</p>
      <p>चित्र प्राकृतिक संसार के छह स्थानों को पिन करता है, हर एक उस देश के साथ रोशन जिसमें वह है:</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>यूनिट के सुझाए गए संदर्भ हैं वैश्विक संवाद, प्राकृतिक संसार, इतिहास, नीति और योजना, और परिवहन। यह कोर्स का समापन-खंड भी है: यह हर व्याख्यात्मक अधिगम उद्देश्य का अभ्यास कराता है, और हर वह कौशल जिसे <b>तर्कपूर्ण निबंध</b> अंक देता है। इस अध्याय का दूसरा भाग एक निबंध को उसके स्रोतों से उसके अंतिम मसौदे तक बनाता है।</p>
`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "छह स्थान, छह देश",
  },
  {
    kicker: '6.1 · audio report', title: "दो बार सुनी गई एक ऑडियो रिपोर्ट", sub: "पहले सार, फिर विवरण और रवैया",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (चित्र में ${p.name === 'first play' ? 'blue' : 'red'}): ${p.listen}। ${p.notes.map(es).join(', ')} जैसे नोट्स।</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "दो बार सुनना, दो तरह के नोट्स",
  },
  {
    kicker: '6.2 · article and chart', title: "लेख और चार्ट", sub: "एक केबल कार, शब्दों में और संख्याओं में",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "वह मोहल्ला जो केबल कार से छूट गया",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "दो स्रोतों को जोड़ना", sub: "लेख में एक दावा, चार्ट में एक संख्या",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "हर दावा अपनी संख्या से जुड़ा",
  },
  {
    kicker: '6.4 · words in context', title: "एक शब्द जो आपको नहीं पता", sub: "वाक्य को उसे परिभाषित करने देना",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "शब्द के आसपास के सुराग़",
  },
  {
    kicker: '6.5 · real conditions', title: "अगर ऐसा होता है: si + वर्तमान", sub: "वे शर्तें जो सच हो सकती हैं",
    body: `
      <p class="lede">तर्क शर्तों पर चलते हैं: अगर यह किया जाए, तो वह होगा। स्पैनिश ${es('si')} के बाद के काल से बताती है कि शर्त कितनी संभावित है।</p>
      <p><b>वास्तविक</b> शर्त, जो हो सकती है, ${es('si')} के बाद वर्तमान काल लेती है, और नतीजे में भविष्य काल (या आदेश, या वर्तमान काल): ${es(M.REAL.words.join(' '))} (${M.REAL.en}) चित्र में शर्त (नीला) उठती है, और नतीजा (लाल) उसके पीछे आता है।</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")} (भविष्य)</li>
        <li>${es("Si ves basura en la playa, recógela.")} (आदेश)</li>
        <li>${es("Si llueve, el río crece.")} (वर्तमान: जो हमेशा होता है)</li>
      </ul>
      <p>${es('si')} के ठीक बाद कभी भविष्य काल या वर्तमान subjunctive नहीं: ${es("si lloverá")} और ${es("si llueva")} दोनों गलत हैं। निबंध में वास्तविक शर्तें ऐसी भविष्यवाणियाँ करती हैं जिनका आप बचाव कर सकते हैं: ${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>
`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "शर्त, फिर उसका परिणाम",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "अगर ऐसा होता: si + imperfect subjunctive", sub: "कल्पना करना, प्रस्ताव रखना, पछताना",
    body: `
      <p class="lede"><b>काल्पनिक</b> शर्त, जो अभी सच नहीं है या असंभव है, ${es('si')} के बाद imperfect subjunctive लेती है और नतीजे में conditional।</p>
      <p>चित्र का लीवर एक वाक्य को वास्तविक से काल्पनिक में पलट देता है; पहले शर्त बदलती है, फिर नतीजा:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>तथ्य नहीं बदले; उन पर वक्ता का नज़रिया बदला। पहला वाक्य ज़्यादा बसों को एक वास्तविक संभावना मानता है, दूसरा उसे ऐसी चीज़ मानता है जो शहर के पास नहीं है।</p>
      <p>अतीत की वह शर्त जो पूरी नहीं हुई, pluperfect subjunctive लेती है और आमतौर पर conditional perfect: ${es(M.PAST.es)} (${M.PAST.en})</p>
      <p>निबंध में सुझाव देने का स्वाभाविक तरीका काल्पनिक है: ${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} यह ऐसी संरचना भी है जिस पर भाषा-नियंत्रण वाली पंक्ति ध्यान देती है।</p>
`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "एक लीवर: वास्तविक या काल्पनिक",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "अपूर्ण संभावनार्थक", sub: "हर क्रिया के लिए एक नियम",
    body: `
      <p class="lede">Imperfect subjunctive की अपनी कोई अनियमित क्रियाएँ नहीं हैं: वह preterite की अनियमितताएँ उधार लेती है।</p>
      <p>Preterite का ${es('ellos')} रूप लें, ${es('-ron')} हटाएँ, और ${es("-ra, -ras, -ra, -ramos, -rais, -ran")} जोड़ें। ${es('nosotros')} रूप पर लिखित एक्सेंट लगता है। बोर्ड एक-एक पुरुष को रोशन करता है:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>अंतों का दूसरा सेट (${es("-se, -ses, -se, -semos, -seis, -sen")}: ${es("hablase, tuviese")}) वही अर्थ रखता है और स्पेन में और लेखन में आम है।</p>
      <p>${es('si')} के अलावा यह कहाँ आता है:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>
`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "तीन क्रियाएँ, एक-एक पुरुष करके",
  },
  {
    kicker: '6.8 · cohesive devices', title: "संयोजक", sub: "दो विचारों के बीच का शब्द",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "वही उपवाक्य, अलग संबंध",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "प्रश्न और तीन स्रोत", sub: "एक ऑडियो, एक लेख, एक चार्ट",
    body: `
      <p class="lede">तर्कपूर्ण निबंध (परीक्षा का 15%, 10 अंक, 55 मिनट) एक प्रश्न और अलग-अलग मत रखने वाले तीन स्रोत देता है, जिनमें एक ऑडियो है जो दो बार सुनाया जाता है। आप एक पक्ष लेते हैं और तीनों से उसका बचाव करते हैं।</p>
      <p>एक पूरा अभ्यास-प्रश्न, Atlas के लिए लिखा गया (शहर और उसके आँकड़े काल्पनिक हैं):</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Fuente 1 सुनें", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>पक्ष चुनने से पहले तीनों पढ़ें, और ध्यान दें कि हर एक किस काम का है: ऑडियो आवाज़ें देता है (एक दुकानदार, डॉक्टर, बुज़ुर्ग निवासी), लेख एक आपत्ति, चार्ट वे आँकड़े जो दोनों को परखते हैं।</p>
`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "तीन स्रोत, बाँटे हुए",
  },
  {
    kicker: '6.10 · claims and evidence', title: "दावों को स्रोतों से जोड़ना", sub: "हर स्रोत का उपयोग, हर दावे का समर्थन",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "हर दावा अपने प्रमाण से जुड़ा",
  },
  {
    kicker: '6.11 · organizing the essay', title: "निबंध, अनुच्छेद-दर-अनुच्छेद", sub: "एक हल किया हुआ अंतिम मसौदा",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "पाँच अनुच्छेद, बिछाए हुए",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "निबंध को अंक कैसे मिलते हैं", sub: `पाँच पंक्तियों में ${M.TOTAL} बिंदु`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "पाँच पंक्तियाँ, दस अंक",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "55 मिनट", sub: "उलटी गिनती, दो बार सुनना, योजना, लेखन, संशोधन",
    body: `
      <p class="lede">परीक्षा में निबंध के लिए ${M.MINUTES} मिनट होते हैं। ऑडियो चलने से पहले ${M.COUNTDOWN}-मिनट की उलटी गिनती दिखती है: इंतज़ार करते हुए प्रश्न और दोनों लिखित स्रोत पढ़ें।</p>
      <p>चित्र एक सुझाई गई योजना (Atlas का बँटवारा; सिर्फ़ उलटी गिनती College Board की है) पर एक घड़ी चलाता है:</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} मिनट</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>उलटी गिनती के दौरान हर लिखित स्रोत में एक ऐसा तथ्य रेखांकित करें जिसे आप इस्तेमाल कर सकें और एक ऐसा जिसका आपको उत्तर देना पड़े।</li>
        <li>दोनों बार सुनने का वैसे ही उपयोग करें जैसे रिपोर्ट वाले पृष्ठ ने किया: पहले सार, फिर ब्योरे और वक्ताओं के रवैये।</li>
        <li>लिखने से पहले काग़ज़ पर योजना बनाएँ: एक वाक्य में पक्ष, तीन दावे, हर एक के लिए एक स्रोत, एक रियायत।</li>
        <li>शुरू से ही स्पैनिश में लिखें; अंग्रेज़ी से अनुवाद करने में समय लगता है और भाषा-नियंत्रण वाली पंक्ति में दिखता है।</li>
      </ul>
`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "योजना पर चलती घड़ी",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "अटलांटिक दुनिया: यूरोप, अफ़्रीका और अमेरिका, काग़ज़ की उभार-आकृति में।", facts: () => [["स्थान टिकाए गए", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "समय-पट्टी पर रिकॉर्डिंग, दो बार चलाई गई: पहली बार (नीला) सार के लिए, दूसरी बार (लाल) विवरण और रवैये के लिए।", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "दूसरी बार सुनना" : 'first play']]; } },
  radio: { text: "ऑडियो रिपोर्ट: एक गाँव जिसका पानी एक हिमनद से आता था (Atlas के लिए लिखी गई, बोलीविया की आवाज़ें)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "हर मोहल्ले से केंद्र तक के मिनट, केबल कार से पहले (काग़ज़ी) और बाद (नीला) (काल्पनिक)।", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada: कोई स्टेशन नहीं, इसलिए लगभग कोई बदलाव नहीं। लेख की शिकायत, एक संख्या में।", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} मिनट`]]; } },
  cable: { text: "केबल कार: चार स्टेशन जो पहाड़ी मोहल्लों को मेट्रो से जोड़ते हैं।", facts: () => [['stations', '4']] },
  ties: { text: "लेख का हर दावा चार्ट की उस पंक्ति से जुड़ा जो उसे पुष्ट करती है।", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "एक अज्ञात शब्द (लाल) और उसके सुराग़ (नीले): वह कितने समय चलता है, और क्या पैदा करता है।", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "एक वास्तविक शर्त: si + वर्तमान, फिर भविष्य। यह हो सकती है।", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "वही वाक्य, वास्तविक या काल्पनिक: si + imperfect subjunctive, फिर conditional।", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "वक्ता का चुनाव: शर्त को संभव मानना, या असंभव।", facts: () => [['real', "si + वर्तमान"], ['hypothetical', "si + imperfect subjunctive"]] },
  conj: { text: "Imperfect subjunctive: preterite का ellos रूप, -ron हटाकर, -ra जोड़कर।", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "दो उपवाक्यों के बीच एक संयोजक: उसे बदलें तो संबंध बदल जाता है।", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "निबंध का प्रश्न: उस पर एक पक्ष लें।", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "तीन स्रोत: एक ऑडियो रिपोर्ट (दो बार सुनी जाने वाली), एक राय-लेख, एक चार्ट।", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "तीन दावे, हर एक उन स्रोतों से जुड़ा जो उसका समर्थन करते हैं। हर स्रोत कम से कम एक बार इस्तेमाल हुआ।", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "निबंध के पाँच अनुच्छेद, क्रम से।", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `अंकन-दिशानिर्देशों की पाँच पंक्तियाँ, कुल ${M.TOTAL} अंक।`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} मिनट: ${M.COUNTDOWN} मिनट की उलटी गिनती, फिर एक सुझाई गई योजना।`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "घड़ी कहाँ है।", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
