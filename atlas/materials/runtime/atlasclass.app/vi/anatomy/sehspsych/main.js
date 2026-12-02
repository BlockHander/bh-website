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
hành vi = đặc điểm tính cách + tình huống`; }
      case 'social': { const k = M.cycle(s, 'social', 4).k; return `lần thử ${k + 1}: ${M.BANDURA[k].name.toLowerCase()}
sai số ${f(100 * M.miss(k) / M.MISS0)}% so với lần đầu`; }
      case 'tough': { const x = 0.03 + 0.94 * M.pingpong(M.U(s, 'tough')); return `áp lực ${f(100 * x)}%
cứng cỏi ${f(100 * M.toughPerf(M.TOUGH.hi, x))}% · kém cứng cỏi ${f(100 * M.toughPerf(M.TOUGH.lo, x))}%`; }
      case 'prophecy': return `bắt đầu ${M.PROPH.start} · sau ${M.PROPH.laps} vòng
${M.prophHi(M.PROPH.laps)} so với ${M.prophLo(M.PROPH.laps)}`;
      case 'attrib': { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k], c = M.CAUSES[e.cause]; return `${c.name}\n${c.locus}, ${c.stab}, ${c.ctrl}`; }
      case 'achieve': { const P = M.psAt(M.pingpong(M.U(s, 'achieve'))); return `Ps = ${f(P, 2)}
T: NAch cao ${f(M.tend(M.NACH, P), 3)} · NAF cao ${f(M.tend(M.NAF, P), 3)}`; }
      case 'orient': return `thời gian ${M.mmss(M.RACES[0].t)} → ${M.mmss(M.RACES[M.RACES.length - 1].t)} (nhanh hơn ${M.GAIN} s)
thứ hạng ${M.RACES[0].place} → ${M.RACES[M.RACES.length - 1].place}`;
      case 'sdt': { const u = M.U(s, 'sdt'); return `${M.SDT[M.regIdx(M.regAt(u))].name}
nhu cầu được đáp ứng ${M.needs(u).map(x => f(100 * x)).join(' · ')}%`; }
      case 'mini': { const w = M.CET.weeks * M.smooth(0.02, 0.9, M.U(s, 'mini')); return `tuần ${f(w)}
mang tính thông tin ${f(M.cet(M.CET.info, w))} · mang tính kiểm soát ${f(M.cet(M.CET.ctrl, w))}`; }
      case 'climate': { const m = M.climateAt(M.U(s, 'climate')); return `${f(100 * m)}% thành thạo
${M.OUTCOMES.map(o => `${o.name.toLowerCase()} ${f(M.outcome(o, m))}`).join(' · ')}`; }
      case 'anxiety': { const t = M.dayAt(M.U(s, 'anxiety')); return `${t < 0 ? `${f(-t, 1)} ngày trước` : `${f(t, 1)} ngày sau khi bắt đầu`}
nhận thức ${f(M.cogA(t), 2)} · cơ thể ${f(M.somA(t), 2)}`; }
      case 'arousal': { const c = M.cycle(s, 'arousal', M.TASKS.length), t = M.TASKS[c.k], a = 0.04 + 0.92 * M.pingpong(c.u); return `${t.name}: kích thích ${f(a, 2)}
thành tích ${f(100 * M.invU(t, a))}% mức tốt nhất`; }
      case 'catastrophe': { const p = M.catPath(M.U(s, 'catastrophe')); return `kích thích ${f(p.a, 2)}
thành tích ${f(100 * p.p)}%`; }
      case 'izof': { const x = M.anxAt(M.U(s, 'izof')); return `lo âu ${f(x)}
trong vùng: ${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "không ai"}`; }
      case 'coping': { const b = M.balance(M.U(s, 'coping')); return `yêu cầu ${f(b.d.reduce((a, c) => a + c, 0))} · nguồn lực ${f(b.r.reduce((a, c) => a + c, 0))}
${b.tilt > 0.5 ? 'stress' : 'coping'}`; }
      case 'match': { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return `${z.name}\n${z.ctrl ? "kiểm soát được: tập trung vào vấn đề" : "không kiểm soát được: tập trung vào cảm xúc"}`; }
      case 'goals': return `mục tiêu ${M.mmss(M.RUN5K.goal)} cho ${M.RUN5K.d} m
${f(M.LAP_T, 1)} s một vòng · ${M.mmss(M.KM_T)} một km`;
      case 'paradox': { const d = M.diffAt(M.U(s, 'paradox')); return `độ khó mục tiêu ${f(d, 2)}
cam kết ${f(100 * M.commit(d))}% · thành tích ${f(100 * M.goalPerf(d))}%`; }
      case 'imagery': { const u = M.U(s, 'imagery'); return `${M.VIEWS[u < 0.5 ? 0 : 1].name} perspective\n${M.PETTLEP[M.cycle(s, 'imagery', M.PETTLEP.length).k][0]}`; }
    }
    return '';
  },
});
