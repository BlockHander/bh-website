// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "संविधान और हमारी सरकार", sub: "तीन शाखाएँ, तीन स्तर और हमारे अधिकार",
    body: `
      <p class="lede"><b>संविधान</b> संयुक्त राज्य अमेरिका की सरकार की योजना है। यह देश का सर्वोच्च क़ानून है।</p>
      <p>यह राष्ट्रीय सरकार को तीन <b>शाखाओं</b> में बाँटता है, ताकि कोई एक व्यक्ति या समूह सारी शक्ति अपने पास न रख सके:</p>
      ${rows(['branch', 'who', "इसका काम"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>आकृति हर शाखा को बारी-बारी से रोशन करती है।</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "सरकार की तीन शाखाएँ",
  },
  {
    kicker: "6.1 · कक्षा 5", title: "संविधान लिखना", sub: "एक नए राष्ट्र के लिए ज़्यादा मज़बूत योजना",
    body: `
      <p class="lede">संयुक्त राज्य अमेरिका की पहली योजना, <b>कॉन्फ़ेडरेशन के अनुच्छेद</b>, ने राष्ट्रीय सरकार को कमज़ोर बनाया। वह कर नहीं वसूल सकती थी, और उसमें न कोई राष्ट्रपति था, न राष्ट्रीय अदालतें।</p>
      <p>${M.CONVENTION.year} में ${M.CONVENTION.delegates} प्रतिनिधि एक नई योजना लिखने के लिए ${M.CONVENTION.place} में मिले। उनमें से ${M.CONVENTION.signers} ने ${M.CONVENTION.signed} को संविधान पर हस्ताक्षर किए। वह <b>प्रस्तावना</b> से शुरू होता है:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>13 में से ${M.NEEDED} राज्यों को उसका <b>अनुमोदन</b> करना, यानी उसे मंज़ूरी देनी थी। न्यू हैम्पशायर ${M.ord(M.NEEDED)} राज्य था, जून 1788 में। जॉर्ज वॉशिंगटन 1789 में पहले राष्ट्रपति बने।</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "राज्य एक-एक करके अनुमोदन करते हैं",
  },
  {
    kicker: "6.2 · कक्षा 5", title: "तीन शाखाएँ", sub: "क़ानून बनाना, लागू करना और समझाना",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>${b.name} शाखा</b>: ${b.who}। यह ${b.job}। इसके पास ${b.parts} है।</li>`).join('\n        ')}
      </ul>
      <p>एक विधेयक तब क़ानून बनता है जब कांग्रेस के दोनों सदन उसे पारित कर दें और राष्ट्रपति उस पर हस्ताक्षर कर दे।</p>
      <p>हर राज्य के ${M.SENATE / 50} सीनेटर होते हैं, यानी कुल ${M.SENATE}। प्रतिनिधि सभा में ${M.HOUSE} सदस्य हैं, जो राज्यों में इस आधार पर बाँटे जाते हैं कि हर राज्य में कितने लोग रहते हैं।</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "कांग्रेस, राष्ट्रपति और अदालत",
  },
  {
    kicker: "6.3 · कक्षा 5", title: "नियंत्रण और संतुलन", sub: "हर शाखा दूसरों को रोक सकती है",
    body: `
      <p class="lede">संविधान हर शाखा को बाक़ी दो पर <b>नियंत्रण</b> रखने, यानी उन्हें सीमित करने, के तरीके देता है। इससे शक्ति <b>संतुलित</b> रहती है।</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>आकृति में नीला तीर हर नियंत्रण को दिखाता है, उस शाखा से जो उसे इस्तेमाल करती है उस शाखा तक जिसे वह सीमित करता है।</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "शाखाओं के बीच नियंत्रण चलते हैं",
  },
  {
    kicker: "6.4 · कक्षा 3–4", title: "संघीय, राज्य और स्थानीय", sub: "सरकार के तीन स्तर",
    body: `
      <p class="lede">तुम एक साथ सरकार के तीन स्तरों के अधीन रहते हो। हर स्तर का एक नेता होता है और एक समूह जो उसके क़ानून बनाता है।</p>
      ${rows(['level', 'leader', "वह जो कुछ काम करती है"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>क़ानून बनाने वाले हैं ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}।</p>
      <p>हर राज्य का अपना संविधान और अपनी तीन शाखाएँ होती हैं, बहुत कुछ राष्ट्रीय सरकार जैसी। स्थानीय सरकारें घर के सबसे पास की चीज़ें सँभालती हैं।</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "संघीय, राज्य और स्थानीय",
  },
  {
    kicker: "6.5 · कक्षा 5", title: "अधिकार और ज़िम्मेदारियाँ", sub: "अधिकार-पत्र (बिल ऑफ़ राइट्स), और नागरिक क्या करते हैं",
    body: `
      <p class="lede"><b>अधिकार विधेयक</b> संविधान के पहले ${M.BILL.amendments} <b>संशोधनों</b>, यानी बदलावों, का नाम है। इन्हें ${M.BILL.ratified} में लोगों के अधिकारों की रक्षा के लिए जोड़ा गया था।</p>
      <p>पहला संशोधन पाँच स्वतंत्रताओं की रक्षा करता है: ${M.FREEDOMS.slice(0, -1).join(', ')} और ${M.FREEDOMS.at(-1)}। आज संविधान में ${M.BILL.total} संशोधन हैं।</p>
      <p>नागरिकों की <b>ज़िम्मेदारियाँ</b> भी होती हैं:</p>
      <ul class="rules">
        <li>${M.BILL.votingAge} वर्ष की उम्र से चुनावों में वोट दें।</li>
        <li>कानूनों का पालन करें और कर चुकाएँ।</li>
        <li>बुलाए जाने पर जूरी में सेवा करें।</li>
        <li>जानकारी रखें और दूसरों के अधिकारों का सम्मान करें।</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "अधिकार विधेयक के दस संशोधन",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "राष्ट्रीय सरकार वॉशिंगटन, D.C. में बैठती है।", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "कैपिटल, जहाँ कांग्रेस बैठती है: एक भाग में सीनेट, दूसरे में प्रतिनिधि सभा।", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "व्हाइट हाउस, जहाँ राष्ट्रपति रहते और काम करते हैं।", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} वर्ष, अधिकतम दो बार`]] },
  jud: { text: "सर्वोच्च न्यायालय, देश की सबसे ऊँची अदालत।", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "एक नियंत्रण: एक शाखा द्वारा दूसरी को सीमित करना।", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "तेरह राज्य, जिनमें से हर एक तय कर रहा है कि संविधान को मंज़ूरी दे या नहीं।", facts: () => [['needed', `13 में से ${M.NEEDED}`]] },
  ratified: { text: "जिन राज्यों ने मंज़ूरी दी, क्रम से। नीला: न्यू हैम्पशायर, नौवाँ राज्य, जिसने संविधान को लागू कर दिया।", facts: s => { const n = M.ratified(c(s)); return [['ratified', `13 में से ${n}`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "संघीय सरकार पूरे देश की सेवा करती है।", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "हर राज्य की सरकार एक राज्य के लोगों की सेवा करती है।", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "स्थानीय सरकार एक शहर, कस्बे या काउंटी की सेवा करती है।", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "हर नागरिक एक साथ तीनों स्तरों के अधीन रहता है।", facts: () => [['levels', '3']] },
  bill: { text: `अधिकार विधेयक: पहले ${M.BILL.amendments} संशोधन, जो ${M.BILL.ratified} में जोड़े गए।`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "मतदान: नागरिक का अधिकार और ज़िम्मेदारी।", facts: () => [["मतदान की उम्र", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
