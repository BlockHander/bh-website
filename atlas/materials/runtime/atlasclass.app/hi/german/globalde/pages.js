// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/hi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "वैश्विक संदर्भ", sub: "एक नदी, छह देश, और तर्क-निबंध",
    body: `
      <p class="lede">आख़िरी इकाई पूछती है कि दुनिया के बड़े सवाल (जलवायु, परिवहन, इतिहास, नीति) जर्मन-भाषी समुदायों तक कैसे पहुँचते हैं, और लोग उनके बारे में क्या करते हैं।</p>
      <p>इसके मूल प्रश्न, जैसे CED देता है: ${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")} और ${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")} (वैश्विक परिघटनाएँ जर्मन-भाषी क्षेत्रों को कैसे प्रभावित करती हैं, और उन्हें समझने और उन पर प्रतिक्रिया देने में व्यक्ति क्या भूमिका निभा सकते हैं?)</p>
      <p>आकृति एक ऐसी चीज़ का पीछा करती है जो सीमाएँ पार करती है: ${de("der Rhein")}, यानी राइन, ${M.COUNTRIES} देशों के पास से।</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>नदी अपने आप में एक वैश्विक संदर्भ है: आल्पाइन हिमनदों का पानी, स्विट्ज़रलैंड और समुद्र के बीच माल ढोते जहाज़, उसके किनारे खिंची सीमाएँ। इकाई के अनुशंसित संदर्भ हैं Global Communication, the Natural World, History, Policy and Planning, और Transportation।</p>
      <p>यह पाठ्यक्रम की चरम-इकाई भी है: यह हर व्याख्यात्मक सीखने के उद्देश्य का अभ्यास कराती है, और हर उस कौशल का जो <b>Argumentative Essay</b> में अंकित होता है। इस अध्याय का दूसरा भाग एक निबंध को उसके स्रोतों से अंतिम प्रारूप तक बनाता है।</p>`,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "आल्प्स से समुद्र तक राइन",
  },
  {
    kicker: '6.1 · audio report', title: "दो बार सुनी गई एक ऑडियो रिपोर्ट", sub: "पहले सार, फिर विवरण और रवैया",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (चित्र में ${p.name === 'first play' ? 'blue' : 'red'}): ${p.listen}। ${p.notes.map(de).join(', ')} जैसे नोट्स।</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "दो बार सुनना, दो तरह के नोट्स",
  },
  {
    kicker: '6.2 · article and chart', title: "लेख और चार्ट", sub: "एक साइकिल हाइवे, शब्दों में और संख्याओं में",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de("Radschnellwege")}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de("Prozent")}, ${de("der Anteil")} (the share), ${de("stieg von 9 auf 21 Prozent")} (rose from 9 to 21 percent), ${de("hat sich mehr als verdoppelt")} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: "वह जिला जो मार्ग से छूट गया",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "दो स्रोतों को जोड़ना", sub: "लेख में एक दावा, चार्ट में एक संख्या",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "हर दावा अपनी संख्या से जुड़ा",
  },
  {
    kicker: '6.4 · words in context', title: "एक शब्द जो आपको नहीं पता", sub: "वाक्य को, और शब्द के हिस्सों को, उसे परिभाषित करने देना",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de("nach Wochen der")} says it lasts a long time, and ${de("das Wasser rationieren")} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de("die Wasserknappheit")}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de("-heit, -keit, -ung, -schaft")} make nouns (${de("die Sicherheit")}, safety; ${de("die Erwärmung")}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de("deshalb, darum")} link the word to its effect; ${de("aber, sondern, dagegen")} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de("das Klima")} is the climate, but ${de("das Gift")} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "शब्द के आसपास के सुराग़",
  },
  {
    kicker: '6.5 · real conditions', title: "अगर ऐसा होता है: wenn + वर्तमान", sub: "और क्रियाएँ कहाँ जाती हैं",
    body: `
      <p class="lede">तर्क शर्तों पर चलते हैं: अगर यह किया जाए, तो वह होगा। जर्मन में शर्त क्रियाओं को भी हिलाती है, और आकृति दोनों चालें दिखाती है।</p>
      <p>दो सादे वाक्यों से शुरू कीजिए: ${de(R.plainDe)} ${de('wenn')} से जोड़ने पर:</p>
      <p>${de(R.de)} (${R.en})</p>
      <ul>
        <li><b>wenn-उपवाक्य में क्रिया अंत में जाती है</b> (नीली): ${de("wenn es morgen regnet")}। ${de("Wenn")} एक आश्रित संयोजक है, ${de("weil, dass, obwohl")} की तरह।</li>
        <li><b>तब पूरा wenn-उपवाक्य वाक्य का पहला तत्व गिना जाता है</b>, इसलिए मुख्य उपवाक्य अपनी क्रिया (लाल) से खुलता है, क्रिया दूसरे स्थान पर: ${de("…, sagen wir den Ausflug ab")}, कभी ${de("…, wir sagen den Ausflug ab")} नहीं।</li>
        <li>वियोज्य उपसर्ग अंत में ही रहता है: ${de('absagen')} → ${de("sagen … ab")}।</li>
      </ul>
      <p>एक वास्तविक शर्त, जो घट सकती है, दोनों तरफ़ वर्तमान लेती है (या ${de('werden')} के साथ भविष्य, या आदेश): ${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} निबंध में वास्तविक शर्तें ऐसी भविष्यवाणियाँ करती हैं जिनका आप बचाव कर सकते हैं।</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "दो उपवाक्य एक बन जाते हैं",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "अगर ऐसा होता: Konjunktiv II", sub: "hätte, wäre, würde",
    body: `
      <p class="lede">एक <b>काल्पनिक</b> शर्त, जो अभी सच नहीं है या जिसकी संभावना कम है, Konjunktiv II लेती है: ${de('hätte')}, ${de('wäre')}, या ${de('würde')} + क्रिया का मूल रूप।</p>
      <p>लीवर एक वाक्य को वास्तविक से काल्पनिक में पलटता है; शर्त की क्रिया बदलती है, और परिणाम में ${de('würden')} दूसरा स्थान लेता है जबकि क्रिया का मूल रूप (लाल) बिल्कुल अंत में जाता है:</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>तथ्य नहीं बदले; वक्ता का उन्हें देखने का नज़रिया बदला। जानने लायक रूप:</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>${de('wäre')} और ${de('hätte')} का उपयोग कीजिए, ${de("würde sein")} या ${de("würde haben")} का नहीं; ज़्यादातर अन्य क्रियाओं के लिए ${de('würde')} + क्रिया का मूल रूप। सहायक क्रियाओं (modal verbs) के अपने रूप हैं: ${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}।</p>
      <p>अतीत की एक शर्त जो घटी नहीं: ${de('hätte')} या ${de('wäre')} + भूतकालिक कृदंत: ${de(M.PAST.de)} (${M.PAST.en})</p>
      <p>निबंध में Konjunktiv II प्रस्ताव रखने और उसमें विनम्र रहने का स्वाभाविक तरीका है: ${de("Es wäre sinnvoll, …")}, ${de("Die Regierung sollte …")}, ${de("Man könnte …")}।</p>`,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "एक लीवर: वास्तविक या काल्पनिक",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "संबंध कारक (Genitive)", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">जर्मन में चार कारक हैं, और संबंध कारक वह है जिसे आप सुनने से कहीं ज़्यादा पढ़ेंगे। औपचारिक लेखन और निबंध में कुछ पूर्वसर्गों के बाद इसकी अपेक्षा की जाती है।</p>
      <p>रोज़मर्रा की बोलचाल में बहुत-से जर्मन ${de("wegen dem Regen")} (संप्रदान कारक) कहते हैं। लिखने में यह ${de("wegen des Regens")} है: संबंध कारक। आकृति हर पदबंध को बोले से लिखे रूप में पलटती है, और उपपद-टाइल (लाल) कारक को ढोती है:</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>संबंध कारक के उपपद:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>संबंध कारक वाले पूर्वसर्ग: ${de('wegen')} (के कारण), ${de('trotz')} (के बावजूद), ${de('während')} (के दौरान), ${de('statt')} (की जगह), ${de("innerhalb, außerhalb")} (के भीतर, के बाहर), ${de('aufgrund')} (के आधार पर)।</li>
        <li>संबंध कारक स्वामित्व भी दिखाता है: ${de("die Ufer des Rheins")} (राइन के किनारे), ${de("die Zukunft der Städte")}।</li>
        <li>पुल्लिंग और नपुंसकलिंग संज्ञाएँ ${de('-s')} जोड़ती हैं (या s, ß, z के बाद ${de('-es')}: ${de("des Flusses")})।</li>
      </ul>
      <p>निबंध में एक या दो सही संबंध कारक (${de("trotz der hohen Kosten")}) उन विविध संरचनाओं को दिखाते हैं जिन्हें भाषा-नियंत्रण वाली पंक्ति खोजती है।</p>`,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "बोला गया संप्रदान, लिखा गया संबंध कारक",
  },
  {
    kicker: '6.8 · cohesive devices', title: "संयोजक और क्रिया", sub: "तीन प्रकार, तीन शब्द-क्रम",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Deshalb")} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de("Weil")} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de("Denn")} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de("erstens, zweitens, schließlich")}; to conclude: ${de("zusammenfassend, insgesamt")}; to give an example: ${de("zum Beispiel, das heißt")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "संयोजक क्रिया को हिलाता है",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "प्रश्न और तीन स्रोत", sub: "एक Hörtext, एक Artikel, एक Infografik",
    body: `
      <p class="lede">Argumentative Essay (परीक्षा का 15%, 10 अंक, 55 मिनट) एक प्रश्न और अलग-अलग मत रखने वाले तीन स्रोत देता है, जिनमें से एक ऑडियो है जो दो बार सुनाया जाता है। आप एक पक्ष लेते हैं और तीनों से उसका बचाव करते हैं।</p>
      <p>एक पूरा अभ्यास-प्रश्न, Atlas के लिए CED के रूप में लिखा गया (परीक्षण-खंड और उसकी संख्याएँ काल्पनिक हैं; यह असली है कि Autobahn के इतने हिस्से पर कोई सामान्य गति-सीमा नहीं, केवल 130 किमी/घंटा की अनुशंसित गति है):</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Quellenmaterial 1 सुनिए", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>पक्ष चुनने से पहले तीनों पढ़िए, और ध्यान दीजिए कि हर एक किस काम का है: ऑडियो आवाज़ें देता है (एक यात्री, पुलिस, एक कार-क्लब), लेख एक आपत्ति, चार्ट वे संख्याएँ जो दोनों को परखती हैं।</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "तीन स्रोत, बाँटे हुए",
  },
  {
    kicker: '6.10 · claims and evidence', title: "दावों को स्रोतों से जोड़ना", sub: "हर स्रोत का उपयोग, हर दावे का समर्थन",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "हर दावा अपने प्रमाण से जुड़ा",
  },
  {
    kicker: '6.11 · organizing the essay', title: "निबंध, अनुच्छेद-दर-अनुच्छेद", sub: "एक हल किया हुआ अंतिम मसौदा",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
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
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de("die Stadt, das Tempolimit, die Sicherheit")}; so does the formal ${de("Sie")}.</li>
        <li>Umlauts and ${de('ß')} (${de("größer, außerdem, Straße")}); if a keyboard lacks them, ${de("ae, oe, ue, ss")} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de("…, dass …")}, ${de("…, weil …")}, ${de("…, wenn …")}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "पाँच पंक्तियाँ, दस अंक",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "55 मिनट", sub: "उलटी गिनती, दो बार सुनना, योजना, लेखन, संशोधन",
    body: `
      <p class="lede">परीक्षा में निबंध के लिए ${M.MINUTES} मिनट होते हैं। ऑडियो चलने से पहले ${M.COUNTDOWN} मिनट की उलटी गिनती दिखती है; निर्देश जर्मन में कहते हैं कि इंतज़ार के दौरान निर्देश, प्रश्न और लिखित स्रोत पढ़िए (${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")})।</p>
      <p>आकृति एक घड़ी को एक सुझाई गई योजना पर चलाती है (योजना का बँटवारा Atlas का है; केवल उलटी गिनती College Board की है):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} मिनट</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>उलटी गिनती के दौरान, हर लिखित स्रोत में एक ऐसा तथ्य चिह्नित कीजिए जिसका आप उपयोग कर सकें और एक ऐसा जिसका आपको उत्तर देना पड़े।</li>
        <li>दोनों बार सुनने का उपयोग वैसे ही कीजिए जैसे रिपोर्ट वाले पन्ने पर किया: पहले सार, फिर ब्योरे और वक्ताओं के रुख़।</li>
        <li>लिखने से पहले कागज़ पर योजना बनाइए: एक वाक्य में पक्ष, तीन दावे, हर एक के लिए एक स्रोत, एक रियायत।</li>
        <li>शुरू से ही जर्मन में लिखिए; अंग्रेज़ी से अनुवाद करने में समय जाता है और अंग्रेज़ी का शब्द-क्रम पीछे रह जाता है, जिसमें क्रियाएँ गलत जगह होती हैं।</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "योजना पर चलती घड़ी",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "स्विट्ज़रलैंड (die Schweiz)", Austria: "ऑस्ट्रिया (Österreich)", Germany: "जर्मनी (Deutschland)", France: "फ़्रांस (Frankreich)", Netherlands: "नीदरलैंड (die Niederlande)" };
export const PLATES = {
  land: { text: "मध्य और पश्चिमी यूरोप, कागज़ की राहत-आकृति में।", facts: () => [["राइन पर बसे देश", `${M.COUNTRIES}`]] },
  rhine: { text: "राइन, स्विस आल्प्स में अपने स्रोत से बोडेन झील होते हुए और फ़्रांस-जर्मन सीमा के साथ-साथ, जर्मनी और नीदरलैंड को पार करके उत्तरी सागर तक।", facts: s => [["अभी यहाँ", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["स्विट्ज़रलैंड", "ऑस्ट्रिया", "जर्मनी", "फ़्रांस", "नीदरलैंड"].map(c => [`c${c}`, { text: `${NAME[c]}: राइन पर बसा एक देश।`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["रोशन देश", s.has.length ? s.has.join(', ') : "लिष्टेनस्टाइन, जो नक्शे की टाइलों के लिए बहुत छोटा है"]] }])),
  plays: { text: "समय-पट्टी पर रिकॉर्डिंग, दो बार चलाई गई: पहली बार (नीला) सार के लिए, दूसरी बार (लाल) विवरण और रवैये के लिए।", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "दूसरी बार सुनना" : 'first play']]; } },
  radio: { text: "ऑडियो रिपोर्ट: एक पहाड़ी गाँव जिसका गर्मियों का पानी एक हिमनद से आता था (Atlas के लिए लिखी गई, स्विस आवाज़ें)।", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "साइकिल हाइवे से पहले (कागज़ी) और बाद में (नीला) हर जिले में साइकिल से की गई यात्राओं का हिस्सा (काल्पनिक)।", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "Südstadt: मार्ग वहाँ नहीं पहुँचता, इसलिए लगभग कोई बदलाव नहीं। लेख की शिकायत, एक संख्या में।", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "साइकिल हाइवे: चौड़ा, लगभग ट्रैफ़िक लाइटों से मुक्त, उत्तरी जिलों से मुख्य स्टेशन तक।", facts: () => [['length', "12 km"]] },
  ties: { text: "लेख का हर दावा चार्ट की उस पंक्ति से जुड़ा जो उसे पुष्ट करती है।", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "एक अज्ञात शब्द (लाल) और उसके सुराग़ (नीले): वह कितने समय चलता है, और क्या पैदा करता है।", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "एक वास्तविक शर्त। wenn-उपवाक्य में क्रिया अंत में जाती है; उपवाक्य पहला स्थान भर देता है, इसलिए मुख्य उपवाक्य अपनी क्रिया से शुरू होता है।", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "वही वाक्य, वास्तविक या काल्पनिक: शर्त में hätten, परिणाम में दूसरे स्थान पर würden, अंत में क्रिया का मूल रूप।", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "वक्ता का चुनाव: शर्त को संभव मानना, या असंभव।", facts: () => [['real', "wenn + वर्तमान"], ['hypothetical', "wenn + Konjunktiv II"]] },
  genitive: { text: "एक पूर्वसर्ग जो लिखने में संबंध कारक लेता है; उपपद कारक को ढोता है।", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "दो वाक्य, हर एक में एक संयोजक बदला गया। Deshalb पहला स्थान लेता है, इसलिए क्रिया उसके बाद आती है; weil आश्रित उपवाक्य शुरू करता है, इसलिए क्रिया अंत में जाती है।", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "निबंध का प्रश्न: उस पर एक पक्ष लें।", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "तीन स्रोत: एक ऑडियो रिपोर्ट (दो बार सुनी जाने वाली), एक राय-लेख, एक चार्ट।", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "तीन दावे, हर एक उन स्रोतों से जुड़ा जो उसका समर्थन करते हैं। हर स्रोत कम से कम एक बार इस्तेमाल हुआ।", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "निबंध के पाँच अनुच्छेद, क्रम से।", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `अंकन-दिशानिर्देशों की पाँच पंक्तियाँ, कुल ${M.TOTAL} अंक।`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} मिनट: ${M.COUNTDOWN} मिनट की उलटी गिनती, फिर एक सुझाई गई योजना।`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "घड़ी कहाँ है।", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
