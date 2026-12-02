// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An array is a row of
// paper slots holding value tiles, and every sort moves the tiles; heapsort also draws its heap as a tree of discs;
// the lower bound is a decision tree; the comparison race is a bar per sort.
// Color code: red is what the step is about (the pivot, the key being inserted, the element merged, the comparison
// made); blue the second quantity (the part known smaller than the pivot, the sorted part, the output). Dark is the
// part known not smaller than the pivot, or a run that loses the race.
import { stager } from '../algo.js';
import { V } from '../kit.js';
import * as M from './model.js';

export const ST = { cover: 0, insertion: 40, merge: 80, quick: 120, worst: 160, heapsort: 200, bound: 240, radix: 280, race: 320 };
export const ORDER = Object.keys(ST);
const el = (id, t) => `तत्व ${t.v}`;

export function buildWorld(E) {
  const W = stager(E, ST, M);
  W.stage('cover', [ST.cover - 4, 0.8], {
    cvArr: { title: "पिवट के चारों ओर पार्टिशन करना", sub: `पिवट ${M.PART.at(-1)}: छोटे बाएँ, बाक़ी दाएँ` },
  }, { main: 'cvArr', tileName: el, rows: [{ n: M.PART.length, c0: 0, r: 0, name: 'a', asm: 'cvArr' }], code: [{ k: 'm', lines: M.PARTITION, c: -0.6, r: 3.0 }] });

  W.stage('insertion', [ST.insertion - 2.5, 1.2], {
    isArr: { title: "इन्सर्शन सॉर्ट", sub: "हर key बड़ों के पार बाएँ खिसकती है" },
  }, { main: 'isArr', tileName: el, rows: [{ n: M.INS.length, c0: 0, r: 0, name: 'a', asm: 'isArr' }], code: [{ k: 'm', lines: M.INSERTION, c: -0.6, r: 2.0 }] });

  W.stage('merge', [ST.merge - 4.5, 2.2], {
    mgIn: { title: "दो क्रमबद्ध हिस्से", sub: "बायाँ और दायाँ, हर एक पहले से क्रमबद्ध" },
    mgOut: { title: "मर्ज किया हुआ आउटपुट", sub: "हर बार, सामने का छोटा तत्व" },
  }, { main: 'mgIn', tileName: el, rows: [{ n: 4, c0: 0, r: 0, name: 'left', asm: 'mgIn' }, { n: 4, c0: M.M_GAP, r: 0, name: 'right', asm: 'mgIn' }, { n: 8, c0: 0, r: M.M_OUT, name: 'out', asm: 'mgOut' }],
    code: [{ k: 'm', lines: M.MERGE, c: -0.6, r: M.M_OUT + 1.6 }] });

  W.stage('quick', [ST.quick - 3.5, 0.8], {
    qsArr: { title: "क्विकसॉर्ट", sub: "पार्टिशन कीजिए, फिर हर ओर को उसी तरह सॉर्ट कीजिए" },
  }, { main: 'qsArr', tileName: el, rows: [{ n: M.QS.length, c0: 0, r: 0, name: 'a', asm: 'qsArr' }], code: [{ k: 'm', lines: M.QUICK, c: -0.6, r: 3.0 }] });

  W.stage('worst', [ST.worst - 4.5, 0.4], {
    wsArr: { title: "क्रमबद्ध इनपुट पर क्विकसॉर्ट", sub: "आख़िरी तत्व हमेशा सबसे बड़ा है: हर बँटवारा n − 1 और 0 है" },
  }, { main: 'wsArr', tileName: el, rows: [{ n: M.WORST_N, c0: 0, r: 0, name: 'a', asm: 'wsArr' }] });

  W.stage('heapsort', [ST.heapsort - M.HW / 2, 3.2], {
    hsTree: { title: "मैक्स-हीप", sub: "ऐरे का बिना-सॉर्ट हिस्सा, ट्री के रूप में" },
    hsArr: { title: "ऐरे", sub: "बाईं ओर हीप, दाईं ओर से बढ़ता क्रमबद्ध भाग (नीला)" },
  }, { main: 'hsTree', group: id => id[0] === 'a' ? 'hsArr' : 'hsTree', tileName: (id, t) => id[0] === 'a' ? `तत्व ${t.v}` : `नोड ${t.v}`, edgeName: () => "एक पैरेंट–चाइल्ड कड़ी",
    rows: [{ n: M.HS.length, c0: 0, r: M.ARR_ROW, name: 'a', asm: 'hsArr' }], code: [{ k: 'm', lines: M.HEAPSORT, c: -0.4, r: M.ARR_ROW + 1.6 }] });

  W.stage('bound', [ST.bound - 3.5, 2.6], {
    dtTree: { title: "एक डिसीज़न ट्री", sub: "a, b, c का हर तुलना-सॉर्ट, हाँ/नहीं प्रश्नों के रूप में" },
  }, { main: 'dtTree', tileName: (id, t) => id[0] === 'q' ? `तुलना कीजिए ${t.v}` : `पत्ती: क्रम ${t.v}`, edgeName: () => "एक परिणाम" });

  W.stage('radix', [ST.radix - 4.5, 2.6], {
    rxArr: { title: "लिस्ट", sub: "हर पास के बाद इकट्ठी की गई" },
    rxBk: { title: "दस बकेट", sub: "हर अंक के लिए एक, 0 से 9" },
  }, { main: 'rxArr', tileName: el, rows: [{ n: M.RADIX.length, c0: 0, r: 0, name: 'a', asm: 'rxArr', idx: false }, { n: 10, c0: 0, r: M.BUCKET_ROW - 1.0, asm: 'rxBk', name: "बकेट" }] });

  W.stage('race', [ST.race - 5, 2.4], {
    rcBars: { title: `उन्हीं ${M.RACE_N} मानों को सॉर्ट करने की तुलनाएँ`, sub: "हर रन के लिए एक बार" },
  }, { main: 'rcBars', tileName: id => M.RACE.find(r => r.k === id).name }).show(M.RACE.map((R, k) => ({ cls: 'mark', html: R.name, at: () => V(ST.race - 5, 2.4 - k * M.RACE_DY + 0.62, 0.1) })));

  return W.done();
}
