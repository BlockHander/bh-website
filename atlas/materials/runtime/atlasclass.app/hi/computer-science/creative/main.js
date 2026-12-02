// Chapter 1: creative development, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const num = v => v === null || v === undefined ? '—' : (v < 0 ? '−' : '') + Math.abs(v);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'loop': { const a = M.loopAt(M.U(s, 'loop')); return `चक्कर ${a.lap + 1} में से ${M.LAPS}   ${M.PHASES[a.phase]}
बने संस्करण ${Math.floor(a.built + 0.001)}`; }
      case 'persp': { const p = M.perspAt(M.U(s, 'persp')), k = p.fade > 0.5 ? 0 : Math.floor(p.k + 0.5); return `विचारी गई स्थितियाँ ${M.covered(k).size} में से ${M.CASES}${k ? `\nwith ${M.PEOPLE[k - 1].name.toLowerCase()}` : ''}`; }
      case 'pair': { const p = M.pairAt(M.U(s, 'pair')); return `ड्राइवर ${p.swap < 0.5 ? 'A' : 'B'}   नेविगेटर ${p.swap < 0.5 ? 'B' : 'A'}
लिखी गई पंक्तियाँ ${p.lines} में से ${M.PAIR_LINES.length}`; }
      case 'prog': { const g = M.progAt(M.U(s, 'prog')), t = g.k >= 0 ? g.tr[g.k] : null; return `रन ${g.run + 1}: इनपुट ${M.AVG_SETS[g.run].map(num).join(', ')}
total ${t ? num(t.total) : '—'}   n ${t ? num(t.n) : '—'}${t && t.out !== null ? `   displays ${num(t.out)}` : ''}`; }
      case 'io': { const a = M.ioAt(M.U(s, 'io')); return `इनपुट: ${M.INS[a.k][0]}   आउटपुट: ${M.OUTS[a.k][0]}
count ${a.count}`; }
      case 'events': { const e = M.eventsAt(M.U(s, 'events')), t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return `इवेंट ${e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—'}
count ${t ? num(t.count) : '—'}   दिखाया गया ${t ? t.out.map(num).join(' ') : '—'}`; }
      case 'process': { const p = M.processAt(M.U(s, 'process')); return p.k < 0 ? "क्रमिक और पुनरावृत्तीय" : `टुकड़ा ${p.k + 1}: ${M.MODULES[p.k]}
${M.MODULES.length} में से पास ${p.k + 1}`; }
      case 'design': { const d = M.designAt(M.U(s, 'design')); return d.tap.k >= 0 ? `स्क्रीन ${d.tap.k + 1}: ${M.SCREENS[d.tap.k]}
मॉड्यूल: ${M.MODS[d.tap.k]}` : "जाँच-पड़ताल → विनिर्देश → डिज़ाइन"; }
      case 'docs': { const d = M.docsAt(M.U(s, 'docs')); return `लिखी गई पंक्तियाँ ${Math.min(d.lines, M.DOC_OWN[1])}
स्वीकृत ${d.ack > 0.5 ? M.DOC_ACK[1] - M.DOC_ACK[0] + 1 : 0}`; }
      case 'errors': return "सिंटैक्स: चलता नहीं\nरन-टाइम: रुक जाता है   लॉजिक: गलत आउटपुट";
      case 'overflow': { const o = M.overflowAt(M.U(s, 'overflow')); return o.over ? `${M.BIG} + 1 = ${M.BIG + 1} = ${(M.BIG + 1).toString(2)}
${M.BITS} बिट अधिकतम ${M.BIG} रख सकते हैं: ओवरफ़्लो` : `मान ${o.v} = ${M.bits(o.v)}
${M.BITS} बिट में सबसे बड़ा ${M.BIG}`; }
      case 'testing': { const t = M.testingAt(M.U(s, 'testing')); if (t.k < 0) return `${M.TESTS.length} टेस्ट केस`; const r = M.TEST_ROWS[t.k]; return `age ${r.age}   अपेक्षित $${r.want}${t.p > 0.8 ? `   वास्तविक $${r.got}` : ''}
${t.p > 0.8 ? (r.ok ? 'pass' : 'fail') : 'running'}`; }
      case 'debug': { const d = M.debugAt(M.U(s, 'debug')), t = d.k >= 0 ? d.tr[d.k] : null; return `${d.run ? 'fixed' : "जैसा लिखा गया"}   num ${t ? num(t.num) : '—'}   max ${t ? num(t.max) : '—'}
दिखाया गया ${t && t.out.length ? t.out.map(num).join(' ') : '—'}`; }
      case 'create': return `क्रिएट टास्क + लिखित उत्तर ${M.EXAM.ptShare}
बहुविकल्पीय ${M.EXAM.mcqShare}`;
    }
    return '';
  },
});
export const PRACTICE = {};   // the paid questions are in problems/creative.mjs
