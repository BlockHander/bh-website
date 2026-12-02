// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "विषय-वस्तु और दृष्टिकोण", sub: "कहानी का अर्थ क्या है, और उसे कौन सुना रहा है",
    body: `
      <p class="lede">कहानी केवल इतनी नहीं होती कि क्या होता है। घटनाओं के नीचे एक <b>विषयवस्तु</b> होती है, और हर कहानी एक <b>दृष्टिकोण</b> से सुनाई जाती है।</p>
      <p>इस अध्याय में एक बहुत छोटी कहानी, “The Seed Jars”, पढ़ी जाती है:</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "विवरण उठकर विषयवस्तु बन जाते हैं",
  },
  {
    kicker: "2.1 · कक्षा 6", title: "विषय और विषयवस्तु", sub: "एक शब्द, या एक संदेश",
    body: `
      <p class="lede"><b>विषय</b> वह है जिसके बारे में कहानी है, एक-दो शब्दों में। <b>विषयवस्तु</b> वह है जो कहानी उस विषय के बारे में कहती है, एक पूरे वाक्य में।</p>
      <p>“The Seed Jars” का विषय ${M.TOPIC} है। उसकी विषयवस्तु उदारता के बारे में एक कथन है: “${M.THEME}”</p>
      <p>कहानियाँ अपनी विषयवस्तु शायद ही कभी सीधे कहती हैं। आप उसका अनुमान विवरणों से लगाते हैं, ख़ासकर इससे कि क्या बदलता है और संघर्ष कैसे ख़त्म होता है। यहाँ, ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}। “${M.DETAILS.find(d => !d.theme).text}” जैसे विवरण का विषयवस्तु के नीचे रह जाना ही असल बात है: हर विवरण उसे नहीं थामता।</p>
      <p>विषयवस्तु एक अकेला शब्द (“generosity”) नहीं होती और न कथानक का सार (“a man lends seeds”)। उसे परखिए: क्या वह इस कहानी से परे जीवन पर लागू होती है?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "चार विवरण विषयवस्तु को थामते हैं",
  },
  {
    kicker: "2.2 · कक्षा 7", title: "विषयवस्तु कैसे विकसित होती है", sub: "शुरुआत, मध्य और अंत, हर एक उसमें कुछ जोड़ता है",
    body: `
      <p class="lede">विषयवस्तु पूरे पाठ के दौरान बनती है। हर भाग अपना अलग काम करता है।</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b> ${d.adds}।`).join(' ')}</p>
      <p>विषयवस्तु कैसे विकसित होती है, इसका विश्लेषण करने के लिए देखिए कि कहानी कहाँ से शुरू होती है, पात्रों की परीक्षा क्या लेता है, और संघर्ष कैसे सुलझता है। अंत अक्सर शुरुआत की पुष्टि करता है या उसे पलट देता है: जो पड़ोसी हँसे थे, वही बीज लेकर आते हैं।</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "विषयवस्तु, भाग दर भाग",
  },
  {
    kicker: "2.3 · कक्षा 6", title: "एक वस्तुनिष्ठ सार", sub: "मुख्य घटनाएँ, क्रम से, बिना राय के",
    body: `
      <p class="lede"><b>सार</b> मुख्य घटनाओं को संक्षेप में, क्रम से और आपके अपने शब्दों में दोबारा बताता है। <b>वस्तुनिष्ठ</b> सार में आपकी राय नहीं होती।</p>
      <p>आकृति में हर कथन को छाँटा जाता है। मुख्य घटनाएँ अंदर जाती हैं: ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}। राय (“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”) और गौण विवरण (“${M.SORT.find(d => d.why === 'a minor detail').text}”) कट जाते हैं।</p>
      <p>राय की जाँच: क्या कोई उससे उचित रूप से असहमत हो सकता है? गौण विवरण की जाँच: क्या उसके बिना भी कहानी का अर्थ बना रहेगा?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "सार को छाँटना",
  },
  {
    kicker: "2.4 · कक्षा 6", title: "दृष्टिकोण (point of view)", sub: "कहानी कौन सुनाता है, और वह कितना जानता है",
    body: `
      <p class="lede"><b>दृष्टिकोण</b> वह स्थिति है जहाँ से कहानी सुनाई जाती है।</p>
      <p><b>प्रथम पुरुष</b> में कोई पात्र “I” का प्रयोग करके कहानी सुनाता है: ${M.SAMPLES.first} हम केवल वही जानते हैं जो वह पात्र जानता और सोचता है।</p>
      <p><b>सीमित तृतीय पुरुष</b> में कहानी के बाहर का कथावाचक “he,” “she” और “they” का प्रयोग करता है, लेकिन एक पात्र के विचारों के साथ चलता है: ${M.SAMPLES.limited}</p>
      <p><b>सर्वज्ञ तृतीय पुरुष</b> में कथावाचक हर पात्र के विचार जानता है, यहाँ तक कि भविष्य भी: ${M.SAMPLES.omni}</p>
      <p>दृष्टिकोण तय करता है कि पाठक क्या जान सकता है। प्रथम पुरुष का कथावाचक दूसरे लोगों के बारे में ग़लत हो सकता है, क्योंकि हम उन्हें केवल बाहर से देखते हैं।</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "तीन दृष्टिकोण",
  },
  {
    kicker: "2.5 · कक्षा 8", title: "नाटकीय विडंबना", sub: "जब पाठक किसी पात्र से ज़्यादा जानता है",
    body: `
      <p class="lede"><b>नाटकीय विडंबना</b> उस अंतर का नाम है जो पात्र के जानने और पाठक के जानने के बीच होता है।</p>
      <p>“The Seed Jars” को किसी और ढंग से कहे जाने की कल्पना कीजिए: पतझड़ में पाठक को दिखाया जाता है कि ${M.IRONY.secret}, जबकि ${M.IRONY.thinks}। उसकी चिंता का हर दृश्य अब अलग ढंग से पढ़ा जाता है, क्योंकि हम वह जानते हैं जो वह नहीं जानता।</p>
      <p>यह अंतर <b>रोमांच</b> पैदा कर सकता है (क्या उसे समय पर पता चलेगा?) या <b>हास्य</b> (कोई पात्र पूरे भरोसे से ग़लत हो जाता है)। जब आप इसे देखें, तो पूछिए कि पाठक को रहस्य में शामिल करके लेखक को क्या मिलता है।</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "दीवार के ऊपर से",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars,” पंक्ति दर पंक्ति। विवरण यहीं से आते हैं।", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "विषयवस्तु: कहानी अपने विषय के बारे में क्या कहती है, एक वाक्य के रूप में।", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "कहानी के विवरण। चार विषयवस्तु को थामते हैं; एक नहीं।", facts: () => [["उसे थामते हैं", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "कहानी की शुरुआत, मध्य और अंत।", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "हर भाग के बाद विषयवस्तु कितनी पूरी बनी है (एक आकलन)।", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "सार: केवल मुख्य घटनाएँ, क्रम से।", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "वस्तुनिष्ठ सार क्या छोड़ देता है।", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "कहानी के बारे में कथन, एक-एक करके छाँटे गए।", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["यह वाला", d.text], ['is', d.why]]; } },
  cast: { text: "कहानी के पात्र।", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "कथावाचक: कहानी सुनाने वाली आवाज़।", facts: s => [["दृष्टिकोण", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "कथावाचक क्या देख सकता है: वे मन जिनमें कथन प्रवेश कर सकता है।", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["प्रवेश किए गए मन", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "पात्र और सच्चाई के बीच क्या खड़ा है।", facts: () => [] },
  secret: { text: "जो पाठक जानता है और पात्र नहीं जानता।", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Mr. Abara, दीवार के इस पास वाले ओर।", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "पाठक, जो दीवार के ऊपर से देख सकता है।", facts: () => [] },
};
