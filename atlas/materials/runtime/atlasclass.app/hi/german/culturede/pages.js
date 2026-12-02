// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "सुनें", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (लिखा गया ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "भाषा और संस्कृति", sub: "एक भाषा अपने बोलने वालों को कैसे ढोती है",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "जर्मन नमस्ते कैसे कहती है",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "दूरी के रूप में शिष्टता-स्तर", sub: "चार श्रोताओं से एक ही सवाल",
    body: `
      <p class="lede">शैली यह है कि आप किसी के साथ कितने औपचारिक हैं, और जर्मन इसे सर्वनाम और क्रिया में ही बना देती है। चित्र इसे दूरी के रूप में बनाता है।</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>किसके लिए</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")} वही क्रिया लेता है जो ${de('sie')} (वे) लेता है और हमेशा बड़े अक्षर से लिखा जाता है: ${de("Kommen Sie?")} यह एक व्यक्ति या कई के लिए चलता है।</li>
        <li>${de('du')} का प्रयोग ${de('duzen')} है; ${de("Sie")} का प्रयोग ${de('siezen')} है। बदलाव का प्रस्ताव रखा जाता है, लिया नहीं जाता: बड़ा या वरिष्ठ व्यक्ति कहता है ${de("Wollen wir uns duzen?")}</li>
        <li>छात्र अपने शिक्षकों से ${de("Sie")} कहते हैं, ${de("Herr")} या ${de("Frau")} और उपनाम के साथ: ${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>पढ़ते समय शैली भी प्रमाण है। जो पाठ अपने पाठक से ${de('du')} कहता है वह युवाओं या समवयस्कों के लिए है; जो ${de("Sie")} (${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}) कहता है वह औपचारिक है, अक्सर कोई व्यवसाय या संस्था। इच्छित श्रोता (${de("An wen richtet sich der Text?")}) वाले सवालों का उत्तर अक्सर <i>आप</i> के रूप से मिल जाता है।</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "एक चीज़, तीन शब्द", sub: "जर्मनी, ऑस्ट्रिया और स्विट्ज़रलैंड में जर्मन",
    body: `
      <p class="lede">जर्मन का एक से ज़्यादा मानक रूप है। ऑस्ट्रियाई जर्मन और स्विस मानक जर्मन सही लिखित जर्मन हैं, अपने शब्दों के साथ, और परीक्षा के स्रोत तीनों देशों से आते हैं।</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>चित्र में कोई शब्द तब लाल जलता है जब वह जर्मनी (नीला) के शब्द से अलग हो। Vienna में टमाटर को अक्सर ${de("der Paradeiser")} कहते हैं; स्विट्ज़रलैंड में नरम सफ़ेद रोल ${de("das Weggli")} है। जर्मन-भाषी स्विट्ज़रलैंड में लोग रोज़ाना स्विस जर्मन बोलियाँ (${de("Schweizerdeutsch")}) बोलते हैं और मानक जर्मन लिखते हैं, जो स्विस समाचारों में भी आप सुनेंगे।</p>
      <p>वही ऑर्डर, Vienna और Zurich में (Atlas के लिए लिखा गया):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>क्षेत्रीय शब्द ग़लतियाँ नहीं हैं: CED कहता है कि आप ‘लक्ष्य भाषा के बोलने वालों की विविधता’ को समझें। अपने लेखन में, एक रूप चुनें और उसी में रहें।</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "एक-एक पंक्ति करके",
  },
  {
    kicker: '2.3 · the intended audience', title: "यह किसके लिए है?", sub: "एक लेख और एक चार्ट",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "वह पंक्ति जो अपने पाठक का नाम लेती है",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "दो दृष्टिकोण", sub: "एक ऑडियो रिपोर्ट",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "रिपोर्ट सुनिए", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "दो नज़रिए, एक गाँठ",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "कविता में लहजा", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">Literary Text पढ़ने का एक कार्य-प्रकार है: एक कविता, एक कहानी, एक दृश्य। स्वर के सवाल पूछते हैं कि आवाज़ क्या महसूस करती है, और प्रमाण शब्दों जितना ही रूप में होता है।</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "कविता सुनिए")}
      <p>Goethe (1749–1832) ने ये आठ पंक्तियाँ ${M.POEM.written} में लिखीं, Thuringia में Ilmenau के पास की एक पहाड़ी Kickelhahn पर एक लकड़ी की झोपड़ी की दीवार पर; वे उनकी संकलित रचनाओं में शीर्षक ${de("Ein gleiches")} (<i>उसी का एक और</i>) के साथ छपीं, उनके पहले ${de("Wandrers Nachtlied")} के बाद, और उसी नाम से भी जानी जाती हैं। सभी शिखरों के ऊपर शांति है; पेड़ों की चोटियों में आप मुश्किल से साँस महसूस करते हैं; छोटी चिड़ियाँ जंगल में चुप हैं (चित्र में नीला)। फिर कविता पाठक की ओर मुड़ती है: ${de("Warte nur, balde / Ruhest du auch")}, बस प्रतीक्षा करो, जल्दी ही तुम भी विश्राम करोगे (लाल)।</p>
      <p>स्वर शांत और मौन है, और उसके नीचे कुछ और: आने वाला विश्राम नींद हो सकता है, या मृत्यु। जैसे-जैसे दुनिया स्थिर होती है, पंक्तियाँ छोटी होती जाती हैं, और अंतिम शब्द, ${de('auch')}, पाठक को उस स्थिरता में समेट लेता है। पुरानी वर्तनी कविता की अपनी है: ${de("Über")} के लिए ${de("Ueber")}, ${de('spürst')} और ${de('ruhst')} के लिए ${de('spürest')} और ${de('ruhest')}, ${de('bald')} के लिए ${de('balde')}।</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "दुनिया स्थिर होती है, फिर मोड़",
  },
  {
    kicker: '2.6 · the Perfekt', title: "अतीत की बात करना", sub: "वाक्य-कोष्ठक",
    body: `
      <p class="lede">बोली जाने वाली जर्मन का रोज़मर्रा का भूतकाल ${de("Perfekt")} है: एक सहायक क्रिया, ${de('haben')} या ${de('sein')}, और एक भूतकालिक कृदंत। वे कहाँ जाते हैं, यही असली बात है।</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>चित्र में वर्तमान क्रिया सिमट जाती है; सहायक क्रिया उसकी जगह लेती है, वाक्य में दूसरे स्थान पर, और कृदंत बिल्कुल अंत में चला जाता है (दोनों लाल)। साथ मिलकर वे बाक़ी सब कुछ को एक कोष्ठक की तरह घेर लेते हैं: जर्मन व्याकरण इसे ${de("Satzklammer")} कहते हैं, यानी वाक्य-कोष्ठक। आप जो कुछ जोड़ते हैं (कब, कहाँ, किसके साथ) उसके भीतर जाता है: ${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>नियमित क्रियाएँ: ${de('ge-')} + मूल + ${de('-t')}: ${de("kaufen → gekauft, machen → gemacht")}।</li>
        <li>अनियमित क्रियाएँ ${de('-en')} में समाप्त होती हैं, अक्सर स्वर-परिवर्तन के साथ: ${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}।</li>
        <li>${de('-ieren')} में समाप्त होने वाली या बलहीन उपसर्ग वाली क्रियाओं के लिए ${de('ge-')} नहीं: ${de("telefoniert, besucht, verstanden")}। वियोज्य उपसर्ग उसके आगे जाता है: ${de("aufmachen → aufgemacht")}।</li>
      </ul>
      <p>अंग्रेज़ी पूरी क्रिया को एक साथ रखती है (<i>we have bought</i>); जर्मन वाक्य को अंतिम शब्द तक खुला रखती है। सुनते समय, कृदंत की प्रतीक्षा करें: वह बताता है कि क्या हुआ।</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "कोष्ठक बंद होता है",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben या sein", sub: "कौन-सी सहायक क्रिया",
    body: `
      <p class="lede">ज़्यादातर क्रियाएँ ${de("Perfekt")} को ${de('haben')} के साथ बनाती हैं। एक छोटा समूह, स्थान बदलने और अवस्था बदलने वाली क्रियाएँ, ${de('sein')} लेता है।</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: स्थान का परिवर्तन (${de("Ich bin nach Graz gefahren")}) या अवस्था का (${de("Er ist eingeschlafen")}, ${de("Das Kind ist gewachsen")}), और ${de('sein')} तथा ${de('bleiben')} स्वयं: ${de("Wir sind zu Hause geblieben")}।</li>
        <li><b>${de('haben')}</b>: बाक़ी सब, जिसमें कर्म वाली कोई भी क्रिया शामिल है: ${de("Ich habe das Auto gefahren")} (मैंने कार चलाई) ${de('haben')} लेता है, क्योंकि कार कर्म है।</li>
      </ul>
      <p>दक्षिणी जर्मनी, ऑस्ट्रिया और स्विट्ज़रलैंड में स्थिति की कुछ क्रियाएँ ${de('sein')} लेती हैं: ${de("Ich bin gesessen")}, जहाँ उत्तर ${de("Ich habe gesessen")} कहता है। दोनों अपने क्षेत्र में मानक हैं।</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "Haben और sein, पुरुष-दर-पुरुष",
  },
  {
    kicker: '2.8 · narrating the past', title: "लिखित और बोला गया अतीत", sub: "पन्ने पर Präteritum, बोलचाल में Perfekt",
    body: `
      <p class="lede">जर्मन में एक दूसरा भूतकाल है, ${de("Präteritum")} (${de("kaufte, fuhr, kam")})। दोनों अर्थ में अलग नहीं हैं, जैसे स्पेनिश के दो भूतकाल हैं; वे शैली में अलग हैं।</p>
      <p>चित्र एक शाम को दो बार सुनाता है (Atlas के लिए लिखा गया)। पहले एक लिखित कहानी के रूप में, ${de("Präteritum")} में (नीला):</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>फिर जैसे आप किसी मित्र को सुनाते, ${de("Perfekt")} में (लाल):</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "सुनें: बोला गया रूप", 'de-AT')}
      <ul>
        <li><b>लिखित वर्णन</b> (उपन्यास, समाचार रिपोर्ट, परीक्षा के साहित्यिक पाठ): ज़्यादातर ${de("Präteritum")}।</li>
        <li><b>बोलचाल</b>: ज़्यादातर ${de("Perfekt")}, ख़ासकर दक्षिण, ऑस्ट्रिया और स्विट्ज़रलैंड में; ऊपर का बोला गया रूप ऑस्ट्रिया की आवाज़ में है।</li>
        <li>कुछ क्रियाएँ बोलचाल में भी ${de("Präteritum")} में रहती हैं: ${de("war, hatte")} और सहायक क्रियाएँ (${de("konnte, musste, wollte")})। इसीलिए बोली गई कहानी में भी ${de('stand')} कहा जाता है।</li>
      </ul>
      <p>परीक्षा के लिए: पढ़ते समय ${de("Präteritum")} को पहचानें, और बोलते समय ${de("Perfekt")} का उपयोग करें। निबंध में दोनों सही हैं; एक पर टिके रहें।</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "एक शाम, दो बार सुनाई गई",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "मुहावरे", sub: "ऐसी अभिव्यक्तियाँ जिनका अर्थ शब्दों से ज़्यादा है",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "सुनें: प्रयोग में एक मुहावरा")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "पाँच मुहावरे, एक-एक करके",
  },
  {
    kicker: '2.10 · written conventions', title: "सही लिखना", sub: "बड़े अक्षर वाली संज्ञाएँ, ß, और dass से पहले अल्पविराम",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "एक-एक चिह्न करके",
  },
  {
    kicker: '2.11 · integrating sources', title: "स्रोतों को बुनना", sub: "हर स्रोत एक दावे से जुड़ा",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "दावों से जुड़े स्रोत",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "सांस्कृतिक तुलना", sub: "रीति-रिवाज़ और उत्सव",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "दो क्रिसमस, पंक्ति-दर-पंक्ति जुड़े",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "मध्य यूरोप। जर्मन जर्मनी, ऑस्ट्रिया, स्विट्ज़रलैंड, Liechtenstein और Luxembourg में, तथा बेल्जियम और South Tyrol में आधिकारिक भाषा है।", facts: () => [["रोशन क्षेत्र", `${M.REGIONS.length}, और ${M.PINS.length} चिह्न`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name} (${r.de}): नक़्शे की टाइलों के लिए बहुत छोटा, इसलिए उसकी राजधानी पर चिह्नित।`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "एक वक्ता और एक श्रोता: उनके बीच की दूरी रजिस्टर है, जो इससे तय होती है कि श्रोता कौन है।", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "एक चीज़, तीन देशों के शब्द: जर्मनी, ऑस्ट्रिया और स्विट्ज़रलैंड। लाल: वह शब्द जो जर्मनी के शब्द से अलग है।", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Atlas के लिए लिखा गया एक लेख, प्रशिक्षुता शुरू कर रहे युवाओं के लिए: इसकी पहली पंक्ति अपने पाठक का नाम लेती है।", facts: () => [['audience', "नए प्रशिक्षु, du से संबोधित"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas के लिए लिखी गई एक ऑडियो रिपोर्ट के दो दृष्टिकोण, और वह एक बिंदु जो उनमें साझा है (लाल गाँठ)।", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["वे सहमत हैं", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}। नीला: स्थिर हो चुकी दुनिया; लाल: पाठक की ओर मोड़।`, facts: () => [['tone', "शांत, मौन, मृत्यु के संकेत के साथ"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `${k.words[k.aux] === 'haben' ? 'haben' : 'sein'} के साथ Perfekt: सहायक क्रिया दूसरे स्थान पर, कृदंत अंत में, बाक़ी सब कोष्ठक के भीतर।`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "वर्तमान में haben और sein: Perfekt की दो सहायक क्रियाएँ।", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "एक समय-रेखा पर एक शाम, आगमन से दरवाज़े की दस्तक तक।", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "घटनाएँ, पहले लिखित Präteritum में (नीला), फिर बोले गए Perfekt में (लाल)।", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: शब्दशः, “${d.lit}”।`, facts: () => [['means', d.means]] }])),
  sentence: { text: "जल्दबाज़ी में टाइप किया गया एक वाक्य, एक-एक नियम से सुधारा गया।", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "तीन स्रोत, हर एक अपने समर्थित दावे से जुड़ा और उद्धृत।", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left} और ${M.COMPARE.right}।`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
