// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas के लिए लिखा गया अनुवाद।";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`सीज़र, <i>Gallic War</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''} (The Latin Library)। ${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "लैटिन गद्य पढ़ना", sub: "कारक, क्रियाएँ और उपवाक्य, सीज़र के गॉल के साथ",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "पूरा गॉल तीन भागों में बँटा है, जिनमें से एक में बेल्गाई रहते हैं, दूसरे में अक्वितानी, और तीसरे में वे जो अपनी भाषा में केल्ट कहलाते हैं, हमारी में गॉल।")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "तीन भागों में गॉल",
  },
  {
    kicker: '1.1', title: "संज्ञाएँ और उनके कारक", sub: "अंत बताता है कि संज्ञा क्या कर रही है",
    body: `
      <p class="lede">A Latin noun’s ending tells its <b>case</b>, and the case tells its job in the sentence. Word order is free because the endings carry the grammar.</p>
      ${parse('s1')}
      ${en(`“${M.S.s1.en}.” ${AT}`)}
      <p>The five cases you will meet everywhere:</p>
      <ul>
        <li><b>Nominative</b>: the subject, or a word renamed by a linking verb. ${la("Gallia")} is the subject; ${la('omnis')} and ${la('divisa')} describe it (red).</li>
        <li><b>Genitive</b>: “of,” possession or part: ${la("totius Galliae")}, “of all Gaul.”</li>
        <li><b>Dative</b>: “to” or “for,” the indirect object, and the object of verbs like ${la("persuadeo, impero, credo")}.</li>
        <li><b>Accusative</b>: the direct object, and the object of prepositions of motion: ${la("in partes tres")}, “into three parts” (blue).</li>
        <li><b>Ablative</b>: “by, with, from, in,” often with no preposition: means, manner, time, place, separation, cause.</li>
      </ul>
      <p>Two more: the <b>vocative</b>, for the person addressed (${la("Musa")} in the Aeneid’s proem), and the <b>locative</b>, for “at” a city or a few words like ${la('domi')} and ${la("Romae")}.</p>
      <p>The trap: an ending can belong to more than one case. ${la('-ae')} is genitive or dative singular, or nominative plural, of the first declension; ${la('-is')} is dative or ablative plural. Decide by the sentence: what does the verb need, and what does a nearby adjective agree with?</p>`,
    cam: onRow('s1', 38), lit: 's1', look: {}, scene: 's1',
    fig: "“Gallia est omnis divisa in partes tres”",
  },
  {
    kicker: '1.1', title: "मेल, सर्वनाम और संबंधवाचक उपवाक्य", sub: "कौन-सा शब्द किसके साथ जाता है",
    body: `
      <p class="lede">Adjectives agree with their nouns in gender, number and case. Pronouns agree with what they stand for in gender and number; their case comes from their own job.</p>
      ${parse('s2')}
      ${en(`“${M.S.s2.en}.” ${AT}`)}
      <p>Three things to see in the rest of 1.1.1:</p>
      <ul>
        <li><b>The relative pronoun</b> ${la('quarum')} is genitive plural feminine because its antecedent is ${la('partes')} (feminine, plural) and in its own clause it means “of which.”</li>
        <li><b>Words left out</b> (ellipsis): ${la("aliam Aquitani")} borrows ${la('incolunt')}; ${la("unam, aliam, tertiam")} all mean ${la('partem')}; ${la('nostra')} means ${la("nostra lingua")}. Latin expects you to supply them.</li>
        <li><b>A relative clause with no stated antecedent</b>: ${la("qui … appellantur")}, “those who are called” (blue bar). The verb ${la('appellantur')} is passive, and with it ${la("Celtae")} and ${la("Galli")} are nominatives in the predicate: called <i>Celts</i>, called <i>Gauls</i>.</li>
      </ul>
      <p>${la("ipsorum lingua … nostra")}: “in their own language … in ours” is the first sign of a writer who never lets you forget who is speaking: a Roman, about other peoples.</p>
      <p>Two pronoun uses the exam likes: a relative at the start of a sentence often means “this” (${la("Qua de causa")}, “for this reason,” 1.1.4), and ${la('se')}/${la('suus')} refer to the subject of their own clause or, in indirect speech, to the speaker.</p>`,
    cam: onRow('s2', 40), lit: 's2c0', look: {}, scene: 's2',
    fig: "1.1.1 में संबंधवाचक उपवाक्य",
  },
  {
    kicker: '1.2', title: "क्रियाएँ: काल, वाच्य और भाव", sub: "ओर्गेतोरिक्स हेल्वेतियों को मनाता है",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "हेल्वेतियों में अब तक सबसे कुलीन और सबसे धनी ओर्गेतोरिक्स था। मार्कस मेस्साला और मार्कस पीसो के कौंसल रहते, राजा बनने की इच्छा से प्रेरित होकर, उसने कुलीनों का एक षड्यंत्र रचा और राज्य को मनाया कि वह अपनी सारी सेना के साथ अपने क्षेत्र से निकल जाए: उसने कहा कि चूँकि वे साहस में सबसे आगे हैं, इसलिए पूरे गॉल पर अधिकार पा लेना बहुत आसान है।")}
      ${parse('s3')}
      <ul>
        <li><b>Indicative</b> states a fact: ${la('fuit')}, ${la('fecit')}, ${la('persuasit')} (perfect: a completed action).</li>
        <li><b>Passive</b>: ${la('inductus')} (“led on”) is a perfect passive participle; ${la('appellantur')} is present passive.</li>
        <li><b>Subjunctive</b> in a dependent clause: ${la("ut … exirent")}, an <b>indirect command</b> after ${la('persuasit')}. The command was “go out!”; reported, it becomes “that they go out.”</li>
        <li><b>Deponent</b> verbs look passive but mean active: ${la('potiri')} (“to gain control of”), ${la('conantur')} (“they try,” 1.5.1), ${la("mortuus est")} (“he died,” 1.4.3).</li>
      </ul>
      <p><b>Sequence of tenses:</b> after a past main verb (${la('persuasit')}), the subjunctive is imperfect (${la('exirent')}) for the same time or later, pluperfect for earlier. After a present, it is present or perfect.</p>
      <p>Caesar often uses the <b>historical present</b>: ${la("diem dicunt")}, “they name a day,” for a past event. Translate it as past or present, but keep it consistent.</p>`,
    cam: onRow('s3', 38), lit: 's3c0', look: {}, scene: 's3',
    fig: "अप्रत्यक्ष आज्ञा: ut … exirent",
  },
  {
    kicker: '1.2', title: "हेल्वेती और उनकी सीमाएँ", sub: "वर्णन में अपादान",
    body: `
      <p class="lede">सीज़र हेल्वेतियों को घर छोड़ने का कारण देता है: उनकी भूमि प्रकृति से घिरी हुई है।</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "उसने उन्हें यह और आसानी से मनाया क्योंकि हेल्वेती स्थान की प्रकृति के कारण चारों ओर से घिरे हैं: एक ओर राइन नदी से, बहुत चौड़ी और बहुत गहरी, जो हेल्वेती भूमि को जर्मनों से अलग करती है; दूसरी ओर बहुत ऊँचे जूरा पर्वत से, जो सेक्वानी और हेल्वेतियों के बीच है; तीसरी ओर लेमान झील और रोन नदी से, जो हमारे प्रांत को हेल्वेतियों से अलग करती है। इन बातों से यह हुआ कि वे कम दूर तक भटक पाते थे और पड़ोसियों पर कम आसानी से युद्ध छेड़ पाते थे; इस कारण, युद्ध के इच्छुक पुरुष होने से, वे बहुत क्रोध से भर जाते थे।")}
      <p>चित्र हेल्वेतियों (लाल), उनके उत्तर और पूर्व में राइन, और जेनावा में लेमान झील से बहती रोन को रोशन करता है। सीज़र कहता है कि उनका क्षेत्र ${H.long} मील लंबा और ${H.wide} चौड़ा था (${la("milia passuum CCXL … CLXXX")}, 1.2.6): उन्हें अपनी संख्या और युद्ध की कीर्ति के लिए यह बहुत छोटा लगता था।</p>
      <p>देखें कि वर्णन कैसे बना है: ${la("una ex parte … altera ex parte … tertia")}, “एक ओर … दूसरी ओर … तीसरी पर,” ${la('continentur')}, “वे घिरे हुए हैं” के साथ तीन <b>साधन के अपादान</b> (${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")})। हर सीमा को स्थान बताने वाला एक संबंधवाचक उपवाक्य (${la("qui … dividit")}) मिलता है। इतना सुव्यवस्थित गद्य सारांश में आसान है: तीन सीमाओं और निष्कर्ष का नाम लें।</p>
      <p>फिर उनकी तैयारियों की संख्या: उन्होंने सभी ${H.oppida} नगर और लगभग ${H.vici} गाँव जला दिए ताकि घर लौटने की आशा हटने पर वे हर संकट के लिए अधिक तैयार रहें, और हर एक को घर से ${H.months} महीने का पिसा अनाज लेने का आदेश दिया गया (1.5.2–3)।</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "घिरे हुए हेल्वेती",
  },
  {
    kicker: '1.2', title: "कृदंत और अपादान निरपेक्ष", sub: "दृश्य रचने वाला पदबंध",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}।” ${AT} (शब्दशः: “प्रस्थान के लिए सब वस्तुओं के तैयार किए जाने पर।”)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "1.6.3 में एक अपादान निरपेक्ष",
  },
  {
    kicker: '1.3', title: "अप्रत्यक्ष कथन", sub: "शब्दों और विचारों को बताना",
    body: `
      <p class="lede">After a verb of saying, thinking, knowing or perceiving, Latin reports the statement with its subject in the <b>accusative</b> and its verb in the <b>infinitive</b>. English says “that”; Latin has no word for it.</p>
      ${parse('s5')}
      ${en(`“${M.S.s5.en}.” ${AT}`)}
      <p>Orgetorix’s argument (red) depends on ${la('persuasit')}: “(it is) very easy to gain control.” Inside it, ${la("cum … praestarent")} (blue) is a subordinate clause, and in indirect statement every subordinate clause goes into the subjunctive.</p>
      <p>The infinitive’s tense is relative to the main verb:</p>
      <ul>
        <li>present (${la('esse')}): the same time as the main verb: “that it <i>was</i>” after a past verb;</li>
        <li>perfect (${la('fuisse')}, ${la("pulsum esse")}): earlier: “that it <i>had been</i>”;</li>
        <li>future (${la("futurum esse")}, ${la("persuasuros [esse]")}): later: “that they <i>would</i> persuade.”</li>
      </ul>
      <p>For example, the Helvetii ${la('existimabant')} that they ${la("vel persuasuros vel vi coacturos")}: “they thought that they would either persuade (the Allobroges) or force them by violence” (1.6.3). ${la('esse')} is often left out with these participles, as here.</p>
      <p>And watch for ${la('se')}: in indirect statement it means the speaker. In ${la("se suis copiis … regna conciliaturum confirmat")} (1.3.6), ${la('se')} is Orgetorix: “he assures them that he will win kingdoms for them with his own forces.”</p>`,
    cam: onRow('s5', 40), lit: 's5c1', look: {}, scene: 's5',
    fig: "1.2.2 में एक अप्रत्यक्ष कथन",
  },
  {
    kicker: '1.3', title: "संभावनार्थ उपवाक्य", sub: "उद्देश्य, परिणाम, cum, प्रश्न और शर्तें",
    body: `
      <p class="lede">Most subjunctives you meet are in dependent clauses. The word that introduces the clause, and what the main clause says, tell you which kind.</p>
      ${parse('s6')}
      ${en(`“${M.S.s6.en}.” ${AT}`)}
      <ul>
        <li><b>Result</b>: ${la('ut')} (negative ${la("ut non")}) after a word of degree (${la("tam, ita, sic, tantus, adeo")}) or a verb like ${la("fit, accidit")}: ${la("fiebat ut … vagarentur … possent")} (red), “it happened that they wandered … could.”</li>
        <li><b>Purpose</b>: ${la('ut')} or ${la('ne')}, “in order to”: ${la("sementes … facere, ut in itinere copia frumenti suppeteret")}, “to sow crops so that there might be a supply of grain on the march” (1.3.1).</li>
        <li><b>Indirect command</b>: ${la('ut/ne')} after a verb of asking or ordering (the last page).</li>
        <li><b>cum</b> + subjunctive: “when,” “since” or “although”: ${la("Cum civitas … ius suum exsequi conaretur … Orgetorix mortuus est")}, “when the state was trying to enforce its right, Orgetorix died” (1.4.3).</li>
        <li><b>Indirect question</b>: a question word + subjunctive after a verb of asking or knowing.</li>
        <li><b>Conditions</b>: ${la('si')}, ${la('nisi')}. Indicative for facts: ${la("si quod est admissum facinus … idem decernunt")}, “if any crime has been committed, they decide” (6.13.6). Subjunctive for the hypothetical: imperfect for “were … would,” pluperfect for “had … would have.”</li>
      </ul>
      <p>Telling purpose from result: purpose is what someone <i>intends</i> (negative ${la('ne')}); result is what <i>happens</i> (negative ${la("ut non")}), usually set up by a word of degree. In 1.2.4 nobody intended the Helvetii to wander less; it followed from their borders.</p>`,
    cam: onRow('s6', 42), lit: 's6c0', look: {}, scene: 's6',
    fig: "1.2.4 में एक परिणाम उपवाक्य",
  },
  {
    kicker: '1.3', title: "Gerund, gerundive और supine", sub: "क्रियाएँ जो संज्ञा और विशेषण की तरह प्रयुक्त होती हैं",
    body: `
      <p class="lede">Latin makes nouns and adjectives from verbs, and Caesar, writing about plans and preparations, uses them on every page.</p>
      ${parse('s7')}
      ${en(`“${M.S.s7.en}.” ${AT}`)}
      <ul>
        <li>The <b>gerund</b> is a verbal noun: ${la("bellandi cupidi")}, “eager <i>for making war</i>” (1.2.5). It has no nominative; English uses “-ing.”</li>
        <li>The <b>gerundive</b> is a verbal adjective, “to be -ed,” that agrees with a noun: ${la("ad eas res conficiendas")} (red), literally “for these things to be accomplished,” in good English “for accomplishing these things.” ${la('ad')} + gerund or gerundive, and ${la('causa')} + genitive, show <b>purpose</b>.</li>
        <li>With ${la('sum')}, the gerundive shows <b>necessity</b>, the <b>passive periphrastic</b>, with the person who must act in the dative: ${la("id sibi contendendum … existimabat")}, “he thought that this had to be striven for by him” (4.17.2), and ${la("concedendum non putabat")}, “he thought it was not to be granted” (1.7.3).</li>
        <li>The <b>supine</b> in ${la('-u')} follows an adjective: ${la("Perfacile factu esse")}, “that it was very easy <i>to do</i>” (1.3.5). (The ${la('-um')} supine shows purpose after a verb of motion.)</li>
      </ul>
      <p>On the exam, the question is often “The case and use of ${la('conficiendas')} is …” or “${la('contendendum')} expresses …”. Name both: gerundive, accusative, with ${la('ad')} for purpose; gerundive with an implied ${la('esse')}, showing obligation.</p>`,
    cam: onRow('s7', 38), lit: 's7c0', look: {}, scene: 's7',
    fig: "ad eas res conficiendas",
  },
  {
    kicker: '1.4', title: "राइन पर सीज़र का पुल", sub: "तकनीकी गद्य पढ़ना: Gallic War 4.17",
    body: `
      <p class="lede">55 ई.पू. में सीज़र ने राइन पार करने का निश्चय किया, और नाव से नहीं: वह कहता है कि नावों से पार करना न पर्याप्त सुरक्षित था, न उसकी अपनी या रोमन जनता की गरिमा के योग्य। इसलिए उसकी सेना ने एक पुल बनाया।</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "उसने पुल की यह योजना बनाई। उसने डेढ़ फ़ुट मोटे दो खंभे जोड़े, नीचे से थोड़े नुकीले, नदी की गहराई के अनुसार नापे हुए, एक-दूसरे से दो फ़ुट की दूरी पर। इन्हें मशीनों से नदी में उतारकर और हथौड़ों से ठोककर, खंभे की तरह सीधे नहीं, बल्कि आगे की ओर झुके हुए, ताकि वे नदी की धारा के साथ झुकें, उसने उनके सामने उसी प्रकार जुड़े दो और खंभे, निचले भाग से चालीस फ़ुट की दूरी पर, नदी के बल और वेग के विरुद्ध मुड़े हुए खड़े किए।")}
      <p>चित्र इसे सीज़र के क्रम में बनाता है। हर <b>खंभों की जोड़ी</b> (${B.beam} फ़ुट मोटी, ${B.pairGap} फ़ुट दूर) धारा के साथ झुकती है; धारा की दिशा में ${B.between} फ़ुट आगे <b>विरोधी जोड़ी</b> उसके विरुद्ध झुकती है। ${B.trabs} फ़ुट मोटी एक <b>आड़ी धरन</b> हर जोड़ी के अंतर में गिरती है, और दो <b>कसाव</b> (${la('fibulae')}, लाल) हर सिरे को जकड़ते हैं। फिर पटरा, धारा की दिशा में तिरछे <b>टेक खंभे</b>, और धारा के विरुद्ध <b>रोधक</b>।</p>
      ${cs(['4.17.7'], "जब इन्हें अलग रखकर विपरीत दिशा में बाँध दिया गया, तो निर्माण की मज़बूती इतनी थी और संरचना का स्वभाव ऐसा कि पानी का बल जितना अधिक उससे टकराता, उतना ही कसकर बँधे भाग जुड़े रहते।")}
      <p>सीज़र यही बात आपको दिखाना चाहता है: नदी स्वयं जोड़ों को कसती है (धारा को बढ़ते देखें)। वाक्य एक <b>परिणाम उपवाक्य</b> (${la("tanta … ut")}) है जिसमें तुलना है, ${la("quo maior … hoc artius")}: “जितना अधिक … उतना ही अधिक कसकर।”</p>
      <p>तकनीकी गद्य आपसे टुकड़ा-टुकड़ा तस्वीर बनाने को कहता है: भाग गिनें, फिर संख्याएँ (${la('sesquipedalia')}: 1½ फ़ुट; ${la("pedum quadragenum")}: चालीस फ़ुट, वितरणात्मक)। चित्र में तिपाइयों की संख्या और दूरी खींची गई है, दी नहीं गई। सारा पुल लकड़ी लाना शुरू होने के ${B.days} दिनों में पूरा हो गया (${la(M.BRIDGE_418)}, 4.18.1)।</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "राइन का पुल, 4.17",
  },
  {
    kicker: '1.4', title: "द्रुइद और दृष्टि-पाठ", sub: "Gallic War 6.13–14: सारांश और प्रमाण",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "पहले वाले दैवी कार्यों में भाग लेते हैं, सार्वजनिक और निजी बलिदानों की देखरेख करते हैं, और धार्मिक प्रश्नों की व्याख्या करते हैं; शिक्षा के लिए उनके पास युवाओं की बड़ी संख्या दौड़ी आती है, और उनमें उनका बड़ा सम्मान है। क्योंकि वे लगभग सभी विवादों का, सार्वजनिक और निजी, निर्णय करते हैं, और,")}
      ${cs(['6.13.10'], "वर्ष के एक निश्चित समय पर वे कारनूती लोगों के क्षेत्र में, जिसे पूरे गॉल का केंद्र माना जाता है, एक पवित्र स्थान पर बैठते हैं। यहाँ वे सब आते हैं जिनके विवाद हैं, चारों ओर से, और उनके निर्णयों और फ़ैसलों का पालन करते हैं।")}
      ${cs(['6.14.3'], "कहा जाता है कि वहाँ वे बड़ी संख्या में पद कंठस्थ करते हैं। और इसलिए कुछ लोग बीस वर्ष तक प्रशिक्षण में रहते हैं।")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "द्रुइद और सभा",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "सीज़र के गॉल के तीन भाग: उत्तर में बेल्गाई, दक्षिण-पश्चिम में अक्वितानी, बीच में केल्टाई (Galli)। उसकी नदियों के अनुसार खींचा गया, सर्वेक्षण नहीं।", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "प्रांत: Gallia Narbonensis, 120 के दशक ई.पू. से रोमन। सीज़र इसे “provincia nostra” कहता है।", facts: () => [] },
  helvetii: { text: "हेल्वेती, राइन, जूरा और रोन सहित लेमान झील से घिरे हुए (1.2.3)।", facts: () => [['territory', `${H.long} × ${H.wide} रोमन मील`], ["नगर जले", `${H.oppida}; गाँव लगभग ${H.vici}`]] },
  rivers: { text: "वे नदियाँ जिन्हें सीज़र सीमा के रूप में बताता है, स्रोत से मुहाने तक।", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "जेनावा, जहाँ रोन पर बना पुल काटा गया (1.7.2); कारनूती की भूमि, जहाँ द्रुइद मिलते हैं (6.13.10); राइन का पुल, संभवतः कोब्लेंज़ के पास।", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `Caesar ${M.S[k].ref}, शब्द-दर-शब्द, उसके क्रम में। उसका व्याकरण देखने के लिए किसी पट्टी पर होवर करें।`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "मेहराबें उन शब्दों को जोड़ती हैं जो लिंग, वचन और कारक में मेल खाते हैं, या क्रिया और उस कारक को जिसे वह चलाती है।", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["लैटिन", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "राइन: चौड़ी, तेज़ और गहरी (4.17.2)। पानी को 18 फ़ुट गहरा खींचा गया है; सीज़र गहराई नहीं देता।", facts: () => [["खींची गई गहराई", `${B.depth} ft`]] },
  current: { text: "धारा। खंभे इस तरह झुके हैं कि वह जितना ज़ोर लगाती है, जोड़ उतने कसते हैं (4.17.7)।", facts: () => [] },
  posts: { text: "डेढ़ फ़ुट मोटे खंभों की जोड़ियाँ, दो फ़ुट की दूरी पर, नीचे से नुकीली और धारा के साथ झुकाकर ठोकी हुई।", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "विरोधी जोड़ी, चालीस फ़ुट धारा की दिशा में, धारा के विरुद्ध झुकी हुई।", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "दो फ़ुट मोटी आड़ी धरनें, हर जोड़ी के ऊपर दो फ़ुट के अंतर में जमी हुई।", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "धरन के हर सिरे पर दो कसाव: वे खंभों को अलग और धरन को कसकर थामे रखते हैं।", facts: () => [["प्रति धरन", '4']] },
  deck: { text: "पटरा: लंबाई में रखी लकड़ियाँ, फिर बल्लियाँ और बेंत की जाली (4.17.8)।", facts: () => [] },
  buttress: { text: "धारा की दिशा की ओर तिरछे ठोके गए खंभे, ढाँचे से जुड़े, नदी के बल को मेढ़े की तरह सहते हुए (4.17.9)।", facts: () => [] },
  fenders: { text: "धारा के विरुद्ध थोड़ी दूरी पर रोधक, पुल तोड़ने के लिए भेजे गए पेड़ के तनों या नावों के विरुद्ध (4.17.10)।", facts: () => [] },
  classes: { text: "दो वर्ग “जिनका कुछ महत्त्व और सम्मान है”: द्रुइद और घुड़सवार योद्धा (6.13.1-3)।", facts: () => [] },
  druids: { text: "द्रुइद: पुजारी, शिक्षक और न्यायाधीश, युद्ध और करों से मुक्त (6.13.4-6.14.1)।", facts: () => [['training', `${M.DRUIDS.years} वर्ष तक`]] },
  knights: { text: "घुड़सवार योद्धा: योद्धा कुलीन वर्ग (6.15)।", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”: आम लोग लगभग दासों जैसे माने जाते हैं।", facts: () => [] },
  chief: { text: "एक द्रुइद सब पर अध्यक्षता करता है, सर्वोच्च अधिकार के साथ (6.13.8)।", facts: () => [] },
  assembly: { text: "साल में एक बार, कारनूती के क्षेत्र में, जिसे “पूरे गॉल का केंद्र माना जाता है,” द्रुइद न्याय करने बैठते हैं (6.13.10)।", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
