// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>प्रक्रिया</th><th>वह क्या करती है</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>जोड़</th><th>क्या थामता है</th><th>अलग हो सकता है?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>विधि</th><th>कैसे</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>चरण</th><th>मिट्टी की अवस्था</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "सामग्री और प्रक्रियाएँ", sub: "गढ़ना, तराशना, ढालना और जोड़कर बनाना",
    body: `<p class="lede">हर 3-D कृति किसी चीज़ से बनी होती है, किसी तरह से बनी होती है, और किसी चीज़ के बारे में होती है। CED उन तीन घटकों के नाम बताता है और पोर्टफ़ोलियो के हर पृष्ठ पर उनका उपयोग करता है।</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>आकृति में चार मेज़ें एक रूप को चार अलग तरीकों से बनाती हैं। लगभग हर मूर्तिकला प्रक्रिया इन्हीं परिवारों में से किसी एक की है, या उन्हें मिलाती है:</p>
      ${famTable}
      <p>पोर्टफ़ोलियो लगभग किसी भी सामग्री को स्वीकार करता है: “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” यह अध्याय मेज़-दर-मेज़ चलता है: हर प्रक्रिया सामग्री के साथ क्या करती है, रूप को क्या करने देती है, और लिखित क्षेत्रों में उसे सटीक नाम कैसे दें, जहाँ Selected Works का हर चित्र <b>materials</b> (${M.SW.materials} अक्षर) और <b>processes</b> (${M.SW.processes}) माँगता है।</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "रूप बनाने के चार तरीके",
  },
  {
    kicker: '3.1', title: "योगात्मक: गढ़ना", sub: "नरम सामग्री से रूप को ऊपर उठाना",
    body: `<p class="lede"><b>योगात्मक</b> प्रक्रिया सामग्री जोड़कर रूप बनाती है: मिट्टी दबाना, मोम चढ़ाना, ढेर लगाना, जमाना।</p>
      <p>आकृति में ${M.ADD.n} मिट्टी की लौंदियाँ एक-एक करके दबाई जाती हैं, पाँव से ऊपर की ओर छल्लों में, और हर एक जुड़ते समय थोड़ी और चपटी की जाती है। यही <b>गढ़ना (modeling)</b> है: नरम, लचीली सामग्री को हाथ और औज़ारों (लूप, पसलियाँ, लकड़ी के गढ़ने के औज़ार) से तराशना।</p>
      <ul>
        <li><b>गढ़ने की सामग्रियाँ</b>: पानी वाली मिट्टी, तेल वाली (प्लास्टिसिन) मिट्टी जो कभी नहीं सूखती, मोम, लुगदी (papier-mâché), ढाँचे पर चढ़ाया गया प्लास्टर।</li>
        <li><b>इसे क्यों चुनें</b>: आप हमेशा और जोड़ सकते हैं, कुछ वापस ले सकते हैं, और राय बदल सकते हैं। गढ़ना प्रयोग और संशोधन के लिए उपयुक्त है: रूप को कई बार धकेला, काटा और फिर बनाया जा सकता है।</li>
        <li><b>यह क्या छोड़ता है</b>: औज़ार के निशान और उँगलियों की छाप वास्तविक बनावट हैं। उन्हें जानबूझकर रखें या चिकना करें।</li>
      </ul>
      <p>गढ़ना अक्सर किसी दूसरी प्रक्रिया का पहला कदम होता है: मिट्टी का मॉडल साँचे का <b>धनात्मक रूप (positive)</b> बन सकता है (नीचे ढलाई देखें), या किसी दूसरी सामग्री में बड़ी कृति का मैकेट (छोटा अध्ययन)।</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "लौंदी दर लौंदी ऊपर उठाया गया",
  },
  {
    kicker: '3.2', title: "व्यवकलनात्मक: तराशना", sub: "सामग्री तब तक हटाना जब तक रूप न बच जाए",
    body: `<p class="lede"><b>व्यवकलनात्मक</b> प्रक्रिया सामग्री हटाकर रूप बनाती है: पत्थर या लकड़ी तराशना, फ़ोम काटना, रेती से घिसना, पीसना, रेगमाल करना।</p>
      <p>आकृति में ${M.BLOCK_N} घनों का ब्लॉक पत्थर का प्रतीक है। तराशने वाला बाहर से भीतर की ओर काम करता है, और हर टुकड़ा (लाल) गिर जाता है। जो बचता है वही रूप है: ${M.KEPT} घन। ${M.BLOCK_N} में से ${M.REMOVED}, ब्लॉक का ${pc(M.REMOVED_SHARE)}, फ़र्श पर पहुँचता है।</p>
      <ul>
        <li><b>तराशने की सामग्रियाँ</b>: सोपस्टोन, एलाबास्टर, चूना पत्थर, संगमरमर; लकड़ी; प्लास्टर के ब्लॉक; फ़ोम; सघन मोम।</li>
        <li><b>इसे वापस नहीं किया जा सकता।</b> कटाव स्थायी होता है, इसलिए तराशने वाले योजना बनाते हैं: ब्लॉक के हर फलक पर रेखाचित्र, नकल करने के लिए एक मॉडल, और कोई विवरण बनाने से पहले बड़े द्रव्यमानों को मोटे तौर पर निकालना।</li>
        <li><b>ब्लॉक रूप को सीमित करता है।</b> रूप ब्लॉक से बड़ा नहीं हो सकता, और बाहर निकले पतले हिस्से आसानी से टूटते हैं, इसलिए तराशी कृति सघन द्रव्यमान की ओर झुकती है।</li>
        <li><b>मशीनें भी तराशती हैं</b>: CNC राउटर या मिल कंप्यूटर के पथ के साथ सामग्री हटाता है। वह फिर भी व्यवकलनात्मक है।</li>
      </ul>
      <p>दोनों मेज़ों की तुलना करें: गढ़ना संशोधन के लिए उपयुक्त है, तराशना योजना का फल देता है। दोनों Sustained Investigation में अभ्यास, प्रयोग और संशोधन दिखा सकते हैं; तराशना इसे बेकार ब्लॉकों पर परीक्षणों में और कटाव से पहले के रेखाचित्रों में दिखाता है।</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "वह सब जो रूप नहीं है",
  },
  {
    kicker: '3.3', title: "निर्माण और जोड़ना", sub: "हिस्से जोड़ना: खाँचा, जीभ, ओवरलैप, पिन, गोंद, वेल्ड",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "दो हिस्सों को जोड़ने के छह तरीके",
  },
  {
    kicker: '3.4', title: "ढलाई और साँचे", sub: "धनात्मक, ऋणात्मक, उँडेलना, ढलाई",
    body: `<p class="lede"><b>ढलाई</b> एक रूप की नई सामग्री में प्रतिलिपि बनाती है: मूल रूप के चारों ओर साँचा बनता है, और उसमें उँडेला गया तरल मूल के आकार में जम जाता है।</p>
      <p>आकृति में मिट्टी का <b>धनात्मक रूप</b> (मूल) मेज़ पर खड़ा है। दो साँचा-हिस्से (नीले) उसके चारों ओर बनते हैं: साँचा <b>ऋणात्मक रूप</b> है, रूप के आकार का एक खोखला। साँचा खुलता है, मूल बाहर आकर एक ओर खड़ा होता है, और साँचा अपने खाली खोखले पर फिर बंद होता है। तरल सामग्री उँडेली जाती है (लाल), जमती है, और साँचा <b>ढलाई</b> पर खुलता है।</p>
      <ul>
        <li><b>साँचे की सामग्रियाँ</b>: प्लास्टर, सिलिकॉन रबर, एल्जिनेट; धातु के लिए ताप-रोधी इन्वेस्टमेंट या रेत।</li>
        <li><b>ढलाई की सामग्रियाँ</b>: प्लास्टर, कंक्रीट, रेज़िन, मोम, स्लिप (तरल मिट्टी), और काँसा व एल्युमिनियम जैसी धातुएँ, जिन्हें ढलाईखाने में पिघलाकर उँडेला जाता है।</li>
        <li><b>दो-हिस्सों वाला साँचा</b> घुमावदार रूप को साँचा तोड़े बिना बाहर आने देता है; गहरे कटाव वाले रूपों के लिए और हिस्से या लचीला साँचा चाहिए।</li>
        <li><b>एक साँचा, कई ढलाइयाँ</b>: दोबारा काम आने वाला साँचा प्रतियों का संस्करण बनाता है, या जोड़ने के लिए दोहराई इकाइयों का सेट।</li>
        <li><b>लॉस्ट-वैक्स ढलाई</b>: मोम के धनात्मक रूप को इन्वेस्टमेंट से ढका जाता है, मोम पिघलाकर निकाला जाता है, और पिघली धातु उसके छोड़े स्थान को भरती है।</li>
      </ul>
      <p>ढलाई एक सामग्री को दूसरी में बदलती है: विचार उसी बदलाव में रह सकता है (नरम चीज़ कठोर ढली, बर्फ़ में ढली वस्तु जो पिघल जाती है)।</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "धनात्मक, ऋणात्मक, ढलाई",
  },
  {
    kicker: '3.5', title: "ढाँचा और संरचना", sub: "जो द्रव्यमान को थामता है",
    body: `<p class="lede"><b>आर्मेचर (ढाँचा)</b> एक भीतरी कंकाल है, आमतौर पर आधार पर तार, छड़ या लकड़ी, जो नरम सामग्री को गढ़ते समय थामे रखता है।</p>
      <p>आकृति में तार (लाल) आधार से उठता है और जहाँ रूप पहुँचेगा वहाँ शाखाओं में फैलता है, और मिट्टी (पारदर्शी दिखाई गई) उस पर तब तक दबाई जाती है जब तक तार छिप न जाए। तार के बिना, वे फैली बाहें अपने ही भार से झुक जातीं या टूट जातीं।</p>
      <ul>
        <li><b>द्रव्यमान को सहारा चाहिए।</b> नरम सामग्री अकेले केवल छोटी पहुँच थाम सकती है; ढाँचा रूप को फैलने, झुकने या पतले बिंदु पर संतुलित होने देता है।</li>
        <li><b>ढाँचे की सामग्रियाँ</b>: एल्युमिनियम का तार (नरम, मोड़ने में आसान), स्टील की छड़, लकड़ी, चिकन वायर, भीतर भराव और सामग्री की बचत के लिए मुड़ा अख़बार या फ़ॉयल।</li>
        <li><b>जिस मिट्टी को पकाना है</b> उसमें धातु का ढाँचा भीतर नहीं रह सकता: उसे खोखला बनाएँ, या हटाने योग्य ढाँचे पर बनाएँ और मिट्टी सूखने से पहले उसे निकाल लें।</li>
        <li><b>ढाँचे के बिना संरचना</b>: रूप अपने ही आकार से खड़ा रह सकता है: तहें और पसलियाँ तल को कड़ा करती हैं, चौड़ा आधार द्रव्यमान-केंद्र को नीचे लाता है, त्रिभुज ढाँचे को डगमगाने से रोकते हैं।</li>
      </ul>
      <p>संरचना अपने आप में एक 3-D कौशल है: CED के तत्त्वों में <b>द्रव्यमान</b> और <b>घिरा/खाली स्थान</b> शामिल हैं, और स्थान में पहुँचता रूप एक संरचनात्मक समस्या है जिसे आप हल करते हैं।</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "मिट्टी के लिए एक कंकाल",
  },
  {
    kicker: '3.6', title: "मृद्भांड: मिट्टी से बनाना", sub: "चुटकी, कुंडली, पट्टी और चाक",
    body: `<p class="lede">मृद्भांड कला मिट्टी को आकार देती है और फिर उसे स्थायी बनाने के लिए पकाती है। रूप बनाने के चार तरीके:</p>
      ${handTable}
      <p>आकृति में ${M.COIL.n} कुंडलियाँ एक घूमते चाक पर ढेर की जाती हैं, बर्तन को आकार देने के लिए चौड़ी और फिर संकरी होती हुईं, और फिर भीतर-बाहर चिकनी करके एक दीवार में बदल दी जाती हैं। कुंडली की दीवार को बिना चिकना किए भी छोड़ा जा सकता है, जिससे कुंडलियाँ बनावट और लय के रूप में दिखती हैं।</p>
      <ul>
        <li><b>मिट्टी को मिट्टी से जोड़ना</b>: दोनों सतहों पर खरोंच लगाएँ और स्लिप (पानी से पतली की गई मिट्टी) लगाएँ, फिर दबाकर जोड़ें। जिन जोड़ों पर खरोंच और स्लिप नहीं होती वे मिट्टी सूखने पर अक्सर चटक जाते हैं।</li>
        <li><b>चमड़े जैसी कठोर (leather-hard)</b>: आंशिक रूप से सूखी मिट्टी, अपना आकार थामने जितनी कड़ी और फिर भी तराशी, छाँटी और जोड़ी जा सकने वाली।</li>
        <li><b>गूँथना (wedging)</b> मिट्टी को एक-सी बनावट में लाता है और बनाने से पहले हवा के बुलबुले निकालता है।</li>
        <li><b>एकसमान दीवारें</b>: मोटे और पतले हिस्से अलग गति से सूखते और पकते हैं, इसलिए ठोस लौंदे को पकाने से पहले एकसमान मोटाई तक खोखला किया जाता है।</li>
      </ul>
      <p>मृद्भांड कला प्रक्रियाओं को मिलाती है: चाक पर बना रूप काटा, बदला, तराशा, उस पर पट्टियाँ जोड़ी या दूसरों के साथ जोड़ा जा सकता है।</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "कुंडली से बना बर्तन",
  },
  {
    kicker: '3.7', title: "मृद्भांड: सुखाना, पकाना और सिकुड़ना", sub: "कच्चा रूप, बिस्क, ग्लेज़; हर लंबाई सिकुड़ती है",
    body: `<p class="lede">मिट्टी सूखते समय सिकुड़ती है और पकते समय फिर सिकुड़ती है, इसलिए भट्ठी से निकला टुकड़ा आपके बनाए से छोटा होता है।</p>
      ${fireTable}
      <p>आकृति में एक बर्तन चारों चरणों से गुज़रता है, अपने बने आकार की हल्की रूपरेखा के बगल में। वह हर दिशा में <b>${pc(M.SHRINK)}</b> सिकुड़ता है। ${pc(M.SHRINK)} स्टोनवेयर मिट्टी के लिए सामान्य कुल मान है: हर मिट्टी का अपना मान होता है, जो आपूर्तिकर्ता बताता है, और वह मिट्टी तथा पकाने के ताप के साथ बदलता है।</p>
      <ul>
        <li><b>हर लंबाई</b> को 1 − ${M.SHRINK} = ${M.LIN} से गुणा किया जाता है: ${M.POT.h} in ऊँचा बना बर्तन ${f1(M.POT_FIRED)} in का निकलता है।</li>
        <li><b>आयतन</b> घन के रूप में बदलता है: ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}, इसलिए बर्तन में लगभग ${pc(M.VOL_LOSS)} कम आता है।</li>
        <li><b>किसी आकार तक पहुँचने के लिए</b> भाग दें: ${M.TARGET} in पर पूरा करने के लिए, उसे गीले में ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in ऊँचा बनाएँ। (${M.TARGET} × ${1 + M.SHRINK} नहीं, जो गीले में ${f1(M.TARGET * (1 + M.SHRINK))} in देता है और पकने पर ${M.TARGET} in से छोटा बर्तन।)</li>
      </ul>
      <p>पोर्टफ़ोलियो में आकार (ऊँचाई × चौड़ाई × गहराई, इंच में) तैयार टुकड़े का, पकने के बाद का, होता है।</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "हर लंबाई सिकुड़ती है",
  },
  {
    kicker: '3.8', title: "रेशा और नरम मूर्तिकला", sub: "बुनना, गाँठ लगाना, सिलना, भरना",
    body: `<p class="lede">रेशे की प्रक्रियाएँ धागे, ऊन, कपड़े, रस्सी, कागज़ या फ़ेल्ट से रूप बनाती हैं, ऐसी सामग्रियाँ जो लचीली हैं और लटक सकती हैं, झूल सकती हैं, तह हो सकती हैं और खिंच सकती हैं।</p>
      <p>आकृति में एक फ़्रेम करघा ${M.WEAVE.warp} <b>ताने</b> (warp) के धागे तनकर थामे रखता है (नीले)। <b>बाना</b> (weft) (लाल) उन्हें पंक्ति-दर-पंक्ति पार करता है, एक के ऊपर और अगले के नीचे, और हर नई पंक्ति वहाँ नीचे जाती है जहाँ पिछली ऊपर गई थी, जिससे कपड़ा जकड़ जाता है। ${M.WEAVE.rows} पंक्तियाँ बुनाई की एक पट्टी बनाती हैं।</p>
      <ul>
        <li><b>रेशे की प्रक्रियाएँ</b>: बुनना, गाँठ लगाना और मैक्रमे, बुनाई-कढ़ाई (knitting) और क्रोशिया, फ़ेल्टिंग, कुंडली और टोकरी बनाना, सिलाई, रज़ाई बनाना, रँगाई।</li>
        <li><b>नरम मूर्तिकला</b> कपड़े को रूप में सिलती है और उसे भरती है (भराव, फ़ोम, रेत)। उसका रूप इस पर बदलता है कि उसे कैसे लटकाया, ढेर किया या सँभाला गया।</li>
        <li><b>रेशा जिन तत्त्वों को दृश्य बनाता है</b>: वास्तविक <b>बनावट</b>, <b>परत</b>, <b>अपारदर्शिता और पारदर्शिता</b> (खुली बुनाई प्रकाश को आने देती है), स्थान में <b>रेखा</b> (धागा एक रेखा है), और <b>समय</b> जब वह हिलता या झुकता है।</li>
      </ul>
      <p>CED संभावित प्रस्तुतियों में “3-D fabric/fiber arts” की सूची देता है। गुरुत्व रेशे के कलाकार का ढाँचा है: नरम रूप कैसे लटकता है यह एक निर्णय है, इसलिए उसकी तस्वीर वैसे लीजिए जैसे आप उसे लटकाना चाहते थे।</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "ऊपर, नीचे",
  },
  {
    kicker: '3.9', title: "मिली हुई वस्तुएँ और असेंबलेज", sub: "रोज़मर्रा की चीज़ें जो कृति बनीं",
    body: `<p class="lede"><b>असेंबलेज</b> मिली हुई वस्तुओं से बनी 3-D कृति है: वे चीज़ें जो कला के लिए नहीं बनी थीं, जिन्हें इकट्ठा करके एक नए रूप में जोड़ा गया।</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making. Researching materials, processes, and ideas that diverse thinkers and makers use can inform artists’ and designers’ selections.", 'CED')}
      <p>आकृति में ${M.FOUND.length} वस्तुएँ फ़र्श पर बिखरी हैं (पेटी की पट्टी, टिन का डिब्बा, ढक्कन, गेंद, पाइप का टुकड़ा, कीप, रबर का छल्ला)। एक-एक करके वे चबूतरे पर उठती हैं और एक रूप में ढेर हो जाती हैं, और लाल तार जोड़ों को बाँधता है।</p>
      <ul>
        <li><b>मिली हुई वस्तु अपना अर्थ साथ लाती है</b>: वह किसलिए थी, कहाँ से आई, कितनी घिसी है। वह इतिहास विचार का हिस्सा बन जाता है।</li>
        <li><b>रूपांतरण ही मुख्य बात है।</b> चुनना, काटना, मिलाना, जोड़ना, रंगना और रखना वस्तुओं को कृति बनाते हैं; प्रक्रियाओं के क्षेत्र में बताएँ कि आपने उनके साथ क्या किया।</li>
        <li><b>किसी और की कृति मिली हुई वस्तु नहीं है।</b> पहले से मौजूद तस्वीरों, चित्रों या कृतियों का कोई भी उपयोग श्रेय के साथ होना चाहिए और “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "मिली हुई, फिर जोड़ी गई",
  },
  {
    kicker: '3.10', title: "डिजिटल फ़ैब्रिकेशन", sub: "3-D प्रिंटिंग, लेज़र कटिंग, और Digital Tools क्षेत्र",
    body: `<p class="lede">डिजिटल फ़ैब्रिकेशन कंप्यूटर फ़ाइल से भौतिक रूप बनाता है। यह योगात्मक (3-D प्रिंटर) या व्यवकलनात्मक (लेज़र कटर, CNC राउटर) हो सकता है।</p>
      <p>आकृति में प्रिंटर की नोज़ल (नीली) पिघले प्लास्टिक में हर परत की रूपरेखा बनाती है, और रूप एक-एक परत करके ऊपर उठता है। ${M.PRINT.layer} mm की सामान्य परत-ऊँचाई पर ${M.PRINT.h} mm ऊँचे प्रिंट में ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} परतें लगती हैं; ${M.PRINT.fine} mm पर ${M.LAYERS_FINE}: बारीक परतों में सीढ़ीदारपन कम दिखता है, पर प्रिंट में ज़्यादा समय लगता है। आकृति ${M.PRINT.drawn} कतरनें खींचती है, हर एक ${M.PER_DRAWN} परतों के लिए है।</p>
      <ul>
        <li><b>3-D प्रिंटिंग</b> (यहाँ, फ़िलामेंट प्रिंटिंग) PLA जैसे प्लास्टिक को पिघलाकर परतें बनाती है; परत की रेखाएँ एक बनावट हैं जिसे आप रख सकते हैं, रेगमाल से हटा सकते हैं या रंग से ढक सकते हैं।</li>
        <li><b>लेज़र कटिंग</b> खींची रेखाओं के साथ सपाट चादरें (गत्ता, प्लाईवुड, ऐक्रिलिक) काटती है; फिर हिस्से जोड़े जाते हैं, अक्सर खाँचा और जीभ जोड़ों से।</li>
        <li><b>फ़ाइल कृति नहीं है।</b> पोर्टफ़ोलियो उस पर अंक देता है जो आपने बनाया और खींचा: गढ़ने के निर्णय, परीक्षण, जोड़ना, अंतिम रूप।</li>
      </ul>
      <p>हर चित्र में एक <b>Digital Tools</b> क्षेत्र है (${M.SW.digital} अक्षर, दोनों खंडों में): सॉफ़्टवेयर और मशीनों के नाम लिखें, और यह कि आपने उनसे क्या किया (“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”)। रूब्रिक की शब्दावली के अनुसार AI कोई सामग्री नहीं है: “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "परत दर परत",
  },
  {
    kicker: '3.11', title: "निहित और व्याख्यायित गुण", sub: "सामग्री क्या है, और उसका क्या अर्थ है",
    body: `<p class="lede">सामग्री चुनना एक साथ दो चीज़ें चुनना है: उसके भौतिक गुण और उसके साहचर्य।</p>
      ${q("Selecting materials, processes, and ideas to investigate may be intentional, based on experiences, interests, and availability of materials and tools. Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>आकृति में एक मौसम की मार झेला शहतीर (लाल) लकड़ी के ढेर से लेबल कार्ड वाले चबूतरे तक जाता है। उसके <b>निहित</b> गुण उसके साथ जाते हैं: ${M.INHERENT.join(', ')}। जो बदलता है वह यह कि उसे कैसे पढ़ा जाता है (नीला): ढेर में लकड़ी की लट्ठा, चबूतरे पर एक मूर्ति। संदर्भ ने <b>व्याख्यायित</b> गुण बदल दिए।</p>
      <ul>
        <li><b>निहित</b> (देखे जा सकने वाले, भौतिक): वज़न, कठोरता, लचीलापन, पारदर्शिता, रंग, सतह, कटाव या वेल्ड कैसे लेती है।</li>
        <li><b>व्याख्यायित</b> (संदर्भ से तय): सामग्री किससे जुड़ी है, उसका इतिहास, उसकी कीमत, किसी संस्कृति में या दर्शक के लिए उसका क्या अर्थ है। इस्पात उद्योग की तरह, सोना संपन्नता की तरह, बच्चे का कंबल सुकून की तरह पढ़ा जा सकता है।</li>
      </ul>
      ${q("Selecting one component to investigate can lead to questions about other components. For example, selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "वही शहतीर, दो तरह से पढ़ा गया",
  },
  {
    kicker: '3.12', title: "असंबद्ध, संबद्ध, संश्लेषित", sub: "सामग्रियाँ, प्रक्रियाएँ और विचार कैसे एक साथ आते हैं",
    body: `<p class="lede">दोनों पोर्टफ़ोलियो खंडों का लक्ष्य <b>संश्लेषण (synthesis)</b> है: ऐसी कृति जिसमें सामग्री, प्रक्रिया और विचार एक ही निर्णय हों।</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", 'CED')}
      <p>आकृति में तीनों घटक एक आधार पर अलग-अलग शुरू होते हैं: एक सामग्री (घन), एक प्रक्रिया (नीला खंभा), एक विचार (लाल गोला)। असंबद्ध होने पर वे बस साथ-साथ रखे हैं। संबद्ध होने पर रेखाएँ उन्हें जोड़ती हैं। संश्लेषित होने पर वे एक रूप में मिल जाते हैं, जहाँ बाकी को बदले बिना कोई भी हटाया नहीं जा सकता।</p>
      <p>रूब्रिक की शब्दावली संश्लेषण को इस रूप में परिभाषित करती है: “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” Selected Works रूब्रिक में मानदंड C इस प्रकार चलता है:</p>
      <table class="data"><tr><th>अंक</th><th>सामग्रियों, प्रक्रियाओं और विचारों के बीच दृश्य संबंध</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>एक काल्पनिक उदाहरण: सूखे के बारे में एक कृति, बिना पकी मिट्टी की, जिसे सूखते समय चटकने दिया गया। सामग्री (कच्ची मिट्टी), प्रक्रिया (बिना पकाए सुखाना) और विचार (सूखा) एक ही चीज़ हैं। वही विचार फ़ोम में तराशा और भूरे रंग से रँगा जाए तो केवल संबद्ध है।</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "तीन घटक, एक रूप",
  },
  {
    kicker: '3.13', title: "सामग्रियों और प्रक्रियाओं के नाम लिखना", sub: "विशिष्ट शब्द, अक्षर-सीमा के भीतर; सारांश",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "जोड़ता है, हटाता है, बदल देता है, जोड़ता है",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["किससे थमता है", J(k).holds], ["अलग हो सकता है", J(k).apart === null ? "जोड़ने के तरीके पर निर्भर" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "गढ़ने का स्टैंड: एक घूमने वाली थाली, ताकि रूप पर हर ओर से काम हो सके।", facts: () => [['process', fam('add').name]] },
  lumps: { text: "गढ़ना, एक योगात्मक प्रक्रिया: नरम सामग्री दबाई जाती है और हाथ से तराशी जाती है।", facts: s => [["लौंदियाँ जुड़ीं", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["संशोधित किया जा सकता है", "हाँ: जोड़ें, हटाएँ, नया आकार दें"]] },
  carvebase: { text: "तराशने की मेज़।", facts: () => [['process', fam('carve').name]] },
  form: { text: "रूप: जो तराशने वाला रखता है। वह शुरू से ही ब्लॉक के भीतर था।", facts: () => [['kept', `${M.BLOCK_N} में से ${M.KEPT} घन`]] },
  block: { text: "तराशने से पहले का ब्लॉक: रूप अधिक से अधिक इतना ही हो सकता है।", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "व्यवकलनात्मक: सामग्री बाहर से भीतर की ओर हटाई गई। कटाव वापस नहीं हो सकता।", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["ब्लॉक का हिस्सा", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "ढलाई की मेज़।", facts: () => [['process', fam('cast').name]] },
  positive: { text: "धनात्मक रूप: मूल रूप, यहाँ मिट्टी में गढ़ा गया। साँचा उसके चारों ओर बनता है।", facts: () => [["इसे भी कहते हैं", "मूल, नमूना"]] },
  mold: { text: "साँचा, ऋणात्मक रूप: धनात्मक रूप के आकार का खोखला, दो हिस्सों में ताकि खुल सके।", facts: () => [["साँचे की सामग्रियाँ", "प्लास्टर, सिलिकॉन रबर, एल्जिनेट"]] },
  cast: { text: "ढलाई: फिर वही धनात्मक रूप, नई सामग्री में।", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["ढलाई की सामग्रियाँ", "प्लास्टर, रेज़िन, कंक्रीट, मोम, स्लिप, धातुएँ"]] },
  jointbase: { text: "एक मेज़ पर छह जोड़; लाल उसे दर्शाता है जो जोड़ता है।", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "खाँचे का जोड़: दो चीरे आपस में फँसते हैं, गोंद नहीं।", facts: jf('slot') },
  tab: { text: "जीभ का जोड़: एक जीभ चीरे में से जाती है और चपटी मुड़ जाती है।", facts: jf('tab') },
  lap: { text: "ओवरलैप का जोड़: दो हिस्से एक-दूसरे पर चढ़ते हैं, और वह चढ़ाव पक्का किया जाता है।", facts: jf('lap') },
  pin: { text: "पिन का जोड़: दोनों हिस्सों में से गुज़रती खूँटी, रिवेट या बोल्ट; वह उन्हें घूमने दे सकती है।", facts: jf('pin') },
  glue: { text: "गोंद का जोड़: एक चिपकाने वाली परत फलकों को बाँधती है।", facts: jf('glue') },
  weld: { text: "वेल्ड: जोड़ पर पिघली धातु ताकि हिस्से एक हो जाएँ।", facts: jf('weld') },
  armbase: { text: "वह आधार जिससे ढाँचा जुड़ा है।", facts: () => [['often', "पाइप या खंभे वाला प्लाईवुड"]] },
  armature: { text: "ढाँचा: तार का कंकाल जो मिट्टी को वहाँ थामता है जहाँ वह फैलती है।", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "ढाँचे का तार, छड़, लकड़ी, फ़ॉयल, चिकन वायर"]] },
  clay: { text: "मिट्टी, पारदर्शी दिखाई गई ताकि तार दिखे। उसका द्रव्यमान वही है जो ढाँचा उठाता है।", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "बैंडिंग व्हील: हाथ से घुमाया जाता है ताकि बर्तन पर चारों ओर काम हो सके।", facts: () => [['not', "कुम्हार का चाक; इस पर मिट्टी नहीं बनाई जाती"]] },
  coils: { text: "कुंडलियाँ: मिट्टी की रस्सियाँ जो ढेर की गईं, खरोंची गईं, स्लिप लगाकर जोड़ी गईं।", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "कुंडलियाँ जो भीतर-बाहर चिकनी करके एक दीवार बन गईं।", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "भट्ठी का तख़्ता।", facts: () => [['firings', "बिस्क, फिर ग्लेज़"]] },
  pot: { text: "एक बर्तन चार चरणों से गुज़रता है। हर लंबाई सिकुड़ती है; यहाँ कुल मान एक सामान्य मान है, नियम नहीं।", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in (${pc(M.SHRINK)} छोटा)`]]; } },
  ghost: { text: "तुलना के लिए बने हुए बर्तन की रूपरेखा।", facts: () => [["पकने के बाद आयतन", `मूल का ${pc(M.VOL)}`]] },
  kiln: { text: "भट्ठी, बिस्क और ग्लेज़ फ़ायरिंग के लिए।", facts: () => [['bisque', "कठोर, छिद्रयुक्त"], ['glaze', "काँच जैसी परत, अंतिम आकार"]] },
  loom: { text: "फ़्रेम करघा: बाना बुने जाने तक ताने को तना हुआ थामता है।", facts: () => [["ताने के धागे", `${M.WEAVE.warp}`]] },
  warp: { text: "ताना: करघे पर लंबाई में खिंचे धागे।", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "बाना: ताने को पार करता है, एक के ऊपर और अगले के नीचे, हर पंक्ति में बारी-बारी से।", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "स्टूडियो का फ़र्श, जहाँ वस्तुएँ इकट्ठी की गईं।", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "वह चबूतरा जिस पर असेंबलेज बना है।", facts: () => [['', "आधार वस्तु को देखे जाने के लिए अलग करता है"]] },
  objects: { text: "मिली हुई वस्तुएँ: रोज़मर्रा की चीज़ें, दूसरे उद्देश्यों के लिए बनी, अपने रूप और इतिहास के कारण चुनी गईं।", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "जोड़ों को बाँधता तार: असेंबलेज में चीज़ें कैसे जुड़ती हैं यह आपके बनाए का हिस्सा है।", facts: () => [['joins', "तार, बोल्ट, गोंद, वेल्ड"]] },
  bed: { text: "प्रिंट बेड: पहली परत उससे चिपकती है।", facts: () => [["परत की ऊँचाई", `${M.PRINT.layer} mm`]] },
  layers: { text: "प्रिंट की परतें, हर एक रूप की पतली कतरन जो नोज़ल ने बनाई।", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["हर खींची कतरन", `${M.PER_DRAWN} layers`], ["0.1 mm पर", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "नोज़ल: हर परत के पथ पर पिघला प्लास्टिक बिछाती है।", facts: () => [['material', "प्लास्टिक फ़िलामेंट, जैसे PLA"]] },
  attrfloor: { text: "फ़र्श: बाईं ओर लकड़ी का गोदाम, दाईं ओर एक गैलरी।", facts: () => [['context', 'changes'], ["शहतीर", "नहीं बदलता"]] },
  pile: { text: "लकड़ी का ढेर: यहाँ शहतीर निर्माण-सामग्री की तरह पढ़ा जाता है।", facts: () => [["ऐसी लगती है", 'lumber']] },
  attrplinth: { text: "चबूतरा और लेबल कार्ड: एक संदर्भ जो दर्शक को देखने के लिए कहता है।", facts: () => [["ऐसी लगती है", "एक मूर्ति"]] },
  beam: { text: "एक शहतीर। उसके निहित गुण हर जगह वही हैं; उसके व्याख्यायित गुण संदर्भ के साथ बदलते हैं।", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "एक कृति, अपने तीन घटकों के साथ।", facts: () => [['components', "सामग्रियाँ, प्रक्रियाएँ, विचार"]] },
  material: { text: "सामग्री: “physical substances that artists and designers use”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "प्रक्रिया: “physical and conceptual activities … involved with making”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "विचार: “concepts used to make works of art and design”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "घटकों के बीच दिखाई देते संबंध; संश्लेषण उन्हें एक परिणाम में एकीकृत करता है।", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
