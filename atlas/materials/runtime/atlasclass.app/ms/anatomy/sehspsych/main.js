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
tingkah laku = sifat + situasi`; }
      case 'social': { const k = M.cycle(s, 'social', 4).k; return `percubaan ${k + 1}: ${M.BANDURA[k].name.toLowerCase()}
ralat ${f(100 * M.miss(k) / M.MISS0)}% daripada yang pertama`; }
      case 'tough': { const x = 0.03 + 0.94 * M.pingpong(M.U(s, 'tough')); return `tekanan ${f(100 * x)}%
tabah ${f(100 * M.toughPerf(M.TOUGH.hi, x))}% · kurang tabah ${f(100 * M.toughPerf(M.TOUGH.lo, x))}%`; }
      case 'prophecy': return `mula ${M.PROPH.start} · selepas ${M.PROPH.laps} pusingan
${M.prophHi(M.PROPH.laps)} berbanding ${M.prophLo(M.PROPH.laps)}`;
      case 'attrib': { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k], c = M.CAUSES[e.cause]; return `${c.name}\n${c.locus}, ${c.stab}, ${c.ctrl}`; }
      case 'achieve': { const P = M.psAt(M.pingpong(M.U(s, 'achieve'))); return `Ps = ${f(P, 2)}
T: NAch tinggi ${f(M.tend(M.NACH, P), 3)} · NAF tinggi ${f(M.tend(M.NAF, P), 3)}`; }
      case 'orient': return `masa ${M.mmss(M.RACES[0].t)} → ${M.mmss(M.RACES[M.RACES.length - 1].t)} (${M.GAIN} s lebih pantas)
tempat ${M.RACES[0].place} → ${M.RACES[M.RACES.length - 1].place}`;
      case 'sdt': { const u = M.U(s, 'sdt'); return `${M.SDT[M.regIdx(M.regAt(u))].name}
keperluan dipenuhi ${M.needs(u).map(x => f(100 * x)).join(' · ')}%`; }
      case 'mini': { const w = M.CET.weeks * M.smooth(0.02, 0.9, M.U(s, 'mini')); return `minggu ${f(w)}
bermaklumat ${f(M.cet(M.CET.info, w))} · mengawal ${f(M.cet(M.CET.ctrl, w))}`; }
      case 'climate': { const m = M.climateAt(M.U(s, 'climate')); return `${f(100 * m)}% penguasaan
${M.OUTCOMES.map(o => `${o.name.toLowerCase()} ${f(M.outcome(o, m))}`).join(' · ')}`; }
      case 'anxiety': { const t = M.dayAt(M.U(s, 'anxiety')); return `${t < 0 ? `${f(-t, 1)} hari sebelum` : `${f(t, 1)} hari selepas permulaan`}
kognitif ${f(M.cogA(t), 2)} · somatik ${f(M.somA(t), 2)}`; }
      case 'arousal': { const c = M.cycle(s, 'arousal', M.TASKS.length), t = M.TASKS[c.k], a = 0.04 + 0.92 * M.pingpong(c.u); return `${t.name}: rangsangan ${f(a, 2)}
prestasi ${f(100 * M.invU(t, a))}% daripada terbaik`; }
      case 'catastrophe': { const p = M.catPath(M.U(s, 'catastrophe')); return `rangsangan ${f(p.a, 2)}
prestasi ${f(100 * p.p)}%`; }
      case 'izof': { const x = M.anxAt(M.U(s, 'izof')); return `keresahan ${f(x)}
dalam zon: ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "tiada sesiapa"}`; }
      case 'coping': { const b = M.balance(M.U(s, 'coping')); return `tuntutan ${f(b.d.reduce((a, c) => a + c, 0))} · sumber ${f(b.r.reduce((a, c) => a + c, 0))}
${b.tilt > 0.5 ? 'stress' : 'coping'}`; }
      case 'match': { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return `${z.name}\n${z.ctrl ? "boleh dikawal: berfokuskan masalah" : "tidak boleh dikawal: berfokuskan emosi"}`; }
      case 'goals': return `sasaran ${M.mmss(M.RUN5K.goal)} untuk ${M.RUN5K.d} m
${f(M.LAP_T, 1)} s satu pusingan · ${M.mmss(M.KM_T)} setiap km`;
      case 'paradox': { const d = M.diffAt(M.U(s, 'paradox')); return `kesukaran matlamat ${f(d, 2)}
komitmen ${f(100 * M.commit(d))}% · prestasi ${f(100 * M.goalPerf(d))}%`; }
      case 'imagery': { const u = M.U(s, 'imagery'); return `${M.VIEWS[u < 0.5 ? 0 : 1].name} perspective\n${M.PETTLEP[M.cycle(s, 'imagery', M.PETTLEP.length).k][0]}`; }
    }
    return '';
  },
});
