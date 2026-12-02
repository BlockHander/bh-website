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
행동 = 특성 + 상황`; }
      case 'social': { const k = M.cycle(s, 'social', 4).k; return `${k + 1}번째 시도: ${M.BANDURA[k].name.toLowerCase()}
오차는 첫 시도의 ${f(100 * M.miss(k) / M.MISS0)}%`; }
      case 'tough': { const x = 0.03 + 0.94 * M.pingpong(M.U(s, 'tough')); return `압박 ${f(100 * x)}%
강인함 ${f(100 * M.toughPerf(M.TOUGH.hi, x))}% · 덜 강인함 ${f(100 * M.toughPerf(M.TOUGH.lo, x))}%`; }
      case 'prophecy': return `시작 ${M.PROPH.start} · ${M.PROPH.laps}랩 뒤
${M.prophHi(M.PROPH.laps)} 대 ${M.prophLo(M.PROPH.laps)}`;
      case 'attrib': { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k], c = M.CAUSES[e.cause]; return `${c.name}\n${c.locus}, ${c.stab}, ${c.ctrl}`; }
      case 'achieve': { const P = M.psAt(M.pingpong(M.U(s, 'achieve'))); return `Ps = ${f(P, 2)}
T: 높은 NAch ${f(M.tend(M.NACH, P), 3)} · 높은 NAF ${f(M.tend(M.NAF, P), 3)}`; }
      case 'orient': return `시간 ${M.mmss(M.RACES[0].t)} → ${M.mmss(M.RACES[M.RACES.length - 1].t)} (${M.GAIN} s 단축)
순위 ${M.RACES[0].place} → ${M.RACES[M.RACES.length - 1].place}`;
      case 'sdt': { const u = M.U(s, 'sdt'); return `${M.SDT[M.regIdx(M.regAt(u))].name}
충족된 욕구 ${M.needs(u).map(x => f(100 * x)).join(' · ')}%`; }
      case 'mini': { const w = M.CET.weeks * M.smooth(0.02, 0.9, M.U(s, 'mini')); return `${f(w)}주차
정보적 ${f(M.cet(M.CET.info, w))} · 통제적 ${f(M.cet(M.CET.ctrl, w))}`; }
      case 'climate': { const m = M.climateAt(M.U(s, 'climate')); return `숙달 ${f(100 * m)}%
${M.OUTCOMES.map(o => `${o.name.toLowerCase()} ${f(M.outcome(o, m))}`).join(' · ')}`; }
      case 'anxiety': { const t = M.dayAt(M.U(s, 'anxiety')); return `${t < 0 ? `${f(-t, 1)}일 전` : `시작 ${f(t, 1)}일 뒤`}
인지 ${f(M.cogA(t), 2)} · 신체 ${f(M.somA(t), 2)}`; }
      case 'arousal': { const c = M.cycle(s, 'arousal', M.TASKS.length), t = M.TASKS[c.k], a = 0.04 + 0.92 * M.pingpong(c.u); return `${t.name}: 각성 ${f(a, 2)}
수행은 최고의 ${f(100 * M.invU(t, a))}%`; }
      case 'catastrophe': { const p = M.catPath(M.U(s, 'catastrophe')); return `각성 ${f(p.a, 2)}
수행 ${f(100 * p.p)}%`; }
      case 'izof': { const x = M.anxAt(M.U(s, 'izof')); return `불안 ${f(x)}
구간: ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "아무도 없음"}`; }
      case 'coping': { const b = M.balance(M.U(s, 'coping')); return `요구 ${f(b.d.reduce((a, c) => a + c, 0))} · 자원 ${f(b.r.reduce((a, c) => a + c, 0))}
${b.tilt > 0.5 ? 'stress' : 'coping'}`; }
      case 'match': { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return `${z.name}\n${z.ctrl ? "통제 가능: 문제 중심" : "통제 불가능: 정서 중심"}`; }
      case 'goals': return `목표 ${M.mmss(M.RUN5K.goal)}, ${M.RUN5K.d} m
랩당 ${f(M.LAP_T, 1)} s · km당 ${M.mmss(M.KM_T)}`;
      case 'paradox': { const d = M.diffAt(M.U(s, 'paradox')); return `목표 난이도 ${f(d, 2)}
헌신 ${f(100 * M.commit(d))}% · 수행 ${f(100 * M.goalPerf(d))}%`; }
      case 'imagery': { const u = M.U(s, 'imagery'); return `${M.VIEWS[u < 0.5 ? 0 : 1].name} perspective\n${M.PETTLEP[M.cycle(s, 'imagery', M.PETTLEP.length).k][0]}`; }
    }
    return '';
  },
});
