// The figure: one scene per idea, spread along +x, the camera flying between them page by page. An array is a row of
// paper slots holding value tiles; a linked list is a row of node tiles, each with an ink arrow (its next pointer) to
// the one after, ending at a pale None. Stacks grow upward; a ring buffer is a row of slots its head and tail wrap around.
// Color code: red is the step's subject (the node being placed or removed, the element shifted, the pointer changed,
// the bracket read); blue the second quantity (head, prev, the stack's contents, the element just enqueued).
// Dark is what a walk has passed or what is being discarded. Every film loops on its run (model.js).
import { stager } from '../algo.js';
import * as M from './model.js';

export const ST = { cover: 0, array: 40, walk: 80, del: 120, stack: 160, ring: 200, choose: 240 };
export const ORDER = Object.keys(ST);
const nodeName = (id, t) => t.v === 'None' ? "None: लिस्ट का अंत" : `${t.v} वाला नोड`;

export function buildWorld(E) {
  const W = stager(E, ST, M);

  W.stage('cover', [ST.cover - 5, 0.6], {
    cvList: { title: "एक सिंगली लिंक्ड लिस्ट", sub: "हर नोड एक मान और अगले की ओर एक पॉइंटर रखता है" },
    cvNew: { title: "नया नोड", sub: `${M.COVER_NEW}, ${M.COVER_VALS[M.COVER_AFTER]} के बाद जोड़ा गया` },
  }, { main: 'cvList', group: id => id === 'new' ? 'cvNew' : 'cvList', tileName: nodeName, edgeName: () => "एक next पॉइंटर",
    code: [{ k: 'm', lines: M.SPLICE, c: 0, r: 3.6 }] });

  {
    const S = W.stage('array', [ST.array - 4, 1.0], {
      arBlock: { title: "एक ऐरे", sub: `एक ब्लॉक: क्षमता ${M.ARR_CAP}, आकार ${M.ARR.length}` },
      arNew: { title: "डाला गया मान", sub: `${M.ARR_V}, इंडेक्स ${M.ARR_AT} पर` },
    }, { main: 'arBlock', group: id => id === 'x' ? 'arNew' : 'arBlock', rows: [{ n: M.ARR_CAP, c0: 0, r: 0, name: 'a', asm: 'arBlock' }],
      code: [{ k: 'm', lines: M.INSERT, c: -0.6, r: 3.0 }] });
    S.show(Array.from({ length: M.ARR_CAP }, (_, i) => ({ cls: 'tick', html: String(M.addr(i)), at: () => S.W(i + 0.3, -0.95, 0.1) })));
  }

  W.stage('walk', [ST.walk - 6, 0.6], {
    wkList: { title: "एक सिंगली लिंक्ड लिस्ट", sub: "केवल head से पहुँच, एक बार में एक next" },
    wkNew: { title: "आगे पुश किया गया एक नोड", sub: "O(1): head खिसकता है, और कुछ नहीं" },
  }, { main: 'wkList', group: id => id === 'p' ? 'wkNew' : 'wkList', tileName: nodeName, edgeName: () => "एक next पॉइंटर",
    code: [{ k: 'm', lines: M.FIND, c: 0, r: 2.6 }, { k: 'p', lines: M.PUSH_FRONT, c: 7.5, r: 2.6 }] });

  W.stage('del', [ST.del - 4, 0.6], {
    dlList: { title: "लिंक्ड लिस्ट से हटाना", sub: `${M.DEL_V} वाला नोड लाँघ दिया गया` },
  }, { main: 'dlList', tileName: nodeName, edgeName: () => "एक next पॉइंटर",
    code: [{ k: 'm', lines: M.REMOVE, c: 0, r: 2.8 }] });

  W.stage('stack', [ST.stack - 6, 1.6], {
    skStr: { title: "डोरी", sub: `"${M.BRACKETS}", बाएँ से दाएँ पढ़ी गई` },
    skStack: { title: "चिमनी", sub: "आख़िरी आया, पहले गया: खोलने वाले अपने बंद करने वाले का यहाँ इंतज़ार करते हैं" },
  }, { main: 'skStr', group: id => id[0] === 'k' ? 'skStack' : 'skStr', ptrAsm: 'skStack', tileName: (id, t) => id[0] === 'k' ? `पुश किया ${t.v}` : `अक्षर ${t.v}`,
    rows: [{ n: M.BRACKETS.length, c0: 0, r: 0, name: 's', asm: 'skStr' }],
    code: [{ k: 'm', lines: M.MATCH, c: -0.6, r: 4.0 }] });

  W.stage('ring', [ST.ring - 3, 0.4], {
    rgBuf: { title: "एक रिंग बफ़र", sub: `क्षमता ${M.RING_CAP}: स्लॉट लपेटकर लौटते हैं` },
  }, { main: 'rgBuf', rows: [{ n: M.RING_CAP, c0: 0, r: 0, name: "डेटा", asm: 'rgBuf' }],
    code: [{ k: 'm', lines: M.RING, c: -1.2, r: 3.2 }] });

  W.stage('choose', [ST.choose - 4.4, 1.6], {
    chArr: { title: "ऐरे में प्रीपेंड करना", sub: "हर तत्व दाएँ खिसकता है" },
    chList: { title: "लिंक्ड लिस्ट में प्रीपेंड करना", sub: "एक नया नोड, एक पॉइंटर" },
  }, { main: 'chArr', group: id => id[0] === 'l' || id[0] === 'e' ? 'chList' : 'chArr', edgeAsm: () => 'chList', tileName: (id, t) => id[0] === 'l' ? `${t.v} वाला नोड` : `तत्व ${t.v}`,
    rows: [{ n: M.PRE.length, c0: 0, r: 0, asm: 'chArr' }] });

  return W.done();
}
