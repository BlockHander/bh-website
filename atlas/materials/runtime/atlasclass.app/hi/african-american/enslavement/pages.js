// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]} (${(M.FLAGS[i][1] / 1e6).toFixed(1)} मिलियन)`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: "अफ़्रीकी खोजकर्ता और संयुक्त राज्य अमेरिका तक दास-व्यापार", sub: "इकाई 2: स्वतंत्रता, दासता और प्रतिरोध, 16वीं सदी–1865",
    body: `
      <p class="lede">अमेरिका में आने वाले पहले अफ़्रीकी कई भूमिकाओं में आए: विजय के सैनिकों के रूप में, दास बनाए गए मज़दूरों के रूप में, और स्वतंत्र कुशल कारीगरों के रूप में। एक सदी के भीतर अटलांटिक दास-व्यापार ने अफ़्रीकियों को अमेरिका की ओर समुद्र पार करने वाला सबसे बड़ा समूह बना दिया, एक व्यापार जो 350 से अधिक वर्षों तक चला।</p>
      <p><b>विजय में अफ़्रीकी।</b> <b>हुआन गारिदो</b>, जो कोंगो राज्य में जन्मे थे, एक स्वतंत्र व्यक्ति के रूप में लिस्बन के रास्ते स्पेन आए और स्पेनी सेना में सेवा की; ${M.GARRIDO.florida} में वे हुआन पोंसे दे लेओन के अभियान के साथ आज के फ़्लोरिडा गए, और उस भूभाग तक पहुँचने वाले पहले ज्ञात अफ़्रीकी बने जो आगे चलकर संयुक्त राज्य अमेरिका बना। उन्होंने स्थानीय लोगों की विजय में सैनिक बनकर अपनी स्वतंत्रता बनाए रखी। <b>एस्तेवानिको</b> (एस्तेबान), ${M.ESTEVANICO.from} के एक दास बनाए गए मुसलमान, ${M.ESTEVANICO.forced} में बर्बाद हुए एक स्पेनी अभियान के चार जीवित बचे लोगों में से एक थे; वैद्य, मार्गदर्शक और अनुवादक के रूप में उन्होंने टेक्सास और दक्षिण-पश्चिम को पार किया, और स्पेनियों का विरोध कर रहे ज़ूनी लोगों ने उन्हें मार डाला। फिर भी अधिकतर अफ़्रीकी खानों और खेतों में दास बनाए गए मज़दूरों के रूप में आए, यूरोपीयों के लिए मुनाफ़ा पैदा करते हुए।</p>
      <p><b>पैमाना।</b> ${T.years[0]} और ${T.years[1]} के बीच लगभग ${(T.embarked / 1e6).toFixed(1)} मिलियन अफ़्रीकियों को ज़बरदस्ती अमेरिका जाने वाले जहाज़ों में चढ़ाया गया, लगभग ${n(T.voyages)} ज्ञात यात्राओं में, और लगभग ${(T.landed / 1e6).toFixed(1)} मिलियन समुद्र-यात्रा में जीवित बचे। 1800 के दशक से पहले अफ़्रीका से अमेरिका में किसी भी अन्य जगह से अधिक लोग आए। पाँच सबसे बड़े वाहक थे ${flag(0)}, ${flag(1)}, ${flag(2)}, ${flag(3)} और ${flag(4)}।</p>
      <p><b>संयुक्त राज्य अमेरिका तक।</b> जीवित बचे लोगों में से केवल लगभग ${pct(T.usShare)}, यानी करीब ${n(T.usArrived)} लोग, सीधे अफ़्रीका से उस भूभाग में लाए गए जो आगे चलकर संयुक्त राज्य अमेरिका बना; अधिकतर ब्राज़ील और कैरेबियन गए। सीधे आने वालों में से ${pct(T.charleston)} <b>चार्ल्सटन</b>, साउथ कैरोलिना में उतरे, जो इस व्यापार का केंद्र था।</p>
      <table class="data">
        <tr><th>अफ़्रीकी क्षेत्र</th><th>अमेरिका में आगमन का हिस्सा</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>सेनेगैम्बिया और पश्चिम-मध्य अफ़्रीका (अंगोला) ने मिलकर लगभग आधे बंदी दिए। बंदी कई जनों से आए थे, जिनमें <b>वोलोफ़</b>, <b>अकान</b>, <b>इग्बो</b> और <b>योरुबा</b> शामिल थे, और लगभग आधे उन क्षेत्रों से आए जहाँ इस्लाम या ईसाई धर्म माना जाता था। हर समूह कहाँ बसा, इसने दक्षिण के हर अश्वेत समुदाय में अफ़्रीकी भाषाओं, प्रथाओं और विश्वासों के मेल को आकार दिया।</p>
      <p>चित्र: क्षेत्र अपने आगमन के हिस्से के अनुसार <span style="color:var(--red)">लाल</span> रंग में उभरे हुए, चार्ल्सटन तक की यात्राएँ एक-एक करके खिंची हुई, और <span style="color:var(--blue)">नीले</span> रंग में ब्राज़ील और कैरेबियन, जहाँ अधिकतर बंदी उतरे।</p>
`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: "संयुक्त राज्य अमेरिका बनने वाले भूभाग तक का व्यापार",
  },
  {
    kicker: '2.3–2.4', title: "पकड़ा जाना, मध्य मार्ग और समुद्र पर प्रतिरोध", sub: "तीन चरणों की यात्रा और दास-जहाज़",
    body: `
      <p class="lede">Captives endured a journey in three parts: capture and a march to the coast, the Middle Passage across the Atlantic, and a “final passage” to the place they would be made to work.</p>
      <table class="data">
        <tr><th>passage</th><th>what it meant</th></tr>
        ${M.JOURNEY.map(j => `<tr><td>${j.name}</td><td>${j.time}</td></tr>`).join('')}
      </table>
      <p><b>Africa.</b> The trade raised the reward for violence: rulers and raiders seized neighbors and war captives to sell, sometimes armed with guns bought from Europeans. Some coastal states grew rich on the trade while interior societies lived under constant threat of capture, and communities lost the people who would have led them, raised families and carried on their traditions.</p>
      <p><b>The Middle Passage</b> could last up to ${M.BROOKS.days} days. Captives were beaten, starved, raped and crowded below decks among disease; about ${pct(M.DIED)} of those embarked died on the way (${n(T.embarked)} embarked, ${n(T.landed)} landed, by SlaveVoyages’ estimates). <b>Olaudah Equiano</b>, describing his own crossing in 1789, recalled the hold’s stench and his despair: “I now wished for the last friend, death, to relieve me.” When he refused to eat, he was flogged.</p>
      <p><b>Resistance at sea.</b> Captives resisted individually and together: hunger strikes, leaping overboard rather than live enslaved, and revolts organized across differences of language. Resistance made the trade costlier and more dangerous, and ships were built for it, with barricades, nets and guns. In ${M.AMISTAD.revolt} <b>${M.AMISTAD.leader}</b>, a ${M.AMISTAD.people} man from ${M.AMISTAD.from}, led the captives of the schooner <i>La Amistad</i> to take the ship; after two years in the courts the Supreme Court declared them free (${M.AMISTAD.decision}), a case that won the cause of abolition public sympathy.</p>
      <p><b>The diagram.</b> Abolitionists circulated the plan of the Liverpool ship <i>Brooks</i> (${M.BROOKS.year}) to show the Middle Passage’s inhumanity. It packs ${M.BROOKS.drawn} people into rows like cargo, yet diagrams like it showed only about half the number such ships carried, and left out the barricades, nets and force-feeding instruments used against resistance. Black artists since, such as Willie Cole in his woodblock <i>Stowage</i> (1997), have reworked the image to honor the ancestors.</p>
      <p><b>Writing back.</b> Formerly enslaved Africans answered in poems and in a new genre, the <b>slave narrative</b>: history, literature and political argument at once, written to end the trade, show Black humanity and claim a place in American society. Phillis Wheatley, the first African American to publish a book of poetry (${M.WHEATLEY.published}), wrote:</p>
      <!-- Phillis Wheatley, Poems on Various Subjects, Religious and Moral (London, 1773): https://www.gutenberg.org/ebooks/409 -->
      <blockquote>’Twas mercy brought me from my Pagan land,<br>Taught my benighted soul to understand<br>That there’s a God, that there’s a Saviour too:<br>Once I redemption neither sought nor knew.<br>Some view our sable race with scornful eye,<br>“Their colour is a diabolic die.”<br>Remember, Christians, Negroes, black as Cain,<br>May be refin’d, and join th’ angelic train.</blockquote>
      <p>Readers still debate the poem: it thanks providence for the crossing, yet its last lines rebuke white Christians who scorn Black people, claiming spiritual equality.</p>
      <!-- Equiano, The Interesting Narrative (1789), ch. 2: https://www.gutenberg.org/ebooks/15399 -->`,
    cam: { target: [ST.ship + 1.6, 0.6, 0.6], az: 0, el: 50, dist: 44 }, lit: 'captives', look: {}, scene: 'ship',
    fig: "दास-जहाज़ की योजना",
  },
  {
    kicker: '2.5', title: "दास नीलामियाँ और घरेलू दास-व्यापार", sub: "“दूसरा मध्य मार्ग”",
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: "घरेलू दास-व्यापार",
  },
  {
    kicker: '2.6', title: "श्रम, संस्कृति और अर्थव्यवस्था", sub: "कपास, जनगणना और संपत्ति किसके पास थी",
    body: `
      <p class="lede">दास बनाए गए लोग और उनका श्रम उत्तर और दक्षिण दोनों में अमेरिकी अर्थव्यवस्था की नींव थे, फिर भी वे और उनके वंशज उस संपत्ति से बाहर रखे गए जिसे उन्होंने मूर्त रूप दिया और पैदा किया।</p>
      <table class="data">
        <tr><th></th><th>फ़सलें</th><th>लोग कैसे काम करते थे</th><th>उससे क्या उपजा</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p><b>गैंग प्रणाली</b> में दास बनाए गए लोग निरीक्षक की निगरानी में सूर्योदय से सूर्यास्त तक साथ काम करते थे, और गति बनाए रखने के लिए समन्वित लय वाले श्रम-गीत रचते थे। <b>कार्य प्रणाली</b> में, जो तराई में चावल और नील के लिए इस्तेमाल होती थी, वे कम निगरानी में दैनिक कोटे के अनुसार अकेले काम करते थे, जिससे <b>गुल्ला</b> क्रियोल भाषा जैसी अफ़्रीका-आधारित प्रथाओं को सहेजने में मदद मिली।</p>
      <p><b>कपास और जनगणना।</b> एली व्हिटनी की कपास ओटने की मशीन (${M.GIN}) ने पूरे दक्षिण में छोटे रेशे वाली कपास को लाभदायक बना दिया, और उत्पादन बहुत बढ़ गया, ${M.COTTON[0][0]} में ${n(M.COTTON[0][1] * 1000)} गाँठों से ${M.COTTON.at(-1)[0]} में ${n(M.COTTON.at(-1)[1] * 1000)} तक। दास बनाई गई आबादी ${C1790[0]} में ${n(C1790[2])} से ${C1860[0]} में ${n(C1860[2])} हो गई, लगभग ${M.GROWTH.toFixed(1)} गुना।</p>
      <table class="data">
        <tr><th>जनगणना</th><th>दास बनाए गए</th><th>स्वतंत्र अश्वेत</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>उत्तर और दक्षिण।</b> दासता ने क्षेत्रों को आपस में बाँध रखा था। उत्तरी बैंकों, बीमा कंपनियों, जहाज़-मालिकों और कपड़ा मिलों को दास बनाए गए लोगों द्वारा उगाई कपास से मुनाफ़ा हुआ, इसलिए जिन शहरों ने अफ़्रीकी व्यापार में कम हिस्सा लिया उन्हें भी दासता की अर्थव्यवस्था से लाभ हुआ। और क्योंकि दास बनाए गए लोगों को कोई मज़दूरी नहीं मिलती थी और संपत्ति रखने का कोई कानूनी अधिकार नहीं था, दासता ने नस्ल के आधार पर संपत्ति की ऐसी खाई जमा दी जो उसके अंत के बहुत बाद तक बनी रही।</p>
      <p>चित्र: ग्राफ़ पेपर पर जनगणना, दास बनाए गए लोग <span style="color:var(--red)">लाल</span> रंग में (हर 250,000 पर आगे एक आकृति), स्वतंत्र अश्वेत लोग धूसर रंग में, और कपास <span style="color:var(--blue)">नीले</span> रंग में (हर 250,000 गाँठों पर एक गाँठ)।</p>
`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: "कपास और जनगणना, 1790–1860",
  },
  {
    kicker: '2.7–2.8', title: "दासता और अमेरिकी कानून; नस्ल का सामाजिक निर्माण", sub: "दास-संहिताएँ, ऐतिहासिक मामले और partus sequitur ventrem",
    body: `
      <p class="lede">Law made slavery what it was in the United States: race-based, inherited and lifelong. Codes and court decisions sorted people by race and tied freedom, rights and citizenship to it.</p>
      <p><b>Partus sequitur ventrem.</b> English common law gave a child its father’s status. In 1656 <b>Elizabeth Key</b>, daughter of an enslaved African mother and a free English father, sued for her freedom in Virginia and won. Six years later Virginia’s assembly settled “doubts” about such children:</p>
      <!-- Laws of Virginia, Act XII, December 1662 (Hening, Statutes at Large, vol. 2, p. 170), via Encyclopedia Virginia: https://encyclopediavirginia.org/primary-documents/negro-womens-children-to-serve-according-to-the-condition-of-the-mother-1662/ -->
      <blockquote>“all children borne in this country shalbe held bond or free only according to the condition of the mother”</blockquote>
      <p>The rule made slavery hereditary through enslaved women. It denied enslaved parents any claim to their children, let enslavers disown the children they fathered, most often through rape, and turned enslaved women’s reproductive lives into a source of profit.</p>
      <p><b>Slave codes</b> across the Americas, from Virginia’s (1705) to French Louisiana’s <b>Code Noir</b> (1724) and Spain’s Código Negro, restricted movement, gatherings, weapons and even fine clothing. After the <b>Stono Rebellion</b> (1739) South Carolina’s <b>Negro Act of 1740</b> forbade enslaved people to gather, drum, learn to read or travel abroad, presumed all Black people enslaved, and condemned to death any enslaved person who struck a white person even in self-defense. Free states, too, kept Black people down: some barred them from entering, others from voting (New York) or testifying against white people (Ohio); before the Fifteenth Amendment (1870) only Wisconsin and Iowa had let Black men vote.</p>
      <p><b>The Constitution</b> (1787) protected slavery without naming it: Article I counted “three fifths of all other Persons” for representation, and Article IV required the return of any “Person held to Service or Labour” who escaped to another state. The word “slavery” entered the Constitution only with the Thirteenth Amendment (1865), which abolished it.</p>
      <p><b>Dred Scott v. Sandford</b> (${M.DRED.decided}). Dred Scott, enslaved, sued for freedom on the ground that he had lived on free soil. The Supreme Court ruled ${M.DRED.vote} that no Black person, enslaved or free, was or could ever be a citizen. Chief Justice ${M.DRED.chief} wrote that people of African descent had long been</p>
      <!-- Dred Scott v. Sandford, 60 U.S. 393 (1857), opinion of the Court: https://www.law.cornell.edu/supremecourt/text/60/393 -->
      <blockquote>“regarded as beings of an inferior order, and altogether unfit to associate with the white race, either in social or political relations; and so far inferior, that they had no rights which the white man was bound to respect”</blockquote>
      <p><b>Race as a social construction.</b> African American Studies, like biology, treats race as socially constructed, not a clear biological division: there is more genetic variation within so-called races than between them. Racial categories grew up alongside slavery. The law, not skin color alone, defined who was Black, and states differed on how much ancestry counted until the later “one-drop rule” classed anyone with any African ancestry as Black (<b>hypodescent</b>), denying many African Americans their European and Indigenous heritage.</p>`,
    cam: { target: [ST.law + 1.6, 0.5, 1.8], az: 0, el: 26, dist: 66 }, lit: 'timeline', look: {}, scene: 'law',
    fig: "कानून, 1650–1870",
  },
  {
    kicker: '2.9–2.10', title: "अफ़्रीकी अमेरिकी संस्कृति का निर्माण; अश्वेत गौरव और नामकरण", sub: "संगीत, शिल्प, भाषा और नाम का सवाल",
    body: `
      <p class="lede">कई अफ़्रीकी जनों और यूरोपीय तथा मूल निवासी पड़ोसियों से उनकी मुठभेड़ों से, दास बनाए गए लोगों ने एक नई संस्कृति रची: अफ़्रीकी अमेरिकी।</p>
      <p><b>शिल्प और स्मृति।</b> अफ़्रीकी अमेरिकियों ने मिट्टी के बर्तनों में अफ़्रीकी सौंदर्य-बोध लाया और रज़ाई-निर्माण को कथा-कथन और स्मृति का माध्यम बनाया। कुम्हार <b>डेविड ड्रेक</b> (“Dave”), जो एजफ़ील्ड, साउथ कैरोलिना में दास बनाए गए थे, ने बड़े पत्थर-मिट्टी के मर्तबानों पर हस्ताक्षर किए और तिथि डाली, जैसे 1858 का एक मर्तबान, और कुछ पर पद्य खुदवाए, ऐसे समय में जब राज्य ने दास बनाए गए लोगों को पढ़ना सिखाना अपराध बना रखा था। तराई की कुंडलित स्वीटग्रास <b>चावल फटकने की टोकरियाँ</b> सेनेगैम्बिया के रूपों का अनुसरण करती हैं।</p>
      <p><b>वाद्य और संगीत।</b> दास बनाए गए संगीतकारों ने लौकी और खालों से पश्चिम अफ़्रीकी वाद्य फिर से बनाए: खड़खड़ियाँ, ढोल और <b>बैंजो</b>। उन्होंने ईसाई भजनों को अफ़्रीकी प्रस्तुति (<b>call and response</b>, ताली, तात्कालिक रचना, समन्वित लय) से मिलाकर आध्यात्मिक गीत (spirituals) रचे, जो गॉस्पेल और ब्लूज़ की नींव हैं; लुइज़ियाना में सेनेगैम्बियाई और पश्चिम-मध्य अफ़्रीकी लोगों ने ब्लूज़ को आकार दिया, जिसकी संगीत-प्रणाली सेनेगैम्बियाई <i>fodet</i> से मेल खाती है।</p>
      <p><b>Spirituals</b> (जिन्हें sorrow songs और jubilee songs भी कहा जाता है) ने कठिनाई और आशा को स्वर दिया, आस्था और समुदाय को जीवित रखा, और गुप्त अर्थ ढोए: मुक्ति के गीत भूमिगत रेलमार्ग से भागने की योजना का संकेत दे सकते थे। <b>भाषा</b> भी घुली-मिली: भाषाओं के पार व्यापार करने के आदी अफ़्रीकियों ने <b>गुल्ला</b> जैसी क्रियोल भाषाएँ बनाईं, जिनमें पश्चिम अफ़्रीकी और यूरोपीय बोलियाँ मिलीं।</p>
      <p><b>हम खुद को क्या कहें।</b> 1820 के दशक के अंत तक अमेरिका में अफ़्रीकी मूल के लोगों के लिए “African” सबसे आम नाम था, जिसे African Methodist Episcopal Church जैसी स्वतंत्र अश्वेत संस्थाओं ने चुना। फिर श्वेत नेताओं द्वारा स्वतंत्र अश्वेत लोगों को अफ़्रीका भेजने के लिए स्थापित <b>American Colonization Society</b> (${M.ACS}) ने इस नाम को हथियार बना दिया। कई लोगों ने यह ज़ोर देकर जवाब दिया कि वे अमेरिकी हैं, और <i>Freedom’s Journal</i> (${M.FREEDOMS_JOURNAL}), <i>The Liberator</i> और <i>The Colored American</i> को लिखे पत्रों में, और ${M.CONVENTIONS} से Colored Conventions में, उन्होंने “Colored American” जैसे नामों पर बहस की। बाद की पीढ़ियों ने Afro-American, Black और African American चुने।</p>
      <table class="data">
        <tr><th>नाम</th><th>कब उभरा</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>चित्र: अफ़्रीका से लाए गए रूप <span style="color:var(--red)">लाल</span> रंग में (बैंजो, ढोल, कुंडलित टोकरी), अमेरिका में नए बनाए गए रूप <span style="color:var(--blue)">नीले</span> रंग में (रज़ाई, ड्रेक का मर्तबान), और उनके पीछे क्रम से उभरते नाम (तिथियाँ अनुमानित)।</p>
`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: "शिल्प, संगीत और नाम",
  },
  {
    kicker: '2.11–2.13', title: "स्टोनो, फ़ोर्ट मोज़े, हैती और अमेरिका में विद्रोह", sub: "शरण और विद्रोह",
    body: `
      <p class="lede">दास बनाए गए लोग रोज़ प्रतिरोध करते थे, और कभी-कभी उठ खड़े होते थे। स्पेनी फ़्लोरिडा की स्वतंत्रता की पेशकश, हैती की क्रांति और अश्वेत चर्चों की आस्था, सबने संघर्ष को पोषित किया।</p>
      <p><b>रोज़मर्रा का प्रतिरोध।</b> दास बनाए गए लोग काम धीमा करते, औज़ार तोड़ते, खाना ले लेते और भाग जाते थे। चर्च समुदायों को जश्न मनाने, शोक करने, ख़बरें बाँटने और उत्तर में संगठित होने के लिए इकट्ठा करते थे, और इन रोज़ के कृत्यों ने उन्मूलन की ओर बढ़ते बड़े आंदोलन को सँभाले रखा।</p>
      <p><b>स्पेनी फ़्लोरिडा।</b> 1600 के दशक से कैरोलिना और जॉर्जिया में दासता से भागते लोग सेंट ऑगस्टीन (स्थापना 1565) भागने लगे, जहाँ स्पेन कैथोलिक बनने वालों को आज़ादी देता था। ${M.MOSE.y} में गवर्नर ने <b>फ़्रांसिस्को मेनेंदेज़</b> के नेतृत्व में <b>Gracia Real de Santa Teresa de Mose</b> की स्थापना की, जो एक सेनेगैम्बियाई थे और यामासी युद्ध में अंग्रेज़ों से लड़ चुके थे: फ़ोर्ट मोज़े, वर्तमान संयुक्त राज्य अमेरिका का पहला मान्यता-प्राप्त स्वतंत्र अश्वेत नगर।</p>
      <p><b>स्टोनो</b> (${M.STONO.y})। उस वादे से कुछ हद तक प्रेरित होकर, अंगोला क्षेत्र के <b>जेमी</b> ने साउथ कैरोलिना में ${M.STONO.rebels} दास बनाए गए लोगों का नेतृत्व किया, जिनमें कई कोंगो राज्य के पुर्तगाली-भाषी कैथोलिक थे, और फ़्लोरिडा की ओर कूच करते हुए बाग़ान जलाए। उपनिवेश ने विद्रोह कुचल दिया, ${M.STONO.code} की अपनी कठोर संहिता पारित की, और फ़्लोरिडा पर चढ़ाई की, ${M.MOSE.destroyed} में फ़ोर्ट मोज़े को नष्ट कर दिया।</p>
      <p><b>हैती</b> (${M.HAITI.from}–${M.HAITI.to})। दास बनाए गए लोगों का एकमात्र विद्रोह जिसने किसी औपनिवेशिक, दास-स्वामी सरकार को उखाड़ फेंका, उसने फ़्रांस के सबसे धनी उपनिवेश सेंट-डोमिंग को हैती में बदल दिया, जो दासता के बिना एक अश्वेत गणराज्य और अमेरिका का दूसरा स्वतंत्र राष्ट्र था। मरूनों ने ख़बर फैलाई और हमलों का नेतृत्व किया, और कई लड़ाके कोंगो के गृहयुद्धों में सैनिक रह चुके थे। युद्ध की कीमत ने नेपोलियन को लुइज़ियाना संयुक्त राज्य अमेरिका को बेचने के लिए प्रेरित किया (${M.HAITI.louisiana}), जिससे उसका आकार लगभग दोगुना हो गया और ज़मीन दासता के लिए खुल गई; फ़्रांस ने ${M.HAITI.abolished[0]} से ${M.HAITI.abolished[1]} तक अपने पूरे साम्राज्य में दासता समाप्त की; चीनी का उत्पादन क्यूबा, ब्राज़ील और अमेरिका की ओर चला गया। शरणार्थी, बाग़ान-मालिक अपने दास बनाए गए लोगों के साथ, बाल्टीमोर, न्यूयॉर्क और फ़िलाडेल्फ़िया पहुँचे, जिससे उन आशंकाओं को बल मिला जिन्होंने Alien and Sedition Acts (1798) पारित कराने में मदद की। हैती ने अपनी मान्यता (${M.HAITI.indemnity}) के लिए फ़्रांस को लगभग ${M.HAITI.years} वर्षों तक क्षतिपूर्ति चुकाई। कई अफ़्रीकी अमेरिकियों को हैती अमेरिकी क्रांति के अधूरे वादे का प्रमाण दिखा, और वह अश्वेत स्वतंत्रता और संप्रभुता का प्रतीक बना रहा।</p>
      <p><b>अमेरिका में विद्रोह।</b> ${M.REVOLTS[0].y} में सैंटो डोमिंगो से साउथ कैरोलिना–जॉर्जिया तट की एक स्पेनी बस्ती में लाए गए अफ़्रीकियों ने वर्तमान अमेरिका में अब तक के ज्ञात सबसे पहले विद्रोह का नेतृत्व किया और पास के मूल निवासी समुदायों में भाग गए। ${M.DESLONDES.y} में हैती से प्रेरित <b>चार्ल्स देलोंदे</b> ने <b>German Coast Uprising</b> में ${M.DESLONDES.people} तक लोगों को न्यू ऑरलियन्स की ओर बढ़ाया, जो अमेरिकी धरती पर सबसे बड़ा था, इससे पहले कि उसे हिंसक रूप से दबा दिया गया। आस्था ने चार्ल्सटन में <b>डेनमार्क वेसी</b> की नियोजित बग़ावत (1822) और वर्जीनिया में <b>नैट टर्नर</b> के विद्रोह (1831) को प्रेरित किया। ${M.CREOLE.y} में <b>मैडिसन वॉशिंगटन</b> ने वर्जीनिया से न्यू ऑरलियन्स जा रहे दास-जहाज़ <i>Creole</i> में विद्रोह का नेतृत्व किया और उसे बहामास ले गए, जहाँ ब्रिटेन ने दासता समाप्त कर दी थी (${M.CREOLE.britishAbolition}): ${M.CREOLE.freed} लोग आज़ाद हुए।</p>
      <p>चित्र: विद्रोह <span style="color:var(--red)">लाल</span> रंग में और शरणस्थल <span style="color:var(--blue)">नीले</span> रंग में, हर एक अपने वर्ष में उभरता हुआ।</p>
`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: "विद्रोह और शरणस्थल, 1526–1841",
  },
  {
    kicker: '2.14–2.15', title: "उत्तर में अश्वेत संगठन; मरून समाज", sub: "स्वतंत्र समुदाय और खुद मुक्त हुए समुदाय",
    body: `
      <p class="lede">स्वतंत्र अश्वेत लोगों ने शहरों में अपनी संस्थाएँ बनाईं, और पूरे प्रवासी समुदाय में दासता से भागे लोगों ने दास-स्वामियों की पहुँच से परे पूरे के पूरे समुदाय खड़े किए।</p>
      <p><b>स्वतंत्र समुदाय।</b> स्वतंत्र अश्वेत आबादी ${C1790[0]} में ${n(C1790[1])} से बढ़कर ${C1860[0]} में ${n(C1860[1])} हो गई, जो सभी अश्वेत अमेरिकियों का लगभग ${pct(M.FREE_1860)} थी। उत्तर की तुलना में दक्षिण में अधिक स्वतंत्र अश्वेत लोग रहते थे, पर हर जगह वे दास बनाए गए लोगों की तुलना में थोड़े थे। फ़िलाडेल्फ़िया, न्यूयॉर्क, न्यू ऑरलियन्स और अन्य शहरों में उन्होंने <b>पारस्परिक सहायता समितियाँ</b> बनाईं जिन्होंने स्कूलों, व्यवसायों और स्वतंत्र चर्चों का ख़र्च उठाया और अश्वेत लेखकों और वक्ताओं का सहारा बनीं।</p>
      <p><b>अश्वेत महिला कार्यकर्ता।</b> बॉस्टन की <b>मारिया डब्ल्यू. स्टुअर्ट</b> राजनीतिक घोषणापत्र प्रकाशित करने वाली पहली अश्वेत महिला थीं और जनता के सामने बोलने वाली पहली अमेरिकी महिलाओं में से एक। अपने व्याख्यान “Why Sit Ye Here and Die?” (${M.STEWART.speech}) में उन्होंने उत्तर में स्वतंत्र अश्वेत महिलाओं के लिए खुले तंग, निचले दर्जे के कामों का विरोध किया। अश्वेत महिला कार्यकर्ताओं ने ध्यान दिलाया कि उनके जीवन में नस्ल और लिंग के भेदभाव कैसे एक-दूसरे को काटते हैं; उन्होंने उन्मूलन और महिला अधिकार दोनों के लिए लड़ाई लड़ी, मताधिकार आंदोलन का रास्ता खोला और नस्ल, लिंग और वर्ग पर उन बहसों की आहट दी जो आज भी अफ़्रीकी अमेरिकी राजनीति के केंद्र में हैं।</p>
      <p><b>मरून।</b> जो लोग दासता से भागकर छिपी जगहों में आज़ाद रहते थे, उन्हें <b>मरून</b> कहा जाता था। कुछ समुदाय कुछ वर्ष टिके, कुछ एक सदी तक; उनमें खुद मुक्त हुए लोग और उनके बीच स्वतंत्र जन्मे लोग शामिल थे, और उनमें अफ़्रीका-आधारित भाषाएँ और प्रथाएँ घुलीं-मिलीं और फली-फूलीं, तब भी जब मरून बीमारी, भूख और पकड़े जाने के लगातार ख़तरे का सामना करते रहे।</p>
      <table class="data">
        <tr><th>समुदाय</th><th>कहाँ और कब</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>स्पेनी अमेरिका में मरूनों को <i>palenques</i> और ब्राज़ील में <i>quilombos</i> कहा जाता था, जहाँ <b>पालमारेस</b> लगभग एक सदी टिका। उनके नेताओं ने अपनी स्वतंत्रता की रक्षा के लिए युद्ध किया, जैसे <b>बायानो</b> ने पनामा में स्पेन के विरुद्ध और <b>रानी नैनी</b> ने जमैका में अंग्रेज़ों के विरुद्ध; दूसरों ने ऐसी संधियाँ कीं जिन्होंने उन्हें दास-विद्रोह दबाने में मदद करने को बाध्य किया।</p>
      <p>चित्र: मरून समुदाय <span style="color:var(--blue)">नीले</span> रंग में, उन दास-समाजों के ऊपर, जिनसे वे भागे थे और जो <span style="color:var(--red)">लाल</span> रंग में हैं, एक-एक करके प्रकट होते हुए।</p>
`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: "प्रवासी समुदाय भर में मरून समुदाय",
  },
  {
    kicker: '2.16–2.18', title: "ब्राज़ील, मूल निवासी क्षेत्र और प्रवासन पर बहस", sub: "प्रवासी समुदायों की तुलना, और कहाँ स्वतंत्र हुआ जाए",
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: "ब्राज़ील, इंडियन टेरिटरी और प्रवासन मार्ग",
  },
  {
    kicker: '2.19–2.20', title: "उग्र प्रतिरोध, उन्मूलनवाद और भूमिगत रेलमार्ग", sub: "Walker, Garnet, Tubman",
    body: `
      <p class="lede">Some Black abolitionists answered slavery’s daily violence with calls for direct action, even revolt; thousands of freedom seekers took that action themselves.</p>
      <p><b>Radical resistance.</b> In the 1830s and 1840s advocates of radical resistance rejected <b>moral suasion</b>, the strategy of changing hearts by appeals to conscience, and urged enslaved people to win freedom by any means, violence included. <b>David Walker</b>’s <i>Appeal to the Coloured Citizens of the World</i> (1829), smuggled into the South sewn into sailors’ clothing, answered Thomas Jefferson’s claims of Black inferiority, addressed the whole diaspora, and rejected colonization:</p>
      <!-- David Walker, Appeal (Boston, 3rd edition, 1830): https://docsouth.unc.edu/nc/walker/walker.html -->
      <blockquote>“America is more our country, than it is the whites—we have enriched it with our blood and tears.”</blockquote>
      <p>At the National Convention of Colored Citizens in Buffalo in 1843, <b>Henry Highland Garnet</b> called on the enslaved to rise: “Let your motto be resistance! resistance! resistance!” The convention, divided, declined by a narrow vote to adopt the address.</p>
      <!-- Garnet, An Address to the Slaves of the United States of America (1843; printed 1848 with Walker's Appeal): https://cuny.manifoldapp.org/read/an-address-to-the-slaves-of-the-united-states-of-america -->
      <p>Frederick Douglass, at first a moral-suasion abolitionist, came to agree that freedom had to be taken. In 1857 he told a celebration of West Indian emancipation:</p>
      <!-- Frederick Douglass, "West India Emancipation," Canandaigua, N.Y., August 3, 1857: https://en.wikisource.org/wiki/West_India_Emancipation -->
      <blockquote>“If there is no struggle there is no progress. … Power concedes nothing without a demand. It never did and it never will.”</blockquote>
      <p><b>The Underground Railroad</b> was a covert network of Black and white abolitionists who gave transportation, shelter and other help to people fleeing the South for the free North, Canada and Mexico. An estimated ${n(M.UGRR.reached)} people reached freedom through it; it was larger than early accounts suggested, and it ran on freedom seekers’ own determination, since they took the first step. So many escaped that Congress passed the Fugitive Slave Acts of ${M.UGRR.fsa[0]} and ${M.UGRR.fsa[1]}, which let enslavers seize them even in free states.</p>
      <p><b>Harriet Tubman</b> escaped from Maryland in ${M.UGRR.tubman.escaped} and went back again and again, guiding family and others north and signaling with spirituals. The CED gives at least ${M.UGRR.tubman.trips} trips and about ${M.UGRR.tubman.people} people. Because the work was secret, counts differ: Sarah Bradford’s biography, based on interviews with Tubman, gave larger numbers, while the historian Kate Clifford Larson counts about 13 trips and some 70 people. In the Civil War she served the Union as a scout, spy and nurse, and in the <b>Combahee River raid</b> (${M.UGRR.tubman.combahee}), which freed ${M.UGRR.tubman.freed} people, she became the first American woman to lead a major military operation.</p>
      <p>The figure: the slave states in <span style="color:var(--red)">red</span>, free soil in <span style="color:var(--blue)">blue</span>, and three routes north and south to freedom.</p>`,
    cam: { target: [ST.atl - 8.4, 0, -4.6], az: 0, el: 58, dist: 32 }, lit: 'ugrr', look: look('ugrr'), scene: 'ugrr',
    fig: "भूमिगत रेलमार्ग",
  },
  {
    kicker: '2.21–2.22', title: "दास-आत्मकथाओं में कला, फ़ोटोग्राफ़ी और लिंग", sub: "शब्दों और चित्रों में आत्म-चित्र",
    body: `
      <p class="lede">Formerly enslaved writers and activists made their own images: narratives that argued for freedom, and photographs that showed them as citizens.</p>
      <p><b>Photography.</b> Nineteenth-century Black leaders took up the new technology to counter racist caricatures, presenting themselves with dignity as citizens worthy of equal rights. <b>Frederick Douglass</b> was the most photographed American man of his century. <b>Sojourner Truth</b> sold <i>cartes de visite</i>, small card-mounted portraits, to fund her work, alongside speaking tours and recruiting Black soldiers; her portraits made Black women’s leadership visible. Portraits of Truth, Douglass and <b>Harriet Tubman</b> showed what freedom made possible, and contemporary artists keep reworking these leaders’ images.</p>
      <p><b>The narratives</b> told of suffering under slavery, of learning to read and of escape, stressing enslaved people’s humanity to win readers to abolition. Gender shaped them. Men’s narratives, like Douglass’s, emphasized autonomy and manhood; women’s narratives worked within nineteenth-century ideals of modesty and domestic life to expose what those ideals hid: enslaved women’s constant vulnerability to sexual violence. Laws against rape did not protect enslaved women, who resisted by fighting back, by using plants to end pregnancies, by running away with their children and, in extremity, by infanticide.</p>
      <p><b>Harriet Jacobs</b>, as “${M.JACOBS.pseudonym},” published <i>Incidents in the Life of a Slave Girl, Written by Herself</i> (${M.JACOBS.published}), the first narrative by an enslaved African American woman. To escape her enslaver’s pursuit she hid for nearly ${M.JACOBS.hidden} years in a tiny garret in her grandmother’s house.</p>
      <!-- Harriet A. Jacobs, Incidents in the Life of a Slave Girl (Boston, 1861): https://www.gutenberg.org/ebooks/11030 -->
      <blockquote>“Slavery is terrible for men; but it is far more terrible for women.”</blockquote>
      <p>She ended, turning the domestic novel’s convention on its head: “Reader, my story ends with freedom; not in the usual way, with marriage.” Women’s narratives in the US and the Caribbean, such as <i>The History of Mary Prince</i> (1831), advanced both abolition and feminism.</p>
      <table class="data">
        <tr><th>year</th><th>book</th><th>by</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.y}</td><td><i>${b.title}</i></td><td>${b.who}</td></tr>`).join('')}
      </table>
      <p>The figure: books by women in <span style="color:var(--red)">red</span> and by men in <span style="color:var(--blue)">blue</span>, shelved as they appeared, and a carte de visite.</p>`,
    cam: { target: [ST.shelf + 0.2, 1.1, 0.6], az: 0, el: 18, dist: 33 }, lit: 'women', look: {}, scene: 'shelf',
    fig: "आत्मकथाएँ और चित्र",
  },
  {
    kicker: '2.23', title: "गृहयुद्ध और अश्वेत समुदाय", sub: "स्वतंत्रता और नागरिकता के लिए लड़ाई",
    body: `
      <p class="lede">अफ़्रीकी अमेरिकियों ने गृहयुद्ध को दासता के विरुद्ध युद्ध बना दिया: संघीय पंक्तियों की ओर भागकर, सेना के लिए काम करके और उनकी सेवा-शुश्रूषा करके, और उसमें लड़कर।</p>
      <p>सेनाओं के पास आते ही हज़ारों दास बनाए गए लोग संघीय पंक्तियों की ओर भाग गए। पुरुषों ने सैनिकों और मज़दूरों के रूप में सेवा की; महिलाओं ने रसोइयों, नर्सों, धोबिनों और जासूसों के रूप में। उत्तर के स्वतंत्र अश्वेत समुदायों ने दासता से भागे शरणार्थियों के लिए धन जुटाया और स्कूल स्थापित करने और चिकित्सा देने दक्षिण गए।</p>
      <p><b>सैनिक।</b> पहले लड़ने से रोके गए अश्वेत पुरुषों को तब भर्ती किया गया जब संघ को आदमियों की ज़रूरत पड़ी, खासकर Emancipation Proclamation (${M.EMANCIPATION}) के बाद। थल और नौसेना में सेवा करने वाले लगभग ${n(M.USCT.total)} में से करीब ${n(M.USCT.free)} उत्तर के स्वतंत्र पुरुष थे और लगभग ${n(M.USCT.freed)} संघीय सैनिकों और घोषणा द्वारा मुक्त किए गए पूर्व दास। वे असमान शर्तों पर भर्ती हुए: एक अश्वेत सैनिक को प्रति माह $${M.USCT.payBlack} मिलते थे जबकि श्वेत सिपाही को $${M.USCT.payWhite}, जब तक कि कांग्रेस ने ${M.USCT.equalPay} में वेतन बराबर नहीं किया, और पकड़े गए अश्वेत सैनिकों को दासता या मृत्यु का ख़तरा था। कई के लिए सेवा ने नागरिकता के उनके दावे को सिद्ध किया। 54th Massachusetts, जिसमें फ़्रेडरिक डगलस के दो बेटे सेवा कर रहे थे, ने ${M.FORT_WAGNER} में फ़ोर्ट वैगनर पर धावा बोला।</p>
      <p><b>घर पर।</b> उत्तर के अश्वेत समुदायों का सामना उन लोगों की हिंसा से हुआ जो अश्वेत सैन्य सेवा और नागरिकता के विरोधी थे; ${M.DRAFT_RIOTS} के न्यूयॉर्क ड्राफ़्ट दंगों में, मुख्यतः आयरिश आप्रवासी मज़दूरों की भीड़ों ने, जो भर्ती से नाराज़ थे, अश्वेत मोहल्लों पर हमला किया और अश्वेत न्यूयॉर्कवासियों को मार डाला। अश्वेत सैनिकों को संघ को बचाने और दासता समाप्त करने पर स्थायी गर्व था, हालाँकि उनका सम्मान देर से हुआ; पॉल लॉरेंस डनबार की “The Colored Soldiers” (1895) जैसी कविताएँ और युद्ध की तस्वीरें उनकी सेवा को सहेजती हैं।</p>
      <p>चित्र: हर ${n(M.USCT.per)} सैनिकों पर एक आकृति, उत्तर के स्वतंत्र लोग <span style="color:var(--blue)">नीले</span> रंग में और पूर्व में दास बनाए गए पुरुष <span style="color:var(--red)">लाल</span> रंग में; उनके बग़ल में एक महीने का वेतन।</p>
`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: "संघ के अश्वेत सैनिक",
  },
  {
    kicker: '2.24', title: "स्वतंत्रता-दिवस", sub: "स्वतंत्रता के निरंतर संघर्ष का स्मरण",
    body: `
      <p class="lede">Slavery ended in stages, and African Americans have marked each with celebrations of their own: freedom days.</p>
      <p>The <b>Emancipation Proclamation</b> (January 1, 1863) was a war measure: it freed people held in the Confederate states still at war. Slavery went on in the border states loyal to the Union until the <b>Thirteenth Amendment</b> (ratified December 6, 1865), which freed about ${n(M.ENSLAVED_1865)} people, nearly a third of the South’s population:</p>
      <!-- US Constitution, Amendment XIII, section 1 (1865): https://www.archives.gov/milestone-documents/13th-amendment -->
      <blockquote>“Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction.”</blockquote>
      <p>The amendment did not reach the nearly ${n(M.IT_ENSLAVED)} people enslaved by Indigenous nations; treaties ended slavery in Indian Territory in ${M.IT_TREATIES}, without making the freed people tribal citizens.</p>
      <p><b>Juneteenth.</b> On June 19, ${M.JUNETEENTH.y}, Union general Gordon Granger read General Order No. 3 in Galveston, Texas, the last state of the rebellion to hear the news:</p>
      <!-- General Order No. 3, June 19, 1865 (National Archives): https://www.archives.gov/news/articles/juneteenth-original-document -->
      <blockquote>“The people of Texas are informed that, in accordance with a proclamation from the Executive of the United States, all slaves are free. This involves an absolute equality of personal rights and rights of property between former masters and slaves …”</blockquote>
      <p>It was the first such document to speak of racial equality. Early Juneteenths, also called Jubilee Day and Emancipation Day, brought spirituals, new clothes as a sign of freedom, feasting and dancing. It became a federal holiday in ${M.JUNETEENTH.holiday}, more than 150 years after the first celebration.</p>
      <p><b>Many freedom days.</b> African Americans had celebrated freedom days since New York’s abolition was marked on July 5, 1827, and abolitionists kept the First of August for emancipation in the British West Indies (1834). Freedom days honor the ancestors’ part in ending slavery, the embrace of a fraught freedom amid continuing struggles for equal rights, and the joy and validation communities found among themselves despite the nation’s slow recognition.</p>
      <table class="data">
        <tr><th>day</th><th>marks</th><th>since</th></tr>
        ${M.DAYS.map(d => `<tr><td>${d.name}</td><td>${d.what}</td><td>${d.y}</td></tr>`).join('')}
      </table>
      <p>The figure: the year as a wheel, with US freedom days in <span style="color:var(--red)">red</span> and the West Indies’ First of August in <span style="color:var(--blue)">blue</span>.</p>`,
    cam: { target: [ST.days - 0.6, 0, 0.4], az: 0, el: 62, dist: 30 }, lit: 'usdays', look: {}, scene: 'days',
    fig: "वर्ष भर के स्वतंत्रता-दिवस",
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: "वे अफ़्रीकी क्षेत्र जहाँ से बंदी सीधे उस भूभाग तक लाए गए जो संयुक्त राज्य अमेरिका बना, आगमन के अपने हिस्से के अनुसार उभरे हुए (CED का नक्शा, SlaveVoyages के आँकड़ों से)। सेनेगैम्बिया और पश्चिम-मध्य अफ़्रीका ने लगभग आधे बंदी दिए; 2.7% का मूल अज्ञात है।", facts: regFacts },
  landings: { text: "ब्राज़ील और कैरेबियन, जहाँ अधिकांश बंदी उतरे: अकेले ब्राज़ील ने समुद्र-यात्रा में जीवित बचे सभी लोगों में से लगभग आधे को लिया।", facts: () => [["ब्राज़ील को", "लगभग आधे"], ["सीधे अमेरिका को", `about ${pct(T.usShare)}`]] },
  crossings: { text: "चार्ल्सटन तक की समुद्री यात्राएँ, क्षेत्र-दर-क्षेत्र खिंची हुई। मार्ग योजनाबद्ध हैं: जहाज़ कई रास्तों से और कई बंदरगाहों तक गए।", facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ["से भेजे गए", r.portName], ["अमेरिका में आगमन का हिस्सा", `${r.share}%`]]; } },
  charleston: { text: "चार्ल्सटन, साउथ कैरोलिना: संयुक्त राज्य अमेरिका में इस व्यापार का केंद्र।", facts: () => [["सीधे अफ़्रीका से आगमन", pct(T.charleston)], ["अमेरिका का कुल", `about ${n(T.usArrived)}`]] },
  lowersouth: { text: "निचला दक्षिण (CED की सूची): साउथ कैरोलिना, जॉर्जिया, फ़्लोरिडा, अलबामा, मिसिसिपी, लुइज़ियाना और टेक्सास। कपास और चीनी ने इसे लोगों का ख़रीदार बनाया।", facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: "ऊपरी दक्षिण, जिसके दास-स्वामियों ने लोगों को दक्षिण में बेचा क्योंकि तंबाकू की ज़मीनें घिस गईं और कपास के दाम बढ़े।", facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: "घरेलू दास-व्यापार: कॉफ़ल नैचेज़ तक ज़मीन के रास्ते चले, और जहाज़ फ़्लोरिडा का चक्कर लगाकर न्यू ऑरलियन्स तक गए।", facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ["स्थानांतरित, 1808–1860", `over ${n(M.DOM.moved)}`], ["बनाम सीधे अफ़्रीका से", `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: "सेंट-डोमिंग, फ़्रांस का सबसे धनी उपनिवेश, हैती बन जाता है: दास बनाए गए लोगों का एकमात्र विद्रोह जिसने किसी दास-स्वामी उपनिवेश को उखाड़ फेंका।", facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ["लुइज़ियाना बेचा गया", `${M.HAITI.louisiana}`], ["फ़्रांस को क्षतिपूर्ति", `${M.HAITI.indemnity} से, लगभग ${M.HAITI.years} वर्ष`]] },
  revolts: { text: "दास बनाए गए लोगों के विद्रोह, हर एक अपने वर्ष में उभरता हुआ।", facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: "स्वतंत्रता के स्थान: स्पेनी फ़्लोरिडा में फ़ोर्ट मोज़े (1738) और बहामास, जहाँ 1841 में Creole के लोग आज़ाद हुए।", facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ["Creole", `${M.CREOLE.y}`]] },
  maroons: { text: "मरून समुदाय: खुद मुक्त हुए लोग जो प्रवासी समुदाय भर में दलदलों, पहाड़ों और जंगलों में आज़ाद रहते थे।", facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ["कहाँ, कब", m.note]]; } },
  plantations: { text: "वे दास-समाज जिनसे मरून भागे: अमेरिकी दक्षिण, कैरेबियन और ब्राज़ील का बाग़ान तट।", facts: () => [] },
  brazil: { text: "ब्राज़ील: मध्य मार्ग में जीवित बचे लोगों में से लगभग आधे यहीं उतरे; अमेरिका में दासता समाप्त करने वाला यह अंतिम देश था।", facts: () => [['abolition', `${M.BRAZIL.abolished}`], ["Malê विद्रोह", `${M.BRAZIL.male}`], ["पाल्मारेस", `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: "इंडियन टेरिटरी (वर्तमान ओक्लाहोमा), जहाँ संघीय सरकार ने चेरोकी, चिकासॉ, चॉक्टॉ, मस्कोगी (क्रीक) और सेमिनोल राष्ट्रों को उन लोगों के साथ बसाया जिन्हें उनमें से कुछ ने दास बनाया था।", facts: () => [["राष्ट्रों द्वारा दास बनाए गए", `nearly ${n(M.IT_ENSLAVED)}`], ["दासता समाप्त", `${M.IT_TREATIES} treaties`]] },
  emigration: { text: "प्रवासन और उपनिवेशीकरण: नीले रंग में अश्वेत नेतृत्व वाले उपक्रम, धूसर रंग में श्वेत नेतृत्व वाली American Colonization Society का लाइबेरिया।", facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: "स्वतंत्र भूमि: 1860 के स्वतंत्र राज्य, कनाडा (1834 से पूरे ब्रिटिश साम्राज्य में दासता समाप्त) और मेक्सिको (उन्मूलन, 1829)।", facts: () => [["स्वतंत्र राज्य", `${M.FREE.length}`]] },
  slavestates: { text: "1860 के पंद्रह दास राज्य।", facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: "अनेक मार्गों में से तीन: मैरीलैंड के ईस्टर्न शोर से फ़िलाडेल्फ़िया और न्यूयॉर्क के रास्ते सेंट कैथरींस, कनाडा तक (टबमैन का उत्तर का मार्ग); केंटकी से ओहायो पार करके डेट्रॉइट तक; टेक्सास से मेक्सिको में।", facts: () => [["आज़ादी तक पहुँचे", `अनुमानित ${n(M.UGRR.reached)}`], ["Fugitive Slave Acts", M.UGRR.fsa.join(', ')]] },
  ship: { text: "Brooks छपाई के अनुसार दास-जहाज़ के दो डेक योजना-रूप में। एक योजनाबद्ध चित्र, छपाई की प्रतिलिपि नहीं।", facts: () => [['crossing', `${M.BROOKS.days} दिन तक`]] },
  captives: { text: "1789 की छपाई में खींचे गए लोग, जैसे-जैसे उन्हें ठूँसा गया, पंक्ति-दर-पंक्ति भरे हुए: ऐसे जहाज़ों में लदे लोगों का लगभग आधा।", facts: s => [["अब तक खींचे गए", `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ["समुद्र-यात्रा में मरे", `about ${pct(M.DIED)}`]] },
  omitted: { text: "आरेखों ने क्या छोड़ दिया: वह बैरिकेड जिसके पीछे विद्रोह में चालक-दल हट जाता था, रेलिंग पर जाल जो बंदियों को समुद्र में कूदने से रोकते थे, और बंदूकें।", facts: () => [] },
  journey: { text: "तीन चरणों की यात्रा: पकड़ा जाना और तट तक पैदल यात्रा, मध्य मार्ग (Middle Passage), और भीतरी इलाकों तक अंतिम यात्रा।", facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: "सवार हुए और उतरे, 1501–1866 (SlaveVoyages के अनुमान)।", facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: "जनगणना में गिने गए दास बनाए गए लोग: 1808 के आयात-प्रतिबंध के बाद आबादी मुख्यतः जन्मों से बढ़ी।", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: "जनगणना में गिने गए स्वतंत्र अश्वेत लोग।", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: "प्रति वर्ष कपास की गाँठें (Historical Statistics of the United States)। शृंखला 1850 पर रुक जाती है; उसके बाद स्रोत अलग-अलग हैं।", facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: "संहिताएँ, मामले और संशोधन, 1650–1870: पट्टी के ऊपर लाल पिन दासता को और कसते हैं, नीचे नीले पिन उसे चुनौती देते या समाप्त करते हैं।", facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: "Partus sequitur ventrem: बच्चे को माँ की हैसियत मिलती थी। स्वतंत्र पिता, जो अक्सर खुद दास-स्वामी होते थे, अपनी स्वतंत्रता आगे नहीं दे सकते थे, और वंश दास बना रहता है।", facts: () => [["वर्जीनिया", '1662'], ["अंग्रेज़ी सामान्य कानून", "पिता की हैसियत"]] },
  african: { text: "पश्चिम और मध्य अफ़्रीका से लाए गए रूप: लौकी का बैंजो, ढोल, कुंडलित स्वीटग्रास की टोकरी।", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: "अमेरिका में नए बनाए गए रूप: टाँकों से जुड़ी रज़ाई, और डेविड ड्रेक के हस्ताक्षरित और खुदे हुए पत्थर-मिट्टी के बर्तन।", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: "वे नाम जो अफ़्रीकी अमेरिकियों ने खुद चुने, जिस क्रम में वे उभरे। युग अनुमानित हैं; कई एक साथ प्रयोग में थे।", facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: "महिलाओं की पुस्तकें: फिलिस व्हीटली की कविताएँ, मैरी प्रिंस और सोजर्नर ट्रुथ की आत्मकथाएँ, हैरियट जैकब्स की Incidents।", facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: "पुरुषों की पुस्तकें: इक्वियानो, वॉकर, डगलस, नॉर्थप।", facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: "Carte de visite: कार्ड पर चढ़ी एक छोटी तस्वीर, हज़ारों की संख्या में बेची और बदली गई। सोजर्नर ट्रुथ ने अपने काम के लिए धन जुटाने हेतु अपनी तस्वीरें बेचीं।", facts: () => [['size', "लगभग 2½ × 4 in"], ['use', "बेची, बदली, संग्रह की गईं"]] },
  freemen: { text: "उत्तर के स्वतंत्र अश्वेत पुरुष: सेवा करने वाले 200,000 में से लगभग 50,000।", facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: "पूर्व में दास बनाए गए पुरुष, संघीय सैनिकों और Emancipation Proclamation द्वारा मुक्त किए गए: लगभग 150,000।", facts: s => [['served', `about ${n(M.USCT.freed)}`], ["पंक्तिबद्ध", `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: "मासिक वेतन: एक अश्वेत सैनिक को कपड़ों की कटौती के बाद $7 मिले जबकि श्वेत सिपाही को $13, जब तक कि कांग्रेस ने 1864 में वेतन बराबर नहीं किया।", facts: () => [["श्वेत सिपाही", `$${M.USCT.payWhite}`], ["अश्वेत सैनिक", `$${M.USCT.payBlack}, फिर $${M.USCT.payWhite}`]] },
  wheel: { text: "वर्ष, ऊपर जनवरी, सूचक एक बार उसके चारों ओर घूमता है।", facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: "अमेरिका के स्वतंत्रता-दिवस: Emancipation Day, Juneteenth, 5 जुलाई, और तेरहवें संशोधन का अनुमोदन।", facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: "1 अगस्त: ब्रिटिश वेस्ट इंडीज़ में मुक्ति (1834), जिसे अफ़्रीकी अमेरिकी उन्मूलनवादी लंबे समय तक मनाते रहे।", facts: () => [['since', '1834']] },
};
