// Chapter 1: music fundamentals I (pitch, major scales and keys, rhythm, meter, expression), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T } = M;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'keys': { const a = M.openAt(s); return a.k >= 0 ? `${T.show(M.C_SCALE[a.k])} · ${T.freq(M.C_SCALE[a.k]).toFixed(1)} Hz
C 大调的第${a.k % 7 + 1}级` : "C 大调，C4 到 C5"; }
      case 'clefs': { const a = M.walkAt(s); return `${T.show(a.n)} · ${M.hz(a.n).toFixed(1)} Hz
中央 C = C4`; }
      case 'values': { const v = M.VALUES[M.valueAt(s).k]; return `${v.n} ${v.name}${v.n > 1 ? 's' : ''} = 1 个全音符
一个 = 4/4 拍中的 ${v.beats} 拍${v.beats === 1 ? '' : 's'}`; }
      case 'steps': { const p = M.STEPS[M.stepAt(s).k]; return `${T.show(p.a, false)} → ${T.show(p.b, false)}
${M.semis(p.a, p.b)} 个半音${M.semis(p.a, p.b) > 1 ? 's' : ''}：${p.kind}度`; }
      case 'scale': return `D 大调：${M.SCALE.map(n => T.show(n, false)).join(' ')}
${M.PATTERN.join(' ')}`;
      case 'circle': { const k = M.CIRCLE[M.circleAt(s).k], n = T.count(k); return `${T.keyName(k)}\n${n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : "没有升号或降号"}`; }
      case 'division': return "同一拍\n2 等分（单纯）· 3 等分（复合）";
      case 'meter': { const m = M.meterAt(s).m; return `${m.ts}：${m.kind} ${m.type}
每小节 ${m.beats} 拍`; }
      case 'patterns': return "一拍，四种写法\n1 · ½ + ½ · ¼ × 4 · ¾ + ¼";
      case 'tempo': return M.TEMPO_SHOW.map(t => `${t.it} ${t.bpm}`).join(' · ') + `
${M.RUN.tempo} 秒内的拍数：${M.TEMPO_SHOW.map(t => M.tempoBeats(t.bpm)).join(', ')}`;
      case 'dynamics': return `${M.dynWord(M.U(s, 'dynamics'))}
响度，相对值`;
    }
    return '';
  },
});
