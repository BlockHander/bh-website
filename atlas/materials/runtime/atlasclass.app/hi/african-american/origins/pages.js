// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are public domain; each source's
// URL is noted beside it.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yt = M.yearText, pct = x => `${Math.round(x * 100)}%`;
const sud = s => M.SUD_EVENTS.find(e => e.short === s).y, ko = s => M.KO_EVENTS.find(e => e.short === s).y, ib = s => M.IB_EVENTS.find(e => e.short === s).y;
const E = k => M.EMPIRES.find(e => e.key === k), F = M.FIELD, N = M.NJINGA, K = M.KONGO;

export const PAGES = [
  {
    kicker: '1.1–1.2', title: "African American Studies और अफ़्रीकी महाद्वीप", sub: "एक अनुशासन, और एक विविध भूदृश्य",
    body: `
      <p class="lede">African American Studies इतिहास, साहित्य, कला, धर्म, राजनीति, अर्थशास्त्र और भूगोल जैसे अनेक विषयों को विद्वत्तापूर्ण अनुसंधान की कठोरता के साथ जोड़कर संयुक्त राज्य अमेरिका में और पूरे <b>अफ़्रीकी प्रवासी समुदाय</b> (अफ़्रीकियों और उनके वंशजों द्वारा महाद्वीप के बाहर बने समुदाय) में अफ़्रीकी मूल के लोगों के इतिहास, संस्कृति और योगदान का अध्ययन करती है।</p>
      <p><b>गहरी जड़ों वाला क्षेत्र।</b> विश्वविद्यालयों के पढ़ाने से बहुत पहले अश्वेत लेखकों, कलाकारों, उपदेशकों और कार्यकर्ताओं ने अश्वेत इतिहास का अध्ययन किया और उसे लिखा। यह क्षेत्र 1960 और 1970 के दशकों में औपचारिक बना। जैसे-जैसे नागरिक अधिकार आंदोलन Black Power में बदला, अश्वेत विद्यार्थी पहली बार बड़ी संख्या में मुख्यतः श्वेत कॉलेजों में पहुँचे। <b>Black Campus movement</b> (${F.campus[0]}–${F.campus[1]}) में लाखों अश्वेत विद्यार्थियों ने, Latino, Asian और श्वेत समर्थकों के साथ, ${F.colleges.toLocaleString('en-US')} से अधिक कॉलेजों में अश्वेत इतिहास और अनुभव का अध्ययन करने के अवसर और अधिक अश्वेत विद्यार्थियों, शिक्षकों और प्रशासकों के लिए विरोध किया। Black Student Union और उसके सहयोगियों के नेतृत्व में लंबी हड़ताल के बाद <b>San Francisco State College</b> ने चार वर्षीय कॉलेज में Black Studies का पहला विभाग बनाया (CED इसे ${F.sfsu} का बताता है); Hunter College ${F.hunter} तक Black and Puerto Rican Studies पढ़ा रहा था, और National Council for Black Studies ने अपना पहला सम्मेलन ${F.ncbs} में किया।</p>
      <p>यह क्षेत्र <b>अफ़्रीका</b> से शुरू होता है: मानवता की जन्मभूमि और अफ़्रीकी अमेरिकियों का पूर्वजों का घर। African American Studies का अनुसंधान प्रारंभिक अफ़्रीका को इतिहास-रहित स्थान मानने की पुरानी भ्रांति को दूर करता है। वह एक विविध महाद्वीप का दस्तावेज़ प्रस्तुत करता है, जटिल समाजों का, जो अटलांटिक पार दास व्यापार से बहुत पहले व्यापक दुनिया से जुड़े थे, और जिनके कला, वास्तुकला, प्रौद्योगिकी, राजनीति, धर्म और संगीत के नवाचार अफ़्रीकी अमेरिकियों के अनुभवों और पहचानों को आकार देते हैं।</p>
      <p><b>भूदृश्य।</b> अफ़्रीका ${M.CONTINENT.rank} महाद्वीप है (लगभग ${M.CONTINENT.mkm2} मिलियन km²), जिसकी सीमा ${M.CONTINENT.seas.slice(0, 3).join(', ')} और ${M.CONTINENT.seas[3]} से लगती है। पाँच महान नदियाँ, ${M.RIVERS.map(r => r.name).join(', ')}, इसके भीतरी क्षेत्रों को जोड़ती हैं। इसके पाँच मुख्य जलवायु क्षेत्र हैं:</p>
      <table class="data">
        <tr><th>क्षेत्र</th><th>उदाहरण</th><th>लोग कैसे रहते और व्यापार करते थे</th></tr>
        <tr><td>मरुस्थल</td><td>Sahara, Namib</td><td>${M.ZONES[2].life}</td></tr>
        <tr><td>अर्ध-शुष्क</td><td>Sahel</td><td>${M.ZONES[3].life}</td></tr>
        <tr><td>सवाना घास के मैदान</td><td>Sahel के दक्षिण का पश्चिम अफ़्रीका; पूर्वी अफ़्रीका</td><td>${M.ZONES[4].life}</td></tr>
        <tr><td>उष्णकटिबंधीय वर्षावन</td><td>Congo बेसिन; Guinea तट</td><td>${M.ZONES[1].life}</td></tr>
        <tr><td>भूमध्यसागरीय</td><td>सुदूर उत्तरी और सुदूर दक्षिणी तट</td><td>${M.ZONES[0].life}</td></tr>
      </table>
      <p><b>यह क्यों मायने रखता है।</b> जनसंख्या केंद्र तीन कारणों से <b>Sahel और सवाना</b> में पनपे: Niger जैसी नदियाँ लोगों और माल को ढोती थीं; उपजाऊ ज़मीन खेती और पालतू पशुओं के पालन को सहारा देती थी; और ये घास के मैदान उत्तर के Sahara और दक्षिण के वनों के बीच थे, इसलिए दोनों के व्यापार से जुड़ते थे। महाद्वीप के किनारों पर समुद्रों ने यही किया: Red Sea, भूमध्य सागर और Indian Ocean ने प्रारंभिक अफ़्रीकी समाजों को व्यापक दुनिया से जोड़ा।</p>
      <p>आकृति जलवायु क्षेत्रों वाला महाद्वीप है, हर क्षेत्र बारी-बारी से उभरता हुआ: <span style="color:var(--red)">लाल</span> सवाना, <span style="color:var(--blue)">नीला</span> वर्षावन, हल्का भूरा-स्लेटी अर्ध-शुष्क भूमि, गहरा भूरा-स्लेटी भूमध्यसागरीय तट, मरुस्थल सादे। पाँच नदियाँ काले रंग में खींची गई हैं। क्षेत्र एक सरलीकृत योजना हैं, जलवायु सर्वेक्षण नहीं।</p>
      <table class="data">
        <tr><th>विषय</th><th></th></tr>
        <tr><td>1.1–1.2</td><td>African American Studies क्या है? अफ़्रीकी महाद्वीप</td></tr>
        <tr><td>1.3</td><td>जनसंख्या वृद्धि और नृजातीय-भाषाई विविधता</td></tr>
        <tr><td>1.4</td><td>अफ़्रीका के प्राचीन समाज</td></tr>
        <tr><td>1.5</td><td>Sudanic साम्राज्य: Ghana, Mali और Songhai</td></tr>
        <tr><td>1.6–1.7</td><td>शिक्षण परंपराएँ; देशज ब्रह्मांड-दृष्टियाँ और धार्मिक समन्वयवाद</td></tr>
        <tr><td>1.8</td><td>दक्षिणी और पूर्वी अफ़्रीका में संस्कृति और व्यापार</td></tr>
        <tr><td>1.9–1.10</td><td>Kongo का राज्य; रिश्तेदारी और राजनीतिक नेतृत्व</td></tr>
        <tr><td>1.11</td><td>वैश्विक अफ़्रीकी</td></tr>
      </table>
      <p>Unit 1 AP परीक्षा का लगभग 20–25% है।</p>`,
    cam: { target: camAt('af', 17.5, 1), az: 0, el: 64, dist: 86 }, lit: 'savanna', look: {}, scene: 'zones',
    fig: "अफ़्रीका के जलवायु क्षेत्र और नदियाँ",
  },
  {
    kicker: '1.3', title: "जनसंख्या वृद्धि और नृजातीय-भाषाई विविधता", sub: `Bantu विस्तार, ${yt(M.BANTU.y0)}–${yt(M.BANTU.y1)}`,
    body: `
      <p class="lede">दो हज़ार वर्षों में Bantu भाषाएँ बोलने वाले लोग पश्चिम और मध्य अफ़्रीका की अपनी मातृभूमि से महाद्वीप के दक्षिणी आधे हिस्से के बड़े भाग में फैल गए। उनकी भाषाएँ, फ़सलें और औज़ार उनके साथ गए।</p>
      <p><b>कारण।</b> तकनीकी नवाचारों, विशेषकर <b>औज़ारों</b> (बाद में लोहे के), और कृषि नवाचारों, <b>केले, रतालू और अनाजों</b> की खेती, ने पश्चिम और मध्य अफ़्रीका के किसानों को अधिक लोगों का पेट भरने में सक्षम बनाया। जनसंख्या वृद्धि ने लगभग ${yt(M.BANTU.y0)} से ${yt(M.BANTU.y1)} तक प्रवासों की एक लंबी श्रृंखला शुरू की, जिसे <b>Bantu विस्तार</b> कहते हैं। यह एक कूच नहीं, बल्कि कई पीढ़ियों में हुई कई छोटी चालें थीं, खेतिहर समुदायों द्वारा, जो पुराने गाँवों से थोड़ा आगे नए गाँव बसाते गए।</p>
      <p><b>मार्ग।</b> इतिहासकार और भाषाविद् वर्तमान Nigeria और Cameroon की सीमावर्ती भूमि से निकलती दो बड़ी धाराओं का वर्णन करते हैं: एक भूमध्यरेखीय वर्षावन से होकर दक्षिण में मध्य अफ़्रीका के Atlantic तट की ओर, और दूसरी वन के उत्तरी किनारे के साथ पूर्व में Great Lakes तक, फिर दक्षिणी अफ़्रीका की ओर। (मानचित्र पाठ्यपुस्तकों में दिया गया यह वृत्तांत दिखाता है; विवरणों का अब भी भाषाविज्ञान, पुरातत्व और आनुवंशिकी को साथ लेकर अध्ययन और बहस होती है।) अन्य भाषा-परिवारों की भूमियाँ बाहर रहीं: Sahara और उत्तरी अफ़्रीका, Horn, और दक्षिण-पश्चिम के Khoisan लोग।</p>
      <p><b>प्रभाव।</b> Bantu-भाषी लोगों का भाषाई प्रभाव पूरे महाद्वीप में फैला। आज Bantu परिवार में पश्चिम, मध्य और दक्षिणी अफ़्रीका में बोली जाने वाली ${M.BANTU.languages} भाषाएँ हैं, जिनमें ${M.BANTU_TODAY.join(', ')} शामिल हैं। समग्र रूप से अफ़्रीका हज़ारों नृजातीय समूहों और ${M.BANTU.africaLangs} भाषाओं का घर है।</p>
      <p><b>अफ़्रीकी अमेरिकियों से संबंध।</b> अफ़्रीकी अमेरिकियों की आनुवंशिक वंश-परंपरा का एक बड़ा हिस्सा पश्चिम और पश्चिम-मध्य अफ़्रीका के उन समुदायों से आता है जो Bantu परिवार की भाषाएँ बोलते हैं। जब इतिहासकार अमेरिका में Kikongo शब्दों, या नामकरण, निर्माण और उपासना के मध्य अफ़्रीकी तरीक़ों की खोज करते हैं, तब वे इसी इतिहास की खोज कर रहे होते हैं।</p>
      <p>आकृति ${yt(M.BANTU.y0)} से ${yt(M.BANTU.y1)} तक चलती है: Bantu-भाषी लोग (<span style="color:var(--red)">लाल</span>) मातृभूमि से फैलते हैं, जबकि अन्य भाषा-परिवारों की भूमियाँ <span style="color:var(--blue)">नीली</span> रहती हैं। काली रेखाएँ दो धाराएँ हैं।</p>`,
    cam: { target: camAt('af', 20, -4), az: 0, el: 62, dist: 82 }, lit: 'bantu', look: { bantu: 1 }, scene: 'bantu',
    fig: "Bantu विस्तार",
  },
  {
    kicker: '1.4', title: "अफ़्रीका के प्राचीन समाज", sub: "Nubia, Aksum और Nok",
    body: `
      <p class="lede">दुनिया के कुछ सबसे प्रारंभिक जटिल, बड़े पैमाने के समाज अफ़्रीका में उभरे। उन्होंने खनन किया, खेती की, व्यापार किया, निर्माण किया और लिखा, और वे बाद के अश्वेत लेखकों के लिए महत्वपूर्ण थे, जिन्होंने इस दावे का उत्तर दिया कि अफ़्रीका का कोई इतिहास नहीं था।</p>
      <p><b>Egypt और Nubia।</b> दोनों लगभग 3000 BCE में Nile के किनारे उभरे। वर्तमान Sudan और दक्षिणी Egypt में ऊपर की ओर बसा <b>Nubia</b> (जिसे <b>Kush</b> भी कहते हैं) Egypt के सोने और विलासिता के सामान का स्रोत था, जिसने दोनों को संघर्ष में खींचा। लगभग 750 BCE में Kush ने Egypt को जीत लिया, और उसके राजाओं ने लगभग एक सदी तक <b>पच्चीसवें राजवंश</b>, “Black Pharaohs”, के रूप में शासन किया। बाद में Kushite राजधानी दक्षिण में <b>Meroë</b> चली गई, जो लौह-निर्माण का केंद्र था, जिसने अपनी लेखन प्रणाली विकसित की और अपने शासकों को लगभग ${M.MEROE.pyramids} खड़ी ढलान वाले पिरामिडों के नीचे दफ़नाया।</p>
      <p><b>Aksum।</b> Aksumite साम्राज्य (वर्तमान Eritrea और Ethiopia) लगभग 100 BCE में उभरा। <b>Red Sea</b> ने इसे भूमध्य सागर और Roman साम्राज्य से भारत तक फैले व्यापार-जालों से जोड़ा, और इसकी स्थिति ने इसके उत्थान को बल दिया। Aksum ने अपने सिक्के ढाले और अपनी लिपि <b>Ge’ez</b> में लिखा। <b>राजा Ezana</b> के अधीन, 330 या 340 के दशक में, यह CED के शब्दों में ईसाई धर्म अपनाने वाला पहला अफ़्रीकी समाज बना, और उसने यह अपनी शर्तों पर, उपनिवेशवाद या दास व्यापार से बहुत पहले किया। Ge’ez आज भी Ethiopian Orthodox Church की धार्मिक अनुष्ठान-भाषा है। इसके तराशे हुए ग्रेनाइट स्तंभ अब भी खड़े हैं; Aksum का Obelisk लगभग ${M.AKSUM.stela} m ऊँचा है।</p>
      <p><b>Nok।</b> वर्तमान Nigeria में Nok समाज लगभग 500 BCE से पश्चिम अफ़्रीका के सबसे प्रारंभिक लौह-कर्म वाले समाजों में था। यह मिट्टी के बर्तनों, पत्थर के औज़ारों और विस्तृत केश-सज्जा और आभूषणों वाले लोगों और पशुओं की यथार्थवादी <b>terracotta मूर्तियों</b> के लिए जाना जाता है: उप-सहारा अफ़्रीका में जटिल, बसे हुए समाज का सबसे पुराना बचा हुआ प्रमाण। पुरातत्वविदों ने 1940 के दशक से इसका इतिहास उजागर किया; Nok मूर्तियों की बाद की Ife और Benin की terracotta से समानता एक संभावित वंश-परंपरा का संकेत देती है।</p>
      <p><b>प्राचीन अफ़्रीका अश्वेत लेखकों के लिए क्यों मायने रखता था।</b> 1700 के दशक के अंत से अफ़्रीकी अमेरिकी लेखकों ने इस नस्लवादी दावे का खंडन करने के लिए कि अफ़्रीकियों के पास कोई सरकार या संस्कृति नहीं थी, पवित्र और लौकिक ग्रंथों में प्राचीन अफ़्रीका की ओर संकेत किया। ये ग्रंथ African American Studies के प्रारंभिक canon का हिस्सा हैं। 1829 में David Walker ने लिखा:</p>
      <blockquote>“When we take a retrospective view of the arts and sciences—the wise legislators—the Pyramids, and other magnificent buildings—the turning of the channel of the river Nile, by the sons of Africa or of Ham, among whom learning originated, and was carried thence into Greece …”<br>— David Walker, <i>Appeal to the Coloured Citizens of the World</i>, 1829</blockquote>
      <p>बीसवीं सदी के मध्य में अफ़्रीका के प्राचीन समाजों की जटिलता दिखाने वाले अनुसंधान ने अफ़्रीकियों के स्वशासन और यूरोपीय औपनिवेशिक शक्तियों से स्वतंत्रता के दावों को आधार दिया।</p>
      <p>आकृति समाजों को 3200 BCE से 1000 CE तक एक पट्टी पर रखती है (<span style="color:var(--red)">लाल</span> Nubia, <span style="color:var(--blue)">नीला</span> Aksum, गहरा भूरा-स्लेटी Egypt, काला Nok), जिसके पीछे Meroë के पिरामिड, एक Nok सिर और Aksum का स्तंभ और सिक्का हैं। तारीख़ें अनुमानित हैं।</p>`,
    // Walker: https://docsouth.unc.edu/nc/walker/walker.html (Article II)
    cam: { target: [ST.anc + 0.4, 1.2, -0.8], az: 0, el: 38, dist: 50 }, lit: 'aksum', look: {}, scene: 'anc',
    fig: "Nubia, Nok और Aksum",
  },
  {
    kicker: '1.5', title: "Sudanic साम्राज्य: Ghana, Mali और Songhai", sub: "सोना, नमक और इस्लाम",
    body: `
      <p class="lede">सातवीं से सोलहवीं सदी के बीच पश्चिम अफ़्रीका के Sahel में तीन महान साम्राज्य बारी-बारी से उभरे, हर एक अपने पूर्ववर्ती के पतन से बढ़ता हुआ: <b>Ghana</b> (7वीं–13वीं सदी), <b>Mali</b> (13वीं–17वीं) और <b>Songhai</b> (15वीं–16वीं)।</p>
      <p><b>सोना और व्यापार।</b> वे अपने दक्षिण की खदानों के <b>सोने</b> से समृद्ध थे और वहाँ बसे थे जहाँ व्यापार मार्ग मिलते थे: ऊँट कारवाँ उत्तरी अफ़्रीका से Sahara पार करते थे, नमक (Taghaza जैसी जगहों पर खनित), ताँबा, घोड़े, कपड़ा और पुस्तकें लाते थे, और सोना, हाथीदाँत, कोला नट और दास बनाए गए लोग वापस ले जाते थे। प्राचीन Ghana वर्तमान Mauritania और Mali में था, न कि आधुनिक Republic of Ghana में, जिसने 1957 में स्वतंत्रता पर पुराने साम्राज्य का नाम लिया।</p>
      <p><b>इस्लाम।</b> उत्तरी अफ़्रीकी व्यापारी, विद्वान और प्रशासक कारवाँओं के साथ आए और इस्लाम लाए, जो पश्चिम अफ़्रीका के नगरों और दरबारों में फैला।</p>
      <p><b>Mali।</b> लगभग ${sud("सुंदियाता")} में Sundiata Keita द्वारा स्थापित Mali <b>Mansa Musa</b> (शासन ${M.MUSA.reign}; Mande भाषियों में <i>mansa</i> का अर्थ शासक है) के अधीन अपने शिखर पर पहुँचा। संपत्ति और Sahara-पार मार्गों ने उसके शासकों को शक्तिशाली उत्तरी अफ़्रीकी घोड़े पालने और इस्पात के हथियार खरीदने में सक्षम बनाया, और इस तरह पड़ोसियों पर अपनी शक्ति बढ़ाने में। Mansa Musa ने Mali को व्यापार, विद्या और सांस्कृतिक आदान-प्रदान का केंद्र बनाया। ${M.MUSA.hajj} में Cairo होकर मक्का की उनकी <b>हज</b> यात्रा से उनकी ख्याति भूमध्य सागर के पार फैल गई; दक्षिणी यूरोप के व्यापारी और मानचित्रकार Mali के सोने के लिए व्यापार की योजना बनाने लगे। ${M.CATALAN.by} द्वारा ${M.CATALAN.place} में ${M.CATALAN.y} में बनाया गया <b>Catalan Atlas</b> उन्हें सोने का मुकुट पहने, सोने का गोला थामे दिखाता है: Mali की संपत्ति और उसमें इस्लाम का स्थान, एक यूरोपीय मानचित्रकार की नज़र से।</p>
      <blockquote>“The negroes possess some admirable qualities. They are seldom unjust, and have a greater abhorrence of injustice than any other people. Their sultan shows no mercy to anyone who is guilty of the least act of it. There is complete security in their country.”<br>— Ibn Battuta, एक Moroccan यात्री, ${M.SUD_EVENTS.find(e => e.short === 'Ibn Battuta').y}–1353 में Mali पर (H. A. R. Gibb का अनुवाद, 1929)</blockquote>
      <p>Gao से शासित <b>Songhai</b> तीनों में अंतिम और सबसे बड़ा था। Sunni Ali ने ${sud("Sunni Ali")} में Timbuktu लिया; Askia Muhammad (शासन 1493–1528) ने साम्राज्य का विस्तार किया और इस्लामी विद्या को समर्थन दिया। जैसे-जैसे Portuguese जहाज़ों ने Atlantic तट की खोज की, व्यापार Sahara से समुद्र की ओर खिसकने लगा, जिसने Songhai की संपत्ति सोख ली; ${sud("Tondibi")} में एक Moroccan सेना ने Tondibi में उसे हरा दिया।</p>
      <p><b>संबंध।</b> Sudanic साम्राज्य Senegambia से वर्तमान Côte d’Ivoire और Nigeria की ओर फैले थे। उत्तरी अमेरिका में सीधे लाए गए अधिकांश दास बनाए गए अफ़्रीकी दो क्षेत्रों से आए, पश्चिम अफ़्रीका और पश्चिम-मध्य अफ़्रीका।</p>
      <p>आकृति ${M.SUD.y0} से ${M.SUD.y1} तक चलती है: Ghana (गहरा भूरा-स्लेटी) बढ़ता और घटता है, Mali (<span style="color:var(--red)">लाल</span>) उसके ऊपर उभरता है, और Songhai (<span style="color:var(--blue)">नीला</span>) Gao से फैलता है; कारवाँ Sahara पार करते हैं, और ${M.MUSA.hajj} में Mansa Musa का मक्का का मार्ग खींचा जाता है। साम्राज्यों की सीमाएँ अनुमानित हैं।</p>`,
    // Ibn Battuta: Travels in Asia and Africa 1325–1354, tr. H. A. R. Gibb (London: Routledge, 1929), via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('af', 12, 18.5), az: 0, el: 60, dist: 60 }, lit: 'mali', look: { sudan: 1 }, scene: 'sudan',
    fig: "Ghana, Mali और Songhai",
  },
  {
    kicker: '1.6–1.7', title: "शिक्षण परंपराएँ, ब्रह्मांड-दृष्टियाँ और समन्वयवाद", sub: "Timbuktu, griots और घुली-मिली आस्थाएँ",
    body: `
      <p class="lede">पश्चिम अफ़्रीकी साम्राज्यों ने ज्ञान को दो तरह से सँजोया: अपने व्यापारिक नगरों की पुस्तकों और विद्यालयों में, और griots की स्मृतियों और प्रस्तुतियों में।</p>
      <p><b>Timbuktu।</b> Mali और फिर Songhai में Timbuktu में पुस्तक व्यापार, एक विश्वविद्यालय और विद्वानों का समुदाय फला-फूला, जिसने खगोलविदों, गणितज्ञों, वास्तुकारों और विधिवेत्ताओं को आकर्षित किया। इसकी मस्जिदें, Djinguereber (लगभग ${M.LEARN.djinguereber} में शुरू) और Sankore, उपासना के साथ-साथ शिक्षा के स्थान थीं। Leo Africanus, एक उत्तरी अफ़्रीकी यात्री जो 1500 के दशक की शुरुआत में वहाँ आए, ने लिखा:</p>
      <blockquote>“Here are great store of doctors, judges, priests, and other learned men, that are bountifully maintained at the king’s cost and charges. And hither are brought divers manuscripts or written books out of Barbary, which are sold for more money than any other merchandise.”<br>— Leo Africanus, <i>A Geographical Historie of Africa</i>, John Pory का अंग्रेज़ी अनुवाद, ${M.LEARN.pory} (वर्तनी आधुनिकीकृत)</blockquote>
      <p><b>Griots</b> प्रतिष्ठित इतिहासकार, कथावाचक और संगीतकार थे, जो किसी समुदाय के इतिहास, परंपराओं और प्रथाओं को सँजोकर साझा करते थे, प्रायः kora के संगीत के साथ। Griots पुरुषों के साथ महिलाएँ भी थीं, और वे जन्म, मृत्यु और विवाह की जानकारी अपनी कथाओं में सँजोती थीं। Mande griots <b>Epic of Sundiata</b>, यानी Mali के संस्थापक की कहानी, सदियों से आगे बढ़ाते आए हैं।</p>
      <p><b>ब्रह्मांड-दृष्टियाँ और समन्वयवाद।</b> जब कुछ अफ़्रीकी समाजों के शासकों ने इस्लाम (Mali और Songhai में) या ईसाई धर्म (Kongo में) अपनाया, तो उनकी प्रजा ने प्रायः नए धर्म को देशज आध्यात्मिक विश्वासों और ब्रह्मांड-दृष्टियों के साथ मिला लिया: <b>समन्वयवाद</b>। अफ़्रीकी इन मिश्रित प्रथाओं को अमेरिका ले गए। उत्तरी अमेरिका पहुँचे दास बनाए गए अफ़्रीकियों में से लगभग ${pct(M.FAITH.christian)} अफ़्रीका के ईसाई समाजों से आए, और लगभग ${pct(M.FAITH.muslim)} मुस्लिम समाजों से।</p>
      <p>पश्चिम और पश्चिम-मध्य अफ़्रीका से जुड़ी प्रथाएँ (पूर्वजों की पूजा, भविष्यवाणी, उपचार, और सामूहिक गायन और नृत्य) ${M.SYNC.join(', ')} जैसे प्रवासी धर्मों में बची हुई हैं। दास बनाए गए अफ़्रीकी और उनके वंशज कभी-कभी विद्रोहों का नेतृत्व करने से पहले स्वयं को सशक्त करने के लिए इन आस्थाओं के अनुष्ठान करते थे। Nigeria के Yoruba लोगों में <b>oshe Shango</b>, दोधारी कुल्हाड़ी लिए एक स्त्री से सजा नृत्य-दंड, Shango का सम्मान करता है, जो बिजली और गर्जन के orisha (देवता) और Oyo के एक देवत्व-प्राप्त राजा हैं।</p>
      <p>आकृति: Timbuktu की मस्जिद और पांडुलिपियाँ (<span style="color:var(--red)">लाल</span>, इस्लाम के साथ आई विद्या), एक griot और श्रोता और एक oshe Shango (<span style="color:var(--blue)">नीला</span>, जो पहले से था), और दोनों धागे एक में गुँथते हुए।</p>`,
    // Leo Africanus: The History and Description of Africa, ed. R. Brown (Hakluyt Society, 1896), vol. 3, pp. 824–825, both sentences checked against the scan's text; source: https://archive.org/download/no94v3works01hakluoft/no94v3works01hakluoft_djvu.txt
    cam: { target: [ST.learn + 1.6, 0.6, 0.2], az: 0, el: 34, dist: 29 }, lit: 'timbuktu', look: {}, scene: 'learn',
    fig: "Timbuktu, griot और गुँथी चोटी",
  },
  {
    kicker: '1.8', title: "दक्षिणी और पूर्वी अफ़्रीका में संस्कृति और व्यापार", sub: "Great Zimbabwe और Swahili Coast",
    body: `
      <p class="lede">दूसरी सहस्राब्दी CE में दक्षिणी अफ़्रीका के भीतरी भाग के सोने और Indian Ocean के व्यापार ने Zimbabwe पठार पर एक पत्थर की राजधानी और तट पर संपन्न नगर-राज्यों की एक शृंखला बनाई।</p>
      <p><b>Great Zimbabwe।</b> Zimbabwe का राज्य और उसकी राजधानी Great Zimbabwe बारहवीं से पंद्रहवीं सदी तक फले-फूले। इसके Shona लोग सोने, हाथीदाँत और मवेशियों से संपन्न हुए, और राज्य Swahili Coast के व्यापार से जुड़ा था। यह अपनी <b>पत्थर की वास्तुकला</b> के लिए सबसे अधिक जाना जाता है: बिना गारे के जुड़े ग्रेनाइट खंडों की दीवारें, जो रक्षा देती थीं और नगर को दूरस्थ व्यापार का केंद्र बनाती थीं। <b>Great Enclosure</b>, जिसकी बाहरी दीवार का घेरा लगभग ${M.ZIMB.wall} m है और ऊँचाई ${M.ZIMB.h} m तक, धार्मिक और प्रशासनिक गतिविधि का स्थल था; उसकी <b>शंक्वाकार मीनार</b>, लगभग ${M.ZIMB.tower} m ऊँची, संभवतः अनाज-भंडार की प्रतीक थी। खंडहर Shona राजाओं की प्रतिष्ठा, स्वायत्तता और कृषि उपलब्धि के प्रतीक बने हुए हैं, और उन्होंने आधुनिक देश Zimbabwe को उसका नाम दिया।</p>
      <p><b>Swahili Coast</b> (अरबी <i>${M.SWA.name}</i>, “तट” से) Somalia से Mozambique तक फैला है। इसके नगर-राज्यों, जिनमें Mogadishu, Malindi, Mombasa, Zanzibar, Kilwa और Sofala शामिल हैं, ने अफ़्रीका के भीतरी भाग को अरब, फ़ारसी, भारतीय और चीनी व्यापारियों से जोड़ा। जहाज़ <b>मानसून</b> की हवाओं पर सवार थे: अफ़्रीका की ओर ${M.MONSOON.out} पर, घर की ओर ${M.MONSOON.home} पर। सोना, हाथीदाँत और ताँबा बाहर गए; सूती कपड़ा, मनके और चीनी चीनी-मिट्टी के बर्तन अंदर आए। ग्यारहवीं और पंद्रहवीं सदी के बीच नगर-राज्य एक साझा भाषा, <b>Swahili</b>, अरबी शब्दों से भरी एक Bantu संपर्क-भाषा, और एक साझा धर्म, इस्लाम, से एकजुट थे।</p>
      <blockquote>“The inhabitants are pious, honourable, and upright, and they have well-built wooden mosques.”<br>— Ibn Battuta, Mombasa पर, 1331 (Gibb का अनुवाद, 1929)</blockquote>
      <p><b>पतन।</b> व्यापारिक राज्यों की शक्ति ने Portuguese को आकर्षित किया। ${M.SWA.gama} में Vasco da Gama के Malindi पहुँचने के बाद Portuguese बेड़ों ने ${M.SWA.kilwaSacked} में Kilwa और Mombasa को लूटा और Indian Ocean के व्यापार को नियंत्रित करने के लिए क़िले और बस्तियाँ बनाईं; ${M.SWA.fortJesus} में Mombasa का Fort Jesus बना।</p>
      <p>आकृति: Zimbabwe का राज्य (<span style="color:var(--red)">लाल</span>) अपने Great Enclosure के साथ, Sofala और Kilwa तक ले जाया गया सोना, और Swahili नगर-राज्य (<span style="color:var(--blue)">नीले</span>) जिनकी dhow नावें मानसून के साथ Arabia और भारत जाकर लौटती हैं।</p>`,
    // Ibn Battuta on Mombasa: Gibb 1929, pp. 112–113, via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('ind', 52, -1), az: 0, el: 62, dist: 70 }, lit: 'zimbabwe', look: {}, scene: 'swahili',
    fig: "Great Zimbabwe और Swahili Coast",
  },
  {
    kicker: '1.9–1.10', title: "Kongo का राज्य; रिश्तेदारी और नेतृत्व", sub: "Kongo का Catholicism, Queen Idia और Queen Njinga",
    body: `
      <p class="lede">पश्चिम-मध्य अफ़्रीका में Kongo के राज्य ने ईसाई धर्म को अपनी शर्तों पर चुना, और Portugal के साथ उसके गठबंधन ने उसे उस Atlantic दास व्यापार में खींच लिया जिसे वह नियंत्रित नहीं कर सका।</p>
      <p><b>धर्मांतरण।</b> ${K.baptism} में राजा ${K.joao} और उनके पुत्र ${K.afonso} ने स्वेच्छा से Kongo को Roman Catholicism में परिवर्तित किया। धर्मांतरण ने Portugal के साथ व्यापार (${K.goods.join(', ')} में) और Kongo की संपत्ति को मज़बूत किया। क्योंकि कुलीनों ने अपनी इच्छा से धर्म बदला, और चर्च विदेशी क़ब्ज़े से जुड़ा नहीं था, इसलिए ईसाई धर्म को व्यापक स्वीकृति मिली, और एक विशिष्ट <b>अफ़्रीकी Catholicism</b> पनपा, जिसने ईसाई तत्वों को स्थानीय कला और संस्कृति से जोड़ा, जैसे Kongo के पीतल के क्रूस में।</p>
      <p><b>दास व्यापार।</b> सैन्य सहायता के बदले Portugal के राजाओं ने दास बनाए गए लोगों के व्यापार तक पहुँच माँगी। Kongo के कुलीन उसमें शामिल हुए, पर वे बेचे जाने वाले बंदियों की संख्या सीमित नहीं कर सके। ${K.letter} में Afonso I ने Portugal के João III को शिकायत भरा पत्र लिखा कि Portuguese व्यापारी स्वतंत्र लोगों को, यहाँ तक कि कुलीनों और राजा के अपने संबंधियों को भी, पकड़ रहे हैं और राज्य खाली हो रहा है; उन्होंने Portugal से व्यापारियों के बजाय पादरी और शिक्षक भेजने को कहा। (पत्र Portuguese में बचा है; यह उसका सारांश है।) पश्चिम-मध्य अफ़्रीका अटलांटिक-पार व्यापार के पूरे इतिहास में दास बनाए गए लोगों का सबसे बड़ा स्रोत बन गया।</p>
      <p><b>उत्तरी अमेरिका तक।</b> जो आगे चलकर United States बना, वहाँ सीधे लाए गए दास बनाए गए अफ़्रीकियों में से लगभग एक चौथाई पश्चिम-मध्य अफ़्रीका से आए, जिनमें से कई आने से पहले ही ईसाई थे। Kongo में बच्चों के नाम प्रायः संतों के नाम पर या जन्म के सप्ताह-दिन के नाम पर रखे जाते थे। इसलिए प्रारंभिक अफ़्रीकी अमेरिकियों के ईसाई नाम (Juan, João, John) भी अफ़्रीकी मूल के हो सकते हैं, जो इसका संकेत है कि रिश्तेदारी और वंश के विचार Atlantic पार कैसे गए।</p>
      <p><b>रिश्तेदारी और महिलाओं की शक्ति।</b> पश्चिम और मध्य अफ़्रीका के कई समाज विस्तारित रिश्तेदारी से जुड़े परिवार-समूहों से बने थे, और रिश्तेदारी प्रायः राजनीतिक गठबंधन का आधार थी। महिलाएँ आध्यात्मिक नेता, राजनीतिक सलाहकार, बाज़ार की व्यापारी, शिक्षक और किसान के रूप में काम करती थीं।</p>
      <table class="data">
        <tr><th></th><th>Benin की Queen Idia</th><th>Ndongo और Matamba की Queen Njinga</th></tr>
        <tr><td>कब</td><td>1400 के दशक के अंत से 1500 के दशक की शुरुआत</td><td>रानी ${N.queen}–${N.died}</td></tr>
        <tr><td>भूमिका</td><td>पहली <i>iyoba</i> (राजमाता), अपने पुत्र Oba ${M.IDIA.oba} की राजनीतिक सलाहकार</td><td>Ndongo की रानी, फिर Matamba की (${N.matamba} से), वर्तमान Angola में</td></tr>
        <tr><td>युद्ध में</td><td>सेनाओं का नेतृत्व किया; Benin की विजयों के लिए आध्यात्मिक शक्ति और औषधीय ज्ञान पर निर्भर रहीं</td><td>अपना राज्य बचाने के लिए Portugal के विरुद्ध ${N.war} वर्ष का गुरिल्ला युद्ध चलाया; संपत्ति और प्रभाव के लिए बंदियों का व्यापार किया; Portuguese दासता से भाग रहे लोगों को शरण दी, जो उनकी सेना में शामिल हुए</td></tr>
        <tr><td>विरासत</td><td>उनका 16वीं सदी का हाथीदाँत का लटकन-मुखौटा ${M.IDIA.festac} के FESTAC (Second World Black Festival of Arts and Culture) का प्रतीक बना</td><td>प्रवासी समुदाय भर में राजनीतिक और सैन्य कौशल का प्रतीक; उनके बाद लगभग ${N.after} वर्षों तक महिलाओं ने Matamba पर शासन किया</td></tr>
      </table>
      <p>Njinga सत्ता में ठीक तब आईं जब Portugal के युद्धों में पकड़े गए Ndongo के लोग, ${N.virginia} में Virginia में, अंग्रेज़ी उपनिवेशों में लाए गए दास बनाए गए अफ़्रीकियों का पहला बड़ा समूह बने।</p>
      <p>आकृति ${M.KO.y0} से ${M.KO.y1} तक चलती है: अफ़्रीकी राज्य <span style="color:var(--red)">लाल</span> में, ${K.baptism} में Mbanza Kongo में उठता एक क्रूस, Benin की Queen Idia और Ndongo तथा फिर Matamba की Queen Njinga; Portugal का उपनिवेश Angola (<span style="color:var(--blue)">नीला</span>) Luanda (${M.ANGOLA.luanda}) से बढ़ता है, और जहाज़ Mpinda और Luanda से बंदियों को बाहर ले जाते हैं। राज्यों की रूपरेखाएँ अनुमानित हैं।</p>`,
    cam: { target: camAt('af', 12, -1), az: 0, el: 60, dist: 30 }, lit: 'kongo', look: { kongo: 1 }, scene: 'kongo',
    fig: "Kongo, Benin और Ndongo",
  },
  {
    kicker: '1.11', title: "वैश्विक अफ़्रीकी", sub: "Iberia और Atlantic द्वीपों में अफ़्रीकी",
    body: `
      <p class="lede">अटलांटिक-पार दास व्यापार के शिखर पर पहुँचने से पहले ही अफ़्रीकी और यूरोपीय व्यापार, कूटनीति, शिक्षा और आस्था के लिए एक-दूसरे की भूमियों पर जाते थे, और Portugal ने दास बनाए गए अफ़्रीकियों से चलने वाली पहली बाग़ान अर्थव्यवस्थाएँ बनाईं।</p>
      <p><b>व्यापार।</b> पंद्रहवीं सदी के अंत में पश्चिम अफ़्रीकी राज्यों और Portugal के बीच सोने, सामान और दास बनाए गए लोगों का व्यापार, Sahara-पार मार्गों को दरकिनार करते हुए, लगातार बढ़ा। Portugal ने तट पर क़िले बनाए: Arguin (${M.POSTS[1].y}) और São Jorge da Mina, यानी Elmina (${M.POSTS[3].y})। अफ़्रीकी राज्य बंदियों के व्यापार से अधिक समृद्ध और शक्तिशाली हुए; दास व्यापार पदानुक्रमित पश्चिम अफ़्रीकी समाजों की एक आम विशेषता था, हालाँकि वहाँ की दासता प्रायः उस वंशानुगत, नस्लीय संपत्ति-दासता से भिन्न थी जो अमेरिका में विकसित हुई।</p>
      <p><b>यूरोप में अफ़्रीकी।</b> व्यापार ने अधिक यूरोपीयों को पश्चिम अफ़्रीका और अधिक उप-सहारा अफ़्रीकियों को <b>Lisbon</b> और <b>Seville</b> जैसे Iberian बंदरगाह नगरों में पहुँचाया। अफ़्रीकी अभिजात, राजदूत और शासकों के बच्चे, कूटनीतिक, शैक्षिक और धार्मिक मिशनों पर भूमध्यसागरीय नगरों में गए। इन नगरों में स्वतंत्र और दास बनाए गए अफ़्रीकी घरेलू सेवकों, नाविकों, पहरेदारों, मनोरंजनकर्ताओं और विक्रेताओं के रूप में काम करते थे, और कुछ नाइट बने। चित्र <b>Chafariz d’El-Rey</b> (The King’s Fountain, ${ib("Chafariz")}–1580) Lisbon की भीड़ दिखाता है: ${M.IB_PEOPLE[0].name}, ${M.IB_PEOPLE[0].what.replace(/, shown.*$/, '')}, उसके बीच से घोड़े पर निकलते हैं। CED के आँकड़े के अनुसार 1500 के दशक में Lisbon की आबादी में अफ़्रीकी ${pct(M.LISBON_SHARE.ced)} थे; अन्य इतिहासकार लगभग ${pct(M.LISBON_SHARE.low)} का अनुमान लगाते हैं। Spain में ${M.IB_PEOPLE[1].name}, ${M.IB_PEOPLE[1].what}।</p>
      <p><b>अमेरिका के लिए नमूना।</b> पंद्रहवीं सदी के मध्य में Portugal ने निर्जन Atlantic द्वीपों <b>Cabo Verde</b> (${M.POSTS[2].y}) और बाद में <b>São Tomé</b> (${M.POSTS[4].y}) को उपनिवेश बनाया, और दास बनाए गए अफ़्रीकियों से चलने वाले कपास, नील और चीनी के बाग़ान स्थापित किए। 1500 तक लगभग ${M.REMOVED_1500.toLocaleString('en-US')} दास बनाए गए अफ़्रीकी महाद्वीप से इन द्वीपों और यूरोप ले जाए जा चुके थे। द्वीपों के बाग़ान अमेरिका की दास-श्रम अर्थव्यवस्थाओं के लिए नमूना बन गए।</p>
      <p>आकृति ${M.IB.y0} से ${M.IB.y1} तक चलती है: Portugal (<span style="color:var(--blue)">नीला</span>) तट के साथ नीचे बढ़ता है, उसके क़िले और द्वीप-उपनिवेश स्थापना के साथ उभरते हैं, और एक caravel Lisbon और Elmina के बीच चलती है। Lisbon के घाट पर वहाँ लाए गए अफ़्रीकी (<span style="color:var(--red)">लाल</span>) शहर के लोगों के पास इकट्ठा होते हैं, 1500 तक अफ़्रीका से ले जाए गए हर 5,000 पर एक आकृति (एक योजनाबद्ध गणना)।</p>`,
    cam: { target: camAt('eu', -6, 22), az: 0, el: 62, dist: 50 }, lit: 'quay', look: {}, scene: 'iberia',
    fig: "Portugal, द्वीप और Lisbon",
  },
];

const zf = k => s => { const z = M.ZONES.find(x => x.key === k); return [['zone', z.name], ['life', z.life]]; };
const empFacts = k => s => { const e = E(k), y = M.sudYear(s.c); return [['flourished', `लगभग ${yt(e.d0)}–${e.d1}`], ['capital', e.capital], ["दिखाया गया वर्ष", `${Math.round(y)}`]]; };
const koFacts = s => { const y = M.koYear(s.c), e = M.koEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; };

export const PLATES = {
  med: { text: "भूमध्यसागरीय क्षेत्र: अफ़्रीका का सुदूर उत्तरी तट और सुदूर दक्षिण का Cape, जहाँ सर्दियाँ हल्की और नम तथा गर्मियाँ शुष्क होती हैं। योजनाबद्ध।", facts: zf('med') },
  forest: { text: "उष्णकटिबंधीय वर्षावन: Congo बेसिन और Guinea तट। लोग कोला के पेड़ और रतालू उगाते थे और सोना उत्तर में सवाना तक बेचते थे। योजनाबद्ध।", facts: zf('forest') },
  sahel: { text: "अर्ध-शुष्क भूमि: Sahara के दक्षिणी किनारे पर Sahel, Horn और Kalahari। यहाँ के पशुपालक पशुधन का व्यापार करते थे। योजनाबद्ध।", facts: zf('sahel') },
  savanna: { text: "सवाना घास के मैदान: मरुस्थल और वन के बीच, Niger जैसी नदियों पर, अनाज और मवेशियों के लिए उपजाऊ ज़मीन। जनसंख्या केंद्र यहाँ और Sahel में पनपे। योजनाबद्ध।", facts: zf('savanna') },
  rivers: { text: "CED की पाँच महान नदियाँ: Nile, Niger, Congo, Zambezi और Orange, जो महाद्वीप के क्षेत्रों के बीच लोगों और माल को ले जाती थीं।", facts: () => M.RIVERS.map(r => [r.name, `लगभग ${r.km.toLocaleString('en-US')} किमी`]) },
  bantu: { text: "Bantu-भाषी लोग, लगभग 1500 BCE से 500 CE के बीच वर्तमान Nigeria और Cameroon की सीमावर्ती भूमि से फैलते हुए। तारीख़ें और क्षेत्र अनुमानित हैं।", facts: s => [['year', yt(M.bantuYear(s.c))], ["आज की भाषाएँ", M.BANTU_TODAY.join(', ')]] },
  others: { text: "अन्य भाषा-परिवारों की भूमियाँ: उत्तरी अफ़्रीका और Horn में Afroasiatic, Sahel और Nile घाटी के कुछ भागों में Nilo-Saharan, दक्षिण-पश्चिम में Khoisan, और पश्चिम अफ़्रीका की अन्य Niger–Congo भाषाएँ।", facts: () => [["अफ़्रीका की भाषाएँ", M.BANTU.africaLangs]] },
  streams: { text: "पाठ्यपुस्तकों के वृत्तांत की दो धाराएँ: पश्चिम और दक्षिण में वर्षावन से होकर; पूर्व में उसके चारों ओर Great Lakes तक, फिर दक्षिण।", facts: s => [['year', yt(M.bantuYear(s.c))], ['carried', M.BANTU_TECH.join(', ')]] },
  ghana: { text: "वर्तमान Mauritania और Mali में Ghana, सोने और नमक के व्यापार पर कर लगाकर समृद्ध हुआ। यहाँ उसकी रूपरेखा अनुमानित है।", facts: empFacts('ghana') },
  mali: { text: "Mansa Musa के अधीन अपने शिखर पर Mali: Atlantic से Niger के मोड़ के पार तक, Timbuktu और Gao के साथ। यहाँ उसकी रूपरेखा अनुमानित है।", facts: empFacts('mali') },
  songhai: { text: "Gao से शासित Songhai: Tondibi (1591) तक Sudanic साम्राज्यों में अंतिम और सबसे बड़ा। यहाँ उसकी रूपरेखा अनुमानित है।", facts: empFacts('songhai') },
  towns: { text: "Sahel और Sahara के नगर: राजधानियाँ, Niger के नदी-बंदरगाह, और Taghaza की नमक की खदानें।", facts: () => M.TOWNS.map(t => [t.name, t.what]) },
  caravans: { text: "ऊँट कारवाँ कुछ ही हफ़्तों में Sahara पार करते थे: नमक और सामान दक्षिण को, सोना उत्तर को।", facts: () => [['south', M.GOODS.south.join(', ')], ['north', M.GOODS.north.join(', ')]] },
  hajj: { text: `${M.MUSA.hajj} में Mansa Musa की मक्का की तीर्थयात्रा, एक विशाल कारवाँ और बहुत सारे सोने के साथ; Cairo में इसने Mali को भूमध्य सागर के पार प्रसिद्ध कर दिया।`, facts: () => [['year', `${M.MUSA.hajj}`], ["के रास्ते", "Walata, Tuat, Cairo"], ["Catalan Atlas", `${M.CATALAN.y}`]] },
  kongo: { text: "Congo River के मुहाने के दक्षिण में Kongo का राज्य, जिसकी राजधानी Mbanza Kongo है। यहाँ उसकी रूपरेखा अनुमानित है।", facts: koFacts },
  ndongo: { text: "Kwanza River पर Ndongo, Ngola का राज्य; Njinga ने 1624 से उस पर शासन किया और, Portugal द्वारा पूर्व की ओर खदेड़े जाने पर, 1631 से Matamba पर। रूपरेखाएँ अनुमानित हैं।", facts: koFacts },
  benin: { text: "Benin का राज्य (वर्तमान Nigeria में, न कि आधुनिक Republic of Benin), जिस पर Oba Benin City से शासन करता था।", facts: () => [['iyoba', "Queen Idia, पहली"], ["Oba", M.IDIA.oba]] },
  angola: { text: "Portugal का उपनिवेश Angola, Luanda (1576) से Kwanza River के ऊपर तक, Ndongo से युद्ध और दास व्यापार पर बना।", facts: koFacts },
  cross: { text: "Kongo का Catholicism: राजा Nzinga a Nkuwu और उनके पुत्र ने 1491 में अपनाया; Kongo में बने क्रूस ईसाई और Kongo रूपों को मिलाते थे।", facts: () => [['baptism', `${K.baptism}`], ["Afonso I", K.afonsoReign]] },
  idia: { text: "Queen Idia, Benin की पहली iyoba (राजमाता): अपने पुत्र Oba Esigie की सलाहकार, उन्होंने सेनाओं का नेतृत्व किया और युद्ध में आध्यात्मिक और औषधीय ज्ञान का उपयोग किया।", facts: () => [['war', `Idah युद्ध, ${M.IDIA.war}`], ['FESTAC', `${M.IDIA.festac}`]] },
  njinga: { text: "Ndongo और Matamba की Queen Njinga: कूटनीतिज्ञ, सेनापति और लगभग चार दशकों तक रानी; वे लगभग 30 वर्ष Portugal से लड़ीं।", facts: () => [['queen', `${N.queen}–${N.died}`], ["Matamba", `from ${N.matamba}`], ["Portugal से शांति", `${N.treaty}`]] },
  slaveships: { text: "जहाज़ बंदियों को Congo के मुहाने पर Mpinda से, और बाद में Luanda से, Atlantic पार ले गए। पूरे व्यापार का सबसे बड़ा स्रोत पश्चिम-मध्य अफ़्रीका था।", facts: () => [["US तक", "लगभग एक चौथाई पश्चिम-मध्य अफ़्रीका से आए"]] },
  anctime: { text: "अफ़्रीका के प्राचीन समाज एक पट्टी पर, 3200 BCE–1000 CE। अवधियाँ अनुमानित हैं।", facts: s => { const y = M.ancYear(s.c), e = M.ancEventAt(y); return [['year', yt(y)], ['latest', e ? e.text : '—']]; } },
  meroe: { text: "Meroë, बाद की Kushite राजधानी: शाही पिरामिड, Egypt के पिरामिडों से अधिक खड़े और छोटे, हर एक के साथ एक अर्पण-कक्ष; लौह-निर्माण का केंद्र, अपनी लिपि के साथ।", facts: () => [['pyramids', `about ${M.MEROE.pyramids}`], ['script', M.MEROE.script]] },
  nok: { text: "एक Nok terracotta सिर: यथार्थवादी, विस्तृत केश-सज्जा और छिदी आँखों के साथ। Nok पश्चिम अफ़्रीका के पहले लौह-कर्म वाले समाजों में था।", facts: () => [['dated', "लगभग 900 BCE–200 CE"], ['iron', "लगभग 500 BCE से"]] },
  aksum: { text: "Aksum के ग्रेनाइट स्तंभ, झूठे दरवाज़ों और खिड़कियों वाली बहुमंज़िला इमारतों की तरह तराशे गए, शाही क़ब्रों को चिह्नित करते थे।", facts: () => [["Aksum का Obelisk", `लगभग ${M.AKSUM.stela} m`], ["Great Stele (गिरा हुआ)", `लगभग ${M.AKSUM.greatStela} m`]] },
  coin: { text: "राजा Ezana का एक सिक्का। Aksum ने अपने सिक्के ढाले; Ezana के धर्मांतरण के बाद उन पर क्रूस था।", facts: () => [["सिक्के से", "200 के दशक के अंत CE"], ["Ezana धर्म बदलते हैं", `about ${M.AKSUM.ezana}`]] },
  timbuktu: { text: "Timbuktu की एक मस्जिद, कच्ची ईंट से बनी, जिसमें दोबारा पलस्तर करते समय मचान के लिए ताड़-लकड़ी की खूँटियाँ (torons) होती हैं। Djinguereber और Sankore मस्जिदों के साथ-साथ विद्यालय भी थे।", facts: () => [["Djinguereber", `लगभग ${M.LEARN.djinguereber} में शुरू`], ["Leo Africanus", "1500 के दशक की शुरुआत में आए"]] },
  books: { text: "पांडुलिपियाँ: कानून, धर्मशास्त्र, खगोलशास्त्र, गणित और चिकित्सा की पुस्तकें Timbuktu में खरीदी, नक़ल की और पढ़ाई जाती थीं; कई पारिवारिक पुस्तकालयों में बची हैं।", facts: () => [['traded', "किसी भी अन्य माल से अधिक मूल्य पर (Leo Africanus)"]] },
  griot: { text: "kora के साथ एक griot: इतिहासकार, कथावाचक और संगीतकार, पुरुषों के साथ महिलाएँ भी, जो समुदाय के इतिहास, जन्म, मृत्यु और विवाह को सँजोते हैं।", facts: () => [['epic', "Sundiata, Mali के संस्थापक"], ['instrument', "kora, एक harp-lute (वीणा-जैसा तार वाद्य)"]] },
  wand: { text: "एक oshe Shango, Yoruba नृत्य-दंड: एक मूठ, एक स्त्री, और उसके सिर पर Shango की दोधारी कुल्हाड़ी, जो बिजली के orisha और Oyo के एक देवत्व-प्राप्त राजा हैं।", facts: () => [['people', "Yoruba (Nigeria)"], ['orisha', "Shango"]] },
  braid: { text: "समन्वयवाद: अफ़्रीका में इस्लाम और ईसाई धर्म का देशज ब्रह्मांड-दृष्टियों से मिलना, और अमेरिका में ले जाई गई मिश्रित आस्थाएँ।", facts: () => [["ईसाई समाजों से", pct(M.FAITH.christian)], ["मुस्लिम समाजों से", pct(M.FAITH.muslim)], ["अमेरिका में", M.SYNC.join(', ')]] },
  zimbabwe: { text: "Zambezi और Limpopo नदियों के बीच अपने पठार पर Zimbabwe का राज्य। यहाँ उसकी रूपरेखा अनुमानित है।", facts: () => [['flourished', `${M.ZIMB.from}–${M.ZIMB.to}`], ['people', "Shona"], ['wealth', "सोना, हाथीदाँत, मवेशी"]] },
  enclosure: { text: "Great Enclosure: सूखे पत्थर की दीवारों का एक अंडाकार, संकरे भीतरी गलियारे और शंक्वाकार मीनार के साथ, धार्मिक और प्रशासनिक जीवन के लिए।", facts: () => [["बाहरी दीवार", `लगभग ${M.ZIMB.wall} m घेरा, ${M.ZIMB.h} m तक ऊँचा`], ['tower', `लगभग ${M.ZIMB.tower} m`], ['population', M.ZIMB.pop]] },
  swahili: { text: "Swahili नगर-राज्य: Mogadishu से Sofala तक मुस्लिम, Swahili-भाषी बंदरगाह, एक-दूसरे से स्वतंत्र।", facts: () => [['language', "Swahili (Bantu)"], ['religion', "इस्लाम"], ["Portugal द्वारा लूटा गया", `${M.SWA.kilwaSacked}`]] },
  ports: { text: "Indian Ocean व्यापार के अन्य तट: Aden, Hormuz, Cambay और Calicut, और उनके पार चीन।", facts: () => M.PORTS.map(p => [p.name, `${p.lat.toFixed(1)}° N`]) },
  dhows: { text: "Dhow, सिले हुए तख़्तों वाले पालदार जहाज़, मानसून के साथ चलते थे: अफ़्रीका की ओर उत्तर-पूर्वी मानसून पर, घर की ओर दक्षिण-पश्चिमी पर।", facts: s => [['now', M.frac(s.c / (M.RUN / 2)) < 0.5 ? "अफ़्रीका की ओर यात्रा" : "घर की ओर यात्रा"], ['out', M.SWA_GOODS.out.join(', ')], ['in', M.SWA_GOODS.in.join(', ')]] },
  gold: { text: "Zimbabwe पठार का सोना, Sofala और फिर तट के साथ Kilwa तक ले जाया गया, जो व्यापार पर नियंत्रण से समृद्ध हुआ।", facts: () => [['route', "Great Zimbabwe – Sofala – Kilwa"]] },
  portugal: { text: "Portugal, जिसने 1440 के दशक से पश्चिम अफ़्रीका के साथ Atlantic व्यापार का नेतृत्व किया।", facts: s => { const y = M.ibYear(s.c), e = M.ibEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? e.text : '—']]; } },
  spain: { text: "Castile और Aragon: Lisbon की तरह Seville में भी अफ़्रीकी आबादी बड़ी थी, दास बनाए गए और स्वतंत्र।", facts: () => [['port', "सेविया"]] },
  voyage: { text: "Arguin से Guinea की खाड़ी और São Tomé तक पश्चिम अफ़्रीकी तट के साथ Portuguese यात्राएँ।", facts: s => [['year', `${Math.round(M.ibYear(s.c))}`]] },
  posts: { text: "Portugal के क़िले और द्वीप-उपनिवेश। Cabo Verde और São Tomé के निर्जन द्वीपों में दास बनाए गए अफ़्रीकियों से चलने वाले बाग़ान बसाए गए।", facts: () => M.POSTS.filter(p => !p.pt).map(p => [p.name, `${p.y}`]) },
  shuttle: { text: "Lisbon और Elmina के बीच का मार्ग: सोना और बंदी उत्तर को; कपड़ा, धातु का सामान और घोड़े दक्षिण को।", facts: () => [["एल्मिना", `${M.POSTS[3].y}`]] },
  quay: { text: "Lisbon में अफ़्रीकी: सेवक, नाविक, पहरेदार, विक्रेता, मनोरंजनकर्ता और कुछ नाइट, दास बनाए गए और स्वतंत्र। पीछे की पंक्ति 1500 तक अफ़्रीका से ले जाए गए लोगों को गिनती है, हर 5,000 पर एक आकृति (योजनाबद्ध)।", facts: s => [["1500 तक ले जाए गए", `about ${M.REMOVED_1500.toLocaleString('en-US')}`], ["Lisbon का हिस्सा", `${pct(M.LISBON_SHARE.low)}–${pct(M.LISBON_SHARE.ced)} (अनुमान)`], ['year', `${Math.round(M.ibYear(s.c))}`]] },
};
