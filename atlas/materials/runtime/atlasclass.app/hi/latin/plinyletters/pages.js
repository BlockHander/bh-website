// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas के लिए लिखा गया अनुवाद।";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`प्लिनी, <i>Letters</i> ${l}.${a}${b > a ? `–${b}` : ''} (The Latin Library)। ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "प्लिनी: भूत, ट्रैजन और कैल्पर्निया", sub: "पत्र 7.27, 10.5–7, 10.37, 10.90, 6.4 और 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "पत्रों के स्थान",
  },
  {
    kicker: '3.1', title: "क्या भूत होते हैं? कर्शियस रूफ़स", sub: "पत्र 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "अवकाश मुझे सीखने का और तुम्हें सिखाने का अवसर देता है। इसलिए मैं बहुत जानना चाहूँगा कि तुम्हारा क्या मत है: भूत होते हैं और उनका अपना रूप और कोई दैवी शक्ति होती है, या वे खोखले और असत्य होकर हमारे भय से अपना आकार पाते हैं।")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "उसने भयभीत व्यक्ति से कहा कि वह अफ़्रीका है, भविष्य बताने वाली: वह रोम जाएगा और पद सँभालेगा, और सर्वोच्च अधिकार के साथ उसी प्रांत में लौटेगा, और वहीं मरेगा। सब कुछ सच हुआ।")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "अफ़्रीका उसका भविष्य बताती है",
  },
  {
    kicker: '3.1', title: "एथेंस का भुतहा घर", sub: "पत्र 7.27.5–8",
    body: `
      <p class="lede">प्लिनी कहता है कि दूसरी कहानी अधिक भयावह है: एथेंस का एक घर जिसमें कोई रह नहीं सकता था।</p>
      ${prose('7.27', 5, 5, "एथेंस में एक विशाल और बड़ा घर था, पर बदनाम और घातक। रात की चुप्पी में लोहे की आवाज़ आती थी, और यदि तुम ध्यान से सुनते तो ज़ंजीरों की खनक, पहले दूर से, फिर पास से, सुनाई देती थी: जल्द ही एक प्रेत दिखता, एक बूढ़ा, दुबलेपन और गंदगी से जर्जर, लंबी दाढ़ी और खड़े बालों वाला; उसके पैरों में बेड़ियाँ और हाथों में ज़ंजीरें थीं जिन्हें वह हिलाता था।")}
      <p>घर संदिग्ध रूप से कम कीमत पर बिक्री या किराये के लिए विज्ञापित है, और दार्शनिक <b>अथेनोडोरस</b> (चित्र में लाल) फिर भी उसे ले लेता है, ${la("immo tanto magis")}, और भी अधिक। वह घर के आगे के हिस्से में एक बिछौना लगवाता है, तख्तियाँ, लेखनी और दीया माँगता है, अपने लोगों को भीतरी कमरों में भेज देता है, और लिखता है, ताकि खाली मन भय न गढ़े।</p>
      ${prose('7.27', 8, 8, "आरंभ में, जैसा हर जगह, रात की चुप्पी; फिर लोहा टकराता है, ज़ंजीरें हिलती हैं। वह न आँखें उठाता है, न लेखनी रखता है, बल्कि मन को दृढ़ करता है और कानों के आगे बंद कर देता है। फिर शोर बढ़ता है, पास आता है और अब ऐसे सुनाई देता है जैसे चौखट पर, अब जैसे चौखट के भीतर। वह पीछे देखता है, देखता है और उस आकृति को पहचान लेता है जिसका वर्णन उसे बताया गया था।")}
      <p><b>ऐतिहासिक infinitive</b> पर ध्यान दें (${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}): मुख्य क्रिया के रूप में प्रयुक्त infinitive जो क्रिया को तेज़ भागता बनाते हैं। और ध्वनि का निर्माण: ${la("longius primo, deinde e proximo")}, ${la("iam ut in limine, iam ut intra limen")}। प्लिनी भूत की कहानी वैसे सुनाता है जैसे उसे सुनाना चाहिए, धीरे-धीरे पास आते हुए।</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "अथेनोडोरस अपनी तख्तियों पर",
  },
  {
    kicker: '3.2', title: "भूत रास्ता दिखाता है", sub: "पत्र 7.27.9–11",
    body: `
      <p class="lede">भूत इशारा करता है; अथेनोडोरस उसे रुकने का इशारा करता है और लिखता रहता है। जब वह उसके सिर के ऊपर ज़ंजीरें खनकाता है, वह दीया उठाकर पीछे चलता है।</p>
      ${prose('7.27', 9, 11, "वह खड़ा था और उँगली से बुलाने वाले की तरह इशारा करता था। वह बदले में हाथ से संकेत करता है कि वह थोड़ा रुके और फिर अपनी मोम की तख्ती और लेखनी पर झुक जाता है। वह लिखने वाले के सिर पर ज़ंजीरें खनकाता था। वह फिर पीछे देखता है: वह पहले की तरह इशारा कर रहा है, और बिना देर किए वह दीया उठाता है और पीछे चलता है। वह धीमे कदमों से चला, मानो ज़ंजीरों से भारी हो। जब वह घर के आँगन में मुड़ा, तो अचानक गायब हो गया और अपने साथी को छोड़ गया। छोड़ दिए जाने पर, वह घास और पत्तियाँ तोड़कर उस जगह पर निशान के रूप में रख देता है। अगले दिन वह मजिस्ट्रेटों के पास जाता है और उन्हें सलाह देता है कि उस स्थान को खुदवाया जाए। हड्डियाँ मिलती हैं, ज़ंजीरों में जकड़ी और उलझी हुई, जिन्हें समय और मिट्टी से सड़ा हुआ शरीर ज़ंजीरों में नंगा और खाया हुआ छोड़ गया था; उन्हें इकट्ठा करके सार्वजनिक खर्च पर दफ़ना दिया जाता है। आत्माओं को विधिपूर्वक शांत किए जाने के बाद, घर उनसे मुक्त हो गया।")}
      <p>चित्र चलने का अनुसरण करता है: भूत (नीला) घर के आगे से आँगन तक ले जाता है, गायब हो जाता है, और हड्डियाँ खोदी जाती हैं। कहानी एक रोमन विश्वास पर टिकी है: उचित दफ़न के बिना मृतक शांति नहीं पा सकते थे (${la("rite conditis manibus")}, आत्माओं के विधिपूर्वक दफ़ना दिए जाने पर)। अथेनोडोरस की शांति ही मुख्य बात है: एक दार्शनिक भय का सामना तर्क से करता है, और उसे सुलझा देता है।</p>
      <p>ध्यान देने योग्य व्याकरण: <b>अपादान निरपेक्ष</b> (${la("rite conditis manibus")}); वे कृदंत जो पूरे वाक्य में अपनी संज्ञाओं से मेल खाते हैं (${la("ossa inserta catenis et implicita")}); और भूतकाल तथा सजीव वर्तमान के बीच बदलाव (${la("stabat … significat … insonabat … respicit")})।</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "सामने के कमरे से आँगन तक",
  },
  {
    kicker: '3.2', title: "बाल कटना, और बचाया गया खतरा", sub: "पत्र 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "और इन बातों पर मैं उनके कहने पर विश्वास करता हूँ जो इन्हें पक्का बताते हैं; यह मैं दूसरों के लिए पक्का बता सकता हूँ। मेरा एक मुक्त दास है, अशिक्षित नहीं। उसका छोटा भाई उसी बिस्तर पर उसके साथ सोता था। उसे लगा कि उसने किसी को बिछौने पर बैठे देखा, जो उसके सिर के पास उस्तरे ला रहा था और चोटी से बाल काट रहा था। जब दिन निकला, वह स्वयं चोटी के चारों ओर मुँडा हुआ था, और बाल पड़े हुए मिले।")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "रात में कटे बाल",
  },
  {
    kicker: '3.4', title: "निकोमीडिया और सिनोपे के जलसेतु", sub: "पत्र 10.37 और 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "एक जलसेतु पर, मेरे स्वामी, निकोमीडिया के लोगों ने 3,318,000 सेस्टर्स खर्च किए; वह अधूरा छोड़ दिया गया और गिरा भी दिया गया; फिर एक और जलसेतु पर 200,000 खर्च किए गए। इसे भी छोड़ दिया गया, और नया खर्च चाहिए ताकि जिन्होंने इतना धन बुरी तरह बर्बाद किया, उनके पास पानी हो। मैं स्वयं एक बहुत शुद्ध झरने तक गया जहाँ से लगता है पानी लाया जाना चाहिए, जैसा आरंभ में प्रयास हुआ था, मेहराबों के काम से, ताकि वह नगर के केवल समतल और नीचे भागों तक न पहुँचे। बहुत थोड़ी मेहराबें अब भी खड़ी हैं: कुछ को पहले के काम से निकाले चौकोर पत्थर से भी उठाया जा सकता है; कुछ भाग, मुझे लगता है, ईंट से करना होगा, क्योंकि वह आसान भी है और सस्ता भी।")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "सिनोपे के लोग, मेरे स्वामी, पानी की कमी में हैं; लगता है कि अच्छा और प्रचुर पानी सोलहवें मील के पत्थर से लाया जा सकता है। फिर भी स्रोत से ही एक हज़ार कदम से कुछ अधिक लंबा एक स्थान संदिग्ध और नरम है, जिसकी जाँच मैंने फ़िलहाल थोड़े खर्च में कराने का आदेश दिया है कि क्या वह काम को ले और सँभाल सकता है। हमारी देखरेख में जुटाया धन कम नहीं पड़ेगा, यदि आप, मेरे स्वामी, एक बहुत प्यासी बस्ती के स्वास्थ्य और आनंद के लिए इस प्रकार के काम को अनुमति दें।")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "पत्थर और ईंट की मेहराबें",
  },
  {
    kicker: '3.5', title: "प्लिनी के चिकित्सक के लिए नागरिकता", sub: "पत्र 10.5, 10.6 और 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "पिछले वर्ष, मेरे स्वामी, बहुत गंभीर बीमारी से, जीवन के खतरे तक, पीड़ित होकर मैंने एक चिकित्सक रखा; उसकी देखभाल और लगन के बदले मैं बराबर आभार केवल आपकी कृपा के उपकार से ही चुका सकता हूँ। इसलिए मैं प्रार्थना करता हूँ कि आप उसे रोमन नागरिकता दें। क्योंकि वह विदेशी स्थिति का है, एक विदेशी स्त्री द्वारा मुक्त किया गया। उसका नाम हार्पोक्रास है; उसकी संरक्षिका थेओन की पुत्री थेरमूथिस थी, जिसका बहुत पहले निधन हो चुका है।")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "मैंने निश्चय किया है, सम्राटों की प्रथा के अनुसार, कि अलेक्ज़ेंड्रियाई नागरिकता यों ही नहीं दूँगा। पर चूँकि तुम हार्पोक्रास, अपने चिकित्सक, के लिए रोमन नागरिकता पहले ही पा चुके हो, मैं तुम्हारे इस अनुरोध को भी मना नहीं कर सकता। तुम्हें मुझे बताना होगा कि वह किस ज़िले से है, ताकि मैं मिस्र के प्रीफ़ेक्ट अपने मित्र पोम्पेयस प्लांता को तुम्हारे लिए पत्र भेज सकूँ।")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "पहले अलेक्ज़ेंड्रियाई, फिर रोमन",
  },
  {
    kicker: '3.6', title: "कैल्पर्निया को पत्र", sub: "पत्र 6.4 और 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "पर अब तुम्हारी अनुपस्थिति और तुम्हारी अस्वस्थता, दोनों का विचार मुझे अनिश्चित और तरह-तरह की चिंता से डराता है। मैं हर बात से डरता हूँ, हर बात की कल्पना करता हूँ, और, जैसा डरने वालों का स्वभाव है, मैं वही गढ़ता हूँ जिससे मैं सबसे अधिक भयभीत हूँ। इसलिए मैं और अधिक आग्रह से कहता हूँ कि मेरे भय का ख्याल रखो, हर दिन एक या दो पत्रों से। क्योंकि पढ़ते समय मैं अधिक शांत रहूँगा, और पढ़ते ही फिर डर जाऊँगा।")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "तुम लिखती हो कि मेरी अनुपस्थिति से तुम कम नहीं दुखी हो और तुम्हारे पास एक ही सांत्वना है, कि मेरी जगह तुम मेरी पुस्तकें थामे रहती हो, अक्सर मेरे स्थान पर भी रख देती हो। मुझे अच्छा लगता है कि तुम हमें याद करती हो, अच्छा लगता है कि तुम इन सहारों में चैन पाती हो; मैं बदले में तुम्हारे पत्र बार-बार पढ़ता हूँ और बार-बार उन्हें नए की तरह हाथों में लेता हूँ। पर इससे मैं तुम्हारी चाह में और अधिक जल उठता हूँ: क्योंकि जिसके पत्रों में इतनी मिठास है, उसकी बातचीत में कितना माधुर्य होगा! फिर भी, जितनी बार हो सके लिखो, चाहे यह मुझे इतना आनंद देता है कि पीड़ा देता है।")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "आते-जाते पत्र",
  },
];

export const PLATES = {
  province: { text: "बिथिनिया-पोंतस, प्लिनी का प्रांत, काला सागर के दक्षिणी तट पर, अब तुर्किये में।", facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} ई.`]] },
  places: { text: "पत्रों के स्थान: रोम (ट्राजन), निकोमीडिया और सिनोपे (जलसेतु), एथेंस और कार्थेज (7.27), अलेक्ज़ेंड्रिया (हार्पोक्रास)।", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "कर्शियस रूफ़स, जब आकृति प्रकट हुई तब गरीब और अज्ञात, आगे चलकर अफ़्रीका का राज्यपाल।", facts: () => [] },
  africa: { text: "आकृति: “Africam se futurorum praenuntiam dixit”, उसने कहा कि वह अफ़्रीका है, भविष्य बताने वाली।", facts: () => [] },
  prophecy: { text: "उसने जो बताया, हर एक क्रम से पूरा हुआ: “Facta sunt omnia।”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "एथेंस का घर, योजना में: आँगन के चारों ओर कमरे।", facts: () => [] },
  area: { text: "वह आँगन जहाँ भूत गायब हुआ और हड्डियाँ मिलीं।", facts: () => [] },
  athenodorus: { text: "दार्शनिक अथेनोडोरस, लिखते हुए ताकि उसका मन भय न गढ़े (7.27.7)।", facts: () => [] },
  ghost: { text: "प्रेत (idolon): ज़ंजीरों में बँधा एक बूढ़ा, उँगली से इशारा करता हुआ।", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "मुक्त दास का भाई और दास लड़का, दोनों रात में मुँडे हुए (7.27.12-13)।", facts: () => [] },
  hair: { text: "कटे हुए बाल, भोर में मिले (7.27.12-13)।", facts: () => [] },
  scrinium: { text: "डोमिशियन की मेज़, जहाँ प्लिनी के विरुद्ध एक आरोप मिला (7.27.14)।", facts: () => [] },
  spring: { text: "शुद्ध झरना, इतना ऊँचा कि पानी ऊपरी नगर तक पहुँच सके।", facts: () => [] },
  arches: { text: "मेहराबें: कुछ अब भी चौकोर पत्थर में खड़ी हैं, बाकी ईंट में बनाई जानी हैं, आसान और सस्ती (10.37.2)।", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "मेहराबों के ऊपर की नहर पानी ले जाती है।", facts: () => [["सिनोपे", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "हार्पोक्रास का रास्ता: विदेशी स्त्री द्वारा मुक्त, फिर अलेक्ज़ेंड्रियाई, फिर रोमन नागरिक।", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "हार्पोक्रास, प्लिनी का चिकित्सक (iatraliptes), एक मिस्री मुक्त दास।", facts: () => [] },
  pliny: { text: "प्लिनी, अपने काम के कारण रोम में रुका हुआ।", facts: () => [] },
  calpurnia: { text: "कैल्पर्निया, कैम्पानिया में स्वस्थ होती हुई।", facts: () => [] },
  epistulae: { text: "आते-जाते पत्र: वह दिन में एक या दो तक माँगता है (6.4.5)।", facts: () => [["एक दिन", `${M.PER_DAY} तक`]] },
  libelli: { text: "उसकी पुस्तकें, जिन्हें वह उसकी जगह थामती है (6.7.1)।", facts: () => [] },
};
