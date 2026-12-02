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
行動 = 特性 + 状況`; }
      case 'social': { const k = M.cycle(s, 'social', 4).k; return `${k + 1} 回目：${M.BANDURA[k].name.toLowerCase()}
誤差は最初の ${f(100 * M.miss(k) / M.MISS0)}%`; }
      case 'tough': { const x = 0.03 + 0.94 * M.pingpong(M.U(s, 'tough')); return `プレッシャー ${f(100 * x)}%
タフ ${f(100 * M.toughPerf(M.TOUGH.hi, x))}% · そうでない ${f(100 * M.toughPerf(M.TOUGH.lo, x))}%`; }
      case 'prophecy': return `開始 ${M.PROPH.start} · ${M.PROPH.laps} 周後
${M.prophHi(M.PROPH.laps)} 対 ${M.prophLo(M.PROPH.laps)}`;
      case 'attrib': { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k], c = M.CAUSES[e.cause]; return `${c.name}\n${c.locus}, ${c.stab}, ${c.ctrl}`; }
      case 'achieve': { const P = M.psAt(M.pingpong(M.U(s, 'achieve'))); return `Ps = ${f(P, 2)}
T：高い NAch ${f(M.tend(M.NACH, P), 3)} · 高い NAF ${f(M.tend(M.NAF, P), 3)}`; }
      case 'orient': return `タイム ${M.mmss(M.RACES[0].t)} → ${M.mmss(M.RACES[M.RACES.length - 1].t)}（${M.GAIN} s 速くなった）
順位 ${M.RACES[0].place} → ${M.RACES[M.RACES.length - 1].place}`;
      case 'sdt': { const u = M.U(s, 'sdt'); return `${M.SDT[M.regIdx(M.regAt(u))].name}
満たされた欲求 ${M.needs(u).map(x => f(100 * x)).join(' · ')}%`; }
      case 'mini': { const w = M.CET.weeks * M.smooth(0.02, 0.9, M.U(s, 'mini')); return `${f(w)} 週目
情報的 ${f(M.cet(M.CET.info, w))} · 統制的 ${f(M.cet(M.CET.ctrl, w))}`; }
      case 'climate': { const m = M.climateAt(M.U(s, 'climate')); return `習得 ${f(100 * m)}%
${M.OUTCOMES.map(o => `${o.name.toLowerCase()} ${f(M.outcome(o, m))}`).join(' · ')}`; }
      case 'anxiety': { const t = M.dayAt(M.U(s, 'anxiety')); return `${t < 0 ? `${f(-t, 1)} 日前` : `開始から ${f(t, 1)} 日後`}
認知的 ${f(M.cogA(t), 2)} · 身体的 ${f(M.somA(t), 2)}`; }
      case 'arousal': { const c = M.cycle(s, 'arousal', M.TASKS.length), t = M.TASKS[c.k], a = 0.04 + 0.92 * M.pingpong(c.u); return `${t.name}：覚醒 ${f(a, 2)}
パフォーマンスは最高の ${f(100 * M.invU(t, a))}%`; }
      case 'catastrophe': { const p = M.catPath(M.U(s, 'catastrophe')); return `覚醒 ${f(p.a, 2)}
パフォーマンス ${f(100 * p.p)}%`; }
      case 'izof': { const x = M.anxAt(M.U(s, 'izof')); return `不安 ${f(x)}
ゾーン内：${M.ATHLETES.filter(a => M.inZone(a, x)).map(a => a.name.toLowerCase()).join(', ') || "誰にも渡さない"}`; }
      case 'coping': { const b = M.balance(M.U(s, 'coping')); return `要求 ${f(b.d.reduce((a, c) => a + c, 0))} · 資源 ${f(b.r.reduce((a, c) => a + c, 0))}
${b.tilt > 0.5 ? 'stress' : 'coping'}`; }
      case 'match': { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return `${z.name}\n${z.ctrl ? "制御できる：問題焦点型" : "制御できない：情動焦点型"}`; }
      case 'goals': return `目標 ${M.mmss(M.RUN5K.goal)}、${M.RUN5K.d} m
1周 ${f(M.LAP_T, 1)} s · 1 km あたり ${M.mmss(M.KM_T)}`;
      case 'paradox': { const d = M.diffAt(M.U(s, 'paradox')); return `目標の難しさ ${f(d, 2)}
コミットメント ${f(100 * M.commit(d))}% · パフォーマンス ${f(100 * M.goalPerf(d))}%`; }
      case 'imagery': { const u = M.U(s, 'imagery'); return `${M.VIEWS[u < 0.5 ? 0 : 1].name} perspective\n${M.PETTLEP[M.cycle(s, 'imagery', M.PETTLEP.length).k][0]}`; }
    }
    return '';
  },
});
