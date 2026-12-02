// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "संयुक्त राज्य अमेरिका के क्षेत्र", sub: "ज़मीन, पानी, संसाधन और राज्य",
    body: `
      <p class="lede">संयुक्त राज्य में ${M.STATES} राज्य हैं। भूगोलवेत्ता उन्हें <b>क्षेत्रों</b> में बाँटते हैं: ऐसे इलाके जिनके स्थानों में कुछ बात समान हो।</p>
      <p>एक आम तरीके में ${M.REGIONS.length} क्षेत्र होते हैं: ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} और ${M.REGIONS.at(-1).name}। किसी क्षेत्र के राज्य एक-दूसरे के पास होते हैं और अक्सर उनकी भू-आकृतियाँ, जलवायु और आजीविका के तरीके एक जैसे होते हैं।</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>हर किताब रेखाएँ एक जैसी नहीं खींचती। कुछ डेलावेयर, मैरीलैंड या वेस्ट वर्जीनिया को किसी दूसरे क्षेत्र में रखती हैं। अलास्का और हवाई, जो इस नक्शे से बाहर हैं, पश्चिम में आते हैं।</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "पाँच क्षेत्र",
  },
  {
    kicker: '2.1 · Grade 4', title: "पर्वत और मैदान", sub: "ज़मीन का आकार",
    body: `
      <p class="lede"><b>भू-आकृति</b> ज़मीन का प्राकृतिक आकार होती है, जैसे पर्वत, घाटी या मैदान।</p>
      <ul class="rules">
        <li><b>रॉकी पर्वत</b> पश्चिम से होकर जाते हैं। वे ऊँचे और ऊबड़-खाबड़ हैं।</li>
        <li><b>ऐपलाचियन पर्वत</b> पूर्व से होकर जाते हैं। वे बहुत पुराने हैं, और घिसकर नीचे और गोल हो गए हैं।</li>
        <li><b>विशाल मैदान</b> उनके बीच हैं: चौड़ी, समतल ज़मीन जो खेती और पशुपालन के लिए अच्छी है।</li>
        <li>अटलांटिक महासागर और मेक्सिको की खाड़ी के साथ-साथ एक नीचा, समतल <b>तटीय मैदान</b> फैला है।</li>
      </ul>
      <p>आकृति में ऊँची ज़मीन ज़्यादा ऊँची खड़ी दिखती है।</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "पर्वतमालाएँ और मैदान",
  },
  {
    kicker: "2.2 · कक्षा 4", title: "नदियाँ, झीलें और तट", sub: "जहाँ पानी है",
    body: `
      <p class="lede"><b>मिसिसिपी नदी</b> मिनेसोटा की इटास्का झील से शुरू होती है और दक्षिण की ओर मेक्सिको की खाड़ी तक बहती है।</p>
      <p>बहुत-सी छोटी नदियाँ उसमें आकर मिलती हैं। नावें और बजरे उसके साथ-साथ फ़सलें और सामान ले जाते हैं।</p>
      <p>पाँच <b>विशाल झीलें</b> संयुक्त राज्य और कनाडा के बीच हैं: सुपीरियर, मिशिगन, ह्यूरन, एरी और ओंटारियो। मिशिगन झील अकेली है जो पूरी तरह संयुक्त राज्य में है।</p>
      <p>देश के तट प्रशांत महासागर, अटलांटिक महासागर और मेक्सिको की खाड़ी पर हैं। कई बड़े शहर तटों, झीलों और नदियों पर बसे, जहाँ जहाज़ पहुँच सकते थे।</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "मिसिसिपी दक्षिण की ओर बहती है",
  },
  {
    kicker: "2.3 · कक्षा 4", title: "प्राकृतिक संसाधन", sub: "ज़मीन और पानी हमें क्या देते हैं",
    body: `
      <p class="lede"><b>प्राकृतिक संसाधन</b> प्रकृति से मिली ऐसी चीज़ है जिसका लोग उपयोग करते हैं, जैसे पानी, मिट्टी, पेड़ या तेल।</p>
      <ul class="rules">
        <li><b>नवीकरणीय</b> संसाधन दोबारा उग आते हैं या उनकी भरपाई हो जाती है: जंगल, फ़सलें, मछलियाँ, हवा और धूप।</li>
        <li><b>अनवीकरणीय</b> संसाधनों को बनने में लाखों वर्ष लगते हैं। एक बार इस्तेमाल हो जाएँ तो खत्म हो जाते हैं: तेल, कोयला और प्राकृतिक गैस।</li>
      </ul>
      <p>हर क्षेत्र वही उपयोग करता है जो उसके पास है। ${R('southwest').name} में टेक्सास किसी भी और राज्य से ज़्यादा तेल निकालता है। ${R('west').name} में वायोमिंग सबसे ज़्यादा कोयला खोदता है। ${M.NAMES[res('Corn')[5]]} ${R('midwest').name} की उपजाऊ मिट्टी में मक्का उगाता है। वॉशिंगटन सबसे ज़्यादा सेब उगाता है। मेन झींगा-मछली (लॉबस्टर) के लिए मशहूर है।</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "संसाधन और वे कहाँ से आते हैं",
  },
  {
    kicker: "2.4 · कक्षा 4", title: "राज्य और राजधानियाँ", sub: "हर राज्य कैसे चलता है",
    body: `
      <p class="lede">हर राज्य की एक <b>राजधानी</b> होती है: वह शहर जहाँ उसकी सरकार बैठती है।</p>
      <p>हर राज्य लगभग एक ही तरह काम करता है। उसका अपना संविधान होता है, उसका नेतृत्व करने वाला एक <b>गवर्नर</b>, कानून बनाने वाली एक <b>विधानसभा</b>, और उसकी अपनी अदालतें।</p>
      <p>राजधानी हमेशा सबसे बड़ा शहर नहीं होती:</p>
      ${rows(['state', 'capital', "सबसे बड़ा शहर"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>ओहायो में राजधानी और सबसे बड़ा शहर एक ही हैं: कोलंबस।</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "एक राज्य, उसकी राजधानी और उसका सबसे बड़ा शहर",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `संयुक्त राज्य: ${M.STATES} राज्य।`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "आकृति में जिस क्षेत्र का नाम है, वह लाल रंग में चमक रहा है।", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "संयुक्त राज्य की ज़मीन, जिसमें ऊँची ज़मीन ज़्यादा ऊँची खड़ी दिखती है।", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "पश्चिम में रॉकी और पूर्व में ऐपलाचियन, बीच में विशाल मैदान।", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "मिसिसिपी नदी: मिनेसोटा की इटास्का झील से दक्षिण की ओर मेक्सिको की खाड़ी तक।", facts: () => [['starts', "इटास्का झील, मिनेसोटा"], ['ends', "मेक्सिको की खाड़ी"]] },
  resmap: { text: "कुछ प्राकृतिक संसाधन कहाँ से आते हैं।", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "अनवीकरणीय: तेल और कोयले को बनने में लाखों वर्ष लगे।", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "नवीकरणीय: फ़सलें, पेड़ और मछलियाँ ध्यान से इस्तेमाल करने पर दोबारा उग आते हैं।", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "पचास राज्य, हर एक की एक राजधानी।", facts: () => [['states', String(M.STATES)]] },
  state: { text: "एक राज्य, उसकी राजधानी पर एक पिन के साथ।", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "राज्य का सबसे बड़ा शहर, लोगों की संख्या के हिसाब से।", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["सबसे बड़ा शहर", r[4]]]; } },
};
