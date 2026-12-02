// Chapter 14: sports psychology, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const f = M.f;
startBook({
  no: 14, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'traits': { const k = M.cycle(s, 'traits', 3).k; return `${M.SITUATIONS[k].name}
व्यवहार = गुण + परिस्थिति`; }
      case 'social': { const k = M.cycle(s, 'social', 4).k; return `प्रयास ${k + 1}: ${M.BANDURA[k].name.toLowerCase()}
त्रुटि पहले की ${f(100 * M.miss(k) / M.MISS0)}%`; }
      case 'tough': { const x = 0.03 + 0.94 * M.pingpong(M.U(s, 'tough')); return `दबाव ${f(100 * x)}%
दृढ़ ${f(100 * M.toughPerf(M.TOUGH.hi, x))}% · कम दृढ़ ${f(100 * M.toughPerf(M.TOUGH.lo, x))}%`; }
      case 'prophecy': return `आरंभ ${M.PROPH.start} · ${M.PROPH.laps} लैप के बाद
${M.prophLo(M.PROPH.laps)} के विरुद्ध ${M.prophHi(M.PROPH.laps)}`;
      case 'attrib': { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k], c = M.CAUSES[e.cause]; return `${c.name}\n${c.locus}, ${c.stab}, ${c.ctrl}`; }
      case 'achieve': { const P = M.psAt(M.pingpong(M.U(s, 'achieve'))); return `Ps = ${f(P, 2)}
T: उच्च NAch ${f(M.tend(M.NACH, P), 3)} · उच्च NAF ${f(M.tend(M.NAF, P), 3)}`; }
      case 'orient': return `समय ${M.mmss(M.RACES[0].t)} → ${M.mmss(M.RACES[M.RACES.length - 1].t)} (${M.GAIN} s तेज़)
स्थान ${M.RACES[0].place} → ${M.RACES[M.RACES.length - 1].place}`;
      case 'sdt': { const u = M.U(s, 'sdt'); return `${M.SDT[M.regIdx(M.regAt(u))].name}
आवश्यकताएँ पूरी ${M.needs(u).map(x => f(100 * x)).join(' · ')}%`; }
      case 'mini': { const w = M.CET.weeks * M.smooth(0.02, 0.9, M.U(s, 'mini')); return `सप्ताह ${f(w)}
सूचनात्मक ${f(M.cet(M.CET.info, w))} · नियंत्रक ${f(M.cet(M.CET.ctrl, w))}`; }
      case 'climate': { const m = M.climateAt(M.U(s, 'climate')); return `${f(100 * m)}% निपुणता
${M.OUTCOMES.map(o => `${o.name.toLowerCase()} ${f(M.outcome(o, m))}`).join(' · ')}`; }
      case 'anxiety': { const t = M.dayAt(M.U(s, 'anxiety')); return `${t < 0 ? `${f(-t, 1)} दिन पहले` : `आरंभ के ${f(t, 1)} दिन बाद`}
संज्ञानात्मक ${f(M.cogA(t), 2)} · दैहिक ${f(M.somA(t), 2)}`; }
      case 'arousal': { const c = M.cycle(s, 'arousal', M.TASKS.length), t = M.TASKS[c.k], a = 0.04 + 0.92 * M.pingpong(c.u); return `${t.name}: उत्तेजन ${f(a, 2)}
प्रदर्शन सर्वश्रेष्ठ का ${f(100 * M.invU(t, a))}%`; }
      case 'catastrophe': { const p = M.catPath(M.U(s, 'catastrophe')); return `उत्तेजन ${f(p.a, 2)}
प्रदर्शन ${f(100 * p.p)}%`; }
      case 'izof': { const x = M.anxAt(M.U(s, 'izof')); return `चिंता ${f(x)}
क्षेत्र में: ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "कोई नहीं"}`; }
      case 'coping': { const b = M.balance(M.U(s, 'coping')); return `माँगें ${f(b.d.reduce((a, c) => a + c, 0))} · संसाधन ${f(b.r.reduce((a, c) => a + c, 0))}
${b.tilt > 0.5 ? 'stress' : 'coping'}`; }
      case 'match': { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return `${z.name}\n${z.ctrl ? "नियंत्रणीय: समस्या-केंद्रित" : "अनियंत्रणीय: भावना-केंद्रित"}`; }
      case 'goals': return `${M.RUN5K.d} m के लिए लक्ष्य ${M.mmss(M.RUN5K.goal)}
प्रति लैप ${f(M.LAP_T, 1)} s · प्रति km ${M.mmss(M.KM_T)}`;
      case 'paradox': { const d = M.diffAt(M.U(s, 'paradox')); return `लक्ष्य की कठिनाई ${f(d, 2)}
प्रतिबद्धता ${f(100 * M.commit(d))}% · प्रदर्शन ${f(100 * M.goalPerf(d))}%`; }
      case 'imagery': { const u = M.U(s, 'imagery'); return `${M.VIEWS[u < 0.5 ? 0 : 1].name} perspective\n${M.PETTLEP[M.cycle(s, 'imagery', M.PETTLEP.length).k][0]}`; }
    }
    return '';
  },
});
