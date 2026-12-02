// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "क्लास और अपवाद", sub: "अपने खुद के प्रकार बनाना",
    body: `
      <p class="lede"><b>क्लास</b> एक नए प्रकार का ऑब्जेक्ट परिभाषित करती है: हर ऑब्जेक्ट कौन-सा डेटा रखता है और क्या कर सकता है। उससे बना हर ऑब्जेक्ट एक <b>इंस्टैंस</b> है, जिसके अपने <b>एट्रिब्यूट</b> होते हैं।</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code> एक नया, खाली Account ऑब्जेक्ट बनाता है और उस पर उसकी <code>__init__</code> मेथड कॉल करता है, जहाँ <code>self</code> नए ऑब्जेक्ट को और <code>owner</code> "Ada" को दर्शाता है। <code>self.owner = owner</code> उस ऑब्जेक्ट पर एक एट्रिब्यूट रखता है। चित्र हर ऑब्जेक्ट को उसके एट्रिब्यूटों के बोर्ड के रूप में खींचता है।</p>
      <p><code>a</code> और <code>b</code> एक ही क्लास के अलग-अलग ऑब्जेक्ट हैं, इसलिए <code>a.deposit(50)</code> केवल <code>a</code> का balance बदलता है: प्रोग्राम ${aBal} और ${bBal} प्रिंट करता है।</p>
      <p>क्लास डेटा को उस पर काम करने वाले फ़ंक्शनों (उसकी <b>मेथड</b>) के साथ बाँध देती है, इसलिए Account इस्तेमाल करने वाला कोड <code>deposit</code> कॉल करता है और उसे यह जानने की ज़रूरत नहीं कि balance कैसे रखा गया है। यही <b>एनकैप्सुलेशन</b> है, <b>ऑब्जेक्ट-ओरिएंटेड प्रोग्रामिंग</b> की शुरुआत।</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "दो खाते, एक क्लास",
  },
  {
    kicker: '6.1', title: "self और मेथड", sub: "वह ऑब्जेक्ट जिस पर मेथड काम करती है",
    body: `
      <p class="lede"><b>मेथड</b> क्लास में परिभाषित फ़ंक्शन है। उसे किसी ऑब्जेक्ट पर कॉल करने, <code>c.tick()</code>, से वह ऑब्जेक्ट पहले पैरामीटर के रूप में जाता है, जिसका परंपरागत नाम <code>self</code> है।</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code> और <code>Counter.tick(c)</code> एक ही कॉल हैं: Python <code>c</code> की क्लास में <code>tick</code> ढूँढता है और <code>c</code> को <code>self</code> के रूप में भेजता है। चित्र कॉल का फ़्रेम दिखाता है जिसमें <code>self</code> का तीर ऑब्जेक्ट की ओर है, इसलिए <code>self.n += 1</code> <code>c</code> का एट्रिब्यूट बदलता है। दो कॉल इसे ${outLines(T.counter)[0]} कर देते हैं।</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>मेथड के पैरामीटरों में <code>self</code> भूल जाना एक आम त्रुटि है: कॉल फिर भी ऑब्जेक्ट भेजता है, और उसके जाने के लिए कोई जगह नहीं होती। मेथड के भीतर ऑब्जेक्ट के एट्रिब्यूट और दूसरी मेथड <code>self</code> के ज़रिए पाएँ: सादा <code>n</code> एक लोकल नाम होगा।</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self ही ऑब्जेक्ट है",
  },
  {
    kicker: '6.2', title: "विशेष मेथड", sub: "अपने ऑब्जेक्ट प्रिंट करना और तुलना करना",
    body: `
      <p class="lede">जिन मेथडों के नाम दो अंडरस्कोर से शुरू और खत्म होते हैं वे <b>विशेष मेथड</b> (“dunder” मेथड) हैं। Python उन्हें आपके लिए कॉल करता है: ऑब्जेक्ट बनने पर <code>__init__</code>, प्रिंट होने पर <code>__str__</code>, <code>==</code> के लिए <code>__eq__</code>।</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code> <code>p.__str__()</code> कॉल करता है और ${ptStr} प्रिंट करता है। <code>p == q</code> <code>p.__eq__(q)</code> कॉल करता है, जो निर्देशांकों की तुलना करता है: ${ptEq}। लेकिन <code>p is q</code> ${ptIs} है: चित्र दो ऑब्जेक्ट दिखाता है, मान में बराबर पर एक ही ऑब्जेक्ट नहीं।</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p><code>__eq__</code> के बिना <code>==</code> <code>is</code> पर लौट आता है, इसलिए दो बराबर दिखने वाले ऑब्जेक्ट False तुलना देते हैं; <code>__str__</code> के बिना ऑब्जेक्ट <code>&lt;__main__.Plain object at 0x…&gt;</code> जैसा प्रिंट होता है। दूसरों में <code>len()</code> के लिए <code>__len__</code>, <code>&lt;</code> के लिए <code>__lt__</code> (और इसलिए छँटाई के लिए), और <code>+</code> के लिए <code>__add__</code> शामिल हैं।</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "बराबर, पर एक ही नहीं",
  },
  {
    kicker: '6.3', title: "क्लास और इंस्टैंस एट्रिब्यूट", sub: "साझा, या हर एक का अपना",
    body: `
      <p class="lede">क्लास की बॉडी में, किसी मेथड के बाहर, जिस नाम को मान दिया जाए वह <b>क्लास एट्रिब्यूट</b> है, जो हर इंस्टैंस में साझा होता है। <code>self</code> के ज़रिए रखे गए एट्रिब्यूट <b>इंस्टैंस एट्रिब्यूट</b> हैं, हर ऑब्जेक्ट का अपना सेट।</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p><code>a.kind</code> खोजने पर पहले <code>a</code> के अपने एट्रिब्यूट देखे जाते हैं, <code>kind</code> नहीं मिलता, और खोज क्लास तक जाती है: ${dA}। <code>b.kind = "robot"</code> क्लास को नहीं बदलता; यह <code>b</code> को अपना एक इंस्टैंस एट्रिब्यूट देता है, जो क्लास वाले को छिपा देता है। इसलिए <code>b.kind</code> ${dB} है, और <code>Dog.kind</code> अब भी ${dC} है। चित्र क्लास को उसके एट्रिब्यूट के साथ दोनों dog के ऊपर खींचता है।</p>
      <p>सभी इंस्टैंस में साझा स्थिरांकों के लिए क्लास एट्रिब्यूट इस्तेमाल करें। जो क्लास एट्रिब्यूट सूची है वह भी साझा होता है, इसलिए उस पर <code>self.items.append(x)</code> हर इंस्टैंस का बदल देगा: <code>__init__</code> में हर इंस्टैंस को अपनी सूची दें।</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "क्लास, और दो dog",
  },
  {
    kicker: '6.4', title: "इनहेरिटेंस", sub: "दूसरी पर बनी एक क्लास",
    body: `
      <p class="lede">एक क्लास दूसरी से <b>इनहेरिट</b> कर सकती है: <code>class Square(Shape)</code> को Shape की सभी मेथड मिलती हैं, और वह अपनी जोड़ सकती है या उन्हें नए संस्करणों से <b>ओवरराइड</b> कर सकती है।</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code> उसी ऑब्जेक्ट पर Shape का सेट-अप चलाने के लिए <code>super().__init__("square")</code> कॉल करती है, फिर <code>side</code> जोड़ती है। चित्र उसी क्षण को पकड़ता है: स्टैक पर दो <code>__init__</code> फ़्रेम, दोनों में <code>self</code> उसी एक नए ऑब्जेक्ट की ओर।</p>
      <p><code>s.describe()</code> Square में नहीं है, इसलिए Python उसे Shape में पाता है। उसके भीतर <code>self.area()</code> ऑब्जेक्ट पर फिर से <code>area</code> खोजता है, उसकी अपनी क्लास Square से शुरू करके, और ओवरराइड पाता है: ${outLines(T.shapes)[0]}। Shape की मेथड का हर प्रकार की आकृति के लिए सही संस्करण कॉल करना <b>पॉलीमॉर्फ़िज़्म</b> है।</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>B एक A है: <code>isinstance(B(), A)</code> ${mro[1]} है। उलटा ${mro[3]} है। “है एक” संबंधों के लिए इनहेरिटेंस इस्तेमाल करें; “के पास है” (कार के पास इंजन है) के लिए दूसरे ऑब्जेक्ट को एट्रिब्यूट के रूप में रखें।</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "उसी ऑब्जेक्ट पर super().__init__",
  },
  {
    kicker: '6.5', title: "अपवादों को संभालना", sub: "try और except",
    body: `
      <p class="lede">रन टाइम पर कोई त्रुटि <b>अपवाद</b> उठाती है, जो प्रोग्राम को खत्म कर देता है जब तक कोई उसे पकड़ न ले। जो कोड विफल हो सकता है वह <code>try</code> ब्लॉक में जाता है; उस प्रकार के अपवाद के लिए <code>except</code> ब्लॉक तब चलता है जब वह हो।</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code> एक <code>ValueError</code> उठाता है। <code>try</code> ब्लॉक का बाकी हिस्सा छोड़ दिया जाता है, मेल खाता <code>except</code> चलता है, और लूप आगे बढ़ता है, इसलिए कुल ${outLines(T.catch).at(-1)} है। चित्र की जलती पंक्ति विफल पंक्ति से सीधे <code>except</code> पर कूदती है।</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p><code>finally</code> ब्लॉक हमेशा चलता है, तब भी जब <code>try</code> लौटता है: हर कॉल अपना मान लौटने से पहले “checked” प्रिंट करता है, इसलिए दोनों पंक्तियाँ ${fin.at(-1)} से पहले आती हैं। (excepts के बाद का <code>else</code> ब्लॉक तभी चलता है जब कुछ नहीं उठा।)</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>केवल वही अपवाद नाम से पकड़ें जिनकी आप अपेक्षा करते हैं और जिन्हें संभाल सकते हैं: यहाँ त्रुटि <code>IndexError</code> है, जिससे <code>except KeyError</code> मेल नहीं खाता, इसलिए वह बिना पकड़ी रह जाती है। केवल <code>except:</code> असली बग भी छिपा देगा।</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "जो विफल हो उसे छोड़ना",
  },
  {
    kicker: '6.6', title: "अपवाद उठाना", sub: "खराब इनपुट को अस्वीकार करना",
    body: `
      <p class="lede">आपका अपना कोड <code>raise</code> से त्रुटि का संकेत दे सकता है, अपवाद का प्रकार और संदेश देकर। यह फ़ंक्शन को तुरंत खत्म कर देता है, <code>return</code> की तरह, पर कॉल करने वाले को मान के बजाय अपवाद मिलता है।</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>पहला कॉल 7 लौटाता है। दूसरा balance से ज़्यादा माँगता है, इसलिए <code>withdraw</code> <code>ValueError</code> उठाता है: उसका फ़्रेम चला जाता है, <code>left</code> को असाइनमेंट कभी नहीं होता, और कॉल करने वाले का <code>except</code> उसे पकड़ लेता है। <code>as e</code> अपवाद को बाँधता है, और उसे प्रिंट करने से उसका संदेश मिलता है। <code>left</code> अब भी ${outLines(T.raise).at(-1)} है।</p>
      <p>अपवाद उठाना −1 जैसा विशेष मान लौटाने से बेहतर है, जिसे जाँचना कॉल करने वाला भूल सकता है। उपयुक्त प्रकार चुनें: खराब मान के लिए <code>ValueError</code>, गलत प्रकार के लिए <code>TypeError</code>। प्रोग्राम अपना भी परिभाषित कर सकता है, <code>Exception</code> से इनहेरिट करने वाली क्लास के रूप में।</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "कॉल करने वाले द्वारा पकड़ा गया अपवाद",
  },
  {
    kicker: '6.7', title: "सब कुछ एक ऑब्जेक्ट है", sub: "फ़ंक्शन और क्लास भी",
    body: `
      <p class="lede">Python में हर मान एक प्रकार वाला ऑब्जेक्ट है, ints और स्ट्रिंग, फ़ंक्शन और क्लास भी। इसीलिए एक ही चित्र, ऑब्जेक्टों की ओर तीर वाले नाम, इस पुस्तक के हर प्रोग्राम का वर्णन करता रहा है।</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p><code>p</code> का प्रकार क्लास ${ty0} है। किसी ऑब्जेक्ट के बनने के बाद उसमें एट्रिब्यूट जोड़ा जा सकता है, जैसे यहाँ <code>p.name</code> (संभव है, हालाँकि हर एट्रिब्यूट <code>__init__</code> में रखना ज़्यादा स्पष्ट है)। <code>f = len</code> बिल्ट-इन फ़ंक्शन का दूसरा नाम बनाता है, जिसका प्रकार ${ty1} है; <code>f(p.name)</code> उसे कॉल करता है और ${ln} देता है। क्लास <code>Pet</code> खुद एक ऑब्जेक्ट है, प्रकार ${ty2} का।</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>एक int की भी मेथड होती हैं। <code>dir(x)</code> किसी ऑब्जेक्ट के एट्रिब्यूट सूचीबद्ध करता है, और <code>help(x)</code> उन्हें समझाता है: किसी अपरिचित ऑब्जेक्ट के बारे में जानने का सबसे तेज़ तरीका।</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "एक ऑब्जेक्ट, एक फ़ंक्शन, एक क्लास",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
