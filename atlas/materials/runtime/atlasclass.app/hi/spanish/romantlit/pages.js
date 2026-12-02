// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const stanzas = (ls, n) => ls.flatMap((l, i) => i && i % n === 0 ? ['', l] : [l]);
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const [ROM, REAL, NAT] = M.PERIODS;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "La literatura romántica, realista y naturalista", sub: "तूफ़ान, अबाबीलें और लाल जुराबें",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "स्पेनिश साहित्य की एक सदी",
  },
  {
    kicker: "2.C", title: "रोमांटिकवाद और उदात्त", sub: "आत्म, स्वतंत्रता, और आत्मा को प्रतिबिंबित करती प्रकृति",
    body: `
      <p class="lede">रोमांटिक लेखन एक ऐसे व्यक्ति से शुरू होता है जो तीव्रता से महसूस करता है और “yo” कहता है। प्रकृति अब शांत, व्यवस्थित पृष्ठभूमि नहीं है; वह जंगली, विशाल और अर्थ से भरी है, और वक्ता की भावनाओं की गूँज है।</p>
      <p>रोमांटिक पाठ में पहचानने की विशेषताएँ:</p>
      <ul>
        <li><b>El yo</b>: प्रथम-पुरुष काव्य-स्वर (<i>voz poética</i>) जिसकी भावनाएँ ही विषय हैं।</li>
        <li><b>La naturaleza</b>: तूफ़ान, समुद्र, खंडहर, रात। प्रकृति का अक्सर मानवीकरण (<i>prosopopeya</i>) होता है और वह वक्ता की भीतरी दशा को दर्शाती है।</li>
        <li><b>Lo sublime</b> (उदात्त): सौंदर्य जिसमें आतंक मिला है, इतनी बड़ी शक्ति कि वह दर्शक को एक साथ अभिभूत भी करती है और ऊपर भी उठाती है।</li>
        <li><b>La libertad</b>: नियमों, समाज और रूप से स्वतंत्रता; विद्रोही, बाग़ी, निर्वासित।</li>
        <li><b>Exclamaciones</b> और अलंकारिक प्रश्न: भावना वाक्य-रचना में फूट पड़ती है।</li>
      </ul>
      <p>आकृति एरेदिया की कविता में यह ढर्रा दिखाती है। नीली आकृति काव्य-स्वर है। तूफ़ान आता है, सूरज को अँधेरा करता है और धरती को डुबो देता है, और वक्ता छिपता नहीं: वह उसकी ओर उठता है। यही विचार उस चित्र में है जिसे पाठ्यक्रम इस कविता के साथ जोड़ता है, कास्पर डेविड फ़्रीडरिख़ का <i>El caminante sobre el mar de nubes</i> (लगभग 1818), जहाँ एक अकेला आदमी कोहरे के समुद्र के ऊपर एक चोटी पर खड़ा है।</p>
      <p>परीक्षा में, एक रोमांटिक पाठ को अक्सर बाद के पाठ के बगल में रखा जाता है। पूछिए: क्या वक्ता की अनुभूति विषय है (रोमांटिक), या दुनिया को बाहर से देखा गया है (यथार्थवादी)?</p>
      `,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "तूफ़ान के सामने आत्म",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "संबोधन, मानवीकरण, और एक स्वर जो ऊपर उठता है",
    body: `
      <p class="lede">कविता एक उष्णकटिबंधीय तूफ़ान का अनुसरण उसकी पहली साँस से उसके पूरे प्रकोप तक करती है, और वक्ता की अनुभूति उसके साथ बढ़ती है, विस्मय से परमानंद तक और पूजा के आँसुओं तक।</p>
      ${poem(M.TEMPESTAD_1, "होसे मारिया एरेदिया, “En una tempestad” (1822), पहला पद")}
      <p>यह एक <b><i>apóstrofe</i></b> (संबोधन) से खुलती है: वक्ता सीधे तूफ़ान से बोलता है, “Huracán, huracán”, जैसे किसी ऐसे व्यक्ति से जो सुन सकता हो। पूरे में, <b><i>prosopopeya</i></b> (मानवीकरण) तूफ़ान को एक सत्ता बना देता है: एक “Gigante de los aires” जिसके पास “manto aterrador y majestoso” है, जिसकी बाँहें “de monte a monte” पहुँचती हैं। सूरज भी काँपता है और “vela en triste vapor su faz gloriosa”।</p>
      <p>तूफ़ान ईश्वर का रथ भी है: “En las nubes retumba despeñado / El carro del Señor”। वह साँड़ जो “llama la tempestad con sus bramidos” और वे पक्षी जो “tiemblan y se esconden” उसके दो जवाब दिखाते हैं: अवज्ञा और भय। वक्ता दोनों में से कुछ नहीं चुनता। आख़िरी पद में वह “mundo vil y miserable” को भूल जाता है और ऊपर उठा लिया जाता है:</p>
      ${poem(M.TEMPESTAD_8, "होसे मारिया एरेदिया, “En una tempestad” (1822), आख़िरी पद")}
      <p>रूप विषय-वस्तु के अनुकूल है। कविता एक <i>silva</i> है, सात और ग्यारह अक्षरों की पंक्तियाँ (<i>heptasílabos</i> और <i>endecasílabos</i>) खुलकर मिली हुई, असमान लंबाई के पद-अनुच्छेदों में, जिसे पाठ्यक्रम <i>poema no estrófico</i> कहता है। पंक्तियाँ झोंकों की तरह लंबी होती और टूटती हैं। <b><i>Exclamaciones</i></b> और प्रश्न (“¿Al toro no miráis?”, “¿No le veis?”) पाठक को दृश्य में खींचते हैं।</p>
      <p>पाठ्यक्रम कविता को विषयों <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i> और <i>el tiempo y el espacio</i> के अंतर्गत सूचीबद्ध करता है। 2025 की परीक्षा के पाठ-तुलना निबंध ने इसका एक अंश आत्मनिरीक्षण के विषय पर रुबेन दारीओ की “Lo fatal” के बगल में रखा।</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}
      `,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "तूफ़ान और कवि",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "समांतरता, पुनरावृत्ति और pie quebrado",
    body: `
      <p class="lede">एक प्रेमी उस औरत से बोलता है जो उसे छोड़ गई है। बाक़ी सब लौट आएगा, वह कहता है: अबाबीलें, हनीसकल, यहाँ तक कि प्रेम के शब्द। जो उन्होंने साझा किया वह नहीं लौटेगा।</p>
      ${poem(stanzas(M.RIMA, 4), "गुस्ताबो आदोल्फो बेकेर, Rima LIII, <i>Rimas</i> (1871)")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>ढाँचा तीन जोड़ों में एक <b><i>paralelismo</i></b> (समांतरता) है, जैसा आकृति उन्हें जोड़ती है। पद 1, 3 और 5 एक ही शब्द “Volverán” से शुरू होते हैं (<b><i>anáfora</i></b>, पुनरावृत्ति अलंकार), और वादा करते हैं कि प्रकृति और प्रेम लौटते हैं। पद 2, 4 और 6 “Pero aquellas…” से शुरू होते और “¡no volverán!” पर बंद होते हैं: वे ख़ास अबाबीलें जिन्होंने “aprendieron nuestros nombres”, वह ओस “como lágrimas del día”। आख़िरी जोड़ा प्रकृति से लोगों की ओर मुड़ता है: कोई उसे फिर प्यार कर सकता है, पर “¡Así no te querrán!”</p>
      <p>छंद <b><i>pie quebrado</i></b> (“टूटा पाँव”) है: तीन लंबी पंक्तियाँ, फिर एक छोटी। हर पद की पहली तीन पंक्तियाँ <i>endecasílabos</i> (${M.METER.long} अक्षर) हैं; चौथी <i>heptasílabo</i> (${M.METER.short}) है। “Jugando llamarán” गिनिए: ${M.SHORT_SYL.join('-')} लिखित रूप में ${M.SHORT_SYL.length} अक्षर है, और बलाघात वाले अक्षर पर ख़त्म होने वाली पंक्ति (<i>aguda</i>, “llamarán”) एक और गिनी जाती है, ${M.METER.short}। छोटी पंक्ति आह की तरह गिरती है। सम पंक्तियाँ á में एक <i>asonancia</i> साझा करती हैं (colgar, llamarán; contemplar, volverán), सब अंत में बलाघात वाली।</p>
      <p>बेकेर <b><i>hipérbaton</i></b> (उलटा शब्द-क्रम: “De tu jardín las tapias a escalar”), <b><i>encabalgamiento</i></b> (पंक्ति-लंघन: “que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”) और “Esas… ¡no volverán!” के नाटकीय विरामों का भी प्रयोग करते हैं।</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}
      `,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "क्या लौटता है, और क्या नहीं लौटेगा",
  },
  {
    kicker: "2.E", title: "यथार्थवाद और प्रकृतिवाद", sub: "देखी गई दुनिया, और वे शक्तियाँ जो जीवन गढ़ती हैं",
    body: `
      <p class="lede">After mid-century, prose takes over. The realist novelist describes ordinary life in a specific place with exact detail, as if holding up a mirror. The naturalist goes further and treats the character almost as a case study.</p>
      <ul>
        <li><b>Realismo</b>: everyday settings, middle-class and working people, careful description (<i>descripción</i>), believable dialogue, an <i>narrador omnisciente</i> (omniscient narrator) who knows and judges.</li>
        <li><b>Naturalismo</b>: influenced by Émile Zola, it shows people shaped, even trapped, by <i>la herencia</i> (heredity) and <i>el medio</i> (environment): poverty, hard labour, violence, illness. Its descriptions dwell on the harsh and the ugly.</li>
        <li><b>Regionalismo</b>: many Spanish realists set their stories in one region and let its speech in (<i>regionalismos</i>). Pardo Bazán writes about her own Galicia.</li>
      </ul>
      <p>The figure shows the naturalist’s picture of a person: a red figure in a village, pressed on by blue forces, ${M.FORCES.map(f => f.es).join(', ')}. The character still chooses, but within narrow walls.</p>
      <p>Pardo Bazán, a devout Catholic, did not accept Zola’s full determinism; in <i>La cuestión palpitante</i> (${M.CUESTION}) she defended the method of observation while keeping free will. Her stories still show how much the setting decides.</p>
      <p>For the exam (relating a text to its historical and social context): when a passage dwells on poverty, work, money and brutal detail, and its narrator watches from above, think <i>realismo</i> or <i>naturalismo</i>.</p>`,
    cam: { target: [ST.medio, 1.4, 0], az: -10, el: 30, dist: 32 }, lit: 'fuerzas', look: {}, scene: 'medio',
    fig: "अपनी शक्तियों के भीतर एक जीवन",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "एक प्रतीक, एक प्रहार, और एक बंद दरवाज़ा",
    body: `
      <p class="lede">इल्दारा, एक युवा गालीसियाई किसान लड़की, अमेरिका प्रवास की योजना बनाती है। उसके पिता, तियो क्लोदियो, देखते हैं कि उसने लाल जुराबें पहनी हैं और अंदाज़ा लगाते हैं कि पैसे कहाँ से आए।</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "एमीलिया पार्दो बाज़ान, “Las medias rojas” (1914)")}
      <p>जुराबें कहानी का <b>प्रतीक</b> हैं। कीचड़ और धुएँ के सामने लाल, वे घमंड, यौवन, शहर और अमेरिका के प्रतीक हैं: वह बड़ा जीवन जो इल्दारा चाहती है। वे उन पाँच pesos “de señal” से ख़रीदी गई थीं जो प्रवास के एजेंट (<i>el gancho</i>) ने उसे पेशगी दिए। “aprisionada” शब्द पर ध्यान दीजिए: जुराब भी उसकी टाँग को क़ैद कर लेती है।</p>
      <p>पिता उसे पीटता है, उस आदमी के क्रोध से जो उसे “antes que verla marchar, dejándole a él solo” मरा हुआ देखना पसंद करेगा। एक प्रहार से उसकी रेटिना अलग हो जाती है। अंत ठंडा और सटीक है: “Y nunca más el barco la recibió en sus concavidades”, क्योंकि “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>यहाँ काम करते CED के शब्द:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: कथावाचक दोनों के मन में प्रवेश करता है, इल्दारा के उस भूमि के सपने में जहाँ “donde el oro rueda por las calles” और पिता के अकेले छूट जाने के डर में, और हिंसा को बिना टिप्पणी के बताता है।</li>
        <li><b><i>Diálogo</i></b> और <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, स्पेनिश बोली में गालीसियाई शब्द।</li>
        <li><b><i>Ambiente</i></b> और <b><i>atmósfera</i></b>: गीली लकड़ी, तीखा धुआँ, काला पतीला; लपट में <b><i>prosopopeya</i></b> “lamedora de la negra panza del pote”।</li>
        <li><b><i>Sinestesia</i></b>: प्रहार के बाद वह “miles de puntos brillantes … sobre un negro terciopeloso” देखती है, रोशनी और स्पर्श का मेल।</li>
      </ul>
      <p>पाठ्यक्रम में इसके विषय <i>la construcción del género</i> (बेटी पिता का श्रम है, औरत का शरीर उसकी एकमात्र पूँजी) और <i>las divisiones socioeconómicas</i> हैं।</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}
      `,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "लाल जुराबें",
  },
  {
    kicker: "2.E", title: "गालीसिया और अमेरिका के जहाज़", sub: "कहानी के पीछे का संदर्भ",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "गालीसिया से बाहर",
  },
  {
    kicker: "3.A", title: "पाठ-तुलना लिखना", sub: "एक अनिवार्य पाठ, एक नया, हर एक में एक विषय और एक अलंकार",
    body: `
      <p class="lede">परीक्षा का प्रश्न 4 पाठ-तुलना निबंध है: ${M.EXAM.q4Min} मिनट, ${M.EXAM.q4Points} अंक (विषय-वस्तु और भाषा, हर एक 1–5), स्पेनिश में लिखा गया। एक पाठ अनिवार्य सूची से है; दूसरा आपके लिए नया है।</p>
      <p>मान लीजिए प्रश्न यह है: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "होसे दे एस्प्रोन्सेदा, “Canción del pirata” (1835), टेक")}
      <p>तीन चरणों में योजना, जैसे आकृति बनाती है:</p>
      <ol>
        <li><b>पाठ 1 में एक अलंकार</b> (लाल): <i>apóstrofe</i> “¡Sublime tempestad!” तूफ़ान को एक उपस्थिति बना देता है जिसे वक्ता संबोधित करता है और जिसमें शामिल होता है; वह “al trono del Señor” तक उठता है।</li>
        <li><b>पाठ 2 में एक अलंकार</b> (नीला): <i>anáfora</i> “Que es mi … / Que es mi …” और समुद्री डाकू की संपत्ति की सूची (<i>enumeración</i>): जहाज़, स्वतंत्रता, बल, हवा, समुद्र। उसके पास प्रकृति और स्वतंत्रता के सिवा कुछ नहीं।</li>
        <li><b>तुलना</b>: दोनों रोमांटिक हैं: आत्म अपना सच्चा घर जंगली प्रकृति में पाता है, समाज के विरुद्ध (एरेदिया में “mundo vil”; एस्प्रोन्सेदा में “la fuerza y el viento” के सिवा कोई क़ानून नहीं)। फ़र्क़: एरेदिया की स्वतंत्रता धार्मिक परमानंद है; एस्प्रोन्सेदा की हर क़ानून के विरुद्ध विद्रोह।</li>
      </ol>
      <p>सर्वोच्च विषय-वस्तु अंक (5) कौन दिलाता है: एक स्पष्ट तुलना, दोनों पाठों से प्रासंगिक उदाहरणों के साथ, हर एक में कम से कम एक अलंकार का विश्लेषण, एक थीसिस के इर्द-गिर्द संगठित। दोनों कविताओं को बारी-बारी बिना तुलना के बताने पर 3 पर ही रुक जाता है।</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}
      `,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "दो पाठ, एक विषय",
  },
];

export const PLATES = {
  places: { text: "तीनों लेखक कहाँ रहे और लिखा: कैरिबियन और मेक्सिको, अंदालूसिया और माद्रिद, गालीसिया।", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "तीनों आंदोलन, अनुमानित तारीख़ों के साथ: वे एक-दूसरे पर चढ़े हैं, और एक ही लेखक एक से अधिक का हो सकता है।", facts: () => M.PERIODS.map(p => [p.name, `लगभग ${p.a}–${p.b} `]) },
  works: { text: "इकाई की तीनों अनिवार्य रचनाएँ, पहले प्रकाशन की तारीख़ के क्रम में।", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "ज़मीन, पहाड़ियाँ, वह साँड़ जो तूफ़ान पर रँभाता है और वे पक्षी जो उससे छिपते हैं।", facts: () => [["साँड़", 'defiance'], ["पक्षी", 'fear']] },
  sky: { text: "परदे में सूरज: “Luz fúnebre y sombría, / Que no es noche ni día”।", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "तूफ़ान, संबोधित और मानवीकृत: लबादे और बाँहों वाला एक दैत्य, बादलों में ईश्वर का रथ।", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `${M.STORM_LINES} पंक्तियों की एक silva`]] },
  poeta: { text: "काव्य-स्वर: भयभीत नहीं बल्कि उल्लसित, “al trono del Señor” तक उठा हुआ, पूजा करते हुए रोता हुआ।", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "Rima LIII छह चतुष्पदियों के रूप में: हर “Volverán” पद का उत्तर एक “Pero aquellas” पद देता है।", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "समांतरता: जो लौटता है (नीला) और जो नहीं लौटेगा (लाल), तीन बार।", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "प्रेम के शब्द"]] },
  meter: { text: "हर पद: तीन endecasílabos और एक heptasílabo, pie quebrado। aguda अंत एक अक्षर और गिना जाता है।", facts: () => [["लंबी पंक्ति", `${M.METER.long}`], ["छोटी पंक्ति", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "á में asonante, सम पंक्तियाँ"]] },
  golondrinas: { text: "अबाबीलें हर वसंत लौट आती हैं; “aquellas”, जो प्रेमियों के नाम जानती थीं, कभी नहीं।", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "परिवेश, जैसा है वैसा देखा गया: यथार्थवादी का विषय।", facts: () => [['method', "अवलोकन, ब्योरा"]] },
  persona: { text: "प्रकृतिवादी का पात्र, उस पर पड़ते दबावों से गढ़ा हुआ।", facts: () => [['free?', "तंग सीमाओं के भीतर"]] },
  fuerzas: { text: "प्रकृतिवाद की शक्तियाँ।", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "रसोई: गीली लकड़ी, तीखा धुआँ, काला पतीला। परिवेश ग़रीबी बयाँ करता है।", facts: () => [['atmósfera', "धुआँ, नमी, अँधेरा"]] },
  ildara: { text: "इल्दारा: जवान, सुंदर, जहाज़ के लिए ख़ुद को बचाती हुई। लाल जुराबें उसका भेद खोल देती हैं।", facts: s => [["जुराबें", `${M.PESOS} pesos “de señal” से`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "एक आँख से अंधी" : "जाने की योजना बनाती हुई"]] },
  clodio: { text: "तियो क्लोदियो: एक विधुर जो किराए की ज़मीन जोतता है और अकेला रह जाने से बेहतर बेटी को अपंग करना समझता है।", facts: () => [["वह कहता है", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "अमेरिका का जहाज़: वह सिर्फ़ स्वस्थ लोगों को ले जाता है।", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "गालीसिया, स्पेन का उत्तर-पश्चिमी कोना: छोटे किराए के खेत और अमेरिका की ओर समुद्र।", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "क्यूबा और अर्जेंटीना जाते प्रवासी जहाज़ों के मार्ग।", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "प्रवासी (एक तस्वीर, गिनती नहीं): गालीसिया की पल्लियों से जाते युवा।", facts: () => [['who', "हट्टे-कट्टे"]] },
  quedada: { text: "इल्दारा रुकी रहती है: कहानी का अंत, एक पूरी पीढ़ी के सामने जो चली गई।", facts: () => [['why', "अलग हुई रेटिना"]] },
  heredia: { text: "पाठ 1, अनिवार्य: “En una tempestad” का आख़िरी पद। लाल: संबोधन और वक्ता का ऊपर उठना।", facts: () => [['device', 'apóstrofe'], ["स्वतंत्रता के रूप में", "ईश्वर से मिलन"]] },
  espronceda: { text: "पाठ 2, सूची में नहीं: “Canción del pirata” की टेक। नीला: पुनरावृत्ति अलंकार।", facts: () => [['device', "anáfora, enumeración"], ["स्वतंत्रता के रूप में", 'rebellion']] },
  tema: { text: "वह विषय जो दोनों पाठ साझा करते हैं, हर एक में एक अलंकार से बना: तुलना ही निबंध है।", facts: () => [['score', `विषय-वस्तु 1–5 + भाषा 1–5 = ${M.EXAM.q4Points}`]] },
};
