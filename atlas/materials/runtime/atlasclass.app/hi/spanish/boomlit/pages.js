// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: "अध्याय 7", title: "El Boom latinoamericano", sub: "भूलभुलैयाँ, जादू और कहानी का हिस्सा बना पाठक",
    body: `
      <p class="lede">1960 के दशक में लैटिन अमेरिका में लिखे उपन्यास अचानक पूरी दुनिया में पढ़े जाने लगे। ख़ूलियो कोर्तासार का <i>Rayuela</i> (${M.BOOM.rayuela}), कार्लोस फ़ुएंतेस का <i>La muerte de Artemio Cruz</i> (${M.BOOM.artemio}) और गाब्रिएल गार्सिया मार्केस का <i>Cien años de soledad</i> (${M.BOOM.cien}) अनूदित हुए, उन पर बहस हुई और वे बड़ी संख्या में बिके। आलोचकों ने इसे <i>Boom</i> कहा।</p>
      <p>इस इकाई में आठ छोटी कहानियाँ पढ़ी जाती हैं। कुछ Boom से पहले की हैं: बोर्खेस और रुल्फ़ो ने 1950 के दशक में लिखा, और Boom के लेखकों ने उनसे सीखा। इसाबेल आयेंदे की कहानी उसके बाद की है, ${W.palabras.year} की। आकृति हर लेखक का देश नक्शे पर और हर कहानी समय-रेखा पर रखती है, और Boom का दशक नीले रंग में।</p>
      <p>इस इकाई में तीन विचार बार-बार आते हैं। <b><i>Lo real maravilloso</i></b> (अद्भुत यथार्थ) ${M.BOOM.carpentier} में अलेख़ो कार्पेन्तियेर का पद है: लैटिन अमेरिका का इतिहास और प्रकृति पहले से ही विस्मयकारी हैं। <b><i>Realismo mágico</i></b> (जादुई यथार्थवाद) कहने का एक ढंग है: असंभव को उसी शांत स्वर में कहा जाता है जिसमें रोज़मर्रा की बात, और कहानी में कोई भी चकित नहीं होता। और <b>सक्रिय पाठक</b>: ये कहानियाँ समय का क्रम तोड़ती हैं, यथार्थ के धरातल मिला देती हैं और अंत खुले छोड़ देती हैं, इसलिए कहानी को पाठक को ही बुनना पड़ता है।</p>
      <p>यहाँ की हर कहानी अब भी कॉपीराइट में है, इसलिए यह अध्याय उन्हें अपने शब्दों में बताता है और हर एक से अधिकतम एक पंक्ति उद्धृत करता है। परीक्षा में वे आपको अंशों के रूप में मिलेंगी। आपको जो साथ लाना है वह वही है जो यह अध्याय सिखाता है: हर कहानी का ढाँचा, उसका कथावाचक, उसकी मुख्य युक्तियाँ और उसका संदर्भ।</p>
      <p>Boom पर एक छोटा साक्षात्कार सुनिए (Atlas के लिए लिखा गया; आलोचक काल्पनिक है)। परीक्षा में साक्षात्कार एक ही बार सुनाया जाता है।</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "लेखकों के देश, कृतियों के वर्ष",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "Jorge Luis Borges, El hacedor (1960): सार्वजनिक और निजी स्व",
    body: `
      <p class="lede">गद्य के एक पन्ने में “yo” नाम का एक कथावाचक दूसरे आदमी “Borges” का वर्णन करता है: वह प्रसिद्ध लेखक जिसका नाम जीवनी-कोश में आता है। कथावाचक ब्यूनस आयरस में घूमता है और जीता है; श्रेय और प्रसिद्धि Borges को मिलती है।</p>
      <p>दोनों सब कुछ साझा करते हैं। कथावाचक को रेत-घड़ियाँ, नक्शे, अठारहवीं सदी की छपाई, शब्द-व्युत्पत्तियाँ, कॉफ़ी का स्वाद और स्टीवेन्सन का गद्य पसंद हैं; Borges को भी पसंद हैं, पर दिखावे के लिए, उन्हें अभिनेता के साज-सामान में बदलकर। बरसों में कथावाचक Borges को अपना और अधिक हिस्सा देता जाता है, समय और अनंत के साथ अपने साहित्यिक खेल तक। आकृति में पसंदें एक-एक करके नीले “yo” से चबूतरे पर खड़े लाल “Borges” तक जाती हैं।</p>
      <p>मुख्य युक्ति <i>desdoblamiento</i> (स्व का दो में बँट जाना) है। यह <i>la dualidad del ser</i> के पुराने विषय को एक पहेली बना देती है: कथावाचक कहता है कि वह सार्वजनिक व्यक्ति के हाथों स्वयं को खो रहा है, और जो पाठ हम पढ़ रहे हैं वह स्वयं “Borges” के हस्ताक्षर वाली एक साहित्यिक रचना है। अंतिम पंक्ति पाठक को इसी विरोधाभास के सामने खड़ा कर देती है:</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>कथावाचक उत्तम पुरुष में है (<i>narrador en primera persona</i>), पर उत्तम पुरुष ही समस्या है: कौन-सा पुरुष? इसीलिए CED इस पाठ के लिए <i>ambigüedad</i>, <i>perspectiva</i> और <i>paradoja</i> गिनाता है, और <i>la creación literaria</i> का विषय: लेखक एक ऐसे पात्र के रूप में जिसे उसका अपना लेखन रचता है।</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · विषय: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo और Borges, और उनके बीच का पन्ना",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "Borges, Ficciones (1956): दो वंश-परंपराएँ, एक यात्रा, एक अस्पष्ट अंत",
    body: `
      <p class="lede">ख़ुआन दालमान ${M.SUR.year} में ब्यूनस आयरस में एक पुस्तकपाल है। एक दादा, योहानेस दालमान, जर्मन पादरी थे जो ${M.SUR.arrived} में आए; दूसरे, फ़्रांसिस्को फ़्लोरेस, सैनिक थे जिन्हें सीमांत पर भाले से मार डाला गया। दालमान दूसरी वंश-परंपरा चुनता है, <i>criollo</i> वाली, और दक्षिण का सपना देखता है, जहाँ उसका एक फ़ार्म है।</p>
      <p>कथानक वैसे ही चलता है जैसे आकृति चलती है: <i>The Thousand and One Nights</i> की नई ख़रीदी प्रति लेकर सीढ़ी पर जल्दी चढ़ते हुए उसके सिर में चोट लग जाती है; बुखार, रक्त-विषाक्तता, अस्पताल, एक ऑपरेशन। ठीक होकर वह रेल से दक्षिण जाता है। एक देहाती दुकान (<i>almacén</i>) में कुछ नौजवान खेतिहर मज़दूर उसे चिढ़ाते हैं; एक बूढ़ा गाउचो उसकी ओर कटार फेंकता है; दालमान, जो लड़ना नहीं जानता, उसे उठा लेता है और मैदान में निकल जाता है। अंतिम शब्द हैं कि वह “sale a la llanura”।</p>
      <p>संदर्भ अर्जेंटीना का पुराना विरोध है <i>civilización</i> और <i>barbarie</i> का, <i>Facundo</i> (1845) में सार्मिएन्तो के पद: किताबों वाला यूरोपीय शहर बनाम गाउचो का मैदान। दालमान अपने रक्त में दोनों लिए हुए है। जिस दक्षिण की ओर वह जाता है, वह अतीत और उस साहित्य की यात्रा भी है जिसे उसने पढ़ा है।</p>
      <p>अंत <b>अस्पष्ट</b> है। स्वयं बोर्खेस ने सुझाया कि कहानी को घटनाओं के सीधे वृत्तांत की तरह या किसी और ढंग से पढ़ा जा सकता है। दूसरा पाठ: दालमान कभी अस्पताल से बाहर गया ही नहीं, और द्वंद्व वह मृत्यु है जिसे उसने चुना होता, ऑपरेशन की मेज़ पर देखा गया सपना। कई ब्योरे दोहराए जाते हैं (दुकान का मालिक अस्पताल के एक कर्मचारी जैसा दिखता है), जो सपने के पक्ष में जाता है। आकृति में हर चक्र के अंत में यात्रा के दूसरे आधे हिस्से पर एक नीला गुंबद गिरता है: स्वप्न वाला पाठ।</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · विषय: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "पुस्तकालय से मैदान तक",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "Juan Rulfo, El Llano en llamas (1953): एक पिता, एक बेटा, एक आशा",
    body: `
      <p class="lede">रात में एक बूढ़ा आदमी तोनाया क़स्बे की ओर जाती सड़क पर चल रहा है, अपने बड़े हो चुके बेटे इग्नासियो को कंधों पर उठाए। इग्नासियो बुरी तरह घायल है। पिता को रास्ता नहीं दिखता, इसलिए वह बेटे से, जिसका सिर उसके सिर से ऊपर है, बार-बार पूछता है कि क्या उसे कुत्तों की आवाज़ सुनाई देती है, जिसका मतलब होगा कि क़स्बा पास है।</p>
      <p>कहानी का अधिकांश <b>संवाद</b> (<i>diálogo</i>) है, जिसे एक संक्षिप्त, रूखा कथावाचक फ़्रेम में रखता है। उसी से हम जानते हैं कि इग्नासियो कौन है: एक चोर और हत्यारा जिसने लोगों को मारा है, अपने धर्मपिता तक को। पिता उसे बेटे के प्रेम के कारण नहीं, बल्कि, वह कहता है, बेटे की मृत माँ के कारण उठाए है। उठाते हुए वह इग्नासियो को कोसता भी है। <i>tono</i> (स्वर) एक साथ कठोर और शोकपूर्ण है।</p>
      <p>कुत्ते कहानी की सबसे बड़ी युक्ति हैं। उनका भौंकना क़स्बे, मदद और आशा का प्रतीक है; और वह तब तक कभी सुनाई नहीं देता जब तक इग्नासियो जवाब दे सकता था। अंत में, तोनाया पहुँचकर, पिता बेटे को नीचे उतारता है और हर ओर कुत्तों का भौंकना सुनता है। उसका उलाहना कहानी की अंतिम पंक्ति है:</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>इग्नासियो शायद रास्ते में ही मर चुका है; कहानी यह कहती नहीं, और पाठक उसकी चुप्पी और ढीले पड़े हाथों से यह अनुमान लगाता है। यही <i>ambiente</i> और <i>atmósfera</i> के ज़रिये <i>prefiguración</i> (पूर्वाभास) है: चाँद, वह एक छाया जो दोनों मिलकर डालते हैं, सन्नाटा। संदर्भ क्रांति के बाद का ग्रामीण ख़ालिस्को है, हिंसा और ग़रीबी की भूमि, जहाँ भाषा संयमित है।</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · विषय: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "तोनाया की सड़क",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "Carlos Fuentes, Los días enmascarados (1954): नए शहर में पुराना देवता",
    body: `
      <p class="lede">फ़िलिबेर्तो, मेक्सिको सिटी का एक सरकारी क्लर्क, छुट्टियों में अकापुल्को में डूबकर मर जाता है। एक मित्र शव लाने जाता है और रास्ते में फ़िलिबेर्तो की डायरी पढ़ता है। डायरी कहानी के भीतर की कहानी कहती है।</p>
      <p>फ़िलिबेर्तो प्राक्-कोलंबियाई कला इकट्ठा करता था। एक बाज़ार, ला लागुनिया, में उसने <i>Chac Mool</i> की प्रतिकृति ख़रीदी, वर्षा-देवता से जुड़ी लेटी हुई पत्थर की आकृति, और उसे अपने तहख़ाने में रख दिया। नलियाँ रिसती हैं, तहख़ाना भर जाता है, और मूर्ति बदलने लगती है: काई, फिर कोमलता, फिर त्वचा। वह जीवित हो जाती है, घर पर क़ब्ज़ा कर लेती है और अपने मालिक को नौकर बना देती है। फ़िलिबेर्तो अकापुल्को, समुद्र की ओर भागता है, और डूब जाता है। आकृति वही बदलाव चलाती है: पानी (नीला) चढ़ता है, पत्थर (स्लेटी) माँस (लाल) बन जाता है।</p>
      <p>फ़्रेम (डायरी पढ़ता मित्र) फ़ुएंतेस को दो पाठ खुले रखने देता है: फ़िलिबेर्तो पागल हो गया, या देवता असली है। अंतिम दृश्य कुछ तय नहीं करता और सब कुछ तय कर देता है। जब मित्र ताबूत लेकर घर पहुँचता है, तो दरवाज़ा “un indio amarillo” खोलता है, जो ड्रेसिंग गाउन पहने है, सस्ता लोशन और मेकअप लगाए है, और उससे कहता है कि शव को तहख़ाने में ले जाओ।</p>
      <p>विषय <i>el tiempo lineal y el tiempo circular</i> है: आधुनिक, नौकरशाही वाला मेक्सिको मानता है कि एज़्टेक अतीत मृत और संग्रहणीय है, और अतीत लौट आता है, पानी और आज्ञापालन माँगता हुआ। फ़ुएंतेस का मेक्सिको एक साथ दो कालों में जीता है। कहानी कठोर अर्थ में जादुई-यथार्थवादी होने के बजाय अद्भुत (fantastic) है, क्योंकि जो होता है उससे फ़िलिबेर्तो आतंकित है।</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · विषय: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "पत्थर से माँस",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "Julio Cortázar, Final del juego (1956): दो धरातल, एक आदमी",
    body: `
      <p class="lede">मोटरसाइकिल पर एक नौजवान सड़क पार करती एक स्त्री से बचने के लिए मुड़ता है और टकरा जाता है। अस्पताल में, टूटी बाँह के साथ, वह सपना देखता है कि वह एक मोतेका है जो दलदल और जंगल से भाग रहा है, और एज़्टेक उसका शिकार कर रहे हैं <i>guerra florida</i> में, यानी बलि के लिए बंदी पकड़ने को छेड़ा गया “फूलों का युद्ध”।</p>
      <p>कहानी दोनों धरातलों के बीच बदलती रहती है, जैसे आकृति के चरण: दुर्घटना, अस्पताल, जंगल, अस्पताल, पलायन, पत्थर। हर धरातल दूसरे से जागता है, और उनके जोड़ संवेदी हैं: गंध, बुखार, गर्मी, पीठ के बल लेटना। इस कहानी के लिए CED के पद यही हैं: <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>कहानी शुरू होने से पहले ही उपशीर्षक चौखट तय कर देता है:</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>अंत में पलटाव आता है। बलि के पत्थर पर पीठ के बल लेटा मोतेका समझ जाता है कि असली सपना दूसरा था: एक विशाल शहर, उसकी टाँगों के बीच भनभनाता धातु का कीड़ा। धरातल जगह बदल लेते हैं, जैसे आकृति में हर चक्र के अंत में। जिस पाठक ने आधुनिक दुनिया को ही असली माना था, वह चूक जाता है।</p>
      <p>यही Boom के सक्रिय पाठक का काम है। कोर्तासार हमसे मान्यता बनवाता है, फिर सुधारता है; वृत्ताकार ढाँचा एज़्टेक और आधुनिक समय को जोड़ता है। आदमी का दो में <i>desdoblamiento</i> इस कहानी को “Borges y yo” और “Chac Mool” से जोड़ता है।</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · विषय: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "दो धरातल, और पलटाव",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "Gabriel García Márquez, Los funerales de la Mamá Grande (1962): क़स्बे की निगाहों के नीचे गरिमा",
    body: `
      <p class="lede">एक ग़रीब स्त्री और उसकी बारह साल की बेटी, दोनों शोक के कपड़ों में, केले के इलाक़े से होकर रेल से एक गर्म क़स्बे में जाती हैं जहाँ वे किसी को नहीं जानतीं। वे दोपहर की झपकी के समय पहुँचती हैं, जब सब कुछ बंद है, और क़ब्रिस्तान की चाबी माँगने पादरी के घर जाती हैं।</p>
      <p>पाठक को कारण धीरे-धीरे ही पता चलता है। पिछले हफ़्ते, अकेली रहने वाली एक विधवा ने एक नौजवान को गोली मार दी थी जो रात में उसका दरवाज़ा तोड़ने की कोशिश कर रहा था। वह इसी स्त्री का बेटा था, कार्लोस सेन्तेनो, जो मुक्केबाज़ से चोर बना था; वह क़स्बे के क़ब्रिस्तान में बिना नाम के दफ़न है। पादरी, बेचैन होकर, उससे सवाल पूछता है। वह बिना शर्म और बिना आँसुओं के जवाब देती है। उसकी एकमात्र व्याख्या यह है कि उसने उसे सिखाया था कि जो किसी और के खाने के लिए ज़रूरी हो, उसे कभी न चुराए:</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>कथन अधिकतर बाहरी है (<i>narrador observador</i>): हम उसकी स्थिरता, उसके हाथ, बेटी को जूते पहनवाने का उसका ढंग देखते हैं, और उसके शोक और गरिमा का अनुमान लगाते हैं। <i>ambiente</i> (गर्मी, सुनसान सड़कें, दोपहर की झपकी) अंत में क़स्बे की निगाह को जगह दे देता है: लोग अपनी खिड़कियों और दरवाज़ों पर देखने जमा हो जाते हैं। पादरी की बहन छाता देती है। माँ बेटी का हाथ थामती है और सड़क पर निकल जाती है। उसके चलते ही आकृति खिड़कियों को देखने वालों से भर देती है।</p>
      <p>CED इस कहानी को <i>las divisiones socioeconómicas</i> और <i>el sistema patriarcal</i> के साथ रखता है: ग़रीब अजनबी बनाम क़स्बा और उसका गिरजा। इसका <i>realismo</i> और <i>verosimilitud</i> ध्यान देने योग्य हैं: बिल्कुल जादू नहीं, <i>Cien años de soledad</i> के लेखक से।</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · विषय: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "दोपहर की झपकी के समय एक सैर",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "García Márquez (1968; La increíble y triste historia… में, 1972): एक गाँव का नया रूप",
    body: `
      <p class="lede">एक बंजर अंतरीप पर बच्चे समुद्र तट पर बहकर आया एक डूबा हुआ आदमी पाते हैं। वह विशाल है, किसी भी आदमी से भारी, किसी भी दरवाज़े से ऊँचा। गाँव की औरतें, लगभग ${M.HOUSES} घरों की बस्ती की, उसे साफ़ करती हैं और पाती हैं कि वह उनके देखे सबसे सुंदर आदमी भी है।</p>
      <p>औरतें उसके जीवन की कल्पना करती हैं। वे तय करती हैं कि उसका नाम एस्तेबान होगा; वे उसके कपड़े सिलती हैं; वे सोचती हैं कि उसे उनके दरवाज़ों से झुककर निकलना पड़ा होता। शुरू में मर्द ईर्ष्यालु और अधीर हैं। फिर वे भी रीझ जाते हैं। गाँव उसे जितना भव्य हो सके उतनी अंत्येष्टि देता है, अपने बीच से उसके रिश्तेदार चुनता है, और उसे समुद्र को लौटा देता है।</p>
      <p>बदलाव ही मुख्य बात है। एस्तेबान के बाद गाँववाले जानते हैं कि उनके घर बहुत तंग हैं, उनके आँगन सूने। वे अपने घर चटक रंगों से रंगेंगे, दरवाज़े चौड़े करेंगे, चट्टानों पर फूल लगाएँगे, ताकि गुज़रते जहाज़ इस जगह को पहचानें। आकृति में डूबा हुआ आदमी तब बढ़ता है जब गाँववाले उसे देखते हैं, फिर घर दोबारा रंगे और चौड़े किए जाते हैं। कहानी के अंतिम शब्द गाँव को “el pueblo de Esteban” नाम देते हैं।</p>
      <p>यह <i>realismo mágico</i> का शुद्धतम रूप है, जिसे एक <i>narrador observador</i> कहता है जो कभी संदेह नहीं करता। मुख्य युक्ति <i>hipérbole</i> (अतिशयोक्ति) है: उसका आकार, उसकी सुंदरता, औरतों का शोक बेहद बढ़ते जाते हैं, और यह अतिरंजना <i>el individuo y la comunidad</i> के विषय को आगे ले जाती है। एक अजनबी, मृत भी, किसी समुदाय के ख़ुद को देखने का ढंग बदल सकता है। इसका उपशीर्षक इसे “un cuento para niños” कहता है।</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · विषय: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "डूबा हुआ आदमी और गाँव",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "Isabel Allende, Cuentos de Eva Luna (1989): शब्दों की शक्ति",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · विषय: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "सबके लिए एक भाषण, एक के लिए दो शब्द",
  },
  {
    kicker: "3.A", title: "पाठ-तुलना लिखना", sub: "Q4: एक अनिवार्य कृति और एक जिसे आपने कभी नहीं देखा",
    body: `
      <p class="lede">चौथा मुक्त-उत्तर प्रश्न आपको एक विषय पर दो पाठ देता है: एक अनिवार्य कृति का अंश और एक पाठ जो सूची में नहीं है। आपके पास लगभग ${M.EXAM.q4Min} मिनट हैं यह तुलना करने के लिए कि हर पाठ विषय को कैसे विकसित करता है, हर एक में कम से कम एक साहित्यिक युक्ति का विश्लेषण करते हुए। इसके ${M.EXAM.q4Pts} में से अंक मिलते हैं: विषयवस्तु 1–5 और भाषा 1–5। आप स्पेनिश में लिखते हैं।</p>
      <p>सार्वजनिक क्षेत्र की एक कविता, रूबेन दारीओ की “Lo fatal”, और विषय <i>la introspección</i> के साथ अभ्यास कीजिए:</p>
      ${poem(M.FATAL, "Rubén Darío, “Lo fatal”, <i>Cantos de vida y esperanza</i> (1905)")}
      <p>पहले, हर पाठ में युक्तियाँ चिह्नित कीजिए (लाल पंक्तियाँ)। दारीओ में: शुरुआती तुलना, जो पेड़ और पत्थर से ईर्ष्या करती है क्योंकि वे कम या कुछ भी महसूस नहीं करते (“no hay dolor más grande que el dolor de ser vivo”); फिर <i>polisíndeton</i>, “y … y … y” की शृंखला जो बिना रुके भय पर भय लादती जाती है; फिर अंत में खुला प्रश्न। “Borges y yo” में: स्व का “yo” और “Borges” में <i>desdoblamiento</i>, और अंतिम पंक्ति का विरोधाभास।</p>
      <p>दूसरे, हर युक्ति को विषय से जोड़िए (चापों से नीले खंड तक), और तुलना कीजिए। दोनों वक्ता स्वयं की परख करते हैं और पाते हैं कि आत्म-ज्ञान दुखता है। दारीओ का वक्ता चेतन होने मात्र से पीड़ित है; बोर्खेस का कथावाचक एक सार्वजनिक व्यक्ति बनते जाने से पीड़ित है जिसे वह स्वयं से अलग नहीं कर पाता। दोनों अनिश्चितता में समाप्त होते हैं: “¡y no saber a dónde vamos, / ni de dónde venimos!” और “no sé cuál de los dos…”.</p>
      <p>तीसरे, थीसिस: एक तुलना, दो सारांश नहीं।</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "दो पाठ, एक विषय",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "काग़ज़ की उभरी हुई राहत के रूप में लैटिन अमेरिका: जहाँ इस इकाई के लेखक रहे और लिखा।", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "जिस कृति पर अभी रोशनी है उसका देश, लाल रंग में उभरा हुआ।", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "वे जगहें जहाँ से कहानियाँ आती हैं या जिनके पास वे घटित होती हैं।", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `कृतियाँ पहली पुस्तक के प्रकाशन-वर्ष के अनुसार, ${M.TL.from}–${M.TL.to}; Boom का दशक नीले रंग में।`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "निजी स्व: वह जो ब्यूनस आयरस में घूमता है और जीता है।", facts: () => [["उसे पसंद है", "रेत-घड़ियाँ, नक्शे, कॉफ़ी, स्टीवेन्सन"]] },
  borges: { text: "सार्वजनिक लेखक, प्रसिद्धि में पला हुआ: जीवनी-कोश में दर्ज नाम।", facts: () => [["उसे मिलता है", "पसंदें, जो अभिनेता का साज-सामान बन गईं"]] },
  pagina: { text: "वह पन्ना जो हम पढ़ रहे हैं: दोनों में से किसी एक ने लिखा है, कथावाचक नहीं कह सकता कि किसने।", facts: () => [['device', 'paradoja']] },
  gustos: { text: "कथावाचक की पसंदें, एक-एक करके Borges के पास जाती हुई।", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "अंतिम पंक्ति का प्रश्न, जिसका उत्तर कभी नहीं मिलता।", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `दालमान के दो दादा: योहानेस दालमान, एक जर्मन पादरी (${M.SUR.arrived} में आए), और फ़्रांसिस्को फ़्लोरेस, जिन्हें सीमांत पर भाले से मार डाला गया। वह criollo वाले को चुनता है।`, facts: () => [['blue', "यूरोप, किताबें"], ['red', "criollo अतीत"]] },
  ciudad: { text: "ब्यूनस आयरस: वह पुस्तकालय जहाँ वह काम करता है, वह अस्पताल जहाँ वह मरते-मरते बचता है।", facts: () => [["का प्रतीक है", 'civilización']] },
  tren: { text: "दक्षिण की ओर जाती रेल: शहर से बाहर और समय में पीछे।", facts: () => [["वह पढ़ता है", "The Thousand and One Nights"]] },
  llanura: { text: "मैदान: almacén, बूढ़ा गाउचो, कटार, द्वंद्व।", facts: () => [["का प्रतीक है", "barbarie, और उसकी चुनी हुई मृत्यु"]] },
  dahlmann: { text: "ख़ुआन दालमान, एक पुस्तकपाल जो अपने criollo दादा बनने का सपना देखता है।", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "दूसरा पाठ: शायद वह अस्पताल में ही मर जाता है और वही मृत्यु सपने में देखता है जो वह चाहता था।", facts: () => [['support', "अस्पताल के ब्योरे दक्षिण में दोहराए जाते हैं"]] },
  camino: { text: "रात की सड़क, पहाड़ियों से तोनाया की ओर।", facts: () => [['light', "केवल चाँद"]] },
  tonaya: { text: "तोनाया, जहाँ एक डॉक्टर है: सफ़र का अंत।", facts: () => [['state', "Jalisco"]] },
  luna: { text: "चाँद: वह रोशनी जिसमें पिता चलता है और जिसमें उनकी एक ही छाया पड़ती है।", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "पिता, बूढ़ा और थका हुआ, उस बेटे को उठाए हुए जिसे वह कोसता है।", facts: () => [["वह उसे उठाए है", "मृत माँ के लिए"]] },
  hijo: { text: "पिता के कंधों पर इग्नासियो: एक लुटेरा और हत्यारा, चुप, शायद पहुँचने से पहले ही मर चुका।", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "अब नहीं" : 'barely']] },
  perros: { text: "भौंकना: केवल अंत में सुनाई देता है, जब वह आशा जा चुकी है जिसका वह प्रतीक था।", facts: () => [["का प्रतीक", "मदद, क़स्बा, आशा"]] },
  casa: { text: "मेक्सिको सिटी में फ़िलिबेर्तो का घर, और उसका तहख़ाना।", facts: () => [["जहाँ देवता रहता है", "तहख़ाना"]] },
  agua: { text: "रिसती नलियों का पानी: वर्षा-देवता का तत्त्व, जो मूर्ति में जान डाल देता है।", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "Chac Mool, जो La Lagunilla में प्रतिकृति के रूप में ख़रीदा गया: पत्थर, फिर काई, फिर माँस।", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "अकापुल्को: फ़िलिबेर्तो समुद्र की ओर भागता है और वहीं डूब जाता है।", facts: () => [["इससे निकाला गया", "उसका मित्र, जो डायरी पढ़ता है"]] },
  filiberto: { text: "फ़िलिबेर्तो, एक क्लर्क और संग्राहक, जिसकी डायरी भीतर की कहानी है।", facts: () => [['narration', "मित्र के फ़्रेम के भीतर डायरी"]] },
  diario: { text: "डायरी, जिसे मित्र पढ़ता है: वह फ़्रेम जो दो पाठ खुले रखता है।", facts: () => [['readings', "पागलपन, या देवता असली है"]] },
  ciudad2: { text: "शहर और अस्पताल: मोटरसाइकिल, टक्कर, वार्ड।", facts: () => [["पहले इस रूप में पढ़ा जाता है", 'reality']] },
  selva: { text: "guerra florida का जंगल, और मंदिर के शिखर का पत्थर।", facts: () => [["पहले इस रूप में पढ़ा जाता है", "एक सपना"]] },
  hombre: { text: "एक आदमी, दो दुनियाएँ; हर एक दूसरी से जागती है।", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "कड़ियों का क्रम: शहर में नीला, जंगल में लाल।", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "क़स्बा, दोपहर की झपकी के लिए बंद।", facts: () => [['hour', "दोपहर का आरंभ"]] },
  casacural: { text: "पादरी का घर, जहाँ वह क़ब्रिस्तान की चाबी माँगती है।", facts: () => [["वह माँगती है", "la llave del cementerio"]] },
  tren2: { text: "केले के बाग़ानों से गुज़रती रेल।", facts: () => [['passengers', "एक माँ और उसकी बेटी"]] },
  madre: { text: "माँ: शोक के कपड़ों में, तनकर खड़ी, अपने बेटे पर बिना शर्म के।", facts: () => [["उसका बेटा", "Carlos Centeno"]] },
  nina: { text: "बेटी, बारह साल की, फूल थामे हुए।", facts: () => [["वह उठाए है", "क़ब्र के लिए फूल"]] },
  mirada: { text: "क़स्बा अपनी खिड़कियों पर: जिज्ञासा और निर्णय।", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "बंजर अंतरीप और वह समुद्र जो एस्तेबान को लाता है और वापस ले जाता है।", facts: () => [['before', "न फूल, न चौड़े दरवाज़े"]] },
  aldea: { text: `लगभग ${M.HOUSES} घरों का गाँव, जो उसके बाद दोबारा रंगा और चौड़ा किया गया।`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "एस्तेबान, डूबा हुआ आदमी: अतिशयोक्ति जो शरीर बन गई।", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "औरतें, जो उसे साफ़ करती हैं, उसका नाम रखती हैं और उसके जीवन की कल्पना करती हैं।", facts: () => [["वे उसका नाम रखती हैं", "Esteban"]] },
  belisa: { text: "बेलीसा क्रेपुस्कुलारियो, शब्द बेचने वाली।", facts: () => [["वह बेचती है", "कविताएँ, चिट्ठियाँ, गालियाँ, सपने"]] },
  coronel: { text: "कर्नल, जो राष्ट्रपति बनना चाहता है और उसे भूल नहीं पाता।", facts: () => [["उसका आदमी", "el Mulato"]] },
  discurso: { text: "वह भाषण जो वह उसके लिए लिखती है: सार्वजनिक शब्द, भीड़ के लिए।", facts: () => [['effect', "भीड़ें रीझ जाती हैं"]] },
  pueblo2: { text: "भाषण सुनने वाली भीड़।", facts: () => [["वे सुनते हैं", "भाषण, दो शब्द नहीं"]] },
  dospalabras: { text: "दो गुप्त शब्द, उसका उपहार: पाठक के सामने कभी प्रकट नहीं किए जाते।", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "Darío, “Lo fatal” (1905): अनिवार्य सूची में नहीं। लाल: युक्तियों वाली पंक्तियाँ।", facts: () => [['devices', "तुलना, polisíndeton, खुला प्रश्न"]] },
  borgesyo: { text: "“Borges y yo” पर आपके नोट: परीक्षा में आपको एक अंश मिलता है; यहाँ आपका सारांश।", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "प्रश्न में बताया गया विषय: la introspección। हर युक्ति उससे जुड़ी है।", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "थीसिस: एक वाक्य जो तुलना करता है कि दोनों पाठ विषय को कैसे विकसित करते हैं।", facts: () => [['scored', `विषयवस्तु 1–5, भाषा 1–5`]] },
};
