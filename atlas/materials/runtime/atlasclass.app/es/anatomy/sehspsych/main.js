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
conducta = rasgo + situación`; }
      case 'social': { const k = M.cycle(s, 'social', 4).k; return `intento ${k + 1}: ${M.BANDURA[k].name.toLowerCase()}
error ${f(100 * M.miss(k) / M.MISS0)}% del primero`; }
      case 'tough': { const x = 0.03 + 0.94 * M.pingpong(M.U(s, 'tough')); return `presión ${f(100 * x)}%
fuerte ${f(100 * M.toughPerf(M.TOUGH.hi, x))}% · menos fuerte ${f(100 * M.toughPerf(M.TOUGH.lo, x))}%`; }
      case 'prophecy': return `inicio ${M.PROPH.start} · tras ${M.PROPH.laps} vueltas
${M.prophHi(M.PROPH.laps)} frente a ${M.prophLo(M.PROPH.laps)}`;
      case 'attrib': { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k], c = M.CAUSES[e.cause]; return `${c.name}\n${c.locus}, ${c.stab}, ${c.ctrl}`; }
      case 'achieve': { const P = M.psAt(M.pingpong(M.U(s, 'achieve'))); return `Ps = ${f(P, 2)}
T: NAch alta ${f(M.tend(M.NACH, P), 3)} · NAF alta ${f(M.tend(M.NAF, P), 3)}`; }
      case 'orient': return `tiempo ${M.mmss(M.RACES[0].t)} → ${M.mmss(M.RACES[M.RACES.length - 1].t)} (${M.GAIN} s más rápido)
lugar ${M.RACES[0].place} → ${M.RACES[M.RACES.length - 1].place}`;
      case 'sdt': { const u = M.U(s, 'sdt'); return `${M.SDT[M.regIdx(M.regAt(u))].name}
necesidades cubiertas ${M.needs(u).map(x => f(100 * x)).join(' · ')}%`; }
      case 'mini': { const w = M.CET.weeks * M.smooth(0.02, 0.9, M.U(s, 'mini')); return `semana ${f(w)}
informativo ${f(M.cet(M.CET.info, w))} · controlador ${f(M.cet(M.CET.ctrl, w))}`; }
      case 'climate': { const m = M.climateAt(M.U(s, 'climate')); return `${f(100 * m)}% de dominio
${M.OUTCOMES.map(o => `${o.name.toLowerCase()} ${f(M.outcome(o, m))}`).join(' · ')}`; }
      case 'anxiety': { const t = M.dayAt(M.U(s, 'anxiety')); return `${t < 0 ? `${f(-t, 1)} días antes` : `${f(t, 1)} días después del inicio`}
cognitiva ${f(M.cogA(t), 2)} · somática ${f(M.somA(t), 2)}`; }
      case 'arousal': { const c = M.cycle(s, 'arousal', M.TASKS.length), t = M.TASKS[c.k], a = 0.04 + 0.92 * M.pingpong(c.u); return `${t.name}: activación ${f(a, 2)}
desempeño ${f(100 * M.invU(t, a))}% del mejor`; }
      case 'catastrophe': { const p = M.catPath(M.U(s, 'catastrophe')); return `activación ${f(p.a, 2)}
desempeño ${f(100 * p.p)}%`; }
      case 'izof': { const x = M.anxAt(M.U(s, 'izof')); return `ansiedad ${f(x)}
en la zona: ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "nadie"}`; }
      case 'coping': { const b = M.balance(M.U(s, 'coping')); return `exigencias ${f(b.d.reduce((a, c) => a + c, 0))} · recursos ${f(b.r.reduce((a, c) => a + c, 0))}
${b.tilt > 0.5 ? 'stress' : 'coping'}`; }
      case 'match': { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return `${z.name}\n${z.ctrl ? "controlable: centrado en el problema" : "incontrolable: centrado en la emoción"}`; }
      case 'goals': return `meta ${M.mmss(M.RUN5K.goal)} para ${M.RUN5K.d} m
${f(M.LAP_T, 1)} s por vuelta · ${M.mmss(M.KM_T)} por km`;
      case 'paradox': { const d = M.diffAt(M.U(s, 'paradox')); return `dificultad de la meta ${f(d, 2)}
compromiso ${f(100 * M.commit(d))}% · desempeño ${f(100 * M.goalPerf(d))}%`; }
      case 'imagery': { const u = M.U(s, 'imagery'); return `${M.VIEWS[u < 0.5 ? 0 : 1].name} perspective\n${M.PETTLEP[M.cycle(s, 'imagery', M.PETTLEP.length).k][0]}`; }
    }
    return '';
  },
});
