// Chapter 4: social psychology and personality, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'asch': return `Asch: ${pc(M.ASCH.conform)} of critical answers went with the group\nalone, under ${pc(M.ASCH.alone)} wrong`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? 'explaining someone else: the person' : 'explaining yourself: the situation';
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? 'pessimistic: internal, stable, global' : 'optimistic: external, unstable, specific'; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `your pay $${M.COMP.you}k\ntheirs $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k on average`; }
      case 'groups': return 'in-group: varied\nout-group: seen as all alike';
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + '\nhow enjoyable, −5 to +5';
      case 'elm': return M.U(s, 'elm') < 0.48 ? 'central route: arguments weighed\nchange lasts' : 'peripheral route: cues\nchange fades';
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V\n${M.milLeft(v)} of ${M.MIL.n} still obeying`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + '\nhelped before the seizure ended';
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `average for: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}\naverage against: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `you ${a} · them ${b} years\n(made-up payoffs)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : 'needs unmet'; }
      case 'triad': return 'person ⇄ behavior ⇄ environment';
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `arousal ${x.toFixed(1)} of 10\nhard ${pc(M.ydPerf(x, M.YD.hard))} · easy ${pc(M.ydPerf(x, M.YD.easy))} of best`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
