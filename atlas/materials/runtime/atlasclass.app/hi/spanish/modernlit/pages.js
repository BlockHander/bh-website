// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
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
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ["Es con voz de la Biblia, o verso de Walt Whitman,", "que habría que llegar hasta ti, Cazador!", "Primitivo y moderno, sencillo y complicado,", "con un algo de Washington y cuatro de Nemrod!", "Eres los Estados Unidos,", "eres el futuro invasor", "de la América ingenua que tiene sangre indígena,", "que aun reza a Jesucristo y aun habla en español."];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', "El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país."]];

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "La Generación del 98 y el Modernismo", sub: "एक खोया हुआ साम्राज्य, अक्षरों का एक नया महाद्वीप",
    body: `
      <p class="lede">${M.WAR.start} में स्पेन अमेरिका से एक छोटा युद्ध हार गया और उसके साथ अपने साम्राज्य का आख़िरी हिस्सा भी खो बैठा: पेरिस की संधि से उसने ${M.WAR.lost.join(', ')} छोड़ दिए। स्पेनवासी इसे बस “el Desastre” कहते थे।</p>
      <p>अटलांटिक के दोनों ओर के लेखकों ने उसी साल जवाब दिया। स्पेन में आगे चलकर ${es("Generación del 98")} कहलाया समूह भीतर की ओर मुड़ा और पूछने लगा कि स्पेन क्या है, वह किस पर विश्वास करता है और उसके पास क्या बचा है। स्पेनिश अमेरिका में, जहाँ ${es("Modernismo")} नाम की एक नई कविता एक दशक पहले शुरू हो चुकी थी, लेखकों ने पूछा कि उनका अपना अमेरिका क्या है और उत्तर की उभरती ताकत से उसे क्या लेना-देना है, या उससे क्या ख़तरा है।</p>
      <p>आकृति इकाई का नक़्शा दिखाती है: नीले रंग में स्पेन; लाल रंग में क्यूबा और प्यूर्टो रिको, जो ${M.WAR.treaty} में खो गए (फ़िलीपींस और गुआम इस नक़्शे से बाहर हैं); और वे जगहें जहाँ से इसकी पाँच अनिवार्य रचनाएँ आती हैं। होसे मार्ती ने क्यूबा में और न्यूयॉर्क में निर्वासन के दौरान लिखा; रुबेन दारीओ का जन्म निकारागुआ में हुआ; आंतोनियो मचादो और मिगेल दे उनामुनो ने कास्तिल में लिखा; उरुग्वे में जन्मे ओरासियो किरोगा ने अपनी कहानियाँ अर्जेंटीना के मिसियोनेस के जंगल में रचीं।</p>
      <p>अनिवार्य पाठ ये हैं: मार्ती का निबंध “Nuestra América” (${W.marti.y}), दारीओ की कविता “A Roosevelt” (${W.roosevelt.y}), मचादो की कविता “He andado muchos caminos” (${W.machado.y}), किरोगा की कहानी “El hijo” (${W.quiroga.y}) और उनामुनो का लघु उपन्यास <i>San Manuel Bueno, mártir</i> (${W.unamuno.y})। CED इस इकाई को लगभग ${M.PERIODS[0]}–${M.PERIODS[1]} कक्षा-काल देता है।</p>
      <p>हर इकाई की तरह, पाठ्यक्रम हर रचना से पाँच बातें माँगता है: उसके विषय, उसके साहित्यिक उपकरण और उनका प्रभाव, उसकी विधा, वह अपने काल या आंदोलन को कैसे दर्शाती है, और उसे गढ़ने वाले संदर्भ। परीक्षा के ${M.EXAM.mcq} बहुविकल्पीय प्रश्न (उनमें से ${M.EXAM.listen} ऑडियो पर) और ${M.EXAM.frq} मुक्त-उत्तर प्रश्न इन पाँचों को स्पेनिश में परखते हैं।</p>
      `,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "1898 का वर्ष और इस इकाई के लेखक",
  },
  {
    kicker: "2.C", title: "दो आंदोलन", sub: "अमेरिका महाद्वीपों में Modernismo, स्पेन में Generación del 98",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "Modernismo और Generación del 98, 1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "होसे मार्ती, 1891: दैत्य के आने से पहले ख़ुद को पहचानो",
    body: `
      <p class="lede">“Nuestra América” एक निबंध (${es('ensayo')}) है, जो जनवरी ${W.marti.y} में न्यूयॉर्क और मेक्सिको सिटी में छपा। इसे होसे मार्ती ने लिखा, जो निर्वासित क्यूबाई कवि थे और 1895 में क्यूबा की आज़ादी के लिए लड़ते हुए मरने वाले थे। इसका तर्क: स्पेनिश अमेरिका के नए गणराज्यों को अपने लोगों को जानना चाहिए और उसी ज्ञान से शासन करना चाहिए, आयातित नमूनों से नहीं, और एक ताकतवर पड़ोसी के सामने एकजुट होना चाहिए जो उन्हें नहीं जानता।</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "José Martí, “Nuestra América” (1891)")}
      <p>निबंध ${es('metáforas')} (रूपकों) के सहारे तर्क करता है। बिखरा हुआ “pueblo de hojas”, जो हर हवा के रहमो-करम पर है, पंक्ति में खड़े पेड़ बनना चाहिए: एकता बचाव के रूप में। “gigante de las siete leguas”, यानी परीकथा के उन जूतों वाला दैत्य जो एक कदम में सात कोस नापते हैं, संयुक्त राज्य अमेरिका है, जिसकी महत्त्वाकांक्षाओं को मार्ती ने वॉशिंगटन में पैन-अमेरिकी सम्मेलन (1889–90) में देखा था। घर में ख़तरा एक ${es('tigre')} है जो “detrás de cada árbol” घात लगाए बैठा है: औपनिवेशिक अतीत जो गणराज्यों के भीतर जीवित है (“La colonia continuó viviendo en la república”)।</p>
      <p>इलाज आत्म-ज्ञान है। “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” दुनिया को कलम की तरह जोड़ा जा सकता है, “pero el tronco ha de ser el de nuestras repúblicas”। खट्टी शराब भी गर्व की बात है: “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>इस रचना के CED शब्द: ${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}। विषय: ${es("las sociedades en contacto")}; ${es("el imperialismo")}; ${es("el nacionalismo y el regionalismo")}। उन विरोधाभासों पर ध्यान दीजिए जो तर्क को आगे ले जाते हैं: “el libro importado” बनाम “el hombre natural”, “la falsa erudición” बनाम “la naturaleza”।</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}
      `,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "पेड़ पंक्ति में खड़े होते हैं",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "रुबेन दारीओ, 1904: शिकारी को संबोधन",
    body: `
      <p class="lede">दारीओ ने “A Roosevelt” ${M.POEM_YEAR} में लिखी, यानी उसके एक साल बाद जब अमेरिका ने अपनी नहर बनाने के लिए पनामा के कोलंबिया से अलग होने का समर्थन किया, और इसे <i>Cantos de vida y esperanza</i> (${M.BOOK_YEAR}) में छापा। यह राजनीति की ओर मुड़ी हुई ${es("Modernismo")} है।</p>
      ${poem(ROOSEVELT, "Rubén Darío, “A Roosevelt”, <i>Cantos de vida y esperanza</i> (1905), पंक्तियाँ 1–8")}
      <p>पूरी कविता एक ${es('apóstrofe')} (संबोधन) है: काव्य-स्वर सीधे थियोडोर रूज़वेल्ट से बोलता है, “Cazador”, यानी बड़े शिकार के शिकारी से। वह उसका चित्र ${es('antítesis')} और ${es('paradojas')} से बनाता है: “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod” (बाइबिल का शिकारी-राजा)। वह “la América ingenua” का “el futuro invasor” है।</p>
      <p>फिर कविता एक शब्द “No.” पर और “Mas” पर मुड़ती है, “la América nuestra” से जवाब देने के लिए: उन सब चीज़ों की लंबी ${es('enumeración')} जो उसके पास है और अमेरिका के पास नहीं, कवि-राजा नेत्सअवालकोयोत्ल और मोक्तेसुमा से लेकर “la América católica, la América española” तक। बिंब पौराणिक और ऐंद्रिक हैं (“vive de luz, de fuego, de perfume, de amor”), और एंडीज़ एक शरीर बन जाता है जिसकी “vértebras enormes” तब काँपती हैं जब अमेरिका हिलता है (${es('prosopopeya')}, मानवीकरण)। स्टैच्यू ऑफ़ लिबर्टी “levanta su antorcha en Nueva York”, और “el camino de la fácil conquista” को रोशन करती है: स्वतंत्रता एक व्यंग्यात्मक ${es('símbolo')} के रूप में।</p>
      <p>आख़िरी पंक्ति चोट करती है: “Y, pues contáis con todo, falta una cosa: Dios!” आकृति दोनों हिस्सों को ऊपर-नीचे रखती है, अमेरिका नीले में और “la América nuestra” लाल में, और नीले ढेर पर एक ख़ाली जगह के साथ।</p>
      <p>रूप: ज़्यादातर ${es('alejandrinos')} (14 अक्षर, 7 + 7) छोटी पंक्तियों के साथ मिला हुआ, व्हिटमैन जैसी एक मुक्त गति जिसे CED ${es("verso libre")} के रूप में सूचीबद्ध करता है। विषय: ${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}।</p>
      `,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "दो अमेरिका, एक के ऊपर एक",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "आंतोनियो मचादो: वह पथिक जिसने दो तरह के लोग देखे हैं",
    body: `
      <p class="lede">आंतोनियो मचादो (सेविया, 1875 – कोलिउर, 1939) ने इस कविता को <i>Soledades. Galerías. Otros poemas</i> (${W.machado.y}) में संकलित किया, जो उनकी पहली किताब <i>Soledades</i> (1903) का विस्तृत रूप है। इसका वक्ता एक यात्री है जिसने दुनिया देखी है और लोगों को दो तरह में बाँटता है।</p>
      ${''}${poem(M.MACHADO, "Antonio Machado, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>रूप पुरानी गाथा-कविता का है: ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')}, जिसमें सम पंक्तियों में ${M.ASSONANCE} में ${es("rima asonante")} है (veredas, riberas, tristezas, negra…)। आकृति पहली पंक्ति गिनती है: “He‿an-da-do-mu-chos-ca-mi-nos”, आठ अक्षर जब “He andado” को ${es('sinalefa')} से जोड़ा जाए, और आख़िरी बलाघात सातवें पर।</p>
      <p>शुरुआत ${es('hipérbole')} (अतिशयोक्ति) है: “cien mares”, “cien riberas”। फिर दो तरह के लोग। बुरे लोग घमंडी और उदास हैं, “borrachos de sombra negra” (एक ${es('metáfora')}: शराब से नहीं, अँधेरे से मदहोश), और “pedantones al paño”, छिपकर देखने वाले जो “miran, callan y piensan / que saben”। उनका फ़ैसला पन्ने पर अकेले खड़े दो पंक्तियों के पद में है: “Mala gente que camina / y va apestando la tierra…”</p>
      <p>अच्छे लोग “danzan o juegan”, “sus cuatro palmos de tierra” पर काम करते हैं, जहाँ शराब है वहाँ शराब पीते हैं और जहाँ नहीं है वहाँ “agua fresca”, और अंत में “descansan bajo la tierra”। “Tierra” तीन पदों को बंद करता है: वह टुकड़ा जिस पर वे काम करते हैं, वह धरती जिसे बुरे लोग गंदा करते हैं, और क़ब्र। सरल लोग समय और मृत्यु के साथ तालमेल में जीते हैं; यही कविता की शांत नैतिकता है, और 98 के उस स्पेन की एक ${es('símbolo')} जिसे पीढ़ी अपने गाँवों में पाने की आशा रखती थी।</p>
      <p>CED शब्द: ${es("hipérbole, alusión, imagen, símbolo, metáfora")}। विषय: ${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}।</p>
      `,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "octosílabo और रास्ता",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "मिगेल दे उनामुनो, 1931: वह पादरी जो विश्वास नहीं कर सका",
    body: `
      <p class="lede">उनामुनो (बिलबाओ, 1864 – सालामांका, 1936), सालामांका विश्वविद्यालय के रेक्टर, ने यह लघु उपन्यास 1930 में लिखा और ${W.unamuno.y} में छापा। यह Generación del 98 की संदेह पर महान किताब है। (यह अमेरिका में अब भी कॉपीराइट में है, इसलिए यह पृष्ठ इसे उद्धृत करने के बजाय इसका वर्णन करता है।)</p>
      <p><b>ढाँचा।</b> कथावाचक ${es("Ángela Carballino")} है, जो सालों बाद वालवेर्दे दे लूसेरना गाँव के पल्ली पादरी दोन मनुएल की अपनी स्मृति-कथा लिखती है। एक छोटे उपसंहार में दूसरी आवाज़, जो ख़ुद को लेखक कहती है, कहती है कि पांडुलिपि उसके हाथ आई और उसने उसे जैसी थी वैसी छाप दिया। यह ढाँचा ${es('metaficción')} (मेटाफ़िक्शन) है: उपन्यास ख़ुद को लिखे जाते और आगे दिए जाते दिखाता है, और पाठक से पूछता है कि किसी संत की कहानी पर कितना भरोसा किया जा सकता है (${es("narrador fidedigno o no fidedigno")})।</p>
      <p><b>रहस्य।</b> दोन मनुएल को संत की तरह प्यार किया जाता है: वह काम करता है, सांत्वना देता है, झगड़े सुलझाता है। पर जब पूरा गाँव धर्म-सूत्र दोहराता है, तो “creo en la resurrección de la carne y la vida perdurable” पर उसकी आवाज़ थम जाती है। आंखेला का भाई लासारो, जो अमेरिका से संशयी होकर लौटा है, कारण जान लेता है: दोन मनुएल को अनंत जीवन पर विश्वास नहीं, फिर भी वह लोगों की आस्था को जीवित रखता है क्योंकि उसे लगता है कि इससे उनका जीवन सहने लायक़ बनता है। वह उस झूठ का एक ${es('mártir')} है।</p>
      <p><b>परिवेश एक प्रतीक के रूप में।</b> गाँव एक झील और एक पहाड़ के बीच है। पहाड़ आस्था और धैर्य का प्रतीक है; शांत झील, जिसके नीचे डूबा हुआ गाँव बताया जाता है, संदेह का, और उस जीवन का जो सतह के नीचे है और जिसे दोन मनुएल छिपाता है। आकृति कथन के तीनों ढाँचों को ऊपर-नीचे रखती है, आंखेला की स्मृति-कथा नीले में, और उनके ऊपर झील, पहाड़ और डूबे घर रखती है।</p>
      <p>इस रचना के CED शब्द: ${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}। विषय: ${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}। 2025 में यह परीक्षा के एकल-पाठ निबंध (प्रश्न 3) की रचना थी, उपन्यास की विधा और 20वीं सदी के आरंभ के स्पेन पर।</p>
      `,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "झील, पहाड़, और कौन सुनाता है",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "ओरासियो किरोगा, 1928: एक पिता, एक गोली, और ख़ुशी से घर की ओर चलना",
    body: `
      <p class="lede">ओरासियो किरोगा (साल्तो, उरुग्वे, 1878 – ब्वेनस आयरस, 1937) ने ${es('modernista')} के रूप में शुरुआत की और रियो दे ला प्लाता के महान लघुकथाकार बने, सालों तक मिसियोनेस के जंगल में रहते हुए। “El hijo” (${W.quiroga.y}) वहीं एक गर्मी के दिन में घटती है।</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "Horacio Quiroga, “El hijo” (1928), शुरुआत")}
      <p>एक विधुर पिता अपने ${M.SON_AGE} साल के बेटे को बंदूक लेकर अकेले शिकार पर जाने देता है, जैसा उसने उसे सिखाया है। पिता की नज़र कमज़ोर है और उसे भ्रम होते रहे हैं: एक बार उसने बेटे को कार्यशाला में मरा “देखा”। वह दस बजे एक गोली की आवाज़ सुनता है। दोपहर बीतती है, फिर साढ़े बारह; लड़का लौटा नहीं है। पिता monte में जाता है, लड़के का नाम पुकारने से डरता हुआ क्योंकि पुकारना “la confesión de su muerte” होगा। आख़िरकार वह अपने बेटे को एक बगल की पगडंडी से निकलते देखता है, उसे गले लगाता है, और वे साथ घर चलते हैं, पिता मुस्कुराता हुआ।</p>
      <p>फिर आख़िरी अनुच्छेद सब कुछ पलट देता है: “Sonríe de alucinada felicidad… Pues ese padre va solo.” बेटा एक बाड़ के खंभे पर, कँटीले तार में उलझा पड़ा है, “muerto desde las diez de la mañana”। सुखद अंत एक भ्रम था। आकृति घड़ी का हिसाब रखती है: दस बजे की गोली, उसके बाद से बाड़ पर लाल कपड़ों में लड़का, और घर के रास्ते में पिता के बगल में कल्पित नीला बेटा।</p>
      <p>कथन वर्तमान काल में है, पिता के मन के क़रीब (एक तृतीय-पुरुष कथावाचक जो उसके ${es("fluir de conciencia")}, चेतना-प्रवाह में फिसल जाता है), इसलिए पाठक उसकी आशा और उसके ${es('desdoblamiento')} में भागीदार होता है, यानी जो वह देखता है और जो है, उनके बीच की दरार। प्रकृति का मानवीकरण है (${es('prosopopeya')}): वह “se siente satisfecha”, बाद में “se halla detenida… esperándolo”। CED ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")} और ${es('metaficción')} भी सूचीबद्ध करता है। विषय: ${es("las relaciones familiares; la construcción de la realidad")}।</p>
      `,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "एक गर्मी का दिन, घड़ी के हिसाब से",
  },
  {
    kicker: "5.B", title: "परीक्षा में: पाठ की व्याख्या", sub: "लेखक, काल और विषय, एक अनुच्छेद में",
    body: `
      <p class="lede">मुक्त-उत्तर प्रश्न 1 लगभग 15 मिनट का एक छोटा उत्तर है। आप किसी अनिवार्य रचना का एक अंश पढ़ते हैं, जिसका नाम पृष्ठ पर कहीं नहीं है। एक अनुच्छेद में, स्पेनिश में, आप <b>लेखक</b> और <b>काल</b> पहचानते हैं, फिर समझाते हैं कि दिया गया <b>विषय</b> अंश में, पूरी रचना के संबंध में, कैसे विकसित होता है।</p>
      <p>इसे ${M.EXAM.q1Pts} अंकों में आँका जाता है: विषय-वस्तु 1–3 और भाषा 1–3, दोनों पूरे उत्तर पर आँके जाते हैं। विषय-वस्तु में 3 तब मिलता है जब आप प्रासंगिक प्रमाण के साथ विषय के विकास को समझाएँ और काल को सही नाम दें (लेखक का नाम स्वागतयोग्य है पर 3 के लिए काल ज़रूरी है)। केवल प्रश्न को दोहराने पर 0 मिलता है।</p>
      <p>“El hijo” की आख़िरी पंक्तियाँ लीजिए, विषय ${es("la construcción de la realidad")} के साथ। उन वाक्यांशों को इकट्ठा कीजिए जो इसे बनाते हैं (आकृति में लाल): “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”। लेखक और काल बताइए (ओरासियो किरोगा; बीसवीं सदी का आरंभ, ${es("Modernismo")} के बाद लिखने वाला एक उरुग्वेवासी)। फिर समझाइए: अंश दिखाता है कि पिता की पूरी घर-वापसी उसके मन ने रची थी, और यह कहानी की शुरुआत से जुड़ता है, जहाँ कथावाचक ने उसके भ्रमों की चेतावनी दी थी।</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>दो आदतें फ़र्क़ डालती हैं। छोटे वाक्यांश उद्धृत कीजिए और बताइए कि हर एक क्या करता है; और जैसा प्रश्न माँगता है, अंश को एक वाक्य में पूरी रचना से जोड़िए।</p>
      `,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "प्रमाण, लेखक और काल, विषय",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "1898 का स्पेन: अमेरिका के साथ युद्ध ने उस साम्राज्य का बचा हुआ हिस्सा ख़त्म कर दिया जो 1492 में शुरू हुआ था।", facts: () => [['war', `${M.WAR.start}`], ['treaty', `पेरिस, 10 दिसंबर ${M.WAR.treaty}`]] },
  colonies: { text: "क्यूबा और प्यूर्टो रिको, कैरिबियाई उपनिवेश जो स्पेन ने 1898 में खो दिए; फ़िलीपींस और गुआम भी सौंप दिए गए।", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "इकाई के लेखक कहाँ रहे और लिखा।", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `वर्ष ${M.TL.from}–${M.TL.to}, हर पाँच साल पर चिह्नित।`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "Modernismo: स्पेनिश अमेरिका में जन्मा; संगीत, रंग और विश्वव्यापी संस्कृति, फिर हिस्पानी पहचान।", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "Rubén Darío"]] },
  noventa: { text: "Generación del 98: “Disaster” के बाद लिखने वाले स्पेनवासी, कास्तिल, इतिहास, आस्था और संदेह पर।", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "पाँचों अनिवार्य रचनाएँ, हर एक अपने प्रकाशन-वर्ष पर खड़ी।", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "निबंध का अमेरिका: रियो ब्राबो से पैटागोनिया तक के गणराज्य।", facts: () => [["लेखक", "José Martí"], ['published', `जनवरी ${W.marti.y}`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” एकता बचाव के रूप में।", facts: s => [["पंक्ति में", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "सात कोस वाले जूतों में दैत्य: संयुक्त राज्य अमेरिका, एक पड़ोसी जो स्पेनिश अमेरिका को नहीं जानता।", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”: औपनिवेशिक आदतें जो गणराज्यों के भीतर जीवित हैं।", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "कविता में अमेरिका का चित्र: ताकतवर, सुसंस्कृत, धनी, हरक्यूलिस और मैमन का पूजक।", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”: पुरानी कविता, प्राचीन साम्राज्य, कैथोलिक और स्पेनिश-भाषी, “de Amor” जीती हुई।", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "आख़िरी पंक्ति: “Y, pues contáis con todo, falta una cosa: Dios!” सब कुछ, पर ईश्वर नहीं।", facts: () => [['device', "कविता का अंतिम विरोधाभास"]] },
  poet: { text: "काव्य-स्वर रूज़वेल्ट को “tú” कहकर और बाद में अमेरिका को “vosotros” कहकर संबोधित करता है: एक संबोधन अलंकार।", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "मचादो की कविता, पंक्ति-दर-पंक्ति; नीले रंग में सम पंक्तियाँ, जिनमें स्वरानुप्रास é-a है।", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `पहली पंक्ति गिनी हुई: ${M.SYL} अक्षर, आख़िरी बलाघात ${M.STRESS}वें पर (लाल)।`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”: वक्ता एक यात्री और साक्षी के रूप में।", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "घमंडी, उदास और छिपे हुए सर्वज्ञ: “Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "सरल लोग जो नाचते हैं, अपनी ज़मीन के टुकड़े पर काम करते हैं, और आख़िर में “bajo la tierra” आराम करते हैं।", facts: () => [["वे काम करते हैं", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "तीन ढाँचे: लेखक का उपसंहार, आंखेला की स्मृति-कथा के चारों ओर, दोन मनुएल के जीवन के चारों ओर।", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "झील: एक पौराणिक डूबे गाँव के ऊपर ठहरा पानी; संदेह, और जो छिपा है।", facts: () => [["का प्रतीक", "संदेह, छिपी गहराई"]] },
  village: { text: "झील के नीचे बताया जाने वाला गाँव: एक दबा हुआ जीवन, दोन मनुएल के रहस्य जैसा।", facts: () => [['', "एक किंवदंती जो गाँववाले सुनाते हैं"]] },
  mountain: { text: "झील के ऊपर पहाड़: आस्था और धैर्य, संदेह के ऊपर खड़े।", facts: () => [["का प्रतीक", 'faith']] },
  manuel: { text: "दोन मनुएल: संत की तरह प्यारा, “la resurrección de la carne y la vida perdurable” पर मौन।", facts: () => [['secret', "वह अनंत जीवन पर विश्वास नहीं कर सकता"]] },
  angela: { text: "आंखेला कार्बालिन्यो, कथावाचक: वह उसकी मृत्यु के सालों बाद उसका जीवन स्मृति से लिखती है।", facts: () => [["दृष्टिकोण", "प्रथम पुरुष, एक साक्षी"]] },
  monte: { text: "मिसियोनेस: “un poderoso día de verano”, monte, bañado और लाल picadas के साथ।", facts: () => [['time', "एक दिन, दस बजे से तीन बजे तक"]] },
  workshop: { text: "कार्यशाला, जहाँ पिता ने एक बार बेटे को गोली से मरा “देखा”: पहला भ्रम।", facts: () => [["वह था", "अपनी बेल्ट का बकल रेतते हुए"]] },
  fence: { text: "कँटीले तार की बाड़। बंदूक हाथ में लिए इसे पार करते हुए लड़का गिर गया।", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "पिता: एक विधुर “sin otra fe ni esperanza que la vida de su hijo”।", facts: s => [['now', tNow(s)]] },
  son: { text: `बेटा, ${M.SON_AGE} साल का, Saint-Étienne बंदूक लिए बाहर: लाल रंग में, जहाँ वह सचमुच है।`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "बाड़ पर" : 'hunting']] },
  ghost: { text: "वह बेटा जिसे पिता लौटते देखता है और जिसके साथ घर चलता है: एक भ्रम। “Pues ese padre va solo.”", facts: () => [["वह कहता है", '“Piapiá…”']] },
  clock: { text: "कहानी की घड़ी: दस बजे की गोली, दोपहर, साढ़े बारह, तीन।", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "“El hijo” की आख़िरी पंक्तियाँ, जैसी छपी हैं; लाल रंग में प्रमाण के रूप में इस्तेमाल तीन वाक्यांश।", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "चरण 1: प्रमाण, ठीक वैसा उद्धृत।", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "चरण 2: लेखक और काल। काल वह है जो सर्वोच्च विषय-वस्तु अंक के लिए ज़रूरी है।", facts: () => [['author', "Horacio Quiroga"], ['period', "20वीं सदी की शुरुआत"]] },
  claim: { text: "चरण 3: विषय कैसे विकसित होता है, पूरी कहानी से जुड़ा हुआ।", facts: () => [['scored', `विषय-वस्तु 1–3 + भाषा 1–3 = ${M.EXAM.q1Pts}`]] },
};
