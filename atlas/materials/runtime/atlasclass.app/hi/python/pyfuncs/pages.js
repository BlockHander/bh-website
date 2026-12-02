// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "फलन", sub: "कॉल, फ़्रेम और रिकर्शन",
    body: `
      <p class="lede"><b>फ़ंक्शन</b> कोड का नामित ब्लॉक है जो <b>कॉल</b> किए जाने पर चलता है। यह अपने <b>पैरामीटरों</b> के ज़रिए मान लेता है और <code>return</code> से एक मान लौटाता है।</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code> बॉडी को नहीं चलाता। यह एक फ़ंक्शन ऑब्जेक्ट बनाता है और नाम <code>area</code> को उससे बाँध देता है, जैसा <code>=</code> करता: चित्र का पहला चरण वही तीर खींचता है।</p>
      <p><b>कॉल</b>, <code>area(3, 4)</code>, कॉल के लिए नया <b>फ़्रेम</b> बनाता है, पैरामीटर <code>w</code> और <code>h</code> को आर्गुमेंट 3 और 4 से बाँधता है, और उसमें बॉडी चलाता है। <code>return w * h</code> कॉल खत्म करता है; उसका मान, 12, कॉल की जगह ले लेता है, इसलिए <code>a</code> ${aA} हो जाता है। फिर फ़्रेम हट जाता है। दूसरे कॉल को अपना नया फ़्रेम मिलता है, जिसमें <code>w</code> <code>a</code> के मान से बँधा है, और वह ${aB} देता है।</p>
      <p>फ़ंक्शन प्रोग्राम को छोटे टुकड़ों में लिखने, परखने और पढ़ने देते हैं, और किसी टुकड़े को बिना कॉपी किए फिर इस्तेमाल करने देते हैं: <b>विघटन</b>। अच्छा फ़ंक्शन एक ही काम करता है, और उसका नाम बताता है कि क्या।</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "कॉल को फ़्रेम मिलता है",
  },
  {
    kicker: '3.1', title: "पैरामीटर और आर्गुमेंट", sub: "स्थिति से, कीवर्ड से, और डिफ़ॉल्ट",
    body: `
      <p class="lede"><b>पैरामीटर</b> फ़ंक्शन की परिभाषा में लिखे नाम हैं; <b>आर्गुमेंट</b> वे मान हैं जो कॉल भेजता है। हर कॉल पैरामीटरों को उसके आर्गुमेंटों से बाँधता है, अपने फ़्रेम में।</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>आर्गुमेंट पैरामीटरों से <b>स्थिति के अनुसार</b> मेल खाते हैं, पहला पहले से। <b>डिफ़ॉल्ट मान</b> वाला पैरामीटर (<code>greeting="Hello"</code>) छोड़ा जा सकता है: पहला कॉल एक आर्गुमेंट भेजता है, और <code>greeting</code> <code>"Hello"</code> है। <b>कीवर्ड आर्गुमेंट</b> अपने पैरामीटर का नाम बताता है, इसलिए क्रम मायने नहीं रखता: तीसरा कॉल <code>greeting</code> पहले भेजता है।</p>
      <p>डिफ़ॉल्ट वाले पैरामीटर बिना डिफ़ॉल्ट वालों के बाद आते हैं। कॉल को हर वह पैरामीटर देना होगा जिसका डिफ़ॉल्ट नहीं है:</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>डिफ़ॉल्ट एक बार निकाला जाता है, जब <code>def</code> चलता है, हर कॉल पर नहीं। संख्या या स्ट्रिंग के लिए इससे कभी फ़र्क नहीं पड़ता; पर डिफ़ॉल्ट सूची हर कॉल में साझा एक ही सूची होगी, इसलिए <code>items=None</code> लिखें और सूची भीतर बनाएँ।</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "तीन कॉल, तीन फ़्रेम",
  },
  {
    kicker: '3.2', title: "return और print", sub: "मान लौटाना उसे दिखाना नहीं है",
    body: `
      <p class="lede"><code>print</code> कंसोल पर मान दिखाता है। <code>return</code> मान को उस कोड को सौंपता है जिसने फ़ंक्शन कॉल किया। इन्हें आसानी से गड़बड़ा दिया जाता है, क्योंकि शेल में दोनों से मान दिखाई देता है।</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code> 10 प्रिंट करता है, पर कुछ नहीं लौटाता, और जो फ़ंक्शन बिना <code>return</code> के खत्म होता है वह <code>None</code> लौटाता है। इसलिए <code>a</code> ${val(T.ret, 'a')} है, जिसे आखिरी पंक्ति प्रिंट करती है। <code>double(5)</code> कुछ प्रिंट नहीं करता और 10 लौटाता है, इसलिए <code>b</code> ${val(T.ret, 'b')} है, एक मान जिसे प्रोग्राम आगे इस्तेमाल कर सकता है।</p>
      <p>अपने परिणाम लौटाने वाले फ़ंक्शन बेहतर हैं: लौटाया हुआ मान प्रिंट, स्टोर, तुलना या दूसरे फ़ंक्शन को भेजा जा सकता है; प्रिंट किया हुआ केवल पढ़ा जा सकता है। <code>return</code> कॉल को तुरंत खत्म भी करता है, लूप के भीतर से भी, इसलिए फ़ंक्शन उत्तर पता चलते ही लौट सकता है।</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print, या return",
  },
  {
    kicker: '3.3', title: "लोकल और ग्लोबल नाम", sub: "हर कॉल के अपने",
    body: `
      <p class="lede">फ़ंक्शन के भीतर जिस नाम को मान दिया जाए वह <b>लोकल</b> है: वह उस कॉल के फ़्रेम में रहता है और कॉल लौटते ही हट जाता है। हर फ़ंक्शन के बाहर जिन नामों को मान दिया जाए वे <b>ग्लोबल</b> हैं।</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>चित्र दो <code>count</code> दिखाता है। <code>bump</code> के भीतर <code>count = 99</code> देने से <code>bump</code> के फ़्रेम में नया लोकल नाम बनता है; ग्लोबल <code>count</code> को कुछ नहीं होता, इसलिए प्रोग्राम ${scCount} और ${scResult} प्रिंट करता है।</p>
      <p>नाम खोजने के लिए Python लोकल फ़्रेम में देखता है, फिर किसी भी घेरने वाले फ़ंक्शन में, फिर ग्लोबल नामों में, फिर <code>print</code> और <code>len</code> जैसे बिल्ट-इन में (“LEGB” नियम)। इसलिए फ़ंक्शन ऐसा ग्लोबल <i>पढ़</i> सकता है जिसे वह कभी मान नहीं देता। पर अगर फ़ंक्शन अपनी बॉडी में कहीं भी कोई नाम असाइन करता है, तो वह नाम उसमें हर जगह लोकल है:</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code> घोषित करता है कि <code>total</code> का अर्थ ग्लोबल नाम है। यह काम करता है, पर ग्लोबल बदलने वाला फ़ंक्शन, आर्गुमेंट लेकर परिणाम लौटाने वाले फ़ंक्शन से, परखना और दोबारा इस्तेमाल करना कठिन है; इसे कम से कम इस्तेमाल करें।</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "count नाम के दो नाम",
  },
  {
    kicker: '3.4', title: "ऑब्जेक्ट भेजना", sub: "पैरामीटर कॉल करने वाले के ऑब्जेक्ट को दर्शाता है",
    body: `
      <p class="lede">फ़ंक्शन कॉल करना हर पैरामीटर को उसी <i>ऑब्जेक्ट</i> से बाँधता है जिसे आर्गुमेंट दर्शाता है। कुछ कॉपी नहीं होता। इसलिए फ़ंक्शन को दिया गया ऑब्जेक्ट बदल सकता है, अगर वह ऑब्जेक्ट बदल सकता हो।</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p><b>सूची</b> (अध्याय 4) बदल सकने वाला ऑब्जेक्ट है। <code>add_item</code> में <code>items</code> और <code>nums</code> एक ही सूची को दर्शाते हैं, और <code>items.append(4)</code> उसे बदल देता है: कॉल करने वाले को 4 दिखता है।</p>
      <p><code>replace</code> अलग है: <code>items = [0]</code> नई सूची बनाता है और लोकल नाम <code>items</code> को उससे फिर बाँध देता है। कॉल करने वाले की सूची को कुछ नहीं होता, और नई सूची कॉल लौटते ही हट जाती है। चित्र कॉल के फ़्रेम से दोनों तीर दिखाता है।</p>
      <p>Python हर आर्गुमेंट इसी तरह भेजता है (“ऑब्जेक्ट रेफ़रेंस से”)। ints, floats, स्ट्रिंग और टपल के लिए, जो बदले नहीं जा सकते, यह प्रतिलिपि भेजने जैसा दिखता है। सूचियों, dicts और अपनी क्लासों के ऑब्जेक्टों के लिए, फ़ंक्शन के बदलाव उसके बाहर दिखते हैं, जो उपयोगी है, और जब इरादा न हो तो बग का स्रोत।</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "उसे बदलें, या नाम को फिर बाँधें",
  },
  {
    kicker: '3.5', title: "कॉल स्टैक", sub: "फ़ंक्शन जो फ़ंक्शन को कॉल करते हैं",
    body: `
      <p class="lede">एक फ़ंक्शन दूसरे को कॉल कर सकता है। कॉल करने वाला, अपना फ़्रेम सँभाले, तब तक रुकता है जब तक उसका किया कॉल लौट न आए। इस तरह प्रतीक्षा करते फ़्रेम <b>कॉल स्टैक</b> बनाते हैं।</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>चित्र स्टैक को बढ़ते और घटते दिखाता है। <code>print(sum_sq(3, 4))</code> <code>sum_sq</code> को कॉल करता है, जिसके फ़्रेम में <code>a</code> और <code>b</code> हैं। वह <code>square(3)</code> को कॉल करता है: ऊपर तीसरा फ़्रेम, जो ${sq3} लौटाता है और हट जाता है। फिर <code>square(4)</code> को नया फ़्रेम मिलता है और वह ${sq4} लौटाता है। <code>sum_sq</code> उन्हें जोड़कर ${outLines(T.stack)[0]} लौटाता है।</p>
      <p>सबसे गहरे बिंदु पर स्टैक पर ${maxDepth(T.stack)} फ़्रेम हैं: ग्लोबल फ़्रेम, <code>sum_sq</code> और <code>square</code>। केवल सबसे ऊपर वाला फ़्रेम चल रहा है। ट्रेसबैक (पृष्ठ 1.1) यही स्टैक है, प्रिंट किया हुआ, ग्लोबल फ़्रेम से नीचे उस कॉल तक जहाँ त्रुटि हुई।</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "स्टैक पर फ़्रेम",
  },
  {
    kicker: '3.6', title: "रिकर्शन", sub: "खुद को कॉल करने वाला फ़ंक्शन",
    body: `
      <p class="lede"><b>रिकर्सिव</b> फ़ंक्शन अपनी समस्या के छोटे रूप पर खुद को कॉल करता है। उसे <b>आधार स्थिति</b> चाहिए, इतनी छोटी कि सीधे उत्तर दिया जा सके, ताकि कॉल रुकें।</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>! (<i>n</i> फ़ैक्टोरियल) 1 × 2 × … × <i>n</i> है, और <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!। चित्र <code>fact(3)</code> चलाता है। वह अभी उत्तर नहीं दे सकता: उसे <code>fact(2)</code> चाहिए, जिसे <code>fact(1)</code> चाहिए, जो आधार स्थिति है और 1 लौटाता है। हर प्रतीक्षा करते कॉल का अपना फ़्रेम है और उसका अपना <code>n</code>: <code>fact</code> के ${maxDepth(T.fact) - 1} फ़्रेम एक साथ स्टैक पर हैं।</p>
      <p>फिर लौटना खुलता है: <code>fact(1)</code> ${returns(T.fact, 'fact')[0]} देता है, <code>fact(2)</code> 2 × 1 = ${returns(T.fact, 'fact')[1]} देता है, और <code>fact(3)</code> 3 × 2 = ${outLines(T.fact)[0]} देता है।</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>आधार स्थिति के बिना कॉल कभी नहीं रुकते। Python डिफ़ॉल्ट रूप से स्टैक पर ${limit} फ़्रेम की अनुमति देता है (<code>sys.getrecursionlimit()</code>), फिर <code>${T.deep.err.type}</code> उठाता है। हर रिकर्सिव फ़ंक्शन को लूप से भी लिखा जा सकता है; रिकर्शन तब सबसे स्पष्ट होता है जब समस्या खुद समस्या की छोटी प्रतियों से बनी हो (सूची के आधे हिस्सों को छाँटना, अध्याय 7)।</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "fact(3), तीन फ़्रेम गहरा",
  },
  {
    kicker: '3.7', title: "मान के रूप में फ़ंक्शन", sub: "और उन्हें परखना",
    body: `
      <p class="lede">फ़ंक्शन भी किसी अन्य जैसा ऑब्जेक्ट है: एक नाम उसे दर्शाता है, और उसे दूसरे फ़ंक्शन को भेजा, स्टोर किया या लौटाया जा सकता है। कोष्ठक के बिना <code>inc</code> फ़ंक्शन है; कोष्ठक के साथ <code>inc(5)</code> उसे कॉल करता है।</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code> फ़ंक्शन <code>f</code> लेता है और उसे दो बार कॉल करता है: <code>inc</code> के साथ वह 2 जोड़ता है और ${outLines(T.higher)[0]} देता है; बिल्ट-इन <code>abs</code> के साथ वह ${outLines(T.higher)[1]} देता है। चित्र दिखाता है कि <code>f</code> उसी फ़ंक्शन ऑब्जेक्ट को दर्शाता है जिसे <code>inc</code>।</p>
      <p><code>def</code> पंक्ति के ठीक नीचे की स्ट्रिंग <b>डॉकस्ट्रिंग</b> है: वह बताती है कि फ़ंक्शन क्या करता है, और <code>help(apply_twice)</code> उसे दिखाता है।</p>
      <p><code>assert</code> शर्त जाँचता है और वह गलत हो तो <code>AssertionError</code> उठाता है। ऐसे इनपुटों पर कुछ assert जिनके उत्तर पता हों, सबसे सरल <b>परीक्षण</b> हैं; आखिरी पंक्ति चुपचाप पास हो जाती है। गलत फ़ंक्शन ज़ोर से विफल होता है:</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>सामान्य स्थितियों और किनारों को परखें: शून्य, खाली, एक आइटम, ऋणात्मक संख्याएँ।</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "आर्गुमेंट के रूप में भेजा गया फ़ंक्शन",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
