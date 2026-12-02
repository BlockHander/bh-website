// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "El siglo XVII", sub: "बैरोक: मोहभंग, चतुराई और Don Quijote",
    body: `
      <p class="lede">1600 के दशकों में स्पेन अब भी दुनिया के सबसे बड़े साम्राज्य पर राज करता था, और जानता था कि उसकी पकड़ ढीली पड़ रही है। उसके लेखकों ने इस जानकारी को ${term('desengaño', "मोहभंग, वह क्षण जब आँखें खुलती हैं")} की कला बना दिया: सुंदरता क्षीण होती है, गौरव ढहता है, और दुनिया एक मंच-सज्जा है जो मृत्यु को छिपाती है।</p>
      <p>चित्र वह साम्राज्य दिखाता है जिससे सदी ने लिखा। दरबार मैड्रिड में था; सेविया भारत का बंदरगाह था, जहाँ से बेड़ा वेराक्रूज़ के लिए रवाना होता और चाँदी लेकर लौटता; Ciudad de México न्यू स्पेन की राजधानी थी, जहाँ सोर ह्वाना इनेस दे ला क्रुस ने एक कॉन्वेंट में लिखा। पैसा बहा, और हारें भी: ${M.DESENGANO_YEARS[0]} में आर्मादा, ${M.DESENGANO_YEARS[1]} में पुर्तगाल और कैटालोनिया के विद्रोह, ${M.DESENGANO_YEARS[2]} में रोक्रोई।</p>
      <p>यही ${term("Barroco", "बारोक")} है, और इसकी दो शैलियाँ हैं। ${term("Culteranismo", 'cultism')}, गोंगोरा का, लैटिन-जैसे शब्दों, ${term('hipérbaton', "उलटा शब्द-क्रम")} और चकाचौंध करने वाली छवियों का ढेर लगाता है। ${term("Conceptismo", 'conceptism')}, केबेदो का, विचारों को शब्द-क्रीड़ा और विरोधाभास में ठूँस देता है। दोनों यूनिट 2 के पुनर्जागरण रूपों (सॉनेट, ${term("carpe diem", "आज का पल जी लो")}) को एक चरम पर ले जाते हैं, और दोनों एक ही सबक पर खत्म होते हैं।</p>
      <p>यूनिट की पाँच ज़रूरी रचनाएँ, उनके प्रकट होने के क्रम में: गोंगोरा का Soneto CLXVI (${yr("Góngora")}); <i>Don Quijote</i> (भाग एक ${M.QUIJOTE.part1}, भाग दो ${M.QUIJOTE.part2}); केबेदो का Salmo XVII (${yr("Quevedo")} में लिखा, ${M.QUEVEDO_PRINTED} में छपा); तिर्सो दे मोलीना का <i>El burlador de Sevilla</i> (${yr("Tirso de Molina")} में छपा); सोर ह्वाना की redondillas “Hombres necios que acusáis” (${yr('Sor Juana')} में छपी)।</p>
      <p>परीक्षा में यह आठ में सबसे बड़ी यूनिट है, और काल के हिसाब से सबसे ज़्यादा पूछी जाने वाली। पाठ-व्याख्या (प्रश्न 1) में आपको बिना बताए किसी अंश का लेखक और काल बताना होता है: इन रचनाओं के लिए “el Barroco” या “el Siglo de Oro”, अपने प्रमाण के रूप में ${term('desengaño', 'disillusion')} और आभास तथा यथार्थ के खेल के साथ।</p>
`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "एक साम्राज्य, और उसकी सदी",
  },
  {
    kicker: "2.C", title: "गार्सिलासो से गोंगोरा तक", sub: "वही carpe diem, आधी सदी ज़्यादा अँधेरा",
    body: `
      <p class="lede">गोंगोरा का Soneto CLXVI यूनिट 2 के गार्सिलासो के Soneto XXIII को फिर से लिखता है। योजना वही है; अंत नहीं। उन्हें अगल-बगल पढ़ना यह देखने का सबसे तेज़ तरीका है कि पुनर्जागरण से बैरोक तक क्या बदलता है।</p>
      ${poem(sonnet(M.GARCILASO), "गार्सिलासो दे ला वेगा, Soneto XXIII (1536 से पहले; 1543 में छपा)")}
      ${poem(sonnet(M.GONGORA), `लुईस दे गोंगोरा, Soneto CLXVI (${yr("Góngora")})`)}
      <p>दोनों ${term('sonetos', 'sonnets')} हैं: चौदह ${term('endecasílabos', "ग्यारह-मात्रा की पंक्तियाँ")} दो ${term('cuartetos', 'quatrains')} और दो ${term('tercetos', 'tercets')} में, चौपाइयों की तुक ABBA ABBA (${term("rima consonante", "पूर्ण तुक")})। दोनों चौपाइयाँ एक युवा स्त्री की सुंदरता पर खर्च करते हैं, पुनर्जागरण के चित्र के रंगों में: गुलाब और लिली, सुनहरे बाल, एक सफ़ेद गर्दन। दोनों पंक्ति 9 पर एक आदेश की ओर मुड़ते हैं: गार्सिलासो का “coged … el dulce fruto”, गोंगोरा का “goza”। यही ${term("carpe diem", "आज का पल जी लो")} है।</p>
      <p>अब अंत। गार्सिलासो का समय एक ऋतु है: बर्फ़ “la hermosa cumbre” को ढँक लेगी, गुलाब मुरझाएगा, लेकिन “por no hacer mudanza en su costumbre”: बदलना प्रकृति की आदत है, और वसंत लौट आता है। गोंगोरा का समय कब्र में खत्म होता है। नायिका और उसके सारे खज़ाने सिर्फ़ चाँदी जैसे बालों और कटे बैंगनी फूल में ही नहीं, बल्कि “en tierra, en humo, en polvo, en sombra, en nada” में बदल जाएँगे। पुनर्जागरण की कविता सुख की सलाह देती है; बैरोक की कविता उसे एक खोपड़ी को घूरते हुए देती है। वह बदलाव, ${term("carpe diem", "आज का पल जी लो")} से ${term("memento mori", "याद रखो कि तुम मरोगे")} तक, बैरोक का ${term('desengaño', 'disillusion')} है।</p>
      <p>परीक्षा इन कविताओं को अक्सर जोड़ी में रखती है। CED हर एक को दूसरे की तुलनात्मक रचना बताता है, केबेदो के Salmo XVII और सोर ह्वाना के “En perseguirme, mundo, ¿qué interesas?” के साथ।</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}
`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "दो सॉनेट, दो अंत",
  },
  {
    kicker: "1.C", title: "गोंगोरा की gradación", sub: "चार मुकाबले जीते गए, और पाँच शब्द शून्य तक",
    body: `
      <p class="lede">गोंगोरा कविता को मुकाबलों के एक समूह के रूप में बनाता है जिन्हें नायिका जीतती है, फिर एक पंक्ति में हर पुरस्कार छीन लेता है। संरचना का अनुसरण करें और आपके पास अर्थ है।</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>चौपाइयाँ चार ${term('mientras', 'while')} उपवाक्य हैं (एक ${term('anáfora', 'anaphora')}: वही शब्द पंक्ति-दर-पंक्ति शुरू में), हर एक एक प्रतियोगिता। उसके बाल सोने को हराते हैं, जो “relumbra en vano”; उसका माथा लिली को; उसका होंठ कार्नेशन से ज़्यादा आँखें खींचता है; उसकी गर्दन चमकते क्रिस्टल पर विजयी होती है। हर तुलना पेत्रार्क-शैली के चित्र का ${term('metáfora', 'metaphor')} है, और हर एक ${term('hipérbole', 'hyperbole')} है।</p>
      <p>पंक्ति 9 उसके शरीर के चार हिस्सों को एक साँस में इकट्ठा करती है, “goza cuello, cabello, labio, y frente”, और पंक्ति 11 चार खज़ानों को, “oro, lilio, clavel, cristal luciente”। वह सूची एक ${term('enumeración', 'enumeration')} है जिसमें मदों के बीच कोई “और” नहीं है (${term('asíndeton', 'asyndeton')}), और वह हर अंग को उसके खज़ाने से उलटे क्रम में जोड़ती है: कविता का ${term('correlación', 'correlation')} अपने ऊपर तह हो जाता है।</p>
      <p>फिर आखिरी पंक्ति, ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”। हर शब्द अपने पहले वाले से कम ठोस है: मिट्टी, धुआँ, धूल, छाया, कुछ नहीं। चित्र इसे छंद के रूप में भी गिनता है: ग्यारह मात्राएँ जब शब्दों के आर-पार स्वर जोड़ दिए जाएँ (${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”), बलाघात अक्षर ${M.LAST_STRESS.join(', ')} पर, इसलिए पंक्ति बराबर चाल से अपने आखिरी शब्द तक उतरती है।</p>
      <p>पहली पंक्तियों का ${term('hipérbaton', 'hyperbaton')} (“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”, जहाँ कर्ता, “oro”, उद्देश्य के बाद आता है) विद्वत्तावादी हस्ताक्षर है। उसका नाम लें और बताएँ कि वह क्या करता है: वह सोने को देर से लाता है, इसलिए सोने के प्रकट होने से पहले ही बाल जीत जाते हैं।</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}
`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "सुंदरता खज़ाने को मात देती है; फिर कुछ नहीं",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "दीवारें, खेत, घर, तलवार: हर एक मृत्यु की याद",
    body: `
      <p class="lede">केबेदो का सॉनेट बाहर से भीतर की ओर एक सैर है, अपने देश की दीवारों से अपने हाथ तक, और हर कदम पर वह वही चीज़ पाता है।</p>
      ${poem(sonnet(M.QUEVEDO), `फ़्रांसिस्को दे केबेदो, Salmo XVII, <i>Heráclito cristiano</i> (${yr("Quevedo")}; <i>El Parnaso español</i> में ${M.QUEVEDO_PRINTED} में छपा)`)}
      <p>संरचना चार जगहों की यात्रा है, हर एक गति या देखने की क्रिया से खुलती है: “Miré los muros”, “Salime al campo”, “Entré en mi casa”, और अंत में उसकी तलवार। मातृभूमि की दीवारें, जो कभी मज़बूत थीं, “desmoronados” (ढहती हुई) हैं। खेत में सूरज पिघली बर्फ़ की धाराओं को पीता है, और झुंड शिकायत करते हैं क्योंकि पहाड़ की परछाइयों ने दिन की रोशनी चुरा ली है। उसके घर में सब “despojos” (खंडहर) है, और उसकी चलने की छड़ी “más corvo y menos fuerte” है। अंत में, उसकी तलवार, “vencida de la edad”।</p>
      <p>CED जिस विषय का नाम लेता है वह ${term("el tiempo y el espacio", "समय और स्थान")} है: ${term("memento mori", "याद रखो कि तुम मरोगे")}। स्थान राष्ट्र से शरीर तक सिकुड़ते हैं, और खंडहरों की ${term('enumeración', 'enumeration')} एक तर्क बन जाती है: अगर दीवारें, ज़मीन, घर और तलवार सब बूढ़े होते हैं, तो इंसान भी। समापन की तिपाई इसे एक सार्वभौमिक नियम में बदल देती है: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”।</p>
      <p>पाठकों ने लंबे समय से पहली पंक्ति में स्पेन का पतन सुना है: “la patria mía” उसकी जन्मभूमि भी है और उसका देश भी, और उसकी दीवारें “de la carrera de la edad cansados” गिरती हैं। वह दोहरा पाठ, स्वयं और साम्राज्य का साथ-साथ बूढ़ा होना, वह बैरोक संदर्भ है जो आप निबंध में लाएँगे। “de anciana habitación era despojos” का ${term('hipérbaton', "उलटा क्रम")} और सूरज के ${term('metáfora', 'metaphor')} “bebía / los arroyos” वे साधन हैं जो CED इसके लिए सूचीबद्ध करता है।</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}
`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "वह जो कुछ देखता है, सब उसे मृत्यु की याद दिलाता है",
  },
  {
    kicker: "1.D", title: "सोर ह्वाना, “Hombres necios que acusáis”", sub: "दोहरे मापदंड के विरुद्ध redondillas",
    body: `
      <p class="lede">सोर ह्वाना इनेस दे ला क्रुस, Ciudad de México में सैन ख़ेरोनिमो संप्रदाय की एक नन और न्यू स्पेन की सबसे महान कवयित्री, बैरोक की चतुराई को उन पुरुषों की ओर मोड़ती हैं जो औरतों को परखते हैं।</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `सोर ह्वाना इनेस दे ला क्रुस, “Hombres necios que acusáis”, <i>Inundación castálida</i> (${yr('Sor Juana')}); ${M.REDONDILLAS} में से पद 1, 8 और 14`)}
      <p>कविता में ${M.REDONDILLAS} ${term('redondillas', "चार आठ-मात्रा की पंक्तियों के पद, तुक abba")} हैं। ${term('octosílabo', "आठ-मात्रा की पंक्ति")} लोक स्पैनिश छंद का मीटर है, और चित्र पहली पंक्ति गिनता है: “Hom-bres-ne-cios-quea-cu-sáis” में “que a” के जुड़ने पर सात ध्वनियाँ हैं, और एक और क्योंकि पंक्ति एक बलाघात वाले अक्षर पर खत्म होती है (${term("verso agudo", "बलाघात पर खत्म होने वाली पंक्ति")}): आठ।</p>
      <p>${term("voz poética", "काव्य-स्वर")} सीधे पुरुषों से बात करता है, ${term('vosotros', "आप सब")} रूप में, और आरोप लगाने वालों पर आरोप लगाता है: वे “la ocasión / de lo mismo que culpáis” हैं। हर पद एक छोटा जाल है। जो स्त्री उन्हें ठुकराए वह “es ingrata” है; जो स्वीकार करे वह “es liviana”, इसलिए “Opinión, ninguna gana”। चित्र का तराज़ू हमेशा उसके विरुद्ध झुकता है, जब तक कविता प्रश्न को पलट नहीं देती।</p>
      <p>CED जिन साधनों को सूचीबद्ध करता है वे हैं ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')} और सबसे बढ़कर ${term('retruécano', "उलटा क्रम, शब्द उलटे क्रम में दोहराए गए")}: “la que peca por la paga / o el que paga por pecar”। शब्दों को उलटने से दोष उलट जाता है। विषय हैं ${term("la construcción del género", "लिंग का निर्माण")}, ${term("el machismo", 'machismo')} और ${term("el sistema patriarcal", "पितृसत्तात्मक व्यवस्था")}; CED कविता को <i>El burlador de Sevilla</i> और हूलिया दे बुर्गोस के साथ जोड़ता है।</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}
`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "वह तराज़ू जो हमेशा उसके विरुद्ध झुकता है",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5: वह पाठक जो योद्धा बन गया", sub: "वीरता-पुस्तकों की पैरोडी",
    body: `
      <p class="lede">सेर्वान्तेस पहले आधुनिक उपन्यास की शुरुआत पढ़ने से बर्बाद हुए एक आदमी से करते हैं। मज़ाक ${term("libros de caballerías", "वीरता की पुस्तकें")}, 1500 के दशकों की बेस्टसेलर, पर निशाना साधता है, और वह उससे कहीं ज़्यादा बन जाता है।</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `मिगेल दे सेर्वान्तेस, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1 (${M.QUIJOTE.part1})`)}
      <p>${term('hidalgo', "छोटा कुलीन")} गरीब है (उसके भोजन में उसकी ज़्यादातर आय खप जाती है), लगभग ${M.QUIJOTE.age} साल का, और खाली। वह किताबें खरीदने के लिए खेत बेचता है, तब तक पढ़ता है जब तक उसका दिमाग सूख नहीं जाता, और ${term("caballero andante", 'knight-errant')} बनने का फ़ैसला करता है। वह अपने परदादा का कवच माँजता है, गत्ते से एक टोप-जाली बनाता है, अपनी टट्टू का नाम रोसीनांते रखने में ${M.RENAME[0].days} दिन और खुद का नाम “don Quijote de la Mancha” रखने में ${M.RENAME[1].days} दिन लेता है, और एक किसान की लड़की अल्दोन्सा लोरेंसो को अपनी नायिका दुलसिनेया देल तोबोसो चुनता है।</p>
      <p>अध्याय 2–5 उसे बाहर भेजते हैं। एक सराय किला बन जाती है, वेश्याएँ महिलाएँ बन जाती हैं, और सराय-मालिक एक नकली समारोह में उसे योद्धा की उपाधि देता है (अध्याय 3)। वह लड़के आंद्रेस को “छुड़ाता” है, जिसे उसके जाते ही और बुरी तरह पीटा जाता है (अध्याय 4), और खुद एक व्यापारी का खच्चर-चालक उसे पीटता है और वह एक पड़ोसी के गधे पर लादकर घर लाया जाता है, गाथागीत सुनाते हुए (अध्याय 5)।</p>
      <p>CED के शब्द हैं ${term('parodia', 'parody')} और ${term('sátira', 'satire')} (वीरता की शैली जिसकी नकल मज़ाक उड़ाने के लिए की जाती है: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')} (Amadís de Gaula, तुलनात्मक रचना, हर जगह है), और ${term('antihéroe', 'anti-hero')}। यहाँ तक कि सूत्रधार भी पहली पंक्ति से फिसलनदार है: उसे गाँव का नाम याद नहीं आएगा, और नायक का असली नाम Quijada, Quesada या Quejana है, “que en esto hay alguna diferencia en los autores”।</p>
`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "किताबें अंदर, एक योद्धा बाहर",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8: पवनचक्कियाँ", sub: "एक मैदान, देखने के दो तरीके",
    body: `
      <p class="lede">स्पैनिश साहित्य का सबसे मशहूर दृश्य इस बारे में बहस है कि वहाँ क्या है।</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote ${M.MILLS.seen} “desaforados gigantes” देखता है जिनकी बाँहें “de casi dos leguas” हैं; सांचो, उसका नया सेवक, पवनचक्कियाँ देखता है। संवाद दोनों ${term('perspectivas', "दृष्टिकोण")} अगल-बगल रखता है, और सूत्रधार पाठक को दोनों देखने देता है: हवा एक पंख घुमाती है, भाला टूट जाता है, योद्धा “muy maltrecho por el campo” लुढ़कता है।</p>
      <p>गिरने के बाद क्या होता है, देखें। Don Quijote अपना दर्शन नहीं छोड़ता; वह प्रमाण को समझाकर टाल देता है। जादूगर फ्रेस्तोन, जिसने उसका पुस्तकालय चुराया, “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”। यथार्थ को उसके दिमाग की किताब के हिसाब से झुकना पड़ता है। यही उपन्यास का महान विषय है, ${term("la construcción de la realidad", "यथार्थ का निर्माण")}, और यही कारण है कि <i>Don Quijote</i> बैरोक का है: आभास और यथार्थ, ${term('engaño', 'deception')} और ${term('desengaño', 'disillusion')}।</p>
      <p>सांचो ${term('contrapunto', 'counterpoint')} है: व्यावहारिक, भूखा, एक किसान जो कहावतों में बोलता है। उपन्यास के दौरान दोनों थोड़ी जगह बदलते हैं (आलोचकों का “quijotización de Sancho” और “sanchificación de don Quijote”), लेकिन यहाँ अंतर साफ़ है, और हास्य उसी पर टिका है।</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}
`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "पवनचक्कियाँ या दैत्य",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9: सीदे आमेते बेनेंख़ेली", sub: "मेटाफ़िक्शन: यह कहानी कौन सुना रहा है?",
    body: `
      <p class="lede">अध्याय 8 बीच वार में खत्म होता है: don Quijote और एक बिस्काया का सेवक, तलवारें उठी हुई, और सूत्रधार रुक जाता है क्योंकि उसका स्रोत खत्म हो जाता है। अध्याय 9 बताता है कि बाकी कैसे मिला।</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>एक “दूसरा लेखक” कागज़ात “${M.PRICE.paper}” में खरीदता है (जो, वह मानता है, “${M.PRICE.worth}” के लायक हैं), उन्हें अनूदित करने के लिए एक ${term('morisco', "ईसाई बनाया गया मूर")} “${M.PRICE.fee}” में ढूँढता है, और उनका शीर्षक जान लेता है: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>। यहाँ से उपन्यास माना जाता है कि एक अरब इतिहासकार के वृत्तांत का अनुवाद है, और सूत्रधार चेताता है कि अरब “muy propios … ser mentirosos” होते हैं।</p>
      <p>चित्र में ढाँचे गिनें: पाठक; दूसरा लेखक; अनुवादक; सीदे आमेते; और तभी कहानी। यही ${term('metaficción', 'metafiction')} है: वह कथा जो आपको दिखाती है कि वह कैसे बनी, और इसीलिए याद दिलाती है कि वह बनाई गई है। हर ढाँचा एक संभावित ${term("narrador no fidedigno", "अविश्वसनीय सूत्रधार")} है, और वीरता-रोमांसों पर मज़ाक, जो खुद को मिली हुई पांडुलिपियाँ बताते थे, एक असली प्रश्न बन जाता है कि सच बताने के लिए किस पर भरोसा किया जा सकता है।</p>
      <p>सांस्कृतिक संदर्भ भी मायने रखता है। 1605 में तोलेदो में, अरबी कागज़ात का रद्दी में बिकना और एक morisco अनुवादक रोज़मर्रा की चीज़ें थीं; moriscos को 1609–1614 में स्पेन से निकाल दिया गया। सेर्वान्तेस स्पेन की महान किताब के लेखक को एक मूर बनाते हैं, एक चुनाव जिस पर आलोचक आज भी बहस करते हैं (${term("las sociedades en contacto", "संपर्क में समाज")})।</p>
`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "ढाँचों के भीतर ढाँचे",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74: अलोन्सो किखानो एल बुएनो", sub: "पागल स्वस्थ होकर मरता है",
    body: `
      <p class="lede">भाग दो (${M.QUIJOTE.part2}) का आखिरी अध्याय योद्धा को मरने के लिए घर लाता है, और उसे उसका नाम लौटा देता है।</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>बुखार के बाद वह “libre y claro” जागता है और वीरता की पुस्तकों को कोसता है; उसका एकमात्र पछतावा है “que este desengaño ha llegado tan tarde”। उसके दोस्त सोचते हैं कि यह कोई नया पागलपन है। सांसोन कारास्को, जिसने उसे घर लाने के लिए हराया था, उससे चरवाहा बनने की विनती करता है; सांचो उससे उठकर फिर रोमांच पर चलने की विनती करता है। वह वसीयत करता है, पाप-स्वीकार करता है और “tan sosegadamente y tan cristiano” मर जाता है।</p>
      <p>यह पूरी सदी का ${term('desengaño', 'disillusion')} एक पात्र में है, और सेर्वान्तेस इसे सिर्फ़ सुखद नहीं बनाते। विवेक की कीमत उसे उसकी जान और उसकी कहानी से चुकानी पड़ती है, और सांसोन की समाधि-पंक्ति पागलपन की प्रशंसा करती है: वह “morir cuerdo y vivir loco” में सफल रहा। अंत एक प्रतिद्वंद्वी को भी उत्तर देता है: 1614 में अवेयानेदा नाम से लिखने वाले एक लेखक ने नकली दूसरा भाग छापा था, इसलिए पादरी नोटरी से मृत्यु प्रमाणित करवाता है, ताकि कोई और लेखक don Quijote को “resucitar” न कर सके। सीदे आमेते अपनी कलम टाँग देता है: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”।</p>
      <p>CED के विषय: ${term("la dualidad del ser", "अस्तित्व की द्वैतता")} (don Quijote और Alonso Quijano), ${term("la imagen pública y la imagen privada", "सार्वजनिक और निजी छवि")}, और ${term("el ser y la creación literaria", "अस्तित्व और साहित्यिक रचना")}: पात्र इसलिए है क्योंकि उसे लिखा गया, और उसका लेखक उस पर दावा करता है।</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}
`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote, Alonso Quijano बन जाता है",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "दोन ख्वान, सम्मान, और एक पत्थर का अतिथि",
    body: `
      <p class="lede">तिर्सो दे मोलीना (साधु गब्रिएल तेयेस) ने यूरोप को दोन ख्वान का पात्र दिया। नाटक ${M.BURLADOR.printed} में छपा; इसके लेखक पर अब भी बहस है, लेकिन CED और परीक्षा तिर्सो का नाम लेते हैं।</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "तिर्सो दे मोलीना, <i>El burlador de Sevilla y convidado de piedra</i>, jornada II (don Juan)")}
      <p>यह तीन ${term('jornadas', 'acts')} में एक ${term('comedia', "स्वर्ण युग का नाटक")} है, ऐसे छंद में जो दृश्य के साथ रूप बदलता है (${term('polimetría', "कई छंद")}: ${term('redondillas', "आठ-मात्रा की चौपाइयाँ")}, ${term('romance', "गाथागीत छंद")})। यह ${term("in medias res", "कार्रवाई के बीच में")} शुरू होता है, नेपल्स के एक अँधेरे महल में, जहाँ दोन ख्वान ने अभी-अभी duquesa इसाबेला को उसका मंगेतर बनकर धोखा दिया है। फिर आते हैं तारागोना के समुद्र तट पर तिस्बेया, सेविया में doña Ana de Ulloa (वह उसके पिता, comendador don Gonzalo, को मार देता है), और दोस एरमानास में अपनी शादी की रात अमिंता। हर ${term('burla', "चाल, छल से बहकाना")} शादी का वादा या चुराई हुई पहचान है।</p>
      <p>हर चेतावनी को वही उत्तर मिलता है, नाटक का ${term('estribillo', 'refrain')}: “¿Tan largo me lo fiáis?”, “आप मुझे इतना लंबा उधार देते हैं”, यानी मृत्यु और न्याय दूर हैं; वह बाद में पश्चाताप कर सकता है। उसका सेवक कातालिनोन, ${term('gracioso', "हास्य-सेवक")}, उसे ${term('apartes', 'asides')} में चेताता है। अंत टेक का उत्तर देता है। दोन ख्वान don Gonzalo की कब्र पर बनी मूर्ति का मज़ाक उड़ाता है और उसे रात्रिभोज का न्योता देता है; वह आती है, और उसे वापस न्योता देती है। गिरजे में गायक टेक को उसके विरुद्ध मोड़ देते हैं (“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), मूर्ति उसका हाथ पकड़ती है, वह जलता है, और पाप-स्वीकार के लिए पादरी की उसकी विनती ठुकरा दी जाती है: “Ésta es justicia de Dios, / quien tal hace, que tal pague”।</p>
      <p>संदर्भ प्रति-सुधार वाला स्पेन है: सम्मान, सामाजिक दर्जा, और यह सिद्धांत कि पश्चाताप को हमेशा के लिए टाला नहीं जा सकता। CED के विषय हैं ${term("la construcción del género", 'gender')}, ${term("el machismo", 'machismo')} और ${term("el carpe diem y el memento mori", "आज का पल जी लो और मृत्यु को याद रखो")}; इसके शब्दों में शामिल हैं ${term("falla trágica", "दुखद दोष")}, ${term('acotaciones', "मंच-निर्देश")}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')} और ${term('ironía', 'irony')}।</p>
`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "चार burlas, फिर पत्थर का अतिथि",
  },
  {
    kicker: "5.B", title: "परीक्षा में: एक अकेले पाठ का विश्लेषण", sub: "काल, संदर्भ, साधन, और एक थीसिस जो उन्हें जोड़ती है",
    body: `
      <p class="lede">प्रश्न 3 आपको एक ज़रूरी रचना का अंश और ${M.EXAM.q3min} मिनट देता है। यह परीक्षा का ${M.EXAM.q3pct}% है: ${M.EXAM.q3pts} अंक, आधे सामग्री के लिए और आधे भाषा के लिए, और आप इसे स्पैनिश में लिखते हैं।</p>
      <p>प्रश्न का एक तय रूप है: <i>analiza cómo el texto representa las características de</i> [एक काल, आंदोलन या विधा] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [एक जगह और समय]। <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> हर बार तीन चीज़ें: एक विशेषता, एक संदर्भ, और वे साधन जो उन्हें ढोते हैं। चित्र केबेदो के सॉनेट के पाठ से हर एक को इकट्ठा करता है और उन्हें एक थीसिस के नीचे जोड़ता है।</p>
      <p>बैरोक पाठ के लिए, विशेषताएँ हैं ${term('desengaño', 'disillusion')}, ${term("memento mori", "याद रखो कि तुम मरोगे")}, आभास और यथार्थ का विरोध, और ${term('conceptismo', 'conceptism')} की चतुराई या ${term('culteranismo', 'cultism')} की सजावट। संदर्भ स्पेन की सत्रहवीं सदी है: एक ढलता साम्राज्य, प्रति-सुधार, एक सम्मान-संहिता। साधन वे हैं जिन्हें आप उद्धृत कर सकते हैं: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}।</p>
      <p>सामग्री का शीर्ष अंक (5) माँगता है कि आप <i>समझाएँ</i> कि पाठ काल और संदर्भ दोनों को कैसे दर्शाता है, सोच-समझकर चुने प्रमाण और एक थीसिस के साथ; 4 दोनों की चर्चा करता है पर एक को कमज़ोर ढंग से; 3 ज़्यादातर वर्णन है। कथानक के सार पर कम अंक मिलते हैं। किसी साधन का नाम लेकर उसे न समझाने पर उससे थोड़ा ही ज़्यादा मिलता है।</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}
`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "विशेषता, संदर्भ, साधन: एक थीसिस",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "हैब्सबर्गों के अधीन स्पेन: मैड्रिड का दरबार, सेविया का बंदरगाह, चार महाद्वीपों पर फैला एक साम्राज्य।", facts: () => [['court', "मैड्रिड"], ["भारत का बंदरगाह", "Sevilla"]] },
  nueva: { text: "न्यू स्पेन की वाइसरॉयल्टी, जिसका शासन Ciudad de México से चलता था, जहाँ सोर ह्वाना ने लिखा।", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "भारत का बेड़ा: सेविया से वेराक्रूज़, चाँदी घर लौटती हुई। मार्ग एक रेखाचित्र है।", facts: () => [['from', "Sevilla"], ['to', "वेराक्रूज़"]] },
  places: { text: "जहाँ यूनिट की रचनाएँ लिखी गईं और जहाँ उनकी पृष्ठभूमि है।", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "सदी की समय-रेखा पर यूनिट की रचनाएँ।", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "गार्सिलासो का Soneto XXIII, पुनर्जागरण का carpe diem: नीला आदेश को चिह्नित करता है, “coged … el dulce fruto”।", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "प्रकृति का चक्र"]] },
  gongorasonnet: { text: "गोंगोरा का Soneto CLXVI, बैरोक का उत्तर: लाल “goza” और आखिरी पंक्ति को चिह्नित करता है।", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "चौपाइयों की तुकें, दोनों में ABBA ABBA: rima consonante, बलाघात के बाद की हर ध्वनि दोहराई गई।", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "एक चित्र में अंतर: गार्सिलासो की बर्फ़ पिघल जाएगी; गोंगोरा की सुंदरता बढ़ती है और फिर कुछ नहीं रहती।", facts: () => [["Garcilaso", "बदलना प्रकृति का रिवाज़ है"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "नायिका की चार सुंदरताएँ, हर एक चौपाई की एक पंक्ति में अपना मुकाबला जीतती हुई।", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "चार खज़ाने जिन्हें वह मात देती है, पेत्रार्क-शैली के चित्र के बँधे-बँधाए रूपक।", facts: () => [["पंक्ति 11", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "आखिरी पंक्ति की gradación: हर शब्द अपने पहले वाले से कम ठोस।", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "उसकी सुंदरता, पूरी"]]; } },
  endecasilabo: { text: "आखिरी पंक्ति गिनी हुई: ग्यारह मात्राएँ जब शब्दों के आर-पार स्वर जुड़ते हैं (sinalefa), सम मात्राओं पर बलाघात।", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "सॉनेट; लाल हर पड़ाव की पंक्ति को चिह्नित करता है जैसे वक्ता वहाँ पहुँचता है।", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "मातृभूमि की दीवारें: “si un tiempo fuertes, ya desmoronados”। पाठक उनमें स्पेन का पतन सुनते हैं।", facts: () => [['station', "4 में से 1"]] },
  campo: { text: "खेत: सूरज पिघली धाराओं को पीता है, और पहाड़ की परछाइयाँ रोशनी चुराती हैं।", facts: () => [['station', "4 में से 2"]] },
  casa: { text: "घर, खंडहर में, और छड़ी जो अपने मालिक के साथ झुकती है।", facts: () => [['station', "4 में से 3"]] },
  espada: { text: "तलवार, “vencida de la edad”: सैनिक का हथियार भी हार मान लेता है।", facts: () => [['station', "4 में से 4"]] },
  speaker: { text: "कवि की आवाज़ भीतर की ओर चलती है, देश से अपने ही शरीर तक।", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "हर पड़ाव जो जोड़ता है, उसका सार: “recuerdo de la muerte”, यानी मृत्यु का स्मरण (memento mori)।", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "पंक्ति 1 की गिनती: सात ध्वनियाँ (“que a” सिनालेफ़ा से जुड़ते हैं), और एक अधिक क्योंकि पंक्ति बलाघात वाले अक्षर पर समाप्त होती है (verso agudo)।", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "दोहरा मापदंड एक तराज़ू की तरह: वह जो भी करे, पलड़ा उसके विरुद्ध झुकता है, जब तक सोर ख़ुआना के प्रश्न उसे पलट नहीं देते।", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "“hombres necios”, जिन्हें vosotros कहकर संबोधित किया गया है: वे उसी के कारण हैं जिसका वे दोष देते हैं।", facts: () => [["उनका दोष", "“sois la ocasión”"]] },
  mujer: { text: "वह स्त्री जिसे वे परखते हैं: “Opinión, ninguna gana”.", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "ला मांचा के एक अनाम गाँव में हिडाल्गो का घर।", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "शौर्य-कथाओं की वे किताबें जिन्हें ख़रीदने के लिए उसने खेत बेच दिए; लाल किताबें अमादिस और फ़ेलिसियानो दे सिल्वा की हैं।", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "अलोंसो किहानो (या किहादा, केसादा, केहाना), जो अपना नाम बदलकर दोन किखोते दे ला मांचा रख लेता है।", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "हिडाल्गो, पढ़ते हुए"]] },
  armas: { text: "परदादा का कवच, गत्ते का मुख-आवरण, एक भाला और वह घोड़ी जिसका नाम वह रोसिनान्ते रखता है।", facts: () => M.RENAME.map(r => [r.to, `नाम रखने में ${r.days} दिन`]) },
  llanura: { text: "वह मैदान जहाँ दोन किखोते और सान्चो को पवनचक्कियाँ मिलती हैं।", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "चक्कियाँ एक ही, पढ़ने के दो ढंग: शूरवीर के लिए दैत्य, सेवक के लिए पवनचक्कियाँ।", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "दोन किखोते पहली चक्की पर धावा बोलता है; एक पंख उसका भाला तोड़ देता है और उसे उछाल फेंकता है।", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "ज़मीन पर" : 'charging']] },
  sancho: { text: "सान्चो पान्सा अपने गधे पर: वह वही देखता है जो वास्तव में वहाँ है।", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "आपके और कहानी के बीच के चौखटे: दूसरा लेखक, अनुवादक, सिदे आमेते, फिर स्वयं कहानी।", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "पाठक, हर चौखटे के बाहर, जिससे सबका न्याय करने को कहा गया है।", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "दोन किखोते और बिस्कायावासी, अध्याय 8 के अंत से तलवारें ताने हुए।", facts: () => [['resumed', "अध्याय 9"]] },
  lecho: { text: "II.74 में मृत्युशय्या।", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "शूरवीर धुँधला पड़ता है और साधारण आदमी लौट आता है: “yo fui loco, y ya soy cuerdo”.", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "भतीजी, गृहिणी, सान्चो, पादरी, सान्सोन कार्रास्को और नाई।", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "सिदे आमेते अपनी क़लम टाँग देता है ताकि कोई झूठा इतिहासकार उसे उतार न सके।", facts: () => [['against', "आवेयानेदा का नक़ली दूसरा भाग (1614)"]] },
  escenario: { text: `${M.BURLADOR.acts} jornadas की एक comedia, जो ${M.BURLADOR.printed} में छपी।`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "दोन ख़ुआन जिन चार स्त्रियों को धोखा देता है, नाटक के क्रम में।", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "दोन ख़ुआन तेनोरियो: छल एक सुख की तरह, पश्चात्ताप सदा टलता हुआ।", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "दोन गोन्सालो दे उलोआ की मूर्ति, पत्थर का अतिथि, जो दैवी न्याय लेकर आता है।", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "गिरजे में भोज, जहाँ उसके विरुद्ध टेक गाई जाती है।", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "वह पाठ जिसका निबंध विश्लेषण करता है; लाल रंग उन पंक्तियों को दिखाता है जिन्हें प्रमाण के रूप में उद्धृत किया गया है।", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "उस काल, आंदोलन या विधा की एक विशेषता।", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "प्रश्न में बताया गया ऐतिहासिक, सामाजिक या सांस्कृतिक संदर्भ।", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "वे साहित्यिक युक्तियाँ जो विशेषता और संदर्भ को आगे बढ़ाती हैं।", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "वह थीसिस जो तीनों को जोड़ती है, जैसा कि सर्वोच्च अंक के लिए चाहिए।", facts: () => [['scored', `${M.EXAM.q3pts} अंक: विषयवस्तु 5, भाषा 5`]] },
};
