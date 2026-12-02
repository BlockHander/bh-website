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
      case 'asch': return `Asch: ${pc(M.ASCH.conform)} jawapan kritikal mengikut kumpulan
seorang diri, kurang daripada ${pc(M.ASCH.alone)} salah`;
      case 'attrib': return M.U(s, 'attrib') < 0.5 ? "menjelaskan orang lain: individu itu" : "menjelaskan diri sendiri: situasi";
      case 'locus': { const w = M.styleW(M.clk(s, 'locus')); return w < 0.5 ? "pesimis: dalaman, stabil, global" : "optimis: luaran, tidak stabil, khusus"; }
      case 'compare': { const w = M.compW(M.clk(s, 'compare')); return `gaji anda $${M.COMP.you}k
gaji mereka $${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k secara purata`; }
      case 'groups': return "kumpulan dalam: pelbagai\nkumpulan luar: dilihat serupa semuanya";
      case 'dissonance': return M.FC.rows.map(r => `${r.name} ${r.rating > 0 ? '+' : r.rating < 0 ? '−' : ''}${Math.abs(r.rating).toFixed(2)}`).join(' · ') + "\nbetapa menyeronokkan, −5 hingga +5";
      case 'elm': return M.U(s, 'elm') < 0.48 ? "laluan pusat: hujah ditimbang\nperubahan berkekalan" : "laluan periferi: isyarat\nperubahan pudar";
      case 'milgram': { const v = M.milV(M.U(s, 'milgram')); return `${Math.round(v / M.MIL.step) * M.MIL.step} V
${M.milLeft(v)} daripada ${M.MIL.n} masih patuh`; }
      case 'bystander': return M.BYS.map(b => `${b.others ? `+${b.others}` : 'alone'} ${pc(b.helped)}`).join(' · ') + "\nmembantu sebelum sawan tamat";
      case 'polar': { const w = M.polW(M.clk(s, 'polar')); return `purata menyokong: +${M.mean(M.POL.pro.map(x => M.polAt(x, w))).toFixed(1)}
purata menentang: −${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, w)))).toFixed(1)}`; }
      case 'matrix': { const [k] = M.PD_PATH[M.pdAt(s).k], [a, b] = M.PD[k]; return `anda ${a} · mereka ${b} tahun
(ganjaran rekaan)`; }
      case 'iceberg': return `${M.DEF[M.defAt(s).k].name}\n${M.DEF[M.defAt(s).k].text}`;
      case 'pyramid': { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return f ? `met: ${M.MASLOW[f - 1]}` : "keperluan belum dipenuhi"; }
      case 'triad': return "individu ⇄ tingkah laku ⇄ persekitaran";
      case 'big5': { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => `${n[0]} ${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`).join(' · '); }
      case 'yd': { const x = M.ydX(M.clk(s, 'yd')); return `pembangkitan ${x.toFixed(1)} daripada 10
sukar ${pc(M.ydPerf(x, M.YD.hard))} · mudah ${pc(M.ydPerf(x, M.YD.easy))} daripada terbaik`; }
      case 'lewin': return M.LEWIN[M.lewinAt(s).k].name;
      case 'emotion': return M.EMO[M.emoAt(s).k].name;
    }
    return '';
  },
});
