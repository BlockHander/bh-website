// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "वैश्विक संदर्भ", sub: "प्राकृतिक दुनिया, परिवर्तन, और तर्क-प्रधान निबंध",
    body: `
      <p class="lede">आख़िरी इकाई पूछती है कि दुनिया के बड़े प्रश्न (जलवायु, ऊर्जा, परिवहन, आपदाएँ, नीति) फ़्रेंच-भाषी समुदायों तक कैसे पहुँचते हैं, और लोग उनके बारे में क्या करते हैं।</p>
      <p>इसके मूल प्रश्न: ${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")} और ${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")} (वैश्विक घटनाएँ फ़्रेंच-भाषी समुदायों को कैसे प्रभावित करती हैं, और उन्हें समझने और उनका जवाब देने में व्यक्तियों की क्या भूमिका है?)</p>
      <p>चित्र छह जगहें चिह्नित करता है, हर एक अपने आसपास की ज़मीन के साथ रोशन:</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>इकाई के सुझाए गए संदर्भ हैं वैश्विक संचार, प्राकृतिक दुनिया, इतिहास, नीति और नियोजन, और परिवहन। यह पाठ्यक्रम का शिखर भी है: यह हर व्याख्यात्मक सीखने के उद्देश्य और उस हर कौशल का अभ्यास कराती है जिसे <b>Argumentative Essay</b> अंक देता है। इस अध्याय का दूसरा भाग एक निबंध को उसके स्रोतों से उसके अंतिम मसौदे तक बनाता है।</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "छह जगहें, एक दुनिया",
  },
  {
    kicker: '6.1 · audio report', title: "दो बार सुनी गई एक ऑडियो रिपोर्ट", sub: "पहले सार, फिर विवरण और रवैया",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>${p.name}</b> (चित्र में ${i ? 'red' : 'blue'}): ${p.listen}। ${p.notes.map(fr).join(', ')} जैसे नोट्स।</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "दो बार सुनना, दो तरह के नोट्स",
  },
  {
    kicker: '6.2 · article and chart', title: "लेख और चार्ट", sub: "एक ट्राम लाइन, शब्दों में और संख्याओं में",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "वह मोहल्ला जिसे ट्राम छोड़ गई",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "दो स्रोतों को जोड़ना", sub: "लेख में एक दावा, चार्ट में एक संख्या",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "हर दावा अपनी संख्या से जुड़ा",
  },
  {
    kicker: '6.4 · words in context', title: "एक शब्द जो आपको नहीं पता", sub: "वाक्य को उसे परिभाषित करने देना",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr("des mois de")} says it lasts a long time, and ${fr("rationner l’eau")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr("donc, c’est pourquoi, par conséquent")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr("mais, pourtant, en revanche")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr("la pollution")} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr("une librairie")} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "शब्द के आसपास के सुराग़",
  },
  {
    kicker: '6.5 · real conditions', title: "अगर हो सकता है: si + présent", sub: "वे शर्तें जो सच हो सकती हैं",
    body: `
      <p class="lede">तर्क शर्तों पर चलते हैं: यह किया जाए तो वह होगा। शर्त कितनी संभव है, यह फ़्रेंच ${fr('si')} के बाद के काल से बताती है।</p>
      <p><b>वास्तविक</b> शर्त, जो घट सकती है, ${fr('si')} के बाद वर्तमान काल लेती है, और परिणाम में भविष्य (या आदेश, या वर्तमान): ${fr(M.REAL.words.join(' '))} (${M.REAL.en}) चित्र में शर्त (नीली) ऊपर उठती है, और परिणाम (लाल) उसके पीछे आता है।</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")} (futur)</li>
        <li>${fr(M.SI[0].fr)} (impératif)</li>
        <li>${fr("Si on chauffe la glace, elle fond.")} (présent: जो हमेशा होता है)</li>
      </ul>
      <p>वह नियम जो अंग्रेज़ी बोलने वाले सबसे ज़्यादा तोड़ते हैं: <b>${fr('si')} के ठीक बाद कभी भविष्य या conditional नहीं</b>। ${fr("Si il pleuvra")} और ${fr("si il pleuvrait")} दोनों ग़लत हैं (और ${fr("si il")} का ${fr('s’il')} में लोप हो जाता है; ${fr("si elle")} का नहीं)। फ़्रेंच में ${fr('si')} के बाद subjunctive भी नहीं आता, स्पेनिश के उलट। निबंध में वास्तविक शर्तें ऐसी भविष्यवाणियाँ करती हैं जिनका आप बचाव कर सकते हैं: ${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "शर्त, फिर उसका परिणाम",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "अगर ऐसा होता: si + imparfait", sub: "कल्पना करना और प्रस्ताव रखना",
    body: `
      <p class="lede"><b>काल्पनिक</b> शर्त, जो अभी सच नहीं है या असंभव-सी है, ${fr('si')} के बाद <b>imparfait</b> लेती है और परिणाम में <b>conditionnel présent</b>। ${fr('si')} के ठीक बाद कभी conditional नहीं।</p>
      <p>चित्र का लीवर एक वाक्य को वास्तविक से काल्पनिक में पलट देता है; पहले शर्त बदलती है, फिर परिणाम:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>तथ्य नहीं बदले; वक्ता का उन्हें देखने का नज़रिया बदला। पहला वाक्य ज़्यादा बसों को एक वास्तविक संभावना मानता है, दूसरा उसे ऐसी चीज़ जो शहर के पास नहीं है।</p>
      <ul>
        <li><b>Imparfait</b>: वर्तमान का ${fr('nous')} रूप, ${fr('-ons')} हटाकर, ${fr("-ais, -ais, -ait, -ions, -iez, -aient")} जोड़कर (${fr("nous avons → j’avais")}; ${fr("nous finissons → je finissais")})। केवल ${fr('être')} अनियमित है: ${fr('j’étais')}।</li>
        <li><b>Conditionnel</b>: भविष्य का धातु-रूप और वही अंत (${fr("laisser → je laisserais")}; ${fr("avoir → j’aurais")}, ${fr("être → je serais")}, ${fr("faire → je ferais")}, ${fr("pouvoir → je pourrais")})।</li>
      </ul>
      <p>निबंध में काल्पनिक रूप प्रस्ताव रखने का स्वाभाविक तरीक़ा है: ${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} यह एक ऐसी संरचना भी है जिसे भाषा-नियंत्रण वाली पंक्ति नोटिस करती है।</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "एक लीवर: वास्तविक या काल्पनिक",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "अगर ऐसा हुआ होता: si + plus-que-parfait", sub: "conditionnel passé, पछतावे और बीती बात पर नज़र के लिए",
    body: `
      <p class="lede">अतीत की वह शर्त जो पूरी नहीं हुई, ${fr('si')} के बाद <b>plus-que-parfait</b> लेती है और परिणाम में <b>conditionnel passé</b>: ${fr(M.PAST.fr)} (${M.PAST.en})</p>
      <p>तीनों ढर्रे साथ-साथ:</p>
      <table class="data"><tr><th>शर्त</th><th>si के बाद</th><th>परिणाम में</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>Conditionnel passé है conditional में ${fr('avoir')} या ${fr('être')}, फिर भूतकालिक कृदंत। जो क्रियाएँ passé composé में ${fr('être')} लेती हैं, वे यहाँ भी उसे लेती हैं, और उनका कृदंत कर्ता के अनुसार बदलता है। बोर्ड एक-एक व्यक्ति को रोशन करता है:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Plus-que-parfait इसी तरह बनता है, सहायक क्रिया के imparfait के साथ: ${fr("si nous avions su")}, ${fr("si elle était partie")}। मिश्रण तब मान्य है जब अतीत का कोई कारण वर्तमान में परिणाम रखता है: ${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "दो क्रियाएँ, एक-एक व्यक्ति करके",
  },
  {
    kicker: '6.8 · cohesive devices', title: "संयोजक", sub: "दो विचारों के बीच का शब्द",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr("Cependant")}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr("en revanche")} (in speech also ${fr("par contre")}) sets two things side by side.</li>
        <li>${fr("Bien que")} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr("bien qu’il soit plus cher")} (although it is more expensive). ${fr("Même si")} takes the indicative: ${fr("même s’il est plus cher")}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr("par conséquent")} or ${fr("c’est pourquoi")} to open one. For sequence: ${fr("d’abord, ensuite, enfin")}; to conclude: ${fr("en conclusion, en somme")}; to give an example: ${fr("par exemple, autrement dit")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr("de plus")} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "वही उपवाक्य, अलग संबंध",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "प्रश्न और तीन स्रोत", sub: "एक ऑडियो, एक लेख, एक चार्ट",
    body: `
      <p class="lede">Argumentative Essay (परीक्षा का 15%, 10 अंक, 55 मिनट) एक प्रश्न और अलग-अलग मत वाले तीन स्रोत देता है, जिनमें एक ऑडियो है जो दो बार सुनाया जाता है। आप एक पक्ष लेते हैं और तीनों के साथ उसका बचाव करते हैं।</p>
      <p>निर्देश हर साल एक ही तरह शुरू होते हैं: ${fr(M.INSTR)} Atlas के लिए लिखा गया एक पूरा अभ्यास-प्रश्न (शहर और उसकी संख्याएँ काल्पनिक हैं):</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>स्रोत 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "स्रोत 1 सुनें", 'report', M.LANG, 2)}
      <p><b>स्रोत 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>स्रोत 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>पक्ष चुनने से पहले तीनों पढ़ें, और ध्यान दें कि हर एक किस काम का है: ऑडियो आवाज़ें देता है (एक नानबाई, डॉक्टर, बुज़ुर्ग निवासी), लेख एक आपत्ति, चार्ट वे संख्याएँ जो दोनों को परखती हैं।</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "तीन स्रोत, बाँटे हुए",
  },
  {
    kicker: '6.10 · claims and evidence', title: "दावों को स्रोतों से जोड़ना", sub: "हर स्रोत का उपयोग, हर दावे का समर्थन",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `स्रोत ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "हर दावा अपने प्रमाण से जुड़ा",
  },
  {
    kicker: '6.11 · organizing the essay', title: "निबंध, अनुच्छेद-दर-अनुच्छेद", sub: "एक हल किया हुआ अंतिम मसौदा",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "पाँच अनुच्छेद, बिछाए हुए",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "निबंध को अंक कैसे मिलते हैं", sub: `पाँच पंक्तियों में ${M.TOTAL} बिंदु`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr("à, où, déjà, très, forêt")}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr("le lundi, en mai, le français, une ville française")}), but a capital for the people (${fr("les Français, les Québécois")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "पाँच पंक्तियाँ, दस अंक",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "55 मिनट", sub: "उलटी गिनती, दो बार सुनना, योजना, लेखन, संशोधन",
    body: `
      <p class="lede">परीक्षा में निबंध के ${M.MINUTES} मिनट होते हैं। ऑडियो चलने से पहले ${M.COUNTDOWN} मिनट की उलटी गिनती दिखती है: इंतज़ार के दौरान प्रश्न और दो लिखित स्रोत पढ़ें (${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")})।</p>
      <p>चित्र एक घड़ी को सुझाई गई योजना पर चलाता है (Atlas का बँटवारा; केवल उलटी गिनती College Board की है):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} मिनट</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>उलटी गिनती के दौरान हर लिखित स्रोत में एक ऐसा तथ्य रेखांकित करें जिसे आप इस्तेमाल कर सकते हैं और एक जिसका आपको उत्तर देना पड़ेगा।</li>
        <li>दो बार सुनने का वैसे ही उपयोग करें जैसे रिपोर्ट वाले पृष्ठ ने किया: पहले सार, फिर विवरण और वक्ताओं का रवैया।</li>
        <li>लिखने से पहले काग़ज़ पर योजना बनाएँ: एक वाक्य में पक्ष, तीन दावे, हर एक का एक स्रोत, एक रियायत।</li>
        <li>शुरू से ही फ़्रेंच में लिखें; अंग्रेज़ी से अनुवाद करने में समय जाता है और वह भाषा-नियंत्रण वाली पंक्ति में दिखता है।</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "योजना पर चलती घड़ी",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "अटलांटिक दुनिया: यूरोप, अफ़्रीका और अमेरिका, काग़ज़ की उभार-आकृति में।", facts: () => [["स्थान टिकाए गए", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "समय-पट्टी पर रिकॉर्डिंग, दो बार चलाई गई: पहली बार (नीला) सार के लिए, दूसरी बार (लाल) विवरण और रवैये के लिए।", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "दूसरी बार सुनना" : "पहली बार सुनना"]]; } },
  radio: { text: "ऑडियो रिपोर्ट: साहेल का एक गाँव और उसका बाग़ (Atlas के लिए लिखी गई, सेनेगल की आवाज़ें)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "हर मोहल्ले से केंद्र तक के मिनट, ट्राम से पहले (काग़ज़ी) और बाद में (नीला) (काल्पनिक)।", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune: कोई स्टेशन नहीं, इसलिए लगभग कोई बदलाव नहीं। लेख की शिकायत, एक संख्या में।", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} मिनट`]]; } },
  tram: { text: "ट्राम लाइन, जो उत्तरी मोहल्लों को रेलवे स्टेशन से जोड़ती है।", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "लेख का हर दावा चार्ट की उस पंक्ति से जुड़ा जो उसे पुष्ट करती है।", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "एक अज्ञात शब्द (लाल) और उसके सुराग़ (नीले): वह कितने समय चलता है, और क्या पैदा करता है।", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "एक वास्तविक शर्त: si + présent, फिर futur। यह हो सकता है।", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "वही वाक्य, वास्तविक या काल्पनिक: si + imparfait, फिर conditionnel।", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "वक्ता का चुनाव: शर्त को संभव मानना, या असंभव।", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "Conditionnel passé: conditional में avoir या être, फिर भूतकालिक कृदंत (être के साथ वह कर्ता के अनुसार बदलता है)।", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "दो उपवाक्यों के बीच एक संयोजक: उसे बदलें तो संबंध बदल जाता है।", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "निबंध का प्रश्न: उस पर एक पक्ष लें।", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "तीन स्रोत: एक ऑडियो रिपोर्ट (दो बार सुनी जाने वाली), एक राय-लेख, एक चार्ट।", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "तीन दावे, हर एक उन स्रोतों से जुड़ा जो उसका समर्थन करते हैं। हर स्रोत कम से कम एक बार इस्तेमाल हुआ।", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "निबंध के पाँच अनुच्छेद, क्रम से।", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `अंकन-दिशानिर्देशों की पाँच पंक्तियाँ, कुल ${M.TOTAL} अंक।`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} मिनट: ${M.COUNTDOWN} मिनट की उलटी गिनती, फिर एक सुझाई गई योजना।`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "घड़ी कहाँ है।", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
