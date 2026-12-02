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
      case 'traits': { const k = M.cycle(s, 'traits', 3).k; return `${M.SITUATIONS[k].name}\nbehavior = trait + situation`; }
      case 'social': { const k = M.cycle(s, 'social', 4).k; return `attempt ${k + 1}: ${M.BANDURA[k].name.toLowerCase()}\nerror ${f(100 * M.miss(k) / M.MISS0)}% of the first`; }
      case 'tough': { const x = 0.03 + 0.94 * M.pingpong(M.U(s, 'tough')); return `pressure ${f(100 * x)}%\ntough ${f(100 * M.toughPerf(M.TOUGH.hi, x))}% · less tough ${f(100 * M.toughPerf(M.TOUGH.lo, x))}%`; }
      case 'prophecy': return `start ${M.PROPH.start} · after ${M.PROPH.laps} laps\n${M.prophHi(M.PROPH.laps)} against ${M.prophLo(M.PROPH.laps)}`;
      case 'attrib': { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k], c = M.CAUSES[e.cause]; return `${c.name}\n${c.locus}, ${c.stab}, ${c.ctrl}`; }
      case 'achieve': { const P = M.psAt(M.pingpong(M.U(s, 'achieve'))); return `Ps = ${f(P, 2)}\nT: high NAch ${f(M.tend(M.NACH, P), 3)} · high NAF ${f(M.tend(M.NAF, P), 3)}`; }
      case 'orient': return `time ${M.mmss(M.RACES[0].t)} → ${M.mmss(M.RACES[M.RACES.length - 1].t)} (${M.GAIN} s faster)\nplace ${M.RACES[0].place} → ${M.RACES[M.RACES.length - 1].place}`;
      case 'sdt': { const u = M.U(s, 'sdt'); return `${M.SDT[M.regIdx(M.regAt(u))].name}\nneeds met ${M.needs(u).map(x => f(100 * x)).join(' · ')}%`; }
      case 'mini': { const w = M.CET.weeks * M.smooth(0.02, 0.9, M.U(s, 'mini')); return `week ${f(w)}\ninformational ${f(M.cet(M.CET.info, w))} · controlling ${f(M.cet(M.CET.ctrl, w))}`; }
      case 'climate': { const m = M.climateAt(M.U(s, 'climate')); return `${f(100 * m)}% mastery\n${M.OUTCOMES.map(o => `${o.name.toLowerCase()} ${f(M.outcome(o, m))}`).join(' · ')}`; }
      case 'anxiety': { const t = M.dayAt(M.U(s, 'anxiety')); return `${t < 0 ? `${f(-t, 1)} days before` : `${f(t, 1)} days after the start`}\ncognitive ${f(M.cogA(t), 2)} · somatic ${f(M.somA(t), 2)}`; }
      case 'arousal': { const c = M.cycle(s, 'arousal', M.TASKS.length), t = M.TASKS[c.k], a = 0.04 + 0.92 * M.pingpong(c.u); return `${t.name}: arousal ${f(a, 2)}\nperformance ${f(100 * M.invU(t, a))}% of best`; }
      case 'catastrophe': { const p = M.catPath(M.U(s, 'catastrophe')); return `arousal ${f(p.a, 2)}\nperformance ${f(100 * p.p)}%`; }
      case 'izof': { const x = M.anxAt(M.U(s, 'izof')); return `anxiety ${f(x)}\nin zone: ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || 'no one'}`; }
      case 'coping': { const b = M.balance(M.U(s, 'coping')); return `demands ${f(b.d.reduce((a, c) => a + c, 0))} · resources ${f(b.r.reduce((a, c) => a + c, 0))}\n${b.tilt > 0.5 ? 'stress' : 'coping'}`; }
      case 'match': { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return `${z.name}\n${z.ctrl ? 'controllable: problem-focused' : 'uncontrollable: emotion-focused'}`; }
      case 'goals': return `goal ${M.mmss(M.RUN5K.goal)} for ${M.RUN5K.d} m\n${f(M.LAP_T, 1)} s a lap · ${M.mmss(M.KM_T)} a km`;
      case 'paradox': { const d = M.diffAt(M.U(s, 'paradox')); return `goal difficulty ${f(d, 2)}\ncommitment ${f(100 * M.commit(d))}% · performance ${f(100 * M.goalPerf(d))}%`; }
      case 'imagery': { const u = M.U(s, 'imagery'); return `${M.VIEWS[u < 0.5 ? 0 : 1].name} perspective\n${M.PETTLEP[M.cycle(s, 'imagery', M.PETTLEP.length).k][0]}`; }
    }
    return '';
  },
});
