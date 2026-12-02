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
      case 'asch': return `Asch: ${pc(M.ASCH.conform)} de las respuestas críticas siguieron al grupo
a solas, menos de ${pc(M.ASCH.alone)} errores`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "explicando a otra persona: la persona" : "explicándote a ti: la situación";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "pesimista: interno, estable, global" : "optimista: externo, inestable, específico"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `tu sueldo $${M.COMP.you}k
el de ellos $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k en promedio`; }
      case 'groups': return "endogrupo: variado\nexogrupo: visto como todos iguales";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\nqué tan agradable, de −5 a +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "ruta central: se sopesan los argumentos\nel cambio dura" : "ruta periférica: indicios\nel cambio se desvanece";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.milLeft(v)} de ${M.MIL.n} aún obedecen`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\nayudaron antes de que terminara la convulsión";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `promedio a favor: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
promedio en contra: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `tú ${a} · ellos ${b} años
(pagos inventados)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "necesidades insatisfechas"; }
      case 'triad': return "persona ⇄ conducta ⇄ ambiente";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `activación ${x.toFixed(1)} de 10
difícil ${pc(M.ydPerf(x, M.YD.hard))} · fácil ${pc(M.ydPerf(x, M.YD.easy))} del óptimo`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
