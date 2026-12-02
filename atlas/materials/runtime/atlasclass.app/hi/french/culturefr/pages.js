// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "सुनें", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "भाषा और संस्कृति", sub: "एक भाषा अपने बोलने वालों को कैसे ढोती है",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "जहाँ सत्तर septante है",
  },
  {
    kicker: '2.1 · tu and vous', title: "दूरी के रूप में शिष्टता-स्तर", sub: "तीन श्रोताओं से वही प्रश्न",
    body: `
      <p class="lede">शिष्टता-स्तर यह है कि आप किसी के साथ कितने औपचारिक हैं, और फ़्रेंच में यह सर्वनाम और क्रिया में ही बुना हुआ है। आकृति इसे दूरी के रूप में खींचती है।</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>वही प्रश्न, तीन दूरियाँ। दोस्त के लिए फ़ासला छोटा है: ${fr('tu')}, ${fr("tu viens")}। बुज़ुर्ग पड़ोसी के लिए यह चौड़ा होता है: ${fr('vous')}, ${fr("vous venez")}। प्रधानाचार्य के लिए यह फिर चौड़ा होता है, ${fr('vous')} के ऊपर एक पदवी (${fr("Madame")}) के साथ। ${fr('vous')} से ${fr('tu')} पर आना रिश्ते में एक क़दम है, और फ़्रेंच में इसके लिए क्रियाएँ हैं: ${fr('tutoyer')} और ${fr('vouvoyer')}। ${fr(M.nb("On se tutoie ?"))} इसे अपनाने की इजाज़त माँगता है।</p>
      <p>पढ़ते समय भी शिष्टता-स्तर प्रमाण है। जो पाठ अपने पाठक को ${fr('tu')} (${fr(M.nb("Tu arrives à Montréal… ?"))}) कहता है, वह युवाओं या हमउम्रों के लिए है; जो ${fr('vous')} (${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}) इस्तेमाल करता है, वह औपचारिक है, अक्सर कोई कारोबार या संस्था। इच्छित श्रोता (${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}) के प्रश्नों का उत्तर अक्सर <i>आप</i> के रूप से मिलता है।</p>
      <p>और यह जगह के अनुसार बदलता है। क्यूबेक में ${fr('tu')} फ़्रांस से कहीं जल्दी आ जाता है, वेटर या शिक्षक के साथ भी। पश्चिम अफ़्रीका के कई परिवारों में बच्चे सम्मान के चिह्न के रूप में बड़े रिश्तेदारों से ${fr('vous')} कहते हैं। नियम यह नहीं है कि “vous ठंडा है”; यह है कि “पहले सुनो, फिर वैसा ही करो।”</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "फ़र्क़ शिष्टता-स्तर का है",
  },
  {
    kicker: '2.2 · regional variety', title: "साठ के पार गिनना", sub: "फ़्रांस, बेल्जियम और स्विट्ज़रलैंड",
    body: `
      <p class="lede">परीक्षा में आप कई देशों की फ़्रेंच सुनेंगे। संख्याएँ वह जगह हैं जहाँ फ़र्क़ सबसे आसानी से दिखते हैं, और एक सुनने का प्रश्न किसी एक पर टिक सकता है।</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>फ़्रांस 70 से 99 को बीस-बीस पर बनाता है: ${fr('soixante-dix')} यानी 60 + 10, ${fr('quatre-vingts')} यानी 4 × 20, ${fr('quatre-vingt-dix-neuf')} यानी 4 × 20 + 10 + 9।</li>
        <li>बेल्जियम और स्विट्ज़रलैंड ${fr('septante')} और ${fr('nonante')} कहते हैं। 80 के लिए ${fr("Huitante")} स्विस है, और केवल Vaud, Valais और Fribourg के कैंटन में; जिनेवा ${fr('quatre-vingts')} कहता है (पटल पर लाल उस शब्द को चिह्नित करता है जो फ़्रांस के शब्द से अलग है)।</li>
        <li>${fr('Quatre-vingts')} में <i>s</i> तभी लगता है जब उसके बाद कुछ न आए: ${fr("quatre-vingts ans")}, पर ${fr("quatre-vingt-deux ans")}।</li>
      </ul>
      <p>आपकी अपनी फ़्रेंच में कोई भी प्रणाली सही है; बस सबको पहचानिए। बेल्जियम की ${fr("nonante euros")} की क़ीमत वही 90 यूरो है जो पेरिस की ${fr("quatre-vingt-dix euros")} है।</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "सुनें: ब्रसेल्स में एक क़ीमत", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "सत्तर से निन्यानवे, तीन तरह से",
  },
  {
    kicker: '2.3 · the intended audience', title: "यह किसके लिए है?", sub: "एक लेख और एक चार्ट",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "वह पंक्ति जो अपने पाठक का नाम लेती है",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "दो दृष्टिकोण", sub: "एक ऑडियो रिपोर्ट",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "रिपोर्ट सुनिए", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "दो नज़रिए, एक गाँठ",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "कविता में लहजा", sub: "Verlaine, Il pleure dans mon cœur",
    body: `
      <p class="lede">Literary Text एक पठन-कार्य है: एक कविता, एक कहानी, एक दृश्य। लहजे के प्रश्न पूछते हैं कि आवाज़ क्या महसूस करती है, और प्रमाण शब्दों जितना ही ध्वनि और रूप में है।</p>
      <p>कविता का शिलालेख: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>Paul Verlaine (1844–1896) ने इसे ${M.POEM.year} में ${fr(M.POEM.book)} में प्रकाशित किया। पहली पंक्ति एक गूँज पर बनी है: ${fr("il pleure")} (वह रोता है) लगभग ${fr("il pleut")} (वर्षा होती है) जैसा सुनाई देता है। आकृति उस गूँज के दोनों पक्षों को जगमगाती है: बाहर की बारिश (नीला) और भीतर का दिल (लाल)।</p>
      <p>लहजा उदासी का है, बिना कारण की थकान। वक्ता कारण खोजता है और पाता नहीं: ${fr(M.nb("Quoi ! nulle trahison ?"))} (अरे! कोई धोखा नहीं?), ${fr("Ce deuil est sans raison")}। आख़िरी छंद सबसे बुरी बात कहता है: ${fr("la pire peine / De ne savoir pourquoi")}, सबसे बुरी पीड़ा यह है कि कारण पता नहीं। छोटी पंक्तियाँ और दोहराए गए ${fr('cœur')} और ${fr('pluie')} कविता को उस लगातार बारिश जैसा सुनाते हैं जिसका वह वर्णन करती है।</p>
      <p>परीक्षा के लिए लहजे वाले शब्द: ${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}।</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "बाहर की बारिश, भीतर का दिल",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "कहानी सुनाना", sub: "दृश्य imparfait में, घटनाएँ passé composé में",
    body: `
      <p class="lede">फ़्रेंच की हर कहानी एक साथ दो भूतकाल इस्तेमाल करती है। imparfait दृश्य रचता है; passé composé कथानक को आगे बढ़ाता है।</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "कहानी सुनें", 'fr-CA')}
      <p>क्यूबेक सिटी की एक क्रिसमस की पूर्व संध्या, Atlas के लिए लिखी गई (${fr('tourtière')} क्यूबेक के ${fr('réveillon')} का मांस वाला पाई है)। चित्र की समय-रेखा पर imparfait वाले हिस्से पट्टियाँ (नीली) हैं: ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')} चल रहे थे, जिनकी शुरुआत या अंत नज़र में नहीं है। passé composé वाली क्रियाएँ खंभे (लाल) हैं: ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')} घटित हुईं, दृश्य के भीतर एक के बाद एक।</p>
      <ul>
        <li><b>Imparfait</b>: पृष्ठभूमि, वर्णन, समय और मौसम (${fr("c’était, il faisait froid")}), जो चल रहा था (${fr('préparait')}), जो पहले होता था।</li>
        <li><b>Passé composé</b>: क्रम से पूरी हुई घटनाएँ, ख़ासकर ${fr("tout à coup")} के बाद।</li>
      </ul>
      <p>आख़िरी पंक्ति में दोनों हैं: ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}। वह भीतर आई (एक घटना); वह पेरिस से आ रही थी (उसकी पृष्ठभूमि)। पढ़ते समय यह बदलाव बताता है कि क्रिया कब शुरू होती है; लिखते समय इसे सही रखने से वे संरचनात्मक विविधताएँ दिखती हैं जिन्हें भाषा-नियंत्रण वाली पंक्ति अंक देती है।</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "पट्टियाँ और खंभे",
  },
  {
    kicker: '2.7 · the passé composé', title: "passé composé बनाना", sub: "avoir या être, और भूतकालिक कृदंत",
    body: `
      <p class="lede">passé composé दो शब्दों से बनता है: वर्तमान में एक सहायक क्रिया, फिर भूतकालिक कृदंत (past participle)। ज़्यादातर क्रियाएँ ${fr('avoir')} लेती हैं; एक छोटी सूची ${fr('être')} लेती है। बोर्ड एक-एक व्यक्ति के हिसाब से दोनों में से एक-एक का रूप चलाता है।</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr('être')} के साथ कृदंत विशेषण की तरह कर्ता के अनुसार बदलता है: ${fr("elle est arrivée")}, ${fr("ils sont arrivés")}, ${fr("elles sont arrivées")}।</li>
        <li>${fr('être')} क्रियाएँ आने-जाने और अवस्था बदलने की क्रियाएँ हैं: ${M.WITH_ETRE.map(fr).join(', ')}; और हर सर्वनामिक (reflexive) क्रिया (${fr("je me suis levée")})।</li>
        <li>${fr('avoir')} के साथ कृदंत कर्ता के अनुसार नहीं बदलता (${fr("elles ont fêté")}); वह केवल अपने से पहले आए प्रत्यक्ष कर्म के अनुसार बदलता है (${fr("la fête qu’elles ont organisée")})।</li>
      </ul>
      <p>imparfait एक ही क़दम का है: वर्तमान का ${fr('nous')} रूप लें, ${fr('-ons')} हटाएँ, ${fr("-ais, -ais, -ait, -ions, -iez, -aient")} जोड़ें: ${M.IMPF.map(fr).join(', ')}। केवल ${fr('être')} अनियमित है (${fr('j’étais')})।</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>संकेत शब्द मदद करते हैं, पर फ़ैसला अर्थ करता है: ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "मुहावरे", sub: "ऐसी अभिव्यक्तियाँ जिनका अर्थ शब्दों से ज़्यादा है",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "पाँच मुहावरे, एक-एक करके",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "एक चीज़, तीन शब्द", sub: "दुनिया में फ़्रेंच",
    body: `
      <p class="lede">फ़्रेंच एक भाषा है जिसकी क्षेत्रीय शब्दावलियाँ हैं। परीक्षा के स्रोत कई जगहों से आते हैं, इसलिए एक ही सेट के दो स्रोतों में एक ही चीज़ के अलग-अलग नाम हो सकते हैं।</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>भोजन के नाम जाल हैं। क्यूबेक, बेल्जियम और स्विट्ज़रलैंड में ${fr("le déjeuner")} नाश्ता है और ${fr("le dîner")} दोपहर का खाना; फ़्रांस में वे दोपहर और रात का खाना हैं। ${fr("à dîner")} का निमंत्रण ब्रसेल्स में दोपहर के बारह बजे का मतलब रखता है और पेरिस में शाम का।</p>
      <p>फ़्रेंच-भाषी दुनिया से कुछ और शब्द:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>क्षेत्रीय शब्द ग़लतियाँ नहीं हैं: CED आपसे ‘लक्ष्य भाषा के बोलने वालों की विविधता’ को समझने को कहता है, किसी एक मानक को नहीं। अपने लेखन के लिए एक रूप चुनें और उसी पर टिके रहें, और जब कोई शब्द न पता हो तो उसका वर्णन करें (परिभाषा-कथन, अध्याय 1)।</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "एक-एक पंक्ति करके",
  },
  {
    kicker: '2.10 · written conventions', title: "सही लिखना", sub: "उच्चारण-चिह्न, छोटे अक्षर, खाली जगह",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "एक-एक चिह्न करके",
  },
  {
    kicker: '2.11 · organization', title: "एक व्यवस्थित निबंध", sub: "अनुच्छेद और उन्हें जोड़ने वाले शब्द",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "पाँच अनुच्छेद, बाँटे हुए",
  },
  {
    kicker: '2.12 · integrating sources', title: "स्रोतों को बुनना", sub: "हर स्रोत एक दावे से जुड़ा",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "दावों से जुड़े स्रोत",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "सांस्कृतिक तुलना", sub: "रीति-रिवाज़ और उत्सव",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "दो उत्सव, पंक्ति-दर-पंक्ति जुड़े",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "पश्चिमी यूरोप और माग़रिब। फ़्रेंच यहाँ सत्तर और नब्बे को दो तरह से गिनती है।", facts: () => [["संख्याओं की तुलना", `${M.NUMS.length}`]] },
  septante: { text: "Septante (70) और nonante (90): बेल्जियम और फ़्रेंच-भाषी स्विट्ज़रलैंड। Huitante (80) Vaud, Valais और Fribourg में बोला जाता है।", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix और quatre-vingt-dix: फ़्रांस, बीसियों में गिनती। क्यूबेक और फ़्रेंच-भाषी अफ़्रीका के ज़्यादातर हिस्से में भी इसी तरह गिना जाता है।", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "एक वक्ता और एक श्रोता: उनके बीच की दूरी रजिस्टर है, जो इससे तय होती है कि श्रोता कौन है।", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "फ़्रांस, बेल्जियम और फ़्रेंच-भाषी स्विट्ज़रलैंड में सत्तर से निन्यानबे तक। लाल: वह शब्द जो फ़्रांस के शब्द से अलग है।", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "मॉन्ट्रियल आ रहे विद्यार्थियों के लिए Atlas के लिए लिखा गया एक लेख: उसकी पहली पंक्ति अपने पाठक का नाम लेती है।", facts: () => [['audience', "पढ़ने आ रहे विद्यार्थी, जिन्हें tu से संबोधित किया गया है"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas के लिए लिखी गई एक ऑडियो रिपोर्ट के दो दृष्टिकोण, और वह एक बिंदु जो उनमें साझा है (लाल गाँठ)।", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["वे सहमत हैं", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: पूरी कविता। नीला: बारिश; लाल: दिल।`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "एक समय-रेखा पर एक शाम, क्रिसमस की पूर्व संध्या के पहले क्षण से आख़िरी तक।", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "दृश्य, imparfait में: क्या चल रहा था, जिसकी शुरुआत या अंत नज़र में नहीं।", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "घटनाएँ, passé composé में: पूरी हो चुकी, क्रम से।", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "passé composé: avoir के साथ fêter, être के साथ arriver (उसका कृदंत कर्ता के अनुसार बदलता है)।", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: शब्दशः, “${d.lit}”।`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "एक चीज़, तीन जगहों के शब्द: फ़्रांस, क्यूबेक और बेल्जियम।", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "जल्दबाज़ी में टाइप किया गया एक प्रश्न, हर बार एक नियम ठीक किया गया।", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "एक निबंध के अनुच्छेद, हर एक संयोजक से शुरू।", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "तीन स्रोत, हर एक अपने समर्थित दावे से जुड़ा और उद्धृत।", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `एक सांस्कृतिक तुलना: ${M.COMPARE.left} और ${M.COMPARE.right}।`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
