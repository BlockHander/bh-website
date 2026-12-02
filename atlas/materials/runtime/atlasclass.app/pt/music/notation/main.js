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
grau ${a.k % 7 + 1} de C maior` : "C maior, C4 a C5"; }
      case 'clefs': { const a = M.walkAt(s); return `${T.show(a.n)} · ${M.hz(a.n).toFixed(1)} Hz
C central = C4`; }
      case 'values': { const v = M.VALUES[M.valueAt(s).k]; return `${v.n} ${v.name}${v.n > 1 ? 's' : ''} = 1 semibreve
um = ${v.beats} tempo${v.beats === 1 ? '' : 's'} em 4/4`; }
      case 'steps': { const p = M.STEPS[M.stepAt(s).k]; return `${T.show(p.a, false)} → ${T.show(p.b, false)}
${M.semis(p.a, p.b)} semitom${M.semis(p.a, p.b) > 1 ? 's' : ''}: um passo ${p.kind}`; }
      case 'scale': return `D maior: ${M.SCALE.map(n => T.show(n, false)).join(' ')}
${M.PATTERN.join(' ')}`;
      case 'circle': { const k = M.CIRCLE[M.circleAt(s).k], n = T.count(k); return `${T.keyName(k)}\n${n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : "sem sustenidos nem bemóis"}`; }
      case 'division': return "mesmo tempo\n2 divisões (simples) · 3 divisões (composto)";
      case 'meter': { const m = M.meterAt(s).m; return `${m.ts}: ${m.kind} ${m.type}
${m.beats} tempos por compasso`; }
      case 'patterns': return "um tempo, quatro modos\n1 · ½ + ½ · ¼ × 4 · ¾ + ¼";
      case 'tempo': return M.TEMPO_SHOW.map(t => `${t.it} ${t.bpm}`).join(' · ') + `
tempos em ${M.RUN.tempo} s: ${M.TEMPO_SHOW.map(t => M.tempoBeats(t.bpm)).join(', ')}`;
      case 'dynamics': return `${M.dynWord(M.U(s, 'dynamics'))}
intensidade, relativa`;
    }
    return '';
  },
});
