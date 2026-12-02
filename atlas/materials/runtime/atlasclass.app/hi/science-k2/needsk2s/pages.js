// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "जीवों को क्या चाहिए", sub: "जीवित रहने और बढ़ने के लिए",
    body: `
      <p class="lede">पौधे और जानवर <b>जीवित चीज़ें</b> हैं। उन्हें जीने के लिए कुछ चीज़ें चाहिए।</p>
      <p>एक पौधे को ${list(M.PLANT_NEEDS)} चाहिए।</p>
      <p>एक जानवर को ${list(M.ANIMAL_NEEDS)} चाहिए।</p>
      <p>यहाँ खरगोश पानी पीने तालाब पर जाता है।</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "एक पौधा और एक खरगोश",
  },
  {
    kicker: "3.1 · कक्षा K", title: "पौधों को क्या चाहिए", sub: "पानी और प्रकाश",
    body: `
      <p class="lede">एक कक्षा दो पौधों को ${M.DAYS1} दिन तक परखती है।</p>
      <p>दोनों को प्रकाश मिलता है। दोनों शुरू में ${M.START1} cm ऊँचे हैं। केवल एक को पानी मिलता है।</p>
      <table class="data"><tr><th>पौधा</th><td>पानी</td><td>बिना पानी</td></tr><tr><th>${M.DAYS1} दिन बाद</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, मुरझाया हुआ</td></tr></table>
      <p>पौधों को बढ़ने के लिए <b>पानी</b> और <b>प्रकाश</b> चाहिए। वे हमारी तरह खाना नहीं खाते। वे प्रकाश से अपना खाना ख़ुद बनाते हैं।</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "जिसे पानी दिया गया और जिसे नहीं",
  },
  {
    kicker: "3.2 · किंडरगार्टन", title: "जानवरों को क्या चाहिए", sub: "भोजन, पानी, हवा और आश्रय",
    body: `
      <p class="lede">जानवरों को <b>भोजन</b> चाहिए। कुछ पौधे खाते हैं। कुछ दूसरे जानवरों को खाते हैं।</p>
      <p>उन्हें पीने के लिए <b>पानी</b> और साँस लेने के लिए <b>हवा</b> चाहिए।</p>
      <p>कई जानवरों को <b>आश्रय</b> चाहिए, यानी आराम करने की सुरक्षित जगह। यह खरगोश अपने बिल में आराम करता है।</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "भोजन, पानी और आश्रय",
  },
  {
    kicker: "3.3 · किंडरगार्टन", title: "जीवित चीज़ें जगह बदलती हैं", sub: "जड़ें धकेलती हैं, जानवर खोदते हैं",
    body: `
      <p class="lede">पौधे और जानवर अपने आसपास की ज़मीन को बदल सकते हैं।</p>
      <p>पेड़ की जड़ें फुटपाथ के नीचे मोटी होती जाती हैं। वे उसे ऊपर धकेलकर तोड़ देती हैं।</p>
      <p>गिलहरी मेवे छिपाने के लिए गड्ढे खोदती है। ऊदबिलाव पेड़ काटते हैं और नदियों पर बाँध बनाते हैं।</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "जड़ें और खुदाई करती गिलहरी",
  },
  {
    kicker: "3.4 · किंडरगार्टन", title: "रहने की जगह", sub: "जहाँ ज़रूरतें पूरी होती हैं",
    body: `
      <p class="lede">जानवर वहाँ रहते हैं जहाँ उन्हें अपनी ज़रूरत की चीज़ें मिल जाएँ।</p>
      <p>यहाँ सूरज घास को प्रकाश देता है। तालाब पानी देता है। घास खरगोश का भोजन है।</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a} ${b} को ${w} देता है</li>`).join('')}</ul>
      <p>पौधे, जानवर और जगह, सब एक-दूसरे से जुड़े हैं।</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "सूरज, घास, तालाब और खरगोश",
  },
  {
    kicker: "3.5 · किंडरगार्टन", title: "लोग मदद कर सकते हैं", sub: "ज़मीन, पानी और हवा की देखभाल करें",
    body: `
      <p class="lede">लोग भी ज़मीन को बदलते हैं। हम ऐसे बदलाव कर सकते हैं जो मदद करें।</p>
      <p>डिब्बे, बोतलें और गत्ते के डिब्बे <b>रीसायकल</b> करो। उनसे नई चीज़ें बनती हैं।</p>
      <p>पेड़ लगाओ। एक कक्षा ${M.TREES5} लगाती है। पेड़ जानवरों को घर और भोजन देते हैं।</p>
      <p>कम इस्तेमाल करो। दाँत साफ़ करते समय पानी बंद रखो।</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "रीसाइक्लिंग और पेड़ लगाना",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "पौधे के लिए प्रकाश।", facts: () => [['gives', 'light']] },
  plant0: { text: "पौधे को पानी, प्रकाश, हवा और बढ़ने के लिए जगह चाहिए।", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "जीवित चीज़ों के लिए पानी।", facts: () => [['gives', 'water']] },
  rabbit0: { text: "खरगोश को भोजन, पानी, हवा और आश्रय चाहिए।", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "दोनों पौधों को एक जैसा प्रकाश मिलता है।", facts: () => [['light', 'both']] },
  wet1: { text: "इस पौधे को पानी और प्रकाश मिलता है।", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "इस पौधे को प्रकाश मिलता है, पर पानी नहीं।", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "घास खरगोश का भोजन है।", facts: () => [['need', 'food']] },
  pond2: { text: "खरगोश यहाँ पानी पीता है।", facts: () => [['need', 'water']] },
  burrow2: { text: "आराम करने की सुरक्षित जगह।", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "खरगोश वहाँ जाता है जहाँ उसकी ज़रूरतें पूरी होती हैं।", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "पेड़ फुटपाथ के बगल में बढ़ता है।", facts: () => [['changes', "फुटपाथ"]] },
  roots3: { text: "बढ़ती जड़ें फुटपाथ को ऊपर धकेलती हैं।", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "थोड़ा-सा"]] },
  squirrel3: { text: "गिलहरी मेवे छिपाने के लिए खोदती है।", facts: () => [['changes', "ज़मीन"]] },
  sun4: { text: "सूरज घास को प्रकाश देता है।", facts: () => [['gives', 'light']] },
  grass4: { text: "घास को प्रकाश और पानी चाहिए। वह भोजन है।", facts: () => [['gets', "प्रकाश, पानी"], ['gives', 'food']] },
  pond4: { text: "घास और खरगोश के लिए पानी।", facts: () => [['gives', 'water']] },
  rabbit4: { text: "खरगोश वहाँ रहता है जहाँ उसे अपनी ज़रूरत की चीज़ें मिलती हैं।", facts: () => [['gets', "भोजन, पानी"]] },
  links4: { text: "हर तीर दिखाता है कि क्या कहाँ जाता है।", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} से ${b}`]]; } },
  bin5: { text: "डिब्बों, बोतलों और गत्ते के डिब्बों से नई चीज़ें बनती हैं।", facts: s => [["कूड़ेदान में", `${M.inBin5(s.c)}`]] },
  trees5: { text: "नए पेड़: जानवरों के लिए घर और भोजन।", facts: () => [['planted', `${M.TREES5}`]] },
};
