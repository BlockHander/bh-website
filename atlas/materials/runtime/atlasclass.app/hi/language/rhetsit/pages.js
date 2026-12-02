// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "Atlas के लिए लिखा गया") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "संप्रेषण की परिस्थिति", sub: "लेखक, श्रोता-वर्ग, प्रेरक घटना, उद्देश्य",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "एक रेटोरिकल स्थिति",
  },
  {
    kicker: "1.A · छह घटक", title: "रेटोरिकल स्थिति", sub: "प्रेरक घटना, लेखक, संदेश, उद्देश्य, श्रोता-वर्ग, संदर्भ",
    body: `
      <p class="lede">किसी पाठ की रेटोरिकल स्थिति सामूहिक रूप से छह चीज़ों को कहते हैं: प्रेरक घटना (exigence), उद्देश्य, श्रोता-वर्ग, लेखक, संदर्भ और संदेश।</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>एक असली मामला लें। अगस्त 1862 में, गृहयुद्ध के सोलह महीने बाद, <i>New York Tribune</i> के संपादक Horace Greeley ने राष्ट्रपति Lincoln के नाम एक खुला पत्र छापा जिसमें माँग की गई कि वे दासता के विरुद्ध कदम उठाएँ। Lincoln ने सार्वजनिक रूप से उत्तर दिया:</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      ${tbl(['', "इस पत्र में"], [['exigence', "Greeley का सार्वजनिक पत्र जिसमें उन पर अस्पष्ट नीति का आरोप था"], ['writer', "राष्ट्रपति, एक पुराने मित्र और आलोचक को लिखते हुए"], ['message', "उनका एकमात्र लक्ष्य संघ को बचाना है"], ['purpose', "अपनी नीति के बारे में संदेह को सार्वजनिक रूप से खत्म करना"], ['audience', "Greeley, और देख रहे अख़बारों के पाठक"], ['context', "अगस्त 1862, युद्ध बुरी तरह चल रहा; छपाई में एक उत्तर"]])}
      <p>घटक एक-दूसरे पर निर्भर हैं। चूँकि Greeley ने एक अख़बार <i>के ज़रिए</i> लिखा, इसलिए Lincoln का असली श्रोता-वर्ग भी जनता थी, और एक सार्वजनिक श्रोता-वर्ग ने तय किया कि राष्ट्रपति क्या कह सकता है। “strategic writing choices based on that situation” का यही अर्थ है।</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "छह घटक, एक स्थिति",
  },
  {
    kicker: "1.A · प्रेरक घटना (exigence)", title: "प्रेरक घटना (exigence)", sub: "जो किसी पाठ को प्रेरित करती है",
    body: `
      <p class="lede"><b>प्रेरक घटना (exigence)</b> रेटोरिकल स्थिति का वह भाग है जो किसी लेखक को पाठ रचने के लिए प्रेरित, उत्तेजित या प्रवृत्त करता है।</p>
      <p>यह आमतौर पर विशिष्ट होती है: एक घटना, एक संकट, एक निर्णय, कोई दूसरा पाठ, बोलने का निमंत्रण। आकृति में एक घटना छल्ले भेजती है। वे सबके पास पहुँचते हैं, पर केवल लेखक उत्तर देता है, और मेज़ से एक पाठ उठता है।</p>
      <p>2 अप्रैल 1917 को Woodrow Wilson ने कांग्रेस के विशेष सत्र को अपना भाषण अपनी प्रेरक घटना का नाम लेकर शुरू किया:</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, address to Congress, April 2, 1917")}
      <p>प्रेरक घटना जर्मनी का अप्रतिबंधित पनडुब्बी युद्ध है, और वह निर्णय जो उसने ज़रूरी बना दिया। यह विषय (जर्मनी से युद्ध) या उद्देश्य (कांग्रेस से युद्ध की घोषणा माँगना) जैसी नहीं है।</p>
      <ul>
        <li><b>प्रेरक घटना</b> उत्तर देती है <i>अभी क्यों?</i> यह पाठ से पहले आती है।</li>
        <li><b>उद्देश्य</b> उत्तर देता है <i>किसलिए?</i> पाठ जो घटित करवाना चाहता है, वही।</li>
        <li><b>संदर्भ</b> उत्तर देता है <i>कब, कहाँ, किस अवसर पर?</i> यह पाठ को घेरे रहता है।</li>
      </ul>
      <p>परीक्षा में प्रेरक घटना वाले प्रश्न में अक्सर एक भ्रामक विकल्प होता है जो उस दौर के बारे में सच है पर उसके बारे में नहीं जिसने <i>इस</i> पाठ को प्रेरित किया। वह कारण खोजें जिस पर लेखक प्रतिक्रिया दे रहा है, जिसका नाम अक्सर परिचय-टिप्पणी या पहली पंक्तियों में आता है।</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "एक घटना जो उत्तर माँगती है",
  },
  {
    kicker: "1.A · उद्देश्य और संदेश", title: "उद्देश्य और संदेश", sub: "लेखक क्या हासिल करना चाहता है, और पाठ क्या कहता है",
    body: `
      <p class="lede">किसी पाठ का <b>उद्देश्य</b> वह है जो लेखक उससे हासिल करना चाहता है। लेखकों के एक पाठ में एक से अधिक उद्देश्य हो सकते हैं। <b>संदेश</b> वह मुख्य विचार है जो पाठ संप्रेषित करता है।</p>
      <p>उद्देश्य को एक क्रिया के रूप में बताएँ: सूचित करना, समझाना, मनाना, खंडन करना, बचाव करना, एकजुट करना, सांत्वना देना, श्रोता-वर्ग को कार्रवाई के लिए प्रेरित करना। आकृति एक संदेश को तीन छल्लों पर साधती है; जिस भी छल्ले तक वह पहुँचता है वह जलता रहता है, क्योंकि एक पाठ कई काम कर सकता है।</p>
      <p>Lincoln का Greeley को उत्तर अपना संदेश एक वाक्य में देता है:</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      <p>और यह दो उद्देश्यों का नाम लेकर समाप्त होता है, एक आधिकारिक और एक निजी:</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "वही पत्र")}
      <p>संदर्भ पढ़ें तो परतें दिखती हैं। Lincoln उस जुलाई में अपने मंत्रिमंडल को मुक्ति-उद्घोषणा का मसौदा पढ़कर सुना चुके थे; उन्होंने इस पत्र के एक महीने बाद, सितंबर में, प्रारंभिक उद्घोषणा जारी की। एक उद्देश्य था Greeley को उत्तर देना। दूसरा, जैसा कई इतिहासकार तर्क देते हैं, जनता को तैयार करना था: यदि दासों को मुक्त करने से संघ बच सकता था, तो वे अभी कह चुके थे कि वे ऐसा करेंगे।</p>
      <p>परीक्षा में एक मज़बूत उद्देश्य-कथन कार्य, श्रोता-वर्ग और प्रभाव का नाम लेता है: “to reassure anxious depositors that reopened banks are safe,” न कि “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "एक संदेश, एक से अधिक लक्ष्य",
  },
  {
    kicker: "1.A · श्रोता-वर्ग", title: "दर्शक", sub: "साझा और व्यक्तिगत विश्वास, मूल्य, ज़रूरतें और पृष्ठभूमियाँ",
    body: `
      <p class="lede">किसी पाठ के <b>श्रोता-वर्ग</b> के साझा और व्यक्तिगत विश्वास, मूल्य, ज़रूरतें और पृष्ठभूमियाँ होती हैं।</p>
      <p>आकृति हर प्यादे को उसके मूल्य का एक बैज देती है। कुछ बैज पूरे कमरे में साझा हैं (नीले); दूसरे किसी एक व्यक्ति या समूह के हैं (धूसर)। लेखक साझा बैजों पर भरोसा कर सकता है और बाकी को सँभालना पड़ता है।</p>
      <p>John F. Kennedy के उद्घाटन भाषण (20 जनवरी 1961) का श्रोता-वर्ग विशाल था, और उन्होंने उसे ऊँची आवाज़ में, समूह-दर-समूह बाँट दिया:</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, inaugural address, January 20, 1961")}
      <p>हर समूह को वही मिलता है जो उसे चाहिए: सहयोगियों को वफ़ादारी; नए स्वतंत्र राष्ट्रों को एक नई “tyranny” के विरुद्ध वचन; विरोधियों को वचन के बजाय एक अनुरोध। इन सबके नीचे वह चलता है जिसे सबमें साझा माना गया: परमाणु युग में जीवित रहने की इच्छा।</p>
      <ul>
        <li><b>इच्छित श्रोता-वर्ग</b> वह है जिसे लेखक संबोधित करता है या ध्यान में रखता है; किसी पाठ का एक प्राथमिक श्रोता-वर्ग हो सकता है और दूसरे जो सुन रहे हों।</li>
        <li>परिचय-टिप्पणी में श्रोता-वर्ग (“delivered to the graduating class of a women’s college”) साक्ष्य है। सर्वनाम भी हैं: <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>पूछें कि यह श्रोता-वर्ग पहले से क्या मानता है, किसे महत्व देता है, उसे क्या चाहिए, और वह विषय पर कौन-सी पृष्ठभूमि लाता है।</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "एक श्रोता-वर्ग, अपने मूल्यों के साथ",
  },
  {
    kicker: "1.A · संदर्भ", title: "संदर्भ", sub: "समय, स्थान और अवसर",
    body: `
      <p class="lede">लेखक किसी विशेष <b>संदर्भ</b> के भीतर पाठ रचते हैं जिसमें समय, स्थान और अवसर शामिल हैं।</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>आकृति एक संदेश को इन तीनों संदर्भों में ले जाती है, और वह हर एक में रूप बदलता है। आठ दिन के अंतर पर वही राष्ट्रपति अलग सुनाई देता है। महामंदी की गहराई में उद्घाटन के समय कैपिटल पर, Franklin Roosevelt समारोह से बोले:</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, first inaugural address, March 4, 1933")}
      <p>रेडियो पर, देश के हर बैंक को बंद करवाने के बाद, उन्होंने घर पर बैठे परिवारों से बात की:</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>अवसर अपेक्षाएँ तय करता है। उद्घाटन गंभीर, राष्ट्रीय भाषा (“consecration”) माँगता है; चिंतित जमाकर्ताओं से रेडियो वार्ता सीधी-सादी व्याख्या (“the simple fact”) माँगती है। हर प्रकार के पाठ की अपनी <b>परंपराएँ</b> भी होती हैं: पत्र में संबोधन होता है, भाषण सीधे अपने श्रोताओं को संबोधित कर सकता है, संपादकीय एक पक्ष लेता है। संदर्भ में यह भी शामिल है कि तब क्या हो रहा था: बैंकों पर भीड़, युद्ध, वह बहस जिसमें पाठ शामिल होता है।</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "एक ही तरह का संदेश, तीन संदर्भ",
  },
  {
    kicker: "1.A · लेखक", title: "लेखक", sub: "स्थिति, संबंध और साख",
    body: `
      <p class="lede"><b>लेखक</b> वह व्यक्ति है जो पाठ रचता है, और लेखक की स्थिति (भूमिका, अनुभव, श्रोता-वर्ग से संबंध) तय करती है कि श्रोता-वर्ग उसे कैसे सुनता है।</p>
      <p>लेखकों के वाक्य-रचना और शब्द-चयन प्रभावित करते हैं कि श्रोता-वर्ग उन्हें कैसे देखता है और संभवतः तर्क को कितना स्वीकार करता है। आकृति में लेखक साख के खंडों पर खड़ा है; दाईं ओर की पट्टी श्रोता-वर्ग का भरोसा है। एक भारी शब्द गिरता है और ऊपरी खंड को टेढ़ा कर देता है।</p>
      <p>Dwight Eisenhower ने अपना विदाई भाषण अपनी साख से शुरू किया:</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, विदाई भाषण (farewell address), 17 जनवरी 1961")}
      <p>वह साख ही भाषण का मर्म है। यूरोप पर मित्र-राष्ट्रों के आक्रमण का नेतृत्व करने वाले सेनापति ने फिर चेताया “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” सेना के किसी आलोचक से यह अपेक्षित होता; उनसे यह खबर थी। वे अंत के निकट इस पर फिर टिकते हैं: “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>साख (credibility)</b> यह है कि यह श्रोता-वर्ग इस विषय पर इस लेखक पर कितना भरोसा करता है। यह अनुभव, पद या विशेषज्ञता से, साझा मूल्यों से, या दूसरे पक्ष के प्रति निष्पक्षता से आ सकती है।</li>
        <li>शब्द-चयन लेखक के <b>पूर्वाग्रह</b> को दर्शा सकता है और किसी विशेष श्रोता-वर्ग के साथ साख को प्रभावित कर सकता है: एक व्यंग्यपूर्ण लेबल सहमत पाठकों को खुश कर सकता है और उन्हें खो सकता है जिनकी लेखक को ज़रूरत है।</li>
        <li>लेखक और पाठ की आवाज़ अलग हो सकती हैं। एक व्यंग्यकार ऐसे वक्ता के रूप में लिख सकता है जिससे वह घृणा करता है (पठन-प्रश्नों वाला पृष्ठ देखें)।</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "साख, और एक शब्द उसके साथ क्या करता है",
  },
  {
    kicker: "1.B · विश्वास, मूल्य, ज़रूरतें", title: "श्रोता-वर्ग के मूल्यों के लिए लिखना", sub: "कोई तर्क कैसे दिखाता है कि वह अपने श्रोता-वर्ग को समझता है",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "Mary Wollstonecraft, dedication of A Vindication of the Rights of Woman, 1792")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "एक अपील अपने मूल्य से मिलती है",
  },
  {
    kicker: "1.B · तुलनाएँ और शब्द-चयन", title: "तुलनाएँ, शब्द-चयन और पूर्वाग्रह", sub: "श्रोता-वर्ग से जुड़ना, या उसे खो देना",
    body: `
      <p class="lede">लेखक श्रोता-वर्ग से जुड़ने के प्रयास में <b>तुलनाएँ</b> (उपमाएँ, रूपक, सादृश्य, किस्से) कर सकते हैं। प्रभावी तुलनाएँ श्रोता-वर्ग द्वारा साझा और समझी जानी चाहिए ताकि लेखक का उद्देश्य आगे बढ़े।</p>
      <p>आकृति तुलना को लेखक से श्रोता-वर्ग तक एक तख़्ते की तरह बिछाती है। श्रोता-वर्ग की ओर कुछ न हो तो वह गिर जाता है; साझा अनुभव (नीले खंभे) पर वह टिकता है, और संदेश पार हो जाता है।</p>
      <p>Roosevelt की फ़ायरसाइड चैट ने बैंकों की घबराहट को ऐसे चित्रों से खत्म किया जो हर श्रोता के पास थे:</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>गद्दे को हर कोई जानता था। बॉन्ड बाज़ार से तुलना सच तो होती पर ज़्यादातर के लिए बेकार। 1895 में Booker T. Washington ने Atlanta Exposition में अपना भाषण एक ऐसे किस्से पर खड़ा किया जिसे उनके श्रोता कल्पना कर सकते थे:</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, address at the Atlanta Exposition, September 18, 1895")}
      <p>शब्द-चयन भी इसी तरह काम करता है। लेखकों के शब्द-चयन और वाक्य-रचना प्रभावित करते हैं कि श्रोता-वर्ग उन्हें कैसे देखता है, और शब्द-चयन पूर्वाग्रहों को दर्शा सकता है और किसी विशेष श्रोता-वर्ग के साथ साख को प्रभावित कर सकता है। Roosevelt घबराहट में निकासी को “hoarding” कहते हैं और कहते हैं कि वह “has become an exceedingly unfashionable pastime”: एक हल्का, थोड़ा चुटीला वाक्यांश जो श्रोताओं का अपमान किए बिना उस व्यवहार को लज्जित करता है।</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "तुलना को एक खंभा चाहिए",
  },
  {
    kicker: "1.B · एक संदेश, दो श्रोता-वर्ग", title: "एक संदेश, दो श्रोता-वर्ग", sub: "पाठक के लिए चुने गए साक्ष्य, संगठन और भाषा",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "स्कूल बोर्ड के लिए (Atlas के लिए लिखा गया)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "छात्रों के लिए (Atlas के लिए लिखा गया)")}
      ${tbl(['', "स्कूल बोर्ड", 'students'], [['evidence', "लागत, अन्य ज़िलों के परिणाम", "उनकी अपनी नींद और सुबहें"], ['organization', "पहले दावा, फिर लागत और लाभ", "पहले प्रश्न, फिर बदलाव"], ['language', "औपचारिक, अन्य पुरुष", "सीधी, मध्यम पुरुष"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "एक दावा, दो रूप",
  },
  {
    kicker: "1.A · पठन प्रश्न", title: "स्थिति पर पठन प्रश्न", sub: "परीक्षा लेखक, श्रोता-वर्ग, प्रेरक घटना और उद्देश्य के बारे में कैसे पूछती है",
    body: `
      <p class="lede">हर पठन-सेट एक परिचय-टिप्पणी से शुरू होता है: “The following passage is excerpted from …”. यह लेखक, तारीख़, और अक्सर श्रोता-वर्ग और अवसर बताती है। इसे गद्यांश का हिस्सा मानकर पढ़ें।</p>
      <p>स्थिति संबंधी प्रश्न कुछ स्थिर रूप लेते हैं:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (श्रोता-वर्ग द्वारा समझाया गया एक चयन)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>सही उत्तर <i>पूरे</i> गद्यांश पर फिट होता है। गलत उत्तर जाने-पहचाने ढंग से चूकते हैं: बहुत संकीर्ण (एक अनुच्छेद के बारे में सच), बहुत व्यापक (किसी भी पाठ के बारे में सच), सच पर उसके बारे में नहीं जिसने इस पाठ को प्रेरित किया, गलत श्रोता-वर्ग, या कोई अतिवादी शब्द जिसका गद्यांश कभी समर्थन नहीं करता।</p>
      <p>उद्देश्य वाले प्रश्न सबसे कठिन तब होते हैं जब आवाज़ लेखक की न हो। Jonathan Swift की <i>A Modest Proposal</i> (1729) एक गंभीर सुधारक की आवाज़ में शुरू होती है:</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>वक्ता का उद्देश्य यह प्रस्ताव रखना है कि गरीब अपने शिशुओं को भोजन के रूप में बेचें। Swift का उद्देश्य इसका उलटा है: अपने पाठकों को चौंकाकर यह दिखाना कि शक्तिशाली लोग आयरलैंड के गरीबों के साथ पहले ही कैसा व्यवहार करते हैं। जब कोई प्रश्न लेखक का उद्देश्य पूछता है, तो उसका मतलब Swift का उद्देश्य है।</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "हर गद्यांश से पूछने के लिए छह प्रश्न",
  },
  {
    kicker: "2.A · भूमिकाएँ", title: "भूमिका लिखना", sub: "दिशा दें, जोड़ें, केंद्रित करें",
    body: `
      <p class="lede">किसी तर्क की <b>भूमिका</b> श्रोता-वर्ग से तर्क के विषय और/या लेखक का परिचय कराती है। भूमिका तर्क की थीसिस प्रस्तुत कर सकती है।</p>
      <p>भूमिका उद्धरण, रोचक कथन, किस्से, प्रश्न, आँकड़े, डेटा, संदर्भ-सहित जानकारी या कोई परिदृश्य प्रस्तुत करके श्रोता-वर्ग को दिशा दे सकती है, जोड़ सकती है और/या केंद्रित कर सकती है। आकृति में पाठक भूमिका पर कदम रखता है, तीन सीढ़ियों (दिशा, जुड़ाव, केंद्र) और थीसिस को पार करके, मुख्य भाग शुरू होने से पहले।</p>
      <p>Henry David Thoreau “Civil Disobedience” (1849) की शुरुआत एक उद्धरण से करते हैं, फिर उसे उसके मालिकों के इरादे से आगे ले जाते हैं:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>जाना-पहचाना आदर्श-वाक्य उन पाठकों को दिशा देता है जो उसे जानते हैं; मोड़ (“not at all”) उन्हें जोड़ता है; शुरुआत का बाकी भाग सामने के मामले, मेक्सिको युद्ध, पर केंद्रित करता है।</p>
      <p>परीक्षा में, निबंध की भूमिका छोटी होती है: दो से चार वाक्य जो विषय को स्थित करें और बचाव-योग्य थीसिस पर खत्म हों। रेटोरिकल विश्लेषण में वह पाठ को स्थित करती है:</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "एक छात्र की भूमिका (Atlas के लिए लिखी गई)")}
      <p>ऐसी शुरुआतें छोड़ें जो किसी भी निबंध को शुरू कर सकती हैं (“Throughout history, people have …”)। पूछें कि इस श्रोता-वर्ग को पहले क्या चाहिए: पृष्ठभूमि, परवाह करने का कारण, या स्वयं दावा, और थीसिस शुरू में बेहतर काम करती है या अंत तक रोकी हुई।</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "भीतर लाया गया: दिशा, जुड़ाव, केंद्र",
  },
  {
    kicker: "2.A · निष्कर्ष", title: "निष्कर्ष लिखना", sub: "एक एकीकृत अंत",
    body: `
      <p class="lede">किसी तर्क का <b>निष्कर्ष</b> तर्क को एक एकीकृत अंत तक लाता है। निष्कर्ष तर्क की थीसिस प्रस्तुत कर सकता है।</p>
      <p>वह श्रोता-वर्ग को जोड़ और/या केंद्रित कर सकता है: तर्क का व्यापक संदर्भ में महत्व समझाकर, संबंध बनाकर, श्रोता-वर्ग को कार्रवाई के लिए पुकारकर, व्यवहार या दृष्टिकोण में बदलाव सुझाकर, समाधान प्रस्तावित करके, श्रोता-वर्ग के पास एक प्रभावी चित्र छोड़कर, निहितार्थ समझाकर, तर्क का सार देकर या भूमिका से जुड़कर। आकृति में, पाठक के पहुँचते ही एक चाप अंत को शुरुआत से बाँध देता है और एक तीर निबंध से परे इशारा करता है।</p>
      <p>तीन अंत, उस सूची से तीन चयन:</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "John F. Kennedy, उद्घाटन भाषण, 1961: कार्रवाई का आह्वान")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "Franklin D. Roosevelt, फ़ायरसाइड चैट, 1933: दृष्टिकोण में बदलाव, साझा")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "Woodrow Wilson, युद्ध-संदेश, 1917: सबसे बड़े संदर्भ में महत्व")}
      <p>परीक्षा में, जो निष्कर्ष केवल थीसिस दोहराता है उसे अतिरिक्त कुछ नहीं मिलता। जो तर्क को व्यापक संदर्भ में रखकर उसके निहितार्थ या सीमाएँ समझाता है, वह तर्क-रूब्रिक की पंक्ति C द्वारा परिष्कार दिखाने के नामित तरीकों में से एक है। स्कूल-शुरुआत वाले निबंध का निष्कर्ष अपनी भूमिका के अँधेरे में 7:25 के बस-स्टॉप पर लौट सकता है, अब सूर्योदय में।</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "बाहर लाया गया, और शुरुआत तक वापस",
  },
  {
    kicker: "2.B · श्रोता-वर्ग के लिए लिखना", title: "श्रोता-वर्ग की समझ दिखाना", sub: "साझा आधार, आपत्तियाँ और रजिस्टर",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "पहले से सोची गई, स्वीकार की गई और जवाब दी गई एक आपत्ति (Atlas के लिए लिखी गई)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "आपत्तियाँ, उनके टकराने से पहले ही जवाबी",
  },
  {
    kicker: "2.B · लेखन प्रश्न", title: "स्थिति पर लेखन प्रश्न", sub: "कौन-सा विकल्प इस उद्देश्य और इस श्रोता-पाठक के लिए सबसे उपयुक्त है",
    body: `
      <p class="lede">लेखन प्रश्न (writing questions) आपको क्रमांकित वाक्यों वाला एक मसौदा देते हैं और उसे सुधारने को कहते हैं। स्थिति वाले सभी प्रश्न एक ही बात पूछते हैं: इस श्रोता-पाठक के लिए कौन-सा विकल्प वही करता है जो लेखक चाहता है?</p>
      <p>इनके प्रश्न-कथन में लक्ष्य लिखा होता है। सामान्य रूप:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>इन्हें इस तरह हल करें। पहले, प्रश्न-कथन में लक्ष्य को रेखांकित करें: श्रोता-पाठक और काम। दूसरे, खाली जगह के आसपास के वाक्य पढ़ें। तीसरे, हर विकल्प को लक्ष्य के <i>दोनों</i> हिस्सों पर परखें: आकृति में चार वाक्य खाली जगह को आज़माते हैं, और सिर्फ़ एक ही फिट बैठता है। भ्रामक विकल्प (distractors) आम तौर पर अच्छे वाक्य होते हैं जो गलत काम करते हैं: दिलचस्प पर विषय से हटकर, सही पर नीरस, गलत श्रोता-पाठक के लिए प्रभावशाली, या जहाँ प्रश्न महत्व माँगता है वहाँ सिर्फ़ दोहराव।</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "एक विद्यार्थी का मसौदा (Atlas के लिए लिखा गया)")}
      <p>यदि लेखक बजट को लेकर चिंतित नगर परिषद सदस्यों से अपील करके समाप्त करना चाहता है, तो सबसे अच्छा वाक्य 4 शहर के पैसे की ओर लौटता है (“every container returned is one the city does not pay to pick up”), पार्कों की सुंदरता की ओर नहीं, चाहे वह कितनी भी सच हो।</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "चार विकल्प, एक खाली जगह",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "लेखक के आसपास की दुनिया, जहाँ घटनाएँ सबके साथ घटती हैं।", facts: () => [["आकृति में", "वह फ़र्श जिस पर वलय फैलते हैं"]] },
  event: { text: "प्रेरक स्थिति (exigence): वह जो किसी लेखक को पाठ रचने के लिए प्रेरित, उत्तेजित या बाध्य करती है।", facts: () => [['examples', "कोई घटना, संकट, निर्णय, कोई और पाठ, कोई निमंत्रण"], ['asks', "अभी क्यों?"]] },
  writer2: { text: "लेखक, जो प्रेरक स्थिति का जवाब एक पाठ से देता है।", facts: () => [["आकृति में", "वलय के पहुँचने पर एक पन्ना ऊपर उठता है"]] },
  text: { text: "पाठ: प्रेरक स्थिति के जवाब में लेखक जो रचता है।", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "अभी प्रेरित नहीं" : "लिखा जा रहा है"]] },
  others: { text: "दर्शक-मात्र। वही घटना उन तक भी पहुँचती है, पर वे उसका जवाब नहीं देते: प्रेरक स्थिति एक स्थिति की होती है, केवल एक घटना की नहीं।", facts: () => [['bystanders', '6']] },
  floor2: { text: "स्थिति (situation): एक लेखक, एक संदेश, और लेखक उससे क्या करवाना चाहता है।", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "लेखक, जो तय करता है कि पाठ किस लिए है।", facts: () => [['purpose', "लेखक क्या हासिल करना चाहता है"]] },
  aims: { text: "उद्देश्य: एक पाठ के एक से अधिक उद्देश्य हो सकते हैं। संदेश जिस भी वलय तक पहुँचता है, वह लूप के बाकी समय जलता रहता है।", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["यानी", a.verb]]; } },
  message2: { text: "संदेश: पाठ जो मुख्य विचार पहुँचाता है। लाल पट्टी उसका दावा (claim) है।", facts: () => [["एक संदेश", "कई उद्देश्य"]] },
  floor3: { text: "वह कमरा जिसमें श्रोता-पाठक वर्ग जुटता है।", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "श्रोता-पाठक वर्ग (audience): साझा और व्यक्तिगत, दोनों तरह की मान्यताएँ, मूल्य, ज़रूरतें और पृष्ठभूमियाँ।", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "हर बैज किसी व्यक्ति का एक मूल्य है। नीला: वह मूल्य जिससे यह संदेश अपील करता है। स्लेटी: बाकी मूल्य।", facts: () => [["नीले मूल्य को मानते हैं", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "अपील (appeal): ऐसा चुनाव जो श्रोता-पाठक की किसी मान्यता, मूल्य या ज़रूरत तक पहुँचता है। जो उसे मानते हैं वे उसकी ओर मुड़ते हैं।", facts: () => [["अनुनय के तरीके", "एथोस, लोगोस, पैथोस"]] },
  occasion: { text: "तीन संदर्भ: हर एक में एक समय, एक स्थान और एक अवसर।", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "वर्तमान संदर्भ, लाल रंग में: वह स्थिति जिसमें संदेश अभी है।", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "हर संदर्भ जो श्रोता-पाठक लाता है: कैपिटल पर एक भीड़, रेडियो के पास परिवार, अख़बार के पाठक।", facts: () => [["प्रति संदर्भ", "आकृति में 3"]] },
  message3: { text: "संदेश, जिसे हर संदर्भ नया रूप देता है: औपचारिक, सरल, संक्षिप्त।", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "एक लेखक और एक श्रोता-पाठक वर्ग।", facts: () => [['audience', "आकृति में 8"]] },
  standing: { text: "लेखक की साख, जो अनुभव, भूमिका और श्रोता-पाठक के साथ साझा हित से बनती है।", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "लेखक, जैसा श्रोता-पाठक उसे जानते हैं और जैसा पाठ उसे दिखाता है।", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "भारित शब्द (loaded word): पक्षपात उजागर करने वाला शब्द-चयन उन पाठकों के सामने विश्वसनीयता घटा सकता है जिनकी लेखक को सबसे ज़्यादा ज़रूरत है।", facts: () => [['example', "दूसरे पक्ष के लिए तानाकशी भरा लेबल"]] },
  audience3: { text: "श्रोता-पाठक वर्ग, जो तय कर रहा है कि इस विषय पर इस लेखक पर कितना भरोसा करे।", facts: () => [["वे तौलते हैं", "साख, निष्पक्षता, शब्द-चयन"]] },
  cred: { text: "विश्वसनीयता: यह श्रोता-पाठक वर्ग इस लेखक पर कितना भरोसा करता है। यह साख से बढ़ती है और भारित शब्द से गिरती है।", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "लेखक और श्रोता-पाठक वर्ग, एक के और दूसरे के जानने के बीच एक अंतर के साथ।", facts: () => [["पुल", "एक तुलना"]] },
  pier: { text: "साझा आधार: जो श्रोता-पाठक वर्ग पहले से जानता है या जिया है। तुलना को उसी पर टिकना होगा।", facts: () => [['example', "एक गद्दा, समुद्र में एक जहाज़"]] },
  plank: { text: "तुलना: उपमा, रूपक, सादृश्य या किस्सा, जो लेखक के विचार से श्रोता-पाठक के अनुभव तक बिछाया गया हो।", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "संदेश, एक ऐसी तुलना पर से गुज़रता हुआ जो टिकती है।", facts: () => [['crosses', "केवल साझा आधार पर"]] },
  floor5: { text: "दो कमरे, दो श्रोता-पाठक वर्ग।", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "दावा (claim): दोनों संस्करणों में एक ही पक्ष।", facts: () => [['changes', 'never']] },
  versions: { text: "दो संस्करण: एक ही दावे के इर्द-गिर्द हर श्रोता-पाठक वर्ग के लिए चुने गए साक्ष्य, संगठन और भाषा।", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "स्कूल बोर्ड: उसे मिलने वाला संस्करण दावे से शुरू होता है, फिर लागत और परिणाम।", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "विद्यार्थी: उन्हें मिलने वाला संस्करण उनकी अपनी सुबहों के बारे में एक प्रश्न से शुरू होता है।", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "भूमिका (introduction): श्रोता-पाठक वर्ग को दिशा देती है, जोड़ती है और केंद्रित करती है, किसी उद्धरण, दिलचस्प कथन, किस्से, प्रश्न, आँकड़े, संदर्भ या परिदृश्य के साथ।", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "थीसिस। यहाँ वह भूमिका को समाप्त करती है; कोई तर्क उसे इसके बजाय उपसंहार के लिए रोककर रख सकता है।", facts: () => [['where', "भूमिका या उपसंहार"]] },
  body: { text: "मुख्य भाग (body): तर्क-क्रम (line of reasoning), एक-एक अनुच्छेद करके (अध्याय 3)।", facts: () => [['paragraphs', `आकृति में ${M.BODY_N}`]] },
  outro: { text: "उपसंहार (conclusion): एकजुट अंत जो महत्व समझाता है, जोड़ बनाता है, कार्रवाई का आह्वान करता है, कोई छवि छोड़ता है, या भूमिका से जोड़ देता है।", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "फिर से शुरुआत"]] },
  reader: { text: "पाठक, जिसे भूमिका भीतर लाती है और उपसंहार बाहर ले जाता है।", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "फिर से शुरुआत"]] },
  ground: { text: "साझा आधार: वह मूल्य जो लेखक संशयी पाठकों के साथ साझा करता है, तर्क के दोनों पक्षों के नीचे।", facts: () => [['example', "हम सब चाहते हैं कि विद्यार्थी स्कूल के रास्ते में सुरक्षित रहें"]] },
  argument: { text: "लेखक का तर्क: उसके दावे, उसकी साख।", facts: () => [['claims', '3']] },
  skeptics: { text: "संशयी पाठक: श्रोता-पाठक वर्ग का वह हिस्सा जिसे जीतना तर्क के लिए सबसे ज़रूरी है।", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "आपत्ति: तर्क पर संदेह करने का पाठक का कारण।", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "आपत्ति के टकराने से पहले दिया गया जवाब: उसमें जो सच है उसकी रियायत, और एक खंडन।", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "एक मसौदा, वाक्य-दर-वाक्य, भरने के लिए एक जगह के साथ।", facts: () => [['sentences', "4, एक गायब"]] },
  gap: { text: "खाली जगह: क्या फिट बैठता है, यह प्रश्न-कथन का उद्देश्य और श्रोता-पाठक वर्ग तय करते हैं, यह नहीं कि सामान्यतः कौन-सा वाक्य सबसे अच्छा है।", facts: () => [['test', "लक्ष्य के दोनों हिस्से"]] },
  cands: { text: "चार विकल्प। एक उद्देश्य और श्रोता-पाठक वर्ग के अनुकूल है; बाकी अच्छे वाक्य हैं जो गलत काम कर रहे हैं।", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
